import { Html, Head, Main, NextScript } from "next/document";

// Runs before paint to pick the look (8-bit by default, or "min" for the
// original design) from ?look=, then the khLook cookie shared across kyleho.net.
const LOOK_BOOTSTRAP = `(function(){var l;try{var q=location.search.match(/[?&]look=(8bit|min)\\b/),c=document.cookie.match(/(?:^|; *)khLook=(8bit|min)/);l=q?q[1]:c?c[1]:localStorage.getItem("khLook");}catch(e){}document.documentElement.setAttribute("data-look",l==="min"?"min":"8bit");})();`;

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Dark mode init — runs before React hydrates to prevent FOUC */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var p=localStorage.getItem('theme');if(p==='dark'||(p!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})()`,
          }}
        />
        <script dangerouslySetInnerHTML={{ __html: LOOK_BOOTSTRAP }} />
        {/* 8-bit look. Every rule is scoped to data-look="8bit" or a kh- class. */}
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@500;700&family=Nunito+Sans:opsz,wght@6..12,400;6..12,600;6..12,800&display=swap"
        />
        <link rel="stylesheet" href="/kh/hero.css" />
        <link rel="stylesheet" href="/kh/look.css" />
        <link rel="stylesheet" href="/kh-blog/blog.css" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
