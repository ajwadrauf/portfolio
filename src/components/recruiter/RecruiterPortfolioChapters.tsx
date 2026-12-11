"use client";

import { useState } from "react";
import styles from "./recruiter-showcase.module.css";
import { recruiterCaseHref } from "@/lib/recruiterCases";

export type WorkplaceContent = {
  title: string;
  awards: Array<{ name: string; distinction: string; tone: "gold" | "silver" }>;
  examples: Array<{ title: string; detail: string }>;
};

const workroomTools = [
  {
    name: "Product Shots",
    caption: "Apply artwork to a measured 3D carton and export the angles the campaign needs.",
    href: "/ai-studio/packshots",
    image: "/homepage/studio-packshot.jpg",
    alt: "A VELUNE packshot preview from The Workroom",
  },
  {
    name: "Campaigns",
    caption: "Build a brief around a product and adapt the same creative idea for different placements.",
    href: "/ai-studio/studio",
    image: "/studio/velune/campaign-flow/storefront.webp",
    alt: "Raspberry Ganache storefront output from the VELUNE campaign workflow",
  },
  {
    name: "Motion",
    caption: "Plan the camera, references and sound together before generating a shot.",
    href: "/ai-studio/ads",
    image: "/studio/velune/contact-sheet.jpg",
    alt: "Blender camera-study contact sheet for the VELUNE film",
  },
  {
    name: "Creative Flows",
    caption: "Inspect the ComfyUI and Figma Weave workflows and compare what they did to the same carton.",
    href: "/ai-studio/workflows",
    image: "/studio/velune/workflows/comfy-graph.webp",
    alt: "Exported ComfyUI graph used in the VELUNE carton study",
  },
  {
    name: "Review",
    caption: "Review a version, capture what needs to change and keep the reasoning with the asset.",
    href: "/ai-studio/review",
    image: "/studio/velune/delivery/carton-after.jpg",
    alt: "Finished VELUNE film frame with the corrected raspberry carton",
  },
] as const;

const deliveryViews = [
  { name: "Campaign still", context: "Make the filled centres the reveal, then give the brand and headline room to read." },
  { name: "Carton correction", context: "The video model brought back the flat proxy. I kept the edit and restored the selected carton artwork." },
  { name: "Finished film", context: "The 15-second cut combines the Blender camera plan, H3 picture, corrected artwork and the mixed ElevenLabs voiceover." },
] as const;

export function WorkplaceAwards({ awards }: { awards: WorkplaceContent["awards"] }) {
  if (!awards.length) return null;
  return (
    <ul className={styles.recognition} aria-label="Workplace recognition">
      {awards.map(({ name, distinction, tone }) => (
        <li key={name} className={styles.award} data-tone={tone}>
          <span aria-hidden="true" className={styles.medal}>
            <span className={styles.ribbon} />
            <span className={styles.medallion}><i>{tone === "gold" ? "✦" : "2"}</i></span>
          </span>
          <div>
            <b>{name}</b>
            <span>{distinction}</span>
            {name === "AI Hackathon 2nd Place" && (
              <a className={styles.awardCaseLink} href={recruiterCaseHref("weekly-sales-update")}>Case study <span aria-hidden="true">↗</span></a>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function WorkplaceExamples({ examples }: { examples: WorkplaceContent["examples"] }) {
  if (!examples.length) return null;
  const topics = examples.map(example => example.title === "AI vendor evaluation" ? {
    title: "AI vendor platform assessment",
    detail: "Compare how a platform handles revisions, what each approved asset costs, and who owns review and support. Ask for written clarity on usage rights and data handling.",
  } : example);
  return (
    <div id="coaching-and-ownership" className={styles.workplaceExamples}>
      <h3>How I help the team use AI</h3>
      <dl>
        {topics.map(({ title, detail }) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function WorkroomTour() {
  const [selected, setSelected] = useState(0);
  const tool = workroomTools[selected];
  return (
    <div className={styles.workroomTour}>
      <div className={styles.tourBar}><b>The Workroom</b><a href="/ai-studio" target="_blank" rel="noreferrer">Open workspace <span aria-hidden="true">↗</span></a></div>
      <div className={styles.toolRail} role="group" aria-label="Workroom tools">
        {workroomTools.map(({ name }, i) => (
          <button key={name} type="button" aria-controls="workroom-preview" aria-pressed={i === selected} onClick={() => setSelected(i)}>{name}</button>
        ))}
      </div>
      <div id="workroom-preview" className={styles.toolPreview} aria-live="polite">
        <figure key={tool.name} className={styles.toolImage} data-tool={selected}>
          <img src={tool.image} alt={tool.alt} loading="lazy" />
        </figure>
        <div className={styles.toolDescription}>
          <h3>{tool.name}</h3>
          <p>{tool.caption}</p>
          <a className={styles.link} href={tool.href} target="_blank" rel="noreferrer">Open {tool.name} <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </div>
  );
}

export function VeluneShowcase() {
  const [selected, setSelected] = useState(0);
  return (
    <div className={styles.veluneShowcase}>
      <div className={styles.tourBar}><b>VELUNE <span>Wonder within.</span></b><a href="/velune" target="_blank" rel="noreferrer">Full case study <span aria-hidden="true">↗</span></a></div>
      <div className={styles.deliveryRail} role="group" aria-label="VELUNE campaign examples">
        {deliveryViews.map(({ name }, i) => (
          <button key={name} type="button" aria-controls="velune-deliverable" aria-pressed={i === selected} onClick={() => setSelected(i)}>{name}</button>
        ))}
      </div>
      <div id="velune-deliverable" className={styles.veluneFrame}>
        {selected === 0 && <img className={styles.veluneStill} src="/studio/velune/delivery/velune-campaign-still.png" alt="VELUNE campaign still with three filled chocolates and the Wonder within headline" width={1920} height={1080} loading="lazy" />}
        {selected === 1 && (
          <div className={styles.veluneCompare}>
            <figure>
              <img src="/studio/velune/delivery/carton-before.jpg" loading="lazy" alt="Original H3 frame with flat proxy artwork on the raspberry carton" />
              <figcaption>Before · Proxy artwork</figcaption>
            </figure>
            <figure>
              <img src="/studio/velune/delivery/carton-after.jpg" loading="lazy" alt="Finished frame with the chosen raspberry carton artwork restored" />
              <figcaption>After · Restored carton</figcaption>
            </figure>
          </div>
        )}
        {selected === 2 && (
          <video aria-label="VELUNE finished campaign film" controls playsInline preload="none" poster="/studio/velune/delivery/film-poster.jpg">
            <source src="/studio/velune/delivery/velune-film-final.mp4" type="video/mp4" />
            <a href="/studio/velune/delivery/velune-film-final.mp4">Watch the finished film</a>
          </video>
        )}
      </div>
      <div className={styles.veluneCaption}>
        <p aria-live="polite">{deliveryViews[selected].context}</p>
        <a href="/velune#campaign-assembly" target="_blank" rel="noreferrer">Explore the campaign workflow <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  );
}
