export default function PortfolioMarkup(){
return (<>

<a className="skip" href="#main" data-en="Skip to content" data-bn="কনটেন্টে যান">Skip to content</a>
<div className="progress" id="progress" aria-hidden="true"></div>
<canvas id="starfield" aria-hidden="true"></canvas>
<span className="bg-planet bg-planet-a" aria-hidden="true"></span>
<span className="bg-planet bg-planet-b" aria-hidden="true"></span>
<header>
  <div className="wrap bar">
    <a className="brand" href="#top" aria-label="Isahak Ali — home">
      <img src="images/img-9fc17135b1.svg" alt="" width="42" height="42" />
      <span><b>Isahak Ali</b><small data-en="Web Developer" data-bn="ওয়েব ডেভেলপার">Web Developer</small></span>
    </a>
    <nav className="main" aria-label="Main">
      <a href="#about" data-en="About" data-bn="আমার সম্পর্কে">About</a>
      <a href="#services" data-en="Services" data-bn="সার্ভিস">Services</a>
      <a href="#work" data-en="Work" data-bn="কাজ">Work</a>
      <a href="#skills" data-en="Skills" data-bn="দক্ষতা">Skills</a>
      <a href="#stack" data-en="Stack" data-bn="স্ট্যাক">Stack</a>
      <a href="#process" data-en="Process" data-bn="প্রসেস">Process</a>
      <a href="#contact" data-en="Contact" data-bn="যোগাযোগ">Contact</a>
    </nav>
    <div className="bar-right">
      <div className="lang" role="group" aria-label="Language / ভাষা">
        <button type="button" id="langEn" className="on" aria-pressed="true">EN</button>
        <button type="button" id="langBn" aria-pressed="false">বাংলা</button>
      </div>
      <button type="button" className="icon-btn theme-toggle" id="themeBtn" aria-label="Switch to night mode — moon" title="Day / Night — সূর্য / চাঁদ">
        <span className="tt-stars" aria-hidden="true"></span>
        <span className="tt-cloud" aria-hidden="true"></span>
        <svg className="tt-fixed tt-fixed-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
        <svg className="tt-fixed tt-fixed-moon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>
        <span className="tt-orb" aria-hidden="true">
          <svg className="tt-sun-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
          <svg className="tt-moon-ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>
        </span>
      </button>
      <a className="btn btn-primary btn-sm" href="#contact" data-en="Start a project" data-bn="প্রজেক্ট শুরু করুন">Start a project</a>
    </div>
  </div>
</header>

<main id="main">

<div className="hero" id="top">
  <canvas id="heroGL" aria-hidden="true"></canvas>
  <span className="planet planet-main" aria-hidden="true"></span>
  <span className="planet planet-amber" aria-hidden="true"></span>
  <span className="planet planet-violet" aria-hidden="true"></span>
  <span className="planet planet-ice" aria-hidden="true"></span>
  <span className="planet planet-rose" aria-hidden="true"></span>
  <span className="planet planet-tiny" aria-hidden="true"></span>
  <span className="planet moon" aria-hidden="true"></span>
  <span className="celestial" aria-hidden="true"><span className="celestial-sun"></span><span className="celestial-moon"></span></span>
  <span className="star-cluster sc1" aria-hidden="true"></span>
  <span className="star-cluster sc2" aria-hidden="true"></span>
  <span className="star-cluster sc3" aria-hidden="true"></span>
  <span className="sparkle sp1" aria-hidden="true"></span>
  <span className="sparkle sp2" aria-hidden="true"></span>
  <span className="sparkle sp3" aria-hidden="true"></span>
  <span className="sparkle sp4" aria-hidden="true"></span>
  <span className="sparkle sp5" aria-hidden="true"></span>
  <span className="sparkle sp6" aria-hidden="true"></span>
  <span className="shoot s1" aria-hidden="true"></span>
  <span className="shoot s2" aria-hidden="true"></span>
  <span className="shoot s3" aria-hidden="true"></span>
  <span className="shoot s4" aria-hidden="true"></span>
  <span className="shoot s5" aria-hidden="true"></span>
  <div className="cursor c1" aria-hidden="true">
    <svg width="20" height="24" viewBox="0 0 22 26"><path d="M2 1 L2 21 L7.5 16 L11 24 L14.5 22.5 L11 15 L18.5 15 Z" fill="#f472b6" stroke="#101828" strokeWidth="1.5" strokeLinejoin="round" /></svg>
    <span className="who">Designer</span>
  </div>
  <div className="cursor c2" aria-hidden="true">
    <svg width="20" height="24" viewBox="0 0 22 26"><path d="M2 1 L2 21 L7.5 16 L11 24 L14.5 22.5 L11 15 L18.5 15 Z" fill="#38bdf8" stroke="#101828" strokeWidth="1.5" strokeLinejoin="round" /></svg>
    <span className="who">AI Agent</span>
  </div>

  <div className="wrap hero-inner">
    <div className="hud" aria-hidden="true">
      <span>25.62° N · 88.63° E — Dinajpur</span>
      <span className="hud-mid">Orbit 01 · Web × AI</span>
      <span className="hud-scroll" data-en="Scroll" data-bn="স্ক্রল করুন">Scroll</span>
    </div>
    <div className="hero-grid">
      <div className="hero-head">
        <span className="status"><i></i><span data-en="Open to new projects" data-bn="নতুন প্রজেক্টের জন্য উন্মুক্ত">Open to new projects</span></span>
        <p className="eyebrow" data-en="Hello, I'm" data-bn="হ্যালো, আমি">Hello, I'm</p>
        <h1 data-en="Isahak <span class='accent'>Ali</span>" data-bn="ইসাহাক <span class='accent'>আলী</span>">Isahak <span className="accent">Ali</span></h1>
        <p className="role" data-en="Web developer building <span class='hl'>modern websites with AI</span>" data-bn="<span class='hl'>AI দিয়ে আধুনিক ওয়েবসাইট</span> বানানো ওয়েব ডেভেলপার">Web developer building <span className="hl">modern websites with AI</span></p>
      </div>

      <div className="portrait-zone">
        <div className="orbit-system" aria-hidden="true">
          <span className="orbit-ring r1"></span>
          <span className="orbit-ring r2"></span>
        </div>
        <div className="orbit-badges" aria-hidden="true">
          <span className="orbiter o1"><span>React</span></span>
          <span className="orbiter o2"><span>AI Agents</span></span>
          <span className="orbiter o3"><span>Next.js</span></span>
        </div>
        <div className="float-chip chip-a">
          <span className="ic"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m8 6-6 6 6 6m8-12 6 6-6 6" /></svg></span>
          <span>React · Next.js<small data-en="Modern web stack" data-bn="আধুনিক ওয়েব স্ট্যাক">Modern web stack</small></span>
        </div>
        <div className="float-chip chip-b">
          <span className="ic"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l1.9 4.6L18.5 9l-4.6 1.9L12 15.5l-1.9-4.6L5.5 9l4.6-1.4L12 3Z" /><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" /></svg></span>
          <span>AI Agents<small data-en="Design to launch" data-bn="ডিজাইন থেকে লাইভ">Design to launch</small></span>
        </div>
        <div className="portrait-card">
          <img loading="lazy" decoding="async" className="portrait" src="images/img-f1150c8833.svg" alt="Portrait of Isahak Ali" width="460" height="460" fetchPriority="high" />
          <div className="portrait-foot">
            <img loading="lazy" decoding="async" src="images/img-9fc17135b1.svg" alt="" width="40" height="40" />
            <span><b>Isahak Ali</b><span data-en="Web Developer · AI Builder" data-bn="ওয়েব ডেভেলপার · AI বিল্ডার">Web Developer · AI Builder</span></span>
            <span className="loc" data-en="Dinajpur<br>Bangladesh" data-bn="দিনাজপুর<br>বাংলাদেশ">Dinajpur<br />Bangladesh</span>
          </div>
        </div>
      </div>

      <div className="hero-rest">
        <p className="intro" data-en="I design, build and ship complete websites — from the first sketch in Figma to a live link anyone can open. <b>Phone-first, fast and clear</b> for every visitor, in English and Bengali." data-bn="আমি সম্পূর্ণ ওয়েবসাইট ডিজাইন, বিল্ড ও লাইভ করি — Figma-র প্রথম ডিজাইন থেকে এমন লিংক পর্যন্ত, যা যে কেউ খুলতে পারে। <b>ফোন-ফার্স্ট, দ্রুত ও পরিষ্কার</b> প্রতিটি ভিজিটরের জন্য, ইংরেজি ও বাংলায়।">I design, build and ship complete websites — from the first sketch in Figma to a live link anyone can open. <b>Phone-first, fast and clear</b> for every visitor, in English and Bengali.</p>
        <div className="cta-row">
          <a className="btn btn-primary" href="#work"><span data-en="View my work" data-bn="আমার কাজ দেখুন">View my work</span>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4v15m0 0 6-6m-6 6-6-6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
          <a className="btn btn-ghost" href="https://isahakdev.github.io/isahak-ali-3d-portfolio/assets/Isahak-Ali-Resume.pdf" target="_blank" rel="noopener" data-en="Resume" data-bn="রেজুমে">Resume</a>
          <a className="btn btn-ghost" href="#contact" data-en="Start a project" data-bn="প্রজেক্ট শুরু করুন">Start a project</a>
        </div>
        <div className="social-row">
          <a href="https://github.com/isahakdev" target="_blank" rel="noopener" aria-label="GitHub">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg></a>
          <a href="https://www.linkedin.com/in/md-isahak-ali" target="_blank" rel="noopener" aria-label="LinkedIn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6.1V21h-4v-5.5c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z" /></svg></a>
          <a href="https://wa.me/8801328613789" target="_blank" rel="noopener" aria-label="WhatsApp">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3Z" /></svg></a>
          <a href="mailto:mdisahakali354@gmail.com" aria-label="Email">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="2.5" /><path d="m3 7 9 6 9-6" /></svg></a>
        </div>
        <div>
          <span className="typing" aria-hidden="true">
            <span className="dot"></span>
            <span className="txt" id="typeTxt"></span><span className="caret"></span>
          </span>
        </div>
        <div className="hero-meta">
          <div><span data-en="Based in" data-bn="অবস্থান">Based in</span><b data-en="Dinajpur, Bangladesh" data-bn="দিনাজপুর, বাংলাদেশ">Dinajpur, Bangladesh</b></div>
          <div><span data-en="Focus" data-bn="মনোযোগ">Focus</span><b data-en="Modern websites with AI" data-bn="AI দিয়ে আধুনিক ওয়েবসাইট">Modern websites with AI</b></div>
          <div><span data-en="Languages" data-bn="ভাষা">Languages</span><b data-en="English · Bengali" data-bn="ইংরেজি · বাংলা">English · Bengali</b></div>
        </div>
      </div>
    </div>
  </div>
</div>

<div className="marquee" aria-hidden="true">
  <div className="marquee-track" id="marqueeTrack">
    <span className="fill">Portfolio</span><span>Design</span><span className="acc">Build</span><span>Ship</span>
    <span className="fill">Portfolio</span><span>Design</span><span className="acc">Build</span><span>Ship</span>
  </div>
</div>


<section id="about">
  <div className="wrap">
    <div className="sec-head reveal">
      <div>
        <p className="kicker" data-en="About me" data-bn="আমার সম্পর্কে">About me</p>
        <h2 data-en="Design-minded.<br>Code-driven." data-bn="ডিজাইনে মন।<br>কোডে দক্ষতা।">Design-minded.<br />Code-driven.</h2>
      </div>
      <p data-en="A developer who thinks like a designer — and ships like a product team." data-bn="একজন ডেভেলপার, যিনি ডিজাইনারের মতো ভাবেন — আর প্রোডাক্ট টিমের মতো লাইভ করেন।">A developer who thinks like a designer — and ships like a product team.</p>
    </div>

    <div className="about-grid">
      <div className="reveal">
        <p className="lead" data-en="I build modern websites with <em>AI models and agents</em> — planning, designing and coding with the newest tools, then polishing every detail by hand." data-bn="আমি <em>AI মডেল ও এজেন্ট</em> দিয়ে আধুনিক ওয়েবসাইট বানাই — নতুন টুল দিয়ে পরিকল্পনা, ডিজাইন ও কোড করি, তারপর প্রতিটি খুঁটিনাটি নিজে যত্নে ঠিক করি।">I build modern websites with <em>AI models and agents</em> — planning, designing and coding with the newest tools, then polishing every detail by hand.</p>
        <p className="body-text" data-en="From interactive AI dashboards to travel sites, story magazines and step-by-step guides, my work is live on the web today — designed phone-first, written in English and Bengali, and made simple and clear for every visitor. I care about real content, honest information and interfaces anyone can use without thinking twice." data-bn="ইন্টারঅ্যাক্টিভ AI ড্যাশবোর্ড থেকে ট্রাভেল সাইট, গল্পের ম্যাগাজিন আর ধাপে ধাপে গাইড — আমার কাজ আজ ওয়েবে লাইভ আছে। ফোন-ফার্স্ট ডিজাইন, ইংরেজি ও বাংলায় লেখা, আর প্রতিটি ভিজিটরের জন্য সহজ ও পরিষ্কার। আমি গুরুত্ব দিই বাস্তব কনটেন্ট, সৎ তথ্য আর এমন ইন্টারফেসে, যা যে কেউ না ভেবেই ব্যবহার করতে পারে।">From interactive AI dashboards to travel sites, story magazines and step-by-step guides, my work is live on the web today — designed phone-first, written in English and Bengali, and made simple and clear for every visitor. I care about real content, honest information and interfaces anyone can use without thinking twice.</p>
        <div className="principles">
          <div className="principle">
            <span className="ic"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M11 18.5h2" /></svg></span>
            <span><b data-en="Phone-first, always" data-bn="সবসময় ফোন-ফার্স্ট">Phone-first, always</b>
            <p data-en="Most visitors arrive on a phone — so the phone experience is designed first, not fixed later." data-bn="বেশিরভাগ ভিজিটর ফোনে আসেন — তাই ফোনের অভিজ্ঞতাই আগে ডিজাইন করি, পরে ঠিক করি না।">Most visitors arrive on a phone — so the phone experience is designed first, not fixed later.</p></span>
          </div>
          <div className="principle">
            <span className="ic"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.9 5.7 3.9 9S14.5 18.4 12 21c-2.5-2.6-3.9-5.7-3.9-9S9.5 5.6 12 3Z" /></svg></span>
            <span><b data-en="English & Bengali" data-bn="ইংরেজি ও বাংলা">English &amp; Bengali</b>
            <p data-en="Every site can speak both languages, with a simple toggle visitors actually find." data-bn="প্রতিটি সাইট দুই ভাষাতেই কথা বলতে পারে, সহজ টগলসহ — যা ভিজিটর সত্যিই খুঁজে পান।">Every site can speak both languages, with a simple toggle visitors actually find.</p></span>
          </div>
          <div className="principle">
            <span className="ic"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l1.9 4.6L18.5 9l-4.6 1.9L12 15.5l-1.9-4.6L5.5 9l4.6-1.4L12 3Z" /><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" /></svg></span>
            <span><b data-en="AI, used properly" data-bn="AI, সঠিকভাবে ব্যবহৃত">AI, used properly</b>
            <p data-en="Newest AI models and agents for speed — with human judgement on design and content." data-bn="গতির জন্য নতুন AI মডেল ও এজেন্ট — ডিজাইন ও কনটেন্টে মানুষের বিচারসহ।">Newest AI models and agents for speed — with human judgement on design and content.</p></span>
          </div>
          <div className="principle">
            <span className="ic"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7" /></svg></span>
            <span><b data-en="Live, not just designed" data-bn="শুধু ডিজাইন নয়, লাইভ">Live, not just designed</b>
            <p data-en="Checked on real phones and published — a real link you can open and share." data-bn="আসল ফোনে যাচাই করে প্রকাশিত — এমন লিংক, যা খুলতে ও শেয়ার করতে পারবেন।">Checked on real phones and published — a real link you can open and share.</p></span>
          </div>
        </div>
      </div>
      <aside className="fact-card reveal">
        <ul className="fact-list">
          <li><span data-en="Name" data-bn="নাম">Name</span><b>Isahak Ali</b></li>
          <li><span data-en="Role" data-bn="ভূমিকা">Role</span><b data-en="Web Developer" data-bn="ওয়েব ডেভেলপার">Web Developer</b></li>
          <li><span data-en="Based in" data-bn="অবস্থান">Based in</span><b data-en="Dinajpur, Bangladesh" data-bn="দিনাজপুর, বাংলাদেশ">Dinajpur, Bangladesh</b></li>
          <li><span data-en="Focus" data-bn="মনোযোগ">Focus</span><b data-en="Modern websites with AI" data-bn="AI দিয়ে আধুনিক ওয়েবসাইট">Modern websites with AI</b></li>
          <li><span data-en="Languages" data-bn="ভাষা">Languages</span><b data-en="English · Bengali" data-bn="ইংরেজি · বাংলা">English · Bengali</b></li>
          <li><span data-en="Availability" data-bn="উপলব্ধতা">Availability</span><b data-en="Open to new projects" data-bn="নতুন প্রজেক্টের জন্য উন্মুক্ত">Open to new projects</b></li>
        </ul>
      </aside>
    </div>
  </div>
</section>


<section id="services" className="services">
  <div className="wrap">
    <div className="sec-head reveal">
      <div>
        <p className="kicker" data-en="Services" data-bn="সার্ভিস">Services</p>
        <h2 data-en="What I can build for you" data-bn="আপনার জন্য যা বানাতে পারি">What I can build for you</h2>
      </div>
      <p data-en="Complete websites, handled end to end — design, build, content structure and live launch." data-bn="সম্পূর্ণ ওয়েবসাইট, শুরু থেকে শেষ পর্যন্ত — ডিজাইন, বিল্ড, কনটেন্ট কাঠামো আর লাইভ লঞ্চ।">Complete websites, handled end to end — design, build, content structure and live launch.</p>
    </div>

    <div className="svc-grid">
      <article className="svc reveal">
        <span className="ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M3 9h18M6.5 6.5h.01M9.5 6.5h.01" /></svg></span>
        <h3 data-en="Business & Institution Websites" data-bn="ব্যবসা ও প্রতিষ্ঠানের ওয়েবসাইট">Business &amp; Institution Websites</h3>
        <p data-en="A professional home on the web for your business, school, madrasa or organisation — clear pages, real photos and easy contact." data-bn="আপনার ব্যবসা, স্কুল, মাদরাসা বা প্রতিষ্ঠানের জন্য ওয়েবে পেশাদার ঠিকানা — পরিষ্কার পেজ, আসল ছবি আর সহজ যোগাযোগ।">A professional home on the web for your business, school, madrasa or organisation — clear pages, real photos and easy contact.</p>
        <ul>
          <li><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7" /></svg><span data-en="Premium, modern design" data-bn="প্রিমিয়াম, আধুনিক ডিজাইন">Premium, modern design</span></li>
          <li><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7" /></svg><span data-en="Phone-first & fast loading" data-bn="ফোন-ফার্স্ট ও দ্রুত লোডিং">Phone-first &amp; fast loading</span></li>
          <li><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7" /></svg><span data-en="Light & dark theme" data-bn="লাইট ও ডার্ক থিম">Light &amp; dark theme</span></li>
        </ul>
      </article>

      <article className="svc reveal">
        <span className="ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l1.9 4.6L18.5 9l-4.6 1.9L12 15.5l-1.9-4.6L5.5 9l4.6-1.4L12 3Z" /><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" /></svg></span>
        <h3 data-en="AI-Powered Sites & Dashboards" data-bn="AI-চালিত সাইট ও ড্যাশবোর্ড">AI-Powered Sites &amp; Dashboards</h3>
        <p data-en="Interactive dashboards and AI-topic websites that explain new models, agents and tools in plain language." data-bn="ইন্টারঅ্যাক্টিভ ড্যাশবোর্ড আর AI-বিষয়ক ওয়েবসাইট, যা নতুন মডেল, এজেন্ট ও টুল সহজ ভাষায় ব্যাখ্যা করে।">Interactive dashboards and AI-topic websites that explain new models, agents and tools in plain language.</p>
        <ul>
          <li><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7" /></svg><span data-en="Researched, realistic content" data-bn="গবেষণাভিত্তিক, বাস্তবসম্মত কনটেন্ট">Researched, realistic content</span></li>
          <li><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7" /></svg><span data-en="Interactive, explorable pages" data-bn="ইন্টারঅ্যাক্টিভ, ঘুরে দেখার মতো পেজ">Interactive, explorable pages</span></li>
          <li><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7" /></svg><span data-en="English first, Bengali one tap away" data-bn="ইংরেজি আগে, বাংলা এক ট্যাপ দূরে">English first, Bengali one tap away</span></li>
        </ul>
      </article>

      <article className="svc reveal">
        <span className="ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2.5H6.5A2.5 2.5 0 0 0 4 5v14.5Z" /><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" /></svg></span>
        <h3 data-en="Guides, Stories & Content Sites" data-bn="গাইড, গল্প ও কনটেন্ট সাইট">Guides, Stories &amp; Content Sites</h3>
        <p data-en="Step-by-step guides, article magazines and story experiences that people actually finish reading." data-bn="ধাপে ধাপে গাইড, আর্টিকেল ম্যাগাজিন আর গল্পের অভিজ্ঞতা — যা মানুষ সত্যিই পড়ে শেষ করে।">Step-by-step guides, article magazines and story experiences that people actually finish reading.</p>
        <ul>
          <li><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7" /></svg><span data-en="Clear structure, easy navigation" data-bn="পরিষ্কার কাঠামো, সহজ নেভিগেশন">Clear structure, easy navigation</span></li>
          <li><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7" /></svg><span data-en="Real photos, no placeholders" data-bn="আসল ছবি, কোনো প্লেসহোল্ডার নয়">Real photos, no placeholders</span></li>
          <li><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7" /></svg><span data-en="Comfortable long-form reading" data-bn="আরামদায়ক লম্বা লেখা পড়া">Comfortable long-form reading</span></li>
        </ul>
      </article>

      <article className="svc reveal">
        <span className="ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.6-6.4" /><path d="M21 3v6h-6" /></svg></span>
        <h3 data-en="Redesign & Polish" data-bn="রিডিজাইন ও পলিশ">Redesign &amp; Polish</h3>
        <p data-en="An existing site that looks dated or breaks on phones, rebuilt to a premium, professional standard." data-bn="পুরনো দেখতে বা ফোনে ভাঙা বিদ্যমান সাইট, প্রিমিয়াম পেশাদার মানে নতুন করে বানানো।">An existing site that looks dated or breaks on phones, rebuilt to a premium, professional standard.</p>
        <ul>
          <li><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7" /></svg><span data-en="Proper navbar & page structure" data-bn="সঠিক নেভবার ও পেজ কাঠামো">Proper navbar &amp; page structure</span></li>
          <li><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7" /></svg><span data-en="Beautiful light & night modes" data-bn="সুন্দর লাইট ও নাইট মোড">Beautiful light &amp; night modes</span></li>
          <li><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7" /></svg><span data-en="Checked on real phones" data-bn="আসল ফোনে যাচাই করা">Checked on real phones</span></li>
        </ul>
      </article>
    </div>
  </div>
</section>


<section id="work">
  <div className="wrap">
    <div className="sec-head reveal">
      <div>
        <p className="kicker" data-en="Selected work" data-bn="নির্বাচিত কাজ">Selected work</p>
        <h2 data-en="Live projects" data-bn="লাইভ প্রজেক্ট">Live projects</h2>
      </div>
      <p data-en="Real websites, published and openable right now. Tap any project to visit it live." data-bn="আসল ওয়েবসাইট, প্রকাশিত আর এখনই খোলা যায়। যেকোনো প্রজেক্টে ট্যাপ করলেই লাইভ দেখতে পারবেন।">Real websites, published and openable right now. Tap any project to visit it live.</p>
    </div>


    <div className="slider reveal" id="projectSlider" role="region" aria-roledescription="carousel" aria-label="Featured projects">
      <div className="slider-track" id="sliderTrack">
        <a className="slide" href="https://isahakdev.github.io/axora/" target="_blank" rel="noopener">
          <img src="images/axora-clean.svg" alt="AXORA — Digital Engineering Studio" loading="lazy" decoding="async" width="820" height="428" />
          <span className="slide-cap"><small data-en="Featured · Digital Studio" data-bn="ফিচার্ড · ডিজিটাল স্টুডিও">Featured · Digital Studio</small>
          <h3>AXORA — Digital Engineering Studio</h3>
          <p data-en="Premium websites, web apps and online stores — engineered phone-first." data-bn="প্রিমিয়াম ওয়েবসাইট, ওয়েব অ্যাপ আর অনলাইন স্টোর — ফোন-ফার্স্ট করে তৈরি।">Premium websites, web apps and online stores — engineered phone-first.</p></span>
        </a>
        <a className="slide" href="https://isahakdev.github.io/ghure-ashi-travel/" target="_blank" rel="noopener" tabIndex={-1}>
          <img src="images/img-4b389f4a68.svg" alt="Cox's Bazar beach, Bangladesh" loading="lazy" decoding="async" width="820" height="377" />
          <span className="slide-cap"><small data-en="Featured · Travel" data-bn="ফিচার্ড · ট্রাভেল">Featured · Travel</small>
          <h3>Ghure Ashi Travel</h3>
          <p data-en="Exploring destinations across Bangladesh, easy on any phone." data-bn="বাংলাদেশের গন্তব্য ঘুরে দেখা, যেকোনো ফোনে সহজে।">Exploring destinations across Bangladesh, easy on any phone.</p></span>
        </a>
        <a className="slide" href="https://isahakdev.github.io/amazon-untold/" target="_blank" rel="noopener" tabIndex={-1}>
          <img src="images/img-ee773b3328.svg" alt="Aerial view of a river winding through the Amazon rainforest" loading="lazy" decoding="async" width="820" height="429" />
          <span className="slide-cap"><small data-en="Featured · Nature" data-bn="ফিচার্ড · প্রকৃতি">Featured · Nature</small>
          <h3>Amazon Untold</h3>
          <p data-en="The unknown stories of the Amazon rainforest, in depth." data-bn="আমাজন বনের অজানা গল্প, বিস্তারিতভাবে।">The unknown stories of the Amazon rainforest, in depth.</p></span>
        </a>
        <a className="slide" href="https://isahakdev.github.io/sofolotar-pothe/" target="_blank" rel="noopener" tabIndex={-1}>
          <img src="images/img-6c7548c82f.svg" alt="A flower in bloom" loading="lazy" decoding="async" width="820" height="615" />
          <span className="slide-cap"><small data-en="Featured · Stories" data-bn="ফিচার্ড · গল্প">Featured · Stories</small>
          <h3>Seed to Flower</h3>
          <p data-en="Patience, failure and growth — on the path to success." data-bn="ধৈর্য, ব্যর্থতা আর বেড়ে ওঠা — সফলতার পথে।">Patience, failure and growth — on the path to success.</p></span>
        </a>
      </div>
      <span className="slider-tag" aria-hidden="true">Swiper</span>
      <button type="button" className="slider-btn prev" id="slidePrev" aria-label="Previous project">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m14.5 5.5-6.5 6.5 6.5 6.5" /></svg></button>
      <button type="button" className="slider-btn next" id="slideNext" aria-label="Next project">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9.5 5.5 6.5 6.5-6.5 6.5" /></svg></button>
      <div className="slider-dots" id="sliderDots" role="group" aria-label="Choose project"></div>
    </div>

    <div className="chips reveal" role="group" aria-label="Filter projects">
      <button type="button" className="on" data-filter="all" data-en="All work" data-bn="সব কাজ">All work</button>
      <button type="button" data-filter="ai" data-en="AI" data-bn="AI">AI</button>
      <button type="button" data-filter="web" data-en="Websites" data-bn="ওয়েবসাইট">Websites</button>
      <button type="button" data-filter="guide" data-en="Guides" data-bn="গাইড">Guides</button>
    </div>

    <div className="grid" id="projectGrid">
      <a className="card reveal" data-cat="guide" href="https://isahakdev.github.io/krishi-jomi/" target="_blank" rel="noopener">
        <div className="cover">
          <img src="images/krishi-jomi.svg" alt="Krishi Jomi — green rice field under a wide sky" loading="lazy" decoding="async" width="820" height="428" />
          <span className="live"><i></i>Live</span><span className="cat" data-en="Agriculture · Guide" data-bn="কৃষি · গাইড">Agriculture · Guide</span>
        </div>
        <div className="card-body">
          <h3>Krishi Jomi</h3>
          <p data-en="A bilingual agriculture guide for Bangladesh — season planner, crop finder matched to your season, land and water, soil reading before you feed it, and a Dinajpur soils section, powered by real C++ compiled to WebAssembly, in English and Bengali." data-bn="বাংলাদেশের জন্য দ্বিভাষিক কৃষি গাইড — মৌসুম পরিকল্পনা, আপনার মৌসুম, জমি আর পানির সঙ্গে মিলিয়ে ফসল খোঁজা, সার দেওয়ার আগে মাটি পড়া, আর দিনাজপুরের মাটির অংশ, আসল C++ WebAssembly-তে কম্পাইল করে চালানো, ইংরেজি ও বাংলায়।">A bilingual agriculture guide for Bangladesh — season planner, crop finder matched to your season, land and water, soil reading before you feed it, and a Dinajpur soils section, powered by real C++ compiled to WebAssembly, in English and Bengali.</p>
          <div className="tags"><span>C++</span><span>WebAssembly</span><span>HTML5 · CSS3</span><span>JavaScript</span><span>EN / বাংলা</span></div>
          <span className="visit"><span data-en="Visit live site" data-bn="লাইভ সাইট দেখুন">Visit live site</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </div>
      </a>
      <a className="card reveal" data-cat="ai" href="https://isahakdev.github.io/ai-observatory-2027/" target="_blank" rel="noopener">
        <div className="cover">
          <img src="images/ai-observatory-2027.svg" alt="AI Observatory 2027 — night sky of AI models" loading="lazy" decoding="async" width="820" height="428" />
          <span className="live"><i></i>Live</span><span className="cat" data-en="AI · Observatory" data-bn="AI · অবজারভেটরি">AI · Observatory</span>
        </div>
        <div className="card-body">
          <h3>AI Observatory 2027</h3>
          <p data-en="Tonight's sky, mapped in models — an interactive night-sky briefing where every star is a latest AI update, with telescope zoom, constellation filters and a reality check separating company claims from verified facts, in English and Bengali." data-bn="আজ রাতের আকাশ, মডেলে সাজানো — ইন্টার‌্যাক্টিভ রাতের আকাশের ব্রিফিং, প্রতিটি তারা সর্বশেষ AI আপডেট, টেলিস্কোপ জুম, নক্ষত্রমণ্ডল ফিল্টার আর কোম্পানির দাবি থেকে যাচাই করা তথ্য আলাদা করা বাস্তবতা যাচাইসহ, ইংরেজি ও বাংলায়।">Tonight's sky, mapped in models — an interactive night-sky briefing where every star is a latest AI update, with telescope zoom, constellation filters and a reality check separating company claims from verified facts, in English and Bengali.</p>
          <div className="tags"><span>AI</span><span>Next.js</span><span>TypeScript</span><span>EN / বাংলা</span></div>
          <span className="visit"><span data-en="Visit live site" data-bn="লাইভ সাইট দেখুন">Visit live site</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </div>
      </a>

      <a className="card reveal" data-cat="web" href="https://isahakdev.github.io/velvet-pour/" target="_blank" rel="noopener">
        <div className="cover">
          <img src="images/velvet-pour.svg" alt="Velvet Pour — iced orange espresso glass with real orange and coffee beans" loading="lazy" decoding="async" width="820" height="428" />
          <span className="live"><i></i>Live</span><span className="cat" data-en="Coffee · Concept" data-bn="কফি · কনসেপ্ট">Coffee · Concept</span>
        </div>
        <div className="card-body">
          <h3>Velvet Pour</h3>
          <p data-en="An iced-coffee website concept — swipe to pour the next flavour as a glossy liquid flood carries the page from Orange Espresso to Mango, Strawberry and Iced Pearl Coffee, then scroll into the menu, in English and Bengali." data-bn="আইসড-কফি ওয়েবসাইট কনসেপ্ট — সোয়াইপ করলেই পরের ফ্লেভার ঢেলে পড়ে, চকচকে তরল ফ্লাড পেজটাকে অরেঞ্জ এসপ্রেসো থেকে ম্যাঙ্গো, স্ট্রবেরি আর আইসড পার্ল কফিতে নিয়ে যায়, তারপর স্ক্রলেই মেনু, ইংরেজি ও বাংলায়।">An iced-coffee website concept — swipe to pour the next flavour as a glossy liquid flood carries the page from Orange Espresso to Mango, Strawberry and Iced Pearl Coffee, then scroll into the menu, in English and Bengali.</p>
          <div className="tags"><span>HTML</span><span>CSS</span><span>JavaScript</span><span>EN / বাংলা</span></div>
          <span className="visit"><span data-en="Visit live site" data-bn="লাইভ সাইট দেখুন">Visit live site</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </div>
      </a>

      <a className="card reveal" data-cat="web" href="https://isahakdev.github.io/isahak-ali-motion-intro/" target="_blank" rel="noopener">
        <div className="cover">
          <img src="images/isahak-ali-motion-intro.svg" alt="Isahak Ali — Motion Intro, real iris macro with IA monogram" loading="lazy" decoding="async" width="820" height="428" />
          <span className="live"><i></i>Live</span><span className="cat" data-en="Motion · Ident" data-bn="মোশন · আইডেন্ট">Motion · Ident</span>
        </div>
        <div className="card-body">
          <h3>Isahak Ali — Motion Intro</h3>
          <p data-en="A cinematic personal-brand motion ident on the web — a slow seven-scene loop with a real iris macro photo, the IA monogram, WebGL glow and grain, Canvas particles and generated Web Audio sound design, in English and Bengali." data-bn="ওয়েবে সিনেমাটিক পার্সোনাল-ব্র্যান্ড মোশন আইডেন্ট — আসল আইরিস ম্যাক্রো ছবি, IA মনোগ্রাম, WebGL গ্লো ও গ্রেইন, Canvas পার্টিকল আর তৈরি করা Web Audio সাউন্ড ডিজাইনসহ ধীর সাত-সিনের লুপ, ইংরেজি ও বাংলায়।">A cinematic personal-brand motion ident on the web — a slow seven-scene loop with a real iris macro photo, the IA monogram, WebGL glow and grain, Canvas particles and generated Web Audio sound design, in English and Bengali.</p>
          <div className="tags"><span>WebGL</span><span>Canvas</span><span>Web Audio</span><span>JavaScript</span><span>EN / বাংলা</span></div>
          <span className="visit"><span data-en="Visit live site" data-bn="লাইভ সাইট দেখুন">Visit live site</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </div>
      </a>

      <a className="card reveal" data-cat="web" href="https://isahakdev.github.io/bangladesh-calendar-2027/" target="_blank" rel="noopener">
        <div className="cover">
          <img src="images/bangladesh-calendar-2027.svg" alt="Bangladesh Calendar 2027 — Earth, Moon and green paddy field" loading="lazy" decoding="async" width="820" height="428" />
          <span className="live"><i></i>Live</span><span className="cat" data-en="Calendar · Sky" data-bn="ক্যালেন্ডার · আকাশ">Calendar · Sky</span>
        </div>
        <div className="card-body">
          <h3>Bangladesh Calendar 2027</h3>
          <p data-en="Bangla, Gregorian and Hijri dates together in equal Bengali and English — a realistic 3D solar system with Universe zoom-out, Tonight's Sky, eclipses, meteor showers, 2027 Bangladesh holidays, a date converter, months, seasons and expected Ramadan and Eid dates." data-bn="বাংলা ও ইংরেজিতে সমানভাবে বাংলা, গ্রেগরিয়ান ও হিজরি তারিখ একসঙ্গে — ইউনিভার্স জুম-আউটসহ বাস্তবসম্মত 3D সৌরজগৎ, আজ রাতের আকাশ, গ্রহণ, উল্কাবৃষ্টি, ২০২৭ সালের বাংলাদেশের ছুটি, তারিখ রূপান্তরকারী, মাস, ঋতু এবং সম্ভাব্য রমজান ও ঈদের তারিখ।">Bangla, Gregorian and Hijri dates together in equal Bengali and English — a realistic 3D solar system with Universe zoom-out, Tonight's Sky, eclipses, meteor showers, 2027 Bangladesh holidays, a date converter, months, seasons and expected Ramadan and Eid dates.</p>
          <div className="tags"><span>JavaScript</span><span>Canvas 3D</span><span>Intl</span><span>localStorage</span><span>বাংলা / EN</span></div>
          <span className="visit"><span data-en="Visit live site" data-bn="লাইভ সাইট দেখুন">Visit live site</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </div>
      </a>

      <a className="card reveal" data-cat="ai" href="https://isahakdev.github.io/ai-frequency-2027/" target="_blank" rel="noopener">
        <div className="cover">
          <img src="images/ai-frequency-2027.svg" alt="AI Frequency 2027 — studio microphone" loading="lazy" decoding="async" width="820" height="428" />
          <span className="live"><i></i>Live</span><span className="cat" data-en="AI · Radio Tuner" data-bn="AI · রেডিও টিউনার">AI · Radio Tuner</span>
        </div>
        <div className="card-body">
          <h3>AI Frequency 2027</h3>
          <p data-en="Tune into the new year of AI — drag the radio dial and every station is a real story from the morning of 1 January 2027, with claims labelled, a playlist and a reality check, in English and Bengali." data-bn="এআই-এর নতুন বছরে টিউন করুন — রেডিও ডায়াল টানুন, প্রতিটি স্টেশনই ১ জানুয়ারি ২০২৭-এর সকালের সত্যিকারের গল্প, দাবি চিহ্নিত করে, প্লেলিস্ট আর বাস্তবতা যাচাইসহ, ইংরেজি ও বাংলায়।">Tune into the new year of AI — drag the radio dial and every station is a real story from the morning of 1 January 2027, with claims labelled, a playlist and a reality check, in English and Bengali.</p>
          <div className="tags"><span>AI</span><span>Next.js</span><span>TypeScript</span><span>EN / বাংলা</span></div>
          <span className="visit"><span data-en="Visit live site" data-bn="লাইভ সাইট দেখুন">Visit live site</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </div>
      </a>

      <a className="card reveal" data-cat="web" href="https://isahakdev.github.io/bangladesh-explorer/" target="_blank" rel="noopener">
        <div className="cover">
          <img src="images/bangladesh-explorer.svg" alt="Bangladesh Explorer — Sajek Valley" loading="lazy" decoding="async" width="820" height="428" />
          <span className="live"><i></i>Live</span><span className="cat" data-en="Travel · Explorer" data-bn="ট্রাভেল · এক্সপ্লোরার">Travel · Explorer</span>
        </div>
        <div className="card-body">
          <h3>Bangladesh Explorer</h3>
          <p data-en="Explore Bangladesh place by place — tap any real photo for long details, plan a trip with budget, map, quiz, food and seasons, in English and Bengali." data-bn="বাংলাদেশ ঘুরুন জায়গা ধরে ধরে — যেকোনো আসল ছবিতে চাপ দিলেই বড় বিস্তারিত, বাজেটসহ ভ্রমণ পরিকল্পনা, মানচিত্র, কুইজ, খাবার আর ঋতু, ইংরেজি ও বাংলায়।">Explore Bangladesh place by place — tap any real photo for long details, plan a trip with budget, map, quiz, food and seasons, in English and Bengali.</p>
          <div className="tags"><span>Next.js</span><span>TypeScript</span><span>Tailwind</span><span>EN / বাংলা</span></div>
          <span className="visit"><span data-en="Visit live site" data-bn="লাইভ সাইট দেখুন">Visit live site</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </div>
      </a>

      <a className="card reveal" data-cat="ai" href="https://isahakdev.github.io/ai-january-launchpad/" target="_blank" rel="noopener">
        <div className="cover">
          <img src="images/ai-january-launchpad.svg" alt="AI January Launchpad" loading="lazy" decoding="async" width="820" height="428" />
          <span className="live"><i></i>Live</span><span className="cat" data-en="AI · Planner" data-bn="AI · প্ল্যানার">AI · Planner</span>
        </div>
        <div className="card-body">
          <h3>AI January Launchpad</h3>
          <p data-en="January 2027 AI deadlines counted down — price rises, shutdowns and retirements, with provider filters and your own migration checklist." data-bn="জানুয়ারি ২০২৭-এর AI ডেডলাইন কাউন্টডাউন — দাম বৃদ্ধি, বন্ধ আর রিটায়ারমেন্ট, প্রোভাইডার ফিল্টার আর নিজের মাইগ্রেশন চেকলিস্টসহ।">January 2027 AI deadlines counted down — price rises, shutdowns and retirements, with provider filters and your own migration checklist.</p>
          <div className="tags"><span>AI</span><span>Next.js</span><span>EN / বাংলা</span></div>
          <span className="visit"><span data-en="Visit live site" data-bn="লাইভ সাইট দেখুন">Visit live site</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </div>
      </a>

      <a className="card reveal" data-cat="ai" href="https://isahakdev.github.io/ai-edge-lab/" target="_blank" rel="noopener">
        <div className="cover">
          <img src="images/ai-edge-lab.svg" alt="AI Edge Lab" loading="lazy" decoding="async" width="820" height="428" />
          <span className="live"><i></i>Live</span><span className="cat" data-en="AI · Workshop" data-bn="AI · ওয়ার্কশপ">AI · Workshop</span>
        </div>
        <div className="card-body">
          <h3>AI Edge Lab</h3>
          <p data-en="A pocket intelligence workshop — AI moving onto the phone itself, with lab stations, a Pocket Fit calculator and a readiness checklist." data-bn="পকেট ইন্টেলিজেন্স ওয়ার্কশপ — AI ফোনেই চলে আসছে, ল্যাব স্টেশন, Pocket Fit ক্যালকুলেটর আর রেডিনেস চেকলিস্টসহ।">A pocket intelligence workshop — AI moving onto the phone itself, with lab stations, a Pocket Fit calculator and a readiness checklist.</p>
          <div className="tags"><span>AI</span><span>Next.js</span><span>EN / বাংলা</span></div>
          <span className="visit"><span data-en="Visit live site" data-bn="লাইভ সাইট দেখুন">Visit live site</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </div>
      </a>

      <a className="card reveal" data-cat="web" href="https://isahakdev.github.io/ghost-motion-photo-maker/" target="_blank" rel="noopener">
        <div className="cover">
          <img src="images/ghost-motion-photo-maker.svg" alt="Ghost Motion Photo Maker" loading="lazy" decoding="async" width="820" height="428" />
          <span className="live"><i></i>Live</span><span className="cat" data-en="Photo Tool" data-bn="ফটো টুল">Photo Tool</span>
        </div>
        <div className="card-body">
          <h3>Ghost Motion Photo Maker</h3>
          <p data-en="Upload a photo and turn it into a cinematic long-exposure ghost motion image — presets, mist, trails and download, right in the browser." data-bn="ছবি দিলেই সিনেমাটিক long-exposure ghost motion ছবি — preset, mist, trail আর download, ব্রাউজারেই।">Upload a photo and turn it into a cinematic long-exposure ghost motion image — presets, mist, trails and download, right in the browser.</p>
          <div className="tags"><span>JavaScript</span><span>Canvas</span><span>AI Cut-out</span></div>
          <span className="visit"><span data-en="Visit live site" data-bn="লাইভ সাইট দেখুন">Visit live site</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </div>
      </a>

      <a className="card reveal" data-cat="ai" href="https://isahakdev.github.io/ai-trust-playbook/" target="_blank" rel="noopener">
        <div className="cover">
          <img src="images/ai-trust-playbook.svg" alt="AI Trust Playbook" loading="lazy" decoding="async" width="820" height="428" />
          <span className="live"><i></i>Live</span><span className="cat" data-en="AI · Playbook" data-bn="AI · প্লেবুক">AI · Playbook</span>
        </div>
        <div className="card-body">
          <h3>AI Trust Playbook</h3>
          <p data-en="An interactive builder field manual — signal cards, a Prompt Clarity Lab, trust checklist and incident playbook." data-bn="বিল্ডারদের ইন্টারঅ্যাক্টিভ ফিল্ড ম্যানুয়াল — সিগন্যাল কার্ড, Prompt Clarity Lab, ট্রাস্ট চেকলিস্ট আর ইনসিডেন্ট প্লেবুক।">An interactive builder field manual — signal cards, a Prompt Clarity Lab, trust checklist and incident playbook.</p>
          <div className="tags"><span>AI</span><span>Next.js</span><span>EN / বাংলা</span></div>
          <span className="visit"><span data-en="Visit live site" data-bn="লাইভ সাইট দেখুন">Visit live site</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </div>
      </a>

      <a className="card reveal" data-cat="ai" href="https://isahakdev.github.io/ai-signal-museum/" target="_blank" rel="noopener">
        <div className="cover">
          <img src="images/ai-signal-museum.svg" alt="AI Signal Museum" loading="lazy" decoding="async" width="820" height="428" />
          <span className="live"><i></i>Live</span><span className="cat" data-en="AI · Museum" data-bn="AI · জাদুঘর">AI · Museum</span>
        </div>
        <div className="card-body">
          <h3>AI Signal Museum</h3>
          <p data-en="The day's AI updates as museum exhibits — wings, guided tour, timeline and reality checks." data-bn="দিনের AI আপডেট জাদুঘরের exhibit হিসেবে — wing, গাইডেড ট্যুর, টাইমলাইন আর reality-check।">The day's AI updates as museum exhibits — wings, guided tour, timeline and reality checks.</p>
          <div className="tags"><span>AI</span><span>Next.js</span><span>EN / বাংলা</span></div>
          <span className="visit"><span data-en="Visit live site" data-bn="লাইভ সাইট দেখুন">Visit live site</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </div>
      </a>

      <a className="card reveal" data-cat="web" href="https://isahakdev.github.io/axora/" target="_blank" rel="noopener">
        <div className="cover">
          <img src="images/axora-clean.svg" alt="AXORA — Digital Engineering Studio" loading="lazy" decoding="async" width="820" height="428" />
          <span className="live"><i></i>Live</span><span className="cat" data-en="Studio" data-bn="স্টুডিও">Studio</span>
        </div>
        <div className="card-body">
          <h3>AXORA — Digital Engineering Studio</h3>
          <p data-en="My digital engineering studio — premium websites, web apps and online stores, built phone-first." data-bn="আমার ডিজিটাল ইঞ্জিনিয়ারিং স্টুডিও — প্রিমিয়াম ওয়েবসাইট, ওয়েব অ্যাপ আর অনলাইন স্টোর, ফোন-ফার্স্ট করে বানানো।">My digital engineering studio — premium websites, web apps and online stores, built phone-first.</p>
          <div className="tags"><span>Studio</span><span>React</span><span>TypeScript</span></div>
          <span className="visit"><span data-en="Visit live site" data-bn="লাইভ সাইট দেখুন">Visit live site</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </div>
      </a>

      <a className="card reveal" data-cat="web" href="https://isahakdev.github.io/orvia/" target="_blank" rel="noopener">
        <div className="cover">
          <img src="images/img-0ba9b720fa.svg" alt="ORVIA — Brand Growth Studio" loading="lazy" decoding="async" width="820" height="428" />
          <span className="live"><i></i>Live</span><span className="cat" data-en="Brand Studio" data-bn="ব্র্যান্ড স্টুডিও">Brand Studio</span>
        </div>
        <div className="card-body">
          <h3>ORVIA — Brand Growth Studio</h3>
          <p data-en="Strategy, identity, content and media as one system — be the brand they choose first." data-bn="স্ট্র্যাটেজি, আইডেন্টিটি, কনটেন্ট আর মিডিয়া এক সিস্টেমে — সবার আগে বেছে নেওয়ার মতো ব্র্যান্ড।">Strategy, identity, content and media as one system — be the brand they choose first.</p>
          <div className="tags"><span>Brand</span><span>React</span><span>TypeScript</span></div>
          <span className="visit"><span data-en="Visit live site" data-bn="লাইভ সাইট দেখুন">Visit live site</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </div>
      </a>

      <a className="card reveal" data-cat="ai" href="https://isahakdev.github.io/ai-accountability-court/" target="_blank" rel="noopener">
        <div className="cover">
          <img src="images/img-d2b54ed6a4.svg" alt="AI Accountability Court" loading="lazy" decoding="async" width="820" height="428" />
          <span className="live"><i></i>Live</span><span className="cat" data-en="AI · Interactive" data-bn="AI · ইন্টারঅ্যাক্টিভ">AI · Interactive</span>
        </div>
        <div className="card-body">
          <h3>AI Accountability Court</h3>
          <p data-en="An interactive courtroom on AI liability — case files, a verdict simulator and a builder checklist." data-bn="AI দায়বদ্ধতা নিয়ে ইন্টারঅ্যাক্টিভ কোর্টরুম — কেস ফাইল, ভার্ডিক্ট সিমুলেটর আর বিল্ডার চেকলিস্ট।">An interactive courtroom on AI liability — case files, a verdict simulator and a builder checklist.</p>
          <div className="tags"><span>AI</span><span>Next.js</span><span>EN / বাংলা</span></div>
          <span className="visit"><span data-en="Visit live site" data-bn="লাইভ সাইট দেখুন">Visit live site</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </div>
      </a>

      <a className="card reveal" data-cat="web" href="https://isahakdev.github.io/novatech-bd/" target="_blank" rel="noopener">
        <div className="cover">
          <img src="images/img-88bc8a4218.svg" alt="NovaTech BD" loading="lazy" decoding="async" width="820" height="428" />
          <span className="live"><i></i>Live</span><span className="cat" data-en="E-commerce" data-bn="ই-কমার্স">E-commerce</span>
        </div>
        <div className="card-body">
          <h3>NovaTech BD</h3>
          <p data-en="A full electronics store — search, product details, cart, EMI and checkout, phone-first." data-bn="সম্পূর্ণ ইলেকট্রনিক্স স্টোর — সার্চ, প্রোডাক্ট ডিটেইলস, কার্ট, EMI আর চেকআউট, ফোন-ফার্স্ট।">A full electronics store — search, product details, cart, EMI and checkout, phone-first.</p>
          <div className="tags"><span>Store</span><span>React</span><span>TypeScript</span></div>
          <span className="visit"><span data-en="Visit live site" data-bn="লাইভ সাইট দেখুন">Visit live site</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </div>
      </a>

      <a className="card reveal" data-cat="web" href="https://isahakdev.github.io/electrohub-bd/" target="_blank" rel="noopener">
        <div className="cover">
          <img src="images/img-9689c75374.svg" alt="ElectroHub" loading="lazy" decoding="async" width="820" height="428" />
          <span className="live"><i></i>Live</span><span className="cat" data-en="E-commerce" data-bn="ই-কমার্স">E-commerce</span>
        </div>
        <div className="card-body">
          <h3>ElectroHub</h3>
          <p data-en="Another complete electronics shop with smart search, EMI calculator and product galleries." data-bn="স্মার্ট সার্চ, EMI ক্যালকুলেটর আর প্রোডাক্ট গ্যালারিসহ আরেকটি সম্পূর্ণ ইলেকট্রনিক্স শপ।">Another complete electronics shop with smart search, EMI calculator and product galleries.</p>
          <div className="tags"><span>Store</span><span>React</span><span>TypeScript</span></div>
          <span className="visit"><span data-en="Visit live site" data-bn="লাইভ সাইট দেখুন">Visit live site</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </div>
      </a>

      <a className="card reveal" data-cat="web" href="https://isahakdev.github.io/velobangla-bicycle/" target="_blank" rel="noopener">
        <div className="cover">
          <img src="images/img-de007b60d4.svg" alt="VeloBangla" loading="lazy" decoding="async" width="820" height="428" />
          <span className="live"><i></i>Live</span><span className="cat" data-en="Business" data-bn="বিজনেস">Business</span>
        </div>
        <div className="card-body">
          <h3>VeloBangla</h3>
          <p data-en="A bicycle business website — big catalog, cart, order tracking and service booking." data-bn="বাইসাইকেল বিজনেস ওয়েবসাইট — বড় ক্যাটালগ, কার্ট, অর্ডার ট্র্যাকিং আর সার্ভিস বুকিং।">A bicycle business website — big catalog, cart, order tracking and service booking.</p>
          <div className="tags"><span>Business</span><span>Store</span><span>Mobile</span></div>
          <span className="visit"><span data-en="Visit live site" data-bn="লাইভ সাইট দেখুন">Visit live site</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </div>
      </a>

      <a className="card reveal" data-cat="ai" href="https://isahakdev.github.io/ai-model-arena/" target="_blank" rel="noopener">
        <div className="cover">
          <img src="images/img-488ee495af.svg" alt="AI Model Arena" loading="lazy" decoding="async" width="400" height="500" />
          <span className="live"><i></i>Live</span><span className="cat" data-en="AI · Lab" data-bn="AI · ল্যাব">AI · Lab</span>
        </div>
        <div className="card-body">
          <h3>AI Model Arena</h3>
          <p data-en="Race & Cost Lab — comparing AI models on speed, quality and cost, interactively." data-bn="Race & Cost Lab — AI মডেলের গতি, মান আর খরচের ইন্টারঅ্যাক্টিভ তুলনা।">Race & Cost Lab — comparing AI models on speed, quality and cost, interactively.</p>
          <div className="tags"><span>AI</span><span>Dashboard</span><span>EN / বাংলা</span></div>
          <span className="visit"><span data-en="Visit live site" data-bn="লাইভ সাইট দেখুন">Visit live site</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </div>
      </a>


      <a className="card reveal" data-cat="ai" href="https://isahakdev.github.io/ai-control-room/" target="_blank" rel="noopener">
        <div className="cover">
          <img src="images/img-df5969263c.svg" alt="AI Control Room — artwork" loading="lazy" decoding="async" width="820" height="461" />
          <span className="live"><i></i>Live</span><span className="cat" data-en="AI Safety" data-bn="AI নিরাপত্তা">AI Safety</span>
        </div>
        <div className="card-body">
          <h3>AI Control Room</h3>
          <p data-en="Powerful AI agents are here — now the brakes are being built. A deep look at AI safety, supervision and control." data-bn="শক্তিশালী AI এজেন্ট এসে গেছে — এখন তৈরি হচ্ছে তার ব্রেক। AI নিরাপত্তা, তদারকি আর নিয়ন্ত্রণের গভীর বিশ্লেষণ।">Powerful AI agents are here — now the brakes are being built. A deep look at AI safety, supervision and control.</p>
          <div className="tags"><span>AI Safety</span><span>Agents</span><span>EN / বাংলা</span></div>
          <span className="visit"><span data-en="Visit live site" data-bn="লাইভ সাইট দেখুন">Visit live site</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </div>
      </a>

      <a className="card reveal" data-cat="web" href="https://isahakdev.github.io/ghure-ashi-travel/" target="_blank" rel="noopener">
        <div className="cover">
          <img src="images/img-4b389f4a68.svg" alt="Cox's Bazar beach, Bangladesh" loading="lazy" decoding="async" width="820" height="377" />
          <span className="live"><i></i>Live</span><span className="cat" data-en="Travel" data-bn="ট্রাভেল">Travel</span>
        </div>
        <div className="card-body">
          <h3>Ghure Ashi Travel</h3>
          <p data-en="A travel website for exploring destinations across Bangladesh — bright, welcoming and easy to browse on any phone." data-bn="বাংলাদেশের গন্তব্য ঘুরে দেখার ট্রাভেল ওয়েবসাইট — উজ্জ্বল, আন্তরিক আর যেকোনো ফোনে সহজে দেখা যায়।">A travel website for exploring destinations across Bangladesh — bright, welcoming and easy to browse on any phone.</p>
          <div className="tags"><span>Travel</span><span>Website</span><span>EN / বাংলা</span></div>
          <span className="visit"><span data-en="Visit live site" data-bn="লাইভ সাইট দেখুন">Visit live site</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </div>
      </a>

      <a className="card reveal" data-cat="web" href="https://isahakdev.github.io/amazon-untold/" target="_blank" rel="noopener">
        <div className="cover">
          <img src="images/img-ee773b3328.svg" alt="Aerial view of a river winding through the Amazon rainforest" loading="lazy" decoding="async" width="820" height="429" />
          <span className="live"><i></i>Live</span><span className="cat" data-en="Nature" data-bn="প্রকৃতি">Nature</span>
        </div>
        <div className="card-body">
          <h3>Amazon Untold</h3>
          <p data-en="The unknown stories of the Amazon rainforest — rivers, wildlife, Indigenous peoples, history and mystery, in depth." data-bn="আমাজন বনের অজানা গল্প — নদী, বন্যপ্রাণী, আদিবাসী মানুষ, ইতিহাস আর রহস্য, বিস্তারিতভাবে।">The unknown stories of the Amazon rainforest — rivers, wildlife, Indigenous peoples, history and mystery, in depth.</p>
          <div className="tags"><span>Nature</span><span>Long-form</span><span>EN / বাংলা</span></div>
          <span className="visit"><span data-en="Visit live site" data-bn="লাইভ সাইট দেখুন">Visit live site</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </div>
      </a>

      <a className="card reveal" data-cat="web" href="https://isahakdev.github.io/sofolotar-pothe/" target="_blank" rel="noopener">
        <div className="cover">
          <img src="images/img-6c7548c82f.svg" alt="A flower in bloom" loading="lazy" decoding="async" width="820" height="615" />
          <span className="live"><i></i>Live</span><span className="cat" data-en="Stories" data-bn="গল্প">Stories</span>
        </div>
        <div className="card-body">
          <h3>Seed to Flower</h3>
          <p data-en="“From seed to flower — on the path to success.” A reading experience about patience, failure and growth." data-bn="“বীজ থেকে ফুল — সফলতার পথে।” ধৈর্য, ব্যর্থতা আর বেড়ে ওঠা নিয়ে পড়ার অভিজ্ঞতা।">“From seed to flower — on the path to success.” A reading experience about patience, failure and growth.</p>
          <div className="tags"><span>Stories</span><span>Articles</span><span>EN / বাংলা</span></div>
          <span className="visit"><span data-en="Visit live site" data-bn="লাইভ সাইট দেখুন">Visit live site</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </div>
      </a>

      <a className="card reveal" data-cat="guide" href="https://isahakdev.github.io/antigravity-sonnet-guide/" target="_blank" rel="noopener">
        <div className="cover">
          <img src="images/img-f7a876bfa0.svg" alt="Working on a laptop and phone" loading="lazy" decoding="async" width="820" height="612" />
          <span className="live"><i></i>Live</span><span className="cat" data-en="Guide" data-bn="গাইড">Guide</span>
        </div>
        <div className="card-body">
          <h3>Antigravity Sonnet Guide</h3>
          <p data-en="A phone-friendly, step-by-step guide to Google Antigravity — made simple for first-time users." data-bn="Google Antigravity-র ফোন-বান্ধব, ধাপে ধাপে গাইড — নতুন ব্যবহারকারীদের জন্য সহজ করে বানানো।">A phone-friendly, step-by-step guide to Google Antigravity — made simple for first-time users.</p>
          <div className="tags"><span>Guide</span><span>Mobile</span><span>EN / বাংলা</span></div>
          <span className="visit"><span data-en="Visit live site" data-bn="লাইভ সাইট দেখুন">Visit live site</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </div>
      </a>

      <a className="card reveal" data-cat="guide" href="https://isahakdev.github.io/antigravity-chatgpt-guide/" target="_blank" rel="noopener">
        <div className="cover">
          <img src="images/img-0e31a8ec4a.svg" alt="A workspace with a laptop" loading="lazy" decoding="async" width="820" height="1230" />
          <span className="live"><i></i>Live</span><span className="cat" data-en="Guide" data-bn="গাইড">Guide</span>
        </div>
        <div className="card-body">
          <h3>Antigravity ChatGPT Guide</h3>
          <p data-en="Another clear, mobile-first walkthrough of Google Antigravity — every step explained in plain language." data-bn="Google Antigravity-র আরেকটি পরিষ্কার, মোবাইল-ফার্স্ট গাইড — প্রতিটি ধাপ সহজ ভাষায় ব্যাখ্যা করা।">Another clear, mobile-first walkthrough of Google Antigravity — every step explained in plain language.</p>
          <div className="tags"><span>Guide</span><span>Mobile</span><span>EN / বাংলা</span></div>
          <span className="visit"><span data-en="Visit live site" data-bn="লাইভ সাইট দেখুন">Visit live site</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        </div>
      </a>
    </div>
  </div>
</section>


<section id="skills" className="skills">
  <div className="wrap">
    <div className="sec-head reveal">
      <div>
        <p className="kicker" data-en="Skills" data-bn="দক্ষতা">Skills</p>
        <h2 data-en="Tools I build with" data-bn="যেসব টুলে বানাই">Tools I build with</h2>
      </div>
      <p data-en="Modern web stack, design tools and AI — combined to design, build and ship complete websites." data-bn="আধুনিক ওয়েব স্ট্যাক, ডিজাইন টুল আর AI — একসাথে ডিজাইন, বিল্ড আর সম্পূর্ণ ওয়েবসাইট লাইভ করতে।">Modern web stack, design tools and AI — combined to design, build and ship complete websites.</p>
    </div>

    <div className="skill-rows">
      <div className="skill-card reveal">
        <h3 data-en="Build" data-bn="বিল্ড">Build</h3>
        <p data-en="Fast, modern front-ends for the web — responsive on every screen size." data-bn="ওয়েবের জন্য দ্রুত, আধুনিক ফ্রন্ট-এন্ড — প্রতিটি স্ক্রিন সাইজে রেসপন্সিভ।">Fast, modern front-ends for the web — responsive on every screen size.</p>
        <div className="pills"><span className="hot">React</span><span className="hot">Next.js</span><span>JavaScript</span><span>TypeScript</span></div>
      </div>
      <div className="skill-card reveal">
        <h3 data-en="Backend & Data" data-bn="ব্যাকএন্ড ও ডেটা">Backend &amp; Data</h3>
        <p data-en="Logic, data and the parts behind the screen that make a site work." data-bn="লজিক, ডেটা আর স্ক্রিনের পেছনের অংশ, যা সাইটকে কাজ করায়।">Logic, data and the parts behind the screen that make a site work.</p>
        <div className="pills"><span>Python</span><span>MongoDB</span></div>
      </div>
      <div className="skill-card reveal">
        <h3 data-en="Design & AI" data-bn="ডিজাইন ও AI">Design &amp; AI</h3>
        <p data-en="Designing in Figma and Canva, building with the newest AI models and agents." data-bn="Figma ও Canva-তে ডিজাইন, নতুন AI মডেল ও এজেন্ট দিয়ে বিল্ড।">Designing in Figma and Canva, building with the newest AI models and agents.</p>
        <div className="pills"><span className="hot" data-en="AI Models & Agents" data-bn="AI মডেল ও এজেন্ট">AI Models &amp; Agents</span><span>Figma</span><span>Canva</span></div>
      </div>
    </div>


    <div className="chart-card reveal" id="skillsChart">
      <h3 data-en="Focus areas at a glance" data-bn="এক নজরে মনোযোগের ক্ষেত্র">Focus areas at a glance</h3>
      <p data-en="Where my work concentrates — from the interface visitors touch to the AI behind it." data-bn="আমার কাজ যেখানে কেন্দ্রীভূত — ভিজিটরের ছোঁয়া ইন্টারফেস থেকে তার পেছনের AI পর্যন্ত।">Where my work concentrates — from the interface visitors touch to the AI behind it.</p>
      <div className="bars">
        <div className="bar-row"><span data-en="Frontend & UI" data-bn="ফ্রন্টএন্ড ও UI">Frontend &amp; UI</span><div className="bar-track" aria-hidden="true"><div className="bar-fill" style={{"--w":"96%"} as import('react').CSSProperties}></div></div></div>
        <div className="bar-row"><span data-en="Design & Prototyping" data-bn="ডিজাইন ও প্রোটোটাইপ">Design &amp; Prototyping</span><div className="bar-track" aria-hidden="true"><div className="bar-fill" style={{"--w":"90%"} as import('react').CSSProperties}></div></div></div>
        <div className="bar-row"><span data-en="AI & Automation" data-bn="AI ও অটোমেশন">AI &amp; Automation</span><div className="bar-track" aria-hidden="true"><div className="bar-fill" style={{"--w":"94%"} as import('react').CSSProperties}></div></div></div>
        <div className="bar-row"><span data-en="Animation & 3D" data-bn="অ্যানিমেশন ও 3D">Animation &amp; 3D</span><div className="bar-track" aria-hidden="true"><div className="bar-fill" style={{"--w":"86%"} as import('react').CSSProperties}></div></div></div>
        <div className="bar-row"><span data-en="Backend & APIs" data-bn="ব্যাকএন্ড ও API">Backend &amp; APIs</span><div className="bar-track" aria-hidden="true"><div className="bar-fill" style={{"--w":"82%"} as import('react').CSSProperties}></div></div></div>
        <div className="bar-row"><span data-en="Databases & CMS" data-bn="ডাটাবেস ও CMS">Databases &amp; CMS</span><div className="bar-track" aria-hidden="true"><div className="bar-fill" style={{"--w":"80%"} as import('react').CSSProperties}></div></div></div>
      </div>
    </div>

    <div className="tool-strip reveal" aria-hidden="true">
      <span>React</span><span>Next.js</span><span>JavaScript</span><span>Python</span>
      <span>MongoDB</span><span>Figma</span><span>Canva</span><span>GitHub</span><span>AI Agents</span>
    </div>
  </div>
</section>



<section id="stack" className="stack">
  <div className="wrap">
    <div className="sec-head reveal">
      <div>
        <p className="kicker" data-en="Technology Universe" data-bn="টেকনোলজি ইউনিভার্স">Technology Universe</p>
        <h2 data-en="Every tool in the box" data-bn="বাক্সের প্রতিটি টুল">Every tool in the box</h2>
      </div>
      <p data-en="Search the full stack, filter by category, and open any group to explore what your project can be built with." data-bn="পুরো স্ট্যাক খুঁজুন, ক্যাটাগরি অনুযায়ী ফিল্টার করুন, আর যেকোনো গ্রুপ খুলে দেখুন আপনার প্রজেক্ট কী দিয়ে বানানো যায়।">Search the full stack, filter by category, and open any group to explore what your project can be built with.</p>
    </div>

    <div className="stack-controls reveal">
      <div className="field">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20.5 20.5-4.6-4.6" /></svg>
        <input type="search" id="techSearch" autoComplete="off" placeholder="Search a technology — try React, Stripe, Figma…" data-ph-en="Search a technology — try React, Stripe, Figma…" data-ph-bn="টেকনোলজি খুঁজুন — React, Stripe, Figma লিখে দেখুন…" aria-label="Search technologies" />
      </div>
      <div className="field">
        <select id="techFilter" aria-label="Filter by category"></select>
      </div>
      <div className="stack-actions">
        <button type="button" id="expandAll" data-en="Expand all" data-bn="সব খুলুন">Expand all</button>
        <button type="button" id="collapseAll" data-en="Collapse" data-bn="বন্ধ করুন">Collapse</button>
      </div>
    </div>
    <p className="stack-note reveal" data-en="This is the complete toolbox I draw from. Every project uses the right combination for the job — chosen for speed, clarity and how it feels on a phone." data-bn="এটাই আমার সম্পূর্ণ টুলবক্স। প্রতিটি প্রজেক্টে কাজ অনুযায়ী সঠিক কম্বিনেশন বেছে নিই — গতি, পরিষ্কারতা আর ফোনে অনুভূতির কথা ভেবে।">This is the complete toolbox I draw from. Every project uses the right combination for the job — chosen for speed, clarity and how it feels on a phone.</p>

    <div className="tech-groups" id="techGroups"></div>
    <div className="no-results" id="techNoResults" role="status" data-en="No technology matches that search. Try a shorter word — or ask me, I probably build with it." data-bn="এই খোঁজে কোনো টেকনোলজি মেলেনি। ছোট শব্দ দিয়ে চেষ্টা করুন — অথবা আমাকে জিজ্ঞেস করুন, সম্ভবত এটা দিয়েই বানাই।">No technology matches that search. Try a shorter word — or ask me, I probably build with it.</div>
  </div>
</section>


<section id="studio">
  <div className="wrap">
    <div className="sec-head reveal">
      <div>
        <p className="kicker" data-en="Studio" data-bn="স্টুডিও">Studio</p>
        <h2 data-en="Try the experience" data-bn="অভিজ্ঞতাটা দেখুন">Try the experience</h2>
      </div>
      <p data-en="Working interactive features your website can include — 3D, animation, contact, assistant, admin, booking and more. Each feature loads only when you reach it, so the page stays fast." data-bn="আপনার ওয়েবসাইটে যা যা থাকতে পারে সবকিছুর কার্যকর ফিচার — 3D, অ্যানিমেশন, ইমেইল, অ্যানালিটিক্স, অ্যাসিস্ট্যান্ট, লগইন, অ্যাডমিন, বুকিং আরো অনেক কিছু। প্রতিটি ফিচার সেখানে পৌঁছালেই লোড হয়, তাই পেজ ফাস্ট থাকে।">Working interactive features your website can include — 3D, animation, contact, assistant, admin, booking and more. Each feature loads only when you reach it, so the page stays fast.</p>
    </div>

    <nav className="tech-strip" aria-label="Technologies on this page">
      <a href="#top"><i></i>Lenis</a>
      <a href="#work"><i></i>Swiper</a>
      <a href="#demo-r3f"><i></i>React Three Fiber</a>
      <a href="#demo-ui"><i></i>Aceternity UI</a>
      <a href="#demo-ui"><i></i>Magic UI</a>
      <a href="#demo-lottie"><i></i>Lottie</a>
      <a href="#demo-rive"><i></i>Rive</a>
      <a href="#demo-particles"><i></i>tsParticles</a>
      <a href="#demo-globe"><i></i>Globe.gl</a>
      <a href="#demo-webgpu"><i></i>WebGPU</a>
      <a href="#demo-resend"><i></i>Resend</a>
      <a href="#demo-analytics"><i></i>Vercel Analytics</a>
      <a href="#demo-pwa"><i></i>PWA</a>
      <a href="#demo-view"><i></i>View Transitions</a>
      <a href="#demo-scroll"><i></i>Scroll-driven</a>
      <a href="#demo-wasm"><i></i>WebAssembly</a>
      <a href="#demo-voice"><i></i>AI Voice</a>
      <a href="#demo-webxr"><i></i>WebXR</a>
      <a href="#demo-collab"><i></i>Realtime Collab</a>
      <a href="#demo-ondevice"><i></i>On-device AI</a>
      <a href="#demo-spatial"><i></i>Spatial Computing</a>
      <a href="#demo-haptics"><i></i>Haptics</a>
      <a href="#demo-gestures"><i></i>Gestures</a>
      <a href="#demo-guestbook"><i></i>Guestbook</a>
    </nav>

    <div className="studio-grid">
      
      <article className="studio-card reveal" id="demo-r3f">
        <span className="demo-badge">React Three Fiber · 3D</span>
        <h3 data-en="3D Orbit Scene" data-bn="3D অরবিট সিন">3D Orbit Scene</h3>
        <p className="sub2" data-en="A live 3D planet with orbiting satellites — drag it to rotate. Built the React Three Fiber way: a canvas scene made of components, lights and meshes." data-bn="অরবিটে স্যাটেলাইটসহ লাইভ 3D গ্রহ — টেনে ঘোরান। React Three Fiber ধাঁচে বানানো: কম্পোনেন্ট, লাইট আর মেশ দিয়ে সাজানো ক্যানভাস সিন।">A live 3D planet with orbiting satellites — drag it to rotate. Built the React Three Fiber way: a canvas scene made of components, lights and meshes.</p>
        <div className="r3f-stage" id="r3fStage">
          <span className="r3f-hud">&lt;Canvas&gt; <b>●</b> &lt;Planet /&gt; &lt;Orbit /&gt;</span>
        </div>
        <div className="r3f-controls">
          <span className="lbl" data-en="Planet colour" data-bn="গ্রহের রঙ">Planet colour</span>
          <button type="button" className="swatch mint on" data-r3f-color="mint" aria-label="Mint planet"></button>
          <button type="button" className="swatch violet" data-r3f-color="violet" aria-label="Violet planet"></button>
          <button type="button" className="swatch amber" data-r3f-color="amber" aria-label="Amber planet"></button>
          <button type="button" className="r3f-spin" id="r3fSpin" aria-pressed="true" data-en="Pause spin" data-bn="ঘোরা থামান">Pause spin</button>
        </div>
        <p className="demo-note" data-en="Lazy-loaded only when this card is near the screen, paused when it leaves, and capped for phone GPUs — 3D without slowing the page." data-bn="এই কার্ডের কাছে এলেই লোড হয়, সরে গেলে থেমে যায়, ফোনের GPU অনুযায়ী সীমিত — পেজ স্লো না করেই 3D।">Lazy-loaded only when this card is near the screen, paused when it leaves, and capped for phone GPUs — 3D without slowing the page.</p>
      </article>

      
      <article className="studio-card reveal" id="demo-ui">
        <span className="demo-badge">Aceternity UI · Magic UI</span>
        <h3 data-en="Spotlight, Meteors & Beams" data-bn="স্পটলাইট, মিটিওর ও বিম">Spotlight, Meteors &amp; Beams</h3>
        <p className="sub2" data-en="Move your finger or mouse over the panel — the Aceternity-style spotlight follows, Magic UI meteors fall, and a border beam travels around the card." data-bn="প্যানেলের ওপর আঙুল বা মাউস ঘোরান — Aceternity ধাঁচের স্পটলাইট পেছনে যাবে, Magic UI মিটিওর পড়বে, আর বর্ডার বিম কার্ড ঘুরে বেড়াবে।">Move your finger or mouse over the panel — the Aceternity-style spotlight follows, Magic UI meteors fall, and a border beam travels around the card.</p>
        <div className="fx-stage" id="fxStage">
          <span className="meteor m1" aria-hidden="true"></span>
          <span className="meteor m2" aria-hidden="true"></span>
          <span className="meteor m3" aria-hidden="true"></span>
          <h4 data-en="Premium motion, zero heaviness" data-bn="প্রিমিয়াম মোশন, কোনো ভারী ভাব নয়">Premium motion, zero heaviness</h4>
          <p data-en="Spotlight cards, background beams, meteors, shimmer buttons and animated borders — the effects clients notice first." data-bn="স্পটলাইট কার্ড, ব্যাকগ্রাউন্ড বিম, মিটিওর, শিমার বাটন আর অ্যানিমেটেড বর্ডার — ক্লায়েন্টের চোখে সবার আগে পড়ে এই ইফেক্টগুলোই।">Spotlight cards, background beams, meteors, shimmer buttons and animated borders — the effects clients notice first.</p>
          <div className="fx-tags"><span>Spotlight</span><span>Meteors</span><span>Border Beam</span><span>Shimmer</span></div>
          <button type="button" className="shimmer-btn" id="shimmerBtn" data-en="Shimmer button — tap me" data-bn="শিমার বাটন — চাপ দিন">Shimmer button — tap me</button>
          <div className="beam-card">
            <b data-en="Border beam card" data-bn="বর্ডার বিম কার্ড">Border beam card</b>
            <p style={{margin:"6px 0 0"} as import('react').CSSProperties} data-en="A travelling light runs around this border, like Magic UI's Border Beam." data-bn="Magic UI-এর Border Beam-এর মতো ঘূর্ণায়মান আলো এই বর্ডার ঘুরে বেড়ায়।">A travelling light runs around this border, like Magic UI's Border Beam.</p>
          </div>
        </div>
        <p className="demo-note" data-en="Pure CSS + a few lines of JavaScript, so these effects cost almost nothing on a phone. In a React build they come from Aceternity UI and Magic UI components." data-bn="খাঁটি CSS আর অল্প JavaScript, তাই ফোনে এই ইফেক্টের খরচ প্রায় শূন্য। React বিল্ডে এগুলো Aceternity UI ও Magic UI কম্পোনেন্ট থেকে আসে।">Pure CSS + a few lines of JavaScript, so these effects cost almost nothing on a phone. In a React build they come from Aceternity UI and Magic UI components.</p>
      </article>

      
      <article className="studio-card reveal" id="demo-lottie">
        <span className="demo-badge">Lottie</span>
        <h3 data-en="Lottie Animation" data-bn="Lottie অ্যানিমেশন">Lottie Animation</h3>
        <p className="sub2" data-en="Designer-made vector animation, played by the Lottie runtime — crisp at any size, tiny file, no video." data-bn="ডিজাইনারের বানানো ভেক্টর অ্যানিমেশন, Lottie রানটাইমে চলছে — যেকোনো সাইজে পরিষ্কার, ছোট ফাইল, ভিডিও নয়।">Designer-made vector animation, played by the Lottie runtime — crisp at any size, tiny file, no video.</p>
        <div className="anim-stage">
          <div id="lottieStage" role="img" aria-label="Lottie animation of a pulsing orbit planet"></div>
          <span className="stage-note" id="lottieNote">Lottie · loading…</span>
        </div>
        <div className="demo-controls">
          <button type="button" id="lottieToggle" data-en="Pause" data-bn="থামান">Pause</button>
          <button type="button" id="lottieSpeed" data-en="Speed: 1×" data-bn="গতি: ১×">Speed: 1×</button>
          <button type="button" id="lottieReplay" data-en="Replay" data-bn="আবার চালান">Replay</button>
        </div>
        <p className="demo-note" data-en="The runtime lazy-loads near this card and pauses off-screen. Logos, loaders and empty-state art are perfect Lottie jobs." data-bn="রানটাইম এই কার্ডের কাছে এলেই লোড হয় আর স্ক্রিনের বাইরে থেমে থাকে। লোগো, লোডার আর খালি অবস্থার আর্ট Lottie-র জন্য একদম ঠিক।">The runtime lazy-loads near this card and pauses off-screen. Logos, loaders and empty-state art are perfect Lottie jobs.</p>
      </article>

      
      <article className="studio-card reveal" id="demo-rive">
        <span className="demo-badge">Rive</span>
        <h3 data-en="Rive Interactive Animation" data-bn="Rive ইন্টারঅ্যাক্টিভ অ্যানিমেশন">Rive Interactive Animation</h3>
        <p className="sub2" data-en="A real .riv file running in the Rive canvas runtime — interactive animation that can react to hover, taps and app state." data-bn="Rive ক্যানভাস রানটাইমে চলা আসল .riv ফাইল — হোভার, ট্যাপ আর অ্যাপের অবস্থায় সাড়া দেওয়া ইন্টারঅ্যাক্টিভ অ্যানিমেশন।">A real .riv file running in the Rive canvas runtime — interactive animation that can react to hover, taps and app state.</p>
        <div className="anim-stage dark">
          <canvas id="riveCanvas" width="640" height="440" role="img" aria-label="Rive animation demo"></canvas>
          <span className="stage-note" id="riveNote">Rive · loading…</span>
        </div>
        <div className="demo-controls">
          <button type="button" id="riveToggle" data-en="Pause" data-bn="থামান">Pause</button>
          <button type="button" id="riveRestart" data-en="Restart" data-bn="আবার শুরু">Restart</button>
        </div>
        <p className="demo-note" data-en="Rive state machines make mascots, toggles and onboarding feel alive. The runtime and file load only near this card." data-bn="Rive স্টেট মেশিন মাসকট, টগল আর অনবোর্ডিংকে জীবন্ত করে তোলে। রানটাইম আর ফাইল শুধু এই কার্ডের কাছে এলেই লোড হয়।">Rive state machines make mascots, toggles and onboarding feel alive. The runtime and file load only near this card.</p>
      </article>

      
      <article className="studio-card reveal" id="demo-particles">
        <span className="demo-badge">tsParticles</span>
        <h3 data-en="Particle Sky" data-bn="কণার আকাশ">Particle Sky</h3>
        <p className="sub2" data-en="A living particle field — move over it, tap it, switch the mood. The same engine can power hero backgrounds and celebrations." data-bn="জীবন্ত কণার মাঠ — ওপর দিয়ে ঘোরান, ট্যাপ করুন, মুড বদলান। একই ইঞ্জিন হিরো ব্যাকগ্রাউন্ড আর উদ্‌যাপনেও কাজ করে।">A living particle field — move over it, tap it, switch the mood. The same engine can power hero backgrounds and celebrations.</p>
        <div id="particlesStage" role="img" aria-label="Interactive particle animation"></div>
        <div className="demo-controls" role="group" aria-label="Particle preset">
          <button type="button" className="on" data-particles="stars" data-en="Star links" data-bn="তারার জাল">Star links</button>
          <button type="button" data-particles="snow" data-en="Snowfall" data-bn="তুষারপাত">Snowfall</button>
          <button type="button" data-particles="bubbles" data-en="Bubbles" data-bn="বুদবুদ">Bubbles</button>
        </div>
        <p className="demo-note" data-en="Capped particle count and frame rate, paused off-screen — pretty and phone-friendly." data-bn="কণার সংখ্যা আর ফ্রেম রেট সীমিত, স্ক্রিনের বাইরে থেমে থাকে — সুন্দর আর ফোন-বান্ধব।">Capped particle count and frame rate, paused off-screen — pretty and phone-friendly.</p>
      </article>

      
      <article className="studio-card reveal" id="demo-globe">
        <span className="demo-badge">Globe.gl</span>
        <h3 data-en="3D Globe — Dinajpur to the World" data-bn="3D গ্লোব — দিনাজপুর থেকে সারা বিশ্বে">3D Globe — Dinajpur to the World</h3>
        <p className="sub2" data-en="An interactive WebGL globe with flight arcs from Dinajpur. It loads on your tap, so it never slows the first screen." data-bn="দিনাজপুর থেকে ফ্লাইট আর্কসহ ইন্টারঅ্যাক্টিভ WebGL গ্লোব। আপনার ট্যাপেই লোড হয়, তাই প্রথম স্ক্রিন কখনো স্লো করে না।">An interactive WebGL globe with flight arcs from Dinajpur. It loads on your tap, so it never slows the first screen.</p>
        <div id="globeStage">
          <div className="globe-load" id="globeLoad">
            <div className="orb" aria-hidden="true"></div>
            <button type="button" className="btn btn-primary" id="globeBtn" data-en="Load the 3D globe" data-bn="3D গ্লোব লোড করুন">Load the 3D globe</button>
            <p style={{margin:"14px 0 0"} as import('react').CSSProperties} data-en="Drag to spin · scroll inside to zoom" data-bn="টেনে ঘোরান · ভিতরে স্ক্রল করে জুম করুন">Drag to spin · scroll inside to zoom</p>
          </div>
        </div>
        <p className="demo-note" data-en="Perfect for travel, logistics and “clients worldwide” stories — data points, arcs and labels on a real globe." data-bn="ট্রাভেল, লজিস্টিকস আর “সারা বিশ্বে ক্লায়েন্ট” গল্পের জন্য একদম ঠিক — আসল গ্লোবে ডাটা পয়েন্ট, আর্ক আর লেবেল।">Perfect for travel, logistics and “clients worldwide” stories — data points, arcs and labels on a real globe.</p>
      </article>

      
      <article className="studio-card reveal" id="demo-webgpu">
        <span className="demo-badge">WebGPU</span>
        <h3 data-en="WebGPU Shader" data-bn="WebGPU শেডার">WebGPU Shader</h3>
        <p className="sub2" data-en="Next-generation GPU graphics in the browser. This checks your device and runs a real WGSL shader when WebGPU is available." data-bn="ব্রাউজারে পরবর্তী প্রজন্মের GPU গ্রাফিক্স। এটি আপনার ডিভাইস যাচাই করে, WebGPU থাকলে আসল WGSL শেডার চালায়।">Next-generation GPU graphics in the browser. This checks your device and runs a real WGSL shader when WebGPU is available.</p>
        <canvas id="gpuCanvas" width="720" height="420" role="img" aria-label="WebGPU shader preview"></canvas>
        <div className="demo-controls">
          <span className="status-pill" id="gpuStatus"><i></i><span data-en="Checking WebGPU…" data-bn="WebGPU যাচাই হচ্ছে…">Checking WebGPU…</span></span>
          <button type="button" id="gpuRun" data-en="Run shader" data-bn="শেডার চালান">Run shader</button>
        </div>
        <p className="demo-note" data-en="Where WebGPU is missing, the site gracefully falls back to WebGL — visitors always see the experience." data-bn="যেখানে WebGPU নেই, সাইট সুন্দরভাবে WebGL-এ ফিরে যায় — ভিজিটর সবসময় অভিজ্ঞতাটা দেখতে পান।">Where WebGPU is missing, the site gracefully falls back to WebGL — visitors always see the experience.</p>
      </article>

      
      <article className="studio-card reveal" id="demo-resend">
        <span className="demo-badge">Resend · Email</span>
        <h3 data-en="Contact Form — Send for Real" data-bn="ইমেইল ফর্ম — Resend">Contact Form — Send for Real</h3>
        <p className="sub2" data-en="Send a real message now — this form opens WhatsApp with your message ready. For client sites I can also connect Resend email delivery with auto-reply." data-bn="ফর্মটি চেষ্টা করুন। লাইভ সাইটে নিরাপদ সার্ভার রুট থেকে Resend দিয়ে পাঠানো হয় — সঙ্গে সঙ্গে ইনবক্সে পৌঁছায়, অটো-রিপ্লাইসহ।">Send a real message now — this form opens WhatsApp with your message ready. For client sites I can also connect Resend email delivery with auto-reply.</p>
        <form className="form-grid" id="resendForm" noValidate>
          <div>
            <label htmlFor="rsName" data-en="Your name" data-bn="আপনার নাম">Your name</label>
            <input type="text" id="rsName" autoComplete="name" placeholder="Your name" data-ph-en="Your name" data-ph-bn="আপনার নাম" />
            <span className="err" id="rsNameErr" data-en="Please tell me your name." data-bn="আপনার নাম জানান।">Please tell me your name.</span>
          </div>
          <div>
            <label htmlFor="rsEmail" data-en="Your email" data-bn="আপনার ইমেইল">Your email</label>
            <input type="email" id="rsEmail" autoComplete="email" placeholder="you@example.com" />
            <span className="err" id="rsEmailErr" data-en="Please enter a valid email address." data-bn="সঠিক ইমেইল ঠিকানা দিন।">Please enter a valid email address.</span>
          </div>
          <div>
            <label htmlFor="rsMsg" data-en="Message" data-bn="মেসেজ">Message</label>
            <textarea id="rsMsg" placeholder="Hello Isahak, I want a website for…" data-ph-en="Hello Isahak, I want a website for…" data-ph-bn="হ্যালো ইসাহাক, আমার ওয়েবসাইট চাই…"></textarea>
            <span className="err" id="rsMsgErr" data-en="A short message helps me reply well." data-bn="ছোট্ট একটা মেসেজ ভালো উত্তর দিতে সাহায্য করে।">A short message helps me reply well.</span>
          </div>
          <button type="submit" className="btn btn-primary" id="rsSend" data-en="Send on WhatsApp" data-bn="ডেমো ইমেইল পাঠান">Send on WhatsApp</button>
        </form>
        <ol className="resend-steps" id="resendSteps" aria-live="polite"></ol>
        <p className="demo-note" data-en="This really reaches me — WhatsApp opens with your name, email and message filled in. Just press send there." data-bn="শুধু ডেমো — এই প্রিভিউ থেকে কিছুই পাঠানো হয় না। নিচের আসল কন্টাক্ট ফর্ম আজই WhatsApp ও ইমেইলে আমার কাছে পৌঁছায়।">This really reaches me — WhatsApp opens with your name, email and message filled in. Just press send there.</p>
      </article>

      
      <article className="studio-card reveal" id="demo-analytics">
        <span className="demo-badge">Vercel Analytics</span>
        <h3 data-en="Your Visit, Measured Live" data-bn="ভিজিটর অ্যানালিটিক্স">Your Visit, Measured Live</h3>
        <p className="sub2" data-en="Real numbers from this device only — your visits here, load time and time on page. Client sites can connect privacy-friendly Vercel Analytics for all visitors." data-bn="Vercel Analytics ধাঁচে গোপনীয়তা-বান্ধব ভিজিটর সংখ্যা — রেঞ্জ বদলে দেখুন নমুনা ড্যাশবোর্ড আপডেট হচ্ছে।">Real numbers from this device only — your visits here, load time and time on page. Client sites can connect privacy-friendly Vercel Analytics for all visitors.</p>
        <div className="va-ranges" role="group" aria-label="Analytics range">
          <button type="button" data-va-range="24h">24H</button>
          <button type="button" className="on" data-va-range="7d">7D</button>
          <button type="button" data-va-range="30d">30D</button>
        </div>
        <div className="va-stats">
          <div className="va-stat"><span data-en="Visitors" data-bn="ভিজিটর">Visitors</span><b id="vaVisitors">—</b><small id="vaVisitorsDelta"></small></div>
          <div className="va-stat"><span data-en="Page views" data-bn="পেজ ভিউ">Page views</span><b id="vaViews">—</b><small id="vaViewsDelta"></small></div>
          <div className="va-stat"><span data-en="Bounce rate" data-bn="বাউন্স রেট">Bounce rate</span><b id="vaBounce">—</b><small id="vaBounceDelta"></small></div>
          <div className="va-stat"><span data-en="Avg. visit" data-bn="গড় ভিজিট">Avg. visit</span><b id="vaTime">—</b><small id="vaTimeDelta"></small></div>
        </div>
        <div className="va-chart" id="vaChart" role="img" aria-label="Sample visitor chart"></div>
        <ul className="va-pages" id="vaPages"></ul>
        <p className="demo-note" data-en="No fake numbers: these are measured on your device. Nothing is uploaded." data-bn="এই প্রিভিউর জন্য নমুনা ডাটা। লাইভ সাইটে আসল Vercel Analytics যুক্ত হয় — কুকি নেই, স্লো স্ক্রিপ্ট নেই।">No fake numbers: these are measured on your device. Nothing is uploaded.</p>
      </article>

      
      <article className="studio-card reveal" id="demo-pwa">
        <span className="demo-badge">PWA · Installable</span>
        <h3 data-en="Installable Web App" data-bn="ইনস্টলযোগ্য ওয়েব অ্যাপ">Installable Web App</h3>
        <p className="sub2" data-en="This portfolio is PWA-ready: install it to the home screen and it opens like a real app, full-screen with its own icon." data-bn="এই পোর্টফলিও PWA-প্রস্তুত: হোম স্ক্রিনে ইনস্টল করলে আসল অ্যাপের মতো খুলবে, ফুল-স্ক্রিনে নিজের আইকনসহ।">This portfolio is PWA-ready: install it to the home screen and it opens like a real app, full-screen with its own icon.</p>
        <ul className="pwa-list">
          <li><span className="ck"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12.5 9.5 18 20 6.5" /></svg></span>
            <span data-en="Web app manifest with name, colours and 192 + 512 icons" data-bn="নাম, রঙ আর ১৯২ + ৫১২ আইকনসহ ওয়েব অ্যাপ ম্যানিফেস্ট">Web app manifest with name, colours and 192 + 512 icons</span></li>
          <li><span className="ck"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12.5 9.5 18 20 6.5" /></svg></span>
            <span data-en="Standalone display — no browser bars, app-like opening" data-bn="স্ট্যান্ডঅ্যালোন ডিসপ্লে — ব্রাউজার বার ছাড়া, অ্যাপের মতো খোলে">Standalone display — no browser bars, app-like opening</span></li>
          <li><span className="ck"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12.5 9.5 18 20 6.5" /></svg></span>
            <span data-en="Theme colour for the phone status bar, day and night" data-bn="ফোনের স্ট্যাটাস বারের জন্য থিম রঙ, দিনে ও রাতে">Theme colour for the phone status bar, day and night</span></li>
          <li><span className="ck"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12.5 9.5 18 20 6.5" /></svg></span>
            <span data-en="Service worker included — pages and images cached for offline opening" data-bn="সার্ভিস ওয়ার্কার আছে — অফলাইনে খোলার জন্য পেজ ও ছবি ক্যাশ করা">Service worker included — pages and images cached for offline opening</span></li>
        </ul>
        <div className="pwa-actions">
          <button type="button" className="btn btn-primary btn-sm" id="pwaInstall" data-en="Install this app" data-bn="অ্যাপটি ইনস্টল করুন">Install this app</button>
          <button type="button" className="btn btn-ghost btn-sm" id="pwaCache" data-en="Save for offline" data-bn="অফলাইনের জন্য সেভ করুন">Save for offline</button>
          <span className="status-pill ok" id="pwaNet"><i></i><span>Online</span></span>
          <span className="status-pill" id="pwaSw"><i></i><span data-en="Service worker…" data-bn="সার্ভিস ওয়ার্কার…">Service worker…</span></span>
        </div>
        <p className="demo-note" id="pwaNote" data-en="If the install prompt is not offered here, use your browser menu — “Add to Home Screen”. The live site offers one-tap install." data-bn="এখানে ইনস্টল প্রম্পট না এলে ব্রাউজার মেনু থেকে “Add to Home Screen” ব্যবহার করুন। লাইভ সাইটে এক ট্যাপেই ইনস্টল হয়।">If the install prompt is not offered here, use your browser menu — “Add to Home Screen”. The live site offers one-tap install.</p>
      </article>
      
      <article className="studio-card reveal" id="demo-view">
        <span className="demo-badge">View Transitions</span>
        <h3 data-en="Morphing Project Gallery" data-bn="রূপ বদলানো প্রজেক্ট গ্যালারি">Morphing Project Gallery</h3>
        <p className="sub2" data-en="Tap a thumbnail — the browser morphs one project into the next with the View Transitions API. No animation library needed." data-bn="থাম্বনেইলে ট্যাপ করুন — View Transitions API দিয়ে ব্রাউজার এক প্রজেক্টকে আরেকটিতে রূপ বদলে দেয়। কোনো অ্যানিমেশন লাইব্রেরি লাগে না।">Tap a thumbnail — the browser morphs one project into the next with the View Transitions API. No animation library needed.</p>
        <figure className="vt-main" style={{margin:"0"} as import('react').CSSProperties}>
          <img id="vtImg" src="images/axora-clean.svg" alt="AXORA — Digital Engineering Studio" loading="lazy" decoding="async" width="820" height="428" />
          <figcaption className="vt-cap"><b id="vtTitle">AXORA</b><span id="vtSub">Digital Studio</span></figcaption>
        </figure>
        <div className="vt-thumbs" id="vtThumbs" role="group" aria-label="Choose project preview">
          <button type="button" className="on" data-vt="0" aria-label="AXORA"><img src="images/axora-clean.svg" alt="" loading="lazy" decoding="async" width="820" height="428" /></button>
          <button type="button" data-vt="1" aria-label="Ghure Ashi Travel"><img src="images/img-4b389f4a68.svg" alt="" loading="lazy" decoding="async" width="820" height="377" /></button>
          <button type="button" data-vt="2" aria-label="Amazon Untold"><img src="images/img-ee773b3328.svg" alt="" loading="lazy" decoding="async" width="820" height="429" /></button>
          <button type="button" data-vt="3" aria-label="Seed to Flower"><img src="images/img-6c7548c82f.svg" alt="" loading="lazy" decoding="async" width="820" height="615" /></button>
        </div>
        <div className="demo-controls">
          <span className="status-pill" id="vtStatus"><i></i><span>View Transitions…</span></span>
        </div>
        <p className="demo-note" data-en="Page-to-page morphs, gallery swaps and theme changes can all ride this API — with a graceful instant swap where it is missing." data-bn="পেজ থেকে পেজে রূপ বদল, গ্যালারি বদল আর থিম বদল — সবই এই API-তে চলতে পারে, না থাকলে সুন্দরভাবে সরাসরি বদলে যায়।">Page-to-page morphs, gallery swaps and theme changes can all ride this API — with a graceful instant swap where it is missing.</p>
      </article>

      
      <article className="studio-card reveal" id="demo-scroll">
        <span className="demo-badge">Scroll-driven Animation</span>
        <h3 data-en="Scroll Inside the Box" data-bn="বক্সের ভিতরে স্ক্রল করুন">Scroll Inside the Box</h3>
        <p className="sub2" data-en="The planet spins and grows purely from scroll position — CSS scroll timelines where supported, a tiny fallback elsewhere." data-bn="শুধু স্ক্রলের অবস্থান থেকেই গ্রহ ঘোরে আর বড় হয় — যেখানে সাপোর্ট আছে CSS scroll timeline, অন্যত্র ছোট্ট ফলব্যাক।">The planet spins and grows purely from scroll position — CSS scroll timelines where supported, a tiny fallback elsewhere.</p>
        <div className="sda-scroller" id="sdaScroller" tabIndex={0} aria-label="Scroll-driven animation demo — scroll inside">
          <div className="sda-track">
            <div className="sda-sticky">
              <div className="sda-planet" aria-hidden="true"></div>
              <div className="sda-bar" aria-hidden="true"><i></i></div>
              <b data-en="Keep scrolling ↓" data-bn="স্ক্রল করতে থাকুন ↓">Keep scrolling ↓</b>
            </div>
            <p className="sda-step s1" data-en="1 · The progress bar fills with your scroll" data-bn="১ · আপনার স্ক্রলের সঙ্গে প্রোগ্রেস বার ভরে">1 · The progress bar fills with your scroll</p>
            <p className="sda-step s2" data-en="2 · The planet rotates and grows" data-bn="২ · গ্রহ ঘোরে আর বড় হয়">2 · The planet rotates and grows</p>
            <p className="sda-step s3" data-en="3 · No JavaScript animation loop needed" data-bn="৩ · JavaScript অ্যানিমেশন লুপ লাগে না">3 · No JavaScript animation loop needed</p>
          </div>
        </div>
        <div className="demo-controls">
          <span className="status-pill" id="sdaStatus"><i></i><span>Scroll timeline…</span></span>
        </div>
        <p className="demo-note" data-en="Reading progress, parallax and reveal effects can run on the compositor — smooth even on modest phones." data-bn="রিডিং প্রোগ্রেস, প্যারালাক্স আর রিভিল ইফেক্ট কম্পোজিটরেই চলতে পারে — সাধারণ ফোনেও স্মুথ।">Reading progress, parallax and reveal effects can run on the compositor — smooth even on modest phones.</p>
      </article>

      
      <article className="studio-card reveal" id="demo-wasm">
        <span className="demo-badge">WebAssembly · Wasm</span>
        <h3 data-en="Near-Native Speed in the Browser" data-bn="ব্রাউজারে প্রায় নেটিভ গতি">Near-Native Speed in the Browser</h3>
        <p className="sub2" data-en="A real WebAssembly module, compiled from C, counts prime numbers — raced live against the same JavaScript." data-bn="C থেকে কম্পাইল করা আসল WebAssembly মডিউল মৌলিক সংখ্যা গুনছে — একই JavaScript-এর সঙ্গে লাইভ দৌড়ে।">A real WebAssembly module, compiled from C, counts prime numbers — raced live against the same JavaScript.</p>
        <div className="wasm-grid">
          <div className="wasm-box"><span>JavaScript</span><b id="wasmJsTime">—</b><small id="wasmJsNote" data-en="count primes to 100,000" data-bn="১,০০,০০০ পর্যন্ত মৌলিক সংখ্যা">count primes to 100,000</small></div>
          <div className="wasm-box"><span>WebAssembly</span><b id="wasmTime">—</b><small id="wasmNote" data-en="same job, compiled code" data-bn="একই কাজ, কম্পাইল করা কোড">same job, compiled code</small></div>
        </div>
        <div className="wasm-result" id="wasmResult" role="status"></div>
        <div className="demo-controls">
          <button type="button" id="wasmRun" data-en="Run the race" data-bn="দৌড় শুরু করুন">Run the race</button>
          <span className="status-pill" id="wasmStatus"><i></i><span>WebAssembly…</span></span>
        </div>
        <p className="demo-note" data-en="Image filters, games, editors and heavy maths — WebAssembly brings desktop-class code to the web, in a 339-byte module here." data-bn="ইমেজ ফিল্টার, গেম, এডিটর আর ভারী হিসাব — WebAssembly ডেস্কটপ-মানের কোড ওয়েবে আনে, এখানে মাত্র ৩৩৯ বাইটের মডিউলে।">Image filters, games, editors and heavy maths — WebAssembly brings desktop-class code to the web, in a 339-byte module here.</p>
      </article>

      
      <article className="studio-card reveal" id="demo-voice">
        <span className="demo-badge">AI Voice Assistant</span>
        <h3 data-en="Talk to the Portfolio" data-bn="পোর্টফলিওর সঙ্গে কথা বলুন">Talk to the Portfolio</h3>
        <p className="sub2" data-en="Tap the microphone and ask about services, price or timing — in English or Bengali. It listens, answers, and speaks back." data-bn="মাইক্রোফোনে ট্যাপ করে সার্ভিস, দাম বা সময় নিয়ে জিজ্ঞেস করুন — ইংরেজি বা বাংলায়। এটি শুনবে, উত্তর দেবে, বলেও শোনাবে।">Tap the microphone and ask about services, price or timing — in English or Bengali. It listens, answers, and speaks back.</p>
        <div className="voice-stage" id="voiceStage">
          <button type="button" className="mic-btn" id="micBtn" aria-label="Start voice assistant" aria-pressed="false">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="9" y="2.5" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" /></svg>
          </button>
          <div className="voice-wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
          <p id="voiceHint" style={{margin:"8px 0 0",color:"#bdcfe4",fontWeight:"600"} as import('react').CSSProperties} data-en="Tap and say: “What can you build?”" data-bn="ট্যাপ করে বলুন: “কী বানাতে পারেন?”">Tap and say: “What can you build?”</p>
          <div className="voice-log" id="voiceLog" aria-live="polite"></div>
        </div>
        <div className="ask-chips" id="voiceChips" style={{marginTop:"16px"} as import('react').CSSProperties}></div>
        <form className="inline-form" id="voiceForm">
          <input type="text" id="voiceInput" autoComplete="off" placeholder="Or type your question…" data-ph-en="Or type your question…" data-ph-bn="অথবা প্রশ্ন লিখুন…" aria-label="Ask the voice assistant" />
          <button type="submit" className="btn btn-primary btn-sm" data-en="Ask" data-bn="জিজ্ঞেস করুন">Ask</button>
        </form>
        <div className="demo-controls">
          <span className="status-pill" id="voiceStatus"><i></i><span>Voice…</span></span>
          <button type="button" id="voiceSpeakToggle" aria-pressed="true" data-en="Voice reply: on" data-bn="ভয়েস উত্তর: চালু">Voice reply: on</button>
        </div>
        <p className="demo-note" data-en="Answers come from this portfolio's real services, work and contact info. Speech uses your browser's built-in recognition and voice." data-bn="ডেমো উত্তর আগে থেকে লেখা; লাইভ সাইটে আসল AI মডেল যুক্ত হয়। কথা শোনা ও বলা আপনার ব্রাউজারের বিল্ট-ইন সুবিধা দিয়েই হয়।">Answers come from this portfolio's real services, work and contact info. Speech uses your browser's built-in recognition and voice.</p>
      </article>

      
      <article className="studio-card reveal" id="demo-webxr">
        <span className="demo-badge">WebXR · VR / AR</span>
        <h3 data-en="Step Into the Scene" data-bn="সিনের ভিতরে ঢুকুন">Step Into the Scene</h3>
        <p className="sub2" data-en="Drag to look around the orbit scene. On a VR headset or AR phone, the same page can open a real WebXR session." data-bn="টেনে অরবিট সিনের চারদিকে তাকান। VR হেডসেট বা AR ফোনে একই পেজ আসল WebXR সেশন খুলতে পারে।">Drag to look around the orbit scene. On a VR headset or AR phone, the same page can open a real WebXR session.</p>
        <div className="xr-stage" id="xrStage" role="img" aria-label="Draggable WebXR preview scene">
          <div className="xr-world" aria-hidden="true"></div>
          <div className="xr-planet" aria-hidden="true"></div>
          <span className="xr-hud">WebXR · drag to look</span>
        </div>
        <div className="demo-controls">
          <button type="button" id="xrEnter" data-en="Enter VR" data-bn="VR-এ ঢুকুন">Enter VR</button>
          <span className="status-pill" id="xrStatus"><i></i><span>WebXR…</span></span>
        </div>
        <p className="demo-note" data-en="Product try-ons, virtual showrooms and training scenes — straight from a link, no app install." data-bn="প্রোডাক্ট ট্রাই-অন, ভার্চুয়াল শোরুম আর ট্রেনিং সিন — সরাসরি লিংক থেকেই, অ্যাপ ইনস্টল ছাড়া।">Product try-ons, virtual showrooms and training scenes — straight from a link, no app install.</p>
      </article>

      
      <article className="studio-card reveal" id="demo-collab">
        <span className="demo-badge">Realtime Collaboration</span>
        <h3 data-en="Live Cursors, Shared Board" data-bn="লাইভ কার্সর, শেয়ার্ড বোর্ড">Live Cursors, Shared Board</h3>
        <p className="sub2" data-en="Move over the board — your cursor is live, teammates are working beside you, and a tap drops a pin everyone sees." data-bn="বোর্ডের ওপর ঘোরান — আপনার কার্সর লাইভ, টিমমেটরা পাশেই কাজ করছেন, আর ট্যাপ করলেই পিন পড়বে যা সবাই দেখবে।">Move over the board — your cursor is live, teammates are working beside you, and a tap drops a pin everyone sees.</p>
        <div className="collab-board" id="collabBoard" role="img" aria-label="Realtime collaboration board with live cursors">
          <span className="collab-note" style={{left:"6%",top:"10%"} as import('react').CSSProperties} data-en="Hero: space theme ✓" data-bn="হিরো: স্পেস থিম ✓">Hero: space theme ✓</span>
          <span className="collab-note mint" style={{right:"7%",bottom:"12%"} as import('react').CSSProperties} data-en="Launch checklist →" data-bn="লঞ্চ চেকলিস্ট →">Launch checklist →</span>
        </div>
        <div className="presence" aria-label="Who is online">
          <span><i style={{background:"#7ef0b2"} as import('react').CSSProperties}>You</i><b data-en="You" data-bn="আপনি">You</b></span>
          <span><i style={{background:"#fda4c8"} as import('react').CSSProperties}>D</i>Designer</span>
          <span><i style={{background:"#7dd3e8"} as import('react').CSSProperties}>AI</i>AI Agent</span>
          <span><i style={{background:"#ffc24d"} as import('react').CSSProperties}>C</i>Client</span>
        </div>
        <ul className="collab-feed" id="collabFeed" aria-live="polite"></ul>
        <p className="demo-note" data-en="Your cursor and pins work here now. For a client site, cursors sync for everyone over WebSockets — Socket.io, Pusher or Liveblocks." data-bn="এই প্রিভিউতে লোকালি সিমুলেট করা। লাইভ বিল্ডে WebSocket দিয়ে কার্সর সিঙ্ক হয় — Socket.io, Pusher বা Liveblocks।">Your cursor and pins work here now. For a client site, cursors sync for everyone over WebSockets — Socket.io, Pusher or Liveblocks.</p>
      </article>

      
      <article className="studio-card reveal" id="demo-ondevice">
        <span className="demo-badge">On-device AI</span>
        <h3 data-en="AI That Runs on Your Device" data-bn="আপনার ডিভাইসেই চলা AI">AI That Runs on Your Device</h3>
        <p className="sub2" data-en="Paste any text — summarising and language detection happen right here on your device. Nothing is uploaded, ever." data-bn="যেকোনো লেখা বসান — সারসংক্ষেপ আর ভাষা শনাক্তকরণ এখানেই আপনার ডিভাইসে হয়। কিছুই আপলোড হয় না, কখনোই।">Paste any text — summarising and language detection happen right here on your device. Nothing is uploaded, ever.</p>
        <div className="form-grid">
          <div>
            <label htmlFor="aiText" data-en="Your text" data-bn="আপনার লেখা">Your text</label>
            <textarea id="aiText">Isahak Ali is a web developer from Dinajpur, Bangladesh. He builds modern websites with AI models and agents, designing in Figma and Canva and building with React and Next.js. Every site is phone-first, fast, and available in English and Bengali with light and dark modes. Clients see a full preview before anything goes live, and the final site is checked on real phones. From travel sites and AI dashboards to guides and institution websites, the goal is always the same: a professional website that anyone can open, understand and share.</textarea>
          </div>
        </div>
        <div className="demo-controls">
          <button type="button" id="aiSummarize" data-en="Summarize" data-bn="সারসংক্ষেপ করুন">Summarize</button>
          <button type="button" id="aiDetect" data-en="Detect language" data-bn="ভাষা শনাক্ত করুন">Detect language</button>
          <button type="button" id="aiAsk" data-en="Ask on-device AI" data-bn="অন-ডিভাইস AI-কে জিজ্ঞেস করুন">Ask on-device AI</button>
          <span className="status-pill" id="aiStatus"><i></i><span>On-device AI…</span></span>
        </div>
        <div className="ai-output" id="aiOutput" aria-live="polite" data-en="Your result will appear here — processed locally, privately, instantly." data-bn="আপনার ফলাফল এখানে আসবে — লোকালি, গোপনে, সঙ্গে সঙ্গে প্রসেস করা।">Your result will appear here — processed locally, privately, instantly.</div>
        <p className="demo-note" data-en="Where the browser ships built-in AI (Chrome's LanguageModel / Summarizer), this uses it; elsewhere a local fallback runs the same job on-device." data-bn="ব্রাউজারে বিল্ট-ইন AI থাকলে (Chrome-এর LanguageModel / Summarizer) সেটাই ব্যবহৃত হয়; অন্যত্র লোকাল ফলব্যাক একই কাজ ডিভাইসেই করে।">Where the browser ships built-in AI (Chrome's LanguageModel / Summarizer), this uses it; elsewhere a local fallback runs the same job on-device.</p>
      </article>

      
      <article className="studio-card reveal" id="demo-spatial">
        <span className="demo-badge">Spatial Computing</span>
        <h3 data-en="Interfaces in Space" data-bn="স্পেসে ইন্টারফেস">Interfaces in Space</h3>
        <p className="sub2" data-en="Floating glass panels at real depths — drag to look around, or tilt your phone. The design language of Vision Pro and Quest, on the web." data-bn="আসল গভীরতায় ভাসমান গ্লাস প্যানেল — টেনে চারদিকে তাকান, অথবা ফোন কাত করুন। Vision Pro ও Quest-এর ডিজাইন ভাষা, ওয়েবেই।">Floating glass panels at real depths — drag to look around, or tilt your phone. The design language of Vision Pro and Quest, on the web.</p>
        <div className="spatial-stage" id="spatialStage" role="img" aria-label="Spatial computing preview with floating panels">
          <div className="spatial-scene" id="spatialScene">
            <div className="spatial-panel left"><b data-en="Projects" data-bn="প্রজেক্ট">Projects</b>
              <span data-en="Live sites, one glance away" data-bn="লাইভ সাইট, এক নজরেই">Live sites, one glance away</span></div>
            <div className="spatial-panel top">SPATIAL · 3D UI</div>
            <div className="spatial-panel main"><div className="orb" aria-hidden="true"></div>
              <b>Isahak Ali</b>
              <span data-en="Websites with AI — in your space" data-bn="AI দিয়ে ওয়েবসাইট — আপনার স্পেসে">Websites with AI — in your space</span></div>
            <div className="spatial-panel right"><b data-en="Start a project" data-bn="প্রজেক্ট শুরু করুন">Start a project</b>
              <span data-en="Pinch, tap, or just look" data-bn="পিঞ্চ, ট্যাপ, অথবা শুধু তাকান">Pinch, tap, or just look</span></div>
          </div>
        </div>
        <div className="demo-controls">
          <button type="button" id="spatialTilt" data-en="Use phone tilt" data-bn="ফোনের টিল্ট ব্যবহার করুন">Use phone tilt</button>
          <button type="button" id="spatialReset" data-en="Reset view" data-bn="ভিউ রিসেট করুন">Reset view</button>
          <span className="status-pill" id="spatialStatus"><i></i><span data-en="Drag to look around" data-bn="টেনে চারদিকে তাকান">Drag to look around</span></span>
        </div>
        <p className="demo-note" data-en="Depth, glass and gaze-ready targets — spatial design skills that carry straight into WebXR headsets." data-bn="গভীরতা, গ্লাস আর গেজ-প্রস্তুত টার্গেট — স্পেশাল ডিজাইন দক্ষতা যা সরাসরি WebXR হেডসেটে কাজে লাগে।">Depth, glass and gaze-ready targets — spatial design skills that carry straight into WebXR headsets.</p>
      </article>

      
      <article className="studio-card reveal" id="demo-haptics">
        <span className="demo-badge">Haptic Feedback</span>
        <h3 data-en="Feel the Interface" data-bn="ইন্টারফেস অনুভব করুন">Feel the Interface</h3>
        <p className="sub2" data-en="Tap a pattern on your phone — the Vibration API turns taps, successes and alerts into touch you can feel." data-bn="ফোনে একটি প্যাটার্নে ট্যাপ করুন — Vibration API ট্যাপ, সাফল্য আর অ্যালার্টকে অনুভবযোগ্য স্পর্শে বদলে দেয়।">Tap a pattern on your phone — the Vibration API turns taps, successes and alerts into touch you can feel.</p>
        <div className="haptic-grid">
          <button type="button" data-haptic="tap"><span data-en="Light tap" data-bn="হালকা ট্যাপ">Light tap</span><small>12ms</small></button>
          <button type="button" data-haptic="success"><span data-en="Success" data-bn="সাফল্য">Success</span><small>40 · 60 · 40</small></button>
          <button type="button" data-haptic="heartbeat"><span data-en="Heartbeat" data-bn="হৃৎস্পন্দন">Heartbeat</span><small>90 · 90 · 90</small></button>
          <button type="button" data-haptic="alert"><span data-en="Alert" data-bn="অ্যালার্ট">Alert</span><small>180 · 80 · 180</small></button>
        </div>
        <div className="demo-controls">
          <span className="status-pill" id="hapticStatus"><i></i><span>Haptics…</span></span>
          <button type="button" id="hapticToggle" aria-pressed="true" data-en="Site haptics: on" data-bn="সাইট হ্যাপটিক্স: চালু">Site haptics: on</button>
        </div>
        <p className="demo-note" data-en="With site haptics on, the roaming dots and demo buttons answer with a tiny buzz. iPhones do not expose web vibration — everything still works silently there." data-bn="সাইট হ্যাপটিক্স চালু থাকলে ঘুরে-বেড়ানো ডট আর ডেমো বাটন ছোট্ট কম্পনে সাড়া দেয়। iPhone ওয়েবে কম্পন দেয় না — সেখানে সব নীরবেই চলে।">With site haptics on, the roaming dots and demo buttons answer with a tiny buzz. iPhones do not expose web vibration — everything still works silently there.</p>
      </article>

      
      <article className="studio-card reveal" id="demo-gestures">
        <span className="demo-badge">Gesture Control</span>
        <h3 data-en="Swipe, Pinch, Circle" data-bn="সোয়াইপ, পিঞ্চ, বৃত্ত">Swipe, Pinch, Circle</h3>
        <p className="sub2" data-en="Draw on the pad with finger or mouse. It recognises swipes, circles, taps, long-press and two-finger pinch — and moves the planet." data-bn="আঙুল বা মাউস দিয়ে প্যাডে আঁকুন। এটি সোয়াইপ, বৃত্ত, ট্যাপ, লং-প্রেস আর দুই আঙুলের পিঞ্চ চিনে — গ্রহটিকে নাড়ায়।">Draw on the pad with finger or mouse. It recognises swipes, circles, taps, long-press and two-finger pinch — and moves the planet.</p>
        <div className="gesture-pad" id="gesturePad" role="img" aria-label="Gesture control pad — draw a gesture">
          <canvas id="gestureCanvas" aria-hidden="true"></canvas>
          <div className="gesture-orb" id="gestureOrb" aria-hidden="true"></div>
          <p className="gesture-readout" id="gestureReadout">Swipe · circle · pinch · long-press</p>
        </div>
        <div className="demo-controls">
          <button type="button" id="gestureReset" data-en="Reset planet" data-bn="গ্রহ রিসেট করুন">Reset planet</button>
          <span className="status-pill ok" id="gestureStatus"><i></i><span data-en="Gesture ready" data-bn="জেসচার প্রস্তুত">Gesture ready</span></span>
        </div>
        <p className="demo-note" data-en="Galleries, maps, games and accessibility controls all start with gestures like these — recognised locally, instantly." data-bn="গ্যালারি, ম্যাপ, গেম আর অ্যাক্সেসিবিলিটি কন্ট্রোল — সবই এমন জেসচার দিয়ে শুরু, লোকালি সঙ্গে সঙ্গে শনাক্ত।">Galleries, maps, games and accessibility controls all start with gestures like these — recognised locally, instantly.</p>
      </article>

      
      <article className="studio-card reveal" id="demo-guestbook">
        <span className="demo-badge">Live Guestbook</span>
        <h3 data-en="Sign the Guestbook" data-bn="গেস্টবুকে সই করুন">Sign the Guestbook</h3>
        <p className="sub2" data-en="Leave a note — it appears instantly at the top, like a realtime guestbook. Try it now." data-bn="একটি নোট লিখুন — রিয়েলটাইম গেস্টবুকের মতো সঙ্গে সঙ্গে সবার ওপরে আসবে। এখনই চেষ্টা করুন।">Leave a note — it appears instantly at the top, like a realtime guestbook. Try it now.</p>
        <form className="form-grid" id="guestForm" noValidate>
          <div>
            <label htmlFor="guestName" data-en="Your name" data-bn="আপনার নাম">Your name</label>
            <input type="text" id="guestName" autoComplete="name" maxLength={40} placeholder="Your name" data-ph-en="Your name" data-ph-bn="আপনার নাম" />
            <span className="err" id="guestNameErr" data-en="Please tell me your name." data-bn="আপনার নাম জানান।">Please tell me your name.</span>
          </div>
          <div>
            <label htmlFor="guestMsg" data-en="Your message" data-bn="আপনার মেসেজ">Your message</label>
            <textarea id="guestMsg" maxLength={240} placeholder="Loved the roaming menu dots!" data-ph-en="Loved the roaming menu dots!" data-ph-bn="ঘুরে-বেড়ানো মেনু ডট দারুণ লেগেছে!"></textarea>
            <span className="err" id="guestMsgErr" data-en="Write a short message." data-bn="ছোট্ট একটি মেসেজ লিখুন।">Write a short message.</span>
          </div>
          <button type="submit" className="btn btn-primary" data-en="Sign guestbook" data-bn="গেস্টবুকে সই করুন">Sign guestbook</button>
        </form>
        <div className="guest-list" id="guestList" aria-live="polite"></div>
        <p className="demo-note" data-en="Your note is saved on this device and stays after refresh. Send it to me on WhatsApp too if you want it featured." data-bn="ডেমো এন্ট্রি শুধু এই ভিজিটেই থাকে। লাইভ গেস্টবুক ডাটাবেসে সেভ হয় আর নতুন নোট রিয়েলটাইমে সব ভিজিটরের কাছে পৌঁছায়।">Your note is saved on this device and stays after refresh. Send it to me on WhatsApp too if you want it featured.</p>
      </article>

      
      <article className="studio-card reveal">
        <span className="demo-badge" data-en="Working feature" data-bn="ডেমো ইন্টারফেস">Working feature</span>
        <h3 data-en="AI Assistant" data-bn="AI অ্যাসিস্ট্যান্ট">AI Assistant</h3>
        <p className="sub2" data-en="A chatbot like this can answer your visitors day and night. Try a question:" data-bn="এমন চ্যাটবট দিনরাত আপনার ভিজিটরদের উত্তর দিতে পারে। একটা প্রশ্ন করে দেখুন:">A chatbot like this can answer your visitors day and night. Try a question:</p>
        <div className="chat-log" id="chatLog" aria-live="polite"></div>
        <div className="ask-chips" id="askChips"></div>
        <form className="inline-form" id="chatForm">
          <input type="text" id="chatInput" autoComplete="off" placeholder="Ask about services, price, time…" data-ph-en="Ask about services, price, time…" data-ph-bn="সার্ভিস, দাম, সময় নিয়ে জিজ্ঞেস করুন…" aria-label="Ask the portfolio assistant" />
          <button type="submit" className="btn btn-primary btn-sm" data-en="Send" data-bn="পাঠান">Send</button>
        </form>
        <p className="demo-note" data-en="Ask about services, work, price or timing — answers use this portfolio's real information." data-bn="শুধু প্রিভিউ — এখানকার উত্তর আগে থেকে লেখা উদাহরণ। লাইভ সাইটে OpenAI API-র মতো আসল AI মডেল যুক্ত হয়।">Ask about services, work, price or timing — answers use this portfolio's real information.</p>
      </article>

      
      <article className="studio-card reveal">
        <span className="demo-badge" data-en="Working feature" data-bn="ডেমো ইন্টারফেস">Working feature</span>
        <h3 data-en="Login & Accounts" data-bn="লগইন ও অ্যাকাউন্ট">Login &amp; Accounts</h3>
        <p className="sub2" data-en="Member areas, dashboards and protected pages — with email, Google or GitHub sign-in." data-bn="মেম্বার এরিয়া, ড্যাশবোর্ড আর সুরক্ষিত পেজ — ইমেইল, Google বা GitHub সাইন-ইনসহ।">Member areas, dashboards and protected pages — with email, Google or GitHub sign-in.</p>
        <form className="form-grid" id="authForm" noValidate>
          <div>
            <label htmlFor="authEmail" data-en="Email" data-bn="ইমেইল">Email</label>
            <input type="email" id="authEmail" autoComplete="email" placeholder="you@example.com" />
            <span className="err" id="authEmailErr" data-en="Please enter a valid email address." data-bn="সঠিক ইমেইল ঠিকানা দিন।">Please enter a valid email address.</span>
          </div>
          <div>
            <label htmlFor="authPass" data-en="Password" data-bn="পাসওয়ার্ড">Password</label>
            <input type="password" id="authPass" autoComplete="current-password" placeholder="••••••••" />
            <span className="err" id="authPassErr" data-en="Password needs at least 6 characters." data-bn="পাসওয়ার্ডে কমপক্ষে ৬টি অক্ষর লাগবে।">Password needs at least 6 characters.</span>
          </div>
          <button type="submit" className="btn btn-primary" data-en="Sign in" data-bn="সাইন ইন করুন">Sign in</button>
        </form>
        <div className="or-row"><span data-en="or continue with" data-bn="অথবা এগিয়ে যান">or continue with</span></div>
        <div className="social-auth">
          <button type="button" className="auth-social"><svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.9-.1-1.5-.3-2.2H12v4.3h6.5c-.1 1.1-.8 2.7-2.4 3.8l3.7 2.9c2.2-2.1 3.7-5.1 3.7-8.8Z" /><path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.7-2.9c-1 .7-2.4 1.2-4.2 1.2-3.2 0-5.9-2.1-6.8-5L1.3 17.3C3.3 21.3 7.3 24 12 24Z" /><path fill="#FBBC05" d="M5.2 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.7.4-2.4L1.3 6.7C.5 8.3 0 10.1 0 12s.5 3.7 1.3 5.3l3.9-2.9Z" /><path fill="#EA4335" d="M12 4.7c1.8 0 3 .8 3.7 1.4l3.3-3.2C17.9 1.1 15.2 0 12 0 7.3 0 3.3 2.7 1.3 6.7l3.9 2.9c.9-2.8 3.6-4.9 6.8-4.9Z" /></svg><span data-en="Google Login" data-bn="Google লগইন">Google Login</span></button>
          <button type="button" className="auth-social"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg><span data-en="GitHub Login" data-bn="GitHub লগইন">GitHub Login</span></button>
        </div>
        <div className="form-ok" id="authOk" role="status"></div>
        <p className="demo-note" data-en="No password is collected here. Request client access and I will set up secure sign-in for your project with Auth.js, Clerk or Supabase Auth." data-bn="শুধু প্রিভিউ — কিছুই সেভ বা পাঠানো হয় না। লাইভ সাইটে Auth.js, Clerk বা Supabase Auth-এর মতো নিরাপদ অথ ব্যবহার হয়।">No password is collected here. Request client access and I will set up secure sign-in for your project with Auth.js, Clerk or Supabase Auth.</p>
      </article>

      
      <article className="studio-card reveal">
        <span className="demo-badge" data-en="Preview" data-bn="প্রিভিউ">Preview</span>
        <h3 data-en="CMS & Admin Panel" data-bn="CMS ও অ্যাডমিন প্যানেল">CMS &amp; Admin Panel</h3>
        <p className="sub2" data-en="Update pages, projects and posts yourself — no code, from your phone." data-bn="পেজ, প্রজেক্ট আর পোস্ট নিজেই আপডেট করুন — কোড ছাড়া, ফোন থেকেই।">Update pages, projects and posts yourself — no code, from your phone.</p>
        <div className="cms-mock" aria-hidden="true">
          <div className="cms-top"><i></i><i></i><i></i><b data-en="Admin Dashboard" data-bn="অ্যাডমিন ড্যাশবোর্ড">Admin Dashboard</b></div>
          <div className="cms-body">
            <div className="cms-side">
              <span className="on" data-en="Overview" data-bn="ওভারভিউ">Overview</span>
              <span data-en="Pages" data-bn="পেজ">Pages</span>
              <span data-en="Projects" data-bn="প্রজেক্ট">Projects</span>
              <span data-en="Posts" data-bn="পোস্ট">Posts</span>
              <span data-en="Messages" data-bn="মেসেজ">Messages</span>
              <span data-en="Settings" data-bn="সেটিংস">Settings</span>
            </div>
            <div className="cms-main">
              <div className="cms-row"><span data-en="Homepage" data-bn="হোমপেজ">Homepage</span><span className="pill" data-en="Published" data-bn="প্রকাশিত">Published</span></div>
              <div className="cms-row"><span data-en="New project" data-bn="নতুন প্রজেক্ট">New project</span><span className="pill" data-en="Published" data-bn="প্রকাশিত">Published</span></div>
              <div className="cms-row"><span data-en="Next article" data-bn="পরের আর্টিকেল">Next article</span><span className="pill draft" data-en="Draft" data-bn="খসড়া">Draft</span></div>
            </div>
          </div>
        </div>
        <p className="demo-note" data-en="Built with tools such as Sanity, Strapi, Payload CMS or WordPress Headless — chosen to fit your content." data-bn="Sanity, Strapi, Payload CMS বা WordPress Headless-এর মতো টুলে বানানো — আপনার কনটেন্ট অনুযায়ী বেছে নেওয়া।">Built with tools such as Sanity, Strapi, Payload CMS or WordPress Headless — chosen to fit your content.</p>
      </article>

      
      <article className="studio-card reveal">
        <span className="demo-badge" data-en="Services" data-bn="সার্ভিস">Services</span>
        <h3 data-en="Booking & Payment" data-bn="বুকিং ও পেমেন্ট">Booking &amp; Payment</h3>
        <p className="sub2" data-en="Let clients book time and pay online — set up for your business, local and international." data-bn="ক্লায়েন্টদের সময় বুক আর অনলাইনে পেমেন্ট করতে দিন — আপনার ব্যবসার জন্য সেটআপ, দেশি ও আন্তর্জাতিক।">Let clients book time and pay online — set up for your business, local and international.</p>
        <div className="svc-row">
          <span className="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2.5" /><path d="M3 10h18M8 3v4M16 3v4" /></svg></span>
          <div>
            <b data-en="Book a project call" data-bn="প্রজেক্ট কল বুক করুন">Book a project call</b>
            <p data-en="Pick a time that suits you — Calendly or Cal.com style booking, or simply message me." data-bn="আপনার সুবিধামতো সময় বেছে নিন — Calendly বা Cal.com ধাঁচের বুকিং, অথবা সরাসরি মেসেজ করুন।">Pick a time that suits you — Calendly or Cal.com style booking, or simply message me.</p>
            <p style={{marginTop:"12px"} as import('react').CSSProperties}><a className="btn btn-primary btn-sm" href="https://wa.me/8801328613789?text=Hello%20Isahak%2C%20I%20want%20to%20book%20a%20project%20call." target="_blank" rel="noopener" data-en="Book on WhatsApp" data-bn="WhatsApp-এ বুক করুন">Book on WhatsApp</a></p>
          </div>
        </div>
        <div className="svc-row">
          <span className="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="2.5" /><path d="M2.5 10h19" /></svg></span>
          <div>
            <b data-en="Pay for a project" data-bn="প্রজেক্টের পেমেন্ট">Pay for a project</b>
            <p data-en="Payment options I can set up for client projects:" data-bn="ক্লায়েন্ট প্রজেক্টে যেসব পেমেন্ট অপশন সেটআপ করতে পারি:">Payment options I can set up for client projects:</p>
            <div className="pay-tags"><span>Stripe</span><span>PayPal</span><span>bKash</span><span>Nagad</span><span>SSLCommerz</span><span>Razorpay</span></div>
          </div>
        </div>
        <p className="demo-note" data-en="No checkout on this page — payment for your project is arranged personally after we agree the work." data-bn="এই পেজে কোনো চেকআউট নেই — কাজ ঠিক হওয়ার পর প্রজেক্টের পেমেন্ট ব্যক্তিগতভাবে ব্যবস্থা করা হয়।">No checkout on this page — payment for your project is arranged personally after we agree the work.</p>
      </article>

      
      <article className="studio-card reveal">
        <span className="demo-badge" data-en="Location" data-bn="অবস্থান">Location</span>
        <h3 data-en="Based in Dinajpur" data-bn="দিনাজপুর থেকে">Based in Dinajpur</h3>
        <p className="sub2" data-en="Working from northern Bangladesh, building for clients everywhere." data-bn="উত্তরবঙ্গ থেকে কাজ করছি, সব জায়গার ক্লায়েন্টের জন্য বানাচ্ছি।">Working from northern Bangladesh, building for clients everywhere.</p>
        <div className="map-card" role="img" aria-label="Stylised map showing Dinajpur, Bangladesh">
          <svg viewBox="0 0 560 300" aria-hidden="true">
            <rect width="560" height="300" fill="var(--bg-soft)" />
            <path d="M-20 240 C120 200 180 260 300 215 C420 170 470 220 580 180 L580 320 L-20 320 Z" fill="var(--accent-soft)" />
            <path d="M60 -20 C110 80 70 160 140 320" fill="none" stroke="#7dd3e8" strokeWidth="16" strokeLinecap="round" opacity=".65" />
            <path d="M430 -20 C400 90 470 180 440 320" fill="none" stroke="#7dd3e8" strokeWidth="11" strokeLinecap="round" opacity=".5" />
            <g stroke="var(--line-strong)" strokeWidth="7" strokeLinecap="round">
              <path d="M-20 90 L580 60" /><path d="M-20 170 L580 150" />
              <path d="M180 -20 L230 320" /><path d="M350 -20 L330 320" />
            </g>
            <g stroke="var(--surface)" strokeWidth="2" strokeDasharray="10 9" strokeLinecap="round">
              <path d="M-20 90 L580 60" /><path d="M-20 170 L580 150" />
              <path d="M180 -20 L230 320" /><path d="M350 -20 L330 320" />
            </g>
            <circle cx="280" cy="132" r="34" fill="var(--accent)" opacity=".18" />
            <circle cx="280" cy="132" r="17" fill="var(--accent)" opacity=".3" />
            <path d="M280 104c-13 0-22 9-22 21 0 15 22 35 22 35s22-20 22-35c0-12-9-21-22-21Z" fill="var(--accent)" />
            <circle cx="280" cy="125" r="8" fill="#fff" />
          </svg>
          <span className="map-pin-label" data-en="Dinajpur, Bangladesh" data-bn="দিনাজপুর, বাংলাদেশ">Dinajpur, Bangladesh</span>
        </div>
        <div className="map-meta">
          <div><span data-en="Base" data-bn="ঘাঁটি">Base</span><b data-en="Dinajpur, Bangladesh" data-bn="দিনাজপুর, বাংলাদেশ">Dinajpur, Bangladesh</b></div>
          <div><span data-en="Working" data-bn="কাজের ধরন">Working</span><b data-en="Remote, worldwide" data-bn="রিমোট, সারা বিশ্বে">Remote, worldwide</b></div>
          <div><span data-en="Time zone" data-bn="সময় অঞ্চল">Time zone</span><b>Asia/Dhaka (GMT+6)</b></div>
        </div>
      </article>

      
      <article className="studio-card reveal">
        <span className="demo-badge" data-en="Newsletter" data-bn="নিউজলেটার">Newsletter</span>
        <h3 data-en="New sites & AI notes" data-bn="নতুন সাইট ও AI নোট">New sites &amp; AI notes</h3>
        <p className="sub2" data-en="Occasional updates when I launch a new website or find an AI tool worth your time. No spam." data-bn="নতুন ওয়েবসাইট লঞ্চ করলে বা কাজের AI টুল পেলে মাঝে মাঝে আপডেট। কোনো স্প্যাম নয়।">Occasional updates when I launch a new website or find an AI tool worth your time. No spam.</p>
        <form id="newsForm" noValidate>
          <div className="inline-form">
            <input type="email" id="newsEmail" autoComplete="email" placeholder="Your email address" data-ph-en="Your email address" data-ph-bn="আপনার ইমেইল ঠিকানা" aria-label="Email for newsletter" />
            <button type="submit" className="btn btn-primary" data-en="Subscribe" data-bn="সাবস্ক্রাইব করুন">Subscribe</button>
          </div>
          <span className="err" id="newsErr" data-en="Please enter a valid email address." data-bn="সঠিক ইমেইল ঠিকানা দিন।">Please enter a valid email address.</span>
        </form>
        <div className="form-ok" id="newsOk" role="status"></div>
        <p className="demo-note" data-en="Subscribing opens your email app with a ready message — just press send. A live site can connect Mailchimp, ConvertKit or Beehiiv." data-bn="সাবস্ক্রাইব করলে তৈরি মেসেজসহ আপনার ইমেইল অ্যাপ খুলবে — শুধু সেন্ড চাপুন। লাইভ সাইটে Mailchimp, ConvertKit বা Beehiiv যুক্ত করা যায়।">Subscribing opens your email app with a ready message — just press send. A live site can connect Mailchimp, ConvertKit or Beehiiv.</p>
      </article>
    </div>
  </div>
</section>


<section id="process">
  <div className="wrap">
    <div className="sec-head reveal">
      <div>
        <p className="kicker" data-en="Process" data-bn="প্রসেস">Process</p>
        <h2 data-en="From idea to live link" data-bn="আইডিয়া থেকে লাইভ লিংক">From idea to live link</h2>
      </div>
      <p data-en="A clear, professional process — you see the full preview before anything goes live." data-bn="পরিষ্কার, পেশাদার প্রসেস — লাইভ হওয়ার আগে পুরো প্রিভিউ দেখতে পাবেন।">A clear, professional process — you see the full preview before anything goes live.</p>
    </div>

    <div className="steps">
      <article className="step reveal">
        <span className="no">1</span>
        <h3 data-en="Discover" data-bn="বোঝা">Discover</h3>
        <p data-en="We talk through your goal, audience and content — what the site must do, and for whom." data-bn="আপনার লক্ষ্য, দর্শক আর কনটেন্ট নিয়ে কথা বলি — সাইটকে কী করতে হবে, কার জন্য।">We talk through your goal, audience and content — what the site must do, and for whom.</p>
      </article>
      <article className="step reveal">
        <span className="no">2</span>
        <h3 data-en="Design" data-bn="ডিজাইন">Design</h3>
        <p data-en="Layout, colour and type planned in Figma and Canva — premium, modern and clear on a phone first." data-bn="Figma ও Canva-তে লেআউট, রঙ ও টাইপের পরিকল্পনা — প্রিমিয়াম, আধুনিক আর আগে ফোনে পরিষ্কার।">Layout, colour and type planned in Figma and Canva — premium, modern and clear on a phone first.</p>
      </article>
      <article className="step reveal">
        <span className="no">3</span>
        <h3 data-en="Build" data-bn="বিল্ড">Build</h3>
        <p data-en="React, Next.js and modern AI agents turn the design into a fast, working website — light and dark modes included." data-bn="React, Next.js আর আধুনিক AI এজেন্ট ডিজাইনকে দ্রুত, কার্যকর ওয়েবসাইটে রূপ দেয় — লাইট ও ডার্ক মোডসহ।">React, Next.js and modern AI agents turn the design into a fast, working website — light and dark modes included.</p>
      </article>
      <article className="step reveal">
        <span className="no">4</span>
        <h3 data-en="Launch" data-bn="লাইভ">Launch</h3>
        <p data-en="You approve the full preview, I check it on real phones, then publish — a real link anyone can open and share." data-bn="আপনি পুরো প্রিভিউ অনুমোদন করেন, আমি আসল ফোনে যাচাই করি, তারপর প্রকাশ — এমন লিংক, যা যে কেউ খুলতে ও শেয়ার করতে পারে।">You approve the full preview, I check it on real phones, then publish — a real link anyone can open and share.</p>
      </article>
    </div>
  </div>
</section>


<section id="faq" style={{paddingTop:"0"} as import('react').CSSProperties}>
  <div className="wrap">
    <div className="sec-head reveal">
      <div>
        <p className="kicker" data-en="FAQ" data-bn="সাধারণ প্রশ্ন">FAQ</p>
        <h2 data-en="Common questions" data-bn="সাধারণ প্রশ্ন">Common questions</h2>
      </div>
    </div>
    <div className="faq-list">
      <details className="reveal">
        <summary><span data-en="What kind of websites do you build?" data-bn="কী ধরনের ওয়েবসাইট বানান?">What kind of websites do you build?</span><span className="plus" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg></span></summary>
        <div className="ans" data-en="Business and institution websites, AI-powered sites and dashboards, travel and content sites, step-by-step guides, and redesigns of existing sites. If it lives on the web and must look professional on a phone, I can build it." data-bn="ব্যবসা ও প্রতিষ্ঠানের ওয়েবসাইট, AI-চালিত সাইট ও ড্যাশবোর্ড, ট্রাভেল ও কনটেন্ট সাইট, ধাপে ধাপে গাইড, আর বিদ্যমান সাইটের রিডিজাইন। ওয়েবে থাকে আর ফোনে পেশাদার দেখাতে হয় — এমন সবই বানাতে পারি।">Business and institution websites, AI-powered sites and dashboards, travel and content sites, step-by-step guides, and redesigns of existing sites. If it lives on the web and must look professional on a phone, I can build it.</div>
      </details>
      <details className="reveal">
        <summary><span data-en="Will my site work well on phones?" data-bn="আমার সাইট ফোনে ভালো চলবে তো?">Will my site work well on phones?</span><span className="plus" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg></span></summary>
        <div className="ans" data-en="Yes — phone-first is how I design. The mobile layout, navbar and buttons are planned first, then checked on real phones before launch, in both light and night modes." data-bn="হ্যাঁ — ফোন-ফার্স্টই আমার ডিজাইনের নিয়ম। মোবাইল লেআউট, নেভবার আর বাটন আগে পরিকল্পনা করি, তারপর লাইভের আগে আসল ফোনে যাচাই করি, লাইট ও নাইট দুই মোডেই।">Yes — phone-first is how I design. The mobile layout, navbar and buttons are planned first, then checked on real phones before launch, in both light and night modes.</div>
      </details>
      <details className="reveal">
        <summary><span data-en="Can the site be in Bengali and English?" data-bn="সাইট বাংলা ও ইংরেজি দুই ভাষাতেই হবে?">Can the site be in Bengali and English?</span><span className="plus" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg></span></summary>
        <div className="ans" data-en="Yes. English opens first for a professional first impression, with full Bengali one tap away through a clear language toggle — just like this page." data-bn="হ্যাঁ। পেশাদার প্রথম ধারণার জন্য ইংরেজি আগে খোলে, আর পরিষ্কার ভাষা টগলে এক ট্যাপেই পুরো বাংলা — ঠিক এই পেজের মতো।">Yes. English opens first for a professional first impression, with full Bengali one tap away through a clear language toggle — just like this page.</div>
      </details>
      <details className="reveal">
        <summary><span data-en="How do we start a project?" data-bn="প্রজেক্ট কীভাবে শুরু করব?">How do we start a project?</span><span className="plus" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg></span></summary>
        <div className="ans" data-en="Message me on WhatsApp or email with what you want to build. I will show you a full preview first — nothing goes live until you approve it." data-bn="কী বানাতে চান, WhatsApp বা ইমেইলে জানান। আগে পুরো প্রিভিউ দেখাব — আপনার অনুমোদন ছাড়া কিছুই লাইভ হবে না।">Message me on WhatsApp or email with what you want to build. I will show you a full preview first — nothing goes live until you approve it.</div>
      </details>
    </div>
  </div>
</section>


<section id="contact" className="contact">
  <div className="wrap">
    <div className="contact-panel reveal">
      <p className="kicker" data-en="Contact" data-bn="যোগাযোগ">Contact</p>
      <h2 className="big-talk" data-en="Have a project<br>in <span class='y'>mind?</span>" data-bn="প্রজেক্ট নিয়ে<br><span class='y'>ভাবছেন?</span>">Have a project<br />in <span className="y">mind?</span></h2>
      <p className="sub" data-en="Tell me what you want to build — a website for your business, school, madrasa or idea. I reply personally, in English or Bengali, and show a full preview before anything goes live." data-bn="কী বানাতে চান বলুন — আপনার ব্যবসা, স্কুল, মাদরাসা বা আইডিয়ার জন্য ওয়েবসাইট। আমি নিজে উত্তর দিই, ইংরেজি বা বাংলায়, আর লাইভ হওয়ার আগে পুরো প্রিভিউ দেখাই।">Tell me what you want to build — a website for your business, school, madrasa or idea. I reply personally, in English or Bengali, and show a full preview before anything goes live.</p>

      <div className="mail-row">
        <a className="mail-link" href="mailto:mdisahakali354@gmail.com">mdisahakali354@gmail.com</a>
        <button type="button" className="copy-btn" id="copyMail" data-en="Copy email" data-bn="ইমেইল কপি করুন">Copy email</button>
      </div>

      <div className="contact-actions">
        <a className="btn btn-white" href="https://wa.me/8801328613789?text=Hello%20Isahak%2C%20I%20want%20to%20build%20a%20website." target="_blank" rel="noopener">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3Z" /></svg>
          <span data-en="Chat on WhatsApp" data-bn="WhatsApp-এ চ্যাট করুন">Chat on WhatsApp</span></a>
        <a className="btn btn-outline-w" href="mailto:mdisahakali354@gmail.com?subject=Website%20project&body=Hello%20Isahak%2C%0A%0AI%20want%20to%20build%20a%20website.%0A%0A" data-en="Email me" data-bn="ইমেইল করুন">Email me</a>
      </div>


      <div className="contact-form">
        <h3 data-en="Start your project" data-bn="আপনার প্রজেক্ট শুরু করুন">Start your project</h3>
        <p className="sub2" data-en="Fill this in and send it straight to my WhatsApp or email — no account needed." data-bn="এটি পূরণ করে সরাসরি আমার WhatsApp বা ইমেইলে পাঠান — অ্যাকাউন্ট লাগবে না।">Fill this in and send it straight to my WhatsApp or email — no account needed.</p>
        <form id="contactForm" noValidate>
          <div className="cf-grid">
            <div>
              <label htmlFor="cfName" data-en="Your name" data-bn="আপনার নাম">Your name</label>
              <input type="text" id="cfName" autoComplete="name" placeholder="Your name" data-ph-en="Your name" data-ph-bn="আপনার নাম" />
              <span className="err" id="cfNameErr" data-en="Please tell me your name." data-bn="আপনার নাম জানান।">Please tell me your name.</span>
            </div>
            <div>
              <label htmlFor="cfEmail" data-en="Your email" data-bn="আপনার ইমেইল">Your email</label>
              <input type="email" id="cfEmail" autoComplete="email" placeholder="you@example.com" />
              <span className="err" id="cfEmailErr" data-en="Please enter a valid email address." data-bn="সঠিক ইমেইল ঠিকানা দিন।">Please enter a valid email address.</span>
            </div>
            <div className="cf-wide">
              <label htmlFor="cfType" data-en="What do you want to build?" data-bn="কী বানাতে চান?">What do you want to build?</label>
              <select id="cfType">
                <option data-en="Business / institution website" data-bn="ব্যবসা / প্রতিষ্ঠানের ওয়েবসাইট">Business / institution website</option>
                <option data-en="AI-powered site or dashboard" data-bn="AI-চালিত সাইট বা ড্যাশবোর্ড">AI-powered site or dashboard</option>
                <option data-en="Guide, stories or content site" data-bn="গাইড, গল্প বা কনটেন্ট সাইট">Guide, stories or content site</option>
                <option data-en="Redesign of my existing site" data-bn="বিদ্যমান সাইটের রিডিজাইন">Redesign of my existing site</option>
                <option data-en="Something else" data-bn="অন্য কিছু">Something else</option>
              </select>
            </div>
            <div className="cf-wide">
              <label htmlFor="cfMsg" data-en="Tell me about it" data-bn="বিস্তারিত বলুন">Tell me about it</label>
              <textarea id="cfMsg" placeholder="What should the website do, and who is it for?" data-ph-en="What should the website do, and who is it for?" data-ph-bn="ওয়েবসাইটটি কী করবে, আর কার জন্য?"></textarea>
              <span className="err" id="cfMsgErr" data-en="A short message helps me reply well." data-bn="ছোট্ট একটা মেসেজ ভালো উত্তর দিতে সাহায্য করে।">A short message helps me reply well.</span>
            </div>
          </div>
          <div className="cf-actions">
            <button type="submit" className="btn btn-white" data-en="Send via WhatsApp" data-bn="WhatsApp-এ পাঠান">Send via WhatsApp</button>
            <button type="button" className="btn btn-outline-w" id="cfEmailBtn" data-en="Send via Email" data-bn="ইমেইলে পাঠান">Send via Email</button>
          </div>
          <div className="form-ok" id="cfOk" role="status"></div>
        </form>
      </div>

      <div className="socials">
        <a className="social" href="https://wa.me/8801328613789" target="_blank" rel="noopener">
          <span className="ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3Z" /></svg></span>
          <span><b>WhatsApp</b><span data-en="Chat with me directly" data-bn="সরাসরি চ্যাট করুন">Chat with me directly</span></span>
          <svg className="arr" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>
        <a className="social" href="https://github.com/isahakdev" target="_blank" rel="noopener">
          <span className="ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg></span>
          <span><b>GitHub</b><span>github.com/isahakdev</span></span>
          <svg className="arr" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>
        <a className="social" href="https://www.linkedin.com/in/md-isahak-ali" target="_blank" rel="noopener">
          <span className="ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6.1V21h-4v-5.5c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z" /></svg></span>
          <span><b>LinkedIn</b><span>linkedin.com/in/md-isahak-ali</span></span>
          <svg className="arr" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6m0 0H9m9 0v9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>
      </div>
    </div>
  </div>
</section>
</main>

<footer>
  <div className="wrap foot">
    <span className="brand-mini"><img loading="lazy" decoding="async" src="images/img-9fc17135b1.svg" alt="" width="32" height="32" />Isahak Ali</span>
    <nav aria-label="Footer">
      <a href="#about" data-en="About" data-bn="সম্পর্কে">About</a>
      <a href="#services" data-en="Services" data-bn="সার্ভিস">Services</a>
      <a href="#work" data-en="Work" data-bn="কাজ">Work</a>
      <a href="#skills" data-en="Skills" data-bn="দক্ষতা">Skills</a>
      <a href="#stack" data-en="Stack" data-bn="স্ট্যাক">Stack</a>
      <a href="#contact" data-en="Contact" data-bn="যোগাযোগ">Contact</a>
    </nav>
    <span>© <span id="year">2026</span> Isahak Ali · <span data-en="Building modern websites with AI" data-bn="AI দিয়ে আধুনিক ওয়েবসাইট বানাই">Building modern websites with AI</span></span>
  </div>
</footer>


<div className="roam-scrim" id="roamScrim" aria-hidden="true"></div>
<div className="roam-dock" id="roamDock">
  <nav className="roam-menu" id="roamMenu" aria-label="Main" inert>
    <p className="roam-head"><i aria-hidden="true"></i><span data-en="Explore the site" data-bn="সাইট ঘুরে দেখুন">Explore the site</span></p>
    <div className="roam-links">
      <a href="#about"><span data-en="About" data-bn="আমার সম্পর্কে">About</span><span className="arr" aria-hidden="true">→</span></a>
      <a href="#services"><span data-en="Services" data-bn="সার্ভিস">Services</span><span className="arr" aria-hidden="true">→</span></a>
      <a href="#work"><span data-en="Work" data-bn="কাজ">Work</span><span className="arr" aria-hidden="true">→</span></a>
      <a href="#skills"><span data-en="Skills" data-bn="দক্ষতা">Skills</span><span className="arr" aria-hidden="true">→</span></a>
      <a href="#stack"><span data-en="Technology Universe" data-bn="টেকনোলজি ইউনিভার্স">Technology Universe</span><span className="arr" aria-hidden="true">→</span></a>
      <a href="#studio"><span data-en="Studio Features" data-bn="স্টুডিও ও ডেমো">Studio Features</span><span className="arr" aria-hidden="true">→</span></a>
      <a href="#process"><span data-en="Process" data-bn="প্রসেস">Process</span><span className="arr" aria-hidden="true">→</span></a>
      <a href="#contact"><span data-en="Contact" data-bn="যোগাযোগ">Contact</span><span className="arr" aria-hidden="true">→</span></a>
    </div>
    <a className="btn btn-primary roam-cta" href="#contact" data-en="Start a project" data-bn="প্রজেক্ট শুরু করুন">Start a project</a>
    <p className="roam-hint" data-en="These dots roam the whole site — tap anytime for options, or drag them anywhere." data-bn="এই ডটগুলো পুরো সাইটে ঘুরে বেড়ায় — যেকোনো সময় চাপ দিলেই অপশন আসবে, টেনে যেকোনো জায়গায় সরাতেও পারবেন।">These dots roam the whole site — tap anytime for options, or drag them anywhere.</p>
  </nav>
  <button type="button" className="roam-btn" id="menuBtn" aria-label="Open options — menu" aria-expanded="false" aria-controls="roamMenu" aria-haspopup="true" title="Menu — tap for options, drag anywhere">
    <span className="roam-orbit" aria-hidden="true"><i></i></span>
    <span className="roam-dots" aria-hidden="true"><i></i><i></i><i></i></span>
  </button>
</div>

<button type="button" className="to-top" id="toTop" aria-label="Back to top">
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20V5m0 0-6 6m6-6 6 6" /></svg>
</button>

















</>);
}
