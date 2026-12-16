applyLang();
/* ---------- KernelSU WebUI bridge ---------- */
let __seq = 0;
function exec(cmd, opts) {
  return new Promise((resolve, reject) => {
    const name = "__ksu_cb_" + (__seq++);
    window[name] = (errno, stdout, stderr) => {
      delete window[name];
      resolve({ errno, stdout, stderr });
    };
    try {
      ksu.exec(cmd, JSON.stringify(opts || {}), name);
    } catch (e) {
      delete window[name];
      reject(e);
    }
  });
}
// 安全取元素：元素不存在时返回 null，避免重构后残留引用抛异常
function $(id){ return document.getElementById(id); }
function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), 2200);
}

const MODDIR = "/data/adb/modules/oplus-cloud-block";

/* ---------- 加载弹窗 ---------- */
let ovTimer = null, ovHide = null, ovBusy = false;
function showLoad(text) {
  clearTimeout(ovHide);
  ovBusy = true;
  document.getElementById("ovText").textContent = text || t("processing");
  document.getElementById("ovStep").textContent = "";
  document.getElementById("ovSpin").className = "spinner";
  document.getElementById("overlay").classList.add("show");
  // 超过 1.2s 仍未结束，补一行说明，让用户知道不是卡死
  clearTimeout(ovTimer);
  ovTimer = setTimeout(() => {
    const s = document.getElementById("ovStep");
    if (!s.textContent) s.textContent = t("cmdSlow");
  }, 1200);
}
function setStep(msg) {
  document.getElementById("ovStep").textContent = msg || "";
}
function endLoad(ok, msg) {
  clearTimeout(ovTimer);
  ovBusy = false;
  const sp = document.getElementById("ovSpin");
  sp.className = "spinner" + (ok ? " done" : "");
  document.getElementById("ovStep").textContent = msg || "";
  // 成功时快速闪现对勾再关闭；失败多停一会儿让人看清
  clearTimeout(ovHide);
  ovHide = setTimeout(() => document.getElementById("overlay").classList.remove("show"), ok ? 420 : 1500);
}

/* 让出一帧，确保弹窗先渲染出来，再执行可能阻塞主线程的 ksu.exec。
   否则 DOM 改完立刻被 native 桥接卡住，弹窗要等命令跑完才画出来
   —— 表现就是「点了好几秒才有反应」。 */
function paint() {
  return new Promise(resolve => {
    let done = false;
    const fin = () => { if (!done) { done = true; resolve(); } };
    requestAnimationFrame(() => requestAnimationFrame(fin));
    setTimeout(fin, 150);   // 兜底：WebView 不可见时 rAF 可能不触发
  });
}

/* ---------- Catalog ---------- */
/* checked = 默认勾选（即“默认拦截”） */
const CATALOG = [
  {
    title: t("sysUpdate"), hint: t("otaHint"), defaultOn: true,
    items: [
      { pkg:"com.oplus.ota", label:t("sysUpdate"), desc:t("otaDesc"), checked:true },
      { pkg:"com.oplus.romupdate", label:t("romUpdate"), desc:t("romDesc"), checked:true },
      { pkg:"com.oplus.cota", label:t("carrierOta"), desc:t("cotaDesc"), checked:true },
      { pkg:"com.oplus.sau", label:t("silentUpdate"), desc:t("sauDesc"), checked:true },
      { pkg:"com.oplus.sauhelper", label:t("sauHelper"), desc:t("sauHelperDesc"), checked:true },
    ]
  },
  {
    title: t("cloudTelemetry"), hint: t("cloudHint2"), defaultOn: true,
    items: [
      // com.heytap.htms 是「云控 + 账号 + 支付 + 游戏联运」共用的宿主包，
      // 禁用整包会让 OPPO 账号登录、游戏联运登录、支付全部失效。
      // 因此这里只关它的云控通道组件，包本身保持启用。
      { pkg:"com.heytap.htms", cls:"com.heytap.msp.cloudctrl.ipc.CloudCtrlService",
        label:t("cloudChannel"), desc:t("cloudChannelDesc"), checked:true },
      { pkg:"com.heytap.htms", cls:"com.heytap.cloudconfig.v3.kit.ipc.CloudCtrlV3Service",
        label:t("cloudChannelV3"), desc:t("cloudChannelV3Desc"), checked:true },
      { pkg:"com.heytap.htms", cls:"com.heytap.msp.cloudctrlreport.service.CloudConfigReportService",
        label:t("cloudReport"), desc:t("cloudReportDesc"), checked:true },
      { pkg:"com.oplus.statistics.rom", label:t("romTelemetry"), desc:t("romTelemetryDesc"), checked:true },
      { pkg:"com.oplus.pantanal.ums", label:t("launcherCards"), desc:t("cardsNote"), checked:false, risk:"warn" },
    ]
  },
  {
    title: t("pushAccount"), hint: t("pushHint"), defaultOn: false,
    items: [
      { pkg:"com.oplus.metis", label:t("pushData"), desc:t("pushDataDesc"), checked:false, risk:"warn" },
      { pkg:"com.heytap.mcs", label:t("pushConn"), desc:t("pushConnDesc"), checked:false, risk:"warn" },
      { pkg:"com.heytap.openid", label:t("openid"), desc:t("openidDesc"), checked:false, risk:"warn" },
      { pkg:"com.heytap.cloud", label:t("cloudService"), desc:t("cloudServiceDesc"), checked:false, risk:"warn" },
    ]
  },
  {
    title: t("sysServices"), hint: t("sysHint"), defaultOn: false,
    items: [
      { pkg:"com.oplus.athena", label:t("sysScheduler"), desc:t("sysSchedulerDesc"), checked:false, risk:"danger" },
      { pkg:"com.oplus.obrain", label:t("perfService"), desc:t("perfServiceDesc"), checked:false, risk:"danger" },
      { pkg:"com.oplus.atlas", label:t("mediaService"), desc:t("mediaServiceDesc"), checked:false, risk:"danger" },
      { pkg:"com.oplus.deepthinker", label:t("smartScheduler"), desc:t("smartSchedulerDesc"), checked:false, risk:"danger" },
      { pkg:"com.oplus.apprecover", label:t("appRecover"), desc:t("appRecoverDesc"), checked:false, risk:"danger" },
      { pkg:"com.oplus.exsystemservice", label:t("extService"), desc:t("extServiceDesc"), checked:false, risk:"danger" },
    ]
  },
  {
    title: t("other"), hint: t("asNeeded"), defaultOn: false,
    items: [
      { pkg:"com.oplus.olc", label:t("olc"), desc:t("olcDesc"), checked:false },
      { pkg:"com.oplus.owkservice", label:t("owk"), desc:t("owkDesc"), checked:false },
      { pkg:"com.heytap.tas", label:t("tas"), desc:t("tasDesc"), checked:false },
      { pkg:"com.oplus.beaconlink", label:"BeaconLink", desc:t("beaconDesc"), checked:false },
    ]
  },
];

/* ---------- State ---------- */
let installed = new Set();
let disabled  = new Set();
let disabledComps = new Set();   // 形如 "pkg/class"，当前已禁用的组件
const selected = new Set();   // 当前勾选（= 希望被拦截），存 key
let savedSelected = new Set();   // 上次「应用」时的勾选快照

/* 条目的唯一 key：包级 = 包名；组件级 = "包名/类名" */
function keyOf(it) {
  return it.cls ? (it.pkg + "/" + it.cls) : it.pkg;
}
/* 条目当前是否已被拦截 */
function isBlocked(it) {
  return it.cls ? disabledComps.has(keyOf(it)) : disabled.has(it.pkg);
}

/* ---------- Load ---------- */
async function loadState() {
  // 组件级条目需要单独查 disabledComponents；包级用 pm list。
  const compPkgs = [];
  for (const g of CATALOG) for (const it of g.items) {
    if (it.cls && compPkgs.indexOf(it.pkg) < 0) compPkgs.push(it.pkg);
  }
  const compCmd = compPkgs.length
    ? compPkgs.map(p =>
        'echo "@@' + p + '@@"; ' +
        'dumpsys package ' + p + ' 2>/dev/null | ' +
        'sed -n "/disabledComponents:/,/enabledComponents:/p"'
      ).join("; ") + "; "
    : "";

  const r = await exec(
    'pm list packages --user 0 2>/dev/null; echo "---"; ' +
    'pm list packages -d --user 0 2>/dev/null; echo "---"; ' + compCmd
  );
  // 统一去掉 \r：不同 shell/传输通道可能带回车，会让 "---" 与类名匹配失败
  const out = (r.stdout || "").replace(/\r/g, "").split("\n");
  const s1 = out.indexOf("---");
  const s2 = out.indexOf("---", s1 + 1);
  installed = new Set(out.slice(0, s1).filter(Boolean).map(s => s.replace("package:", "").trim()));
  disabled  = new Set(out.slice(s1 + 1, s2).filter(Boolean).map(s => s.replace("package:", "").trim()));

  // 解析组件段：@@pkg@@ 之后、下一个 @@ 之前，每行去掉缩进就是类名
  disabledComps = new Set();
  let cur = null;
  for (const raw of out.slice(s2 + 1)) {
    const m = raw.match(/^@@(.+)@@$/);
    if (m) { cur = m[1]; continue; }
    if (!cur) continue;
    const cls = raw.trim();
    if (!cls || cls.indexOf(":") >= 0) continue;
    if (cls === "enabledComponents" || cls === "disabledComponents") continue;
    disabledComps.add(cur + "/" + cls);
  }
}

async function loadSelection() {
  const r = await exec('cat "' + MODDIR + '/packages.txt" 2>/dev/null');
  const lines = (r.stdout || "").split("\n");
  const listed = new Set();
  for (const raw of lines) {
    const p = raw.split("#")[0].replace(/[ \t\r\n]/g, "");
    if (p) listed.add(p);
  }
  selected.clear();
  for (const g of CATALOG) for (const it of g.items) {
    const on = listed.has(keyOf(it));
    it.checked = on;
    if (on) selected.add(keyOf(it));
  }
  savedSelected = new Set(selected);   // 记录「已保存」基线，用于「应用」快速判断
}

/* ---------- Render ---------- */
/* 拦截清单：一行两个的胶囊卡片。
   胶囊只显示组的摘要（拦截进度、是否有风险项），点开用底部面板看具体条目。
   这样整页不再是长长的线性列表，关键状态也能一眼扫完。 */
function render() {
  const host = document.getElementById("groups");
  host.innerHTML = "";

  CATALOG.forEach((g, gi) => {
    const cap = document.createElement("div");
    cap.className = "cap";
    cap.id = "cap" + gi;

    const top = document.createElement("div");
    top.className = "ctop";
    top.innerHTML =
      '<span class="cdot"></span>' +
      '<span class="ctitle">' + esc(g.title) + '</span>' +
      '<span class="cwarn" id="cwarn' + gi + '"></span>';

    const desc = document.createElement("div");
    desc.className = "cdesc";
    desc.textContent = g.hint;

    const bar = document.createElement("div");
    bar.className = "cbar";
    bar.innerHTML = '<i id="cbar' + gi + '"></i>';

    const foot = document.createElement("div");
    foot.className = "cfoot";
    foot.innerHTML =
      '<span class="ccount" id="ccount' + gi + '">—</span>' +
      ui('<span class="cmore">查看 ›</span>');

    cap.appendChild(top);
    cap.appendChild(desc);
    cap.appendChild(bar);
    cap.appendChild(foot);
    cap.addEventListener("click", () => openSheet(gi));
    host.appendChild(cap);

    refreshCap(gi);
  });

  // 末尾追加「关于我们」胶囊
  host.appendChild(buildAboutCap());

  updateCount();
}

/* 「关于我们」：整行页脚卡片，QQ 可点复制 */
function buildAboutCap() {
  const cap = document.createElement("div");
  cap.className = "cap about";

  const left = document.createElement("div");
  left.className = "aleft";
  left.innerHTML =
    '<div class="ctop" style="gap:7px">' +
      '<span class="cdot" style="background:var(--accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 20%,transparent)"></span>' +
      ui('<span class="ctitle">关于我们</span>') +
    '</div>' +
    ui('<div class="cdesc">全部本地运行，数据不出设备。</div>') +
    ui('<div class="meta"><span>酷安@谋事在人成事在天</span><span>纯本地</span>') +
      ui('<span id="aboutChangelog" style="cursor:pointer;color:var(--accent);font-weight:600">更新日志 ›</span>') +
    '</div>';

  const qq = document.createElement("div");
  qq.className = "qq";
  qq.innerHTML =
    ui('<div><div class="ql">QQ / 微信</div><div class="qv">706412584</div></div>') +
    ui('<span class="qcopy">复制</span>');
  qq.addEventListener("click", async (e) => {
    e.stopPropagation();
    const id = "706412584";
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(id);
      } else {
        const ta = document.createElement("textarea");
        ta.value = id;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      toast(ui("已复制 QQ：") + id);
    } catch (err) {
      toast(ui("复制失败，请手动记录：") + id);
    }
  });

  cap.appendChild(left);
  cap.appendChild(qq);
  // 「更新日志」点开在底部面板显示 CHANGELOG.md
  const cl = left.querySelector("#aboutChangelog");
  if (cl) cl.addEventListener("click", (e) => { e.stopPropagation(); openChangelog(); });
  return cap;
}

/* 工具面板：诊断报告 / 撤销模块全部改动 / 保持 USB 调试 / 仓库地址。
   从「关于我们」挪出来：那里只留作者信息，工具集中在一个面板里，每项一行带说明。 */
const TOOLS = [
  { id:"diag", title:t("exportDiag"), desc:t("diagDesc") },
  { id:"adb", title:t("keepUsb"), desc:t("usbKeepDesc"), toggle:true },
  // 无线调试是 Android 11（SDK 30）才有的系统功能，没有就不显示这一行
  { id:"wifi", title:t("keepWifi"), desc:t("wifiKeepDesc"), toggle:true, minSdk:30 },
  { id:"restore", title:t("restoreAll"), desc:t("restoreDesc"), danger:true },
  { id:"repo", title:t("copyRepo"), desc:t("repoDesc") },
];
let adbKeepOn = false, wifiKeepOn = false, sysSdk = 0;

async function openToolsPanel() {
  fnRestore();
  const wrap = document.getElementById("sheetBody");
  wrap.innerHTML = "";
  document.getElementById("sheetAll").style.display = "none";
  document.getElementById("sheetSum").textContent = "";
  document.getElementById("sheetTitle").textContent = t("tools");
  const box = document.createElement("div");
  box.id = "fnHolder";
  if (!sysSdk) { try { sysSdk = parseInt((await exec("getprop ro.build.version.sdk")).stdout, 10) || 0; } catch (e) {} }
  for (const t of TOOLS) {
    if (t.minSdk && sysSdk && sysSdk < t.minSdk) continue;
    const row = document.createElement("div");
    row.className = "row" + (t.danger ? " danger" : "");
    row.innerHTML =
      '<div class="body"><div class="name"' + (t.danger ? ' style="color:var(--danger)"' : '') + '>' + esc(t.title) +
      (t.toggle ? ' <span class="tag" id="toolTag_' + t.id + '">…</span>' : '') + '</div>' +
      '<div class="desc">' + esc(t.desc) + '</div></div>' +
      '<div style="align-self:center;color:var(--muted)">›</div>';
    row.addEventListener("click", () => runTool(t.id));
    box.appendChild(row);
  }
  wrap.appendChild(box);
  document.getElementById("sheetMask").classList.add("show");
  document.getElementById("sheet").classList.add("show");
  await paint();
  adbKeepLoad().catch(() => {});
}

async function adbKeepLoad() {
  const r = await exec('sh "' + MODDIR + '/adbkeep.sh" status');
  const o = r.stdout || "";
  adbKeepOn = /ENABLED=1/.test(o);
  wifiKeepOn = /WIFI_KEEP=1/.test(o);
  const tag = document.getElementById("toolTag_adb");
  if (tag) tag.textContent = adbKeepOn ? ui("已开启") : t("disabled");
  const wt = document.getElementById("toolTag_wifi");
  if (wt) {
    const ip = (o.match(/WLAN_IP=(\S*)/) || [])[1], port = (o.match(/TLS_PORT=(\S*)/) || [])[1];
    wt.textContent = !wifiKeepOn ? t("disabled") : (/WIFI_ADB=1/.test(o) && ip && port ? ip + ":" + port : ui("已开启 · 等待 Wi-Fi"));
  }
}

async function runTool(id) {
  if (id === "repo") {
    const url = "https://github.com/706412584/ColorOS-thermal";
    toast(await copyText(url) ? t("copiedColon") + url : url);
  } else if (id === "diag") {
    // 先关掉工具面板：遮罩在面板下面，不关的话报告面板弹出来会被盖住
    closeSheet();
    showLoad(t("generatingDiag")); await paint();
    // 后台跑，前台每 0.5 秒短查一次是否完成：ksu.exec 是同步的，直接等它跑完整个页面都会冻住
    const out = "/data/local/tmp/.oplus-diag.out";
    await exec('rm -f ' + out + '; (sh "' + MODDIR + '/diag.sh" >' + out + '.tmp 2>&1; mv ' + out + '.tmp ' + out + ') >/dev/null 2>&1 &');
    let res = "";
    for (let i = 0; i < 120; i++) {   // 最多等 60 秒
      await new Promise(r => setTimeout(r, 500));
      setStep(ui("已用 ") + Math.round((i + 1) / 2) + ui(" 秒"));
      const q = await exec('cat ' + out + ' 2>/dev/null');
      if ((q.stdout || "").includes("诊断报告已生成")) { res = q.stdout; break; }
    }
    exec('rm -f ' + out).catch(() => {});
    const path = (res.match(/诊断报告已生成：(\S+)/) || [])[1];
    if (!path) { endLoad(false, ui("生成失败或超时")); return; }
    // 先把内容读进内存：复制要在按钮点击里同步完成，否则 WebView 会拒绝写剪贴板
    const c = await exec('cat "' + path + '"');
    endLoad(true, ui("已生成"));
    openDiagPanel(path, c.stdout || "");
  } else if (id === "adb") {
    if (!adbKeepOn && !confirm(ui("开启后，即使关闭开发者模式，模块也会保持 USB 调试打开（每 15 秒检查一次）。\n\n") +
      ui("注意：开发者模式关着时，设置里看不到 USB 调试开关，「撤销 USB 调试授权」的入口也会隐藏。\n") +
      ui("临时 root：重启后要等重新获取 root、模块启动后才会生效。\n\n确定开启吗？"))) return;
    const r = await exec('sh "' + MODDIR + '/adbkeep.sh" ' + (adbKeepOn ? "off" : "on"));
    toast(shellUi((r.stdout || "").trim()) || t("done"));
    await adbKeepLoad().catch(() => {});
  } else if (id === "wifi") {
    if (!wifiKeepOn && !confirm(ui("开启后，只要手机连着 Wi-Fi，模块就保持无线调试打开（每 15 秒检查一次）。\n\n") +
      ui("· 同一局域网里的电脑可以连接，但第一次要在手机「开发者选项 → 无线调试 → 使用配对码配对」配对，没配对过的电脑连不上。\n") +
      ui("· 没连 Wi-Fi 时系统不允许打开，模块不会替你打开 Wi-Fi。\n") +
      ui("· 每次打开端口都会变，这里会显示当前的 IP:端口。\n") +
      ui("· 公共 Wi-Fi 下不建议开。\n\n确定开启吗？"))) return;
    const r = await exec('sh "' + MODDIR + '/adbkeep.sh" ' + (wifiKeepOn ? "wifi-off" : "wifi-on"));
    toast(shellUi((r.stdout || "").trim()) || t("done"));
    await adbKeepLoad().catch(() => {});
  } else if (id === "restore") {
    if (!confirm(t("restoreAllConfirm"))) return;
    closeSheet();
    showLoad(t("undoing")); await paint();
    const r = await exec('sh "' + MODDIR + '/restore.sh" 2>&1');
    const out = (r.stdout || "").trim();
    const m = out.match(/启用 (\d+) 项/);
    endLoad(r.errno === 0, r.errno === 0 ? (ui("已撤销（启用 ") + (m ? m[1] : "?") + t("items")) : t("undoFailed"));
    if (r.errno === 0) alert(shellUi(out.split("\n").filter(l => !/^  已启用/.test(l)).join("\n")));
    location.reload();
  }
}

// 复制文本：优先 Clipboard API，WebView 不支持时退回 textarea + execCommand
async function copyText(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(text); return true; }
  } catch (e) {}
  try {
    const ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch (e) { return false; }
}

const ISSUE_URL = "https://gitee.com/wu-yongchengsvip/oplus-thermal/issues/new";

/* 诊断报告面板：显示路径 + 复制 / 去 Gitee 反馈。
   不自动上传：报告由用户自己决定发给谁（不往模块里放任何账号 token）。 */
function openDiagPanel(path, text) {
  fnRestore();
  const wrap = document.getElementById("sheetBody");
  wrap.innerHTML = "";
  document.getElementById("sheetAll").style.display = "none";
  document.getElementById("sheetSum").textContent = "";
  document.getElementById("sheetTitle").textContent = t("diagReport");
  const box = document.createElement("div");
  box.id = "fnHolder";
  box.style.cssText = "padding:4px 14px 18px;font-size:13px;line-height:1.6";
  const lines = text.split("\n").length;
  box.innerHTML =
    ui('<div class="desc">已保存到 <b>') + esc(path) + '</b>（' + lines + ui(' 行，') + (text.length / 1024).toFixed(1) + ' KB）。' +
    ui('只含设备型号、系统版本、模块配置和日志，不含账号、手机号、IMEI、应用列表。</div>') +
    '<div class="action-row" style="margin:10px 0">' +
      ui('<button class="primary" id="diagOpen" style="padding:9px 12px">在文件管理中打开</button>') +
      ui('<button id="diagCopy" style="padding:9px 12px">复制报告</button>') +
      ui('<button id="diagIssue" style="padding:9px 12px">去 Gitee 反馈</button>') +
    '</div>' +
    ui('<div class="desc">发给作者（QQ 706412584）：点「在文件管理中打开」，在「下载」里长按 <b>') + esc(path.split("/").pop()) + '</b>，' +
    ui('选「发送」→ QQ 或微信。也可以「复制报告」，直接粘贴进聊天框。</div>') +
    '<pre style="margin-top:10px;max-height:40vh;overflow:auto;background:var(--chip);border-radius:9px;padding:9px;font-size:11px;white-space:pre-wrap;word-break:break-all">' +
      esc(text) + '</pre>';
  wrap.appendChild(box);
  document.getElementById("sheetMask").classList.add("show");
  document.getElementById("sheet").classList.add("show");
  document.getElementById("diagCopy").addEventListener("click", async () => {
    toast(await copyText(text) ? ui("已复制报告（") + lines + t("lines") : ui("复制失败：请用「在文件管理中打开」发送文件"));
  });
  // 打开文件管理的「下载」目录，由用户在文件管理里发送。
  // 不从模块直接分享：分享是 root 发起的，系统不把读取权限转给 QQ，QQ 会提示「文件不存在」。
  document.getElementById("diagOpen").addEventListener("click", async () => {
    const name = path.split("/").pop();
    const copied = await copyText(name);
    const r = await exec('sh "' + MODDIR + '/diag.sh" open');
    if (/OPEN=ok/.test(r.stdout || "")) toast(t("openedDownload") + (copied ? ui("（文件名已复制，可搜索）") : ""));
    else toast(t("cantOpenFiles") + name);
  });
  document.getElementById("diagIssue").addEventListener("click", async () => {
    // KernelSU WebUI 没有 openUrl 桥：用 am start 让系统浏览器打开
    // 地址同时复制一份：没装浏览器或弹出选择框被关掉时，用户还能手动粘贴打开
    const copied = await copyText(ISSUE_URL);
    const r = await exec("am start -a android.intent.action.VIEW -d '" + ISSUE_URL + "' >/dev/null 2>&1; echo RC=$?");
    if (/RC=0/.test(r.stdout || "")) toast(t("openingBrowser") + (copied ? ui("（地址也已复制）") : ""));
    else toast(copied ? t("cantOpenBrowser") : ISSUE_URL);
  });
}

/* 更新日志：读模块根目录的 CHANGELOG.md，渲染进底部面板 */
async function openChangelog() {
  // 复用 sheet：先按功能面板的方式准备
  fnRestore();
  const wrap = document.getElementById("sheetBody");
  wrap.innerHTML = ui('<div class="empty">读取中…</div>');
  document.getElementById("sheetAll").style.display = "none";
  document.getElementById("sheetSum").textContent = "";
  document.getElementById("sheetTitle").textContent = t("changelog");
  document.getElementById("sheetMask").classList.add("show");
  document.getElementById("sheet").classList.add("show");
  await paint();
  const file = currentLang === "en" ? "CHANGELOG.en.md" : currentLang === "ru" ? "CHANGELOG.ru.md" : "CHANGELOG.md";
  const r = await exec('cat "' + MODDIR + '/' + file + '" 2>/dev/null || cat "' + MODDIR + '/CHANGELOG.md" 2>/dev/null');
  const md = (r.stdout || "").trim();
  const box = document.createElement("div");
  box.id = "fnHolder";
  box.style.cssText = "padding:4px 14px 18px;font-size:13px;line-height:1.6";
  const groups = [];
  if (!md) {
    box.innerHTML = ui('<div class="empty">暂无更新日志</div>');
  } else {
    // 按版本切块：一个「## vX」标题 + 它下面的条目归一组，组内折叠到固定高度。
    // 每个版本单独限高，超出的部分点三角展开（否则最新一版几十条会把面板撑得很长，
    // 想找旧版本要滑很久）。
    for (const line of md.split("\n")) {
      const t = line.trim();
      if (/^##\s+/.test(t)) { groups.push({ title: t.replace(/^##\s+/, ""), body: [] }); continue; }
      if (groups.length) groups[groups.length - 1].body.push(line);
    }
    const head = md.split("\n").filter(l => /^#\s+/.test(l.trim()) && !/^##\s+/.test(l.trim()))
      .map(l => '<div style="font-size:16px;font-weight:700;margin:6px 0 8px">' + esc(l.trim().replace(/^#\s+/, "")) + '</div>').join("");
    if (!groups.length) {
      // 没有 ## 分节时退回整篇渲染，不做折叠
      box.innerHTML = md.split("\n").map(line => {
        const t = line.trim();
        if (/^#\s+/.test(t)) return '<div style="font-size:16px;font-weight:700;margin:6px 0 8px">' + esc(t.replace(/^#\s+/, "")) + '</div>';
        if (/^[-*]\s+/.test(t)) return '<div style="margin:3px 0 3px 2px">• ' + inlineMd(t.replace(/^[-*]\s+/, "")) + '</div>';
        if (!t) return "";
        return '<div style="margin:3px 0">' + inlineMd(t) + '</div>';
      }).join("");
    } else {
      box.innerHTML = head + groups.map((g, i) => {
        const body = g.body.map(line => {
          const t = line.trim();
          if (/^[-*]\s+/.test(t)) return '<div style="margin:3px 0 3px 2px">• ' + inlineMd(t.replace(/^[-*]\s+/, "")) + '</div>';
          if (!t) return "";
          return '<div style="margin:3px 0">' + inlineMd(t) + '</div>';
        }).join("");
        return '<div class="clgroup">' +
          '<div style="font-size:14.5px;font-weight:700;margin:14px 0 5px;color:var(--accent)">' + esc(g.title) + '</div>' +
          '<div class="clbody" id="clbody' + i + '">' + body + '</div>' +
          '<div class="clmore" id="clmore' + i + '" style="display:none">' +
            ui('<span class="tri">▼</span> 展开全部</div>') +
        '</div>';
      }).join("");
    }
  }
  // ★ 必须先插入 DOM 再量高度。box 在 DOM 之外时 getElementById 查不到、
  //   scrollHeight 也恒为 0，折叠会静默失效（踩过）。
  wrap.innerHTML = "";
  wrap.appendChild(box);
  if (md) bindChangelogFold(groups);
}

// 更新日志折叠：每个版本组内容超过 CL_MAX 才限高并显示三角，点三角展开/收起。
// 在元素已进 DOM 之后调用。
function bindChangelogFold(groups) {
  const CL_MAX = 210;
  for (let i = 0; i < groups.length; i++) {
    const b = document.getElementById("clbody" + i);
    const m = document.getElementById("clmore" + i);
    if (!b || !m) continue;
    if (b.scrollHeight <= CL_MAX + 20) continue;   // 内容本来就不高，不加折叠
    b.style.maxHeight = CL_MAX + "px";
    b.classList.add("clipped");
    m.style.display = "flex";
    m.addEventListener("click", () => {
      const clipped = b.classList.toggle("clipped");
      b.style.maxHeight = clipped ? (CL_MAX + "px") : "";
      m.innerHTML = clipped ? ui('<span class="tri">▼</span> 展开全部')
                            : ui('<span class="tri">▲</span> 收起');
    });
  }
}
// CHANGELOG 里只用到 **粗体**
function inlineMd(s) {
  return esc(s).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
}

/* 刷新胶囊上的进度/状态 */
function refreshCap(gi) {
  const g = CATALOG[gi];
  const inst = g.items.filter(it => installed.has(it.pkg));
  const on = inst.filter(it => selected.has(keyOf(it)));

  const el = (id) => document.getElementById(id);
  const c = el("ccount" + gi);
  if (c) c.textContent = on.length + " / " + inst.length + t("blockedCount");
  const b = el("cbar" + gi);
  if (b) b.style.width = inst.length ? (on.length / inst.length * 100) + "%" : "0%";
  const w = el("cwarn" + gi);
  if (w) {
    const risky = on.filter(it => it.risk).length;
    w.textContent = risky ? ("⚠ " + risky) : "";
  }
  const cap = el("cap" + gi);
  if (cap) {
    const full = inst.length > 0 && on.length === inst.length;
    cap.classList.toggle("on", full);
    cap.classList.toggle("part", on.length > 0 && !full);
  }
}

/* 常见应用中文名映射（ColorOS 的 dumpsys 不输出 label，且无 d8 编译 dex，
   故用映射表覆盖常用应用，未收录的回退显示包名）。 */
const APP_NAMES = {
  "com.ss.android.ugc.aweme":"抖音","com.ss.android.ugc.aweme.lite":"抖音极速版",
  "com.tencent.mm":"微信","com.tencent.mobileqq":"QQ","com.tencent.tim":"TIM",
  "com.tencent.tmgp.sgame":"王者荣耀","com.tencent.tmgp.pubgmhd":"和平精英",
  "com.tencent.tmgp.pubgm":"和平精英(国际)","com.tencent.mf.uam":"元梦之星",
  "com.tencent.lolm":"英雄联盟手游","com.miHoYo.Yuanshen":"原神",
  "com.miHoYo.hkrpg":"崩坏：星穹铁道","com.miHoYo.enterprise.NGHSoD":"崩坏3",
  "com.tencent.jkchess":"金铲铲之战","com.netease.party":"蛋仔派对",
  "com.tencent.mobileqqmusic":"QQ音乐","com.netease.cloudmusic":"网易云音乐",
  "com.kugou.android":"酷狗音乐","com.ximalaya.ting.android":"喜马拉雅",
  "com.taobao.taobao":"淘宝","com.tmall.wireless":"天猫","com.jingdong.app.mall":"京东",
  "com.xunmeng.pinduoduo":"拼多多","com.taobao.idlefish":"闲鱼",
  "com.eg.android.AlipayGphone":"支付宝","com.unionpay":"云闪付",
  "com.autonavi.minimap":"高德地图","com.baidu.BaiduMap":"百度地图",
  "com.MobileTicket":"铁路12306","com.sdu.didi.psnger":"滴滴出行",
  "com.sina.weibo":"微博","com.zhihu.android":"知乎","com.xingin.xhs":"小红书",
  "tv.danmaku.bili":"哔哩哔哩","com.smile.gifmaker":"快手","com.kuaishou.nebula":"快手极速版",
  "com.tencent.qqlive":"腾讯视频","com.qiyi.video":"爱奇艺","com.youku.phone":"优酷",
  "com.hunantv.imgo.activity":"芒果TV","air.tv.douyu.android":"斗鱼",
  "com.tencent.qqmusic":"QQ音乐","com.tencent.karaoke":"全民K歌",
  "com.dragon.read":"番茄小说","com.qidian.QDReader":"起点读书",
  "com.UCMobile":"UC浏览器","com.quark.browser":"夸克","com.android.chrome":"Chrome",
  "com.baidu.searchbox":"百度","com.tencent.mtt":"QQ浏览器","com.heytap.browser":"OPPO浏览器",
  "com.baidu.netdisk":"百度网盘","com.alibaba.aliyun":"阿里云",
  "com.wudaokou.hippo":"盒马","com.sankuai.meituan":"美团","com.sankuai.meituan.takeoutnew":"美团外卖",
  "me.ele":"饿了么","com.dianping.v1":"大众点评","ctrip.android.view":"携程",
  "com.Qunar":"去哪儿","com.taobao.trip":"飞猪","com.MobileTicket2":"铁路12306",
  "com.alibaba.android.rimet":"钉钉","com.tencent.wework":"企业微信",
  "com.ss.android.lark":"飞书","com.microsoft.office.officehubrow":"Office",
  "cn.wps.moffice_eng":"WPS Office","com.android.email":"邮件",
  "com.tencent.weishi":"微视","com.tencent.qqpimsecure":"QQ同步助手",
  "com.tencent.android.qqdownloader":"应用宝","com.heytap.market":"OPPO软件商店",
  "com.coolapk.market":"酷安","com.android.vending":"Google Play",
  "com.byxiaorun.detector":"Ruru检测","me.weishu.kernelsu":"KernelSU",
  "de.robv.android.xposed.installer":"Xposed","com.topjohnwu.magisk":"Magisk",
  "com.coloros.gallery3d":"相册","com.oplus.camera":"相机","com.heytap.themestore":"主题商店",
  "com.coloros.soundrecorder":"录音机","com.coloros.calculator":"计算器",
  "com.coloros.alarmclock":"时钟","com.coloros.note":"便签","com.coloros.filemanager":"文件管理",
  "com.coloros.compass2":"指南针","com.coloros.calendar":"日历","com.coloros.shortcuts":"快捷指令",
  "com.baidu.input_oppo":"百度输入法","com.sohu.inputmethod.sogou":"搜狗输入法",
  "com.iflytek.inputmethod":"讯飞输入法","com.google.android.youtube":"YouTube",
  "org.telegram.messenger":"Telegram","com.whatsapp":"WhatsApp",
  "com.facebook.katana":"Facebook","com.instagram.android":"Instagram",
  "com.tencent.map":"腾讯地图","com.tencent.wifimanager":"腾讯WiFi管家",
  "com.netease.newsreader.activity":"网易新闻","com.ss.android.article.news":"今日头条",
  "com.tencent.news":"腾讯新闻","com.sina.news":"新浪新闻",
  "com.achievo.vipshop":"唯品会","com.kaola":"考拉海购","com.jifen.qukan":"趣看点",
  "com.alibaba.aliexpresshd":"速卖通","com.shuqi.controller":"书旗小说",
  "com.qidian.QDReader2":"起点","com.tencent.weread":"微信读书",
};

/* ---------- 性能与内存：胶囊网格（点开进底部面板） ---------- */
const FUNCS = [
  { id:"cpul", panel:"cpulPanel", title:t("thermal"),
    desc:t("thermalDesc") },
  { id:"mem", panel:"memPanel", title:t("memory"),
    desc:t("memDesc") },
  { id:"grec", panel:"grecPanel", title:t("grec"),
    desc:t("grecDesc") },
  { id:"tools", title:t("tools"),
    desc:t("toolsDesc") },
];

// 胶囊底部的实时状态（点亮状态点）。只读，开页后后台取一次，不阻塞首屏。
function setFuncSum(id, text, state) {
  const s = document.getElementById("funcSum_" + id);
  const cap = document.getElementById("func_" + id);
  if (!s || !cap) return;
  s.textContent = text;
  s.className = "ccount" + (state ? " " + state : "");
  const dot = cap.querySelector(".cdot");
  if (dot) dot.className = "cdot" + (state ? " " + state : "");
}
async function loadFuncSums() {
  const r = await exec(
    'sh "' + MODDIR + '/cpulimit.sh" status quick 2>/dev/null | grep -E "^(状态|配置|UNSUPPORTED|LAYER_ON|PLATFORM|CAPPED|CAP_INFO|前台游戏|SKIN_TEMP|ZONE_T)"; echo "===CUT==="; ' +
    'sh "' + MODDIR + '/mem.sh" overview 2>/dev/null; echo "===CUT==="; ' +
    'sh "' + MODDIR + '/gamerec.sh" status 2>/dev/null');
  const [c, m, g] = (r.stdout || "").split("===CUT===");
  const kv = t => { const o = {}; for (const l of (t || "").split("\n")) { const i = l.indexOf("="); if (i > 0) o[l.slice(0, i).trim()] = l.slice(i + 1).trim(); } return o; };
  // 温控
  if (/UNSUPPORTED=1/.test(c)) setFuncSum("cpul", t("unsupported"), "");
  else if (!/状态：运行中/.test(c)) setFuncSum("cpul", t("notEnabled"), "");
  else {
    const t = (c.match(/SKIN_TEMP=(-?\d+)/) || [])[1];
    // 保护温区可能不是机身（新机型上没有 skin-msm-therm）：标出是哪个，否则用户看不懂这个温度
    const zt = (c.match(/ZONE_T=(\S+)/) || [])[1];
    const tt = t ? " · " + (t / 1000).toFixed(1) + "°C" + (zt === "cpu" ? "(CPU)" : "") : "";
    // LAYER_ON 由脚本给（高通=节点解锁+只读锁；天玑=各 policy 上限已放开+governor 已换）。
    // 不能再用「当前上限里有 9999999」猜 —— 天玑压根没有那个节点。
    const unl = /^LAYER_ON=1$/m.test(c);
    const cap = /^CAPPED=1$/m.test(c);
    // 只有在「本应满频」时才提示被压，否则「仅游戏」模式没开游戏时会误报
    const fg = (c.match(/前台游戏 = (\S+)/) || [])[1] || "";
    const md = (c.match(/MODE=(\w+)/) || [])[1] || "game";
    if (unl && cap && (md === "global" || (md === "game" && fg && fg !== "无"))) {
      setFuncSum("cpul", ui("被压制") + tt, "warn");
    }
    else if (unl) setFuncSum("cpul", ui("满频") + tt, "on");
    else setFuncSum("cpul", ui("待命") + tt, "warn");
  }
  // 内存
  const mk = kv(m);
  if (mk.MEMAVAIL_MB) setFuncSum("mem", ui("可用 ") + (mk.MEMAVAIL_MB / 1024).toFixed(1) + " GB", "");
  // 游戏记录
  const gk = kv(g);
  if (gk.ENABLED === "0") setFuncSum("grec", t("disabled"), "");
  else if (gk.CUR) setFuncSum("grec", ui("记录中…"), "on");
  else setFuncSum("grec", (gk.COUNT || 0) + ui(" 局"), gk.RUNNING === "1" ? "on" : "warn");
}
let funcLoaded = { mem:false, grec:false };

function renderFuncGrid() {
  const host = document.getElementById("funcGrid");
  host.innerHTML = "";
  for (const f of FUNCS) {
    const cap = document.createElement("div");
    cap.className = "cap"; cap.id = "func_" + f.id;
    cap.innerHTML =
      '<div class="ctop"><span class="cdot"></span><span class="ctitle">' + esc(f.title) + '</span></div>' +
      '<div class="cdesc">' + esc(f.desc) + '</div>' +
      '<div class="cfoot"><span class="ccount" id="funcSum_' + f.id + '">' + ui("查看 ›") + '</span></div>';
    cap.addEventListener("click", () => openFnPanel(f.id));
    host.appendChild(cap);
  }
}

let fnCurrent = null;
let curPanelEl = null;   // 当前搬进 sheet 的面板元素本身（搬元素，不搬子节点，避免内容混串）

async function openFnPanel(id) {
  const f = FUNCS.find(x => x.id === id);
  if (!f) return;
  if (!f.panel) { if (id === "tools") return openToolsPanel(); return; }
  fnRestore();                 // 先把上一个面板元素归还
  fnCurrent = id;
  const wrap = document.getElementById("sheetBody");
  wrap.innerHTML = "";
  const panel = document.getElementById(f.panel);
  wrap.appendChild(panel);     // 直接搬元素本身（原子操作）
  curPanelEl = panel;
  // 覆盖「先闪默认值、几秒后才读配置」：数据到位前整块遮住 + 禁交互
  //（温控面板已有数据时不再遮：上次的状态直接可见，后台刷新即可）
  if (!(id === "cpul" && cpulLoaded)) panel.classList.add("fn-loading");
  document.getElementById("sheetAll").style.display = "none";
  document.getElementById("sheetSum").textContent = "";
  document.getElementById("sheetTitle").textContent = f.title;
  document.getElementById("sheetMask").classList.add("show");
  document.getElementById("sheet").classList.add("show");
  // 关键：先让 sheet 画出来，再做会阻塞主线程的 ksu.exec（否则首次点击看起来"无反应"）
  await paint();
  const clr = () => panel.classList.remove("fn-loading");
  // 温控：首次打开先只读配置（快），控件马上可操作；状态区随后在后台补上。
  // 之后再打开直接显示上次的状态并后台刷新，不再整块变灰等 status（要采样，约 2 秒）。
  if (id === "cpul") {
    if (cpulLoaded) { clr(); loadCpul().catch(() => {}); }
    else loadCpul({ confOnly: true }).catch(() => {}).then(() => { clr(); return loadCpul(); }).catch(() => {});
  }
  if (id === "mem" && !funcLoaded.mem) { funcLoaded.mem = true; loadMemDetail().catch(clr); }
  else if (id === "mem") { clr(); }
  // 游戏记录每次打开都重读（可能刚玩完一局）
  if (id === "grec") { funcLoaded.grec = true; loadGameRec().catch(clr); }
}

/* 应用选择器（指定应用模式） */
// 动态 label 优先（dumpsys 最近任务里取到的真实应用名），其次内置映射表，最后回退包名
let dynLabels = {};
function appName(p) { return dynLabels[p] || localizedAppName(APP_NAMES[p] || p); }

async function openAppPicker() {
  // 先把当前功能面板元素归还（否则清空 sheetBody 会把它丢掉）
  if (curPanelEl) {
    const store = document.getElementById("panelStore");
    if (store) store.appendChild(curPanelEl);
    curPanelEl = null;
  }
  showLoad(ui("正在读取应用列表…"));
  await paint();
  const r = await exec('pm list packages -3 2>/dev/null | sed "s/package://" | sort');
  const all = (r.stdout || "").split("\n").map(s => s.trim()).filter(Boolean);
  for (const p of cpulApps) if (all.indexOf(p) < 0) all.push(p);
  all.sort();
  const chosen = new Set(cpulApps);
  // 动态取真实应用名：dumpsys 的 taskDescription 里带 label（形如 label="酷安"），
  // 紧跟在 packageName= 之后。这样不用硬编码名字。
  try {
    const lr = await exec(
      'dumpsys activity activities 2>/dev/null | awk \'' +
      ' /packageName=/ { n=split($0,a,"packageName="); split(a[2],b," "); pkg=b[1] }' +
      ' /taskDescription: label="/ { if(match($0,/label="[^"]*"/)){ l=substr($0,RSTART+7,RLENGTH-8); if(l!="null"&&l!=""&&pkg!="") print pkg"|"l } }\''
    );
    for (const ln of (lr.stdout || "").split("\n")) {
      const i = ln.indexOf("|");
      if (i > 0) { const k = ln.slice(0, i).trim(), v = ln.slice(i + 1).trim(); if (k && v) dynLabels[k] = v; }
    }
  } catch (e) {}
  endLoad(true, all.length + t("appsCount"));

  const wrap = document.getElementById("sheetBody");
  wrap.innerHTML = "";
  const holder = document.createElement("div");
  holder.id = "fnHolder";
  holder.innerHTML = ui('<div class="mini" style="border:none">勾选需要满频的应用（可多选）。「指定应用」模式只认勾选的应用；「仅游戏」模式下它作兜底——系统认不出游戏时，勾选的应用在前台也会满频。</div>');

  // 搜索框（155 个应用，方便找）
  const search = document.createElement("input");
  search.type = "text"; search.placeholder = t("searchApps");
  search.style.cssText = "width:calc(100% - 28px);margin:0 14px 8px;padding:9px 12px;border:1px solid var(--line);border-radius:10px;background:transparent;color:var(--fg);font:inherit";
  holder.appendChild(search);

  const list = document.createElement("div");
  list.id = "appPickList";
  holder.appendChild(list);

  function paintList() {
    const q = search.value.trim().toLowerCase();
    list.innerHTML = "";
    for (const p of all) {
      const nm = appName(p);
      if (q && nm.toLowerCase().indexOf(q) < 0 && p.toLowerCase().indexOf(q) < 0) continue;
      const row = document.createElement("label");
      row.className = "row";
      row.innerHTML =
        '<input type="checkbox" ' + (chosen.has(p) ? "checked" : "") + '>' +
        '<div class="body"><div class="name">' + esc(nm) + '</div>' +
        '<div class="pkg">' + esc(p) + '</div></div>';
      row.querySelector("input").addEventListener("change", (e) => {
        if (e.target.checked) chosen.add(p); else chosen.delete(p);
        const c = document.getElementById("appPickCount");
        if (c) c.textContent = t("selectedLabel") + chosen.size;
      });
      list.appendChild(row);
    }
    if (!list.children.length) list.innerHTML = ui('<div class="empty">没有匹配的应用</div>');
  }
  search.addEventListener("input", paintList);
  paintList();

  const bar = document.createElement("div");
  bar.className = "mini action-row";
  bar.style.cssText = "position:sticky;bottom:0;background:var(--card)";
  bar.innerHTML = ui('<button class="primary" id="appPickSave" style="padding:9px 12px">保存选择</button>') +
    ui('<span style="align-self:center" id="appPickCount">已选 ') + chosen.size + '</span>';
  holder.appendChild(bar);
  wrap.appendChild(holder);

  document.getElementById("sheetTitle").textContent = t("selectApps");
  document.getElementById("sheetAll").style.display = "none";
  document.getElementById("sheetSum").textContent = "";
  document.getElementById("sheetMask").classList.add("show");
  document.getElementById("sheet").classList.add("show");
  document.getElementById("appPickSave").addEventListener("click", async () => {
    cpulApps = [...chosen].sort();
    try { localStorage.setItem("cpul.apps", JSON.stringify(cpulApps)); } catch (e) {}
    // 「全局」没有"游戏前台"的概念，保存选择时切到「指定应用」；
    // 「仅游戏 / 指定应用」保持当前模式 —— 仅游戏模式会把勾选的应用当作兜底。
    const mode = cpulMode === "global" ? "apps" : cpulMode;
    cpulMode = mode;
    cpulSyncModeTab();
    try { await cpulWriteConf(mode, { reopen: true }); }
    catch (e) { endLoad(false, t("failColon") + (e && e.message ? e.message : e)); }
  });
}
function cpulShowAppsSum() {
  const el = document.getElementById("cpulAppsSum");
  if (el) el.textContent = cpulApps.length ? (t("selectedLabel") + cpulApps.length + ui(" 个")) : t("notSelected");
}

/* ---------- 分组明细面板 ---------- */
let sheetGi = -1;

function openSheet(gi) {
  sheetGi = gi;
  const g = CATALOG[gi];
  document.getElementById("sheetTitle").textContent = g.title;
  buildSheetBody();
  document.getElementById("sheetMask").classList.add("show");
  document.getElementById("sheet").classList.add("show");
}

function closeSheet() {
  fnRestore();
  sheetGi = -1;
  document.getElementById("sheetAll").style.display = "";
  document.getElementById("sheetMask").classList.remove("show");
  document.getElementById("sheet").classList.remove("show");
}

// 归还面板元素到隐藏的 panelStore，并清空 sheetBody（保证 DOM 状态干净，下次打开正常）
function fnRestore() {
  const store = document.getElementById("panelStore");
  if (curPanelEl && store) store.appendChild(curPanelEl);
  curPanelEl = null;
  const wrap = document.getElementById("sheetBody");
  if (wrap) wrap.innerHTML = "";      // 无条件清空：连选择器等临时内容一并清掉
}

function buildSheetBody() {
  const gi = sheetGi;
  if (gi < 0) return;
  const g = CATALOG[gi];
  const body = document.getElementById("sheetBody");
  body.innerHTML = "";

  const hint = document.createElement("div");
  hint.className = "mini";
  hint.style.borderTop = "none";
  hint.textContent = g.hint;
  body.appendChild(hint);

  for (const it of g.items) {
    const absent = !installed.has(it.pkg);
    const isOff = isBlocked(it);

    const row = document.createElement("label");
    row.className = "row" + (it.risk === "danger" ? " danger" : (it.risk === "warn" ? " warn" : ""));

    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = selected.has(keyOf(it));
    cb.disabled = absent;
    cb.addEventListener("change", () => {
      if (cb.checked) selected.add(keyOf(it)); else selected.delete(keyOf(it));
      refreshCap(gi);
      refreshSheetHead();
      updateCount();
    });

    const b = document.createElement("div");
    b.className = "body";
    let tags = "";
    if (absent) tags += '<span class="tag absent">' + t("notInstalled") + '</span>';
    else if (isOff) tags += '<span class="tag off">' + t("blocked") + '</span>';
    if (it.risk === "warn") tags += '<span class="tag warn">' + t("caution") + '</span>';
    if (it.risk === "danger") tags += '<span class="tag risk">' + t("highRisk") + '</span>';

    b.innerHTML =
      '<div class="name">' + esc(it.label) + tags + '</div>' +
      '<div class="pkg">' + esc(it.cls ? it.cls.split(".").slice(-2).join(".") : it.pkg) + '</div>' +
      '<div class="desc">' + esc(it.desc) + '</div>';

    row.appendChild(cb);
    row.appendChild(b);
    body.appendChild(row);
  }

  // 「云控与遥测」组：在明细面板底部并入云控残留清理入口
  if (g.title === t("cloudTelemetry") && window.CLOUDCLEAN_HTML) {
    const cc = document.createElement("div");
    cc.className = "mini";
    cc.style.borderTop = "1px solid var(--line)";
    cc.innerHTML = window.CLOUDCLEAN_HTML;
    body.appendChild(cc);
    if (window.bindCloudClean) window.bindCloudClean();
  }
  refreshSheetHead();
}

function refreshSheetHead() {
  const gi = sheetGi;
  if (gi < 0) return;
  const g = CATALOG[gi];
  const inst = g.items.filter(it => installed.has(it.pkg));
  const on = inst.filter(it => selected.has(keyOf(it)));
  document.getElementById("sheetSum").textContent = on.length + "/" + inst.length;
  const all = document.getElementById("sheetAll");
  all.disabled = !inst.length;
  all.checked = inst.length > 0 && on.length === inst.length;
  all.indeterminate = on.length > 0 && on.length < inst.length;
}

function updateCount() {
  document.getElementById("count").textContent = t("selectedLabel") + selected.size + (currentLang === "zh" ? " 项" : "");
  // 与上次保存一致时禁用「应用」，避免用户白等一次无意义的写入
  document.getElementById("apply").disabled = sameSet(selected, savedSelected);
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[c]));
}

function sameSet(a, b) {
  if (a.size !== b.size) return false;
  for (const x of a) if (!b.has(x)) return false;
  return true;
}

/* ---------- Apply ---------- */
function buildPackagesTxt() {
  const L = [];
  L.push("# 由「云控拦截」WebUI 生成");
  L.push("# 每行一个包名；在界面中勾选 = 每次开机拦截该项。");
  L.push("");
  for (const g of CATALOG) {
    const on = g.items.filter(it => selected.has(keyOf(it)));
    if (!on.length) continue;
    L.push("# --- " + g.title + " ---");
    for (const it of on) L.push(keyOf(it));
    L.push("");
  }
  return L.join("\n");
}

async function apply() {
  const btn = document.getElementById("apply");
  const old = btn.textContent;
  btn.disabled = true;
  btn.textContent = t("applying");
  try {
    // 0. 勾选与上次保存完全一致 -> 直接返回，连写文件都省掉
    if (sameSet(selected, savedSelected)) { toast(t("noChange")); return; }
    showLoad(t("applyingList"));
    setStep(t("writingList"));
    await paint();          // 先画出弹窗，再执行会阻塞主线程的命令

    // 1. 写入 packages.txt（开机自检清单）
    const content = buildPackagesTxt();
    const b64 = btoa(unescape(encodeURIComponent(content)));
    const w = await exec(
      'echo ' + b64 + ' | base64 -d > "' + MODDIR + '/packages.txt"; ' +
      'chmod 644 "' + MODDIR + '/packages.txt"; echo RC=$?'
    );
    if (!(w.stdout || "").includes("RC=0")) throw new Error(ui("写入清单失败"));

    // 2. 只对「状态与勾选不一致」的条目发 pm 命令。
    //    每个 pm 调用要 0.5~2s，全量发 20 多条会卡十几秒；跳过无变化的可秒回。
    //    包级用 disable-user / enable；组件级用 disable / enable（disable-user
    //    对组件无效，会返回 default 且不写入）。
    const cmds = [];
    const changed = [];
    for (const g of CATALOG) for (const it of g.items) {
      if (!installed.has(it.pkg)) continue;
      const key   = keyOf(it);
      const want  = selected.has(key);      // true = 希望拦截（禁用）
      const isOff = isBlocked(it);          // 当前是否已禁用
      // 只有「状态已一致」且「这次没改勾选」才跳过。勾选有变化的项一律发命令：
      // 状态检测在部分 ROM 上可能读不准（组件状态靠解析 dumpsys），
      // 只信检测会出现「取消勾选了但组件仍被禁用」。pm enable/disable 重复执行无害。
      if (want === isOff && want === savedSelected.has(key)) continue;
      if (it.cls) {
        cmds.push((want ? 'pm disable --user 0 ' : 'pm enable --user 0 ') + key + ' </dev/null');
      } else {
        cmds.push((want ? 'pm disable-user --user 0 ' : 'pm enable --user 0 ') + it.pkg + ' </dev/null');
      }
      changed.push({ it, key, off: want });
    }

    if (!cmds.length) {
      savedSelected = new Set(selected);
      render();
      if (sheetGi >= 0) buildSheetBody();   // 面板开着就同步刷新
      endLoad(true, t("noChangeNeeded"));
      toast(t("alreadyLatest"));
      return;
    }

    setStep(ui("更新 ") + cmds.length + ui(" 个应用…"));
    await paint();          // 每步都要：pm 命令是最慢的一环
    const r = await exec(cmds.join("; ") + '; echo DONE');

    // 3. 本地更新状态，避免再跑两次慢速 pm list
    for (const c of changed) {
      if (c.it.cls) {
        if (c.off) disabledComps.add(c.key); else disabledComps.delete(c.key);
      } else {
        if (c.off) disabled.add(c.it.pkg); else disabled.delete(c.it.pkg);
      }
    }
    savedSelected = new Set(selected);
    render();
    if (sheetGi >= 0) buildSheetBody();     // 「已拦截」标签要跟着更新
    const ok = r.stdout && r.stdout.includes("DONE");
    endLoad(ok, ok ? (t("updated") + changed.length + ui(" 项")) : t("partialFail"));
    toast(ok ? (ui("已应用（更新 ") + changed.length + t("items")) : t("appliedPartial"));
  } catch (e) {
    endLoad(false, t("failColon") + (e && e.message ? e.message : e));
    toast(t("failColon") + (e && e.message ? e.message : e));
  } finally {
    btn.textContent = old;
    // 与应用后的同步状态保持一致：无改动则保持禁用
    btn.disabled = sameSet(selected, savedSelected);
  }
}

async function reset() {
  if (!confirm(t("resetConfirm"))) return;
  selected.clear();
  for (const g of CATALOG) for (const it of g.items) {
    it.checked = g.defaultOn;
    if (g.defaultOn) selected.add(keyOf(it));
  }
  render();
  if (sheetGi >= 0) buildSheetBody();
  await apply();
}


/* ---------- 内存 / CPU 面板 ---------- */
// shell 单引号转义：脚本路径可能含空格/中文/引号，拼进 exec 命令前必须安全包起来。
function shq(s) { return "'" + String(s).replace(/'/g, "'\\''") + "'"; }
let memDetail = { A: [], C: [], R: [], rules: [] };
let memTab = "A";
let memLoaded = false;

/* ---------- 可折叠卡片 ---------- */
function isOpen(id) { return document.getElementById(id).classList.contains("open"); }
function setFold(id, open) {
  document.getElementById(id).classList.toggle("open", open);
  try { localStorage.setItem("fold." + id, open ? "1" : "0"); } catch (e) {}
}
function initFold(id, onOpen) {
  let saved = null;
  try { saved = localStorage.getItem("fold." + id); } catch (e) {}
  const open = saved === null ? false : saved === "1";
  setFold(id, open);
  if (open && onOpen) onOpen();
  return open;
}
function setDot(id, cls, text) {
  const d = document.getElementById(id);
  if (d) d.className = "dot " + cls;
}
function bindFold(ids, onOpen) {
  for (const id of ids) {
    const head = document.querySelector('#' + id + ' > .card-head');
    if (!head) continue;
    head.addEventListener("click", () => {
      const open = !isOpen(id);
      setFold(id, open);
      if (open && onOpen) onOpen(id);
    });
  }
}

// 系统/持久进程不允许从面板杀（杀了会自愈或直接坏事）
const SYS_WHITELIST = new Set([
  "android", "system_server", "com.android.systemui", "com.android.phone",
  "com.android.launcher", "com.android.settings", "com.android.providers.media.module",
  "me.weishu.kernelsu", "com.coloros.assistantscreen"
]);

function mb(kb) { return (kb / 1024).toFixed(0); }

async function loadMemOverview() {
  const r = await exec('sh "' + MODDIR + '/mem.sh" overview');
  // 注：overview 已优化到 ~320ms，且改用 R 状态计数后不再需要 1s 采样窗
  const o = {};
  for (const line of (r.stdout || "").split("\n")) {
    const i = line.indexOf("=");
    if (i > 0) o[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  if (!o.MEMTOTAL_MB) { { const e=$("memHint"); if(e) e.textContent=t("readFailed"); } return; }

  const total = +o.MEMTOTAL_MB, avail = +o.MEMAVAIL_MB;
  const pct = Math.round(avail / total * 100);
  const el = document.getElementById("memPct");
  el.textContent = pct + "%";
  el.style.color = pct < 12 ? "var(--danger)" : (pct < 25 ? "var(--warn)" : "var(--ok)");
  document.getElementById("memAbs").textContent =
    "（" + avail + " / " + total + " MB）";
  const bar = document.getElementById("memBar");
  bar.style.width = Math.min(100, pct) + "%";
  bar.className = pct < 12 ? "bad" : (pct < 25 ? "warn" : "");
  document.getElementById("memFree").textContent = o.MEMFREE_MB + " MB";
  document.getElementById("memZram").textContent = o.ZRAM_MB + " MB";
  document.getElementById("memProcs").textContent = o.PROCS;
  document.getElementById("memLoad").textContent =
    (o.LOAD || "?").split(" ")[0] + " / " + (o.CPUBUSY || "?");
  { const e=$("memHint"); if(e) e.textContent =
    "CPU " + (o.GEAR ? o.GEAR.split(" ").map(v => (v / 1000).toFixed(0) + "MHz").join(" / ") : "?") ; }
  document.getElementById("memNote").textContent =
    o.ZRAM_MB > 1500
      ? ui("zram 占用偏高（") + o.ZRAM_MB + ui("MB），说明后台被换出得较多，可清理一次。")
      : t("memGoodNote");
  // 折叠状态的标题栏状态点
  setDot("memDot", pct < 12 ? "bad" : (pct < 25 ? "warn" : "on"));
  { const e=$("memHint"); if(e) e.textContent = pct + "% · zram " + o.ZRAM_MB + "MB"; }
}

async function loadMemDetail() {
  document.getElementById("detailList").innerHTML = ui('<div class="empty">读取中…</div>');
  { const e=$("detailHint"); if(e) e.textContent = t("sampling"); }
  // 让「读取中…」先画出来：exec 是同步阻塞的，不先让帧的话
  // 用户点开后会看到一段空白，然后一次性蹦出结果。
  await paint();
  // 一次 exec 取两个结果，减少同步阻塞往返；===RULES=== 之后是自动限制规则。
  const r = await exec('sh "' + MODDIR + '/mem.sh" list; echo "===RULES==="; sh "' + MODDIR + '/mem.sh" rule list 2>/dev/null');
  const lines = (r.stdout || "").split("\n");
  memDetail = { A: [], C: [], R: [], rules: [] };
  let inRules = false;
  for (const ln of lines) {
    if (ln === "===RULES===") { inRules = true; continue; }
    const p = ln.split("|");
    if (inRules) {
      if (p[0] === "RULE" && p.length >= 2) memDetail.rules.push(p.slice(1).join("|"));
      continue;
    }
    if (p[0] === "A" && p.length >= 5) memDetail.A.push({ k: p[1], v: +p[2], adj: +p[3], n: +p[4] });
    else if (p[0] === "C" && p.length >= 5) memDetail.C.push({ k: p[1], v: +p[2], n: +p[4] });
    // R|pid|cmdline|cpu千分比 —— root 脚本进程（破解工具/后台脚本常驻烧 CPU 的元凶）。
    // cmdline 含路径含竖线风险小，但 join 安全起见按分隔符还原。
    else if (p[0] === "R" && p.length >= 4) memDetail.R.push({ pid: p[1], k: p.slice(2, -1).join("|"), v: +p[3] });
  }
  memLoaded = true;
  renderDetail();
  const p = document.getElementById("memPanel"); if (p) p.classList.remove("fn-loading");
}

function renderDetail() {
  const host = document.getElementById("detailList");
  const arr = memDetail[memTab];
  { const e=$("detailHint"); if(e) e.textContent =
    memTab === "A" ? (arr.length + t("appsCount")) : (arr.length + t("procs1s")); }
  // A 视图始终渲染：即使没有脚本进程/规则，也要露出「手动添加脚本规则」入口。
  if (!arr.length && memTab !== "A") {
    host.innerHTML = ui('<div class="empty">暂无数据</div>'); return;
  }

  host.innerHTML = "";
  for (const it of arr) {
    const row = document.createElement("div");
    row.className = "prow";

    const b = document.createElement("div");
    b.className = "pb";
    const isPkg = /^[a-zA-Z][\w.]*\.[\w.]+$/.test(it.k) && !it.k.includes("/");
    let sub = "";
    if (memTab === "A") {
      sub = "adj " + it.adj + (it.n > 1 ? " · " + it.n + t("procsCount") : "");
      if (it.adj <= 0) sub += t("fgSys");
      else if (it.adj >= 900) sub += t("bgCache");
    } else {
      sub = memTab === "C" && it.n ? ui("近 1 秒采样") : "";
    }
    b.innerHTML = '<div class="pn">' + esc(it.k) + '</div><div class="ps">' + esc(sub) + '</div>';

    const v = document.createElement("div");
    v.className = "pv";
    v.textContent = memTab === "A" ? (mb(it.v) + " MB") : ((it.v / 10).toFixed(1) + "%");

    row.appendChild(b);
    row.appendChild(v);

    if (memTab === "A" && isPkg) {
      const btn = document.createElement("button");
      btn.className = "sbtn";
      btn.textContent = t("stop");
      const sys = SYS_WHITELIST.has(it.k) || it.adj <= 0;
      if (sys) {
        btn.disabled = true;
        btn.title = ui("系统/前台进程，不建议停止");
      } else {
        btn.addEventListener("click", async () => {
          if (!confirm(t("stopConfirmPrefix") + it.k + ui("？\n\n系统随后可能自动重新拉起它——这是正常行为。"))) return;
          btn.disabled = true; btn.textContent = "…";
          await exec('sh "' + MODDIR + '/mem.sh" kill ' + it.k);
          await loadMemDetail();
          await loadMemOverview();
          toast(ui("已停止 ") + it.k);
        });
      }
      row.appendChild(btn);
    }
    host.appendChild(row);
  }
  // root 脚本进程区（R 类）：破解工具/后台脚本 —— 不在 Android 应用框架里，
  // 一键清理（am kill-all）与 force-stop 都管不到，高 CPU 常驻是"莫名发烫"的常见元凶。
  // 没有脚本进程时也必须显示本区：否则「限制」入口会随列表消失，用户找不到。
  if (memTab === "A") {
    const hd = document.createElement("div");
    hd.className = "memlabel";
    hd.style.cssText = "margin:12px 0 2px;font-size:13px";
    hd.textContent = t("scriptProcs") + memDetail.R.length + ui("）· 系统后台管理不到");
    const tip = document.createElement("div");
    tip.className = "ps";
    tip.style.cssText = memDetail.R.length
      ? "color:var(--warn);font-size:11px;margin:2px 0 6px"
      : "color:var(--muted);font-size:11px;margin:2px 0 6px";
    tip.textContent = memDetail.R.length
      ? t("scriptNote")
      : t("noScriptNote");
    host.appendChild(hd); host.appendChild(tip);

    const tools = document.createElement("div");
    tools.className = "action-row";
    tools.style.cssText = "padding:0 0 8px";
    const add = document.createElement("button");
    add.className = "sbtn";
    add.textContent = t("addScriptRule");
    add.addEventListener("click", async () => {
      const inp = prompt(t("scriptPathPrompt"), "");
      if (!inp) return;
      const p = inp.trim();
      if (p.charAt(0) !== "/") { toast(t("pathMustStart")); return; }
      add.disabled = true; add.textContent = "…";
      const r = await exec('sh "' + MODDIR + '/mem.sh" rule addpath ' + shq(p));
      add.disabled = false; add.textContent = t("addScriptRule");
      const out = (r.stdout || "").trim().split("\n");
      const rule = out.find(x => x.startsWith("RULE="));
      await loadMemDetail();
      toast(rule ? (t("savedAndActive") + rule.slice(5)) : (out[0] || t("processed")));
    });
    tools.appendChild(add);
    host.appendChild(tools);

    for (const it of memDetail.R) {
      const row = document.createElement("div");
      row.className = "prow";
      const b = document.createElement("div");
      b.className = "pb";
      b.innerHTML = '<div class="pn" style="font-size:12px;word-break:break-all">' + esc(it.k) + '</div>' +
        '<div class="ps">PID ' + esc(it.pid) + ui(' · 脚本进程</div>');
      const v = document.createElement("div");
      v.className = "pv";
      v.textContent = (it.v / 10).toFixed(1) + "%";
      v.style.color = it.v >= 500 ? "var(--warn)" : "";
      const acts = document.createElement("div");
      acts.className = "proc-actions";
      // 限制：把脚本进程（及其现有子进程）移进小核 + 最低 CPU 优先级。
      // 展开两个选项，「只限这次」按当前 PID；「以后自动限制」按脚本路径存规则，
      // 进程每次启动 PID 都会变，靠路径匹配才能长期生效。
      const lim = document.createElement("button");
      lim.className = "sbtn";
      lim.textContent = t("limit");
      lim.addEventListener("click", () => {
        const nx = row.nextElementSibling;
        if (nx && nx.classList && nx.classList.contains("limbar")) return;
        const bar = document.createElement("div");
        bar.className = "limbar action-row";
        bar.style.cssText = "padding:8px 14px;border-top:1px dashed var(--line)";
        const once = document.createElement("button");
        once.className = "sbtn"; once.textContent = t("limitOnce");
        once.addEventListener("click", async () => {
          once.disabled = true; once.textContent = "…";
          const r = await exec('sh "' + MODDIR + '/mem.sh" limit ' + it.pid);
          bar.remove();
          await loadMemDetail();
          toast(shellUi((r.stdout || "").trim().split("\n")[0]) || ui("已限制"));
        });
        const auto = document.createElement("button");
        auto.className = "sbtn"; auto.textContent = t("autoLimitLater");
        auto.addEventListener("click", async () => {
          if (!confirm(ui("以后这个脚本每次启动都会自动限制？\n\n") + it.k +
            ui("\n\n方式：只跑小核 + 最低 CPU 优先级，不会杀进程。"))) return;
          auto.disabled = true; auto.textContent = "…";
          const r = await exec('sh "' + MODDIR + '/mem.sh" rule add ' + it.pid);
          const out = (r.stdout || "").trim().split("\n");
          const rule = out.find(x => x.startsWith("RULE="));
          bar.remove();
          await loadMemDetail();
          toast(rule ? (ui("已自动限制：") + rule.slice(5)) : (shellUi(out[0]) || ui("已保存规则")));
        });
        const unl = document.createElement("button");
        unl.className = "sbtn"; unl.textContent = t("unlimit");
        unl.addEventListener("click", async () => {
          unl.disabled = true; unl.textContent = "…";
          const r = await exec('sh "' + MODDIR + '/mem.sh" unlimit ' + it.pid);
          bar.remove();
          await loadMemDetail();
          toast(shellUi((r.stdout || "").trim().split("\n")[0]) || t("processed"));
        });
        const cancel = document.createElement("button");
        cancel.className = "sbtn"; cancel.textContent = t("cancel");
        cancel.addEventListener("click", () => bar.remove());
        bar.appendChild(once); bar.appendChild(auto); bar.appendChild(unl); bar.appendChild(cancel);
        row.after(bar);
      });
      const btn = document.createElement("button");
      btn.className = "sbtn";
      btn.textContent = t("stop");
      btn.addEventListener("click", async () => {
        if (!confirm(ui("停止脚本进程 PID ") + it.pid + ui("？\n\n") + it.k)) return;
        btn.disabled = true; btn.textContent = "…";
        const r = await exec('sh "' + MODDIR + '/mem.sh" killpid ' + it.pid);
        await loadMemDetail();
        await loadMemOverview();
        toast(shellUi((r.stdout || "").trim()) || t("stopped"));
      });
      acts.appendChild(lim); acts.appendChild(btn);
      row.appendChild(b); row.appendChild(v); row.appendChild(acts);
      host.appendChild(row);
    }
  }
  // 已保存的自动限制规则：启动时按路径匹配。始终显示本区（空时给说明），入口不随数据消失。
  if (memTab === "A") {
    const hd = document.createElement("div");
    hd.className = "memlabel";
    hd.style.cssText = "margin:12px 0 2px;font-size:13px";
    hd.textContent = t("savedRulesLabel") + memDetail.rules.length + "）";
    const tip = document.createElement("div");
    tip.className = "ps";
    tip.style.cssText = "color:var(--muted);font-size:11px;margin:2px 0 6px";
    tip.textContent = memDetail.rules.length
      ? t("rulesNote")
      : t("noRulesNote");
    host.appendChild(hd); host.appendChild(tip);
    memDetail.rules.forEach((path, idx) => {
      const row = document.createElement("div");
      row.className = "prow";
      const b = document.createElement("div");
      b.className = "pb";
      b.innerHTML = '<div class="pn" style="font-size:12px;word-break:break-all">' + esc(path) + '</div>' +
        ui('<div class="ps">启动时自动限制</div>');
      const btn = document.createElement("button");
      btn.className = "sbtn";
      btn.textContent = t("delete");
      btn.addEventListener("click", async () => {
        if (!confirm(ui("删除这条自动限制规则？\n\n") + path + ui("\n\n删除后会恢复这条规则已限制的进程，此后启动的进程不再受限。"))) return;
        btn.disabled = true; btn.textContent = "…";
        const r = await exec('sh "' + MODDIR + '/mem.sh" rule del ' + (idx + 1));
        await loadMemDetail();
        toast(shellUi((r.stdout || "").trim().split("\n")[0]) || t("deleted"));
      });
      row.appendChild(b); row.appendChild(btn);
      host.appendChild(row);
    });
  }
}

async function memClean() {
  const btn = document.getElementById("memClean");
  btn.disabled = true; btn.textContent = t("cleaning");
  try {
    showLoad(t("cleaningBg"));
    setStep(ui("回收缓存进程…"));
    await paint();
    const r = await exec('sh "' + MODDIR + '/mem.sh" clean');
    setStep(ui("刷新数据…"));
    await paint();
    await loadMemOverview();
    if (memLoaded) await loadMemDetail();
    const out = (r.stdout || "").trim();
    const m = out.match(/可用内存 (\d+)MB -> (\d+)MB/);
    endLoad(true, m ? (ui("可用 ") + m[1] + "MB → " + m[2] + "MB") : t("cleaned"));
    toast(ui("已清理后台"));
  } catch (e) {
    endLoad(false, t("failColon") + (e && e.message ? e.message : e));
  } finally {
    btn.disabled = false; btn.textContent = t("cleanBg");
  }
}

/* ---------- CPU 上限解除 ---------- */
let cpulLoaded = false, cpulConf = {}, cpulApplied = 0, cpulOrigTemp = 55000, cpulMode = "game";
let cpulSmartEnable = 0, cpulDailyProfile = "auto", cpulAffinityEnable = 0, cpulStatusRaw = "", cpulApplyPending = false;
// 游戏热预算（实验，v01.7.75）：大核稳健档 / GPU 过热保护 / 防掉帧变暗 / GPU 实验上限
let cpulSweet = 0, cpulGuard = 0, cpulGuardTemp = 60000, cpulCap = "off";
let cpulDispGuard = 0, cpulDispGuardTemp = 51500;
let cpulGpuAction = "sweet";
// 滑杆当前值缓存（input 事件维护；dirty 判断读它，不读 DOM 避免强制布局）
let cpulTempVal = 55000, cpulTempCpuVal = 80000;

let cpulSmartSyncedSig = "";
function cpulSyncSmart() {
  const sig = [cpulSmartEnable, cpulDailyProfile, cpulAffinityEnable, cpulApplyPending,
    cpulConf.SMART_ENABLE, cpulConf.DAILY_PROFILE, cpulConf.AFFINITY_ENABLE].join("|");
  if (sig === cpulSmartSyncedSig) return;
  cpulSmartSyncedSig = sig;
  const smart = document.getElementById("cpulSmartToggle");
  const daily = document.getElementById("cpulDailyToggle");
  const aff = document.getElementById("cpulAffinityToggle");
  if (smart) {
    smart.textContent = t("smartLabel") + (cpulSmartEnable ? ui("开") : ui("关"));
    smart.className = "tab" + (cpulSmartEnable ? " on" : "");
  }
  if (daily) {
    daily.textContent = t("dailyLabel") + (cpulDailyProfile === "off" ? ui("关") : t("auto"));
    daily.className = "tab" + (cpulDailyProfile !== "off" ? " on" : "");
  }
  if (aff) {
    aff.textContent = t("threadAffLabel") + (cpulAffinityEnable ? ui("开") : ui("关"));
    aff.className = "tab" + (cpulAffinityEnable ? " on" : "");
  }
  const tag = document.getElementById("cpulSmartTag");
  if (tag) {
    const dirty = cpulSmartEnable !== (cpulConf.SMART_ENABLE === "1" ? 1 : 0)
      || cpulDailyProfile !== (cpulConf.DAILY_PROFILE === "off" ? "off" : "auto")
      || cpulAffinityEnable !== (cpulConf.AFFINITY_ENABLE === "1" ? 1 : 0);
    tag.textContent = cpulApplyPending ? t("pending") : (dirty ? ui("待保存") : (cpulSmartEnable ? ui("已开启") : t("off")));
  }
  cpulSyncHeat();
}

// 游戏热预算开关的按钮/标签同步；dirty 判断与序列化共用同一套归一化。
function cpulHeatNorm() {
  return {
    sweet: cpulConf.GAME_CPU_SWEET === "hw" ? 1 : 0,
    guard: cpulConf.GPU_GUARD === "1" ? 1 : 0,
    guardTemp: parseInt(cpulConf.GPU_GUARD_TEMP || "60000", 10) || 60000,
    dispGuard: cpulConf.DISP_GUARD === "1" ? 1 : 0,
    dispGuardTemp: parseInt(cpulConf.DISP_GUARD_TEMP || "51500", 10) || 51500,
    cap: (cpulConf.GAME_GPU_CAP === "615000000" || cpulConf.GAME_GPU_CAP === "680000000")
      ? cpulConf.GAME_GPU_CAP : "off",
    gpuAction: (cpulConf.GPU_GUARD_ACTION === "neutral") ? "neutral" : "sweet",
  };
}
let cpulHeatSyncedSig = "";
function cpulSyncHeat() {
  // 脏检查：热预算相关状态没变就跳过整段 DOM 重刷。
  // 点「智能调和」等无关开关时不再连带重刷热预算 8 个控件（点击卡顿的主源）。
  const sig = [cpulSweet, cpulGuard, cpulGuardTemp, cpulDispGuard, cpulDispGuardTemp,
    cpulCap, cpulGpuAction, cpulApplyPending, cpulConf.GAME_CPU_SWEET, cpulConf.GPU_GUARD,
    cpulConf.GPU_GUARD_TEMP, cpulConf.GPU_GUARD_ACTION, cpulConf.DISP_GUARD,
    cpulConf.DISP_GUARD_TEMP, cpulConf.GAME_GPU_CAP].join("|");
  if (sig === cpulHeatSyncedSig) return;
  cpulHeatSyncedSig = sig;
  const sweet = document.getElementById("cpulSweetToggle");
  const guard = document.getElementById("cpulGuardToggle");
  if (sweet) {
    sweet.textContent = ui("大核：") + (cpulSweet ? ui("稳健档") : ui("满频"));
    sweet.className = "tab" + (cpulSweet ? " on" : "");
  }
  if (guard) {
    guard.textContent = t("gpuGuardLabel") + (cpulGuard ? ui("开") : ui("关"));
    guard.className = "tab" + (cpulGuard ? " on" : "");
  }
  const slider = document.getElementById("cpulGuardTemp");
  if (slider) {
    slider.value = cpulGuardTemp;
    document.getElementById("cpulGuardTempVal").textContent = (cpulGuardTemp / 1000).toFixed(1) + "°C";
  }
  const disp = document.getElementById("cpulDispToggle");
  if (disp) {
    disp.textContent = t("dispGuardLabel") + (cpulDispGuard ? ui("开") : ui("关"));
    disp.className = "tab" + (cpulDispGuard ? " on" : "");
  }
  const dslider = document.getElementById("cpulDispTemp");
  if (dslider) {
    dslider.value = cpulDispGuardTemp;
    document.getElementById("cpulDispTempVal").textContent = (cpulDispGuardTemp / 1000).toFixed(1) + "°C";
  }
  const caps = { cpulCapOff: cpulCap === "off", cpulCap615: cpulCap === "615000000", cpulCap680: cpulCap === "680000000" };
  for (const id in caps) {
    const el = document.getElementById(id);
    if (el) el.className = "tab" + (caps[id] ? " on" : "");
  }
  const act = document.getElementById("cpulGpuActionToggle");
  if (act) {
    act.textContent = t("gpuActionLabel") + (cpulGpuAction === "neutral" ? ui("整体降频") : ui("稳健档"));
    act.className = "tab" + (cpulGpuAction === "neutral" ? " on" : "");
  }
  // 预设高亮：GPU 型 = 稳健档+防掉帧变暗；关闭 = 全关。带高级项（GPU 过热/GPU 上限）不算纯净预设。
  const pg = document.getElementById("cpulPresetGpu");
  if (pg) pg.className = "tab" + (cpulSweet && cpulDispGuard && !cpulGuard && cpulCap === "off" ? " on" : "");
  const po = document.getElementById("cpulPresetOff");
  if (po) po.className = "tab" + (!cpulSweet && !cpulGuard && !cpulDispGuard && cpulCap === "off" ? " on" : "");
  const tag = document.getElementById("cpulHeatTag");
  if (tag) {
    const n = cpulHeatNorm();
    const dirty = cpulSweet !== n.sweet || cpulGuard !== n.guard
      || cpulGuardTemp !== n.guardTemp || cpulCap !== n.cap
      || cpulDispGuard !== n.dispGuard || cpulDispGuardTemp !== n.dispGuardTemp;
    const any = cpulSweet || cpulGuard || cpulDispGuard || cpulCap !== "off";
    tag.textContent = cpulApplyPending ? ui("实验 · 待应用")
      : (dirty ? ui("实验 · 待保存") : (any ? ui("实验 · 已开启") : ui("实验 · 全关")));
  }
}
// 温区：auto = 交给脚本自动挑（首选 skin-msm-therm，没有就用 CPU 结温，再没有退外壳）
//       skin = 用户指定机身表面；换到没有该温区的机器上脚本仍会退回自动
// shell_front 不再作为可选项：实测它在外壳 54°C 时只有 37~40°C，甚至同值不动，选了等于没有保护。
// 顺带把旧配置里的 shell_front 迁到 auto，否则老用户升级后会停在一个没用的选项上。
let cpulZone = "auto";
let cpulAppliedZone = "auto";
// CPU 结温档阈值：与 TEMP 各管一档，必须分开存，否则从 CPU 结温机型切到机身机型时数值会串档
let cpulOrigCpuTemp = 80000, cpulAppliedCpuTemp = 80000;
// 当前保护温区属于哪一档（cpu / skin），由 cpulimit.sh status 的 ZONE_T= 更新。
// 「按游戏设温度阈值」用它决定基准是 TEMP 还是 TEMP_CPU。
let cpulProtZone = "skin";
let cpulApps = [], cpulAppliedApps = [];
try { cpulApps = JSON.parse(localStorage.getItem("cpul.apps") || "[]"); } catch (e) { cpulApps = []; }
cpulAppliedApps = cpulApps.slice();

function cpulSyncModeTab() {
  document.getElementById("cpulModeGlobal").className = "tab" + (cpulMode === "global" ? " on" : "");
  document.getElementById("cpulModeGame").className = "tab" + (cpulMode === "game" ? " on" : "");
  document.getElementById("cpulModeApps").className = "tab" + (cpulMode === "apps" ? " on" : "");
  const w = document.getElementById("cpulAppsWrap");
  if (w) w.style.display = (cpulMode === "apps" || cpulMode === "game") ? "block" : "none";
  cpulShowAppsSum();
}

function cpulPickTab(onId, ids) {
  for (const id of ids) document.getElementById(id).className = "tab" + (id === onId ? " on" : "");
}
function cpulSyncPreset() {
  const v = cpulTempVal;   // 用缓存，不读 DOM（滑杆拖动时每 tick 都会进这里）
  const ids = ["cpulPresetCool", "cpulPresetStd", "cpulPresetHot"];
  cpulPickTab(v === 50000 ? "cpulPresetCool" : (v === 55000 ? "cpulPresetStd" : (v === 60000 ? "cpulPresetHot" : "")), ids);
}
function cpulSyncZoneTab() {
  cpulPickTab(cpulZone === "skin-msm-therm" ? "cpulZoneSkin" : "cpulZoneAuto", ["cpulZoneAuto", "cpulZoneSkin"]);
  document.getElementById("cpulZoneTag").textContent =
    cpulZone === "skin-msm-therm" ? ui("指定机身") : t("auto");
}

// 配置文本 → 键值（去掉注释行和行内注释）
function cpulParseConf(text) {
  const cfg = {};
  for (const raw of (text || "").split("\n")) {
    const line = raw.split("#")[0];
    const i = line.indexOf("=");
    if (i > 0) cfg[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return cfg;
}

// 可编辑状态的签名。自动刷新发出请求前记一份，结果回来时若变了，说明用户在刷新
// 在途期间改过（status 要采样，约 2 秒）→ 保留用户改动，只更新状态区和「已生效」基线。
function cpulEditSig() {
  return [cpulTempVal, cpulTempCpuVal, cpulMode, cpulZone, cpulApps.join(","),
    cpulSmartEnable, cpulDailyProfile, cpulAffinityEnable,
    cpulSweet, cpulGuard, cpulGuardTemp, cpulDispGuard, cpulDispGuardTemp, cpulGpuAction, cpulCap].join("|");
}

let cpulStatusLoaded = false;   // 状态区是否已有真实数据（首次打开时先显示「读取中…」）
// 把设备读回的配置/状态套到界面上。
//   st = null：只有配置（打开面板时先读配置让控件可操作），状态区不动
//   keepEdits：用户有未保存改动 → 不覆盖可编辑状态，只更新基线和状态区
function cpulApplyData(cfg, st, appsRaw, keepEdits) {
  cpulConf = cfg; cpulLoaded = true;
  if (st !== null) {
    cpulStatusRaw = st; cpulStatusLoaded = true;
    const currentSig = (st.match(/^CONF_SIG=(.*)$/m) || [])[1] || "";
    const appliedSig = (st.match(/^APPLIED_CONF_SIG=(.*)$/m) || [])[1] || "";
    cpulApplyPending = cfg.ENABLE === "1" && (!/状态：运行中/.test(st) || !currentSig || currentSig !== appliedSig);
  }
  if (!keepEdits) {
    cpulSmartEnable = cfg.SMART_ENABLE === "1" ? 1 : 0;
    cpulDailyProfile = cfg.DAILY_PROFILE === "off" ? "off" : "auto";
    cpulAffinityEnable = cfg.AFFINITY_ENABLE === "1" ? 1 : 0;
    // 游戏热预算：非法值一律回落安全默认（与脚本 load_conf 同一套规则）
    cpulSweet = cfg.GAME_CPU_SWEET === "hw" ? 1 : 0;
    cpulGuard = cfg.GPU_GUARD === "1" ? 1 : 0;
    const gt = parseInt(cfg.GPU_GUARD_TEMP || "60000", 10);
    cpulGuardTemp = (gt >= 50000 && gt <= 65000) ? gt : 60000;
    cpulDispGuard = cfg.DISP_GUARD === "1" ? 1 : 0;
    const dt = parseInt(cfg.DISP_GUARD_TEMP || "51500", 10);
    cpulDispGuardTemp = (dt >= 48000 && dt <= 58000) ? dt : 51500;
    cpulGpuAction = (cfg.GPU_GUARD_ACTION === "neutral") ? "neutral" : "sweet";
    cpulCap = (cfg.GAME_GPU_CAP === "615000000" || cfg.GAME_GPU_CAP === "680000000")
      ? cfg.GAME_GPU_CAP : "off";
    cpulMode = (cfg.MODE === "game" || cfg.MODE === "apps") ? cfg.MODE : "global";
  }
  // 「指定应用」以设备上的 cpulimit.apps 为准（仅游戏模式下它也生效），同步回
  // localStorage，避免换浏览器/清缓存后界面和设备实际生效的不一致。
  if (appsRaw !== undefined) {
    const devApps = (appsRaw || "").split("\n").map(s => s.trim()).filter(Boolean);
    cpulAppliedApps = devApps.slice();
    if (!keepEdits) {
      cpulApps = devApps.slice();
      try { localStorage.setItem("cpul.apps", JSON.stringify(cpulApps)); } catch (e) {}
    }
  }
  // 只有明确写了 skin-msm-therm 才算「指定机身」；shell_front 是旧配置里的无效选项，迁到自动
  cpulAppliedZone = cfg.ZONE === "skin-msm-therm" ? "skin-msm-therm" : "auto";
  const temp = parseInt(cfg.TEMP || "55000", 10);
  cpulOrigTemp = temp; cpulApplied = temp;
  const cpuTemp = parseInt(cfg.TEMP_CPU || "80000", 10);
  cpulOrigCpuTemp = cpuTemp; cpulAppliedCpuTemp = cpuTemp;
  if (!keepEdits) {
    cpulZone = cpulAppliedZone;
    cpulTempVal = temp; cpulTempCpuVal = cpuTemp;
    document.getElementById("cpulTemp").value = temp;
    document.getElementById("cpulTempVal").textContent = (temp / 1000).toFixed(1) + "°C";
    document.getElementById("cpulTempCpu").value = cpuTemp;
    document.getElementById("cpulTempCpuVal").textContent = (cpuTemp / 1000).toFixed(1) + "°C";
  }
  // 热预算区要在这里直接同步：cpulSyncSmart 自己有脏检查，状态没变时会直接返回、
  // 不往下调 cpulSyncHeat，开关文字会停在旧值（界面显示「开」、实际状态已是「关」）。
  cpulSyncSmart(); cpulSyncHeat(); cpulSyncPreset(); cpulSyncZoneTab(); cpulSyncModeTab();
  if (st !== null) renderCpul(st);
  else if (!cpulStatusLoaded) {
    document.getElementById("cpulState").textContent = t("reading");
    document.getElementById("cpulTempRead").textContent = "—";
  }
  updateCpulBtn();
}

// 读设备。默认读「配置 + 状态 + 应用列表」；{ confOnly: true } 只读配置和应用列表
//（status 要采样 10 次、约 2 秒；打开面板时先用它让控件可操作，状态随后补上）。
async function loadCpul(opts) {
  const confOnly = !!(opts && opts.confOnly);
  const sig0 = cpulEditSig();
  const r = await exec(confOnly
    ? 'cat "' + MODDIR + '/cpulimit.conf" 2>/dev/null; echo "===APPS==="; ' +
      'cat "' + MODDIR + '/cpulimit.apps" 2>/dev/null'
    : 'cat "' + MODDIR + '/cpulimit.conf" 2>/dev/null; echo "===CUT==="; ' +
      'sh "' + MODDIR + '/cpulimit.sh" status quick 2>/dev/null; echo "===APPS==="; ' +
      'cat "' + MODDIR + '/cpulimit.apps" 2>/dev/null');
  const out = r.stdout || "";
  let cfg, st = null, appsRaw;
  if (confOnly) {
    const [conf, apps] = out.split("===APPS===");
    cfg = cpulParseConf(conf); appsRaw = apps;
  } else {
    const [conf, rest] = out.split("===CUT===");
    const [status, apps] = (rest || "").split("===APPS===");
    cfg = cpulParseConf(conf); st = status || ""; appsRaw = apps;
  }
  cpulApplyData(cfg, st, appsRaw, cpulEditSig() !== sig0);
  const p = document.getElementById("cpulPanel"); if (p) p.classList.remove("fn-loading");
}

function renderCpul(st) {
  const en = cpulConf.ENABLE === "1";
  const running = /状态：运行中/.test(st);
  // LAYER_ON 由脚本给（高通=节点解锁+只读锁；天玑=各 policy 上限已放开+governor 已换）。
  // 不能再用「当前上限里有 9999999」判断 —— 天玑没有 msm_performance 这个节点。
  const unlocked = /^LAYER_ON=1$/m.test(st);
  const isMtk = /^PLATFORM=mtk$/m.test(st);
  // 中大核上限是否顶到硬件上限（脚本给的 CAPPED/CAP_INFO）；小核不参与警告。
  // 各簇原始值仍如实显示，不能用节点值代替实际频率。
  const capped = /^CAPPED=1$/m.test(st);
  const capInfo = (st.match(/^CAP_INFO=(.*)$/m) || [])[1] || "";
  // 每核显示「上限 / 硬件上限」：一眼看出有没有被压（上限=硬件上限即满频）
  // status 行形如： cpu7   1843200 /   864000 /  3187200
  // status 里每个 policy 一行："  cpu0  1200000 / 800000 / 2000000"。
  // 标签不再写死 cpu0/4/7：不同平台簇划分不同（天玑常有 0/4/7 之外的组合）。
  const cores = [];
  for (const line of st.split("\n")) {
    const m = line.match(/^\s*cpu(\d+)\s+(\d+)\s*\/\s*(\d+)\s*\/\s*(\d+)\s*$/);
    if (m) cores.push({ cpu: +m[1], max: +m[2], cur: +m[3], hw: +m[4] });
  }
  const MHz = v => (v / 1000).toFixed(0);
  // 按本机实际簇数生成格子，不再写死 3 格。
  // ★ 之前写死 3 格，只有 2 个 CPU 簇的机型（实测 PMS110/canoe：policy0=cpu0-5、policy6=cpu6-7）
  //   第三格永远空着显示「—」，用户以为少了一簇/数据丢了。簇数由 status 输出决定。
  const grid = document.getElementById("cpulGrid");
  if (grid) {
    // 先删掉旧的簇格子（保留温度那格）
    grid.querySelectorAll("[data-cluster]").forEach(el => el.remove());
    cores.forEach((o, i) => {
      const d = document.createElement("div");
      d.setAttribute("data-cluster", "1");
      const k = document.createElement("div"); k.className = "k";
      // 一格三行：上限（系统给的调度上限）/ 实频（此刻真在跑的）/ 硬件上限。
      // ★ 上限≠实频：上限贴着硬件上限只说明"系统允许跑高"，实频才是真在跑的
      //（浏览器前台时大核上限 89% 但实频只有 27%，旧格子只显示上限会被读成"满频"）。
      k.classList.add("cluster-label");
      k.textContent = ui("簇") + (i + 1) + " · cpu" + o.cpu + "\n" + t("limitCurHw").trim();
      const v = document.createElement("div"); v.className = "v";
      v.classList.add("cluster-freq");
      v.textContent = MHz(o.max) + " / " + MHz(o.cur) + " / " + MHz(o.hw);
      const unit = document.createElement("span"); unit.className = "cluster-unit";
      unit.textContent = currentLang === "ru" ? " МГц" : " MHz"; v.appendChild(unit);
      // 上限顶到硬件上限=绿（系统允许满频）；上限被压=黄（想跑也跑不高）
      v.style.color = o.max >= o.hw ? "var(--ok)" : "var(--warn)";
      // 双进度条：上限条（系统允许跑多高）+ 实频条（此刻真在跑多高）。
      // 一眼区分"允许跑高"和"真在跑高"——浏览器前台时上限条 89% 但实频条只有 27%。
      const mkbar = (pct, cls) => {
        const b = document.createElement("div"); b.className = "cpubar";
        const i = document.createElement("i");
        i.className = cls;
        i.style.width = Math.min(100, Math.max(0, pct)) + "%";
        b.appendChild(i); return b;
      };
      const capPct = Math.round(o.max / o.hw * 100), curPct = Math.round(o.cur / o.hw * 100);
      d.appendChild(k); d.appendChild(v);
      d.appendChild(mkbar(capPct, "cap" + (o.max < o.hw ? " warn" : "")));
      d.appendChild(mkbar(curPct, "cur"));
      const sub = document.createElement("div");
      sub.className = "k"; sub.style.fontSize = "11px"; sub.style.marginTop = "2px";
      sub.textContent = t("limitLabel") + capPct + ui("% · 实频 ") + curPct + "%";
      d.appendChild(sub);
      // 插到温度格之前，保持「簇…簇 温度」的顺序
      const temp = document.getElementById("cpulTempReadK");
      grid.insertBefore(d, temp ? temp.parentNode : null);
    });
  }
  // 当前保护温区读数：显示模块实际用的那个温区的名字与温度（可能不是机身）
  const zu = (st.match(/ZONE_USED=(\S+)/) || [])[1] || "";
  const zt = (st.match(/ZONE_T=(\S+)/) || [])[1] || "";
  if (zt) cpulProtZone = zt;   // 供「按游戏设阈值」判断该用哪一档基准
  const skin = (st.match(/SKIN_TEMP=(-?\d+)/) || [])[1];
  const shell = (st.match(/SHELL_TEMP=(-?\d+)/) || [])[1];
  const c = v => (v === undefined || v === "") ? "—" : (v / 1000).toFixed(1) + "°C";
  const usedCpu = zt === "cpu" && skin;
  const kun = document.getElementById("cpulTempReadK");
  if (kun) kun.textContent = (skin && zu) ? (ui("保护温区 ") + zu) : t("skinShell");
  document.getElementById("cpulTempRead").textContent = usedCpu
    ? (c(skin) + ui("（CPU 结温）"))
    : (skin || shell ? (c(skin) + " / " + c(shell)) : "—");
  document.getElementById("cpulTempTag").textContent =
    (parseInt(cpulConf.TEMP || "55000", 10) / 1000).toFixed(1) + " / " +
    (parseInt(cpulConf.TEMP_CPU || "80000", 10) / 1000).toFixed(1) + "°C";
  // 状态点与文案：性能 / 日常 / 中立 / 过热 / 写入冲突分别展示。
  const hint = shellUi((st.match(/^STATE_HINT=(.*)$/m) || [])[1] || "");
  const smartState = (st.match(/^SMART_STATE=(.*)$/m) || [])[1] || "";
  const smartReason = (st.match(/^SMART_REASON=(.*)$/m) || [])[1] || "";
  const smartError = (st.match(/^LAST_ERROR=(.*)$/m) || [])[1] || "";
  const perfVerified = /^PERF_VERIFIED=1$/m.test(st);
  const dailyVerified = /^DAILY_VERIFIED=1$/m.test(st);
  const affVerified = /^AFFINITY_VERIFIED=1$/m.test(st);
  if (/UNSUPPORTED=1/.test(st)) {
    setDot("cpulDot", "off");
    document.getElementById("cpulState").textContent = t("unsupported");
    document.getElementById("cpulInfo").textContent = hint;
    for (const id of ["cpulApply", "cpulStop"]) { const b = document.getElementById(id); if (b) b.disabled = true; }
    return;
  }
  const fgName = ((st.match(/前台游戏 = (\S+)/) || [])[1] || "");
  const mode = cpulConf.MODE || "game";
  const shouldBeHot = mode === "global"? /状态：运行中/.test(st)
    : (mode === "game" ? (fgName && fgName !== "无") : false);
  let smartText = "";
  if (!running) {
    setDot("cpulDot", "off"); document.getElementById("cpulState").textContent = t("notEnabled");
  } else if (smartState === "HOT") {
    setDot("cpulDot", "warn"); document.getElementById("cpulState").textContent = t("overheatProtected");
    smartText = ui("温度达到阈值，性能/日常/线程改动均已撤销");
  } else if (smartState === "SENSOR_FAULT") {
    setDot("cpulDot", "warn"); document.getElementById("cpulState").textContent = t("sensorFault");
    smartText = ui("读不到可信温度，禁止解除频率限制");
  } else if (smartState === "GPU_HOT") {
    setDot("cpulDot", "on");
    if (smartReason === "disp_hot_yield") {
      document.getElementById("cpulState").textContent = t("dispDown");
      smartText = ui("机身温度接近屏幕降档线（降刷新率/变暗），已整体降频加速降温");
    } else {
      document.getElementById("cpulState").textContent = t("gpuHotDown");
      smartText = ui("GPU 温度过热，大核已降频；降温后自动恢复");
    }
  } else if (smartReason === "daily_conflict") {
    setDot("cpulDot", "warn"); document.getElementById("cpulState").textContent = t("dailyConflict");
    smartText = ui("检测到外部服务改写，不再反复抢写");
  } else if (smartState === "DAILY" && dailyVerified) {
    setDot("cpulDot", "on"); document.getElementById("cpulState").textContent = t("dailyActive");
    smartText = ui("非游戏状态，正在限制 CPU 最高频率");
  } else if (smartState === "PERF" && !perfVerified && cpulSmartEnable) {
    setDot("cpulDot", "warn"); document.getElementById("cpulState").textContent = t("perfNotActive");
    smartText = shellUi(smartError) || ui("频率设置未能生效，保持系统调度并自动重试");
  } else if (unlocked && capped && shouldBeHot) {
    setDot("cpulDot", "warn"); document.getElementById("cpulState").textContent = t("notFullFreq");
  } else if (unlocked) {
    setDot("cpulDot", "on"); document.getElementById("cpulState").textContent = isMtk ? ui("已解除钉频") : ui("已满频");
  } else {
    setDot("cpulDot", "warn"); document.getElementById("cpulState").textContent =
      smartReason === "no_verified_daily" ? ui("日常系统调度") : (hint || ui("待命（条件未满足）"));
  }
  if (affVerified) smartText = (smartText ? smartText + " · " : "") + ui("线程优化已生效");
  if (smartError && smartReason !== "daily_conflict") smartText = (smartText ? smartText + " · " : "") + shellUi(smartError);
  document.getElementById("cpulSmartInfo").textContent = smartText ||
    t("threadRuleNote");
  cpulSyncSmart();
  cpulSyncModeTab();
  updateCpulBtn();
  // 底部一行说明：原来直接贴 status 原文（8 个核心的原始数值），看不懂。改成人话。
  const gameOff = /disable_cpufreq_limit=1/.test(st);
  // 出厂上限只在高通那份 status 里有（形如 "7:1843200 …"）。
  // 天玑没有那个节点，用本机最大簇的"上限/硬件上限"代替，别显示空。
  const bak = ((st.match(/出厂备份：(.*)/) || [])[1] || "").trim();
  const big = (bak.match(/7:(\d+)/) || [])[1];
  const topCore = cores.length ? cores[cores.length - 1] : null;
  const topTxt = big ? ui("出厂大核上限 ") + (big / 1000).toFixed(0) + " MHz"
    : (topCore ? ui("最大簇 ") + MHz(topCore.max) + " / " + MHz(topCore.hw) + " MHz" : "");
  document.getElementById("cpulInfo").textContent = [
    ui("前台游戏：") + (fgName && fgName !== "无" ? grecName(fgName) : ui("无")),
    ui("游戏场景限频：") + (gameOff ? ui("已解除") : ui("系统控制")),
    topTxt,
    // 只在「本应满频」且中大核未达上限时提示；小核不参与。
    (capped && capInfo && shouldBeHot) ? ui("中/大核未满：") + capInfo.replace(/(\d+):(\d+%)/g, ui("$1 组 $2")) : "",
  ].filter(Boolean).join(" · ");
  // 游戏热预算现场（高通 status 才有 GPU 行；天玑/未开启时回落说明文案）
  const heatEl = document.getElementById("cpulHeatInfo");
  if (heatEl) {
    const gm = st.match(/^GPU：温度 (\d+) 上限 (\d+) 热档 (\d+)/);
    heatEl.textContent = gm
      ? "GPU " + (parseInt(gm[1], 10) / 1000).toFixed(1) + ui("°C · 上限 ") + (parseInt(gm[2], 10) / 1e6).toFixed(0) + ui("MHz · 热档 ") + gm[3]
        + (parseInt(gm[2], 10) < 680000000 ? ui("（厂商温控已压低）") : "")
      : t("heatBudgetNote");
  }
}

function cpulHasUnsavedChanges() {
  // ★ 用缓存变量（滑杆 input 事件里已维护），不读 DOM：这个函数被每个开关点击
  //   和 5s 自动刷新调用，同步读 4 个滑杆值会强制布局，是点击卡顿的一部分。
  const temp = cpulTempVal, tempCpu = cpulTempCpuVal;
  const guardTemp = cpulGuardTemp, dispTemp = cpulDispGuardTemp;
  const appsChanged = cpulMode === "apps" && JSON.stringify(cpulApps) !== JSON.stringify(cpulAppliedApps);
  const confZone = (!cpulConf.ZONE || cpulConf.ZONE === "auto" || cpulConf.ZONE === "shell_front")
    ? "auto" : cpulConf.ZONE;
  const n = cpulHeatNorm();
  return temp !== cpulApplied || tempCpu !== cpulAppliedCpuTemp
    || cpulMode !== (cpulConf.MODE || "game")
    || cpulZone !== confZone || appsChanged
    || cpulSmartEnable !== (cpulConf.SMART_ENABLE === "1" ? 1 : 0)
    || cpulDailyProfile !== (cpulConf.DAILY_PROFILE === "off" ? "off" : "auto")
    || cpulAffinityEnable !== (cpulConf.AFFINITY_ENABLE === "1" ? 1 : 0)
    || cpulSweet !== n.sweet || cpulGuard !== n.guard
    || guardTemp !== n.guardTemp || cpulCap !== n.cap
    || cpulDispGuard !== n.dispGuard || dispTemp !== n.dispGuardTemp
    || cpulGpuAction !== n.gpuAction;
}
function updateCpulBtn() {
  const b = document.getElementById("cpulApply");
  // 关闭后配置是 ENABLE=0：此时按钮必须可点（否则参数没改就显示「已生效」，开不回来）
  const off = cpulConf.ENABLE !== "1";
  const changed = cpulHasUnsavedChanges();
  b.disabled = !off && !changed;
  b.textContent = off ? t("open") : (changed ? t("save") : (cpulApplyPending ? t("pending") : t("applied")));
}

function fmtTempC(){ return (parseInt(document.getElementById("cpulTemp").value,10)/1000).toFixed(1)+"°C"; }
function fmtTempCpu(){ return (parseInt(document.getElementById("cpulTempCpu").value,10)/1000).toFixed(1)+"°C"; }

// 以设备现有配置为底合并，保留未知键，避免 WebUI 保存时丢掉新功能或用户自定义项。
function cpulSerializeConf(mode) {
  const merged = Object.assign({}, cpulConf, {
    ENABLE: "1",
    TEMP: String(parseInt(document.getElementById("cpulTemp").value, 10)),
    TEMP_CPU: String(parseInt(document.getElementById("cpulTempCpu").value, 10)),
    ZONE: cpulZone,
    MODE: mode,
    HYST: cpulConf.HYST || "3000",
    SMART_ENABLE: String(cpulSmartEnable),
    DAILY_PROFILE: cpulDailyProfile,
    AFFINITY_ENABLE: String(cpulAffinityEnable),
    GAME_CPU_SWEET: cpulSweet ? "hw" : "off",
    GPU_GUARD: cpulGuard ? "1" : "off",
    GPU_GUARD_TEMP: String(cpulGuardTemp),
    GPU_GUARD_ACTION: cpulGpuAction,
    DISP_GUARD: cpulDispGuard ? "1" : "off",
    DISP_GUARD_TEMP: String(cpulDispGuardTemp),
    GAME_GPU_CAP: cpulCap
  });
  return "# 由「温控性能」WebUI 生成\n" + Object.keys(merged)
    .filter(k => k && merged[k] !== undefined && merged[k] !== null)
    .map(k => k + "=" + merged[k]).join("\n") + "\n";
}

// 写入配置并应用（mode 可选；默认用当前 cpulMode）。供「保存并开启」和「保存选择」复用。
// opts.reopen：保存后回到温控面板（从应用选择器里保存时用）。
async function cpulWriteConf(mode, opts) {
  mode = mode || cpulMode;
  opts = opts || {};
  const v = parseInt(document.getElementById("cpulTemp").value, 10);
  const vc = parseInt(document.getElementById("cpulTempCpu").value, 10);
  showLoad(t("applyingCpul"));
  await paint();
  const conf = cpulSerializeConf(mode);
  // 勾选列表在所有模式下都保留：「仅游戏」模式用它做系统识别不到时的兜底，
// 切到其它模式也不清空，避免之后切回来发现选择丢了。
  const appsCsv = cpulApps.join("\n");
  const r = await exec(
    "echo '" + conf.replace(/'/g, "'\\''") + "' > " + '"' + MODDIR + '/cpulimit.conf.tmp"' +
    " && mv -f " + '"' + MODDIR + '/cpulimit.conf.tmp" "' + MODDIR + '/cpulimit.conf"' +
    " && printf '%s\\n' '" + appsCsv.replace(/'/g, "'\\''") + "' > " + '"' + MODDIR + '/cpulimit.apps"' +
    " && sh " + '"' + MODDIR + '/cpulimit.sh"' + " apply"
  );
  if (r.errno !== 0) {
    await loadCpul().catch(() => {});
    throw new Error((r.stderr || r.stdout || "").trim() || ("errno " + r.errno));
  }
  cpulOrigTemp = Math.min(cpulOrigTemp, v);
  cpulOrigCpuTemp = Math.min(cpulOrigCpuTemp, vc);
  cpulApplied = v; cpulAppliedZone = cpulZone; cpulAppliedApps = cpulApps.slice();
  cpulAppliedCpuTemp = vc;
  // 写入成功：界面基线先按刚写进去的配置算，按钮立刻回到「已生效」，不等状态刷新。
  cpulConf = cpulParseConf(conf);
  // 等守护发布同一配置代次。apply 会立即唤醒守护，所以用轻量查询（applied，约 0.2 秒）
  // 轮询；原来拿完整 status（本机 5 秒一次）轮询，点一次保存要等 10 秒以上。
  // 超时只能报告“已保存、待应用”，不能冒充已生效。
  let applied = false, lastErr = "";
  for (let i = 0; i < 40; i++) {
    const a = await exec('sh "' + MODDIR + '/cpulimit.sh" applied 2>/dev/null').catch(() => null);
    const o = a ? (a.stdout || "") : "";
    const sig = (o.match(/^CONF_SIG=(.*)$/m) || [])[1] || "";
    const asig = (o.match(/^APPLIED_CONF_SIG=(.*)$/m) || [])[1] || "";
    lastErr = (o.match(/^LAST_ERROR=(.*)$/m) || [])[1] || "";
    if (/^RUNNING=1$/m.test(o) && sig && sig === asig) { applied = true; break; }
    await new Promise(resolve => setTimeout(resolve, 250));
  }
  cpulApplyPending = !applied;
  updateCpulBtn();
  const modeName = mode === "game"
    ? (ui("仅游戏") + (cpulApps.length ? ui("（含 ") + cpulApps.length + t("fallbackApps") : ""))
    : (mode === "apps" ? (ui("指定应用 ") + cpulApps.length + ui(" 个")) : ui("全局"));
  const err = lastErr;
  const pending = !applied;
  endLoad(!err && !pending, err ? (ui("配置已保存，但节点未完全生效：") + shellUi(err)) :
    (pending ? ui("已保存，等待守护应用") :
      (ui("已应用（") + (v/1000).toFixed(1) + " / " + (vc/1000).toFixed(1) + "°C · " + modeName + "）")));
  toast(err ? ui("配置已保存，实际状态请查看面板") : (pending ? ui("已保存，待应用") : ui("配置已应用")));
  // 状态区随后在后台刷新，面板保持可操作（不再整块变灰重读）。
  if (opts.reopen) openFnPanel("cpul"); else loadCpul().catch(() => {});
}

async function cpulApplyConf() {
  const v = parseInt(document.getElementById("cpulTemp").value, 10);
  const vc = parseInt(document.getElementById("cpulTempCpu").value, 10);
  // 拉高阈值（放宽温控）→ 二次确认
  if (v > cpulOrigTemp || vc > cpulOrigCpuTemp) {
    const hi = [];
    if (v > cpulOrigTemp) hi.push(ui("机身/外壳 ") + fmtTempC() + ui("（建议 ") + (cpulOrigTemp/1000).toFixed(1) + "°C）");
    if (vc > cpulOrigCpuTemp) hi.push(ui("CPU 结温 ") + fmtTempCpu() + ui("（建议 ") + (cpulOrigCpuTemp/1000).toFixed(1) + "°C）");
    if (!confirm(ui("阈值高于出厂建议：\n  ") + hi.join("\n  ") +
      ui("\n\n放宽温控可能导致设备更热、功耗更高，长时间高负载有风险。\n\n确定吗？"))) return;
  }
  // 「指定应用」模式必须先选应用
  if (cpulMode === "apps" && !cpulApps.length) {
    toast(ui("请先「选择应用」"));
    openAppPicker();
    return;
  }
  const btn = document.getElementById("cpulApply");
  btn.disabled = true; btn.textContent = t("applying");
  try {
    await cpulWriteConf(cpulMode);
  } catch (e) {
    endLoad(false, t("failColon") + (e && e.message ? e.message : e));
  } finally { updateCpulBtn(); }
}

async function cpulStop() {
  if (!confirm(t("stopConfirm"))) return;
  const btn = document.getElementById("cpulStop");
  btn.disabled = true; btn.textContent = t("restoring");
  try {
    showLoad(t("restoringLimit"));
    await paint();
    const r = await exec('sh "' + MODDIR + '/cpulimit.sh" stop');
    await loadCpul().catch(() => {});
    if (r.errno !== 0) throw new Error((r.stderr || r.stdout || ui("恢复失败")).trim());
    const err = (cpulStatusRaw.match(/^LAST_ERROR=(.+)$/m) || [])[1] || "";
    endLoad(!err, err ? (ui("已停止，但恢复仍需重试：") + err) : t("restored"));
    toast(err ? ui("部分资源恢复失败，请查看状态") : ui("已还原模块持有的资源"));
  } catch (e) {
    endLoad(false, t("failColon") + (e && e.message ? e.message : e));
  } finally { btn.disabled = false; btn.textContent = t("close"); }
}

/* ---------- 游戏记录 ---------- */
// 记录行（v1）字段顺序见 gamerec.sh 的 end_session
// v2 在 v1 的 18 个字段后追加对局段（最高刷新率档位）统计与静止时长
// v3 再追加卡顿秒数、最长连续卡顿、是否有曲线
const GREC_F = ["v","start","pkg","dur","favg10","fmin","fmax","p1","bavg","bmax","mavg","gavg","gmax","tmax","unl","bat0","bat1","chg",
                "hz","havg10","hmin","hmax","hp1","hdur","idle","jank","jmax","curve",
                "aff_pct","daily_pct","quality_flags","fps_src_code","profile_code"];
let grecEnabled = true, grecLabels = {}, grecGameTemp = {};
// 按游戏设的阈值存的是「相对当前温区基础阈值的差值」（毫摄氏度），不是绝对值。
// 绝对值在换温区时会变成荒谬的阈值（同一个 55°C，机身量程 30~60，CPU 结温量程 50~95）。
// 兼容旧记录：45000~65000 的旧值仍按绝对值理解，读出来也能正确显示。
// 返回该游戏当前生效的绝对阈值（毫摄氏度）；没设过就返回基础阈值。
function grecThFor(pkg) {
  const base = (cpulProtZone === "cpu" ? cpulConf.TEMP_CPU : cpulConf.TEMP) || "55000";
  const b = parseInt(base, 10), d = grecGameTemp[pkg];
  if (!d) return b;
  if (d >= 45000 && d <= 65000) return d;   // 旧格式：绝对值
  return b + d;
}

function grecParse(line) {
  const a = line.split("|");
  const min = { v1: 18, v2: 25, v3: 28, v4: 33 }[a[0]];
  if (!min || a.length < min) return null;
  for (let i = 3; i < a.length; i++) if (a[i] !== "" && !Number.isFinite(+a[i])) return null;
  const o = {};
  GREC_F.forEach((k, i) => { o[k] = k === "pkg" || k === "v" ? a[i] : (a[i] === undefined || a[i] === "" ? null : +a[i]); });
  return o;
}
function grecQualityText(q) {
  if (!q) return t("sampleNormal");
  const a = [];
  if (q & 1) a.push(ui("温度/传感器异常"));
  if (q & 2) a.push(ui("写入或冲突"));
  if (q & 4) a.push(ui("充电"));
  if (q & 8) a.push(ui("无帧率"));
  if (q & 16) a.push(ui("旧口径/混合来源"));
  if (q & 32) a.push(ui("控制器已失效"));
  return a.join("、") + ui("（A/B 需谨慎）");
}

function grecDur(s) {
  const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60);
  return h ? h + ui(" 小时 ") + m + ui(" 分") : (m ? m + ui(" 分 ") + (s % 60) + ui(" 秒") : s + ui(" 秒"));
}
function grecTime(t) {
  const d = new Date(t * 1000), p = n => String(n).padStart(2, "0");
  return (d.getMonth() + 1) + "-" + p(d.getDate()) + " " + p(d.getHours()) + ":" + p(d.getMinutes());
}
const grecName = p => grecLabels[p] || appName(p);
const ghz = m => m == null ? "—" : (m / 1000).toFixed(2) + "G";

async function loadGameRec() {
  const r = await exec('sh "' + MODDIR + '/gamerec.sh" status; echo "===CUT==="; sh "' + MODDIR + '/gamerec.sh" list;' +
    ' echo "===CUT==="; sh "' + MODDIR + '/gamerec.sh" gametemp');
  const [st, list, gt] = (r.stdout || "").split("===CUT===");
  grecGameTemp = {};
  for (const ln of (gt || "").split("\n")) {
    const i = ln.indexOf("="); if (i > 0) { const v = parseInt(ln.slice(i + 1), 10); if (v) grecGameTemp[ln.slice(0, i).trim()] = v; }
  }
  // 温控阈值显示需要全局 TEMP/TEMP_CPU：直接打开记录页时也要补齐。
  if (!cpulConf.TEMP || !cpulConf.TEMP_CPU) {
    const c = await exec('grep -E "^(TEMP|TEMP_CPU)=" "' + MODDIR + '/cpulimit.conf" 2>/dev/null');
    for (const ln of (c.stdout || "").split("\n")) {
      const m = ln.match(/^(TEMP_CPU|TEMP)=(\d+)/); if (m) cpulConf[m[1]] = m[2];
    }
  }
  const kv = {};
  for (const ln of (st || "").split("\n")) { const i = ln.indexOf("="); if (i > 0) kv[ln.slice(0, i)] = ln.slice(i + 1).trim(); }
  if (kv.ZONE_T) cpulProtZone = kv.ZONE_T;
  grecEnabled = kv.ENABLED !== "0";
  const recs = (list || "").split("\n").map(s => grecParse(s.trim())).filter(Boolean).reverse();

  // 应用名：只取记录里出现过的包（dumpsys 只对最近任务有 label，取不到退回内置表/包名）
  const need = [...new Set(recs.map(x => x.pkg).concat(kv.CUR ? [kv.CUR.split("|")[0]] : []))]
    .filter(p => !grecLabels[p] && !dynLabels[p]);
  if (need.length) {
    try {
      const lr = await exec(
        'dumpsys activity activities 2>/dev/null | awk \'' +
        ' /packageName=/ { n=split($0,a,"packageName="); split(a[2],b," "); pkg=b[1] }' +
        ' /taskDescription: label="/ { if(match($0,/label="[^"]*"/)){ l=substr($0,RSTART+7,RLENGTH-8); if(l!="null"&&l!=""&&pkg!="") print pkg"|"l } }\''
      );
      for (const ln of (lr.stdout || "").split("\n")) {
        const i = ln.indexOf("|"); if (i > 0) grecLabels[ln.slice(0, i).trim()] = ln.slice(i + 1).trim();
      }
    } catch (e) {}
  }

  // 状态行
  const dot = !grecEnabled ? "off" : (kv.RUNNING === "1" ? "on" : "warn");
  setDot("grecDot", dot);
  let state, sub = (currentLang === "ru" ? "Сессий: " : currentLang === "en" ? "Sessions: " : "共 ") + (kv.COUNT || 0) + (currentLang === "zh" ? " 局" : "");
  if (!grecEnabled) state = t("disabled");
  else if (kv.RUNNING !== "1") state = t("daemonNotRunning");
  else if (kv.CUR) {
    const [p, t0] = kv.CUR.split("|");
    state = t("recording") + grecName(p);
    sub = ui("已开始 ") + grecDur(Math.max(0, (+kv.NOW || 0) - (+t0 || 0))) + " · " + sub;
  } else state = t("standby");
  document.getElementById("grecState").textContent = state;
  document.getElementById("grecSub").textContent = sub;
  document.getElementById("grecToggle").textContent = grecEnabled ? t("stopRecord") : t("startRecord");
  document.getElementById("grecUndo").style.display = kv.UNDO === "1" ? "" : "none";
  document.getElementById("grecClear").disabled = !recs.length;

  // 列表
  const host = document.getElementById("grecList");
  host.innerHTML = "";
  if (!recs.length) { host.innerHTML = ui('<div class="empty">还没有记录，玩一局（超过 30 秒）再来看</div>'); }
  for (const x of recs) {
    const row = document.createElement("div");
    row.className = "row"; row.style.cssText = "cursor:default;display:block";
    const n = v => v == null ? "—" : v;
    const f1 = v => v == null ? "—" : (v / 10).toFixed(1);
    // 有对局段（最高刷新率档位）数据时以它为主：游戏大厅常跑 60Hz，整局平均会被拉低，和游戏内显示对不上
    const seg = x.havg10 != null;
    const fps = seg
      ? { title: ui("对局 ") + x.hz + "Hz", avg: f1(x.havg10), p1: n(x.hp1), min: n(x.hmin), max: n(x.hmax) }
      : { title: ui("整局"), avg: f1(x.favg10), p1: n(x.p1), min: n(x.fmin), max: n(x.fmax) };
    const segNote = seg
      ? (ui("对局 ") + grecDur(x.hdur) + t("fullAvg") + f1(x.favg10) + (x.idle ? t("idleScreen") + grecDur(x.idle) + ui("（不计入）") : ""))
      : (x.v === "v1" ? ui("旧版记录：含加载/结算等静止画面，帧率偏低") : (x.idle ? ui("画面静止 ") + grecDur(x.idle) + ui("（不计入）") : ""));
    // 耗电照实显示；插着线时掉电会偏少，加备注
    const drop = (x.bat0 != null && x.bat1 != null) ? x.bat0 - x.bat1 : null;
    const bat = drop == null ? "—"
      : (drop >= 0 ? ui("掉电 ") + drop + "%" : ui("充入 ") + (-drop) + "%") + (x.chg ? ui("（期间连着充电）") : "");
    const tmax = x.tmax == null ? "—" : (x.tmax / 1000).toFixed(1) + "°C";
    const th = grecThFor(x.pkg);
    const hot = x.tmax != null && x.tmax >= th;
    // 卡顿：对局段里低于刷新率 90% 的秒数
    const jank = x.jank == null ? "" :
      (x.jank === 0 ? ui("无卡顿（全程 ≥ ") + Math.round(x.hz * 0.9) + t("frames")
        : ui("卡顿 ") + grecDur(x.jank) + (x.hdur ? ui("（占 ") + (x.jank * 100 / x.hdur).toFixed(1) + "%）" : "") +
          t("longestStreak") + x.jmax + ui(" 秒"));
    row.innerHTML =
      '<div class="grec-heading">' +
        '<div class="name">' + esc(grecName(x.pkg)) + '</div>' +
        '<div class="desc">' + esc(grecTime(x.start) + " · " + grecDur(x.dur)) + '</div>' +
      '</div>' +
      // 帧率一行：左边大号平均帧率，右边三个小数字。原来 4 列每格只有 83px，标签被挤成 2~4 行
      '<div class="gfps">' +
        '<div class="gavg"><b>' + fps.avg + '</b><span>' + esc(fps.title) + ui(' 平均帧率</span></div>') +
        '<div class="gsm"><b>' + fps.p1 + '</b><span>1% Low</span></div>' +
        '<div class="gsm"><b>' + fps.min + ui('</b><span>最低</span></div>') +
        '<div class="gsm"><b>' + fps.max + ui('</b><span>最高</span></div>') +
      '</div>' +
      '<div class="grid4" style="margin-top:7px">' +
        ui('<div><div class="k">大核 均 / 峰</div><div class="v">') + ghz(x.bavg) + " / " + ghz(x.bmax) + '</div></div>' +
        ui('<div><div class="k">GPU 均 / 峰</div><div class="v">') + (x.gavg == null ? "—" : x.gavg + " / " + x.gmax + " MHz") + '</div></div>' +
        ui('<div><div class="k">中核 均</div><div class="v">') + ghz(x.mavg) + '</div></div>' +
        '<div><div class="k">' + (x.v === "v4" && !(x.quality_flags & 48) ? t("perfActive") : t("oldMixed")) + '</div><div class="v">' + (x.unl == null ? "—" : x.unl + "%") + '</div></div>' +
      '</div>' +
      (x.v === "v4" ? '<div class="desc" style="margin-top:6px">' +
        esc(ui("日常策略 ") + (x.daily_pct == null ? "—" : x.daily_pct + "%") +
          t("threadAff") + (x.aff_pct == null ? "—" : x.aff_pct + "%") +
          (x.unl != null && x.unl < 95 ? t("thermalDown") + (100 - x.unl) + ui("%（温度高时主动降频，防掉帧变暗）") : "") +
          (x.quality_flags ? " · " + grecQualityText(x.quality_flags) : t("sampleOk"))) + '</div>' : '') +
      (segNote ? '<div class="desc" style="margin-top:6px">' + esc(segNote) + '</div>' : '') +
      (jank ? '<div class="desc" style="margin-top:3px">' + esc(jank) + '</div>' : '') +
      '<div class="desc" style="margin-top:3px">' + ui("机身最高 ") + '<b style="color:' + (hot ? "var(--warn)" : "inherit") + '">' + tmax + '</b>' +
        (hot ? ui("（触及温控阈值）") : "") + " · " + esc(bat) + '</div>' +
      '<div class="action-row" style="margin-top:8px">' +
        (x.curve ? ui('<button class="sbtn" data-act="curve">曲线</button>') : '') +
        ui('<button class="sbtn" data-act="temp">温度阈值：') + (grecGameTemp[x.pkg] ? (grecThFor(x.pkg) / 1000).toFixed(1) + "°C" : t("followGlobal")) + '</button>' +
      '</div>' +
      '<div class="grec-curve"></div>';
    const cbtn = row.querySelector('[data-act="curve"]');
    if (cbtn) cbtn.addEventListener("click", () => grecToggleCurve(x, row.querySelector(".grec-curve")).catch(() => {}));
    row.querySelector('[data-act="temp"]').addEventListener("click", () => grecEditTemp(x.pkg).catch(() => {}));
    host.appendChild(row);
  }
  document.getElementById("grecPanel").classList.remove("fn-loading");
  setFuncSum("grec", !grecEnabled ? t("disabled") : (kv.CUR ? ui("记录中…") : (currentLang === "ru" ? "Сессий: " : currentLang === "en" ? "Sessions: " : "") + (kv.COUNT || 0) + (currentLang === "zh" ? " 局" : "")), !grecEnabled ? "" : (kv.RUNNING === "1" ? "on" : "warn"));
}

// 曲线：帧率（实线，左轴 0~刷新率）+ 机身温度（虚线，右轴）。每点 = 10 秒。
// csv 行：平均帧率×10,最低帧率,温度(0.1°C),大核MHz
function grecCurveSvg(csv, hz, th) {
  const pts = csv.trim().split("\n").map(l => l.split(",").map(v => v === "" ? null : +v));
  if (pts.length < 2) return ui('<div class="desc">数据点太少，玩久一点再看</div>');
  const W = 320, H = 120, n = pts.length;
  const fTop = Math.max(hz || 0, ...pts.map(p => (p[0] || 0) / 10)) || 60;
  const ts = pts.map(p => p[2]).filter(v => v != null);
  const tLo = Math.min(...ts, th ? th * 10 - 30 : 999) - 5, tHi = Math.max(...ts, th ? th * 10 : 0) + 5;
  const x = i => (i / (n - 1) * W).toFixed(1);
  const yF = v => (H - v / 10 / fTop * H).toFixed(1);
  const yT = v => (H - (v - tLo) / (tHi - tLo) * H).toFixed(1);
  const line = (sel, y) => {
    let d = "", pen = false;
    pts.forEach((p, i) => { const v = sel(p); if (v == null) { pen = false; return; } d += (pen ? "L" : "M") + x(i) + " " + y(v); pen = true; });
    return d;
  };
  const thLine = th ? '<line x1="0" x2="' + W + '" y1="' + yT(th * 10) + '" y2="' + yT(th * 10) + '" stroke="var(--danger)" stroke-width=".6" stroke-dasharray="2 3"/>' : "";
  const mins = Math.round(n * 10 / 60);
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;margin-top:8px;background:var(--chip);border-radius:9px">' +
    thLine +
    '<path d="' + line(p => p[2], yT) + '" fill="none" stroke="var(--warn)" stroke-width="1.2" stroke-dasharray="3 2"/>' +
    '<path d="' + line(p => p[0], yF) + '" fill="none" stroke="var(--accent)" stroke-width="1.5"/>' +
    '</svg>' +
    '<div class="desc" style="display:flex;justify-content:space-between;margin-top:3px">' +
      ui('<span><b style="color:var(--accent)">━</b> 帧率（0~') + Math.round(fTop) + '）</span>' +
      ui('<span><b style="color:var(--warn)">┅</b> 机身 ') + (Math.min(...ts) / 10).toFixed(1) + '~' + (Math.max(...ts) / 10).toFixed(1) + '°C</span>' +
      ui('<span>约 ') + mins + ui(' 分钟</span></div>');
}

async function grecToggleCurve(x, box) {
  if (box.dataset.open) { box.innerHTML = ""; delete box.dataset.open; return; }
  box.dataset.open = "1";
  box.innerHTML = ui('<div class="desc" style="margin-top:6px">读取中…</div>');
  const r = await exec('sh "' + MODDIR + '/gamerec.sh" curve ' + Number(x.start));
  const th = grecThFor(x.pkg) / 1000;
  box.innerHTML = (r.stdout || "").trim() ? grecCurveSvg(r.stdout, x.hz, th) : ui('<div class="desc">没有曲线数据</div>');
}

// 按游戏设置温度阈值。
// 存的是相对全局基础阈值的「差值」而不是绝对值 —— 这样换个温区机器（机身↔CPU 结温）时
// 仍然是「比全局宽/紧多少」，不会突然变成一个不合理的绝对温度。
async function grecEditTemp(pkg) {
  const isCpu = cpulProtZone === "cpu";
  const base = (isCpu ? cpulConf.TEMP_CPU : cpulConf.TEMP) || (isCpu ? "80000" : "55000");
  const b = parseInt(base, 10);
  const lo = isCpu ? 65 : 45, hi = isCpu ? 95 : 65;   // 提示区间：按当前档位给
  const curD = grecGameTemp[pkg];
  // 旧格式（绝对值）先换算成差值再显示，用户看到的永远是「相对全局多少」
  let curAbs = null;
  if (curD) curAbs = (curD >= 45000 && curD <= 65000) ? curD : (b + curD);
  const v = prompt(
    grecName(pkg) + ui(" 的温度阈值\n") +
    ui("当前保护温区是") + (isCpu ? ui("CPU 结温") : ui("机身/外壳")) + ui("，全局阈值 ") + (b / 1000).toFixed(1) + "°C\n" +
    ui("填绝对值（") + lo + "~" + hi + ui("°C），留空 = 跟随全局"),
    curAbs ? (curAbs / 1000).toFixed(1) : "");
  if (v === null) return;
  const s = v.trim();
  if (s === "") { await grecCmd("gametemp " + pkg + " del", ui("正在恢复为全局阈值…")); return; }
  const c = parseFloat(s);
  if (!(c >= lo && c <= hi)) { toast(ui("请输入 ") + lo + "~" + hi + ui(" 之间的数字")); return; }
  const abs = Math.round(c * 1000);
  if (c > b / 1000 &&
      !confirm(ui("阈值 ") + c.toFixed(1) + ui("°C 高于全局 ") + (b / 1000).toFixed(1) +
               ui("°C。\n放宽温控会更热、更耗电，长时间高负载有风险。\n\n确定吗？"))) return;
  // 存差值：正=比全局宽松，负=比全局严格。范围限制在 gamerec.sh 接受的 -20000~15000。
  let d = abs - b;
  if (d > 15000) d = 15000;
  if (d < -20000) d = -20000;
  await grecCmd("gametemp " + pkg + " " + d, ui("正在保存…"));
}

async function grecCmd(arg, msg) {
  showLoad(msg); await paint();
  const r = await exec('sh "' + MODDIR + '/gamerec.sh" ' + arg);
  await loadGameRec().catch(() => {});
  endLoad(r.errno === 0, shellUi((r.stdout || "").trim()) || (r.errno === 0 ? t("done") : t("fail")));
}

/* ---------- 云控残留清理 ---------- */
let cleanLoaded = false, cleanLastSnap = "";

/* 云控残留清理 UI：并入「云控与遥测」明细面板底部（由 buildSheetBody 注入） */
window.CLOUDCLEAN_HTML =
  ui('<div style="font-weight:600;color:var(--fg);margin-bottom:6px">云控残留清理</div>') +
  ui('<div style="margin-bottom:8px">清理云控在本地留下的旧策略文件。<b>清理前会自动备份</b>，可一键回滚；不碰账号/支付/游戏联运。</div>') +
  ui('<div id="cleanList"><div class="empty">点「重新读取」以查看残留</div></div>') +
  '<div class="clean-actions">' +
  '<button class="primary" id="cleanRun" style="padding:8px 12px">' + esc(t("backupClean")) + '</button>' +
  '<button id="cleanRestore" style="padding:8px 12px">' + esc(t("rollback")) + '</button>' +
  '<button id="cleanRefresh" style="padding:8px 12px">' + esc(t("cleanRefresh")) + '</button></div>' +
  '<div id="cleanSnaps" style="margin-top:6px;font-size:12px">—</div>';
window.bindCloudClean = function () {
  const r = document.getElementById("cleanRun");
  const rs = document.getElementById("cleanRestore");
  const rf = document.getElementById("cleanRefresh");
  if (r) r.addEventListener("click", cleanRun);
  if (rs) rs.addEventListener("click", cleanRestore);
  if (rf) rf.addEventListener("click", () => { loadClean().catch(() => {}); });
};

async function loadClean() {
  const host = document.getElementById("cleanList");
  host.innerHTML = ui('<div class="empty">读取中…</div>');
  await paint();
  const r = await exec('sh "' + MODDIR + '/cloudclean.sh" status');
  const out = r.stdout || "";
  // 解析「云控残留」段： 存在 <name> <size> B <time>
  const items = [];
  let inList = false;
  for (const ln of out.split("\n")) {
    if (ln.indexOf("=== 云控残留") >= 0) { inList = true; continue; }
    if (inList && ln.indexOf("===") >= 0) break;
    const m = ln.match(/存在\s+(\S+)\s+(\d+)\s+B/);
    if (m) items.push({ name: m[1], size: +m[2] });
  }
  cleanLoaded = true;
  renderClean(items);

  // 快照信息（list）
  const lr = await exec('sh "' + MODDIR + '/cloudclean.sh" list 2>/dev/null');
  const lns = (lr.stdout || "").split("\n");
  const snaps = lns.filter(x => /^\s*\d{8}-\d{6}/.test(x));
  const latestLn = lns.filter(x => x.indexOf("最新：") >= 0)[0];
  cleanLastSnap = latestLn
    ? latestLn.split("：")[1].trim()
    : (snaps.length ? snaps[snaps.length - 1].trim().split(/\s+/)[0] : "");
  document.getElementById("cleanSnaps").textContent =
    cleanLastSnap ? (t("latestSnapshot") + cleanLastSnap + ui("（共 ") + snaps.length + ui(" 个）"))
                  : t("noSnapshot");
}

function renderClean(items) {
  const host = document.getElementById("cleanList");
  if (!host) return;
  const n = items.length;
  if (!n) { host.innerHTML = ui('<div class="empty">没有残留，无需清理。</div>'); return; }
  host.innerHTML = "";
  for (const it of items) {
    const row = document.createElement("div");
    row.className = "prow";
    row.innerHTML = '<div class="pb"><div class="pn">' + esc(it.name) +
      '</div><div class="ps">' + it.size + ' B</div></div>';
    host.appendChild(row);
  }
}

async function cleanRun() {
  const btn = document.getElementById("cleanRun");
  if (!confirm(t("cleanConfirm"))) return;
  btn.disabled = true; btn.textContent = t("cleaning");
  try {
    showLoad(ui("正在备份并清理云控残留…"));
    setStep(ui("备份 → 校验 → 停止宿主 → 删除"));
    await paint();
    const r = await exec('sh "' + MODDIR + '/cloudclean.sh" clean');
    const out = r.stdout || "";
    await loadClean().catch(() => {});
    const m = out.match(/删除 (\d+) 个，失败 (\d+) 个/);
    if (m) {
      cleanLastSnap = (out.match(/快照保留在：(\S+)/) || [])[1] || cleanLastSnap;
      endLoad(true, ui("已清理 ") + m[1] + ui(" 个") + (+m[2] ? ui("（失败 ") + m[2] + "）" : ""));
      toast(t("cleanedWithSnapshot"));
    } else {
      endLoad(false, ui("清理未完成（详见日志）"));
    }
  } catch (e) {
    endLoad(false, t("failColon") + (e && e.message ? e.message : e));
  } finally {
    btn.disabled = false; btn.textContent = t("backupClean");
  }
}

async function cleanRestore() {
  const btn = document.getElementById("cleanRestore");
  if (!confirm(t("rollbackConfirm"))) return;
  btn.disabled = true; btn.textContent = t("rollingBack");
  try {
    showLoad(ui("正在回滚云控残留…"));
    setStep(ui("校验快照 → 停止宿主 → 还原"));
    await paint();
    const r = await exec('sh "' + MODDIR + '/cloudclean.sh" restore 2>&1');
    const out = r.stdout || "";
    await loadClean().catch(() => {});
    const m = out.match(/还原 (\d+) 个，异常 (\d+) 个/);
    if (m) { endLoad(true, ui("已还原 ") + m[1] + ui(" 个")); toast(t("rolledBack")); }
    else { endLoad(false, ui("回滚未完成（详见日志）")); }
  } catch (e) {
    endLoad(false, t("failColon") + (e && e.message ? e.message : e));
  } finally {
    btn.disabled = false; btn.textContent = t("rollback");
  }
}

/* ---------- Boot ---------- */
(async function main() {
  try {
    if (window.ksu && ksu.fullScreen) { try { ksu.fullScreen(true); } catch (e) {} }
    await loadState();
    await loadSelection();
    render();
    document.getElementById("sub").textContent =
      t("installed") + installed.size + t("pkgsDisabled") + disabled.size + (currentLang === "zh" ? " 个" : "");
  } catch (e) {
    document.getElementById("groups").innerHTML =
      ui('<div class="loading">读取失败：') + esc(e && e.message ? e.message : e) + '</div>';
  }
  document.getElementById("apply").addEventListener("click", apply);
  document.getElementById("reset").addEventListener("click", reset);

  // 分组明细面板
  document.getElementById("sheetMask").addEventListener("click", closeSheet);
  document.getElementById("sheetAll").addEventListener("click", (e) => e.stopPropagation());
  document.getElementById("sheetAll").addEventListener("change", (e) => {
    if (sheetGi < 0) return;
    const on = e.target.checked;
    for (const it of CATALOG[sheetGi].items) {
      if (!installed.has(it.pkg)) continue;
      if (on) selected.add(keyOf(it)); else selected.delete(keyOf(it));
    }
    buildSheetBody();
    refreshCap(sheetGi);
    updateCount();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeSheet(); });

  // 内存面板
  document.getElementById("memClean").addEventListener("click", memClean);
  document.getElementById("memRefresh").addEventListener("click", async () => {
    await loadMemOverview().catch(() => {});
    await loadMemDetail().catch(() => {});
  });
  document.getElementById("tabMem").addEventListener("click", () => {
    memTab = "A";
    document.getElementById("tabMem").classList.add("on");
    document.getElementById("tabCpu").classList.remove("on");
    renderDetail();
  });
  document.getElementById("tabCpu").addEventListener("click", () => {
    memTab = "C";
    document.getElementById("tabCpu").classList.add("on");
    document.getElementById("tabMem").classList.remove("on");
    renderDetail();
  });
  try { await loadMemOverview(); } catch (e) {}
  // 内存总览每 10 秒刷新（避免频繁 exec 抢主线程）
  setInterval(() => {
    if (!ovBusy) loadMemOverview().catch(() => {});
  }, 10000);

  // 温控性能
  document.getElementById("cpulTemp").addEventListener("input", () => {
    cpulTempVal = parseInt(document.getElementById("cpulTemp").value, 10) || 55000;
    document.getElementById("cpulTempVal").textContent = fmtTempC();
    cpulSyncPreset();
    updateCpulBtn();
  });
  const setTemp = (v) => {
    document.getElementById("cpulTemp").value = v;
    cpulTempVal = v;
    document.getElementById("cpulTempVal").textContent = (v / 1000).toFixed(1) + "°C";
    cpulSyncPreset(); updateCpulBtn();
  };
  document.getElementById("cpulPresetCool").addEventListener("click", () => setTemp(50000));
  document.getElementById("cpulPresetStd").addEventListener("click", () => setTemp(55000));
  document.getElementById("cpulPresetHot").addEventListener("click", () => setTemp(60000));
  document.getElementById("cpulTempCpu").addEventListener("input", () => {
    cpulTempCpuVal = parseInt(document.getElementById("cpulTempCpu").value, 10) || 80000;
    document.getElementById("cpulTempCpuVal").textContent = fmtTempCpu();
    updateCpulBtn();
  });
  document.getElementById("cpulZoneAuto").addEventListener("click", () => { cpulZone = "auto"; cpulSyncZoneTab(); updateCpulBtn(); });
  document.getElementById("cpulZoneSkin").addEventListener("click", () => { cpulZone = "skin-msm-therm"; cpulSyncZoneTab(); updateCpulBtn(); });
  const setMode = (m) => { cpulMode = m; cpulSyncModeTab(); updateCpulBtn(); };
  document.getElementById("cpulModeGlobal").addEventListener("click", () => setMode("global"));
  document.getElementById("cpulModeGame").addEventListener("click", () => setMode("game"));
  document.getElementById("cpulModeApps").addEventListener("click", () => setMode("apps"));
  document.getElementById("cpulSmartToggle").addEventListener("click", () => {
    cpulSmartEnable = cpulSmartEnable ? 0 : 1; cpulSyncSmart(); updateCpulBtn();
  });
  document.getElementById("cpulDailyToggle").addEventListener("click", () => {
    cpulDailyProfile = cpulDailyProfile === "off" ? "auto" : "off"; cpulSyncSmart(); updateCpulBtn();
  });
  document.getElementById("cpulAffinityToggle").addEventListener("click", () => {
    cpulAffinityEnable = cpulAffinityEnable ? 0 : 1; cpulSyncSmart(); updateCpulBtn();
  });
  document.getElementById("cpulSweetToggle").addEventListener("click", () => {
    cpulSweet = cpulSweet ? 0 : 1; cpulSyncHeat(); updateCpulBtn();
  });
  document.getElementById("cpulGuardToggle").addEventListener("click", () => {
    cpulGuard = cpulGuard ? 0 : 1; cpulSyncHeat(); updateCpulBtn();
  });
  document.getElementById("cpulGuardTemp").addEventListener("input", () => {
    cpulGuardTemp = parseInt(document.getElementById("cpulGuardTemp").value, 10) || 60000;
    document.getElementById("cpulGuardTempVal").textContent = (cpulGuardTemp / 1000).toFixed(1) + "°C";
    cpulSyncHeat(); updateCpulBtn();
  });
  document.getElementById("cpulDispToggle").addEventListener("click", () => {
    cpulDispGuard = cpulDispGuard ? 0 : 1; cpulSyncHeat(); updateCpulBtn();
  });
  document.getElementById("cpulDispTemp").addEventListener("input", () => {
    cpulDispGuardTemp = parseInt(document.getElementById("cpulDispTemp").value, 10) || 51500;
    document.getElementById("cpulDispTempVal").textContent = (cpulDispGuardTemp / 1000).toFixed(1) + "°C";
    cpulSyncHeat(); updateCpulBtn();
  });
  document.getElementById("cpulGpuActionToggle").addEventListener("click", () => {
    cpulGpuAction = cpulGpuAction === "neutral" ? "sweet" : "neutral";
    cpulSyncHeat(); updateCpulBtn();
  });
  // 预设：GPU 型 = 稳健档+防掉帧变暗（GPU 过热/GPU 上限归位关闭）；关闭 = 全部归零。
  document.getElementById("cpulPresetGpu").addEventListener("click", () => {
    cpulSweet = 1; cpulDispGuard = 1; cpulGuard = 0; cpulCap = "off";
    cpulSyncHeat(); updateCpulBtn();
    toast(ui("GPU 型游戏预设已选（保存并开启后生效）"));
  });
  document.getElementById("cpulPresetOff").addEventListener("click", () => {
    cpulSweet = 0; cpulGuard = 0; cpulDispGuard = 0; cpulCap = "off";
    cpulSyncHeat(); updateCpulBtn();
  });
  const setGpuCap = (v) => { cpulCap = v; cpulSyncHeat(); updateCpulBtn(); };
  document.getElementById("cpulCapOff").addEventListener("click", () => setGpuCap("off"));
  document.getElementById("cpulCap615").addEventListener("click", () => setGpuCap("615000000"));
  document.getElementById("cpulCap680").addEventListener("click", () => setGpuCap("680000000"));
  document.getElementById("cpulPickApps").addEventListener("click", openAppPicker);
  document.getElementById("cpulApply").addEventListener("click", cpulApplyConf);
  document.getElementById("cpulStop").addEventListener("click", cpulStop);
  document.getElementById("cpulRefresh").addEventListener("click", () => { loadCpul().catch(() => {}); });
  // 状态自动刷新：上一次完成后再等 5 秒才发起下一次。status 要采样（约 2 秒），
  // 用固定 5 秒的 setInterval 会变成背靠背地跑。只在面板可见、无未保存修改、没有命令
  // 在跑、用户最近没在操作时执行；刷新在途期间的用户改动由 loadCpul 保留。
  let cpulAutoBusy = false, cpulLastTouch = 0;
  document.getElementById("cpulPanel").addEventListener("pointerdown", () => { cpulLastTouch = Date.now(); }, true);
  (function cpulAutoRefresh() {
    setTimeout(cpulAutoRefresh, 5000);
    const sheet = document.getElementById("sheet");
    if (fnCurrent !== "cpul" || !curPanelEl || curPanelEl.id !== "cpulPanel"
      || !sheet.classList.contains("show") || ovBusy || cpulApplyPending
      || cpulAutoBusy || cpulHasUnsavedChanges() || Date.now() - cpulLastTouch < 1500) return;
    cpulAutoBusy = true;
    loadCpul().catch(() => {}).then(() => { cpulAutoBusy = false; });
  })();

  // 游戏记录
  document.getElementById("grecRefresh").addEventListener("click", () => { loadGameRec().catch(() => {}); });
  document.getElementById("grecToggle").addEventListener("click", () =>
    grecCmd(grecEnabled ? "off" : "on", grecEnabled ? ui("正在关闭游戏记录…") : ui("正在开启游戏记录…")));
  document.getElementById("grecClear").addEventListener("click", () => {
    if (!confirm(t("clearConfirm"))) return;
    grecCmd("clear", ui("正在清空…"));
  });
  document.getElementById("grecUndo").addEventListener("click", () => grecCmd("undo", ui("正在恢复…")));
  renderFuncGrid();
  loadFuncSums().catch(() => {});
})();
