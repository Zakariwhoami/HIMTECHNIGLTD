import { useState } from 'react'
import icon1 from "../assets/icon1.png";
import icon2 from "../assets/icon2.png";

import i1 from "../assets/client/icon1.jpg";
import i2 from "../assets/client/icon2.png";
import i3 from "../assets/client/icon3.jpg";
import i4 from "../assets/client/icon4.png";
import i5 from "../assets/client/icon5.jpg";

import React from "react";

const activities = [
  {
    date: "MAR '20",
    title: "NIRSAL – HANDS-ON TRAINING",
    description:
      "Hands-on training for NIRSAL's personnel on the use of CABSOL Accounting and Financial Management Solution.",
    logo: i1,
  },
  {
    date: "FEB '20",
    title: "North East Development Commission",
    description:
      "Deployment of CABSOL Accounting and Financial Management Solution and CABSOL Payroll Solutions.",
    logo: i2,
  },
  {
    date: "DEC '19",
    title: "Ministry of Education",
    description:
      "Development and deployment of a computerised system for the Evaluation and Accreditation of certificates.",
    logo: i3,
  },
  {
    date: "DEC '19",
    title: "Nigerian Defence Academy",
    description:
      "Development, deployment and support of the online application portal for the 72nd Regular Combatant Course Admission.",
    logo: i4,
  },
  {
    date: "MAR '20",
    title: "Biometric Verification for Kogi State Staff and Pensioners",
    description:
      "Biometric capture and verification exercise for Kogi State employees and pensioners to aid payment entitlements.",
    logo: i5,
  },
];

export default function RecentActivities() {
  return (
    <section className="w-full py-20 pt-15 text-left bg-[#f7f8fa]">
      <p className="text-center text-4xl md:text-3xl font-bold mb-14 text-[#111]">
        Recent Activities
      </p>

      <div className="max-w-7xl mx-auto flex flex-col gap-8 px-4">
        {activities.map((item, index) => (
          <div
            key={index}
            className="
              bg-white shadow-md hover:shadow-xl transition-all duration-300
              rounded-xl p-8 flex md:flex-row flex-col gap-10 items-center
              border border-gray-200
            "
          >
            {/* DATE BLOCK */}
            <div className="flex flex-col items-center justify-center bg-gray-100 text-gray-700 font-bold rounded-xl px-6 py-5 text-xl">
              {item.date.split(" ")[0]}
              <span className="text-sm font-normal">{item.date.split(" ")[1]}</span>
            </div>

            {/* LOGO */}
            <img
              src={item.logo}
              alt="logo"
              className="w-25 h-25 object-contain"
            />

            {/* TEXT */}
            <div className="flex flex-col text-gray-900">
              <h2 className="text-lg md:text-2xl font-semibold">{item.title}</h2>
              <p className="text-gray-600 mt-2 leading-relaxed text-sm md:text-base">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
