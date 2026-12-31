> **Note:** To access all shared projects, get information about environment setup, and view other guides, please visit [Explore-In-HMOS Index](https://github.com/Explore-In-HMOS/hmos-index).
>
> **Catalog:** See this project with related samples on the [catalog website](https://explore-in-hmos.github.io/projects/sportwatch-how-to-use-supported-ui-styles-components/), or [browse all samples](https://explore-in-hmos.github.io/). New here? Read the [introduction article](https://medium.com/huawei-developers/600-open-source-samples-for-building-harmonyos-apps-24bbb370caf6).

# How To Use Supported UI Styles Components On SportWatch

This codelab shows the text, shape and color styles, the built-in chart component and the rotating-crown interaction that are supported on Huawei SportWatch devices.

# Preview

<div>
  <img src="screenshots/1.png" width="24%">
  <img src="screenshots/2.png" width="24%">
  <img src="screenshots/3.png" width="24%">
</div>

# Use Cases

- Show text with the supported SourceHanSansSC-Regular font, without bold or custom fonts.
- Show supported shape and color styles with a single border-radius value and solid background colors.
- Draw charts with the built-in chart component instead of custom canvas drawing.
- Handle rotating-crown input with setMonitorForCrownEvents; crown click is not supported.

# Technology

## Stack

- **Languages**: HML, JS, CSS
- **Frameworks**: 6.1.1(24)
- **Tools**: DevEco Studio Version 6.1.1
- **Libraries**: None

## Required Permissions

- None.

# Directory Structure

```
entry/src/main/
├── js/
│   └── MainAbility/
│       ├── i18n/
│       │   ├── en-US.json
│       │   └── zh-CN.json
│       ├── pages/
│       │   └── index/
│       │       ├── index.css
│       │       ├── index.hml
│       │       └── index.js
│       └── app.js
├── resources/
│   ├── base/
│   │   ├── element/
│   │   │   └── string.json
│   │   └── media/
│   │       ├── icon.png
│   │       └── icon_small.png
│   └── rawfile/
└── config.json
```

# Constraints and Restrictions

## Supported Device

- Huawei Sport (Lite) Watch GT 4/5/6
- Huawei Sport (Lite) GT4/5 Pro
- Huawei Sport (Lite) Fit 3/4
- Huawei Sport (Lite) D2
- Huawei Sport (Lite) Ultimate
- DevEco Studio Simulator

# License

**How To Use Supported UI Styles Components On SportWatch** is distributed under the terms of the MIT License.
See the [LICENSE](./LICENSE) for more information.
