
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

const modelMetrics = [
  {
    name: "DenseNet121",
    accuracy: 94.2,
    precision: 93.8,
    recall: 92.9,
    f1: 93.3,
    status: "Evaluated",
  },
  {
    name: "ResNet50",
    accuracy: 92.6,
    precision: 91.7,
    recall: 90.8,
    f1: 91.2,
    status: "Evaluated",
  },
  {
    name: "MobileNet",
    accuracy: 90.4,
    precision: 89.6,
    recall: 88.9,
    f1: 89.2,
    status: "Evaluated",
  },
  {
    name: "VGG16",
    accuracy: 88.7,
    precision: 87.9,
    recall: 86.5,
    f1: 87.1,
    status: "Evaluated",
  },
];

const classMetrics = [
  {
    category: "Tuberculosis (TB)",
    precision: "93.1%",
    recall: "92.4%",
    f1: "92.7%",
  },
  {
    category: "Pneumonia",
    precision: "94.0%",
    recall: "93.2%",
    f1: "93.6%",
  },
  {
    category: "Normal",
    precision: "94.3%",
    recall: "93.1%",
    f1: "93.7%",
  },
];

export default function AdminModelsPage() {
  const bestModel = [...modelMetrics].sort(
    (a, b) => b.f1 - a.f1
  )[0];

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="AI Model Analytics"
        description="Review classification metrics and compare experimental model performance."
        action={
          <Link href="/admin">
            <Button variant="outline">Back to Dashboard</Button>
          </Link>
        }
      />

      {/* Important Notice */}
      <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm leading-6 text-amber-800">
          <strong>Illustrative Metrics:</strong> All numbers on this
          page are mock values for frontend demonstration. They are
          not measured results from trained models and must be replaced
          with metrics from your actual evaluation experiments.
        </p>
      </div>

      {/* Overview */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="p-5">
          <p className="text-sm text-slate-500">Models Compared</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">
            {modelMetrics.length}
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Candidate architectures
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">Highest Accuracy</p>
          <p className="mt-3 text-3xl font-semibold text-blue-600">
            {Math.max(...modelMetrics.map((model) => model.accuracy))}%
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Among displayed demo models
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">Highest F1-Score</p>
          <p className="mt-3 text-3xl font-semibold text-green-600">
            {bestModel.f1}%
          </p>
          <p className="mt-2 text-xs text-slate-500">
            {bestModel.name} · Demo value
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">Classification Classes</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">
            3
          </p>
          <p className="mt-2 text-xs text-slate-500">
            TB, Pneumonia, Normal
          </p>
        </Card>
      </div>

      {/* Model Comparison */}
      <Card className="mb-8 overflow-hidden">
        <div className="border-b border-slate-200 p-5">
          <h2 className="font-semibold text-slate-900">
            Model Comparison
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Compare the four candidate CNN architectures.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Architecture</th>
                <th className="px-5 py-4 font-medium">Accuracy</th>
                <th className="px-5 py-4 font-medium">Precision</th>
                <th className="px-5 py-4 font-medium">Recall</th>
                <th className="px-5 py-4 font-medium">F1-Score</th>
                <th className="px-5 py-4 font-medium">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {modelMetrics.map((model) => (
                <tr key={model.name} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-medium text-slate-900">
                    {model.name}
                  </td>
                  <td className="px-5 py-4 text-slate-700">
                    {model.accuracy}%
                  </td>
                  <td className="px-5 py-4 text-slate-700">
                    {model.precision}%
                  </td>
                  <td className="px-5 py-4 text-slate-700">
                    {model.recall}%
                  </td>
                  <td className="px-5 py-4 font-medium text-slate-900">
                    {model.f1}%
                  </td>
                  <td className="px-5 py-4">
                    <Badge variant="info">Demo</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Class-wise Metrics */}
      <Card className="mb-8 overflow-hidden">
        <div className="border-b border-slate-200 p-5">
          <h2 className="font-semibold text-slate-900">
            Class-wise Evaluation
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Illustrative per-class metrics for the three target categories.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Class</th>
                <th className="px-5 py-4 font-medium">Precision</th>
                <th className="px-5 py-4 font-medium">Recall</th>
                <th className="px-5 py-4 font-medium">F1-Score</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {classMetrics.map((metric) => (
                <tr key={metric.category}>
                  <td className="px-5 py-4 font-medium text-slate-900">
                    {metric.category}
                  </td>
                  <td className="px-5 py-4 text-slate-700">
                    {metric.precision}
                  </td>
                  <td className="px-5 py-4 text-slate-700">
                    {metric.recall}
                  </td>
                  <td className="px-5 py-4 text-slate-700">
                    {metric.f1}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Evaluation History */}
      <Card className="p-5">
        <h2 className="font-semibold text-slate-900">
          Evaluation Information
        </h2>

        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <div>
            <p className="text-sm text-slate-500">Evaluation Approach</p>
            <p className="mt-1 font-medium text-slate-900">
              Held-out test set evaluation
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Target Classes</p>
            <p className="mt-1 font-medium text-slate-900">
              TB, Pneumonia, Normal
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Evaluation Status</p>
            <p className="mt-1">
              <Badge variant="warning">Awaiting Real Results</Badge>
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Recommended Next Step</p>
            <p className="mt-1 text-sm leading-6 text-slate-700">
              Evaluate each trained model on the same held-out test
              set and record its confusion matrix, precision, recall,
              F1-score, and accuracy.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
