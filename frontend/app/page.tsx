export default function Home() {
  const subjects = [
    {
      title: "Mathematics",
      text: "Pure and applied mathematics, algebra, analysis, topology, optimization, ODEs, PDEs and stochastic processes.",
    },
    {
      title: "Statistics",
      text: "Regression, inference, probability, time series, forecasting, Bayesian statistics and experimental design.",
    },
    {
      title: "Finance",
      text: "Asset pricing, portfolio theory, derivatives, fixed income, risk management and financial analysis.",
    },
    {
      title: "Economics",
      text: "Microeconomics, macroeconomics, econometrics, DSGE models, development and policy analysis.",
    },
    {
      title: "Physics",
      text: "Mechanics, electromagnetism, thermodynamics, quantum mechanics, relativity and astrophysics.",
    },
    {
      title: "Chemistry",
      text: "Organic, inorganic, physical, analytical, computational chemistry and biochemistry.",
    },
    {
      title: "Engineering",
      text: "Electrical, mechanical, civil, chemical, aerospace, biomedical and industrial engineering.",
    },
    {
      title: "Computer Science",
      text: "Algorithms, data structures, AI, machine learning, cybersecurity, databases and software engineering.",
    },
    {
      title: "Data Science",
      text: "Python, R, SQL, visualization, machine learning, data cleaning and predictive modeling.",
    },
    {
      title: "Research",
      text: "Paper review, literature reviews, LaTeX writing, proofs, citations, figures and journal-ready drafts.",
    },
    {
      title: "AI & Machine Learning",
      text: "Supervised learning, deep learning, NLP, computer vision, model evaluation and deployment.",
    },
    {
      title: "Practice Questions",
      text: "Generate SAT, ACT, GRE, GMAT, LSAT, MCAT, WAEC, JAMB, IGCSE, A-Level, AP and Olympiad practice.",
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="max-w-7xl mx-auto px-8 py-20">
        <div className="mb-16">
          <h1 className="text-7xl font-bold mb-6">Quant AI</h1>

          <p className="text-2xl text-gray-300 max-w-4xl">
            Advanced AI for mathematics, science, engineering, finance,
            economics, data analysis, research, coding and exam preparation.
          </p>

          <div className="mt-8">
            <a
              href="/dashboard"
              className="inline-block bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl text-lg font-semibold"
            >
              Start Using Quant AI
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {subjects.map((item) => (
            <div
              key={item.title}
              className="bg-gray-900 border border-gray-800 p-6 rounded-2xl hover:border-blue-500 transition"
            >
              <h2 className="text-xl font-bold mb-3">{item.title}</h2>
              <p className="text-gray-300">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
