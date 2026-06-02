import Link from "next/link";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#17233A",
        color: "#fff",
      }}
    >
      <div className="ish-container ish-py-40">
        <div
          className="ish-grid ish-gap-40"
          style={{
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
          }}
        >
          {/* Company */}
          <div>
            <div className="ish-flex ish-items-center ish-gap-12 ish-mb-20">
              <img
                src="/logo.png"
                alt="Infoshard"
                style={{
                  width: "48px",
                  height: "48px",
                }}
              />

              <h3 className="ish-fs-24 ish-fw-700">
                INFOSHARD
              </h3>
            </div>

            <div
              style={{
                width: "100px",
                height: "1px",
                background: "#5B6B8B",
              }}
              className="ish-mb-24"
            />

            <p
              className="ish-fs-16"
              style={{
                lineHeight: "1.8",
                maxWidth: "380px",
              }}
            >
              Office No. 2, Radha Heights,
              Near HP Petrol Pump,
              Tathawade BRT Road,
              Dange Chowk, Chinchwad,
              Pune, Maharashtra 411033
            </p>

            <div className="ish-flex ish-gap-20 ish-mt-24">
              <a href="#">Facebook</a>
              <a href="#">Instagram</a>
              <a href="#">LinkedIn</a>
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="ish-fs-20 ish-fw-700 ish-mb-12">
              SUPPORT
            </h4>

            <div
              style={{
                width: "60px",
                height: "2px",
                background: "#5B6B8B",
              }}
              className="ish-mb-24"
            />

            <div className="ish-flex ish-flex-col ish-gap-16">
              <Link href="/privacy-policy">
                Privacy Policy
              </Link>

              <Link href="/terms">
                Terms and Conditions
              </Link>

              <Link href="/refund-policy">
                Refund Policies
              </Link>
            </div>
          </div>

          {/* Brands */}
          <div>
            <h4 className="ish-fs-20 ish-fw-700 ish-mb-12">
              OUR BRANDS
            </h4>

            <div
              style={{
                width: "60px",
                height: "2px",
                background: "#5B6B8B",
              }}
              className="ish-mb-24"
            />

            <div className="ish-flex ish-flex-col ish-gap-16">
              <Link href="/mechcareer">
                MechCareer
              </Link>

              <Link href="/boomcad">
                BoomCAD
              </Link>

              <Link href="/mechgrow">
                MechGrow
              </Link>

              <Link href="/aiskillgrow">
                AISkillGrow
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="ish-fs-20 ish-fw-700 ish-mb-12">
              CONTACT
            </h4>

            <div
              style={{
                width: "60px",
                height: "2px",
                background: "#5B6B8B",
              }}
              className="ish-mb-24"
            />

            <div className="ish-flex ish-flex-col ish-gap-16">
              <p>✉ support@infoshard.com</p>
              <p>☎ +91 8329556560</p>
              <p>☎ +91 9022834979</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className="text-center ish-py-20"
        style={{
          borderTop: "1px solid rgba(255,255,255,.08)",
          background: "#101827",
        }}
      >
        <p className="ish-fs-14">
          © 2026 Copyright : Infoshard
          Technologies Pvt. Ltd.
        </p>
      </div>
    </footer>
  );
}