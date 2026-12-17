[![Signal Lost — New Earth, a single-file Three.js FPS](media/signal-lost.jpg)](https://fangchenantek.github.io/signal-lost/)

# Signal Lost · 深空失联

**Nine survivors. Ten heartbeats. One HTML file.**

[**Play in your browser**](https://fangchenantek.github.io/signal-lost/)　·　[**Download V48 Lite · 7.39 MB**](https://github.com/fangchenantek/signal-lost/releases/download/v48.0.0/E9-v48-lite.html)　·　[**中文介绍**](README.zh-CN.md)

A sci-fi first-person shooter aboard the research vessel *New Earth*. You play Fang, the CTO who slept through the evacuation. The crew finally gets through to you. Something is moving in the medical bay, the ship is turning back, and your friends are trapped in an escape pod.

**The entire 3D game runs offline.** Save the HTML file, disconnect, then double-click it. No install, sign-in, server or API key. Use desktop Chrome or Edge with WebGL 2 and hardware acceleration. The interface, subtitles and 149 voice lines are in Mandarin Chinese.

| On the title screen | What happens |
| --- | --- |
| **任务模式** · Left button | Take the controls. Choose invincible, easy, medium or hard and adjust swarm density. |
| **观影模式** · Right button | Watch the game play itself for about 24 minutes. The pilot navigates, aims, dodges, changes weapons and solves the mission in real time. |

[![Gameplay captured in the browser — the New Earth, crew call, plasma rifle and energy blade](media/flight-recorder.webp)](https://fangchenantek.github.io/signal-lost/)

*In-engine footage from V48 Lite. The ten-second preview above is separate from the game file.*

## From the first shot to the last call

Push through the ship with a plasma rifle, an energy blade and a ballistic rifle. Work the fire suppression system. Read the crew's records. When things finally quiet down, go back to your cabin, turn on the tube amp and write a log on an old PC. Keep playing after the evacuation.

![Combat, Fang's cabin, the research deck and the rescue crew](media/decks.jpg)

| Action | Controls |
| --- | --- |
| Move / sprint / look | WASD / Shift / mouse |
| Fire or strike / aim | Left / right mouse button |
| Plasma / blade / rifle | 1 / 2 / 3 or mouse wheel |
| Interact / scan / reload | E / Q / R |
| Map / quality / fullscreen | Tab / G / F |
| Pause the pilot / return to menu | Space or P / Esc |

Progress is saved in the current browser. Local and hosted copies can have separate saves. The pilot leaves your manual checkpoints alone. Expect sudden alarms, flashing lights, strong language and sci-fi violence.

## How it fits in 7,389,291 bytes

| Inside the HTML | Where to look |
| --- | --- |
| Earth is baked once on the GPU, then reused in orbit and on the bridge. | [Planet shader](src/planet47.ts) · [sky and lighting](src/art.ts) |
| The metal deck is drawn from a fixed seed. An SVG hull doubles as a map and a lab display. | [Materials](src/materials.ts) · [hull](src/hull47.svg) · [map](src/atlas31.ts) |
| 149 mono Opus clips at 16 kbps take 1.53 MB including Base64. Radio effects are applied at playback. | [Decoder](src/decode45.ts) · [radio](src/radio.ts) · [signal effects](src/link47.js) |
| The autopilot runs the same world as the player. It checks lines of fire and switches weapons as the distance changes. | [Game loop](src/game.ts) · [routing](src/route41.ts) · [collision](src/contact42.ts) |
| esbuild bundles Three.js, TypeScript, audio and artwork into a single document. | [Build script](scripts/build.mjs) · [HTML shell](src/index.template) |

Lite retains the campaign and in-cabin interactions. It omits the four standalone exhibition pages for the aquarium, amplifier, typewriter and PC. Screenshots, the animated preview and development tools are outside the download.

## Build and test

Use Node.js 20+ and npm. The repository includes a ready-to-play [HTML build](docs/index.html).

```sh
npm ci
npm run build
npm test
npm run test:watch
```

Open `docs/index.html` directly. The smoke test launches the game offline and checks every voice clip. The longer Playwright test advances the simulation to the credits, checks hits with all three weapons and verifies that save slots survive. Both use installed Chrome by default. For Playwright Chromium, run `npx playwright install chromium` and set `CHROME_CHANNEL=chromium`.

## Credits and reuse

Created by **老方 (Lao Fang) · 易玖智能科技 (E9)**. The project credits **Codex / GPT 6.3 Astra** for AI-assisted development. Built with Three.js, TypeScript, GLSL and Web Audio. Voice synthesis by Alibaba Cloud Bailian. No AI service runs during play.

**[MIT for code](LICENSE)** · [Content and sharing terms](ASSETS.md) · [Three.js notice](THREE-LICENSE.txt)

You can share the complete unmodified game. Voices, art, story and E9 branding are reserved. Want to help? [Report a bug](https://github.com/fangchenantek/signal-lost/issues/new) with the deck name, your browser and GPU, and what happened just before it. For an autopilot issue, include the approximate playback time.
