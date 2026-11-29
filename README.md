# FrostRaven 文章图解技能

两份可独立安装的 Agent Skills，用于给中文技术文章配图。

| 技能 | 用途 | 输出 |
| --- | --- | --- |
| [FrostRaven 原理图解](frostraven-explainer/SKILL.md) | 解释算法、结构与运行过程 | 可离线打开的 HTML、博客组件包、插入位置和图注 |
| [FrostRaven 纸页图解](frostraven-article-illustrator/SKILL.md) | 在文章需要解释处绘制高表意纸页手绘插图，支持自写提示词 | 正文配图、插入锚点、图注与提示词 |

## 在 Antigravity 中使用

将需要的技能文件夹复制到 `~/.gemini/config/skills/`，每个文件夹内应直接包含 `SKILL.md`。打开对话即可按名称调用。纸页图解使用宿主提供的生图工具。

```text
/frostraven-explainer 用一个能手算的例子，讲清 Transformer 的单头注意力。
/frostraven-article-illustrator 帮我通读这篇文章，只在真正需要解释的地方配高表意的纸页手绘插图。
```

安装 Node.js 后，可以从仓库根目录运行自注意力示例。生成的 HTML 可离线打开，组件 ZIP 可用于 FrostRaven 博客。

```sh
node frostraven-explainer/examples/attention.mjs ./output/attention
```

## 来源

纸页图解参考了 yang0 的 [handraw-style](https://github.com/yang0/handraw-style) 和 Ian 的 [Ian Xiaohei Illustrations](https://github.com/helloianneo)。原始许可与署名见[第三方说明](frostraven-article-illustrator/THIRD_PARTY_NOTICES.md)。

原理图解借鉴了 Ryan 的 [Anatomy](https://github.com/wheresryan22/anatomy) 和 [Teardown](https://github.com/elvarofficial/teardown) 的讲解方式。
