"use client";

import { createContext, useContext, useState, type CSSProperties, type ReactNode } from "react";
import s from "./FittingRoom.module.css";

const get = (name: string) => "/pot-story/" + name + ".webp";
const looks = [
  { top: "Olive blouse", piece: "guide-olive-blouse", photo: "leah-original",
    pants: ["Ivory", "Black"], cutouts: ["guide-ivory-trousers","guide-black-trousers"], results: ["guide-look-ivory","guide-look-black"] },
  { top: "Navy polo", piece: "guide-men-navy-polo", photo: "guide-men-original",
    pants: ["Ecru", "Charcoal"], cutouts: ["guide-men-ecru-trousers","guide-men-charcoal-trousers"], results: ["guide-men-look-ecru","guide-men-look-charcoal"] }
];
const nodes = [
  ["Check the inputs","Gemini 3.5 Flash-Lite","I check the photo for a visible face and identify the pieces in the outfit. The shopper can drop an unwanted layer before the try-on."],
  ["Try it on","FLUX Virtual Try-On v2","I send the selected outfit and the shopper’s photo together. The base try-on comes first. A separate FLUX.2 Max edit can change the pose or setting."],
  ["Review the result","Gemini 2.5 Pro","For try-ons with extra checks, I compare the result with the requested pieces. If a scene edit changes the clothes, I keep the base image for review."]
];
function Wires({join=false}:{join?:boolean}){
  const paths=join?["M0 16.67 C52 16.67,46 50,100 50","M0 50 H100","M0 83.33 C52 83.33,46 50,100 50"]:["M0 50 H100"];
  return <svg className={s.wires} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    {paths.map(d=><path key={d} d={d} vectorEffect="non-scaling-stroke" pathLength="100"/>)}
  </svg>
}

const FittingContext=createContext<{
  profile: number; trouser: number; cut: number;
  pick: (person:number,bottom:number)=>void;
  reveal: (amount:number)=>void;
} | null>(null);

export function FittingProvider({children}:{children:ReactNode}){
  const [profile, choose] = useState(0);
  const [trouser, swap] = useState(0);
  const [cut, reveal] = useState(0);
  const pick = (person:number,bottom:number) => { choose(person); swap(bottom); reveal(0); };
  return <FittingContext.Provider value={{profile,trouser,cut,reveal,pick}}>{children}</FittingContext.Provider>;
}

function useFitting(){
  const fitting=useContext(FittingContext);
  if(!fitting)throw new Error("Missing fitting room provider");
  return fitting;
}

export function FittingRoom(){
  const {profile,trouser,cut,reveal,pick}=useFitting();
  const [stage,select]=useState(1);
  const look=looks[profile];
  const desc=look.top+" with "+look.pants[trouser].toLowerCase()+" trousers";
  return <div id="sample-fitting" className={s.lab} role="group" aria-label="Interactive PersoPot fitting room">
    <header className={s.bar}>
      <span><i/> Fitting room</span>
      <div role="group" aria-label="Sample looks">
        {looks.map((l,i)=><button key={l.top} type="button" aria-pressed={i===profile} onClick={()=>pick(i,trouser)}>{l.top}</button>)}
      </div>
    </header>
    <div className={s.stage}>
      <div className={s.sources}>
        <div className={s.item}>
          <div className={s.thumb}><img src={get(look.photo)} alt="Original sample photo" /></div>
          <div><small>From photos</small><strong>Saved photo</strong></div>
        </div>
        <div className={s.item}>
          <div className={s.thumb}><img src={get(look.piece)} alt={look.top} /></div>
          <div><small>From a store</small><strong>{look.top}</strong></div>
        </div>
        <div className={s.item}>
          <div className={s.thumb} key={look.pants[trouser]}><img src={get(look.cutouts[trouser])} alt={look.pants[trouser]+" trousers"} /></div>
          <div><small>From Closet</small><strong>Trousers</strong>
            <div className={s.swatches} role="group" aria-label="Swap trousers">
              {look.pants.map((name,i)=><button key={name} aria-pressed={i===trouser} type="button" onClick={()=>pick(profile,i)}><i data-dark={i===1}/>{name}</button>)}
            </div>
          </div>
        </div>
      </div>
      <Wires key={desc} join/>
      <div className={s.steps} role="group" aria-label="Explore the model steps">
        {nodes.map(([action,model],i)=><button key={action} type="button" onClick={()=>select(i)} aria-pressed={i===stage}>
          <span>0{i+1}</span><b>{action}</b><small>{model}</small>
        </button>)}
      </div>
      <Wires key={desc+stage}/>
      <div className={s.result}>
        <div className={s.image} style={{"--cut":cut+"%"} as CSSProperties}>
          <img src={get(look.results[trouser])} alt={"Sample try-on of "+desc} key={desc}/>
          <img src={get(look.photo)} className={s.original} alt="" />
          <span className={s.tag}>{cut===100?"Original":cut===0?"Try-on":"Compare"}</span>
          <div className={s.divider} aria-hidden="true"><b>↔</b></div>
          <input type="range" min="0" max="100" value={cut} onChange={e=>reveal(+e.target.value)} aria-label="Reveal original photo" aria-valuetext={cut+"% original photo"} />
        </div>
        <button type="button" className={s.compare} onClick={()=>reveal(cut===100?0:100)}>{cut===100?"Show try-on":"Show original"} <span aria-hidden>↔</span></button>
      </div>
    </div>
    <div className={s.readout} aria-live="polite">
      <div><small>Step 0{stage+1} / 03</small><strong>{nodes[stage][1]}</strong></div>
      <p>{nodes[stage][2]}</p>
    </div>
    <p className={s.note}>App samples · Select a step to see what it does. Drag across the photo to compare. No live generation.</p>
  </div>
}

const entryPoints=[
  {name:"Product link",label:"Retailer → PersoPot",ask:"Can I keep the navy version of this dress?",process:"I read the product title and available images from the link. For supported stores, I integrated Zyte to recover listing details when a direct import falls short.",action:"Check the listing",after:"Navy dress selected",done:"The shopper checks the preview and colour before saving it. If the listing can’t be read, they can bring in a screenshot instead.",image:"navy-inspiration",caption:"Retailer photo",code:"Product URL",end:"Product preview"},
  {name:"Screenshot",label:"Photo library → Closet",ask:"I only want the blouse in this picture.",process:"I let the shopper crop a screenshot and choose which detected pieces to keep. That gives the try-on a specific garment even when there’s no product link.",action:"Keep just the blouse",after:"One piece selected",done:"The trousers stay out of the selection. The blouse can be paired with a different bottom from the shopper’s own Closet.",image:"guide-look-black",output:"guide-olive-blouse",caption:"Full outfit",code:"Screenshot crop",end:"Blouse only"},
  {name:"Chrome extension",label:"Browser tab → Saved clothes",ask:"Save this dress while I’m shopping.",process:"I built a Chrome extension that previews the item in the current tab. On supported shops the shopper can also choose individual items from a cart.",action:"Save to PersoPot",after:"Saved to PersoPot",done:"The dress is in Saved clothes. The shopper can close the tab and choose a photo later. Saving the item doesn’t start a try-on.",image:"navy-inspiration",output:"navy-hanger",caption:"Product tab",code:"Chrome extension",end:"Saved clothes"},
  {name:"ChatGPT · MCP",label:"ChatGPT → PersoPot · Pilot",ask:"Which of my trousers go with this navy polo?",process:"I built an MCP server so ChatGPT can request pairings from the signed-in shopper’s wardrobe. The top can come from a product link, saved clothes or a recent try-on.",action:"Show pairing",after:"Navy polo + ecru trousers",done:"The tool can suggest up to three options from saved clothes. This pairing is still a suggestion. The shopper decides whether to save it.",image:"guide-men-navy-polo",output:"guide-men-pair-ecru",caption:"Saved top",code:"OAuth · signed in",end:"pair_saved_bottoms"}
];
export function InputRoutes({pilotFirst=false}:{pilotFirst?:boolean}){
  const {pick}=useFitting();
  const [channel,change]=useState(pilotFirst?3:0);
  const [step,progress]=useState(0);
  const x=entryPoints[channel], pilot=channel===3;
  return <div className={s.routes}>
    <div role="group" aria-label="Ways to use PersoPot" className={s.choices}>{entryPoints.map(({name},i)=>
      <button key={name} type="button" aria-pressed={channel===i} onClick={()=>{change(i);progress(0)}}>{name}</button>)}</div>
    <div className={s.payload}>
      <figure>
        <img key={channel+":"+step} src={get(step&&x.output?x.output:x.image)} alt={step?x.after:x.caption} loading="lazy" />
        <figcaption>{step===2?"Shopping picks":step?x.end:x.caption}</figcaption>
      </figure>
      <div className={s.dialog}>
        <small>{x.label}</small>
        <div aria-live="polite">
          <h3>{step===2?"Saved to Shopping Picks":step?x.after:"“"+x.ask+"”"}</h3>
          <p>{step===2?"I use the pairing ID to save this choice to the same account the app reads. A try-on still starts in PersoPot, when the shopper asks for one.":step?x.done:x.process}</p>
        </div>
        <div className={s.trace} aria-label="Request path">
          {[x.code,x.end,...(pilot?["set_shopping_pick"]:[])].map((name,i)=><span data-reached={i<=step} key={name}>{name}</span>)}
        </div>
        <div className={s.actions}>
          <button type="button" onClick={()=>progress(step===0?1:pilot&&step===1?2:0)}>{step===0?x.action:pilot&&step===1?"Save the look":"Reset demo"}</button>
          {step===1&&pilot&&<button type="button" onClick={()=>progress(0)}>Cancel</button>}
          {pilot&&step===2&&<a href="#sample-fitting" onClick={()=>pick(1,0)}>View this pairing in the fitting room ↗</a>}
          {channel===2&&<a href="https://chromewebstore.google.com/detail/jbjmknhkoeokgbnmlkaopnlafmihghhp" target="_blank" rel="noreferrer">Chrome Web Store ↗</a>}
        </div>
      </div>
    </div>
    <p className={s.disclosure}>Interactive examples with sample clothes. These steps don’t connect to a real account.</p>
  </div>
}
const pipFrames = [
  ["Consent", "initial", "Before a chat, I explain which messages and clothing details may go to an AI provider. The shopper can choose to continue or decline.", "Pip consent sheet with Allow Pip AI and Not now actions"],
  ["Ask Pip", "answer", "The thread mentions a polo. The shopper is still wearing a navy half-zip and chinos. I pin the current outfit so “What would you change?” refers to the right clothes.", "Pip suggests opening the half-zip a little. A polo from the conversation remains a suggestion."],
  ["Switch pieces", "picker", "The picker keeps the full product names. The shopper can replace the whole look, just the top or just the bottom without leaving the conversation.", "The outfit picker offers pairs from saved garments."],
  ["Ask again", "next", "The question is identical. The outfit has changed. I keep the earlier answer labelled with its original pieces, and the next one suggests a front tuck for the polo.", "Two answers to the same question. The first names the earlier half-zip and chinos. The second refers to the polo and grey trousers."]
];
export function PipReplay(){
  const [i,show]=useState(1);
  const [,file,copy,alt]=pipFrames[i];
  return <div className={s.pip}>
    <div className={s.screen}><img src={get("pip-"+file)} alt={alt} width={390} height={844} loading="lazy" /></div>
    <div className={s.explain}>
      <p>03 &nbsp; / &nbsp; Pip · iPhone prototype</p>
      <h2>Same question.<br/><em>Different outfit.</em></h2>
      <div role="group" aria-label="Pip prototype screens">
        {pipFrames.map(([name],n)=><button type="button" key={name} aria-pressed={n===i} onClick={()=>show(n)}>{name}</button>)}
      </div>
      <p aria-live="polite">{copy}</p>
      <small>Simulator screens with sample clothes. I used a local styling rule to test the conversation before connecting live AI replies.</small>
    </div>
  </div>
}
