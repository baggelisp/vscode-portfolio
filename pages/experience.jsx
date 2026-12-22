const ExperiencePage = () => {
    return (
      <>
        <div>
          <h2>Experience</h2>
          <p style={{marginTop: '10px'}}>7+ years across health-tech, online betting, fintech and enterprise consulting, in Agile (Scrum) teams, on site and remote.</p>
          <div style={{marginTop: '40px'}}>
            <h2>● Senior Software Engineer</h2>
            <p><a target="_blank" rel="noopener" href="https://www.langaware.com/">LANGaware</a> - Full time</p>
            <p>March 2024 - July 2026 | Athens, Greece</p>
            <p style={{opacity: 0.75, fontStyle: 'italic'}}>Health-tech startup using AI speech analysis for early screening of cognitive and mental health conditions.</p>
            <ul style={{margin: '0.75rem 0 0 1.25rem', lineHeight: 1.6}}>
                <li>Built the front end of the core product in React, Next.js and TypeScript, owning features end to end, from spec to production.</li>
                <li>Added server-side rendering (SSR) to improve performance and SEO.</li>
                <li>Integrated Stripe for payments and subscription billing, and automated transactional email with Sender.net.</li>
                <li>Built and maintained the bilingual (English/Greek) marketing website (langaware.com).</li>
                <li>Applied modern front-end architecture patterns to keep the code maintainable while the product changed quickly.</li>
            </ul>
          </div>
          <div style={{marginTop: '40px'}}>
            <h2>● Software Engineer</h2>
            <p><a target="_blank" rel="noopener" href="https://www.betssongroup.com/">Betsson Group</a> - Full time</p>
            <p>May 2023 - March 2024 | Remote</p>
            <p style={{opacity: 0.75, fontStyle: 'italic'}}>One of the largest online betting and gaming groups in Europe.</p>
            <ul style={{margin: '0.75rem 0 0 1.25rem', lineHeight: 1.6}}>
                <li>Rebuilt the user registration flow on the main betting platform as a dynamic, configuration-driven form system.</li>
                <li>Refactored core components for scalability and performance.</li>
                <li>Developed shared components with Angular 14+ and Stencil in a micro front-end architecture, with NgRx for state.</li>
                <li>Wrote unit tests with Jest and end-to-end tests with Puppeteer and Playwright.</li>
            </ul>
          </div>
          <div style={{marginTop: '40px'}}>
            <h2>● Analyst Programmer</h2>
            <p><a target="_blank" rel="noopener" href="https://www.arhs-group.com/">ARHS Developments Hellas</a> - Full time</p>
            <p>June 2022 - May 2023 | Athens, Greece</p>
            <p style={{opacity: 0.75, fontStyle: 'italic'}}>IT consulting for large European enterprises and institutions.</p>
            <ul style={{margin: '0.75rem 0 0 1.25rem', lineHeight: 1.6}}>
                <li>Built large-scale enterprise web applications for Proximus, the Belgian telecoms operator.</li>
                <li>Delivered Angular front ends packaged as Web Components (Angular Elements) for Magnolia CMS pages, with Akita for state.</li>
                <li>Wrote unit tests with Jest and end-to-end tests with Cypress.</li>
            </ul>
          </div>
          <div style={{marginTop: '40px'}}>
            <h2>● Web Developer</h2>
            <p><a target="_blank" rel="noopener" href="https://www.zulutrade.com/">ZuluTrade</a> - Full time</p>
            <p>November 2020 - December 2021 | Athens, Greece</p>
            <p style={{opacity: 0.75, fontStyle: 'italic'}}>Social trading platform.</p>
            <ul style={{margin: '0.75rem 0 0 1.25rem', lineHeight: 1.6}}>
                <li>Developed features with Angular on the front end and .NET Framework on the back end.</li>
                <li>Moved the platform from client-side to server-side rendering with Angular Universal, improving SEO and initial page load.</li>
                <li>Managed application state with NgRx (Redux pattern) and built responsive email templates.</li>
            </ul>
          </div>
          <div style={{marginTop: '40px'}}>
            <h2>● Junior Software Developer</h2>
            <p><a target="_blank" rel="noopener" href="https://projectagora.com/">Project Agora</a> - Full time</p>
            <p>July 2019 - November 2020 | Patras, Greece</p>
            <p style={{opacity: 0.75, fontStyle: 'italic'}}>Ad-tech company.</p>
            <ul style={{margin: '0.75rem 0 0 1.25rem', lineHeight: 1.6}}>
                <li>Set up the company's first micro front-end architecture with Single-SPA, so teams could deploy modules independently.</li>
                <li>Acted as micro front-end architect for a new Angular project.</li>
                <li>Worked in a Scrum team with Gitflow, Jira, Confluence and Bitbucket.</li>
            </ul>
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
