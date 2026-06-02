import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      className="ish-py-40"
      style={{
        background:
          "linear-gradient(135deg,#06142E 0%,#0A2A5E 40%,#1565C0 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background Glow */}
      <div
        style={{
          position: "absolute",
          width: "500px",
          height: "500px",
          background: "rgba(255,255,255,0.08)",
          borderRadius: "50%",
          filter: "blur(120px)",
          top: "-150px",
          right: "-150px",
        }}
      />

      <div className="ish-container">
        <div
          className="ish-flex ish-items-center"
          style={{
            gap: "80px",
            flexWrap: "wrap",
          }}
        >
          {/* LEFT */}
          <div
            style={{
              flex: 1,
              minWidth: "320px",
              zIndex: 2,
            }}
          >
            <div
              className="ish-mb-20"
              style={{
                display: "inline-block",
                padding: "10px 18px",
                background: "rgba(255,255,255,0.12)",
                backdropFilter: "blur(10px)",
                borderRadius: "999px",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.15)",
              }}
            >
              🚀 Engineering • AI • Career Growth
            </div>

            <h1
              className="ish-fw-700 text-white ish-fs-40"
              style={{
                
                marginBottom: "20px",
                maxWidth: "700px",
              }}
            >
              Empowering Careers,
            
              Driving Innovation
            </h1>

            <p
              className="text-white"
              style={{
                fontSize: "20px",
                opacity: 0.9,
                lineHeight: "1.8",
                maxWidth: "650px",
              }}
            >
              Infoshard Technologies builds next-generation platforms
              for learning, hiring, engineering design and AI-powered
              career development.
            </p>
{/* Expertise */}
<div
  className="ish-mt-24"
  style={{
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  }}
>
  {[
    "Artificial Intelligence Solutions",
    "Workforce Development Platforms",
    "Career & Recruitment Technology",
    "Process Automation",
    "Enterprise Digital Solutions",
  ].map((item) => (
    <div
      key={item}
      className="ish-flex ish-items-center"
      style={{
        gap: "12px",
        color: "#fff",
        fontSize: "18px",
      }}
    >
      <span
        style={{
          color: "#4ADE80",
          fontWeight: "700",
          fontSize: "20px",
        }}
      >
        ✔
      </span>

      <span>{item}</span>
    </div>
  ))}
</div>
            <div
              className="ish-flex ish-gap-16 ish-mt-32"
              style={{ flexWrap: "wrap" }}
            >
              <button className="ish-btn ish-btn-fill ish-btn-lg">
                Explore Products
              </button>

              <button
                className="ish-btn ish-btn-lg"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  backdropFilter: "blur(10px)",
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,0.2)",
                }}
              >
                Contact Us
              </button>
            </div>

         
          </div>

          {/* RIGHT */}
          <div
            style={{
              flex: 1,
              minWidth: "320px",
              position: "relative",
              zIndex: 2,
            }}
          >
            {/* Main Image Card */}
            <div className="ish-r-10"
  style={{
    position: "relative",
    width: "100%",
    aspectRatio: "16/9",
    borderRadius: "30px",
    overflow: "hidden",

    

  }}
>
  <div
    style={{
      position: "relative",
      width: "100%",
      height: "100%",
    }}
  >
    <Image
      src="/home-page/heroimage.webp"
      alt="Infoshard Technologies"
      fill
      priority
      style={{
        objectFit: "contain",
        borderRadius: "20px",
      }}
    />
  </div>
</div>
            {/* Floating Card 1 */}
            <div
              style={{
                position: "absolute",
                top: "30px",
                left: "-30px",
                background: "#fff",
                padding: "16px 20px",
                borderRadius: "16px",
                boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
              }}
            >
              <h4 style={{ fontWeight: "700" }}>AI Powered</h4>
              <p style={{ fontSize: "14px", color: "#666" }}>
                Smart Career Solutions
              </p>
            </div>

            {/* Floating Card 2 */}
            <div
              style={{
                position: "absolute",
                bottom: "30px",
                right: "-20px",
                background: "#fff",
                padding: "16px 20px",
                borderRadius: "16px",
                boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
              }}
            >
              <h4 style={{ fontWeight: "700" }}>Engineering Hub</h4>
              <p style={{ fontSize: "14px", color: "#666" }}>
                Learn • Build • Grow
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}