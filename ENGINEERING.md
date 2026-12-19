# Signal Lost · Engineering notes
[Play](https://fangchenantek.github.io/signal-lost/?lang=en) · [README](README.md) · [中文介绍](README.zh-CN.md) · [中文开发指引](#中文开发指引)

## Follow a frame

[game.ts](src/game.ts) owns the renderer, input, scene changes and timing. Start with `tick`, `advance` and `takeControl61`. Many module names end in a number. It identifies a development iteration, so `screen41.ts` and `flight61.ts` both run in V61.

| Question | Read these files | Try this |
| --- | --- | --- |
| How does the ship get its shape? | [Hull sections](src/hull53.ts), [New Earth](src/newEarth53.ts), [orbital scene](src/orbit55.ts) | On the title press H, orbit with the mouse, zoom and press 0 to reset. |
| What happens when I press Y? | [Playback](src/screen41.ts), [main loop](src/game.ts), [crew quarters](src/quiet.ts), [flight log](src/flightLog60.ts) | Pause a fight in Watch mode, then take control. Compare position, camera heading and ammo before and after. |
| How is the pilot different from V? | [Route](src/route41.ts), [local assist](src/copilot60.ts) | In Campaign, stop halfway through aligning an instrument. Ask the assistant to finish the job, or press V again to take it back. |
| What keeps the hatch markings in place? | [Exposed edges](src/petals61.ts), [moving leaves](src/iris61.ts) | In the boarding tunnel, follow a screw as the hatch opens. Texture coordinates come from the inverse hinge rotation. |
| What does the typewriter do? | [Strokes, timing and sound](src/verse.ts), [cabin interaction](src/quiet.ts) | Compare the time between letters with a carriage return. |
| How does a 21∶9 display work? | [Resolution budget](src/graphics58.ts), [camera and sight](src/approach34.ts), [projection checks](scripts/panorama61.mjs) | Compare the same standing position at 1920 × 1080 and 2560 × 1080. At 70° vertical FOV the horizontal FOV grows from about 102° to 118°. |

Watch runs in fixed 1/60-second simulation steps. Human control resumes in the same world. The game clears held controls from the pilot, releases the playback pause and keeps the latest valid checkpoint in a separate save slot. This makes a handoff immediate. Reloading later returns to a checkpoint.

## Rebuild the distribution

Install Node.js 20+ and npm. From the repository root run `npm ci`, `npm run build` and then `npm run preview`. Open [the game](docs/index.html) or [the companion page](docs/preview.html) from disk. The second file is optional.

- [build.mjs](scripts/build.mjs) bundles TypeScript with esbuild and inlines the shell, styles, assets, language branches and Three.js notice. Make changes under `src/` and regenerate the HTML before committing.
- [locale.mjs](scripts/locale.mjs) checks Chinese source strings against the English dictionaries. Add an entry in [ui.en.json](src/locale/ui.en.json) for a new interface phrase, or edit both sides of a [scene label](src/messages52.json). Voice tracks and dialogue text live separately.
- [preview60.mjs](scripts/preview60.mjs) embeds seven stills and two lines of dialogue. Its download link points to the adjacent `index.html`. GitHub Pages serves the committed `docs/` directory.
- [plates59.mjs](scripts/plates59.mjs) is an optional tool that regenerates the orthographic loading illustrations from the models. It writes source assets. A normal build uses the existing plates.

## Run a focused check

Browser checks use an installed desktop Chrome by default. Node tests and browser screenshots write under the ignored `proof/` directory when they produce artifacts.

| Command | What it checks |
| --- | --- |
| `npm run test:units` | Movement, collision, route guidance, records, animation and timing |
| `npm test` | Offline launch, both language selections and 180 decoded voice cues per language |
| `npm run test:watch` | Both languages through the credits, story order, weapon hits and unchanged manual saves |
| `npm run test:guided` | A linked keyboard and mouse campaign using contextual help |
| `npm run test:manual` | The medical-first route with manual instrument input |
| `npm run test:save` | Import, export and checkpoint recovery |
| `node scripts/gallery60.mjs` | Preview layout, offline audio, language switch and adjacent download target |
| `node scripts/cover61.mjs out=title lang=en` | Eleven window sizes, two save slots, keyboard, drag, zoom and reset |
| `node scripts/handoff61.mjs out=handoff id=d3 t=2.38 paused=1 resume=1` | A mid-fight takeover, export, reload and resumption |
| `node scripts/panorama61.mjs out=flight phase=flight` | Projected docking ring versus the sight during live resizing |

For the V61 build on desktop Chrome, both default Watch runs reached the credits after **1,736.78 simulated seconds** with 240 playback markers. The three weapons registered 119, 55 and 55 hits. This measures a repeatable playthrough. Loading time and frame rate depend on hardware.

<details>
<summary>Rescue sequence and spoilers</summary>

The lifeboat launches sideways from starboard berth 09. On return its nose faces the berth, with the crew compartment and contaminated aft module aligned along the new axis. [flight61.ts](src/flight61.ts) defines the transforms in hull metres. [berth61.ts](src/berth61.ts) uses the ship’s exterior, sockets and pressure collar. [coupler61.ts](src/coupler61.ts) shares the latch geometry between departure and return.

The forward cabin stays in the collar when the aft section detaches. [salvo61.ts](src/salvo61.ts) casts against the rotating exterior to find the impact point. A later container leaves from a different ventral well. To inspect these shots, run `node scripts/outsides61.mjs out=aft` and `node scripts/outsides61.mjs out=well act=ash`.

</details>

## 中文开发指引

在仓库根目录依次执行 `npm ci`、`npm run build`、`npm run preview`。游戏入口为 `docs/index.html`，试听和单文件下载入口为 `docs/preview.html`。修改源码后要重新构建，GitHub Pages 直接发布仓库中的 `docs/`。

- 从 [game.ts](src/game.ts) 的 `tick`、`advance`、`takeControl61` 跟进一帧。观影每步推进 1/60 秒。按 Y 清掉自动驾驶尚未松开的按键，位置、弹药和敌人留在原处。接管当下无须读档，稍后重开则回到独立检查点。
- 想做一件看得见的小改动，可以先从 [iris61.ts](src/iris61.ts) 的门叶涂装下手。几何关系见 [petals61.ts](src/petals61.ts)。到「对接廊」观察开门时刻线是否随着金属一起转动。
- 新增界面文字时，给 [ui.en.json](src/locale/ui.en.json) 补英文。选段标题在 [messages52.json](src/messages52.json) 中成对维护。构建脚本会列出漏译的语句。
- 快速回归用 `npm run test:units` 和 `npm test`。涉及战斗、字幕或自动驾驶时，再跑 `npm run test:watch`。上表的独立命令可以限制复查范围。脚本名末尾的数字表示引入该模块的历史版本。

[代码与素材授权范围](ASSETS.md) · [回到首页](README.zh-CN.md)
