/* 3D + motion for the trial version. Runs after app.js and changes none of its behaviour. */
{
const q = (s, r = document) => r.querySelector(s), qa = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (p, a, b) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };
const seen = new WeakMap();   // element -> callback(isVisible)
const eye = new IntersectionObserver(es => es.forEach(e => seen.get(e.target)?.(e.isIntersecting)), { threshold: .01 });
const watch = (el, fn) => { seen.set(el, fn); eye.observe(el); };

// ---------- headings: word by word, like the captions ----------
if (!calm) {
  const say = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("said"); say.unobserve(e.target); }
  }), { threshold: .35 });
  const heads = qa(".hero h1, .band h2, .xr-copy h2, .final h2"), split = h => {
    let i = 0;
    const cut = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 1) return cut(n);
      if (n.nodeType !== 3) return;
      const out = document.createDocumentFragment();
      n.textContent.split(/( +)/).forEach(part => {
        if (!part.trim()) return out.append(part);
        const s = document.createElement("span");
        s.className = "w"; s.style.setProperty("--i", i++); s.textContent = part; out.append(s);
      });
      n.replaceWith(out);
    });
    cut(h); h.classList.add("split");
  };
  heads.forEach(h => { split(h); say.observe(h); });
  addEventListener("lang", () => heads.forEach(split));

  // ---------- numbers count up once ----------
  const count = el => {
    const m = el.textContent.match(/^(\d+)([\s\S]*)$/); if (!m) return;
    const to = +m[1], t0 = performance.now();
    const step = t => { const p = clamp((t - t0) / 1500); el.textContent = Math.round(to * (1 - (1 - p) ** 3)) + m[2]; if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const nums = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { nums.unobserve(e.target); count(e.target); } }), { threshold: .6 });
  qa(".stats b, .proof b").forEach(b => nums.observe(b));
}

// ---------- hero: a ring of reels orbits the portrait. Drag, swipe or scroll to spin it ----------
const ring = (depth, REELS, cy) => {
  const zone = depth.closest("section"), N = REELS.length, TAU = Math.PI * 2;
  q(".orbit", depth).innerHTML = REELS.map(([s, t]) => `<button class="oc" data-open="${s}" aria-label="Play: ${t}"><img src="media/posters/${s}.jpg" alt="" draggable="false"><video data-src="media/previews/${s}.mp4" muted loop playsinline preload="none"></video></button>`).join("");
  const cards = qa(".oc", depth).map((el, i) => ({ el, v: q("video", el), i, z: 0 }));
  let W, H, cw, ch, on = false, born = 0, spin = .32, vel = 0, then = 0, sy = scrollY, tx = 0, ty = 0, x = 0, y = 0, hold = null, moved = 0, hover = false, pick = 0, goal = null;
  const size = () => { W = depth.offsetWidth; H = depth.offsetHeight; cw = Math.min(W * .22, H * .215); ch = cw * 16 / 9; depth.style.setProperty("--w", cw + "px"); };
  size(); new ResizeObserver(() => { size(); if (calm) draw(1); }).observe(depth);
  const draw = open => {
    cards.forEach(c => {
      const a = c.i / N * TAU + spin - (1 - open) * 2.6, sn = Math.sin(a), z = Math.cos(a), k = (z + 1) / 2, s = (.6 + .52 * k) * (.5 + .5 * open);
      const px = W / 2 + sn * W * .47 * open + x * (z * 18), py = H * cy + z * H * .16 * open + y * (z * 10);
      c.z = z; c.a = a;
      c.el.style.transform = `translate3d(${(px - cw / 2).toFixed(1)}px,${(py - ch / 2).toFixed(1)}px,0) scale(${s.toFixed(3)}) perspective(700px) rotateY(${(sn * 40).toFixed(1)}deg)`;
      c.el.style.zIndex = Math.round(500 + z * 400) + (z >= 0 ? 1 : -1);
      c.el.style.opacity = clamp(open * 1.6);
      c.el.style.setProperty("--k", (.62 * (1 - k)).toFixed(2));
      c.el.classList.toggle("front", z > .8);
    });
  };
  const videos = () => {   // only the nearest cards play, so phones stay smooth
    const best = [...cards].sort((a, b) => b.z - a.z).slice(0, mouse ? 4 : 2), stop = !q("#lb").hidden;
    cards.forEach(c => {
      if (on && !stop && best.includes(c)) { if (!c.v.src) c.v.src = c.v.dataset.src; if (c.v.paused) c.v.play().then(() => c.el.classList.add("live")).catch(() => {}); }
      else if (!c.v.paused) { c.v.pause(); }
    });
  };
  const tick = t => {
    if (!on) return;
    const dt = Math.min(50, t - then || 16); then = t; if (!born) born = t;
    const o = clamp((t - born) / 2400), open = 1 - (1 - o) ** 4;
    vel += (scrollY - sy) * .0000022 * dt; sy = scrollY;
    if (goal !== null) { const d = goal - spin; spin += d * .08; if (Math.abs(d) < .004) goal = null; }
    else if (!hold) { spin += ((hover ? .00004 : .00016) + vel) * dt; vel *= Math.exp(-dt / 420); }
    const drift = mouse ? .16 : .5;
    x += (tx + Math.sin(t / 2300) * drift - x) * .06; y += (ty + Math.cos(t / 3100) * drift * .7 - y) * .06;
    depth.style.setProperty("--px", x.toFixed(3)); depth.style.setProperty("--py", y.toFixed(3));
    draw(open);
    if (o > .6 && t - pick > 350) { pick = t; videos(); }
    requestAnimationFrame(tick);
  };
  if (calm) { draw(1); }
  else watch(depth, v => { if (v && !on) { on = true; then = 0; sy = scrollY; requestAnimationFrame(tick); } else if (!v) { on = false; cards.forEach(c => c.v.pause()); } });

  depth.addEventListener("pointerdown", e => { if (e.button) return; hold = { id: e.pointerId, x: e.clientX, t: e.timeStamp }; moved = 0; vel = 0; goal = null; });
  addEventListener("pointermove", e => {
    if (!hold || e.pointerId !== hold.id) return;
    const dx = e.clientX - hold.x, dt = Math.max(1, e.timeStamp - hold.t); moved += Math.abs(dx);
    if (moved > 6) depth.classList.add("dragging");
    const da = dx / (W * .47); spin += da; vel = vel * .6 + clamp(da / dt, -.006, .006) * .4; hold.x = e.clientX; hold.t = e.timeStamp; if (calm) draw(1);
  });
  const drop = e => { if (!hold || e.pointerId !== hold.id) return; if (e.timeStamp - hold.t > 90) vel = 0; hold = null; depth.classList.remove("dragging"); };
  addEventListener("pointerup", drop); addEventListener("pointercancel", drop);
  depth.addEventListener("click", e => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } moved = 0; }, true);
  depth.addEventListener("focusin", e => { const c = cards.find(c => c.el === e.target); if (!c || !c.el.matches(":focus-visible")) return; const a = Math.atan2(Math.sin(c.a), Math.cos(c.a)); if (calm) { spin -= a; draw(1); } else goal = spin - a; });
  if (mouse) {
    zone.addEventListener("pointermove", e => { const r = depth.getBoundingClientRect(); tx = clamp((e.clientX - r.left - r.width / 2) / r.width, -1, 1); ty = clamp((e.clientY - r.top - r.height / 2) / r.height, -1, 1); hover = !!e.target.closest?.(".oc"); });
    zone.addEventListener("pointerleave", () => { tx = ty = 0; hover = false; });
  }
};
ring(q("#depth"), [["podcast-clip","Self-esteem"],["ssd-vs-nvme","SSD vs NVMe"],["go-viral","Go viral"],["gpu-paste","GPU repaste"],["sleep-better","Sleep better"],["cpu-temps","CPU temps"],["dental-4","Implants"],["siri","Siri, explained"],["pick-a-screen","Pick the right screen"],["alum-peace-of-mind","Peace of mind"]], .655);
// the closing ring holds the other ten reels, around an empty phone
ring(q("#ring2"), [["showroom-tour","Showroom tour"],["phone-to-pc","Phone to PC"],["dental-1","Dental crowns"],["ssd-speeds","SSD speeds"],["mosque","The mosque project"],["level-2","Push-up levels"],["thermal-paste","Thermal paste"],["kitchen-build","Kitchen build"],["rain","When it rains"],["upvc-windows","uPVC windows"]], .6);

// ---------- one shot, six layers: plays by itself while it is on screen, never holds the scroll ----------
{
  const LAYERS = [["Paper"], ["Light & shadow"], ["Props"], ["Kinetic title"], ["Brain cut-out"], ["Color grade"]];
  const sec = q("#layers"), stack = q(".xr-stack", sec), planes = qa(".xl:not(.vid)", sec), vidBox = q(".xl.vid", sec), vid = q("video", vidBox);
  const now = q(".xr-now", sec);
  addEventListener("lang", () => { last = -2; });
  let on = false, p = 0, last = -2, then = 0;
  const draw = () => {
    const e = ease(p, .07, .32) - ease(p, .74, .9), small = innerWidth <= 760, h = stack.offsetHeight;
    const open = clamp((p - .32) / .4), act = p > .32 && p < .73 ? Math.min(5, Math.floor(open * 6)) : -1;
    const gap = h * (small ? .24 : .25) * e, turn = (open - .5) * 14 * e;
    stack.style.transform = small
      ? `translateY(${-1 * e}%) rotateX(${60 * e}deg) rotateZ(${(-36 + turn) * e}deg) scale(${1 - .32 * e})`
      : `translate(${6 * e}%,${3 * e}%) scale(${1 - .24 * e}) rotateX(${8 * e}deg) rotateY(${(-50 + turn) * e - 6 * (1 - e)}deg)`;
    planes.forEach((el, i) => {
      el.style.transform = `translateZ(${(i - 2.5) * gap + i * .4 + (i === act ? gap * .16 : 0)}px)`;
      el.style.setProperty("--e", e.toFixed(3));
    });
    if (act !== last) {
      last = act;
      planes.forEach((el, i) => { el.classList.toggle("on", i === act); el.classList.toggle("dim", act > -1 && i !== act && i > act); });
      now.innerHTML = act > -1 ? `${tr(LAYERS[act][0]).replace("&", "&amp;")} <i>${act + 1} ${tr("of")} 6</i>` : "";
    }
    const show = ease(p, .89, .94);
    vidBox.style.opacity = show; vidBox.style.transform = "translateZ(4px)";
    if (show > .05 && vid.paused && !calm) vid.play().catch(() => {});
    if (show <= .05 && !vid.paused) { vid.pause(); vid.currentTime = 0; }
  };
  if (calm) { p = .33; draw(); }
  else {
    const TAKE = 13000, HOLD = 6500; let time = 0;   // 13 s to open and close the shot, then the finished reel plays
    const loop = t => { if (!on) return; time = (time + Math.min(60, t - then)) % (TAKE + HOLD); then = t; p = Math.min(1, time / TAKE); draw(); requestAnimationFrame(loop); };
    watch(sec, v => { if (v && !on) { on = true; then = performance.now(); requestAnimationFrame(loop); } else if (!v) { on = false; vid.pause(); } });
    draw();
  }
}

// ---------- reel cards lean toward the light ----------
if (!calm && mouse) {
  const set = (el, rx, ry, g, gx, gy) => { const s = el.style; s.setProperty("--rx", rx + "deg"); s.setProperty("--ry", ry + "deg"); s.setProperty("--g", g); if (g) { s.setProperty("--gx", gx + "%"); s.setProperty("--gy", gy + "%"); } };
  let cur = null;
  document.addEventListener("pointermove", e => {
    const el = e.target.closest?.(".reel");
    if (cur && cur !== el) { cur.classList.remove("tilting"); set(cur, 0, 0, 0); }
    cur = el; if (!el) return;
    const r = el.getBoundingClientRect(), x = clamp((e.clientX - r.left) / r.width), y = clamp((e.clientY - r.top) / r.height);
    el.classList.add("tilting"); set(el, ((.5 - y) * 14).toFixed(2), ((x - .5) * 18).toFixed(2), 1, (x * 100).toFixed(0), (y * 100).toFixed(0));
  });
} else if (!calm) {
  // phones: cards lean with their place on the screen while you scroll or swipe
  const box = q("#cats"); let due = false;
  const lean = () => {
    due = false; const vh = innerHeight, vw = innerWidth;
    qa(".reel", box).map(el => [el, el.parentElement.getBoundingClientRect(), el.offsetLeft - el.parentElement.offsetLeft - el.parentElement.scrollLeft, el.offsetTop - el.parentElement.offsetTop, el.offsetWidth, el.offsetHeight]).forEach(([el, r, l, t, w, h]) => {
      const cy = (r.top + t + h / 2) / vh, cx = (r.left + l + w / 2) / vw;
      if (cy < -.4 || cy > 1.4 || cx < -.4 || cx > 1.5) return;
      const s = el.style; s.setProperty("--rx", ((.5 - clamp(cy)) * -20).toFixed(1) + "deg"); s.setProperty("--ry", ((clamp(cx) - .5) * -22).toFixed(1) + "deg");
      s.setProperty("--g", (.75 * (1 - Math.min(1, Math.abs(cy - .5) * 2))).toFixed(2)); s.setProperty("--gx", (cx * 100).toFixed(0) + "%"); s.setProperty("--gy", (110 - cy * 120).toFixed(0) + "%");
    });
  };
  const ask = () => { if (!due) { due = true; requestAnimationFrame(lean); } };
  addEventListener("scroll", ask, { passive: true }); box.addEventListener("scroll", ask, { passive: true, capture: true });
  new MutationObserver(ask).observe(box, { childList: true });
}

// ---------- showreel: starts when you reach it, lights the page, and its chapters are buttons ----------
{
  const stage = q(".sr-stage"), v = q("video", stage), g = q(".ambi", stage).getContext("2d"), items = qa(".sr-list li"), at = items.map(li => +q("button", li).dataset.t);
  let on = false, last = 0, cur = -1;
  const paint = t => {
    if (!on) return;
    if (t - last > 90 && v.readyState > 1) {
      last = t; g.globalAlpha = .22; g.drawImage(v, 0, 0, 18, 32);   // soft blend, so the light changes gently
      let i = at.length - 1; while (i > 0 && v.currentTime < at[i]) i--;
      const end = at[i + 1] ?? (v.duration || at[i] + 10);
      if (i !== cur) { cur = i; items.forEach((li, n) => { li.classList.toggle("on", n === i); if (n !== i) li.style.setProperty("--f", 0); }); }
      items[i].style.setProperty("--f", clamp((v.currentTime - at[i]) / (end - at[i])).toFixed(3));
    }
    requestAnimationFrame(paint);
  };
  watch(stage, s => { if (s && !on) { on = true; if (!calm) v.play().catch(() => {}); requestAnimationFrame(paint); } else if (!s) { on = false; v.pause(); } });
  items.forEach((li, i) => q("button", li).addEventListener("click", () => {
    const go = () => { v.currentTime = at[i] + .05; v.play().catch(() => {}); };
    if (v.readyState) go(); else { v.addEventListener("loadedmetadata", go, { once: true }); v.preload = "auto"; v.load(); }
    if (innerWidth <= 900) stage.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "center" });
  }));
}

// ---------- everything tied to the scroll, in one place ----------
{
  const nav = q("#nav"), stage = q(".sr-stage"), ol = q(".steps"), steps = qa("li", ol);
  let due = false;
  const run = () => {
    due = false; const vh = innerHeight;
    nav.style.setProperty("--read", clamp(scrollY / (document.documentElement.scrollHeight - vh)).toFixed(4));
    if (calm) return;
    const s = stage.getBoundingClientRect(); if (s.top < vh && s.bottom > 0) stage.style.setProperty("--s", (1 - ease(1 - s.top / vh, 0, .78)).toFixed(3));
    const o = ol.getBoundingClientRect();
    if (o.top < vh && o.bottom > 0) { const p = clamp((vh * .86 - o.top) / (o.height + vh * .3)); steps.forEach((li, i) => { const f = clamp(p * steps.length - i); li.style.setProperty("--f", f.toFixed(3)); li.classList.toggle("lit", f > .02); }); }
  };
  if (calm) steps.forEach(li => { li.style.setProperty("--f", 1); li.classList.add("lit"); });
  const ask = () => { if (!due) { due = true; requestAnimationFrame(run); } };
  addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); run();
}

// ---------- flight: the camera glides down an endless corridor of reels. Scrolling adds a push, nothing holds the page ----------
if (!calm) {
  const sec = q("#fly"), stick = q(".fly-stick", sec), world = q(".fly-world", sec), names = [], items = []; let d = 420;
  window.WORK.forEach(n => {
    names.push(d); d += 60;
    n.reels.slice(0, 5).forEach((r, i) => { items.push({ d: d + (i % 2 ? 170 : 0), side: i % 2 ? 1 : -1, html: `<button class="fc" tabindex="-1" data-open="${r[0]}"><img src="media/posters/${r[0]}.jpg" alt="" loading="lazy"><video data-src="media/previews/${r[0]}.mp4" muted loop playsinline preload="none"></video></button>` }); if (i % 2) d += 360; });
    if (Math.min(5, n.reels.length) % 2) d += 300; d += 60;
  });
  const end = d, wrap = r => ((r + 700) % end + end) % end - 700, tags = q(".fly-name", sec); let tag = -1;
  const label = () => { tags.innerHTML = window.WORK.map(n => `<div>${tr(n.name).replace("&", "&amp;")}<small>${n.reels.length} ${tr(n.reels.length > 1 ? "reels" : "reel")}</small></div>`).join(""); tag = -1; };
  label(); addEventListener("lang", label);
  world.innerHTML = items.map(i => i.html).join(""); [...world.children].forEach((el, i) => { items[i].el = el; items[i].v = q("video", el); });
  const place = () => {
    const W = stick.offsetWidth, H = stick.offsetHeight, small = W < 760, w = small ? W * .44 : Math.min(290, W * .2, H * .34), x = small ? W * .34 : Math.min(620, W * .36);
    world.style.setProperty("--w", w + "px");
    items.forEach(i => { i.t = `translate3d(${i.side * x}px,${i.side * H * (small ? .13 : .06)}px,`; i.u = `px) rotateY(${i.side * (small ? -34 : -48)}deg)`; });
  };
  place(); new ResizeObserver(place).observe(stick);
  let on = false, cam = 0, push = 0, was = scrollY, slow = false, then = 0, pick = 0, mx = 0, my = 0, sx = 0, sy = 0;
  const loop = t => {
    if (!on) return; const dt = Math.min(50, t - then); then = t; sx += (mx - sx) * .05; sy += (my - sy) * .05;
    push = clamp(push * Math.exp(-dt / 500) + (scrollY - was) * .0016, -.9, .9); was = scrollY; cam += ((slow ? .08 : .3) + push) * dt;
    world.style.transform = `rotateY(${(sx * 5).toFixed(2)}deg) rotateX(${(-sy * 3.5).toFixed(2)}deg)`;
    items.forEach(i => {
      const r = wrap(i.d - cam), o = clamp((3000 - r) / 1500) * clamp((r + 640) / 220);
      if (o !== i.o) { i.o = o; i.el.style.opacity = o.toFixed(3); i.el.style.visibility = o ? "visible" : "hidden"; }
      i.r = r; if (o) i.el.style.transform = i.t + (-r).toFixed(1) + i.u;
    });
    const c = ((cam + 160) % end + end) % end; let n = names.length - 1; while (n >= 0 && names[n] > c) n--; if (n < 0) n = names.length - 1;
    if (n !== tag) { tag = n; [...tags.children].forEach((el, i) => el.classList.toggle("on", i === n)); }
    if (t - pick > 300) {
      pick = t; const best = q("#lb").hidden ? items.filter(i => i.v && i.r > -350 && i.r < 1300).sort((a, b) => a.r - b.r).slice(0, mouse ? 4 : 2) : [];
      items.forEach(i => { if (!i.v) return; if (best.includes(i)) { if (!i.v.src) i.v.src = i.v.dataset.src; if (i.v.paused) i.v.play().then(() => i.el.classList.add("live")).catch(() => {}); } else if (!i.v.paused) i.v.pause(); });
    }
    requestAnimationFrame(loop);
  };
  watch(sec, v => { if (v && !on) { on = true; was = scrollY; then = performance.now(); requestAnimationFrame(loop); } else if (!v) { on = false; items.forEach(i => i.v?.pause()); } });
  if (mouse) stick.addEventListener("pointermove", e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; slow = !!e.target.closest?.(".fc"); });
  stick.addEventListener("pointerleave", () => { slow = false; });
}

// ---------- pointer: light on cards, magnetic buttons ----------
const spots = qa(".plan, .steps li, .quote"); spots.forEach(el => el.classList.add("spot"));
if (mouse && !calm) {
  spots.forEach(el => el.addEventListener("pointermove", e => { const r = el.getBoundingClientRect(); el.style.setProperty("--mx", e.clientX - r.left + "px"); el.style.setProperty("--my", e.clientY - r.top + "px"); }));
  qa(".btn").forEach(b => {
    b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.translate = `${((e.clientX - r.left) / r.width - .5) * 12}px ${((e.clientY - r.top) / r.height - .5) * 8}px`; });
    b.addEventListener("pointerleave", () => { b.style.translate = ""; });
  });
}

// ---------- the reel you tap grows into the player ----------
if (!calm) document.addEventListener("click", e => {
  const el = e.target.closest?.("[data-open]"); if (!el || q("#lb").hidden) return;
  const a = el.getBoundingClientRect(), v = q("#lbVideo"), b = v.getBoundingClientRect(); if (!b.width) return;
  v.animate([{ transform: `translate(${a.left + a.width / 2 - b.left - b.width / 2}px,${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${a.width / b.width},${a.height / b.height})` }, { transform: "none" }], { duration: 560, easing: "cubic-bezier(.2,.8,.2,1)" });
  q("#lb").animate([{ backgroundColor: "rgba(3,5,8,0)" }, { backgroundColor: "rgba(3,5,8,.92)" }], { duration: 400 });
});

// ---------- opening: the playhead crosses the screen once ----------
if (!calm && scrollY < 50) { const s = document.createElement("div"); s.className = "sweep"; s.setAttribute("aria-hidden", "true"); s.addEventListener("animationend", () => s.remove()); document.body.append(s); }
}
