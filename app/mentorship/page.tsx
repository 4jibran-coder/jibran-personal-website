import Image from 'next/image';
import { assetPath } from '@/lib/asset-path';
import styles from './guide.module.css';

export const metadata = {
  title: 'Mentorship | From Rutgers to Wall Street',
  description: 'Peer mentorship for Rutgers students exploring Wall Street, plus projects from Road to Wall Street and the Johnson & Johnson case competition.',
};

const steps = [
  {
    title: 'What if I’m still figuring out what I like?',
    text: 'Start with a conversation. At a Rutgers finance club meeting, ask someone who just finished an internship, “What did you spend most of your time doing?” Then ask what surprised them. You’ll get a much better feel for the job than you would from a title on LinkedIn.',
  },
  {
    title: 'What goes on my resume before my first internship?',
    text: 'A part-time job, a club budget or a class project can all give you something worth talking about. Say you helped run a fundraiser. How did you set prices? How much did you raise? Those details tell someone a lot more than “helped organize an event.”',
  },
  {
    title: 'How do I reach out to Rutgers alumni?',
    text: 'A short note is enough. Mention Rutgers, share what caught your eye about their work and ask for a few minutes to talk. Here’s one way to put it.',
    example: 'Hi Maya, I’m a sophomore at Rutgers and saw you’re an RBS grad working in investment banking. I’m exploring a few different roles in finance and would love to hear how you chose banking. Would you have 15 minutes for a call next week?',
  },
  {
    title: 'How do I get more comfortable in interviews?',
    text: 'Ask a friend to pick something on your resume and keep asking follow-up questions. If you pitched a stock, they might ask why you picked that company or what would change your mind. The moment you have to pause and think is usually a good clue about what to review.',
  },
];

const projects = [
  {
    title: 'Ross Stores',
    label: 'Road to Wall Street · Equity research',
    color: 'lavender',
    summary: 'How much room does Ross have to grow? For Rutgers’ Road to Wall Street program, our team looked at store expansion, profit margins and how Ross stacks up against other off-price retailers. We landed on a Hold rating.',
    files: [['Pitch deck', 'ross-pitch.pdf'], ['Research report', 'ross-report.pdf'], ['Financial model', 'ross-model.xlsx']],
  },
  {
    title: 'Johnson & Johnson',
    label: 'Case competition · Aegis & Aegis',
    color: 'sage',
    summary: 'In the Johnson & Johnson case competition, our team had to decide how to launch a new line of barbed sutures. We proposed developing the spiral design in-house and buying the rights to a second design so it could reach the market sooner.',
    files: [['Case presentation', 'jnj-case.pdf']],
  },
];

export default function Mentorship() {
  return <main id="main" className={styles.guide}>
    <header className={styles.hero}>
      <div className="rutgers-red">
        <span className="eyebrow">Peer mentorship</span>
        <h1>From Rutgers<br/><em>to Wall Street.</em></h1>
        <p>It can feel like everyone at Rutgers already knows someone on Wall Street. If you’re wondering where to start, reach out. We can talk through what interests you, look over your resume or run through a mock interview together.</p>
        <div className={styles.actions}>
          <a href="https://www.linkedin.com/in/salamjibran/" target="_blank" rel="noopener noreferrer">Message me on LinkedIn ↗</a>
          <a href="#projects">See my projects ↓</a>
        </div>
      </div>
      <figure><Image src={assetPath('/images/rutgers-clubs.jpg')} alt="Wall Street sign in New York City" fill sizes="(max-width: 720px) 100vw, 40vw" /></figure>
    </header>
    <section className={styles.steps}>
      <div><span className="eyebrow">Recruiting guide</span><h2>Getting started.</h2></div>
      <div>{steps.map(({title,text,example}, i) =>
        <details key={title} open={i===0}>
          <summary><i>0{i+1}</i>{title}</summary>
          <p>{text}</p>
          {example && <blockquote>{example}</blockquote>}
        </details>)}</div>
    </section>
    <section id="projects">
      <span className="eyebrow">Rutgers Business School</span>
      <h2>My projects.</h2>
      <div className={styles.cards}>{projects.map(project =>
        <article className={project.color} key={project.title}>
          <span className="eyebrow">{project.label}</span>
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
          <ul>{project.files.map(([label,file]) => {
            const excel = file.endsWith('.xlsx');
            return <li key={file}><a href={assetPath('/projects/'+file)} download={excel || undefined}
              target={excel ? undefined : '_blank'} rel="noopener noreferrer">
              {label}<span>{excel ? 'XLSX ↓' : 'PDF ↗'}</span>
            </a></li>;
          })}</ul>
        </article>)}</div>
    </section>
  </main>;
}
