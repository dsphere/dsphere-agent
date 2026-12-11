# Release 2.1.4 - 2026-12-11

Production distribution: https://github.com/dsphere/dsphere-agent

Built from Native source commit 8a87174 (sourceDirty false, built 2026-12-11T11:10:11.498Z) and promoted with the source-owned channel packager (package-channel-release.mjs: test wrapper, then production for this repository's distribution). Gitee and GitHub carry identical Native binaries and identical canonical content; only the installation and update references name their own repository first. The same release is on Aliyun OSS: https://dsphere-ai.oss-cn-hangzhou.aliyuncs.com/dsphere-agent/releases/dsphere-agent-v2.1.4/

Changes since 2.1.3:
- upgrade to 2.1.4

Checks for this release:
- Each Windows program: Authenticode signature Valid, signer 6E3ADA071638A2A1FE6DD7915F601B97B410D2B7 (CN=数影星球（杭州）科技有限公司, O=数影星球（杭州）科技有限公司, L=杭州市, S=浙江省, C=CN), with a timestamp.
- Each macOS program: certificate signature with the hardened runtime over the whole program (identifier org.dsphere.mac-sign), and an Apple notarization ticket for its cdhash (macos-x64 cdhash 565b27050b540394fcfa59f7dbca98b436acbfb7; macos-arm64 cdhash 1b3ee67892469e2931cc2109da8cc22c810c5ef2).
- verify-package.mjs passes for every platform on the candidate and on both production trees.
- All five executables and assets/native/manifest.json are byte-identical across the candidate, the test wrapper and both production distributions.

Known limits: no test-channel acceptance, Native Host registration from an installed package or live browser run is claimed for this release.

Native SHA-256:
- windows-x64/dsphere-native-agent.exe dcc2647874fbff9bcaced71b7573d39cc9276fa350775a4c0c7151a2ed5dee22
- windows-x86/dsphere-native-agent.exe 5b162ab9aad62cdb99f558a80f37647cfdad3af8cd461abc0fa35a5c0dbcfaa2
- windows-arm64/dsphere-native-agent.exe 8b62c11a0a0278e79fd1399fbbbbafaa6ad41d6e854d33a3d648354943535d54
- macos-x64/dsphere-native-agent e940ef28c7d6586a0898c5a8fe097cfd4ee3ea5704c1e620d42c0f99773c2a3d
- macos-arm64/dsphere-native-agent 645fa1424d5e561edbd710eb219d52ee21ccd0769bd00b91782aec4f6ab84c44

The immutable tag is dsphere-agent-v2.1.4. The version pointer moves only after remote tag verification. Existing tags are preserved.
