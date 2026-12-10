import Card from "@/components/ui/Card";

const features = [
  {
    number: "01",
    title: "TB Screening",
    description:
      "Analyze chest X-rays for patterns associated with tuberculosis and provide an AI-assisted screening result.",
  },
  {
    number: "02",
    title: "Pneumonia Screening",
    description:
      "Screen chest X-rays for patterns associated with pneumonia and receive a confidence-based AI prediction.",
  },
  {
    number: "03",
    title: "Explainable Results",
    description:
      "Understand what influenced the AI prediction through visual explanations and human-readable insights.",
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section heading */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-blue-600">
            WHAT CXR-AI DOES
          </p>

          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            AI-assisted screening, designed to be understandable.
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600">
            CXR-AI combines chest X-ray analysis with explainability so that
            screening results are easier to understand and review.
          </p>
        </div>

        {/* Feature cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.number}
              className="group p-6 transition duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-blue-600">
                  {feature.number}
                </span>

                <div className="h-2 w-2 rounded-full bg-blue-600" />
              </div>

              <h3 className="mt-8 text-xl font-semibold text-slate-900">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}