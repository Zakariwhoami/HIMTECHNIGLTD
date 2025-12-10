import React from 'react';
import logo from "../assets/person.jpg";
import T1 from "../assets/Team/Team1.jpg";
import T2 from "../assets/Team/Team2.png";
import T3 from "../assets/Team/Team3.png";
import T4 from "../assets/Team/Team4.png";
import T5 from "../assets/Team/Team5.png";

const CompanySection = () => {

  const teamMembers = [
    {
      name: "Hashim A.S. Muh’d",
      role: "Chief Executive Office | Software Engineer",
      bio: "Fullstack developer, server-side expert and building cutting-edge systems. Loves chess.",
      image: T1
    },
    {
      name: "Malami Bashir Soye",
      role: "Managing Director",
      bio: "...",
      image: T2
    },
    {
      name: "Maryam Kabir",
      role: "Human Resources",
      bio: "...",
      image: T3
    },
    {
      name: "zakariya Salisu Ismail",
      role: "Software Engineer",
      bio: "Fullstack developer, server-side expert and building cutting-edge systems. Loves chess.",
      image: T4
    },
    {
      name: "Muhammad Muhammad Usman",
      role: "Software Engineer",
      bio: "Fullstack developer, server-side expert and building cutting-edge systems. Loves chess.",
      image: T5
    }
  ];

  return (
    <div id='whatweare' className="max-w-7xl mx-auto px-6 py-12 bg-white font-sans text-gray-700">

      {/* --- ABOUT SECTION --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">

        {/* Left Text Column */}
        <div className="lg:col-span-2 space-y-6 text-sm leading-relaxed text-gray-600 text-justify">
          <p>
            <span className="font-bold text-gray-800">HIMTECH NIG LTD</span> is a forward-thinking Information Technology company dedicated to delivering innovative digital solutions
            for businesses, schools, healthcare facilities, and public institutions. Established under the Companies and Allied Matters Act (CAMA 2020) on 15th October 2020, the company
            operates under registration number RC 1723581 with its headquarters located in Jos, Plateau State.
          </p>
          <p>
            The company is led by a visionary executive team including Hashim A.S. Muh’d (Chief Executive Officer) and Maryam Kabir
            Muhammad (Human Resource Manager). Their combined expertise drives HIMTECH’s commitment to excellence, innovation, and
            client success.
          </p>
          <p>
            Our core values of providing reliable, high-quality and innovative solutions have endeared
            us to our numerous clients over the years. As a provider of IT solutions, Comsoft Limited
            does not limit itself to maximizing value for its clients but also helps to optimize their
            services by imploring a very high level of practical experience, know-how, contacts and
            above all confidentiality.
          </p>
        </div>

        {/* Right Mission  */}
        <div className="lg:col-span-1 text-left flex items-center">
          <div className="border-l-[3px] border-blue-400 pl-6 py-2">
            <p className="text-gray-800 font-bold italic text-lg leading-relaxed mb-4">
              Providing innovative, optimal and strategic Information Technology (IT) services aimed at
              availing our clients with total IT solutions.
            </p>
            <p className="text-blue-500 font-medium italic">
              - Our Mission
            </p>
          </div>
        </div>
      </div>

      {/* --- TEAM SECTION --- */}
      <div className="border-t border-gray-200 pt-10">
        <h2 className="text-2xl font-bold text-gray-700 uppercase mb-10 tracking-wide">
          Meet Some of Our Team
        </h2>

        <div className="grid grid-cols-1 text-left md:grid-cols-2 gap-x-8 gap-y-12">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row gap-6 items-start relative"
            >
              {/* PHOTO */}
              <div className="shrink-0">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full object-cover shadow-sm bg-gray-200"
                />
              </div>

              {/* TEXT CONTENT */}
              <div className="flex-1">
                <h3 className="text-blue-500 font-bold text-lg">
                  {member.name}
                </h3>
                <p className="text-gray-800 font-bold text-sm mb-2">
                  {member.role}
                </p>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  {member.bio}
                </p>

                {/* SOCIAL ICONS */}
                <div className="flex gap-4 mt-2">

                  {/* GitHub */}
                  <a
                    href={member.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-black transition cursor-pointer"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.29 9.41 7.86 10.94.58.11.79-.25.79-.56v-2.02c-3.2.69-3.87-1.54-3.87-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.78 1.2 1.78 1.2 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.72-1.55-2.55-.29-5.23-1.28-5.23-5.72 0-1.26.45-2.29 1.2-3.1-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.19.92-.26 1.9-.39 2.88-.39.98 0 1.96.13 2.88.39 2.21-1.5 3.18-1.19 3.18-1.19.63 1.58.23 2.75.11 3.04.75.81 1.2 1.84 1.2 3.1 0 4.45-2.69 5.42-5.25 5.7.41.36.77 1.08.77 2.18v3.23c0 .31.21.68.8.56A10.52 10.52 0 0 0 23.5 12c0-6.35-5.15-11.5-11.5-11.5Z" />
                    </svg>
                  </a>

                  {/* Facebook */}
                  <a
                    href={member.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-blue-600 transition cursor-pointer"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M22 12a10 10 0 1 0-11.5 9.9v-7H8v-3h2.5V9.5c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4H15c-1.3 0-1.7.8-1.7 1.6V12H18l-.5 3h-3v7A10 10 0 0 0 22 12Z" />
                    </svg>
                  </a>

                  {/* Email */}
                  <a
                    href={`mailto:${member.email}`}
                    className="text-gray-600 hover:text-red-500 transition cursor-pointer"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M20 4H4C2.9 4 2 4.9 2 6v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
                    </svg>
                  </a>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>


    </div>
  );
};

export default CompanySection;