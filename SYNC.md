# 同步上游更新

这个仓库是 [harshsinghsv/swiftdl](https://github.com/harshsinghsv/swiftdl) 的中文化副本：
在 `main` 上多了一个提交，给界面加了「系统 / English / 简体中文」的语言选项。
上游的代码和所有功能都没有改动。

中文提交在 `main` 上，所以同步时用 **rebase** 把它重放到上游最新代码之上，
历史保持一条线，不会堆积 merge 提交。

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
git rebase upstream/main      # 把中文提交搬到最新代码上面
git push --force-with-lease   # rebase 改写了历史，需要强推
```

`--force-with-lease` 比 `--force` 安全：远端若有你没见过的提交，它会拒绝覆盖。

只想看上游发不发新版、不拉代码：

```bash
gh release list -R harshsinghsv/swiftdl
```

## 遇到冲突

rebase 停下来是正常的，冲突只会出现在中文化动过的文件里：

- `app/ui/index.html` — 设置面板里「语言」那一行
- `app/ui/src/main.ts` — import、`boot()`、设置保存、`setHtml()`
- `app/ui/src/download.ts` — 分类下拉、`setTitle()`、进度行
- `app/ui/src/util.ts` — 时长与相对时间的格式化
- `app/ui/src/api.ts`、`app/ui/src/mock.ts` — `language` 字段
- `app/src-tauri/src/settings.rs` — `language` 字段与默认值
- `app/src-tauri/src/main.rs` — `tray_menu()`、启动时设语言、命令注册
- `app/src-tauri/src/manager.rs` — 通知文案

新增的 `app/ui/src/i18n.ts` 和 `app/src-tauri/src/i18n.rs` 是全新文件，不会冲突。

处理原则：**留上游的新代码，再把中文那几行补回去**，然后

```bash
git add -A
git rebase --continue
```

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

托盘菜单和系统通知由后端写，文案在调用处的 `i18n::t("English", "中文")`，
例如 `app/src-tauri/src/main.rs` 的 `tray_menu()`。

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

