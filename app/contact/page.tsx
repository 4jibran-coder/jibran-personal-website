import type {Metadata} from 'next';

export const metadata: Metadata = {title: 'Contact'};

export default function Contact() {
  return (
    <main id="main">
      <section className="career-intro lavender" aria-labelledby="contact-title">
        <h1 id="contact-title">Contact<em>.</em></h1>
        <div>
          <a className="profile-action" href="https://www.linkedin.com/in/salamjibran/" target="_blank" rel="noopener noreferrer">
            Connect on LinkedIn ↗
          </a>
        </div>
      </section>
    </main>
  );
}
