/* =========================================================
   TEMA (oq / qorong'i)
   <head> ichida yuklanadi — sahifa chizilishidan oldin
   to'g'ri tema qo'yiladi, shuning uchun "miltillash" bo'lmaydi.
   ========================================================= */
(function () {
  const saved = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = saved || (prefersDark ? "dark" : "light");
})();

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("themeToggle").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  });
});
