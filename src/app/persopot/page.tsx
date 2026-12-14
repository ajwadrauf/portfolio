import type { Metadata } from "next";
import Link from "next/link";
import { Instrument_Serif } from "next/font/google";
import { ViewportPreview } from "@/components/home/ViewportPreview";
import { FittingProvider, FittingRoom, InputRoutes, PipReplay } from "@/components/persopot/FittingRoom";
import styles from "./story.module.css";

const serif = Instrument_Serif({ subsets:["latin"],weight:"400",style:["normal","italic"],display:"swap",variable:"--pot-serif" });
export const metadata: Metadata = {
  title: "PersoPot · Designing a virtual fitting room | Ajwad Rauf",
  description: "Explore how I connected product links, wardrobe photos, a Chrome extension and a ChatGPT pilot to help someone decide what to wear.",
  alternates: { canonical: "https://www.ajwadrauf.com/persopot" },
};

const shots = ["Midnight knit","Petrol jacket","Mulberry drape","Powder blue"];

export default function PersoPotStory(){
  return <FittingProvider><main className={serif.variable+" "+styles.story} id="top">
    <div className={styles.open}>
      <div className={styles.wrap}>
        <nav aria-label="Portfolio" className={styles.head}>
          <Link href="/#ar-persopot">↖ &nbsp;Ajwad Rauf</Link>
          <a href="#inputs">Integrations</a><a href="#closet">Closet</a><a href="#pip">Pip</a><a href="#campaign">Campaign</a>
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
      <section className={styles.pair}>
        <div className={styles.copy}>
          <p className={styles.label}>04 &nbsp; / &nbsp; Shared decisions</p>
          <h2>“Which <em>one?”</em></h2>
          <p>That’s the text I designed the rest of the app around. A shopper saves a shortlist to a pot and sends a review link. A friend can react or reply to a particular look without setting up an account first.</p>
          <p className={styles.foot}>I kept feedback attached to the outfit, so “the green one” still makes sense after someone adds another option.</p>
          <a href="https://apps.apple.com/ca/app/persopot/id6817541024" target="_blank" rel="noreferrer">View the iPhone and iPad app ↗</a>
        </div>
        <figure className={styles.reel}>
          <ViewportPreview src="/homepage/persopot-motion.mp4" poster="/homepage/persopot-motion-poster.jpg" label="A PersoPot shortlist and example reply" descriptionId="pot-film"/>
          <figcaption id="pot-film">Shortlist walkthrough · Sample conversation · Silent</figcaption>
        </figure>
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
