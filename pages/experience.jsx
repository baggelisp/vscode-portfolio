const ExperiencePage = () => {
    return (
      <>
        <div>
          <div>
            <h2>Experience</h2>
          </div>
          <div style={{marginTop: '30px'}}>
            <div>
              <h2>● Senior Software Engineer</h2>
              <p><a target="_blank" rel="noopener" href="https://www.langaware.com/">LANGaware</a> - Full time</p>
              <p>March 2024 - July 2026</p>
              <p>Athens, Greece</p>
              <p>React, Next.js and TypeScript front end of an AI speech-analysis health-tech product. Added SSR, Stripe subscriptions, bilingual marketing site.</p>
            </div>
          </div>
          <div style={{marginTop: '30px'}}>
            <div>
              <h2>● Software Engineer</h2>
              <p><a target="_blank" rel="noopener" href="https://www.betssongroup.com/">Betsson Group</a> - Full time</p>
              <p>May 2023 - March 2024</p>
              <p>Remote</p>
              <p>Configuration-driven registration flow, shared Angular 14+ and Stencil components in a micro front-end architecture with NgRx.</p>
            </div>
          </div>
          <div style={{marginTop: '30px'}}>
            <div>
              <h2>● Analyst Programmer</h2>
              <p><a target="_blank" rel="noopener" href="https://www.arhs-group.com/">ARHS Developments Hellas</a> - Full time</p>
              <p>June 2022 - May 2023</p>
              <p>Athens, Greece</p>
              <p>Enterprise web apps for Proximus: Angular front ends as Web Components in Magnolia CMS, with Akita.</p>
            </div>
          </div>
          <div style={{marginTop: '30px'}}>
            <div>
              <h2>● Web Developer</h2>
              <p><a target="_blank" rel="noopener" href="https://www.zulutrade.com/">ZuluTrade</a> - Full time</p>
              <p>November 2020 - December 2021</p>
              <p>Athens, Greece</p>
              <p>Angular and .NET Framework. Moved the platform to server-side rendering with Angular Universal.</p>
            </div>
          </div>
          <div style={{marginTop: '30px'}}>
            <div>
              <h2>● Junior Software Developer</h2>
              <p><a target="_blank" rel="noopener" href="https://projectagora.com/">Project Agora</a> - Full time</p>
              <p>July 2019 - November 2020</p>
              <p>Patras, Greece</p>
              <p>Set up the company's first micro front-end architecture with Single-SPA.</p>
            </div>
          </div>
        </div>
      </>
    );
  };

  export async function getStaticProps() {
    return {
      props: { title: 'Experience' },
    };
  }

  export default ExperiencePage;
