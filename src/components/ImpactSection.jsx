import { useEffect, useState } from "react";

import T1 from "../assets/Team/Team1.jpg";
import T2 from "../assets/Team/Team2.png";
import T3 from "../assets/Team/Team3.png";
import T4 from "../assets/Team/Team4.png";
import T5 from "../assets/Team/Team5.png";

export default function ImpactSection() {

  const slides = [
    {
      title: 'Impact',
      img: T1,
      text: 'Playing a vital role in improving business efficiency and productivity through our various software applications.'
    },
    {
      title: 'Creativity',
      img: T2,
      text: 'Promote and drive ideas, to the next level..'
    },
    {
      title: 'Experience',
      img: T3,
      text: 'We Understand the Bussiness Environment'
    }
    
  ];

  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false); // start fade out

      setTimeout(() => {
        setIndex((prev) => (prev === 0 ? 1 : 0)); // switch slide
        setFade(true); // fade in
      }, 500); // fade duration
    }, 4000); // time before switching

    return () => clearInterval(interval);
  }, []);


  useEffect(() => {
    if (window.VANTA) {
      window.VANTA.NET({
        el: "#impact-bg",
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.00,
        minWidth: 200.00,
        backgroundColor: 0x1c1e20,
        color: 0xffffff,
        points: 12,
        maxDistance: 20,
        spacing: 18,
      });
    }
  }, []);

  return (
    <section id="impact-bg" className=" w-full h-[550px] relative overflow-hidden">

      {/* CONTENT */}
      <div className="absolute inset-0 flex flex-col  lg:flex-row items-center justify-center gap-10 px-10 z-10">
        <div
          className={`
          flex flex-col items-center text-center transition-opacity duration-500
          ${fade ? "opacity-100" : "opacity-0"}
        `}
        >
          {/* Circle Image */}


          <div className="w-[280px] h-[280px] md:w-[330px] md:h-[330px]  rounded-full flex items-center justify-center relative overflow-visible">
            {/* Small colored circles */}
            <span className="absolute top-15 right-12 w-6 h-6 bg-[#00b4ff] rounded-full"></span>
            <span className="absolute top-20 left-4 w-8 h-8 bg-[#71f7b8] rounded-full"></span>
            <span className="absolute bottom-20 right-6 w-5 h-5 bg-[#0051ff] rounded-full"></span>

            <div className="w-36 h-36 lg:w-72 lg:h-72 rounded-full overflow-hidden border-4 border-white shadow-lg">
              <img src={slides[index].img}
                alt="slide" className="w-full h-full object-cover" />
            </div>

            {/* Main person image
            <img
              src="/images/person.png"   // replace with your image
              alt="Impact Profile"
              className="w-[230px] md:w-[270px] rounded-full"
            /> */}
          </div>
        </div>

        {/* Text */}
        <div className="text-white text-left max-w-xl">
          <h1 className="lg:text-7xl font-extrabold text-left text-blue-300">{slides[index].title}</h1>
          <p className="lg:text-3xl text-left mt-5 leading-relaxed">
            {slides[index].text}
          </p>
        </div>
      </div>

    </section>
  );
}
