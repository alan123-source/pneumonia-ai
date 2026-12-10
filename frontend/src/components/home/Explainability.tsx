import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

export default function Explainability() {
  return (
    <section id="about" className="bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Visual */}
          <div className="relative">
            <Card className="overflow-hidden p-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-slate-950">
                {/* Placeholder X-ray */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative h-64 w-44 rounded-[50%] bg-gradient-to-b from-slate-600/50 via-slate-800/70 to-black">
                    {/* Highlighted region */}
                    <div className="absolute right-5 top-24 h-16 w-20 rounded-full bg-red-500/30 blur-xl" />

                    <div className="absolute right-8 top-28 h-8 w-12 rounded-full bg-red-400/20 blur-md" />
                  </div>
                </div>

                {/* Grad-CAM label */}
                <div className="absolute left-4 top-4">
                  <Badge variant="danger">AI Focus Region</Badge>
                </div>

                {/* Bottom information */}
                <div className="absolute inset-x-4 bottom-4 rounded-lg border border-white/10 bg-black/40 p-4 backdrop-blur-sm">
                  <p className="text-xs text-slate-300">
                    Explainability Visualization
                  </p>

                  <p className="mt-1 text-sm font-medium text-white">
                    Highlighted regions indicate areas that influenced the
                    prediction.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Content */}
          <div>
            <p className="text-sm font-semibold text-blue-600">
              EXPLAINABLE AI
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              See what influenced the AI prediction.
            </h2>

            <p className="mt-5 text-base leading-7 text-slate-600">
              CXR-AI uses Grad-CAM-based visual explanations to highlight
              regions of the chest X-ray that contributed to the model's
              prediction.
            </p>

            <div className="mt-8 space-y-5">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Visual explanation
                </h3>

                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Highlighted regions help users see where the model focused
                  when generating its prediction.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Human-readable explanation
                </h3>

                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Technical model output is presented as a simpler explanation
                  so that non-technical users can better understand the result.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Transparent limitations
                </h3>

                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Explanations are intended to support screening and review,
                  not replace professional medical interpretation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}