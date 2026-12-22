const AboutPage = () => {
  return (
    <>
      <div style={{marginTop: '30px'}}>
        <h2>A Little Bit About Me</h2>
      </div>
      <div>
        <p>
          Senior software engineer with 7+ years of experience building web
          products with React, Next.js, Angular and TypeScript, across
          health-tech, online betting, fintech and enterprise consulting.
        </p>
        <p>
          Lately I build React 19 front ends, .NET 9/10 REST APIs and streaming
          AI features (Azure OpenAI, RAG) on Azure. I'm also co-founder and CTO
          of <a target="_blank" rel="noopener" href="https://habulo.com/">Habulo</a>,
          digital loyalty cards in Apple and Google Wallet.
        </p>
        <p>Based in Athens, Greece, and open to relocation.</p>
      </div>

      <div style={{marginTop: '30px'}}>
        <h2>Highlights</h2>
      </div>
      <div>
        <p>● Founded <a target="_blank" rel="noopener" href="https://asteia-status.gr">Asteia Status</a> as a teenager and grew it to 16M total visits (500k a month at peak) with no paid ads.</p>
        <p>● Built an AI document wizard with streaming LLM output, RAG and vector search.</p>
        <p>● Set up a company's first micro front-end architecture, and moved products to server-side rendering for SEO and speed.</p>
      </div>

      <div style={{marginTop: '30px'}}>
        <h2>Skills</h2>
      </div>
      <div>
        <p><b>Front end:</b> React 19, Next.js, Angular, TypeScript, React Native, Tailwind, NgRx, SSR, micro front-ends</p>
        <p><b>Back end:</b> .NET 9/10, ASP.NET Core, EF Core, Node.js, NestJS, SQL Server, MongoDB</p>
        <p><b>AI:</b> Azure OpenAI, Microsoft Agent Framework, Semantic Kernel, RAG, vector search, MCP</p>
        <p><b>Testing and delivery:</b> Vitest, Jest, Playwright, Cypress, xUnit, Azure, Docker, GitHub Actions</p>
      </div>

      <div style={{marginTop: '30px'}}>
        <h2>Education</h2>
      </div>
      <div>
        <p>University of Patras</p>
        <p>Master of Engineering (M.Eng.), Electrical and Computer Engineering, 2014 – 2020</p>
      </div>
    </>
  );
};

export async function getStaticProps() {
  return {
    props: { title: 'About' },
  };
}

export default AboutPage;
