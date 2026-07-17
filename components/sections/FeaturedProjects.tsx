const projects = [
"Restaurant Demo",
"Business Website",
"Portfolio Website"
];

export default function FeaturedProjects() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <h2 className="mb-10 text-3xl font-bold">Featured Projects</h2>

      <div className="grid gap-6 md:grid-cols-3">
        {projects.map(project => (
          <div key={project} className="rounded-xl border p-6 shadow-sm">
            <h3 className="text-xl font-semibold">{project}</h3>

            <p className="mt-4 text-gray-600">
              Responsive website focused on business growth and conversions.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
