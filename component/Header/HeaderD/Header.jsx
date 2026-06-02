import React, { useState } from "react";
import domain from "../../config";
import LoginPage from "../../Login/LoginD/LoginPage";
function Header() {
  const [activeMenu, setActiveMenu] = useState("Home");
 const [businessDropdown, setBusinessDropdown] = useState(false);
 const [activeModal, setActiveModal] = useState(null);




const closeModal = () => {
  setActiveModal(null);
};

const openModal = (type) => {
  setActiveModal(type);
};
  const switchModal = (type) => {
    setActiveModal(type);
  };
  return (
    <>
    {activeModal && (
  <div className={`overlay modal-top`}>
    {activeModal === "login" && (
      <LoginPage
        isModal
        onCloseModal={closeModal}
        onSwitchModal={switchModal}
      />
    )}

    {activeModal === "register" && (
      <RegisterPage
        isModal
        onCloseModal={closeModal}
        onSwitchModal={switchModal}
      />
    )}
  </div>
)}

      {/* MAIN HEADER */}
      <header
  className=""
  style={{
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    zIndex: 1000,
    background: "#fff",
  }}
>
        <div
          className=" ish-container
            bg-surface
            ish-r-14
            ish-sh
            ish-sh-1
            ish-sh-soft
            
            ish-py-8
          "
        >
          <div className="ish-flex ish-items-center ish-justify-between">
            {/* LOGO */}
            <div className="ish-flex ish-items-center ish-gap-12">
              <img
                src="/home-page/infoShard-logo.svg"
                alt="Infoshard Logo"
                width="35"
                height="35"
              />

              <div>
                <h1
                  className="ish-fs-24 ish-fw-700"
                  style={{ margin: 0, lineHeight: 1 }}
                >
                  INFOSHARD
                </h1>

                <p
                  className="text-muted ish-fs-10 ish-fw-500 "
                  style={{
                    margin: "2px 0 0",

                    letterSpacing: "1.5px",

                    textTransform: "uppercase",
                    lineHeight: 1.2,
                  }}
                >
                  TECHNOLOGIES PVT. LTD.
                </p>
              </div>
            </div>
            {/* NAVIGATION */}
            <nav>
              <ul className="ish-flex ish-mt-12 ish-gap-32">
                {/* HOME */}
                <li>
                  <a
                    href="#"
                    onClick={() => setActiveMenu("Home")}
                    className={`
          ish-fs-14
          ${
            activeMenu === "Home"
              ? "text-primary ish-fw-600"
              : "text ish-fw-500"
          }
          ish-pb-24
        `}
                    style={{
                      borderBottom:
                        activeMenu === "Home"
                          ? "3px solid var(--ish-primary)"
                          : "3px solid transparent",
                    }}
                  >
                    About us
                  </a>
                </li>

       
                {/* BUSINESS MEGA MENU */}
                <li
                  style={{ position: "relative" }}
                  onMouseEnter={() => setBusinessDropdown(true)}
                  onMouseLeave={() => setBusinessDropdown(false)}
                >
                  {/* MENU BUTTON */}
                <a
  href="#"
  onClick={() => setActiveMenu("Business")}
  className={`
    ish-fs-14
    ${
      activeMenu === "Business"
        ? "text-primary ish-fw-600"
        : "text ish-fw-500"
    }
    ish-pb-24
    ish-flex
    ish-items-center
    ish-gap-6
  `}
  style={{
    borderBottom:
      activeMenu === "Business"
        ? "3px solid var(--ish-primary)"
        : "3px solid transparent",
  }}
>
  <span>Products</span>

  <img
    src="/home-page/dropdown (2).svg"
    alt="arrow"
    width="16"
    height="16"
    style={{
      display: "block",
    }}
  />
</a>

                  {/* MEGA MENU */}
                  {businessDropdown && (
                    <div
                      className="
        bg-surface
        ish-r-10
        ish-sh
        ish-sh-2
        ish-p-20
        ish-flex
        ish-gap-40
      "
                     style={{
  position: "absolute",
  top: "calc(100% + 12px)",   // <-- nav item ke neeche open hoga
  left: "-40px",
  minWidth: "368px",
  zIndex: 999,
}}
                    >
                      {/* LEFT COLUMN */}
                      <div>
                        <h3
                          className="
            ish-fs-18
            ish-fw-700
            ish-mb-20
          "
                        >
                          Brands
                        </h3>

                        <div className="ish-flex ish-flex-col ish-gap-16">
                       

                          <a
                            href="#"
                            className="
              ish-fs-14
              ish-fw-500
              text
            "
                          >
                            MechCareer
                          </a>

                   

                          <a
                            href="#"
                            className="
              ish-fs-14
              ish-fw-500
              text
            "
                          >
                            AISkillGrow
                          </a>
                        </div>
                      </div>

                      {/* DIVIDER */}
                      <div
                        style={{
                          width: "1px",
                          background: "#e5e7eb",
                        }}
                      ></div>

                      {/* RIGHT COLUMN */}
                      <div>
                        <h3
                          className="
            ish-fs-18
            ish-fw-700
            ish-mb-20
          "
                        >
                          Services
                        </h3>

                        <div className="ish-flex ish-flex-col ish-gap-16">
                          <a
                            href="#"
                            className="
              ish-fs-14
              ish-fw-500
              text
            "
                          >
                            Technical Staffing
                          </a>
                        </div>
                      </div>
                    </div>
                  )}
                </li>

                {/* CAREER */}
                <li>
                  <a
                    href="#"
                    onClick={() => setActiveMenu("Career")}
                    className={`
          ish-fs-14
          ${
            activeMenu === "Career"
              ? "text-primary ish-fw-600"
              : "text ish-fw-500"
          }
          ish-pb-24
        `}
                    style={{
                      borderBottom:
                        activeMenu === "Career"
                          ? "3px solid var(--ish-primary)"
                          : "3px solid transparent",
                    }}
                  >
                    Career
                  </a>
                </li>

                {/* CONTACT */}
                <li>
                  <a
                    href="#"
                    onClick={() => setActiveMenu("Contact Us")}
                    className={`
          ish-fs-14
          ${
            activeMenu === "Contact Us"
              ? "text-primary ish-fw-600"
              : "text ish-fw-500"
          }
          ish-pb-24
        `}
                    style={{
                      borderBottom:
                        activeMenu === "Contact Us"
                          ? "3px solid var(--ish-primary)"
                          : "3px solid transparent",
                    }}
                  >
                    Contact Us
                  </a>
                </li>
              </ul>
            </nav>

            {/* BUTTONS */}
            <div className="ish-flex ish-items-center ish-gap-12">
              {/* LOGIN */}
           <button
  className="
    ish-btn
    ish-btn-outline
    ish-btn-md
    ish-r-10
    ish-px-20
    ish-flex
    ish-items-center
    ish-gap-8
  "
  onClick={() => openModal("login")}
>
  <img
    src="home-page/login1.svg"
    alt="user"
    width="20"
    height="20"
  />
  Login
</button>

              {/* REGISTER */}
             <button
  className="
    ish-btn
    ish-btn-fill
    ish-btn-md
    ish-r-10
    ish-px-20
    ish-flex
    ish-items-center
    ish-gap-8
  "
  onClick={() => openModal("register")}
>
  <img
    src="home-page/person1.svg"
    alt="user"
    width="20"
    height="20"
  />
  Register
</button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
