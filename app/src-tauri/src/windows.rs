//! Small per-download windows, like IDM's: "New download" when the browser
//! hands over a file, then live progress, then "Download complete".

use tauri::{AppHandle, Manager, WebviewUrl, WebviewWindow, WebviewWindowBuilder};

/// Frameless windows on Windows 11 get a 1px light border from the system,
/// which looks like a white frame in dark mode. Ask for no border and
/// rounded corners; the shadow stays.
pub fn polish(window: &WebviewWindow) {
    #[cfg(windows)]
    {
        use std::ffi::c_void;
        #[link(name = "dwmapi")]
        unsafe extern "system" {
            fn DwmSetWindowAttribute(hwnd: *mut c_void, attr: u32, value: *const c_void, size: u32) -> i32;
        }
        const DWMWA_WINDOW_CORNER_PREFERENCE: u32 = 33;
        const DWMWA_BORDER_COLOR: u32 = 34;
        const DWMWCP_ROUND: u32 = 2;
        const DWMWA_COLOR_NONE: u32 = 0xFFFF_FFFE;
        if let Ok(hwnd) = window.hwnd() {
            unsafe {
                DwmSetWindowAttribute(hwnd.0, DWMWA_WINDOW_CORNER_PREFERENCE, (&DWMWCP_ROUND as *const u32).cast(), 4);
                DwmSetWindowAttribute(hwnd.0, DWMWA_BORDER_COLOR, (&DWMWA_COLOR_NONE as *const u32).cast(), 4);
            }
        }
    }
    #[cfg(not(windows))]
    let _ = window;
}

/// Card width plus the transparent margin the page uses for its shadow.
const WINDOW_WIDTH: f64 = 520.0 + 2.0 * 16.0;

/// Puts a window in front of whatever the user is doing, like IDM's dialogs.
/// Windows only lets a background app flash its taskbar button, but a
/// window that is briefly "always on top" still appears above everything;
/// it then drops back to a normal window, staying in front.
fn bring_to_front(w: &WebviewWindow) {
    let _ = w.unminimize();
    let _ = w.show();
    let _ = w.set_always_on_top(true);
    let _ = w.set_focus();
    // Linux desktops refuse to let a background app take focus, so also ask the
    // shell to point at the window (#24), and leave the "New download" dialog
    // on top: it is small, and waits for an answer.
    #[cfg(target_os = "linux")]
    {
        let _ = w.request_user_attention(Some(tauri::UserAttentionType::Critical));
        if w.label().starts_with("new-") {
            return;
        }
    }
    // Drop the "always on top" flag a moment later: the window has come
    // forward, and from then on behaves like any other. The waiting happens on
    // a worker, but the window is only ever touched on the main thread —
    // calling into it from a worker while the main thread was busy handing the
    // new page its files deadlocked the two (AppKit wanted the main thread, the
    // main thread wanted a lock the worker held), and macOS wrote hang reports
    // of the app being stuck well past an hour.
    let (app, w) = (w.app_handle().clone(), w.clone());
    std::thread::spawn(move || {
        std::thread::sleep(std::time::Duration::from_millis(600));
        let _ = app.run_on_main_thread(move || {
            let _ = w.set_focus();
            let _ = w.set_always_on_top(false);
        });
    });
}

/// Opens `download.html?{query}` in a window called `label`, or brings an
/// existing one forward.
///
/// Where the window is built matters. On Windows building it on the main
/// thread — which is where synchronous commands run — deadlocks WebView2:
/// pasting a YouTube link froze the whole app (#4). On macOS it is the other
/// way round: a window built on a background thread, while the main thread is
/// busy handing the new page its files, deadlocked the two against each other
/// (main thread waiting for a lock the builder held, the builder waiting for
/// the main thread; the system wrote a hang report lasting over an hour).
/// macOS therefore builds it on the main thread.
pub fn open(app: &AppHandle, label: &str, query: &str, title: &str) -> tauri::Result<()> {
    let (inner, label, query, title) = (app.clone(), label.to_string(), query.to_string(), title.to_string());
    let build = move || {
        if let Some(w) = inner.get_webview_window(&label) {
            bring_to_front(&w);
            return;
        }
        // Transparent and frameless: the page draws the whole window (rounded
        // card and shadow), so no native frame, border or unpainted edge shows.
        let built = WebviewWindowBuilder::new(&inner, &label, WebviewUrl::App(format!("download.html?{query}").into()))
            .title(&title)
            // Tall enough for the New download window with every row (it has
            // grown since 0.4.0); the page then shrinks it to what it shows.
            .inner_size(WINDOW_WIDTH, 470.0)
            .resizable(false)
            .maximizable(false)
            .decorations(false)
            .transparent(true)
            .shadow(false)
            .center()
            .focused(true)
            .always_on_top(true)
            .build();
        match built {
            Ok(w) => {
                crate::log::line(&format!("opened window {label}"));
                bring_to_front(&w);
            }
            Err(e) => crate::log::line(&format!("could not open window {label}: {e:#}")),
        }
    };
    #[cfg(target_os = "macos")]
    app.run_on_main_thread(build)?;
    #[cfg(not(target_os = "macos"))]
    std::thread::spawn(build);
    Ok(())
}
