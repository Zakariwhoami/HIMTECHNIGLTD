import { MapPinIcon, EnvelopeIcon } from "@heroicons/react/24/solid";

export default function ContactUs() {
  return (
    <section
      id="contactus"
      className="w-full bg-white py-16 px-6 md:px-16"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">

        {/* LEFT SIDE – CONTACT + ADDRESS */}
        <div className="text-left space-y-6">
          <h3 className="text-blue-700 text-xl font-semibold">Contact</h3>

          {/* ADDRESS */}
          <div className="flex items-start gap-3">
            <MapPinIcon className="w-6 h-6 text-blue-600 mt-1" />

            <div>
              {/* Address 1 */}
              <p className="text-sm mb-4">
                L286 Farin Gada Road,<br />
                Opp. Unijos Students' Village Hostel,<br />
                Jos, Plateau State – Nigeria
              </p>

              {/* Divider Line */}
              <div className="bg-blue-500 w-30 h-1 my-4 ml-1 rounded"></div>

              {/* Address 2 */}
              <p className="text-sm mt-4">
                Office No. 1 Alhajin Yara Plaza,<br />
                Behind Specialist Hospital, Abacha Road,<br />
                Gombe, Gombe State – Nigeria
              </p>
            </div>
          </div>

          {/* MAP SECTION */}
          <div className="w-full h-64 rounded-xl overflow-hidden shadow-lg border border-gray-200">
            <iframe
              title="Company Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3939.504045243546!2d8.8944!3d9.8965!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104b8d7e37dcdf0f%3A0x1a3a5e04e843a9c!2sFarin%20Gada%2C%20Jos!5e0!3m2!1sen!2sng!4v1702222222222"
              className="w-full h-full"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* RIGHT SIDE – EMAIL */}
        <div className="text-left m-10">
          <div className="flex items-start gap-3">
            <EnvelopeIcon className="w-6 h-6 text-blue-600 mt-1" />

            <div>
              <p className="font-bold text-xl text-gray-800">
                Send us a message
              </p>
              <p className="text-sm text-gray-800">Always at your service</p>
              <p className="text-gray-700 text-sm">info.edusaf@gmail.com</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
