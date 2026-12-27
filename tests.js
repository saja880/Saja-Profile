const frame = document.getElementById("site");
const tests = [];   
let page;           

function test(name, check) {
  tests.push({ name: name, check: check });
}


function expect(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function wait(milliseconds) {
  return new Promise(resolve => setTimeout(resolve, milliseconds));
}


const find = selector => page.querySelector(selector);
const findAll = selector => [...page.querySelectorAll(selector)];

function openSite() {
  return new Promise(resolve => {
    frame.onload = function () {
      page = frame.contentDocument;
      resolve();
    };
    frame.src = "index.html?test=" + Math.random();
  });
}


function setLanguage(language) {
  if (page.documentElement.lang !== language) {
    find("#lang").click();
  }
}

function typeCommand(command) {
  find("#cmd").value = command;
  find("#ask").requestSubmit();
  return find("#out").lastElementChild;
}


test("الاسم موجود بالعربية والإنجليزية", function () {
  const name = find("h1").textContent;
  expect(name.includes("سجى محمد كريري"), "الاسم العربي غير موجود");
  expect(name.includes("Saja Mohammed Kariri"), "الاسم الإنجليزي غير موجود");
});

test("كل الأقسام موجودة", function () {
  for (const id of ["focus", "projects", "experience", "certifications", "skills", "contact"]) {
    expect(find("#" + id), "القسم غير موجود: " + id);
  }
});

test("كل نص إنجليزي يقابله نص عربي", function () {
  const english = findAll(".en");
  const arabic = findAll(".ar");
  expect(english.length > 0, "لا توجد نصوص");
  expect(english.length === arabic.length, "الإنجليزي: " + english.length + "، العربي: " + arabic.length);
});

test("المشاريع ثلاثة، ولكل مشروع عنوان ورابط", function () {
  const projects = findAll("#projects article");
  expect(projects.length === 3, "عدد المشاريع: " + projects.length);
  for (const project of projects) {
    expect(project.querySelector("h3"), "مشروع بلا عنوان");
    expect(project.querySelector("a[href^='https://']"), "مشروع بلا رابط");
  }
});


test("الشهادات ست", function () {
  const count = findAll("#certs a").length;
  expect(count === 6, "عدد الشهادات: " + count);
});

test("المهام والمهارات ظاهرة", function () {
  expect(findAll("#duties li").length > 0, "قائمة المهام فارغة");
  expect(findAll("#sk li").length > 0, "قائمة المهارات فارغة");
});



test("روابط القائمة تصل إلى أقسام موجودة", function () {
  for (const link of findAll("a[href^='#']")) {
    expect(find(link.getAttribute("href")), "رابط لا يصل إلى قسم: " + link.getAttribute("href"));
  }
});

test("البريد والجوال صحيحان", function () {
  expect(find("a[href='mailto:info.saja.it@gmail.com']"), "رابط البريد غير صحيح");
  expect(find("a[href='tel:+966537077696']"), "رابط الجوال غير صحيح");
});

test("كل الروابط الخارجية آمنة (https)", function () {
  const unsafe = findAll("a[href^='http:']");
  expect(unsafe.length === 0, "روابط غير آمنة: " + unsafe.map(link => link.href).join("، "));
});

test("لا يتكرر أي id في الصفحة", function () {
  const ids = findAll("[id]").map(element => element.id);
  const repeated = ids.filter((id, index) => ids.indexOf(id) !== index);
  expect(repeated.length === 0, "مكرر: " + repeated.join("، "));
});



test("زر اللغة يغيّر اللغة واتجاه الصفحة", function () {
  setLanguage("ar");
  expect(page.documentElement.dir === "rtl", "العربية يجب أن تكون من اليمين");
  find("#lang").click();
  expect(page.documentElement.lang === "en", "لم تتغير اللغة إلى الإنجليزية");
  expect(page.documentElement.dir === "ltr", "الإنجليزية يجب أن تكون من اليسار");
});

test("تظهر لغة واحدة فقط في كل مرة", function () {
  const isVisible = selector => find(selector).getClientRects().length > 0;
  setLanguage("ar");
  expect(isVisible("h1 .ar") && !isVisible("h1 .en"), "خطأ في عرض العربية");
  setLanguage("en");
  expect(isVisible("h1 .en") && !isVisible("h1 .ar"), "خطأ في عرض الإنجليزية");
});

test("الموقع يتذكر اللغة بعد إعادة فتحه", async function () {
  setLanguage("ar");
  setLanguage("en");
  await openSite();
  expect(page.documentElement.lang === "en", "لم يتذكر الإنجليزية");
  setLanguage("ar");
  await openSite();
  expect(page.documentElement.lang === "ar", "لم يتذكر العربية");
});



test("كل زر في الطرفية يعرض نصًا", function () {
  const buttons = findAll("#cmds button");
  expect(buttons.length === 6, "عدد الأزرار: " + buttons.length);
  for (const button of buttons) {
    button.click();
    const answer = find("#out").lastElementChild;
    expect(answer && answer.textContent.trim() !== "", "الزر لا يعرض شيئًا: " + button.textContent);
    expect(!/not found|غير موجود/.test(answer.textContent), "أمر غير معروف: " + button.textContent);
  }
});

test("الأمر clear يمسح الشاشة ويعرض توضيحًا", function () {
  typeCommand("skills");
  typeCommand("clear");
  const lines = find("#out").children.length;
  expect(lines === 1, "عدد الأسطر بعد المسح: " + lines);
});

test("الأمر الخاطئ يعرض رسالة مفهومة", function () {
  setLanguage("ar");
  expect(typeCommand("hello123").textContent.includes("غير موجود"), "لم تظهر رسالة الخطأ");
});

test("الأوامر تعمل بالحروف الكبيرة والمسافات", function () {
  setLanguage("en");
  expect(typeCommand("  WHOAMI ").textContent.includes("Saja"), "لم يعمل الأمر");
});

test("الطرفية لا تنفذ كود HTML يكتبه الزائر", function () {
  typeCommand("<img src=x>");
  expect(!find("#out img"), "تم تنفيذ كود كتبه الزائر!");
});



for (const [device, width] of [["الجوال", 375], ["الجهاز اللوحي", 768], ["الكمبيوتر", 1280]]) {
  test("لا يوجد تمرير جانبي على " + device + " (" + width + "px)", async function () {
    frame.style.width = width + "px";
    for (const language of ["ar", "en"]) {
      setLanguage(language);
      await wait(100);   
      const root = page.documentElement;
    
      const widest = Math.max(root.scrollWidth, page.body.scrollWidth);
      expect(widest <= root.clientWidth, "المحتوى أعرض من الشاشة بمقدار " + (widest - root.clientWidth) + "px، اللغة: " + language);
    }
  });
}



function showResult(name, error) {
  const item = document.createElement("li");
  item.className = error ? "fail" : "pass";

  const status = document.createElement("strong");
  status.textContent = error ? "فشل: " : "نجح: ";
  item.append(status, name);

  if (error) {
    const reason = document.createElement("span");
    reason.className = "reason";
    reason.textContent = "السبب: " + error.message;
    item.append(reason);
  }
  document.getElementById("results").append(item);
}

async function runTests() {
  const summary = document.getElementById("summary");

  if (location.protocol === "file:") {
    summary.textContent = "الاختبارات تحتاج خادمًا محليًا. اكتبي في الطرفية: python -m http.server 5500 --bind 127.0.0.1 ثم افتحي http://127.0.0.1:5500/tests.html";
    return;
  }

  const savedLanguage = localStorage.getItem("lang");   
  let passed = 0;

  for (const { name, check } of tests) {
    try {
      frame.style.width = "1280px";
      await openSite();
      await check();
      passed++;
      showResult(name);
    } catch (error) {
      showResult(name, error);
    }
  }

  if (savedLanguage === null) {
    localStorage.removeItem("lang");
  } else {
    localStorage.setItem("lang", savedLanguage);
  }

  summary.textContent = passed === tests.length
    ? "نجحت كل الاختبارات: " + passed
    : "نجح " + passed + " من " + tests.length + "، راجعي الاختبارات التي فشلت.";
}

runTests();
