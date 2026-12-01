# Release 2.0.8 - 2026-12-01

Production distribution: https://github.com/dsphere/dsphere-agent

Built from Native source commit 606d279 (sourceDirty false, built 2026-12-01T11:58:58.330Z) and promoted with the source-owned channel packager (package-channel-release.mjs: test wrapper, then production for this repository's distribution). Gitee and GitHub carry identical Native binaries and identical canonical content; only the installation and update references name their own repository first. The same release is on Aliyun OSS: https://dsphere-ai.oss-cn-hangzhou.aliyuncs.com/dsphere-agent/releases/dsphere-agent-v2.0.8/

Changes since 2.0.7:
- support fast mode

Checks for this release:
- Each Windows program: Authenticode signature Valid, signer 6E3ADA071638A2A1FE6DD7915F601B97B410D2B7 (CN=数影星球（杭州）科技有限公司, O=数影星球（杭州）科技有限公司, L=杭州市, S=浙江省, C=CN), with a timestamp.
- Each macOS program: certificate signature with the hardened runtime over the whole program (identifier org.dsphere.mac-sign), and an Apple notarization ticket for its cdhash (macos-x64 cdhash 2c7d4e4a304dc583b0ecd961ae63ea67957f5857; macos-arm64 cdhash 2fd7ffecbd4eee944aa73db25d12f8f13ea99904).
- verify-package.mjs passes for every platform on the candidate and on both production trees.
- All five executables and assets/native/manifest.json are byte-identical across the candidate, the test wrapper and both production distributions.

Known limits: no test-channel acceptance, Native Host registration from an installed package or live browser run is claimed for this release.

Native SHA-256:
- windows-x64/dsphere-native-agent.exe 04c4c7cbd7dae2372f0bd7c628b5ba69c6bf1f56390b2b918498bb5afc046463
- windows-x86/dsphere-native-agent.exe 8f0fd5a0b8a973fb86a5328c0c5e9796b0163bfd0da6949a10aaeb4131c5fd3d
- windows-arm64/dsphere-native-agent.exe b574b76f6d1afc1a6f7b2191946a44687173cc65689875a25358cdc136bb3037
- macos-x64/dsphere-native-agent 1b9528636b533bf102b848a2a30bcd8d021fa9804b8ccb633200d71794652b41
- macos-arm64/dsphere-native-agent f3e7b5023f2d6c1a2c3601c5c4fd5c79cc9a99f6b103632346ea4bdfa030171a

The immutable tag is dsphere-agent-v2.0.8. The version pointer moves only after remote tag verification. Existing tags are preserved.
