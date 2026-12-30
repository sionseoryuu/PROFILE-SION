"use client";

import { useLayoutEffect, useRef, type CSSProperties } from "react";

export interface OrbitSocialItem {
  id: string;
  platform: string;
  username?: string;
  external_url: string;
}

const DEFAULT_ORBIT_SOCIALS: OrbitSocialItem[] = [
  { id: "tt", platform: "TikTok", username: "@sionseoryuu", external_url: "https://www.tiktok.com/@sionseoryuu" },
  { id: "yt", platform: "YouTube", username: "@sionseoryuu", external_url: "https://youtube.com/@sionseoryuu" },
  { id: "ig", platform: "Instagram", username: "@sionseoryuu", external_url: "https://www.instagram.com/sionseoryuu" },
  { id: "mail", platform: "Email", username: "sionseoryu@gmail.com", external_url: "mailto:sionseoryu@gmail.com" },
];

const ORBIT_CSS = `
:where(.oh *){box-sizing:border-box;margin:0;padding:0}
.oh{position:relative;width:100%;height:calc(920px * var(--oh-s,1) + 76px);min-height:540px;overflow:hidden;background:#17120F}
.oh .oh-bg{position:absolute;inset:0;background:url(/images/rpg-desk-banner.webp) center/cover no-repeat;opacity:.32;pointer-events:none;z-index:0}
.oh .oh-vig{position:absolute;inset:0;background:radial-gradient(52% 52% at 50% 62%,rgba(195,162,116,.16) 0%,rgba(23,18,15,.65) 55%,rgba(23,18,15,.98) 100%),linear-gradient(180deg,rgba(23,18,15,.72) 0%,transparent 28%,rgba(23,18,15,.98) 100%);pointer-events:none;z-index:0}
.oh .oh-stage{position:absolute;left:50%;top:76px;width:1440px;height:920px;transform:translateX(-50%) scale(var(--oh-s,1));transform-origin:50% 0;font-family:var(--f-sans),Inter,system-ui,sans-serif;color:#F0E5D5;-webkit-font-smoothing:antialiased;line-height:normal;letter-spacing:normal;text-align:left;font-weight:400;z-index:1}
.oh a,.oh button{color:inherit;text-decoration:none}
.oh .abs{position:absolute}

/* headline — kept cleanly above the 3D scene and clear of floating cards */
.oh .eyebrow{left:0;right:0;top:28px;z-index:5;text-align:center;font-family:var(--f-mono),monospace;font-size:12px;letter-spacing:.22em;text-transform:uppercase;color:#C3A274}
.oh .h1{left:0;right:0;top:62px;z-index:5;text-align:center;font-family:var(--f-display),Georgia,serif;color:#F0E5D5;text-shadow:0 8px 34px rgba(0,0,0,.78);padding:0 120px}
.oh .h1 .l1{display:block;font-weight:500;font-size:76px;line-height:1.06;letter-spacing:-.025em}
.oh .h1 .l2{display:block;font-family:var(--f-accent),Georgia,serif;font-style:italic;font-weight:500;font-size:80px;line-height:1.12;color:#C3A274;letter-spacing:-.015em;padding-bottom:4px}
.oh .sub{left:0;right:0;top:250px;z-index:5;text-align:center;font-size:16.5px;line-height:25px;color:#B7A48F;padding:0 240px}
.oh .btn{top:324px;z-index:5;height:48px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;gap:10px;font-family:var(--f-mono),monospace;font-size:12px;text-transform:uppercase;letter-spacing:.14em;cursor:pointer;transition:transform .25s ease,background .25s ease,box-shadow .25s ease}
.oh .btn:hover{transform:translateY(-2px)}
.oh .go{left:50%;transform:translateX(-106%);padding:0 28px;background:#F0E5D5;color:#17120F;border:0;box-shadow:0 12px 28px -10px rgba(195,162,116,.45)}
.oh .go:hover{transform:translateX(-106%) translateY(-2px);background:#C3A274;border-color:#C3A274}
.oh .watch{left:50%;transform:translateX(8%);padding:0 26px;background:rgba(36,26,20,.82);color:#F0E5D5;border:0;box-shadow:0 8px 22px -10px rgba(0,0,0,.6)}
.oh .watch:hover{transform:translateX(8%) translateY(-2px);background:rgba(48,34,25,.95)}

/* centre: full-body chibi Sion surrounded by clickable 3D social orbit */
.oh .scene{left:0;top:0;width:1440px;height:920px;z-index:2;perspective:1980px;perspective-origin:720px 675px;pointer-events:none}
.oh .world{position:absolute;inset:0;transform-style:preserve-3d}
.oh .sion-center{position:absolute;left:50%;top:418px;height:430px;width:auto;transform:translateX(-50%) translateZ(0);object-fit:contain;filter:drop-shadow(0 24px 46px rgba(0,0,0,.82));pointer-events:none;user-select:none}
.oh .ringwrap{position:absolute;left:720px;top:650px;width:0;height:0;transform-style:preserve-3d}
.oh .orb{position:absolute;left:0;top:0;transform-style:preserve-3d;transform:rotateX(15deg) rotateZ(-2.2deg)}
.oh .spin,.oh .pnl{position:absolute;left:0;top:0;transform-style:preserve-3d}
.oh .path{position:absolute;border-radius:50%;box-shadow:none;clip-path:inset(0 0 50% 0);pointer-events:none}
.oh .st{position:absolute;overflow:hidden;transition:opacity .45s ease;pointer-events:none}
.oh .pnl:not(.bk) .st{pointer-events:auto}
.oh .pnl a.pn-slice{display:block;position:absolute;inset:0;cursor:pointer;text-decoration:none;pointer-events:auto}
.oh .pnl.bk a.pn-slice{pointer-events:none;cursor:default}
.oh .pn{position:absolute;left:0;top:0;border-radius:14px;overflow:hidden;transition:border-color .25s ease,box-shadow .25s ease,filter .25s ease}
.oh .pn.glass{background:linear-gradient(115deg,rgba(48,34,25,.94),rgba(36,26,20,.97) 52%,rgba(68,49,38,.9));border:1px solid rgba(195,162,116,.34);box-shadow:0 16px 36px rgba(0,0,0,.44)}
.oh .pnl:not(.bk):hover .pn.glass,.oh .pnl:not(.bk):focus-within .pn.glass{border-color:rgba(240,229,213,.85);box-shadow:0 18px 42px rgba(195,162,116,.28);filter:brightness(1.08)}
.oh .pn .ct{position:absolute;inset:0;transition:opacity .35s}
.oh .bk .pn .ct{opacity:0}
.oh .bk .pn{background:rgba(36,26,20,.82)!important;border-color:rgba(149,118,76,.14)!important;box-shadow:none!important}
.oh .pn i{position:absolute;left:16px;top:50%;width:32px;height:32px;margin-top:-16px;border-radius:9px;display:grid;place-items:center;border:0;background:linear-gradient(145deg,#C3A274,#95764C);color:#17120F;font-style:normal}
.oh .pn i svg{width:17px;height:17px;display:block}
.oh .pn b{position:absolute;left:58px;font-family:var(--f-display),Georgia,serif;font-size:18px;font-weight:500;letter-spacing:-.01em;color:#F0E5D5;line-height:20px;white-space:nowrap}
.oh .pn small{position:absolute;left:58px;font-family:var(--f-mono),monospace;font-size:9.5px;letter-spacing:.06em;color:#C3A274;white-space:nowrap}
.oh .pn em.arr{position:absolute;right:14px;top:50%;transform:translateY(-50%);font-style:normal;font-size:13px;color:#C3A274;opacity:.85}

.oh .lines{left:0;top:0;width:1440px;height:920px;z-index:1;pointer-events:none;overflow:visible}
.oh .lines path{fill:none;stroke:rgba(149,118,76,.32);stroke-width:1.1}
.oh .lines .pulse{stroke:#C3A274;stroke-width:1.5;stroke-linecap:round;stroke-dasharray:26 600;animation:oh-pulse 5.5s cubic-bezier(.45,0,.3,1) 2.2s infinite both}
.oh .lines .pulse.r{animation-delay:4s}

/* floating luxury archive cards — positioned cleanly outside headline area */
.oh .card{position:absolute;z-index:4;border-radius:20px;background:rgba(36,26,20,.88);border:0;box-shadow:0 22px 44px -18px rgba(0,0,0,.72);backdrop-filter:blur(8px)}
.oh .cardL{left:56px;top:400px;width:210px;height:184px;transform:rotate(-5deg)}
.oh .cardR{left:1174px;top:424px;width:206px;height:180px;transform:rotate(6deg)}
.oh .cardL .wave{position:absolute;left:26px;top:26px;width:34px;height:34px;border-radius:50%;background:rgba(195,162,116,.15);border:0;display:flex;align-items:center;justify-content:center;gap:2.4px}
.oh .wave b{width:2px;border-radius:2px;background:#C3A274;animation:oh-eq 1.2s ease-in-out infinite}
.oh .wave b:nth-child(1){height:5px;animation-delay:-.2s}.oh .wave b:nth-child(2){height:11px;animation-delay:-.5s}.oh .wave b:nth-child(3){height:15px;animation-delay:-.1s}.oh .wave b:nth-child(4){height:11px;animation-delay:-.7s}.oh .wave b:nth-child(5){height:5px;animation-delay:-.35s}
.oh .card h4{position:absolute;font-family:var(--f-display),Georgia,serif;font-size:18px;line-height:22px;font-weight:500;color:#F0E5D5}
.oh .card p{position:absolute;font-size:12.5px;line-height:17px;color:#B7A48F}
.oh .cardL h4{left:26px;top:78px}.oh .cardL p{left:26px;top:128px}
.oh .cardR h4{left:26px;top:76px}.oh .cardR p{left:26px;top:126px}
.oh .stack{position:absolute;left:26px;top:24px;display:flex}
.oh .stack i{width:32px;height:32px;border-radius:50%;background:#302219 center/cover;box-shadow:0 0 0 2px #241A14;margin-right:-8px}
.oh .stack i.plus{background:#C3A274;color:#17120F;display:grid;place-items:center;font-style:normal;font-size:15px;font-weight:700;box-shadow:0 0 0 2px #241A14}

/* rotating seal badge */
.oh .badge{left:1278px;top:52px;width:92px;height:92px;z-index:4;pointer-events:none}
.oh .badge .orb{width:92px;height:92px;animation:oh-spin 24s linear infinite}
.oh .badge text{font-family:var(--f-mono),monospace;font-size:8.2px;font-weight:500;letter-spacing:.2em;fill:#C3A274}
.oh .badge .star{position:absolute;left:31.5px;top:31.5px;width:29px;height:29px}

/* corner annotations */
.oh .tl-line{left:84px;top:765px;width:30px;height:1.5px;background:#95764C;z-index:4}
.oh .trusted{left:84px;top:780px;z-index:4;font-family:var(--f-mono),monospace;font-size:12px;line-height:18px;letter-spacing:.08em;text-transform:uppercase;color:#B7A48F}
.oh .avs{left:84px;top:828px;display:flex;z-index:4}
.oh .avs i{width:34px;height:34px;border-radius:50%;background:#302219 center/cover;box-shadow:0 0 0 2px #17120F;margin-right:-8px}
.oh .avs i.plus{background:#A85E43;color:#F0E5D5;display:grid;place-items:center;font-style:normal;font-size:14px;font-weight:700}
.oh .br-star{left:1265px;top:772px;width:22px;height:24px;z-index:4}
.oh .br-line{left:1224px;top:810px;width:28px;height:1.5px;background:#95764C;z-index:4}
.oh .calm{left:1264px;top:804px;z-index:4;font-family:var(--f-mono),monospace;font-size:12px;line-height:18px;letter-spacing:.08em;text-transform:uppercase;color:#B7A48F}

/* motion */
@keyframes oh-rise{from{opacity:0;translate:0 18px;filter:blur(10px)}to{opacity:1;translate:0 0;filter:blur(0)}}
@keyframes oh-head{from{opacity:0;transform:translateX(-50%) translateY(48px) scale(.96);filter:blur(10px)}to{opacity:1;transform:translateX(-50%) translateZ(0);filter:none}}
@keyframes oh-popL{from{opacity:0;transform:rotate(-14deg) translate(-24px,16px) scale(.88)}to{opacity:1;transform:rotate(-5deg)}}
@keyframes oh-popR{from{opacity:0;transform:rotate(14deg) translate(24px,16px) scale(.88)}to{opacity:1;transform:rotate(6deg)}}
@keyframes oh-floatA{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -8px;rotate:-1deg}}
@keyframes oh-floatB{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -7px;rotate:1.2deg}}
@keyframes oh-draw{from{stroke-dashoffset:var(--len)}to{stroke-dashoffset:0}}
@keyframes oh-pulse{0%{stroke-dashoffset:26;opacity:0}8%{opacity:1}55%{opacity:1}70%,100%{stroke-dashoffset:-330;opacity:0}}
@keyframes oh-spin{to{transform:rotate(360deg)}}
@keyframes oh-twinkle{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(.8) rotate(45deg)}}
@keyframes oh-eq{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.45)}}
@keyframes oh-ringin{from{transform:translateY(42px) scale(.76)}to{transform:none}}
@keyframes oh-facein{from{opacity:0}to{opacity:1}}

.oh .eyebrow{animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .1s both}
.oh .h1 .l1{animation:oh-rise .95s cubic-bezier(.2,.8,.2,1) .2s both}
.oh .h1 .l2{animation:oh-rise .95s cubic-bezier(.2,.8,.2,1) .34s both}
.oh .sub{animation:oh-rise .85s cubic-bezier(.2,.8,.2,1) .5s both}
.oh .go,.oh .watch{animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .64s both}
.oh .sion-center{animation:oh-head 1.2s cubic-bezier(.2,.8,.2,1) .35s both}
.oh .ringwrap{animation:oh-ringin 1.4s cubic-bezier(.2,.8,.2,1) .55s both}
.oh .st,.oh .path{animation:oh-facein 1s ease .7s both}
.oh .cardL{animation:oh-popL 1s cubic-bezier(.2,1.25,.35,1) .85s both}
.oh .cardR{animation:oh-popR 1s cubic-bezier(.2,1.25,.35,1) 1s both}
.oh .cardL .float{animation:oh-floatA 6s ease-in-out 1.8s infinite}
.oh .cardR .float{animation:oh-floatB 6.8s ease-in-out 2.2s infinite}
.oh .float{position:absolute;inset:0;border-radius:inherit}
.oh .lines .base{stroke-dasharray:var(--len);animation:oh-draw 1.2s cubic-bezier(.5,0,.2,1) 1.1s both}
.oh .badge .star,.oh .br-star{animation:oh-twinkle 4s ease-in-out 1.6s infinite}

@media (prefers-reduced-motion: reduce){
  .oh *,.oh *::before{animation:none!important}
  .oh .lines .pulse{display:none}
}
`;

const SION_AVATARS = [
  "/images/sion-lily.webp",
  "/images/sion-full.webp",
  "/images/sion-portrait.webp",
];

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getSocialIconSvg(platform: string) {
  const key = platform.toLowerCase();
  if (key.includes("tiktok")) {
    return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>`;
  }
  if (key.includes("youtube")) {
    return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.75 15.5v-7L16 12l-6.25 3.5z"/></svg>`;
  }
  if (key.includes("instagram")) {
    return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07-3.2 0-3.58-.01-4.85-.07-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zm0 3.68A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zm0 10.16A4 4 0 1 1 16 12a4 4 0 0 1-4 4zm6.41-11.84a1.44 1.44 0 1 0 1.44 1.44 1.44 1.44 0 0 0-1.44-1.44z"/></svg>`;
  }
  if (key.includes("mail") || key.includes("email")) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`;
  }
  if (key.includes("sociabuzz")) {
    return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
  }
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`;
}

function buildOrbitSocialSlots(items: OrbitSocialItem[]) {
  const source = items.length > 0 ? items : DEFAULT_ORBIT_SOCIALS;
  const targetCount = Math.max(8, source.length);
  const step = 360 / targetCount;
  const arc = Math.min(34, Math.max(24, step - 9));
  const yOffsets = [-22, 62, 18, 96, -14, 72, 28, 86];
  const heights = [76, 74, 78, 72, 76, 74, 78, 72];

  return Array.from({ length: targetCount }, (_, i) => ({
    phi: -20 + i * step,
    arc,
    y: yOffsets[i % yOffsets.length],
    H: heights[i % heights.length],
    social: source[i % source.length],
  }));
}

function renderSocialPanelInner(social: OrbitSocialItem, W: string, H: number) {
  const icon = getSocialIconSvg(social.platform);
  const title = escapeHtml(social.platform);
  const handle = escapeHtml(social.username || "Official Channel");
  return (
    `<div class="pn glass" style="width:${W}px;height:${H}px">` +
    `<div class="ct"><i>${icon}</i>` +
    `<b style="top:${H / 2 - 20}px">${title}</b>` +
    `<small style="top:${H / 2 + 5}px">${handle}</small>` +
    `<em class="arr" aria-hidden="true">↗</em></div></div>`
  );
}

export interface OrbitHeroProps {
  tagline?: string;
  titleLine1?: string;
  titleLine2?: string;
  subtitle?: string;
  primaryCta?: string;
  secondaryCta?: string;
  centerImage?: string;
  socialLinks?: OrbitSocialItem[];
  ringSeconds?: number;
  onPrimaryClick?: () => void;
  className?: string;
}

export function OrbitHero({
  tagline = "Official Creator Archive",
  titleLine1 = "Welcome to the world of",
  titleLine2 = "Sion Seoryu.",
  subtitle = "A little universe, where stories, creativity,\nand imagination come together.",
  primaryCta = "About Sion · Open Book",
  secondaryCta = "Connect & Socials ↓",
  centerImage = "/images/sion-full.webp",
  socialLinks = DEFAULT_ORBIT_SOCIALS,
  ringSeconds = 42,
  onPrimaryClick,
  className,
}: OrbitHeroProps) {
  const rootRef = useRef<HTMLElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);

  // Scale 1440px stage smoothly to container width
  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const s = Math.max(0.42, Math.min(1.25, entry.contentRect.width / 1440));
      el.style.setProperty("--oh-s", String(s));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Build clickable 3D curved cylinder ring of Sion's social links
  useLayoutEffect(() => {
    const rootEl = rootRef.current;
    const spin = spinRef.current;
    if (!rootEl || !spin) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const R = 368;
    const MAXSTEP = 3.4;
    const SPEED = 360 / ringSeconds;
    const slots = buildOrbitSocialSlots(socialLinks);

    spin.innerHTML = "";
    spin.parentNode?.querySelector(".path")?.remove();

    const path = document.createElement("div");
    path.className = "path";
    path.style.cssText = `width:${2 * (R + 3)}px;height:${2 * (R + 3)}px;left:${-(R + 3)}px;top:${-(R + 3)}px;transform:translateY(-48px) rotateX(90deg)`;
    spin.parentNode?.insertBefore(path, spin);

    let paused = false;
    const panels = slots.map((slot) => {
      const { phi, arc, y, H, social } = slot;
      const n = Math.ceil(arc / MAXSTEP);
      const d = arc / n;
      const rad = Math.PI / 180;
      const W = R * arc * rad;
      const slice = W / n;
      const chord = 2 * R * Math.sin((d * rad) / 2) + 1.2;

      const isMail = social.external_url.startsWith("mailto:");
      const href = escapeHtml(social.external_url);
      const label = escapeHtml(`Open Sion's ${social.platform}${social.username ? ` (${social.username})` : ""}`);
      const targetAttr = isMail ? "" : ` target="_blank" rel="noopener noreferrer"`;

      const el = document.createElement("div");
      el.className = "pnl";
      let html = "";
      for (let i = 0; i < n; i++) {
        const a = phi - arc / 2 + d * (i + 0.5);
        html +=
          `<div class="st" style="width:${chord.toFixed(2)}px;height:${H}px;` +
          `left:${(-chord / 2).toFixed(2)}px;top:${y - H / 2}px;` +
          `transform:rotateY(${a.toFixed(3)}deg) translateZ(${(R * Math.cos((d * rad) / 2)).toFixed(2)}px)">` +
          `<a class="pn-slice" href="${href}"${targetAttr} aria-label="${label}">` +
          `<div style="position:absolute;top:0;left:${(-(i * slice) - (chord - slice) / 2).toFixed(2)}px">` +
          renderSocialPanelInner(social, W.toFixed(1), H) +
          `</div></a></div>`;
      }
      el.innerHTML = html;
      el.addEventListener("mouseenter", () => {
        paused = true;
      });
      el.addEventListener("mouseleave", () => {
        paused = false;
      });
      spin.appendChild(el);
      return { el, phi, back: null as boolean | null };
    });

    let angle = 0;
    const place = (a: number) => {
      spin.style.transform = `rotateY(${a.toFixed(2)}deg)`;
      panels.forEach((p) => {
        const b = Math.cos(((p.phi + a) * Math.PI) / 180) < 0.02;
        if (b !== p.back) {
          p.back = b;
          p.el.classList.toggle("bk", b);
        }
      });
    };

    place(0);
    if (prefersReduced) return () => path.remove();

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (!paused) {
        angle += dt * SPEED;
        place(angle);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      path.remove();
    };
  }, [ringSeconds, socialLinks]);

  const subLines = subtitle.split("\n");

  return (
    <section
      ref={rootRef}
      id="top"
      className={"oh" + (className ? " " + className : "")}
      aria-label="Sion Seoryu Universe"
    >
      <style>{ORBIT_CSS}</style>
      <div className="oh-bg" aria-hidden="true" />
      <div className="oh-vig" aria-hidden="true" />

      <div className="oh-stage">
        <p className="abs eyebrow">◆ {tagline} ◆</p>
        <h1 className="abs h1">
          <span className="l1">{titleLine1}</span>
          <span className="l2">{titleLine2}</span>
        </h1>
        <p className="abs sub">
          {subLines.map((line, i) => (
            <span key={i}>
              {i > 0 && <br />}
              {line}
            </span>
          ))}
        </p>

        <button type="button" className="abs btn go" onClick={onPrimaryClick}>
          {primaryCta}
        </button>
        <a className="abs btn watch" href="#connect">
          {secondaryCta}
        </a>

        <svg className="abs lines" viewBox="0 0 1440 920" aria-hidden="true">
          <path className="base" style={{ "--len": "240" } as CSSProperties} d="M214 556C214 612 270 652 385 660" />
          <path className="base" style={{ "--len": "230" } as CSSProperties} d="M1226 588C1220 632 1170 660 1055 666" />
          <path className="pulse" d="M214 556C214 612 270 652 385 660" />
          <path className="pulse r" d="M1226 588C1220 632 1170 660 1055 666" />
        </svg>

        <div className="abs scene">
          <div className="world">
            <img className="sion-center" src={centerImage} alt="Official full-body chibi of Sion Seoryu" />
            <div className="ringwrap">
              <div className="orb">
                <div className="spin" ref={spinRef} />
              </div>
            </div>
          </div>
        </div>

        <div className="card cardL">
          <div className="float">
            <span className="wave" aria-hidden="true">
              <b /><b /><b /><b /><b />
            </span>
            <h4>
              Stories &amp;<br />Imagination.
            </h4>
            <p>
              Enter the grimoire<br />archive anytime.
            </p>
          </div>
        </div>

        <div className="card cardR">
          <div className="float">
            <span className="stack" aria-hidden="true">
              {SION_AVATARS.map((src) => (
                <i key={src} style={{ backgroundImage: `url(${src})` }} />
              ))}
              <i className="plus">✦</i>
            </span>
            <h4>
              Official<br />Collections.
            </h4>
            <p>
              Portraits, merch,<br />&amp; memories.
            </p>
          </div>
        </div>

        <div className="abs badge" aria-hidden="true">
          <svg className="orb" viewBox="0 0 92 92">
            <defs>
              <path id="oh-circ-sion" d="M46 46m-36 0a36 36 0 1 1 72 0a36 36 0 1 1 -72 0" />
            </defs>
            <text>
              <textPath href="#oh-circ-sion" startOffset="0" textLength="220">
                SION SEORYU • CREATOR UNIVERSE —
              </textPath>
            </text>
          </svg>
          <svg className="star" viewBox="-15 -15 30 30">
            <path d="M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z" fill="#C3A274" />
          </svg>
        </div>

        <span className="abs tl-line" aria-hidden="true" />
        <p className="abs trusted">
          Creator Universe<br />Fantasy Archive
        </p>
        <div className="abs avs" aria-hidden="true">
          {SION_AVATARS.map((src) => (
            <i key={src} style={{ backgroundImage: `url(${src})` }} />
          ))}
          <i className="plus">♡</i>
        </div>

        <svg className="abs br-star" viewBox="-11 -12 22 24" aria-hidden="true">
          <path d="M0-12C.8-3.2 2.4-1.2 10 0C2.4 1.2.8 3.2 0 12C-.8 3.2-2.4 1.2-10 0C-2.4-1.2-.8-3.2 0-12Z" fill="#C3A274" />
        </svg>
        <span className="abs br-line" aria-hidden="true" />
        <p className="abs calm">
          Enter.<br />Explore.
        </p>
      </div>
    </section>
  );
}

export default OrbitHero;
