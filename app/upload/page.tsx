"use client";

import { useState } from "react";

type DocumentItem = {
  id: number;
  title: string;
};

export default function UploadPage() {
  const [title, setTitle] = useState("");
  const [fileName, setFileName] = useState("");
  const [documents, setDocuments] = useState<DocumentItem[]>([
    { id: 1, title: "Cardiologie - insuffisance cardiaque.pdf" },
    { id: 2, title: "Physiologie rénale.txt" },
  ]);

  function handleAddDocument() {
    if (!title.trim()) {
      alert("Veuillez entrer un titre de document.");
      return;
    }

    const newDocumentTitle = fileName
      ? `${title} (${fileName})`
      : `${title} (aucun fichier sélectionné)`;

    const newDocument: DocumentItem = {
      id: Date.now(),
      title: newDocumentTitle,
    };

    setDocuments([newDocument, ...documents]);
    setTitle("");
    setFileName("");
  }

  function handleDeleteDocument(id: number) {
    setDocuments(documents.filter((doc) => doc.id !== id));
  }

  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <section className="max-w-3xl mx-auto bg-white rounded-3xl shadow-md p-8">
        <a
          href="/"
          className="inline-block mb-6 text-sm text-slate-600 hover:text-slate-900"
        >
          ← Retour à l’accueil
        </a>

        <h1 className="text-3xl font-bold text-slate-900 mb-4">
          Déposer un document
        </h1>

        <p className="text-slate-600 mb-8">
          Importe ici un cours pour générer plus tard des QCM interactifs.
        </p>

        <div className="space-y-6 mb-10">
          <div>
            <label className="block text-sm font-medium mb-2">
              Titre du document
            </label>
            <input
              type="text"
              placeholder="Exemple : Cardiologie - insuffisance cardiaque"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-slate-300 rounded-2xl px-4 py-3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Choisir un fichier
            </label>
            <input
              type="file"
              onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
              className="w-full border border-slate-300 rounded-2xl px-4 py-3 bg-white"
            />
          </div>

          <button
            onClick={handleAddDocument}
            className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-medium hover:bg-slate-800"
          >
            Envoyer le document
          </button>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">
            Mes documents
          </h2>

          <div className="space-y-3">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="border border-slate-200 rounded-2xl px-4 py-4 bg-slate-50 flex items-center justify-between gap-4"
              >
                <span className="text-slate-800">{doc.title}</span>

                <button
                  onClick={() => handleDeleteDocument(doc.id)}
                  className="shrink-0 border border-red-300 text-red-600 px-4 py-2 rounded-xl hover:bg-red-50"
                >
                  Supprimer
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
