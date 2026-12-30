// Case study behaviour: interaction clips and the enlarge view.
// Without this script the clips keep native controls and images open as files.

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// clips: play once when scrolled into view, then wait to be replayed
document.querySelectorAll(".clip").forEach(box => {
  const video = box.querySelector("video");
  const name = video.getAttribute("aria-label");
  const btn = document.createElement("button");
  let held = calm; // true once the visitor pauses, or prefers less motion
  btn.type = "button";
  video.controls = false;
  box.querySelector(".ctl").append(btn);

  const label = () => {
    const word = !video.paused && !video.ended ? "Pause" : video.ended ? "Replay" : "Play";
    btn.textContent = word;
    btn.setAttribute("aria-label", `${word}: ${name}`);
  };
  ["play", "pause", "ended"].forEach(e => video.addEventListener(e, label));
  btn.addEventListener("click", () => {
    if (video.paused || video.ended) { held = false; video.play().catch(label); }
    else { held = true; video.pause(); }
  });
  label();

  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { if (!held && !video.ended) video.play().catch(label); }
    else if (!video.paused) video.pause();
  }, { threshold: .55 }).observe(box);
});

// enlarge: image links open in a dialog instead of a new page
const dialog = document.createElement("dialog");
dialog.className = "zoom";
dialog.setAttribute("aria-label", "Enlarged screenshot");
dialog.innerHTML = '<button type="button">Close</button><img alt="">';
document.body.append(dialog);
const big = dialog.querySelector("img");
dialog.querySelector("button").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener("close", () => { document.documentElement.style.overflow = ""; });

document.querySelectorAll("a.shot").forEach(a => a.addEventListener("click", e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  const img = a.querySelector("img");
  big.src = a.href; big.alt = img.alt;
  // phone screens fit the height; everything else fits the width and scrolls
  dialog.classList.toggle("tall", !!a.closest(".phones"));
  document.documentElement.style.overflow = "hidden";
  dialog.showModal(); dialog.scrollTo(0, 0);
}));
