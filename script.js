{
  const $ = (i) => document.getElementById(i),
    root = document.documentElement;
  const L = (e, a) =>
    `<span class="en">${e}</span><span class="ar" lang="ar">${a}</span>`;

  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  $("bits").innerHTML = Array.from(
    { length: 34 },
    (_, i) =>
      `<text x="${(rnd() * 100).toFixed(1)}%" y="${(4 + rnd() * 92).toFixed(1)}%" opacity="${(0.14 + rnd() * 0.36).toFixed(2)}"${i % 5 ? "" : ` class="tw" style="animation-delay:-${(rnd() * 4).toFixed(1)}s"`}>${rnd() > 0.5 ? 1 : 0}</text>`,
  ).join("");

  const lights = (x, y, w, n, p, c, s = 1) => {
    let d = "";
    for (let r = 0; r < n; r++)
      for (let a = x; a <= x + w - 6 * s; a += 13 * s)
        if (rnd() < p)
          d += `M${a.toFixed(1)} ${(y + r * 17 * s).toFixed(1)}h${5 * s}v${8 * s}h-${5 * s}z`;
    return `<path d="${d}" fill="${c}"/>`;
  };
  const block = (x, w, t, c, e, l, p) =>
    `<path d="M${x} ${t}H${x + w}V470H${x}Z" fill="${c}"/><path d="M${x + w * 0.68} ${t}H${x + w}V470H${x + w * 0.68}Z" fill="${e}"/>${l ? lights(x + 8, t + 14, w - 14, Math.floor((452 - t) / 17), p, l) : ""}`;
  let c = "";
  for (let x = -10; x < 1450; ) {
    const w = 34 + rnd() * 46;
    c += block(x, w, 330 + rnd() * 80, "#1b7d84", "#17727a", "", 0);
    x += w + 3;
  }

  [
    [0, 72, 300],
    [78, 54, 250],
    [138, 86, 330],
    [232, 60, 270],
    [298, 80, 345],
    [384, 58, 290],
    [448, 70, 350],
    [700, 66, 318],
    [772, 60, 372],
    [950, 64, 330],
    [1130, 70, 300],
    [1206, 56, 250],
    [1268, 84, 335],
    [1358, 90, 285],
  ].forEach((b) => (c += block(...b, "#0b4650", "#083842", "#ffd394", 0.42)));

  c += `<path d="M536 470C532 330 540 170 556 62C562 128 582 176 611 176C640 176 660 128 666 62C682 170 690 330 686 470Z" fill="#062f39"/><path d="M611 176C640 176 660 128 666 62C682 170 690 330 686 470H640C646 360 640 250 611 176Z" fill="#04232b"/><path d="M553 82H669V92H552Z" fill="#6be5d3"/><path d="M556 62C562 128 582 176 611 176C640 176 660 128 666 62" fill="none" stroke="#6be5d3" stroke-width="4"/>${lights(550, 205, 122, 15, 0.6, "#ffd394")}`;

  c += `<path d="M812 470C822 350 846 200 866 84C886 200 910 350 920 470Z" fill="#073741"/><path d="M866 84C886 200 910 350 920 470H880Z" fill="#052a33"/><path d="M866 84V40" stroke="#d3ece8" stroke-width="4"/><circle cx="866" cy="166" r="21" fill="#ffd394"/><path d="M866 145a21 21 0 0 1 0 42a34 34 0 0 0 0-42Z" fill="#e9a95c"/><path d="M842 250H890M834 300H898M827 350H905M820 402H912" stroke="#6be5d3" stroke-width="3"/>${lights(840, 312, 54, 2, 0.6, "#ffd394")}${lights(833, 362, 68, 2, 0.6, "#ffd394")}${lights(826, 414, 80, 3, 0.6, "#ffd394")}`;

  c += `<path d="M1010 470L1000 190L1036 104L1082 82L1112 170L1104 470Z" fill="#0a4650"/><path d="M1082 82L1112 170L1104 470H1060L1052 220Z" fill="#062f39"/><path d="M1000 190L1036 104L1052 220L1028 330Z" fill="#148a90"/><path d="M1036 104L1082 82L1052 220Z" fill="#6be5d3"/><path d="M1028 330L1052 220L1060 470H1010Z" fill="#0d5a64"/>`;

  const road = [
    "M-10 488H470L490 502H900L920 488H1450",
    "M1450 508H980L966 516H380L366 506H-10",
  ];
  c += `<path d="M0 468H1440V520H0Z" fill="#04141a"/>${road.map((d, i) => `<path d="${d}" fill="none" stroke="#17636c" stroke-width="3"/><path class="go" style="animation-delay:-${i * 3}s" pathLength="100" d="${d}" fill="none" stroke="${i ? "#6be5d3" : "#ffd394"}" stroke-width="4" stroke-linecap="round"/>`).join("")}`;
  $("city").innerHTML = c;

  $("duties").innerHTML = [
    [
      "Set up and configured printers, and formatted laptops and installed Windows on them.",
      "برمجة الطابعات وإعدادها، وتهيئة (فرمتة) اللابتوبات وتثبيت نظام Windows عليها.",
    ],
    [
      "Diagnosed and resolved hardware, software and printer issues across the site to minimise staff downtime.",
      "تشخيص أعطال الأجهزة والبرامج والطابعات في الموقع وحلها لتقليل توقف عمل الموظفين.",
    ],
    [
      "Installed, configured and maintained Windows and peripheral devices for end-user workstations.",
      "تثبيت أنظمة Windows والأجهزة الملحقة وإعدادها وصيانتها لمحطات عمل المستخدمين.",
    ],
    [
      "Gained applied exposure to data center infrastructure, information security and business continuity while supporting daily IT operations.",
      "اطلاع عملي على البنية التحتية لمركز البيانات وأمن المعلومات واستمرارية الأعمال أثناء دعم العمليات التقنية اليومية.",
    ],
    [
      "Administered electronic correspondence, archiving and permit systems, issuing 40+ port entry permits and improving the traceability of administrative records.",
      "إدارة أنظمة المراسلات الإلكترونية والأرشفة والتصاريح، وإصدار أكثر من 40 تصريح دخول للميناء، وتحسين إمكانية تتبع السجلات الإدارية.",
    ],
    [
      "Supported payroll and employee-record data entry, and entered data from 20+ warehouse reports in Excel for the Inventory Control Management department.",
      "المساندة في إدخال بيانات الرواتب وسجلات الموظفين، وإدخال بيانات أكثر من 20 تقرير مستودعات في Excel لإدارة مراقبة المخزون.",
    ],
    [
      "Worked with operations, HR and administration to resolve cross-functional IT requests.",
      "التعاون مع العمليات والموارد البشرية والإدارة لحل الطلبات التقنية المشتركة.",
    ],
  ]
    .map((d) => `<li>${L(...d)}</li>`)
    .join("");

  $("certs").innerHTML = [
    [
      "Ethical Hacker",
      "الهاكر الأخلاقي",
      "Cisco Networking Academy",
      "أكاديمية سيسكو للشبكات",
      "1-ApMFaDxwxgzvZWkQi9jFBVfARkcpEcU",
    ],
    [
      "HCIA-Security V3.0",
      "HCIA-Security V3.0",
      "Huawei",
      "هواوي",
      "1Xu5dzjjmSi6GTt_X_ImVuoMFS04c5HN9",
    ],
    [
      "Principles of AI and Advanced AI Applications",
      "مبادئ الذكاء الاصطناعي وتطبيقاته المتقدمة",
      "SDAIA",
      "سدايا",
      "16-MoFh0v10d4hvEz1bEFPyEnMtLZ_YlH",
    ],
    [
      "IBM Granite: Code Generation and Optimization",
      "IBM Granite: توليد الشيفرة البرمجية وتحسينها",
      "IBM",
      "IBM",
      "1BQCCWxU9eZoMTAVWEoBqpgRn1f-yTsA7",
    ],
    [
      "Cybersecurity Fundamentals",
      "أساسيات الأمن السيبراني",
      "",
      "",
      "1m0jLtnV9J3rwTHawDDcxMmOkXhuMq5U9",
    ],
    [
      "Digital Transformation and Artificial Intelligence",
      "التحول الرقمي والذكاء الاصطناعي",
      "",
      "",
      "192FP7oLA_ccL4qoTp402Z45mJSR1nPX3",
    ],
  ]
    .map(
      ([e, a, be, ba, id]) =>
        `<a href="https://drive.google.com/file/d/${id}/view"><span><strong>${L(e, a)}</strong><small>${L(be, ba)}</small></span><i>${L("View certificate", "عرض الشهادة")}</i></a>`,
    )
    .join("");

  const same = (s) => [s, s];
  $("sk").innerHTML = [
    [
      "Systems and infrastructure",
      "الأنظمة والبنية التحتية",
      [
        same("Windows"),
        same("Linux (Kali)"),
        ["Hardware", "العتاد"],
        ["Data center exposure", "اطلاع على مراكز البيانات"],
        ["Cloud computing", "الحوسبة السحابية"],
        ["Troubleshooting", "حل المشكلات التقنية"],
        ["Technical documentation", "التوثيق التقني"],
      ],
    ],
    [
      "Cybersecurity",
      "الأمن السيبراني",
      [
        ["Information security", "أمن المعلومات"],
        ["Ethical hacking", "الاختراق الأخلاقي"],
        ["Penetration testing (lab)", "اختبار الاختراق (مختبر)"],
        same("Hydra"),
        same("HCIA-Security"),
      ],
    ],
    [
      "Software, data and AI",
      "البرمجيات والبيانات والذكاء الاصطناعي",
      [
        same("Python"),
        same("Java"),
        same("JavaScript"),
        same("HTML"),
        same("CSS"),
        same("PHP"),
        same("SQL (MySQL)"),
        ["Database design", "تصميم قواعد البيانات"],
        same("Bootstrap"),
        ["Object-oriented programming", "البرمجة كائنية التوجه"],
        ["Debugging and testing", "اكتشاف الأخطاء والاختبار"],
        ["AI fundamentals", "أساسيات الذكاء الاصطناعي"],
        ["AI-assisted development", "التطوير بمساعدة الذكاء الاصطناعي"],
      ],
    ],
    [
      "Tools",
      "الأدوات",
      [
        same("Git & GitHub").map((s) => s.replace("&", "&amp;")),
        same("Arduino (IoT)"),
        same("Power BI"),
        same("Microsoft Excel"),
        same("Microsoft Office"),
      ],
    ],
  ]
    .map(
      ([e, a, l]) =>
        `<div><h3>${L(e, a)}</h3><ul>${l.map((s) => `<li>${L(...s)}</li>`).join("")}</ul></div>`,
    )
    .join("");

  const ans = {
    whoami: [
      "Saja Mohammed Kariri\nIT graduate, Jazan University, 2026\nSaudi Council of Engineers member\nBased in Riyadh",
      "سجى محمد كريري\nبكالوريوس تقنية المعلومات، جامعة جازان، 2026\nعضوية الهيئة السعودية للمهندسين\nالرياض",
    ],
    projects: [
      "Code Adventure: learn programming through games\nPassword Attack Lab: Hydra on Kali Linux\nGas Leakage Detector: Arduino and MQ-2",
      "منصة Code Adventure: تعلّم البرمجة بالألعاب\nمختبر هجمات كلمات المرور: أداة Hydra على Kali Linux\nكاشف تسرب الغاز: Arduino مع حساس MQ-2",
    ],
    skills: [
      "Systems: Windows, Linux, cloud, hardware\nSecurity: ethical hacking, Hydra, HCIA-Security\nCode: Python, Java, JavaScript, HTML, CSS, PHP, MySQL\nData: Power BI, Excel",
      "الأنظمة: Windows وLinux والسحابة والعتاد\nالأمن: الاختراق الأخلاقي وHydra وHCIA-Security\nالبرمجة: Python وJava وJavaScript وHTML وCSS وPHP وMySQL\nالبيانات: Power BI وExcel",
    ],
    focus: [
      "AI applications on models such as Claude and GPT\nFull-stack web with a smart assistant or search\nTechnical support for hardware, Windows and printers",
      "تطبيقات ذكاء اصطناعي على نماذج مثل Claude وGPT\nتطوير ويب متكامل بداخله مساعد أو بحث ذكي\nالدعم الفني للأجهزة وWindows والطابعات",
    ],
    contact: [
      "info.saja.it@gmail.com\nlinkedin.com/in/SajaMohammedIT\ngithub.com/Saja880",
      "info.saja.it@gmail.com\nlinkedin.com/in/SajaMohammedIT\ngithub.com/Saja880",
    ],
    help: [
      "Commands: whoami, projects, skills, focus, contact, clear",
      "الأوامر: whoami, projects, skills, focus, contact, clear",
    ],
  };
  const out = $("out"),
    cmd = $("cmd"),
    ar = () => (root.lang === "ar" ? 1 : 0);
  const line = (c, t) => {
    const d = document.createElement("div");
    d.className = c;
    d.textContent = t;
    out.append(d);
  };
  const run = (t) => {
    const k = t.trim().toLowerCase();
    if (!k) return;
    if (k === "clear") {
      out.replaceChildren();
      line(
        "o",
        [
          "Screen cleared. Pick a command from the buttons below.",
          "تم مسح الشاشة. اختر أمرًا من الأزرار بالأسفل.",
        ][ar()],
      );
      return;
    }
    line("c", t.trim());
    line(
      "o",
      Object.hasOwn(ans, k)
        ? ans[k][ar()]
        : [
            `Command not found. Type help to see the list.`,
            "الأمر غير موجود. اكتب help لعرض القائمة.",
          ][ar()],
    );
    out.scrollTop = out.scrollHeight;
  };
  $("ask").onsubmit = (e) => {
    e.preventDefault();
    run(cmd.value);
    cmd.value = "";
  };
  $("cmds").innerHTML = [
    "whoami",
    "projects",
    "skills",
    "focus",
    "contact",
    "clear",
  ]
    .map((c) => `<button type="button">${c}</button>`)
    .join("");
  $("cmds").onclick = (e) => {
    const b = e.target.closest("button");
    if (b) run(b.textContent);
  };
  window.claude?.hot?.snapshot?.(() => ({ v: cmd.value }));
  cmd.value = window.claude?.hot?.data?.v || "";

  const copyT = () =>
    ($("copy").textContent = ["Copy email address", "نسخ البريد الإلكتروني"][
      ar()
    ]);
  const start = () => {
    root.dir = ar() ? "rtl" : "ltr";
    out.replaceChildren();
    run("whoami");
    run("skills");
    out.scrollTop = 0;
    copyT();
    cmd.placeholder = ["type help", "help"][ar()];
  };
  $("lang").onclick = () => {
    root.lang = ar() ? "en" : "ar";
    try {
      localStorage.setItem("lang", root.lang);
    } catch {}
    start();
  };
  start();
  $("copy").onclick = async () => {
    let ok = 1;
    try {
      await navigator.clipboard.writeText("info.saja.it@gmail.com");
    } catch {
      ok = 0;
    }
    $("copy").textContent = (
      ok
        ? ["Copied", "تم النسخ"]
        : [
            "Select the address above to copy it",
            "يمكن تحديد العنوان أعلاه ونسخه",
          ]
    )[ar()];
    setTimeout(copyT, 2500);
  };
}
