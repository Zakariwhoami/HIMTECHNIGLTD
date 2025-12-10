import circleImg from "../assets/circleimg.png";

export default function whatwebuild() {
  return (
    <section id="whatwebuild" className="w-full bg-white py-16 px-6 md:px-16">
      <div className="max-w-9xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* LEFT CIRCLE IMAGE */}
        <div className="flex justify-center">
          <img
            src={circleImg}
            alt="ERP Modules"
            className="w-[380px] md:w-[480px] object-contain"
          />
        </div>

        {/* RIGHT TEXT SIDE */}
        <div className="text-left">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
            Take the pressure out of <br />
            <span className="text-gray-900">"Keeping up"</span>
          </h1>

          <p className="text-gray-600 mt-4 text-lg">
            Give your personnel the tools to stay ahead in today’s competitive
            business environment.
          </p>

          {/* BULLET POINTS */}
          <ul className="mt-6 space-y-4 text-gray-700 text-lg">
            <li className="flex gap-3">
              <span className="text-blue-500 text-2xl">•</span>
              95% of businesses experienced an improvement in their processes
              after implementing an ERP system.
              
            </li>

            <li className="flex gap-3 mt-4">
              <span className="text-blue-500 text-2xl">•</span>
              Reduced process time, improved collaboration, and centralized data sharing.
            </li>
          </ul>

          
          <button className="mt-8 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded shadow-md font-semibold transition">
            REQUEST A DEMO
          </button>
        </div>
      </div>
    </section>
  );
}
