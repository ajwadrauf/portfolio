"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./recruiter-showcase.module.css";
import { recruiterCaseHref } from "@/lib/recruiterCases";
import { RecruiterOperations } from "./RecruiterOperations";
import { RecruiterSalesCase } from "./RecruiterSalesCase";
import { ModelReleaseEvidence, QACoaching, WorkDecisions } from "./RecruiterInterviewEvidence";
import { VeluneShowcase, WorkplaceAwards, WorkplaceExamples, WorkroomTour, type WorkplaceContent } from "./RecruiterPortfolioChapters";

import { FittingProvider, FittingRoom, InputRoutes } from "@/components/persopot/FittingRoom";
import { sampleImage, sampleSubject, suggestedSubject } from "./badgeforge-demo";

const chapters = [
  { id: "campaign-production", label: "BadgeForge", short: "BadgeForge" },
  { id: "connections", label: "PersoPot · MCP & try-on", short: "PersoPot" },
  { id: "qa-coaching", label: "QA coaching", short: "QA" },
  { id: "decisions", label: "Rollout decisions", short: "Decisions" },
  { id: "more-work", label: "More examples", short: "More" },
] as const;

type Chapter = (typeof chapters)[number];

const storeUrl = "https://apps.apple.com/ca/app/persopot/id6817541024";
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
  ["Brief", "The marketer, reviewer and developer start with the same approved offer."],
  ["Plan", "I use past placement data to help teams decide which offer to feature."],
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

function PlacementComparison() {
  const [matched, setMatched] = useState(false);
  // Fictional history. Matched clicks are a subset of the total for each offer.
  const offers = [
    { name: "Weekend favourites", clicks: 480, matched: 125 },
    { name: "Member picks", clicks: 620, matched: 90 },
  ];
  return (
    <div className={styles.placement}>
      <div className={styles.plotTitle}>
        <h3>Which offer gets the lead spot?</h3>
        <div role="group" aria-label="Compare historical placement">
          {["All positions", "Same position"].map((name,i) => <button key={name} type="button" aria-pressed={matched === Boolean(i)} onClick={() => setMatched(Boolean(i))}>{name}</button>)}
        </div>
      </div>
      <p>Sample click rate · {matched ? "Lead slot only, 5,000 deliveries per offer" : "All slots, 20,000 deliveries per offer"}</p>
      <div aria-live="polite">
        {offers.map(offer => {
          const clicks = matched ? offer.matched : offer.clicks;
          const rate = clicks / (matched ? 50 : 200);
          return <div key={offer.name} className={styles.plotRow}>
            <b>{offer.name}</b><span><i style={{ width: rate / 4 * 100 + "%" }} /></span>
            <strong>{rate.toFixed(1)}%</strong><small>{clicks} clicks</small>
          </div>;
        })}
        <p>{matched ? "Weekend favourites leads in the same slot. I’d test that order with a split audience before treating it as a win." : "Member picks leads overall. Before choosing, compare how often people clicked when each offer ran at the top."}</p>
      </div>
    </div>
  );
}

function ForgeDemo({ projectName, startAtCheck }: { projectName: string; startAtCheck: boolean }) {
  const [step, setStep] = useState(startAtCheck ? 3 : 0);
  const [playing, setPlaying] = useState(false);
  const [tracked, setTracked] = useState(false);
  const [copyAccepted, setCopyAccepted] = useState(false);
  const [approved, setApproved] = useState(false);
  const subject = copyAccepted ? suggestedSubject : sampleSubject;
  const ready = tracked && copyAccepted;
  const state = approved ? "Approved" : ready ? "Awaiting approval" : "Review needed";

  useEffect(() => {
    if (!playing || step >= 3) return;
    const timer = window.setTimeout(() => {
      if (step === 2) setPlaying(false);
      setStep(step + 1);
    }, 3900);
    return () => window.clearTimeout(timer);
  }, [playing, step]);

  function select(next: number) {
    setPlaying(false);
    setStep(next);
  }

  function reset(play: boolean) {
    setTracked(false);
    setCopyAccepted(false);
    setApproved(false);
    setStep(0);
    setPlaying(play);
  }

  return (
    <div className={styles.demo}>
      <WindowBar name={projectName} label="Fictional campaign" />
      <div className={styles.stepRail} role="group" aria-label={projectName + " steps"}>
        {forgeSteps.map(([name], i) => (
          <button type="button" key={name} aria-pressed={i === step} onClick={() => select(i)}>{name}</button>
        ))}
        <span className={styles.reviewState} data-ready={approved}>{state}</span>
      </div>
      <div key={step} className={styles.forgeStage}>
        {step === 0 && (
          <div className={styles.briefLayout}>
            <div className={styles.brief}>
              <h3>Weekend favourites</h3>
              <dl>
                <div><dt>Owner</dt><dd>Retail marketing</dd></div>
                <div><dt>Release</dt><dd>Saturday morning</dd></div>
                <div><dt>Offer</dt><dd>20% off <b>selected items</b></dd></div>
                <div><dt>Channels</dt><dd>Email, web, social, push</dd></div>
              </dl>
            </div>
            <div className={styles.art}><img src={sampleImage} alt="Raspberry ganache carton for the fictional weekend offer" /></div>
          </div>
        )}
        {step === 1 && <PlacementComparison />}
        {step === 2 && (
          <div className={styles.preview}>
            <p><b>Subject</b> {subject}</p>
            <div className={styles.emailSample}>
              <span>THE WEEKEND EDIT</span><strong>Weekend<br />favourites.</strong><span>20% off selected items</span><b>Shop the edit <span aria-hidden="true">↗</span></b>
              <img src={sampleImage} alt="" />
            </div>
          </div>
        )}
        {step === 3 && (
          <div className={styles.checks} aria-live="polite">
            <div>
              <p className={styles.label}>AI copy check · Sample</p>
              <h3>{copyAccepted ? "Offer matches" : "Scope mismatch"}</h3>
              <p>“{subject}”</p>
              <p>{copyAccepted ? "The revision keeps the restriction in the brief." : "The brief limits the discount to selected items."}</p>
              {!copyAccepted && <button type="button" className={styles.fix} onClick={() => setCopyAccepted(true)}>Use suggested wording</button>}
            </div>
            <div>
              <p className={styles.label}>Rule check · Destination</p>
              <h3>{tracked ? "Link tracked" : "Missing tracking"}</h3>
              <p>{tracked ? "The link now identifies the weekend campaign." : "The link opens the right page but has no campaign ID."}</p>
              <code>{tracked ? "?utm_campaign=weekend-edit" : "/weekend"}</code>
              {!tracked && <button type="button" className={styles.fix} onClick={() => setTracked(true)}>Add tracking</button>}
            </div>
          </div>
        )}
        {step === 4 && (
          <div className={styles.brief} aria-live="polite">
            <h3>{approved ? "Ready for production" : "Handoff on hold"}</h3>
            {approved ? <>
              <p>{subject}</p>
              <ul className={styles.lines}>
                <li><span>✓</span><b>Campaign HTML</b><small>Approved copy</small></li>
                <li><span>✓</span><b>Tracked links</b><small>Link plan</small></li>
                <li><span>✓</span><b>Creative assets</b><small>Release folder</small></li>
              </ul>
            </> : <>
              <p>{ready ? "The reviewer still needs to approve the package." : [!copyAccepted && "Review the offer wording.", !tracked && "Add tracking."].filter(Boolean).join(" ")}</p>
              <button type="button" className={styles.fix} onClick={() => select(3)}>Return to checks</button>
            </>}
          </div>
        )}
      </div>
      <div className={styles.demoFoot}>
        <span aria-live={playing ? "off" : "polite"}>{step === 3 ? approved ? "Approved by the reviewer." : ready ? "Both checks are clear. The reviewer makes the final call." : "Resolve both findings before approving the handoff." : step === 4 && !approved ? "The team only receives approved files." : forgeSteps[step][1]}</span>
        <div className={styles.demoButtons}>
          {step < 3 && <button type="button" onClick={() => setPlaying(!playing)}>{playing ? "Pause" : step === 0 ? "▶ Play walkthrough" : "Play to review"}</button>}
          {step >= 3 && <button type="button" onClick={() => reset(false)}>Reset</button>}
          {step < 3 && <button type="button" onClick={() => select(step+1)}>Next →</button>}
          {step === 3 && <button type="button" disabled={!ready} onClick={() => { setApproved(true); select(4); }}>{approved ? "View handoff" : "Approve handoff"}</button>}
          {step === 4 && approved && <button type="button" onClick={() => reset(true)}>↻ Replay</button>}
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

export function RecruiterShowcase({ interview, employer, role, projectName, result, imageAvailable, graphAvailable, workplace }: { interview?: ReactNode; employer: string; role: string; projectName: string; result: string; imageAvailable: boolean; graphAvailable: boolean; workplace: WorkplaceContent }) {
  const [forge, persopot, coaching, decisions, more] = chapters;
  const [reviewRun, setReviewRun] = useState(0);
  return (
    <main id="recruiter-main" className={styles.showcase}>
      {interview}
      <div id="selected-work" className={interview ? styles.selected : styles.opening}>
        <header className={styles.hero}>
          <div className={styles.heroCopy}>
            {interview ? (
              <h2>Selected work</h2>
            ) : (
              <>
                <p className={styles.label}>{employer} · {role}</p>
                <h1>Marketing AI<br /><em>in practice.</em></h1>
              </>
            )}
            <p>I build tools with the people who run campaigns. Here’s how we catch a misleading subject line, test a model change and put a reviewer in control.</p>
            <div className={styles.heroLinks}>
              <a href="#campaign-production" className={styles.start}>Start with BadgeForge <span aria-hidden="true">↓</span></a>
              <a href="#more-work" className={styles.browse}>Explore the work <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <a className={styles.proof} href="#campaign-production" onClick={() => setReviewRun(n => n+1)}>
            <span className={styles.proofTop}>BadgeForge <small>Sample review</small></span>
            <span className={styles.proofPaper}>
              <small>Draft subject line</small>
              <strong>20% off <s>sitewide</s></strong>
              <span>Approved offer <b>Selected items only</b></span>
            </span>
            <span className={styles.proofFoot}>Review the mismatch <span aria-hidden="true">↘</span></span>
          </a>
        </header>
      </div>

      <div className={styles.body}>
        <ChapterIndex />
        <div className={styles.chapters}>
          <Section chapter={forge} label="01 / Loblaw · Adopted local workflow" title="BadgeForge" detail="A late change used to send people back through files and email threads. I built one record for the offer, creative, checks and developer handoff.">
            <div className={styles.result}><b>About one day</b><span>{result}</span></div>
            <ForgeDemo key={reviewRun} projectName={projectName} startAtCheck={reviewRun > 0} />
            <div className={styles.caseLinks}>
              <a className={styles.fullCaseLink} href={recruiterCaseHref("badgeforge")}>Open the full BadgeForge workspace →</a>
              <a className={styles.fullCaseLink} href="#connections">Next · PersoPot ↓</a>
            </div>
          </Section>

          <Section chapter={persopot} label="02 / Independent product · Web and iOS" title="PersoPot" detail="I built a fitting room for clothes people find online. My ChatGPT pilot can suggest a pairing from saved clothes. The shopper decides what gets saved.">
            <FittingProvider>
            <nav className={styles.potLinks} aria-label="PersoPot shortcuts">
              <a href="#pot-mcp">Integrations</a><a href="#pot-lab">Try-on</a><a href="#pot-test">Model tests</a><a href="/persopot#pip" target="_blank" rel="noreferrer">Pip prototype ↗</a><a href="/persopot" target="_blank" rel="noreferrer">Full case study ↗</a>
            </nav>
            <div id="pot-mcp" className={styles.potAnchor}><InputRoutes pilotFirst /></div>
            <div id="pot-lab" className={styles.potAnchor}>
              <h3 className={styles.potTitle}>Three inputs, one fitting</h3>
              <FittingRoom />
            </div>
            </FittingProvider>
            <div id="pot-test" className={styles.potAnchor}><ModelReleaseEvidence /></div>
          </Section>

          <Section chapter={coaching} label="03 / Loblaw · Coaching" title="A tester now runs the checks" detail="We built a QA assistant around a teammate’s own checklist. Here’s one example of a decision they still make.">
            <QACoaching />
          </Section>

          <Section chapter={decisions} label="04 / Working across teams" title="Decisions behind the work">
            <WorkDecisions />
          </Section>

          <Section chapter={more} label="05 / Selected projects" title="More examples">
            <nav className={styles.galleryJump} aria-label="More examples by topic">
              <a href="#weekly-sales-update">Weekly report ↓</a>
              <a href="#loblaw-operations">Capacity planner ↓</a>
              <a href="#workroom">Campaign production ↓</a>
              <a href="#persopot">PersoPot &amp; ComfyUI ↓</a>
            </nav>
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
              <p>I made product questions accessible through a public FAQ and sitemap. <a className={styles.link} href="https://persopot.com/" target="_blank" rel="noreferrer">Visit PersoPot ↗</a></p>
            </section>
          </Section>
          <footer className={styles.footer}><a href="mailto:hello@ajwadrauf.com">hello@ajwadrauf.com</a><a href="#recruiter-main">Back to top ↑</a></footer>
        </div>
      </div>
    </main>
  );
}
