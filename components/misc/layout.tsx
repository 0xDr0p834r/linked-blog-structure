import type React from "react";
import { useRouter } from "next/router";
import Script from "next/script";
import Footer from "./footer";
import Header from "./header";
import ScrollProgress from "./scroll-progress";
import { geist, geistMono } from "../../lib/fonts";

type Props = {
  children: React.ReactNode;
};

// The full profile header opens the front pages; reading pages get a small one.
const FRONT_PAGES = ["/", "/blog"];

const Layout = ({ children }: Props) => {
  const { pathname } = useRouter();
  const compact = !FRONT_PAGES.includes(pathname);
  return (
    <div
      className={`${geist.className} ${geistMono.variable} flex flex-col min-h-screen overflow-hidden bg-white dark:bg-zinc-900 text-gray-900 dark:text-gray-100 kh-shell ${compact ? "kh-compact" : ""}`}
    >
      <ScrollProgress />
      <Header />
      {/* Profile header and footer walk: shown only in the 8-bit look, filled in by the scripts below. */}
      <div className="kh-only kh-top">
        <div className="kh-wrap">
          <div className="kh" id="khHero" data-site="blog" data-focus="for certs">
            <div className="kh-col">
              <div id="khTop" />
              <p className="kh-quote">
                &ldquo;I&rsquo;m still ready for Hogwarts.&rdquo;
              </p>
              {/* The same link row as kyleho.net. */}
              <nav data-kh-links="" aria-label="Kyle's profiles elsewhere" />
            </div>
          </div>
        </div>
      </div>
      <main className="grow">{children}</main>
      <div className="kh-only kh-foot">
        <p className="kh-beware">Beware of falling koalas.</p>
        <div className="kwalk parade" data-cast="k,w,k" data-sidekicks="" />
      </div>
      <Footer />
      {/* The switch between looks: a wandering koala, drawn by look.js. */}
      <button type="button" id="khLook" className="kh-look" />
      <Script src="/kh/look.js" strategy="afterInteractive" />
      {/* Shared with the kyleho.net homepage (kyleho-net hero/links.js): change links there. */}
      <Script
        src="https://kyleho.net/hero/links.js"
        strategy="afterInteractive"
      />
    </div>
  );
};

export default Layout;
