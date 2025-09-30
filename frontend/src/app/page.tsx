"use client";

import { useState } from "react";
import axios from "axios";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerateExam = async () => {
    if (!prompt) {
      setError("Por favor, descreva o tema da prova.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await axios.post(
        "http://localhost:3001/api/generate-exam",
        { prompt },
        { responseType: "blob" }
      );

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "prova-gerada.pdf");
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      setError("Ocorreu um erro ao gerar a prova. Tente novamente.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-50">
      <div className="w-full max-w-2xl bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold mb-2 text-gray-800">
          Gerador de Provas com IA
        </h1>
        <p className="text-gray-600 mb-6">
          Descreva o que você precisa. Ex: "5 questões de múltipla escolha sobre
          o ciclo da água para o 4º ano".
        </p>

        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="w-full text-gray-800 p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
          rows={4}
          placeholder="Digite aqui..."
        />

        {error && <p className="text-red-500 mt-2">{error}</p>}

        <button
          onClick={handleGenerateExam}
          disabled={isLoading}
          className="mt-4 w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400"
        >
          {isLoading ? "Gerando, aguarde..." : "Gerar Prova em PDF"}
        </button>
      </div>
    </main>
  );
}
