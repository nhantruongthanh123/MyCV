const ExternalLink = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
);


export default function RightPanel() {
  return (
    <main id="content" className="pt-24 lg:w-1/2 lg:py-24">
      {/* ABOUT SECTION */}
      <section id="about" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="About me">
        <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
          <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">About</h2>
        </div>
        <div>
          <p className="mb-4">
            I am currently seeking a Backend Developer Internship where I can apply my technical knowledge in a fast-paced business environment. I am eager to collaborate with experienced engineers, tackle real-world data challenges, and contribute to high-quality software products. Let's connect!
          </p>
        </div>
      </section>

      {/* EDUCATION & SKILLS SECTION */}
      <section id="education" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="Education and Skills">
        <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
          <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">Education & Skills</h2>
        </div>
        <div>
          <ol className="group/list">
            <li className="mb-12">
              <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>
                <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2" aria-label="Oct 2023 to Present">
                  Oct 2023 — Present
                </header>
                <div className="z-10 sm:col-span-6">
                  <h3 className="font-medium leading-snug text-slate-200">
                    <div>
                      <span className="inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group/link text-base">
                        Ho Chi Minh City University of Technology
                      </span>
                    </div>
                    <div className="text-slate-500 text-sm mt-1" aria-hidden="true">Computer Science · GPA: 3.5/4</div>
                  </h3>

                  <div className="mt-4">
                    <h4 className="text-sm font-semibold text-slate-300 mb-2">Technical Skills</h4>
                    <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
                      {['Java', 'TypeScript', 'JavaScript', 'SQL', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'React.js', 'Vite', 'Tailwind CSS', 'MySQL', 'Redis', 'Docker'].map((tech) => (
                        <li key={tech} className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          </ol>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="Selected projects">
        <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
          <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">Projects</h2>
        </div>
        <div>
          <ol className="group/list">
            <li className="mb-12">
              <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>
                <div className="z-10 sm:order-2 sm:col-span-6">
                  <h3 className="flex items-center gap-4">
                    <a className="inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group/link text-base" href="https://github.com/nhantruongthanh123/SmartHome" target="_blank" rel="noreferrer" aria-label="SmartHome Dashboard">
                      <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block"></span>
                      <span>SmartHome Dashboard<span className="inline-block"><ExternalLink className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 ml-1" /></span></span>
                    </a>
                    <a className="relative z-10 inline-flex items-center text-sm font-medium leading-tight text-slate-400 hover:text-teal-300 focus-visible:text-teal-300" href="https://smart-home-khaki-three.vercel.app/" target="_blank" rel="noreferrer" aria-label="SmartHome Dashboard Live Demo">
                      Live Demo<ExternalLink className="ml-1 h-3 w-3" />
                    </a>
                  </h3>
                  <p className="mt-2 text-sm leading-normal">
                    SmartHome Dashboard Overview: Designed and implemented a high-performance full-stack IoT dashboard for real-time monitoring and automated control of smart devices.
                  </p>
                  <ul className="mt-2 list-disc pl-4 text-sm marker:text-slate-500">
                    <li className="mb-1">Implemented sub-second latency sensor visualization and actuation using MQTT-over-WebSockets.</li>
                    <li className="mb-1">Engineered a dynamic automation engine with persistent configuration logic managed via Prisma ORM and MariaDB.</li>
                    <li className="mb-1">Developed a secure monitoring system featuring real-time activity logging and interactive data analytics.</li>
                  </ul>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
                    {['Next.js 16', 'React 19', 'Prisma', 'MariaDB', 'MQTT', 'Tailwind CSS'].map((tech) => (
                      <li key={tech} className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="w-full sm:w-32 sm:order-1 sm:col-span-2">
                  <div className="rounded border-2 border-slate-200/10 transition group-hover:border-slate-200/30 overflow-hidden bg-slate-800 sm:mt-1 h-[70px] flex items-center justify-center font-bold text-slate-600 text-xs text-center p-2">
                    SmartHome
                    <br />
                    Dashboard
                  </div>
                </div>
              </div>
            </li>
            <li className="mb-12">
              <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>
                <div className="z-10 sm:order-2 sm:col-span-6">
                  <h3 className="flex items-center gap-4">
                    <a className="inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group/link text-base" href="https://github.com/nhantruongthanh123/Bookstore" target="_blank" rel="noreferrer" aria-label="Bookstore App">
                      <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block"></span>
                      <span>Bookstore App<span className="inline-block"><ExternalLink className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 ml-1" /></span></span>
                    </a>
                    <a className="relative z-10 inline-flex items-center text-sm font-medium leading-tight text-slate-400 hover:text-teal-300 focus-visible:text-teal-300" href="https://bookshop-peach.vercel.app/" target="_blank" rel="noreferrer" aria-label="Bookstore App Live Demo">
                      Live Demo<ExternalLink className="ml-1 h-3 w-3" />
                    </a>
                  </h3>
                  <p className="mt-2 text-sm leading-normal">
                    Designed and implemented a full-stack e-commerce web application with a robust backend and a highly responsive frontend interface.
                  </p>
                  <ul className="mt-2 list-disc pl-4 text-sm marker:text-slate-500">
                    <li className="mb-1">Implemented a stateless authentication and authorization system.</li>
                    <li className="mb-1">Engineered the relational database schema.</li>
                    <li className="mb-1">Developed scalable RESTful APIs for user management.</li>
                  </ul>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
                    {['Java Spring Boot', 'NextJs', 'MySQL', 'Redis', 'RESTful APIs'].map((tech) => (
                      <li key={tech} className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="w-full sm:w-32 sm:order-1 sm:col-span-2">
                  <div className="rounded border-2 border-slate-200/10 transition group-hover:border-slate-200/30 overflow-hidden bg-slate-800 sm:mt-1 h-[70px] flex items-center justify-center font-bold text-slate-600 text-xs text-center p-2">
                    Bookstore
                    <br />
                    App
                  </div>
                </div>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <footer className="max-w-md pb-16 text-sm text-slate-500 sm:pb-0">
        <p>Built with <a href="https://vitejs.dev/" className="font-medium text-slate-400 hover:text-teal-300 focus-visible:text-teal-300" target="_blank" rel="noreferrer">Vite</a>, <a href="https://react.dev/" className="font-medium text-slate-400 hover:text-teal-300 focus-visible:text-teal-300" target="_blank" rel="noreferrer">React</a> and <a href="https://tailwindcss.com/" className="font-medium text-slate-400 hover:text-teal-300 focus-visible:text-teal-300" target="_blank" rel="noreferrer">Tailwind CSS</a>.</p>
      </footer>
    </main>
  );
}
