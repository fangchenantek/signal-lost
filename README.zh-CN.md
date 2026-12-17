[![深空失联 · 新地球号](media/signal-lost.jpg)](https://fangchenantek.github.io/signal-lost/?lang=zh)

# 深空失联 · Signal Lost

**救生舱里有九个人，监测仪却传回了第十个心跳。**

[**在线试玩**](https://fangchenantek.github.io/signal-lost/?lang=zh)　·　[**下载单文件 · 8.94 MB**](https://github.com/fangchenantek/signal-lost/releases/download/v49.0.0/E9-v49.html)　·　[English](README.md)

你是易玖智能科技的 CTO 老方。为了睡个好觉，你亲手给休眠舱写了免打扰程序。现在，新地球号全舰失联，朋友们被困在救生舱里。你终于醒了。

这是一款用 Three.js 做的科幻第一人称射击游戏。下载 HTML 文件后，断网、双击就能玩。建议用开启硬件加速的桌面 Chrome 或 Edge，配键盘鼠标。首次启动时根据浏览器语言选择中英文。封面右上角可以同时切换界面、字幕和配音，也可以[直接进入英文版](https://fangchenantek.github.io/signal-lost/?lang=en)。无需账号或 API 密钥。

| 模式 | 从这里开始 |
| --- | --- |
| **任务模式** | 自己打，自己爽。可选无敌、容易、中等、困难四档，虫群数量可以单独调。 |
| **观影模式** | 挂机代打，你看热闹就行。游戏实时运行约 24 分钟，老方会自己找路、闪避、开镜、换武器和操作终端。不会覆盖手动存档。 |

[![V49 双语版游戏实录](media/flight-recorder.webp)](https://fangchenantek.github.io/signal-lost/?lang=zh)

*上方是约十秒的实机片段。游戏内的观影模式由程序实时控制角色。*

## 逃生之后，记得写日志

从休眠舱杀到聚变核心，送朋友们离舰。回到自己的舱室，打开胆机，在机械打字机上敲几行诗，再用老电脑写下今天的日志。老方只是想找根烟，这趟船上还有一件事等着他。

![战斗、私人舱、科研区与救援现场](media/decks.jpg)

| 操作 | 按键 |
| --- | --- |
| 移动、冲刺、转向 | WASD、Shift、鼠标 |
| 射击或挥剑、瞄准 | 鼠标左键、右键 |
| 破晓电浆枪、光剑、惊雷步枪 | 1、2、3 或滚轮 |
| 操作、扫描、换弹 | E、Q、R |
| 查看舰船地图、切换画质、全屏 | Tab、G、F |
| 观影时暂停或继续、退出观影 | 空格或 P、Esc |

手动进度保存在当前浏览器中。在线试玩和本地文件可能各自保存进度。游戏中有突然的警报、强闪光、粗口和科幻暴力场面。

## 8,944,315 字节里放了什么

- [地球](src/planet47.ts)在启动时由 GPU 生成，封面轨道和舰桥全息球共用。高空云层和日照交给[天空着色器](src/art.ts)。
- [甲板](src/materials.ts)用固定随机种子绘制。地图和回风分析终端共用一张[舰船 SVG](src/hull47.svg)。
- 两种语言各有 149 条配音，共用一句售货机播报。297 段 16 kbps 单声道 Opus 音频计入 Base64 后共 3.04 MB。启动时只解码所选语言。[通信代码](src/link47.js)负责远端通话的滤波和信号干扰。
- 从[游戏循环](src/game.ts)、[路线](src/route41.ts)和[碰撞](src/contact42.ts)可以看到观影模式怎样驱动游戏。
- [构建脚本](scripts/build.mjs)把 TypeScript、Three.js、配音和美术打入一个 HTML。精简版保留完整主线和舱内互动，省掉鱼缸、胆机、打字机和电脑的四个独立展示页。仓库里的宣传图和动图另外存放。

[英文台词](src/locale/dialogue.en.json)与[英文录音](src/locale/voice.en.json)沿用原版台词编号和时长。[构建工具](scripts/locale.mjs)会检查是否有遗漏的译文。

## 本地构建与验证

需要 Node.js 20 或更高版本及 npm。只想玩的话，直接打开 [docs/index.html](docs/index.html) 即可。

```sh
npm ci
npm run build
npm test
npm run test:watch
```

前两步生成 `docs/index.html`。后两步用 Playwright 检查离线启动、双语各 149 条配音，以及自动通关、三种武器命中和存档保护。观影通关测试默认跑英文，追加 `npm run test:watch -- --zh` 可以测试中文。默认使用本机 Chrome。若使用 Playwright 自带的 Chromium，请先运行 `npx playwright install chromium`，再设置环境变量 `CHROME_CHANNEL=chromium`。

## 主创与授权

**老方 · 易玖智能科技 E9** 出品。AI 协作开发署名为 Codex / GPT 6.3 Astra。配音使用阿里云百炼。游戏运行时无需连接 AI 服务。

[代码采用 MIT 许可证](LICENSE)　·　[素材和分享范围](ASSETS.md)　·　[Three.js 许可](THREE-LICENSE.txt)

欢迎原样分享完整游戏。配音、美术、剧情和 E9 品牌保留权利。[反馈问题](https://github.com/fangchenantek/signal-lost/issues/new)时请带上所在舱室、浏览器、显卡和触发操作。观影模式卡住时，加上大致时间点会很有帮助。
