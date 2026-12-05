"use strict";

function initYearOneNotebook({storagePrefix, downloadName, currentCourse, showCourse, courses}) {
  const arabic = document.documentElement.lang === "ar";
  const drawer = document.querySelector(".drawer");
  const shade = document.getElementById("drawerShade");
  const select = document.getElementById("noteCourse");
  const area = document.getElementById("noteArea");
  const status = document.getElementById("noteStatus");
  const unsaved = new Map();
  const saved = arabic ? "تم الحفظ على هذا الجهاز ✓" : "Saved on this device ✓";
  const warning = arabic
    ? "تعذّر الحفظ على هذا الجهاز. صدّر ملاحظاتك قبل مغادرة الصفحة."
    : "Device storage is unavailable. Export your notes before leaving this page.";

  if (courses) {
    select.add(new Option(arabic ? "ملاحظات عامة" : "General notes", "general"));
    for (const course of courses) select.add(new Option(course.n, course.id));
  }
  const courseIds = new Set(Array.from(select.options, option => option.value));
  courseIds.delete("general");

  function readNote(id) {
    if (unsaved.has(id)) return unsaved.get(id);
    try {
      return localStorage.getItem(storagePrefix + id) || "";
    } catch {
      status.textContent = warning;
      return "";
    }
  }

  function loadNote() {
    status.textContent = unsaved.has(select.value) ? warning : "";
    area.value = readNote(select.value);
  }

  function saveNote() {
    const id = select.value;
    const value = area.value;
    try {
      if (value) localStorage.setItem(storagePrefix + id, value);
      else localStorage.removeItem(storagePrefix + id);
      unsaved.delete(id);
      status.textContent = saved;
    } catch {
      unsaved.set(id, value);
      status.textContent = warning;
    }
  }

  function openNotebook(id) {
    select.value = id || currentCourse() || "general";
    loadNote();
    drawer.classList.add("open");
    shade.classList.add("open");
  }

  function closeNotebook() {
    drawer.classList.remove("open");
    shade.classList.remove("open");
    const url = new URL(location.href);
    if (url.searchParams.get("view") === "notebook") {
      url.searchParams.delete("view");
      history.replaceState(null, "", url);
    }
  }

  function openRequestedCourse() {
    const id = location.hash.slice(1);
    if (!courseIds.has(id)) return;
    showCourse(id);
    if (new URLSearchParams(location.search).get("view") === "notebook") openNotebook(id);
  }

  area.oninput = saveNote;
  select.onchange = loadNote;
  document.getElementById("notebookBtn").onclick = () => openNotebook();
  document.getElementById("closeNotebook").onclick = closeNotebook;
  shade.onclick = closeNotebook;
  const clear = document.getElementById("clearCurrentNote");
  if (clear) clear.onclick = () => {
    if (confirm(arabic ? "مسح ملاحظات هذا المقرر؟" : "Clear notes for this course?")) {
      area.value = "";
      saveNote();
    }
  };
  document.getElementById("exportNotes").onclick = () => {
    let text = arabic ? "كشكول رفيق الدراسة\n\n" : "Study Companion Notebook\n\n";
    for (const option of select.options) {
      const value = readNote(option.value);
      if (value.trim()) text += option.text + "\n" + "=".repeat(24) + "\n" + value + "\n\n";
    }
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([text], {type: "text/plain;charset=utf-8"}));
    link.download = downloadName;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };
  openRequestedCourse();
  window.addEventListener("hashchange", openRequestedCourse);
  return openNotebook;
}
