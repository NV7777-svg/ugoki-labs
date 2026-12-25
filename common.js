const $ = (id) => document.getElementById(id),
  params = new URLSearchParams(location.search);
const legacy = {
  patterns: "library",
  library: "library",
  implementation: "power-bi",
  compatibility: "power-bi/#compatibility",
  documentation: "docs",
  guide: "docs",
  playground: "playground",
  templates: "templates",
  bundles: "templates",
  journey: "#story",
  "motion-story": "#story",
};
const aliases = {
  rise: "staggered-bars",
  count: "value-shift",
  signal: "ppt-target",
  trace: "line-reveal",
};
if ([ "/ugoki-labs/", "/ugoki-labs/index.html" ].includes(location.pathname)) {
  const resource = params.get("resource"),
    study = params.get("pattern") || aliases[resource];
  const dest = study
    ? "library/?study=" + encodeURIComponent(study)
    : resource
      ? "templates"
      : legacy[location.hash.slice(1)];
  if (dest) location.replace("/ugoki-labs/" + dest + (/^[a-z-]*$/.test(dest) ? "/" : ""));
}
let timer;
function toast(message) {
  let t = $("toast");
  (document.querySelector("dialog[open]") || document.body).append(t);
  t.textContent = message;
  clearTimeout(timer);
  timer = setTimeout(() => {
    t.textContent = "";
    document.body.append(t);
  }, 2300);
}
async function copy(value) {
  try {
    await navigator.clipboard.writeText(value);
    toast("Copied");
  } catch {
    prompt("Copy this text", value);
  }
}
$("menu").onclick = () => $("sheet").showModal();
document
  .querySelectorAll("[data-close]")
  .forEach((b) => (b.onclick = () => b.closest("dialog").close()));
const mq = matchMedia("(prefers-reduced-motion:reduce)");
function syncMotion() {
  let on =
    !mq.matches && !document.documentElement.classList.contains("motion-off");
  document.querySelectorAll("[data-motion]").forEach((b) => {
    b.textContent = mq.matches
      ? "Motion off (system)"
      : on
        ? "Motion on"
        : "Motion off";
    b.disabled = mq.matches;
    b.setAttribute("aria-pressed", on);
  });
  window.dispatchEvent(new Event("motionchange"));
}
document.querySelectorAll("[data-motion]").forEach(
  (b) =>
    (b.onclick = () => {
      let off = document.documentElement.classList.toggle("motion-off");
      try {
        localStorage.setItem("ugoki-motion", off ? "off" : "on");
      } catch {}
      syncMotion();
    }),
);
mq.onchange = syncMotion;
syncMotion();

function downloadHtml(source, filename) {
  const url = URL.createObjectURL(new Blob([source], { type: "text/html" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  toast("Download requested. Check your browser’s downloads.");
}

async function shareLink(url, title) {
  if (navigator.share) {
    try {
      await navigator.share({ url, title });
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }
  await copy(url);
}
