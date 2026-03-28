import { Mail, Phone } from 'lucide-react';
// import { Github, Linkedin } from 'lucide-react';



const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5 0-1.4-.5-2.5-1.5-3.4a5.5 5.5 0 0 0-.1-3.4s-1-.3-3.4 1.4a11.5 11.5 0 0 0-6 0C6.3 1.8 5.3 2 5.3 2a5.5 5.5 0 0 0-.1 3.4 4.7 4.7 0 0 0-1.5 3.4c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4" /><path d="M9 18c-4.5 1.5-5-2.5-7-3" /></svg>
);

const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
);
import { useEffect, useState } from 'react';

export default function LeftPanel() {
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );

    const sections = document.querySelectorAll('section');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const getNavClass = (sectionId: string) => {
    const isActive = activeSection === sectionId;
    return {
      indicator: `nav-indicator mr-4 h-px transition-all motion-reduce:transition-none group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200 ${isActive ? 'w-16 bg-slate-200' : 'w-8 bg-slate-600'
        }`,
      text: `nav-text text-xs font-bold uppercase tracking-widest group-hover:text-slate-200 group-focus-visible:text-slate-200 ${isActive ? 'text-slate-200' : 'text-slate-500'
        }`
    };
  };

  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
          <a href="/">Trương Thanh Nhân</a>
        </h1>
        <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
          Software Engineer
        </h2>
        <p className="mt-4 max-w-xs leading-normal">
          Seeking a Backend Developer Internship to apply my technical knowledge in a fast-paced environment and contribute to high-quality software products.
        </p>

        <nav className="nav hidden lg:block" aria-label="In-page jump links">
          <ul className="mt-16 w-max">
            <li>
              <a className="group flex items-center py-3" href="#about">
                <span className={getNavClass('about').indicator}></span>
                <span className={getNavClass('about').text}>About</span>
              </a>
            </li>
            <li>
              <a className="group flex items-center py-3" href="#education">
                <span className={getNavClass('education').indicator}></span>
                <span className={getNavClass('education').text}>Education & Skills</span>
              </a>
            </li>
            <li>
              <a className="group flex items-center py-3" href="#projects">
                <span className={getNavClass('projects').indicator}></span>
                <span className={getNavClass('projects').text}>Projects</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <ul className="ml-1 mt-8 flex items-center gap-5" aria-label="Social media">
        <li className="text-xs">
          <a className="block hover:text-slate-200" href="https://github.com/nhantruongthanh123" target="_blank" rel="noreferrer">
            <span className="sr-only">GitHub</span>
            <Github className="h-6 w-6" />
          </a>
        </li>
        <li className="text-xs">
          <a className="block hover:text-slate-200" href="mailto:nhan.truongthanh123@hcmut.edu.vn">
            <span className="sr-only">Email</span>
            <Mail className="h-6 w-6" />
          </a>
        </li>
        <li className="text-xs">
          <a className="block hover:text-slate-200" href="tel:0931951450">
            <span className="sr-only">Phone</span>
            <Phone className="h-6 w-6" />
          </a>
        </li>
        <li className="text-xs">
          <a className="block hover:text-slate-200" href="https://www.linkedin.com/in/nh%C3%A2n-thanh-6a8929299/" target="_blank" rel="noreferrer">
            <span className="sr-only">LinkedIn</span>
            <Linkedin className="h-6 w-6" />
          </a>
        </li>
      </ul>
    </header>
  );
}
