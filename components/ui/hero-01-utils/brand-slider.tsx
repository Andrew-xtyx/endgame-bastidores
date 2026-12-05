import {Clapperboard,Camera,Users, Sparkles} from 'lucide-react';
export interface BrandList {name:string;detail:string;id:string}
const icons=[Clapperboard,Camera,Users,Sparkles];
export default function BrandSlider({brandList}:{brandList:BrandList[]}){return <section className="chapter-strip" aria-label="Behind the movie"><div className="strip-label">BEYOND THE BIG SCREEN<span>A closer look at the movie</span></div><div className="brand-slider">{brandList.map((b,i)=>{const Icon=icons[i];return <a key={b.id} href={"#"+b.id} className="chapter"><Icon size={23}/><div><h2>{b.name}</h2><p>{b.detail}</p></div></a>})}</div></section>}
