import { CopyButton } from "../components/Code";

const COLUMNS = [
  {
    title: "文档",
    links: [
      { label: "指南", href: "https://recharts.github.io/guide/" },
      { label: "API 参考", href: "https://recharts.github.io/api/" },
      { label: "示例集", href: "https://recharts.github.io/examples/" },
      { label: "交互式组件库", href: "https://recharts.github.io/storybook/" },
    ],
  },
  {
    title: "项目",
    links: [
      { label: "源码", href: "https://github.com/recharts/recharts" },
      { label: "更新日志", href: "https://github.com/recharts/recharts/blob/master/CHANGELOG.md" },
      { label: "安装包", href: "https://www.npmjs.com/package/recharts" },
      { label: "许可协议", href: "https://github.com/recharts/recharts/blob/master/LICENSE" },
    ],
  },
  {
    title: "参与",
    links: [
      { label: "问题反馈", href: "https://github.com/recharts/recharts/issues" },
      { label: "讨论区", href: "https://github.com/recharts/recharts/discussions" },
      {
        label: "贡献指南",
        href: "https://github.com/recharts/recharts/blob/master/CONTRIBUTING.md",
      },
      {
        label: "行为准则",
        href: "https://github.com/recharts/recharts/blob/master/CODE_OF_CONDUCT.md",
      },
    ],
  },
];

const PALETTE = ["#8884d8", "#83a6ed", "#8dd1e1", "#82ca9d", "#a4de6c", "#d0ed57", "#ffc658"];

export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="shell">
        <div className="foot__top">
          <div>
            <p className="foot__title">
              图表是产品的一部分，
              <br />
              不该是它的<span>妥协</span>。
            </p>
            <p className="foot__copy">
              Recharts 把图形拆成 React 组件：可组合、可测试、可访问。你写的是界面，画出来的是图。
            </p>
            <div className="install" style={{ maxWidth: 360 }}>
              <code>pnpm add recharts</code>
              <CopyButton text="pnpm add recharts" />
            </div>
          </div>

          <div className="foot__cols">
            {COLUMNS.map((column) => (
              <div key={column.title}>
                <h3>{column.title}</h3>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="palette">
          <div className="palette__head">
            <span className="mono">默认调色板 · 页面取色自此</span>
            <span className="mono">7 色</span>
          </div>
          <div className="swatches">
            {PALETTE.map((color) => (
              <div className="swatch" key={color} style={{ ["--swatch" as string]: color }}>
                {color}
              </div>
            ))}
          </div>
        </div>

        <div className="foot__bottom">
          <span>页面内全部图表均由 Recharts 3.11.3 渲染 · 示例数据为虚构的城市运营数据</span>
          <span>Built with Vite+ · React 19</span>
        </div>
      </div>
    </footer>
  );
}
