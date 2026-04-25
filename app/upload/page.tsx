"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type DocumentItem = {
  id: string;
  title: string;
  file_path: string;
};

export default function UploadPage() {
  const [title, setTitle] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [loading, setLoading] = useState(false);

  async function loadDocuments() {
    const { data, error } = await supabase
      .from("documents")
      .select("*")
      .order("created_at", { ascending: false });

    console.log("Résultat loadDocuments :", { data, error });

    if (error) {
      console.error("Erreur loadDocuments :", error.message);
      return;
    }

    setDocuments(data || []);
  }

  useEffect(() => {
    loadDocuments();
  }, []);

  async function handleAddDocument() {
    if (!title.trim()) {
      alert("Veuillez entrer un titre de document.");
      return;
    }

    if (!file) {
      alert("Veuillez choisir un fichier.");
      return;
    }

    setLoading(true);

    const fileName = `${Date.now()}-${file.name}`;
    console.log("Début upload fichier :", fileName);

    const { error: uploadError, data: uploadData } = await supabase.storage
      .from("documents")
      .upload(fileName, file);

    console.log("Résultat upload storage :", { uploadError, uploadData });

    if (uploadError) {
      alert(uploadError.message);
      setLoading(false);
      return;
    }

    const { error: insertError, data: insertData } = await supabase
      .from("documents")
      .insert({
        title,
        file_path: fileName,
      })
      .select();

    console.log("Résultat insert table :", { insertError, insertData });

    if (insertError) {
      alert(insertError.message);
      setLoading(false);
      return;
    }

    setTitle("");
    setFile(null);
    await loadDocuments();
    setLoading(false);
  }

  async function handleDeleteDocument(id: string, filePath: string) {
    console.log("Suppression document :", { id, filePath });

    const { error: storageError, data: storageData } = await supabase.storage
      .from("documents")
      .remove([filePath]);

    console.log("Résultat suppression storage :", { storageError, storageData });

    if (storageError) {
      alert(storageError.message);
      return;
    }

    const { error: dbError, data: dbData } = await supabase
      .from("documents")
      .delete()
      .eq("id", id)
      .select();

    console.log("Résultat suppression table :", { dbError, dbData });

    if (dbError) {
      alert(dbError.message);
      return;
    }

    await loadDocuments();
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
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="w-full border border-slate-300 rounded-2xl px-4 py-3 bg-white"
            />
          </div>

          <button
            onClick={handleAddDocument}
            disabled={loading}
            className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-medium hover:bg-slate-800 disabled:opacity-50"
          >
            {loading ? "Envoi..." : "Envoyer le document"}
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
                <div>
                  <p className="text-slate-800 font-medium">{doc.title}</p>
                  <p className="text-sm text-slate-500">{doc.file_path}</p>
                </div>

                <button
                  onClick={() => handleDeleteDocument(doc.id, doc.file_path)}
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
