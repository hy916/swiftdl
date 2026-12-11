# 同步上游更新

这个仓库是 [harshsinghsv/swiftdl](https://github.com/harshsinghsv/swiftdl) 的中文化副本。
上游没有任何本地化机制（源码里一个中文都没有，也没有 `_locales`），中文界面只存在于本仓库。

`main` 上只有一个提交，装着全部本地改动：

- **中文界面**：主窗口、设置面板、每个下载的独立窗口、托盘菜单、系统通知，
  以及浏览器扩展（`_locales` + `data-i18n`）。
- **本地修复**（上游没有的）：扩展收到消息必定回包；macOS 上窗口在主线程创建、
  置顶后取消置顶回主线程；打开进度窗口前先查窗口再拿内部锁。
- **自动更新**指向本仓库的发布页，不跟随上游英文版。

中文改动在 `main` 上，所以同步时用 **rebase** 把它重放到上游最新代码之上，
历史保持一条线，不会堆积 merge 提交。

## 一条原则：上游修过的，就交还上游

同一段时间里上游和我们可能各自修同一个 bug。0.6.5 同步时发现：本仓库 0.6.102
修的「点下载必卡死」正是上游 0.6.1 的 #32，连解法都一样（把 `category()` 提到锁外）。
这种情况一律**用上游版本、删掉我们的补丁**——否则每次同步都要多解一处冲突，
还可能出现「我们改了上游已改的代码」这种退化。

同步前先看一遍上游 CHANGELOG，凡是本仓库也修过的条目，逐条比对后决定去留。

## 远程

```
origin    git@github.com:hy916/swiftdl.git          ← 本仓库，push 用
upstream  https://github.com/harshsinghsv/swiftdl   ← 上游，只 fetch
```

换台机器克隆后，先把 upstream 配上：

```bash
git clone git@github.com:hy916/swiftdl.git
cd swiftdl
git remote add upstream https://github.com/harshsinghsv/swiftdl.git
```

## 每次同步

```bash
git fetch upstream --tags     # 取上游最新代码和版本标签，不动工作区
git branch backup/pre-sync    # 保险：出问题 git reset --hard backup/pre-sync
git rebase upstream/main      # 把中文提交搬到最新代码上面
git push --force-with-lease   # rebase 改写了历史，需要强推
```

`--force-with-lease` 比 `--force` 安全：远端若有你没见过的提交，它会拒绝覆盖。

如果 `main` 上攒了多个提交，先压成一个再 rebase，冲突就只需解一轮：

```bash
git switch -c sync/upstream-x.y.z
git reset --soft <上次同步所基于的上游标签>   # 全部改动回到暂存区
git commit -m "chore: 中文适配与本地修复"
git rebase <新的上游标签>
```

只想看上游发不发新版、不拉代码：

```bash
gh release list -R harshsinghsv/swiftdl
```

## 遇到冲突

rebase 停下来是正常的。按 0.6.5 → 0.6.7 这次实测，冲突在这 9 个文件：

| 文件 | 冲突原因 |
|---|---|
| `Cargo.toml`、`Cargo.lock`、`app/src-tauri/tauri.conf.json` | 版本号行 |
| `CHANGELOG.md` | 双方都在顶部加小节 |
| `app/src-tauri/src/main.rs`、`commands.rs` | 双方在同一处新注册/新加命令（两边都保留） |
| `app/src-tauri/src/update.rs` | 上游重写了更新流程；本地 `REPO` 常量与地址校验（取上游实现后把地址改回 `REPO`） |
| `app/ui/src/mock.ts` | `language` 字段与上游新增设置项挤在同一行 |
| `extension/manifest.json` | `__MSG_*` 与 `default_locale` 对比上游字面量 |

**`update.rs` 改完要查三处**（上游 0.6.6 加了更新下载流程，硬编码了上游仓库地址）：

- `is_official_download()` 的路径前缀用 `format!("/{REPO}/releases/download/")`；
- `from_release()` 的兜底页用 `releases_page()`，不要留 `unwrap_or("https://github.com/harshsinghsv/...")`；
- `#[cfg(test)]` 里的示例 URL 也要换成 `hy916/swiftdl`，否则 `only_the_projects_own_releases_may_install` 会挂。

自动合并也要复读的（不报冲突但容易漏）：`settings.rs`、`commands.rs`、`main.rs`、
`index.html`、`main.ts`、`api.ts`、`background.js`、`crates/engine/*`、
`.github/workflows/*`、`build.rs`。

**rebase 时 `HEAD` 是上游**（我们正被重放到它上面），所以 `<<<<<<< HEAD` 一侧是
上游代码，`>>>>>>>` 一侧才是本仓库的改动——别按 merge 的习惯读反了。

处理原则：**留上游的新代码，再把中文那几行补回去**，然后

```bash
git add -A
git rebase --continue
```

`app/ui/src/i18n.ts` 和 `app/src-tauri/src/i18n.rs`、`extension/_locales/*` 是
本仓库新增的文件，不会冲突。

## 上游新增的界面文案怎么翻

翻译层以英文原文为 key，缺翻译时直接显示英文，不会报错，所以漏翻只是不好看。
在上游代码里找到那串英文，加一行到 `app/ui/src/i18n.ts` 的 `ZH` 表：

```ts
"Export list": "导出列表",
```

带变量的文案用 `{名字}` 占位，渲染时会按名字替换，中文可以随意调整词序：

```ts
"{n} active · {size} left": "{n} 个下载中 · 剩余 {size}",
```

渲染出来的页面由 `localizeDom()` 自动覆盖文本节点和 `title` / `placeholder` /
`aria-label`，所以上游新加的纯 HTML 文案只要在 `ZH` 表里补一行就行。

托盘菜单和系统通知由后端写，文案在调用处的 `i18n::t("English", "中文")`，
例如 `app/src-tauri/src/main.rs` 的 `tray_menu()`。

扩展走浏览器自己的机制：`extension/_locales/{en,zh_CN}/messages.json` 里加同名 key，
HTML 上加 `data-i18n="key"`（或 `data-i18n-title` / `data-i18n-aria` / `data-i18n-placeholder`），
JS 里用 `t("key")`。两份 `messages.json` 的 key 必须一一对应。

## 核对翻译有没有漏

同步后跑一遍这段，把上游新增的英文文案与 `ZH` 表比对（只读，不改文件）：

```bash
python3 - <<'PY'
import re, pathlib
keys = {k for k in re.findall(r'^\s*"((?:[^"\\]|\\.)+)"\s*:', pathlib.Path('app/ui/src/i18n.ts').read_text(), re.M)}
t = pathlib.Path('app/ui/index.html').read_text()
cand = {s.strip() for s in re.findall(r'>([^<>{}]+)<', t)}
cand |= set(re.findall(r'(?:title|placeholder|aria-label)="([^"]{3,60})"', t))
print(sorted(s for s in cand if re.match(r'^[A-Za-z]', s) and s not in keys))
PY
```

## 尚未中文化

- **引擎错误信息**：代理失败、HTTP 状态码、解压失败等，来自 Rust 的
  `explain_error`，在界面之外，仍是英文。
- **浏览器扩展**（`extension/`）：保持上游原样。
- **手机网页遥控**（`app/src-tauri/src/remote.html`）：保持原样。
- **README 与文档**：仍是上游的英文原文。

## 发版（出安装包）

仓库自带的 `.github/workflows/release.yml` 在推 `v*` 标签时，会用 GitHub 的机器
（Windows / macOS / Linux 各一台）构建全平台安装包，挂到一个**草稿** Release 上，
说明文字从 `CHANGELOG.md` 取。不需要本地有 Rust 工具链。

```bash
# 1. 版本号改三处并保持一致：
#    Cargo.toml 的 workspace.package.version
#    app/src-tauri/tauri.conf.json 的 version
#    Cargo.lock 里 swiftdl-app / swiftdl-engine 两条
#    再给 CHANGELOG.md 加一节 "## [x.y.z] - 日期"，Release 说明就是这一节
# 2. 提交后打标签，标签名与版本号一致
git tag v0.6.101
git push origin main --tags
```

推完去仓库的 Actions 页面看，约二三十分钟出全平台包。构建完成是**草稿**状态，
要在 Releases 页面点 "Publish release" 才对外可见、才会被应用里的自动更新查到。

**版本号只用纯数字**，例如 `0.6.100`，不要写成 `0.6.0-zh.1`。
`update.rs` 里的版本比较是按数字段逐个比的，带字母的会被截断，
结果就是永远不提示更新。给中文版留 `+100` 的补丁号，也不会和上游将来的
`0.6.1` 撞标签名。

产物与上游一致：

| 平台 | 文件 |
| --- | --- |
| Windows x64 / ARM64 | `SwiftDL_*_x64-setup.exe`、`SwiftDL_*_x64_en-US.msi`（免管理员权限） |
| macOS（通用二进制） | `SwiftDL_*_universal.dmg` |
| Linux | `.AppImage`、`.deb`、`.rpm` |
| 浏览器扩展 | `swiftdl-extension.zip`、`swiftdl-firefox.xpi` |

