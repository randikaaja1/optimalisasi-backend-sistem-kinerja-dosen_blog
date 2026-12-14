const menu = document.querySelector(".menu-toggle");
const navigation = document.getElementById("navigasi");
const phone = matchMedia("(max-width: 640px)");
function setMenu(open) {
  menu.hidden = !phone.matches;
  menu.setAttribute("aria-expanded", String(open));
  navigation.hidden = phone.matches && !open;
}
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && phone.matches && !navigation.hidden) {
    setMenu(false);
    menu.focus();
  }
});
phone.addEventListener("change", () => setMenu(false));
setMenu(false);

const archive = document.querySelector("[data-archive]");
if (archive) {
  const index = archive.querySelector(".archive-index");
  const links = [...index.querySelectorAll("[data-filter]")];
  const entries = [...archive.querySelectorAll("[data-entry]")];
  const count = archive.querySelector("[role=status]");
  function filter() {
    const url = new URL(location.href);
    const week = url.searchParams.get("week");
    const topic = url.searchParams.get("topic");
    for (const link of links) {
      const { filter: key, value } = link.dataset;
      const active = url.searchParams.get(key) === value;
      const destination = new URL(url);
      if (active) destination.searchParams.delete(key);
      else destination.searchParams.set(key, value);
      link.href = destination.href;
      if (active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    let visible = 0;
    for (const entry of entries) {
      entry.hidden = Boolean((week && week !== entry.dataset.week) || (topic && topic !== entry.dataset.topic));
      if (!entry.hidden) visible++;
    }
    count.textContent = `${visible} dari ${entries.length} catatan`;
    archive.querySelector("[data-empty]").hidden = visible !== 0;
  }
  index.hidden = false;
  index.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (link.href !== location.href) history.pushState(null, "", link.href);
    filter();
  });
  window.addEventListener("popstate", filter);
  window.addEventListener("pageshow", filter);
  filter();
}

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(items => {
    for (const item of items) {
      if (item.isIntersecting) {
        item.target.classList.add("arrived");
        observer.unobserve(item.target);
      }
    }
  });
  for (const item of document.querySelectorAll(".entry, .latest > *")) observer.observe(item);
}
