"use client";

import { useEffect, useRef } from "react";
import "./shortlist.css";

const duration = 14.4;
const phases = [
  { start: 0, still: 0.1, announcement: "Try on. Navy and sage on Leah." },
  { start: 3.8, still: 6.5, announcement: "Shortlist. Both looks are saved to Dinner Pot and ready to share." },
  { start: 7.9, still: 11.8, announcement: "Ask a friend. Bella likes sage, and Leah marks it as her pick." }
];
const clamp = (value: number) => Math.max(0, Math.min(1, value));
function ease(from: number, to: number, time: number) {
  const value = clamp((time - from) / (to - from));
  return value * value * (3 - 2 * value);
}


export function ShortlistDemo() {
  const demo = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = demo.current!;
    const stage = root.querySelector<HTMLElement>(".pp-stage")!;
    const steps = Array.from(root.querySelectorAll<HTMLButtonElement>(".pp-step"));
    const videos = Array.from(stage.querySelectorAll("video"));
    const play = root.querySelector<HTMLButtonElement>(".pp-play")!;
    const announcement = root.querySelector<HTMLElement>(".pp-announcement")!;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let requested = !preference.matches;
    let visible = false;
    let active = -1;
    let frame = 0;
    let elapsed = 0;
    let previous: number | undefined;

    function paint(time: number) {
      const openingOut = ease(3.53, 3.79, time);
      const shortlistIn = ease(3.82, 4.12, time);
      const shortlistOut = ease(7.63, 7.88, time);
      const feedbackIn = ease(7.91, 8.21, time);
      const feedbackOut = ease(13.81, 14.05, time);
      const toOpening = ease(13.85, duration, time);
      const openingIn = ease(14.09, 14.39, time);
      const hold = 1 - toOpening;
      const panel = ease(3.32, 4.19, time) * hold;
      const pick = ease(10.07, 10.5, time) * hold;
      const values = {
        panel, pick,
        share: ease(5.1, 5.64, time) * hold,
        reply: ease(8.27, 8.67, time) * hold,
        "check-1": (ease(4.12, 4.5, time) * (1 - pick)) * hold,
        "check-2": (ease(4.44, 4.82, time) * (1 - pick)) * hold,
        scale: 1 - .105 * panel,
        drop: (8 * panel) + "px",
        c1: 1 - openingOut + openingIn,
        c2: shortlistIn * (1 - shortlistOut),
        c3: feedbackIn * (1 - feedbackOut),
        y1: (openingIn > 0 ? 9 * (1 - openingIn) : -9 * openingOut) + "px",
        y2: (9 - 9 * shortlistIn - 9 * shortlistOut) + "px",
        y3: (9 - 9 * feedbackIn - 9 * feedbackOut) + "px"
      };
      for (const [name, value] of Object.entries(values)) {
        stage.style.setProperty("--pp-" + name, typeof value === "number" ? value.toFixed(4) : value);
      }

      const current = toOpening > .5 ? 0 : time >= phases[2].start ? 2 : time >= phases[1].start ? 1 : 0;
      if (current !== active) {
        steps.forEach((button, index) => button.setAttribute("aria-pressed", String(index === current)));
        active = current;
      }
      steps.forEach((button, index) => {
        const start = phases[index].start;
        const end = phases[index + 1]?.start ?? duration;
        const progress = toOpening > .5 ? 0 : clamp((time - start) / (end - start));
        button.style.setProperty("--pp-step-progress", progress.toFixed(4));
      });
    }

    function tick(time: number) {
      if (previous !== undefined) elapsed = (elapsed + Math.min(.1, (time - previous) / 1000)) % duration;
      previous = time;
      paint(elapsed);
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      play.dataset.paused = String(!requested);
      play.setAttribute("aria-label", requested ? "Pause demo" : "Play demo");
      cancelAnimationFrame(frame);
      previous = undefined;
      if (requested && visible && !document.hidden) {
        videos.forEach(video => {
          if (!video.hasAttribute("src")) video.src = video.dataset.ppSrc!;
          video.muted = true;
          void video.play().catch(() => { /* The poster still illustrates the step. */ });
        });
        frame = requestAnimationFrame(tick);
      } else {
        videos.forEach(video => video.pause());
      }
    }

    const controller = new AbortController();
    const { signal } = controller;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .15;
      sync();
    }, {threshold: [0, .15]});
    observer.observe(stage);
    document.addEventListener("visibilitychange", sync, { signal });
    preference.addEventListener("change", () => {
      if (preference.matches) requested = false;
      sync();
    }, { signal });
    steps.forEach((step, index) => step.addEventListener("click", () => {
      requested = false;
      sync();
      elapsed = phases[index].still;
      paint(elapsed);
      announcement.textContent = phases[index].announcement;
    }, { signal }));
    play.addEventListener("click", () => {
      requested = !requested;
      sync();
    }, { signal });
    paint(0);
    sync();
    return () => {
      controller.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
      videos.forEach(video => video.pause());
    };
  }, []);

  return (
    <figure className="pp-feature" ref={demo} aria-label="Leah asks Bella to help choose an outfit">
      <div className="pp-stage" aria-hidden="true">
        <img className="pp-wordmark" src="/pot-study/persopot-wordmark.png" width="648" height="144" alt=""/>

        <div className="pp-narrative">
          <div className="pp-chapter" data-pp-chapter="0">
            <p className="pp-headline">Two looks.<br/><em>One dinner.</em></p>
            <p className="pp-explainer">See both outfits on the same photo.</p>
          </div>
          <div className="pp-chapter" data-pp-chapter="1">
            <p className="pp-headline">Make a<br/><em>shortlist.</em></p>
            <p className="pp-explainer">Save both looks to a Pot and share one link.</p>
          </div>
          <div className="pp-chapter" data-pp-chapter="2">
            <p className="pp-headline">Ask a<br/><em>friend.</em></p>
            <p className="pp-explainer">Get a second opinion before you decide.</p>
          </div>
        </div>

        <div className="pp-visual">
          <div className="pp-pot">
            <div className="pp-pot-title">
              <span>Dinner Pot</span>
              <span className="pp-pot-count">2 looks</span>
            </div>
            <div className="pp-pot-link">
              <span className="pp-link-symbol">✓</span> Link ready to share
            </div>
          </div>
          <div className="pp-looks">
            <div className="pp-look pp-look-navy">
              <div className="pp-look-frame">
                <video muted playsInline loop preload="none" disablePictureInPicture poster="/pot-study/navy.jpg" data-pp-src="/pot-study/navy-motion.mp4"></video>
                <span className="pp-look-check pp-check-navy">✓</span>
              </div>
              <span className="pp-look-name">Navy</span>
            </div>
            <div className="pp-look pp-look-sage">
              <div className="pp-look-frame">
                <video muted playsInline loop preload="none" disablePictureInPicture poster="/pot-study/sage.jpg" data-pp-src="/pot-study/sage-motion.mp4"></video>
                <span className="pp-look-check pp-check-sage">✓</span>
                <span className="pp-pick"><span>✓</span> Leah’s pick</span>
              </div>
              <span className="pp-look-name">Sage</span>
            </div>
          </div>
        </div>

        <div className="pp-reply">
          <img src="/pot-study/bella.jpg" width="128" height="128" alt=""/>
          <div>
            <span className="pp-reply-author">Bella</span>
            <p>Sage. Love that neckline. <span>😍</span></p>
          </div>
        </div>
      </div>

      <div className="pp-controls" role="group" aria-label="Shortlist demo controls">
        {["Try on", "Shortlist", "Ask a friend"].map((label, i) => (
          <button key={label} type="button" className="pp-step" aria-pressed={i === 0}>{label}</button>
        ))}
        <button className="pp-play" type="button" aria-label="Play demo" data-paused="true"><span className="pp-play-icon" aria-hidden="true"/></button>
      </div>
      <figcaption className="pp-caption">
        Sample conversation · Silent AI try-on previews
        <span className="pp-sr-only">Leah saves navy and sage to a shared pot. Bella suggests sage and Leah chooses it.</span>
        <span className="pp-announcement pp-sr-only" aria-live="polite"/>
      </figcaption>
    </figure>
  );
}
