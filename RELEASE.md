# Release 2.1.5 - 2026-12-14

Production distribution: https://github.com/dsphere/dsphere-agent

Built from Native source commit 3c148ab (sourceDirty false, built 2026-12-14T09:54:59.018Z) and promoted with the source-owned channel packager (package-channel-release.mjs: test wrapper, then production for this repository's distribution). Gitee and GitHub carry identical Native binaries and identical canonical content; only the installation and update references name their own repository first. The same release is on Aliyun OSS: https://dsphere-ai.oss-cn-hangzhou.aliyuncs.com/dsphere-agent/releases/dsphere-agent-v2.1.5/

Changes since 2.1.4:
- add dsphere-desktop computer use feature

Checks for this release:
- Each Windows program: Authenticode signature Valid, signer 6E3ADA071638A2A1FE6DD7915F601B97B410D2B7 (CN=数影星球（杭州）科技有限公司, O=数影星球（杭州）科技有限公司, L=杭州市, S=浙江省, C=CN), with a timestamp.
- Each macOS program: certificate signature with the hardened runtime over the whole program (identifier org.dsphere.mac-sign), and an Apple notarization ticket for its cdhash (macos-x64 cdhash 59196b1398f249651709a768f9500c2f2c05f62e; macos-arm64 cdhash c360e0fe13de57595ffdcc81f2c6f9c9c58386e2).
- verify-package.mjs passes for every platform on the candidate and on both production trees.
- All five executables and assets/native/manifest.json are byte-identical across the candidate, the test wrapper and both production distributions.

Known limits: no test-channel acceptance, Native Host registration from an installed package or live browser run is claimed for this release.

Native SHA-256:
- windows-x64/dsphere-native-agent.exe 75fd1ee736c2fb9ed3bd1895eceea8d306515740fa561e1e25fd6cf3dbb01f0a
- windows-x86/dsphere-native-agent.exe 6b5a9534bad76f3205786d14a2983e00c6b110f8fcabdeb843774b36fcc561b2
- windows-arm64/dsphere-native-agent.exe cce1675a7675143a81873de8aca89e0f556e1e08d8061d41a5f371fd64e4dbd0
- macos-x64/dsphere-native-agent 07800948e66767dc0e0af7c30acb1ba6fcd1a16f35b2f53423c01e0a1a9c3990
- macos-arm64/dsphere-native-agent fcb69c080b93e90887203cae0b4ad65098c7a2fce7903e88c22537bd462e3e2b

The immutable tag is dsphere-agent-v2.1.5. The version pointer moves only after remote tag verification. Existing tags are preserved.
