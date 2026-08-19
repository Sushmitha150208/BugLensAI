import { useState } from "react";
import api from "../api/api";
import Editor from "@monaco-editor/react";
import FileUpload from "../components/FileUpload";
import { jsPDF } from "jspdf";


function EditorPage() {
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState("// Paste your code here...");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    console.log(language);
    setLoading(true);
  try {
    const response = await api.post("analyze/", {
      language,
      code,
    });
    console.log(response.data);
    console.log(response.data.issues);
    setResult(response.data);
    const history = JSON.parse(localStorage.getItem("history")) || [];

history.unshift({
  language,
  quality: response.data.quality,
  security: response.data.security,
  issues: response.data.issues.length,
  date: new Date().toLocaleString()
});

localStorage.setItem("history", JSON.stringify(history));
console.log("History Saved:", history);
    setLoading(false);
    

  } catch (error) {
    console.error(error);
    setLoading(false);
  }
};

const downloadPDF = () => {

  if (!result) {
    alert("Analyze the code first!");
    return;
  }

  const doc = new jsPDF();

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  const margin = 20;
  const contentWidth = pageWidth - (margin * 2);

  let y = 20;

  const checkPageSpace = (requiredHeight = 10) => {

    if (y + requiredHeight > pageHeight - 20) {
      doc.addPage();
      y = 20;
    }
  };

  const addWrappedText = (
    text,
    fontSize = 11,
    lineHeight = 6,
    spacingAfter = 4
  ) => {

    doc.setFontSize(fontSize);

    const lines = doc.splitTextToSize(
      String(text || ""),
      contentWidth
    );

    lines.forEach((line) => {

      checkPageSpace(lineHeight);

      doc.text(
        line,
        margin,
        y
      );

      y += lineHeight;
    });

    y += spacingAfter;
  };

  // --------------------------------------------------
  // TITLE
  // --------------------------------------------------

  doc.setFontSize(18);

  checkPageSpace(12);

  doc.text(
    "BugLens AI Report",
    margin,
    y
  );

  y += 15;

  // --------------------------------------------------
  // SCORES
  // --------------------------------------------------

  doc.setFontSize(12);

  addWrappedText(
    `Quality Score: ${result.quality}%`,
    12,
    7,
    2
  );

  addWrappedText(
    `Security Score: ${result.security}%`,
    12,
    7,
    2
  );

  addWrappedText(
    `Issues Found: ${result.issues.length}`,
    12,
    7,
    8
  );

  // --------------------------------------------------
  // ISSUES
  // --------------------------------------------------

  result.issues.forEach((issue, index) => {

    checkPageSpace(15);

    doc.setFontSize(13);

    doc.text(
      `Issue ${index + 1}`,
      margin,
      y
    );

    y += 8;

    // Line + severity
    addWrappedText(
      `Line: ${issue.line || "N/A"}    Severity: ${issue.severity || "N/A"}`,
      11,
      6,
      3
    );

    // File
    if (issue.file) {

      addWrappedText(
        `File: ${issue.file}`,
        11,
        6,
        3
      );
    }

    // Rule
    if (issue.rule) {

      addWrappedText(
        `Rule: ${issue.rule}`,
        11,
        6,
        3
      );
    }

    // Type
    if (issue.type) {

      addWrappedText(
        `Type: ${issue.type}`,
        11,
        6,
        3
      );
    }

    // Message
    if (issue.message) {

      addWrappedText(
        `Message: ${issue.message}`,
        11,
        6,
        4
      );
    }

    // AI Explanation
    if (issue.ai_explanation) {

      addWrappedText(
        `AI Explanation: ${issue.ai_explanation}`,
        11,
        6,
        4
      );
    }

    // Suggested Fix
    if (issue.suggested_fix) {

      addWrappedText(
        `Suggested Fix: ${issue.suggested_fix}`,
        11,
        6,
        8
      );
    }

    // Separator
    checkPageSpace(5);

    doc.line(
      margin,
      y,
      pageWidth - margin,
      y
    );

    y += 8;
  });

  // --------------------------------------------------
  // SAVE PDF
  // --------------------------------------------------

  doc.save(
    "BugLens_Report.pdf"
  );
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 p-8">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold text-slate-800 mb-6">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 mb-6">

  <div className="flex justify-between items-center">

    <div>

      <h1 className="text-5xl font-black text-slate-800">
        BugLens AI
      </h1>

  
    </div>

    <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center">

      <i className="fa-solid fa-shield-halved text-white text-3xl"></i>

    </div>

  </div>

</div>
        </h1>

        {/* Language Selection */}

        <div className="flex gap-4 mb-6 flex-wrap">   

          <button
            onClick={() => setLanguage("python")}
            className="px-5 py-2 bg-white rounded-lg shadow hover:bg-blue-100"
          >
            Python
          </button>

          <button
            onClick={() => setLanguage("java")}
            className="px-5 py-2 bg-white rounded-lg shadow hover:bg-blue-100"
          >
            Java
          </button>

          <button
            onClick={() => setLanguage("javascript")}
            className="px-5 py-2 bg-white rounded-lg shadow hover:bg-blue-100"
          >
            JavaScript
          </button>

          <button
            onClick={() => setLanguage("cpp")}
            className="px-5 py-2 bg-white rounded-lg shadow hover:bg-blue-100"
          >
            C++
          </button>

        </div>
<div className="flex justify-between items-center mb-6">

  <FileUpload setCode={setCode} />
 <div className="flex gap-3">

    <button
      onClick={downloadPDF}
      className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold"
    >
      Download PDF
    </button>
  <button
    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold"
   onClick={handleAnalyze}
  >
    {loading ? "Analyzing..." : "Analyze Code"}
  </button>
</div>
</div>
<div className="grid grid-cols-3 gap-6">

  {/* Left Side - Editor */}
  <div className="col-span-2 rounded-xl overflow-hidden shadow-lg border border-gray-300">

    <Editor
      height="650px"
      language={language}
      theme="vs-light"
      value={code}
      onChange={(value) => setCode(value)}
    />

  </div>

  {/* Right Side - AI Panel */}
  <div className="bg-white rounded-xl shadow-lg border border-gray-300 p-6">

    <h2 className="text-2xl font-bold text-slate-800 mb-5">
      🤖 AI Analysis
    </h2>

    <div className="space-y-4">

      <div className="bg-slate-100 rounded-lg p-4">
        <h3 className="font-semibold">Quality Score</h3>
        <p className="text-3xl font-bold text-blue-600">{result ? result.quality + "%" : "--"}</p>
      </div>

      <div className="bg-slate-100 rounded-lg p-4">
        <h3 className="font-semibold">Security Score</h3>
       <p className="text-3xl font-bold text-red-500">
  {result ? result.security + "%" : "--"}
</p>
      </div>

      <div className="bg-slate-100 rounded-lg p-4">
  <h3 className="font-semibold">Issues Found</h3>
  <p className="text-3xl font-bold text-orange-500">
    {result ? result.issues.length : "--"}
  </p>
</div>


<div className="bg-slate-100 rounded-lg p-4">
  <h3 className="font-semibold mb-2">Issues</h3>

  {result ? (
    <ul className="list-disc pl-5 space-y-2">
      {result.issues.map((issue, index) => (
       <li key={index} className="text-red-600">
  <strong>Line {issue.line}</strong>

  <span className="ml-2 text-xs bg-yellow-200 text-black px-2 py-1 rounded">
    {issue.severity}
  </span>

  <br />

  {issue.message}
  <p className="text-sm text-gray-700 mt-2">
  {issue.ai_explanation}
</p>
</li>
      ))}
    </ul>
  ) : (
    <p className="text-slate-500">
      Click Analyze Code to start.
    </p>
  )}

</div>

    </div>

  </div>

</div>

        {/* <div className="mt-6 bg-white rounded-xl shadow-lg p-6">

  <h2 className="text-2xl font-semibold mb-4">
    AI Analysis Result
  </h2>

  <p className="text-gray-500">
    Click <b>Analyze Code</b> to detect bugs and get AI suggestions.
  </p>

</div> */}

 

      </div>

    </div>
  );
}

export default EditorPage;