# Release 2.1.7 - 2026-12-16

Production distribution: https://github.com/dsphere/dsphere-agent

Built from Native source commit 0dab475 (sourceDirty false, built 2026-12-16T12:31:48.454Z) and promoted with the source-owned channel packager (package-channel-release.mjs: test wrapper, then production for this repository's distribution). Gitee and GitHub carry identical Native binaries and identical canonical content; only the installation and update references name their own repository first. The same release is on Aliyun OSS: https://dsphere-ai.oss-cn-hangzhou.aliyuncs.com/dsphere-agent/releases/dsphere-agent-v2.1.7/

Changes since 2.1.6:
- upgrade

Checks for this release:
- Each Windows program: Authenticode signature Valid, signer 6E3ADA071638A2A1FE6DD7915F601B97B410D2B7 (CN=数影星球（杭州）科技有限公司, O=数影星球（杭州）科技有限公司, L=杭州市, S=浙江省, C=CN), with a timestamp.
- Each macOS program: certificate signature with the hardened runtime over the whole program (identifier org.dsphere.mac-sign), and an Apple notarization ticket for its cdhash (macos-x64 cdhash 888f16eb7a8ef6164baa9008b0b9b2d67d0c6aa5; macos-arm64 cdhash 312ef7894d68220f0ef48b3602ea337590e12c50).
- verify-package.mjs passes for every platform on the candidate and on both production trees.
- All five executables and assets/native/manifest.json are byte-identical across the candidate, the test wrapper and both production distributions.

Known limits: no test-channel acceptance, Native Host registration from an installed package or live browser run is claimed for this release.

Native SHA-256:
- windows-x64/dsphere-native-agent.exe 0a9e7f10cea72547f0e43819e70dcc86c582794183743ea59f7725c7f4ad0cd0
- windows-x86/dsphere-native-agent.exe e10ccd9400e5640f64e369e3dbdbe1bc7827712354a4b2f6074f7f51827a73af
- windows-arm64/dsphere-native-agent.exe 7561dfd8c8531f4d57cdf134642b76cd96bd0f368a81f344122ecdd1ad05b8fd
- macos-x64/dsphere-native-agent 4ec105d9a31d2f2c7be768a22e1f60fc65d88e8d36ba09cf5162b1ca9eba3a75
- macos-arm64/dsphere-native-agent 71de5d9907e9c7f2d5bb7062916d7dfccac19d436526e07685e292480c6e49e9

The immutable tag is dsphere-agent-v2.1.7. The version pointer moves only after remote tag verification. Existing tags are preserved.
