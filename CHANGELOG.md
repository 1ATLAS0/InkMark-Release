# InkMark 更新日志 / Release Notes

## 1.2.0 — 2026-12-04 (Windows / Android)

### 中文

#### 功能更新

- **界面与主题**：Android 更新界面并新增主题预览页，调整 InkMark 浅色和深色主题。
- **Android 编辑**：新增保存按钮和未保存提示。
- **Windows 继续阅读**：重新打开文档时，可回到上次阅读的位置。
- **Windows 表格编辑**：支持批量复制、插入和删除行列，以及单元格内快速换行。
- **Windows HTML 标记**：调淡编辑时的标签颜色，让正文更易阅读。

#### 问题修复

- 修复 Android 更新弹窗样式和部分公式显示问题。
- 修复 Windows 远程保存弹窗被遮挡及表格位置输入框出现双边框的问题。

### English

#### Feature updates

- **Interface and themes**: Updated the Android interface and added a theme preview page, along with refinements to InkMark Light and Dark.
- **Android editing**: Added a Save button and an unsaved-changes prompt.
- **Reading resume on Windows**: Return to your last reading position when you reopen a document.
- **Table editing on Windows**: Duplicate, insert, or delete multiple rows or columns, and add cell line breaks with a shortcut.
- **HTML markers on Windows**: HTML tags are less prominent while editing, making the text easier to read.

#### Bug fixes

- Fixed update dialog styling and some equation rendering issues on Android.
- Fixed overlapping remote save dialogs and an extra border on the table position field on Windows.

## 1.1.2 — 2026-11-24 (Windows / Android)

### 中文

#### 功能更新

- **HTML 标记显示**：实时预览中行内 HTML 标记默认隐藏，聚焦或悬停时显示，并新增“始终显示 HTML 标记”开关。
- **主题引导**：桌面端首次启动时提供主题选择引导，可即时预览并切换浅色或深色风格。

#### 问题修复

- 修复撤销和反撤销视图定位异常的问题。
- 修复行内时间文本颜色错误、Android 系统栏配色同步等若干已知问题。

### English

#### Feature updates

- **HTML markers**: Inline HTML tags are hidden by default in live preview, appear on focus or hover, and can be kept visible with the new "Always Show HTML Markers" option.
- **Theme onboarding**: Desktop shows a theme picker on first launch with live preview.

#### Bug fixes

- Fixed undo and redo view positioning issues.
- Fixed incorrect color on inline timestamps, Android system bar theme sync, and other known issues.

## 1.1.1 — 2026-11-12 (Windows / Android)

### 中文

#### 功能更新

- **主题优化**：InkMark 浅色、深色主题重新调整配色，正文、标题、引用、行内代码、代码块与表格显示更统一。

#### 问题修复

- 修复若干已知问题，提升主题切换、窗口按钮显示与最近记录的准确性。

### English

#### Feature updates

- **Theme refinements**: Refined the InkMark Light and Dark palettes for more consistent body text, headings, quotes, inline code, code blocks and tables.

#### Bug fixes

- Fixed a number of known issues affecting theme switching, window controls and recent-file accuracy.

## 1.1.0 — 2026-11-12 (Windows / Android)

### 中文

#### 功能更新

- **远程 Markdown**：Windows 可通过 SSH 连接 Linux，浏览、打开、编辑并保存远程文档。
- **远程工作区**：远程目录可像本地文件夹一样浏览、搜索和管理文件，并提供内置远程保存窗口。
- **打开与最近记录**：菜单、Ctrl+O、侧栏和最近页统一提供“本机 / 远程连接”选择。
- **主题**：新增 InkMark 浅色、深色主题。

#### 问题修复

- 修复若干已知问题，提升远程连接、文件操作与界面显示的稳定性。

### English

#### Feature updates

- **Remote Markdown**: Connect to Linux over SSH on Windows to browse, open, edit and save documents.
- **Remote workspace**: Browse, search and manage remote folders like local ones, with an in-app remote save window.
- **Open and recents**: The File menu, Ctrl+O, sidebar and recent page share one local/remote chooser.
- **Themes**: New InkMark Light and Dark themes.

#### Bug fixes

- Fixed a number of known issues to improve the stability of remote connections, file operations and the interface.

## 1.0.0 — 2026-10-27 (Windows / Android)

### 中文

InkMark 1.0.0 正式发布。

InkMark 是一款面向 Windows 与 Android 的 Markdown 编辑器，专注于文档处理性能与日常编辑体验。从随手记录到技术文档，从短篇笔记到长篇阅读，InkMark 提供即时排版、清晰导航和便捷导出，让写作与整理更加从容。

#### 功能更新

- **即时排版**：以所见即所得的方式编辑 Markdown，支持标题、列表、任务清单、引用、表格、链接与图片；也可切换源码视图，直接调整文档结构。
- **公式与图表**：支持常用数学公式，以及 `\(...\)`、`\[...\]` 形式的公式内容；结合 Mermaid 图表与代码高亮，便于编写技术说明、学习笔记和项目文档。
- **文档管理**：桌面端提供多标签页、文件夹浏览、文件夹内搜索、大纲与最近打开记录，便于组织资料、查找内容和切换文档。
- **长文档体验**：围绕大文档打开、标签切换、保存与导出持续优化，减少处理过程中的等待；桌面端打开文档与导出 PDF 时显示处理状态，并支持取消操作。
- **阅读与外观**：桌面端内置 39 款浅色与深色主题，可调整字体、字号与正文宽度；统一的图标和清晰的操作状态，让常用功能更易辨认。
- **导出与分享**：支持导出 PDF 与 HTML，适用于阅读、分享和归档；支持公式、图表排版，并针对长表格优化预览与打印布局。
- **本地写作**：无需注册账号即可编辑本地文档，支持自动保存设置，文件可独立管理和备份。
- **应用内更新**：Windows 与 Android 均可检查和下载新版本，查看下载进度、取消下载，并在确认后安装；下载期间可继续编辑。
- **双端支持**：Windows 提供安装版与免安装便携版；Android 提供针对触控操作优化的编辑界面，支持从其他应用打开文档及保存到设备。

#### 问题修复

- 修复若干已知问题，提升编辑、界面与更新体验的稳定性。

欢迎使用 InkMark 1.0。后续版本将继续围绕性能、稳定性与易用性改进。

[官方网站](https://1atlas0.github.io/InkMark-Release/) · [发布仓库](https://github.com/1ATLAS0/InkMark-Release)

### English

Introducing InkMark 1.0.0, the first stable release.

InkMark is a Markdown editor for Windows and Android, with a focus on performance and ease of use. From quick notes to technical documentation and long-form reading, it brings together live formatting, clear navigation and convenient export to make writing and organizing documents easier.

#### Feature updates

- **Live formatting**: Edit Markdown in a WYSIWYG view with headings, lists, task lists, quotes, tables, links and images, or switch to source view for direct control over the document structure.
- **Math and diagrams**: Work with common mathematical notation, including `\(...\)` and `\[...\]` delimiters. Mermaid diagrams and syntax-highlighted code blocks support technical explanations, study notes and project documentation.
- **Document management**: The desktop app provides multiple tabs, folder browsing, search within folders, an outline and recent documents to help organize material, find content and move between files.
- **Long-document performance**: Improvements to document opening, tab switching, saving and export reduce waiting when working with large files. On desktop, document opening and PDF export show activity indicators and support cancellation.
- **Reading and appearance**: Choose from 39 light and dark themes on desktop, with adjustable fonts, text size and content width. Consistent icons and clear control states make everyday actions easier to identify.
- **Export and sharing**: Export to PDF or HTML for reading, sharing and archiving, with support for mathematical notation and diagrams, plus improved preview and print layouts for long tables.
- **Local writing**: Edit local documents without creating an account, configure automatic saving, and manage or back up files independently.
- **In-app updates**: Windows and Android can check for and download new versions, display download progress, cancel downloads and request confirmation before installation. Editing remains available during downloads.
- **Desktop and mobile**: Windows offers an installer and a portable edition. Android provides an interface adapted for touch, with support for opening documents from other apps and saving them to the device.

#### Bug fixes

- Fixed a number of known issues to improve the stability of editing, the interface and updates.

Welcome to InkMark 1.0. Future releases will continue to improve performance, stability and usability.

[Official website](https://1atlas0.github.io/InkMark-Release/) · [Release repository](https://github.com/1ATLAS0/InkMark-Release)
