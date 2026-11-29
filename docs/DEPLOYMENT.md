# 網站部署

Portal、HRM 與各 app 都是前端 remote，由 `noah-platform` 組裝成一個網站。登入、API 與資料庫在 `noah-core`。這些 repo 不單獨部署後端、Dockerfile 或 Keycloak。

推上 `develop` 或 `main` 會執行各 repo 的 `.github/workflows/publish-platform.yml`，產出 `platform-<branch>-<commit>`。`develop` 會請 Platform 更新對應頻道。使用者從 Shell 進入，例如 Portal 是 `/portal`、HRM 是 `/hrm`；靜態檔在 `/remotes/<route>/`。

組裝方式與 Railway 的 `PLATFORM_CHANNEL`、`CORE_URL` 看 [noah-platform](https://github.com/Dandy1103/noah-platform)。

安裝 `@dandy1103/ui` 的 GitHub 金鑰看 [GitHub Packages 金鑰](github-packages.md)。金鑰寫在這台電腦的環境變數，不要寫進 Git。

## 本機登入（跟線上同一套 Cloud-IAM）

本機跟線上同一套登入，realm 是 Cloud-IAM 的 `noah-identity`。App repo 不讀 `.env.local`，也不起本機 Keycloak 或自己的 Java 後端。

在 `noah-portal` 或 `noah-hrm` 執行：

```cmd
npm start
```

`npm start` 會啟動或沿用旁邊的 Shell、編譯這個 remote，再由 Shell 開啟。Portal 是 [http://localhost:4200/portal](http://localhost:4200/portal)，HRM 是 [http://localhost:4200/hrm](http://localhost:4200/hrm)。登入與 API 經 proxy 轉到 develop Core。

Keycloak client、回呼網址、資料庫與員工帳號管理的環境變數在 `noah-core`。
