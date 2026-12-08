# CodePilot · 会话统计

用离线脚本分析已有 Kilo Code 会话，查看各角色的消息数量，以及工具调用在不同状态下的次数。

## 快速开始

先用 Kilo CLI 导出已有会话，再用 Node.js 运行统计脚本：

```powershell
kilo export SESSION_ID --sanitize > session.json
node script/codepilot-session-summary.mjs session.json
```

脚本输出 JSON，摘要省略消息正文、命令和路径。也可以直接传入已导出的会话文件。

实现见 [codepilot-session-summary.mjs](script/codepilot-session-summary.mjs)。项目来源见 [CODEPILOT.md](CODEPILOT.md)，许可见 [LICENSE](LICENSE)。
