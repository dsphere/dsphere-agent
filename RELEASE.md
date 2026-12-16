# Release 2.1.6 - 2026-12-16

Production distribution: https://github.com/dsphere/dsphere-agent

Built from Native source commit 0d69f4f (sourceDirty false, built 2026-12-16T11:25:05.790Z) and promoted with the source-owned channel packager (package-channel-release.mjs: test wrapper, then production for this repository's distribution). Gitee and GitHub carry identical Native binaries and identical canonical content; only the installation and update references name their own repository first. The same release is on Aliyun OSS: https://dsphere-ai.oss-cn-hangzhou.aliyuncs.com/dsphere-agent/releases/dsphere-agent-v2.1.6/

Changes since 2.1.5:
- upgrade

Checks for this release:
- Each Windows program: Authenticode signature Valid, signer 6E3ADA071638A2A1FE6DD7915F601B97B410D2B7 (CN=数影星球（杭州）科技有限公司, O=数影星球（杭州）科技有限公司, L=杭州市, S=浙江省, C=CN), with a timestamp.
- Each macOS program: certificate signature with the hardened runtime over the whole program (identifier org.dsphere.mac-sign), and an Apple notarization ticket for its cdhash (macos-x64 cdhash 605b96d06f9d7a9699fc622fa5816c2a21f93516; macos-arm64 cdhash 8c84617913b20c1a307c92cba3ec0ad51893c1c8).
- verify-package.mjs passes for every platform on the candidate and on both production trees.
- All five executables and assets/native/manifest.json are byte-identical across the candidate, the test wrapper and both production distributions.

Known limits: no test-channel acceptance, Native Host registration from an installed package or live browser run is claimed for this release.

Native SHA-256:
- windows-x64/dsphere-native-agent.exe 682bd79be383c4ec086eb0ef29b8ffdc53a1b4e05a8b9c742e3a8832aac92aa6
- windows-x86/dsphere-native-agent.exe 085f466f9361383b141368ee292f5aedefb7fac6f6f3aae1049f73578a35d350
- windows-arm64/dsphere-native-agent.exe 9422e7bc4a537057c6343d0e451a8ec0916193d1384ed713270cc1bf0bd003fd
- macos-x64/dsphere-native-agent af3813986300ea1287158f95b89528f9cb3d908548b3f3725aceb261cd12ac5c
- macos-arm64/dsphere-native-agent c7f8b8689a44ca9b534375e1c0d068d8dbacea3ce1dec301749658bf15234efd

The immutable tag is dsphere-agent-v2.1.6. The version pointer moves only after remote tag verification. Existing tags are preserved.
