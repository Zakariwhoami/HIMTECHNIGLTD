import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

import Home from "./Home.jsx";
import Recentactivities from "./components/RecentActivities.jsx";
import Impactsection from "./components/ImpactSection.jsx";
import Client from "./components/Client.jsx";
import Hero from "./components/Hero";
import Missionsection from "./components/MissionSection.jsx";

import Whatwebuild from "./components/WhatWeBuild.jsx";
import Whatwedo from "./components/WhatWeDo.jsx";
import Whatweare from "./components/WhoWeAre.jsx";
import Contactus from "./components/Contactus.jsx";

export default function App() {
  return (
    <>
      
      <div className="absolute inset-x-0 top-0 z-10 text-gray-800 mx-auto bg-gradient-to-br from-gray-900 to-gray-700">
        <Navbar />
        <main className="w-full text-white pt-10">
          <Hero />
          <section className="max-w-full">
            <div className="">

              <Missionsection/>

            </div>

            <Impactsection />
          </section>
          <Recentactivities />
          
        </main>
        <div className="bg-gradient-to-br from-gray-800  to-blue-200 flex items-center justify-between text-white">
          <Client/>
        </div>

        <Whatwebuild/>
        <Whatwedo/>
        <div className="bg-white min-w-full">
          <Whatweare/>
          <Contactus/>
        </div>
        
        
        <Footer />
      </div>

    </>
  );
};
