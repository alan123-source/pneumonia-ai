export default function Disclaimer() {
  return (
    <section className="border-y border-slate-200 bg-white py-10">
      <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
        <p className="text-sm font-semibold text-slate-900">
          Important Medical Disclaimer
        </p>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          CXR-AI is an AI-assisted screening and research system. Its results
          are intended to support screening and review and should not be
          considered a definitive medical diagnosis. Clinical decisions should
          always be made by a qualified healthcare professional.
        </p>
      </div>
    </section>
  );
}