#!/system/bin/sh
# oplus-cloud-block - 手动执行（root 管理器的「运行/操作」按钮，或终端里 su 执行）。
# 显示当前状态和终端数字菜单，并补上仍未禁用的项。
#
# 不检测管理器有没有 WebUI，也不替用户拉起管理器：按钮本来就在管理器里，拉起首页
# 看不到任何变化，提示却像「WebUI 已打开」；按包名猜测一旦猜错，没有 WebUI 的用户
# 反而进不了菜单。图形界面一律在管理器的本模块页面点「WebUI」。

MODDIR=${0%/*}
LIST="$MODDIR/packages.txt"
CONF="$MODDIR/cpulimit.conf"
CPU="$MODDIR/cpulimit.sh"

# Select terminal messages from the Android system locale; default to English.
action_locale=$(getprop persist.sys.locale 2>/dev/null)
[ -n "$action_locale" ] || action_locale=$(getprop ro.product.locale 2>/dev/null)
action_text() {
  case "$action_locale" in
    zh*) printf '%s' "$1" ;;
    ru*) printf '%s' "$3" ;;
    *) printf '%s' "$2" ;;
  esac
}

echo "$(action_text "=== ColorOS 温控与云控 ===" "=== ColorOS Thermal & Cloud Control ===" "=== ColorOS: термоконтроль и облачные политики ===")"
echo "$(action_text "图形界面：在管理器的本模块页面点「WebUI」。" "Open WebUI from this module page in your root manager." "Откройте WebUI на странице модуля в root-менеджере.")"
echo
echo "$(action_text "--- 终端数字菜单 ---" "--- Terminal menu ---" "--- Меню терминала ---")"
if [ -f "$CONF" ]; then
  cur_enable=$(sed -n 's/^ENABLE=//p' "$CONF" | tail -n 1)
  cur_mode=$(sed -n 's/^MODE=//p' "$CONF" | tail -n 1)
  echo "$(action_text "当前：ENABLE=${cur_enable:-1} MODE=${cur_mode:-game}" "Current: ENABLE=${cur_enable:-1} MODE=${cur_mode:-game}" "Сейчас: ENABLE=${cur_enable:-1} MODE=${cur_mode:-game}")"
fi
printf '%s\n' "$(action_text '  1  仅游戏（推荐）
  2  全局常开
  3  指定应用（使用 cpulimit.apps）
  4  关闭温控并还原
  5  应用云控拦截清单
  0  退出（不做修改）' '  1  Games only (recommended)
  2  Always on
  3  Specific apps (uses cpulimit.apps)
  4  Disable frequency override and restore
  5  Apply cloud policy blocklist
  0  Exit (no changes)' '  1  Только игры (рекомендуется)
  2  Всегда включено
  3  Выбранные приложения (cpulimit.apps)
  4  Отключить снятие лимита и восстановить
  5  Применить список блокировки облачных политик
  0  Выход (без изменений)')"
# 管理器的「运行」窗口不能输入：stdin 不是终端，甚至可能是管理器自己的命令管道，
# 读它会卡住或吃掉下一条命令。所以只在 stdin 是终端时才读输入；
# 用管道喂入（脚本/自动化）要显式加 --menu。
if [ "${1:-}" != "--menu" ] && [ ! -t 0 ]; then
  echo
  echo "$(action_text "当前窗口不能输入，未做修改。要在终端里执行菜单：" "Input unavailable in this window; no changes made. Run the menu in a terminal:" "В этом окне ввод недоступен, изменений нет. Запустите меню в терминале:")"
  echo "  su -c 'sh $MODDIR/action.sh'"
  exit 0
fi
printf '%s' "$(action_text '请输入数字：' 'Enter a number: ' 'Введите число: ')"
if ! read -r choice; then
  echo
  echo "$(action_text "未读到输入，未做修改。" "No input received; no changes made." "Ввод не получен; изменений нет.")"
  exit 2
fi

case "$choice" in
  1|2|3)
    [ "$choice" = 1 ] && new_mode=game
    [ "$choice" = 2 ] && new_mode=global
    [ "$choice" = 3 ] && new_mode=apps
    [ -f "$CPU" ] && [ -f "$CONF" ] || { echo "$(action_text "温控性能文件缺失，未做修改。" "CPU override files missing; no changes made." "Файлы управления CPU отсутствуют; изменений нет.")"; exit 1; }
    if [ "$new_mode" = apps ] && { [ ! -f "$MODDIR/cpulimit.apps" ] || ! grep -q '[^[:space:]]' "$MODDIR/cpulimit.apps"; }; then
      echo "$(action_text "cpulimit.apps 为空，请先在文件里每行写一个包名。" "cpulimit.apps is empty; enter one package name per line first." "Файл cpulimit.apps пуст; сначала укажите по одному имени пакета в строке.")"
      exit 1
    fi
    if sh "$CPU" status 2>/dev/null | grep -q '^UNSUPPORTED=1$'; then
      echo "$(action_text "本机不支持温控性能，未做修改。" "CPU override unsupported on this device; no changes made." "Управление частотой CPU не поддерживается; изменений нет.")"
      exit 1
    fi
    tmp="$CONF.action.tmp"
    sed -e 's/^ENABLE=.*/ENABLE=1/' -e "s/^MODE=.*/MODE=$new_mode/" "$CONF" >"$tmp" || exit 1
    grep -q '^ENABLE=' "$tmp" || printf '%s\n' 'ENABLE=1' >>"$tmp"
    grep -q '^MODE=' "$tmp" || printf '%s\n' "MODE=$new_mode" >>"$tmp"
    mv -f "$tmp" "$CONF" && sh "$CPU" apply
    exit $? ;;
  4)
    [ -f "$CPU" ] || { echo "$(action_text "温控性能脚本缺失，未做修改。" "CPU override script missing; no changes made." "Скрипт управления CPU отсутствует; изменений нет.")"; exit 1; }
    sh "$CPU" stop
    exit $? ;;
  5) echo "$(action_text "继续应用云控拦截清单。" "Proceeding to apply cloud policy blocklist." "Применение списка блокировки облачных политик.")" ;;
  0) echo "$(action_text "已退出，未做修改。" "Exited without changes." "Выход без изменений.")"; exit 0 ;;
  *) echo "$(action_text "无效输入：$choice，未做修改。" "Invalid input: $choice; no changes made." "Неверный ввод: $choice; изменений нет.")"; exit 1 ;;
esac

echo "$(action_text "=== ColorOS 温控与云控 ===" "=== ColorOS Thermal & Cloud Control ===" "=== ColorOS: термоконтроль и облачные политики ===")"
echo "$(action_text "清单：$LIST" "Blocklist: $LIST" "Список блокировки: $LIST")"
echo

if [ ! -f "$LIST" ]; then
  echo "$(action_text "错误：找不到清单文件" "Error: blocklist file not found" "Ошибка: файл списка не найден")"
  exit 1
fi

INSTALLED=$(pm list packages --user 0 2>/dev/null)
DISABLED=$(pm list packages -d --user 0 2>/dev/null)

changed=0
skipped=0
missing=0

while IFS= read -r raw || [ -n "$raw" ]; do
  line=${raw%%#*}
  entry=$(printf '%s' "$line" | tr -d ' \t\r\n')
  [ -n "$entry" ] || continue

  # 清单行支持两种形式：
  #   com.example.pkg                    -> 禁用整个包
  #   com.example.pkg/com.example.Class  -> 只禁用该组件
  case "$entry" in
    */*) pkg=${entry%%/*} ;;
    *)   pkg=$entry ;;
  esac

  case "$INSTALLED" in
    *"package:$pkg"*)
      ;;
    *)
      printf "$(action_text '  %-30s 未安装\n' '  %-30s Not installed\n' '  %-30s Не установлено\n')" "$entry"
      missing=$((missing + 1))
      continue
      ;;
  esac

  # 组件级：包保持启用，只关这一个组件。
  # disable-user 对组件无效（返回 default 且不写入），必须用 disable。
  if [ "$pkg" != "$entry" ]; then
    if pm disable --user 0 "$entry" </dev/null >/dev/null 2>&1; then
      printf "$(action_text '  %-30s -> 已禁用组件\n' '  %-30s -> Component disabled\n' '  %-30s -> Компонент отключён\n')" "${entry#*/}"
      changed=$((changed + 1))
    else
      printf "$(action_text '  %-30s -> 组件禁用失败\n' '  %-30s -> Component disable failed\n' '  %-30s -> Ошибка отключения компонента\n')" "${entry#*/}"
    fi
    continue
  fi

  case "$DISABLED" in
    *"package:$pkg"*)
      printf "$(action_text '  %-30s 已拦截\n' '  %-30s Already blocked\n' '  %-30s Уже заблокировано\n')" "$pkg"
      skipped=$((skipped + 1))
      continue
      ;;
  esac

  # </dev/null：pm 会继承本循环的 stdin（清单文件），
  # 不重定向会导致 binder 调用报 "Failed transaction"。
  if pm disable-user --user 0 "$pkg" </dev/null >/dev/null 2>&1; then
    printf "$(action_text '  %-30s -> 已禁用\n' '  %-30s -> Disabled\n' '  %-30s -> Отключено\n')" "$pkg"
    changed=$((changed + 1))
  else
    printf "$(action_text '  %-30s -> 失败\n' '  %-30s -> Failed\n' '  %-30s -> Ошибка\n')" "$pkg"
  fi
done <"$LIST"

echo
echo "$(action_text "本次新禁用：$changed | 原本已拦截：$skipped | 未安装：$missing" "Newly disabled: $changed | Already blocked: $skipped | Not installed: $missing" "Отключено: $changed | Уже заблокировано: $skipped | Не установлено: $missing")"
echo
echo "$(action_text "恢复某个包：pm enable <包名>" "Restore a package: pm enable <package>" "Восстановить пакет: pm enable <пакет>")"
echo "$(action_text "恢复某个组件：pm enable <包名/类名>" "Restore a component: pm enable <package/class>" "Восстановить компонент: pm enable <пакет/класс>")"

echo
if [ -f "$MODDIR/mem.sh" ]; then
  echo "$(action_text "=== 内存概览 ===" "=== Memory overview ===" "=== Обзор памяти ===")"
  sh "$MODDIR/mem.sh" overview | while IFS='=' read -r k v; do
    case "$k" in
      MEMAVAIL_MB) printf "$(action_text '  可用内存 : %s MB\n' '  Available memory : %s MB\n' '  Доступная память : %s MB\n')" "$v" ;;
      MEMFREE_MB)  printf "$(action_text '  空闲     : %s MB\n' '  Free     : %s MB\n' '  Свободно     : %s MB\n')" "$v" ;;
      ZRAM_MB)     printf "$(action_text '  zram 占用: %s MB\n' '  zram usage: %s MB\n' '  Занято zram: %s MB\n')" "$v" ;;
      PROCS)       printf "$(action_text '  进程数   : %s\n' '  Processes   : %s\n' '  Процессы   : %s\n')" "$v" ;;
      LOAD)        printf "$(action_text '  负载     : %s\n' '  Load     : %s\n' '  Нагрузка     : %s\n')" "$v" ;;
    esac
  done
  echo "$(action_text "  一键清理：sh $MODDIR/mem.sh clean" "  Clean background: sh $MODDIR/mem.sh clean" "  Очистка фона: sh $MODDIR/mem.sh clean")"
  echo
fi

echo
if [ -f "$MODDIR/cloudclean.sh" ]; then
  echo "$(action_text "=== 云控残留清理 ===" "=== Cloud policy cleanup ===" "=== Очистка облачных политик ===")"
  echo "$(action_text "查看残留：sh $MODDIR/cloudclean.sh status" "View remaining files: sh $MODDIR/cloudclean.sh status" "Просмотр остатков: sh $MODDIR/cloudclean.sh status")"
  echo "$(action_text "备份后清理（可完整回滚）：sh $MODDIR/cloudclean.sh clean" "Back up then clean (full rollback available): sh $MODDIR/cloudclean.sh clean" "Резервное копирование и очистка (доступен полный откат): sh $MODDIR/cloudclean.sh clean")"
  echo "$(action_text "回滚：sh $MODDIR/cloudclean.sh restore [快照名]" "Rollback: sh $MODDIR/cloudclean.sh restore [snapshot]" "Откат: sh $MODDIR/cloudclean.sh restore [снимок]")"
fi

echo
if [ -f "$MODDIR/cpulimit.sh" ]; then
  sh "$MODDIR/cpulimit.sh" status 2>/dev/null | head -12
  echo
  echo "$(action_text "开关：sh $MODDIR/cpulimit.sh {start|stop}   配置：$MODDIR/cpulimit.conf" "Toggle: sh $MODDIR/cpulimit.sh {start|stop}   Config: $MODDIR/cpulimit.conf" "Управление: sh $MODDIR/cpulimit.sh {start|stop}   Конфигурация: $MODDIR/cpulimit.conf")"
fi
