## [2.8.11](https://github.com/ClipboardHealth/mongo-jobs/compare/v2.8.10...v2.8.11) (2027-01-01)


### Bug Fixes

* **deps:** update dependency cron-parser to v5.12.0 ([#87](https://github.com/ClipboardHealth/mongo-jobs/issues/87)) ([aa98b51](https://github.com/ClipboardHealth/mongo-jobs/commit/aa98b51699133b7e022f957119bd3294a09728fe))

## [2.8.10](https://github.com/ClipboardHealth/mongo-jobs/compare/v2.8.9...v2.8.10) (2026-12-29)


### Bug Fixes

* **deps:** update dependency cron-parser to v5.11.0 ([#83](https://github.com/ClipboardHealth/mongo-jobs/issues/83)) ([8e03df0](https://github.com/ClipboardHealth/mongo-jobs/commit/8e03df0972a6010343540cade218c67b7b12181f))

## [2.8.9](https://github.com/ClipboardHealth/mongo-jobs/compare/v2.8.8...v2.8.9) (2026-12-28)


### Bug Fixes

* handle errors and shutdown for expired job unlocks ([#70](https://github.com/ClipboardHealth/mongo-jobs/issues/70)) ([76f97d4](https://github.com/ClipboardHealth/mongo-jobs/commit/76f97d411533169814bf1a545912a50c35acbec9))

## [2.8.8](https://github.com/ClipboardHealth/mongo-jobs/compare/v2.8.7...v2.8.8) (2026-12-14)


### Bug Fixes

* **deps:** update devdependencies vulnerability fixes, including dependency mongodb to v7.9.0 [security] ([#62](https://github.com/ClipboardHealth/mongo-jobs/issues/62)) ([f283c6f](https://github.com/ClipboardHealth/mongo-jobs/commit/f283c6f5835b2d0ac15890361599803e3349fbea))

## [2.8.7](https://github.com/ClipboardHealth/mongo-jobs/compare/v2.8.6...v2.8.7) (2026-12-14)


### Bug Fixes

* **deps:** update dependency mongodb to v7 [security] ([#53](https://github.com/ClipboardHealth/mongo-jobs/issues/53)) ([b08c9d3](https://github.com/ClipboardHealth/mongo-jobs/commit/b08c9d3df41ca58d698782950c38c0211fcfd8e0))

## [2.8.6](https://github.com/ClipboardHealth/mongo-jobs/compare/v2.8.5...v2.8.6) (2026-12-03)


### Bug Fixes

* **deps:** update dependency cron-parser to v5.10.7 ([#46](https://github.com/ClipboardHealth/mongo-jobs/issues/46)) ([5f12de1](https://github.com/ClipboardHealth/mongo-jobs/commit/5f12de15eb84caf8ad9906d0ec63ec660d92dffd))

## [2.8.5](https://github.com/ClipboardHealth/mongo-jobs/compare/v2.8.4...v2.8.5) (2026-11-30)


### Bug Fixes

* **deps:** update non-major dependencies ([#40](https://github.com/ClipboardHealth/mongo-jobs/issues/40)) ([2f997af](https://github.com/ClipboardHealth/mongo-jobs/commit/2f997afa3e122adebe92d3b85d098676c9827818))

## [2.8.4](https://github.com/ClipboardHealth/mongo-jobs/compare/v2.8.3...v2.8.4) (2026-11-16)

### Bug Fixes

- stop taking jobs once stop() begins and wait for every started job (ALCH-8549) ([#24](https://github.com/ClipboardHealth/mongo-jobs/issues/24)) ([5f23102](https://github.com/ClipboardHealth/mongo-jobs/commit/5f23102ba0d2a0acee1eccac36ffd1fdedaa2a59)), closes [#13](https://github.com/ClipboardHealth/mongo-jobs/issues/13) [#13](https://github.com/ClipboardHealth/mongo-jobs/issues/13)

## [2.8.3](https://github.com/ClipboardHealth/mongo-jobs/compare/v2.8.2...v2.8.3) (2026-11-12)

### Bug Fixes

- upgrade Node.js to 24.22.3 (November 2026 security releases) ([#22](https://github.com/ClipboardHealth/mongo-jobs/issues/22)) ([0a7ec5b](https://github.com/ClipboardHealth/mongo-jobs/commit/0a7ec5b1bafbebe7e7468d2de8514c7012d9c2f5))

## [2.8.2](https://github.com/ClipboardHealth/mongo-jobs/compare/v2.8.1...v2.8.2) (2026-10-21)

### Bug Fixes

- upgrade Node.js to 24.22.1 (eMudhra CA compromise) ([#21](https://github.com/ClipboardHealth/mongo-jobs/issues/21)) ([36d594e](https://github.com/ClipboardHealth/mongo-jobs/commit/36d594eb86eeb4b1db0883628c6ce1adba5f9d77))

## [2.8.1](https://github.com/ClipboardHealth/mongo-jobs/compare/v2.8.0...v2.8.1) (2026-09-09)

### Bug Fixes

- **deps:** bump js-yaml to 4.3.2 ([#16](https://github.com/ClipboardHealth/mongo-jobs/issues/16)) ([1897acf](https://github.com/ClipboardHealth/mongo-jobs/commit/1897acf6316d5e8111fd132f129d77af15fc4224))

# [2.8.0](https://github.com/ClipboardHealth/mongo-jobs/compare/v2.7.11...v2.8.0) (2026-08-13)

### Features

- Add an opt-in least-in-flight queue selection strategy ([#15](https://github.com/ClipboardHealth/mongo-jobs/issues/15)) ([1e4678c](https://github.com/ClipboardHealth/mongo-jobs/commit/1e4678c96ccea9dd1c8d3614d1b7606a45968b52))

## [2.7.11](https://github.com/ClipboardHealth/mongo-jobs/compare/v2.7.10...v2.7.11) (2026-07-09)

### Bug Fixes

- handle ChangeStream 'error' events in FairQueueConsumer ([#10](https://github.com/ClipboardHealth/mongo-jobs/issues/10)) ([9373d0a](https://github.com/ClipboardHealth/mongo-jobs/commit/9373d0a671d124057c177db0390c7bb03cff611b))

## [2.7.10](https://github.com/ClipboardHealth/mongo-jobs/compare/v2.7.9...v2.7.10) (2026-07-09)

### Bug Fixes

- **release:** keep package-lock.json version in sync on release ([#11](https://github.com/ClipboardHealth/mongo-jobs/issues/11)) ([9004b97](https://github.com/ClipboardHealth/mongo-jobs/commit/9004b97625b42581a09dd56f807fee3e51d29b82))

## [2.7.9](https://github.com/ClipboardHealth/mongo-jobs/compare/v2.7.8...v2.7.9) (2026-07-06)

### Bug Fixes

- trim published artifact to match the historical package ([#8](https://github.com/ClipboardHealth/mongo-jobs/issues/8)) ([4310361](https://github.com/ClipboardHealth/mongo-jobs/commit/4310361cf7f7d5634243f71ea9511abeff2d5c3e))

## [2.7.8](https://github.com/ClipboardHealth/mongo-jobs/compare/v2.7.7...v2.7.8) (2026-07-01)

### Bug Fixes

- Testing release action ([#7](https://github.com/ClipboardHealth/mongo-jobs/issues/7)) ([5de4824](https://github.com/ClipboardHealth/mongo-jobs/commit/5de4824c03fb7a064ff7a6e45d4b0893432229d2))
