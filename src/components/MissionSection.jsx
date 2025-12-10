import { useState } from 'react'
import icon1 from "../assets/icon1.png";
import icon2 from "../assets/icon2.png";

export default function MissionSection() {
  return (
    <section className="w-full py-50 bg-gray-100">
      <div className="max-w-full mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12">

        {/* LEFT SIDE */}
        <div className='text-left'>
          <h2 className="text-4xl font-bold text-gray-900 mb-10">Our Mission</h2>

          <p className="text-gray-700 leading-relaxed font-semibold text-lg">
            To provide innovative and strategic IT services aimed<br></br> at availing 
            our clients with total IT solutions to enable<br></br> them achieve their 
            business objectives and gain <br></br>a competitive edge in today’s 
            business environment.
          </p>
        </div>

        {/* RIGHT SIDE - CARDS */}
        <div className="grid grid-cols-1 mr-25 text-left md:grid-cols-2 gap-20 ">

          
          <div className="bg-white text-left rounded-xl p-6 shadow-lg shadow-[#aef5ef] hover:shadow-2xl transition duration-300">
            
            <div className="w-12 h-12 -mt-10 rounded-lg bg-[#aef5ef] flex items-center justify-center mb-4">
              <img src={icon1} alt="app" className="w-fit" />
            </div>

            <h3 className="text-xl text-gray-900 font-bold mb-3">What we build</h3>

            <p className="text-gray-600 mb-19">
              A suite of applications designed with usability goals in mind 
              that focus on business process automation.
            </p>

            <a href="#" className="text-blue-600 font-medium hover:underline">
              Take a tour ☐
            </a>
          </div>

          
          <div className="bg-white rounded-xl px-6 py-10 shadow-[#aef5ef] shadow-lg hover:shadow-2xl transition duration-300">
            
            <div className="w-12 h-12 rounded-lg -mt-13 bg-[#a0f5c8] flex items-center justify-center mb-4">
              <img src={icon2} alt="fingerprint" className="w-fit" />
            </div>

            <h3 className="text-xl text-gray-900 font-bold mb-3">What we do</h3>

            <p className="text-gray-600 mb-18">
              Our service offerings range from consultancy to software 
              development / customization and biometric verification.
            </p>

            <a href="#" className="text-blue-600 font-medium hover:underline">
              Take a tour ☐
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
