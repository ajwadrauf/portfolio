"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./recruiter-showcase.module.css";
import { recruiterCaseHref } from "@/lib/recruiterCases";
import { RecruiterOperations } from "./RecruiterOperations";
import { RecruiterSalesCase } from "./RecruiterSalesCase";
import { FirstQuoteExample, ModelReleaseEvidence, QACoaching } from "./RecruiterInterviewEvidence";
import { VeluneShowcase, WorkplaceAwards, WorkplaceExamples, WorkroomTour, type WorkplaceContent } from "./RecruiterPortfolioChapters";

const chapters = [
  { id: "campaign-production", label: "BadgeForge", short: "BadgeForge" },
  { id: "connections", label: "PersoPot MCP and model tests", short: "MCP + tests" },
  { id: "qa-coaching", label: "QA coaching", short: "QA" },
  { id: "first-quote", label: "First-quote growth", short: "Growth" },
  { id: "more-work", label: "More examples", short: "More" },
] as const;

type Chapter = (typeof chapters)[number];

const storeUrl = "https://apps.apple.com/ca/app/persopot/id6817541024";
const chromeUrl = "https://chromewebstore.google.com/detail/jbjmknhkoeokgbnmlkaopnlafmihghhp";
const wearable = "/homepage/persopot-navy.webp";
const appStoreImage = (path: string) => "https://is1-ssl.mzstatic.com/image/thumb/" + path + "/400x0w.jpg";

const appFlows = [
  {
    name: "Import",
    caption: "Save a garment from a product link or crop it out of a screenshot.",
    image: appStoreImage("PurpleSource211/v4/5f/5e/6b/5f5e6b2e-e837-ce92-ba8c-3fe91142dbf1/Add-a-screenshot.jpg"),
    alt: "PersoPot App Store screenshot of garment import from a screenshot",
  },
  {
    name: "Try it on",
    caption: "Preview the garment on your own photo. Keep the looks you want to compare.",
    image: appStoreImage("PurpleSource221/v4/95/07/2b/95072b0b-cfa5-c0c7-a90f-08fd7e490811/06-on-you.jpg"),
    alt: "PersoPot App Store screenshot of outfit try-on",
  },
  {
    name: "Build a look",
    caption: "Pair tops and bottoms from saved clothes, then try on a favourite combination.",
    image: appStoreImage("PurpleSource211/v4/c2/71/20/c27120ab-fdd5-89ce-4327-4fc88e82c997/02-pair.jpg"),
    alt: "PersoPot App Store screenshot of outfit pairing",
  },
  {
    name: "Ask a friend",
    caption: "Share a shortlist and get reactions on the specific outfit you’re deciding on.",
    image: appStoreImage("PurpleSource221/v4/ba/70/57/ba70576f-9e4e-ac57-0229-4613c666ac27/02-ask-a-friend.jpg"),
    alt: "PersoPot App Store screenshot of sharing a look for feedback",
  },
];

const models = [
  ["Check the photo", "Gemini Flash-Lite", "Checks whether the reference photo is usable and identifies visible garments."],
  ["Generate the try-on", "FLUX Virtual Try-On v2", "Creates the try-on from the garment and the shopper’s photo."],
  ["Change the scene", "FLUX.2 Max", "Handles changes to pose, background or framing."],
  ["Review the result", "Gemini 2.5 Pro", "Checks outfit fidelity in the version with additional quality review."],
  ["Verify similar finds", "Gemini Flash", "Checks that a suggested alternative resembles the requested garment."],
  ["Refine a detail", "OpenAI GPT Image", "Edits a selected area of a saved try-on."],
] as const;

const forgeSteps = [
  ["Brief", "Turn the campaign request into a brief the whole team can use."],
  ["Plan", "Match offers to the release calendar and apply a placement order the team can review."],
  ["Preview", "See the offer in its email layout while there’s still time to change it."],
  ["Check", "Catch missing tracking and long copy. Leave the final call with the reviewer."],
  ["Handoff", "Give production the HTML, tracking links and assets together."],
] as const;

function JumpLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className={styles.link} href={href} target="_blank" rel="noreferrer">{children}<span aria-hidden="true"> ↗</span></a>;
}

function Section({ chapter, title, detail, label, children }: { chapter: Chapter; title: string; detail?: string; label?: string; children: ReactNode }) {
  const { id } = chapter;
  return (
    <section id={id} aria-labelledby={id + "-title"} className={styles.chapter}>
      <header className={styles.sectionHeading}>
        {label ? <p className={styles.label}>{label}</p> : null}
        <h2 id={id + "-title"}>{title}</h2>
        {detail ? <p>{detail}</p> : null}
      </header>
      {children}
    </section>
  );
}

function GalleryFeature({ id, title, detail, children }: { id: string; title: string; detail: string; children: ReactNode }) {
  return (
    <article id={id} className={styles.galleryFeature} aria-labelledby={id + "-title"}>
      <header className={styles.projectHeading}>
        <h3 id={id + "-title"}>{title}</h3>
        <p>{detail}</p>
      </header>
      {children}
    </article>
  );
}

function ChapterIndex() {
  const [active, setActive] = useState<string>(chapters[0].id);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = chapters.flatMap(({ id }) => {
      const section = document.getElementById(id);
      return section ? [section] : [];
    });
    let frame = 0;
    function measure() {
      const threshold = Math.min(230, window.innerHeight * 0.28);
      const current = [...sections].reverse().find(section => section.getBoundingClientRect().top <= threshold);
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActive((atBottom ? sections[sections.length - 1] : current)?.id ?? chapters[0].id);
    }
    function queue() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    }
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    queue();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  useEffect(() => {
    const rail = navRef.current;
    const item = rail?.querySelector<HTMLElement>("[aria-current=location]");
    if (rail && item && rail.scrollWidth > rail.clientWidth) {
      rail.scrollLeft += item.getBoundingClientRect().left - rail.getBoundingClientRect().left
        - (rail.clientWidth - item.clientWidth) / 2;
    }
  }, [active]);

  const position = chapters.findIndex(chapter => chapter.id === active) + 1;
  return (
    <nav ref={navRef} aria-label="Presentation sections" className={styles.index}>
      <div className={styles.indexTitle}>Contents <span>{position} / {chapters.length}</span></div>
      <div className={styles.indexLinks}>
        {chapters.map(({ id, label, short }) => (
          <a key={id} href={"#" + id} aria-label={label} aria-current={active === id ? "location" : undefined}>
            <span className={styles.fullLabel}>{label}</span><span aria-hidden="true" className={styles.shortLabel}>{short}</span>
          </a>
        ))}
      </div>
      <div aria-hidden="true" className={styles.progress}><span style={{ width: (position / chapters.length * 100) + "%" }} /></div>
    </nav>
  );
}

function WindowBar({ name, label }: { name: string; label: string }) {
  return <div className={styles.windowBar}><span aria-hidden="true" className={styles.windowDots}>● ● ●</span><b>{name}</b><span>{label}</span></div>;
}

function ForgeDemo({ projectName }: { projectName: string }) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [tracked, setTracked] = useState(false);
  const [copyAccepted, setCopyAccepted] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (step === 3 && !copyAccepted) { setCopyAccepted(true); setTracked(true); }
      else if (step === forgeSteps.length - 1) setPlaying(false);
      else setStep(step + 1);
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [playing, step, copyAccepted]);

  function select(next: number) {
    setPlaying(false);
    setStep(next);
  }

  return (
    <div className={styles.demo}>
      <WindowBar name={projectName} label="Demo · fictional campaign" />
      <div className={styles.stepRail} role="group" aria-label={projectName + " steps"}>
        {forgeSteps.map(([name], i) => (
          <button type="button" key={name} aria-pressed={i === step} onClick={() => select(i)}>{name}</button>
        ))}
      </div>
      <div key={step} className={styles.forgeStage}>
        {step === 0 && (
          <div className={styles.brief}>
            <h3>Weekend favourites</h3>
            <dl>
              <div><dt>Requested by</dt><dd>Retail marketing</dd></div>
              <div><dt>Release slot</dt><dd>Saturday morning</dd></div>
              <div><dt>Offer</dt><dd>20% off the weekend edit</dd></div>
              <div><dt>Channels</dt><dd>Email, web, social, push</dd></div>
            </dl>
          </div>
        )}
        {step === 1 && (
          <div className={styles.brief}>
            <h3>Saturday campaign</h3>
            <ol className={styles.lines}>
              <li><span>01</span><b>Weekend favourites</b><small>Lead placement</small></li>
              <li><span>02</span><b>Back in stock</b><small>Supporting offer</small></li>
              <li><span>03</span><b>Member picks</b><small>Supporting offer</small></li>
            </ol>
          </div>
        )}
        {step === 2 && (
          <div className={styles.emailSample}>
            <span>THE WEEKEND EDIT</span><strong>Weekend<br />favourites.</strong><span>20% off selected items</span><b>Shop the edit <span aria-hidden="true">↗</span></b>
          </div>
        )}
        {step === 3 && (
          <div className={styles.brief}>
            <h3>Review before release</h3>
            <div className={styles.copyCheck} aria-live="polite">
              <b>{copyAccepted ? "Subject line approved" : "AI copy check · sample"}</b>
              <p>{copyAccepted ? "20% off selected weekend favourites" : "“20% off sitewide” overstates the offer. The brief says selected items."}</p>
              {!copyAccepted && <button type="button" className={styles.fix} onClick={() => setCopyAccepted(true)}>Use suggested wording</button>}
            </div>
            <ul className={styles.lines}>
              <li><span aria-hidden="true">✓</span><b>Copy fits the layout</b><small>Passed</small></li>
              <li><span aria-hidden="true">✓</span><b>Offer dates match</b><small>Passed</small></li>
              <li><span aria-hidden="true">{tracked ? "✓" : "!"}</span><b>Destination tracking</b><small>{tracked ? "Added" : "Missing"}</small></li>
            </ul>
            {!tracked && <button type="button" className={styles.fix} onClick={() => setTracked(true)}>Add tracking</button>}
          </div>
        )}
        {step === 4 && (
          <div className={styles.brief}>
            <h3>Production package</h3>
            <ul className={styles.lines}>
              <li><span aria-hidden="true">↳</span><b>Campaign HTML</b><small>Email template</small></li>
              <li><span aria-hidden="true">↳</span><b>Tracked links</b><small>Destination sheet</small></li>
              <li><span aria-hidden="true">↳</span><b>Creative assets</b><small>Release folder</small></li>
            </ul>
          </div>
        )}
      </div>
      <div className={styles.demoFoot}>
        <span aria-live={playing ? "off" : "polite"}>{forgeSteps[step][1]}</span>
        <div className={styles.demoButtons}>
          <button type="button" onClick={() => {
            if (playing) { setPlaying(false); return; }
            setStep(0);
            setTracked(false);
            setCopyAccepted(false);
            setPlaying(true);
          }}>{playing ? "Pause" : step === 0 ? "▶ Play walkthrough" : "↻ Replay"}</button>
          {step < forgeSteps.length - 1 && <button type="button" onClick={() => select(step + 1)}>Next <span aria-hidden="true">→</span></button>}
        </div>
      </div>
    </div>
  );
}

function AppDemo() {
  const [selected, setSelected] = useState(0);
  const flow = appFlows[selected];
  return (
    <div className={styles.appDemo}>
      <div className={styles.appChoices}>
        <div className={styles.appSteps} role="group" aria-label="PersoPot app flows">
          {appFlows.map(({ name }, i) => <button type="button" key={name} aria-pressed={i === selected} onClick={() => setSelected(i)}>{name}<span aria-hidden="true">↗</span></button>)}
        </div>
        <p aria-live="polite">{flow.caption}</p>
        <JumpLink href={storeUrl}>View on the App Store</JumpLink>
      </div>
      <figure key={flow.name} className={styles.phoneFigure}>
        <img loading="lazy" src={flow.image} alt={flow.alt} width={400} height={866} />
        <figcaption>App Store preview</figcaption>
      </figure>
    </div>
  );
}

function ModelMap() {
  return (
    <div className={styles.models}>
      <h4>What the models do</h4>
      <dl>
        {models.map(([name, model, description]) => (
          <div key={name}>
            <dt>{name}<span>{model}</span></dt>
            <dd>{description}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Connections() {
  const [channel, setChannel] = useState<"chrome" | "chat">("chat");
  const [step, setStep] = useState(0);
  return (
    <div className={styles.demo}>
      <div className={styles.stepRail} role="group" aria-label="Ways to use PersoPot">
        <button type="button" aria-pressed={channel === "chrome"} onClick={() => { setChannel("chrome"); setStep(0); }}>Chrome extension</button>
        <button type="button" aria-pressed={channel === "chat"} onClick={() => { setChannel("chat"); setStep(0); }}>ChatGPT connection (MCP)</button>
      </div>
      {channel === "chrome" ? (
        <div className={styles.chromeStage}>
          <img src={wearable} loading="lazy" width={170} height={212} alt="Navy outfit from a PersoPot product example" />
          <div className={styles.chromePanel}>
            <p className={styles.label}>Extension flow · demo</p>
            <h3>{step ? "Saved to PersoPot" : "Save from a retailer tab"}</h3>
            <p>{step ? "The outfit is now in your private wardrobe. Open it in PersoPot when you’re ready to try it on." : "Choose the item you want to keep. You decide when to run a try-on."}</p>
            <button type="button" className={styles.fix} onClick={() => setStep(step ? 0 : 1)}>{step ? "Reset demo" : "Save to PersoPot"}</button>
            <JumpLink href={chromeUrl}>Chrome Web Store</JumpLink>
          </div>
        </div>
      ) : (
        <div className={styles.chatStage}>
          <p className={styles.label}>MCP pilot · fictional wardrobe replay</p>
          <p className={styles.bubble}>Pair the navy top with something in my saved clothes.</p>
          <div className={styles.chatReply} aria-live="polite">
            <b>{step === 0 ? "Find an outfit from the wardrobe" : step === 1 ? "Navy top + cream trousers" : "Saved to Shopping Picks"}</b>
            <p>{step === 0 ? "The pilot checks the signed-in account, then calls a tool I built to find pairings in that shopper’s saved clothes." : step === 1 ? "A light neutral makes the top the focus. The shopper chooses whether to save the pair." : "In the pilot, a confirmed save writes to the same account record the app reads."}</p>
            <button type="button" className={styles.fix} onClick={() => setStep((step + 1) % 3)}>{step === 0 ? "Show pairing" : step === 1 ? "Save the look" : "Reset demo"}</button>
          </div>
        </div>
      )}
    </div>
  );
}

// Connected stages are grouped from the saved, completed Chalk + Oxblood run.
// Each edge follows an input connection in that run’s ComfyUI graph.
const graphNodes = [
  { label: "Movement clip", type: "Load Video", detail: "Start from a reference motion clip to guide where people walk and when they cross." },
  { label: "Trace the poses", type: "SDPose + detector", detail: "Split and resize the clip, detect the people, pull out their joint positions, then draw the poses frame by frame." },
  { label: "Wardrobe + set", type: "Load Image × 3", detail: "Feed in three still references for the looks and setting. They enter Seedance independently of the movement guide." },
  { label: "Pose guide", type: "Create Video", detail: "Turn the traced frames into a short motion guide. The guide goes into the video model alongside the reference stills." },
  { label: "Render the shot", type: "Seedance 2.5", detail: "Render the references as a four-second, 9:16 clip. This run used the 1080p setting." },
  { label: "Save the take", type: "Save Video", detail: "Export the result as an MP4 for review. Check eyes, wardrobe continuity and footwork before using the take in the edit." },
];

const graphPaths = ["M 15 32 V 45", "M 30 60 H 35", "M 65 60 H 70", "M 65 17 H 85 V 45", "M 85 76 V 90"];

const stillNodes = [
  { label: "Original still", type: "Load Image", detail: "Start with the existing wardrobe frame. It also feeds straight into the comparison." },
  { label: "Accessory reference", type: "Load Image", detail: "Load a reference for the clutch you want to introduce." },
  { label: "Make the edit", type: "Qwen Image 2.1", detail: "The image-edit group takes both stills and a prompt to introduce the accessory." },
  { label: "Save the still", type: "Save Image", detail: "Save the revised frame and send it to the comparison node." },
  { label: "Compare", type: "Image Compare", detail: "Review the original and revised still side by side before using it as a reference." },
];
const stillPaths = ["M 15 32 V 38 H 50 V 45", "M 30 60 H 35", "M 65 60 H 70", "M 85 76 V 90", "M 30 15 H 95 V 91"];

function SocialGraph({ imageAvailable, graphAvailable }: { imageAvailable: boolean; graphAvailable: boolean }) {
  const [graph, setGraph] = useState<"motion" | "still">("motion");
  const [node, setNode] = useState(4);
  const motion = graph === "motion";
  const nodes = motion ? graphNodes : stillNodes;
  return (
    <div className={styles.social}>
      <div className={styles.graphChooser} role="group" aria-label="ComfyUI workflows">
        <button type="button" aria-pressed={motion} onClick={() => { setGraph("motion"); setNode(4); }}>Motion take</button>
        <button type="button" aria-pressed={!motion} onClick={() => { setGraph("still"); setNode(2); }}>Clutch edit</button>
      </div>
      <div className={styles.graphPane}>
        <WindowBar name={motion ? "Chalk + Oxblood" : "Clutch appearance"} label={motion ? "ComfyUI · completed run" : "ComfyUI · saved setup"} />
        <div className={styles.graph} data-graph={graph} role="group" aria-label="ComfyUI workflow stages">
          <svg viewBox="0 0 100 120" preserveAspectRatio="none" aria-hidden="true">
            {(motion ? graphPaths : stillPaths).map(path => <path key={path} d={path} />)}
          </svg>
          {nodes.map(({ label, type }, i) => (
            <button type="button" data-node={i} key={label} aria-pressed={node === i} onClick={() => setNode(i)}>
              <b>{label}</b><small>{type}</small>
            </button>
          ))}
        </div>
        <div className={styles.graphDetails} aria-live="polite"><b>{nodes[node].label}</b><p>{nodes[node].detail}</p></div>
        <div className={styles.graphFoot}><span>Stages grouped from the saved graph</span>{motion ? (graphAvailable && <a className={styles.link} href="/recruiter/comfy-graph" download>Download run graph ↓</a>) : <JumpLink href="https://cloud.comfy.org/#8e231a43-ccb1-4fd4-879b-341e8d5d6fb5">Open in Comfy Cloud</JumpLink>}</div>
      </div>
      {imageAvailable && motion && (
        <figure className={styles.socialShot}>
          <img src="/recruiter/social-frame" loading="lazy" width={270} height={480} alt="Frame from the completed PersoPot Chalk and Oxblood render" />
          <figcaption>Frame from the rendered take</figcaption>
        </figure>
      )}
    </div>
  );
}

export function RecruiterShowcase({ employer, role, projectName, result, imageAvailable, graphAvailable, workplace }: { employer: string; role: string; projectName: string; result: string; imageAvailable: boolean; graphAvailable: boolean; workplace: WorkplaceContent }) {
  const [forge, persopot, coaching, growth, more] = chapters;
  return (
    <main id="recruiter-main" className={styles.showcase}>
      <div className={styles.opening}>
        <header className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.label}>{employer} · {role}</p>
            <h1>Marketing AI<br />in practice.</h1>
            <p>How I build marketing workflows, help people use them independently, and decide what to test next.</p>
            <div className={styles.heroLinks}>
              <a href="#campaign-production" className={styles.start}>Start with BadgeForge <span aria-hidden="true">↓</span></a>
              <a href="#more-work" className={styles.browse}>Browse more examples <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <figure className={styles.heroWorkflow}>
            <figcaption>BadgeForge workflow</figcaption>
            <p>From brief to release</p>
            <ol>
              <li><b>Brief and plan</b><span>Offer and calendar</span></li>
              <li><b>Preview and check</b><span>Creative and tracking</span></li>
              <li><b>Hand off</b><span>Approved assets and HTML</span></li>
            </ol>
          </figure>
        </header>
      </div>

      <div className={styles.body}>
        <ChapterIndex />
        <div className={styles.chapters}>
          <Section chapter={forge} label="Loblaw · Adopted workflow" title="BadgeForge" detail="I built one workflow for campaign briefing, QA and production handoff. Marketers, reviewers and developers could work from the same approved offer.">
            <div className={styles.result}><b>About one day</b><span>{result}</span></div>
            <ForgeDemo projectName={projectName} />
            <a className={styles.fullCaseLink} href={recruiterCaseHref("badgeforge")}>Open the full BadgeForge workspace <span aria-hidden="true">↗</span></a>
          </Section>

          <Section chapter={persopot} label="PersoPot" title="MCP and model tests" detail="I built a signed-in MCP pilot for a shopper’s saved clothes. I also tested and released a change to the model that checks incoming photos.">
            <Connections />
            <ModelReleaseEvidence />
          </Section>

          <Section chapter={coaching} label="Loblaw · Enablement" title="A QA workflow a teammate runs" detail="I worked with an email tester to build a ChatGPT Enterprise assistant around the checks they already owned.">
            <QACoaching />
          </Section>

          <Section chapter={growth} label="Jobber · Proposed experiment" title="Which ads lead to a first quote?" detail="Group ads by the customer need they speak to. Then compare which messages bring in trial customers who go on to send a quote.">
            <FirstQuoteExample />
          </Section>

          <Section chapter={more} title="More examples">
            <nav className={styles.galleryJump} aria-label="More examples by topic">
              <a href="#workroom">Campaign production <span aria-hidden="true">↓</span></a>
              <a href="#persopot">PersoPot <span aria-hidden="true">↓</span></a>
              <a href="#loblaw-more">AI at work <span aria-hidden="true">↓</span></a>
            </nav>

            <div className={styles.galleryGrid}>
              <GalleryFeature id="workroom" title="The Workroom" detail="A creative workspace for making, adapting and reviewing campaign assets.">
                <WorkroomTour />
              </GalleryFeature>
              <GalleryFeature id="velune" title="VELUNE" detail="An independent campaign, from packaging design to artwork and film.">
                <VeluneShowcase />
              </GalleryFeature>

              <GalleryFeature id="persopot" title="PersoPot app" detail="Follow an outfit from a saved garment to a try-on and a friend’s feedback.">
                <AppDemo />
                <ModelMap />
              </GalleryFeature>
              <GalleryFeature id="social-production" title="PersoPot social production" detail="Explore the ComfyUI stages behind a motion render and a product edit.">
                <SocialGraph imageAvailable={imageAvailable} graphAvailable={graphAvailable} />
              </GalleryFeature>
            </div>

            <section id="discovery" className={styles.discovery} aria-labelledby="discovery-title">
              <h3 id="discovery-title">Search and discovery</h3>
              <dl>
                <div><dt>On PersoPot today</dt><dd>Search-friendly homepage, crawlable FAQ and a public sitemap.</dd></div>
                <div><dt>Next experiment</dt><dd>Publish guides for photo try-ons and outfit comparison. Measure which searches lead to a first try-on.</dd></div>
              </dl>
            </section>

            <section id="loblaw-more" className={styles.workplaceGallery} aria-labelledby="workplace-gallery-title">
              <header className={styles.projectHeading}>
                <h3 id="workplace-gallery-title">{workplace.title}</h3>
                <p>Reporting, capacity planning and helping teams use AI in their day-to-day work.</p>
              </header>
              <WorkplaceAwards awards={workplace.awards} />
              <div className={styles.galleryGrid}>
                <RecruiterSalesCase />
                <RecruiterOperations />
              </div>
              <WorkplaceExamples examples={workplace.examples} />
            </section>
          </Section>
          <footer className={styles.footer}><a href="mailto:hello@ajwadrauf.com">hello@ajwadrauf.com</a><a href="#recruiter-main">Back to top ↑</a></footer>
        </div>
      </div>
    </main>
  );
}
