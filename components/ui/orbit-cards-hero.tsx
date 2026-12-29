"use client";

import { useLayoutEffect, useRef, type CSSProperties } from "react";

const ORBIT_CSS = `
:where(.oh *){box-sizing:border-box;margin:0;padding:0}
.oh{position:relative;width:100%;height:calc(860px * var(--oh-s,1));min-height:460px;overflow:hidden;background:#17120F}
.oh .oh-bg{position:absolute;inset:0;background:url(/images/rpg-desk-banner.jpg) center/cover no-repeat;opacity:.32;pointer-events:none}
.oh .oh-vig{position:absolute;inset:0;background:radial-gradient(52% 52% at 50% 60%,rgba(195,162,116,.16) 0%,rgba(23,18,15,.65) 55%,rgba(23,18,15,.98) 100%),linear-gradient(180deg,rgba(23,18,15,.68) 0%,transparent 28%,rgba(23,18,15,.98) 100%);pointer-events:none}
.oh .oh-stage{position:absolute;left:50%;top:0;width:1440px;height:860px;transform:translateX(-50%) scale(var(--oh-s,1));transform-origin:50% 0;font-family:var(--f-sans),Inter,system-ui,sans-serif;color:#F0E5D5;-webkit-font-smoothing:antialiased;line-height:normal;letter-spacing:normal;text-align:left;font-weight:400}
.oh a,.oh button{color:inherit;text-decoration:none}
.oh .abs{position:absolute}

/* headline */
.oh .eyebrow{left:0;right:0;top:112px;text-align:center;font-family:var(--f-mono),monospace;font-size:12px;letter-spacing:.22em;text-transform:uppercase;color:#C3A274}
.oh .h1{left:0;right:0;top:144px;text-align:center;font-family:var(--f-display),Georgia,serif;color:#F0E5D5;text-shadow:0 8px 34px rgba(0,0,0,.7)}
.oh .h1 .l1{display:block;font-weight:500;font-size:84px;line-height:84px;letter-spacing:-.025em}
.oh .h1 .l2{display:block;font-family:var(--f-accent),Georgia,serif;font-style:italic;font-weight:500;font-size:86px;line-height:84px;color:#C3A274;letter-spacing:-.015em}
.oh .sub{left:0;right:0;top:330px;text-align:center;font-size:16.5px;line-height:24px;color:#B7A48F}
.oh .btn{top:398px;height:48px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;gap:10px;font-family:var(--f-mono),monospace;font-size:12px;text-transform:uppercase;letter-spacing:.14em;cursor:pointer;transition:transform .25s ease,background .25s ease,box-shadow .25s ease}
.oh .btn:hover{transform:translateY(-2px)}
.oh .go{left:50%;transform:translateX(-106%);padding:0 28px;background:#F0E5D5;color:#17120F;border:1px solid #F0E5D5;box-shadow:0 12px 28px -10px rgba(195,162,116,.45)}
.oh .go:hover{transform:translateX(-106%) translateY(-2px);background:#C3A274;border-color:#C3A274}
.oh .watch{left:50%;transform:translateX(8%);padding:0 26px;background:rgba(36,26,20,.82);color:#F0E5D5;border:1px solid #95764C;box-shadow:0 8px 22px -10px rgba(0,0,0,.6)}
.oh .watch:hover{transform:translateX(8%) translateY(-2px);border-color:#C3A274;background:rgba(48,34,25,.95)}

/* centre: Sion surrounded by 3D orbit of curved archive cards */
.oh .scene{left:0;top:0;width:1440px;height:860px;perspective:1980px;perspective-origin:720px 660px;pointer-events:none}
.oh .world{position:absolute;inset:0;transform-style:preserve-3d}
.oh .sion-center{position:absolute;left:50%;top:452px;height:430px;width:auto;transform:translateX(-50%) translateZ(0);object-fit:contain;filter:drop-shadow(0 18px 36px rgba(0,0,0,.85))}
.oh .ringwrap{position:absolute;left:720px;top:635px;width:0;height:0;transform-style:preserve-3d}
.oh .orb{position:absolute;left:0;top:0;transform-style:preserve-3d;transform:rotateX(16deg) rotateZ(-2.6deg)}
.oh .spin,.oh .pnl{position:absolute;left:0;top:0;transform-style:preserve-3d}
.oh .path{position:absolute;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(195,162,116,.3);clip-path:inset(0 0 50% 0)}
.oh .st{position:absolute;overflow:hidden;transition:opacity .5s}
.oh .pn{position:absolute;left:0;top:0;border-radius:14px;overflow:hidden}
.oh .pn.glass{background:linear-gradient(115deg,rgba(48,34,25,.92),rgba(36,26,20,.96) 50%,rgba(68,49,38,.88));box-shadow:inset 0 0 0 1px rgba(195,162,116,.48),inset 0 -14px 24px rgba(0,0,0,.28)}
.oh .pn.tile{background:#241A14 center/cover no-repeat;box-shadow:inset 0 0 0 1.5px rgba(195,162,116,.55)}
.oh .pn.drk{background:linear-gradient(90deg,#1b130f,#3a291f 65%,#5e4532);box-shadow:inset 0 0 0 1px rgba(149,118,76,.35)}
.oh .pn .ct{position:absolute;inset:0;transition:opacity .35s}
.oh .bk .pn .ct{opacity:0}
.oh .bk .pn,.oh .bk .pn.tile,.oh .bk .pn.drk{background:rgba(36,26,20,.88)!important;box-shadow:inset 0 0 0 1px rgba(149,118,76,.2)!important}
.oh .pn i{position:absolute;left:18px;top:50%;width:28px;height:28px;margin-top:-14px;border-radius:8px;display:grid;place-items:center;border:1px solid rgba(195,162,116,.5);background:linear-gradient(145deg,#C3A274,#95764C);color:#17120F;font-style:normal;font-size:13px;font-weight:700}
.oh .pn b{position:absolute;left:56px;font-family:var(--f-display),Georgia,serif;font-size:19px;font-weight:500;letter-spacing:-.01em;color:#F0E5D5;line-height:20px}
.oh .pn small{position:absolute;left:56px;font-family:var(--f-mono),monospace;font-size:9.5px;text-transform:uppercase;letter-spacing:.1em;color:#C3A274;white-space:nowrap}

.oh .lines{left:0;top:0;width:1440px;height:860px;pointer-events:none;overflow:visible}
.oh .lines path{fill:none;stroke:rgba(149,118,76,.32);stroke-width:1.1}
.oh .lines .pulse{stroke:#C3A274;stroke-width:1.5;stroke-linecap:round;stroke-dasharray:26 600;animation:oh-pulse 5.5s cubic-bezier(.45,0,.3,1) 2.2s infinite both}
.oh .lines .pulse.r{animation-delay:4s}

/* floating luxury archive cards */
.oh .card{position:absolute;border-radius:20px;background:rgba(36,26,20,.88);border:1px solid rgba(195,162,116,.38);box-shadow:0 22px 44px -18px rgba(0,0,0,.72);backdrop-filter:blur(8px)}
.oh .cardL{left:108px;top:290px;width:210px;height:184px;transform:rotate(-5deg)}
.oh .cardR{left:1124px;top:338px;width:206px;height:180px;transform:rotate(6deg)}
.oh .cardL .wave{position:absolute;left:26px;top:26px;width:34px;height:34px;border-radius:50%;background:rgba(195,162,116,.15);border:1px solid rgba(195,162,116,.45);display:flex;align-items:center;justify-content:center;gap:2.4px}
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
.oh .badge{left:1255px;top:155px;width:92px;height:92px}
.oh .badge .orb{width:92px;height:92px;animation:oh-spin 24s linear infinite}
.oh .badge text{font-family:var(--f-mono),monospace;font-size:8.2px;font-weight:500;letter-spacing:.2em;fill:#C3A274}
.oh .badge .star{position:absolute;left:31.5px;top:31.5px;width:29px;height:29px}

/* corner annotations */
.oh .tl-line{left:84px;top:705px;width:30px;height:1.5px;background:#95764C}
.oh .trusted{left:84px;top:720px;font-family:var(--f-mono),monospace;font-size:12px;line-height:18px;letter-spacing:.08em;text-transform:uppercase;color:#B7A48F}
.oh .avs{left:84px;top:768px;display:flex}
.oh .avs i{width:34px;height:34px;border-radius:50%;background:#302219 center/cover;box-shadow:0 0 0 2px #17120F;margin-right:-8px}
.oh .avs i.plus{background:#A85E43;color:#F0E5D5;display:grid;place-items:center;font-style:normal;font-size:14px;font-weight:700}
.oh .br-star{left:1265px;top:710px;width:22px;height:24px}
.oh .br-line{left:1224px;top:748px;width:28px;height:1.5px;background:#95764C}
.oh .calm{left:1264px;top:742px;font-family:var(--f-mono),monospace;font-size:12px;line-height:18px;letter-spacing:.08em;text-transform:uppercase;color:#B7A48F}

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
  "/images/sion-lily.jpg",
  "/images/sion-full.png",
  "/images/sion-portrait.jpg",
];

type Panel = [number, number, number, number, string, any?];
const PANELS: Panel[] = [
  [-18, 34, -30, 82, "card", ["✦", "Archive", "Official Story"]],
  [-4, 30, 96, 74, "card", ["◇", "Gallery", "Portraits & Art"]],
  [46, 36, 40, 74, "card", ["♡", "Support", "Be Part of It"]],
  [-42, 28, 82, 88, "tile", "/images/sion-lily.jpg"],
  [44, 28, 148, 76, "tile", "/images/banner.jpg"],
  [-102, 24, -26, 88, "card", ["◈", "Portfolio", "Creations"]],
  [112, 22, -20, 86, "drk"],
  [-106, 22, 86, 72, "tile", "/images/sion-portrait.jpg"],
  [-128, 18, 70, 76, "glass"],
  [116, 25, 114, 72, "card", ["✧", "Merch", "Collections"]],
  [150, 22, -28, 88, "card", ["◆", "Connect", "Socials"]],
  [178, 26, 68, 82, "tile", "/images/sion-full.png"],
  [-150, 22, -24, 92, "glass"],
  [-175, 18, 142, 52, "glass"],
];

function renderPanelInner(kind: string, extra: any, W: string, H: number) {
  if (kind === "card") {
    return (
      `<div class="pn glass" style="width:${W}px;height:${H}px">` +
      `<div class="ct"><i>${extra[0]}</i>` +
      `<b style="top:${H / 2 - 20}px">${extra[1]}</b>` +
      `<small style="top:${H / 2 + 5}px">${extra[2]}</small></div></div>`
    );
  }
  if (kind === "tile") {
    return (
      `<div class="pn tile" style="width:${W}px;height:${H}px;` +
      `background-image:url(${extra});background-position:50% 22%"></div>`
    );
  }
  return `<div class="pn ${kind}" style="width:${W}px;height:${H}px"></div>`;
}

export interface OrbitHeroProps {
  tagline?: string;
  titleLine1?: string;
  titleLine2?: string;
  subtitle?: string;
  primaryCta?: string;
  secondaryCta?: string;
  centerImage?: string;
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
  secondaryCta = "Support Sion ♡",
  centerImage = "/images/sion-hero.png",
  ringSeconds = 44,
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

  // Build 3D curved cylinder ring of panels around Sion
  useLayoutEffect(() => {
    const rootEl = rootRef.current;
    const spin = spinRef.current;
    if (!rootEl || !spin) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const R = 350;
    const MAXSTEP = 3.4;
    const SPEED = 360 / ringSeconds;

    spin.innerHTML = "";
    spin.parentNode?.querySelector(".path")?.remove();

    const path = document.createElement("div");
    path.className = "path";
    path.style.cssText = `width:${2 * (R + 3)}px;height:${2 * (R + 3)}px;left:${-(R + 3)}px;top:${-(R + 3)}px;transform:translateY(-52px) rotateX(90deg)`;
    spin.parentNode?.insertBefore(path, spin);

    const panels = PANELS.map((p) => {
      const [phi, arc, y, H, k, extra] = p;
      const n = Math.ceil(arc / MAXSTEP);
      const d = arc / n;
      const rad = Math.PI / 180;
      const W = R * arc * rad;
      const slice = W / n;
      const chord = 2 * R * Math.sin((d * rad) / 2) + 1.2;

      const el = document.createElement("div");
      el.className = "pnl";
      let html = "";
      for (let i = 0; i < n; i++) {
        const a = phi - arc / 2 + d * (i + 0.5);
        html +=
          `<div class="st" style="width:${chord.toFixed(2)}px;height:${H}px;` +
          `left:${(-chord / 2).toFixed(2)}px;top:${y - H / 2}px;` +
          `transform:rotateY(${a.toFixed(3)}deg) translateZ(${(R * Math.cos((d * rad) / 2)).toFixed(2)}px)">` +
          `<div style="position:absolute;top:0;left:${(-(i * slice) - (chord - slice) / 2).toFixed(2)}px">` +
          renderPanelInner(k, extra, W.toFixed(1), H) +
          `</div></div>`;
      }
      el.innerHTML = html;
      spin.appendChild(el);
      return { el, phi, back: null as boolean | null };
    });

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
    const t0 = performance.now();
    const tick = (now: number) => {
      place(((now - t0) / 1000) * SPEED);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      path.remove();
    };
  }, [ringSeconds]);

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
        <a className="abs btn watch" href="#support">
          {secondaryCta}
        </a>

        <svg className="abs lines" viewBox="0 0 1440 860" aria-hidden="true">
          <path className="base" style={{ "--len": "240" } as CSSProperties} d="M214 456C214 525 270 590 420 604" />
          <path className="base" style={{ "--len": "230" } as CSSProperties} d="M1226 510C1220 572 1170 618 1018 634" />
          <path className="pulse" d="M214 456C214 525 270 590 420 604" />
          <path className="pulse r" d="M1226 510C1220 572 1170 618 1018 634" />
        </svg>

        <div className="abs scene">
          <div className="world">
            <img className="sion-center" src={centerImage} alt="Official full-body artwork of Sion Seoryu" />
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
