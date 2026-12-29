# Recharts

[![storybook](https://raw.githubusercontent.com/storybooks/brand/master/badge/badge-storybook.svg)](https://recharts.github.io/en-US/storybook)
[![Build and test](https://github.com/recharts/recharts/actions/workflows/ci.yml/badge.svg)](https://github.com/recharts/recharts/actions/workflows/ci.yml)
[![codecov](https://codecov.io/gh/recharts/recharts/graph/badge.svg?token=Bn6L2hrl8T)](https://codecov.io/gh/recharts/recharts)
[![Flakiness VR tests](https://img.shields.io/endpoint?url=https%3A%2F%2Fflakiness.io%2Fapi%2Fbadge%3Finput%3D%257B%2522badgeToken%2522%253A%2522badge-5fn66uzUBAciS5rtQZ2XyQ%2522%257D)](https://flakiness.io/recharts/recharts)
[![npm version](https://badge.fury.io/js/recharts.svg)](http://badge.fury.io/js/recharts)
[![npm downloads](https://img.shields.io/npm/dm/recharts.svg?style=flat-square)](https://www.npmjs.com/package/recharts)
[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg?style=flat)](https://github.com/recharts/recharts/blob/main/LICENSE)

## 简介

Recharts 是一个用 [React](https://react.dev/) 与 [D3](https://d3js.org) 构建的**重新定义**的图表库。

这个库的主要目的，是让你在 React 应用里写图表时不必忍受任何痛苦。Recharts 的主要原则是：

1. **简单**：用 React 组件就能部署。
2. **原生** SVG 支持，轻量，依赖极少。
3. **声明式**组件。

文档位于 [recharts.github.io](https://recharts.github.io)，以及 [storybook](https://recharts.github.io/en-US/storybook)

另见[维基](https://github.com/recharts/recharts/wiki)。

所有开发都在 `main` 分支上进行。当前最新的发行版与 storybook 文档反映的是 `release` 分支上的内容。

## 示例

```jsx
<LineChart width={400} height={400} data={data}>
  <XAxis dataKey="name" />
  <Tooltip />
  <CartesianGrid stroke="#f5f5f5" />
  <Line type="monotone" dataKey="uv" stroke="#ff7300" />
  <Line type="monotone" dataKey="pv" stroke="#387908" />
</LineChart>
```

Recharts 的所有组件都清晰分离。LineChart 由 x 轴、浮层、网格与折线项组成，其中每一项都是独立的 React 组件。组件的清晰分离与组合，正是 Recharts 遵循的原则之一。

## 安装

### npm

npm 是开始使用 Recharts 最简单、最快的方式，也是构建单页应用（SPA）时推荐的安装方式。它与 Webpack 这类 CommonJS 模块打包器配合得很好。

```sh
# 最新稳定版
$ npm install recharts react-is
```

`react-is` 需要与已安装的 `react` 包版本一致。

### Deno

Deno 是 npm 的直接替代品，所以 Recharts 的安装方式相同：

```sh
$ deno add recharts react-is
```

### umd

UMD 构建版本也可以在 unpkg.com 上获取：

```html
<script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
<script src="https://unpkg.com/react-is@18/umd/react-is.production.min.js"></script>
<script src="https://unpkg.com/recharts/umd/Recharts.js"></script>
```

之后你可以在 `window.Recharts` 上找到这个库。

## 参与贡献

Recharts 是开源项目。如果你想为项目做贡献，请阅读 [CONTRIBUTING.md](https://github.com/recharts/recharts/blob/main/CONTRIBUTING.md)
了解如何参与项目，并阅读 [DEVELOPING.md](https://github.com/recharts/recharts/blob/main/DEVELOPING.md) 搭建开发
环境。

## 致谢

<a href="https://www.chromatic.com/"><img src="https://user-images.githubusercontent.com/321738/84662277-e3db4f80-af1b-11ea-88f5-91d67a5e59f6.png" width="153" height="30" alt="Chromatic" /></a>

感谢 [Chromatic](https://www.chromatic.com/) 提供视觉测试平台，帮助我们审查 UI 变更、捕获视觉回归。

[![JetBrains logo.](https://resources.jetbrains.com/storage/products/company/brand/logos/jetbrains.svg)](https://jb.gg/OpenSourceSupport)

感谢 JetBrains 为我们的 IDE 提供开源开发许可证。

浏览器测试由

[![TestMu AI](https://raw.githubusercontent.com/recharts/recharts/main/www/public/assets/testmu-logo-black.svg)](https://www.testmuai.com/?utm_medium=sponsor&utm_source=recharts)

## 许可证

[MIT](http://opensource.org/licenses/MIT)

Copyright (c) 2015-2026 Recharts Group.
