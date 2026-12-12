# Changelog

## [0.6.3](https://github.com/koki-develop/mmcp/compare/v0.6.2...v0.6.3) (2026-12-12)


### Bug Fixes

* **deps:** update dependency zod to v4.6.7 ([#53](https://github.com/koki-develop/mmcp/issues/53)) ([8a16928](https://github.com/koki-develop/mmcp/commit/8a169287cc5d341f9dba6f3c7c2458ee52eabe4d))

## [0.6.2](https://github.com/koki-develop/mmcp/compare/v0.6.1...v0.6.2) (2025-11-27)


### Bug Fixes

* **deps:** update dependency zod to v4.1.13 ([#45](https://github.com/koki-develop/mmcp/issues/45)) ([7ceb49d](https://github.com/koki-develop/mmcp/commit/7ceb49dc23e85b185f89bfa8e0aca344ef6487c6))

## [0.6.1](https://github.com/koki-develop/mmcp/compare/v0.6.0...v0.6.1) (2025-11-26)


### Bug Fixes

* **deps:** update dependency commander to v14.0.2 ([#42](https://github.com/koki-develop/mmcp/issues/42)) ([2b8c242](https://github.com/koki-develop/mmcp/commit/2b8c24220978e55c340939bfbf05c2e1ceb51b66))
* **deps:** update dependency zod to v4.1.12 ([#29](https://github.com/koki-develop/mmcp/issues/29)) ([29a78ef](https://github.com/koki-develop/mmcp/commit/29a78ef69c96c779319e95c66b6c8ded4ba1b7fd))

## [0.6.0](https://github.com/koki-develop/mmcp/compare/v0.5.0...v0.6.0) (2025-11-20)


### Features

* add replace mode support ([#37](https://github.com/koki-develop/mmcp/issues/37)) ([d8fe3ed](https://github.com/koki-develop/mmcp/commit/d8fe3edc3b0a84a109c81eb500784029ab401d58))


### Bug Fixes

* **deps:** update dependency ora to v9 ([#30](https://github.com/koki-develop/mmcp/issues/30)) ([f0dfa17](https://github.com/koki-develop/mmcp/commit/f0dfa177e76a81bd84cbaaeef77ff70b9c4b2aba))

## [0.5.0](https://github.com/koki-develop/mmcp/compare/v0.4.0...v0.5.0) (2025-10-01)


### Features

* add github-copilot-cli agent support (early support) ([#31](https://github.com/koki-develop/mmcp/issues/31)) ([89b859c](https://github.com/koki-develop/mmcp/commit/89b859cb67f9bb781b772565bdf5f9a2f398d3d7))

## [0.4.0](https://github.com/koki-develop/mmcp/compare/v0.3.2...v0.4.0) (2025-09-22)


### Features

* Add command aliases ([#26](https://github.com/koki-develop/mmcp/issues/26)) ([4869093](https://github.com/koki-develop/mmcp/commit/4869093ccc2446526d477387ea016d665d6fdbbc))


### Bug Fixes

* **deps:** update dependency commander to v14.0.1 ([#24](https://github.com/koki-develop/mmcp/issues/24)) ([8ee1f09](https://github.com/koki-develop/mmcp/commit/8ee1f09ad6f634a0d77d74e73fde596174ac8214))
* **deps:** update dependency zod to v4.1.9 ([#23](https://github.com/koki-develop/mmcp/issues/23)) ([f5f6697](https://github.com/koki-develop/mmcp/commit/f5f6697ce6cec0b2a999989b3f5e11b5efbd7a14))

## [0.3.2](https://github.com/koki-develop/mmcp/compare/v0.3.1...v0.3.2) (2025-09-09)


### Bug Fixes

* expose configPath method and improve apply command output ([6e43a18](https://github.com/koki-develop/mmcp/commit/6e43a18e72ee2a364ac6216ea64a00a6ecf1f5ad))
* improve apply command output styling ([c6998e4](https://github.com/koki-develop/mmcp/commit/c6998e43599a3237e1958497dfb7328f8925c3da))

## [0.3.1](https://github.com/koki-develop/mmcp/compare/v0.3.0...v0.3.1) (2025-09-07)


### Bug Fixes

* support flexible MCP server configurations ([#16](https://github.com/koki-develop/mmcp/issues/16)) ([074fbc2](https://github.com/koki-develop/mmcp/commit/074fbc232400b5fbc940fc4a016712e8127e0e94))

## [0.3.0](https://github.com/koki-develop/mmcp/compare/v0.2.1...v0.3.0) (2025-09-07)


### Features

* **agents:** add Claude Desktop adapter ([#10](https://github.com/koki-develop/mmcp/issues/10)) ([fb8368f](https://github.com/koki-develop/mmcp/commit/fb8368f558d7e248fae0345eef9409ec114692fd))
* **agents:** add gemini-cli adapter ([#14](https://github.com/koki-develop/mmcp/issues/14)) ([ebe24b5](https://github.com/koki-develop/mmcp/commit/ebe24b519e564e756fc7039f53bdb5c9488a3a1d))
* **cursor:** add Cursor agent adapter ([#15](https://github.com/koki-develop/mmcp/issues/15)) ([337e927](https://github.com/koki-develop/mmcp/commit/337e92747ea80a099dd9a69f0dbdc8e9895cbd3e))


### Bug Fixes

* avoid mutating input parameters in mergeConfig functions ([b5bf460](https://github.com/koki-develop/mmcp/commit/b5bf4606f02cd3d99126ece27c95a568ca3884a5))

## [0.2.1](https://github.com/koki-develop/mmcp/compare/v0.2.0...v0.2.1) (2025-09-07)


### Bug Fixes

* Set description ([47c7641](https://github.com/koki-develop/mmcp/commit/47c764136f9f98c0a2103aac518e31cbe769b045))

## [0.2.0](https://github.com/koki-develop/mmcp/compare/v0.1.0...v0.2.0) (2025-09-07)


### Features

* Add list command to display configured MCP servers ([#6](https://github.com/koki-develop/mmcp/issues/6)) ([42b30b9](https://github.com/koki-develop/mmcp/commit/42b30b9d3aa10c1150b1164b603cb01e6c8bae31))
* Implement agents list command ([#8](https://github.com/koki-develop/mmcp/issues/8)) ([e19169b](https://github.com/koki-develop/mmcp/commit/e19169bfca27f5a55f532fa181720daa141c55ea))

## [0.1.0](https://github.com/koki-develop/mmcp/compare/v0.0.4...v0.1.0) (2025-09-06)


### Features

* Support codex-cli ([8d369d9](https://github.com/koki-develop/mmcp/commit/8d369d9c5139c298ec098eb95cc7bedc2968ec1c))


### Bug Fixes

* Fix ([50a644a](https://github.com/koki-develop/mmcp/commit/50a644a3a8e44207e4258b9765535a7f2ec0f0ac))

## [0.0.4](https://github.com/koki-develop/mmcp/compare/v0.0.3...v0.0.4) (2025-09-06)


### Bug Fixes

* Add proper error handling for CLI parsing ([808f6fa](https://github.com/koki-develop/mmcp/commit/808f6fa2e36ac2af3acb36ecc5d92cbb6f42a5ea))
* Fix field order ([e789af2](https://github.com/koki-develop/mmcp/commit/e789af2109a7e1ae0dfd61807e1904060efedd8a))
* Simplify AgentAdapter interface ([b8e485c](https://github.com/koki-develop/mmcp/commit/b8e485ca8932a7ddda4fa37de0e221c086f1c501))

## [0.0.3](https://github.com/koki-develop/mmcp/compare/v0.0.2...v0.0.3) (2025-09-06)


### Bug Fixes

* Fix release-please workflow ([42525d1](https://github.com/koki-develop/mmcp/commit/42525d1e1c503dffa0eac7d77ad2722935f83db7))

## [0.0.2](https://github.com/koki-develop/mmcp/compare/v0.0.1...v0.0.2) (2025-09-06)


### Bug Fixes

* Fix release-please workflow ([98b3f2e](https://github.com/koki-develop/mmcp/commit/98b3f2e044e77c2f90024cbef3e06a136495346d))

## 0.0.1 (2025-09-06)


### Features

* add --config flag support to add command ([c0dc380](https://github.com/koki-develop/mmcp/commit/c0dc3804af22fccb4c6a4c3439a9ddc47a58fa6e))
* add --overwrite flag to allow replacing existing servers ([799539a](https://github.com/koki-develop/mmcp/commit/799539ac753b3f7b18330f86e8c507a69c5ee656))
* Add agents management commands and config support ([5d2b79d](https://github.com/koki-develop/mmcp/commit/5d2b79df772f9b4e7de5035778c0635b55159fbe))
* Add environment variable support for MCP servers ([bd1665c](https://github.com/koki-develop/mmcp/commit/bd1665c8cbdb974dd8a8550ffc6bbcf80423b02a))
* Add MCP server management with add command ([3d1bb5a](https://github.com/koki-develop/mmcp/commit/3d1bb5afd54d3191f1627a25b0e55be106f7a287))
* Implement apply command ([d2306ea](https://github.com/koki-develop/mmcp/commit/d2306eaefd094c582fe700265136186e55e090e2))
* implement remove command and wire CLI ([17fcb91](https://github.com/koki-develop/mmcp/commit/17fcb912d215291c2a1028b384a85529e9b4a7fa))
* Release v0.0.1 ([6edac70](https://github.com/koki-develop/mmcp/commit/6edac70fd4b43691e4b594e9c0c18b073466521a))


### Bug Fixes

* Add -f flag ([ca92366](https://github.com/koki-develop/mmcp/commit/ca92366eac8bad72a4b15c44f32e7bfceeeb6a6c))
* Add logs ([0ce6ff4](https://github.com/koki-develop/mmcp/commit/0ce6ff4e2a8e4ee07af981c5cb889dce18cb9158))
* add newline at end of saved config files ([db94739](https://github.com/koki-develop/mmcp/commit/db94739e57ab982cfe676b96fe33bb86c1830950))
* overwrite -&gt; force ([51b43bd](https://github.com/koki-develop/mmcp/commit/51b43bd61c634f2728f8a8a54a2d12fa5da8c42a))
* Remove root command action ([5038efd](https://github.com/koki-develop/mmcp/commit/5038efde4ce3aea422d6263288591a97c728c883))
* Set description ([fe737b2](https://github.com/koki-develop/mmcp/commit/fe737b293972d23f62112dc64abc4b092ba195fe))
