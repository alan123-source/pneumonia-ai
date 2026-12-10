import Link from "next/link";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
        {/* Content */}
        <div className="max-w-xl">
          <div className="mb-6 inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700">
            AI-Assisted Chest X-ray Screening
          </div>

          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Smarter chest X-ray screening with{" "}
            <span className="text-blue-600">explainable AI.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
            CXR-AI assists in screening chest X-rays for tuberculosis and
            pneumonia while providing understandable explanations of its
            predictions.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/register">
              <Button size="lg" className="w-full sm:w-auto">
                Start Screening
              </Button>
            </Link>

            <Link href="#how-it-works">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                How It Works
              </Button>
            </Link>
          </div>

          <p className="mt-5 text-xs leading-5 text-slate-500">
            AI-assisted screening tool. Not a replacement for professional
            medical diagnosis.
          </p>
        </div>

        {/* X-ray Visual */}
        <div className="relative">
          <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-xl">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-64 w-40 rounded-[50%] border border-slate-700 bg-gradient-to-b from-slate-700/60 via-slate-900 to-black opacity-80" />
            </div>

            <div className="absolute inset-x-6 bottom-6 rounded-xl border border-white/10 bg-white/10 p-4 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-300">
                    AI Screening Result
                  </p>

                  <p className="mt-1 text-sm font-semibold text-white">
                    Analysis Ready
                  </p>
                </div>

                <div className="rounded-full bg-green-500/15 px-2.5 py-1 text-xs font-medium text-green-300">
                  Explainable
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}