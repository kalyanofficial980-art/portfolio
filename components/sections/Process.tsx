const steps = [
"Discovery",
"Design",
"Development",
"Launch"
];

export default function Process() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <h2 className="mb-10 text-3xl font-bold">Simple Process</h2>

      <div className="grid gap-6 md:grid-cols-4">
        {steps.map(step => (
          <div key={step} className="rounded-xl border p-6 text-center shadow-sm">
            {step}
          </div>
        ))}
      </div>
    </section>
  );
}
