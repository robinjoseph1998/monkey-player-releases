<div align="center">

<img src="docs/brand/banner.png" alt="Monkey Player: every format, smooth on any machine, sound that's actually yours" width="100%">

<br>

[![Latest release](https://img.shields.io/github/v/release/robinjoseph1998/monkey-player-releases?style=flat-square&color=ff8a1a&label=release&labelColor=1b1b22)](https://github.com/robinjoseph1998/monkey-player-releases/releases/latest)
&nbsp;[![MIT License](https://img.shields.io/badge/license-MIT-3fb950?style=flat-square&labelColor=1b1b22)](LICENSE)
&nbsp;![Ubuntu 24.04+](https://img.shields.io/badge/Ubuntu-24.04%2B-E95420?style=flat-square&logo=ubuntu&logoColor=white&labelColor=1b1b22)
&nbsp;![Windows 10 · 11 beta](https://img.shields.io/badge/Windows-10%20%C2%B7%2011%20beta-0078D4?style=flat-square&labelColor=1b1b22)
&nbsp;![libmpv](https://img.shields.io/badge/engine-libmpv-a78bfa?style=flat-square&labelColor=1b1b22)
&nbsp;![GTK 4](https://img.shields.io/badge/GTK-4-4A86CF?style=flat-square&logo=gtk&logoColor=white&labelColor=1b1b22)
&nbsp;![No telemetry](https://img.shields.io/badge/telemetry-none-2dd4bf?style=flat-square&labelColor=1b1b22)

**[Website](https://robinjoseph1998.github.io/monkey-player-releases/)** &nbsp;·&nbsp; **[Download](#-install)** &nbsp;·&nbsp; [User guide](https://robinjoseph1998.github.io/monkey-player-releases/guide.html) &nbsp;·&nbsp; [Features](#-features) &nbsp;·&nbsp; [Sound studio](#-sound-studio) &nbsp;·&nbsp; [Screenshots](#-screenshots) &nbsp;·&nbsp; [Shortcuts](#%EF%B8%8F-keyboard--mouse) &nbsp;·&nbsp; [Roadmap](#-roadmap) &nbsp;·&nbsp; [License](#-license)

</div>

<br>

**Monkey Player** is a fast, good-looking video player for Linux and Windows. It plays almost any file you throw at it, decodes on the GPU, adapts its rendering to your hardware, and leaves the sound exactly as it was mastered unless you ask for more.

It's built on **libmpv** (the engine behind mpv) with a native **GTK 4** interface, and it's written in **Go**.

> [!NOTE]
> **Early access.** Ubuntu builds and a **Windows 10/11 beta** are available from [**Releases**](https://github.com/robinjoseph1998/monkey-player-releases/releases/latest). macOS is next on the [roadmap](#-roadmap).

<br>

## ⚡ At a glance

<table>
<tr><td width="130"><b>Video</b></td><td>H.264 · HEVC 10-bit · <b>HDR10</b> · <b>AV1</b> · VP9 · MPEG-2/4 · VC-1 · ProRes</td></tr>
<tr><td width="130"><b>Audio</b></td><td>AAC · MP3 · <b>FLAC up to 24-bit/192 kHz</b> · Opus · Vorbis · ALAC · WMA · <b>Dolby Digital / Plus / TrueHD</b> · <b>DTS / DTS-HD</b></td></tr>
<tr><td width="130"><b>Containers</b></td><td>MKV · MP4 · WebM · AVI · MOV · TS · FLV · WMV and more</td></tr>
<tr><td width="130"><b>Decoding</b></td><td><b>HW</b> (GPU; zero-copy VA-API on Linux) · <b>HW+</b> (GPU with copy-back) · <b>SW</b> (CPU)</td></tr>
<tr><td width="130"><b>Picture</b></td><td>High / Balanced / Fast tiers, chosen for each video, with a frame-drop watchdog</td></tr>
<tr><td width="130"><b>Sound</b></td><td>Untouched by default · SoX 28-bit resampling · Dolby/DTS passthrough · optional sound studio</td></tr>
<tr><td width="130"><b>Subtitles</b></td><td>libass rendering · 7 styles · size, position and timing controls · correct Indic shaping</td></tr>
<tr><td width="130"><b>Privacy</b></td><td>Never connects to the internet on its own. No accounts, no telemetry.</td></tr>
</table>

<br>

## ✨ Features

<table>
<tr>
<td width="50%" valign="top">

#### 🎬 Plays everything
Modern and legacy codecs in every common container, including Dolby and DTS soundtracks. **17 audio formats** are checked by the automated tests on every build.

</td>
<td width="50%" valign="top">

#### ⚡ HW · HW+ · SW decoding
**HW** decodes on the GPU and hands frames straight to the screen. **HW+** is the most compatible GPU mode. **SW** plays anything on the CPU. If the GPU can't decode a file, the badge turns orange and playback continues.

</td>
</tr>
<tr>
<td valign="top">

#### 🧠 Adaptive picture quality
Monkey Player reads your CPU, RAM and GPU, then picks a **High**, **Balanced** or **Fast** rendering tier for each video. A watchdog steps down the moment frames start to drop, so 4K60 HDR stays smooth on an integrated GPU.

</td>
<td valign="top">

#### 🎧 Original-quality audio
Native PipeWire output with nothing in the path by default. A 96 kHz / 24-bit FLAC reaches your sound card at its native rate, and 5.1 stays 5.1. **Passthrough** sends Dolby and DTS untouched to an HDMI receiver.

</td>
</tr>
<tr>
<td valign="top">

#### 💬 Subtitles done right
libass rendering with clean Noto Sans by default, plus Bold, Cinema yellow, Soft shadow, Serif, Modern and Typewriter. Drop a subtitle file onto the video to load it. Malayalam and other Indic scripts shape correctly.

</td>
<td valign="top">

#### 🏠 A home that remembers
**Continue watching** with thumbnails and progress, your Videos and Downloads folders, and auto-play of the next episode. Each card's **⋯ menu** can show the file in its folder, remove it from the list or delete it permanently, with a confirmation first.

</td>
</tr>
</table>

<br>

## 🎚 Sound studio

Every enhancement is **off by default**, so out of the box you hear the file exactly as it was mastered. Open the **Sound** button in the player to turn them on. Changes apply instantly, without a gap in the audio.

<table>
<tr>
<td width="40%" valign="top"><img src="docs/screenshots/sound-eq.png" alt="Sound enhancements panel"></td>
<td valign="top">

**🎙 Clear voice**<br>
Lifts centred dialogue above music and effects.<br>
`dialogue +6.2 dB` `music and bass unchanged`

**🎧 Headphone surround**<br>
True binaural 5.1/7.1 from MIT KEMAR head measurements, and natural crossfeed for stereo.<br>
`keeps the source sample rate`

**🌙 Night mode**<br>
Softens sudden bangs and raises whispers.<br>
`loud-to-quiet gap 16 dB narrower`

**🎛 Equalizer**<br>
Flat, Bass boost, Vocal, Treble, Cinema, and a 7-band custom curve from 60 Hz to 15 kHz (±12 dB).<br>
`applied live, no dropouts`

**🔊 Clean boost**<br>
Volume up to 200% runs through a look-ahead limiter instead of hard-clipping.<br>
`peaks held at −0.5 dBFS`

</td>
</tr>
</table>

<sub>The values in grey are measured by the automated test suite, which plays real audio through libmpv and analyses the output.</sub>

<br>

## 📸 Screenshots

<table>
<tr>
<td width="50%"><img src="docs/screenshots/home.png" alt="Home screen"></td>
<td width="50%"><img src="docs/screenshots/seek.png" alt="Seek feedback"></td>
</tr>
<tr>
<td align="center"><b>Home</b><br><sub>Continue watching and your library</sub></td>
<td align="center"><b>Seek</b><br><sub>Presses stack up and show the target time</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/screenshots/sound.png" alt="Sound menu"></td>
<td width="50%"><img src="docs/screenshots/card-menu.png" alt="Card actions"></td>
</tr>
<tr>
<td align="center"><b>Sound</b><br><sub>Voice, surround, night mode and EQ</sub></td>
<td align="center"><b>Card actions</b><br><sub>Show in folder, remove, or delete permanently</sub></td>
</tr>
</table>

<br>

## 📦 Install

[**Ubuntu**](#-ubuntu) &nbsp;·&nbsp; [**Windows 10 / 11 (beta)**](#-windows-10--11-beta)

### 🐧 Ubuntu

| Requirement | Supported |
|---|---|
| **OS** | Ubuntu 24.04 LTS or newer (or a distribution based on it) |
| **CPU** | 64-bit x86 (amd64) |
| **GPU** | Optional. Intel and AMD (VA-API) or NVIDIA (NVDEC) for hardware decoding. Any machine can decode on the CPU. |

#### Option A · `.deb` package (recommended)

Download `monkey-player_<version>_amd64.deb` from the [**latest release**](https://github.com/robinjoseph1998/monkey-player-releases/releases/latest), then run:

```bash
sudo apt install ./monkey-player_*_amd64.deb
```

apt installs GTK 4, libmpv and FFmpeg for you. Open **Monkey Player** from the app menu, or right-click a video and choose **Open With**.

#### Option B · Tarball (no sudo)

```bash
tar xzf monkey-player-*-linux-amd64.tar.gz
cd monkey-player-*-linux-amd64
./install.sh        # installs into ~/.local
./uninstall.sh      # removes it again
```

> [!TIP]
> The tarball uses the system's libraries. If they're missing, install them with
> `sudo apt install libgtk-4-1 libmpv2 ffmpeg`.

#### Make it your default player

```bash
xdg-mime default io.github.monkeyplayer.MonkeyPlayer.desktop \
  video/mp4 video/x-matroska video/webm video/quicktime video/x-msvideo
```

#### Verify your download

Each release ships a `SHA256SUMS` file. Put it next to the downloads and run:

```bash
sha256sum -c SHA256SUMS --ignore-missing
```

### 🪟 Windows 10 / 11 (beta)

| Requirement | Supported |
|---|---|
| **OS** | Windows 10 or 11, 64-bit |
| **CPU** | 64-bit x86 (x64) |
| **GPU** | Your graphics card's own driver (Intel, AMD or NVIDIA). Everything else is bundled. |

#### Option A · Installer (recommended)

Download `monkey-player-<version>-windows-x64-setup.exe` from the [**latest release**](https://github.com/robinjoseph1998/monkey-player-releases/releases/latest) and run it. It installs for your user account only, with no administrator prompt, and adds Monkey Player to the Start menu and to **Open with** for every format it plays. Uninstall it from **Settings → Apps**.

#### Option B · Portable zip

Unzip `monkey-player-<version>-windows-x64.zip` anywhere and run `MonkeyPlayer\bin\monkey-player.exe`. Nothing is installed; delete the folder to remove it.

> [!IMPORTANT]
> The beta isn't code-signed yet, so the first time you run it Windows shows **"Windows protected your PC"**. Click **More info → Run anyway**. This happens once.

#### Make it your default player

**Settings → Apps → Default apps → Monkey Player**, then choose it for `.mp4`, `.mkv` and the other formats you want.

#### Verify your download

Each release ships a `SHA256SUMS` file covering every download. In PowerShell, compare the matching line with:

```powershell
Get-FileHash .\monkey-player-*-windows-x64-setup.exe -Algorithm SHA256
```

<br>

## ⌨️ Keyboard & mouse

| Key | Action | Key | Action |
|---|---|---|---|
| <kbd>Space</kbd> <kbd>K</kbd> | Play / pause | <kbd>F</kbd> <kbd>F11</kbd> | Fullscreen |
| <kbd>←</kbd> <kbd>→</kbd> | Seek 5 s (<kbd>Shift</kbd>: 30 s) | <kbd>J</kbd> <kbd>L</kbd> | Seek 10 s |
| <kbd>↑</kbd> <kbd>↓</kbd> | Volume, up to a clean 200% | <kbd>M</kbd> | Mute |
| <kbd>N</kbd> <kbd>P</kbd> | Next / previous in folder | <kbd>0</kbd> – <kbd>9</kbd> | Jump to 0–90% |
| <kbd>[</kbd> <kbd>]</kbd> | Speed −/+ 0.25× (<kbd>Backspace</kbd> resets) | <kbd>.</kbd> <kbd>,</kbd> | Frame step forward / back |
| <kbd>V</kbd> | Next subtitle track | <kbd>A</kbd> | Next audio track |
| <kbd>Z</kbd> <kbd>X</kbd> | Subtitle delay −/+ 0.1 s | <kbd>S</kbd> | Screenshot to `Pictures/Monkey Player` |
| <kbd>I</kbd> | Video and decoder stats | <kbd>Home</kbd> <kbd>End</kbd> | Start / end |
| <kbd>Ctrl</kbd> <kbd>O</kbd> | Open a file | <kbd>Esc</kbd> | Leave fullscreen, or go back home |

| Mouse | Action |
|---|---|
| Click | Play / pause |
| Double-click the left or right third | Skip back / forward 10 s |
| Double-click the centre | Fullscreen |
| Scroll | Volume (horizontal scroll seeks) |
| Drop a subtitle file | Load it |

<br>

## 💬 Feedback

Found a bug or have an idea? [Open an issue](https://github.com/robinjoseph1998/monkey-player-releases/issues/new). Please include your Ubuntu or Windows version, the decoder badge shown in the player (HW, HW+ or SW) and, if possible, a log: on Ubuntu the output of `MONKEY_DEBUG=1 monkey-player <file>`; on Windows the file `%LOCALAPPDATA%\monkeyplayer\monkey-player.log`.

<br>

## 🗺 Roadmap

- [x] **Ubuntu**: `.deb` and portable tarball
- [x] **Windows 10 / 11**: installer and portable zip (beta)
- [ ] **Microsoft Store** listing (signed, no SmartScreen prompt)
- [ ] **macOS** build (Apple Silicon and Intel)
- [ ] Flatpak for every Linux distribution
- [ ] Playlists and library search
- [ ] Online subtitle search

See [CHANGELOG.md](CHANGELOG.md) for what changed in each release, and the [user guide](https://robinjoseph1998.github.io/monkey-player-releases/guide.html) for how every feature works.

<br>

## 🙏 Credits

- [**mpv**](https://mpv.io) and [**FFmpeg**](https://ffmpeg.org): the playback engine and codecs.
- [**GTK 4**](https://gtk.org), through [gotk4](https://github.com/diamondburned/gotk4).
- **HRTF data**: Gardner, W. G. and Martin, K. D. (1995), *"HRTF measurements of a KEMAR"*, J. Acoust. Soc. Am. 97, 3907–3908. MIT Media Lab, distributed through [SOFA](https://sofacoustics.org) with no usage restrictions ([notice](docs/HRTF-NOTICE)).
- Banner type: [Inter](https://rsms.me/inter/) and [JetBrains Mono](https://www.jetbrains.com/lp/mono/) (SIL Open Font License).

<br>

## 📄 License

Monkey Player is released under the [**MIT License**](LICENSE). This repository hosts the official builds, release notes and documentation.

The app links at runtime to libmpv, FFmpeg and GTK, which keep their own licenses (GPL / LGPL), and the bundled HRTF data carries its own [notice](docs/HRTF-NOTICE). The Windows build bundles those libraries from [MSYS2](https://www.msys2.org); each one, with its version and license, is listed in `THIRD-PARTY-NOTICES.txt` inside the download and on the release page.

<br>

<div align="center">

<img src="docs/brand/icon.svg" width="44" alt="">

<sub>Made with 🍌 and a lot of frame-drop graphs.</sub>

</div>
