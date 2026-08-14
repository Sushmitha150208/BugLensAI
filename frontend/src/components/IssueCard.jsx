function IssueCard({ issue }) {
  const getSeverity = (severity) => {
    switch (severity?.toLowerCase()) {
      case "critical":
        return {
          bg: "bg-red-100",
          text: "text-red-700",
          border: "border-red-300",
          icon: "fa-solid fa-skull-crossbones",
        };

      case "high":
        return {
          bg: "bg-orange-100",
          text: "text-orange-700",
          border: "border-orange-300",
          icon: "fa-solid fa-triangle-exclamation",
        };

      case "medium":
        return {
          bg: "bg-yellow-100",
          text: "text-yellow-700",
          border: "border-yellow-300",
          icon: "fa-solid fa-circle-exclamation",
        };

      default:
        return {
          bg: "bg-green-100",
          text: "text-green-700",
          border: "border-green-300",
          icon: "fa-solid fa-circle-info",
        };
    }
  };

  const style = getSeverity(issue.severity);

  return (
    <div
      className={`bg-white rounded-3xl shadow-lg border ${style.border} p-5 hover:shadow-2xl transition duration-300`}
    >
      <div className="flex justify-between items-start">

        <div className="flex items-center gap-3">

          <div
            className={`w-12 h-12 rounded-xl ${style.bg} flex items-center justify-center`}
          >
            <i className={`${style.icon} ${style.text} text-xl`}></i>
          </div>

          <div>

            <h3 className="text-lg font-bold text-slate-800">
              {issue.message}
            </h3>

            <p className="text-sm text-gray-500">
              Line {issue.line}
            </p>

          </div>

        </div>

        <span
          className={`px-3 py-1 rounded-full text-xs font-bold ${style.bg} ${style.text}`}
        >
          {issue.severity}
        </span>

      </div>

      <div className="mt-5 border-t pt-4">

        <h4 className="font-semibold text-slate-700 mb-2">
          AI Explanation
        </h4>

        <p className="text-gray-600 leading-7">
          {issue.ai_explanation}
        </p>

      </div>

    </div>
  );
}

export default IssueCard;