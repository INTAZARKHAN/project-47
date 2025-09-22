import Image from "next/image";

export default function HomePage() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      {/* 🔹 Left Side */}
      <div>
        <h2 className="text-3xl font-bold mb-4">
          Welcome to <span className="text-blue-500">Global Vision</span>
        </h2>
        <p className="text-gray-600 mb-6">
          I am <span className="text-blue-600 font-semibold">Intazar Khan</span>, 
          driven by technology and fitness. This platform represents innovation, 
          professional excellence, and personal growth.
        </p>
      </div>

      {/* 🔹 Right Side Picture */}
      <div className="flex justify-center">
        <Image
          src="/khan.jpg"
          alt="Exercising"
          width={200}
          height={150}
          className="rounded-lg shadow-lg"
        />
      </div>

      {/* 🔹 New Feature: Testimonials */}
      <div className="col-span-2 mt-10 bg-white shadow-md rounded-lg p-6">
        <h3 className="text-2xl font-semibold mb-4">What People Say</h3>
        <ul className="space-y-4 text-gray-700">
          <li>⭐ "A visionary with outstanding digital craft." – CEO, TechCorp</li>
          <li>⭐ "Blends creativity with professionalism seamlessly." – Manager, Global Solutions</li>
          <li>⭐ "Dedication and precision beyond expectations." – Partner, FutureWorks</li>
        </ul>
      </div>
    </section>
  );
}
