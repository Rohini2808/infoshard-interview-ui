// pages/index.js

import Head from "next/head";

import DesktopHome from "../component/HomePage/HomePageD/HomePage";
import MobileHome from "../component/HomePage/HomePageM/HomePageM";

export default function Home({ isMobile }) {
  return (
    <>
      <Head>
        <title>Infoshard Technology</title>

        <meta
          name="description"
          content="Mechanical Design Courses"
        />

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        />
      </Head>

      <div>
        {isMobile ? <MobileHome /> : <DesktopHome />}
      </div>
    </>
  );
}

export async function getServerSideProps(context) {
  const userAgent =
    context.req.headers["user-agent"] || "";

  const isMobile =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      userAgent
    );

  return {
    props: {
      isMobile,
    },
  };
}