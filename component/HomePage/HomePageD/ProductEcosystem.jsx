import React from "react";

const products = [
  {
    title: "AI Chatbot",
    image: "/home-page/aichatbot.webp",
    description:
      "Smart bot for website & WhatsApp. Answers questions, captures leads & books appointments — all day, all night, no human needed.",
    color: "#FF5A7A",
  },
  {
    title: "AI Sales Calling",
    image: "/home-page/aicalling.webp",
    description:
      "AI voice agent calls your leads, qualifies them, handles objections & books meetings — like a full sales team at fraction of cost.",
    color: "#22C55E",
  },
  {
    title: "Google Business AI",
    image: "/home-page/googleai.webp",
    description:
      "Auto-reply to Google reviews, post updates & optimize your GMB profile. Stay ranked, stay trusted, stay ahead of competition.",
    color: "#F97316",
  },
  {
    title: "Social Media AI",
    image: "/home-page/socialmedia.webp",
    description:
      "AI creates & schedules posts for Instagram, Facebook & LinkedIn. Replies to comments & grows your audience automatically.",
    color: "#7C3AED",
  },
];

export default function ProductEcosystem() {
  return (
    <section
      className="ish-py-40"
      style={{
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(180deg,#ffffff 0%,#f8fbff 100%)",
      }}
    >
      {/* Background Glow */}
      <div
        style={{
          position: "absolute",
          top: "-200px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "700px",
          height: "700px",
          background: "#3B82F6",
          opacity: 0.08,
          filter: "blur(160px)",
          pointerEvents: "none",
        }}
      />

      <div className="ish-container">
        {/* Heading */}
        <div className="text-center ish-mb-32">
          <h2
            className="ish-fs-28 ish-fw-600"
            style={{
              color: "#0F172A",
            }}
          >
            One Ecosystem. Four Powerful Platforms.
          </h2>

          <p className="ish-fs-16 ish-fw-500 tect-center text-muted ish-mt-12">
            Learn, Build, Practice and Grow with Infoshard's complete
            engineering, AI and career ecosystem.
          </p>
        </div>

        {/* Cards */}
        <div className="ish-gap-20 ish-grid ish-grid-4">
          {products.map((item) => (
            <div className="ish-p-10 ish-b ish-r-10" key={item.title}>
              {/* Image */}
              <div
                className="ish-r-10 ish-mb-20"
                style={{
                  aspectRatio: "16/9",
                  overflow: "hidden",

                  background: "#F8FAFC",
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </div>

              {/* Title */}
              <h3
                className="ish-fs-20 ish-fw-500 ish-mb-12 text-center"
                style={{
                  color: "#0F172A",
                }}
              >
                {item.title}
              </h3>

              {/* Description */}
              <p
                className="ish-fs-14 ish-fw-400 ish-mb-16 text-center"
                style={{
                  minHeight: "72px",
                  lineHeight: "24px",
                }}
              >
                {item.description}
              </p>

              {/* Button */}
              <div className="ish-flex ish-justify-center ish-mb-12">
                <button
                  className="ish-btn ish-btn-fill ish-w-75 ish-r-10 text-white"
                  style={{
                    border: "none",
                  }}
                >
                  Explore {item.title} →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
