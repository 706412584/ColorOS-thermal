<p align="center">
  <a href="README.md"><strong>中文</strong></a> &nbsp;|&nbsp; <a href="README.en.md">English</a> &nbsp;|&nbsp; <a href="README.ru.md">Русский</a>
</p>

# ColorOS 温控与云控

ColorOS / 一加系列通用工具（KernelSU 模块）。

## 功能

### 1. 解除出厂 CPU 频率上限

一加/ColorOS 会把 CPU 大核压在硬件上限的 58%（Ace 2 Pro：3187200 → 1843200），
本模块解除**两层天花板**：

- **全局**：`/sys/kernel/msm_performance/parameters/cpu_max_freq`
- **游戏场景**：`/proc/game_opt/disable_cpufreq_limit`

**无需解锁 bootloader、无需挂载、无需重启。**

带**温度保护**（按机身表面温度 `skin-msm-therm` 判定，超阈值自动收回、降温自动恢复）与一键还原。

生效范围可选：**全局常开** / **仅游戏时** / **指定应用**。

### 2. 拦截 OTA / 系统静默更新 / 云控

云控按**组件**拦截（`CloudCtrlService` 等），不影响账号登录与游戏联运。

### 3. 内存 / CPU 面板

内存总览、占用明细、一键清理。

### 4. 云控残留清理

带自动备份与一键回滚，不触碰账号/支付数据。

## 使用

安装后在 KernelSU 管理器中打开模块的 **WebUI**。

- 「温控性能」：开关、温度阈值（三档预设）、保护温区、生效范围
- 「内存与占用」：内存总览与占用明细
- 「云控拦截」：勾选要拦截的项
- 「关于我们」：更新日志

## 兼容性

- ColorOS / 一加（氧OS）
- Android 12+（API 29+）
- arm64-v8a

## 已知限制

- 温度伪装（`emul_temp`）对限频无效，已移除。
- 解除上限后功耗与发热会上升，请依赖温度保护。

## 更新日志

见 [CHANGELOG.md](CHANGELOG.md)。

## 作者

- 酷安 @谋事在人成事在天
- QQ 706412584

## 许可

MIT
