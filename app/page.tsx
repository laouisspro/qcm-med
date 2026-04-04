export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100">
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="bg-white rounded-3xl shadow-md p-10">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Générateur de QCM Médecine
          </h1>

          <p className="text-lg text-slate-700 mb-8 max-w-3xl">
            Crée des QCM interactifs à partir de tes cours, révise plus
            efficacement et obtiens une explication après chaque question.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <a
              href="/upload.html"
              className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-medium hover:bg-slate-800 text-center"
            >
              Commencer
            </a>

            <a
              href="/quiz.html"
              className="border border-slate-300 bg-white text-slate-900 px-6 py-3 rounded-2xl font-medium hover:bg-slate-50 text-center"
            >
              Tester un QCM
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-slate-50 rounded-2xl p-6">
              <h2 className="text-xl font-semibold mb-3">Importer un cours</h2>
              <p className="text-slate-600">
                Dépose tes documents de révision pour créer des QCM à partir de
                leur contenu.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6">
              <h2 className="text-xl font-semibold mb-3">Génération par IA</h2>
              <p className="text-slate-600">
                L’application analysera tes documents pour produire des
                questions à choix multiples.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6">
              <h2 className="text-xl font-semibold mb-3">Explications</h2>
              <p className="text-slate-600">
                Après chaque réponse, une explication t’aidera à comprendre ton
                erreur ou à confirmer ton raisonnement.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
