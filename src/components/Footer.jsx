import '../App.css'
import logo from "../assets/logo.png"
import { EnvelopeIcon, MapPinIcon, PhoneIcon } from '@heroicons/react/24/outline';

export default function Footer() {
  return (
    <footer className="bg-[#042d42] text-white pt-12">


      <div className="max-w-7xl mx-auto text-left px-6 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* COMPANY */}
        <div>
          <h3 className="text-blue-200 text-justify text-lg font-semibold mb-2">Company</h3>
          <p className="text-sm leading-relaxed">
            HIMTECH NIG LTD is a forward-thinking Information Technology company dedicated to 
            delivering innovative digital solutions for businesses, schools, healthcare facilities, 
            and public institutions. Established under the Companies and Allied Matters Act (CAMA 2020)
             on 15th October 2020, the company operates under registration number RC 1723581 with its headquarters 
             located in Jos, Plateau State.
          </p>
          {/* <p className="mt-2 text-sm leading-relaxed">
            The company is led by a visionary executive team including Hashim A.S. Muh’d (Chief Executive Officer) and Maryam Kabir Muhammad (Human Resource Manager). Their combined expertise drives HIMTECH’s commitment to excellence, innovation, and client success.
          </p> */}
        </div>

        {/* PRODUCT */}
        <div>
          <h3 className="text-blue-200 text-lg font-semibold mb-2">Products</h3>
          <ul className="text-sm  space-y-1">
            <div className="flex flex-col mt-4">
              <p className="text-bold text-blue-400 ">Edusaf </p> <li> – a cloud-based school management platform</li>
            </div>
            <div className="flex flex-col mt-4">
              <p className="text-bold text-blue-400 ">ClearHealth EMR </p> <li> – an advanced electronic medical records system</li>
            </div>
            <div className="flex flex-col mt-4">
              <p className="text-bold text-blue-400 ">SmartTest Pro</p> <li> – a robust computer-based testing and assessment platform</li>
            </div>
            <div className="flex flex-col mt-4">
              <li>Custom software development, system integration, IT consultancy, and capacity-building services</li>
            </div>
            
            
          </ul>
        </div>


        <div>
          <h3 className="text-blue-200 text-lg font-semibold mb-2">Contact</h3>

          {/* ADDRESS */}
          <div className="flex items-start flex-cols-2 gap-3 mb-4">
            <MapPinIcon className="w-6 h-6 text-blue-200" />
            <div className="flex">
              <p className="text-sm mb-3">
                L286 Farin Gada Road,<br />
                Opp. Unijos Students' Village Hostel <br />
                Jos, PLateau State - Nigeria
              </p>
              <div className="bg-blue-500 py-1 px-0.5 ml-2"></div>
              <p className="text-sm ml-3 mb-3">
                Office No. 1 Alhajin Yara Plaza, <br />
                Behind Specialist Hospital, Abacha Road, <br />
                Gombe, Gombe State - Nigeria

              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <PhoneIcon className="w-6 h-6 my-1 text-blue-200" />
            <p className="text-sm my-2">08037668169 <br />
              08033188319
            </p>
          </div>

          {/* EMAIL */}
          <div className="flex items-center gap-3">
            <EnvelopeIcon className="w-6 h-6 text-blue-200" />
            <p className="text-sm">info.edusaf@gmail.com</p>
          </div>
        </div>
      </div>


      <div className="mt-10 border-t border-gray-700 py-4 text-center text-gray-300 text-sm">
        © 2020 - 2025
        <span className="text-blue-200 font-semibold"> HIMTECH </span> — • ALL RIGHT RESERVED
      </div>
    </footer>
  );
}
