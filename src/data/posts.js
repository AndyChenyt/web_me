export const posts = [
  {
    id: 1,
    title: '开始使用 React 和 Tailwind CSS 构建网站',
    excerpt: '本文将介绍如何使用 React 18 和 Tailwind CSS 快速搭建一个现代化的个人博客网站。我们将涵盖项目初始化、配置以及基础组件的开发。',
    content: `
# 开始使用 React 和 Tailwind CSS 构建网站

React 和 Tailwind CSS 是当今前端开发中最流行的组合之一。React 提供了强大的组件化开发模式，而 Tailwind CSS 则通过其实用优先（Utility-First）的理念，极大地提高了样式开发的效率。

## 为什么选择这个组合？

1. **开发速度快**：Tailwind 的原子类让你无需在 CSS 文件和 HTML 之间来回切换。
2. **组件化**：React 的组件化思想与 Tailwind 完美契合，可以轻松封装可复用的 UI 组件。
3. **响应式设计**：Tailwind 内置了强大的响应式前缀，适配各种屏幕尺寸变得异常简单。

## 快速开始

首先，我们需要使用 Vite 创建一个新的 React 项目：

\`\`\`bash
npm create vite@latest my-blog -- --template react
cd my-blog
npm install
\`\`\`

接下来，安装 Tailwind CSS：

\`\`\`bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
\`\`\`

配置 \`tailwind.config.js\`：

\`\`\`javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
\`\`\`

现在，你就可以开始愉快的编码了！
    `,
    date: '2023-10-01',
    author: 'Andy Chen',
    tags: ['React', 'Tailwind CSS', 'Web Development'],
  },
  {
    id: 2,
    title: '深入理解 React Hooks',
    excerpt: 'React Hooks 彻底改变了我们编写 React 组件的方式。本文将深入探讨 useState, useEffect 等核心 Hook 的原理和最佳实践。',
    content: `
# 深入理解 React Hooks

自 React 16.8 引入 Hooks 以来，函数式组件变得异常强大。Hooks 让我们能够在不编写 Class 组件的情况下使用 State 和其他 React 特性。

## useState

\`useState\` 是最基础的 Hook，用于在函数组件中添加状态。

\`\`\`javascript
const [count, setCount] = useState(0);
\`\`\`

## useEffect

\`useEffect\` 用于处理副作用，比如数据获取、订阅或手动修改 DOM。它相当于 Class 组件中的 \`componentDidMount\`，\`componentDidUpdate\` 和 \`componentWillUnmount\` 的组合。

\`\`\`javascript
useEffect(() => {
  document.title = \`You clicked \${count} times\`;
}, [count]);
\`\`\`

## 自定义 Hooks

Hooks 的一大优势是逻辑复用。我们可以创建自定义 Hooks 来封装通用的逻辑。

\`\`\`javascript
function useWindowSize() {
  const [size, setSize] = useState([window.innerWidth, window.innerHeight]);
  // ... implementation
  return size;
}
\`\`\`
    `,
    date: '2023-10-15',
    author: 'Andy Chen',
    tags: ['React', 'Hooks', 'JavaScript'],
  },
  {
    id: 3,
    title: '2024 年前端开发趋势展望',
    excerpt: '随着技术的不断演进，前端开发领域也在发生着翻天覆地的变化。本文将预测 2024 年可能主导前端开发的几个关键趋势。',
    content: `
# 2024 年前端开发趋势展望

前端开发领域变化极快，紧跟趋势对于开发者来说至关重要。

## 1. AI 辅助编码

随着 GitHub Copilot 和 ChatGPT 的普及，AI 正在成为开发者的得力助手。它不仅能自动补全代码，还能帮助生成测试用例、解释复杂逻辑。

## 2. 服务端组件 (RSC)

React Server Components 正在改变我们构建应用的方式。通过在服务端渲染组件，我们可以显著减少发送到客户端的 JavaScript 代码量，从而提升性能。

## 3. 全栈框架的兴起

Next.js, Remix, Nuxt 等元框架（Meta-Frameworks）变得越来越流行。它们提供了开箱即用的路由、SSR、API 路由等功能，让前端开发者能够轻松构建全栈应用。

## 4. 构建工具的革新

Vite, Turbopack 等基于 Rust/Go 的构建工具正在取代 Webpack，提供毫秒级的热更新体验。
    `,
    date: '2023-11-05',
    author: 'Andy Chen',
    tags: ['Trends', 'AI', 'Fullstack'],
  },
];
