const services = [
"Business Websites",
"Restaurant Websites",
"Landing Pages",
"E-Commerce",
"Portfolio Websites",
"Web Applications"
];

export default function Services() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <h2 className="mb-10 text-3xl font-bold">Services</h2>

      <div className="grid gap-6 md:grid-cols-3">
        {services.map(service => (
          <div key={service} className="rounded-xl border p-6 shadow-sm">
            {service}
          </div>
        ))}
      </div>
    </section>
  );
}
