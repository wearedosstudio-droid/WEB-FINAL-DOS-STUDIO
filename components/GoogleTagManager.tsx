"use client";

import { useEffect } from "react";
import Script from "next/script";

const GTM_ID = "GTM-KMXCDVT4";
const STORAGE_KEY = "dos-studio-cookie-consent";
export const CONSENT_EVENT = "dos-studio-consent-change";

type GtagWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

// Google Tag Manager con Modo de consentimiento:
// las cookies empiezan denegadas y solo se activan cuando el visitante acepta el banner.
export default function GoogleTagManager() {
  useEffect(() => {
    const update = () => {
      let value: string | null = null;
      try {
        value = window.localStorage.getItem(STORAGE_KEY);
      } catch {
        value = null;
      }
      const w = window as GtagWindow;
      if (value && w.gtag) {
        const state = value === "accepted" ? "granted" : "denied";
        w.gtag("consent", "update", {
          ad_storage: state,
          ad_user_data: state,
          ad_personalization: state,
          analytics_storage: state,
        });
      }
    };
    update();
    window.addEventListener(CONSENT_EVENT, update);
    return () => window.removeEventListener(CONSENT_EVENT, update);
  }, []);

  return (
    <Script id="gtm" strategy="afterInteractive">
      {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
var c=null;try{c=localStorage.getItem('${STORAGE_KEY}')}catch(e){}
var g=c==='accepted'?'granted':'denied';
gtag('consent','default',{ad_storage:g,ad_user_data:g,ad_personalization:g,analytics_storage:g,wait_for_update:500});
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
    </Script>
  );
}
