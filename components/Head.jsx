import Head from 'next/head';

const CustomHead = ({ title }) => {
  return (
    <Head>
      <title>{title}</title>
      <meta
        name="description"
        content="Vangelis Spathonis is a senior full-stack engineer in Athens building React, TypeScript and .NET products with AI features. Co-founder and CTO of Habulo."
      />
      <meta
        name="keywords"
        content="Vangelis Spathonis, web developer portfolio, web developer, developer, react, next.js, angular, typescript, .net, full stack engineer, Vangelis Spathonis portfolio, vscode-portfolio"
      />
      <meta property="og:title" content="Vangelis Spathonis's Portfolio" />
      <meta
        property="og:description"
        content="Senior full-stack engineer: React, TypeScript, .NET and AI features. Co-founder and CTO of Habulo."
      />
      <meta property="og:image" content="https://imgur.com/4zi5KkQ.png" />
      <meta property="og:url" content="https://vscode-portfolio.vercel.app" />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
};

export default CustomHead;

CustomHead.defaultProps = {
  title: 'Vangelis Spathonis',
};
