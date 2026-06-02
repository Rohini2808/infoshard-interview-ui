// pages/_app.js

import Head from "next/head";
import { useEffect, useState } from "react";

import Header from "../component/Header/HeaderD/Header"
 import HeaderM from "../component/Header/HeaderM/HeaderM";
 import FooterD from "../component/Footer/FooterD/Footer";
// import HeaderM from "../component/Header/HeaderM/HeaderM";
// import FooterD from "../component/Footer/FooterD";
// import FooterM from "../component/Footer/FooterM";
import { Roboto } from "next/font/google";
import "../styles/infoshard.min.css";
import "../styles/theme.css"

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export default function App({ Component, pageProps }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth <= 800);
    };

    checkScreen();

    window.addEventListener("resize", checkScreen);

    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  return (
    <>
      <Head>
        {/* GOOGLE ANALYTICS */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
        />

        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];

              function gtag(){
                dataLayer.push(arguments);
              }

              gtag('js', new Date());

              gtag('config', 'G-XXXXXXXXXX');
            `,
          }}
        />

        {/* SEO */}
        <meta
          name="robots"
          content="index, follow"
        />

        <meta
          name="googlebot"
          content="index, follow"
        />

        <meta
          name="referrer"
          content="strict-origin-when-cross-origin"
        />

        {/* BASIC META */}
        <meta charSet="UTF-8" />

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        />

        <meta
          httpEquiv="X-UA-Compatible"
          content="IE=edge"
        />

        {/* OPEN GRAPH */}
        <meta
          property="og:type"
          content="website"
        />

        <meta
          property="og:title"
          content="MechCareer"
        />

        <meta
          property="og:description"
          content="Mechanical Design Courses"
        />

        <meta
          property="og:image"
          content="https://mechcareer.in/logo.png"
        />

        <meta
          property="og:url"
          content="https://mechcareer.in"
        />

        {/* TWITTER */}
        <meta
          name="twitter:card"
          content="summary_large_image"
        />

        <meta
          name="twitter:title"
          content="MechCareer"
        />

        <meta
          name="twitter:description"
          content="Mechanical Design Courses"
        />

        <meta
          name="twitter:image"
          content="https://mechcareer.in/logo.png"
        />
      </Head>

      {/* HEADER */}
       <div className={roboto.className}>
      {isMobile ? <HeaderM /> : <Header />}

      {/* PAGE */}
      <Component {...pageProps} />
       
        {isMobile ? <FooterM /> : <FooterD />}
        </div>
    </>
  );
}