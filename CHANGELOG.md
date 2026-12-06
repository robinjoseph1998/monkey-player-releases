# Changelog

All notable changes to Monkey Player are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Changed
- Monkey Player is licensed under the MIT License, and builds are published from this repository.

### Planned
- Windows build and installer.
- macOS build (Apple Silicon and Intel).

## [0.1.0] - 2026-12-06

The first public build, for Ubuntu 24.04 LTS and newer (amd64).

### Playback
- Plays every common video and audio format through libmpv and FFmpeg, including HEVC 10-bit HDR, AV1, Dolby Digital / Plus / TrueHD and DTS / DTS-HD.
- **HW**, **HW+** and **SW** decoder modes. HW uses zero-copy VA-API. The badge turns orange when the GPU can't decode a file.
- Adaptive picture quality: a High, Balanced or Fast tier is chosen for each video, and a watchdog steps down when frames drop.
- Original-quality audio by default, with SoX 28-bit resampling when needed and Dolby/DTS passthrough to HDMI receivers.

### Sound studio
- **Clear voice**: dialogue +6.2 dB, with music and bass unchanged.
- **Headphone surround**: binaural 5.1/7.1 with the MIT KEMAR HRTF set, and crossfeed for stereo.
- **Night mode**: narrows the loud-to-quiet range by about 16 dB.
- **Equalizer**: five presets and a 7-band custom curve, all applied live.
- **Clean boost**: volume up to 200% through a limiter, with peaks held at −0.5 dBFS.

### Interface
- Home screen with Continue watching, the Videos and Downloads folders, thumbnails and progress.
- Card menu: Show in folder, Remove from Continue watching, and Delete permanently with a confirmation.
- Seek popup where presses stack up, plus gestures, a volume HUD and full keyboard control.
- Seven subtitle styles with size, position and delay controls, and correct Indic-script shaping.

### Packaging
- `.deb` package, a per-user tarball with install and uninstall scripts, and `SHA256SUMS`.

[Unreleased]: https://github.com/robinjoseph1998/monkey-player-releases/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/robinjoseph1998/monkey-player-releases/releases/tag/v0.1.0
