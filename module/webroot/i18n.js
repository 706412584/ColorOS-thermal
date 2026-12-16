// Shared WebUI labels for supported locales.
const I18N = {
  "zh": {
    "addScriptRule": "手动添加脚本规则",
    "alreadyLatest": "已是最新，无需改动",
    "appRecover": "应用恢复",
    "appRecoverDesc": "MDS 服务",
    "applied": "已生效",
    "appliedPartial": "已应用（有部分失败）",
    "apply": "应用",
    "applying": "应用中…",
    "applyingCpul": "正在应用 CPU 上限配置…",
    "applyingList": "正在应用拦截清单…",
    "appsCount": " 个应用",
    "asNeeded": "按需选择",
    "auto": "自动",
    "autoLimitLater": "以后自动限制这个脚本",
    "backupClean": "备份并清理",
    "beaconDesc": "近场/信标相关",
    "bgCache": " · 后台缓存",
    "blocked": "已拦截",
    "blockedCount": " 已拦截",
    "cancel": "取消",
    "cantOpenBrowser": "打不开浏览器，反馈地址已复制",
    "cantOpenFiles": "打不开文件管理。报告在：下载 / ",
    "cardsNote": "卡片/负一屏的云端配置下发；拦截后桌面与主题的组件卡片、流体云会不显示",
    "carrierOta": "运营商 OTA",
    "caution": "谨慎",
    "changelog": "更新日志",
    "cleanBg": "一键清理后台",
    "cleanConfirm": "将备份后清理云控残留文件。清理前会自动创建可回滚的快照，确定继续？",
    "cleaned": "已清理",
    "cleanedWithSnapshot": "已清理并保留快照",
    "cleaning": "清理中…",
    "cleaningBg": "正在清理后台…",
    "clearConfirm": "清空全部游戏记录？清空前会另存一份，可以点「恢复清空」找回。",
    "close": "关闭并还原",
    "cloud": "云控拦截",
    "cloudChannel": "云控通道",
    "cloudChannelDesc": "策略下发 IPC（v2），账号/联运不受影响",
    "cloudChannelV3": "云控通道 v3",
    "cloudChannelV3Desc": "新版策略下发 IPC（v3）",
    "cloudHint": "防止 OTA 覆盖 root",
    "cloudHint2": "拦截策略下发与数据上报",
    "cloudReport": "云控上报",
    "cloudReportDesc": "云控配置的回执与上报",
    "cloudService": "云服务",
    "cloudServiceDesc": "云同步/云备份入口",
    "cloudTelemetry": "云控与遥测",
    "cmdSlow": "命令执行较慢，请稍候…",
    "copiedColon": "已复制：",
    "copyRepo": "复制仓库地址",
    "cotaDesc": "COTA 运营商推送升级",
    "daemonNotRunning": "守护未运行",
    "dailyActive": "日常降顶中",
    "dailyConflict": "日常档位冲突（保持系统值）",
    "dailyLabel": "日常降顶：",
    "delete": "删除",
    "deleted": "已删除",
    "diagDesc": "遇到问题时生成报告，发给作者排查。只读，不改任何设置。",
    "diagReport": "诊断报告",
    "disabled": "已关闭",
    "dispDown": "防掉帧降频中",
    "dispGuardLabel": "防掉帧变暗：",
    "done": "完成",
    "exportDiag": "导出诊断报告",
    "extService": "系统扩展服务",
    "extServiceDesc": "ColorOS 扩展能力",
    "fail": "失败",
    "failColon": "失败：",
    "fallbackApps": " 个兜底应用）",
    "fgSys": " · 前台/系统",
    "followGlobal": "跟随全局",
    "frames": " 帧）",
    "fullAvg": " · 整局平均 ",
    "generatingDiag": "正在生成诊断报告…",
    "gpuActionLabel": "GPU 过热动作：",
    "gpuGuardLabel": "GPU 过热保护：",
    "gpuHotDown": "GPU 过热降频中",
    "grec": "游戏记录",
    "grecDesc": "每局帧率、1% Low、温度与耗电",
    "heatBudgetNote": "大核稳健档=游戏时大核只用第二高档，帧率几乎不掉、发热明显降低；GPU 过热保护=GPU 到触发温度就降大核；防掉帧变暗=机身到触发温度就整体降频。",
    "highRisk": "高风险",
    "idleScreen": " · 画面静止 ",
    "installed": "已安装 ",
    "items": " 项）",
    "keepUsb": "保持 USB 调试",
    "keepWifi": "保持无线调试",
    "latestSnapshot": "最近快照：",
    "launcherCards": "桌面卡片云配置",
    "limit": "限制",
    "limitCurHw": " 上限/实频/硬件",
    "limitLabel": "上限 ",
    "limitOnce": "只限这次",
    "lines": " 行）",
    "longestStreak": " · 最长连续 ",
    "mediaService": "常驻多媒体服务",
    "mediaServiceDesc": "PERSISTENT 服务，缩略图/多媒体",
    "memDesc": "内存总览、后台清理、占用明细",
    "memGoodNote": "内存状况良好。zram 是把不活跃内存压缩后的占用，不需要频繁清理。",
    "memory": "内存与占用",
    "noChange": "没有变化",
    "noChangeNeeded": "无需改动",
    "noRulesNote": "暂无规则。脚本运行时可在上方点「限制 → 以后自动限制这个脚本」。",
    "noScriptNote": "当前没有检测到脚本进程。",
    "noSnapshot": "尚无快照（清理时会自动创建）",
    "notEnabled": "未开启",
    "notFullFreq": "中核/大核未满频",
    "notInstalled": "未安装",
    "notSelected": "未选择",
    "off": "关",
    "olc": "OLC 服务",
    "olcDesc": "在线配置/日志相关",
    "oldMixed": "旧/混合口径",
    "open": "开启",
    "openedDownload": "已打开「下载」，长按报告选「发送」",
    "openid": "账号 OpenID",
    "openidDesc": "OPPO 账号体系依赖",
    "openingBrowser": "正在打开浏览器",
    "otaDesc": "更新客户端：检查、下载、提示升级",
    "otaHint": "拦截 OTA，防止 root 被覆盖",
    "other": "其他",
    "overheatProtected": "过热保护（已收回）",
    "owk": "OWK 服务",
    "owkDesc": "ColorOS 组件服务",
    "partialFail": "部分应用失败",
    "pathMustStart": "路径要以 / 开头",
    "pending": "待应用",
    "perf": "性能与工具",
    "perfActive": "性能策略生效",
    "perfNotActive": "性能模式未生效",
    "perfService": "性能服务",
    "perfServiceDesc": "性能与后台策略",
    "pkgsDisabled": " 个包 · 当前已禁用 ",
    "processed": "已处理",
    "processing": "处理中…",
    "procs1s": " 个进程（近 1 秒）",
    "procsCount": " 个进程",
    "pushAccount": "推送与账号",
    "pushConn": "推送连接服务",
    "pushConnDesc": "维持长连接；关掉后推送可能收不到",
    "pushData": "推送数据通道",
    "pushDataDesc": "MCS 推送的数据处理服务（影响消息推送）",
    "pushHint": "会影响微信等应用推送，谨慎勾选",
    "readFailed": "读取失败",
    "reading": "读取中…",
    "recording": "正在记录：",
    "repoDesc": "GitHub 开源地址。",
    "reset": "还原",
    "resetConfirm": "还原为默认推荐项（仅拦截 OTA / 云控 / 遥测）？",
    "restoreAll": "撤销模块全部改动",
    "restoreAllConfirm": "撤销模块全部改动：解除所有拦截、清空拦截清单、还原 CPU 上限。OTA 拦截也会解除。不删除任何数据、不需要重启。确定执行吗？",
    "restoreDesc": "解除所有拦截、清空拦截清单、还原 CPU 上限。账号登录异常、桌面卡片不显示时用。",
    "restored": "已还原",
    "restoring": "还原中…",
    "restoringLimit": "正在还原出厂上限…",
    "rollback": "回滚最近一次",
    "rollbackConfirm": "把云控残留文件回滚到最近一次快照？当前状态会先另存一份，可再次回退。",
    "rolledBack": "已回滚",
    "rollingBack": "回滚中…",
    "romDesc": "整包 ROM 更新服务",
    "romTelemetry": "ROM 遥测",
    "romTelemetryDesc": "系统级埋点与统计上报",
    "romUpdate": "ROM 更新",
    "rulesNote": "这些脚本每次启动都会被限制；删除规则会同时恢复已限制的进程",
    "sampleNormal": "样本质量正常",
    "sampleOk": " · 样本质量正常",
    "sampling": "采样中（约 1 秒）",
    "sauDesc": "云控下发新版本系统应用的通道",
    "sauHelper": "SAU 执行器",
    "sauHelperDesc": "配合 SAU 完成静默安装",
    "save": "保存并开启",
    "savedAndActive": "已保存并立即生效：",
    "savedRulesLabel": "已保存的自动限制规则（",
    "scriptNote": "root 启动的脚本或破解工具会绕过一键清理；高 CPU 常驻 = 发烫元凶，可直接停止或限制",
    "scriptPathPrompt": "输入要限制的脚本路径（文件或目录）",
    "scriptProcs": "脚本/工具进程（",
    "searchApps": "搜索应用名或包名…",
    "selectApps": "选择应用",
    "selectedLabel": "已选 ",
    "sensorFault": "温度传感器异常（已中立）",
    "sessions": " 局",
    "silentUpdate": "系统应用静默更新",
    "skinShell": "机身 / 外壳",
    "smartLabel": "智能调和：",
    "smartScheduler": "智能调度",
    "smartSchedulerDesc": "后台冻结、游戏加速",
    "standby": "待命 · 进入游戏后自动记录",
    "startRecord": "开启记录",
    "stop": "停止",
    "stopConfirm": "关闭并还原出厂 CPU 上限？",
    "stopConfirmPrefix": "停止 ",
    "stopRecord": "停止记录",
    "stopped": "已停止",
    "sysHint": "不建议关闭，可能引起卡顿或功能异常",
    "sysScheduler": "系统调度",
    "sysSchedulerDesc": "进程/资源调度，关掉易卡顿",
    "sysServices": "系统服务",
    "sysUpdate": "系统更新",
    "tas": "TAS 钱包",
    "tasDesc": "支付相关组件",
    "thermal": "温控性能",
    "thermalDesc": "解除出厂 CPU 上限，带温度保护",
    "thermalDown": " · 热保护降频 ",
    "threadAff": " · 线程 affinity ",
    "threadAffLabel": "线程 affinity：",
    "threadRuleNote": "线程规则：先用 cpulimit.sh observe [包名] 只读观测，再写数据目录 smartsched.rules；没有规则不会扫描或修改线程。",
    "title": "ColorOS 温控与云控",
    "tools": "工具",
    "toolsDesc": "诊断报告、USB/无线调试、撤销改动",
    "undoFailed": "撤销失败",
    "undoing": "正在撤销…",
    "unlimit": "解除限制",
    "unsupported": "本机不支持",
    "updated": "已更新 ",
    "usbKeepDesc": "关闭开发者模式后，模块自动把 USB 调试打开回来。",
    "wifiKeepDesc": "连上 Wi-Fi 时自动打开无线调试，电脑不插线也能 adb 连接。",
    "writingList": "写入清单…",
    "cleanRefresh": "重新读取"
  },
  "en": {
    "addScriptRule": "Manually add script rule",
    "alreadyLatest": "Already up to date, no changes needed",
    "appRecover": "App Recovery",
    "appRecoverDesc": "MDS service",
    "applied": "Applied",
    "appliedPartial": "Applied (with some failures)",
    "apply": "Apply",
    "applying": "Applying…",
    "applyingCpul": "Applying CPU limit config…",
    "applyingList": "Applying block list…",
    "appsCount": " apps",
    "asNeeded": "Select as needed",
    "auto": "Auto",
    "autoLimitLater": "Auto-limit this script later",
    "backupClean": "Back up and clean",
    "beaconDesc": "Near-field / beacon related",
    "bgCache": " · Background cache",
    "blocked": "Blocked",
    "blockedCount": " blocked",
    "cancel": "Cancel",
    "cantOpenBrowser": "Cannot open browser, feedback URL copied",
    "cantOpenFiles": "Cannot open file manager. Report is in: Downloads / ",
    "cardsNote": "Cloud configuration for cards / negative screen; after blocking, component cards and fluid cloud on the launcher and themes will not display",
    "carrierOta": "Carrier OTA",
    "caution": "Caution",
    "changelog": "Changelog",
    "cleanBg": "Clean background in one click",
    "cleanConfirm": "Will backup and then clean cloud control residues. A rollback snapshot will be created automatically. Continue?",
    "cleaned": "Cleaned",
    "cleanedWithSnapshot": "Cleaned and snapshot kept",
    "cleaning": "Cleaning…",
    "cleaningBg": "Cleaning background…",
    "clearConfirm": "Clear all game records? A copy will be saved before clearing, you can restore it later.",
    "close": "Disable & Restore",
    "cloud": "Cloud Control Block",
    "cloudChannel": "Cloud Control Channel",
    "cloudChannelDesc": "Policy delivery IPC (v2), account/games unaffected",
    "cloudChannelV3": "Cloud Control Channel v3",
    "cloudChannelV3Desc": "New policy delivery IPC (v3)",
    "cloudHint": "Protect root from OTA",
    "cloudHint2": "Block policy delivery and data reporting",
    "cloudReport": "Cloud Control Report",
    "cloudReportDesc": "Cloud control config receipt and reporting",
    "cloudService": "Cloud Service",
    "cloudServiceDesc": "Cloud sync / backup entry",
    "cloudTelemetry": "Cloud Control & Telemetry",
    "cmdSlow": "Command is slow, please wait…",
    "copiedColon": "Copied: ",
    "copyRepo": "Copy repository URL",
    "cotaDesc": "COTA carrier push upgrade",
    "daemonNotRunning": "Daemon not running",
    "dailyActive": "Daily cap reduction active",
    "dailyConflict": "Daily profile conflict (keeping system value)",
    "dailyLabel": "Daily cap reduction: ",
    "delete": "Delete",
    "deleted": "Deleted",
    "diagDesc": "Generate a report when you encounter issues and send it to the author. Read-only, does not change any settings.",
    "diagReport": "Diagnostic report",
    "disabled": "Disabled",
    "dispDown": "Anti-stutter downclocking",
    "dispGuardLabel": "Anti-stutter darkening: ",
    "done": "Done",
    "exportDiag": "Export diagnostic report",
    "extService": "System Extension Service",
    "extServiceDesc": "ColorOS extended capabilities",
    "fail": "Failed",
    "failColon": "Failed: ",
    "fallbackApps": " fallback apps)",
    "fgSys": " · Foreground/System",
    "followGlobal": "Follow global",
    "frames": " frames)",
    "fullAvg": " · Full average ",
    "generatingDiag": "Generating diagnostic report…",
    "gpuActionLabel": "GPU overheat action: ",
    "gpuGuardLabel": "GPU overheat protection: ",
    "gpuHotDown": "GPU overheat downclocking",
    "grec": "Game log",
    "grecDesc": "FPS, 1% Low, heat and battery drain",
    "heatBudgetNote": "Big core sweet spot = big cores use only the second-highest frequency during games, almost no FPS drop and noticeably less heat; GPU overheat protection = downclock big cores when GPU reaches trigger temperature; anti-stutter = overall downclock when body reaches trigger temperature.",
    "highRisk": "High risk",
    "idleScreen": " · Idle screen ",
    "installed": "Installed ",
    "items": " items)",
    "keepUsb": "Keep USB debugging",
    "keepWifi": "Keep wireless debugging",
    "latestSnapshot": "Latest snapshot: ",
    "launcherCards": "Launcher Cards Cloud Config",
    "limit": "Limit",
    "limitCurHw": " limit/current/hw",
    "limitLabel": "Limit ",
    "limitOnce": "Limit this time only",
    "lines": " lines)",
    "longestStreak": " · Longest streak ",
    "mediaService": "Persistent Media Service",
    "mediaServiceDesc": "PERSISTENT service, thumbnails/multimedia",
    "memDesc": "Memory overview, background cleanup, usage details",
    "memGoodNote": "Memory status is good. zram is the compressed usage of inactive memory and does not need frequent cleaning.",
    "memory": "Memory & Usage",
    "noChange": "No changes",
    "noChangeNeeded": "No changes needed",
    "noRulesNote": "No rules yet. When a script is running you can tap «Limit → Auto-limit this script later».",
    "noScriptNote": "No script processes detected currently.",
    "noSnapshot": "No snapshots yet (will be created automatically when cleaning)",
    "notEnabled": "Not enabled",
    "notFullFreq": "Mid/big cores not at full frequency",
    "notInstalled": "Not installed",
    "notSelected": "Not selected",
    "off": "Off",
    "olc": "OLC Service",
    "olcDesc": "Online config / logs",
    "oldMixed": "Old/mixed metric",
    "open": "Enable",
    "openedDownload": "Opened «Downloads», long-press the report and select «Send»",
    "openid": "Account OpenID",
    "openidDesc": "OPPO account system dependency",
    "openingBrowser": "Opening browser",
    "otaDesc": "Update client: check, download, prompt upgrade",
    "otaHint": "Block OTA to prevent root overwrite",
    "other": "Other",
    "overheatProtected": "Overheat protection (retracted)",
    "owk": "OWK Service",
    "owkDesc": "ColorOS component service",
    "partialFail": "Some apps failed",
    "pathMustStart": "Path must start with /",
    "pending": "Pending",
    "perf": "Performance & Tools",
    "perfActive": "Performance policy active",
    "perfNotActive": "Performance mode not active",
    "perfService": "Performance Service",
    "perfServiceDesc": "Performance and background policies",
    "pkgsDisabled": " packages · disabled: ",
    "processed": "Processed",
    "processing": "Processing…",
    "procs1s": " processes (last 1s)",
    "procsCount": " processes",
    "pushAccount": "Push & Account",
    "pushConn": "Push Connection Service",
    "pushConnDesc": "Maintains long connection; disabling may block push",
    "pushData": "Push Data Channel",
    "pushDataDesc": "MCS push data processing (affects notifications)",
    "pushHint": "Affects push notifications, select carefully",
    "readFailed": "Read failed",
    "reading": "Reading…",
    "recording": "Recording: ",
    "repoDesc": "GitHub open-source address.",
    "reset": "Reset",
    "resetConfirm": "Restore to default recommended items (block OTA / cloud control / telemetry only)?",
    "restoreAll": "Undo all module changes",
    "restoreAllConfirm": "Undo all module changes: remove all blocks, clear the block list, restore CPU limit. OTA blocking will also be removed. No data is deleted and no reboot is required. Confirm?",
    "restoreDesc": "Removes all blocks, clears the block list, and restores CPU limit. Use when account login fails or launcher cards do not appear.",
    "restored": "Restored",
    "restoring": "Restoring…",
    "restoringLimit": "Restoring factory limit…",
    "rollback": "Restore backup",
    "rollbackConfirm": "Roll back cloud control residues to the latest snapshot? Current state will be saved first and can be reverted again.",
    "rolledBack": "Rolled back",
    "rollingBack": "Rolling back…",
    "romDesc": "Full ROM update service",
    "romTelemetry": "ROM Telemetry",
    "romTelemetryDesc": "System-level telemetry and statistics",
    "romUpdate": "ROM Update",
    "rulesNote": "These scripts will be limited on every start; deleting a rule also restores processes limited by it",
    "sampleNormal": "Sample quality normal",
    "sampleOk": " · Sample quality normal",
    "sampling": "Sampling (about 1 second)",
    "sauDesc": "Channel for cloud control to push new versions of system apps",
    "sauHelper": "SAU Helper",
    "sauHelperDesc": "Works with SAU to complete silent installation",
    "save": "Save & Enable",
    "savedAndActive": "Saved and effective immediately: ",
    "savedRulesLabel": "Saved auto-limit rules (",
    "scriptNote": "Root-started scripts or tools bypass one-click cleanup; high CPU residency is a common cause of heating, can be stopped or limited directly",
    "scriptPathPrompt": "Enter the path of the script to limit (file or directory)",
    "scriptProcs": "Script/tool processes (",
    "searchApps": "Search app name or package…",
    "selectApps": "Select apps",
    "selectedLabel": "Selected: ",
    "sensorFault": "Temperature sensor fault (neutralized)",
    "sessions": "",
    "silentUpdate": "Silent System App Update",
    "skinShell": "Body / Shell",
    "smartLabel": "Smart balancing: ",
    "smartScheduler": "Smart Scheduler",
    "smartSchedulerDesc": "Background freeze, game boost",
    "standby": "Auto-record when a game starts",
    "startRecord": "Enable recording",
    "stop": "Stop",
    "stopConfirm": "Disable and restore factory CPU limit?",
    "stopConfirmPrefix": "Stop ",
    "stopRecord": "Disable recording",
    "stopped": "Stopped",
    "sysHint": "Not recommended to disable, may cause lag",
    "sysScheduler": "System Scheduler",
    "sysSchedulerDesc": "Process/resource scheduling, disabling causes lag",
    "sysServices": "System Services",
    "sysUpdate": "System Update",
    "tas": "TAS Wallet",
    "tasDesc": "Payment related components",
    "thermal": "Thermal Performance",
    "thermalDesc": "Remove factory CPU limit with temperature protection",
    "thermalDown": " · Thermal protection downclock ",
    "threadAff": " · Thread affinity ",
    "threadAffLabel": "Thread affinity: ",
    "threadRuleNote": "Thread rules: first use cpulimit.sh observe [package] for read-only observation, then write to smartsched.rules; without rules threads will not be scanned or modified.",
    "title": "ColorOS Thermal & Cloud Control",
    "tools": "Tools",
    "toolsDesc": "Diagnostic report, USB/wireless debugging, undo changes",
    "undoFailed": "Undo failed",
    "undoing": "Undoing…",
    "unlimit": "Remove limit",
    "unsupported": "Not supported on this device",
    "updated": "Updated ",
    "usbKeepDesc": "After disabling developer mode, the module automatically re-enables USB debugging.",
    "wifiKeepDesc": "Automatically enables wireless debugging when connected to Wi-Fi, allowing adb without a cable.",
    "writingList": "Writing list…",
    "cleanRefresh": "Refresh"
  },
  "ru": {
    "addScriptRule": "Вручную добавить правило скрипта",
    "alreadyLatest": "Уже актуально, изменения не требуются",
    "appRecover": "Восстановление приложений",
    "appRecoverDesc": "Служба MDS",
    "applied": "Применено",
    "appliedPartial": "Применено (с частичными ошибками)",
    "apply": "Применить",
    "applying": "Применение…",
    "applyingCpul": "Применение конфигурации лимита CPU…",
    "applyingList": "Применение списка блокировки…",
    "appsCount": " приложений",
    "asNeeded": "По необходимости",
    "auto": "Авто",
    "autoLimitLater": "Автоматически ограничивать этот скрипт позже",
    "backupClean": "Создать копию и очистить",
    "beaconDesc": "Ближнее поле / маяки",
    "bgCache": " · Фоновый кэш",
    "blocked": "Заблокировано",
    "blockedCount": " блок.",
    "cancel": "Отмена",
    "cantOpenBrowser": "Не удаётся открыть браузер, адрес обратной связи скопирован",
    "cantOpenFiles": "Не удаётся открыть файловый менеджер. Отчёт находится в: Загрузки / ",
    "cardsNote": "Облачная конфигурация карточек и экрана слева от рабочего стола. Блокировка может нарушить отображение карточек и Fluid Cloud.",
    "carrierOta": "OTA оператора",
    "caution": "Осторожно",
    "changelog": "Журнал изменений",
    "cleanBg": "Очистить фоновые процессы",
    "cleanConfirm": "Создать резервную копию и удалить устаревшие файлы облачных политик? Изменения можно будет отменить.",
    "cleaned": "Очищено",
    "cleanedWithSnapshot": "Очищено, снимок сохранён",
    "cleaning": "Очистка…",
    "cleaningBg": "Очистка фона…",
    "clearConfirm": "Очистить все записи игр? Перед очисткой будет сохранена копия, которую можно восстановить.",
    "close": "Выключить и восстановить",
    "cloud": "Облачные политики и OTA",
    "cloudChannel": "Канал облачного управления",
    "cloudChannelDesc": "Доставка политик IPC (v2), аккаунт и игры не затронуты",
    "cloudChannelV3": "Канал облачного управления v3",
    "cloudChannelV3Desc": "Новая доставка политик IPC (v3)",
    "cloudHint": "Защита root от OTA",
    "cloudHint2": "Блокировка политик и телеметрии",
    "cloudReport": "Отчёт облачного управления",
    "cloudReportDesc": "Подтверждение и отправка конфигурации облачного управления",
    "cloudService": "Облачный сервис",
    "cloudServiceDesc": "Вход в облачную синхронизацию / резервное копирование",
    "cloudTelemetry": "Облачные политики",
    "cmdSlow": "Команда выполняется медленно, подождите…",
    "copiedColon": "Скопировано: ",
    "copyRepo": "Копировать адрес репозитория",
    "cotaDesc": "COTA-обновление от оператора",
    "daemonNotRunning": "Демон не запущен",
    "dailyActive": "Действует лимит частот вне игр",
    "dailyConflict": "Конфликт профиля вне игр (сохранён системный лимит)",
    "dailyLabel": "Лимит частот вне игр: ",
    "delete": "Удалить",
    "deleted": "Удалено",
    "diagDesc": "Создаёт отчёт при возникновении проблем для отправки автору. Только чтение, настройки не изменяются.",
    "diagReport": "Диагностический отчёт",
    "disabled": "Отключено",
    "dispDown": "Снижение частот для защиты экрана",
    "dispGuardLabel": "Защита от просадок и затемнения: ",
    "done": "Готово",
    "exportDiag": "Экспортировать диагностический отчёт",
    "extService": "Служба расширения системы",
    "extServiceDesc": "Расширенные возможности ColorOS",
    "fail": "Ошибка",
    "failColon": "Ошибка: ",
    "fallbackApps": " резервных приложений)",
    "fgSys": " · Активное приложение / система",
    "followGlobal": "Общий порог",
    "frames": " кадров)",
    "fullAvg": " · Среднее за всю сессию ",
    "generatingDiag": "Генерация диагностического отчёта…",
    "gpuActionLabel": "Действие при перегреве GPU: ",
    "gpuGuardLabel": "Защита GPU от перегрева: ",
    "gpuHotDown": "Снижение частоты из-за перегрева GPU",
    "grec": "Журнал игр",
    "grecDesc": "FPS, 1% Low, нагрев и расход заряда",
    "heatBudgetNote": "Оптимальный режим больших ядер использует вторую по высоте частоту в играх. Защита GPU снижает частоты больших ядер при перегреве GPU; защита экрана снижает частоты всех ядер при достижении порога температуры корпуса.",
    "highRisk": "Высокий риск",
    "idleScreen": " · Неподвижный экран ",
    "installed": "Установлено ",
    "items": " элементов)",
    "keepUsb": "Сохранять USB-отладку",
    "keepWifi": "Сохранять беспроводную отладку",
    "latestSnapshot": "Последний снимок: ",
    "launcherCards": "Облачная конфигурация карточек рабочего стола",
    "limit": "Ограничить",
    "limitCurHw": " лимит/текущая/аппаратная",
    "limitLabel": "Лимит ",
    "limitOnce": "Ограничить только сейчас",
    "lines": " строк)",
    "longestStreak": " · Самая длинная серия ",
    "mediaService": "Постоянная медиаслужба",
    "mediaServiceDesc": "Постоянная служба, миниатюры/мультимедиа",
    "memDesc": "Память, нагрузка CPU, очистка фона",
    "memGoodNote": "Состояние памяти нормальное. zram хранит сжатые страницы памяти; частая очистка не нужна.",
    "memory": "Память и CPU",
    "noChange": "Нет изменений",
    "noChangeNeeded": "Изменения не требуются",
    "noRulesNote": "Правил пока нет. Когда скрипт работает, можно нажать «Ограничить → Автоматически ограничивать этот скрипт позже».",
    "noScriptNote": "Скриптовые процессы сейчас не обнаружены.",
    "noSnapshot": "Снимков пока нет (создадутся автоматически при очистке)",
    "notEnabled": "Не включено",
    "notFullFreq": "Средние/большие ядра ограничены",
    "notInstalled": "Не установлено",
    "notSelected": "Не выбрано",
    "off": "Выкл.",
    "olc": "Служба OLC",
    "olcDesc": "Онлайн-конфигурация / логи",
    "oldMixed": "Старая/смешанная метрика",
    "open": "Включить",
    "openedDownload": "Открыта папка «Загрузки», удерживайте отчёт и выберите «Отправить»",
    "openid": "OpenID аккаунта",
    "openidDesc": "Зависимость системы аккаунта OPPO",
    "openingBrowser": "Открытие браузера",
    "otaDesc": "Клиент обновления: проверка, загрузка, предложение обновления",
    "otaHint": "Блокировка OTA для сохранения root",
    "other": "Прочее",
    "overheatProtected": "Термозащита (лимит восстановлен)",
    "owk": "Служба OWK",
    "owkDesc": "Служба компонентов ColorOS",
    "partialFail": "Некоторые приложения не удалось обработать",
    "pathMustStart": "Путь должен начинаться с /",
    "pending": "Ожидает",
    "perf": "Производительность и инструменты",
    "perfActive": "Политика производительности активна",
    "perfNotActive": "Режим производительности не активен",
    "perfService": "Служба производительности",
    "perfServiceDesc": "Производительность и фоновые политики",
    "pkgsDisabled": " пакетов · отключено: ",
    "processed": "Обработано",
    "processing": "Обработка…",
    "procs1s": " процессов (за последнюю 1 с)",
    "procsCount": " процессов",
    "pushAccount": "Push и аккаунт",
    "pushConn": "Сервис подключения Push",
    "pushConnDesc": "Поддерживает долгое соединение; отключение может блокировать push",
    "pushData": "Канал данных Push",
    "pushDataDesc": "Обработка данных push MCS (влияет на уведомления)",
    "pushHint": "Может нарушить работу уведомлений",
    "readFailed": "Ошибка чтения",
    "reading": "Чтение…",
    "recording": "Запись: ",
    "repoDesc": "Адрес открытого репозитория на GitHub.",
    "reset": "Сбросить",
    "resetConfirm": "Восстановить рекомендуемые по умолчанию элементы (блокировать только OTA / облачное управление / телеметрию)?",
    "restoreAll": "Отменить все изменения модуля",
    "restoreAllConfirm": "Отменить все изменения модуля: снять все блокировки, очистить список блокировки, восстановить лимит CPU. Блокировка OTA также будет снята. Данные не удаляются, перезагрузка не требуется. Подтвердить?",
    "restoreDesc": "Снимает все блокировки, очищает список блокировки и восстанавливает лимит CPU. Используйте при проблемах со входом в аккаунт или если карточки рабочего стола не отображаются.",
    "restored": "Восстановлено",
    "restoring": "Восстановление…",
    "restoringLimit": "Восстановление заводского лимита…",
    "rollback": "Восстановить копию",
    "rollbackConfirm": "Восстановить облачные политики из последней резервной копии? Текущее состояние также будет сохранено.",
    "rolledBack": "Восстановлено",
    "rollingBack": "Откат…",
    "romDesc": "Служба полного обновления ROM",
    "romTelemetry": "Телеметрия ROM",
    "romTelemetryDesc": "Системная телеметрия и статистика",
    "romUpdate": "Обновление ROM",
    "rulesNote": "Эти скрипты будут ограничиваться при каждом запуске; удаление правила также восстанавливает процессы, ограниченные им",
    "sampleNormal": "Нормальное качество измерений",
    "sampleOk": " · Нормальное качество измерений",
    "sampling": "Сбор данных (около 1 секунды)",
    "sauDesc": "Канал для облачного управления по отправке новых версий системных приложений",
    "sauHelper": "Исполнитель SAU",
    "sauHelperDesc": "Работает вместе с SAU для выполнения тихой установки",
    "save": "Сохранить и включить",
    "savedAndActive": "Сохранено и сразу вступило в силу: ",
    "savedRulesLabel": "Сохранённые правила автоограничения (",
    "scriptNote": "Root-скрипты и инструменты не затрагиваются обычной очисткой фона. Постоянная нагрузка CPU может вызывать нагрев; такие процессы можно остановить или ограничить.",
    "scriptPathPrompt": "Введите путь скрипта для ограничения (файл или каталог)",
    "scriptProcs": "Процессы скриптов/инструментов (",
    "searchApps": "Поиск по имени или пакету…",
    "selectApps": "Выбрать приложения",
    "selectedLabel": "Выбрано: ",
    "sensorFault": "Ошибка термодатчика (лимит восстановлен)",
    "sessions": "",
    "silentUpdate": "Тихое обновление системных приложений",
    "skinShell": "Температура корпуса",
    "smartLabel": "Умная балансировка: ",
    "smartScheduler": "Умный планировщик",
    "smartSchedulerDesc": "Заморозка фона, ускорение игр",
    "standby": "Автозапись при запуске игры",
    "startRecord": "Включить запись",
    "stop": "Остановить",
    "stopConfirm": "Выключить и восстановить заводской лимит CPU?",
    "stopConfirmPrefix": "Остановить ",
    "stopRecord": "Выключить запись",
    "stopped": "Остановлено",
    "sysHint": "Отключение может вызвать сбои",
    "sysScheduler": "Системный планировщик",
    "sysSchedulerDesc": "Планирование процессов/ресурсов, отключение вызывает лаги",
    "sysServices": "Службы системы",
    "sysUpdate": "Обновления ОС",
    "tas": "Кошелёк TAS",
    "tasDesc": "Компоненты, связанные с оплатой",
    "thermal": "Термоконтроль",
    "thermalDesc": "Снятие лимита CPU с термозащитой",
    "thermalDown": " · Снижение частоты из-за теплозащиты ",
    "threadAff": " · Привязка потоков ",
    "threadAffLabel": "Привязка потоков: ",
    "threadRuleNote": "Правила потоков: сначала используйте cpulimit.sh observe [пакет] для наблюдения только для чтения, затем запишите в smartsched.rules; без правил потоки не будут сканироваться или изменяться.",
    "title": "ColorOS: термоконтроль",
    "tools": "Инструменты",
    "toolsDesc": "Диагностика, ADB и отмена изменений",
    "undoFailed": "Отмена не удалась",
    "undoing": "Отмена…",
    "unlimit": "Снять ограничение",
    "unsupported": "Не поддерживается на этом устройстве",
    "updated": "Обновлено ",
    "usbKeepDesc": "После отключения режима разработчика модуль автоматически снова включает USB-отладку.",
    "wifiKeepDesc": "Автоматически включает беспроводную отладку при подключении к Wi-Fi, позволяя adb без кабеля.",
    "writingList": "Запись списка…",
    "cleanRefresh": "Обновить"
  }
};

function detectLang() {
  const override = new URLSearchParams(location.search).get("lang");
  if (["zh", "en", "ru"].includes(override)) return override;
  const nav = (navigator.language || "en").toLowerCase();
  if (nav.startsWith("ru")) return "ru";
  if (nav.startsWith("zh")) return "zh";
  return "en";
}

let currentLang = detectLang();
try {
  const saved = localStorage.getItem("uiLang");
  if (!new URLSearchParams(location.search).has("lang") && ["zh", "en", "ru"].includes(saved)) currentLang = saved;
} catch (_) { /* storage may be unavailable in some WebViews */ }

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.zh[key] || key;
}

function applyLang() {
  document.documentElement.lang = currentLang;
  translatePanels();
  document.title = t("title");
  const h1 = document.querySelector("h1");
  if (h1) h1.textContent = t("title");
  const sel = document.getElementById("langSel");
  if (sel) {
    sel.value = currentLang;
    sel.setAttribute("aria-label", {zh: "语言", en: "Language", ru: "Язык"}[currentLang]);
  }

  // Update static sections
  const secs = document.querySelectorAll(".sec b");
  if (secs[0]) secs[0].textContent = t("perf");
  if (secs[1]) secs[1].textContent = t("cloud");
  const hint = document.querySelector(".sec span");
  if (hint) hint.textContent = t("cloudHint");

  // Update buttons
  const resetBtn = document.getElementById("reset");
  if (resetBtn) resetBtn.textContent = t("reset");
  const applyBtn = document.getElementById("apply");
  if (applyBtn) applyBtn.textContent = t("apply");

  // Loading text is already localized by translatePanels().
}

function setLang(lang) {
  if (!["zh", "en", "ru"].includes(lang)) return;
  currentLang = lang;
  try { localStorage.setItem("uiLang", lang); } catch (_) { /* URL still preserves the selection */ }
  const next = new URL(location.href);
  next.searchParams.set("lang", lang);
  location.replace(next.href);
}

// Explicit presentation strings; never use these to parse shell output.
const UI_TEXT = {
  "<span class=\"cmore\">查看 ›</span>": [
    "<span class=\"cmore\">View ›</span>",
    "<span class=\"cmore\">Открыть ›</span>"
  ],
  "<span class=\"ctitle\">关于我们</span>": [
    "<span class=\"ctitle\">About</span>",
    "<span class=\"ctitle\">О модуле</span>"
  ],
  "<div class=\"cdesc\">全部本地运行，数据不出设备。</div>": [
    "<div class=\"cdesc\">Runs entirely locally; no data leaves the device.</div>",
    "<div class=\"cdesc\">Всё работает локально, данные не покидают устройство.</div>"
  ],
  "<div class=\"meta\"><span>酷安@谋事在人成事在天</span><span>纯本地</span>": [
    "<div class=\"meta\"><span>Coolapk @谋事在人成事在天</span><span>Local only</span>",
    "<div class=\"meta\"><span>Coolapk @谋事在人成事在天</span><span>Только локально</span>"
  ],
  "<span id=\"aboutChangelog\" style=\"cursor:pointer;color:var(--accent);font-weight:600\">更新日志 ›</span>": [
    "<span id=\"aboutChangelog\" style=\"cursor:pointer;color:var(--accent);font-weight:600\">Changelog ›</span>",
    "<span id=\"aboutChangelog\" style=\"cursor:pointer;color:var(--accent);font-weight:600\">История изменений ›</span>"
  ],
  "<div><div class=\"ql\">QQ / 微信</div><div class=\"qv\">706412584</div></div>": [
    "<div><div class=\"ql\">QQ / WeChat</div><div class=\"qv\">706412584</div></div>",
    "<div><div class=\"ql\">QQ / WeChat</div><div class=\"qv\">706412584</div></div>"
  ],
  "<span class=\"qcopy\">复制</span>": [
    "<span class=\"qcopy\">Copy</span>",
    "<span class=\"qcopy\">Копировать</span>"
  ],
  "已复制 QQ：": [
    "Copied QQ: ",
    "QQ скопирован: "
  ],
  "复制失败，请手动记录：": [
    "Copy failed. Write down: ",
    "Не удалось скопировать. Запишите: "
  ],
  "已开启": [
    "Enabled",
    "Включено"
  ],
  "已开启 · 等待 Wi-Fi": [
    "Enabled · waiting for Wi-Fi",
    "Включено · ожидание Wi-Fi"
  ],
  "已用 ": [
    "Elapsed: ",
    "Прошло: "
  ],
  " 秒": [
    " s",
    " с"
  ],
  "生成失败或超时": [
    "Generation failed or timed out",
    "Ошибка или превышено время ожидания"
  ],
  "已生成": [
    "Generated",
    "Создано"
  ],
  "开启后，即使关闭开发者模式，模块也会保持 USB 调试打开（每 15 秒检查一次）。\n\n": [
    "The module will keep USB debugging enabled even if Developer options are disabled (checked every 15 seconds).\n\n",
    "Модуль будет поддерживать USB-отладку включённой даже при отключённых параметрах разработчика (проверка каждые 15 секунд).\n\n"
  ],
  "注意：开发者模式关着时，设置里看不到 USB 调试开关，「撤销 USB 调试授权」的入口也会隐藏。\n": [
    "Note: when Developer options are off, the USB debugging switch and the revoke authorizations option are hidden.\n",
    "Внимание: при отключённых параметрах разработчика переключатель USB-отладки и сброс разрешений скрыты.\n"
  ],
  "临时 root：重启后要等重新获取 root、模块启动后才会生效。\n\n确定开启吗？": [
    "With temporary root, this takes effect only after root is regained and the module starts after reboot.\n\nEnable?",
    "При временном root функция заработает после повторного получения root и запуска модуля после перезагрузки.\n\nВключить?"
  ],
  "开启后，只要手机连着 Wi-Fi，模块就保持无线调试打开（每 15 秒检查一次）。\n\n": [
    "The module will keep wireless debugging enabled while connected to Wi-Fi (checked every 15 seconds).\n\n",
    "Модуль будет поддерживать беспроводную отладку включённой при подключении к Wi-Fi (проверка каждые 15 секунд).\n\n"
  ],
  "· 同一局域网里的电脑可以连接，但第一次要在手机「开发者选项 → 无线调试 → 使用配对码配对」配对，没配对过的电脑连不上。\n": [
    "· Computers on the same network can connect after pairing in Developer options → Wireless debugging → Pair with pairing code. Unpaired computers cannot connect.\n",
    "· Компьютеры в той же сети могут подключаться после сопряжения в параметрах разработчика → Беспроводная отладка → Сопряжение по коду. Без сопряжения подключение невозможно.\n"
  ],
  "· 没连 Wi-Fi 时系统不允许打开，模块不会替你打开 Wi-Fi。\n": [
    "· The system requires Wi-Fi; the module will not turn Wi-Fi on for you.\n",
    "· Система требует Wi-Fi; модуль не включает Wi-Fi самостоятельно.\n"
  ],
  "· 每次打开端口都会变，这里会显示当前的 IP:端口。\n": [
    "· The port changes each time; the current IP:port is shown here.\n",
    "· Порт меняется при каждом включении; здесь отображается текущий IP:порт.\n"
  ],
  "· 公共 Wi-Fi 下不建议开。\n\n确定开启吗？": [
    "· Not recommended on public Wi-Fi.\n\nEnable?",
    "· Не рекомендуется в публичных сетях Wi-Fi.\n\nВключить?"
  ],
  "已撤销（启用 ": [
    "Reverted (enabled ",
    "Отменено (включено "
  ],
  "<div class=\"desc\">已保存到 <b>": [
    "<div class=\"desc\">Saved to <b>",
    "<div class=\"desc\">Сохранено в <b>"
  ],
  " 行，": [
    " lines, ",
    " строк, "
  ],
  "只含设备型号、系统版本、模块配置和日志，不含账号、手机号、IMEI、应用列表。</div>": [
    "Contains only device model, OS version, module configuration and logs; no accounts, phone numbers, IMEI or app lists.</div>",
    "Только модель устройства, версия ОС, конфигурация модуля и журналы; без аккаунтов, номеров телефонов, IMEI и списка приложений.</div>"
  ],
  "<button class=\"primary\" id=\"diagOpen\" style=\"padding:9px 12px\">在文件管理中打开</button>": [
    "<button class=\"primary\" id=\"diagOpen\" style=\"padding:9px 12px\">Open in file manager</button>",
    "<button class=\"primary\" id=\"diagOpen\" style=\"padding:9px 12px\">Открыть в файловом менеджере</button>"
  ],
  "<button id=\"diagCopy\" style=\"padding:9px 12px\">复制报告</button>": [
    "<button id=\"diagCopy\" style=\"padding:9px 12px\">Copy report</button>",
    "<button id=\"diagCopy\" style=\"padding:9px 12px\">Копировать отчёт</button>"
  ],
  "<button id=\"diagIssue\" style=\"padding:9px 12px\">去 Gitee 反馈</button>": [
    "<button id=\"diagIssue\" style=\"padding:9px 12px\">Report on Gitee</button>",
    "<button id=\"diagIssue\" style=\"padding:9px 12px\">Сообщить на Gitee</button>"
  ],
  "<div class=\"desc\">发给作者（QQ 706412584）：点「在文件管理中打开」，在「下载」里长按 <b>": [
    "<div class=\"desc\">To send to the author (QQ 706412584), open the file manager and long-press in Downloads: <b>",
    "<div class=\"desc\">Чтобы отправить автору (QQ 706412584), откройте файловый менеджер и удерживайте файл в «Загрузках»: <b>"
  ],
  "选「发送」→ QQ 或微信。也可以「复制报告」，直接粘贴进聊天框。</div>": [
    "Choose Share → QQ or WeChat. You can also copy the report and paste it into a chat.</div>",
    "Выберите «Поделиться» → QQ или WeChat. Можно также скопировать отчёт и вставить в чат.</div>"
  ],
  "已复制报告（": [
    "Report copied (",
    "Отчёт скопирован ("
  ],
  "复制失败：请用「在文件管理中打开」发送文件": [
    "Copy failed: open the file manager to share the file.",
    "Не удалось скопировать: откройте файловый менеджер и отправьте файл."
  ],
  "（文件名已复制，可搜索）": [
    " (filename copied for search)",
    " (имя файла скопировано)"
  ],
  "（地址也已复制）": [
    " (URL also copied)",
    " (адрес также скопирован)"
  ],
  "<div class=\"empty\">读取中…</div>": [
    "<div class=\"empty\">Reading…</div>",
    "<div class=\"empty\">Чтение…</div>"
  ],
  "<div class=\"empty\">暂无更新日志</div>": [
    "<div class=\"empty\">No changelog available</div>",
    "<div class=\"empty\">История изменений отсутствует</div>"
  ],
  "<span class=\"tri\">▼</span> 展开全部</div>": [
    "<span class=\"tri\">▼</span> Expand all</div>",
    "<span class=\"tri\">▼</span> Развернуть</div>"
  ],
  "<span class=\"tri\">▼</span> 展开全部": [
    "<span class=\"tri\">▼</span> Expand all",
    "<span class=\"tri\">▼</span> Развернуть"
  ],
  "<span class=\"tri\">▲</span> 收起": [
    "<span class=\"tri\">▲</span> Collapse",
    "<span class=\"tri\">▲</span> Свернуть"
  ],
  "被压制": [
    "Capped",
    "Ограничено"
  ],
  "满频": [
    "Full frequency",
    "Полная частота"
  ],
  "待命": [
    "Standby",
    "Ожидание"
  ],
  "可用 ": [
    "Available ",
    "Доступно "
  ],
  "记录中…": [
    "Recording…",
    "Запись…"
  ],
  " 局": [
    " sessions",
    " сессий"
  ],
  "正在读取应用列表…": [
    "Loading apps…",
    "Загрузка приложений…"
  ],
  "<div class=\"mini\" style=\"border:none\">勾选需要满频的应用（可多选）。「指定应用」模式只认勾选的应用；「仅游戏」模式下它作兜底——系统认不出游戏时，勾选的应用在前台也会满频。</div>": [
    "<div class=\"mini\" style=\"border:none\">Select apps that need full frequency. Specific apps mode uses only these apps; Games only mode also uses them as a fallback when a game is not recognized.</div>",
    "<div class=\"mini\" style=\"border:none\">Выберите приложения, которым нужна полная частота. В режиме выбранных приложений учитываются только они; в режиме игр они также используются, если система не распознаёт игру.</div>"
  ],
  "<div class=\"empty\">没有匹配的应用</div>": [
    "<div class=\"empty\">No matching apps</div>",
    "<div class=\"empty\">Нет подходящих приложений</div>"
  ],
  "<button class=\"primary\" id=\"appPickSave\" style=\"padding:9px 12px\">保存选择</button>": [
    "<button class=\"primary\" id=\"appPickSave\" style=\"padding:9px 12px\">Save selection</button>",
    "<button class=\"primary\" id=\"appPickSave\" style=\"padding:9px 12px\">Сохранить выбор</button>"
  ],
  "<span style=\"align-self:center\" id=\"appPickCount\">已选 ": [
    "<span style=\"align-self:center\" id=\"appPickCount\">Selected: ",
    "<span style=\"align-self:center\" id=\"appPickCount\">Выбрано: "
  ],
  " 个": [
    " apps",
    " шт."
  ],
  " 项": [
    " items",
    " элементов"
  ],
  "写入清单失败": [
    "Failed to write the blocklist",
    "Не удалось записать список блокировки"
  ],
  "更新 ": [
    "Updating ",
    "Обновление: "
  ],
  " 个应用…": [
    " apps…",
    " приложений…"
  ],
  "已应用（更新 ": [
    "Applied (updated ",
    "Применено (обновлено "
  ],
  "zram 占用偏高（": [
    "High zram usage (",
    "Высокая загрузка zram ("
  ],
  "MB），说明后台被换出得较多，可清理一次。": [
    " MB); many background pages have been swapped out. Consider cleaning.",
    " МБ); много фоновых страниц вытеснено. Можно выполнить очистку."
  ],
  "<div class=\"empty\">暂无数据</div>": [
    "<div class=\"empty\">No data</div>",
    "<div class=\"empty\">Нет данных</div>"
  ],
  "近 1 秒采样": [
    "Sampled over the last second",
    "Замер за последнюю секунду"
  ],
  "系统/前台进程，不建议停止": [
    "System/foreground process; stopping is not recommended",
    "Системный или активный процесс; останавливать не рекомендуется"
  ],
  "？\n\n系统随后可能自动重新拉起它——这是正常行为。": [
    "?\n\nThe system may restart it automatically; this is normal.",
    "?\n\nСистема может автоматически перезапустить его — это нормально."
  ],
  "已停止 ": [
    "Stopped ",
    "Остановлен: "
  ],
  "）· 系统后台管理不到": [
    ") · outside system background management",
    ") · вне системного управления фоном"
  ],
  " · 脚本进程</div>": [
    " · script process</div>",
    " · процесс скрипта</div>"
  ],
  "已限制": [
    "Limited",
    "Ограничено"
  ],
  "以后这个脚本每次启动都会自动限制？\n\n": [
    "Automatically limit this script every time it starts?\n\n",
    "Автоматически ограничивать этот скрипт при каждом запуске?\n\n"
  ],
  "\n\n方式：只跑小核 + 最低 CPU 优先级，不会杀进程。": [
    "\n\nMethod: little cores only and lowest CPU priority. The process is not killed.",
    "\n\nСпособ: только малые ядра и минимальный приоритет CPU. Процесс не завершается."
  ],
  "已自动限制：": [
    "Automatic limit set: ",
    "Автоограничение: "
  ],
  "已保存规则": [
    "Rule saved",
    "Правило сохранено"
  ],
  "停止脚本进程 PID ": [
    "Stop script process PID ",
    "Остановить процесс скрипта PID "
  ],
  "<div class=\"ps\">启动时自动限制</div>": [
    "<div class=\"ps\">Limit automatically on startup</div>",
    "<div class=\"ps\">Автоограничение при запуске</div>"
  ],
  "删除这条自动限制规则？\n\n": [
    "Delete this automatic limit rule?\n\n",
    "Удалить правило автоограничения?\n\n"
  ],
  "\n\n删除后会恢复这条规则已限制的进程，此后启动的进程不再受限。": [
    "\n\nProcesses limited by this rule will be restored. Future starts will no longer be limited.",
    "\n\nОграничения уже запущенных процессов будут сняты. Новые запуски больше не будут ограничиваться."
  ],
  "回收缓存进程…": [
    "Reclaiming cached processes…",
    "Освобождение кэшированных процессов…"
  ],
  "刷新数据…": [
    "Refreshing data…",
    "Обновление данных…"
  ],
  "已清理后台": [
    "Background cleaned",
    "Фон очищен"
  ],
  "开": [
    "On",
    "Вкл."
  ],
  "关": [
    "Off",
    "Выкл."
  ],
  "待保存": [
    "Unsaved",
    "Не сохранено"
  ],
  "大核：": [
    "Big cores: ",
    "Большие ядра: "
  ],
  "稳健档": [
    "Balanced",
    "Сбалансировано"
  ],
  "整体降频": [
    "Reduce all frequencies",
    "Снизить все частоты"
  ],
  "实验 · 待应用": [
    "Experimental · pending",
    "Эксперимент · ожидает применения"
  ],
  "实验 · 待保存": [
    "Experimental · unsaved",
    "Эксперимент · не сохранено"
  ],
  "实验 · 已开启": [
    "Experimental · enabled",
    "Эксперимент · включено"
  ],
  "实验 · 全关": [
    "Experimental · off",
    "Эксперимент · выключено"
  ],
  "指定机身": [
    "Specific skin zone",
    "Заданная зона корпуса"
  ],
  "簇": [
    "Cluster ",
    "Кластер "
  ],
  "% · 实频 ": [
    "% · actual frequency ",
    "% · фактическая частота "
  ],
  "保护温区 ": [
    "Protection zone: ",
    "Зона защиты: "
  ],
  "（CPU 结温）": [
    " (CPU junction)",
    " (температура кристалла CPU)"
  ],
  "温度达到阈值，性能/日常/线程改动均已撤销": [
    "Temperature threshold reached; performance, daily and thread changes reverted.",
    "Достигнут температурный порог; изменения производительности, повседневного режима и потоков отменены."
  ],
  "读不到可信温度，禁止解除频率限制": [
    "Reliable temperature unavailable; frequency limits cannot be removed.",
    "Достоверная температура недоступна; снятие ограничений частоты запрещено."
  ],
  "机身温度接近屏幕降档线（降刷新率/变暗），已整体降频加速降温": [
    "Skin temperature is near the display throttling threshold; all frequencies reduced to cool down.",
    "Температура корпуса близка к порогу снижения яркости/частоты экрана; частоты снижены для охлаждения."
  ],
  "GPU 温度过热，大核已降频；降温后自动恢复": [
    "GPU overheating; big-core frequency reduced until it cools down.",
    "Перегрев GPU; частота больших ядер снижена до охлаждения."
  ],
  "检测到外部服务改写，不再反复抢写": [
    "External service override detected; no repeated write attempts.",
    "Обнаружено вмешательство внешней службы; повторные попытки записи прекращены."
  ],
  "非游戏状态，正在限制 CPU 最高频率": [
    "Outside games; limiting maximum CPU frequency.",
    "Вне игры; ограничивается максимальная частота CPU."
  ],
  "频率设置未能生效，保持系统调度并自动重试": [
    "Frequency settings not applied; retaining system scheduling and retrying automatically.",
    "Настройки частоты не применились; используется системное планирование с автоповтором."
  ],
  "已解除钉频": [
    "Frequency pinning removed",
    "Фиксация частоты снята"
  ],
  "已满频": [
    "Full frequency",
    "Полная частота"
  ],
  "日常系统调度": [
    "Normal system scheduling",
    "Обычное системное планирование"
  ],
  "待命（条件未满足）": [
    "Standby (conditions not met)",
    "Ожидание (условия не выполнены)"
  ],
  "线程优化已生效": [
    "Thread optimization active",
    "Оптимизация потоков активна"
  ],
  "出厂大核上限 ": [
    "Factory big-core limit: ",
    "Заводской лимит больших ядер: "
  ],
  "最大簇 ": [
    "Largest cluster: ",
    "Старший кластер: "
  ],
  "前台游戏：": [
    "Foreground game: ",
    "Активная игра: "
  ],
  "无": [
    "None",
    "Нет"
  ],
  "游戏场景限频：": [
    "Game frequency limit: ",
    "Лимит частоты в игре: "
  ],
  "已解除": [
    "Removed",
    "Снят"
  ],
  "系统控制": [
    "System controlled",
    "Управляется системой"
  ],
  "中/大核未满：": [
    "Mid/big cores capped: ",
    "Средние/большие ядра ограничены: "
  ],
  "$1 组 $2": [
    "Cluster $1: $2",
    "Кластер $1: $2"
  ],
  "°C · 上限 ": [
    "°C · limit ",
    "°C · лимит "
  ],
  "MHz · 热档 ": [
    "MHz · thermal level ",
    "МГц · термоступень "
  ],
  "（厂商温控已压低）": [
    " (OEM thermal throttling)",
    " (ограничение заводским термоконтролем)"
  ],
  "仅游戏": [
    "Games only",
    "Только игры"
  ],
  "（含 ": [
    " (including ",
    " (включая "
  ],
  "指定应用 ": [
    "Specific apps: ",
    "Выбранные приложения: "
  ],
  "全局": [
    "Global",
    "Глобально"
  ],
  "配置已保存，但节点未完全生效：": [
    "Settings saved, but some nodes did not apply: ",
    "Настройки сохранены, но не все параметры применились: "
  ],
  "已保存，等待守护应用": [
    "Saved; waiting for daemon",
    "Сохранено; ожидание применения службой"
  ],
  "已应用（": [
    "Applied (",
    "Применено ("
  ],
  "配置已保存，实际状态请查看面板": [
    "Settings saved; check the panel for actual status.",
    "Настройки сохранены; фактическое состояние указано в панели."
  ],
  "已保存，待应用": [
    "Saved, pending",
    "Сохранено, ожидает применения"
  ],
  "配置已应用": [
    "Settings applied",
    "Настройки применены"
  ],
  "机身/外壳 ": [
    "Skin/body: ",
    "Корпус: "
  ],
  "（建议 ": [
    " (recommended ",
    " (рекомендуется "
  ],
  "CPU 结温 ": [
    "CPU junction: ",
    "Температура кристалла CPU: "
  ],
  "阈值高于出厂建议：\n  ": [
    "Threshold above factory recommendation:\n  ",
    "Порог выше заводской рекомендации:\n  "
  ],
  "\n\n放宽温控可能导致设备更热、功耗更高，长时间高负载有风险。\n\n确定吗？": [
    "\n\nRelaxing thermal limits may increase heat and power use. Sustained high load carries risks.\n\nContinue?",
    "\n\nОслабление термоконтроля повышает нагрев и энергопотребление. Длительная высокая нагрузка сопряжена с риском.\n\nПродолжить?"
  ],
  "请先「选择应用」": [
    "Select apps first.",
    "Сначала выберите приложения."
  ],
  "恢复失败": [
    "Restore failed",
    "Ошибка восстановления"
  ],
  "已停止，但恢复仍需重试：": [
    "Stopped, but restoration needs retrying: ",
    "Остановлено, но восстановление требует повтора: "
  ],
  "部分资源恢复失败，请查看状态": [
    "Some resources could not be restored; check status.",
    "Не все ресурсы восстановлены; проверьте состояние."
  ],
  "已还原模块持有的资源": [
    "Resources held by the module restored.",
    "Ресурсы модуля восстановлены."
  ],
  "温度/传感器异常": [
    "Temperature/sensor fault",
    "Ошибка температуры/датчика"
  ],
  "写入或冲突": [
    "Write failure or conflict",
    "Ошибка записи или конфликт"
  ],
  "充电": [
    "Charging",
    "Зарядка"
  ],
  "无帧率": [
    "No FPS data",
    "Нет данных FPS"
  ],
  "旧口径/混合来源": [
    "Legacy/mixed source",
    "Старый формат/смешанный источник"
  ],
  "控制器已失效": [
    "Controller inactive",
    "Контроллер не действует"
  ],
  "（A/B 需谨慎）": [
    " (interpret A/B cautiously)",
    " (сравнение A/B требует осторожности)"
  ],
  " 小时 ": [
    " h ",
    " ч "
  ],
  " 分": [
    " min",
    " мин"
  ],
  " 分 ": [
    " min ",
    " мин "
  ],
  "共 ": [
    "Total: ",
    "Всего: "
  ],
  "已开始 ": [
    "Started ",
    "Началось "
  ],
  "<div class=\"empty\">还没有记录，玩一局（超过 30 秒）再来看</div>": [
    "<div class=\"empty\">No records yet. Play a session longer than 30 seconds.</div>",
    "<div class=\"empty\">Записей пока нет. Сыграйте сессию дольше 30 секунд.</div>"
  ],
  "对局 ": [
    "Match ",
    "Матч "
  ],
  "整局": [
    "Full session",
    "Вся сессия"
  ],
  "（不计入）": [
    " (excluded)",
    " (не учитывается)"
  ],
  "旧版记录：含加载/结算等静止画面，帧率偏低": [
    "Legacy record: includes static loading/results screens, lowering FPS.",
    "Старая запись: включает статичные экраны загрузки и результатов, FPS занижен."
  ],
  "画面静止 ": [
    "Static screen: ",
    "Статичный экран: "
  ],
  "掉电 ": [
    "Battery used: ",
    "Расход заряда: "
  ],
  "充入 ": [
    "Battery gained: ",
    "Заряжено: "
  ],
  "（期间连着充电）": [
    " (charging during session)",
    " (во время сессии шла зарядка)"
  ],
  "无卡顿（全程 ≥ ": [
    "No stutter (always ≥ ",
    "Без просадок (всё время ≥ "
  ],
  "卡顿 ": [
    "Stutter: ",
    "Просадки: "
  ],
  "（占 ": [
    " (share: ",
    " (доля: "
  ],
  " 平均帧率</span></div>": [
    " average FPS</span></div>",
    " средний FPS</span></div>"
  ],
  "</b><span>最低</span></div>": [
    "</b><span>Min</span></div>",
    "</b><span>Мин.</span></div>"
  ],
  "</b><span>最高</span></div>": [
    "</b><span>Max</span></div>",
    "</b><span>Макс.</span></div>"
  ],
  "<div><div class=\"k\">大核 均 / 峰</div><div class=\"v\">": [
    "<div><div class=\"k\">Big cores avg / peak</div><div class=\"v\">",
    "<div><div class=\"k\">Большие ядра ср. / пик</div><div class=\"v\">"
  ],
  "<div><div class=\"k\">GPU 均 / 峰</div><div class=\"v\">": [
    "<div><div class=\"k\">GPU avg / peak</div><div class=\"v\">",
    "<div><div class=\"k\">GPU ср. / пик</div><div class=\"v\">"
  ],
  "<div><div class=\"k\">中核 均</div><div class=\"v\">": [
    "<div><div class=\"k\">Mid cores avg</div><div class=\"v\">",
    "<div><div class=\"k\">Средние ядра ср.</div><div class=\"v\">"
  ],
  "日常策略 ": [
    "Daily policy: ",
    "Повседневная политика: "
  ],
  "%（温度高时主动降频，防掉帧变暗）": [
    "% (active thermal downclocking to prevent stutter/dimming)",
    "% (снижение частот при нагреве против просадок/затемнения)"
  ],
  "（触及温控阈值）": [
    " (thermal threshold reached)",
    " (достигнут температурный порог)"
  ],
  "<button class=\"sbtn\" data-act=\"curve\">曲线</button>": [
    "<button class=\"sbtn\" data-act=\"curve\">Chart</button>",
    "<button class=\"sbtn\" data-act=\"curve\">График</button>"
  ],
  "<button class=\"sbtn\" data-act=\"temp\">温度阈值：": [
    "<button class=\"sbtn\" data-act=\"temp\">Temperature threshold: ",
    "<button class=\"sbtn\" data-act=\"temp\">Температурный порог: "
  ],
  "<div class=\"desc\">数据点太少，玩久一点再看</div>": [
    "<div class=\"desc\">Too few data points; play longer.</div>",
    "<div class=\"desc\">Недостаточно данных; сыграйте подольше.</div>"
  ],
  "<span><b style=\"color:var(--accent)\">━</b> 帧率（0~": [
    "<span><b style=\"color:var(--accent)\">━</b> FPS (0–",
    "<span><b style=\"color:var(--accent)\">━</b> FPS (0–"
  ],
  "<span><b style=\"color:var(--warn)\">┅</b> 机身 ": [
    "<span><b style=\"color:var(--warn)\">┅</b> Skin ",
    "<span><b style=\"color:var(--warn)\">┅</b> Корпус "
  ],
  "<span>约 ": [
    "<span>Approx. ",
    "<span>Около "
  ],
  " 分钟</span></div>": [
    " min</span></div>",
    " мин</span></div>"
  ],
  "<div class=\"desc\" style=\"margin-top:6px\">读取中…</div>": [
    "<div class=\"desc\" style=\"margin-top:6px\">Reading…</div>",
    "<div class=\"desc\" style=\"margin-top:6px\">Чтение…</div>"
  ],
  "<div class=\"desc\">没有曲线数据</div>": [
    "<div class=\"desc\">No chart data</div>",
    "<div class=\"desc\">Нет данных графика</div>"
  ],
  " 的温度阈值\n": [
    " temperature threshold\n",
    " — температурный порог\n"
  ],
  "当前保护温区是": [
    "Current protection zone: ",
    "Текущая зона защиты: "
  ],
  "CPU 结温": [
    "CPU junction",
    "Температура CPU"
  ],
  "机身/外壳": [
    "Body / shell",
    "Корпус"
  ],
  "，全局阈值 ": [
    "; global threshold: ",
    "; глобальный порог: "
  ],
  "填绝对值（": [
    "Enter an absolute value (",
    "Введите абсолютное значение ("
  ],
  "°C），留空 = 跟随全局": [
    "°C); leave blank to follow global",
    "°C); пустое поле — глобальный порог"
  ],
  "正在恢复为全局阈值…": [
    "Restoring global threshold…",
    "Восстановление глобального порога…"
  ],
  "请输入 ": [
    "Enter a number between ",
    "Введите число от "
  ],
  " 之间的数字": [
    " ",
    " "
  ],
  "阈值 ": [
    "Threshold ",
    "Порог "
  ],
  "°C 高于全局 ": [
    "°C exceeds global ",
    "°C выше глобального "
  ],
  "°C。\n放宽温控会更热、更耗电，长时间高负载有风险。\n\n确定吗？": [
    "°C.\nRelaxing thermal limits increases heat and power use; sustained high load carries risks.\n\nContinue?",
    "°C.\nОслабление термоконтроля повышает нагрев и энергопотребление; длительная высокая нагрузка сопряжена с риском.\n\nПродолжить?"
  ],
  "正在保存…": [
    "Saving…",
    "Сохранение…"
  ],
  "<div style=\"font-weight:600;color:var(--fg);margin-bottom:6px\">云控残留清理</div>": [
    "<div style=\"font-weight:600;color:var(--fg);margin-bottom:6px\">Cloud policy cleanup</div>",
    "<div style=\"font-weight:600;color:var(--fg);margin-bottom:6px\">Очистка остатков облачных политик</div>"
  ],
  "<div style=\"margin-bottom:8px\">清理云控在本地留下的旧策略文件。<b>清理前会自动备份</b>，可一键回滚；不碰账号/支付/游戏联运。</div>": [
    "<div style=\"margin-bottom:8px\">Remove stale local cloud policy files. <b>Automatically backed up before cleanup</b>; rollback is available. Accounts, payments and game services are untouched.</div>",
    "<div style=\"margin-bottom:8px\">Удаление старых локальных файлов облачных политик. <b>Перед очисткой создаётся резервная копия</b>; доступен откат. Аккаунты, платежи и игровые сервисы не затрагиваются.</div>"
  ],
  "<div id=\"cleanList\"><div class=\"empty\">点「重新读取」以查看残留</div></div>": [
    "<div id=\"cleanList\"><div class=\"empty\">Tap Reload to view remaining files.</div></div>",
    "<div id=\"cleanList\"><div class=\"empty\">Нажмите «Перечитать» для просмотра остатков.</div></div>"
  ],
  "<button class=\"primary\" id=\"cleanRun\" style=\"padding:8px 12px\">备份并清理</button>": [
    "<button class=\"primary\" id=\"cleanRun\" style=\"padding:8px 12px\">Back up and clean</button>",
    "<button class=\"primary\" id=\"cleanRun\" style=\"padding:8px 12px\">Резервное копирование и очистка</button>"
  ],
  "<button id=\"cleanRestore\" style=\"padding:8px 12px\">回滚最近一次</button>": [
    "<button id=\"cleanRestore\" style=\"padding:8px 12px\">Roll back latest cleanup</button>",
    "<button id=\"cleanRestore\" style=\"padding:8px 12px\">Отменить последнюю очистку</button>"
  ],
  "<button id=\"cleanRefresh\" style=\"padding:8px 12px\">重新读取</button></div>": [
    "<button id=\"cleanRefresh\" style=\"padding:8px 12px\">Reload</button></div>",
    "<button id=\"cleanRefresh\" style=\"padding:8px 12px\">Перечитать</button></div>"
  ],
  "（共 ": [
    " (total: ",
    " (всего: "
  ],
  " 个）": [
    " items)",
    " шт.)"
  ],
  "<div class=\"empty\">没有残留，无需清理。</div>": [
    "<div class=\"empty\">No remaining files; cleanup not needed.</div>",
    "<div class=\"empty\">Остатков нет; очистка не требуется.</div>"
  ],
  "正在备份并清理云控残留…": [
    "Backing up and cleaning cloud policy files…",
    "Резервное копирование и очистка облачных политик…"
  ],
  "备份 → 校验 → 停止宿主 → 删除": [
    "Backup → verify → stop host → delete",
    "Копирование → проверка → остановка службы → удаление"
  ],
  "已清理 ": [
    "Cleaned ",
    "Очищено: "
  ],
  "（失败 ": [
    " (failed: ",
    " (ошибок: "
  ],
  "清理未完成（详见日志）": [
    "Cleanup incomplete (see logs)",
    "Очистка не завершена (см. журнал)"
  ],
  "正在回滚云控残留…": [
    "Rolling back cloud policy cleanup…",
    "Откат очистки облачных политик…"
  ],
  "校验快照 → 停止宿主 → 还原": [
    "Verify snapshot → stop host → restore",
    "Проверка копии → остановка службы → восстановление"
  ],
  "已还原 ": [
    "Restored ",
    "Восстановлено: "
  ],
  "回滚未完成（详见日志）": [
    "Rollback incomplete (see logs)",
    "Откат не завершён (см. журнал)"
  ],
  "<div class=\"loading\">读取失败：": [
    "<div class=\"loading\">Read failed: ",
    "<div class=\"loading\">Ошибка чтения: "
  ],
  "GPU 型游戏预设已选（保存并开启后生效）": [
    "GPU-bound game preset selected (takes effect after saving and enabling).",
    "Профиль для игр с нагрузкой на GPU выбран (вступит в силу после сохранения и включения)."
  ],
  "正在关闭游戏记录…": [
    "Stopping game recording…",
    "Остановка записи игр…"
  ],
  "正在开启游戏记录…": [
    "Starting game recording…",
    "Запуск записи игр…"
  ],
  "正在清空…": [
    "Clearing…",
    "Очистка…"
  ],
  "正在恢复…": [
    "Restoring…",
    "Восстановление…"
  ],
  "ColorOS 温控与云控": [
    "ColorOS Thermal & Cloud Control",
    "ColorOS Термоконтроль и облачное управление"
  ],
  "中文": [
    "中文",
    "中文"
  ],
  "读取中…": [
    "Reading…",
    "Чтение…"
  ],
  "性能与工具": [
    "Performance & Tools",
    "Производительность и инструменты"
  ],
  "云控拦截": [
    "Cloud Control Block",
    "Блокировка облачного управления"
  ],
  "防止 OTA 覆盖 root": [
    "Prevent OTA from overwriting root",
    "Предотвратить перезапись root через OTA"
  ],
  "正在读取包状态…": [
    "Reading package status…",
    "Чтение состояния пакетов…"
  ],
  "解除出厂施加的 CPU 频率上限（大核被压到硬件上限的 58%）。写入立即生效，无需重启。\n      带有": [
    "Removes the factory CPU frequency limit (big cores capped at 58% of hardware maximum). Takes effect immediately, without reboot. Includes ",
    "Снимает заводской лимит частоты CPU (большие ядра ограничены 58% аппаратного максимума). Действует сразу, без перезагрузки. Предусмотрена "
  ],
  "温度保护": [
    "thermal protection",
    "температурная защита"
  ],
  "：超过阈值自动收回，降温后恢复。": [
    ": automatically restores the limit above the threshold and removes it again after cooling.",
    ": при превышении порога лимит автоматически возвращается, после охлаждения снова снимается."
  ],
  "当前上限": [
    "Current limit",
    "Текущий лимит"
  ],
  "机身 / 外壳": [
    "Body / Shell",
    "Корпус / Оболочка"
  ],
  "保护温区": [
    "Protection zone",
    "Зона защиты"
  ],
  "自动": [
    "Auto",
    "Авто"
  ],
  "自动挑选本机可用的温区：优先机身表面；没有就用": [
    "Selects an available thermal zone automatically: prioritizes the skin sensor, otherwise uses ",
    "Автоматически выбирает доступную термозону: сначала датчик корпуса, иначе "
  ],
  "（随负载真实上升，保护才有效），阈值自动切到下面的 CPU 结温档。选「指定机身表面」时若本机没有该温区，仍会退回自动。": [
    "(Protection is effective only when it rises with real load.) Threshold automatically switches to the CPU junction zone. Falls back to auto if the specified body zone is unavailable.",
    "(Защита эффективна только когда растёт с реальной нагрузкой.) Порог автоматически переключается на температуру CPU. Если зона корпуса недоступна, возвращается к авто."
  ],
  "自动(推荐)": [
    "Auto (recommended)",
    "Авто (рекомендуется)"
  ],
  "指定机身表面": [
    "Specified body surface",
    "Указанная поверхность корпуса"
  ],
  "收回阈值": [
    "Retract threshold",
    "Порог отката"
  ],
  "超过阈值自动收回上限，降到阈值 −3°C 后恢复。调高会更热、更烫手。两个阈值": [
    "Restores the frequency cap above the threshold and removes it again 3°C below it. Raising the threshold increases heat. The two thresholds ",
    "Возвращает ограничение частоты при превышении порога и снова снимает его на 3°C ниже. Повышение порога увеличивает нагрев. Два порога "
  ],
  "各管一档": [
    "control separate zones",
    "относятся к разным зонам"
  ],
  "，只按当前温区对应的那档生效。": [
    "; only the threshold for the active zone applies.",
    "; действует только порог текущей зоны."
  ],
  "保守 50°": [
    "Conservative 50°",
    "Консервативный 50°"
  ],
  "标准 55°(推荐)": [
    "Standard 55° (recommended)",
    "Стандартный 55° (рекомендуется)"
  ],
  "激进 60°": [
    "Aggressive 60°",
    "Агрессивный 60°"
  ],
  "生效范围": [
    "Scope",
    "Область действия"
  ],
  "全局常开": [
    "Always on",
    "Всегда включено"
  ],
  "仅游戏(推荐)": [
    "Games only (recommended)",
    "Только игры (рекомендуется)"
  ],
  "指定应用": [
    "Specified apps",
    "Указанные приложения"
  ],
  "「仅游戏」：系统识别到的游戏，或你在下面勾选的应用，在前台时满频；切到后台 15 秒后收回，每个游戏可在「游戏记录」里单独设温度阈值。「指定应用」：只认勾选的应用（不启用系统游戏识别）。系统认不出游戏时，把它勾进指定应用即可在「仅游戏」模式下兜底。": [
    "Games only: system-recognized games or selected apps run at full frequency in foreground; retracts after 15s in background. Each game can have its own threshold in Game Records. Specific apps: only selected apps (no system game detection).",
    "Только игры: системно распознанные игры или выбранные приложения работают на полной частоте на переднем плане; снижается через 15 секунд в фоне. Каждой игре можно задать свой порог в Записях игр. Указанные приложения: только выбранные (без системного распознавания)."
  ],
  "选择应用…": [
    "Select apps…",
    "Выбрать приложения…"
  ],
  "未选择": [
    "Not selected",
    "Не выбрано"
  ],
  "智能调和": [
    "Smart balancing",
    "Умное балансирование"
  ],
  "关闭": [
    "Off",
    "Выкл"
  ],
  "在「仅游戏」前台性能和日常系统调度之间自动切换。有适配档位时，日常可限制 CPU 最高频率；线程优化只使用你确认的规则，不会自动猜关键线程。": [
    "Automatically switches between foreground game performance and normal scheduling. Thread optimization only uses rules you have confirmed.",
    "Автоматически переключается между производительностью игры и обычным планированием. Оптимизация потоков использует только подтверждённые вами правила."
  ],
  "智能调和：关": [
    "Smart balancing: Off",
    "Умное балансирование: Выкл"
  ],
  "日常降顶：自动": [
    "Daily limit: Auto",
    "Дневной лимит: Авто"
  ],
  "线程 affinity：关": [
    "Thread affinity: off",
    "Привязка потоков: выкл."
  ],
  "线程规则：先用 cpulimit.sh observe [包名] 只读观测，再写数据目录 smartsched.rules；没有规则不会扫描或修改线程。": [
    "Thread rules: first use cpulimit.sh observe [package] for read-only observation, then write to smartsched.rules; without rules threads will not be scanned or modified.",
    "Правила потоков: сначала используйте cpulimit.sh observe [пакет] для наблюдения только для чтения, затем запишите в smartsched.rules; без правил потоки не будут сканироваться или изменяться."
  ],
  "游戏热预算": [
    "Game heat budget",
    "Тепловой бюджет игры"
  ],
  "游戏掉帧+变暗，多是整机过热后": [
    "Game stutter and dimming are often caused by overheating, when ",
    "Просадки FPS и затемнение часто вызваны перегревом, когда "
  ],
  "屏幕被系统强制降刷新率/降亮度": [
    "the system forces a lower display refresh rate or brightness",
    "система принудительно снижает частоту обновления или яркость экрана"
  ],
  "（触发温度各机型不同，和手感烫不烫没关系）。这里的思路是把大核的热降下来换屏幕不降档，不是继续加频率。按游戏类型点下面的预设就行。": [
    "(Trigger temperatures vary by device.) The idea is to reduce big-core heat so the screen does not drop refresh rate. Use the presets below based on game type.",
    "(Пороговые температуры различаются по устройствам.) Идея в том, чтобы снизить нагрев больших ядер, чтобы экран не сбрасывал частоту обновления. Используйте пресеты ниже по типу игры."
  ],
  "GPU 型游戏（推荐）": [
    "GPU-bound games (recommended)",
    "Игры на GPU (рекомендуется)"
  ],
  "关闭（CPU 型游戏）": [
    "Off (CPU-bound games)",
    "Выкл (игры на CPU)"
  ],
  "怎么选：": [
    "How to choose:",
    "Как выбрать:"
  ],
  "吃鸡、王者、CODM 这类射击/MOBA/多数手游是 GPU 型——帧率吃 GPU，大核降点频率不伤帧（实测吃鸡：掉帧窗口 -91%，1% Low 从 60 提到 84）。原神等开放世界、重计算游戏是 CPU 型——帧率吃大核频率，": [
    "Shooters such as PUBG Mobile, Honor of Kings and CODM, MOBAs and many mobile games are GPU-bound: modest big-core downclocking may not affect FPS (author's PUBG test: stutter windows −91%, 1% Low from 60 to 84). Open-world and compute-heavy games such as Genshin Impact are CPU-bound: ",
    "Шутеры, включая PUBG Mobile, Honor of Kings и CODM, MOBA и многие мобильные игры упираются в GPU: небольшое снижение частот больших ядер может не влиять на FPS (тест автора в PUBG: окна просадок −91%, 1% Low вырос с 60 до 84). Игры с открытым миром и сложными вычислениями, например Genshin Impact, упираются в CPU: "
  ],
  "降频会直接掉帧，选关闭": [
    "downclocking can reduce FPS; choose Off",
    "снижение частоты может уменьшить FPS; выберите «Выкл.»"
  ],
  "。拿不准就先关，用「游戏记录」对比几局再说。": [
    ". If unsure, disable it and compare sessions in Game Records.",
    ". Если сомневаетесь, отключите и сравните несколько сессий в журнале игр."
  ],
  "大核：满频": [
    "Big cores: Full",
    "Большие ядра: Полная"
  ],
  "GPU 过热保护：关": [
    "GPU overheat protection: Off",
    "Защита от перегрева GPU: Выкл"
  ],
  "防掉帧变暗：关": [
    "Anti-stutter dimming: Off",
    "Защита от просадок: Выкл"
  ],
  "GPU 过热动作：稳健档": [
    "GPU overheat action: balanced",
    "Действие при перегреве GPU: сбалансировано"
  ],
  "GPU 触发温度": [
    "GPU trigger temperature",
    "Порог температуры GPU"
  ],
  "防掉帧触发温度": [
    "Anti-stutter trigger temperature",
    "Порог защиты от просадок"
  ],
  "GPU 上限实验：关": [
    "GPU cap experiment: off",
    "Экспериментальный лимит GPU: выкл."
  ],
  "大核稳健档=游戏时大核只用第二高档（如 3187MHz→2726MHz），帧率几乎不掉、发热明显降低；GPU 过热保护=GPU 到触发温度就降大核；防掉帧变暗=机身到触发温度就整体降频，赶在屏幕被降刷新率/变暗之前降温；GPU 过热动作=触发时大核落稳健档，或「整体降频」（大中小核全部回到出厂上限，降温最快、性能降得也多）；GPU 上限=只降不升、不与温控抢写。收益需逐机实测。": [
    "Big core sweet spot = uses second-highest frequency during games, almost no FPS drop, less heat. GPU overheat protection = lowers big cores when GPU hits trigger. Anti-stutter = lowers all frequencies when body hits trigger. GPU overheat action = big cores drop to sweet spot or full factory limits. Results vary by device.",
    "Стабильный режим больших ядер = во время игр используется вторая по высоте частота, почти без потери FPS, меньше нагрева. Защита от перегрева GPU = снижает большие ядра при достижении порога. Анти-просадки = снижает все частоты при достижении порога корпуса. Результаты зависят от устройства."
  ],
  "开启": [
    "Enable",
    "Включить"
  ],
  "关闭并还原": [
    "Disable & Restore",
    "Выключить и восстановить"
  ],
  "刷新": [
    "Refresh",
    "Обновить"
  ],
  "可用内存": [
    "Available memory",
    "Доступная память"
  ],
  "空闲": [
    "Free",
    "Свободно"
  ],
  "zram 压缩占用": [
    "zram compressed",
    "zram сжатие"
  ],
  "进程数": [
    "Processes",
    "Процессов"
  ],
  "负载 / 活动进程": [
    "Load / active processes",
    "Нагрузка / активные процессы"
  ],
  "一键清理后台": [
    "Clean background in one click",
    "Очистить фон одним нажатием"
  ],
  "内存明细": [
    "Memory details",
    "Детали памяти"
  ],
  "CPU 明细": [
    "CPU details",
    "Детали CPU"
  ],
  "尚未加载": [
    "Not loaded",
    "Не загружено"
  ],
  "进入游戏自动开始记录，切到后台超过 30 秒或退出游戏算一局结束（后台时间不计）。保留最近 50 局。": [
    "Recording starts automatically when a game is entered. Switching to background for more than 30 seconds or exiting ends the session. Keeps the last 50 sessions.",
    "Запись начинается автоматически при входе в игру. Переключение в фон более чем на 30 секунд или выход завершает сессию. Хранит последние 50 сессий."
  ],
  "= 最卡的那 1% 时间里的帧率，越接近平均越流畅。": [
    "= FPS during the slowest 1% of the session; closer to average means smoother gameplay.",
    "= FPS в худший 1% времени; чем ближе к среднему, тем плавнее игра."
  ],
  "清空记录": [
    "Clear records",
    "Очистить записи"
  ],
  "恢复清空": [
    "Restore cleared records",
    "Восстановить удалённые записи"
  ],
  "还原": [
    "Reset",
    "Сбросить"
  ],
  "应用": [
    "Apply",
    "Применить"
  ],
  "处理中…": [
    "Processing…",
    "Обработка…"
  ]
};
function ui(source) {
  const pair = Object.prototype.hasOwnProperty.call(UI_TEXT, source) ? UI_TEXT[source] : null;
  return currentLang === "zh" || !pair ? source : pair[currentLang === "ru" ? 1 : 0];
}
function translatePanels() {
  if (currentLang === "zh") return;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const source = node.textContent;
    const trimmed = source.trim();
    if (!trimmed) continue;
    const translated = ui(trimmed);
    if (translated !== trimmed) node.textContent = source.replace(trimmed, () => translated);
  }
}

const APP_NAME_TEXT = {
  "抖音": [
    "Douyin",
    "Douyin"
  ],
  "抖音极速版": [
    "Douyin Lite",
    "Douyin Lite"
  ],
  "微信": [
    "WeChat",
    "WeChat"
  ],
  "王者荣耀": [
    "Honor of Kings",
    "Honor of Kings"
  ],
  "和平精英": [
    "Game for Peace",
    "Game for Peace"
  ],
  "和平精英(国际)": [
    "PUBG Mobile",
    "PUBG Mobile"
  ],
  "元梦之星": [
    "DreamStar",
    "DreamStar"
  ],
  "英雄联盟手游": [
    "League of Legends: Wild Rift",
    "League of Legends: Wild Rift"
  ],
  "原神": [
    "Genshin Impact",
    "Genshin Impact"
  ],
  "崩坏：星穹铁道": [
    "Honkai: Star Rail",
    "Honkai: Star Rail"
  ],
  "崩坏3": [
    "Honkai Impact 3rd",
    "Honkai Impact 3rd"
  ],
  "金铲铲之战": [
    "Fight for the Golden Spatula",
    "Fight for the Golden Spatula"
  ],
  "蛋仔派对": [
    "Eggy Party",
    "Eggy Party"
  ],
  "QQ音乐": [
    "QQ Music",
    "QQ Music"
  ],
  "网易云音乐": [
    "NetEase Cloud Music",
    "NetEase Cloud Music"
  ],
  "酷狗音乐": [
    "KuGou Music",
    "KuGou Music"
  ],
  "喜马拉雅": [
    "Ximalaya",
    "Ximalaya"
  ],
  "淘宝": [
    "Taobao",
    "Taobao"
  ],
  "天猫": [
    "Tmall",
    "Tmall"
  ],
  "京东": [
    "JD.com",
    "JD.com"
  ],
  "拼多多": [
    "Pinduoduo",
    "Pinduoduo"
  ],
  "闲鱼": [
    "Xianyu",
    "Xianyu"
  ],
  "支付宝": [
    "Alipay",
    "Alipay"
  ],
  "云闪付": [
    "UnionPay",
    "UnionPay"
  ],
  "高德地图": [
    "AMap",
    "AMap"
  ],
  "百度地图": [
    "Baidu Maps",
    "Baidu Maps"
  ],
  "铁路12306": [
    "Railway 12306",
    "Railway 12306"
  ],
  "滴滴出行": [
    "DiDi",
    "DiDi"
  ],
  "微博": [
    "Weibo",
    "Weibo"
  ],
  "知乎": [
    "Zhihu",
    "Zhihu"
  ],
  "小红书": [
    "Xiaohongshu (RED)",
    "Xiaohongshu (RED)"
  ],
  "哔哩哔哩": [
    "Bilibili",
    "Bilibili"
  ],
  "快手": [
    "Kuaishou",
    "Kuaishou"
  ],
  "快手极速版": [
    "Kuaishou Lite",
    "Kuaishou Lite"
  ],
  "腾讯视频": [
    "Tencent Video",
    "Tencent Video"
  ],
  "爱奇艺": [
    "iQIYI",
    "iQIYI"
  ],
  "优酷": [
    "Youku",
    "Youku"
  ],
  "芒果TV": [
    "Mango TV",
    "Mango TV"
  ],
  "斗鱼": [
    "DouYu",
    "DouYu"
  ],
  "全民K歌": [
    "WeSing",
    "WeSing"
  ],
  "番茄小说": [
    "Tomato Novels",
    "Tomato Novels"
  ],
  "起点读书": [
    "Qidian Reader",
    "Qidian Reader"
  ],
  "UC浏览器": [
    "UC Browser",
    "UC Браузер"
  ],
  "夸克": [
    "Quark",
    "Quark"
  ],
  "百度": [
    "Baidu",
    "Baidu"
  ],
  "QQ浏览器": [
    "QQ Browser",
    "QQ Браузер"
  ],
  "OPPO浏览器": [
    "OPPO Browser",
    "Браузер OPPO"
  ],
  "百度网盘": [
    "Baidu Netdisk",
    "Baidu Netdisk"
  ],
  "阿里云": [
    "Alibaba Cloud",
    "Alibaba Cloud"
  ],
  "盒马": [
    "Freshippo",
    "Freshippo"
  ],
  "美团": [
    "Meituan",
    "Meituan"
  ],
  "美团外卖": [
    "Meituan Delivery",
    "Meituan Delivery"
  ],
  "饿了么": [
    "Ele.me",
    "Ele.me"
  ],
  "大众点评": [
    "Dianping",
    "Dianping"
  ],
  "携程": [
    "Ctrip",
    "Ctrip"
  ],
  "去哪儿": [
    "Qunar",
    "Qunar"
  ],
  "飞猪": [
    "Fliggy",
    "Fliggy"
  ],
  "钉钉": [
    "DingTalk",
    "DingTalk"
  ],
  "企业微信": [
    "WeCom",
    "WeCom"
  ],
  "飞书": [
    "Feishu",
    "Feishu"
  ],
  "邮件": [
    "Email",
    "Почта"
  ],
  "微视": [
    "Weishi",
    "Weishi"
  ],
  "QQ同步助手": [
    "QQ Sync Assistant",
    "QQ Sync Assistant"
  ],
  "应用宝": [
    "MyApp",
    "MyApp"
  ],
  "OPPO软件商店": [
    "OPPO App Market",
    "Магазин приложений OPPO"
  ],
  "酷安": [
    "Coolapk",
    "Coolapk"
  ],
  "Ruru检测": [
    "Ruru Detector",
    "Ruru Detector"
  ],
  "相册": [
    "Gallery",
    "Галерея"
  ],
  "相机": [
    "Camera",
    "Камера"
  ],
  "主题商店": [
    "Theme Store",
    "Магазин тем"
  ],
  "录音机": [
    "Recorder",
    "Диктофон"
  ],
  "计算器": [
    "Calculator",
    "Калькулятор"
  ],
  "时钟": [
    "Clock",
    "Часы"
  ],
  "便签": [
    "Notes",
    "Заметки"
  ],
  "文件管理": [
    "File Manager",
    "Файловый менеджер"
  ],
  "指南针": [
    "Compass",
    "Компас"
  ],
  "日历": [
    "Calendar",
    "Календарь"
  ],
  "快捷指令": [
    "Shortcuts",
    "Быстрые команды"
  ],
  "百度输入法": [
    "Baidu Keyboard",
    "Клавиатура Baidu"
  ],
  "搜狗输入法": [
    "Sogou Keyboard",
    "Клавиатура Sogou"
  ],
  "讯飞输入法": [
    "iFlytek Keyboard",
    "Клавиатура iFlytek"
  ],
  "腾讯地图": [
    "Tencent Maps",
    "Карты Tencent"
  ],
  "腾讯WiFi管家": [
    "Tencent Wi-Fi Manager",
    "Tencent Wi-Fi Manager"
  ],
  "网易新闻": [
    "NetEase News",
    "NetEase News"
  ],
  "今日头条": [
    "Toutiao",
    "Toutiao"
  ],
  "腾讯新闻": [
    "Tencent News",
    "Tencent News"
  ],
  "新浪新闻": [
    "Sina News",
    "Sina News"
  ],
  "唯品会": [
    "Vipshop",
    "Vipshop"
  ],
  "考拉海购": [
    "Kaola",
    "Kaola"
  ],
  "趣看点": [
    "Qukandian",
    "Qukandian"
  ],
  "速卖通": [
    "AliExpress",
    "AliExpress"
  ],
  "书旗小说": [
    "Shuqi Reader",
    "Shuqi Reader"
  ],
  "起点": [
    "Qidian",
    "Qidian"
  ],
  "微信读书": [
    "WeRead",
    "WeRead"
  ]
};
function localizedAppName(source) {
  const pair = Object.prototype.hasOwnProperty.call(APP_NAME_TEXT, source) ? APP_NAME_TEXT[source] : null;
  return currentLang === "zh" || !pair ? source : pair[currentLang === "ru" ? 1 : 0];
}
Object.assign(UI_TEXT, {
  "查看 ›": [
    "View ›",
    "Открыть ›"
  ],
  "机身最高 ": [
    "Peak skin temperature: ",
    "Пик температуры корпуса: "
  ],
  "？\n\n": [
    "?\n\n",
    "?\n\n"
  ]
});

// Human-readable shell messages are localized only after protocol parsing.
const SHELL_UI = [
  ["^读不到温度$","Temperature unavailable","Температура недоступна"],
  ["^(机身|CPU) (.+) 已超阈值 (.+)，已收回保护$","$1 $2 above threshold $3; limit restored","$1 $2 выше порога $3; лимит восстановлен"],
  ["^过热保护中 · (机身|CPU) (.+)，降到 (.+) 以下恢复$","Thermal protection · $1 $2; resumes below $3","Термозащита · $1 $2; снятие лимита ниже $3"],
  ["^机身 (.+) 接近屏幕降档线（掉帧/变暗），已整体降频加速降温$","Skin $1 near display throttling; CPU limits restored to cool down","Корпус $1: близок порог защиты экрана; частоты снижены"],
  ["^GPU (.+) 过热（触发线 (.+)），已降大核频率$","GPU $1 above threshold $2; big-core frequency reduced","GPU $1 выше порога $2; частоты больших ядер снижены"],
  ["^厂商服务把频率改回了原厂值（(.+)），守护会继续解除$","Vendor restored factory limits ($1); daemon will retry","Служба производителя вернула лимиты ($1); демон повторит снятие"],
  ["^中核/大核未满频（(.+)）$","Mid/big cores capped ($1)","Средние/большие ядра ограничены ($1)"],
  ["^本应满频，但本层未解除且频率被压（(.+)）$","Expected unlocked limits; still capped ($1)","Лимит не снят, частоты ограничены ($1)"],
  ["^已选应用 (.+) 在前台，已满频（阈值 (.+)）$","Selected app $1 in foreground; unlocked (threshold $2)","Активно выбранное приложение $1; лимит снят (порог $2)"],
  ["^游戏 (.+) 在前台，已满频（阈值 (.+)）$","Game $1 in foreground; unlocked (threshold $2)","Активна игра $1; лимит снят (порог $2)"],
  ["^刚切到后台，15 秒内收回$","In background; limit restored within 15 seconds","В фоне; лимит вернётся в течение 15 с"],
  ["^待命 · 游戏或已选应用在前台时满频$","Standby · unlocked for active games or selected apps","Ожидание · лимит снимается в играх и выбранных приложениях"],
  ["^待命 · 游戏在前台时满频$","Standby · unlocked in games","Ожидание · лимит снимается в игре"],
  ["^待命 · 取不到前台应用$","Standby · foreground app unavailable","Ожидание · активное приложение не определено"],
  ["^前台 (.+) 已勾选，已满频$","Selected app $1; limit unlocked","Выбранное приложение $1; лимит снят"],
  ["^前台 (.+) 已勾选，但实际频率被压（(.+)）$","Selected app $1; frequency capped ($2)","Выбранное приложение $1; частоты ограничены ($2)"],
  ["^待命 · 前台 (.+) 不在已选列表$","Standby · $1 not selected","Ожидание · $1 не в списке"],
  ["^全局模式，钉频已解除$","Global · frequency pinning removed","Глобально · фиксация частот снята"],
  ["^全局模式，钉频已解除（当前负载下频率在 (.+) 一带）$","Global · pinning removed (current range $1)","Глобально · фиксация снята (текущие частоты $1)"],
  ["^全局模式，已满频$","Global · limit unlocked","Глобально · лимит снят"],
  ["^全局模式，但实际频率被压（(.+)）$","Global · frequency capped ($1)","Глобально · частоты ограничены ($1)"],
  ["^本机没有可调的 CPU 频率策略（cpufreq policy），温控性能不可用$","No adjustable CPU frequency policy; thermal control unavailable","Нет регулируемой политики cpufreq; термоконтроль недоступен"],
  ["^本机内核没有可用的调频策略（governor 仅 powersave），解除钉频会变成固定最低频，故不支持$","Only powersave governor available; unlocking would pin minimum frequency","Доступен только powersave; снятие фиксации закрепит минимальную частоту"],
  ["^本机没有高通 msm_performance 限频节点，温控性能不可用$","Qualcomm msm_performance node missing; thermal control unavailable","Узел Qualcomm msm_performance отсутствует; термоконтроль недоступен"],
  [
    "^已开启保持 USB 调试（当前：(开|关)）$",
    "Keep USB debugging enabled (currently $1)",
    "Поддержание USB-отладки включено (сейчас $1)"
  ],
  [
    "^已关闭。USB 调试保持当前状态，不再自动恢复。$",
    "Disabled. USB debugging retains its current state and will no longer be restored automatically.",
    "Отключено. Текущее состояние USB-отладки сохранится без автоматического восстановления."
  ],
  [
    "^已关闭。无线调试保持当前状态，不再自动恢复。$",
    "Disabled. Wireless debugging retains its current state and will no longer be restored automatically.",
    "Отключено. Текущее состояние беспроводной отладки сохранится без автоматического восстановления."
  ],
  [
    "^已限制 PID (\\d+) 及其现有子进程（后台 cpuset \\+ nice 19 \\+ ionice idle）$",
    "Limited PID $1 and its existing children (background cpuset + nice 19 + ionice idle)",
    "Ограничен PID $1 и его дочерние процессы (фоновый cpuset + nice 19 + ionice idle)"
  ],
  [
    "^规则已存在：(.*)$",
    "Rule already exists: $1",
    "Правило уже существует: $1"
  ],
  [
    "^已保存规则：(.*)$",
    "Rule saved: $1",
    "Правило сохранено: $1"
  ],
  [
    "^已删除规则：(.*)$",
    "Rule deleted: $1",
    "Правило удалено: $1"
  ],
  [
    "^该规则已限制的进程已恢复；此后启动的进程不再受限。$",
    "Processes limited by this rule restored; future starts will not be limited.",
    "Ограничения процессов по этому правилу сняты; новые запуски не ограничиваются."
  ],
  [
    "^没有第 (\\d+) 条规则$",
    "Rule $1 does not exist",
    "Правило $1 отсутствует"
  ],
  [
    "^路径不允许：只支持 /data、/sdcard、/storage，且排除 /data/adb、/data/data、/data/system$",
    "Path not allowed: only /data, /sdcard and /storage, excluding /data/adb, /data/data and /data/system",
    "Путь запрещён: только /data, /sdcard и /storage, кроме /data/adb, /data/data и /data/system"
  ],
  [
    "^PID (\\d+) 不在限制台账里（可能未被本模块限制，或已恢复）$",
    "PID $1 is not in the limit ledger (not limited or already restored)",
    "PID $1 отсутствует в списке ограничений (не ограничен или уже восстановлен)"
  ],
  [
    "^已恢复 PID (\\d+) 的调度限制$",
    "Restored scheduling for PID $1",
    "Планирование PID $1 восстановлено"
  ],
  [
    "^已请求停止 (.*)（可能仍有常驻服务）$",
    "Requested stop for $1 (resident services may remain)",
    "Запрошена остановка $1 (постоянные службы могут остаться)"
  ],
  [
    "^已停止 (.*)$",
    "Stopped $1",
    "Остановлен $1"
  ],
  [
    "^没有记录$",
    "No records",
    "Нет записей"
  ],
  [
    "^已恢复$",
    "Restored",
    "Восстановлено"
  ],
  [
    "^没有可恢复的记录$",
    "No records to restore",
    "Нет записей для восстановления"
  ],
  [
    "^=== 撤销模块全部改动 ===$",
    "=== Revert all module changes ===",
    "=== Отмена всех изменений модуля ==="
  ],
  [
    "^  失败   (.*)$",
    "  Failed   $1",
    "  Ошибка   $1"
  ],
  [
    "^启用 (\\d+) 项（未安装跳过 (\\d+) 项）$",
    "Enabled $1 items (skipped $2 not installed)",
    "Включено: $1 (пропущено неустановленных: $2)"
  ],
  [
    "^拦截清单已清空，原清单备份在：(.*)$",
    "Blocklist cleared; backup: $1",
    "Список блокировки очищен; резервная копия: $1"
  ],
  [
    "^完成。账号登录异常的话：打开 设置 → 账号，重新登录一次。$",
    "Done. If account sign-in fails, open Settings → Accounts and sign in again.",
    "Готово. При проблемах со входом откройте «Настройки → Аккаунты» и войдите повторно."
  ],
  [
    "^部分资源恢复失败$",
    "Some resources could not be restored",
    "Не все ресурсы восстановлены"
  ],
  [
    "^另一个温控管理操作正在执行，请稍后重试$",
    "Another thermal management operation is running; retry later.",
    "Выполняется другая операция термоуправления; повторите позже."
  ]
];
function shellUi(source) {
  if (currentLang === "zh" || !source) return source;
  return source.split("\n").map(line => {
    for (const [pattern, en, ru] of SHELL_UI) {
      const re = new RegExp(pattern);
      const match = line.match(re);
      if (match) {
        const format = currentLang === "ru" ? ru : en;
        return format.replace(/\$(\d+)/g, (_, n) => {
          const value = match[Number(n)] || "";
          if (value === "机身") return currentLang === "ru" ? "Корпус" : "Skin";
          return value === "开" || value === "关" ? ui(value) : value;
        });
      }
    }
    return ui(line);
  }).join("\n");
}
