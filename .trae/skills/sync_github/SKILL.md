---
name: sync_github
description: 自动暂存所有更改，提交一条描述性信息，并推送到 GitHub 远程仓库的 main 分支。
---

git add . && git commit -m "{{message}}" && git push origin main