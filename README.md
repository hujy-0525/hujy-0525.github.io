# 胡嘉育｜AI 产品作品集

> 药学背景的 AI 产品探索者与 Vibe Coding 实践者。这里集中展示我的 AI 产品实习、产品方法与两个独立项目。

[在线作品集](https://hujy-0525.github.io/) · [AI 项目](https://hujy-0525.github.io/projects/) · [实习经历](https://hujy-0525.github.io/experience/) · [简历 PDF](https://hujy-0525.github.io/assets/resume.pdf)

![AI 产品作品集中的项目预览](assets/project-covers/zhixu-home.png)

## 关于我

我是胡嘉育，浙江大学药学硕士在读，曾在 vivo AI 产品部和百度 AI 搜索部参与 AI 助手体验与策略优化。我关注如何理解用户真正要完成的任务，并通过交互、策略、评测和持续验证，让 AI 更可靠地解决问题。

- **平台产品与需求落地**：完成需求分析、方案设计、跨团队推进和上线后的指标跟踪。
- **数据分析与异常定位**：结合用户行为与评测集拆解模型、交互和信源链路，将结论转成可执行的需求与优先级。
- **AI 产品实践**：独立完成个人知识沉淀工具和多智能体研究工作台的产品设计、Agent 编排、前后端开发与部署。

## 项目一：知序

**把零散聊天与文件，变成有来处的项目经验。**

知序是一个以证据为中心的本机知识工作台。它将完整聊天、文件与人工校订内容整理为可追溯的项目脉络和人物情境观点，并支持带来源检索。

- [产品作品集](https://hujy-0525.github.io/zhixu-showcase/)
- [3 分钟引导演示](https://hujy-0525.github.io/zhixu-showcase/walkthrough.html)
- [完整工作台](https://hujy-0525.github.io/zhixu-showcase/workspace.html)
- [项目源码](https://github.com/hujy-0525/zhixu)

### 核心亮点

- **双线建模**：同一证据同时支持项目变化与人物情境观点。
- **状态校验**：建议、决定、执行中和完成分别处理，避免把“建议验证”误写成“已经完成”。
- **版本引用**：来源校订后保留旧引用，并让受影响的知识卡重新进入待复核状态。
- **实际可操作**：支持消息与文件导入、附件预览、证据卡、全文检索和备份恢复。
- **隐私隔离**：公开站不连接私人知识库；访客修改仅保存在自己的浏览器中。

## 项目二：深度研究智能体

**把一次研究组织成可规划、可追溯、可继续的工作流。**

项目将复杂课题拆为研究任务，执行联网检索，沉淀带来源的笔记，检查证据缺口，并生成可回溯报告。重点不是替代通用大模型，而是验证如何把一次性的深度研究能力产品化。

- [产品作品集](https://hujy-0525.github.io/deep-research-portfolio/)
- [公开演示工作台](https://hujy-0525.github.io/deep-research-portfolio/demo.html)
- [项目源码](https://github.com/hujy-0525/deep-research-agent)

### 研究工作流

```mermaid
flowchart LR
  A[研究主题] --> B[TODO Planner]
  B --> C[Search Tool]
  C --> D[Task Summarizer]
  D --> E[Note Tool]
  E --> F{Evidence Review}
  F -->|存在缺口| C
  F -->|证据充分| G[Report Writer]
  G --> H[带来源报告]
```

### 核心能力

- **TODO Planner**：将主题拆成互补、可搜索验证的子任务。
- **Search Tool**：执行联网检索并保存可追溯来源。
- **Task Summarizer**：围绕任务目标提炼观点、数据和证据局限。
- **Evidence Review**：识别知识缺口并触发补充检索。
- **Report Writer**：仅使用已沉淀笔记生成最终报告与参考文献。
- **过程管理**：支持进度可视化、暂停、继续和 Markdown 导出。

## 实习经历

### vivo｜AI 产品部 · 小 V 策略组

围绕真实用户体验问题难定位、纯文本指引不直观和首答后的需求承接不足，参与行为指标治理、图文混排评测和多轮追问策略优化。

### 百度｜AI 搜索部

负责 AI 助手健康产品，主导健康意图分层策略与服务组件升级。通过评测集、Bad Case 归因和 Prompt 迭代提升意图识别与服务承接效果。

[查看完整实习案例](https://hujy-0525.github.io/experience/)

## 仓库结构

```text
assets/                         总作品集的样式、脚本、图片与简历
experience/                     实习经历页面
projects/                       AI 项目案例页面
zhixu-showcase/                 知序静态作品集和交互演示
deep-research-portfolio/        深度研究智能体作品集和演示
.nojekyll                       GitHub Pages 静态资源配置
```

这个仓库是 GitHub Pages 的统一发布仓库。两个项目的完整开发源码、测试和技术文档分别保留在 [`zhixu`](https://github.com/hujy-0525/zhixu) 与 [`deep-research-agent`](https://github.com/hujy-0525/deep-research-agent) 仓库中。

## 技术与发布

- 原生 HTML、CSS 与 JavaScript
- GitHub Pages 静态托管
- 所有作品集链接均使用 `hujy-0525.github.io`，不依赖 `chatgpt.site`
- 知序公开演示使用虚构数据，不包含私人聊天、内部材料、API Key 或生产配置

## 作者

胡嘉育｜浙江大学药学硕士｜AI 产品经理 / Vibe Coding 实践者

