# Release 2.0.7 - 2026-11-30

Production distribution: https://github.com/dsphere/dsphere-agent

Built from Native source commit 2e95af4 (sourceDirty false, built 2026-11-30T12:03:42.225Z) and promoted with the source-owned channel packager (package-channel-release.mjs: test wrapper, then production for this repository's distribution). Gitee and GitHub carry identical Native binaries and identical canonical content; only the installation and update references name their own repository first. The same release is on Aliyun OSS: https://dsphere-ai.oss-cn-hangzhou.aliyuncs.com/dsphere-agent/releases/dsphere-agent-v2.0.7/

Changes since 2.0.6:
- update

Checks for this release:
- Each Windows program: Authenticode signature Valid, signer 6E3ADA071638A2A1FE6DD7915F601B97B410D2B7 (CN=数影星球（杭州）科技有限公司, O=数影星球（杭州）科技有限公司, L=杭州市, S=浙江省, C=CN), with a timestamp.
- Each macOS program: certificate signature with the hardened runtime over the whole program (identifier org.dsphere.mac-sign), and an Apple notarization ticket for its cdhash (macos-x64 cdhash 4c804f9a4e923db5eb2271dba67326d482a3bfc2; macos-arm64 cdhash f211fe3fdb38095a1b96c4a3f483ec19958e26a2).
- verify-package.mjs passes for every platform on the candidate and on both production trees.
- All five executables and assets/native/manifest.json are byte-identical across the candidate, the test wrapper and both production distributions.

Known limits: no test-channel acceptance, Native Host registration from an installed package or live browser run is claimed for this release.

Native SHA-256:
- windows-x64/dsphere-native-agent.exe 91e266c0d7e67659498ee2d12c08d6803fed7585fa3d878937cbbcab2a6ccdb3
- windows-x86/dsphere-native-agent.exe 3cc9344a67943f7576bef4cefb77a6db7477d47bfc42fd575e1e11e420aab937
- windows-arm64/dsphere-native-agent.exe 9190e85b3589eead7d6b6d07d5008765b4e9f797f32f91d5a893b5a04f48bfbf
- macos-x64/dsphere-native-agent 4434e76c9cc1c5796f13b7fb41c300ae9e0963873deb702b3d7c15137d30e39e
- macos-arm64/dsphere-native-agent 41e932d46d8441151ea4fdfa790288a80c97269c3195af8072b66dd0b6e0843b

The immutable tag is dsphere-agent-v2.0.7. The version pointer moves only after remote tag verification. Existing tags are preserved.
