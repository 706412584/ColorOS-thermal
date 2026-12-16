<p align="center">
  <strong>🌍 Language / Язык / 语言:</strong>
  <a href="CHANGELOG.en.md"><strong>English</strong></a> &nbsp;|&nbsp;
  <a href="CHANGELOG.ru.md">Русский</a> &nbsp;|&nbsp;
  <a href="CHANGELOG.md">中文</a>
</p>

# Changelog

## v01.7.77 (2026-12-02)
- **Fixed thermal performance panel issues (stuck, changes wiped by refresh, save not taking effect)** (tested on PJA110):
  - **Panel no longer fully grays out for 5 seconds on open**: Previously had to wait for `status` to finish (5s on this device). Now reads config first so controls are immediately usable; temperature, frequency, etc. load in the background (shows "Reading...”). Reopening shows previous state instantly with background refresh.
  - **Auto-refresh no longer overwrites your changes**: Refresh sampling takes ~2s. Previously, switches clicked or sliders dragged during this time were reset to old values when results returned. Switch text stayed on the clicked side while the save button quietly reverted to "Applied" — looked saved but wasn’t. Now changes made during refresh are preserved; only the status area updates.
  - **Takes effect ~1 second after save**: Previously, after clicking "Save and Enable", spinner for 5+ seconds then panel grayed for another 5s (10+ seconds total). Now save immediately wakes the daemon (no longer waits up to 5s for next tick). UI uses lightweight query to confirm applied, and panel remains operable throughout.
  - **Faster status reading**: Sampling, frequency limit detection, and liveness checks now use built-in reads instead of repeatedly launching external commands. Full `status` reduced from 5.0s to 2.9s; panel’s slim version 2.3s. Output format unchanged; diagnostic report unaffected.
  - Auto-refresh now waits 5 seconds after the previous one completes, and is not triggered while you are operating the panel.
- **"Run" button no longer guesses whether the manager has WebUI**: Users reported that after zip install, clicking "Run" showed a message like "WebUI opened" but nothing appeared. The script only re-launched the manager home page (button is already inside the manager so no visible change) and did not open WebUI. Guessing by package name could fail and prevent users without WebUI from reaching the numeric menu. Now it does not detect or launch; it always shows status and terminal numeric menu in any environment. The manager’s "Run" window cannot accept input — it only displays the menu and does not hang waiting. To use the menu, run in terminal: `su -c 'sh /data/adb/modules/oplus-cloud-block/action.sh'`. Graphical UI is still available by clicking "WebUI" on the module page.

## v01.7.76 (2026-11-25)
- **Script limiting (Memory panel)**: Root scripts/cracking tools can save rules by "script path". On each start, automatically limited — background cpuset (small cores only) + all threads nice 19 + ionice idle. Existing child processes are limited; subsequent forked children inherit settings, no need to rewrite repeatedly. Rules are not based on PID (which changes each start); matches argv0, interpreter args of `sh /path/x.sh`, and root process cwd (cracking cores in app_process/memfd form are identified by cwd). Process row adds "Limit this time only / Auto-limit this script in future / Remove limit". Rules can be viewed and deleted at the bottom of the panel. **Before limiting, a ledger is recorded (PID, start time, original cgroup, original nice, source). Source auto (rule daemon) restores on TERM, no-rules exit, ensure restart, or rule deletion. Source once (this time only) is manually removed by PID only and will not be accidentally restored by rule deletion or daemon restart. All restored on uninstall. Skips if PID has been reused (start time mismatch) or process already exited, preventing leftover limits after script exit. Module’s own processes (mem.sh / guard) will not be mis-limited.** "Script/Tool Processes" section and rules section are always shown (even when no scripts are running there is a "Manually add script rule" entry; paths under `/data` `/sdcard` can be entered directly). Daemon only runs when rules exist and auto-exits within 10s after rules are emptied. Scanning uses ps once to build table + awk pre-filter; measured ~2-3% single core (previous per-process /proc read method saturated one core).
- **Fixed "Keep wireless debugging" repeatedly kicking connected adb**: System `adb_wifi_enabled` setting could be individually set to 0; old logic wrote 1 based on that — but each write restarted wireless debugging, changed port, and disconnected active connections (log showed ports 43131→37469→41453→37233→43459 every few minutes). Now uses whether `service.adb.tls.port` is still listening as the criterion: if port is still there, do not write; only restart if service truly stopped (5-minute cooldown to avoid restarting every 15s when system keeps turning it off). `wifi-off` also cleans the cooldown file.
- **Daemon script auto-restart**: Online module updates fully replace cpulimit.sh/gamerec.sh, but already-running daemon continues old code. Now daemon records script content summary at start; ensure/apply restarts daemon if disk script changed. Watchdog loop also detects within 120s.
- **Game recognition field logs**: In game mode, writes a log line when recognition conditions change (game_pid, list hit, selected app hit, foreground package set). Diagnostic report adds "Last 6 game recognition scenes" to troubleshoot "why not recognized as game".
- **Merged "Games only" and "Specific apps"**: In game mode, checked apps in foreground are also treated as games; no longer need to switch to "Specific apps" mode. Game list refresh interval shortened from 900 ticks to ~5 minutes.

## v01.7.75 (2026-11-23)
- **Added Game heat budget (experimental, switches originally off, Qualcomm only):** Investigated second-match stutter and dimming in GPU-bound games. During a 20-minute PUBG Mobile test on PJA110, the cause was not a locked CPU frequency: the high-end power consumption of the big cores raised the CPU thermal zone to 73–76°C and the GPU to 67°C, at which point OEM thermal control capped the GPU at 475 MHz and reduced brightness. Skin temperature was only 52.5°C, so the skin-based retraction threshold could not protect the GPU. This release redistributes the heat budget rather than increasing frequencies.
  - **Balanced big cores (GAME_CPU_SWEET=hw):** uses the second-highest big-core frequency during games (3187 → 2726 MHz on PJA110). FPS barely changed while heat fell noticeably. Uses the same node, backup/restore and read-only lock as the full override, but writes a different value.
  - **GPU overheat protection (GPU_GUARD=1):** samples the KGSL GPU temperature every tick. At the trigger (default 60°C; observed throttling at 67°C), it reduces big-core frequency to the balanced tier or reduces all frequencies. Restores after cooling to threshold −3°C for two consecutive ticks. Skin temperature responds too slowly, so the first affected component is used as the signal.
  - **Anti-stutter/dimming (DISP_GUARD=1):** targets deep display thermal throttling, the direct cause of second-match stutter and dimming. On PJA110, display temperature 49°C at level 11 forced the screen to 60 Hz (vsync capped game FPS despite only 13% GPU utilization) and brightness to 100 nits, with skin temperature steady above 52°C. At the skin trigger (default 51.5°C), all frequencies are reduced to cool quickly and automatically restored after cooling. Other devices may have different trigger temperatures/actions. This works proactively from skin temperature without depending on the OEM table. **Does not modify OEM thermal tables** (on the tested device the table was compiled into the framework, /odm was read-only EROFS and no runtime interface existed).
  - **WebUI presets and guidance:** Game heat budget adds GPU-bound games (recommended) and Off (CPU-bound games). PUBG, Honor of Kings, shooters, MOBAs and many mobile games depend on GPU; modest big-core downclocking can preserve FPS. Open-world or compute-heavy games such as Genshin Impact depend on big-core frequency; downclocking reduces FPS, so leave it off. Added GPU overheat action (balanced/all frequencies), trigger sliders and thermal-downclock time share in game records.
  - **Device validation (PJA110, Game for Peace, 90 FPS, three sessions):** full-frequency baseline → balanced → balanced + anti-stutter/dimming. Display-throttling stutter fell from about 1186 seconds (stuck without recovery) to 108 seconds (one three-minute episode recovered automatically), **−91%**. Match 1% Low rose from 60 to **84 (+40%)**, while average FPS stayed effectively unchanged (89.5 → 89.6). Big cores held 2726 MHz instead of 3187 MHz, supporting the GPU-bound diagnosis.
  - **Experimental GPU cap (GAME_GPU_CAP=615000000/680000000):** writes KGSL devfreq max_freq; only lowers, never raises, never locks with chmod or competes with OEM thermal writes. If OEM sets a lower value, it is respected. Unsupported frequency tiers are rejected.
  - During downclocking, publishes GPU_HOT and clears the performance verification flag; the full-frequency time share reflects the duration. The thermal panel adds a live Game heat budget section (GPU temperature/cap/thermal level, switches and trigger sliders).
  - Uninstall fallback recognizes the balanced tier, not just 9999999; restores experimental GPU cap from config exactly and does not raise an OEM-imposed lower cap.
  - **Default config for new installs and upgrades:** balanced big cores and anti-stutter/dimming are enabled by default based on PJA110 testing. Upgrades add missing keys only, never overwrite user values or explicit off settings. GPU overheat protection and experimental GPU cap remain off by default.
  - **Fixed two existing bugs that prevented smart daily profiles from working:** unquoted | in mksh parameter expansion made the profile match silently fail (empty result); after applying a daily profile, lack of a read-only lock let oplus-omrg restore factory values within 4–6 seconds, falsely reporting a conflict. PJA110 daily profile now works stably (little 1900 / middle 2323 / big 1843 MHz); switches to full/balanced frequency on game entry and back to the power-saving tier 30 seconds after exit. A 444 read-only lock prevents OEM overwrites.
  - **Benefits of the three switches depend strongly on the device and game; no universal improvement is promised.** Compare FPS, GPU frequency and temperature curves in game records on your own device.
- **Added Script/tool processes to the memory panel:** root scripts and tools outside the Android application framework are not affected by am kill-all or force-stop. High persistent CPU use can explain unexpected heat (in one test, four tool processes used three cores; stopping them reduced GPU temperature from 78°C to 59°C and raised FPS from 59 to 77). Memory details list PID, full command and CPU share, highlight heavy use and allow stopping. Only processes under /data, /sdcard and /storage user partitions are included; /data/adb and system partitions are excluded. Target is revalidated before stopping to avoid PID reuse.
- Simplified thermal-panel status wording; replaced verification jargon with actual status. CPU cluster cells now show cap, actual frequency and hardware maximum with two color-coded bars. Fixed slow button interactions using dirty checks and cached slider values rather than refreshing unrelated controls synchronously.

## v01.7.74 (2026-11-16)
- Frequency cap warnings now consider only middle and big cores; normal system limits on little cores no longer trigger external-cap warnings. Raw cluster frequencies are still shown.
- Thermal panel refreshes immediately on open and every five seconds while visible; pauses auto-refresh when there are unsaved changes.
- Fresh installs default to recommended settings (games only, 55/80°C, smart balancing and affinity off). The Run button uses a Magisk blacklist and covers KernelSU/Next, SukiSU Nova/Ultra, FinaSU, BakaSU/ReSukiSU, APatch and MMRL WebUI entry points; KernelSU Next also attempts to open this module's WebUI explicitly. Unknown environments no longer incorrectly assume no WebUI. The action.sh --menu option forces the terminal menu. Upgrades preserve existing settings.
- Fixed ColorOS manager homepage launch when am start MAIN cannot resolve it; switched to monkey. Verified on PJA110 official KernelSU without changing thermal settings.
- Added optional smart game/daily balancing: preserves Games only behavior and can use a verified daily CPU cap after time outside games. Without a matching device profile, retains system scheduling without claiming power savings.
- Added read-only thread observation and per-TID affinity rules. Observe using cpulimit.sh observe and explicitly configure rules first. Supports readback, original-value restoration, PID/TID reuse protection and conflict handling. No automatic guessing of critical threads, single-core pinning or realtime-priority changes.
- Fixed invalid thermal readings, MTK incorrectly pinned at maximum when minimum OPP is missing, and missing platform restoration on disabling via hot reload. Game records add performance/daily/affinity active shares and quality flags.
- Independent review fixed oversized numeric temperature/config fail-open handling, recovery after interrupted QCOM/MTK writes, ownership of externally changed values, same-second same-length config hot reload, affinity rule hot switching and stale status accounting.
- Smart balancing and thread switches default off. FPS, power and temperature improvements require device/game-specific testing.

## v1.7.13 (2026-11-09)
- **Added MediaTek Dimensity support:** restores CPU cluster caps to hardware maximum and normal governors, with temperature protection and one-click restoration. Does not modify OEM thermal or scheduling services.
  - Devices exposing only powersave are reported unsupported (unlocking would make them slower).
- Fixed ineffective Dimensity thermal protection: many CPU-like zones returned a constant 34°C, so an 80°C threshold never triggered. Now selects the highest reading among candidates. ZONE_PICK explains selection.
- Added a vendor-independent FPS source for Dimensity game records; Qualcomm behavior unchanged.
- Unified game-record peak temperature and thermal retraction zone selection, including automatic mode.
- Thermal panel and diagnostic report display the actual number of CPU clusters instead of a fixed three.
- Diagnostic report adds installed modules and a comparison with official kernel device trees (platform matched automatically, thermal-zone/cluster differences listed).
- More accurate platform-specific frequency-limit detection instead of guessing whether the module's own layer is unlocked.

## v1.7.11 (2026-11-06)
- **Revert all module changes** (WebUI Tools): restores every package and component previously disabled by the module to factory state, backs up and clears the blocklist, restores CPU caps. No data deletion or reboot. Useful for account sign-in problems or missing launcher cards.
- **Keep USB/wireless debugging** (Tools, default off): restores USB debugging when Developer options are disabled; wireless debugging is enabled while connected to Wi-Fi (Android 11+). With temporary root, takes effect after root and module startup are restored following reboot.
- **Export diagnostic report** (Tools): generates a report in Downloads. Open the file manager, long-press and share with the author via QQ/WeChat, copy into chat, or report on Gitee. Read-only; excludes accounts, phone numbers, IMEI and app lists.
- Unchecking a blocklist item now always sends the enable command rather than relying on potentially inaccurate component-state detection.
- Launcher card cloud configuration (com.oplus.pantanal.ums) is no longer blocked by default because it hides launcher/theme widgets and Fluid Cloud. Previously disabled instances can be restored using Revert all changes or by unchecking and applying.
- Qualcomm legacy kernels with the frequency node under /sys/module/msm_performance (e.g. 4.14) are recognized. If no backup exists, devices other than Ace 2 Pro use their own per-core hardware maximum rather than Ace 2 Pro's tier.
- MediaTek/Dimensity devices without Qualcomm msm_performance are reported unsupported; no daemon or CPU changes, with an installation warning (historical behavior before v1.7.13).
- **Game records:** automatically records average/minimum/maximum FPS and 1% Low, big/middle/GPU frequency, peak skin temperature, full-frequency time share and battery drain. Only foreground time counts; over 30 seconds in background or game exit ends a session. Keeps 50 recent sessions; clearing creates a recoverable backup.
  - FPS primarily covers match segments at the highest refresh rate (e.g. 90/120 Hz), excluding 60 Hz lobby, loading and results static screens.
  - Stutter statistics: seconds below 90% of refresh rate, proportion and longest consecutive stutter.
  - Chart: FPS and skin temperature over the full session, sampled every 10 seconds.
- Games only now uses full frequency only in foreground, restoring the cap 15 seconds after switching away. Brief switches to WeChat or notification shade do not cause repeated toggles.
- Per-game temperature thresholds in Game records; unset games follow the global threshold.
- Disable & Restore now persists the off state; watchdog and reboot no longer re-enable it after about two minutes.
- Temperature hysteresis now works: re-unlocks below threshold −3°C instead of repeatedly switching near the threshold.
- More reliable factory cap backups; empty or already-unlocked values are not accepted.
- Uninstall restores device-specific backup values instead of hardcoding Ace 2 Pro tiers.
- Lower daemon power use: cached zone indices, single-pass game detection, no dumpsys every five seconds in Specific apps mode.
- WebUI reports activation errors accurately; Enable becomes clickable after disabling.
- Fixed daemons not starting on fresh installs when packaged scripts had mode 644. Installer now explicitly sets permissions.
- Fixed ineffective thermal protection on devices without skin-msm-therm (Dimensity, Snapdragon 8 Elite, etc.). Previous fallback could use an unresponsive shell zone (37–40°C at full frequency, or three identical shell_* readings). Automatic order is skin → CPU junction → shell. CPU junction uses its own higher threshold. Two WebUI sliders: skin/shell 55°C, CPU junction 80°C; only the active zone's threshold applies.
- Per-game thresholds now store offsets from global instead of absolute values that could become unreasonable on CPU-junction devices; old absolute configurations remain compatible.
- Game records support Dimensity GPU through automatic GED/gpufreq detection, not just Qualcomm KGSL.
- Expanded diagnostics: Dimensity fpsgo/gbe/mtk_core_ctl/fbt_cpu/thermal_message/GED/dvfsrc; new Qualcomm lmh/walt; live cpuset/uclamp; all thermal zones and selected zone; cooling devices; pinned-frequency sampling; ColorOS thermal tables and aging properties; real component-block failure reasons; SELinux denials and permissions for daemon startup failures.
- Added frequency-limit tracing to diagnostics: temporary kernel trace (about 10 seconds; disabled immediately and buffer restored), power/cpu_frequency_limits with caller, schedwalt/update_cpu_capacity thermal_cap vs arch_capacity (equal indicates not thermal), OPLUS OMRG state-machine events. Aggregated statistics prevent report bloat.
- **Fixed false full-frequency reports:** an unlocked node does not guarantee real frequency (one device remained at 19%). Compares actual per-cluster caps with hardware maxima and takes minimum over samples; other layers may flip values in milliseconds, giving about 10% false negatives on single reads. Status now distinguishes full frequency, module unlocked but externally capped, and standby; shows percentage caps.
- Diagnostic filenames include model, e.g. ColorOS thermal diagnostic-PJA110-20261106-1530.txt, to distinguish reports from multiple devices.
- Fixed component-existence diagnostics always reporting absent; matches the full package dump because AOSP dumpsys package <package>/<component> is unsupported.
- Fixed contradictory Games only standby wording. Restoring the factory cap when the game is not foreground is expected. Reports capping only when full frequency is expected; otherwise shows standby/full frequency when foreground.
- Collapsible changelog sections, initially limited to about 210 px, with Expand all/Collapse.
- Fixed Doubao/Doubao keyboard falsely recognized as games by using Game Space launch history rather than uxicons/game_app.png (non-games may have it).
- Daemon check time reduced from about 0.8 to 0.1 seconds by eliminating external commands.
- Fixed memory-panel Stop matching package prefixes incorrectly; cloud snapshot rollback uses current directory owner and SELinux context.

## v1.7.10 (2026-11-05)
- Added Copy repository URL to About (GitHub).
- Listed in the official KernelSU module repository (modules.kernelsu.org).

> v1.7.9: added the About changelog entry and online updates (update.json).

## v1.7.8 (2026-11-04)
- Fixed the game detection paradox: opening WebUI made the game no longer foreground and always reported no game detected. Changed to game-process detection at this stage.
- Fixed game-layer frequency override skipped because [ -w ] misdetected /proc pseudo-files; writes directly instead.
- Core frequency display shows cap / maximum (e.g. 1843 / 3187M); capped yellow, maximum green.
- Shows Reading on panel open rather than flashing defaults.

## v1.7.7 (2026-11-04)
- Fixed app-picker popup not closing after Save selection.

## v1.7.6 (2026-11-04)
- Fixed Specific apps mode not saving; Save selection switches to that mode and applies it.

## v1.7.5 (2026-11-04)
- Fixed first tap on Thermal performance / Memory usage doing nothing.
- Reads actual app names dynamically, with package-name fallback.
- Fixed unresponsive Save selection and picker reopening after disabling and reopening thermal controls.

## v1.7.4 (2026-11-04)
- Author credit changed to Coolapk @谋事在人成事在天.

## v1.7.3 (2026-11-04)
- Fixed app picker selection and missing app names.

## v1.7.2 (2026-11-04)
- Displays skin and shell temperatures separately.
- Added recommended labels to parameters.

## v1.7.1 (2026-11-04)
- Status now includes reason (e.g. Standby · No game detected; Standby · Skin 58.0°C exceeds threshold).

## v1.7.0 (2026-11-04)
- Renamed module to ColorOS Thermal & Cloud Control rather than only cloud blocking.
- WebUI redesigned as compact cards; cloud cleanup merged into cloud/telemetry and memory/usage combined.
- Removed temperature spoofing (tested ineffective for frequency caps).
- Added Specific apps scope.

## v1.6.0 (2026-11-04)
- Added core CPU frequency-limit override (big cores 58% → 100% of hardware maximum).
- Removes both layers: global msm_performance and game-specific game_opt.
- Includes temperature protection and one-click restoration.

## v1.4.0 (2026-11-02)
- Cloud blocking supports component-level entries (package/class), avoiding whole-package blocking that affects accounts, payments and game services.

## v1.3.1
- Cloud/OTA blocking, temperature spoofing, memory/CPU panel and About.

## v1.0.0
- Initial release: blocks ColorOS/OnePlus OTA, silent system app updates and cloud policies.
