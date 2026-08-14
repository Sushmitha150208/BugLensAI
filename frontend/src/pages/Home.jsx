import { Link } from "react-router-dom";
import hero from "../assets/hero.png";
import Navbar from "../components/Navbar";

function Home() {
  return (
 <div className="min-h-screen bg-[#EAEDF1]">
    <Navbar />

      <section className="max-w-7xl mx-auto px-8 py-24">

        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Left */}

          <div>

            <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
              AI Powered Platform
            </span> 

            <h1 className="text-6xl font-bold text-slate-800 mt-6 leading-tight">
              Review Your Code
              <br />
              <span className="text-blue-600">
                Smarter.
              </span>
            </h1>

            <p className="text-slate-500 mt-6 text-lg leading-8">

              BugLens AI automatically reviews your source code,
              detects bugs, finds security vulnerabilities,
              measures code quality and provides AI-powered
              suggestions to improve your software.

            </p>

            <div className="flex gap-5 mt-10">

              <Link
                to="/register"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition"
              >
                Get Started
              </Link>

              <button className="bg-white border border-gray-300 px-8 py-4 rounded-xl hover:bg-gray-100 transition">
                Learn More
              </button>

            </div>

          </div>

          {/* Right */}

          <div>

<img
  src={hero}
  alt="BugLens AI Hero"
  className="w-full"
/>

          </div>

        </div>

      </section>


      {/* Features Section */}

<section
  id="features"
  className="max-w-7xl mx-auto px-8 py-20"
>
  <div className="text-center">

    <h2 className="text-4xl font-bold text-slate-800">
      Powerful Features
    </h2>

    <p className="text-slate-500 mt-4 text-lg">
      Everything you need to analyze, improve and secure your code.
    </p>

  </div>

  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">

    {/* Card 1 */}

    <div className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl transition">

      <div className="text-5xl text-blue-600">
  <i className="fa-solid fa-robot"></i>
</div>

      <h3 className="text-xl font-semibold mt-5 text-slate-800">
        AI Code Review
      </h3>

      <p className="text-slate-500 mt-3">
        Automatically reviews your code and suggests improvements.
      </p>

    </div>

    {/* Card 2 */}

    <div className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl transition">

      <div className="text-5xl text-green-600">
  <i className="fa-solid fa-shield-halved"></i>
</div>

      <h3 className="text-xl font-semibold mt-5 text-slate-800">
        Security Scan
      </h3>

      <p className="text-slate-500 mt-3">
        Detect SQL Injection, XSS, hardcoded secrets and more.
      </p>

    </div>

    {/* Card 3 */}

    <div className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl transition">

      <div className="text-5xl text-purple-600">
  <i className="fa-solid fa-chart-line"></i>
</div>

      <h3 className="text-xl font-semibold mt-5 text-slate-800">
        Code Quality
      </h3>

      <p className="text-slate-500 mt-3">
        Measure complexity, readability and maintainability.
      </p>

    </div>

    {/* Card 4 */}

    <div className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl transition">

     <div className="text-5xl text-orange-500">
  <i className="fa-solid fa-file-lines"></i>
</div>

      <h3 className="text-xl font-semibold mt-5 text-slate-800">
        PDF Reports
      </h3>

      <p className="text-slate-500 mt-3">
        Download professional analysis reports in one click.
      </p>

    </div>

  </div>

</section>
{/* ================= HOW IT WORKS SECTION ================= */}

<section className="max-w-7xl mx-auto px-8 py-20">

  <div className="text-center">

    <h2 className="text-4xl font-bold text-slate-800">
      How BugLens AI Works
    </h2>

    <p className="text-slate-500 mt-4 text-lg">
      Analyze your code in four simple steps.
    </p>

  </div>

  <div className="grid md:grid-cols-4 gap-8 mt-14">

    {/* Step 1 */}

    <div className="bg-white rounded-2xl shadow-md p-8 text-center">

      <div className="text-5xl text-blue-600">
        <i className="fa-solid fa-upload"></i>
      </div>

      <h3 className="mt-5 text-xl font-semibold text-slate-800">
        Upload Code
      </h3>

      <p className="mt-3 text-slate-500">
        Upload or paste your source code.
      </p>

    </div>

    {/* Step 2 */}

    <div className="bg-white rounded-2xl shadow-md p-8 text-center">

      <div className="text-5xl text-violet-600">
        <i className="fa-solid fa-magnifying-glass"></i>
      </div>

      <h3 className="mt-5 text-xl font-semibold text-slate-800">
        AI Analysis
      </h3>

      <p className="mt-3 text-slate-500">
        AI scans your project for bugs and vulnerabilities.
      </p>

    </div>

    {/* Step 3 */}

    <div className="bg-white rounded-2xl shadow-md p-8 text-center">

      <div className="text-5xl text-green-600">
        <i className="fa-solid fa-bug"></i>
      </div>

      <h3 className="mt-5 text-xl font-semibold text-slate-800">
        Detect Issues
      </h3>

      <p className="mt-3 text-slate-500">
        Find security risks and code quality issues instantly.
      </p>

    </div>

    {/* Step 4 */}

    <div className="bg-white rounded-2xl shadow-md p-8 text-center">

      <div className="text-5xl text-orange-500">
        <i className="fa-solid fa-file-pdf"></i>
      </div>

      <h3 className="mt-5 text-xl font-semibold text-slate-800">
        Download Report
      </h3>

      <p className="mt-3 text-slate-500">
        Get a professional PDF report with AI suggestions.
      </p>

    </div>

  </div>

</section>


{/* ================= CALL TO ACTION ================= */}

<section className="max-w-7xl mx-auto px-8 pb-20">

  <div className="bg-blue-600 rounded-3xl p-14 text-center text-white">

    <h2 className="text-4xl font-bold">
      Ready to Improve Your Code?
    </h2>

    <p className="mt-5 text-blue-100 text-lg">
      Upload your source code and let BugLens AI detect bugs,
      security vulnerabilities and code quality issues within seconds.
    </p>

    <Link
      to="/register"
      className="inline-block mt-8 bg-white text-blue-600 font-semibold px-8 py-4 rounded-xl hover:bg-slate-100 transition"
    >
      Get Started
    </Link>

  </div>

</section>



{/* ================= FOOTER ================= */}

<footer className="border-t border-slate-300">

  <div className="max-w-7xl mx-auto px-8 py-8 flex flex-col md:flex-row justify-between items-center">

    <h2 className="text-xl font-bold text-slate-800">
      BugLens <span className="text-blue-600">AI</span>
    </h2>

    <p className="text-slate-500 mt-3 md:mt-0">
      © 2026 BugLens AI. All Rights Reserved.
    </p>

  </div>

</footer>


    </div>
  );
}

export default Home;