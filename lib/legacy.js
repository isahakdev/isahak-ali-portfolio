// @ts-nocheck
/* Ported interactive behaviour from the previous static portfolio, now run by React on mount. */
export function initPortfolio(){

(function(){try{
  var dark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  var conn = navigator.connection || {};
  window.__lite = !!(conn.saveData ||
    /(^|-)2g$/.test(conn.effectiveType || "") ||
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) ||
    (navigator.deviceMemory && navigator.deviceMemory <= 1));
}catch(e){}})();

;

(function(){
  "use strict";
  var lang = "en";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- theme toggle ---- */
  var themeBtn = document.getElementById("themeBtn");
  function syncThemeLabel(){
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    var label = dark
      ? (lang === "bn" ? "দিনের মোডে যান — সূর্য" : "Switch to day mode — sun")
      : (lang === "bn" ? "রাতের মোডে যান — চাঁদ" : "Switch to night mode — moon");
    themeBtn.setAttribute("aria-label", label);
    themeBtn.setAttribute("title", label);
    themeBtn.setAttribute("aria-pressed", dark ? "true" : "false");
  }
  themeBtn.addEventListener("click", function(){
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    document.documentElement.setAttribute("data-theme", dark ? "light" : "dark");
    syncThemeLabel();
  });
  syncThemeLabel();

  /* ---- roaming three-dot menu ----
     The dots float over the whole site and slowly roam its edges.
     Tap anytime to open the options; drag to park them anywhere.
     Roaming pauses while open, hovered, focused, dragged or scrolling. */
  var roamDock = document.getElementById("roamDock");
  var menuBtn = document.getElementById("menuBtn");
  var roamMenu = document.getElementById("roamMenu");
  var roamScrim = document.getElementById("roamScrim");
  var DOCK = window.innerWidth <= 680 ? 52 : 60;
  var isPhone = window.innerWidth <= 680;
  var menuOpen = false, hovering = false, dockFocused = false, pageScrolling = false;
  var roamTimer = null, scrollTimer = null, anchorIdx = 0, pauseUntil = 0;
  var pos = { x: 0, y: 0 };

  function bottomPad(){
    var v = parseFloat(getComputedStyle(document.documentElement)
      .getPropertyValue("--bottom-padding"));
    return isNaN(v) ? 0 : v;
  }
  function clampPos(x, y){
    var m = 12;
    return {
      x: Math.min(Math.max(x, m), Math.max(m, window.innerWidth - DOCK - m)),
      y: Math.min(Math.max(y, m),
        Math.max(m, window.innerHeight - DOCK - 18 - bottomPad()))
    };
  }
  function updatePanelSide(){
    var w = window.innerWidth, h = window.innerHeight;
    var panelW = Math.min(318, w - 24);
    var down = pos.y < h * 0.45;
    roamDock.classList.toggle("panel-down", down);
    roamMenu.style.maxHeight = Math.max(220,
      down ? h - pos.y - DOCK - 28 : pos.y - 28) + "px";
    var desired = (pos.x + DOCK / 2 > w / 2) ? pos.x + DOCK - panelW : pos.x;
    var left = Math.min(Math.max(desired, 12), Math.max(12, w - 12 - panelW));
    roamMenu.style.left = (left - pos.x) + "px";
    roamMenu.style.right = "auto";
    roamMenu.style.transformOrigin =
      (pos.x + DOCK / 2 - left) + "px " + (down ? "0" : "100%");
  }
  function place(x, y){
    pos = clampPos(x, y);
    roamDock.style.transform =
      "translate3d(" + pos.x + "px," + pos.y + "px,0)";
    if (menuOpen) updatePanelSide();
  }
  function anchors(){
    var m = 16, right = window.innerWidth - DOCK - m, left = m, top = 88;
    var bottom = window.innerHeight - DOCK - 24 - bottomPad();
    var midY = Math.round((top + bottom) / 2);
    return [[right, bottom], [right, midY], [right, top],
            [left, top], [left, midY], [left, bottom]];
  }
  function scheduleRoam(delay){
    if (reduced || isPhone) return; /* phone: dock stays parked, never covers text */
    clearTimeout(roamTimer);
    roamTimer = setTimeout(roamStep, delay || 7000);
  }
  function roamStep(){
    if (menuOpen || hovering || dockFocused || pageScrolling ||
        document.hidden || Date.now() < pauseUntil){
      scheduleRoam(2500);
      return;
    }
    anchorIdx = (anchorIdx + 1) % 6;
    var a = anchors()[anchorIdx];
    roamDock.classList.add("gliding");
    place(a[0], a[1]);
    scheduleRoam(2600 + 6500); /* glide, then rest a while */
  }
  function syncMenuLabel(){
    var label = menuOpen
      ? (lang === "bn" ? "অপশন বন্ধ করুন" : "Close options")
      : (lang === "bn" ? "অপশন খুলুন — মেনু" : "Open options — menu");
    menuBtn.setAttribute("aria-label", label);
    menuBtn.setAttribute("title", lang === "bn"
      ? "মেনু — চাপ দিলে অপশন, টেনে সরানো যায়"
      : "Menu — tap for options, drag anywhere");
  }
  function setMenu(open, refocus){
    menuOpen = open;
    roamDock.classList.toggle("open", open);
    roamScrim.classList.toggle("show", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    if ("inert" in roamMenu) roamMenu.inert = !open;
    syncMenuLabel();
    if (open){
      roamDock.classList.add("seen");
      roamDock.classList.remove("gliding");
      clearTimeout(roamTimer);
      updatePanelSide();
    } else {
      scheduleRoam(7000);
      if (refocus) menuBtn.focus({ preventScroll: true });
    }
  }
  /* start parked in the bottom-right corner, then begin roaming */
  roamDock.style.left = "0";
  roamDock.style.top = "0";
  roamDock.style.right = "auto";
  roamDock.style.bottom = "auto";
  var home = anchors()[0];
  place(home[0], home[1]);
  syncMenuLabel();
  scheduleRoam(6000);

  var dragStart = null, dragMoved = false, suppressClick = false;
  menuBtn.addEventListener("pointerdown", function(e){
    if (e.button > 0) return;
    dragStart = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y };
    dragMoved = false;
    clearTimeout(roamTimer);
    try { menuBtn.setPointerCapture(e.pointerId); } catch (err) {}
  });
  menuBtn.addEventListener("pointermove", function(e){
    if (!dragStart) return;
    var dx = e.clientX - dragStart.x, dy = e.clientY - dragStart.y;
    if (!dragMoved && Math.hypot(dx, dy) < 8) return;
    dragMoved = true;
    roamDock.classList.remove("gliding");
    roamDock.classList.add("dragging");
    place(dragStart.px + dx, dragStart.py + dy);
  });
  function endDrag(){
    if (!dragStart) return;
    dragStart = null;
    roamDock.classList.remove("dragging");
    if (dragMoved){
      suppressClick = true;
      pauseUntil = Date.now() + 14000; /* stay where the visitor put them */
      scheduleRoam(14000);
    } else if (!menuOpen){
      scheduleRoam(7000);
    }
  }
  menuBtn.addEventListener("pointerup", endDrag);
  menuBtn.addEventListener("pointercancel", endDrag);
  menuBtn.addEventListener("click", function(){
    if (suppressClick){ suppressClick = false; return; }
    setMenu(!menuOpen);
  });
  menuBtn.addEventListener("keydown", function(e){
    var step = e.shiftKey ? 40 : 16, dx = 0, dy = 0;
    if (e.key === "ArrowLeft") dx = -step;
    else if (e.key === "ArrowRight") dx = step;
    else if (e.key === "ArrowUp") dy = -step;
    else if (e.key === "ArrowDown") dy = step;
    else return;
    e.preventDefault();
    roamDock.classList.remove("gliding");
    place(pos.x + dx, pos.y + dy);
    pauseUntil = Date.now() + 14000;
    scheduleRoam(14000);
  });
  roamMenu.querySelectorAll("a").forEach(function(a){
    a.addEventListener("click", function(){ setMenu(false); });
  });
  roamScrim.addEventListener("click", function(){ setMenu(false); });
  document.addEventListener("keydown", function(e){
    if (e.key === "Escape" && menuOpen) setMenu(false, true);
  });
  roamDock.addEventListener("pointerenter", function(){ hovering = true; });
  roamDock.addEventListener("pointerleave", function(){
    hovering = false;
    if (!menuOpen) scheduleRoam(5000);
  });
  roamDock.addEventListener("focusin", function(){ dockFocused = true; });
  roamDock.addEventListener("focusout", function(){
    dockFocused = false;
    if (!menuOpen) scheduleRoam(6000);
  });
  window.addEventListener("scroll", function(){
    pageScrolling = true;
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(function(){
      pageScrolling = false;
      if (!menuOpen) scheduleRoam(6000);
    }, 1800);
  }, { passive: true });
  window.addEventListener("resize", function(){
    roamDock.classList.remove("gliding");
    place(pos.x, pos.y);
    if (menuOpen) updatePanelSide();
  }, { passive: true });
  document.addEventListener("visibilitychange", function(){
    if (!document.hidden && !menuOpen) scheduleRoam(6000);
  });

  /* ---- language toggle ---- */
  var btnEn = document.getElementById("langEn");
  var btnBn = document.getElementById("langBn");
  function setLang(next){
    lang = next;
    document.documentElement.lang = next;
    document.querySelectorAll("[data-en]").forEach(function(el){
      var v = el.getAttribute(next === "bn" ? "data-bn" : "data-en");
      if (v !== null) el.innerHTML = v;
    });
    btnEn.classList.toggle("on", next === "en");
    btnBn.classList.toggle("on", next === "bn");
    btnEn.setAttribute("aria-pressed", next === "en" ? "true" : "false");
    btnBn.setAttribute("aria-pressed", next === "bn" ? "true" : "false");
    document.title = next === "bn" ? "ইসাহাক আলী — ওয়েব ডেভেলপার পোর্টফলিও" : "Isahak Ali — Web Developer Portfolio";
    syncThemeLabel();
    syncMenuLabel();
    restartTyping();
  }
  btnEn.addEventListener("click", function(){ setLang("en"); });
  btnBn.addEventListener("click", function(){ setLang("bn"); });

  /* ---- typing line in hero ---- */
  var phrases = {
    en: ["building modern websites with AI", "designing in Figma & Canva", "shipping live, phone-first sites", "React · Next.js · AI agents"],
    bn: ["AI দিয়ে আধুনিক ওয়েবসাইট বানাচ্ছি", "Figma ও Canva-তে ডিজাইন করছি", "ফোন-ফার্স্ট সাইট লাইভ করছি", "React · Next.js · AI এজেন্ট"]
  };
  var typeEl = document.getElementById("typeTxt");
  var typeTimer = null, typeVisible = true;
  if ("IntersectionObserver" in window){
    new IntersectionObserver(function(en){ typeVisible = en[0].isIntersecting; }).observe(typeEl);
  }
  function restartTyping(){
    if (typeTimer) clearTimeout(typeTimer);
    var list = phrases[lang], pi = 0, ci = 0, deleting = false;
    if (reduced){ typeEl.textContent = list[0]; return; }
    function tick(){
      if (document.hidden || !typeVisible){
        typeTimer = setTimeout(tick, 900); return;
      }
      var word = list[pi];
      if (!deleting){
        ci++;
        typeEl.textContent = word.slice(0, ci);
        if (ci === word.length){ deleting = true; typeTimer = setTimeout(tick, 1900); return; }
        typeTimer = setTimeout(tick, 46);
      } else {
        ci--;
        typeEl.textContent = word.slice(0, ci);
        if (ci === 0){ deleting = false; pi = (pi + 1) % list.length; typeTimer = setTimeout(tick, 380); return; }
        typeTimer = setTimeout(tick, 24);
      }
    }
    tick();
  }
  restartTyping();

  /* ---- marquee: duplicate for a seamless loop ---- */
  var track = document.getElementById("marqueeTrack");
  track.innerHTML += track.innerHTML;

  /* ---- project filter ---- */
  var chips = document.querySelectorAll(".chips button");
  var cards = document.querySelectorAll("#projectGrid .card");
  chips.forEach(function(chip){
    chip.addEventListener("click", function(){
      chips.forEach(function(c){ c.classList.remove("on"); });
      chip.classList.add("on");
      var f = chip.getAttribute("data-filter");
      cards.forEach(function(card){
        var show = f === "all" || card.getAttribute("data-cat") === f;
        card.classList.toggle("hide", !show);
        if (show) card.classList.add("in");
      });
    });
  });

  /* ---- reveal on scroll ---- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduced){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add("in"); });
  }

  /* ---- active nav ---- */
  var navLinks = document.querySelectorAll("nav.main a, .roam-links a");
  var sections = ["about","services","work","skills","stack","studio","process","contact"]
    .map(function(id){ return document.getElementById(id); });
  if ("IntersectionObserver" in window){
    var navIo = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting){
          navLinks.forEach(function(a){
            var on = a.getAttribute("href") === "#" + e.target.id;
            a.classList.toggle("active", on);
            if (on) a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
          });
        }
      });
    }, { rootMargin: "-38% 0px -55% 0px" });
    sections.forEach(function(s){ if (s) navIo.observe(s); });
  }

  /* ---- scroll progress + back to top ---- */
  var progress = document.getElementById("progress");
  var toTop = document.getElementById("toTop");
  var scrollTicking = false, maxScroll = 0, toTopShown = false;
  function measureScroll(){
    var h = document.documentElement;
    maxScroll = Math.max(0, h.scrollHeight - h.clientHeight);
  }
  measureScroll();
  window.addEventListener("resize", measureScroll, { passive: true });
  if ("ResizeObserver" in window) new ResizeObserver(measureScroll).observe(document.body);
  function onScroll(){
    scrollTicking = false;
    var y = document.documentElement.scrollTop;
    progress.style.transform = "scaleX(" + (maxScroll > 0 ? y / maxScroll : 0) + ")";
    var show = y > 700;
    if (show !== toTopShown){ toTopShown = show; toTop.classList.toggle("show", show); }
  }
  window.addEventListener("scroll", function(){
    if (!scrollTicking){ scrollTicking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();
  toTop.addEventListener("click", function(){
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  });

  /* ---- copy email ---- */
  var copyBtn = document.getElementById("copyMail");
  var email = "mdisahakali354@gmail.com";
  copyBtn.addEventListener("click", function(){
    function done(){
      copyBtn.textContent = lang === "bn" ? "কপি হয়েছে ✓" : "Copied ✓";
      setTimeout(function(){
        copyBtn.textContent = lang === "bn" ? "ইমেইল কপি করুন" : "Copy email";
      }, 2200);
    }
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(email).then(done, function(){ fallback(); });
    } else { fallback(); }
    function fallback(){
      var ta = document.createElement("textarea");
      ta.value = email; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch(e){}
      document.body.removeChild(ta); done();
    }
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();

;

(function(){
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;
  var smallScreen = window.matchMedia("(max-width: 760px)").matches;

  /* ============ WebGL hero field (canvas fallback) ============ */
  var canvas = document.getElementById("heroGL");
  var hero = canvas ? canvas.parentElement : null;
  var mouse = { x: .72, y: .3, tx: .72, ty: .3 };
  var lite = !!window.__lite;
  var heroStatic = reduced || lite;
  if (hero && !reduced){
    hero.addEventListener("pointermove", function(e){
      var r = hero.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width;
      mouse.ty = 1 - (e.clientY - r.top) / r.height;
    }, { passive: true });
  }

  function startCanvas2D(){
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    var w = 0, h = 0, pts = [], running = true, raf = 0, last = 0;
    var staticMode = heroStatic;
    function resize(){
      var r = hero.getBoundingClientRect();
      w = canvas.width = Math.max(1, Math.round(r.width * (smallScreen ? .4 : .55)));
      h = canvas.height = Math.max(1, Math.round(r.height * (smallScreen ? .4 : .55)));
      var n = smallScreen ? 18 : 44;
      pts = [];
      for (var i = 0; i < n; i++) pts.push({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - .5) * .28, vy: (Math.random() - .5) * .28
      });
    }
    function frame(t, force){
      raf = 0;
      if (!force && (!running || document.hidden)) return;
      if (!force) raf = requestAnimationFrame(frame);
      if (!force && t - last < (smallScreen ? 40 : 33)) return;
      last = t;
      var dark = document.documentElement.getAttribute("data-theme") === "dark";
      ctx.clearRect(0, 0, w, h);
      var link = smallScreen ? 78 : 108;
      for (var i = 0; i < pts.length; i++){
        var p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        for (var j = i + 1; j < pts.length; j++){
          var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
          if (d < link * link){
            ctx.strokeStyle = dark ? "rgba(50,213,131," + (.16 * (1 - d / (link * link))) + ")"
                                   : "rgba(6,118,71," + (.13 * (1 - d / (link * link))) + ")";
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        ctx.fillStyle = dark ? "rgba(110,231,183,.75)" : "rgba(6,118,71,.55)";
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.4, 0, 6.2832); ctx.fill();
      }
    }
    function drawStatic(){ frame(performance.now(), true); }
    resize();
    window.addEventListener("resize", function(){ resize(); if (staticMode) drawStatic(); }, { passive: true });
    if (staticMode){
      new MutationObserver(drawStatic)
        .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    }
    if ("IntersectionObserver" in window){
      new IntersectionObserver(function(en){
        running = en[0].isIntersecting;
        if (running && !raf && !staticMode) raf = requestAnimationFrame(frame);
      }).observe(hero);
    }
    document.addEventListener("visibilitychange", function(){
      if (!document.hidden && running && !raf && !staticMode) raf = requestAnimationFrame(frame);
    });
    if (staticMode){ drawStatic(); }
    else raf = requestAnimationFrame(frame);
  }

  function startWebGL(){
    if (!canvas) return false;
    var gl = canvas.getContext("webgl", { alpha: true, antialias: false, depth: false, stencil: false })
          || canvas.getContext("experimental-webgl", { alpha: true });
    if (!gl) return false;
    var vs = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
    var fs = [
      "precision mediump float;",
      "uniform vec2 uRes;uniform float uTime;uniform vec2 uMouse;uniform float uDark;",
      "float wave(vec2 uv,float t){",
      "  float v=sin(uv.x*3.1+t*.35)*.55+sin(uv.y*4.3-t*.28)*.45;",
      "  v+=sin((uv.x+uv.y)*2.2+t*.2)*.5;",
      "  v+=sin(length(uv-vec2(.72,.68))*5.5-t*.55)*.55;",
      "  return v;}",
      "void main(){",
      "  vec2 uv=gl_FragCoord.xy/uRes;",
      "  vec2 asp=vec2(uv.x*uRes.x/uRes.y,uv.y);",
      "  float t=uTime;",
      "  float v=wave(asp,t);",
      "  float lines=smoothstep(.92,1.,sin(v*4.2)*.5+.5);",
      "  float lines2=smoothstep(.96,1.,sin(v*8.4+1.3)*.5+.5);",
      "  vec2 grid=abs(fract(asp*14.)-.5);",
      "  float dots=smoothstep(.48,.5,max(grid.x,grid.y))*0.;",
      "  float md=distance(uv,uMouse);",
      "  float glow=exp(-md*md*7.)*.55;",
      "  float fade=smoothstep(0.,.25,uv.y)*smoothstep(1.,.55,uv.y);",
      "  fade*=smoothstep(0.,.18,uv.x)*.75+.25;",
      "  vec3 green=mix(vec3(.02,.46,.28),vec3(.20,.83,.51),uDark);",
      "  vec3 teal=mix(vec3(.02,.55,.62),vec3(.22,.75,.94),uDark);",
      "  vec3 col=mix(green,teal,uv.x*.7+lines2*.3);",
      "  float a=(lines*.34+lines2*.20+dots+glow*.30)*fade;",
      "  a*=mix(.75,1.,uDark);",
      "  gl_FragColor=vec4(col,a);}"
    ].join("\n");
    function shader(type, src){
      var s = gl.createShader(type);
      gl.shaderSource(s, src); gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    }
    var vsh = shader(gl.VERTEX_SHADER, vs), fsh = shader(gl.FRAGMENT_SHADER, fs);
    if (!vsh || !fsh) return false;
    var prog = gl.createProgram();
    gl.attachShader(prog, vsh); gl.attachShader(prog, fsh); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
    gl.useProgram(prog);
    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var uRes = gl.getUniformLocation(prog, "uRes"),
        uTime = gl.getUniformLocation(prog, "uTime"),
        uMouse = gl.getUniformLocation(prog, "uMouse"),
        uDark = gl.getUniformLocation(prog, "uDark");
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    var running = true, raf = 0, last = 0, start = performance.now();
    var frameGap = smallScreen ? 40 : 33, slowFrames = 0;
    function resize(){
      var r = hero.getBoundingClientRect();
      var scale = smallScreen ? .34 : .5;
      canvas.width = Math.max(1, Math.round(r.width * scale));
      canvas.height = Math.max(1, Math.round(r.height * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
    function draw(now){
      mouse.x += (mouse.tx - mouse.x) * .045;
      mouse.y += (mouse.ty - mouse.y) * .045;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, reduced ? 4.2 : (now - start) / 1000);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uDark, document.documentElement.getAttribute("data-theme") === "dark" ? 1 : 0);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    function frame(now){
      raf = 0;
      if (!running || document.hidden) return;
      raf = requestAnimationFrame(frame);
      if (now - last < frameGap) return;
      last = now;
      var t0 = performance.now();
      draw(now);
      /* adaptive: a struggling GPU gets a calmer frame rate, never jank */
      if (performance.now() - t0 > 13){
        if (++slowFrames > 36 && frameGap < 80){ frameGap = 80; slowFrames = 0; }
      } else if (slowFrames > 0) slowFrames--;
    }
    function kick(){ if (!raf && !heroStatic) raf = requestAnimationFrame(frame); }
    resize();
    window.addEventListener("resize", function(){ resize(); if (heroStatic) draw(performance.now()); }, { passive: true });
    if ("IntersectionObserver" in window){
      new IntersectionObserver(function(en){ running = en[0].isIntersecting; if (running) kick(); }).observe(hero);
    }
    document.addEventListener("visibilitychange", function(){ if (!document.hidden) kick(); });
    canvas.addEventListener("webglcontextlost", function(e){
      e.preventDefault(); cancelAnimationFrame(raf); startCanvas2D();
    });
    if (heroStatic){
      draw(performance.now());
      new MutationObserver(function(){ draw(performance.now()); })
        .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    }
    else raf = requestAnimationFrame(frame);
    return true;
  }

  try { if (!startWebGL()) startCanvas2D(); }
  catch (e) { try { startCanvas2D(); } catch (e2) {} }

  /* ============ GSAP motion: desktop-only, loaded async ============
     Phones never download GSAP/ScrollTrigger; the IntersectionObserver
     reveals above already cover them. */
  if (reduced || smallScreen || !finePointer || lite) return;
  function loadScript(src){
    return new Promise(function(res, rej){
      var sc = document.createElement("script");
      sc.src = src; sc.async = false; sc.onload = res; sc.onerror = rej;
      document.head.appendChild(sc);
    });
  }
  var startGsap = function(){
    Promise.all([
      loadScript("https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"),
      loadScript("https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js")
    ]).then(initGsap).catch(function(){});
  };
  if ("requestIdleCallback" in window)
    requestIdleCallback(startGsap, { timeout: 1600 });
  else setTimeout(startGsap, 500);
  function initGsap(){
  if (!window.gsap) return;
  var gsap = window.gsap;
  document.documentElement.classList.add("gsap-on");
  if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
  gsap.defaults({ ease: "power3.out" });

  /* hero entrance */
  gsap.timeline({ defaults: { duration: .95 } })
    .from(".hero-head > *", { y: 34, autoAlpha: 0, stagger: .09, clearProps: "transform" })
    .from(".portrait-zone", { y: 44, autoAlpha: 0, scale: .97, duration: 1.1, clearProps: "transform" }, "-=.75")
    .from(".hero-rest > *", { y: 26, autoAlpha: 0, stagger: .08, clearProps: "transform" }, "-=.8");

  if (window.ScrollTrigger){
    /* scroll reveals with a soft blur settle */
    document.querySelectorAll(".reveal").forEach(function(el){
      gsap.fromTo(el, { y: 34, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: .85, clearProps: "transform",
          scrollTrigger: { trigger: el, start: "top 88%", once: true } });
    });
    /* parallax depth */
    gsap.to(".portrait-zone", { y: -24, ease: "none", immediateRender: false,
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1.1 } });
    gsap.to("#heroGL", { y: 36, ease: "none", immediateRender: false,
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1.1 } });
    document.querySelectorAll(".cover img").forEach(function(img){
      gsap.fromTo(img, { yPercent: -3.5, scale: 1.09 }, { yPercent: 3.5, scale: 1.09, ease: "none",
        scrollTrigger: { trigger: img.closest(".card"), start: "top bottom", end: "bottom top", scrub: 1.2 } });
    });
    /* re-animate cards when a filter is chosen */
    document.querySelectorAll(".chips button").forEach(function(chip){
      chip.addEventListener("click", function(){
        var visible = document.querySelectorAll("#projectGrid .card:not(.hide)");
        gsap.fromTo(visible, { y: 22, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: .55, stagger: .06, overwrite: "auto", clearProps: "transform" });
      });
    });
  }

  if (!finePointer) return;

  /* magnetic buttons & icons */
  document.querySelectorAll(".btn, .social-row a, .icon-btn").forEach(function(el){
    el.classList.add("magnetic");
    var xTo = gsap.quickTo(el, "x", { duration: .35, ease: "power3" });
    var yTo = gsap.quickTo(el, "y", { duration: .35, ease: "power3" });
    var mRect = null;
    el.addEventListener("pointerenter", function(){ mRect = el.getBoundingClientRect(); });
    el.addEventListener("pointermove", function(e){
      var r = mRect || (mRect = el.getBoundingClientRect());
      xTo((e.clientX - r.left - r.width / 2) * .22);
      yTo((e.clientY - r.top - r.height / 2) * .28);
    });
    el.addEventListener("pointerleave", function(){
      mRect = null;
      gsap.to(el, { x: 0, y: 0, duration: .7, ease: "elastic.out(1,.45)" });
    });
  });

  /* 3D tilt + light shine on cards */
  document.querySelectorAll(".portrait-card, .card, .svc, .skill-card, .step, .principle").forEach(function(el){
    el.classList.add("tilt");
    var shine = document.createElement("span");
    shine.className = "shine"; shine.setAttribute("aria-hidden", "true");
    el.appendChild(shine);
    var max = el.classList.contains("portrait-card") ? 5 : 3.5;
    var rX = gsap.quickTo(el, "rotationX", { duration: .5, ease: "power3" });
    var rY = gsap.quickTo(el, "rotationY", { duration: .5, ease: "power3" });
    gsap.set(el, { transformPerspective: 950 });
    var tRect = null;
    el.addEventListener("pointerenter", function(){ tRect = el.getBoundingClientRect(); });
    el.addEventListener("pointermove", function(e){
      var r = tRect || (tRect = el.getBoundingClientRect());
      var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      shine.style.setProperty("--mx", (px * 100) + "%");
      shine.style.setProperty("--my", (py * 100) + "%");
      rY((px - .5) * max * 2);
      rX((.5 - py) * max * 2);
    });
    el.addEventListener("pointerleave", function(){ tRect = null; rX(0); rY(0); });
  });
  }
})();

;

(function(){
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function lang(){ return document.documentElement.lang === "bn" ? "bn" : "en"; }
  var T = {
    all:{en:"All categories",bn:"সব ক্যাটাগরি"},
    searchLabel:{en:"Search technologies",bn:"টেকনোলজি খুঁজুন"},
    filterLabel:{en:"Filter by category",bn:"ক্যাটাগরি অনুযায়ী ফিল্টার"},
    prev:{en:"Previous project",bn:"আগের প্রজেক্ট"},
    next:{en:"Next project",bn:"পরের প্রজেক্ট"},
    choose:{en:"Choose project",bn:"প্রজেক্ট বেছে নিন"},
    featured:{en:"Featured projects",bn:"ফিচার্ড প্রজেক্ট"},
    goSlide:{en:"Go to project ",bn:"প্রজেক্টে যান "},
    chatHello:{en:"Hello! I am a demo assistant. Ask me about services, price or how long a website takes.",
               bn:"হ্যালো! আমি একটি ডেমো অ্যাসিস্ট্যান্ট। সার্ভিস, দাম বা ওয়েবসাইট বানাতে কত সময় লাগে — জিজ্ঞেস করুন।"},
    authDemo:{en:"This is a demo login — no account was created and nothing was sent. On a live site this connects secure authentication.",
              bn:"এটি ডেমো লগইন — কোনো অ্যাকাউন্ট তৈরি হয়নি, কিছু পাঠানোও হয়নি। লাইভ সাইটে এটি নিরাপদ অথেনটিকেশনে যুক্ত হয়।"},
    newsOk:{en:"Almost done — your email app should open with a ready message. Just press send to subscribe.",
            bn:"প্রায় হয়ে গেছে — তৈরি মেসেজসহ আপনার ইমেইল অ্যাপ খুলবে। সাবস্ক্রাইব করতে শুধু সেন্ড চাপুন।"},
    cfOkWa:{en:"Opening WhatsApp with your message ready — just press send there.",
            bn:"আপনার মেসেজ তৈরি করে WhatsApp খুলছি — সেখানে শুধু সেন্ড চাপুন।"},
    cfOkMail:{en:"Opening your email app with your message ready — just press send there.",
              bn:"আপনার মেসেজ তৈরি করে ইমেইল অ্যাপ খুলছি — সেখানে শুধু সেন্ড চাপুন।"}
  };
  function t(k){ return T[k][lang()]; }

  /* placeholders follow the language toggle */
  function syncPlaceholders(){
    document.querySelectorAll("[data-ph-en]").forEach(function(el){
      el.setAttribute("placeholder", el.getAttribute(lang()==="bn" ? "data-ph-bn" : "data-ph-en"));
    });
  }

  /* ============ project slider: Swiper, lazy-loaded ============
     The built-in slider runs instantly; when Swiper arrives
     (only as the section nears the screen) it takes over with
     touch physics, loop, keyboard and autoplay. If the CDN
     is unreachable, the built-in slider simply keeps working. */
  var track = document.getElementById("sliderTrack");
  if (track){
    var sliderEl = document.getElementById("projectSlider");
    var slides = track.children, idx = 0, timer = null, swiper = null;
    var dotsWrap = document.getElementById("sliderDots");
    var dots = [];
    for (var i=0;i<slides.length;i++){
      (function(n){
        var b=document.createElement("button"); b.type="button";
        b.innerHTML="<i></i>";
        b.addEventListener("click",function(){ if (!swiper){ go(n); restart(); } });
        dotsWrap.appendChild(b); dots.push(b);
      })(i);
    }
    function go(n){
      if (swiper) return;
      idx = (n + slides.length) % slides.length;
      track.style.transform = "translateX(-" + (idx*100) + "%)";
      for (var j=0;j<slides.length;j++){
        slides[j].setAttribute("tabindex", j===idx ? "0" : "-1");
        slides[j].setAttribute("aria-hidden", j===idx ? "false" : "true");
        dots[j].classList.toggle("on", j===idx);
        dots[j].setAttribute("aria-label", t("goSlide") + (j+1));
        if (j===idx) dots[j].setAttribute("aria-current","true"); else dots[j].removeAttribute("aria-current");
      }
    }
    var sliderVisible = true;
    function restart(){
      if (timer) clearInterval(timer);
      if (reduced || swiper) return;
      timer = setInterval(function(){
        if (!document.hidden && sliderVisible) go(idx+1);
      }, 5200);
    }
    if ("IntersectionObserver" in window){
      new IntersectionObserver(function(en){
        sliderVisible = en[0].isIntersecting;
        if (sliderVisible) restart(); else if (timer) clearInterval(timer);
      }).observe(sliderEl);
    }
    sliderEl.addEventListener("keydown",function(e){
      if (swiper) return; /* Swiper keyboard module handles it */
      if (e.key === "ArrowLeft"){ go(idx-1); restart(); }
      if (e.key === "ArrowRight"){ go(idx+1); restart(); }
    });
    document.getElementById("slidePrev").addEventListener("click",function(){ if (!swiper){ go(idx-1); restart(); } });
    document.getElementById("slideNext").addEventListener("click",function(){ if (!swiper){ go(idx+1); restart(); } });
    sliderEl.addEventListener("mouseenter",function(){ if(timer) clearInterval(timer); });
    sliderEl.addEventListener("mouseleave",restart);
    sliderEl.addEventListener("focusin",function(){ if(timer) clearInterval(timer); });
    sliderEl.addEventListener("focusout",restart);
    var startX=null;
    sliderEl.addEventListener("touchstart",function(e){ startX=e.touches[0].clientX; },{passive:true});
    sliderEl.addEventListener("touchend",function(e){
      if (swiper || startX===null) return;
      var dx=e.changedTouches[0].clientX-startX;
      if (Math.abs(dx)>42){ go(idx + (dx<0?1:-1)); restart(); }
      startX=null;
    },{passive:true});
    go(0); restart();
    window.__syncSliderLabels=function(){
      document.getElementById("slidePrev").setAttribute("aria-label",t("prev"));
      document.getElementById("slideNext").setAttribute("aria-label",t("next"));
      dotsWrap.setAttribute("aria-label",t("choose"));
      sliderEl.setAttribute("aria-label",t("featured"));
      if (!swiper) go(idx);
    };

    function initSwiper(){
      if (swiper || !window.Swiper) return;
      if (timer) clearInterval(timer);
      track.style.transform = "";
      sliderEl.classList.add("swiper","swiper-on");
      track.classList.add("swiper-wrapper");
      for (var s=0;s<slides.length;s++){
        slides[s].classList.add("swiper-slide");
        slides[s].removeAttribute("tabindex");
        slides[s].removeAttribute("aria-hidden");
      }
      dotsWrap.innerHTML = "";
      swiper = new window.Swiper(sliderEl, {
        slidesPerView: 1,
        spaceBetween: 0,
        speed: reduced ? 0 : 680,
        loop: true,
        grabCursor: true,
        initialSlide: idx,
        autoplay: reduced ? false : {
          delay: 5200, disableOnInteraction: false, pauseOnMouseEnter: true
        },
        keyboard: { enabled: true, onlyInViewport: true },
        a11y: { enabled: true },
        pagination: { el: dotsWrap, clickable: true },
        navigation: {
          prevEl: document.getElementById("slidePrev"),
          nextEl: document.getElementById("slideNext")
        }
      });
    }
    function loadSwiper(){
      var css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = "https://cdn.jsdelivr.net/npm/swiper@11.1.15/swiper-bundle.min.css";
      document.head.appendChild(css);
      var sc = document.createElement("script");
      sc.src = "https://cdn.jsdelivr.net/npm/swiper@11.1.15/swiper-bundle.min.js";
      sc.async = true;
      sc.onload = initSwiper;
      document.head.appendChild(sc);
    }
    if ("IntersectionObserver" in window){
      var swIo = new IntersectionObserver(function(en){
        if (en[0].isIntersecting){ loadSwiper(); swIo.disconnect(); }
      }, { rootMargin: "700px 0px" });
      swIo.observe(sliderEl);
    } else loadSwiper();
  }

  /* ============ technology universe ============ */
  var TECH = [{"en": "Languages", "bn": "ভাষা", "items": ["HTML5", "CSS3", "JavaScript", "TypeScript", "Python", "PHP", "Ruby", "Java", "C#", "Go", "Rust", "Elixir", "Dart", "SQL", "GraphQL", "MDX", "Markdown"]}, {"en": "Frontend Frameworks", "bn": "ফ্রন্টএন্ড ফ্রেমওয়ার্ক", "items": ["React", "Next.js", "Vue.js", "Nuxt", "Angular", "Svelte", "SvelteKit", "Astro", "Remix", "Gatsby", "SolidJS", "Qwik", "Preact", "Lit", "Ember.js", "Alpine.js", "HTMX", "jQuery", "Backbone.js", "Marko", "Fresh", "Hydrogen"]}, {"en": "Static Site Generators", "bn": "স্ট্যাটিক সাইট জেনারেটর", "items": ["Hugo", "Jekyll", "Eleventy", "Hexo", "Docusaurus", "VitePress", "VuePress", "MkDocs", "Pelican", "Zola"]}, {"en": "CSS & Styling", "bn": "CSS আর স্টাইলিং", "items": ["Tailwind CSS", "Bootstrap", "Bulma", "Foundation", "Materialize", "Sass", "SCSS", "Less", "PostCSS", "CSS Modules", "styled-components", "Emotion", "Vanilla Extract", "Panda CSS", "UnoCSS", "Windi CSS", "Open Props", "Lightning CSS"]}, {"en": "UI Component Libraries", "bn": "UI কম্পোনেন্ট লাইব্রেরি", "items": ["shadcn/ui", "Radix UI", "Headless UI", "Ark UI", "React Aria", "Material UI", "Chakra UI", "Ant Design", "Mantine", "DaisyUI", "Flowbite", "PrimeReact", "Vuetify", "Quasar", "HeroUI", "Aceternity UI", "Magic UI", "Origin UI", "Tremor", "NextUI", "Semantic UI", "Ionic", "Onsen UI"]}, {"en": "Animation", "bn": "অ্যানিমেশন", "items": ["Framer Motion", "Motion", "GSAP", "ScrollTrigger", "Anime.js", "Lottie", "Rive", "React Spring", "AutoAnimate", "AOS", "ScrollReveal", "Barba.js", "Swup", "Lenis", "Locomotive Scroll", "Smooth Scrollbar", "Splitting.js", "Typed.js", "Typewriter Effect", "Vanilla Tilt", "Parallax.js", "Moveable", "Popmotion", "Velocity.js", "Mo.js", "Theatre.js"]}, {"en": "Sliders & Carousels", "bn": "স্লাইডার আর ক্যারোসেল", "items": ["Swiper", "Embla Carousel", "Slick", "Keen Slider", "Glide.js", "Splide", "Flickity", "Owl Carousel"]}, {"en": "3D, WebGL & Canvas", "bn": "3D, WebGL আর ক্যানভাস", "items": ["Three.js", "React Three Fiber", "Drei", "Babylon.js", "PlayCanvas", "Spline", "PixiJS", "p5.js", "Paper.js", "Konva", "Fabric.js", "Matter.js", "Cannon-es", "Rapier", "OGL", "Curtains.js", "Vanta.js", "tsParticles", "Particles.js", "Globe.gl", "WebGL", "WebGPU", "GLSL Shaders", "Zdog", "Pts.js"]}, {"en": "Backend Frameworks", "bn": "ব্যাকএন্ড ফ্রেমওয়ার্ক", "items": ["Node.js", "Express", "NestJS", "Fastify", "Koa", "Hono", "Django", "Flask", "FastAPI", "Laravel", "Symfony", "CodeIgniter", "Ruby on Rails", "Spring Boot", "ASP.NET Core", "Gin", "Fiber", "Echo", "Phoenix", "AdonisJS", "Strapi Backend", "Directus Backend"]}, {"en": "API & Real-time", "bn": "API আর রিয়েল-টাইম", "items": ["REST API", "GraphQL", "Apollo Client", "urql", "Relay", "tRPC", "WebSocket", "Socket.io", "Pusher", "Ably", "Server-Sent Events", "WebRTC"]}, {"en": "Databases", "bn": "ডাটাবেস", "items": ["PostgreSQL", "MySQL", "MariaDB", "SQLite", "MongoDB", "Redis", "Supabase", "Firebase Firestore", "Neon", "PlanetScale", "Turso", "Upstash", "Convex", "Appwrite", "PocketBase", "CockroachDB", "Cassandra", "DynamoDB"]}, {"en": "ORM & Data Tools", "bn": "ORM আর ডাটা টুল", "items": ["Prisma", "Drizzle ORM", "TypeORM", "Sequelize", "Mongoose", "Knex.js", "SQLAlchemy", "Eloquent", "Hibernate"]}, {"en": "CMS & Admin Panels", "bn": "CMS আর অ্যাডমিন প্যানেল", "items": ["Sanity", "Strapi", "Payload CMS", "Contentful", "Hygraph", "DatoCMS", "Storyblok", "Ghost", "WordPress Headless", "Drupal", "Joomla", "KeystoneJS", "Directus", "TinaCMS", "Decap CMS", "Notion CMS", "Airtable", "Google Sheets CMS"]}, {"en": "Login & Authentication", "bn": "লগইন আর অথেনটিকেশন", "items": ["Auth.js", "NextAuth", "Clerk", "Supabase Auth", "Firebase Auth", "Better Auth", "Lucia", "Auth0", "Okta", "Passport.js", "JWT", "OAuth", "Google Login", "GitHub Login"]}, {"en": "Forms & Validation", "bn": "ফরম আর যাচাই", "items": ["React Hook Form", "Formik", "Zod", "Yup", "Valibot", "Joi", "VeeValidate", "TanStack Form"]}, {"en": "State & Data Fetching", "bn": "স্টেট আর ডাটা ফেচিং", "items": ["TanStack Query", "SWR", "Redux Toolkit", "Zustand", "Jotai", "Recoil", "MobX", "Pinia", "Vuex", "XState", "Apollo Cache", "Axios", "Fetch API", "Ky", "Got"]}, {"en": "Email, Contact & Newsletter", "bn": "ইমেইল, কন্টাক্ট আর নিউজলেটার", "items": ["Resend", "SendGrid", "Mailgun", "Nodemailer", "Formspree", "Getform", "Web3Forms", "EmailJS", "Mailchimp", "ConvertKit", "Buttondown", "Beehiiv", "Brevo", "Postmark"]}, {"en": "Images, Video & Files", "bn": "ছবি, ভিডিও আর ফাইল", "items": ["Cloudinary", "ImageKit", "UploadThing", "Mux", "Cloudflare Images", "Cloudflare R2", "AWS S3", "Vercel Blob", "Sharp", "Next/Image", "Plyr", "Video.js", "FFmpeg", "pdf-lib", "React PDF"]}, {"en": "Icons & Fonts", "bn": "আইকন আর ফন্ট", "items": ["Lucide", "React Icons", "Font Awesome", "Heroicons", "Material Icons", "Phosphor Icons", "Tabler Icons", "Simple Icons", "Devicon", "Google Fonts", "Fontsource", "Adobe Fonts"]}, {"en": "Charts & Data Display", "bn": "চার্ট আর ডাটা দেখানো", "items": ["Recharts", "Chart.js", "D3.js", "ECharts", "Nivo", "Visx", "ApexCharts", "Highcharts", "Plotly", "Tremor Charts"]}, {"en": "Maps", "bn": "ম্যাপ", "items": ["Mapbox", "Leaflet", "Google Maps API", "OpenStreetMap", "React Leaflet"]}, {"en": "SEO, Analytics & Monitoring", "bn": "SEO, অ্যানালিটিক্স আর মনিটরিং", "items": ["Google Analytics 4", "Google Search Console", "Plausible", "Umami", "Vercel Analytics", "Microsoft Clarity", "Hotjar", "PostHog", "Sentry", "LogRocket", "Lighthouse", "Schema.org", "Open Graph", "Sitemap", "Robots.txt"]}, {"en": "Testing & Code Quality", "bn": "টেস্টিং আর কোড কোয়ালিটি", "items": ["Jest", "Vitest", "Playwright", "Cypress", "Testing Library", "Storybook", "Chromatic", "ESLint", "Prettier", "Biome", "Husky", "lint-staged", "SonarQube"]}, {"en": "Build Tools & Package Managers", "bn": "বিল্ড টুল আর প্যাকেজ ম্যানেজার", "items": ["Vite", "Webpack", "Turbopack", "Rollup", "esbuild", "SWC", "Babel", "Parcel", "npm", "pnpm", "Yarn", "Bun", "Deno", "Node Version Manager"]}, {"en": "Hosting & Deployment", "bn": "হোস্টিং আর ডিপ্লয়", "items": ["Vercel", "Netlify", "Cloudflare Pages", "Cloudflare Workers", "GitHub Pages", "GitLab Pages", "Render", "Railway", "Fly.io", "DigitalOcean", "AWS Amplify", "Firebase Hosting", "Surge", "Heroku", "Docker", "GitHub Actions", "GitLab CI", "Jenkins"]}, {"en": "Design & Prototyping", "bn": "ডিজাইন আর প্রোটোটাইপ", "items": ["Figma", "Adobe XD", "Sketch", "Framer", "Webflow", "Spline", "Blender", "Adobe Photoshop", "Adobe Illustrator", "Canva", "Penpot", "Lunacy"]}, {"en": "AI & Chatbots", "bn": "AI আর চ্যাটবট", "items": ["OpenAI API", "Vercel AI SDK", "LangChain", "Pinecone", "pgvector", "Chatbase", "Voiceflow", "Botpress", "Dialogflow", "Hugging Face"]}, {"en": "Payment, Booking & Selling Services", "bn": "পেমেন্ট, বুকিং আর সার্ভিস বিক্রি", "items": ["Stripe", "Lemon Squeezy", "Paddle", "PayPal", "Calendly", "Cal.com", "Razorpay", "SSLCommerz", "bKash Payment", "Nagad Payment"]}, {"en": "Language, Dark Mode & Accessibility", "bn": "ভাষা, ডার্ক মোড আর অ্যাক্সেসিবিলিটি", "items": ["next-intl", "react-i18next", "vue-i18n", "next-themes", "Dark Mode", "ARIA", "axe-core", "WAVE", "PWA", "Service Worker", "Workbox"]}, {"en": "No-code / Low-code Portfolio", "bn": "নো-কোড / লো-কোড পোর্টফোলিও", "items": ["Framer", "Webflow", "Wix Studio", "Squarespace", "Cargo", "Readymag", "Typedream", "Super", "Pory", "Softr"]}];
  var groupsWrap = document.getElementById("techGroups");
  var filterSel = document.getElementById("techFilter");
  var searchIn = document.getElementById("techSearch");
  var noRes = document.getElementById("techNoResults");
  var groupEls = [];

  function buildFilter(){
    var cur = filterSel.value || "all";
    filterSel.innerHTML = "";
    var o=document.createElement("option"); o.value="all"; o.textContent=t("all"); filterSel.appendChild(o);
    TECH.forEach(function(c,i){
      var op=document.createElement("option"); op.value=String(i);
      op.textContent=c[lang()]; filterSel.appendChild(op);
    });
    filterSel.value = cur;
    filterSel.setAttribute("aria-label", t("filterLabel"));
    searchIn.setAttribute("aria-label", t("searchLabel"));
  }
  function renderChips(g, query){
    var body=g.querySelector(".tech-chips");
    body.innerHTML="";
    TECH[g._i].items.forEach(function(name){
      var sp=document.createElement("span"); sp.textContent=name;
      if (query && name.toLowerCase().indexOf(query)>-1) sp.classList.add("match");
      body.appendChild(sp);
    });
    g._rendered=true;
  }
  function buildGroups(){
    groupsWrap.innerHTML=""; groupEls=[];
    TECH.forEach(function(c,i){
      var g=document.createElement("div"); g.className="tech-group"; g._i=i; g._rendered=false;
      var head=document.createElement("button"); head.type="button"; head.className="tech-head";
      head.setAttribute("aria-expanded","false");
      head.innerHTML='<span class="no">'+(i+1)+'</span><span class="tech-name"></span>'+
        '<svg class="chev" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9.5 6 6 6-6"/></svg>';
      head.querySelector(".tech-name").textContent=c[lang()];
      var body=document.createElement("div"); body.className="tech-body";
      body.innerHTML='<div class="tech-chips"></div>';
      head.addEventListener("click",function(){
        var open=g.classList.toggle("open");
        head.setAttribute("aria-expanded", open?"true":"false");
        if (open && !g._rendered) renderChips(g, searchIn.value.trim().toLowerCase());
      });
      g.appendChild(head); g.appendChild(body);
      groupsWrap.appendChild(g); groupEls.push(g);
    });
    if (groupEls[0]){
      groupEls[0].classList.add("open");
      groupEls[0].querySelector(".tech-head").setAttribute("aria-expanded","true");
      renderChips(groupEls[0],"");
    }
  }
  function applyTech(){
    var q=searchIn.value.trim().toLowerCase();
    var f=filterSel.value;
    var any=false;
    groupEls.forEach(function(g){
      var c=TECH[g._i];
      var inFilter = f==="all" || Number(f)===g._i;
      var nameHit = !q || c.en.toLowerCase().indexOf(q)>-1 || c.bn.indexOf(q)>-1;
      var itemHit = !q || c.items.some(function(n){ return n.toLowerCase().indexOf(q)>-1; });
      var show = inFilter && (nameHit || itemHit);
      g.classList.toggle("hide", !show);
      if (show){
        any=true;
        if (q || f!=="all"){
          g.classList.add("open");
          g.querySelector(".tech-head").setAttribute("aria-expanded","true");
          renderChips(g,q);
        } else if (g._rendered){
          renderChips(g,"");
        }
      }
    });
    noRes.classList.toggle("show", !any);
  }
  var techBuilt = false;
  function ensureTech(){
    if (techBuilt || !groupsWrap) return;
    techBuilt = true;
    buildFilter(); buildGroups();
  }
  if (groupsWrap){
    if ("IntersectionObserver" in window){
      var techIo = new IntersectionObserver(function(en){
        if (en[0].isIntersecting){ ensureTech(); techIo.disconnect(); }
      }, { rootMargin: "700px 0px" });
      techIo.observe(groupsWrap);
    } else ensureTech();
    var techTimer = 0;
    searchIn.addEventListener("input", function(){
      ensureTech();
      clearTimeout(techTimer); techTimer = setTimeout(applyTech, 90);
    });
    searchIn.addEventListener("focus", ensureTech);
    filterSel.addEventListener("change", function(){ ensureTech(); applyTech(); });
    filterSel.addEventListener("focus", ensureTech);
    document.getElementById("expandAll").addEventListener("click",function(){
      ensureTech();
      groupEls.forEach(function(g){
        if (!g.classList.contains("hide")){
          g.classList.add("open");
          g.querySelector(".tech-head").setAttribute("aria-expanded","true");
          if (!g._rendered) renderChips(g, searchIn.value.trim().toLowerCase());
        }
      });
    });
    document.getElementById("collapseAll").addEventListener("click",function(){
      ensureTech();
      groupEls.forEach(function(g){
        g.classList.remove("open");
        g.querySelector(".tech-head").setAttribute("aria-expanded","false");
      });
    });
  }

  /* ============ AI assistant demo ============ */
  var ANSWERS = [
    {keys:["price","cost","charge","দাম","খরচ","টাকা"],
     en:"Every project is priced by what it needs — pages, design and features. Message Isahak on WhatsApp with your idea and you will get a clear quote before any work starts.",
     bn:"প্রতিটি প্রজেক্টের দাম নির্ভর করে প্রয়োজনের ওপর — পেজ, ডিজাইন আর ফিচার। আপনার আইডিয়া WhatsApp-এ জানালে কাজ শুরুর আগেই পরিষ্কার দাম পাবেন।"},
    {keys:["time","long","days","সময়","দিন","কতদিন"],
     en:"A focused business website usually moves quickly: design preview first, then build, then a phone check before launch. You approve the full preview before anything goes live.",
     bn:"মনোযোগী ব্যবসায়িক ওয়েবসাইট সাধারণত দ্রুত এগোয়: আগে ডিজাইন প্রিভিউ, তারপর বিল্ড, লাইভের আগে ফোনে যাচাই। লাইভ হওয়ার আগে পুরো প্রিভিউ আপনি অনুমোদন করেন।"},
    {keys:["service","build","website","সার্ভিস","ওয়েবসাইট","বানান"],
     en:"Isahak builds business and institution websites, AI-powered sites and dashboards, guides and content sites, and redesigns — phone-first, in English and Bengali, with light and dark modes.",
     bn:"ইসাহাক বানান ব্যবসা ও প্রতিষ্ঠানের ওয়েবসাইট, AI-চালিত সাইট ও ড্যাশবোর্ড, গাইড ও কনটেন্ট সাইট, আর রিডিজাইন — ফোন-ফার্স্ট, ইংরেজি ও বাংলায়, লাইট ও ডার্ক মোডসহ।"},
    {keys:["contact","whatsapp","email","যোগাযোগ","ইমেইল"],
     en:"You can reach Isahak on WhatsApp or by email at mdisahakali354@gmail.com — or use the project form at the bottom of this page.",
     bn:"ইসাহাকের সাথে WhatsApp-এ বা mdisahakali354@gmail.com ইমেইলে যোগাযোগ করতে পারেন — অথবা এই পেজের নিচের প্রজেক্ট ফর্ম ব্যবহার করুন।"},
    {keys:["bengali","bangla","language","বাংলা","ভাষা"],
     en:"Yes — sites open in English first for a professional impression, with full Bengali one tap away, just like this page.",
     bn:"হ্যাঁ — পেশাদার ধারণার জন্য সাইট ইংরেজিতে খোলে, আর এক ট্যাপেই পুরো বাংলা, ঠিক এই পেজের মতো।"},
    {keys:["payment","pay","bkash","stripe","পেমেন্ট","বিকাশ"],
     en:"For client projects, payment options such as Stripe, PayPal, bKash, Nagad and SSLCommerz can be set up. Project payment itself is arranged personally.",
     bn:"ক্লায়েন্ট প্রজেক্টে Stripe, PayPal, bKash, Nagad ও SSLCommerz-এর মতো পেমেন্ট অপশন সেটআপ করা যায়। প্রজেক্টের পেমেন্ট ব্যক্তিগতভাবে ব্যবস্থা করা হয়।"}
  ];
  var FALLBACK = {
    en:"Good question. In this demo I can help with services, price, timing, languages and payment — for anything else, message Isahak directly on WhatsApp.",
    bn:"ভালো প্রশ্ন। এই ডেমোতে আমি সার্ভিস, দাম, সময়, ভাষা আর পেমেন্ট নিয়ে সাহায্য করতে পারি — অন্য কিছুর জন্য সরাসরি WhatsApp-এ ইসাহাককে মেসেজ করুন।"};
  var PRESETS = [
    {en:"What can you build?",bn:"কী বানাতে পারেন?"},
    {en:"How much does it cost?",bn:"দাম কত?"},
    {en:"How long does it take?",bn:"কত সময় লাগে?"},
    {en:"Bengali and English?",bn:"বাংলা ও ইংরেজি হবে?"}
  ];
  var chatLog=document.getElementById("chatLog");
  var askChips=document.getElementById("askChips");
  function addMsg(text,who){
    var d=document.createElement("div"); d.className="msg "+who; d.textContent=text;
    chatLog.appendChild(d); chatLog.scrollTop=chatLog.scrollHeight;
  }
  function answer(q){
    var low=q.toLowerCase(), found=null;
    ANSWERS.forEach(function(a){
      if (!found && a.keys.some(function(k){ return low.indexOf(k)>-1; })) found=a;
    });
    setTimeout(function(){ addMsg(found?found[lang()]:FALLBACK[lang()],"bot"); }, reduced?0:420);
  }
  function buildChat(){
    if (!chatLog) return;
    chatLog.innerHTML=""; addMsg(t("chatHello"),"bot");
    askChips.innerHTML="";
    PRESETS.forEach(function(p){
      var b=document.createElement("button"); b.type="button"; b.textContent=p[lang()];
      b.addEventListener("click",function(){ addMsg(p[lang()],"me"); answer(p.en+" "+p.bn); });
      askChips.appendChild(b);
    });
  }
  var chatForm=document.getElementById("chatForm");
  if (chatForm){
    buildChat();
    chatForm.addEventListener("submit",function(e){
      e.preventDefault();
      var inp=document.getElementById("chatInput"), v=inp.value.trim();
      if (!v) return;
      addMsg(v,"me"); inp.value=""; answer(v);
    });
  }

  /* ============ validation helpers ============ */
  var EMAIL=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function openMail(url){
    var a=document.createElement("a"); a.href=url;
    document.body.appendChild(a); a.click(); a.remove();
  }
  function mark(input,errEl,ok){
    errEl.classList.toggle("show",!ok);
    input.setAttribute("aria-invalid", ok?"false":"true");
    return ok;
  }

  /* auth demo */
  var authForm=document.getElementById("authForm");
  if (authForm){
    var authOk=document.getElementById("authOk");
    function authDemo(){ authOk.textContent=t("authDemo"); authOk.classList.add("show"); }
    authForm.addEventListener("submit",function(e){
      e.preventDefault();
      var em=document.getElementById("authEmail"), pw=document.getElementById("authPass");
      var ok1=mark(em,document.getElementById("authEmailErr"),EMAIL.test(em.value.trim()));
      var ok2=mark(pw,document.getElementById("authPassErr"),pw.value.length>=6);
      if (ok1&&ok2) authDemo(); else authOk.classList.remove("show");
    });
    document.querySelectorAll(".auth-social").forEach(function(b){
      b.addEventListener("click",authDemo);
    });
  }

  /* newsletter */
  var newsForm=document.getElementById("newsForm");
  if (newsForm){
    newsForm.addEventListener("submit",function(e){
      e.preventDefault();
      var em=document.getElementById("newsEmail");
      if (!mark(em,document.getElementById("newsErr"),EMAIL.test(em.value.trim()))) return;
      var ok=document.getElementById("newsOk");
      ok.textContent=t("newsOk"); ok.classList.add("show");
      var subject=encodeURIComponent("Newsletter subscribe");
      var body=encodeURIComponent("Hello Isahak,\n\nPlease subscribe "+em.value.trim()+" to your newsletter for new sites and AI notes.\n");
      openMail("mailto:mdisahakali354@gmail.com?subject="+subject+"&body="+body);
    });
  }

  /* contact form */
  var cf=document.getElementById("contactForm");
  if (cf){
    function validate(){
      var name=document.getElementById("cfName"), em=document.getElementById("cfEmail"), msg=document.getElementById("cfMsg");
      var ok=true;
      ok=mark(name,document.getElementById("cfNameErr"),name.value.trim().length>=2)&&ok;
      ok=mark(em,document.getElementById("cfEmailErr"),EMAIL.test(em.value.trim()))&&ok;
      ok=mark(msg,document.getElementById("cfMsgErr"),msg.value.trim().length>=8)&&ok;
      return ok;
    }
    function compose(){
      var name=document.getElementById("cfName").value.trim();
      var em=document.getElementById("cfEmail").value.trim();
      var type=document.getElementById("cfType").value;
      var msg=document.getElementById("cfMsg").value.trim();
      return "Hello Isahak,\n\nI want to build: "+type+"\n\n"+msg+"\n\n— "+name+" ("+em+")";
    }
    cf.addEventListener("submit",function(e){
      e.preventDefault();
      if (!validate()) return;
      var ok=document.getElementById("cfOk");
      ok.textContent=t("cfOkWa"); ok.classList.add("show");
      window.open("https://wa.me/8801328613789?text="+encodeURIComponent(compose()),"_blank","noopener");
    });
    document.getElementById("cfEmailBtn").addEventListener("click",function(){
      if (!validate()) return;
      var ok=document.getElementById("cfOk");
      ok.textContent=t("cfOkMail"); ok.classList.add("show");
      openMail("mailto:mdisahakali354@gmail.com?subject="+
        encodeURIComponent("Website project — "+document.getElementById("cfType").value)+
        "&body="+encodeURIComponent(compose()));
    });
  }

  /* language changes: refresh dynamic UI */
  syncPlaceholders();
  var lastLang=lang();
  new MutationObserver(function(){
    if (lang()===lastLang) return;
    lastLang=lang();
    syncPlaceholders();
    if (groupsWrap && techBuilt){ buildFilter(); buildGroups(); applyTech(); }
    buildChat();
    if (window.__syncSliderLabels) window.__syncSliderLabels();
  }).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();

;

(function(){"use strict";
 var header=document.querySelector("header"), ticking=false, wasScrolled=null;
 function sync(){ var sc=window.scrollY>8; if(sc!==wasScrolled){wasScrolled=sc;header.classList.toggle("scrolled",sc);} ticking=false; }
 window.addEventListener("scroll",function(){ if(!ticking){ticking=true;requestAnimationFrame(sync);} },{passive:true}); sync();
 if ("IntersectionObserver" in window){
   var io=new IntersectionObserver(function(entries){
     entries.forEach(function(e){
       e.target.classList.toggle("anim-paused", !e.isIntersecting);
     });
   },{threshold:0});
   document.querySelectorAll(".hero,.marquee,.contact-panel").forEach(function(el){ io.observe(el); });
 }
 document.addEventListener("visibilitychange",function(){
   document.body.classList.toggle("anim-paused", document.hidden);
 });
})();

;

/* ===== cosmic flight: live starfield + hero parallax ===== */
(function(){
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;

  /* --- starfield: stars drift past like a slow flight through space;
         scrolling boosts the speed and stretches them into streaks --- */
  var canvas = document.getElementById("starfield");
  var starCtx = null;
  try { starCtx = canvas && canvas.getContext ? canvas.getContext("2d") : null; } catch(e){}
  if (canvas && starCtx){
    var ctx = starCtx;
    var W = 0, H = 0, stars = [], boost = 0, lastY = window.scrollY || 0;
    var mx = 0, my = 0, tmx = 0, tmy = 0, raf = 0, lastT = 0;
    var PALETTE_DARK = ["#ffffff", "#beffe0", "#aae1ff", "#ffe096"];
    var PALETTE_LIGHT = ["#103454", "#067647", "#0e6e8c", "#b46e0a"];
    var phoneMode = window.innerWidth <= 900;
    var liteSky = reduced || !!window.__lite;

    function seed(){
      var phone = window.innerWidth <= 900; phoneMode = phone;
      var dpr = 1;
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = phone ? 84 : Math.max(80, Math.min(130, Math.round(W * H / 14000)));
      stars = [];
      for (var i = 0; i < n; i++){
        var z = .22 + Math.random() * .78;
        stars.push({
          x: Math.random() * W, y: Math.random() * H, z: z,
          r: .5 + z * 1.5, c: Math.floor(Math.random() * 4),
          ph: Math.random() * 6.283, tw: .6 + Math.random() * 1.7
        });
      }
    }
    function draw(t, move){
      var dark = document.documentElement.getAttribute("data-theme") === "dark";
      var pal = dark ? PALETTE_DARK : PALETTE_LIGHT;
      var baseA = dark ? .98 : .6;
      ctx.clearRect(0, 0, W, H);
      var speed = .14 + boost;
      for (var i = 0; i < stars.length; i++){
        var s = stars[i];
        if (move){
          s.y += speed * s.z * 1.6;
          s.x += (s.x - W / 2) * .00016 * (1 + boost * 2.2) * s.z;
          if (s.y > H + 6){ s.y = -6; s.x = Math.random() * W; }
          if (s.x < -6) s.x = W + 6; else if (s.x > W + 6) s.x = -6;
        }
        var tw = .62 + .38 * Math.sin(s.ph + t * .001 * s.tw);
        var a = baseA * s.z * tw;
        ctx.globalAlpha = a;
        var px = s.x + mx * s.z * 20, py = s.y + my * s.z * 14;
        var streak = boost * s.z * 15;
        if (streak > 2.5){
          ctx.globalAlpha = a * .8; ctx.strokeStyle = pal[s.c];
          ctx.lineWidth = Math.max(.7, s.r * .8);
          ctx.beginPath(); ctx.moveTo(px, py - streak); ctx.lineTo(px, py); ctx.stroke();
        }
        ctx.globalAlpha = a; ctx.fillStyle = pal[s.c];
        ctx.beginPath(); ctx.arc(px, py, s.r, 0, 6.2832); ctx.fill();
        if (s.z > (phoneMode ? .95 : .9)){ /* brightest stars get a soft halo */
          ctx.globalAlpha = a * .16; ctx.fillStyle = pal[s.c];
          ctx.beginPath(); ctx.arc(px, py, s.r * 3.4, 0, 6.2832); ctx.fill();
        }
        if (!phoneMode && s.z > .94){ /* the very brightest twinkle with cross rays */
          var ray = (5 + 4 * tw) * s.z;
          ctx.globalAlpha = a * .55; ctx.strokeStyle = pal[s.c];
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(px - ray, py); ctx.lineTo(px + ray, py);
          ctx.moveTo(px, py - ray); ctx.lineTo(px, py + ray);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    }
    function frame(t){
      raf = 0;
      if (document.hidden) return;
      raf = requestAnimationFrame(frame);
      if (t - lastT < (phoneMode ? 42 : 50)) return;
      lastT = t;
      boost *= .94; if (boost < .001) boost = 0;
      mx += (tmx - mx) * .04; my += (tmy - my) * .04;
      draw(t, true);
    }
    seed();
    var resizeTimer = 0;
    window.addEventListener("resize", function(){
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function(){ seed(); if (liteSky) draw(1200, false); }, 160);
    }, { passive: true });
    if (liteSky){
      draw(1200, false);
      new MutationObserver(function(){ draw(1200, false); })
        .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    } else {
      raf = requestAnimationFrame(frame);
      document.addEventListener("visibilitychange", function(){
        if (!document.hidden && !raf) raf = requestAnimationFrame(frame);
      });
      window.addEventListener("scroll", function(){
        var y = window.scrollY || 0;
        boost = Math.min(3.4, boost + Math.abs(y - lastY) * .0045);
        lastY = y;
      }, { passive: true });
      if (finePointer){
        window.addEventListener("pointermove", function(e){
          tmx = (e.clientX / Math.max(1, W) - .5) * 2;
          tmy = (e.clientY / Math.max(1, H) - .5) * 2;
        }, { passive: true });
      }
    }
  }

  /* --- hero depth parallax: orbit, chips and headline drift apart --- */
  var hero = document.querySelector(".hero");
  if (hero && finePointer && !reduced){
    var px = 0, py = 0, tx = 0, ty = 0, running = false;
    function tick(){
      px += (tx - px) * .055; py += (ty - py) * .055;
      hero.style.setProperty("--px", px.toFixed(3));
      hero.style.setProperty("--py", py.toFixed(3));
      if (Math.abs(tx - px) > .001 || Math.abs(ty - py) > .001){
        requestAnimationFrame(tick);
      } else { running = false; }
    }
    hero.addEventListener("pointermove", function(e){
      var r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - .5) * 2;
      ty = ((e.clientY - r.top) / r.height - .5) * 2;
      if (!running){ running = true; requestAnimationFrame(tick); }
    }, { passive: true });
    hero.addEventListener("pointerleave", function(){
      tx = 0; ty = 0;
      if (!running){ running = true; requestAnimationFrame(tick); }
    }, { passive: true });
  }
})();

;

/* ===== tech demos: Lenis, R3F-style 3D, Aceternity/Magic UI,
   Lottie, Rive, tsParticles, Globe.gl, WebGPU, Resend,
   Vercel Analytics, PWA — every library lazy-loads. ===== */
(function(){
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(pointer: fine)").matches;
  function lang(){ return document.documentElement.lang === "bn" ? "bn" : "en"; }
  var scriptCache = {}, loadQueue = [], loadsActive = 0;
  function loadScript(src){
    if (scriptCache[src]) return scriptCache[src];
    scriptCache[src] = new Promise(function(res, rej){
      loadQueue.push({ src: src, res: res, rej: rej, tries: 0 });
      pumpLoads();
    });
    return scriptCache[src];
  }
  function pumpLoads(){
    while (loadsActive < 2 && loadQueue.length){
      (function(job){
        loadsActive++;
        var sc = document.createElement("script");
        sc.src = job.src; sc.async = true;
        sc.onload = function(){ loadsActive--; job.res(); pumpLoads(); };
        sc.onerror = function(){
          loadsActive--;
          if (++job.tries < 2){ loadQueue.unshift(job); }
          else { delete scriptCache[job.src]; job.rej(new Error(job.src)); }
          pumpLoads();
        };
        document.head.appendChild(sc);
      })(loadQueue.shift());
    }
  }
  /* pretty planet used whenever a CDN demo cannot load — nothing stays blank */
  function orbitFallback(host, colors){
    if (!host || host.querySelector(".orbit-fallback")) return null;
    var c = colors || ["#12b76a", "#7ef0b2", "#ffc24d"];
    var wrap = document.createElement("div");
    wrap.className = "orbit-fallback";
    wrap.setAttribute("aria-hidden", "true");
    wrap.innerHTML =
      '<svg viewBox="0 0 400 300" width="100%" height="100%">' +
      '<defs><radialGradient id="ofg' + Math.floor(Math.random()*1e6) + '" cx="35%" cy="30%">' +
      '<stop offset="0%" stop-color="' + c[1] + '"/><stop offset="100%" stop-color="' + c[0] + '"/>' +
      '</radialGradient></defs>' +
      '<g class="of-spin"><ellipse cx="200" cy="150" rx="150" ry="52" fill="none" ' +
      'stroke="' + c[2] + '" stroke-width="3" opacity=".85" transform="rotate(-14 200 150)"/>' +
      '<circle cx="338" cy="112" r="10" fill="' + c[2] + '"/>' +
      '<circle cx="66" cy="192" r="7" fill="#5ec8e8"/></g>' +
      '<circle cx="200" cy="150" r="72" fill="' + c[0] + '"/>' +
      '<circle cx="176" cy="122" r="20" fill="#ffffff" opacity=".35"/>' +
      '<circle cx="228" cy="176" r="14" fill="#000000" opacity=".18"/></svg>';
    host.appendChild(wrap);
    return wrap;
  }
  function whenNear(el, cb, margin){
    if (!el) return;
    if (!("IntersectionObserver" in window)){ cb(); return; }
    var io = new IntersectionObserver(function(en){
      if (en[0].isIntersecting){ cb(); io.disconnect(); }
    }, { rootMargin: (margin || 550) + "px 0px" });
    io.observe(el);
  }
  function scrollToEl(el){
    if (!el) return;
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -84, duration: 1.25 });
    else el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }

  /* ---------- Lenis smooth scroll ---------- */
  function initLenis(){
    if (reduced || !window.Lenis || window.__lenis) return;
    var lenis = new window.Lenis({
      lerp: 0.09, smoothWheel: true, syncTouch: false, wheelMultiplier: 1
    });
    window.__lenis = lenis;
    document.documentElement.classList.add("lenis");
    var lenisRaf = 0;
    function raf(time){
      lenisRaf = 0;
      if (document.hidden) return;
      lenis.raf(time);
      lenisRaf = requestAnimationFrame(raf);
    }
    lenisRaf = requestAnimationFrame(raf);
    document.addEventListener("visibilitychange", function(){
      if (!document.hidden && !lenisRaf) lenisRaf = requestAnimationFrame(raf);
    });
    if (window.ScrollTrigger) lenis.on("scroll", window.ScrollTrigger.update);
    document.addEventListener("click", function(e){
      var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var id = a.getAttribute("href");
      if (!id || id.length < 2) return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      if (id === "#top") lenis.scrollTo(0, { duration: 1.25 });
      else lenis.scrollTo(el, { offset: -84, duration: 1.25 });
      try { history.pushState(null, "", id); } catch (err) {}
    });
    document.addEventListener("click", function(e){
      var top = e.target.closest ? e.target.closest("#toTop") : null;
      if (!top) return;
      e.preventDefault(); e.stopPropagation();
      lenis.scrollTo(0, { duration: 1.25 });
    }, true);
  }
  if (!reduced && fine && !window.__lite){
    var startLenis = function(){
      loadScript("https://cdn.jsdelivr.net/npm/lenis@1.1.18/dist/lenis.min.js")
        .then(initLenis).catch(function(){});
    };
    if ("requestIdleCallback" in window) requestIdleCallback(startLenis, { timeout: 2500 });
    else setTimeout(startLenis, 900);
  }

  /* ---------- Aceternity spotlight + Magic UI shimmer ---------- */
  var fxStage = document.getElementById("fxStage");
  if (fxStage){
    fxStage.addEventListener("pointermove", function(e){
      var r = fxStage.getBoundingClientRect();
      fxStage.style.setProperty("--fx", ((e.clientX - r.left) / r.width * 100) + "%");
      fxStage.style.setProperty("--fy", ((e.clientY - r.top) / r.height * 100) + "%");
    }, { passive: true });
  }
  var shimmerBtn = document.getElementById("shimmerBtn");
  if (shimmerBtn) shimmerBtn.addEventListener("click", function(){
    scrollToEl(document.getElementById("contact"));
  });

  /* ---------- React Three Fiber style 3D (Three.js scene) ---------- */
  var r3fStage = document.getElementById("r3fStage");
  var r3fSpinBtn = document.getElementById("r3fSpin");
  var spinning = !reduced, r3f = null, r3fColor = "mint", r3fFallback = null;
  function syncSpinLabel(){
    if (!r3fSpinBtn) return;
    r3fSpinBtn.textContent = spinning
      ? (lang() === "bn" ? "ঘোরা থামান" : "Pause spin")
      : (lang() === "bn" ? "ঘোরা চালান" : "Resume spin");
    r3fSpinBtn.setAttribute("aria-pressed", spinning ? "true" : "false");
  }
  if (r3fSpinBtn) r3fSpinBtn.addEventListener("click", function(){
    spinning = !spinning; syncSpinLabel();
    if (r3f) r3f.kick();
  });
  syncSpinLabel();
  function initR3F(){
    if (!window.THREE || r3f) return;
    var THREE = window.THREE;
    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch (e) { return; }
    var phone3d = window.innerWidth < 700;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, phone3d ? 1.15 : 1.6));
    r3fStage.appendChild(renderer.domElement);
    r3fStage.classList.add("live");
    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.z = 5.4;
    scene.add(new THREE.AmbientLight(0xbfd9ff, 0.75));
    var sun = new THREE.DirectionalLight(0xffffff, 1.25);
    sun.position.set(4, 3, 5); scene.add(sun);
    var glow = new THREE.PointLight(0x3ddc97, 1.1, 12);
    glow.position.set(-3.4, -2, 2.6); scene.add(glow);

    var group = new THREE.Group(); scene.add(group);
    var planetMat = new THREE.MeshStandardMaterial({
      color: 0x12b76a, roughness: 0.38, metalness: 0.12, flatShading: true
    });
    var planet = new THREE.Mesh(
      new THREE.SphereGeometry(1.14, phone3d ? 28 : 40, phone3d ? 20 : 28), planetMat);
    group.add(planet);
    var wireMat = new THREE.MeshBasicMaterial({
      color: 0x7ef0b2, wireframe: true, transparent: true, opacity: 0.34
    });
    var wire = new THREE.Mesh(new THREE.IcosahedronGeometry(1.34, 1), wireMat);
    group.add(wire);
    var ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.82, 0.016, 8, phone3d ? 90 : 130),
      new THREE.MeshBasicMaterial({ color: 0xffc24d, transparent: true, opacity: 0.85 }));
    ring.rotation.x = Math.PI / 2.35; ring.rotation.y = 0.32;
    group.add(ring);
    var sats = new THREE.Group(); group.add(sats);
    [[1.82, 0, 0xffc24d, 0.1], [-1.28, 1.28, 0x5ec8e8, 0.08],
     [0.4, -1.78, 0xfda4c8, 0.07]].forEach(function(s){
      var m = new THREE.Mesh(new THREE.SphereGeometry(s[3], 18, 14),
        new THREE.MeshStandardMaterial({ color: s[2], roughness: 0.3, emissive: s[2], emissiveIntensity: 0.35 }));
      m.position.set(s[0], s[1], 0.25); sats.add(m);
    });
    var starGeo = new THREE.BufferGeometry();
    var pts = [];
    for (var i = 0; i < (phone3d ? 150 : 240); i++){
      pts.push((Math.random() - 0.5) * 11, (Math.random() - 0.5) * 7,
               -2.5 - Math.random() * 3);
    }
    starGeo.setAttribute("position",
      new THREE.Float32BufferAttribute(pts, 3));
    scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({
      color: 0xcfe6ff, size: 0.035, transparent: true, opacity: 0.85
    })));
    group.rotation.z = -0.12;

    var targetY = 0, targetX = 0, dragging = false, lastX = 0, lastY = 0;
    r3fStage.addEventListener("pointerdown", function(e){
      dragging = true; lastX = e.clientX; lastY = e.clientY;
      try { r3fStage.setPointerCapture(e.pointerId); } catch (err) {}
    });
    r3fStage.addEventListener("pointermove", function(e){
      if (!dragging) return;
      targetY += (e.clientX - lastX) * 0.008;
      targetX += (e.clientY - lastY) * 0.005;
      targetX = Math.max(-0.7, Math.min(0.7, targetX));
      lastX = e.clientX; lastY = e.clientY;
      kick();
    }, { passive: true });
    ["pointerup", "pointercancel"].forEach(function(ev){
      r3fStage.addEventListener(ev, function(){ dragging = false; });
    });

    var lastW = 0, lastH = 0, resizeRaf = 0;
    function resize(){
      var w = Math.round(r3fStage.clientWidth), h = Math.round(r3fStage.clientHeight);
      /* Never size the drawing buffer from a squeezed/hidden measurement
         (lazy init, content-visibility, mid-rotation): wait for the real
         full-width box instead of baking in a narrow strip. */
      if (w < 120 || h < 120){
        if (!resizeRaf) resizeRaf = requestAnimationFrame(function(){
          resizeRaf = 0; resize();
        });
        return;
      }
      if (w === lastW && h === lastH) return;
      lastW = w; lastH = h;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1,
        window.innerWidth < 700 ? 1.15 : 1.6));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      /* Pull the camera back on squarer phone stages so the whole ring
         and satellites stay in frame — no squeeze, no clipping. */
      camera.position.z = Math.min(7.4, Math.max(5.4,
        2.08 / (Math.tan(camera.fov * Math.PI / 360) * camera.aspect)));
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
      if (typeof kick === "function") kick();
    }
    resize();
    requestAnimationFrame(resize);
    if ("ResizeObserver" in window) new ResizeObserver(resize).observe(r3fStage);
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("orientationchange", function(){
      lastW = 0; lastH = 0;
      setTimeout(resize, 60); setTimeout(resize, 320);
    });

    var visible = true, raf = 0, last = performance.now(), lastDraw = 0;
    function frame(now){
      raf = 0;
      if (!visible || document.hidden) return;
      if (now - lastDraw < 20){ raf = requestAnimationFrame(frame); return; }
      lastDraw = now;
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (spinning && !dragging) targetY += dt * 0.42;
      group.rotation.y += (targetY - group.rotation.y) * 0.07;
      group.rotation.x += (targetX - group.rotation.x) * 0.07;
      wire.rotation.y -= dt * 0.16;
      wire.rotation.x += dt * 0.05;
      sats.rotation.z += dt * (spinning ? 0.55 : 0.08);
      planet.position.y = Math.sin(now * 0.0011) * 0.05;
      renderer.render(scene, camera);
      if (spinning || dragging ||
          Math.abs(targetY - group.rotation.y) > 0.001)
        raf = requestAnimationFrame(frame);
    }
    function kick(){
      last = performance.now();
      if (!raf && visible) raf = requestAnimationFrame(frame);
    }
    if ("IntersectionObserver" in window){
      new IntersectionObserver(function(en){
        visible = en[0].isIntersecting;
        if (visible){ resize(); kick(); }
      }).observe(r3fStage);
    }
    document.addEventListener("visibilitychange", function(){
      if (!document.hidden) kick();
    });
    renderer.render(scene, camera);
    kick();
    r3f = { kick: kick, planetMat: planetMat, wireMat: wireMat, glow: glow };
    var pending = R3F_COLORS[r3fColor];
    if (pending){
      planetMat.color.setHex(pending[0]);
      wireMat.color.setHex(pending[1]);
      glow.color.setHex(pending[2]);
      kick();
    }
  }
  whenNear(r3fStage, function(){
    if (window.__USE_REACT_R3F__) return;
    loadScript("https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js")
      .then(initR3F).catch(function(){
        r3fFallback = orbitFallback(r3fStage);
        var hud = r3fStage.querySelector(".r3f-hud");
        if (hud) hud.innerHTML = "&lt;Canvas&gt; <b>●</b> " +
          (lang() === "bn" ? "অফলাইন 3D প্রিভিউ" : "offline 3D preview");
      });
  });
  var R3F_COLORS = {
    mint:   [0x12b76a, 0x7ef0b2, 0x3ddc97],
    violet: [0x7c5cd6, 0xc4b5fd, 0xa78bfa],
    amber:  [0xf79009, 0xffd34d, 0xffc24d]
  };
  document.querySelectorAll("[data-r3f-color]").forEach(function(btn){
    btn.addEventListener("click", function(){
      document.querySelectorAll("[data-r3f-color]").forEach(function(b){
        b.classList.toggle("on", b === btn);
      });
      r3fColor = btn.getAttribute("data-r3f-color");
      window.dispatchEvent(new CustomEvent("r3f-color",{detail:r3fColor}));
      var c = R3F_COLORS[r3fColor];
      if (r3fFallback && c){
        var css = ["#" + c[0].toString(16).padStart(6, "0"),
                   "#" + c[1].toString(16).padStart(6, "0"),
                   "#" + c[2].toString(16).padStart(6, "0")];
        r3fFallback.remove(); r3fFallback = null;
        r3fFallback = orbitFallback(r3fStage, css);
      }
      if (r3f && c){
        r3f.planetMat.color.setHex(c[0]);
        r3f.wireMat.color.setHex(c[1]);
        r3f.glow.color.setHex(c[2]);
        r3f.kick();
      }
    });
  });

  /* ---------- Lottie ---------- */
  var lottieAnim = null, lottiePlaying = !reduced, lottieSpeed = 1;
  var lottieToggle = document.getElementById("lottieToggle");
  var lottieSpeedBtn = document.getElementById("lottieSpeed");
  var lottieNote = document.getElementById("lottieNote");
  function syncLottieLabels(){
    if (lottieToggle) lottieToggle.textContent = lottiePlaying
      ? (lang() === "bn" ? "থামান" : "Pause")
      : (lang() === "bn" ? "চালান" : "Play");
    if (lottieSpeedBtn) lottieSpeedBtn.textContent =
      (lang() === "bn" ? "গতি: " : "Speed: ") + lottieSpeed + "×";
    if (lottieNote && lottieAnim) lottieNote.textContent =
      lang() === "bn" ? "Lottie · ভেক্টর অ্যানিমেশন" : "Lottie · vector animation";
  }
  function shapeLayer(ind, shapes, ks){
    return { ddd: 0, ind: ind, ty: 4, nm: "layer" + ind, sr: 1,
      ks: ks, ao: 0, shapes: shapes, ip: 0, op: 120, st: 0, bm: 0 };
  }
  function ellipse(x, y, w, h, fill, opacity){
    return { ty: "gr", nm: "g", it: [
      { ty: "el", p: { a: 0, k: [x, y] }, s: { a: 0, k: [w, h] } },
      { ty: "fl", c: { a: 0, k: fill }, o: { a: 0, k: opacity == null ? 100 : opacity } },
      { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] },
        s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } }
    ]};
  }
  function lottieData(){
    var baseKs = function(scaleAnim, rotAnim){
      return {
        o: { a: 0, k: 100 },
        r: rotAnim || { a: 0, k: 0 },
        p: { a: 0, k: [200, 200, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: scaleAnim || { a: 0, k: [100, 100, 100] }
      };
    };
    var pulse = { a: 1, k: [
      { t: 0, s: [92, 92, 100], e: [104, 104, 100] },
      { t: 60, s: [104, 104, 100], e: [92, 92, 100] },
      { t: 120, s: [92, 92, 100] }
    ]};
    var spin = { a: 1, k: [
      { t: 0, s: [0], e: [360] }, { t: 120, s: [360] }
    ]};
    var ring = { ty: "gr", nm: "ring", it: [
      { ty: "el", p: { a: 0, k: [0, 0] }, s: { a: 0, k: [318, 128] } },
      { ty: "st", c: { a: 0, k: [0.24, 0.86, 0.59, 1] }, o: { a: 0, k: 90 },
        w: { a: 0, k: 7 }, lc: 2, lj: 2 },
      { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] },
        s: { a: 0, k: [100, 100] }, r: { a: 0, k: -18 }, o: { a: 0, k: 100 } }
    ]};
    return {
      v: "5.7.4", fr: 60, ip: 0, op: 120, w: 400, h: 400,
      nm: "Orbit planet", ddd: 0, assets: [],
      layers: [
        shapeLayer(1, [ring], baseKs()),
        shapeLayer(2, [
          ellipse(0, 0, 176, 176, [0.07, 0.72, 0.42, 1]),
          ellipse(-40, -46, 58, 58, [1, 1, 1, 1], 50),
          ellipse(34, 42, 44, 44, [0.02, 0.36, 0.23, 1], 55)
        ], baseKs(pulse)),
        shapeLayer(3, [
          ellipse(152, 0, 36, 36, [1, 0.76, 0.3, 1]),
          ellipse(-152, 0, 26, 26, [0.37, 0.78, 0.91, 1])
        ], baseKs(null, spin))
      ]
    };
  }
  function initLottie(){
    if (!window.lottie || lottieAnim) return;
    lottieAnim = window.lottie.loadAnimation({
      container: document.getElementById("lottieStage"),
      renderer: "svg", loop: true, autoplay: lottiePlaying,
      animationData: lottieData()
    });
    if (lottieAnim.setSpeed) lottieAnim.setSpeed(lottieSpeed);
    syncLottieLabels();
    var stage = document.getElementById("demo-lottie");
    if ("IntersectionObserver" in window && stage){
      new IntersectionObserver(function(en){
        if (!lottieAnim) return;
        if (en[0].isIntersecting && lottiePlaying) lottieAnim.play();
        else lottieAnim.pause();
      }).observe(stage);
    }
  }
  whenNear(document.getElementById("demo-lottie"), function(){
    loadScript("https://cdnjs.cloudflare.com/ajax/libs/bodymovin/5.12.2/lottie.min.js")
      .then(initLottie)
      .catch(function(){
        if (lottieNote) lottieNote.textContent = "Lottie · offline preview";
        orbitFallback(document.getElementById("lottieStage"));
      });
  });
  if (lottieToggle) lottieToggle.addEventListener("click", function(){
    lottiePlaying = !lottiePlaying;
    if (lottieAnim){ if (lottiePlaying) lottieAnim.play(); else lottieAnim.pause(); }
    syncLottieLabels();
  });
  if (lottieSpeedBtn) lottieSpeedBtn.addEventListener("click", function(){
    var speeds = [1, 1.5, 2, 0.5];
    lottieSpeed = speeds[(speeds.indexOf(lottieSpeed) + 1) % speeds.length];
    if (lottieAnim) lottieAnim.setSpeed(lottieSpeed);
    syncLottieLabels();
  });
  var lottieReplay = document.getElementById("lottieReplay");
  if (lottieReplay) lottieReplay.addEventListener("click", function(){
    if (lottieAnim){ lottieAnim.goToAndPlay(0, true); lottiePlaying = true; syncLottieLabels(); }
  });
  syncLottieLabels();

  /* ---------- Rive ---------- */
  var riveInst = null, rivePlaying = !reduced;
  var riveToggle = document.getElementById("riveToggle");
  var riveNote = document.getElementById("riveNote");
  function syncRiveLabels(){
    if (riveToggle) riveToggle.textContent = rivePlaying
      ? (lang() === "bn" ? "থামান" : "Pause")
      : (lang() === "bn" ? "চালান" : "Play");
    if (riveNote && riveInst) riveNote.textContent =
      lang() === "bn" ? "Rive · .riv স্টেট মেশিন" : "Rive · .riv state machine";
  }
  function initRive(){
    if (!window.rive || riveInst) return;
    var canvas = document.getElementById("riveCanvas");
    try {
      riveInst = new window.rive.Rive({
        src: "https://cdn.rive.app/animations/vehicles.riv",
        canvas: canvas,
        autoplay: rivePlaying,
        layout: new window.rive.Layout({
          fit: window.rive.Fit.Contain,
          alignment: window.rive.Alignment.Center
        }),
        onLoad: function(){
          if (riveInst) riveInst.resizeDrawingSurfaceToCanvas();
          syncRiveLabels();
        },
        onLoadError: function(){
          if (riveNote) riveNote.textContent = "Rive · offline preview";
          var host = document.getElementById("riveCanvas");
          if (host && host.parentElement) orbitFallback(host.parentElement,
            ["#7c5cd6", "#c4b5fd", "#ffc24d"]);
        }
      });
    } catch (e) {
      if (riveNote) riveNote.textContent = "Rive · preview unavailable";
      return;
    }
    var card = document.getElementById("demo-rive");
    if ("IntersectionObserver" in window && card){
      new IntersectionObserver(function(en){
        if (!riveInst) return;
        if (en[0].isIntersecting && rivePlaying) riveInst.play();
        else riveInst.pause();
      }).observe(card);
    }
    syncRiveLabels();
  }
  whenNear(document.getElementById("demo-rive"), function(){
    loadScript("https://unpkg.com/@rive-app/canvas@2.7.0/rive.js")
      .then(initRive)
      .catch(function(){
        if (riveNote) riveNote.textContent = "Rive · offline preview";
        var host = document.getElementById("riveCanvas");
        if (host && host.parentElement) orbitFallback(host.parentElement,
          ["#7c5cd6", "#c4b5fd", "#ffc24d"]);
      });
  });
  if (riveToggle) riveToggle.addEventListener("click", function(){
    rivePlaying = !rivePlaying;
    if (riveInst){ if (rivePlaying) riveInst.play(); else riveInst.pause(); }
    syncRiveLabels();
  });
  var riveRestart = document.getElementById("riveRestart");
  if (riveRestart) riveRestart.addEventListener("click", function(){
    if (!riveInst) return;
    rivePlaying = true;
    if (riveInst.reset) riveInst.reset({ autoplay: true });
    else riveInst.play();
    syncRiveLabels();
  });
  syncRiveLabels();

  /* ---------- tsParticles ---------- */
  var particlesBox = null, particlesPreset = "stars";
  function particleOptions(preset){
    var base = {
      fullScreen: { enable: false },
      fpsLimit: window.innerWidth < 700 ? 30 : 45,
      detectRetina: window.innerWidth >= 700,
      pauseOnBlur: true,
      pauseOnOutsideViewport: true,
      interactivity: {
        events: {
          onHover: { enable: fine, mode: "repulse" },
          onClick: { enable: true, mode: "push" },
          resize: true
        },
        modes: {
          repulse: { distance: 90, duration: 0.4 },
          push: { quantity: 3 }
        }
      },
      particles: {
        number: { value: window.innerWidth < 700 ? 32 : 52, density: { enable: true, area: 700 } },
        color: { value: ["#3ddc97", "#5ec8e8", "#ffc24d", "#ffffff"] },
        shape: { type: "circle" },
        opacity: { value: { min: 0.25, max: 0.9 } },
        size: { value: { min: 1, max: 3 } },
        links: { enable: true, distance: 118, color: "#3ddc97",
                 opacity: 0.32, width: 1 },
        move: { enable: !reduced, speed: 1.05, direction: "none",
                outModes: { default: "out" } }
      }
    };
    if (preset === "snow"){
      base.particles.number.value = window.innerWidth < 700 ? 52 : 84;
      base.particles.color.value = ["#ffffff", "#d6f1ff"];
      base.particles.size.value = { min: 1.4, max: 4.2 };
      base.particles.links.enable = false;
      base.particles.move = { enable: !reduced, speed: 1.5, direction: "bottom",
        straight: false, outModes: { default: "out" } };
      base.particles.wobble = { enable: true, distance: 8, speed: 6 };
    }
    if (preset === "bubbles"){
      base.particles.number.value = 34;
      base.particles.color.value = ["#5ec8e8", "#3ddc97", "#fda4c8"];
      base.particles.size.value = { min: 4, max: 13 };
      base.particles.opacity.value = { min: 0.14, max: 0.42 };
      base.particles.links.enable = false;
      base.particles.move = { enable: !reduced, speed: 1.25, direction: "top",
        straight: false, outModes: { default: "out" } };
    }
    return base;
  }
  function loadParticles(){
    if (!window.tsParticles) return;
    var start = function(){
      window.tsParticles.load("particlesStage", particleOptions(particlesPreset))
        .then(function(c){ particlesBox = c; }).catch(function(){});
    };
    if (particlesBox && particlesBox.destroy){
      particlesBox.destroy(); particlesBox = null;
      setTimeout(start, 30);
    } else start();
  }
  whenNear(document.getElementById("demo-particles"), function(){
    loadScript("https://cdn.jsdelivr.net/npm/tsparticles@2.12.0/tsparticles.bundle.min.js")
      .then(loadParticles).catch(function(){ particlesFallback(); });
  });
  var particlesFb = null;
  function particlesFallback(){
    var stage = document.getElementById("particlesStage");
    if (!stage || particlesFb) return;
    var cv = document.createElement("canvas");
    cv.className = "particles-fallback";
    stage.appendChild(cv);
    var ctx = cv.getContext("2d"), dots = [], raf = 0, visible = true, last = 0;
    var hues = { stars: "#7ef0b2", snow: "#ffffff", bubbles: "#5ec8e8" };
    function seed(){
      cv.width = stage.clientWidth || 320; cv.height = stage.clientHeight || 300;
      dots = [];
      for (var i = 0; i < 46; i++) dots.push({
        x: Math.random() * cv.width, y: Math.random() * cv.height,
        r: 1 + Math.random() * 2.6, vx: (Math.random() - .5) * .35,
        vy: (Math.random() - .5) * .35 });
    }
    function frame(t){
      raf = 0;
      if (!visible || document.hidden) return;
      raf = requestAnimationFrame(frame);
      if (t - last < 40) return;
      last = t;
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = hues[particlesPreset] || hues.stars;
      dots.forEach(function(d){
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0 || d.x > cv.width) d.vx *= -1;
        if (d.y < 0 || d.y > cv.height) d.vy *= -1;
        ctx.globalAlpha = .75;
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.2832); ctx.fill();
      });
      ctx.globalAlpha = 1;
    }
    seed();
    if ("ResizeObserver" in window) new ResizeObserver(seed).observe(stage);
    if ("IntersectionObserver" in window)
      new IntersectionObserver(function(en){
        visible = en[0].isIntersecting;
        if (visible && !raf && !reduced) raf = requestAnimationFrame(frame);
      }).observe(stage);
    if (reduced) frame(performance.now());
    else raf = requestAnimationFrame(frame);
    particlesFb = { redraw: function(){ seed(); if (reduced) frame(performance.now()); } };
  }
  document.querySelectorAll("[data-particles]").forEach(function(btn){
    btn.addEventListener("click", function(){
      document.querySelectorAll("[data-particles]").forEach(function(b){
        b.classList.toggle("on", b === btn);
      });
      particlesPreset = btn.getAttribute("data-particles");
      if (particlesFb) particlesFb.redraw(); else loadParticles();
    });
  });

  /* ---------- Globe.gl (tap to load — heaviest demo) ---------- */
  var globeBtn = document.getElementById("globeBtn");
  var globeLoaded = false;
  if (globeBtn) globeBtn.addEventListener("click", function(){
    if (globeLoaded) return;
    globeLoaded = true;
    globeBtn.disabled = true;
    globeBtn.textContent = lang() === "bn" ? "গ্লোব লোড হচ্ছে…" : "Loading globe…";
    loadScript("https://cdn.jsdelivr.net/npm/globe.gl@2.32.0/dist/globe.gl.min.js")
      .then(initGlobe)
      .catch(function(){
        globeLoaded = false;
        globeBtn.disabled = false;
        globeBtn.textContent = lang() === "bn"
          ? "আবার চেষ্টা করুন" : "Try loading again";
      });
  });
  function initGlobe(){
    var stage = document.getElementById("globeStage");
    if (!window.Globe || !stage){
      globeLoaded = false;
      if (globeBtn){
        globeBtn.disabled = false;
        globeBtn.textContent = lang() === "bn" ? "আবার চেষ্টা করুন" : "Try loading again";
      }
      return;
    }
    var home = { lat: 25.62, lng: 88.63, name: "Dinajpur" };
    var cities = [
      home,
      { lat: 23.81, lng: 90.41, name: "Dhaka" },
      { lat: 51.5, lng: -0.12, name: "London" },
      { lat: 40.71, lng: -74.0, name: "New York" },
      { lat: 35.68, lng: 139.69, name: "Tokyo" },
      { lat: -33.87, lng: 151.21, name: "Sydney" },
      { lat: 25.2, lng: 55.27, name: "Dubai" }
    ];
    var load = document.getElementById("globeLoad");
    if (load) load.remove();
    var globe = window.Globe()(stage)
      .width(stage.clientWidth || 340).height(340)
      .backgroundColor("rgba(0,0,0,0)")
      .showAtmosphere(true).atmosphereColor("#3ddc97").atmosphereAltitude(0.18)
      .pointsData(cities)
      .pointLat("lat").pointLng("lng").pointAltitude(0.02)
      .pointRadius(0.55)
      .pointColor(function(d){ return d.name === "Dinajpur" ? "#ffc24d" : "#3ddc97"; })
      .labelsData(cities)
      .labelLat("lat").labelLng("lng").labelText("name")
      .labelSize(1.25).labelDotRadius(0.32)
      .labelColor(function(){ return "rgba(217,255,233,.92)"; })
      .labelResolution(2)
      .arcsData(cities.slice(1).map(function(c){
        return { startLat: home.lat, startLng: home.lng,
                 endLat: c.lat, endLng: c.lng };
      }))
      .arcColor(function(){ return ["rgba(255,194,77,.95)", "rgba(61,220,151,.25)"]; })
      .arcAltitude(0.22).arcStroke(0.55)
      .arcDashLength(0.45).arcDashGap(0.28)
      .arcDashAnimateTime(reduced ? 0 : 1900);
    try {
      var mat = globe.globeMaterial();
      if (mat && mat.color) mat.color.setHex(0x0d2b44);
      if (mat && mat.emissive) mat.emissive.setHex(0x06231a);
    } catch (e) {}
    var controls = globe.controls();
    if (controls){
      controls.autoRotate = !reduced;
      controls.autoRotateSpeed = 0.65;
      controls.enableZoom = fine;
    }
    globe.pointOfView({ lat: 24, lng: 86, altitude: 2.15 }, 0);
    try {
      var renderer = globe.renderer && globe.renderer();
      if (renderer && renderer.setPixelRatio)
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    } catch (e) {}
    if ("ResizeObserver" in window){
      new ResizeObserver(function(){
        globe.width(stage.clientWidth || 340);
      }).observe(stage);
    }
    if ("IntersectionObserver" in window){
      new IntersectionObserver(function(en){
        var on = en[0].isIntersecting;
        if (controls) controls.autoRotate = on && !reduced;
        try {
          if (on && globe.resumeAnimation) globe.resumeAnimation();
          else if (!on && globe.pauseAnimation) globe.pauseAnimation();
        } catch (e) {}
      }).observe(stage);
    }
  }

  /* ---------- WebGPU ---------- */
  var gpuCanvas = document.getElementById("gpuCanvas");
  var gpuStatus = document.getElementById("gpuStatus");
  var gpuRun = document.getElementById("gpuRun");
  var gpuState = "checking", gpuRunning = false, gpuVisible = true;
  var gpuDevice = null, gpuFallback = false, gpuCtxMode = "";
  function syncGpuLabel(){
    if (!gpuStatus) return;
    var txt = {
      checking: ["Checking WebGPU…", "WebGPU যাচাই হচ্ছে…"],
      ready: ["WebGPU available — tap Run", "WebGPU আছে — Run চাপুন"],
      running: ["WebGPU shader running", "WebGPU শেডার চলছে"],
      missing: ["WebGPU not in this browser — fallback shader ready",
                "এই ব্রাউজারে WebGPU নেই — ফলব্যাক শেডার প্রস্তুত"],
      error: ["WebGPU could not start — fallback shader ready",
              "WebGPU শুরু হয়নি — ফলব্যাক শেডার প্রস্তুত"],
      fallback: ["Fallback shader running",
                 "ফলব্যাক শেডার চলছে"]
    }[gpuState];
    gpuStatus.querySelector("span").textContent = txt[lang() === "bn" ? 1 : 0];
    gpuStatus.classList.toggle("ok",
      gpuState === "ready" || gpuState === "running" || gpuState === "fallback");
    if (gpuRun) gpuRun.textContent = gpuRunning
      ? (lang() === "bn" ? "শেডার থামান" : "Stop shader")
      : (lang() === "bn" ? "শেডার চালান" : "Run shader");
  }
  gpuState = ("gpu" in navigator) ? "ready" : "missing";
  syncGpuLabel();
  if (gpuRun) gpuRun.addEventListener("click", function(){
    if (gpuRunning){
      gpuRunning = false;
      gpuState = gpuFallback ? "missing" : "ready";
      syncGpuLabel(); return;
    }
    runWebGPU();
  });
  function runFallbackShader(){
    if (!gpuCanvas || gpuCtxMode === "webgpu") return;
    var ctx = gpuCanvas.getContext("2d");
    if (!ctx) return;
    gpuCtxMode = "2d"; gpuFallback = true;
    var dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    gpuCanvas.width = Math.round((gpuCanvas.clientWidth || 360) * dpr);
    gpuCanvas.height = Math.round(300 * dpr);
    var W = gpuCanvas.width, H = gpuCanvas.height, stars = [];
    for (var i = 0; i < 70; i++)
      stars.push([Math.random() * W, Math.random() * H, Math.random() * 1.6 + .4]);
    gpuRunning = true; gpuState = "fallback"; syncGpuLabel();
    var start = performance.now(), last = 0;
    function draw(now){
      if (!gpuRunning) return;
      if (gpuVisible && !document.hidden && now - last >= 40){
        last = now;
        var t = reduced ? 1.4 : (now - start) / 1000;
        var bg = ctx.createLinearGradient(0, 0, W, H);
        bg.addColorStop(0, "#071224"); bg.addColorStop(.55, "#0a2a4a");
        bg.addColorStop(1, "#123c2c");
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = "#cfe6ff";
        stars.forEach(function(st){
          ctx.globalAlpha = .35 + .4 * Math.abs(Math.sin(t + st[0]));
          ctx.beginPath(); ctx.arc(st[0], st[1], st[2], 0, 6.2832); ctx.fill();
        });
        ctx.globalAlpha = 1;
        var cx = W / 2 + Math.sin(t * .6) * W * .04;
        var cy = H / 2 + Math.cos(t * .5) * H * .05;
        var r = Math.min(W, H) * .27;
        var glow = ctx.createRadialGradient(cx, cy, r * .4, cx, cy, r * 2.1);
        glow.addColorStop(0, "rgba(61,220,151,.4)");
        glow.addColorStop(1, "rgba(61,220,151,0)");
        ctx.fillStyle = glow;
        ctx.beginPath(); ctx.arc(cx, cy, r * 2.1, 0, 6.2832); ctx.fill();
        var planet = ctx.createRadialGradient(
          cx - r * .4, cy - r * .45, r * .15, cx, cy, r);
        planet.addColorStop(0, "#7ef0b2"); planet.addColorStop(.55, "#12b76a");
        planet.addColorStop(1, "#065f46");
        ctx.fillStyle = planet;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.2832); ctx.fill();
        ctx.save();
        ctx.translate(cx, cy); ctx.rotate(-.24);
        ctx.strokeStyle = "rgba(255,194,77,.9)";
        ctx.lineWidth = Math.max(2, r * .045);
        ctx.beginPath(); ctx.ellipse(0, 0, r * 1.65, r * .42, 0, 0, 6.2832);
        ctx.stroke();
        var sx = Math.cos(t * .9) * r * 1.65, sy = Math.sin(t * .9) * r * .42;
        ctx.fillStyle = "#ffc24d";
        ctx.beginPath(); ctx.arc(sx, sy, r * .11, 0, 6.2832); ctx.fill();
        ctx.restore();
      }
      if (!reduced) requestAnimationFrame(draw);
      else { gpuRunning = false; gpuState = "missing"; syncGpuLabel(); }
    }
    requestAnimationFrame(draw);
  }
  function runWebGPU(){
    if (!gpuCanvas) return;
    if (gpuCtxMode === "2d" || !("gpu" in navigator)){
      gpuState = "missing"; runFallbackShader(); syncGpuLabel(); return;
    }
    var deviceReady = gpuDevice ? Promise.resolve(gpuDevice)
      : navigator.gpu.requestAdapter().then(function(adapter){
          if (!adapter) throw new Error("no adapter");
          return adapter.requestDevice();
        }).then(function(device){ gpuDevice = device; return device; });
    deviceReady.then(function(device){
      var ctx = gpuCanvas.getContext("webgpu");
      if (!ctx) throw new Error("no context");
      gpuCtxMode = "webgpu";
      var dpr = Math.min(window.devicePixelRatio || 1,
        window.innerWidth < 700 ? 1.25 : 1.5);
      gpuCanvas.width = Math.round((gpuCanvas.clientWidth || 360) * dpr);
      gpuCanvas.height = Math.round(300 * dpr);
      var format = navigator.gpu.getPreferredCanvasFormat();
      ctx.configure({ device: device, format: format, alphaMode: "opaque" });
      var shader = device.createShaderModule({ code: [
        "struct U { time: f32, aspect: f32, pad: vec2f };",
        "@group(0) @binding(0) var<uniform> u: U;",
        "@vertex fn vs(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {",
        "  var p = array<vec2f, 3>(vec2f(-1.,-1.), vec2f(3.,-1.), vec2f(-1.,3.));",
        "  return vec4f(p[i], 0., 1.);",
        "}",
        "@fragment fn fs(@builtin(position) frag: vec4f) -> @location(0) vec4f {",
        "  let res = vec2f(f32(" + gpuCanvas.width + "), f32(" + gpuCanvas.height + "));",
        "  var uv = (frag.xy / res) * 2. - 1.;",
        "  uv.x *= u.aspect;",
        "  let t = u.time;",
        "  let wave = sin(uv.x * 3.1 + t) * .16 + sin(uv.y * 4.3 - t * 1.3) * .12;",
        "  let d = length(uv - vec2f(sin(t * .6) * .22, cos(t * .5) * .14));",
        "  let planet = smoothstep(.62, .58, d);",
        "  let glow = smoothstep(1.15, .55, d) * .55;",
        "  var col = mix(vec3f(.015,.05,.11), vec3f(.04,.16,.24), uv.y * .5 + .5 + wave);",
        "  col += vec3f(.1,.75,.45) * glow;",
        "  let shade = .55 + .45 * clamp(1. - d, 0., 1.);",
        "  col = mix(col, vec3f(.07,.72,.42) * shade + vec3f(.05,.12,.3) * wave, planet);",
        "  let ring = smoothstep(.035, .0, abs(length(vec2f(uv.x, uv.y * 2.7)) - .86));",
        "  col += vec3f(1.,.76,.3) * ring * .8;",
        "  return vec4f(col, 1.);",
        "}"
      ].join("\n") });
      var uniforms = device.createBuffer({
        size: 16, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      });
      var pipeline = device.createRenderPipeline({
        layout: "auto",
        vertex: { module: shader, entryPoint: "vs" },
        fragment: { module: shader, entryPoint: "fs",
                    targets: [{ format: format }] },
        primitive: { topology: "triangle-list" }
      });
      var bind = device.createBindGroup({
        layout: pipeline.getBindGroupLayout(0),
        entries: [{ binding: 0, resource: { buffer: uniforms } }]
      });
      gpuRunning = true; gpuState = "running"; syncGpuLabel();
      var start = performance.now(), lastGpu = 0;
      function draw(now){
        if (!gpuRunning) return;
        if (gpuVisible && !document.hidden && now - lastGpu >= 24){
          lastGpu = now;
          var data = new Float32Array([
            reduced ? 1.4 : (now - start) / 1000,
            gpuCanvas.width / gpuCanvas.height, 0, 0
          ]);
          device.queue.writeBuffer(uniforms, 0, data);
          var enc = device.createCommandEncoder();
          var pass = enc.beginRenderPass({ colorAttachments: [{
            view: ctx.getCurrentTexture().createView(),
            loadOp: "clear", storeOp: "store",
            clearValue: { r: 0.02, g: 0.05, b: 0.1, a: 1 }
          }]});
          pass.setPipeline(pipeline);
          pass.setBindGroup(0, bind);
          pass.draw(3);
          pass.end();
          device.queue.submit([enc.finish()]);
        }
        if (!reduced) requestAnimationFrame(draw);
        else { gpuRunning = false; gpuState = "ready"; syncGpuLabel(); }
      }
      requestAnimationFrame(draw);
    }).catch(function(){
      gpuRunning = false; gpuState = "error";
      if (gpuCtxMode !== "webgpu") runFallbackShader();
      syncGpuLabel();
    });
  }
  var gpuAutoStarted = false;
  if ("IntersectionObserver" in window && gpuCanvas){
    new IntersectionObserver(function(en){
      gpuVisible = en[0].isIntersecting;
      if (gpuVisible && !gpuAutoStarted && !gpuRunning){
        gpuAutoStarted = true;
        runWebGPU(); /* auto-run: card is never a blank gradient */
      }
    }, { rootMargin: "160px" }).observe(gpuCanvas);
  } else if (gpuCanvas) {
    runWebGPU();
  }

  /* ---------- Resend email demo ---------- */
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var resendForm = document.getElementById("resendForm");
  var resendSteps = document.getElementById("resendSteps");
  var rsStep = -1, rsId = "";
  var RS_LABELS = [
    ["Validate the form", "ফর্ম যাচাই"],
    ["POST /emails via Resend", "Resend দিয়ে POST /emails"],
    ["Queued for delivery", "ডেলিভারির জন্য কিউতে"],
    ["Delivered (demo) + auto-reply", "পৌঁছেছে (ডেমো) + অটো-রিপ্লাই"]
  ];
  function renderResend(){
    if (!resendSteps) return;
    resendSteps.innerHTML = "";
    RS_LABELS.forEach(function(label, i){
      var li = document.createElement("li");
      li.className = i < rsStep ? "done" : (i === rsStep ? "doing" : "");
      var codes = ["", "api.resend.com", rsId, rsId ? "demo ✓" : ""];
      li.innerHTML = '<span class="st-ic">' + (i < rsStep ? "✓" : (i + 1)) +
        "</span><span></span>" +
        (codes[i] ? "<code></code>" : "");
      li.children[1].textContent = label[lang() === "bn" ? 1 : 0];
      if (codes[i] && i <= rsStep) li.querySelector("code").textContent = codes[i];
      resendSteps.appendChild(li);
    });
  }
  renderResend();
  function markField(input, errId, ok){
    var err = document.getElementById(errId);
    if (err) err.classList.toggle("show", !ok);
    input.setAttribute("aria-invalid", ok ? "false" : "true");
    return ok;
  }
  if (resendForm) resendForm.addEventListener("submit", function(e){
    e.preventDefault();
    var name = document.getElementById("rsName");
    var email = document.getElementById("rsEmail");
    var msg = document.getElementById("rsMsg");
    var ok = true;
    ok = markField(name, "rsNameErr", name.value.trim().length >= 2) && ok;
    ok = markField(email, "rsEmailErr", EMAIL.test(email.value.trim())) && ok;
    ok = markField(msg, "rsMsgErr", msg.value.trim().length >= 8) && ok;
    if (!ok) return;
    var btn = document.getElementById("rsSend");
    btn.disabled = true;
    rsId = "re_demo_" + Date.now().toString(36).slice(-6);
    rsStep = 0; renderResend();
    var stepMs = reduced ? 60 : 720;
    [1, 2, 3, 4].forEach(function(n, i){
      setTimeout(function(){
        rsStep = n; renderResend();
        if (n === 4) btn.disabled = false;
      }, stepMs * (i + 1));
    });
  });

  /* ---------- Vercel Analytics demo (sample data) ---------- */
  var VA = {
    "24h": { visitors: "184", vDelta: "+12%", views: "412", pDelta: "+9%",
      bounce: "38%", bDelta: "-3%", time: "2:14", tDelta: "+18s",
      bars: [22, 30, 26, 38, 44, 58, 72, 66, 80, 64, 48, 36],
      pages: [["Home", "হোম", 168], ["Work", "কাজ", 96],
              ["Studio demos", "স্টুডিও ডেমো", 74], ["Contact", "যোগাযোগ", 41]] },
    "7d": { visitors: "1,248", vDelta: "+24%", views: "3,016", pDelta: "+19%",
      bounce: "34%", bDelta: "-5%", time: "2:48", tDelta: "+32s",
      bars: [34, 42, 38, 52, 61, 88, 96, 74, 68, 79, 92, 70, 58, 64],
      pages: [["Home", "হোম", 1_142], ["Work", "কাজ", 803],
              ["Studio demos", "স্টুডিও ডেমো", 611], ["Contact", "যোগাযোগ", 298]] },
    "30d": { visitors: "5,210", vDelta: "+41%", views: "12,840", pDelta: "+36%",
      bounce: "31%", bDelta: "-7%", time: "3:05", tDelta: "+47s",
      bars: [28, 36, 44, 40, 55, 70, 84, 62, 58, 72, 90, 100, 82, 76],
      pages: [["Home", "হোম", 4_806], ["Work", "কাজ", 3_394],
              ["Studio demos", "স্টুডিও ডেমো", 2_517], ["Contact", "যোগাযোগ", 1_204]] }
  };
  var vaRange = "7d";
  function renderAnalytics(){
    var d = VA[vaRange];
    if (!d) return;
    var set = function(id, v){
      var el = document.getElementById(id);
      if (el) el.textContent = v;
    };
    set("vaVisitors", d.visitors); set("vaVisitorsDelta", d.vDelta);
    set("vaViews", d.views); set("vaViewsDelta", d.pDelta);
    set("vaBounce", d.bounce); set("vaBounceDelta", d.bDelta);
    set("vaTime", d.time); set("vaTimeDelta", d.tDelta);
    var chart = document.getElementById("vaChart");
    if (chart){
      chart.innerHTML = "";
      d.bars.forEach(function(v){
        var bar = document.createElement("i");
        bar.style.height = v + "%";
        chart.appendChild(bar);
      });
    }
    var list = document.getElementById("vaPages");
    if (list){
      list.innerHTML = "";
      var max = d.pages[0][2];
      d.pages.forEach(function(p){
        var li = document.createElement("li");
        li.innerHTML = '<span class="pg"></span><span class="n"></span>' +
          '<span class="bar"><i></i></span>';
        li.querySelector(".pg").textContent = p[lang() === "bn" ? 1 : 0];
        li.querySelector(".n").textContent = p[2].toLocaleString("en-US");
        li.querySelector(".bar i").style.width = Math.round(p[2] / max * 100) + "%";
        list.appendChild(li);
      });
    }
  }
  document.querySelectorAll("[data-va-range]").forEach(function(btn){
    btn.addEventListener("click", function(){
      document.querySelectorAll("[data-va-range]").forEach(function(b){
        b.classList.toggle("on", b === btn);
      });
      vaRange = btn.getAttribute("data-va-range");
      renderAnalytics();
    });
  });
  renderAnalytics();

  /* ---------- PWA install + network status ---------- */
  var installPrompt = null;
  var pwaBtn = document.getElementById("pwaInstall");
  var pwaNet = document.getElementById("pwaNet");
  var pwaNote = document.getElementById("pwaNote");
  var standalone = window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
  function syncPwa(){
    if (pwaNet){
      var on = navigator.onLine;
      pwaNet.classList.toggle("ok", on);
      pwaNet.querySelector("span").textContent = on
        ? (lang() === "bn" ? "অনলাইন" : "Online")
        : (lang() === "bn" ? "অফলাইন" : "Offline");
    }
    if (pwaBtn && standalone){
      pwaBtn.disabled = true;
      pwaBtn.textContent = lang() === "bn" ? "ইনস্টল করা আছে ✓" : "Installed ✓";
    }
  }
  window.addEventListener("beforeinstallprompt", function(e){
    e.preventDefault();
    installPrompt = e;
  });
  window.addEventListener("appinstalled", function(){
    standalone = true; installPrompt = null; syncPwa();
  });
  if (pwaBtn) pwaBtn.addEventListener("click", function(){
    if (installPrompt){
      installPrompt["prompt"](); /* PWA install prompt API */
      installPrompt.userChoice.then(function(){
        installPrompt = null;
      }).catch(function(){});
    } else if (pwaNote){
      pwaNote.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" });
      pwaNote.style.color = "var(--accent-strong)";
      setTimeout(function(){ pwaNote.style.color = ""; }, 2200);
    }
  });
  window.addEventListener("online", syncPwa);
  window.addEventListener("offline", syncPwa);
  syncPwa();

  /* dynamic labels follow the language toggle */
  var lastLang = lang();
  new MutationObserver(function(){
    if (lang() === lastLang) return;
    lastLang = lang();
    syncSpinLabel(); syncLottieLabels(); syncRiveLabels();
    syncGpuLabel(); renderResend(); renderAnalytics(); syncPwa();
    if (globeBtn && !globeLoaded && !globeBtn.disabled)
      globeBtn.textContent = lang() === "bn" ? "3D গ্লোব লোড করুন" : "Load the 3D globe";
  }).observe(document.documentElement,
    { attributes: true, attributeFilter: ["lang"] });
})();

;

/* ===== more demos: View Transitions, Scroll-driven, Wasm,
   Voice AI, WebXR, Collab cursors, On-device AI, Spatial,
   Haptics, Gestures, Guestbook, offline PWA ===== */
(function(){
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function lang(){ return document.documentElement.lang === "bn" ? "bn" : "en"; }
  function buzz(pattern){
    if (window.__hapticsOn === false) return;
    if (navigator.vibrate) { try { navigator.vibrate(pattern); } catch (e) {} }
  }
  window.__buzz = buzz;

  /* ---------- View Transitions gallery ---------- */
  var VT = [
    { src: "images/img-08697732a9.svg", title: "AI Week Radar",
      sub: ["AI Dashboard", "AI ড্যাশবোর্ড"], alt: "AI Week Radar — dashboard artwork" },
    { src: "images/img-4b389f4a68.svg", title: "Ghure Ashi Travel",
      sub: ["Travel Website", "ট্রাভেল ওয়েবসাইট"], alt: "Cox's Bazar beach, Bangladesh" },
    { src: "images/img-ee773b3328.svg", title: "Amazon Untold",
      sub: ["Nature · Long-form", "প্রকৃতি · লং-ফর্ম"], alt: "Amazon rainforest river from above" },
    { src: "images/img-6c7548c82f.svg", title: "Seed to Flower",
      sub: ["Stories · Articles", "গল্প · আর্টিকেল"], alt: "A flower in bloom" }
  ];
  var vtImg = document.getElementById("vtImg");
  var vtIdx = 0;
  function vtRender(){
    var item = VT[vtIdx];
    vtImg.src = item.src; vtImg.alt = item.alt;
    document.getElementById("vtTitle").textContent = item.title;
    document.getElementById("vtSub").textContent = item.sub[lang() === "bn" ? 1 : 0];
    document.querySelectorAll("[data-vt]").forEach(function(b){
      b.classList.toggle("on", Number(b.getAttribute("data-vt")) === vtIdx);
    });
  }
  document.querySelectorAll("[data-vt]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var next = Number(btn.getAttribute("data-vt"));
      if (next === vtIdx) return;
      buzz(10);
      var swap = function(){ vtIdx = next; vtRender(); };
      if (document.startViewTransition && !reduced)
        document.startViewTransition(swap);
      else swap();
    });
  });
  var vtStatus = document.getElementById("vtStatus");
  function syncVt(){
    if (!vtStatus) return;
    var ok = !!document.startViewTransition;
    vtStatus.classList.toggle("ok", ok);
    vtStatus.querySelector("span").textContent = ok
      ? (lang() === "bn" ? "View Transitions চালু" : "View Transitions active")
      : (lang() === "bn" ? "ফলব্যাক: সরাসরি বদল" : "Fallback: instant swap");
    vtRender();
  }
  syncVt();
  var warmVt = function(){
    VT.forEach(function(item){ var im = new Image(); im.src = item.src; });
  };
  if ("requestIdleCallback" in window)
    requestIdleCallback(warmVt, { timeout: 3500 });
  else setTimeout(warmVt, 1800);

  /* ---------- Scroll-driven Animation ---------- */
  var sda = document.getElementById("sdaScroller");
  var sdaNative = window.CSS && CSS.supports &&
    CSS.supports("animation-timeline: scroll()");
  var sdaStatus = document.getElementById("sdaStatus");
  function syncSda(){
    if (!sdaStatus) return;
    sdaStatus.classList.toggle("ok", true);
    sdaStatus.querySelector("span").textContent = sdaNative
      ? (lang() === "bn" ? "CSS scroll timeline চালু" : "CSS scroll timeline active")
      : (lang() === "bn" ? "ফলব্যাক স্ক্রল ড্রাইভার চালু" : "Fallback scroll driver active");
  }
  if (sda && !sdaNative){
    var sdaTick = false;
    var sdaUpdate = function(){
      sdaTick = false;
      var max = sda.scrollHeight - sda.clientHeight;
      var p = max > 0 ? sda.scrollTop / max : 0;
      sda.style.setProperty("--sda", p.toFixed(3));
    };
    sda.addEventListener("scroll", function(){
      if (!sdaTick){ sdaTick = true; requestAnimationFrame(sdaUpdate); }
    }, { passive: true });
    sdaUpdate();
  }
  syncSda();

  /* ---------- WebAssembly race ---------- */
  var WASM_B64 = "AGFzbQEAAAABBgFgAX8BfwMDAgAABQMBAAEHHgMGbWVtb3J5AgADZmliAAALY291bnRQcmltZXMAAQqWAgKaAQEDf0EBIQECQCAAQQFODQBBAA8LIABBB3EhAkEAIQMCQAJAIABBCEkNACAAQfj///8HcSEAQQEhAUEAIQMDQCABIAMgAWoiA2oiASADIAFqIgFqIgMgASADaiIBaiIDIAEgA2oiA2ohASAAQXhqIgANAAsgAkUNAQsgAyEAA0AgACABIgNqIQEgAyEAIAJBf2oiAg0ACwsgAwt4AQV/QQIhAUEAIQICQCAAQQJIDQBBACECA0BBASEDAkAgASIEQQRJDQBBAyEBAkADQCAEIAFBf2pwRQ0BQQEhAyABIAFsIQUgAUEBaiEBIAUgBEsNAgwACwtBACEDCyAEQQFqIQEgAyACaiECIAQgAEcNAAsLIAIL";
  var wasmExports = null;
  var wasmStatus = document.getElementById("wasmStatus");
  var wasmFailed = false;
  function syncWasm(){
    if (!wasmStatus) return;
    wasmStatus.classList.toggle("ok", !!wasmExports);
    wasmStatus.querySelector("span").textContent = wasmExports
      ? (lang() === "bn" ? "Wasm মডিউল প্রস্তুত · ৩৩৯ বাইট" : "Wasm module ready · 339 bytes")
      : wasmFailed
        ? (lang() === "bn" ? "Wasm নেই — JavaScript দৌড়" : "No Wasm — JavaScript race")
        : (lang() === "bn" ? "Wasm লোড হচ্ছে…" : "Loading Wasm…");
    var btn = document.getElementById("wasmRun");
    if (btn && !btn.dataset.running)
      btn.disabled = !wasmExports && !wasmFailed;
  }
  if (window.WebAssembly){
    try {
      var bin = atob(WASM_B64);
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      WebAssembly.instantiate(bytes).then(function(r){
        wasmExports = r.instance.exports; syncWasm();
      }).catch(function(){ wasmFailed = true; syncWasm(); });
    } catch (e) { wasmFailed = true; syncWasm(); }
  } else { wasmFailed = true; }
  syncWasm();
  function jsCountPrimes(n){
    var c = 0;
    for (var i = 2; i <= n; i++){
      var p = 1;
      for (var j = 2; j * j <= i; j++){ if (i % j === 0){ p = 0; break; } }
      c += p;
    }
    return c;
  }
  var wasmRun = document.getElementById("wasmRun");
  if (wasmRun) wasmRun.addEventListener("click", function(){
    if (!wasmExports && !wasmFailed) return;
    buzz(12);
    wasmRun.disabled = true; wasmRun.dataset.running = "1";
    setTimeout(function(){
      var N = 100000;
      var t0 = performance.now();
      var jsResult = jsCountPrimes(N);
      var jsMs = performance.now() - t0;
      t0 = performance.now();
      var wasmResult = wasmExports ? wasmExports.countPrimes(N) : jsResult;
      var wasmMs = wasmExports ? performance.now() - t0 : 0;
      var fib = wasmExports ? wasmExports.fib(35) : 9227465;
      document.getElementById("wasmJsTime").textContent = jsMs.toFixed(1) + " ms";
      document.getElementById("wasmTime").textContent =
        wasmExports ? wasmMs.toFixed(1) + " ms" : "—";
      var box = document.getElementById("wasmResult");
      var faster = wasmMs < jsMs;
      var ratio = faster ? (jsMs / Math.max(wasmMs, 0.01)).toFixed(1)
                         : (wasmMs / Math.max(jsMs, 0.01)).toFixed(1);
      box.textContent = lang() === "bn"
        ? "দুজনেই পেয়েছে " + wasmResult.toLocaleString("en-US") + "টি মৌলিক সংখ্যা · fib(35) = " +
          fib.toLocaleString("en-US") + " · " +
          (faster ? "WebAssembly " + ratio + "× দ্রুত" : "এবার JavaScript " + ratio + "× দ্রুত (ছোট কাজে JIT শক্তিশালী)")
        : "Both found " + wasmResult.toLocaleString("en-US") + " primes · fib(35) = " +
          fib.toLocaleString("en-US") + " · " +
          (faster ? "WebAssembly " + ratio + "× faster"
                  : "JavaScript " + ratio + "× faster this run (JIT is strong on small jobs)");
      if (!wasmExports) box.textContent = lang() === "bn"
        ? "JavaScript পেয়েছে " + jsResult.toLocaleString("en-US") +
          "টি মৌলিক সংখ্যা · এই ব্রাউজারে WebAssembly নেই"
        : "JavaScript found " + jsResult.toLocaleString("en-US") +
          " primes · WebAssembly is unavailable in this browser";
      box.classList.add("show");
      delete wasmRun.dataset.running;
      wasmRun.disabled = false;
      buzz([30, 50, 30]);
    }, 30);
  });

  /* ---------- AI voice assistant ---------- */
  var VOICE_ANSWERS = [
    { keys: ["price", "cost", "দাম", "খরচ"],
      en: "Every project is priced by what it needs. Message Isahak on WhatsApp with your idea for a clear quote before work starts.",
      bn: "প্রতিটি প্রজেক্টের দাম প্রয়োজনের ওপর নির্ভর করে। আপনার আইডিয়া WhatsApp-এ জানালে কাজ শুরুর আগেই পরিষ্কার দাম পাবেন।" },
    { keys: ["time", "long", "সময়", "কতদিন"],
      en: "Design preview first, then build, then a phone check. You approve the full preview before anything goes live.",
      bn: "আগে ডিজাইন প্রিভিউ, তারপর বিল্ড, তারপর ফোনে যাচাই। লাইভ হওয়ার আগে পুরো প্রিভিউ আপনি অনুমোদন করেন।" },
    { keys: ["build", "service", "website", "বানান", "ওয়েবসাইট", "সার্ভিস"],
      en: "Isahak builds business and institution websites, AI sites and dashboards, guides and redesigns — phone-first, in English and Bengali.",
      bn: "ইসাহাক বানান ব্যবসা ও প্রতিষ্ঠানের ওয়েবসাইট, AI সাইট ও ড্যাশবোর্ড, গাইড আর রিডিজাইন — ফোন-ফার্স্ট, ইংরেজি ও বাংলায়।" },
    { keys: ["contact", "whatsapp", "email", "যোগাযোগ"],
      en: "Reach Isahak on WhatsApp or at mdisahakali354@gmail.com — or use the project form at the bottom of this page.",
      bn: "WhatsApp-এ বা mdisahakali354@gmail.com-এ যোগাযোগ করুন — অথবা পেজের নিচের প্রজেক্ট ফর্ম ব্যবহার করুন।" },
    { keys: ["hello", "hi", "হ্যালো", "আসসালামু"],
      en: "Hello! Ask me about services, price, timing or contact.",
      bn: "হ্যালো! সার্ভিস, দাম, সময় বা যোগাযোগ নিয়ে জিজ্ঞেস করুন।" }
  ];
  var voiceLog = document.getElementById("voiceLog");
  var voiceStage = document.getElementById("voiceStage");
  var micBtn = document.getElementById("micBtn");
  var voiceStatus = document.getElementById("voiceStatus");
  var speakOn = true, listening = false, recog = null;
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function voiceMsg(text, who){
    if (!voiceLog) return;
    var d = document.createElement("div");
    d.className = "msg " + who; d.textContent = text;
    voiceLog.appendChild(d);
    voiceLog.scrollTop = voiceLog.scrollHeight;
  }
  function speak(text){
    if (!speakOn || !window.speechSynthesis) return;
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = lang() === "bn" ? "bn-BD" : "en-US";
      u.rate = 1.02;
      var voices = speechSynthesis.getVoices();
      for (var i = 0; i < voices.length; i++){
        if (voices[i].lang && voices[i].lang.indexOf(u.lang.slice(0, 2)) === 0){
          u.voice = voices[i]; break;
        }
      }
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  function voiceAnswer(q){
    var low = q.toLowerCase(), found = null;
    VOICE_ANSWERS.forEach(function(a){
      if (!found && a.keys.some(function(k){ return low.indexOf(k) > -1; })) found = a;
    });
    var reply = found ? found[lang()]
      : (lang() === "bn"
        ? "ভালো প্রশ্ন। এই ডেমোতে সার্ভিস, দাম, সময় আর যোগাযোগ নিয়ে সাহায্য করতে পারি।"
        : "Good question. In this demo I can help with services, price, timing and contact.");
    setTimeout(function(){ voiceMsg(reply, "bot"); speak(reply); }, reduced ? 0 : 380);
  }
  function syncVoice(){
    if (voiceStatus){
      voiceStatus.classList.toggle("ok", !!SR);
      voiceStatus.querySelector("span").textContent = SR
        ? (lang() === "bn" ? "ভয়েস শোনা চালু" : "Voice input ready")
        : (lang() === "bn" ? "ভয়েস নেই — লিখে জিজ্ঞেস করুন" : "No voice input — type instead");
    }
    var t = document.getElementById("voiceSpeakToggle");
    if (t){
      t.textContent = speakOn
        ? (lang() === "bn" ? "ভয়েস উত্তর: চালু" : "Voice reply: on")
        : (lang() === "bn" ? "ভয়েস উত্তর: বন্ধ" : "Voice reply: off");
      t.setAttribute("aria-pressed", speakOn ? "true" : "false");
    }
    var chips = document.getElementById("voiceChips");
    if (chips){
      var qs = lang() === "bn"
        ? ["কী বানাতে পারেন?", "দাম কত?", "কত সময় লাগে?"]
        : ["What can you build?", "How much does it cost?", "How long does it take?"];
      chips.innerHTML = "";
      qs.forEach(function(q){
        var b = document.createElement("button");
        b.type = "button"; b.textContent = q;
        b.addEventListener("click", function(){
          voiceMsg(q, "me"); voiceAnswer(q);
        });
        chips.appendChild(b);
      });
    }
  }
  if (micBtn) micBtn.addEventListener("click", function(){
    buzz(12);
    if (!SR){
      voiceMsg(lang() === "bn"
        ? "এই ব্রাউজারে ভয়েস শোনা নেই — নিচে লিখে জিজ্ঞেস করুন।"
        : "Voice input is not available in this browser — type below instead.", "bot");
      return;
    }
    if (listening && recog){ recog.stop(); return; }
    recog = new SR();
    recog.lang = lang() === "bn" ? "bn-BD" : "en-US";
    recog.interimResults = false;
    recog.maxAlternatives = 1;
    recog.onstart = function(){
      listening = true;
      micBtn.classList.add("listening");
      voiceStage.classList.add("listening");
      micBtn.setAttribute("aria-pressed", "true");
    };
    recog.onresult = function(e){
      var text = e.results[0][0].transcript;
      voiceMsg(text, "me");
      voiceAnswer(text);
    };
    recog.onerror = function(){
      voiceMsg(lang() === "bn"
        ? "শুনতে পাইনি — আবার চেষ্টা করুন বা লিখুন।"
        : "I could not hear that — try again or type.", "bot");
    };
    recog.onend = function(){
      listening = false;
      micBtn.classList.remove("listening");
      voiceStage.classList.remove("listening");
      micBtn.setAttribute("aria-pressed", "false");
    };
    try { recog.start(); } catch (e) {}
  });
  var voiceForm = document.getElementById("voiceForm");
  if (voiceForm) voiceForm.addEventListener("submit", function(e){
    e.preventDefault();
    var input = document.getElementById("voiceInput");
    var q = input.value.trim();
    if (!q) return;
    input.value = "";
    voiceMsg(q, "me"); voiceAnswer(q);
  });
  var speakToggle = document.getElementById("voiceSpeakToggle");
  if (speakToggle) speakToggle.addEventListener("click", function(){
    speakOn = !speakOn;
    if (!speakOn && window.speechSynthesis) speechSynthesis.cancel();
    syncVoice();
  });
  syncVoice();

  /* ---------- WebXR ---------- */
  var xrStage = document.getElementById("xrStage");
  var xrStatus = document.getElementById("xrStatus");
  var xrEnter = document.getElementById("xrEnter");
  var xrMode = null;
  function syncXr(){
    if (!xrStatus) return;
    xrStatus.classList.toggle("ok", !!xrMode);
    xrStatus.querySelector("span").textContent = xrMode
      ? (lang() === "bn" ? "WebXR প্রস্তুত · " + xrMode : "WebXR ready · " + xrMode)
      : (lang() === "bn" ? "এই ডিভাইসে XR নেই — ড্র্যাগ প্রিভিউ" : "No XR here — drag preview");
    if (xrEnter) xrEnter.textContent = xrMode === "immersive-ar"
      ? (lang() === "bn" ? "AR-এ ঢুকুন" : "Enter AR")
      : (lang() === "bn" ? "VR-এ ঢুকুন" : "Enter VR");
  }
  if (navigator.xr && navigator.xr.isSessionSupported){
    navigator.xr.isSessionSupported("immersive-vr").then(function(ok){
      if (ok){ xrMode = "immersive-vr"; syncXr(); return; }
      return navigator.xr.isSessionSupported("immersive-ar").then(function(ar){
        if (ar) xrMode = "immersive-ar";
        syncXr();
      });
    }).catch(syncXr);
  }
  syncXr();
  if (xrStage){
    var xrDrag = null;
    xrStage.addEventListener("pointerdown", function(e){
      xrDrag = { x: e.clientX, y: e.clientY };
      try { xrStage.setPointerCapture(e.pointerId); } catch (err) {}
    });
    xrStage.addEventListener("pointermove", function(e){
      if (!xrDrag) return;
      var r = xrStage.getBoundingClientRect();
      xrStage.style.setProperty("--xr-x",
        Math.max(-1, Math.min(1, (e.clientX - xrDrag.x) / r.width * 2)).toFixed(3));
      xrStage.style.setProperty("--xr-y",
        Math.max(-1, Math.min(1, (e.clientY - xrDrag.y) / r.height * 2)).toFixed(3));
    }, { passive: true });
    ["pointerup", "pointercancel"].forEach(function(ev){
      xrStage.addEventListener(ev, function(){ xrDrag = null; });
    });
  }
  if (xrEnter) xrEnter.addEventListener("click", function(){
    buzz(14);
    if (!xrMode || !navigator.xr){
      xrStage.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
      return;
    }
    navigator.xr.requestSession(xrMode, {
      optionalFeatures: ["local-floor", "bounded-floor"]
    }).then(function(session){
      var canvas = document.createElement("canvas");
      var gl = canvas.getContext("webgl", { xrCompatible: true });
      if (!gl){ session.end(); return; }
      session.updateRenderState({
        baseLayer: new XRWebGLLayer(session, gl)
      });
      session.requestReferenceSpace("local").then(function(space){
        var start = performance.now();
        var onFrame = function(now, frame){
          session.requestAnimationFrame(onFrame);
          var layer = session.renderState.baseLayer;
          gl.bindFramebuffer(gl.FRAMEBUFFER, layer.framebuffer);
          var t = (now - start) / 1000;
          gl.clearColor(0.02 + 0.05 * Math.sin(t),
                        0.16 + 0.1 * Math.sin(t * 0.7 + 2),
                        0.2 + 0.08 * Math.cos(t * 0.5), 1);
          gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
          var pose = frame.getViewerPose(space);
          if (pose){
            pose.views.forEach(function(view){
              var vp = layer.getViewport(view);
              gl.viewport(vp.x, vp.y, vp.width, vp.height);
            });
          }
        };
        session.requestAnimationFrame(onFrame);
      }).catch(function(){ session.end(); });
    }).catch(function(){ syncXr(); });
  });

  /* ---------- Realtime collaboration cursors ---------- */
  var board = document.getElementById("collabBoard");
  var feed = document.getElementById("collabFeed");
  var TEAM = [
    { name: "Designer", color: "#fda4c8", x: 0.24, y: 0.3, tx: 0.24, ty: 0.3 },
    { name: "AI Agent", color: "#7dd3e8", x: 0.72, y: 0.24, tx: 0.72, ty: 0.24 },
    { name: "Client", color: "#ffc24d", x: 0.58, y: 0.72, tx: 0.58, ty: 0.72 }
  ];
  var youCursor = null, boardVisible = false, collabRaf = 0;
  function cursorEl(name, color){
    var el = document.createElement("span");
    el.className = "collab-cursor";
    el.innerHTML =
      '<svg width="19" height="23" viewBox="0 0 22 26" aria-hidden="true">' +
      '<path d="M2 1 L2 21 L7.5 16 L11 24 L14.5 22.5 L11 15 L18.5 15 Z" fill="' +
      color + '" stroke="#101828" stroke-width="1.5" stroke-linejoin="round"/></svg>' +
      '<span class="who" style="background:' + color + '"></span>';
    el.querySelector(".who").textContent = name;
    board.appendChild(el);
    return el;
  }
  function feedMsg(text){
    if (!feed) return;
    var li = document.createElement("li");
    var time = document.createElement("time");
    time.textContent = new Date().toLocaleTimeString([], {
      hour: "2-digit", minute: "2-digit"
    });
    var span = document.createElement("span");
    span.textContent = text;
    li.appendChild(time); li.appendChild(span);
    feed.insertBefore(li, feed.firstChild);
    while (feed.children.length > 4) feed.removeChild(feed.lastChild);
  }
  if (board){
    TEAM.forEach(function(m){ m.el = cursorEl(m.name, m.color); });
    youCursor = cursorEl(lang() === "bn" ? "আপনি" : "You", "#7ef0b2");
    youCursor.style.opacity = "0";
    var placeCursors = function(){
      var w = board.clientWidth, h = board.clientHeight;
      TEAM.forEach(function(m){
        m.el.style.transform = "translate(" + (m.x * w) + "px," + (m.y * h) + "px)";
      });
    };
    placeCursors();
    var collabFrame = function(){
      collabRaf = 0;
      if (!boardVisible || document.hidden) return;
      var moving = false;
      TEAM.forEach(function(m){
        m.x += (m.tx - m.x) * 0.045;
        m.y += (m.ty - m.y) * 0.045;
        if (Math.abs(m.tx - m.x) > 0.0015 || Math.abs(m.ty - m.y) > 0.0015)
          moving = true;
      });
      placeCursors();
      if (moving) collabRaf = requestAnimationFrame(collabFrame);
    };
    var collabKick = function(){
      if (!collabRaf && boardVisible) collabRaf = requestAnimationFrame(collabFrame);
    };
    if ("IntersectionObserver" in window){
      new IntersectionObserver(function(en){
        boardVisible = en[0].isIntersecting;
        if (boardVisible) collabKick();
      }).observe(board);
    } else { boardVisible = true; collabKick(); }
    if (!reduced){
      setInterval(function(){
        if (!boardVisible || document.hidden) return;
        var m = TEAM[Math.floor(Math.random() * TEAM.length)];
        m.tx = 0.1 + Math.random() * 0.8;
        m.ty = 0.12 + Math.random() * 0.76;
        collabKick();
      }, 3400);
    }
    board.addEventListener("pointermove", function(e){
      var r = board.getBoundingClientRect();
      youCursor.style.opacity = "1";
      youCursor.style.transform = "translate(" + (e.clientX - r.left) +
        "px," + (e.clientY - r.top) + "px)";
    }, { passive: true });
    board.addEventListener("pointerleave", function(){
      youCursor.style.opacity = "0";
    });
    board.addEventListener("click", function(e){
      var r = board.getBoundingClientRect();
      var x = e.clientX - r.left, y = e.clientY - r.top;
      var pin = document.createElement("span");
      pin.className = "collab-pin";
      pin.style.left = x + "px"; pin.style.top = y + "px";
      pin.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">' +
        '<path d="M12 2c-4 0-7 3-7 7 0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7Z" fill="#067647"/>' +
        '<circle cx="12" cy="9" r="2.6" fill="#fff"/></svg>';
      board.appendChild(pin);
      buzz(12);
      feedMsg(lang() === "bn" ? "আপনি একটি পিন দিলেন" : "You dropped a pin");
      var m = TEAM[Math.floor(Math.random() * TEAM.length)];
      m.tx = Math.max(0.05, Math.min(0.92, x / r.width + 0.06));
      m.ty = Math.max(0.08, Math.min(0.9, y / r.height + 0.05));
      collabKick();
      setTimeout(function(){
        feedMsg(m.name + (lang() === "bn" ? " আপনার পিন দেখছেন" : " is looking at your pin"));
      }, reduced ? 60 : 1100);
    });
    feedMsg(lang() === "bn" ? "Designer, AI Agent ও Client অনলাইনে" :
      "Designer, AI Agent and Client are online");
  }

  /* ---------- On-device AI ---------- */
  var aiOutput = document.getElementById("aiOutput");
  var aiStatus = document.getElementById("aiStatus");
  var aiBuiltIn = !!(window.LanguageModel || window.Summarizer ||
    (window.ai && (window.ai.languageModel || window.ai.summarizer)));
  function syncAi(){
    if (!aiStatus) return;
    aiStatus.classList.toggle("ok", true);
    aiStatus.querySelector("span").textContent = aiBuiltIn
      ? (lang() === "bn" ? "বিল্ট-ইন AI পাওয়া গেছে" : "Built-in AI found")
      : (lang() === "bn" ? "লোকাল অন-ডিভাইস ফলব্যাক" : "Local on-device fallback");
  }
  syncAi();
  function aiShow(text, source){
    if (!aiOutput) return;
    aiOutput.innerHTML = "";
    var p = document.createElement("span");
    p.textContent = text;
    var s = document.createElement("span");
    s.className = "src"; s.textContent = source;
    aiOutput.appendChild(p); aiOutput.appendChild(s);
  }
  function localSummarize(text){
    var sentences = text.replace(/\s+/g, " ").match(/[^.!?।]+[.!?।]+/g) || [text];
    if (sentences.length <= 2) return text.trim();
    var freq = {};
    text.toLowerCase().replace(/[^a-z\u0980-\u09FF\s]/g, " ").split(/\s+/)
      .forEach(function(w){ if (w.length > 3) freq[w] = (freq[w] || 0) + 1; });
    var scored = sentences.map(function(s, i){
      var score = 0;
      s.toLowerCase().split(/\s+/).forEach(function(w){
        score += freq[w.replace(/[^a-z\u0980-\u09FF]/g, "")] || 0;
      });
      return { s: s.trim(), score: score / Math.max(6, s.split(/\s+/).length), i: i };
    });
    scored.sort(function(a, b){ return b.score - a.score; });
    return scored.slice(0, 2).sort(function(a, b){ return a.i - b.i; })
      .map(function(x){ return x.s; }).join(" ");
  }
  function aiText(){
    var el = document.getElementById("aiText");
    return el ? el.value.trim() : "";
  }
  var aiSummarize = document.getElementById("aiSummarize");
  if (aiSummarize) aiSummarize.addEventListener("click", function(){
    var text = aiText();
    if (!text) return;
    buzz(10);
    var done = function(out, src){ aiShow(out, src); };
    if (window.Summarizer && window.Summarizer.create){
      aiShow(lang() === "bn" ? "ডিভাইসেই সারসংক্ষেপ হচ্ছে…" : "Summarizing on-device…", "Summarizer API");
      window.Summarizer.create({ type: "tldr", length: "short" })
        .then(function(s){ return s.summarize(text); })
        .then(function(out){ done(out, "Chrome Summarizer · on-device"); })
        .catch(function(){ done(localSummarize(text), "Local fallback · on-device"); });
    } else {
      done(localSummarize(text),
        lang() === "bn" ? "লোকাল সারসংক্ষেপ · অন-ডিভাইস" : "Local summary · on-device");
    }
  });
  var aiDetect = document.getElementById("aiDetect");
  if (aiDetect) aiDetect.addEventListener("click", function(){
    var text = aiText();
    if (!text) return;
    buzz(10);
    var bn = (text.match(/[\u0980-\u09FF]/g) || []).length;
    var en = (text.match(/[A-Za-z]/g) || []).length;
    var words = text.split(/\s+/).filter(Boolean).length;
    var name = bn > en
      ? (lang() === "bn" ? "বাংলা" : "Bengali")
      : (lang() === "bn" ? "ইংরেজি" : "English");
    aiShow((lang() === "bn"
      ? "ভাষা: " + name + " · " + words + "টি শব্দ · " + text.length + "টি অক্ষর"
      : "Language: " + name + " · " + words + " words · " + text.length + " characters"),
      lang() === "bn" ? "লোকাল শনাক্তকরণ · অন-ডিভাইস" : "Local detection · on-device");
  });
  var aiAsk = document.getElementById("aiAsk");
  if (aiAsk) aiAsk.addEventListener("click", function(){
    var text = aiText();
    if (!text) return;
    buzz(10);
    var question = "In one short sentence, what is this text about?\n\n" + text.slice(0, 1800);
    var LM = window.LanguageModel ||
      (window.ai && window.ai.languageModel);
    if (LM && LM.create){
      aiShow(lang() === "bn" ? "অন-ডিভাইস মডেল ভাবছে…" : "On-device model thinking…",
        "LanguageModel API");
      LM.create().then(function(session){
        return session["prompt"](question); /* LanguageModel API */
      }).then(function(out){
        aiShow(out, "Chrome LanguageModel · on-device");
      }).catch(function(){
        aiShow(localSummarize(text), "Local fallback · on-device");
      });
    } else {
      aiShow(localSummarize(text),
        lang() === "bn" ? "লোকাল উত্তর · অন-ডিভাইস" : "Local answer · on-device");
    }
  });

  /* ---------- Spatial computing ---------- */
  var spatial = document.getElementById("spatialStage");
  var spatialStatus = document.getElementById("spatialStatus");
  function spatialSet(x, y){
    if (!spatial) return;
    spatial.style.setProperty("--sx", Math.max(-1, Math.min(1, x)).toFixed(3));
    spatial.style.setProperty("--sy", Math.max(-1, Math.min(1, y)).toFixed(3));
  }
  if (spatial){
    var spDrag = null;
    spatial.addEventListener("pointerdown", function(e){
      spDrag = { x: e.clientX, y: e.clientY };
      try { spatial.setPointerCapture(e.pointerId); } catch (err) {}
    });
    spatial.addEventListener("pointermove", function(e){
      var r = spatial.getBoundingClientRect();
      if (spDrag){
        spatialSet((e.clientX - spDrag.x) / r.width * 2.2,
                   (e.clientY - spDrag.y) / r.height * 2.2);
      } else if (e.pointerType === "mouse"){
        spatialSet((e.clientX - r.left) / r.width * 2 - 1,
                   (e.clientY - r.top) / r.height * 2 - 1);
      }
    }, { passive: true });
    ["pointerup", "pointercancel"].forEach(function(ev){
      spatial.addEventListener(ev, function(){ spDrag = null; });
    });
  }
  var spatialReset = document.getElementById("spatialReset");
  if (spatialReset) spatialReset.addEventListener("click", function(){
    spatialSet(0, 0); buzz(10);
  });
  var spatialTilt = document.getElementById("spatialTilt");
  var tiltOn = false;
  if (spatialTilt) spatialTilt.addEventListener("click", function(){
    buzz(12);
    if (tiltOn) return;
    var enable = function(){
      tiltOn = true;
      window.addEventListener("deviceorientation", function(e){
        if (e.gamma == null) return;
        spatialSet(e.gamma / 32, ((e.beta || 45) - 45) / 32);
      }, { passive: true });
      if (spatialStatus){
        spatialStatus.classList.add("ok");
        spatialStatus.querySelector("span").textContent =
          lang() === "bn" ? "ফোন টিল্ট চালু — কাত করুন" : "Phone tilt on — lean in";
      }
    };
    if (window.DeviceOrientationEvent &&
        typeof DeviceOrientationEvent.requestPermission === "function"){
      DeviceOrientationEvent.requestPermission().then(function(res){
        if (res === "granted") enable();
      }).catch(function(){});
    } else if (window.DeviceOrientationEvent) enable();
    else if (spatialStatus){
      spatialStatus.querySelector("span").textContent =
        lang() === "bn" ? "টিল্ট নেই — টেনে দেখুন" : "No tilt here — drag instead";
    }
  });

  /* ---------- Haptic feedback ---------- */
  window.__hapticsOn = true;
  var HAPTICS = {
    tap: 12, success: [40, 60, 40],
    heartbeat: [90, 90, 90, 220, 90], alert: [180, 80, 180]
  };
  document.querySelectorAll("[data-haptic]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var pattern = HAPTICS[btn.getAttribute("data-haptic")];
      if (navigator.vibrate){
        try { navigator.vibrate(pattern); } catch (e) {}
      }
    });
  });
  var hapticStatus = document.getElementById("hapticStatus");
  function syncHaptics(){
    if (hapticStatus){
      var ok = !!navigator.vibrate;
      hapticStatus.classList.toggle("ok", ok);
      hapticStatus.querySelector("span").textContent = ok
        ? (lang() === "bn" ? "কম্পন চালু" : "Vibration ready")
        : (lang() === "bn" ? "এই ডিভাইসে ওয়েব কম্পন নেই" : "No web vibration here");
    }
    var t = document.getElementById("hapticToggle");
    if (t){
      t.textContent = window.__hapticsOn
        ? (lang() === "bn" ? "সাইট হ্যাপটিক্স: চালু" : "Site haptics: on")
        : (lang() === "bn" ? "সাইট হ্যাপটিক্স: বন্ধ" : "Site haptics: off");
      t.setAttribute("aria-pressed", window.__hapticsOn ? "true" : "false");
    }
  }
  var hapticToggle = document.getElementById("hapticToggle");
  if (hapticToggle) hapticToggle.addEventListener("click", function(){
    window.__hapticsOn = !window.__hapticsOn;
    if (window.__hapticsOn) buzz(16);
    syncHaptics();
  });
  syncHaptics();
  /* the roaming dots answer with a tiny buzz */
  var menuBtn = document.getElementById("menuBtn");
  if (menuBtn) menuBtn.addEventListener("click", function(){ buzz(10); });

  /* ---------- Gesture control ---------- */
  var pad = document.getElementById("gesturePad");
  var gCanvas = document.getElementById("gestureCanvas");
  var orb = document.getElementById("gestureOrb");
  var readout = document.getElementById("gestureReadout");
  var orbX = 0, orbY = 0, orbS = 1;
  function orbApply(){
    if (!orb) return;
    orb.style.setProperty("--gx", orbX + "px");
    orb.style.setProperty("--gy", orbY + "px");
    orb.style.setProperty("--gs", orbS.toFixed(2));
  }
  function gestureSay(en, bn){
    if (readout) readout.textContent = lang() === "bn" ? bn : en;
  }
  if (pad && gCanvas){
    var gtx = gCanvas.getContext("2d");
    var pointers = {}, points = [], startT = 0, pinchD = 0, moved = false;
    var sizeCanvas = function(){
      var r = pad.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      gCanvas.width = Math.round(r.width * dpr);
      gCanvas.height = Math.round(r.height * dpr);
      gtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    sizeCanvas();
    if ("ResizeObserver" in window) new ResizeObserver(sizeCanvas).observe(pad);
    var drawTrail = function(){
      var r = pad.getBoundingClientRect();
      gtx.clearRect(0, 0, r.width, r.height);
      if (points.length < 2) return;
      gtx.beginPath();
      gtx.moveTo(points[0].x, points[0].y);
      points.forEach(function(p){ gtx.lineTo(p.x, p.y); });
      gtx.strokeStyle = "rgba(61,220,151,.9)";
      gtx.lineWidth = 3.5; gtx.lineCap = "round"; gtx.lineJoin = "round";
      gtx.stroke();
    };
    pad.addEventListener("pointerdown", function(e){
      var r = pad.getBoundingClientRect();
      pointers[e.pointerId] = { x: e.clientX - r.left, y: e.clientY - r.top };
      try { pad.setPointerCapture(e.pointerId); } catch (err) {}
      if (Object.keys(pointers).length === 1){
        points = [{ x: e.clientX - r.left, y: e.clientY - r.top }];
        startT = performance.now(); moved = false;
      }
      if (Object.keys(pointers).length === 2){
        var ps = Object.values(pointers);
        pinchD = Math.hypot(ps[0].x - ps[1].x, ps[0].y - ps[1].y);
      }
    });
    pad.addEventListener("pointermove", function(e){
      if (!pointers[e.pointerId]) return;
      var r = pad.getBoundingClientRect();
      pointers[e.pointerId] = { x: e.clientX - r.left, y: e.clientY - r.top };
      var ids = Object.keys(pointers);
      if (ids.length === 2 && pinchD > 0){
        var ps = Object.values(pointers);
        var d = Math.hypot(ps[0].x - ps[1].x, ps[0].y - ps[1].y);
        orbS = Math.max(0.45, Math.min(2.1, orbS * (d / pinchD)));
        pinchD = d; moved = true; orbApply();
        gestureSay("Pinch · scale " + orbS.toFixed(2) + "×",
                   "পিঞ্চ · স্কেল " + orbS.toFixed(2) + "×");
        return;
      }
      points.push({ x: e.clientX - r.left, y: e.clientY - r.top });
      if (points.length > 3) moved = true;
      drawTrail();
    }, { passive: true });
    var endGesture = function(e){
      var wasPinch = Object.keys(pointers).length > 1;
      delete pointers[e.pointerId];
      if (wasPinch || Object.keys(pointers).length) return;
      var dt = performance.now() - startT;
      var first = points[0], last = points[points.length - 1];
      setTimeout(function(){
        var r = pad.getBoundingClientRect();
        gtx.clearRect(0, 0, r.width, r.height);
      }, 650);
      if (!first || !last) return;
      var dx = last.x - first.x, dy = last.y - first.y;
      var dist = Math.hypot(dx, dy);
      var path = 0;
      for (var i = 1; i < points.length; i++)
        path += Math.hypot(points[i].x - points[i-1].x, points[i].y - points[i-1].y);
      if (!moved && dt > 550){
        orbS = 1; orbX = 0; orbY = 0; orbApply(); buzz([50, 40, 50]);
        gestureSay("Long-press · reset", "লং-প্রেস · রিসেট");
      } else if (!moved || dist < 14){
        orbS = Math.min(2.1, orbS * 1.18); orbApply(); buzz(12);
        gestureSay("Tap · grow", "ট্যাপ · বড় হলো");
      } else if (path > 190 && dist < path * 0.42){
        orbX = 0; orbY = 0; orbApply(); buzz([30, 40, 30]);
        gestureSay("Circle · centre", "বৃত্ত · মাঝখানে");
      } else if (Math.abs(dx) > Math.abs(dy)){
        orbX = Math.max(-130, Math.min(130, orbX + (dx > 0 ? 72 : -72)));
        orbApply(); buzz(14);
        gestureSay(dx > 0 ? "Swipe right →" : "← Swipe left",
                   dx > 0 ? "ডানে সোয়াইপ →" : "← বামে সোয়াইপ");
      } else {
        orbY = Math.max(-92, Math.min(92, orbY + (dy > 0 ? 56 : -56)));
        orbApply(); buzz(14);
        gestureSay(dy > 0 ? "Swipe down ↓" : "Swipe up ↑",
                   dy > 0 ? "নিচে সোয়াইপ ↓" : "ওপরে সোয়াইপ ↑");
      }
      points = [];
    };
    pad.addEventListener("pointerup", endGesture);
    pad.addEventListener("pointercancel", endGesture);
  }
  var gestureReset = document.getElementById("gestureReset");
  if (gestureReset) gestureReset.addEventListener("click", function(){
    orbX = 0; orbY = 0; orbS = 1; orbApply(); buzz(12);
    gestureSay("Swipe · circle · pinch · long-press",
               "সোয়াইপ · বৃত্ত · পিঞ্চ · লং-প্রেস");
  });

  /* ---------- Live guestbook demo (in-session) ---------- */
  var guestList = document.getElementById("guestList");
  var AV_COLORS = ["#7ef0b2", "#fda4c8", "#7dd3e8", "#ffc24d", "#c4b5fd"];
  var guestCount = 0;
  function addGuest(name, msg, when, live){
    if (!guestList) return;
    var el = document.createElement("div");
    el.className = "guest";
    var initial = (name.trim()[0] || "G").toUpperCase();
    el.innerHTML = '<span class="av"></span><div><b></b><time></time><p></p></div>';
    var av = el.querySelector(".av");
    av.textContent = initial;
    av.style.background = AV_COLORS[guestCount++ % AV_COLORS.length];
    el.querySelector("b").textContent = name;
    el.querySelector("time").innerHTML =
      (live ? '<span class="live-dot"></span>' : "") + when;
    el.querySelector("p").textContent = msg;
    guestList.insertBefore(el, guestList.firstChild);
  }
  var demoGuests = [
    ["Demo guest", "ডেমো অতিথি",
     "The space theme and roaming dots — brilliant!",
     "স্পেস থিম আর ঘুরে-বেড়ানো ডট — দারুণ!"],
    ["Demo visitor", "ডেমো ভিজিটর",
     "Dragged the 3D planet around — fast even on my phone.",
     "3D গ্রহটা টেনে ঘোরানো যায়, ফোনেও ফাস্ট।"]
  ];
  function renderDemoGuests(){
    if (!guestList) return;
    guestList.querySelectorAll(".guest.demo").forEach(function(el){ el.remove(); });
    demoGuests.forEach(function(g){
      var bn = lang() === "bn";
      addGuest(bn ? g[1] : g[0], bn ? g[3] : g[2],
        bn ? "ডেমো এন্ট্রি" : "Demo entry", false);
      guestList.firstChild.classList.add("demo");
      guestList.appendChild(guestList.firstChild);
    });
  }
  renderDemoGuests();
  var guestForm = document.getElementById("guestForm");
  if (guestForm) guestForm.addEventListener("submit", function(e){
    e.preventDefault();
    var name = document.getElementById("guestName");
    var msg = document.getElementById("guestMsg");
    var ok = true;
    var mark = function(input, errId, valid){
      var err = document.getElementById(errId);
      if (err) err.classList.toggle("show", !valid);
      input.setAttribute("aria-invalid", valid ? "false" : "true");
      return valid;
    };
    ok = mark(name, "guestNameErr", name.value.trim().length >= 2) && ok;
    ok = mark(msg, "guestMsgErr", msg.value.trim().length >= 3) && ok;
    if (!ok) return;
    addGuest(name.value.trim(), msg.value.trim(),
      (lang() === "bn" ? "এইমাত্র · লাইভ" : "Just now · live"), true);
    msg.value = "";
    buzz([35, 55, 35]);
  });

  /* ---------- Offline PWA: service worker + cache ---------- */
  var pwaSw = document.getElementById("pwaSw");
  var swState = "checking";
  function syncSw(){
    if (!pwaSw) return;
    var labels = {
      checking: ["Service worker…", "সার্ভিস ওয়ার্কার…"],
      active: ["Offline ready ✓", "অফলাইন প্রস্তুত ✓"],
      cached: ["Saved for offline ✓", "অফলাইনের জন্য সেভ ✓"],
      preview: ["Cache saved · SW on live site", "ক্যাশ সেভ · লাইভ সাইটে SW"],
      unsupported: ["No service worker here", "এখানে সার্ভিস ওয়ার্কার নেই"]
    };
    pwaSw.classList.toggle("ok", swState === "active" || swState === "cached");
    pwaSw.querySelector("span").textContent =
      labels[swState][lang() === "bn" ? 1 : 0];
  }
  if ("serviceWorker" in navigator){
    var registerSw = function(){
      var done = function(reg){
        var controlsPage = false;
        try {
          controlsPage = !!reg && !!reg.scope &&
            new URL(reg.scope).pathname.replace(/\/+$/, "") ===
              location.pathname.replace(/[^/]*$/, "").replace(/\/+$/, "");
        } catch (e) {}
        swState = controlsPage &&
          (reg.active || reg.installing || reg.waiting) ? "active" : "preview";
        syncSw();
      };
      navigator.serviceWorker.register("sw.js").then(done).catch(function(){
        navigator.serviceWorker.register("data:application/javascript;base64,LyogSXNhaGFrIEFsaSBwb3J0Zm9saW8g4oCUIG9mZmxpbmUgc2VydmljZSB3b3JrZXIuCiAgIFdvcmtzIGZyb20gdGhlIHNpdGUgcm9vdCAobGl2ZSBkZXBsb3k6IGNvcHkgdGhpcyBmaWxlIHRvIHN3LmpzCiAgIGJlc2lkZSBpbmRleC5odG1sKSBhbmQgZnJvbSBhc3NldHMvIChwcmV2aWV3KS4gUGFnZXMgYXJlCiAgIG5ldHdvcmstZmlyc3Qgc28gdmlzaXRvcnMgYWx3YXlzIGdldCB0aGUgbmV3ZXN0IHBvcnRmb2xpbzsKICAgaW1hZ2VzIGFuZCBpY29ucyBhcmUgY2FjaGUtZmlyc3Qgd2l0aCBhIGJhY2tncm91bmQgcmVmcmVzaC4gKi8KdmFyIENBQ0hFID0gImlzYWhhay1wb3J0Zm9saW8tdjIiOwp2YXIgQkFTRSA9IC9cL2Fzc2V0c1wvc3dcLmpzJC8udGVzdChzZWxmLmxvY2F0aW9uLnBhdGhuYW1lKQogID8gbmV3IFVSTCgiLi4vIiwgc2VsZi5sb2NhdGlvbi5ocmVmKS5ocmVmCiAgOiBuZXcgVVJMKCIuLyIsIHNlbGYubG9jYXRpb24uaHJlZikuaHJlZjsKdmFyIENPUkUgPSBbCiAgImluZGV4Lmh0bWwiLAogICIiLAogICJhc3NldHMvbWFuaWZlc3Qud2VibWFuaWZlc3QiLAogICJhc3NldHMvbG9nby1pYS53ZWJwIiwKICAiYXNzZXRzL2ljb24tMTkyLnBuZyIsCiAgImFzc2V0cy9pY29uLTUxMi5wbmciLAogICJhc3NldHMvaXNhaGFrLmpwZyIsCiAgImFzc2V0cy9wcm9qZWN0LWFpLXJhZGFyLmpwZyIsCiAgImFzc2V0cy9wcm9qZWN0LXRyYXZlbC5qcGciLAogICJhc3NldHMvcHJvamVjdC1hbWF6b24uanBnIiwKICAiYXNzZXRzL3Byb2plY3Qtc2VlZC5qcGciLAogICJhc3NldHMvcHJvamVjdC1ndWlkZS1zb25uZXQuanBnIiwKICAiYXNzZXRzL3Byb2plY3QtZ3VpZGUtY2hhdGdwdC5qcGciLAogICJhc3NldHMvcHJvamVjdC1jb250cm9sLmpwZyIKXS5tYXAoZnVuY3Rpb24gKHBhdGgpIHsgcmV0dXJuIEJBU0UgKyBwYXRoOyB9KTsKCnNlbGYuYWRkRXZlbnRMaXN0ZW5lcigiaW5zdGFsbCIsIGZ1bmN0aW9uIChldmVudCkgewogIGV2ZW50LndhaXRVbnRpbCgKICAgIGNhY2hlcy5vcGVuKENBQ0hFKS50aGVuKGZ1bmN0aW9uIChjYWNoZSkgewogICAgICByZXR1cm4gUHJvbWlzZS5hbGwoQ09SRS5tYXAoZnVuY3Rpb24gKHVybCkgewogICAgICAgIHJldHVybiBjYWNoZS5hZGQodXJsKS5jYXRjaChmdW5jdGlvbiAoKSB7IC8qIGtlZXAgaW5zdGFsbGluZyAqLyB9KTsKICAgICAgfSkpOwogICAgfSkudGhlbihmdW5jdGlvbiAoKSB7IHJldHVybiBzZWxmLnNraXBXYWl0aW5nKCk7IH0pCiAgKTsKfSk7CgpzZWxmLmFkZEV2ZW50TGlzdGVuZXIoImFjdGl2YXRlIiwgZnVuY3Rpb24gKGV2ZW50KSB7CiAgZXZlbnQud2FpdFVudGlsKAogICAgY2FjaGVzLmtleXMoKS50aGVuKGZ1bmN0aW9uIChrZXlzKSB7CiAgICAgIHJldHVybiBQcm9taXNlLmFsbChrZXlzLm1hcChmdW5jdGlvbiAoa2V5KSB7CiAgICAgICAgcmV0dXJuIGtleSA9PT0gQ0FDSEUgPyBudWxsIDogY2FjaGVzLmRlbGV0ZShrZXkpOwogICAgICB9KSk7CiAgICB9KS50aGVuKGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNlbGYuY2xpZW50cy5jbGFpbSgpOyB9KQogICk7Cn0pOwoKc2VsZi5hZGRFdmVudExpc3RlbmVyKCJmZXRjaCIsIGZ1bmN0aW9uIChldmVudCkgewogIHZhciByZXEgPSBldmVudC5yZXF1ZXN0OwogIGlmIChyZXEubWV0aG9kICE9PSAiR0VUIikgcmV0dXJuOwogIHZhciB1cmwgPSBuZXcgVVJMKHJlcS51cmwpOwogIGlmICh1cmwub3JpZ2luICE9PSBzZWxmLmxvY2F0aW9uLm9yaWdpbikgcmV0dXJuOwoKICBpZiAocmVxLm1vZGUgPT09ICJuYXZpZ2F0ZSIpIHsKICAgIC8qIG5ldHdvcmstZmlyc3Q6IHRoZSBsaXZlIHBhZ2UgaXMgbmV2ZXIgc3RhbGUsIGNhY2hlIGlzIHRoZQogICAgICAgb2ZmbGluZSBzYWZldHkgbmV0ICovCiAgICBldmVudC5yZXNwb25kV2l0aCgKICAgICAgZmV0Y2gocmVxKS50aGVuKGZ1bmN0aW9uIChyZXMpIHsKICAgICAgICBpZiAocmVzICYmIHJlcy5vaykgewogICAgICAgICAgdmFyIGNvcHkgPSByZXMuY2xvbmUoKTsKICAgICAgICAgIGNhY2hlcy5vcGVuKENBQ0hFKS50aGVuKGZ1bmN0aW9uIChjYWNoZSkgewogICAgICAgICAgICBjYWNoZS5wdXQoQkFTRSArICJpbmRleC5odG1sIiwgY29weSk7CiAgICAgICAgICB9KTsKICAgICAgICB9CiAgICAgICAgcmV0dXJuIHJlczsKICAgICAgfSkuY2F0Y2goZnVuY3Rpb24gKCkgewogICAgICAgIHJldHVybiBjYWNoZXMubWF0Y2goQkFTRSArICJpbmRleC5odG1sIiwgeyBpZ25vcmVTZWFyY2g6IHRydWUgfSk7CiAgICAgIH0pCiAgICApOwogICAgcmV0dXJuOwogIH0KCiAgZXZlbnQucmVzcG9uZFdpdGgoCiAgICBjYWNoZXMubWF0Y2gocmVxLCB7IGlnbm9yZVNlYXJjaDogdHJ1ZSB9KS50aGVuKGZ1bmN0aW9uIChjYWNoZWQpIHsKICAgICAgdmFyIG5ldHdvcmsgPSBmZXRjaChyZXEpLnRoZW4oZnVuY3Rpb24gKHJlcykgewogICAgICAgIGlmIChyZXMgJiYgcmVzLm9rKSB7CiAgICAgICAgICB2YXIgY29weSA9IHJlcy5jbG9uZSgpOwogICAgICAgICAgY2FjaGVzLm9wZW4oQ0FDSEUpLnRoZW4oZnVuY3Rpb24gKGNhY2hlKSB7IGNhY2hlLnB1dChyZXEsIGNvcHkpOyB9KTsKICAgICAgICB9CiAgICAgICAgcmV0dXJuIHJlczsKICAgICAgfSkuY2F0Y2goZnVuY3Rpb24gKCkgeyByZXR1cm4gY2FjaGVkOyB9KTsKICAgICAgcmV0dXJuIGNhY2hlZCB8fCBuZXR3b3JrOwogICAgfSkKICApOwp9KTsK").then(done)
          .catch(function(){ swState = "preview"; syncSw(); });
      });
    };
    if ("requestIdleCallback" in window)
      requestIdleCallback(registerSw, { timeout: 4000 });
    else setTimeout(registerSw, 1600);
  } else { swState = "unsupported"; }
  syncSw();
  var pwaCache = document.getElementById("pwaCache");
  if (pwaCache) pwaCache.addEventListener("click", function(){
    buzz(12);
    if (!window.caches){ swState = "unsupported"; syncSw(); return; }
    pwaCache.disabled = true;
    var urls = ["index.html", "data:application/octet-stream;base64,eyJiYWNrZ3JvdW5kX2NvbG9yIjoiIzBhMTAxZCIsImNhdGVnb3JpZXMiOlsicG9ydGZvbGlvIiwicHJvZHVjdGl2aXR5Il0sImRlc2NyaXB0aW9uIjoiTW9kZXJuIHdlYnNpdGVzIHdpdGggQUkg4oCUIGRlc2lnbiwgYnVpbGQgYW5kIGxpdmUgbGF1bmNoLiIsImRpc3BsYXkiOiJzdGFuZGFsb25lIiwiaWNvbnMiOlt7InB1cnBvc2UiOiJhbnkiLCJzaXplcyI6IjE5MngxOTIiLCJzcmMiOiJpY29uLTE5Mi5wbmciLCJ0eXBlIjoiaW1hZ2UvcG5nIn0seyJwdXJwb3NlIjoiYW55IG1hc2thYmxlIiwic2l6ZXMiOiI1MTJ4NTEyIiwic3JjIjoiaWNvbi01MTIucG5nIiwidHlwZSI6ImltYWdlL3BuZyJ9LHsicHVycG9zZSI6ImFueSIsInNpemVzIjoiMTkyeDE5MiIsInNyYyI6ImxvZ28taWEud2VicCIsInR5cGUiOiJpbWFnZS93ZWJwIn1dLCJsYW5nIjoiZW4iLCJuYW1lIjoiSXNhaGFrIEFsaSDigJQgV2ViIERldmVsb3BlciBQb3J0Zm9saW8iLCJvcmllbnRhdGlvbiI6InBvcnRyYWl0Iiwic2NvcGUiOiIuLi8iLCJzaG9ydF9uYW1lIjoiSXNhaGFrIEFsaSIsInN0YXJ0X3VybCI6Ii4uL2luZGV4Lmh0bWwiLCJ0aGVtZV9jb2xvciI6IiMwNjc2NDcifQ==", "images/img-9fc17135b1.svg",
      "images/img-1d5a4d185f.svg", "images/img-72794cedf0.svg", "images/img-f1150c8833.svg",
      "images/img-08697732a9.svg", "images/img-4b389f4a68.svg",
      "images/img-ee773b3328.svg", "images/img-6c7548c82f.svg"];
    caches.open("isahak-portfolio-v2").then(function(cache){
      return Promise.all(urls.map(function(u){
        return cache.add(u).catch(function(){});
      }));
    }).then(function(){
      swState = "cached"; syncSw();
      pwaCache.disabled = false;
      buzz([35, 55, 35]);
    }).catch(function(){
      pwaCache.disabled = false;
    });
  });

  /* dynamic labels follow the language toggle */
  var lastLang2 = lang();
  new MutationObserver(function(){
    if (lang() === lastLang2) return;
    lastLang2 = lang();
    syncVt(); syncSda(); syncWasm(); syncVoice(); syncXr();
    syncAi(); syncHaptics(); syncSw(); renderDemoGuests();
  }).observe(document.documentElement,
    { attributes: true, attributeFilter: ["lang"] });
})();

;

(function(){
 if(!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 var h=document.createElement('div');h.id='gdfa-halo';h.innerHTML='<i></i>';document.body.appendChild(h);
 var x=innerWidth/2,y=innerHeight/2,tx=x,ty=y,raf=0;
 function loop(){raf=0;x+=(tx-x)*.42;y+=(ty-y)*.42;
  if(Math.abs(tx-x)<.5&&Math.abs(ty-y)<.5){x=tx;y=ty;}
  h.style.transform='translate3d('+x+'px,'+y+'px,0)';
  if(x!==tx||y!==ty) raf=requestAnimationFrame(loop);}
 addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY;
  if(!h.classList.contains('on')){x=tx;y=ty;h.classList.add('on');}
  if(!raf) raf=requestAnimationFrame(loop);},{passive:true});
 addEventListener('pointerover',function(e){
  h.classList.toggle('clickable',!!(e.target.closest&&e.target.closest('a,button,[role="button"],label,summary,input,select,textarea')));},{passive:true});
 addEventListener('pointerdown',function(){h.classList.add('down')},{passive:true});
 addEventListener('pointerup',function(){h.classList.remove('down')},{passive:true});
 document.documentElement.addEventListener('mouseleave',function(){h.classList.remove('on')});
})();

;

(function(){
"use strict";
var WA="https://wa.me/8801328613789?text=";
function openWA(t){window.open(WA+encodeURIComponent(t),"_blank","noopener");}
function val(id){var e=document.getElementById(id);return e?e.value.trim():"";}
/* Real contact form (was Resend demo) */
var rf=document.getElementById("resendForm");
if(rf){rf.addEventListener("submit",function(e){e.preventDefault();e.stopImmediatePropagation();
 if(!val("rsName")||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val("rsEmail"))||!val("rsMsg"))return;
 openWA("Hello Isahak, I am "+val("rsName")+" ("+val("rsEmail")+").\n\n"+val("rsMsg"));},true);}
/* Real on-device visit metrics (was sample analytics) */
try{
 var visits=+(localStorage.getItem("ia-visits")||0)+1;localStorage.setItem("ia-visits",visits);
 var start=Date.now();
 function set(id,v){var e=document.getElementById(id);if(e)e.textContent=v;}
 set("vaVisitors",visits);set("vaVisitorsDelta","this device");
 var nav=performance.getEntriesByType&&performance.getEntriesByType("navigation")[0];
 set("vaViews",nav?Math.max(1,Math.round(nav.duration))+" ms":"—");set("vaViewsDelta","page load");
 set("vaBounce",document.querySelectorAll("section").length);set("vaBounceDelta","sections");
 setInterval(function(){set("vaTime",Math.round((Date.now()-start)/1000)+"s");set("vaTimeDelta","on this page");},1000);
 ["vaChart","vaPages"].forEach(function(id){var e=document.getElementById(id);if(e)e.style.display="none";});
 document.querySelectorAll(".va-ranges").forEach(function(e){e.style.display="none";});
}catch(e){}
/* Persistent guestbook */
var gf=document.getElementById("guestForm");
function guestList(){return document.querySelector("#demo-guestbook ul, #demo-guestbook .guest-list, #guestList");}
function saveGuest(name,msg){try{var a=JSON.parse(localStorage.getItem("ia-guestbook")||"[]");a.unshift({name:name,msg:msg});localStorage.setItem("ia-guestbook",JSON.stringify(a.slice(0,20)));}catch(e){}}
if(gf){gf.addEventListener("submit",function(){if(val("guestName")&&val("guestMsg"))saveGuest(val("guestName"),val("guestMsg"));});}
/* Client access request instead of fake login */
var af=document.getElementById("authForm");
if(af){
 var pass=document.getElementById("authPass");if(pass){var wrap=pass.closest("div");if(wrap)wrap.style.display="none";pass.removeAttribute("required");}
 af.querySelectorAll("button").forEach(function(b){if(/google|github/i.test(b.textContent))b.style.display="none";});
 var submit=af.querySelector('button[type="submit"]');if(submit){submit.textContent="Request client access";submit.setAttribute("data-en","Request client access");submit.setAttribute("data-bn","ক্লায়েন্ট অ্যাক্সেস চান");}
 af.addEventListener("submit",function(e){e.preventDefault();e.stopImmediatePropagation();
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val("authEmail")))return;
  openWA("Hello Isahak, please set up client access for my project. My email: "+val("authEmail"));},true);
}
})();

}
