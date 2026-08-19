import ScoreCard from "./ScoreCard";
import IssueCard from "./IssueCard";

function AIReport({ result }) {
  if (!result) {
    return (
      <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-6 h-full">

        <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center">
            <i className="fa-solid fa-robot text-white text-2xl"></i>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              AI Report
            </h2>

            <p className="text-gray-500 text-sm">
              Smart Security Analysis
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center items-center h-[500px] text-center">

          <i className="fa-solid fa-code text-6xl text-slate-300 mb-6"></i>

          <h3 className="text-xl font-semibold text-slate-700">
            No Analysis Yet
          </h3>

          <p className="text-slate-500 mt-2">
            Upload or paste your code
            <br />
            then click Analyze with AI.
          </p>

        </div>

      </div>
    );
  }

  const coderabbitReview = result.coderabbit_review || "";

  return (
    <div className="space-y-5">

      <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-6">

        <div className="flex items-center gap-3">

          <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center">
            <i className="fa-solid fa-robot text-white text-2xl"></i>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              AI Report
            </h2>

            <p className="text-gray-500 text-sm">
              Generated Successfully
            </p>
          </div>

        </div>

      </div>

      <ScoreCard
        title="Security Score"
        value={result.security}
        color="text-red-500"
        icon="fa-solid fa-shield-halved"
      />

      <ScoreCard
        title="Quality Score"
        value={result.quality}
        color="text-blue-600"
        icon="fa-solid fa-award"
      />

      <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-5">

        <div className="flex items-center gap-3 mb-3">

          <i className="fa-solid fa-triangle-exclamation text-orange-500 text-xl"></i>

          <h3 className="font-bold text-slate-700">
            Issues Found
          </h3>

        </div>

        <p className="text-4xl font-bold text-orange-500">
          {result.issues.length}
        </p>

      </div>

      <div className="space-y-4">

        {result.issues.length === 0 ? (

          <div className="bg-green-50 border border-green-200 rounded-2xl p-5">

            <div className="flex items-center gap-3">

              <i className="fa-solid fa-circle-check text-2xl text-green-600"></i>

              <div>

                <h3 className="font-bold text-green-700">
                  No Issues Found
                </h3>

                <p className="text-green-600 text-sm">
                  Your code looks clean and secure.
                </p>

              </div>

            </div>

          </div>

        ) : (

          result.issues.map((issue, index) => (
            <IssueCard key={index} issue={issue} />
          ))

        )}

      </div>

      {coderabbitReview && (

        <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-5">

          <div className="flex items-center gap-3 mb-4">

            <i className="fa-solid fa-code-branch text-orange-500 text-xl"></i>

            <h3 className="font-bold text-slate-700">
              CodeRabbit Review
            </h3>

          </div>

          <pre className="bg-slate-900 text-green-300 rounded-2xl p-4 text-sm overflow-auto whitespace-pre-wrap">
            {coderabbitReview}
          </pre>

        </div>

      )}

    </div>
  );
}

export default AIReport;