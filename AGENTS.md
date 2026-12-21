# How To Use Supported UI Styles Components On SportWatch

SportWatch codelab that shows which UI styles and components work on SportWatch devices. A swiper has three pages: text styles, shapes and colors, and a line chart built with the `chart` component whose last point follows the rotating crown. Part of the [Explore-In-HMOS sample catalog](https://github.com/Explore-In-HMOS/hmos-index).

## Project

| | |
|---|---|
| Platform | SportWatch, `deviceType: ["liteWearable"]` in `config.json` |
| Language | JavaScript with HML and CSS (lite JS framework, FA model). Not ArkTS: there is no `.ets` code and no `module.json5` |
| SDK | Compatible and target 6.1.1(24) (`build-profile.json5`) |
| System modules | None imported; uses the global `setMonitorForCrownEvents` and `clearMonitorForCrownEvents` functions |
| Permissions | None |
| Screen | `designWidth: 454`, `autoDesignWidth: true` in `config.json` |
| Supported devices (README) | Huawei Watch GT 4/5/6, GT 4/5 Pro, Watch Fit 3/4, Watch D2, Watch Ultimate, DevEco Studio simulator |

## Layout

| Path | Role |
|---|---|
| `entry/src/main/config.json` | App and module config: bundle name, device type, ability, page list |
| `entry/src/main/js/MainAbility/pages/index/index.js` | Chart data and options, crown handling |
| `entry/src/main/js/MainAbility/pages/index/index.hml`, `index.css` | The three swiper pages and their styles |
| `entry/src/main/js/MainAbility/i18n/` | `en-US.json`, `zh-CN.json`: template `hello`/`world` strings, not used by the page |

## Styles and crown handling

- Limits the sample documents: the SourceHanSansSC-Regular font in regular weight only, one `border-radius` value per element, solid fills without gradients, no crown click.
- `onShow` registers the crown monitor. `handleCrownEvent` accepts a number or an object with `rotation`, and keeps `crownValue` between 0 and 100.
- `updateChart()` assigns a new `lineData` array instead of changing the existing one.
- The crown is active on all three swiper pages, not only on the chart page.

## Build and run

1. Open the repository root in DevEco Studio 6.1.1 or later (`modelVersion` 6.1.1 in `hvigor/hvigor-config.json5`) and let it sync.
2. UI work: open `pages/index/index.hml` and use the Previewer.
3. Check crown rotation on the simulator or a physical SportWatch.
4. `signingConfigs` is empty in `build-profile.json5`; set up signing locally before installing on a watch. Device setup: [Run on a SportWatch](https://github.com/Explore-In-HMOS/hmos-index/blob/main/docs/GETTING_STARTED.md#6-run-on-a-sportwatch).
5. Build: Build > Build Hap(s), or `hvigorw assembleHap --mode module -p product=default` with the DevEco command line tools. There are no tests in the repo.

## Conventions

- Lite JS only: `@system.*` modules, no `@kit.*` imports, no ArkUI components.
- Clear the crown monitor in `onHide` and `onDestroy`, as the page does now.
- Use the built-in `chart` component for charts instead of `canvas`.
- A new page needs its `.hml`, `.css` and `.js` files plus an entry in `module.js[0].pages` of `config.json`.
- Write "SportWatch" in this repo, not the older platform name. Keep `liteWearable` in `config.json` and `lite_wearable` in the bundle name: they are identifiers.
- Write "HarmonyOS", with no suffix and no space.
- The first line of `README.md` is the catalog index note; keep it first. Title-case "How To ..." in every word.
- Never commit signing material (`*.p12`, `*.cer`, `*.p7b`).
- License: MIT, `Copyright (c) <year> Explore-In-HMOS`.
