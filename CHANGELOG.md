# Fingerprint Cloudflare Worker Proxy Integration

## 1.7.2

### Patch Changes

- Publish `metadata.json` with the worker's `compatibility_date` as a GitHub release asset. ([d99810f](https://github.com/fingerprintjs/cloudflare-worker-proxy/commit/d99810f7c688c53abf341e031455ea264994bca5))

## 1.7.1

### Patch Changes

- Agent script responses now pass the Fingerprint CDN's `Cache-Control` through unchanged. The worker no longer caps `max-age` at one hour, and no longer adds `s-maxage=60`. ([7dd2e15](https://github.com/fingerprintjs/cloudflare-worker-proxy/commit/7dd2e1543f1dc7d87414975aeab8f3fd1185cd96))
- Replace `cookie` dependency with a built-in cookie parser. No customer-facing changes. ([aaa31eb](https://github.com/fingerprintjs/cloudflare-worker-proxy/commit/aaa31ebe5b4754741e05898ff80f3f7559522786))

## 1.7.0

### Minor Changes

- Added support for Fingerprint [JavaScript agent v4](https://docs.fingerprint.com/reference/js-agent-v4). Compatibility with JavaScript agent v3 is maintained, you can upgrade to the latest JavaScript agent at your convenience.

  When upgrading to the JavaScript agent v4, remove the `scriptUrlPattern` and `endpoint` options. Replace them with a single `endpoints` option pointing to the worker route of your Cloudflare proxy integration:

  ```diff
  - const fpPromise = FingerprintJS.load({
  -   apiKey: PUBLIC_API_KEY,
  -   scriptUrlPattern: "https://yourwebsite.com/WORKER_PATH/AGENT_SCRIPT_DOWNLOAD_PATH?apiKey=<apiKey>&version=<version>&loaderVersion=<loaderVersion>",
  -   endpoint: "https://yourwebsite.com/WORKER_PATH/GET_RESULT_PATH?region=eu",
  - });

  + const fpPromise = Fingerprint.start({
  +   apiKey: PUBLIC_API_KEY,
  +   endpoints: "https://yourwebsite.com/WORKER_PATH/?region=eu",
  + });
  ```

  See [Migrating the JavaScript agent from v3 to v4](https://docs.fingerprint.com/reference/migrating-from-v3-to-v4) for more details. ([b3d8ba5](https://github.com/fingerprintjs/cloudflare-worker-proxy/commit/b3d8ba5c1a7759dea283ab86df3f592b72de4cc7))

## 1.7.0-rc.2

### Patch Changes

- normalize INTEGRATION_PATH_DEPTH to number and allow `0` ([4d60ccc](https://github.com/fingerprintjs/cloudflare-worker-proxy/commit/4d60ccc6ee81eb99e810c68b5179ea0a99bc195c))

## 1.7.0-rc.1

### Patch Changes

- Add support for INTEGRATION_PATH_DEPTH environment variable ([6b07e25](https://github.com/fingerprintjs/cloudflare-worker-proxy/commit/6b07e25319506a6219ac2ba28dc745a43e26164c))

## 1.7.0-rc.0

### Minor Changes

- Add support for API V4 ([b3d8ba5](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/b3d8ba5c1a7759dea283ab86df3f592b72de4cc7))

## [1.6.0](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/compare/v1.5.0...v1.6.0) (2025-03-19)

### Features

- proxy integration headers handling when proxy secret is missing ([e8c1948](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/e8c19489d2974a284c28bb965c2df42c13a42853))
- remove hard-coded proxy endpoints, introduce config in build ([f5e91c2](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/f5e91c247c74f08662c34a60efa9681d784fb38c))

### Bug Fixes

- correctly resolve client IP from headers ([97f2515](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/97f25156f35595ac741c7bbf1ea23f95885e9cf5))

### Performance Improvements

- updated Cloudflare worker runtime compabilitiy date ([07eaaba](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/07eaabaed1be610074b7e68827f8e19a6834de46))

## [1.6.0-rc.2](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/compare/v1.6.0-rc.1...v1.6.0-rc.2) (2025-03-18)

### Features

- proxy integration headers handling when proxy secret is missing ([e8c1948](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/e8c19489d2974a284c28bb965c2df42c13a42853))

### Bug Fixes

- correctly resolve client IP from headers ([97f2515](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/97f25156f35595ac741c7bbf1ea23f95885e9cf5))

## [1.6.0-rc.2](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/compare/v1.6.0-rc.1...v1.6.0-rc.2) (2025-03-18)

### Features

- proxy integration headers handling when proxy secret is missing ([e8c1948](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/e8c19489d2974a284c28bb965c2df42c13a42853))

### Bug Fixes

- correctly resolve client IP from headers ([97f2515](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/97f25156f35595ac741c7bbf1ea23f95885e9cf5))

## [1.6.0-rc.2](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/compare/v1.6.0-rc.1...v1.6.0-rc.2) (2025-03-13)

### Features

- proxy integration headers handling when proxy secret is missing ([e8c1948](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/e8c19489d2974a284c28bb965c2df42c13a42853))

### Bug Fixes

- correctly resolve client IP from headers ([97f2515](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/97f25156f35595ac741c7bbf1ea23f95885e9cf5))

## [1.6.0-rc.1](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/compare/v1.5.0...v1.6.0-rc.1) (2024-04-10)

### Features

- remove hard-coded proxy endpoints, introduce config in build ([f5e91c2](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/f5e91c247c74f08662c34a60efa9681d784fb38c))

### Performance Improvements

- updated Cloudflare worker runtime compabilitiy date ([07eaaba](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/07eaabaed1be610074b7e68827f8e19a6834de46))

## [1.6.0-rc.1](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/compare/v1.5.0...v1.6.0-rc.1) (2024-02-21)

### Features

- remove hard-coded proxy endpoints, introduce config in build ([f5e91c2](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/f5e91c247c74f08662c34a60efa9681d784fb38c))

## [1.5.0](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/compare/v1.4.0...v1.5.0) (2023-12-13)

### Features

- **proxy-host-header:** add proxy host header ([5022e7d](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/5022e7d6403044567f2e3a56adc141fa2c7fe42e))

### Bug Fixes

- improve endpoint creation ([5414d7f](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/5414d7fa58be67689e194c39460afbefd08ae0fa))

### Build System

- **deps:** remove punycode & suffix list ([67d0e5a](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/67d0e5a27b964bc793320212fe90147c2dae620b))

## [1.5.0-rc.2](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/compare/v1.5.0-rc.1...v1.5.0-rc.2) (2023-12-13)

### Bug Fixes

- improve endpoint creation ([5414d7f](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/5414d7fa58be67689e194c39460afbefd08ae0fa))

## [1.5.0-rc.1](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/compare/v1.4.0...v1.5.0-rc.1) (2023-12-11)

### Features

- **proxy-host-header:** add proxy host header ([5022e7d](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/5022e7d6403044567f2e3a56adc141fa2c7fe42e))

### Build System

- **deps:** remove punycode & suffix list ([67d0e5a](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/67d0e5a27b964bc793320212fe90147c2dae620b))

## [1.5.0-rc.1](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/compare/v1.4.0...v1.5.0-rc.1) (2023-12-11)

### Features

- **proxy-host-header:** add proxy host header ([5022e7d](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/5022e7d6403044567f2e3a56adc141fa2c7fe42e))

### Build System

- **deps:** remove punycode & suffix list ([67d0e5a](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/67d0e5a27b964bc793320212fe90147c2dae620b))

## [1.4.0](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/compare/v1.3.1...v1.4.0) (2023-07-04)

### Features

- **cachingendpoint:** do not set edge network cache and do not override cache-control ([072faa4](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/072faa42d89f92623348f5b866c4cb76dc42c401))
- **handleingressapi:** handleIngressAPI now proxies req to servers with suffix ([a26cd8f](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/a26cd8f17132353ff5a8a5568d6cc89c42c24be5))
- **ingress-api:** add cache-control header to ingress api ([1ad08e0](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/1ad08e0f449af6416fefbc4ce1f9ef124ff557be))
- **ingress-api:** support for get/post methods ([b217028](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/b21702806fc400cf5d0e57922206b30a36dece63))
- **ingressapi:** ingressAPI now handles suffixed routes ([acd4af4](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/acd4af4234ef72c9c9bfa68a2a70eda45849ebf9))
- **router:** router now provides RegExpMatchArray as 3rd argument to handlers ([003005c](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/003005c418d0f4cc42e1be277dca1812a311922b))

## [1.3.1](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/compare/v1.3.0...v1.3.1) (2023-06-15)

### Bug Fixes

- **cookies:** fixed a case where TLD+1 cookies are not calculated correctly ([#170](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/issues/170)) ([64ba2a4](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/64ba2a41baad77a9d2949e1e964f5f872dc6400f))

## [1.3.0](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/compare/v1.2.0...v1.3.0) (2023-06-08)

### Features

- **worker-path:** remove ([f404a3a](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/f404a3a87cfd1d6df8244e4291301a1b69102ad1))

### Bug Fixes

- **routing:** support more characters for createRoute ([87764d2](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/87764d29ebce8d56f71feb7c7dff5328fa4e2133))

### Build System

- **deps:** add semantic-release ([d5f7842](https://github.com/fingerprintjs/fingerprintjs-pro-cloudflare-worker/commit/d5f784269e50617eb58f56f577c06536b2cec179))
