window.__INKMARK_RELEASE_DATA__ = {
  "generatedAt": "2026-12-03T16:59:03.045Z",
  "brand": {
    "name": "InkMark",
    "repo": "1ATLAS0/InkMark-Release",
    "repoUrl": "https://github.com/1ATLAS0/InkMark-Release",
    "releasesUrl": "https://github.com/1ATLAS0/InkMark-Release/releases",
    "latestApiUrl": "https://api.github.com/repos/1ATLAS0/InkMark-Release/releases/latest",
    "allReleasesApiUrl": "https://api.github.com/repos/1ATLAS0/InkMark-Release/releases"
  },
  "latest": {
    "version": "1.2.0",
    "tag": "v1.2.0",
    "releaseDate": "2026-12-04",
    "releaseUrl": "https://github.com/1ATLAS0/InkMark-Release/releases/tag/v1.2.0",
    "assets": [
      {
        "name": "inkmark-win-x64-1.2.0-setup.exe",
        "size": 129641008,
        "sizeFormatted": "123.64 MB",
        "sha256": "2c2848d535de39b254fb8aa36d1c927ac45b8ea510947047038d87e95c8afa4d",
        "downloadUrl": "https://github.com/1ATLAS0/InkMark-Release/releases/download/v1.2.0/inkmark-win-x64-1.2.0-setup.exe",
        "id": "win-setup",
        "order": 10,
        "platform": "windows",
        "kind": "installer",
        "primary": true,
        "labelZh": "安装版 (x64)",
        "labelEn": "Installer (x64)",
        "descZh": "支持 .md 文件关联与自动更新",
        "descEn": "Includes file associations and auto-update"
      },
      {
        "name": "inkmark-win-x64-1.2.0.zip",
        "size": 178183854,
        "sizeFormatted": "169.93 MB",
        "sha256": "f2a8e94957f7306a738443d60b684597a856868fb99599f5f34f5478bdf5efb0",
        "downloadUrl": "https://github.com/1ATLAS0/InkMark-Release/releases/download/v1.2.0/inkmark-win-x64-1.2.0.zip",
        "id": "win-zip",
        "order": 20,
        "platform": "windows",
        "kind": "portable",
        "primary": false,
        "labelZh": "便携版 (.zip)",
        "labelEn": "Portable (.zip)",
        "descZh": "解压即用，免安装",
        "descEn": "Extract and run anywhere"
      },
      {
        "name": "InkMark-v1.2.0-android.apk",
        "size": 9013915,
        "sizeFormatted": "8.60 MB",
        "sha256": "bf01c5af715a8ea18f2622db733445917fd0cacefdbfd2ee0d8e267e802f6406",
        "downloadUrl": "https://github.com/1ATLAS0/InkMark-Release/releases/download/v1.2.0/InkMark-v1.2.0-android.apk",
        "id": "android-release",
        "order": 30,
        "platform": "android",
        "kind": "apk-release",
        "primary": true,
        "labelZh": "正式版 (.apk)",
        "labelEn": "Official APK (.apk)",
        "descZh": "适用于 Android 手机与平板",
        "descEn": "For Android phones and tablets"
      }
    ],
    "releaseNotesMd": "# InkMark 1.2.0\n\n## 中文\n\n### 功能更新\n\n- **界面与主题**：Android 更新界面并新增主题预览页，调整 InkMark 浅色和深色主题。\n- **Android 编辑**：新增保存按钮和未保存提示。\n- **Windows 继续阅读**：重新打开文档时，可回到上次阅读的位置。\n- **Windows 表格编辑**：支持批量复制、插入和删除行列，以及单元格内快速换行。\n- **Windows HTML 标记**：调淡编辑时的标签颜色，让正文更易阅读。\n\n### 问题修复\n\n- 修复 Android 更新弹窗样式和部分公式显示问题。\n- 修复 Windows 远程保存弹窗被遮挡及表格位置输入框出现双边框的问题。\n\n## English\n\n### Feature updates\n\n- **Interface and themes**: Updated the Android interface and added a theme preview page, along with refinements to InkMark Light and Dark.\n- **Android editing**: Added a Save button and an unsaved-changes prompt.\n- **Reading resume on Windows**: Return to your last reading position when you reopen a document.\n- **Table editing on Windows**: Duplicate, insert, or delete multiple rows or columns, and add cell line breaks with a shortcut.\n- **HTML markers on Windows**: HTML tags are less prominent while editing, making the text easier to read.\n\n### Bug fixes\n\n- Fixed update dialog styling and some equation rendering issues on Android.\n- Fixed overlapping remote save dialogs and an extra border on the table position field on Windows.\n",
    "sha256SumsRaw": "2c2848d535de39b254fb8aa36d1c927ac45b8ea510947047038d87e95c8afa4d  inkmark-win-x64-1.2.0-setup.exe\nf2a8e94957f7306a738443d60b684597a856868fb99599f5f34f5478bdf5efb0  inkmark-win-x64-1.2.0.zip\nbf01c5af715a8ea18f2622db733445917fd0cacefdbfd2ee0d8e267e802f6406  InkMark-v1.2.0-android.apk"
  },
  "benchmarks": {
    "scaleFixtures": [
      {
        "size": "1 MB",
        "open": "709 ms",
        "switchBack": "342 ms",
        "inputUpdate": "119 ms"
      },
      {
        "size": "2 MB",
        "open": "732 ms",
        "switchBack": "417 ms",
        "inputUpdate": "211 ms"
      },
      {
        "size": "5 MB",
        "open": "1,265 ms",
        "switchBack": "562 ms",
        "inputUpdate": "423 ms"
      },
      {
        "size": "10 MB",
        "open": "2,037 ms",
        "switchBack": "908 ms",
        "inputUpdate": "754 ms"
      }
    ]
  },
  "changelog": [
    {
      "version": "1.2.0",
      "tag": "v1.2.0",
      "date": "2026-12-04",
      "platforms": "Windows / Android",
      "heading": "1.2.0 — 2026-12-04 (Windows / Android)",
      "zh": "#### 功能更新\r\n\r\n- **界面与主题**：Android 更新界面并新增主题预览页，调整 InkMark 浅色和深色主题。\r\n- **Android 编辑**：新增保存按钮和未保存提示。\r\n- **Windows 继续阅读**：重新打开文档时，可回到上次阅读的位置。\r\n- **Windows 表格编辑**：支持批量复制、插入和删除行列，以及单元格内快速换行。\r\n- **Windows HTML 标记**：调淡编辑时的标签颜色，让正文更易阅读。\r\n\r\n#### 问题修复\r\n\r\n- 修复 Android 更新弹窗样式和部分公式显示问题。\r\n- 修复 Windows 远程保存弹窗被遮挡及表格位置输入框出现双边框的问题。",
      "en": "#### Feature updates\r\n\r\n- **Interface and themes**: Updated the Android interface and added a theme preview page, along with refinements to InkMark Light and Dark.\r\n- **Android editing**: Added a Save button and an unsaved-changes prompt.\r\n- **Reading resume on Windows**: Return to your last reading position when you reopen a document.\r\n- **Table editing on Windows**: Duplicate, insert, or delete multiple rows or columns, and add cell line breaks with a shortcut.\r\n- **HTML markers on Windows**: HTML tags are less prominent while editing, making the text easier to read.\r\n\r\n#### Bug fixes\r\n\r\n- Fixed update dialog styling and some equation rendering issues on Android.\r\n- Fixed overlapping remote save dialogs and an extra border on the table position field on Windows.",
      "raw": "### 中文\r\n\r\n#### 功能更新\r\n\r\n- **界面与主题**：Android 更新界面并新增主题预览页，调整 InkMark 浅色和深色主题。\r\n- **Android 编辑**：新增保存按钮和未保存提示。\r\n- **Windows 继续阅读**：重新打开文档时，可回到上次阅读的位置。\r\n- **Windows 表格编辑**：支持批量复制、插入和删除行列，以及单元格内快速换行。\r\n- **Windows HTML 标记**：调淡编辑时的标签颜色，让正文更易阅读。\r\n\r\n#### 问题修复\r\n\r\n- 修复 Android 更新弹窗样式和部分公式显示问题。\r\n- 修复 Windows 远程保存弹窗被遮挡及表格位置输入框出现双边框的问题。\r\n\r\n### English\r\n\r\n#### Feature updates\r\n\r\n- **Interface and themes**: Updated the Android interface and added a theme preview page, along with refinements to InkMark Light and Dark.\r\n- **Android editing**: Added a Save button and an unsaved-changes prompt.\r\n- **Reading resume on Windows**: Return to your last reading position when you reopen a document.\r\n- **Table editing on Windows**: Duplicate, insert, or delete multiple rows or columns, and add cell line breaks with a shortcut.\r\n- **HTML markers on Windows**: HTML tags are less prominent while editing, making the text easier to read.\r\n\r\n#### Bug fixes\r\n\r\n- Fixed update dialog styling and some equation rendering issues on Android.\r\n- Fixed overlapping remote save dialogs and an extra border on the table position field on Windows."
    },
    {
      "version": "1.1.2",
      "tag": "v1.1.2",
      "date": "2026-11-24",
      "platforms": "Windows / Android",
      "heading": "1.1.2 — 2026-11-24 (Windows / Android)",
      "zh": "#### 功能更新\r\n\r\n- **HTML 标记显示**：实时预览中行内 HTML 标记默认隐藏，聚焦或悬停时显示，并新增“始终显示 HTML 标记”开关。\r\n- **主题引导**：桌面端首次启动时提供主题选择引导，可即时预览并切换浅色或深色风格。\r\n\r\n#### 问题修复\r\n\r\n- 修复撤销和反撤销视图定位异常的问题。\r\n- 修复行内时间文本颜色错误、Android 系统栏配色同步等若干已知问题。",
      "en": "#### Feature updates\r\n\r\n- **HTML markers**: Inline HTML tags are hidden by default in live preview, appear on focus or hover, and can be kept visible with the new \"Always Show HTML Markers\" option.\r\n- **Theme onboarding**: Desktop shows a theme picker on first launch with live preview.\r\n\r\n#### Bug fixes\r\n\r\n- Fixed undo and redo view positioning issues.\r\n- Fixed incorrect color on inline timestamps, Android system bar theme sync, and other known issues.",
      "raw": "### 中文\r\n\r\n#### 功能更新\r\n\r\n- **HTML 标记显示**：实时预览中行内 HTML 标记默认隐藏，聚焦或悬停时显示，并新增“始终显示 HTML 标记”开关。\r\n- **主题引导**：桌面端首次启动时提供主题选择引导，可即时预览并切换浅色或深色风格。\r\n\r\n#### 问题修复\r\n\r\n- 修复撤销和反撤销视图定位异常的问题。\r\n- 修复行内时间文本颜色错误、Android 系统栏配色同步等若干已知问题。\r\n\r\n### English\r\n\r\n#### Feature updates\r\n\r\n- **HTML markers**: Inline HTML tags are hidden by default in live preview, appear on focus or hover, and can be kept visible with the new \"Always Show HTML Markers\" option.\r\n- **Theme onboarding**: Desktop shows a theme picker on first launch with live preview.\r\n\r\n#### Bug fixes\r\n\r\n- Fixed undo and redo view positioning issues.\r\n- Fixed incorrect color on inline timestamps, Android system bar theme sync, and other known issues."
    },
    {
      "version": "1.1.1",
      "tag": "v1.1.1",
      "date": "2026-11-12",
      "platforms": "Windows / Android",
      "heading": "1.1.1 — 2026-11-12 (Windows / Android)",
      "zh": "#### 功能更新\r\n\r\n- **主题优化**：InkMark 浅色、深色主题重新调整配色，正文、标题、引用、行内代码、代码块与表格显示更统一。\r\n\r\n#### 问题修复\r\n\r\n- 修复若干已知问题，提升主题切换、窗口按钮显示与最近记录的准确性。",
      "en": "#### Feature updates\r\n\r\n- **Theme refinements**: Refined the InkMark Light and Dark palettes for more consistent body text, headings, quotes, inline code, code blocks and tables.\r\n\r\n#### Bug fixes\r\n\r\n- Fixed a number of known issues affecting theme switching, window controls and recent-file accuracy.",
      "raw": "### 中文\r\n\r\n#### 功能更新\r\n\r\n- **主题优化**：InkMark 浅色、深色主题重新调整配色，正文、标题、引用、行内代码、代码块与表格显示更统一。\r\n\r\n#### 问题修复\r\n\r\n- 修复若干已知问题，提升主题切换、窗口按钮显示与最近记录的准确性。\r\n\r\n### English\r\n\r\n#### Feature updates\r\n\r\n- **Theme refinements**: Refined the InkMark Light and Dark palettes for more consistent body text, headings, quotes, inline code, code blocks and tables.\r\n\r\n#### Bug fixes\r\n\r\n- Fixed a number of known issues affecting theme switching, window controls and recent-file accuracy."
    },
    {
      "version": "1.1.0",
      "tag": "v1.1.0",
      "date": "2026-11-12",
      "platforms": "Windows / Android",
      "heading": "1.1.0 — 2026-11-12 (Windows / Android)",
      "zh": "#### 功能更新\r\n\r\n- **远程 Markdown**：Windows 可通过 SSH 连接 Linux，浏览、打开、编辑并保存远程文档。\r\n- **远程工作区**：远程目录可像本地文件夹一样浏览、搜索和管理文件，并提供内置远程保存窗口。\r\n- **打开与最近记录**：菜单、Ctrl+O、侧栏和最近页统一提供“本机 / 远程连接”选择。\r\n- **主题**：新增 InkMark 浅色、深色主题。\r\n\r\n#### 问题修复\r\n\r\n- 修复若干已知问题，提升远程连接、文件操作与界面显示的稳定性。",
      "en": "#### Feature updates\r\n\r\n- **Remote Markdown**: Connect to Linux over SSH on Windows to browse, open, edit and save documents.\r\n- **Remote workspace**: Browse, search and manage remote folders like local ones, with an in-app remote save window.\r\n- **Open and recents**: The File menu, Ctrl+O, sidebar and recent page share one local/remote chooser.\r\n- **Themes**: New InkMark Light and Dark themes.\r\n\r\n#### Bug fixes\r\n\r\n- Fixed a number of known issues to improve the stability of remote connections, file operations and the interface.",
      "raw": "### 中文\r\n\r\n#### 功能更新\r\n\r\n- **远程 Markdown**：Windows 可通过 SSH 连接 Linux，浏览、打开、编辑并保存远程文档。\r\n- **远程工作区**：远程目录可像本地文件夹一样浏览、搜索和管理文件，并提供内置远程保存窗口。\r\n- **打开与最近记录**：菜单、Ctrl+O、侧栏和最近页统一提供“本机 / 远程连接”选择。\r\n- **主题**：新增 InkMark 浅色、深色主题。\r\n\r\n#### 问题修复\r\n\r\n- 修复若干已知问题，提升远程连接、文件操作与界面显示的稳定性。\r\n\r\n### English\r\n\r\n#### Feature updates\r\n\r\n- **Remote Markdown**: Connect to Linux over SSH on Windows to browse, open, edit and save documents.\r\n- **Remote workspace**: Browse, search and manage remote folders like local ones, with an in-app remote save window.\r\n- **Open and recents**: The File menu, Ctrl+O, sidebar and recent page share one local/remote chooser.\r\n- **Themes**: New InkMark Light and Dark themes.\r\n\r\n#### Bug fixes\r\n\r\n- Fixed a number of known issues to improve the stability of remote connections, file operations and the interface."
    },
    {
      "version": "1.0.0",
      "tag": "v1.0.0",
      "date": "2026-10-27",
      "platforms": "Windows / Android",
      "heading": "1.0.0 — 2026-10-27 (Windows / Android)",
      "zh": "InkMark 1.0.0 正式发布。\r\n\r\nInkMark 是一款面向 Windows 与 Android 的 Markdown 编辑器，专注于文档处理性能与日常编辑体验。从随手记录到技术文档，从短篇笔记到长篇阅读，InkMark 提供即时排版、清晰导航和便捷导出，让写作与整理更加从容。\r\n\r\n#### 功能更新\r\n\r\n- **即时排版**：以所见即所得的方式编辑 Markdown，支持标题、列表、任务清单、引用、表格、链接与图片；也可切换源码视图，直接调整文档结构。\r\n- **公式与图表**：支持常用数学公式，以及 `\\(...\\)`、`\\[...\\]` 形式的公式内容；结合 Mermaid 图表与代码高亮，便于编写技术说明、学习笔记和项目文档。\r\n- **文档管理**：桌面端提供多标签页、文件夹浏览、文件夹内搜索、大纲与最近打开记录，便于组织资料、查找内容和切换文档。\r\n- **长文档体验**：围绕大文档打开、标签切换、保存与导出持续优化，减少处理过程中的等待；桌面端打开文档与导出 PDF 时显示处理状态，并支持取消操作。\r\n- **阅读与外观**：桌面端内置 39 款浅色与深色主题，可调整字体、字号与正文宽度；统一的图标和清晰的操作状态，让常用功能更易辨认。\r\n- **导出与分享**：支持导出 PDF 与 HTML，适用于阅读、分享和归档；支持公式、图表排版，并针对长表格优化预览与打印布局。\r\n- **本地写作**：无需注册账号即可编辑本地文档，支持自动保存设置，文件可独立管理和备份。\r\n- **应用内更新**：Windows 与 Android 均可检查和下载新版本，查看下载进度、取消下载，并在确认后安装；下载期间可继续编辑。\r\n- **双端支持**：Windows 提供安装版与免安装便携版；Android 提供针对触控操作优化的编辑界面，支持从其他应用打开文档及保存到设备。\r\n\r\n#### 问题修复\r\n\r\n- 修复若干已知问题，提升编辑、界面与更新体验的稳定性。\r\n\r\n欢迎使用 InkMark 1.0。后续版本将继续围绕性能、稳定性与易用性改进。\r\n\r\n[官方网站](https://1atlas0.github.io/InkMark-Release/) · [发布仓库](https://github.com/1ATLAS0/InkMark-Release)",
      "en": "Introducing InkMark 1.0.0, the first stable release.\r\n\r\nInkMark is a Markdown editor for Windows and Android, with a focus on performance and ease of use. From quick notes to technical documentation and long-form reading, it brings together live formatting, clear navigation and convenient export to make writing and organizing documents easier.\r\n\r\n#### Feature updates\r\n\r\n- **Live formatting**: Edit Markdown in a WYSIWYG view with headings, lists, task lists, quotes, tables, links and images, or switch to source view for direct control over the document structure.\r\n- **Math and diagrams**: Work with common mathematical notation, including `\\(...\\)` and `\\[...\\]` delimiters. Mermaid diagrams and syntax-highlighted code blocks support technical explanations, study notes and project documentation.\r\n- **Document management**: The desktop app provides multiple tabs, folder browsing, search within folders, an outline and recent documents to help organize material, find content and move between files.\r\n- **Long-document performance**: Improvements to document opening, tab switching, saving and export reduce waiting when working with large files. On desktop, document opening and PDF export show activity indicators and support cancellation.\r\n- **Reading and appearance**: Choose from 39 light and dark themes on desktop, with adjustable fonts, text size and content width. Consistent icons and clear control states make everyday actions easier to identify.\r\n- **Export and sharing**: Export to PDF or HTML for reading, sharing and archiving, with support for mathematical notation and diagrams, plus improved preview and print layouts for long tables.\r\n- **Local writing**: Edit local documents without creating an account, configure automatic saving, and manage or back up files independently.\r\n- **In-app updates**: Windows and Android can check for and download new versions, display download progress, cancel downloads and request confirmation before installation. Editing remains available during downloads.\r\n- **Desktop and mobile**: Windows offers an installer and a portable edition. Android provides an interface adapted for touch, with support for opening documents from other apps and saving them to the device.\r\n\r\n#### Bug fixes\r\n\r\n- Fixed a number of known issues to improve the stability of editing, the interface and updates.\r\n\r\nWelcome to InkMark 1.0. Future releases will continue to improve performance, stability and usability.\r\n\r\n[Official website](https://1atlas0.github.io/InkMark-Release/) · [Release repository](https://github.com/1ATLAS0/InkMark-Release)",
      "raw": "### 中文\r\n\r\nInkMark 1.0.0 正式发布。\r\n\r\nInkMark 是一款面向 Windows 与 Android 的 Markdown 编辑器，专注于文档处理性能与日常编辑体验。从随手记录到技术文档，从短篇笔记到长篇阅读，InkMark 提供即时排版、清晰导航和便捷导出，让写作与整理更加从容。\r\n\r\n#### 功能更新\r\n\r\n- **即时排版**：以所见即所得的方式编辑 Markdown，支持标题、列表、任务清单、引用、表格、链接与图片；也可切换源码视图，直接调整文档结构。\r\n- **公式与图表**：支持常用数学公式，以及 `\\(...\\)`、`\\[...\\]` 形式的公式内容；结合 Mermaid 图表与代码高亮，便于编写技术说明、学习笔记和项目文档。\r\n- **文档管理**：桌面端提供多标签页、文件夹浏览、文件夹内搜索、大纲与最近打开记录，便于组织资料、查找内容和切换文档。\r\n- **长文档体验**：围绕大文档打开、标签切换、保存与导出持续优化，减少处理过程中的等待；桌面端打开文档与导出 PDF 时显示处理状态，并支持取消操作。\r\n- **阅读与外观**：桌面端内置 39 款浅色与深色主题，可调整字体、字号与正文宽度；统一的图标和清晰的操作状态，让常用功能更易辨认。\r\n- **导出与分享**：支持导出 PDF 与 HTML，适用于阅读、分享和归档；支持公式、图表排版，并针对长表格优化预览与打印布局。\r\n- **本地写作**：无需注册账号即可编辑本地文档，支持自动保存设置，文件可独立管理和备份。\r\n- **应用内更新**：Windows 与 Android 均可检查和下载新版本，查看下载进度、取消下载，并在确认后安装；下载期间可继续编辑。\r\n- **双端支持**：Windows 提供安装版与免安装便携版；Android 提供针对触控操作优化的编辑界面，支持从其他应用打开文档及保存到设备。\r\n\r\n#### 问题修复\r\n\r\n- 修复若干已知问题，提升编辑、界面与更新体验的稳定性。\r\n\r\n欢迎使用 InkMark 1.0。后续版本将继续围绕性能、稳定性与易用性改进。\r\n\r\n[官方网站](https://1atlas0.github.io/InkMark-Release/) · [发布仓库](https://github.com/1ATLAS0/InkMark-Release)\r\n\r\n### English\r\n\r\nIntroducing InkMark 1.0.0, the first stable release.\r\n\r\nInkMark is a Markdown editor for Windows and Android, with a focus on performance and ease of use. From quick notes to technical documentation and long-form reading, it brings together live formatting, clear navigation and convenient export to make writing and organizing documents easier.\r\n\r\n#### Feature updates\r\n\r\n- **Live formatting**: Edit Markdown in a WYSIWYG view with headings, lists, task lists, quotes, tables, links and images, or switch to source view for direct control over the document structure.\r\n- **Math and diagrams**: Work with common mathematical notation, including `\\(...\\)` and `\\[...\\]` delimiters. Mermaid diagrams and syntax-highlighted code blocks support technical explanations, study notes and project documentation.\r\n- **Document management**: The desktop app provides multiple tabs, folder browsing, search within folders, an outline and recent documents to help organize material, find content and move between files.\r\n- **Long-document performance**: Improvements to document opening, tab switching, saving and export reduce waiting when working with large files. On desktop, document opening and PDF export show activity indicators and support cancellation.\r\n- **Reading and appearance**: Choose from 39 light and dark themes on desktop, with adjustable fonts, text size and content width. Consistent icons and clear control states make everyday actions easier to identify.\r\n- **Export and sharing**: Export to PDF or HTML for reading, sharing and archiving, with support for mathematical notation and diagrams, plus improved preview and print layouts for long tables.\r\n- **Local writing**: Edit local documents without creating an account, configure automatic saving, and manage or back up files independently.\r\n- **In-app updates**: Windows and Android can check for and download new versions, display download progress, cancel downloads and request confirmation before installation. Editing remains available during downloads.\r\n- **Desktop and mobile**: Windows offers an installer and a portable edition. Android provides an interface adapted for touch, with support for opening documents from other apps and saving them to the device.\r\n\r\n#### Bug fixes\r\n\r\n- Fixed a number of known issues to improve the stability of editing, the interface and updates.\r\n\r\nWelcome to InkMark 1.0. Future releases will continue to improve performance, stability and usability.\r\n\r\n[Official website](https://1atlas0.github.io/InkMark-Release/) · [Release repository](https://github.com/1ATLAS0/InkMark-Release)"
    }
  ]
};
