<div align="center">

<img src="docs/images/icon.png" width="108" height="108" alt="iOS 键盘图标" />

# iOS 键盘 · iOS Keyboard for Android

给安卓的苹果原生输入法体验  
**iOS 26 液态玻璃 · 经典 iOS 18 · 13.6 万离线词库 · 九宫格与全拼 · 零联网权限**

[![Website](https://img.shields.io/badge/Website-访问官网体验-007AFF?style=flat-square)](https://cndichengyu.github.io/ios-keyboard/)
[![Release](https://img.shields.io/github/v/release/cndichengyu/ios-keyboard?label=Download%20APK&color=34C759&style=flat-square)](https://github.com/cndichengyu/ios-keyboard/releases/latest)
[![Android](https://img.shields.io/badge/Android-8.0%2B-3DDC84?logo=android&logoColor=white&style=flat-square)](https://github.com/cndichengyu/ios-keyboard/releases/latest)
[![Privacy](https://img.shields.io/badge/Network-0%20联网权限-5856D6?style=flat-square)](#隐私与离线说明)
[![Distribution](https://img.shields.io/badge/Distribution-免费闭源发布-FF9500?style=flat-square)](#版权与发布说明)

**[🌐 访问官方主页（含网页键盘试玩）](https://cndichengyu.github.io/ios-keyboard/)** · **[⬇️ 直接下载最新 APK (v1.0.0)](https://github.com/cndichengyu/ios-keyboard/releases/latest/download/iOS-Keyboard-v1.0.0-release.apk)** · **[☕ 请开发者喝杯咖啡](#请开发者喝杯咖啡吧)**

</div>

<p align="center">
  <img src="docs/images/hero.png" width="100%" alt="iOS 键盘主视觉预览" />
</p>

## 简介

**iOS 键盘** 是一款专为 Android 平台打造的苹果风格原生输入法。  
1:1 复刻 **iOS 26 液态玻璃（Liquid Glass）** 与 **经典 iOS 18** 两套视觉语言，内置 **13.6 万条离线中文词库 + 2.1 万条英文词典**，不申请任何网络权限，兼顾苹果原生打字手感、流畅手势与绝对的本地隐私安全。

> **说明**：本项目为**永久免费、无广告的闭源发布**，本仓库仅公开使用介绍（README）、官方网站与已签名打包好的正式版 APK 安装包，不开放源代码。

---

## 下载与 2 步启用

前往 [**Releases 最新版本**](https://github.com/cndichengyu/ios-keyboard/releases/latest) 或直接点击下载：

- **安装包**：[`iOS-Keyboard-v1.0.0-release.apk`](https://github.com/cndichengyu/ios-keyboard/releases/latest/download/iOS-Keyboard-v1.0.0-release.apk)（约 `33 MB`）
- **系统要求**：Android 8.0（API 26）及以上（Android 12+ 开启原生硬件跨窗口模糊，Android 13+ 开启原生 AGSL 光学折射着色器）
- **SHA-256 校验**：
  ```text
  1e32305a11fbbbd9220bd35a989565b570b09662dcd3239e88cf5949e140df34
  ```

### 快速开启步骤
1. 安装 APK 后打开桌面上的 **「iOS 键盘」**，按顶部引导进入系统输入法设置并勾选启用 **「iOS 键盘」**。
2. 返回 App 点击底部 **「切换键盘」** 将其设为默认输入法，即可在首页 **「实时打字体验台」** 中直接体验全部手势与音效。

---

## 真机界面预览

### iOS 26 液态玻璃与核心交互

| iOS 26 液态玻璃 26 键 | 整句连拼与候选栏 | AGSL 实时折射放大镜 | 地球仪悬浮折射菜单 |
| :---: | :---: | :---: | :---: |
| <img src="docs/images/kb-pinyin26.png" width="210" alt="iOS 26 液态玻璃 26 键" /> | <img src="docs/images/kb-composing.png" width="210" alt="整句连拼与候选栏" /> | <img src="docs/images/kb-lens.png" width="210" alt="AGSL 折射按键放大镜" /> | <img src="docs/images/kb-globe-menu.png" width="210" alt="地球仪悬浮折射菜单" /> |

### 多布局、高清表情与经典风格

| 简体拼音 · 九宫格 T9 | English (US) 三栏预测 | 高清渐变表情与搜索 | 经典 iOS 18 风格 |
| :---: | :---: | :---: | :---: |
| <img src="docs/images/kb-pinyin9.png" width="210" alt="简体拼音九宫格 T9" /> | <img src="docs/images/kb-english.png" width="210" alt="英文三栏预测" /> | <img src="docs/images/kb-emoji.png" width="210" alt="高清渐变表情面板" /> | <img src="docs/images/kb-classic18.png" width="210" alt="经典 iOS 18 风格" /> |

### 设置页与 AGSL 液态玻璃开关

| 极简苹果风设置页 | AGSL 液态玻璃开关飞行态实拍 |
| :---: | :---: |
| <img src="docs/images/settings-home.png" width="220" alt="极简苹果风设置页" /> | <img src="docs/images/switch-glass.png" width="380" alt="AGSL 液态玻璃开关飞行态特写" /> |

### 深色模式

跟随系统深浅色自动切换，黑曜石毛玻璃托盘与柔和键帽微光在暗光环境下清晰护眼：

<p align="center">
  <img src="docs/images/dark-banner.png" width="100%" alt="深色模式预览" />
</p>

---

## 核心功能与苹果标志性手势

- **双视觉风格一键切换**
  - **iOS 26 液态玻璃**：34dp 冰银磨砂大圆角玻璃托盘、四行统一亮白 10dp 方键、Android 12+ 硬件跨窗口模糊、Android 13+ AGSL 实时折射弹出镜 / 悬浮菜单 / 液态玻璃设置开关。
  - **经典 iOS 18**：经典银灰功能键层次与苹果连体水滴按键预览气泡。
- **纯本地 13.6 万离线输入引擎**
  - 内存映射（`mmap`）秒开不卡顿，支持 Viterbi 整句连拼、首字母简拼、11 组模糊拼音（`z/zh`、`c/ch`、`s/sh`、`n/l`、`f/h`、`r/l`、`an/ang`、`en/eng`、`in/ing`、`ian/iang`、`uan/uang`）、上屏词频联想与本地 SQLite 动态词频学习。
  - 完整支持 **简体拼音 26 键**、**简体拼音九宫格 T9**（含左侧标点/音节筛选竖栏、计算器数字盘、分类符号表）、**English (US)** 三栏预测与拼写纠错。
- **经典苹果手感与快捷手势**
  - **长按空格（0.3s）**：键面字符渐隐进入全键盘触控板模式，上下左右逐字精准微调光标。
  - **长按地球仪 🌐**：弹出折射玻璃悬浮菜单，快速切换布局与 **左 / 右手单手键盘**。
  - **退格键左滑**：快速清空当前拼音输入；长按自动加速连续删除。
  - **长按字符 / 标点**：滑选元音音调、`.com` / `.cn` 与多种货币符号变体。
  - **苹果三音色按键音 & 触感**：独立区分字母键清脆 Tock、退格键低沉闷响与功能键短促机械音，支持音量与震动强度分档调节。
  - **智能输入习惯**：双击空格出句号、英文自动大写、智能成对中文弯引号、中英文混排自动空格、iOS 风格 **文本替换**。
- **高清渐变表情面板**
  - 8 大分类 + 最近使用，支持中/英/拼音实时搜索、长按 6 肤色选择器，并可在设置中随时切换为系统自带字体/表情。

---

## 隐私与离线说明

本应用 **未在 `AndroidManifest.xml` 中声明 `INTERNET` 或任何网络权限**。  
所有拼音解码、模糊音、自学习词频、文本替换与表情搜索均 **100% 在本机离线完成**，绝无广告、无数据埋点、无云端上传。

---

## 请开发者喝杯咖啡吧

如果这款苹果风格输入法让你的安卓打字体验更丝滑顺手，欢迎请开发者喝杯咖啡，鼓励持续维护词库、手势与液态玻璃细节（无论是否赞赏，全部功能均永久免费开放）：

<div align="center">

| 微信支付 | 支付宝 |
| :---: | :---: |
| <img src="docs/images/qr-wechat.png" width="210" alt="微信赞赏收款码" /> | <img src="docs/images/qr-alipay.png" width="210" alt="支付宝赞赏收款码" /> |

</div>

---

## 姊妹作品

- [**备忘录 · Memo Notes**](https://cndichengyu.github.io/memo-notes/) — 同样追求极致苹果原味手感的安卓原生富文本备忘录（[GitHub](https://github.com/cndichengyu/memo-notes)）

---

## 版权与发布说明

- Copyright © 2026 cndichengyu. All Rights Reserved.
- 本软件为**免费闭源软件**，允许个人自由下载与日常使用，禁止反编译、二次打包或用于商业售卖。
- 本应用为独立开发的第三方 Android 输入法，与 Apple Inc. 无任何官方隶属关系。
