# Release 2.1.3 - 2026-12-08

Production distribution: https://github.com/dsphere/dsphere-agent

Built from Native source commit 425b012 (sourceDirty false, built 2026-12-08T11:02:41.161Z) and promoted with the source-owned channel packager (package-channel-release.mjs: test wrapper, then production for this repository's distribution). Gitee and GitHub carry identical Native binaries and identical canonical content; only the installation and update references name their own repository first. The same release is on Aliyun OSS: https://dsphere-ai.oss-cn-hangzhou.aliyuncs.com/dsphere-agent/releases/dsphere-agent-v2.1.3/

Changes since 2.1.2:
- upgrade

Checks for this release:
- Each Windows program: Authenticode signature Valid, signer 6E3ADA071638A2A1FE6DD7915F601B97B410D2B7 (CN=数影星球（杭州）科技有限公司, O=数影星球（杭州）科技有限公司, L=杭州市, S=浙江省, C=CN), with a timestamp.
- Each macOS program: certificate signature with the hardened runtime over the whole program (identifier org.dsphere.mac-sign), and an Apple notarization ticket for its cdhash (macos-x64 cdhash f99056a5c87ecdedb33d784d875a0a7659602d88; macos-arm64 cdhash e5aa4f130fb2d7440a0dc8939b8e42d5d8375b96).
- verify-package.mjs passes for every platform on the candidate and on both production trees.
- All five executables and assets/native/manifest.json are byte-identical across the candidate, the test wrapper and both production distributions.

Known limits: no test-channel acceptance, Native Host registration from an installed package or live browser run is claimed for this release.

Native SHA-256:
- windows-x64/dsphere-native-agent.exe 3ce0a1f57b7771e043b891da09d8aec3f6fff3e5f0f50056d24e59ae7f4a3a8e
- windows-x86/dsphere-native-agent.exe 9f793d3d0152b383b3756d7779928478535c83ccf61222d74c965ec0baa710f1
- windows-arm64/dsphere-native-agent.exe f2156bafdf357ef027663765a2e6263497a9634b852d070c3369429e49945b4b
- macos-x64/dsphere-native-agent ee82a7a07e2bc017fbb3706949c227faeb37ec1893084a1b44ab58d070bb9529
- macos-arm64/dsphere-native-agent 523b444cdaed3ecdeabca34b578ebbc20ceb167dca784df132f1e6be062a40bf

The immutable tag is dsphere-agent-v2.1.3. The version pointer moves only after remote tag verification. Existing tags are preserved.
