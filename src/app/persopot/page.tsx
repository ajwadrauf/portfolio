import type { Metadata } from "next";
import Link from "next/link";
import { Instrument_Serif } from "next/font/google";
import { ShortlistDemo } from "@/components/persopot/ShortlistDemo";
import { FittingProvider, FittingRoom, InputRoutes, PipReplay } from "@/components/persopot/FittingRoom";
import styles from "./story.module.css";

const serif = Instrument_Serif({ subsets:["latin"],weight:"400",style:["normal","italic"],display:"swap",variable:"--pot-serif" });
export const metadata: Metadata = {
  title: "PersoPot · Designing a virtual fitting room | Ajwad Rauf",
  description: "Explore how I connected product links, wardrobe photos, a Chrome extension and a ChatGPT pilot to help someone decide what to wear. Explore my lighting trials and compare three AI models.",
  alternates: { canonical: "https://www.ajwadrauf.com/persopot" },
};

const shots = ["Midnight knit","Petrol jacket","Mulberry drape","Powder blue"];

export default function PersoPotStory(){
  return <FittingProvider><main className={serif.variable+" "+styles.story} id="top">
    <div className={styles.open}>
      <div className={styles.wrap}>
        <nav aria-label="Portfolio" className={styles.head}>
          <Link href="/#ar-persopot">↖ &nbsp;Ajwad Rauf</Link>
          <a href="#inputs">Integrations</a><a href="#closet">Closet</a><a href="#pip">Pip</a><a href="#shared">Shortlist</a><a href="#campaign">Campaign</a>
          <a href="/persopot/research" className={styles.researchNav}>Research</a>
          <a href="https://persopot.com/" target="_blank" rel="noreferrer">Open PersoPot ↗</a>
        </nav>
        <header className={styles.intro}>
          <div><p className={styles.label}>Independent product &nbsp; / &nbsp; Design + development</p><h1>PersoPot</h1></div>
          <div>
            <p>Would I wear this with what I already own?</p>
            <span>I built a fitting room around that question. Pick a top, swap the trousers and see how a saved photo becomes a try-on.</span>
          </div>
        </header>
        <FittingRoom/>
      </div>
    </div>
    <div className={styles.wrap}>
      <section id="research" className={styles.study} aria-labelledby="research-title">
        <div className={styles.copy}>
          <p className={styles.label}>AI research &nbsp; / &nbsp; Lighting trial 17</p>
          <h2 id="research-title">Where did that <em>smile</em> come from?</h2>
          <p>I asked the model to fix the lighting. It came within one point of the reference brightness, but it gave her a smile. I marked the image for a retake.</p>
          <div className={styles.studyLinks}>
            <a href="/persopot/research">Read the research <span aria-hidden>→</span></a>
            <a href="/persopot/research#lab">Compare models <span aria-hidden>→</span></a>
          </div>
        </div>
        <figure className={styles.proof}>
          <div className={styles.triptych}>
            {[
              ["in", "Test input", "47.35", "Darkened portrait with a neutral expression"],
              ["fast", "Fast edit", "133.13", "Relit portrait with the corners of the mouth lifted"],
              ["ref", "Reference", "132.40", "Well-lit reference portrait with a neutral expression"],
            ].map(([key, title, reading, alt]) => (
              <div key={key}>
                <img src={"/pot-study/media/17-"+key+"face.jpeg"} alt={alt} width="172" height="172" loading="lazy"/>
                <span>{title}</span><strong>{reading}</strong>
              </div>
            ))}
          </div>
          <figcaption>Mean face brightness out of 255 · Fictional portrait</figcaption>
        </figure>
      </section>

      <section className={styles.block} id="inputs">
        <div className={styles.intro}>
          <div><p className={styles.label}>01 &nbsp; / &nbsp; Integrations</p><h2>How a look <em>starts.</em></h2></div>
          <span>A link gives me a product title and photos. A screenshot gives me pixels. I built four ways to bring those different starting points into one wardrobe.</span>
        </div>
        <InputRoutes/>
      </section>
      <section className={styles.pair} id="closet">
        <div className={styles.hanger}>
          <figure><img src="/pot-story/navy-inspiration.webp" width="430" height="640" alt="Navy dress in a sample retailer photo" loading="lazy"/><figcaption>Source photo</figcaption></figure>
          <span aria-hidden="true">→</span>
          <figure><img src="/pot-story/navy-hanger.webp" width="430" height="640" alt="The navy dress by itself on a Closet hanger" loading="lazy"/><figcaption>Closet</figcaption></figure>
        </div>
        <div className={styles.copy}>
          <p className={styles.label}>02 &nbsp; / &nbsp; Closet · TestFlight</p>
          <h2>One hanger.<br/><em>One decision.</em></h2>
          <p>While testing, I saved a knit bomber. The retailer had styled it with a shirt and jeans, and my first version could put all three pieces on one hanger.</p>
          <p>I changed how Closet uses the listing title and the clothing it detects. It looks for the item being sold. If the match is unclear, the shopper can choose the piece or fix the hanger.</p>
          <p className={styles.foot}>The dress example shows the same principle. When AI cleanup is needed, I ask permission and check the cutout against the source.</p>
        </div>
      </section>
      <section id="pip" className={styles.pip}><PipReplay /></section>
      <section id="shared" className={styles.shared}>
        <div className={styles.intro}>
          <div><p className={styles.label}>04 &nbsp; / &nbsp; Shared decisions</p><h2>“Which <em>one?”</em></h2></div>
          <div className={styles.sharedCopy}>
            <span>Leah has two outfits in mind for dinner. She sends a link so Bella can reply to the exact look she likes, even without an account. I kept the reply attached to the outfit so it still makes sense if Leah adds a third option.</span>
            <a href="https://apps.apple.com/ca/app/persopot/id6817541024" target="_blank" rel="noreferrer">View the iPhone and iPad app ↗</a>
          </div>
        </div>
        <ShortlistDemo/>
      </section>
    </div>
    <section id="campaign" className={styles.campaign}>
      <div className={styles.wrap}>
        <div className={styles.intro}>
          <div><p className={styles.label}>05 &nbsp; / &nbsp; Creative direction</p><h2>Same jeans.<br/><em>Four looks.</em></h2></div>
          <span>For the campaign, I kept the jeans, room and lighting consistent and changed the top. I used ComfyUI and FLUX 3.1 to build the shots and animate the sequence. These are campaign stills, separate from the in-app try-on.</span>
        </div>
        <div className={styles.shots}>
          {shots.map((name,i)=><figure key={name}><img src={"/pot-story/SJ-0"+(i+1)+".webp"} width="550" height="980" alt={"Campaign model in "+name.toLowerCase()+" and charcoal jeans"} loading="lazy"/><figcaption>0{i+1} &nbsp; {name}</figcaption></figure>)}
        </div>
        <footer className={styles.head}><Link href="/#ar-persopot">← Back to the portfolio</Link><a href="#top">Back to top ↑</a></footer>
      </div>
    </section>
  </main></FittingProvider>
}
