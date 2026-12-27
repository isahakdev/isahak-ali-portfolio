'use client';
import { useEffect, useState } from 'react';

type Post = {
  id: string;
  date: string;
  tagEn: string; tagBn: string;
  titleEn: string; titleBn: string;
  excerptEn: string; excerptBn: string;
  bodyEn: string[]; bodyBn: string[];
};

const POSTS: Post[] = [
  {
    id: 'phone-first',
    date: '2026-12-27',
    tagEn: 'Web Development', tagBn: 'ওয়েব ডেভেলপমেন্ট',
    titleEn: 'Why I build phone-first, every time',
    titleBn: 'কেন আমি সবসময় ফোন-ফার্স্ট বানাই',
    excerptEn: 'Most visitors open a website on a phone. If it is slow or cluttered there, the design does not matter.',
    excerptBn: 'বেশিরভাগ ভিজিটর ফোনে ওয়েবসাইট খোলেন। সেখানে স্লো বা এলোমেলো হলে ডিজাইন কোনো কাজে আসে না।',
    bodyEn: [
      'A website is judged in the first seconds on a phone screen: does it load fast, is the main message clear, can every button be tapped easily? That is why I design the phone layout first and let the desktop version grow from it, instead of shrinking a desktop page down.',
      'In practice that means compressed real photos, lazy-loaded sections, fewer font weights, and heavy effects that only load when you scroll to them. The portfolio you are reading does exactly that — 3D, particles and shaders stay asleep until they are near your screen.',
      'The result is a site that feels premium on a mid-range phone in Dinajpur and on a fast connection abroad — the same link, the same quality.',
    ],
    bodyBn: [
      'একটা ওয়েবসাইট বিচার হয় ফোনের স্ক্রিনে প্রথম কয়েক সেকেন্ডে: দ্রুত লোড হচ্ছে তো, মূল বার্তা পরিষ্কার তো, প্রতিটা বাটন সহজে চাপা যাচ্ছে তো? তাই আমি ফোনের লেআউট আগে ডিজাইন করি, ডেস্কটপ সংস্করণ সেখান থেকে বড় হয় — ডেস্কটপ পেজ ছোট করে ফোনে বসাই না।',
      'বাস্তবে এর মানে কমপ্রেস করা আসল ছবি, দেরিতে লোড হওয়া সেকশন, কম ফন্ট ওয়েট, আর ভারী ইফেক্ট শুধু সেখানে পৌঁছালেই লোড হওয়া। এই পোর্টফোলিওটাই ঠিক তাই করে — 3D, পার্টিকল আর শেডার আপনার স্ক্রিনের কাছে না আসা পর্যন্ত ঘুমিয়ে থাকে।',
      'ফলাফল হলো এমন সাইট যা দিনাজপুরের মাঝারি ফোনেও প্রিমিয়াম লাগে, বিদেশের দ্রুত কানেকশনেও — একই লিংক, একই মান।',
    ],
  },
  {
    id: 'ai-agents',
    date: '2026-12-26',
    tagEn: 'AI Agents', tagBn: 'AI এজেন্ট',
    titleEn: 'Building websites with AI models and agents',
    titleBn: 'AI মডেল ও এজেন্ট দিয়ে ওয়েবসাইট বানানো',
    excerptEn: 'I am newly working with AI — here is how models and agents fit into my design-to-launch process.',
    excerptBn: 'আমি নতুন AI নিয়ে কাজ করছি — ডিজাইন থেকে লাইভ পর্যন্ত প্রসেসে মডেল ও এজেন্ট কীভাবে মানিয়ে যায়, সেটাই এখানে।',
    bodyEn: [
      'Different AI models are good at different jobs: one researches the latest updates, another writes and checks code, another helps with design variations. I use them like a small team, but every site still goes through my own review — full preview first, then live.',
      'The honest rule I follow: content must be realistic and sourced, features must really work on a phone, and anything that is only a demo is labelled as a demo. AI speeds the work up; it does not replace checking it.',
      'That combination — AI speed with human checking — is how studio sites, stores and AI dashboards on this page were shipped live.',
    ],
    bodyBn: [
      'আলাদা AI মডেল আলাদা কাজে ভালো: একটা সর্বশেষ আপডেট খোঁজে, আরেকটা কোড লেখে ও যাচাই করে, আরেকটা ডিজাইনের ভ্যারিয়েশনে সাহায্য করে। আমি এদের ছোট টিমের মতো ব্যবহার করি, কিন্তু প্রতিটা সাইট আমার নিজের যাচাইয়ের মধ্য দিয়ে যায় — আগে পুরো প্রিভিউ, তারপর লাইভ।',
      'আমার সৎ নিয়মটা হলো: কনটেন্ট হতে হবে বাস্তবসম্মত ও সূত্রসহ, ফিচার ফোনে সত্যিই কাজ করতে হবে, আর যেটা শুধু ডেমো সেটা ডেমো বলেই লেখা থাকবে। AI কাজ দ্রুত করে; যাচাইয়ের বিকল্প নয়।',
      'এই সমন্বয় — AI-এর গতি আর মানুষের যাচাই — দিয়েই এই পেজের স্টুডিও সাইট, স্টোর আর AI ড্যাশবোর্ডগুলো লাইভ হয়েছে।',
    ],
  },
  {
    id: 'preview-first',
    date: '2026-12-25',
    tagEn: 'Process', tagBn: 'প্রসেস',
    titleEn: 'Full preview before anything goes live',
    titleBn: 'লাইভ হওয়ার আগে পুরো প্রিভিউ',
    excerptEn: 'You should see the complete website — every section, on your phone — before it is published.',
    excerptBn: 'প্রকাশের আগে পুরো ওয়েবসাইটটা — প্রতিটা সেকশন, আপনার ফোনে — দেখতে পাওয়া উচিত।',
    bodyEn: [
      'A summary is not enough to approve a website. My process shows the full site as an openable preview: navigation, language and theme toggles, forms, galleries — everything a visitor will touch.',
      'Only after approval does the site get its public repository, live link, launch post and archive entry. That order prevents the classic problem of discovering broken buttons after launch.',
      'If you are planning a site, use the booking form below — pick a time and the message reaches me on WhatsApp with your details ready.',
    ],
    bodyBn: [
      'ওয়েবসাইট অনুমোদনের জন্য সারাংশ যথেষ্ট নয়। আমার প্রসেসে পুরো সাইট খোলা যায় এমন প্রিভিউ হিসেবে দেখানো হয়: নেভিগেশন, ভাষা ও থিম টগল, ফর্ম, গ্যালারি — ভিজিটর যা যা ছোঁবেন সবকিছু।',
      'অনুমোদনের পরেই সাইট পায় পাবলিক রিপোজিটরি, লাইভ লিংক, লঞ্চ পোস্ট আর আর্কাইভ এন্ট্রি। এই ক্রমটাই লঞ্চের পর ভাঙা বাটন আবিষ্কারের চিরাচরিত সমস্যা আটকায়।',
      'সাইট বানানোর পরিকল্পনা থাকলে নিচের বুকিং ফর্ম ব্যবহার করুন — সময় বেছে নিন, আপনার তথ্যসহ মেসেজ WhatsApp-এ আমার কাছে পৌঁছাবে।',
    ],
  },
];

export default function BlogSection() {
  const [bn, setBn] = useState(false);
  const [open, setOpen] = useState<Post | null>(null);
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('19:00');
  const [service, setService] = useState('Website');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    const sync = () => setBn(document.documentElement.lang === 'bn');
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    return () => mo.disconnect();
  }, []);

  const book = () => {
    const msg = bn
      ? `আসসালামু আলাইকুম, আমি ${name || 'একজন ক্লায়েন্ট'}। ${service} নিয়ে ${date || 'সুবিধামতো তারিখে'} ${time}-এ প্রজেক্ট কল বুক করতে চাই।`
      : `Hello Isahak, I am ${name || 'a client'}. I want to book a project call about a ${service} on ${date || 'a suitable date'} at ${time}.`;
    window.open(`https://wa.me/8801328613789?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  };
  const subscribe = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setNote(bn ? 'সঠিক ইমেইল ঠিকানা দিন।' : 'Please enter a valid email address.');
      return;
    }
    try { localStorage.setItem('newsletter-email', email); } catch { /* ignore */ }
    setNote(bn ? 'ধন্যবাদ! ইমেইল অ্যাপ খুলছে — সেন্ড চাপলেই সাবস্ক্রিপশন সম্পন্ন।' : 'Thank you! Your email app is opening — press send to finish subscribing.');
    window.location.href = `mailto:mdisahakali354@gmail.com?subject=${encodeURIComponent('Newsletter subscribe')}&body=${encodeURIComponent(`Please subscribe ${email} to new site and AI updates.`)}`;
  };

  const inputCls = 'w-full min-w-0 rounded-xl border border-emerald-300/25 bg-transparent px-4 py-3 text-base outline-none';
  return (
    <section id="blog">
      <div className="wrap">
        <div className="sec-head reveal in">
          <div>
            <p className="kicker">{bn ? 'ব্লগ' : 'Blog'}</p>
            <h2>{bn ? 'নোট ও আর্টিকেল' : 'Notes & articles'}</h2>
          </div>
          <p>{bn ? 'ওয়েব ডেভেলপমেন্ট, AI এজেন্ট আর আমার কাজের প্রসেস নিয়ে লেখা।' : 'Writing on web development, AI agents and how I work.'}</p>
        </div>
        <div className="grid">
          {POSTS.map((p) => (
            <article className="card reveal in" key={p.id}>
              <div className="card-body">
                <span className="cat">{bn ? p.tagBn : p.tagEn} · {p.date}</span>
                <h3>{bn ? p.titleBn : p.titleEn}</h3>
                <p>{bn ? p.excerptBn : p.excerptEn}</p>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOpen(p)}>
                  {bn ? 'পুরোটা পড়ুন' : 'Read article'}
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="grid" style={{ marginTop: 28 }}>
          <article className="studio-card reveal in">
            <span className="demo-badge">{bn ? 'বুকিং' : 'Booking'}</span>
            <h3>{bn ? 'প্রজেক্ট কল বুক করুন' : 'Book a project call'}</h3>
            <p className="sub2">{bn ? 'নাম, তারিখ ও সময় বেছে নিন — তথ্যসহ WhatsApp-এ মেসেজ যাবে।' : 'Pick your name, date and time — the details reach me on WhatsApp.'}</p>
            <div style={{ display: 'grid', gap: 10 }}>
              <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} placeholder={bn ? 'আপনার নাম' : 'Your name'} aria-label="Your name" />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <input className={inputCls} type="date" value={date} onChange={(e) => setDate(e.target.value)} aria-label="Date" />
                <input className={inputCls} type="time" value={time} onChange={(e) => setTime(e.target.value)} aria-label="Time" />
              </div>
              <select className={inputCls} value={service} onChange={(e) => setService(e.target.value)} aria-label="Service">
                <option>Website</option><option>Online store</option><option>Portfolio</option><option>AI website</option><option>Other</option>
              </select>
              <button type="button" className="btn btn-primary" onClick={book}>{bn ? 'WhatsApp-এ বুক করুন' : 'Book on WhatsApp'}</button>
            </div>
          </article>
          <article className="studio-card reveal in">
            <span className="demo-badge">{bn ? 'নিউজলেটার' : 'Newsletter'}</span>
            <h3>{bn ? 'নতুন সাইটের খবর পান' : 'Get new-site updates'}</h3>
            <p className="sub2">{bn ? 'নতুন ওয়েবসাইট লঞ্চ হলে ইমেইলে জানাবো। কোনো স্প্যাম নয়।' : 'An email when a new website launches. No spam.'}</p>
            <div style={{ display: 'grid', gap: 10 }}>
              <input className={inputCls} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={bn ? 'আপনার ইমেইল ঠিকানা' : 'Your email address'} aria-label="Email for newsletter" />
              <button type="button" className="btn btn-primary" onClick={subscribe}>{bn ? 'সাবস্ক্রাইব করুন' : 'Subscribe'}</button>
              {note ? <p className="demo-note" role="status">{note}</p> : null}
            </div>
          </article>
        </div>
      </div>

      {open ? (
        <div
          role="dialog" aria-modal="true" aria-label={bn ? open.titleBn : open.titleEn}
          style={{ position: 'fixed', inset: 0, zIndex: 200, background: 'rgba(3,10,20,.72)', display: 'grid', placeItems: 'center', padding: 16 }}
          onClick={() => setOpen(null)}
        >
          <article
            className="studio-card"
            style={{ maxWidth: 720, maxHeight: '86vh', overflowY: 'auto', width: '100%' }}
            onClick={(e) => e.stopPropagation()}
          >
            <span className="demo-badge">{bn ? open.tagBn : open.tagEn} · {open.date}</span>
            <h3>{bn ? open.titleBn : open.titleEn}</h3>
            {(bn ? open.bodyBn : open.bodyEn).map((para, i) => (
              <p key={i} className="sub2" style={{ marginTop: 12 }}>{para}</p>
            ))}
            <button type="button" className="btn btn-primary btn-sm" style={{ marginTop: 18 }} onClick={() => setOpen(null)}>
              {bn ? 'বন্ধ করুন' : 'Close'}
            </button>
          </article>
        </div>
      ) : null}
    </section>
  );
}
