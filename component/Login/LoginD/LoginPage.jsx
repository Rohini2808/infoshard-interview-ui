// "use client";

import Image from "next/image";

export default function LoginPage() {
  return (
    <div
      className="ish-flex"
      style={{
        width: "100%",
        maxWidth: "1000px",

        background: "#fff",
        borderRadius: "20px",

        boxShadow: "0 20px 60px rgba(0,0,0,.15)",
      }}
    >
      <button
        className="popup-close ish-pos-relative"
        onClick={() => {
          // close modal logic here
        }}
      >
        ×
      </button>
      {/* LEFT SIDE */}

      <div
        className="ish-flex ish-items-center ish-justify-center ish-p-20"
        style={{
          width: "44%",
          background: "linear-gradient(135deg,#1066C2 0%, #0B4C92 100%)",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <img
            src="/login-image.png"
            alt="Login"
            style={{
              width: "100%",
              maxWidth: "280px",
              height: "auto",
            }}
          />

          <h2
            className="ish-fw-700"
            style={{
              color: "#fff",
              marginTop: "20px",
              fontSize: "28px",
            }}
          >
            Welcome Back
          </h2>

          <p
            style={{
              color: "rgba(255,255,255,.85)",
              lineHeight: "1.6",
              marginTop: "10px",
            }}
          >
            Access AI-powered solutions, workforce development and recruitment
            technologies.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}

      <div
        className="ish-flex ish-items-center ish-justify-center "
        style={{
          width: "60%",
        }}
      >
        {/* Yahan tumhara pura login form */}
        <div
          className="
           
            ish-r-14
            ish-sh
            ish-py-20
          "
          style={{
            width: "100%",
            maxWidth: "500px",
          }}
        >
          <h2
            className=" text-center
              ish-fs-32
              ish-fw-700
              text
              ish-mb-8
            "
          >
            Login
          </h2>

          <p
            className=" text-center
              text-muted
              ish-fs-14
              ish-mb-24
            "
          >
            Sign in to your account
          </p>

          {/* GOOGLE */}

          <button
            className=" ish-r-10
              ish-btn
              ish-btn-outline
              ish-btn-block
            "
            style={{
              width: "100%",
              margin: 0,
              marginBottom: "20px",
            }}
          >
            Continue with Google
          </button>

          {/* LINKEDIN */}

          <button
            className="ish-btn ish-btn-block ish-btn-fill ish-r-10"
            style={{ marginLeft: "0px" }}
          >
            Continue with LinkedIn
          </button>

          <div className="text-center text-muted ish-mb-24">OR</div>

          {/* EMAIL */}

          <div className="ish-mb-16">
            <label
              className="
                ish-fs-14
                ish-fw-600
                text
                ish-mb-8
              "
              style={{
                display: "block",
              }}
            >
              Email Address
            </label>

            <input
              type="email"
              className="ish-input1"
              placeholder="Enter email"
            />
          </div>

          {/* PHONE */}

          <div className="ish-mb-16">
            <label
              className="
                ish-fs-14
                ish-fw-600
                text
                ish-mb-8
              "
              style={{
                display: "block",
              }}
            >
              Phone Number
            </label>

            <input
              type="tel"
              className="ish-input1"
              placeholder="Enter phone number"
            />
          </div>

          {/* PASSWORD */}

          <div className="ish-mb-24">
            <label
              className="
                ish-fs-14
                ish-fw-600
                text
                ish-mb-8
              "
              style={{
                display: "block",
              }}
            >
              Password
            </label>

            <input
              type="password"
              className="ish-input1"
              placeholder="Enter password"
            />
          </div>

          {/* LOGIN */}

          <button
            className=" ish-r-10
              ish-btn
              ish-btn-fill
              ish-btn-block
            "
            style={{
              width: "100%",
              margin: 0,
            }}
          >
            Login
          </button>

          <p
            className="
              text-muted
              ish-fs-14
              text-center
              ish-mt-20
            "
          >
            Don't have an account?{" "}
            <span
              className="text-primary ish-fw-600"
              style={{
                cursor: "pointer",
              }}
            >
              Register
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
