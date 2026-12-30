// The opening scene: scrolling carries the visitor from the name, through a statement that lights up
// word by word while drawings drift in from the edges, and into the Work folder.
// Everything is tied to scroll position, so it runs backwards as smoothly as forwards.
// Without GSAP, or with reduced motion, the hero and the statement simply follow each other, fully lit.

(() => {
  const opening = document.querySelector(".opening");
  if (!opening || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize:true });

  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    opening.classList.add("live");
    const canvas = opening.querySelector("canvas");
    const words = opening.querySelectorAll(".statement .w");
    canvas.flow = 0;
    const flow = { p:0 }, read = { p:0 };
    // one number drives every word: first out of the blur, then from dim to lit, in reading order
    const clamp = v => Math.min(1, Math.max(0, v));
    const light = () => words.forEach((w, i) => {
      const at = i/words.length;
      const seen = clamp((read.p - at*.14)/.14), lit = clamp((read.p - .28 - at*.66)/.09);
      w.style.opacity = seen*.36 + lit*.64;
      w.style.filter = seen < 1 ? `blur(${(1 - seen)*12}px)` : "none";
    });
    light();

    const tl = gsap.timeline({
      defaults:{ ease:"none" },
      scrollTrigger:{
        trigger:opening, start:"top top", scrub:.8, invalidateOnRefresh:true,
        // the last screen of the wrapper sits behind the arriving folder
        end:() => "+=" + (opening.offsetHeight - innerHeight)
      }
    });
    tl.to(flow, { p:1, duration:100, onUpdate:() => canvas.flow = flow.p }, 0)
      // the name lifts away
      .to(".hero-in h1", { yPercent:-55, duration:20, ease:"power1.in" }, 0)
      .to(".hero-in .soft-part", { yPercent:-130, duration:16, ease:"power1.in" }, 0)
      .to(".hero-in .soft-part", { autoAlpha:0, duration:10 }, 2)
      .to(".hero-in h1", { opacity:0, duration:12 }, 7)
      // words come out of a blur, then light up one after another
      .fromTo(".statement", { y:() => innerHeight*.20 }, { y:0, duration:26, ease:"power2.out" }, 14)
      .to(read, { p:1, duration:52, onUpdate:light }, 14)
      .to(".statement", { y:() => -innerHeight*.10, duration:28 }, 74);

    // each drawing enters from its own edge, then keeps drifting at its own depth
    opening.querySelectorAll(".doodle").forEach(d => {
      const n = k => parseFloat(d.dataset[k] || 0);
      const rest = parseFloat(getComputedStyle(d).getPropertyValue("--r")) || 0;
      tl.fromTo(d, { x:() => innerWidth*n("x"), y:() => innerHeight*n("y"), rotation:n("turn") },
                   { x:0, y:0, rotation:0, duration:30, ease:"power3.out" }, 14 + n("at"))
        .fromTo(d.firstElementChild, { rotate:"none", y:() => innerHeight*.05*n("depth"), rotation:rest }, { y:() => -innerHeight*.13*n("depth"), rotation:rest + n("drift"), duration:86 }, 14);
    });
    return () => { opening.classList.remove("live"); delete canvas.flow; words.forEach(w => w.removeAttribute("style")); };
  });
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
})();
