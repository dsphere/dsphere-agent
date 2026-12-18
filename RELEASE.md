# Release 2.1.8 - 2026-12-18

Production distribution: https://github.com/dsphere/dsphere-agent

Built from Native source commit b70fa40 (sourceDirty false, built 2026-12-18T09:53:45.032Z) and promoted with the source-owned channel packager (package-channel-release.mjs: test wrapper, then production for this repository's distribution). Gitee and GitHub carry identical Native binaries and identical canonical content; only the installation and update references name their own repository first. The same release is on Aliyun OSS: https://dsphere-ai.oss-cn-hangzhou.aliyuncs.com/dsphere-agent/releases/dsphere-agent-v2.1.8/

Changes since 2.1.7:
- weekly update

Checks for this release:
- Each Windows program: Authenticode signature Valid, signer 6E3ADA071638A2A1FE6DD7915F601B97B410D2B7 (CN=数影星球（杭州）科技有限公司, O=数影星球（杭州）科技有限公司, L=杭州市, S=浙江省, C=CN), with a timestamp.
- Each macOS program: certificate signature with the hardened runtime over the whole program (identifier org.dsphere.mac-sign), and an Apple notarization ticket for its cdhash (macos-x64 cdhash e806d60b7c853baefa66cade1cfca1cdfe2f7dba; macos-arm64 cdhash 4575e2df52fa4cfc97b9a0d0a04ad1816d2729a1).
- verify-package.mjs passes for every platform on the candidate and on both production trees.
- All five executables and assets/native/manifest.json are byte-identical across the candidate, the test wrapper and both production distributions.

Known limits: no test-channel acceptance, Native Host registration from an installed package or live browser run is claimed for this release.

Native SHA-256:
- windows-x64/dsphere-native-agent.exe 2449cf1ec3c2695073ea15ef3200e1703f468d55c899cfe5dc09df8b195f572a
- windows-x86/dsphere-native-agent.exe 968b507f93bc8f929a4bb8dccbb9d4a162821fbbddfa96364587cb53a320402f
- windows-arm64/dsphere-native-agent.exe 3e8ffabc6a56f864db71a3bba7a66f5e7fe246dac2c5b70c0bdd70c4a629f913
- macos-x64/dsphere-native-agent 2c1c2312aca0a9a1313c53f9e3e01e4eed4d3e71d35f5f3b790dbab465858ab4
- macos-arm64/dsphere-native-agent 435ac180f2f81440a903a9b3b315e262638d45fe9b478aca6f0525a300a144d2

The immutable tag is dsphere-agent-v2.1.8. The version pointer moves only after remote tag verification. Existing tags are preserved.
