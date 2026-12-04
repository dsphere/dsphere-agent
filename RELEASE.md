# Release 2.1.1 - 2026-12-04

Production distribution: https://github.com/dsphere/dsphere-agent

Built from Native source commit 32efbff (sourceDirty false, built 2026-12-04T11:19:04.187Z) and promoted with the source-owned channel packager (package-channel-release.mjs: test wrapper, then production for this repository's distribution). Gitee and GitHub carry identical Native binaries and identical canonical content; only the installation and update references name their own repository first. The same release is on Aliyun OSS: https://dsphere-ai.oss-cn-hangzhou.aliyuncs.com/dsphere-agent/releases/dsphere-agent-v2.1.1/

Changes since 2.0.10:
- update

Checks for this release:
- Each Windows program: Authenticode signature Valid, signer 6E3ADA071638A2A1FE6DD7915F601B97B410D2B7 (CN=数影星球（杭州）科技有限公司, O=数影星球（杭州）科技有限公司, L=杭州市, S=浙江省, C=CN), with a timestamp.
- Each macOS program: certificate signature with the hardened runtime over the whole program (identifier org.dsphere.mac-sign), and an Apple notarization ticket for its cdhash (macos-x64 cdhash 8ece9dfbfccb4a9dfca4641a01c3dcba48b31245; macos-arm64 cdhash e2bad384732c586239b38ace5548da65d6eb4445).
- verify-package.mjs passes for every platform on the candidate and on both production trees.
- All five executables and assets/native/manifest.json are byte-identical across the candidate, the test wrapper and both production distributions.

Known limits: no test-channel acceptance, Native Host registration from an installed package or live browser run is claimed for this release.

Native SHA-256:
- windows-x64/dsphere-native-agent.exe f17f8dc318977451a1d0ad588faedec7fad35cda1eb35be8d19189ed518fa171
- windows-x86/dsphere-native-agent.exe ed6b07aa7ceaea613742016cd1bf0d783331463ef2f33469555c74d30a7d396a
- windows-arm64/dsphere-native-agent.exe b80589bb019fbe2ae31e6a535747f359d60443766932cac3196eb88b4da905a6
- macos-x64/dsphere-native-agent d86b05142df3aa23c31cc6d184ebd35ca7f319d3ca27b42594dfc33868ccb0db
- macos-arm64/dsphere-native-agent b91edb3d70d14a32892e8e91cc70d477861e973576acdb627cb4ea64b8391fea

The immutable tag is dsphere-agent-v2.1.1. The version pointer moves only after remote tag verification. Existing tags are preserved.
