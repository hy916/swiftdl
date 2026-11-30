//! Chinese (Simplified) for the text the backend writes itself: the tray menu
//! and the notifications. Everything drawn by the webview is translated in the
//! interface (app/ui/src/i18n.ts) and only tells us which language it settled
//! on, since "system" is the webview's to resolve.

use std::sync::atomic::{AtomicU8, Ordering};

#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum Lang {
    En,
    Zh,
}

static LANG: AtomicU8 = AtomicU8::new(0);

/// The language in use, for `t(en, zh)`.
pub fn get() -> Lang {
    if LANG.load(Ordering::Relaxed) == 1 { Lang::Zh } else { Lang::En }
}

pub fn set(lang: Lang) {
    LANG.store(if lang == Lang::Zh { 1 } else { 0 }, Ordering::Relaxed);
}

/// `en` or `zh`, as the interface reports it; anything else is English.
pub fn from_code(code: &str) -> Lang {
    if code.eq_ignore_ascii_case("zh") { Lang::Zh } else { Lang::En }
}

/// The language a saved setting asks for. "system" is read from the
/// environment, which works on macOS and Linux; on Windows the interface
/// sends the language it resolved as soon as it loads.
pub fn from_setting(setting: &str) -> Lang {
    match setting {
        "zh" | "en" => from_code(setting),
        _ => {
            let env = std::env::var("LANG").or_else(|_| std::env::var("LC_ALL")).unwrap_or_default();
            if env.to_lowercase().starts_with("zh") { Lang::Zh } else { Lang::En }
        }
    }
}

/// The English or the Chinese text, whichever the interface is in.
pub fn t(en: &'static str, zh: &'static str) -> &'static str {
    match get() {
        Lang::En => en,
        Lang::Zh => zh,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn settings_and_codes_pick_a_language() {
        assert_eq!(from_code("zh"), Lang::Zh);
        assert_eq!(from_code("en"), Lang::En);
        assert_eq!(from_code("fr"), Lang::En);
        assert_eq!(from_setting("zh"), Lang::Zh);
        assert_eq!(from_setting("en"), Lang::En);
    }

    #[test]
    fn t_follows_the_current_language() {
        set(Lang::Zh);
        assert_eq!(t("Open", "打开"), "打开");
        set(Lang::En);
        assert_eq!(t("Open", "打开"), "Open");
    }
}
