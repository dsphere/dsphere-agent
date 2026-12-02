# Release 2.0.10 - 2026-12-02

Production distribution: https://github.com/dsphere/dsphere-agent

Built from Native source commit b4ad8f6 (sourceDirty false, built 2026-12-02T13:34:07.195Z) and promoted with the source-owned channel packager (package-channel-release.mjs: test wrapper, then production for this repository's distribution). Gitee and GitHub carry identical Native binaries and identical canonical content; only the installation and update references name their own repository first. The same release is on Aliyun OSS: https://dsphere-ai.oss-cn-hangzhou.aliyuncs.com/dsphere-agent/releases/dsphere-agent-v2.0.10/

Changes since 2.0.8:
- upgrade to 2.0.10

Checks for this release:
- Each Windows program: Authenticode signature Valid, signer 6E3ADA071638A2A1FE6DD7915F601B97B410D2B7 (CN=数影星球（杭州）科技有限公司, O=数影星球（杭州）科技有限公司, L=杭州市, S=浙江省, C=CN), with a timestamp.
- Each macOS program: certificate signature with the hardened runtime over the whole program (identifier org.dsphere.mac-sign), and an Apple notarization ticket for its cdhash (macos-x64 cdhash fb000ffee5b56aa06d05a91d0a8d56a708feb7f7; macos-arm64 cdhash c6c10a3776505b21966987537121ae9cb15996c5).
- verify-package.mjs passes for every platform on the candidate and on both production trees.
- All five executables and assets/native/manifest.json are byte-identical across the candidate, the test wrapper and both production distributions.

Known limits: no test-channel acceptance, Native Host registration from an installed package or live browser run is claimed for this release.

Native SHA-256:
- windows-x64/dsphere-native-agent.exe 3179e1c990e4731321820085bb91c404b2f3292883f08bbffd10dac3fb3396b3
- windows-x86/dsphere-native-agent.exe dbbad3f8fc938f505d98560e5e36526a5feff6980ffcba85263b95e12d62e86d
- windows-arm64/dsphere-native-agent.exe 2540dfa3aec3c581f8db6c9406b4a57f739a3f910432ea5fc040de0d9d9921e0
- macos-x64/dsphere-native-agent 4135a78fda1919acafc75e49276198d085c23bb58a3475fe87d542269cc8c8c0
- macos-arm64/dsphere-native-agent 86cd1dce5ea8f6d55d474846123ac15ddd9dfa0e5afb1a4664288a38612e0d17

The immutable tag is dsphere-agent-v2.0.10. The version pointer moves only after remote tag verification. Existing tags are preserved.
