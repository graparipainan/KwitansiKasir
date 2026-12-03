import { useState } from "react";
import KwitansiForm from "./components/KwitansiForm";
import KwitansiPreview from "./components/KwitansiPreview";
import { KwitansiData, defaultKwitansiData } from "./types/kwitansi";

function App() {
  const [data, setData] = useState<KwitansiData>(defaultKwitansiData);
  const [view, setView] = useState<"form" | "preview">("form");

  return (
    <div className="min-h-screen bg-gray-100 print:min-h-0 print:bg-white">
      <div className="max-w-5xl mx-auto py-6 px-4 print:max-w-none print:m-0 print:p-0">
        <div className="flex gap-2 mb-6 print:hidden no-print">
          <button
            onClick={() => setView("form")}
            className={`px-5 py-2 rounded font-semibold text-sm transition-colors ${
              view === "form"
                ? "bg-red-600 text-white"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
            }`}
          >
            Form Input
          </button>
          <button
            onClick={() => setView("preview")}
            className={`px-5 py-2 rounded font-semibold text-sm transition-colors ${
              view === "preview"
                ? "bg-red-600 text-white"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
            }`}
          >
            Preview Kuitansi
          </button>
          {view === "preview" && (
            <button
              onClick={() => window.print()}
              className="ml-auto px-5 py-2 rounded font-semibold text-sm bg-gray-700 text-white hover:bg-gray-800 transition-colors"
            >
              Cetak / Print
            </button>
          )}
        </div>

        {view === "form" ? (
          <KwitansiForm data={data} onChange={setData} onPreview={() => setView("preview")} />
        ) : (
          <KwitansiPreview data={data} />
        )}
      </div>
    </div>
  );
}

export default App;
