import { Camera, Clapperboard, ScanFace, Sparkles, Plus, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import './story.css';

const sources = [
 ['Disney movie page', 'https://movies.disney.com/avengers-endgame'],
 ['Disney D23 · Cast, release & records', 'https://d23.com/a-to-z/avengers-endgame-film/'],
 ['Framestore · On set & visual effects', 'https://www.framestore.com/work/avengers-endgame'],
 ['Wētā FX · The final battle', 'https://www.wetafx.co.nz/films/filmography/avengers-endgame'],
 ['Wētā FX · Creating Thanos', 'https://www.wetafx.co.nz/articles/weta-and-thanos-come-full-circle-in-avengers-endgame'],
];
function Credit({index}:{index:number}) {return <a className="source-note" href={sources[index][1]} target="_blank" rel="noreferrer">{sources[index][0]} <ExternalLink size={12}/></a>}
function Heading({label,title,text}:{label:string;title:string;text?:string}) {return <div className="story-heading"><p className="story-kicker">{label}</p><h2>{title}</h2>{text&&<p>{text}</p>}</div>}
const cast = [
 ['Robert Downey Jr.','Iron Man','A clever inventor who must make a difficult choice.','still-01.jpg'],
 ['Chris Evans','Captain America','A brave leader who never gives up on his friends.','still-17.jpg'],
 ['Scarlett Johansson','Black Widow','A skilled fighter who keeps the team together.','still-13.jpg'],
 ['Chris Hemsworth','Thor','A powerful hero learning to face loss.','still-15.jpg'],
 ['Mark Ruffalo','Hulk','Bruce Banner brings his mind and strength together.','still-08.jpg'],
 ['Jeremy Renner','Hawkeye','An expert archer who wants his family back.','still-14.jpg'],
 ['Josh Brolin','Thanos','His performance brings the digital villain to life.','battle.jpg'],
];
const gallery = [
 {image:'on-set.jpg',title:'Real actors. A digital world.',text:'The cast performs beside real props on a green-screen set. Artists add the missing world later.',alt:'Chris Evans, Mark Ruffalo and Scarlett Johansson performing on a green-screen set'},
 {image:'hangar.jpg',title:'Building the shot',text:'Tracking markers and digital models help artists connect the filmed action to computer-made details.',alt:'Framestore breakdown showing actors, tracking markers and digital suit models in the hangar'},
 {image:'hulk.jpg',title:'Keeping the performance',text:'Head-camera footage of Mark Ruffalo helped animators shape Smart Hulk’s expressions.',alt:'Smart Hulk in Framestore’s Endgame visual-effects breakdown'},
];

export default function Story(){const [photo,setPhoto]=useState<number|null>(null);return <div className="story">
<section className="story-section production-layout" id="production">
 <div><Heading label="THE PRODUCTION" title="HOW WAS THE MOVIE MADE?"/>
 <p>Marvel Studios brought writers, actors and artists together. A script became filmed scenes, then a finished movie with sound, music and visual effects.</p>
 <p>Anthony and Joe Russo directed the movie. It continues the story of <em>Avengers: Infinity War</em> (2018).</p>
 <p>The challenge was scale: many heroes, connected stories and complex effects. The team had to make the huge action feel personal.</p><Credit index={1}/></div>
 <figure className="production-image"><img src="/images/on-set.jpg" alt={gallery[0].alt} loading="lazy"/><figcaption><Clapperboard size={18}/> The people behind the spectacle <Credit index={2}/></figcaption></figure>
</section>
<section className="story-section filming-section" id="filming">
 <Heading label="THE FILMING" title="BEHIND THE CAMERAS" text="Before the effects, there is a performance. Take a closer look at the work on set."/>
 <figure className="backstage-video" id="backstage-video">
  <div className="backstage-player"><iframe src="https://www.youtube-nocookie.com/embed/pJy14xQj_FQ?start=0&end=30&rel=0&playsinline=1" title="Avengers: Endgame — 30 seconds with the cast on set" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="encrypted-media; fullscreen; picture-in-picture" allowFullScreen /></div>
  <figcaption><span><strong>A moment on set</strong> · 30-second excerpt</span><a className="source-note" href="https://www.youtube.com/watch?v=pJy14xQj_FQ" target="_blank" rel="noreferrer">Chris Pratt’s behind-the-scenes video · Watch on YouTube <ExternalLink size={12}/></a></figcaption>
 </figure>
 <div className="filming-grid">{gallery.map((g,i)=><button className="gallery-card" key={g.title} onClick={()=>setPhoto(i)} aria-label={'Enlarge: '+g.title}><div className="gallery-image"><img src={'/images/'+g.image} alt={g.alt} loading="lazy"/><span><Plus size={20}/></span></div><div className="gallery-copy"><Camera size={18}/><h3>{g.title}</h3><p>{g.text}</p></div></button>)}</div><Credit index={2}/>
 <Dialog.Root open={photo!==null} onOpenChange={open=>{if(!open)setPhoto(null)}}><Dialog.Portal><Dialog.Overlay className="photo-overlay"/><Dialog.Content className="photo-dialog"><Dialog.Title>{gallery[photo??0].title}</Dialog.Title><img src={'/images/'+gallery[photo??0].image} alt={gallery[photo??0].alt}/><Dialog.Description>{gallery[photo??0].text}</Dialog.Description><Dialog.Close className="photo-close" aria-label="Close enlarged image"><X/></Dialog.Close></Dialog.Content></Dialog.Portal></Dialog.Root>
</section>
<section className="story-section" id="cast"><Heading label="THE CAST" title="THE PEOPLE BEHIND THE HEROES" text="Seven performances. Seven very different roles."/>
 <div className="cast-grid">{cast.map(([actor,character,text,img])=><article className="actor-card" key={actor}><div className="actor-image"><img src={'/images/'+img} alt={actor==='Josh Brolin'?'Thanos, the digital character performed by Josh Brolin':actor+' as '+character+' in Avengers: Endgame'} loading="lazy"/></div><div className="actor-copy"><p className="character-name">{character}</p><h3>{actor}</h3><p>{text}</p></div></article>)}</div><Credit index={1}/>
</section>
<section className="effects-section" id="visual-effects"><div className="story-section">
 <Heading label="VISUAL EFFECTS" title="CREATING THE IMPOSSIBLE" text="Real performances meet digital imagination."/>
 <div className="effects-layout"><figure><img src="/images/battle.jpg" alt="Digital Thanos in armor during the final battle" loading="lazy"/><figcaption>Thanos · A digital character with a human performance</figcaption></figure>
 <div className="effects-notes"><article><Sparkles/><h3>CGI: images made with computers</h3><p>Artists build characters, places and effects that cannot be filmed for real.</p></article><article><ScanFace/><h3>A human face behind Thanos</h3><p>Josh Brolin’s captured performance guided Thanos. Artists added detailed facial movement to make him believable.</p><Credit index={4}/></article><article><Clapperboard/><h3>A battle on a huge scale</h3><p>Wētā FX created the final battle in the ruined Avengers compound, combining heroes, enemies and digital destruction.</p><Credit index={3}/></article></div></div>
 <figure className="world-image"><img src="/images/asgard.jpg" alt="Digital Asgard with towers, mountains and water" loading="lazy"/><figcaption><strong>Building worlds</strong><span>Framestore rebuilt Asgard and extended the Avengers hangar with digital scenery.</span><Credit index={2}/></figcaption></figure>
</div></section>
<section className="story-section production-process" id="production-process">
 <Heading label="THE PRODUCTION PROCESS" title="FROM SCRIPT TO SCREEN"/>
 <div className="production-steps">
  <article><h3>Planning</h3><p>The script guided the story, scenes and performances.</p></article>
  <article><h3>Filming</h3><p>The Russo brothers directed the cast on sets with real props and green screens.</p></article>
  <article><h3>Finishing</h3><p>Editing, visual effects, sound and music brought the movie together.</p></article>
 </div><Credit index={2}/>
</section>
<section className="legacy-section" id="legacy"><img src="/images/still-07.jpg" alt="The Avengers standing together inside their hangar" loading="lazy"/><div className="legacy-content"><Heading label="THE LEGACY" title="A MOVIE THAT MADE HISTORY"/><p>Endgame closed a major chapter of the Marvel Cinematic Universe. Its ending brought loss, hope and a goodbye to familiar heroes.</p><p>It earned about $2.79 billion worldwide by July 2019. A shared cinema experience became a lasting memory for fans.</p><Credit index={2}/><p className="closing-line">The movie ends.<br/><span>The story stays with us.</span></p></div></section>
<footer className="story-footer" id="sources"><div><p className="story-kicker">MARVEL STUDIOS</p><h2>AVENGERS: ENDGAME <span>(2019)</span></h2><p>An English class presentation · An unofficial educational project.</p><p>Film and stills © Marvel Studios. Breakdown imagery courtesy of the linked studio sources.</p></div><div><h3>Explore the sources</h3>{sources.map(([label,url])=><a key={url} href={url} target="_blank" rel="noreferrer">{label}<ExternalLink size={13}/></a>)}</div><a className="back-top" href="#home">Back to top</a><div className="developer-credit"><p>Developed by <strong>Andrew Gabriel</strong> · Developer</p><a href="https://wa.me/5521965991146" target="_blank" rel="noreferrer">WhatsApp: +55 (21) 96599-1146 <ExternalLink size={13}/></a></div></footer>
</div>}
