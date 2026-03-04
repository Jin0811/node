## TypeScript 系统学习路线图

### 一、总体路线概览

基于你当前：JavaScript / HTML / CSS / Vue / React 经验扎实、对 TS 有基础认知但不够系统，建议按 **6 个阶段** 学习，每阶段包含目标、知识点、资源与实践项目：

1. **阶段 1：TS 基础语法 & 常用类型（3–5 天）**  
2. **阶段 2：高级类型 & TS 体操（7–10 天）**  
3. **阶段 3：tsconfig 与工程化（3–5 天）**  
4. **阶段 4：Vue 3 + TS 深度集成（7–10 天）**  
5. **阶段 5：React + TS 实战（7–10 天）**  
6. **阶段 6：项目级最佳实践 & 常见坑（10–14 天）**，并顺带过渡到全栈（Node / NestJS）

---

### 二、阶段 1：TypeScript 基础语法夯实（3–5 天）

#### 1. 学习目标

- 能把日常 JS 代码自然地用 TS 改写。
- 熟练使用基础类型、函数类型、接口 / 类型别名。
- 能在小项目中开启 `strict` 模式并修完类型错误。

#### 2. 核心知识点

- **基础类型**：`string` / `number` / `boolean` / `null` / `undefined` / `unknown` / `any` / `void` / `never`
- **对象与函数**：
  - `interface` 与 `type` 的基本用法
  - 函数声明与函数类型：参数、返回值、可选参数、默认值、剩余参数
- **数组与元组**：
  - `T[]`、`Array<T>`，`[string, number]` 元组
- **枚举与字面量类型**：
  - `enum`、`const enum`
  - 字面量联合：`type Direction = 'left' | 'right'`
- **类型别名与接口扩展**：
  - `type` / `interface` 的基本使用与简单扩展

#### 3. 推荐资源

- **官方文档**：
  - [TypeScript Handbook – The Basics](https://www.typescriptlang.org/docs/handbook/2/basic-types.html)
  - [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
- **中文教程**：
  - [深入理解 TypeScript（中文）](https://jkchao.github.io/typescript-book-chinese/) 前 4–5 章
- **视频（可选）**：
  - B 站搜索：“TypeScript 入门到实战”，选择一套时长 6–10 小时的系列课。

#### 4. 实践项目建议

- **把一个小型 JS 项目改写成 TS**：
  - 例如：ToDo 应用、列表过滤、简单表单页面。
  - 步骤建议：
    - 使用 `tsc --init` 新建 `tsconfig.json`。
    - 将 `.js` 改为 `.ts`，根据编译错误补类型。
    - 控制 `any` 用量，只在明确的边界位置使用。

---

### 三、阶段 2：高级类型 & TS 体操基础（7–10 天）

#### 1. 学习目标

- 掌握泛型、联合、交叉、映射、条件类型等高级特性并能在项目中使用。
- 能看懂大部分 `.d.ts` 声明文件中的常见写法。
- 入门 TS 体操，能解决 type-challenges 中 easy/medium 难度题目。

#### 2. 核心知识点

- **泛型（Generics）**：
  - 泛型函数、接口、类型别名、类
  - 泛型约束 `extends`、默认值 `T = any`
  - 在工具函数、组件 props 中设计泛型参数
- **联合类型 & 交叉类型**：
  - 联合 `A | B`：配合类型缩小（控制流分析）
  - 交叉 `A & B`：合并多个类型（组件增强、HOC 等场景）
- **类型收窄与类型守卫**：
  - `typeof` / `instanceof`
  - 自定义守卫：`param is Foo`
- **映射类型 & 内置工具类型**：
  - `keyof`，索引访问类型 `T[K]`
  - 映射类型：`{ [K in keyof T]?: T[K] }`
  - 内置工具：`Partial` / `Required` / `Readonly` / `Pick` / `Omit` / `Record` 等
- **条件类型 & infer（TS 体操核心）**：
  - 基本条件：`T extends U ? X : Y`
  - 分布式条件类型：`(A | B) extends U ? X : Y`
  - `infer` 提取类型参数：从函数、Promise、数组类型中提取内部类型
- **模板字面量类型**：
  - 例如：``type Route = `/user/${number}` `` 动态字符串类型

#### 3. 推荐资源

- **官方文档高级部分**：
  - [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
  - [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
  - [More on Functions](https://www.typescriptlang.org/docs/handbook/2/functions.html)
  - [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- **TS 体操 / 深度资料**：
  - [TypeScript Deep Dive](https://basarat.gitbook.io/typescript/) 高级章节
  - [type-challenges 题库](https://github.com/type-challenges/type-challenges)：从 easy → medium 逐步挑战
  - 《深入理解 TypeScript》中的“高级类型”章节

#### 4. 实践项目建议

- **封装一套工具类型 + 处理 API 响应数据**：
  - 抽象后端返回的接口：`ApiResponse<T>`。
  - 使用条件类型 + 映射类型，编写几个常用工具类型，例如：`DeepPartial<T>`、`Mutable<T>` 等。
- **TS 体操练习**：
  - 每天做 3–5 道 type-challenges 的 easy/medium 题。
  - 遇到不会的，对照讨论区答案，重点理解 `infer` 与条件类型的组合用法。

---

### 四、阶段 3：tsconfig.json 与工程化（3–5 天）

#### 1. 学习目标

- 能从零创建一个 TS 工程，理解常用编译选项的含义。
- 知道生产项目推荐的 tsconfig 配置组合，以及何时放宽 / 收紧严格度。

#### 2. 核心知识点

- **tsconfig 结构与继承**：
  - `extends`、`include`、`exclude`、`files` 的作用。
- **核心编译选项**：
  - `target`（ES5 / ES2015 / ESNext）
  - `module`、`moduleResolution`（Node / bundler）
  - `lib`（如：`DOM` / `ESNext`）
  - `allowJs`、`checkJs`（用于渐进迁移 JS 项目）
  - 路径别名：`baseUrl` + `paths`
- **严格模式相关**：
  - `strict` 总开关及子选项：`strictNullChecks` / `noImplicitAny` / `strictFunctionTypes` 等。
  - 常见错误信息的含义（例如 `Object is possibly 'null'`）。
- **输出与声明**：
  - `outDir`、`declaration`、`sourceMap` 等。
- **工程 best practice**：
  - 拆分多层 tsconfig：`tsconfig.base.json` + `tsconfig.app.json` + `tsconfig.build.json`。
  - monorepo 中的 tsconfig 继承关系设计。

#### 3. 推荐资源

- **官方文档**：
  - [tsconfig Reference](https://www.typescriptlang.org/tsconfig)
- **实践文章（中文可搜）**：
  - 关键词：“tsconfig 最佳实践”、“tsconfig 配置说明”。

#### 4. 实践项目建议

- **为自己的项目手写一套 tsconfig**：
  - 为一个新建的 `ts-node` 或 `Vite + TS` 项目配置合适的 `tsconfig.json`。
  - 给现有 JS 项目新增 `tsconfig.json`，开启 `allowJs` / `checkJs` 做渐进迁移。
  - 尝试拆分：基础配置 + 运行配置 + 构建配置 三层文件。

---

### 五、阶段 4：TypeScript + Vue 3 深度集成（7–10 天）

#### 1. 学习目标

- 熟练使用 Vue 3 + TS 的常见写法，能编写类型安全的组件和组合式函数。
- 能处理 props / emit / slots 的类型定义，以及 `ref` / `reactive` 类型推断问题。

#### 2. 核心知识点

- **基础集成方式**：
  - 使用 Vite 官方模板：`npm create vite@latest my-app -- --template vue-ts`。
  - `.vue` 文件中采用 `<script setup lang="ts">`。
- **组件类型定义**：
  - `defineProps` / `withDefaults` / `defineEmits` 的类型写法。
  - 组件 `emit` 事件的参数类型约束。
- **组合式 API + TS**：
  - `ref` / `reactive` / `computed` 的类型推断特性。
  - 自定义 `useXxx` 组合函数的泛型设计。
- **全局类型声明**：
  - `env.d.ts` 中扩展模块声明（静态资源、第三方模块）。
  - 全局组件类型声明（如使用自动导入组件时）。
- **常见难点**：
  - Options API 下 `this` 类型（维护旧项目时）。
  - 模板中 `v-for` / `v-if` 的类型缺失，通过 TS 边界函数弥补。

#### 3. 推荐资源

- **官方文档**：
  - [Vue 3 – TypeScript Support](https://vuejs.org/guide/typescript/overview.html)
  - [Vite – Vue + TS 模板指南](https://vitejs.dev/guide/#scaffolding-your-first-vite-project)
- **社区资料**：
  - 关键词：“Vue 3 + TypeScript 最佳实践”、“Vue 3 TS 项目模板”。

#### 4. 实践项目建议

- **Vue 3 + TS 实战小项目（推荐后台管理页面）**：
  - 例如：简单的后台管理列表（表格 + 搜索 + 表单）。
  - 要求：
    - 所有接口返回有明确类型定义。
    - 组件 `props` / `emit` 完整标注类型。
    - 封装 `useTable` / `useForm` 等组合函数，用泛型承载数据结构。
- **简单组件库练习（可选）**：
  - 编写 2–3 个常用组件（如 `Button`、`Modal`、`Form`），并为其 props 和事件全部写类型。

---

### 六、阶段 5：TypeScript + React 实战（7–10 天）

#### 1. 学习目标

- 熟练在 React 项目中使用 TS，包括函数组件、Hooks、Context、HOC 等。
- 理解 `React.FC` 相关的讨论与推荐实践写法。

#### 2. 核心知识点

- **项目初始化**：
  - 使用 Vite 模板：`npm create vite@latest my-app -- --template react-ts`。
- **组件类型定义**：
  - 函数组件 Props 类型：`type Props = { ... }`，`(props: Props) => JSX.Element`。
  - DOM 事件类型：例如 `React.MouseEvent<HTMLButtonElement>` 等。
- **Hooks 类型**：
  - `useState` 初始值的类型推断 / 泛型指定。
  - `useRef` 的 DOM / 自定义类型写法。
  - 自定义 Hooks 的泛型设计：例如 `useFetch<T>()`。
- **Context 与全局状态**：
  - `createContext` 默认值及类型定义。
  - Reducer 模式下 `Action` 联合类型设计。
- **第三方库类型集成**：
  - React Router、Redux/RTK、TanStack Query 等的类型使用要点。
- **常见问题**：
  - 是否使用 `React.FC`、`PropsWithChildren` 的利弊。
  - 高阶组件（HOC）中 props 透传时的类型处理。

#### 3. 推荐资源

- **官方 & 社区**：
  - [React + TypeScript Cheatsheets](https://react-typescript-cheatsheet.netlify.app/)（强烈推荐）。
  - Vite React TS 模板的官方说明。
- **实践文章**：
  - 关键词：“React TypeScript 最佳实践”、“React hooks TypeScript 类型总结”。

#### 4. 实践项目建议

- **React + TS SPA 项目**：
  - 示例：Github 用户搜索、Todo、看板等。
  - 使用：
    - `React Router`：为路由参数和 loader / action 写类型。
    - 全局状态（Context 或 Zustand / Redux）：state 与 action 类型完整。
  - 要求：
    - 至少编写 3 个自定义 Hooks。
    - 尝试封装一个带泛型的列表组件，如：`Table<T>`。

---

### 七、阶段 6：实际项目最佳实践 & 常见坑 + 全栈延伸（10–14 天）

#### 1. 学习目标

- 形成一套 TS 工程实践 checklist，知道新项目从 0 到上线的类型安全路径。
- 能主动分析与解决日常 TS 问题，而不是依赖 `any` 兜底。
- 初步掌握 Node / NestJS + TS，向全栈开发过渡。

#### 2. 核心知识点

- **工程实践与规范**：
  - 强制开启 `strict: true`，只在明确边界降级类型要求。
  - 保证类型与实现同步：尽量做到“写代码时就写类型”，避免事后补类型。
  - 类型文件组织：建立 `types/` 目录，按业务模块拆分类型。
  - 接口类型共享：前后端共用 `@types/api` 包（单仓或多仓）。
- **常见类型问题与解决方案**：
  - 滥用 `any`：
    - 尽量使用 `unknown` + 类型守卫替代。
    - 在 API 封装层集中处理 `any`，业务层避免扩散。
  - 第三方库无类型声明：
    - 安装 `@types/*`，或书写 `declare module 'xxx'` 声明。
  - `null` / `undefined` 导致的错误：
    - 通过 `strictNullChecks` 强制处理。
    - 在类型设计中显式区分“未加载 / 加载中 / 已加载”等状态。
  - TS 体操导致编译性能问题：
    - 控制类型体操复杂度，避免过度嵌套条件类型。
- **与构建工具的深度整合**：
  - **Vite**：
    - 理解 Vite 对 TS 的处理方式（主要用作转译，不做类型检查）。
    - 使用 `vue-tsc` 或 `tsc --noEmit` 在开发或 CI 中进行类型检查。
  - **Webpack**：
    - `ts-loader` vs `babel-loader` + `@babel/preset-typescript` 的区别。
    - 使用 `fork-ts-checker-webpack-plugin` 开启异步类型检查。
  - **构建性能与开发体验（DX）**：
    - 将“打包”和“类型检查”拆为两步，在 CI 中单独运行 `tsc --noEmit`。
- **全栈延伸（Node / NestJS）**：
  - 使用 `ts-node` 或 `tsx` 运行 TS 代码。
  - 推荐尝试 NestJS 或 Express + TS 搭建简单后端：
    - 设计 `ApiResponse<T>` 类型。
    - 定义中间件类型、路由处理器参数类型等。

#### 3. 推荐资源

- **最佳实践**：
  - 搜索：“TypeScript 最佳实践”、“large-scale TypeScript application patterns”。
  - [TypeScript Deep Dive – Project Setup 章节](https://basarat.gitbook.io/typescript/project)。
- **全栈 / Node**：
  - [NestJS 官方文档](https://docs.nestjs.com/)，示例全部使用 TS。
  - “Express + TypeScript 实战” 相关教程。

#### 4. 实践项目建议

- **综合项目：前后端一体的 TS 应用**：
  - **后端**：NestJS / Express + TS 提供 REST API。
  - **前端**：Vue 3 + TS 或 React + TS 调用这些接口。
  - 重点实践：
    - 将接口 Request / Response 类型抽离成共享包，供前后端复用。
    - 严格限制前端业务代码中出现 `any`，使用共享类型与工具类型构建类型安全链路。

---

### 八、整体时间与学习节奏建议

假设工作日每天投入 1–2 小时、周末 3–4 小时，大致节奏可为：

- 阶段 1：3–5 天（集中把基础语法跑通，并改写一个小项目）。
- 阶段 2：7–10 天（系统掌握高级类型，配合 TS 体操练习）。
- 阶段 3：3–5 天（并行用于你现有项目的 tsconfig 调优）。
- 阶段 4：7–10 天（Vue 3 + TS 深度实战）。
- 阶段 5：7–10 天（React + TS 深度实战）。
- 阶段 6：10–14 天（结合真实业务项目持续打磨，尝试全栈）。

总计约 6–8 周时间，可以从“会用 TS”升级到“能用 TS 设计类型、影响项目架构”的水平。

---

### 九、利用现有前端经验高效过渡的建议

- **从重写旧项目开始，而不是从 0 写 demo**：
  - 从当前维护的 Vue / React 项目中挑选一个模块，尝试 TS 化改造，会直接遇到真实的边界和坑。
- **把 TS 报错当作学习路径**：
  - 看不懂的 TS 报错，先查官方文档，再搜索错误关键字，反向学习语言特性。
- **坚持做 TS 体操，但避免过度投入**：
  - 每天花 20–30 分钟做 type-challenges 练习，到 medium 难度即可；hard 题可视兴趣选择性挑战。
