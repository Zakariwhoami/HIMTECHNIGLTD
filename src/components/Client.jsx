import React, { useRef } from "react";

import i1 from "../assets/client/icon1.jpg";
import i2 from "../assets/client/icon2.png";
import i3 from "../assets/client/icon3.jpg";
import i4 from "../assets/client/icon4.png";
import i5 from "../assets/client/icon5.jpg";
import i6 from "../assets/client/icon6.png";
import i7 from "../assets/client/icon7.jpg";
import i8 from "../assets/client/icon8.png";
import i9 from "../assets/client/icon9.jpg";
import i10 from "../assets/client/icon10.jpg";
import i11 from "../assets/client/icon11.jpg";
import i12 from "../assets/client/icon12.jpg";
import i13 from "../assets/client/icon13.jpg";
import i14 from "../assets/client/icon14.jpg";
import i15 from "../assets/client/icon15.jpg";

const activities = [
  { logo: i1 }, { logo: i2 }, { logo: i3 }, { logo: i4 }, { logo: i5 },
  { logo: i6 }, { logo: i7 }, { logo: i8 }, { logo: i9 }, { logo: i10 },
  { logo: i11 }, { logo: i12 }, { logo: i13 }, { logo: i14 }, { logo: i15 },
];

export default function Client() {
  const sliderRef = useRef(null);
  let isDown = false;
  let startX;
  let scrollLeft;

  const mouseDown = (e) => {
    isDown = true;
    sliderRef.current.classList.remove("cursor-grab");
    sliderRef.current.classList.add("cursor-grabbing");

    startX = e.pageX - sliderRef.current.offsetLeft;
    scrollLeft = sliderRef.current.scrollLeft;
  };

  const mouseLeave = () => {
    isDown = false;
    sliderRef.current.classList.remove("cursor-grabbing");
    sliderRef.current.classList.add("cursor-grab");
  };

  const mouseUp = () => {
    isDown = false;
    sliderRef.current.classList.remove("cursor-grabbing");
    sliderRef.current.classList.add("cursor-grab");
  };

  const mouseMove = (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section id="client" className="w-full bg-white py-16">

      <div
        ref={sliderRef}
        className="overflow-hidden whitespace-nowrap cursor-grab"
        onMouseDown={mouseDown}
        onMouseLeave={mouseLeave}
        onMouseUp={mouseUp}
        onMouseMove={mouseMove}
      >
        {/* AUTO SLIDER */}
        <div className="flex items-center gap-10 animate-slide">
          {activities.concat(activities).map((item, index) => (
            <img
              key={index}
              src={item.logo}
              alt="client logo"
              className="h-45 w-auto object-contain"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
