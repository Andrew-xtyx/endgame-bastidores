import Story from '../sections/story';
import Header,{type NavigationSection} from './hero-01-utils/header';
import HeroSection,{type AvatarList} from './hero-01-utils/hero';
import BrandSlider,{type BrandList} from './hero-01-utils/brand-slider';
const navigationData:NavigationSection[]=['Home','Production','Filming','Cast','Visual Effects'].map(title=>({title,href:'#'+title.toLowerCase().replace(' ','-')}));
const avatarList:AvatarList[]=[{image:'/images/cast.jpg',name:'The Avengers cast',position:'20% center'},{image:'/images/team.jpg',name:'The team on screen',position:'45% center'},{image:'/images/cast.jpg',name:'The heroes of Endgame',position:'80% center'}];
const brandList:BrandList[]=[{id:'production',name:'Production',detail:'A Marvel Studios film.'},{id:'filming',name:'Filming',detail:'From the set to the screen.'},{id:'cast',name:'Cast',detail:'A team of familiar heroes.'},{id:'visual-effects',name:'Visual Effects',detail:'Bringing a new world to life.'}];
export default function AgencyHeroSection(){return <><Header navigationData={navigationData}/><main><HeroSection avatarList={avatarList}/><BrandSlider brandList={brandList}/><Story/></main></>}
