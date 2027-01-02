import type React from "react";
import { useRouter } from "next/router";
import Script from "next/script";
import Footer from "./footer";
import Header from "./header";
import { useMiniProfile } from "./mini-profile";
import ScrollProgress from "./scroll-progress";
import { geist, geistMono } from "../../lib/fonts";

type Props = {
  children: React.ReactNode;
};

const Layout = ({ children }: Props) => {
  const { asPath } = useRouter();
  const parkedProfile = useMiniProfile(asPath);
  return (
    <div
      className={`${geist.className} ${geistMono.variable} flex flex-col min-h-screen overflow-hidden bg-white dark:bg-zinc-900 text-gray-900 dark:text-gray-100 kh-shell`}
    >
      <ScrollProgress />
      <Header />
      <div ref={parkedProfile} hidden />
      <main className="grow">{children}</main>
      {/* Footer walk: shown only in the 8-bit look, filled in by the scripts below. */}
      <div className="kh-only kh-foot">
        <p className="kh-beware">Beware of falling koalas.</p>
        <div className="kwalk parade" data-cast="k,w,k" data-sidekicks="" />
      </div>
      <Footer />
      {/* The switch between looks: a wandering koala, drawn by look.js. */}
      <button type="button" id="khLook" className="kh-look" />
      <Script src="/kh/look.js" strategy="afterInteractive" />
    </div>
  );
};

export default Layout;
