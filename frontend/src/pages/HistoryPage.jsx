import { useEffect, useState } from "react";

function HistoryPage() {

  const [history, setHistory] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("history")) || [];
    console.log("History Page:", data);
    setHistory(data);
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <h1 className="text-4xl font-bold mb-8">
        Analysis History
      </h1>

      {history.length === 0 ? (

        <p className="text-gray-600">
          No history found.
        </p>

      ) : (

        <div className="space-y-4">

          {history.map((item, index) => (

            <div
              key={index}
              className="bg-white rounded-lg shadow p-5"
            >
              <h2 className="text-xl font-bold mb-2">
                {item.language.toUpperCase()}
              </h2>

              <p><b>Quality:</b> {item.quality}%</p>
              <p><b>Security:</b> {item.security}%</p>
              <p><b>Issues:</b> {item.issues}</p>
              <p><b>Date:</b> {item.date}</p>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default HistoryPage;