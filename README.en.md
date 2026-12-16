<p align="center">
  <a href="README.md">中文</a> &nbsp;|&nbsp; <a href="README.en.md"><strong>English</strong></a> &nbsp;|&nbsp; <a href="README.ru.md">Русский</a>
</p>

# ColorOS Thermal & Cloud Control

Universal tool for ColorOS / OnePlus series (KernelSU module).

## Features

### 1. Remove factory CPU frequency limit

OnePlus/ColorOS limits big cores to 58% of hardware maximum (Ace 2 Pro: 3187200 → 1843200).  
This module removes **two ceilings**:

- **Global**: `/sys/kernel/msm_performance/parameters/cpu_max_freq`
- **Game scene**: `/proc/game_opt/disable_cpufreq_limit`

**No bootloader unlock, no mounting, no reboot required.**

Includes **temperature protection** (based on skin temperature `skin-msm-therm`, automatically retracts above threshold and restores when cooled) and one-click restore.

Scope can be selected: **Always global** / **Only in games** / **Specific apps**.

### 2. Block OTA / silent system updates / cloud control

Cloud control is blocked by **components** (`CloudCtrlService`, etc.), without affecting account login or game services.

### 3. Memory / CPU panel

Memory overview, detailed usage, one-click cleanup.

### 4. Cloud control residue cleanup

With automatic backup and one-click rollback. Does not touch account or payment data.

## Usage

After installation, open the module's **WebUI** in the KernelSU manager.

- “Thermal Performance”: switches, temperature thresholds (three presets), protection zone, scope
- “Memory & Usage”: memory overview and detailed usage
- “Cloud Control Block”: select items to block
- “About”: changelog

## Compatibility

- ColorOS / OnePlus (OxygenOS)
- Android 12+ (API 29+)
- arm64-v8a

## Known Limitations

- Temperature spoofing (`emul_temp`) does not affect frequency limiting and has been removed.
- After removing the limit, power consumption and heat will increase — rely on temperature protection.

## Changelog

See [CHANGELOG.en.md](CHANGELOG.en.md).

## Author

- Coolapk @谋事在人成事在天
- QQ 706412584

## License

MIT
