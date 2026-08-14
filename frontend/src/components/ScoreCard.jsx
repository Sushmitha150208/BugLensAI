function ScoreCard({ title, value, color, icon }) {
  const bgColor =
    color === "text-red-500"
      ? "bg-red-50"
      : color === "text-blue-600"
      ? "bg-blue-50"
      : "bg-green-50";

  const barColor =
    color === "text-red-500"
      ? "bg-red-500"
      : color === "text-blue-600"
      ? "bg-blue-600"
      : "bg-green-500";

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-5 hover:shadow-2xl transition duration-300">

      <div className="flex items-center gap-4">

        <div
          className={`w-14 h-14 rounded-2xl ${bgColor} flex items-center justify-center`}
        >
          <i className={`${icon} text-2xl ${color}`}></i>
        </div>

        <div className="flex-1">

          <h3 className="text-gray-500 text-sm font-semibold">
            {title}
          </h3>

          <p className={`text-4xl font-bold ${color}`}>
            {value}%
          </p>

        </div>

      </div>

      <div className="mt-5 w-full h-3 bg-gray-200 rounded-full overflow-hidden">

        <div
          className={`${barColor} h-3 rounded-full transition-all duration-700`}
          style={{ width: `${value}%` }}
        ></div>

      </div>

    </div>
  );
}

export default ScoreCard;