import { useEffect, useState } from "react";
import image from "../assets/image3.png";


export default function HeroSection() {
  const text = "bring your ideas to life";
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [speed, setSpeed] = useState(100);

  useEffect(() => {
    let i = 0;

    const typing = () => {
      if (!isDeleting) {
        setDisplayText(text.substring(0, displayText.length + 1));

        if (displayText.length + 1 === text.length) {
          setTimeout(() => setIsDeleting(true), 1500); // pause before deleting
        }
      } else {
        setDisplayText(text.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
        }
      }
    };

    const timer = setTimeout(typing, speed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting]);


  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 max-w-full h-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${image})`,
        }}
      ></div>


      {/* Content Wrapper */}
      <div className="relative z-10 max-w-9xl mx-0 h-full flex text-left items-center px-6 lg:px-12">
        <div className="w-full lg:w-1/2">
          <h5 className="text-5xl font-semibold text-white">
            Leveraging Technology To <br></br>
            <span className="border-r-4 text-3xl text-blue-300 ml-1 animate-pulse">{displayText}</span>
          </h5>

          <p className="text-gray-200 py-2 leading-relaxed">
            Using cutting edge methodologies and a user centered<br></br>
            approach to maximize value to our clients.
          </p>

          <button
            type="button"
            onClick={() => {
              const section = document.getElementById("whatwebuild");
              section?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-3 py-2 mt-3 bg-blue-500 hover:bg-blue-600 text-white font-bold text-sm rounded-md shadow-md transition cursor-pointer"
          >
            CHECK OUT OUR SOLUTIONS
          </button>

        </div>




      </div>
    </section>
  );
}
