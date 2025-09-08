import React, { useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "remixicon/fonts/remixicon.css";

function App() {
  let [showContent, setShowContent] = useState(false);
  useGSAP(() => {
    const tl = gsap.timeline();
    tl.to(".vi-mask-group", {
      rotate: 10,
      ease: "power4.inOut",
      transformOrigin: "50% 50%",
      duration: 2,
    }).to(".vi-mask-group", {
      scale: 10,
      duration: 2,
      delay: 1,
      ease: "expo.inOut",
      transformOrigin: "50% 50%",
      opacity: "0",
      onUpdate: function () {
        if (this.progress() >= 0.9) {
          document.querySelector(".svg").remove();
          setShowContent(true);
          this.kill();
        }
      },
    });
  });

  useGSAP (() =>{
    const main = document.querySelector(".main");

    main?.addEventListener("mousemove", function(e){
      const xMove = (e.clientX / window.innerWidth - 0.5) * 40;
      gsap.to(".imagesDiv .text",{
        x: '${-50 - xMove * 0.4}%'
      })

    })
  }, [showContent]);

  return (
    <>
      <div className="svg flex items-center justify-center fixed top-0 left-0 w-full h-screen z-[100] overflow-hidden bg-[#000]">
        <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <mask id="viMask">
              {/* Black background hides everything */}
              <rect width="100%" height="100%" fill="black" />
              {/* White text reveals the image */}
              <text
                className="vi-mask-group"
                x="50%"
                y="50%"
                fontSize="250"
                textAnchor="middle"
                fill="white"
                dominantBaseline="middle"
                fontFamily="Arial Black"
              >
                VI
              </text>
            </mask>
          </defs>

          {/* Image masked by the text */}
          <image
            href="/bg.png"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#viMask)"
          />
        </svg>
      </div>

      {showContent && (
        <div className="main w-full ">
          <div className="landing w-full h-screen bg-black">
            <div className="Navbar absolute top-0 left-0 z-[10] w-full py-10 px-10 ">
              <div className="Logo flex gap-3">
                <div className="Lines flex flex-col gap-1.5">
                  <div className="line w-10 h-1.5 bg-white"></div>
                  <div className="line w-7 h-1.5 bg-white"></div>
                  <div className="line w-4 h-1.5 bg-white"></div>
                </div>
                <h3 className="text-3xl text-white">Rockstar</h3>
              </div>
            </div>

            <div className="imagesDiv relative w-full h-screen ">
              <img
                className="absolute top-0 left-0 w-full h-full object-cover"
                src="/sky.png"
                alt=""
              />
              <img
                className="absolute top-0 left-0 w-full h-full object-cover"
                src="/bg.png"
                alt=""
              />
              <div className="text absolute text-white flex flex-col gap-3 top-15 left-1/2 -translate-x-1/2">
                <h1 className="text-[9rem] leading-none -ml-40">grand</h1>
                <h1 className="text-[9rem] leading-none ml-20">theft</h1>
                <h1 className="text-[9rem] leading-none -ml-40">auto</h1>
              </div>
              <img
                className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[80%] object-contain"
                src="/girl.png"
                alt=""
              />
              
            </div>
            <div className="btmbar text-white absolute bottom-0 bg-gradient-to-t from-black to-transparent left-0 w-full py-13 px-10 ">
              <div className="flex gap-4 items-center">
                <i className="text-2xl ri-arrow-down-fill"></i>
                <h3 className="text-1xl [Helvetica_Now_Display]">
                  Scroll Down
                </h3>
              </div>
              <img
                className="absolute h-[65px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                src="/Brands-removebg.png"
                alt=""
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
export default App;
