$("replayHero").onclick = heroReplay;
const chart = document.querySelector(".storyChart"),
  steps = [...document.querySelectorAll(".step")];
function story() {
  chart.dataset.stage =
    mq.matches || document.documentElement.classList.contains("motion-off")
      ? 2
      : Math.max(
          0,
          steps.findLastIndex(
            (s) => s.getBoundingClientRect().top < innerHeight * 0.62,
          ),
        );
}
let storyFrame = 0;
addEventListener("scroll", () => {
  if (storyFrame) return;
  storyFrame = requestAnimationFrame(() => { storyFrame = 0; story(); });
}, { passive: true });
addEventListener("motionchange", story);
story();
const mini = document.querySelector(".mini"),
  plot = mini.querySelector(".plot");
let delay;
$("quick").oninput = () => {
  const motion = $("labEffect").value,
    speed = $("labDuration").value,
    color = $("labColor").value;
  $("labTime").textContent = speed + " ms";
  $("editor").href =
    "/ugoki-labs/playground/?" +
    new URLSearchParams({ motion, speed, color: color.slice(1) });
  clearTimeout(delay);
  delay = setTimeout(() => {
    mini.style.setProperty("--accent", color);
    mini.style.setProperty("--time", speed + "ms");
    mini.dataset.mode = motion;
    plot.querySelector("svg")?.remove();
    if (motion === "trend") {
      const line = document.querySelector(".studio-trend").cloneNode(true);
      line
        .querySelector("path")
        .setAttribute(
          "d",
          "M50 124 L150 84 L250 116 L350 56 L450 86 L550 12 L650 40",
        );
      line.querySelector("path").style.stroke = color;
      line.querySelector("circle").remove();
      plot.append(line);
    }
    mini.classList.remove("run");
    void mini.offsetWidth;
    mini.classList.add("run");
  }, 300);
};

