#!/system/bin/sh
# oplus-cloud-block - 安装时检查（KernelSU / Magisk 安装流程会 source 本文件）
# 只提示，不中止安装：云控拦截在所有 ColorOS 机型都可用，只有温控性能依赖高通节点。

# Select installer messages by Android locale without changing the checks.
install_locale=$(getprop persist.sys.locale 2>/dev/null)
[ -n "$install_locale" ] || install_locale=$(getprop ro.product.locale 2>/dev/null)
install_text() {
  case "$install_locale" in
    zh*) ui_print "$1" ;;
    ru*) ui_print "$3" ;;
    *) ui_print "$2" ;;
  esac
}

install_text "- ColorOS 温控与云控" "- ColorOS Thermal & Cloud Control" "- ColorOS: термоконтроль и облачные политики"

ROM=$(getprop ro.build.version.oplusrom)
[ -z "$ROM" ] && ROM=$(getprop ro.build.version.opporom)
PLAT=$(getprop ro.board.platform)
SOC=$(getprop ro.soc.manufacturer)
install_text "  机型：$(getprop ro.product.model)  平台：${PLAT:-?} ${SOC}" "  Device: $(getprop ro.product.model)  Platform: ${PLAT:-?} ${SOC}" "  Устройство: $(getprop ro.product.model)  Платформа: ${PLAT:-?} ${SOC}"
install_text "  系统：${ROM:-非 ColorOS}  Android $(getprop ro.build.version.release)" "  System: ${ROM:-not ColorOS}  Android $(getprop ro.build.version.release)" "  Система: ${ROM:-не ColorOS}  Android $(getprop ro.build.version.release)"
install_text "  默认温控：开启 · 仅游戏 · 机身 55°C / CPU 结温 80°C" "  Default thermal: ON · Games only · Skin 55°C / CPU junction 80°C" "  Термоконтроль: вкл. · Только игры · Корпус 55°C / кристалл CPU 80°C"
install_text "  智能调和与线程 affinity 默认关闭；无 WebUI 可用「运行」数字菜单。" "  Smart balancing and affinity are off by default; use the Run menu without WebUI." "  Умная балансировка и affinity выключены; без WebUI используйте меню «Запуск»."
install_text "  游戏热预算默认开启（大核稳健档 + 防掉帧变暗，实测有效；可在 WebUI 关闭）" "  Game heat budget on by default (balanced big cores + anti-stutter/dimming; tested, can be disabled in WebUI)." "  Тепловой бюджет игры включён (сбалансированные большие ядра и защита от просадок/затемнения; проверено, отключается в WebUI)."

# ---- 游戏热预算默认配置（v01.7.75 起，实测有效：PJA110 吃鸡三局对照） ----
# 新装：cpulimit.conf 模板已带 GAME_CPU_SWEET=hw + DISP_GUARD=1（开箱即得）。
# 升级：老 conf 里没有这两个键（旧版不认识），补上推荐值 —— 只补缺失键，
#       不覆盖用户自己改过的值；已显式写 off 的（用户主动关过）不动。
HEATCONF="$MODDIR/cpulimit.conf"
heat_conf_merge() {
  local key=$1 val=$2 cur
  cur=$(sed -n "s/^${key}=//p" "$HEATCONF" 2>/dev/null | tail -1)
  case "$cur" in
    "") # 键不存在 → 追加推荐值
      printf '%s=%s\n' "$key" "$val" >>"$HEATCONF" 2>/dev/null
      install_text "  已启用推荐配置：$key=$val" "  Enabled recommended setting: $key=$val" "  Включена рекомендуемая настройка: $key=$val" ;;
    *) ;; # 用户已有值（含显式 off）→ 尊重，不动
  esac
}
if [ -f "$HEATCONF" ]; then
  heat_conf_merge GAME_CPU_SWEET hw
  heat_conf_merge DISP_GUARD 1
fi

if [ -z "$ROM" ]; then
  install_text "! 未检测到 ColorOS / OxygenOS。" "! ColorOS / OxygenOS not detected." "! ColorOS / OxygenOS не обнаружена."
  install_text "! 本模块针对 ColorOS 设计，其他系统上的效果未知。" "! Designed for ColorOS; behavior on other systems is unknown." "! Модуль предназначен для ColorOS; работа на других системах не проверена."
fi

case "$PLAT$SOC" in
  *mt*|*mediatek*|*MTK*)
    # 天玑：走 cpufreq policy（放开被厂商钉死的 min/max 与 governor）。
    # 需要本机有可用的 governor；只有 powersave 的机器开了反而更慢，故不做。
    GB=""
    for p in /sys/devices/system/cpu/cpufreq/policy*; do
      [ -f "$p/scaling_available_governors" ] && GB="$GB $(cat "$p/scaling_available_governors" 2>/dev/null)"
    done
    case " $GB " in
      *" schedutil "*|*" ondemand "*|*" interactive "*|*" conservative "*)
        install_text "  温控性能：支持（联发科/天玑，解除厂商钉死的 CPU 频率）" "  Thermal: supported (MediaTek/Dimensity, removes vendor-pinned CPU frequencies)" "  Термоконтроль: поддерживается (MediaTek/Dimensity, снятие фиксации частот CPU)" ;;
      "") install_text "! 温控性能：不支持本机（读不到 CPU 调频策略 cpufreq policy）" "! Thermal: unsupported (cannot read cpufreq policy)" "! Термоконтроль: не поддерживается (не читается политика cpufreq)" ;;
      *)  install_text "! 温控性能：不支持本机（本机内核只提供 powersave 调频策略，" "! Thermal: unsupported (kernel provides only powersave governor;" "! Термоконтроль: не поддерживается (ядро предоставляет только powersave;"
          install_text "!   解除钉频会让频率固定在最低档，故不改动）。云控拦截、内存面板、游戏记录照常可用。" "!   Removing the cap would pin frequencies at minimum; no changes made). Cloud blocking, memory and game records still work." "!   снятие фиксации закрепило бы минимальную частоту, изменений нет). Блокировка облачных политик, память и журнал игр доступны." ;;
    esac ;;
  *)
    if [ -e /sys/kernel/msm_performance/parameters/cpu_max_freq ] || [ -e /sys/module/msm_performance/parameters/cpu_max_freq ]; then
      install_text "  温控性能：支持（高通 msm_performance 节点存在）" "  Thermal: supported (Qualcomm msm_performance node exists)" "  Термоконтроль: поддерживается (найден узел Qualcomm msm_performance)"
    else
      install_text "! 温控性能：不支持本机（没有可识别的 CPU 限频节点）。" "! Thermal: unsupported (no recognized CPU frequency limit node)." "! Термоконтроль: не поддерживается (нет известного узла ограничения CPU)."
      install_text "!   该功能会自动保持关闭，不会改动本机 CPU 频率。云控拦截、内存面板、游戏记录照常可用。" "!   This feature stays disabled and does not change CPU frequency. Cloud blocking, memory and game records still work." "!   Функция останется выключенной и не изменит частоты CPU. Блокировка облачных политик, память и журнал игр доступны."
    fi ;;
esac

install_text "  出现账号登录异常、桌面卡片不显示时：" "  If account sign-in fails or launcher cards disappear:" "  При проблемах входа в аккаунт или пропаже карточек рабочего стола:"
install_text "  WebUI「工具」→「撤销模块全部改动」" "  WebUI → Tools → Revert all module changes" "  WebUI → Инструменты → Отмена всех изменений модуля"

# 脚本加执行权限：zip 是在 Windows 上打的，不带 Unix 权限位，解压后 .sh 是 644。
# 之前 service.sh 用 [ -x ] 判断脚本在不在，644 时温控、游戏记录守护全都不会启动。
set_perm_recursive "$MODPATH" 0 0 0755 0644 2>/dev/null
for f in "$MODPATH"/*.sh; do chmod 0755 "$f" 2>/dev/null; done
