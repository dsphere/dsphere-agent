# Release 2.1.2 - 2026-12-07

Production distribution: https://github.com/dsphere/dsphere-agent

Built from Native source commit 462355a (sourceDirty false, built 2026-12-07T13:59:37.976Z) and promoted with the source-owned channel packager (package-channel-release.mjs: test wrapper, then production for this repository's distribution). Gitee and GitHub carry identical Native binaries and identical canonical content; only the installation and update references name their own repository first. The same release is on Aliyun OSS: https://dsphere-ai.oss-cn-hangzhou.aliyuncs.com/dsphere-agent/releases/dsphere-agent-v2.1.2/

Changes since 2.1.1:
- upgrade to 2.1.1

Checks for this release:
- Each Windows program: Authenticode signature Valid, signer 6E3ADA071638A2A1FE6DD7915F601B97B410D2B7 (CN=数影星球（杭州）科技有限公司, O=数影星球（杭州）科技有限公司, L=杭州市, S=浙江省, C=CN), with a timestamp.
- Each macOS program: certificate signature with the hardened runtime over the whole program (identifier org.dsphere.mac-sign), and an Apple notarization ticket for its cdhash (macos-x64 cdhash 9babc6bc237da60181f4805cfb2bb8e5433889b2; macos-arm64 cdhash d2cb8554d6db37354618073b67342fbaa4cc4a64).
- verify-package.mjs passes for every platform on the candidate and on both production trees.
- All five executables and assets/native/manifest.json are byte-identical across the candidate, the test wrapper and both production distributions.

Known limits: no test-channel acceptance, Native Host registration from an installed package or live browser run is claimed for this release.

Native SHA-256:
- windows-x64/dsphere-native-agent.exe 2f8acaeb49f442b1a26686f5b639123a94686e3af8484bdfff54812c2ede6b20
- windows-x86/dsphere-native-agent.exe cb4e278913e8a81d924bbf5b8cf48aeeb8a3f0a1be924d47c743b4b47c879e61
- windows-arm64/dsphere-native-agent.exe e3b2f39d0296322ca49b0f4e1f4d2c2cafbec4c11af0fac6f10091d6fc249c00
- macos-x64/dsphere-native-agent 383c0b1284372c3f4917c1d331fddf32876b3ffd6847219c745723d542bb7a65
- macos-arm64/dsphere-native-agent 7ee5cceab8a994f7b2c696d2832138177adfade0c8d6e6b4192abbe2989f1798

The immutable tag is dsphere-agent-v2.1.2. The version pointer moves only after remote tag verification. Existing tags are preserved.
