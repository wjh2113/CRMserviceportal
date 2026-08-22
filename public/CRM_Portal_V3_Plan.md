# CRM 知识与服务赋能门户 — V3 架构版本功能规划与系统设计说明书

---

## 目录
1. [系统总体架构与设计理念（System Design）](#一系统总体架构与设计理念system-design)
2. [六大分区业务含义与数据流向设计（Business Meaning & Data Sources）](#二六大分区业务含义与数据流向设计)
   - [2.1 顶部区域（Header、动态广播与智能搜索）](#21-顶部区域header动态广播与智能搜索)
   - [2.2 中间区域（工作台待办、常用系统入口与 BI 报表矩阵）](#22-中间区域工作台待办常用系统入口与-bi-报表矩阵)
   - [2.3 CRM 知识中心（四大支柱与 SharePoint PDF 集成）](#23-crm-知识中心四大支柱与-sharepoint-pdf-集成)
   - [2.4 个人学习与培训中心](#24-个人学习与培训中心)
   - [2.5 下载中心（受控交付物仓库）](#25-下载中心受控交付物仓库)
   - [2.6 常见问题解答（FAQ）分区与智能直达闭环](#26-常见问题解答faq分区与智能直达闭环)
3. [系统技术架构与数据模型规范（Technical Specifications）](#三系统技术架构与数据模型规范technical-specifications)
4. [离线单文件导出与 Excel 同步机制](#四离线单文件导出与-excel-同步机制)

---

## 一、系统总体架构与设计理念（System Design）

### 1.1 系统架构设计原则
本门户（V3 版本）采用 **“以员工日常作业为核心的敏捷工作台 + 云端企业级 SharePoint 知识库标准化”** 架构设计，遵循以下三大核心原则：
1. **工作台驱动（Workbench-Driven）**：进入系统第一视觉聚焦于“我的待办”、“我的常用入口”与“实时业务 BI 报表”，最大化缩短日常作业路径。
2. **知识合规与云端一体化（SharePoint Standardized）**：全量 SOP 与操作手册摒弃本地散落文件，统一对接并呈现为受控 **SharePoint 云端 PDF 标准预览页面**，支持版本履历、受控盖章、权限控制与在线打印。
3. **闭环排障与 AI 赋能（Closed-Loop Self-Service）**：通过常见问题（FAQ）一键关联 SOP 知识库，搭配 **e-TELer 智能问答机器人**，实现 80% 常见系统/业务咨询的自助化解决。

### 1.2 系统架构拓扑图

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                        前端表示层 (React 18 + Tailwind CSS + Lucide)                   │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ 1. 顶部中枢   │ 2. 个人工作台/BI  │ 3. 知识中心(SharePoint) │ 4. 学习中心 │ 5. 下载 │ 6. FAQ  │
├───────────────┴──────────────────┴───────────────────────┴─────────────┴────────┴────────┤
│                       状态管理与数据联动层 (EventBus / LocalStorage)                    │
│      - 全局路由导航调度 (navigate CustomEvent)                                          │
│      - BI 报表动态收藏与时间戳同步 (bi_favorites_changed)                                 │
│      - 用户常用链接自定义持久化 (quick_links_custom)                                    │
├────────────────────────────────────────────────────────────────────────────────────────┤
│                             底层数据源体系 (Data Sources)                               │
│  [本地 Mock/TS 数据]      [SharePoint 云文档]       [Power BI 嵌入服务]    [CRM 主系统 API] │
│  - mockData.ts (SOP/FAQ) - 云端受控 PDF/Doc      - DirectQuery 报表流   - 工单待办/审批流 │
│  - reportsData.ts (BI)   - 实时修订履历          - T+1 聚合经营数据     - 用户身份与权限   │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 二、六大分区业务含义与数据流向设计

---

### 2.1 顶部区域（Header、动态广播与智能搜索）

#### 1. 业务含义与管理价值 (Business Meaning)
- **品牌与多系统导航**：作为企业的统一业务中枢，为销售与售后团队提供顶层身份标识，并支持一键切换到 AST Pro、WISDOM 等兄弟系统。
- **关键公告强触达**：动态广播跑马灯用于推送突发系统停机维护、月度结账封板、新功能版本上线（如 V3.2 上线）等强时效业务通知。
- **智能化检索与分流**：降低用户找寻文档的时间成本，通过 **e-TELer 智能机器人** 实现业务知识秒级问答与意图识别。

#### 2. 系统设计与所用组件 (System Design & Components)
- **全局顶栏组件**：`src/components/Header.tsx`。内置 Sticky 吸顶（`z-40`）、主题模式切换（极简、商务蓝、全蓝、暗黑）以及用户 Profile。
- **公告栏组件**：`src/components/NotificationsBanner.tsx`。包含跑马灯定时器滚动逻辑，支持点击弹出公告全量模态框。
- **Hero 搜索与 AI 唤醒组件**：`src/components/Hero.tsx`、`src/components/Chatbot.tsx`。输入框支持防抖实时模糊匹配，热门标签点击直接触发全局导航事件。

#### 3. 数据源构成 (Data Sources)
- **用户信息与权限**：对接企业 SSO 鉴权中心，获取用户角色（如 `Service Engineer`）、所属部门与操作权限。
- **广播公告数据**：`mockData.ts` 中的 `notifications` 数组（生产对接 CMS 系统 `GET /api/v1/broadcasts`），包含 `id`、`title`、`type`、`date`、`content`。
- **AI 知识库索引库**：`mockData.ts` 中全量知识与 FAQ 向量索引，生产环境对接企业知识库大模型 RAG 服务（`POST /api/v1/ai/query`）。

---

### 2.2 中间区域（工作台待办、常用系统入口与 BI 报表矩阵）

#### 1. 业务含义与管理价值 (Business Meaning)
- **个人待办看板**：为一线工程师提供“晨会与日常作业看板”，明确当天亟待处理的工单数量（如 5 张待处理 WO）与 3 个审批流，避免业务延误导致 SLA 超时。
- **常用系统矩阵**：消除工程师在不同业务子系统间反复查找收藏夹的痛点，支持工程师自定义添加高频系统。
- **经营 BI 报表 4 行矩阵**：让一线团队与基层主管实时感知区域业绩达成率、备件消耗周转率与客户满意度（CSAT），首页通过 **收藏机制** 动态展示最关心的 4 项核心经营报表。

#### 2. 系统设计与所用组件 (System Design & Components)
- **欢迎待办组件**：`src/components/WelcomeMessage.tsx`。渲染待办计数 Badge，绑定点击触发工作流跳转。
- **快捷入口组件**：`src/components/QuickLinks.tsx`。网格化卡片，支持用户通过 Modal 自主新增、编辑、删除外链，数据存储于 LocalStorage。
- **BI 报表中心与 4 行展示组件**：`src/components/QuickLinks.tsx` + `src/reportsData.ts`。首页卡片下方固定展示 4 行条目；点击右上角 `> 更多` 展开全量 10 大 BI 报表抽屉；报表卡片上的星标点击即时更新收藏时间戳，并触发 `bi_favorites_changed` 全局自定义事件，首页自动响应排序。
- **运营数据挂件**：`src/components/SidebarWidgets.tsx`。展示本月活跃度、SOP 下载量、AI 解答率等运营指标。

#### 3. 数据源构成 (Data Sources)
- **待办数据源**：CRM 业务核心数据库接口（`GET /api/v1/user/todos`），获取 `pendingWOCount: 5`, `pendingApprovalCount: 3` 等实时统计。
- **快捷入口数据源**：`mockData.ts` 中的 `quickLinks` 基础数组，结合浏览器本地存储 `localStorage.getItem("custom_quick_links")` 进行合并。
- **BI 报表数据源**：`reportsData.ts` 中的 `DEFAULT_BI_REPORTS` 报表实体库（包含大客户销售漏斗、工单处理时效、备件消耗预测、CSAT看板等 10 大报表指标元数据），生产环境对接 **Microsoft Power BI Embedded API / Tableau REST API**。
- **运营看板数据源**：后台分析日志服务（`GET /api/v1/analytics/summary`）。

---

### 2.3 CRM 知识中心（四大支柱与 SharePoint PDF 集成）

#### 1. 业务含义与管理价值 (Business Meaning)
- **业务能力的标准化与知识传承**：解决企业内部“新人上手慢”、“工单操作不规范”、“系统新功能推不动”、“疑难场景无处查”的痛点。
- **V3 版本的受控云端文档合规**：V3 版本将知识中心全量条目统一升级为 **SharePoint 受控 PDF 阅读标准**，确保一线工程师查阅的每一篇 SOP 都是企业质量管理体系（QMS）最新受控版本，杜绝因本地私存老文档导致的操作事故。

#### 2. 四大模块划分与呈现形态
1. **新手入门 (SOP)**：面向新人，包含系统架构概念、首次权限申请、基础时区与视图配置。
2. **功能操作指南 & 手册**：面向日常高频作业，涵盖 WO 工单端到端全流程、工时填报、Parts 备件领用退库、Case 升级规范。
3. **新功能专区**：面向版本升级，包含 V3.2 新版 UI 介绍、移动端扫码报工、AI 助手使用教程。
4. **业务场景中心**：面向场景化排障，包含关 WO 校验规则、提交 TSR 支持等。

#### 3. 系统设计与 SharePoint PDF 交互实现 (System Design & Presentation)
- **知识中心入口组件**：`src/components/KnowledgeCenter.tsx`（入参 `isV3={true}`）。
- **统一点击路由分发**：在 V3 模式下，用户点击四大板块中任何一项，均会自动封装格式前缀（`DOC: [文档名].pdf`），派发 `window.dispatchEvent(new CustomEvent("navigate", { detail: { title: "DOC: ..." } }))`。
- **SharePoint PDF 渲染组件**：`src/components/DetailPage.tsx`（`PDFViewerMockup`）。
  - **顶部操作栏**：呈现 SharePoint 官方设计规范——红底 PDF 标识、文档标题、☁️ “已保存至 SharePoint”状态、以及【复制分享链接】、【打印】、【下载 PDF 原件】等受控动作。
  - **正文阅读器**：以 A4 纸张比例渲染受控编号、版本修订履历（Rev 3.2）、前置准备清单、多步骤作业表格、输入字段校验表与防错注意事项。

#### 4. 数据源构成 (Data Sources)
- **知识目录数据源**：`mockData.ts` 中的 `knowledgeCenter` 对象（分设 `gettingStarted`, `operationGuides`, `newFeatures`, `rules` 四个分类数组）。
- **SharePoint PDF 云端文档源**：
  - 生产对接 **Microsoft Graph API (SharePoint Online Document Library)**：
    `GET https://graph.microsoft.com/v1.0/sites/{site-id}/drives/{drive-id}/root:/{doc-path}:/content`
  - 提取文档元数据（文档编号、作者、受控密级、最后修改时间）。

---

### 2.4 个人学习与培训中心

#### 1. 业务含义与管理价值 (Business Meaning)
- **从“被动检索”到“主动赋能与上岗认证”**：构建员工从入职培训、专业技能提升到考评认证的全闭环，量化评估工程师的业务达标情况。

#### 2. 系统设计与所用组件 (System Design & Components)
- **培训中心概览组件**：`src/components/LearningCenter.tsx`。
- **视频模块**：展示 8 门推荐视频微课，标明课程时长（如 `15:30`）、难度评级与播放热度；点击弹出视频播放模拟器与目录章节大纲。
- **资料库模块**：展示 6 份高阶白皮书与培训教材，标注 PDF/PPTX 文件属性，点击同样联动呼出 SharePoint PDF 阅读器。
- **个人培训打卡与认证计划**：`src/components/DetailPage.tsx`（`TrainingDetailMockup`）。包含可视化进度环（如新员工入职认证 60%）、阶段性考试成绩与通过后的“数字证书生成与导出”机制。

#### 3. 数据源构成 (Data Sources)
- **视频与文档课程源**：`mockData.ts` 中的 `learningCenter` 对象（`courses`, `materials`, `trainingPlans` 集合）。
- **个人学习进度数据源**：企业 LMS 学习管理系统 API（`GET /api/v1/lms/user/progress`），获取各课时完成百分比、随堂测验打分与通关认证标识。

---

### 2.5 下载中心（受控交付物仓库）

#### 1. 业务含义与管理价值 (Business Meaning)
- **离线与现场工具支撑**：针对部分现场无网络或弱网作业环境，提供官方认证的离线工单模版、手持 PDA 条码扫描插件与标准开发规范包。

#### 2. 系统设计与所用组件 (System Design & Components)
- **侧边栏下载组件**：`src/components/SidebarWidgets.tsx`（`DownloadsWidget`）。
- **全量下载中心组件**：`src/components/DetailPage.tsx`（`DownloadListMockup`）。
- **交互动作**：点击卡片或下载按钮直接触发流式文件下载，显示真实文件大小与格式图标。

#### 3. 数据源构成 (Data Sources)
- **文件资产元数据源**：`mockData.ts` 中的 `downloads` 数组（包含 `name`, `size`, `type`, `downloads`, `url`）。
- **文件存储服务**：企业对象存储服务（AWS S3 / Azure Blob Storage / 阿里云 OSS），如 `GET /storage/packages/pda-scanner-v3.apk`。

---

### 2.6 常见问题解答（FAQ）分区与智能直达闭环

#### 1. 业务含义与管理价值 (Business Meaning)
- **一线问题即时清零**：汇总 IT 服务台与业务运营后台高频提问（如“为什么无法关WO”、“备件领用退库流程”），减少 80% 的服务台工单量。
- **智能关联闭环**：FAQ 不仅给出极简文字解答，更直接附带 `查看SOP ->` 锚点，引导用户直达权威规范，避免信息断层。

#### 2. 系统设计与智能联动 (System Design & Interactive Logic)
- **首页 FAQ 折叠组件**：`src/components/FAQ.tsx`。
- **FAQ 大厅组件**：`src/components/DetailPage.tsx`（`FAQListMockup`）。
- **智能 SOP 直达引擎**：FAQ 内容渲染时通过正则扫描关键字 `查看SOP ->`，自动封装为超链接按钮；点击后直接以 SharePoint PDF 模式打开对应的 SOP 手册。

#### 3. 数据源构成 (Data Sources)
- **FAQ 数据集**：`mockData.ts` 中的 `faqCategories` 数组（涵盖操作咨询、系统问题、账号权限、业务咨询、数据问题 5 大类别共 18 条高频问题）。
- **知识关联索引**：后台知识图谱服务接口（`GET /api/v1/kb/faq-sop-relations`）。

---

## 三、系统技术架构与数据模型规范（Technical Specifications）

### 3.1 核心 TypeScript 数据接口模型
系统采用强类型定义保证数据的一致性与健壮性：

```typescript
// 1. BI 报表模型
export interface BIReport {
  id: string;
  title: string;
  category: '销售管理' | '售后服务' | '备件供应链' | '客户成功' | '质量分析';
  description: string;
  views: number;
  tags: string[];
  metrics: { label: string; value: string }[];
  icon: string;
  isFavorited?: boolean;
  favoritedAt?: number; // 收藏时间戳，用于首页动态抓取前4行
}

// 2. SharePoint 受控 PDF 文档模型
export interface SharePointDoc {
  docId: string;
  title: string;
  controlNumber: string; // 受控编号，如 SOP-CRM-2026-08
  revision: string;      // 版本号，如 Rev 3.2
  securityLevel: '公开' | '内部受控' | '绝密';
  author: string;
  lastModified: string;
  fileSize: string;
  downloadUrl: string;
  sections: {
    sectionTitle: string;
    steps: { stepNumber: number; action: string; note?: string }[];
  }[];
}

// 3. FAQ 与 SOP 关联模型
export interface FAQItem {
  id: string;
  question: string;
  category: string;
  answer: string;
  relatedSopTitle?: string; // 关联的 SharePoint PDF 标题
  hotCount: number;
}
```

---

## 四、离线单文件导出与 Excel 同步机制

### 4.1 单文件 HTML 离线打包引擎 (`ThemeControls.tsx`)
- **构建逻辑**：通过 Vite SingleFile 插件将全量 React 运行时、Tailwind 样式表、Lucide 图标包与所有 Mock 数据无缝内嵌为单一的 `crm-service-portal-latest.html`。
- **业务价值**：支持在无互联网、内网封闭隔离环境或离线客户现场直接双击运行，完整保留 V1、V2、V3 三版本切换与所有 SharePoint PDF 模拟阅读功能。

### 4.2 Excel 全业务数据模版自动化同步 (`generate_excel.cjs`)
- **构建生命周期绑定**：每次执行 `npm run build` 均自动触发脚本生成 `public/CRM_Data_Collection_Template.xlsx`。
- **包含 6 大业务工作表**：
  1. **快捷入口 Sheet**：7 大业务系统元数据与 URL 映射表。
  2. **BI 报表中心 Sheet**：全量 10 大 BI 报表分类、指标摘要与首页推荐位标识。
  3. **CRM 知识库中心 Sheet**：20 篇四大板块标准文档清单与 SharePoint 映射。
  4. **常见问题解答 FAQ Sheet**：18 条高频业务/系统 Q&A 及关联 SOP 对照表。
  5. **学习与培训中心 Sheet**：8 门微课、6 份教材与 6 大认证计划计划表。
  6. **下载中心 Sheet**：8 项官方交付物包列表。
- **一键下载**：点击右上角工具栏的 **【Excel模板】** 按钮即可即时下载最新生成的结构化数据表。
