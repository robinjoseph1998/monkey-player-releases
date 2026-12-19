# Changelog

All notable changes to Monkey Player are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Planned
- Microsoft Store listing for Windows (signed by Microsoft, no SmartScreen prompt).
- macOS build (Apple Silicon and Intel).

## [0.1.2] - 2026-12-20

### Fixed
- A crash no longer loses your place in a video, the Continue watching list or your settings: they are now saved about every 15 seconds during playback and whenever you pause, not only when you close the player.
- Linux: opening a video no longer sometimes freezes the app on systems where PipeWire isn't running.

## [0.1.1] - 2026-12-20

### Changed
- Monkey Player is licensed under the MIT License, and builds are published from this repository.

### Fixed
- Going back to the home screen right after a video ended, or failed to open, no longer starts the next one in the background.
- Rewinding after the end of a video now plays from where you rewound to, instead of restarting or skipping to the next file.
- Picture quality no longer steps down because of a few dropped frames spread far apart.

## [0.1.0] - 2026-12-06

The first public build, for Ubuntu 24.04 LTS and newer (amd64).

### Windows (beta, added 2026-12-07)
- Windows 10 and 11 (x64) build of the same release: an installer (per-user, no administrator prompt, Start menu and **Open with** for every format) and a portable zip.
- Everything is bundled: GTK 4, libmpv and FFmpeg come from MSYS2; their versions and licenses are listed in `THIRD-PARTY-NOTICES.txt`.
- Native Windows audio (WASAPI), **Show in folder** opens File Explorer with the file selected, and settings live in `%LOCALAPPDATA%\monkeyplayer`.
- The sound studio matches Linux: headphone surround uses FFmpeg's headphone filter with impulse responses recorded from the Linux renderer (identical to within rounding), and stereo crossfeed is tuned to the same curve.
- Not code-signed yet: Windows shows "Windows protected your PC" on first run (**More info → Run anyway**).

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

[Unreleased]: https://github.com/robinjoseph1998/monkey-player-releases/compare/v0.1.2...HEAD
[0.1.2]: https://github.com/robinjoseph1998/monkey-player-releases/releases/tag/v0.1.2
[0.1.1]: https://github.com/robinjoseph1998/monkey-player-releases/releases/tag/v0.1.1
[0.1.0]: https://github.com/robinjoseph1998/monkey-player-releases/releases/tag/v0.1.0
