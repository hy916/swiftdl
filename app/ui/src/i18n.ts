// Chinese (Simplified) for the interface.
//
// The English text is the key: every entry below is the exact string the
// code shows, so a missing translation simply stays English and nothing
// breaks. Two ways in:
//
//   t("Pause all")                     an exact string
//   t("{n} active · {size} left", v)   a pattern, with values filled in
//
// Rendered pages are covered without touching every template: localizeDom()
// translates the text nodes and title/placeholder attributes in place, and a
// MutationObserver keeps new ones (rows, toasts, menus) translated as the
// interface updates. With the language set to English nothing runs at all.

export type Lang = "en" | "zh";
type Vars = Record<string, string | number>;

/** The saved setting: "system" follows the system's language. */
export type LangSetting = "system" | Lang;

const ZH: Record<string, string> = {
  // ---------- sidebar, header, list ----------
  "Network": "网络",
  "Speed limit": "限速",
  "No limit": "不限速",
  "Idle": "空闲",
  "Settings": "设置",
  "All downloads": "全部下载",
  "In progress": "进行中",
  "Completed": "已完成",
  "Failed": "失败",
  "Downloading": "下载中",
  "Queued": "排队中",
  "Paused": "已暂停",
  "Pause all": "全部暂停",
  "Resume all": "全部继续",
  "Search": "搜索",
  "Search and commands (Ctrl K)": "搜索与命令 (Ctrl K)",
  "New download (Ctrl N)": "新建下载 (Ctrl N)",
  "Minimize": "最小化",
  "Maximize": "最大化",
  "Close": "关闭",
  "No downloads yet": "还没有下载",
  "No results": "没有结果",
  "Nothing here": "这里还是空的",
  "Paste a link, drop one onto this window, or start a download in your browser.":
    "粘贴链接、把文件拖到这个窗口，或在浏览器里开始下载。",
  "Downloads in this view will show up here.": "此视图中的下载会显示在这里。",
  "No downloads match “{q}”.": "没有匹配“{q}”的下载。",
  "Clear": "清空",
  "Types": "类型",
  "Get the browser extension": "获取浏览器扩展",
  "Just now": "刚刚",
  "Yesterday": "昨天",
  "{n}m ago": "{n} 分钟前",
  "Remove finished downloads from the list (the files stay)": "把已完成的下载从列表中清除（文件仍保留）",
  "Drop to download": "拖到这里下载",
  "SwiftDL will fetch the file's details first": "SwiftDL 会先获取文件信息",
  "Connecting…": "连接中…",
  "Finishing…": "正在完成…",
  "Queued · #{n}": "排队中 · 第 {n} 位",
  "from {host}": "来自 {host}",
  "{n} active · {size} left": "{n} 个下载中 · 剩余 {size}",
  "{n} active, {q} queued · {size} left": "{n} 个下载中，{q} 个排队 · 剩余 {size}",
  "{q} queued": "{q} 个排队",

  // ---------- inspector ----------
  "Progress": "进度",
  "Speed": "速度",
  "Details": "详情",
  "Peak {v}": "峰值 {v}",
  "Size": "大小",
  "Finished": "完成于",
  "Checksum": "校验",
  "SHA-256 matches": "SHA-256 校验通过",
  "Downloaded": "已下载",
  "Time left": "剩余时间",
  "Connections": "连接数",
  "Location": "位置",
  "Source": "来源",
  "Resumable": "可续传",
  "Yes": "是",
  "No, the server doesn't support it": "否，服务器不支持",
  "Added": "添加于",
  "Error": "错误",
  "Open": "打开",
  "Download in browser": "用浏览器下载",
  "Retry": "重试",
  "Pause": "暂停",
  "Resume": "继续",
  "Show in folder": "在文件夹中显示",
  "More": "更多",
  "Copy path": "复制路径",
  "Copy link": "复制链接",
  "Close (Esc)": "关闭 (Esc)",
  "{a} of {b}": "{a} / {b}",

  // ---------- menus ----------
  "Download next": "下一个下载",
  "Replace link from clipboard": "从剪贴板替换链接",
  "Remove…": "移除…",
  "Cancel download…": "取消下载…",
  "Custom…": "自定义…",
  "{n} downloads selected": "已选中 {n} 个下载",
  "Pause {n}": "暂停 {n} 个",
  "Resume {n}": "继续 {n} 个",
  "Remove {n}…": "移除 {n} 个…",
  "Remove {n}": "移除 {n} 个",

  // ---------- toasts ----------
  "Link copied": "链接已复制",
  "Path copied": "路径已复制",
  "Folder path copied": "文件夹路径已复制",
  "Folder path copied, paste it into the picker": "文件夹路径已复制，请粘贴到选择框中",
  "Will download next": "将下一个下载",
  "It's not waiting in the queue": "它不在等待队列中",
  "Copy the new link first, then choose this again": "请先复制新链接，再选一次此项",
  "Link replaced, resuming": "链接已替换，正在继续",
  "Settings saved": "设置已保存",
  "Speed limited to {v}/s": "速度已限制为 {v}/s",
  "Speed limit removed": "已取消限速",
  "Cleared {n} from the list": "已从列表清除 {n} 个",
  "Removed {n} downloads": "已移除 {n} 个下载",
  "Removed from list": "已从列表移除",
  "Download cancelled": "下载已取消",
  "Connected in {browser}": "已连接到 {browser}",
  "Downloading {name}": "正在下载 {name}",
  "Downloading {name} from {n} addresses": "正在从 {n} 个地址下载 {name}",
  "{name} added for later": "{name} 已加入稍后下载",
  "Adding {n} download": "正在添加 {n} 个下载",
  "Adding {n} downloads": "正在添加 {n} 个下载",
  "Moved {a} to {b}": "已将 {a} 移到 {b}",
  "No link on the clipboard": "剪贴板里没有链接",
  "No links found in what you pasted": "粘贴的内容里没有找到链接",
  "Update failed: {e}": "更新失败：{e}",
  "Couldn't copy: select the text instead": "复制失败，请手动选择文本复制",
  "Opened Firefox Add-ons. Click “Add to Firefox” there.": "已打开 Firefox 附加组件页面，请在那里点击“添加到 Firefox”。",
  "Opened the extension page. Click “Add to browser” there.": "已打开扩展页面，请在那里点击“添加到浏览器”。",
  "Couldn't reach that link: {e}": "无法访问该链接：{e}",
  "Couldn't read that Metalink: {e}": "无法读取该 Metalink：{e}",
  "Couldn't read that playlist: {e}": "无法读取该播放列表：{e}",
  "Couldn't read that page: {e}": "无法读取该网页：{e}",

  // ---------- delete dialog ----------
  "Remove download?": "移除下载？",
  "Cancel this download?": "取消这个下载？",
  "Remove from list?": "从列表中移除？",
  "“{f}” will stop and its partial data will be deleted.": "“{f}”将停止，已下载的部分会被删除。",
  "“{f}” will be removed from SwiftDL.": "“{f}”将从 SwiftDL 中移除。",
  "Also delete the file from disk": "同时删除磁盘上的文件",
  "Remove": "移除",
  "Cancel download": "取消下载",
  "Cancel": "取消",
  "Save": "保存",
  "Done": "完成",
  "Remove {n} downloads?": "移除 {n} 个下载？",
  "{n} still running or waiting will stop and their partial data will be deleted. The rest will be removed from SwiftDL.":
    "其中 {n} 个正在运行或等待的任务会停止，已下载的部分会被删除；其余的将从 SwiftDL 中移除。",
  "{n} downloads will be removed from SwiftDL.": "{n} 个下载将从 SwiftDL 中移除。",

  // ---------- command palette ----------
  "Search downloads or type a command…": "搜索下载或输入命令…",
  "navigate": "移动",
  "select": "选择",
  "close": "关闭",
  "Downloads": "下载",
  "Actions": "操作",
  "Navigation": "导航",
  "New download": "新建下载",
  "Pause all downloads": "暂停全部下载",
  "Resume all downloads": "继续全部下载",
  "Limit speed to {v}/s": "限速为 {v}/s",
  "Remove speed limit": "取消限速",
  "Open settings": "打开设置",
  "Set up browser extension": "设置浏览器扩展",
  "Go to {view}": "前往{view}",
  "No results for “{q}”": "没有匹配“{q}”的结果",

  // ---------- new download window ----------
  "Paste a link…": "粘贴链接…",
  "File name": "文件名",
  "Paste from clipboard": "从剪贴板粘贴",
  "Find files on a page": "在网页中查找文件",
  "List the files a web page links to": "列出网页链接到的文件",
  "Download later": "稍后下载",
  "Download": "下载",
  "Fetching file details…": "正在获取文件信息…",
  "SwiftDL checks the file's name and size before downloading.": "SwiftDL 会在下载前检查文件名和大小。",
  "Unknown size": "大小未知",
  "Up to {n} connections": "最多 {n} 个连接",
  "Single connection, no resume": "单连接，不支持续传",
  "Paste a web link (http://, https:// or ftp://) or a magnet link":
    "请粘贴网页链接（http://、https:// 或 ftp://）或磁力链接",

  // ---------- find files on a page ----------
  "Paste a page address…": "粘贴网页地址…",
  "Select all": "全选",
  "Select none": "取消全选",
  "All files": "全部文件",
  "Every link": "所有链接",
  "Nothing here.": "这里什么都没有。",
  "Reading the page…": "正在读取网页…",
  "{n} files on this page": "此网页有 {n} 个文件",
  "No links found on this page": "此网页没有找到链接",
  "Download {n} file": "下载 {n} 个文件",
  "Download {n} files": "下载 {n} 个文件",

  // ---------- playlist ----------
  "Playlist": "播放列表",
  "Video, up to 1080p": "视频，最高 1080p",
  "Video, best available": "视频，最佳画质",
  "Audio only": "仅音频",
  "Reading the playlist…": "正在读取播放列表…",
  "{n} videos": "{n} 个视频",
  "Download {n} video": "下载 {n} 个视频",
  "Download {n} videos": "下载 {n} 个视频",

  // ---------- browser integration ----------
  "Connect your browser": "连接你的浏览器",
  "Catch downloads automatically and get a download button on videos":
    "自动接管浏览器下载，并在视频上添加下载按钮",
  "Add to {browser}": "添加到 {browser}",
  "Add the extension": "添加扩展",
  "Dismiss": "关闭",
  "Not connected yet": "尚未连接",
  "Click Add next to a browser below": "点击下方浏览器旁的“添加”",
  "Connected in {names}": "已连接到 {names}",
  "Last active {t}": "最近活动 {t}",
  "Connected · last active {t}": "已连接 · 最近活动 {t}",
  "Not installed": "未安装",
  "Installed": "已安装",
  "Installed · asks to enable the extension on next start": "已安装 · 下次启动时会提示启用扩展",
  "Open in {browser}": "在 {browser} 中打开",
  "Waiting for the extension to connect…": "等待扩展连接…",
  "Add the browser extension": "添加浏览器扩展",
  "The extension came with SwiftDL. Add it in four steps; this window notices as soon as it connects.":
    "扩展随 SwiftDL 一起提供，四步即可添加；连接成功后此窗口会自动识别。",
  "Open the extensions page": "打开扩展管理页面",
  // Two halves of the step as the page ships it ("Type <code>…</code> in the
  // address bar"); the script fills the step in itself once the guide opens.
  "Type": "在地址栏输入",
  "in the address bar": "",
  "Type {page} in the address bar": "在地址栏输入 {page}",
  "Type {page} in the address bar, or open it in {browser}:": "在地址栏输入 {page}，或在 {browser} 中打开：",
  "Turn on Developer mode": "开启开发者模式",
  "The switch is in the top-right corner of that page": "开关位于该页面右上角",
  "Click Load unpacked": "点击“加载已解压的扩展程序”",
  "A folder picker opens": "会弹出文件夹选择框",
  "Choose SwiftDL's extension folder": "选择 SwiftDL 的扩展文件夹",
  "The path is already copied, so paste it into the picker": "路径已复制，直接粘贴到选择框中",
  "Use this folder rather than a downloaded copy: it stays in place while SwiftDL is installed and is refreshed when SwiftDL updates.":
    "请使用这个文件夹，而不是另外下载的副本：它在 SwiftDL 安装期间一直留在原位，并随 SwiftDL 更新而刷新。",
  "Seeing two download windows?": "出现了两个下载窗口？",
  "Turn off “Ask where to save each file before downloading” in your browser's download settings. The browser asks before SwiftDL can take over.":
    "请在浏览器的下载设置中关闭“下载前询问每个文件的保存位置”。浏览器会在 SwiftDL 接手前先询问。",
  "Firefox:": "Firefox：",
  "Firefox Add-ons": "Firefox 附加组件",
  "Firefox: open <code>about:debugging</code>, choose This Firefox, then Load Temporary Add-on and pick <code>manifest.json</code> in the folder below":
    "Firefox：打开 <code>about:debugging</code>，选择“此 Firefox”，再点“临时载入附加组件”，选择下面文件夹中的 <code>manifest.json</code>",
  "get it from": "请从",
  "instead.": "获取。",
  "Open extension folder": "打开扩展文件夹",

  // ---------- settings ----------
  "General": "常规",
  "Browser": "浏览器",
  "About": "关于",
  "Theme": "主题",
  "System follows your computer's light or dark setting": "跟随系统的浅色或深色设置",
  "System": "跟随系统",
  "Light": "浅色",
  "Dark": "深色",
  "Interface size": "界面大小",
  "Makes everything in the main window larger or smaller": "调整主窗口中所有内容的大小",
  "Language": "语言",
  "Chinese": "简体中文",
  "The interface language. Applied at once.": "界面语言，立即生效。",
  "Download folder": "下载文件夹",
  "Change…": "更改…",
  "Sort by file type": "按文件类型分类",
  "Save videos, music, programs and archives into their own folders":
    "把视频、音乐、程序和压缩包分别存入各自的文件夹",
  "Categories": "分类",
  "Folders and file types for each category": "每个分类的文件夹与文件类型",
  "Your own folders and file types": "你自定义的文件夹与文件类型",
  "Edit…": "编辑…",
  "Category": "分类",
  "Folder": "文件夹",
  "File types": "文件类型",
  "A folder name goes inside the download folder; a full path can be anywhere. Empty saves into the download folder.":
    "文件夹名会建在下载文件夹内；完整路径可以放在任何位置。留空则存入下载文件夹。",
  "Restore defaults": "恢复默认",
  "Choose a folder": "选择文件夹",
  "Confirm browser downloads": "确认浏览器下载",
  "Show New download before a download from the browser starts":
    "浏览器发起的下载开始前，先显示“新建下载”窗口",
  "Video links": "视频链接",
  "What to do when you download a video. Skip the window to start right away.":
    "下载视频时的处理方式。跳过窗口即立即开始。",
  "Ask each time": "每次询问",
  "Up to 1080p": "最高 1080p",
  "Best available": "最佳画质",
  "Subtitles": "字幕",
  "Languages to add, like en or en, hi": "要嵌入的字幕语言，例如 en 或 en, hi",
  "None": "无",
  "Sponsor segments": "赞助片段",
  "Sponsor reads in YouTube videos, found by SponsorBlock":
    "YouTube 视频中的赞助口播片段，由 SponsorBlock 识别",
  "Keep": "保留",
  "Mark as chapters": "标记为章节",
  "Cut out": "剪掉",
  "Title and cover": "标题与封面",
  "Save the title, channel, chapters and thumbnail into video and music files":
    "把标题、频道、章节和缩略图写入视频与音乐文件",
  "Notifications": "通知",
  "Notify me when a download finishes": "下载完成时通知我",
  "Start with the computer": "随系统启动",
  "Open quietly in the tray at sign-in, so the browser extension always has SwiftDL to send downloads to":
    "登录时静默在托盘中启动，让浏览器扩展随时可以把下载发给 SwiftDL",
  "Watch the clipboard": "监听剪贴板",
  "When you switch to SwiftDL after copying a download link, offer to download it":
    "复制下载链接后切回 SwiftDL 时，提示下载它",
  "Unpack archives": "自动解压",
  "When a .zip, .tar.gz or .7z finishes, unpack it into a folder beside it":
    ".zip、.tar.gz 或 .7z 下载完成后，解压到它旁边的文件夹",
  "After a torrent finishes": "种子下载完成后",
  "Sharing it back helps others download it. The download is ready either way.":
    "做种能帮助其他人下载。无论是否做种，文件都已经就绪。",
  "Stop sharing": "停止做种",
  "Until ratio 1": "分享率到 1",
  "Until ratio 2": "分享率到 2",
  "Keep sharing": "一直做种",
  "Show a window for each download": "每个下载显示独立窗口",
  "Progress, connections and a \"Download complete\" summary": "进度、连接数，以及“下载完成”摘要",
  "Keep running in the tray": "在托盘中继续运行",
  "Closing the window keeps downloads and browser integration going":
    "关闭窗口后，下载和浏览器集成会继续进行",
  "Connections per download": "每个下载的连接数",
  "More connections are faster on servers that limit each one":
    "在限制单连接速度的服务器上，更多连接会更快",
  "Simultaneous downloads": "同时进行的下载数",
  "Others wait in the queue": "其余下载在队列中等待",
  "Shared across all downloads": "所有下载共享此上限",
  "Custom": "自定义",
  "Proxy": "代理",
  "Like http://127.0.0.1:8080 or socks5://127.0.0.1:1080. Empty follows your system. Restart SwiftDL to apply.":
    "例如 http://127.0.0.1:8080 或 socks5://127.0.0.1:1080。留空则跟随系统。重启 SwiftDL 后生效。",
  "Debrid service": "网盘直链服务",
  "Links from file-hosting sites the service supports download through your account there.":
    "所支持网盘站点的链接会通过你在该服务的账号下载。",
  "Debrid API token": "网盘服务 API 令牌",
  "From the service's account page: real-debrid.com/apitoken, alldebrid.com/apikeys or premiumize.me/account.":
    "在服务的账号页面获取：real-debrid.com/apitoken、alldebrid.com/apikeys 或 premiumize.me/account。",
  "Not used": "未使用",
  "Network address": "网络地址",
  "Send downloads out only from this address, such as your VPN's. If it goes away, downloads stop instead of using another route. Restart SwiftDL to apply.":
    "只从这个地址（例如 VPN 的地址）发出下载。该地址消失时下载会停止，而不会改用其他线路。重启 SwiftDL 后生效。",
  "Any": "任意",
  "AI assistants": "AI 助手",
  "Connect an AI assistant": "连接 AI 助手",
  "Let Claude and other assistants add downloads and check on them, through MCP":
    "通过 MCP 让 Claude 等助手添加下载并查看进度",
  "Set up…": "设置…",
  "Your phone": "手机",
  "Connect your phone": "连接手机",
  "Send links to this PC and follow downloads from your phone, on the same Wi-Fi":
    "在同一 Wi-Fi 下，用手机把链接发到这台电脑并查看下载",
  "Show code…": "显示二维码…",
  "Local API": "本地 API",
  "aria2-compatible API": "兼容 aria2 的 API",
  "Lets tools like AriaNg and scripts control SwiftDL. Local only, and every call needs the secret. Restart SwiftDL to apply.":
    "允许 AriaNg 等工具和脚本控制 SwiftDL。仅限本机，每次调用都需要密钥。重启 SwiftDL 后生效。",
  "Port": "端口",
  "Open http://127.0.0.1:6800 for the web remote": "打开 http://127.0.0.1:6800 使用网页遥控",
  "Secret": "密钥",
  "Used as token:SECRET in each call": "每次调用以 token:SECRET 形式携带",
  "Made when you turn it on": "开启时自动生成",
  "Allow other devices on my network": "允许我网络中的其他设备",
  "For a phone. Anyone on your Wi-Fi who knows the secret could control SwiftDL, and the connection isn't encrypted, so only use a network you trust. Needs a secret of 12 or more characters.":
    "用于手机。同一 Wi-Fi 下知道密钥的人都能控制 SwiftDL，且连接未经加密，请只在可信网络中使用。需要至少 12 个字符的密钥。",
  "Automation": "自动化",
  "When all downloads finish": "所有下载完成时",
  "Happens once, then goes back to doing nothing": "只执行一次，之后恢复为不做任何操作",
  "Nothing": "不做任何操作",
  "Quit SwiftDL": "退出 SwiftDL",
  "Sleep": "睡眠",
  "Shut down": "关机",
  "Start the queue at": "队列开始时间",
  "Downloads wait until this time, once": "下载会等到这个时间，仅一次",
  "Off": "关闭",
  "Browser extension": "浏览器扩展",
  "The extension sends browser downloads to SwiftDL, with your cookies so downloads behind a login work, and adds a download button to videos.":
    "扩展会把浏览器下载交给 SwiftDL，并带上你的 Cookie，让需要登录的下载也能进行，还会在视频上添加下载按钮。",
  "Ask where to save each file before downloading": "下载前询问每个文件的保存位置",
  "Browser still asks where to save? Turn off": "浏览器仍在询问保存位置？请关闭",
  "in its download settings, so only SwiftDL asks.": "在浏览器的下载设置中，让只有 SwiftDL 来询问。",
  "Offer the extension automatically": "自动提示安装扩展",
  "Supported browsers ask once, the next time they start": "支持的浏览器会在下次启动时询问一次",
  "Fast, resumable downloads with many connections at once.": "多连接、可续传的高速下载。",
  "Free and open source.": "自由且开源。",
  "Debug log": "调试日志",
  "What SwiftDL did and any errors. Attach it when you report a bug.":
    "SwiftDL 的操作记录和错误信息。反馈问题时可以附上。",
  "Open log": "打开日志",
  "Version {v}": "版本 {v}",
  "Downloads wait until {t}": "下载会等到 {t}",
  "Web remote: {url}   ·   For tools: /jsonrpc": "网页遥控：{url}   ·   工具接口：/jsonrpc",

  // ---------- phone ----------
  "Join the same Wi-Fi as this PC.": "连接到与这台电脑相同的 Wi-Fi。",
  "Point your phone's camera at the code and open the link.": "用手机相机扫描二维码，打开链接。",
  "Add it to your home screen to come back in one tap.": "添加到主屏幕，下次一点即可打开。",
  "Anyone who scans this code on your Wi-Fi can control SwiftDL. To stop that, change the secret in Local API below.":
    "同一 Wi-Fi 下扫到这个二维码的人都能控制 SwiftDL。要停止这样做，请在下面的本地 API 中更换密钥。",
  "SwiftDL needs to restart once to open the connection for your phone. Downloads continue after the restart.":
    "SwiftDL 需要重启一次，才能为你的手机打开连接。重启后下载会继续。",
  "Restart SwiftDL": "重启 SwiftDL",
  "This PC doesn't seem to be on a network right now. Connect it to Wi-Fi or a cable, then try again.":
    "这台电脑当前似乎不在网络上。请连接 Wi-Fi 或网线后重试。",
  "Your phone opens a page from SwiftDL over your Wi-Fi: paste a link there and it downloads on this PC, and you can follow and pause downloads.":
    "手机可通过 Wi-Fi 打开 SwiftDL 的页面：在那里粘贴链接就会在这台电脑上下载，也能查看和暂停下载。",
  "This turns on the Local API for your network, with a long random secret. Only do this on a network you trust: the connection isn't encrypted.":
    "这会为你的网络开启本地 API，并生成一个长随机密钥。请只在可信网络中使用：连接未加密。",
  "Turn on and show the code": "开启并显示二维码",
  "Turn on": "开启",

  // ---------- AI assistant ----------
  "An assistant like Claude can then download links for you (\"download this video in 1080p\") and tell you how your downloads are going. Downloads run in SwiftDL as usual.":
    "之后你可以让 Claude 等助手帮你下载链接（“把这个视频下成 1080p”），并询问下载进度。下载仍在 SwiftDL 中进行。",
  "This turns on the Local API on this PC only, with a random secret.":
    "这只会在本机开启本地 API，并使用随机密钥。",
  "SwiftDL needs to restart once to open the connection. Downloads continue after the restart.":
    "SwiftDL 需要重启一次以打开连接。重启后下载会继续。",
  "Claude Desktop and other apps": "Claude Desktop 及其他应用",
  "In Claude Desktop, add this in Settings → Developer → Edit Config, then restart it. Then try: \"Download the latest Ubuntu ISO with SwiftDL.\"":
    "在 Claude Desktop 中，把这段内容加到 设置 → 开发者 → 编辑配置，然后重启它。之后可以试试：“用 SwiftDL 下载最新的 Ubuntu ISO。”",
  "Copied": "已复制",
  "Copy": "复制",

  // ---------- updates ----------
  "SwiftDL {v} is available": "SwiftDL {v} 已发布",
  "Downloading the update…": "正在下载更新…",
  "You have {v}": "当前版本 {v}",
  "What's new": "更新内容",
  "Install and restart": "安装并重启",
  "Get it": "获取",
  "Skip this version": "跳过此版本",

  // ---------- download windows (download.ts) ----------
  "Getting file details…": "正在获取文件信息…",
  "Address": "地址",
  "Save to": "保存到",
  "Change": "更改",
  "Mirrors": "镜像",
  "Other addresses of the same file. The parts are shared between all of them, and a failing one is skipped.":
    "同一文件的其他地址。各部分会在所有地址间共享，失效的地址会被跳过。",
  "Optional: other links to the same file": "可选：同一文件的其他链接",
  "Optional: paste it to check the file": "可选：粘贴以校验文件",
  "Start download": "开始下载",
  "Checking…": "检查中…",
  "Resumable · up to {n} connections": "可续传 · 最多 {n} 个连接",
  "Can't resume · 1 connection": "不可续传 · 1 个连接",
  "Couldn't reach the file: {e}": "无法访问该文件：{e}",
  "Couldn't add the download: {e}": "无法添加下载：{e}",
  "This download is no longer available.": "这个下载已不可用。",
  "A SHA-256 is 64 letters and digits": "SHA-256 由 64 位字母和数字组成",
  "Mirrors are http(s) links, separated by spaces or commas": "镜像需为 http(s) 链接，用空格或逗号分隔",
  "Getting video details…": "正在获取视频信息…",
  "Asking {site} about this video… {n} s": "正在向 {site} 查询这个视频… {n} 秒",
  "Quality": "画质",
  "Selected": "已选",
  "All": "全部",
  "{n} of {m} files · {size}": "{m} 个文件中的 {n} 个 · {size}",
  "{n} of {m} file · {size}": "{m} 个文件中的 {n} 个 · {size}",
  "{n} selected": "已选 {n} 个",
  "Magnet link": "磁力链接",
  "Torrent": "种子",
  "Asking peers for the details…": "正在向其他节点查询信息…",
  "Reading the torrent…": "正在读取种子…",
  "Finding peers who share it. This can take a few seconds.":
    "正在寻找分享该文件的节点，可能需要几秒钟。",
  "Reading the file list…": "正在读取文件列表…",
  "Download complete": "下载完成",
  "Download failed": "下载失败",
  "Starting…": "正在开始…",
  "Waiting in queue": "排队等待",
  "Files": "文件",
  "Supported": "支持",
  "Not supported by this server": "此服务器不支持",
  "{n} connection": "{n} 个连接",
  "{n} connections": "{n} 个连接",
  "{v} left": "剩余 {v}",
  "Finished {t}": "完成于 {t}",
  "Part": "分片",
  "Received": "已接收",
  "Status": "状态",
  "Receiving": "接收中",
  "Parts appear once the download starts.": "下载开始后会显示各个分片。",
  "Show details": "显示详情",
  "Hide details": "隐藏详情",
  "Chosen in the browser": "在浏览器中选择",
  "Cancel download?": "取消下载？",

  // ---------- categories ----------
  "Video": "视频",
  "Music": "音乐",
  "Programs": "程序",
  "Compressed": "压缩包",
  "Documents": "文档",
  "Images": "图片",
  "Other": "其他",

  // ---------- added upstream in 0.6.5: queues, daily window, filtering ----------
  "Queue": "队列",
  "Download queue": "下载队列",
  "Default": "默认",
  "Named queues": "命名队列",
  "Named queues and limits": "命名队列与上限",
  "Use one unique queue per line: name = limit (1–10).": "每行一个队列，格式：名称 = 上限（1–10）。",
  "Large files = 1": "大文件 = 1",
  "Daily download window": "每日下载时间窗",
  "Daily window start": "时间窗开始",
  "Daily window end": "时间窗结束",
  "Start queue at": "队列启动于",
  "Set both daily window times, or clear both.": "时间窗的两个时间要么都填，要么都清空。",
  "Filter found links": "筛选找到的链接",
  "Filter by name or address…": "按名称或地址筛选…",
  "Page address": "页面地址",
  "Start over": "重新开始",
  "File": "文件",
  "Increase simultaneous downloads": "增加同时下载数",
  "Decrease simultaneous downloads": "减少同时下载数",
  "Increase connections per download": "增加每个下载的连接数",
  "Decrease connections per download": "减少每个下载的连接数",
  "One per line as name = limit, for example Large files = 1. The overall simultaneous-download limit still applies. Removed queues move their downloads to Default.":
    "每行一个，格式为「名称 = 上限」，例如「大文件 = 1」。总的同时下载上限依然生效。删除队列后，其中的下载会移回「默认」。",
  "Queued downloads start only between these times. Running downloads continue after the window ends. Leave both empty for anytime.":
    "排队中的下载只在这个时间段内启动；正在下载的任务会继续，不受时间窗结束影响。两个都留空表示不限时间。",
  "to": "至",
  // ---------- added upstream in 0.6.6 / 0.6.7: sorting, missing files, update settings ----------
  "Sort downloads": "排序下载列表",
  "Name": "名称",
  "Date": "日期",
  "Missing file": "文件缺失",
  "Updates": "更新",
  "Check for updates automatically": "自动检查更新",
  "Look for a newer release when SwiftDL starts and every so often":
    "在 SwiftDL 启动时以及此后定期查找新版本",
  "Check interval": "检查间隔",
  "How often to look for a newer release": "多久查找一次新版本",
  "Every hour": "每小时",
  "Every 6 hours": "每 6 小时",
  "Every 12 hours": "每 12 小时",
  "Every 24 hours": "每 24 小时",
  "Update status": "更新状态",
  "Check for updates to see whether a newer release is available.":
    "检查更新，查看是否有新版本可用。",
  "Check for updates": "检查更新",
  "Checking the download…": "正在校验下载的更新…",
  "Installing update. SwiftDL will restart.": "正在安装更新，SwiftDL 将重新启动。",
  "Update download": "下载更新",
  "Update failed": "更新失败",
  "Open release page": "打开发布页",
  "SwiftDL is up to date.": "SwiftDL 已是最新版本。",
  "Couldn't skip this version": "无法跳过此版本",
  "Couldn't check for updates: {e}": "无法检查更新：{e}",
  "Version {v} is available.": "有新版本 {v} 可用。",
  "You have version {v}.": "当前版本是 {v}。",
  "Version {v} is skipped. Check for updates to look again.":
    "已跳过版本 {v}。点「检查更新」可重新查看。",
};

// Strings with values in them: {name} in the key is captured from the text
// and put back, by name, in the translation.
interface Pattern { re: RegExp; zh: string; names: string[]; weight: number }

const RE_SPECIAL = /[.*+?^${}()|[\]\\]/g;
const escapeRe = (s: string) => s.replace(RE_SPECIAL, "\\$&");

let exact: Map<string, string> | null = null;
let patterns: Pattern[] = [];

function build() {
  exact = new Map();
  patterns = [];
  for (const [en, zh] of Object.entries(ZH)) {
    if (!en.includes("{")) { exact.set(en, zh); continue; }
    const names: string[] = [];
    const body = en.split(/\{(\w+)\}/).map((part, i) => {
      if (i % 2 === 0) return escapeRe(part);
      names.push(part);
      return "(.+?)";
    }).join("");
    patterns.push({ re: new RegExp(`^${body}$`), zh, names, weight: en.replace(/\{\w+\}/g, "").length });
  }
  // The most literal text wins, so "{n} of {m} files · {size}" is tried
  // before the general "{a} of {b}".
  patterns.sort((a, b) => b.weight - a.weight);
}

let lang: Lang = "en";
let observer: MutationObserver | null = null;

/** The language to use, from the setting and the system's own. */
export function effectiveLang(setting?: string): Lang {
  if (setting === "en" || setting === "zh") return setting;
  const sys = (navigator.languages?.[0] || navigator.language || "en").toLowerCase();
  return sys.startsWith("zh") ? "zh" : "en";
}

/** Turns translation on for `l` (and off for English). */
export function setLang(l: Lang) {
  lang = l;
  document.documentElement.lang = l === "zh" ? "zh-CN" : "en";
  if (!exact) build();
  if (observer) { observer.disconnect(); observer = null; }
  if (l !== "zh") return;
  localizeDom();
  observer = new MutationObserver((records) => {
    for (const r of records) {
      if (r.type === "characterData") { translateNode(r.target as Text); continue; }
      for (const n of r.addedNodes) localizeDom(n);
    }
  });
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
}

export const currentLang = (): Lang => lang;

// One English word, two meanings: the download window's "Resume" row is about
// the server supporting resuming, not the button that continues a download.
const ZH_KV: Record<string, string> = { "Resume": "续传" };

// Durations are built by util.ts, which calls tf() itself: a "{s}s" pattern
// loose enough to catch "49s" would also catch a speed like "12 MB/s".
const ZH_FMT: Record<string, string> = {
  "{h}h {m}m": "{h} 小时 {m} 分",
  "{m}m {s}s": "{m} 分 {s} 秒",
  "{s}s": "{s} 秒",
};

/** A translation for text this code builds itself, with its values filled in. */
export function tf(key: string, vars: Vars): string {
  const zh = ZH_FMT[key];
  return fill(lang === "zh" && zh ? zh : key, vars);
}

/** The translation of `s`, with `{name}` values filled in from `vars`. */
export function t(s: string, vars?: Vars, ctx?: "kv"): string {
  if (ctx === "kv" && lang === "zh" && ZH_KV[s]) return ZH_KV[s];
  const out = translate(s);
  return vars ? fill(out, vars) : out;
}

function fill(s: string, vars: Vars): string {
  return s.replace(/\{(\w+)\}/g, (all, name) => (name in vars ? String(vars[name]) : all));
}

function translate(s: string): string {
  if (lang !== "zh" || !s) return s;
  if (!exact) build();
  const hit = exact!.get(s);
  if (hit !== undefined) return hit;
  if (!patterns.length) return s;
  for (const p of patterns) {
    const m = p.re.exec(s);
    if (m) {
      let out = p.zh;
      p.names.forEach((name, i) => { out = out.split(`{${name}}`).join(m[i + 1]); });
      return out;
    }
  }
  return s;
}

// Text that is the user's own (file names, links, paths) or a machine value
// (an option's value, a code sample) is left alone. Attributes on inputs are
// fair game (a placeholder like "Paste a link…" is interface text); the ones
// that carry a file name or a path are not.
const SKIP_TEXT = "input,textarea,option,pre,code,.r-name,.ins-title,.gn,.code,.path,.phone-url";
const SKIP_ATTR = "pre,code,.code,.r-name,.ins-title,.gn,.path,.phone-url,.t-file span";

function translateNode(node: Text) {
  const raw = node.nodeValue;
  if (!raw) return;
  const parent = node.parentElement;
  if (!parent || parent.closest(SKIP_TEXT)) return;
  const m = /^(\s*)([\s\S]*\S)(\s*)$/.exec(raw);
  if (!m) return;
  const out = translate(m[2]);
  if (out !== m[2]) node.nodeValue = m[1] + out + m[3];
}

const ATTRS = ["title", "placeholder", "aria-label"];

/** Translates the text and the title/placeholder attributes under `root`. */
export function localizeDom(root: Node = document.body) {
  if (lang !== "zh") return;
  if (root instanceof Element || root instanceof DocumentFragment) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) translateNode(n as Text);
    const els = root instanceof Element ? [root, ...root.querySelectorAll("*")] : [...root.querySelectorAll("*")];
    for (const el of els) {
      if (el.closest(SKIP_ATTR)) continue;
      for (const a of ATTRS) {
        const v = el.getAttribute(a);
        if (!v) continue;
        const out = translate(v);
        if (out !== v) el.setAttribute(a, out);
      }
    }
  }
  if (root instanceof Text) translateNode(root);
}
