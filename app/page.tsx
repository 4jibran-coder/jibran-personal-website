import Link from 'next/link';
import {AboutButton,AboutPortrait,FrameImage} from '@/components/Tile';
import {available} from '@/lib/media';
import {profile} from '@/data/profile';
export default function Home(){return <main id="main" className="cover"><div className="cover-grid"><section className="cover-intro lavender"><span className="eyebrow">Finance + Mathematics · Rutgers ’29</span><h1>Jibran<br/><em>Salam.</em></h1><div className="cover-intro-bottom"><p>Finance, movies,<br/>and everything in between.</p><AboutButton><h2>My background</h2>{profile.about.map(p=><p key={p}>{p}</p>)}<div className="about-links"><Link href="/career/">Career & experience ↗</Link><Link href="/school/">School & community ↗</Link></div></AboutButton></div></section><AboutPortrait><FrameImage image={available('/images/colosseum.jpg')} alt="Jibran at the Colosseum in Rome" label="Your cover photo" priority/><span className="portrait-tag">Outside of school</span></AboutPortrait>
<Link href="/mentorship/" className="cover-mentor rutgers-red">
  <div>
    <span className="eyebrow">Peer mentorship</span>
    <h2>From Rutgers to <em>Wall Street.</em></h2>
  </div>
  <p>I’m here to help other Rutgers students break into finance. If you’re writing your first resume or getting ready for an interview, I’d love to sit down with you and work through it together.</p>
  <span className="mentor-cta">Explore mentorship ↗</span>
</Link>
<Link href="/interests/" className="cover-link cover-interests sage"><FrameImage image={available('/images/mountains.jpg')} alt="A mountain ridge" label="An interest photo"/><div><h2>Interests.</h2></div><span className="cover-arrow">↗</span></Link><Link href="/career/" className="cover-link cover-achievements orange has-career-photo"><div className="cover-career-photo"><FrameImage image={available('/images/career.jpg')} alt="Amazon’s Seattle headquarters" label="Your work photo"/></div><div><span className="eyebrow">Work & experience</span><h2>Career.</h2></div><span className="cover-arrow">↗</span></Link></div><Link href="/photos/" className="album-strip"><div className="mini-photos">{['dolomites','basketball','monkeys'].map((name,i)=><div key={name}><FrameImage image={available(`/images/${name}.jpg`)} alt={['Jibran in the Dolomites','Basketball with friends','Jibran with monkeys'][i]} label="Photo"/></div>)}</div><span>My photos.<small>Open the photo album</small></span><span className="album-arrow">↗</span></Link></main>}
