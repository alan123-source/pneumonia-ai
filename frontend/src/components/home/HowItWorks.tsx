const steps = [
  {
    number: "01",
    title: "Upload",
    description:
      "Upload a chest X-ray image through the secure screening interface.",
  },
  {
    number: "02",
    title: "Analyze",
    description:
      "CXR-AI processes the X-ray and generates an AI-assisted screening prediction.",
  },
  {
    number: "03",
    title: "Understand",
    description:
      "Review the prediction, confidence, and visual explanation to understand the result.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-blue-600">
            HOW IT WORKS
          </p>

          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            From X-ray to understandable result.
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600">
            A simple workflow designed to make AI-assisted chest X-ray
            screening easy to follow.
          </p>
        </div>

        {/* Steps */}
        <div className="relative mt-14 grid gap-8 md:grid-cols-3">
          {/* Connecting line */}
          <div className="absolute left-[16.66%] right-[16.66%] top-6 hidden border-t border-dashed border-slate-200 md:block" />

          {steps.map((step) => (
            <div
              key={step.number}
              className="relative flex flex-col items-center text-center"
            >
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-blue-100 bg-blue-50 text-sm font-semibold text-blue-600">
                {step.number}
              </div>

              <h3 className="mt-6 text-lg font-semibold text-slate-900">
                {step.title}
              </h3>

              <p className="mt-2 max-w-xs text-sm leading-6 text-slate-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}