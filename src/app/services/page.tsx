export default function ServicesPage() {
  const services = [
    { title: "Web Development", desc: "Building fast, modern, and scalable solutions." },
    { title: "UI/UX Design", desc: "Crafting intuitive and elegant interfaces." },
    { title: "Digital Strategy", desc: "Delivering market-driven innovative strategies." },
  ];

  return (
    <section>
      <h2 className="text-3xl font-bold mb-6">Our Services</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <div key={i} className="p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-blue-600">{s.title}</h3>
            <p className="text-gray-600 mt-2">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
