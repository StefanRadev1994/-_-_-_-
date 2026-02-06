import { useState } from "react";

const PATHWAY_OPTIONS = [
  "АП 13", "АП 14", "АП 15",
  "КП 78.1", "КП 79.1", "КП 80.1", "КП 81.1"
];

const PATHWAY_KEYWORDS = {
  "КП 81.1": [
    { label: "Левкоцити", search: "Левкоцити" },
    { label: "Хемоглобин", search: "Хемоглобин" },
    { label: "Еритроцити", search: "Еритроцити" },
    { label: "Хематокрит", search: "Хематокрит" },
    { label: "MCV", regex: /\bMCV\b/ },
    { label: "MCH", regex: /\bMCH\b/ },
    { label: "MCHC", regex: /\bMCHC\b/ },
    { label: "Тромбоцити", search: "Тромбоцити" },
    { label: "ASAT", regex: /\bASAT\b/ },
    { label: "ALAT", regex: /\bALAT\b/ },
    { label: "GGT", regex: /\bGGT\b/ },
    { label: "Алкална фосфатаза", search: "Алкална фосфатаза" },
    { label: "Холестерол", search: "Холестерол" },
    { label: "VLDL", regex: /\bVLDL\b/ },
    { label: "HDL", regex: /\bHDL\b/ },
    { label: "LDL", regex: /\bLDL\b/ },
    { label: "Триглицериди", search: "Триглицериди" },
    { label: "Креатинин - серум", search: "Креатинин - серум" },
    { label: "Урея", search: "Урея" },
    { label: "cCa++", regex: /cCa/ },
    { label: "Калций", search: "Калций" },
    { label: "Неорганичен фосфат", search: "Неорганичен фосфат" },
    { label: "Mg", regex: /\bMg\b/ },
    { label: "Натрий", search: "Натрий" },
    { label: "Калий", search: "Калий" },
    { label: "Хлорид", search: "Хлорид" },
    { label: "PTH", regex: /\bPTH\b/ },
    { label: "25 OH Vitamin D TOTAL", search: "25 OH Vitamin D" },
    { label: "Beta Cross Laps", search: "Beta Cross Laps" },
    { label: "Креатининов клирънс", search: "Креатининов клирънс" },
    { label: "Креатинин - урина", search: "Креатинин - урина" },
    { label: "Калций 24ч- урина", search: "Калций 24ч" },
    { label: "Фосфор 24ч- урина", search: "Фосфор 24ч" },
    { label: "Диуреза (Д-мл)", regex: /Д-\d/ },
    { label: "Остеометрия на две области", search: "Остеометрия" },
    { label: "УЗД на шия", search: "УЗД на шия" },
  ]
};

function checkKeyword(text, kw) {
  if (kw.regex) return kw.regex.test(text);
  return text.includes(kw.search);
}

export default function ClinicalPathwayValidator() {
  const [selectedPathway, setSelectedPathway] = useState("");
  const [inputText, setInputText] = useState("");
  const [results, setResults] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  const handleCheck = () => {
    if (!selectedPathway || !inputText.trim()) return;

    const keywords = PATHWAY_KEYWORDS[selectedPathway];
    if (!keywords) {
      setResults({ error: true });
      return;
    }

    const checked = keywords.map(kw => ({
      label: kw.label,
      found: checkKeyword(inputText, kw)
    }));

    const missing = checked.filter(r => !r.found);
    const found = checked.filter(r => r.found);

    setResults({ checked, missing, found, total: keywords.length, error: false });
    setShowDetails(missing.length > 0);
  };

  const resetResults = () => {
    setResults(null);
    setShowDetails(false);
  };

  const pct = results && !results.error
    ? Math.round((results.found.length / results.total) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-700 to-indigo-800 rounded-t-2xl px-6 py-5 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center text-xl">
              🏥
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">
                Клинична Пътека — Валидатор
              </h1>
              <p className="text-blue-200 text-xs mt-0.5">
                Проверка за наличие на задължителни изследвания
              </p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="bg-white rounded-b-2xl shadow-lg px-6 py-6 space-y-5">
          {/* Pathway selector */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Клинична пътека:
            </label>
            <select
              value={selectedPathway}
              onChange={e => { setSelectedPathway(e.target.value); resetResults(); }}
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-gray-800 bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            >
              <option value="">— Изберете клинична пътека —</option>
              {PATHWAY_OPTIONS.map(p => (
                <option key={p} value={p}>
                  {p}{!PATHWAY_KEYWORDS[p] ? " (очаквайте скоро)" : ""}
                </option>
              ))}
            </select>
          </div>

          {/* Text area */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Текст за проверка:
            </label>
            <textarea
              value={inputText}
              onChange={e => { setInputText(e.target.value); resetResults(); }}
              placeholder="Поставете текста с резултати от изследвания тук..."
              className="w-full border border-gray-300 rounded-lg px-3 py-3 h-52 text-sm text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-y transition font-mono"
            />
          </div>

          {/* Check button */}
          <button
            onClick={handleCheck}
            disabled={!selectedPathway || !inputText.trim()}
            className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-all text-base shadow-sm"
          >
            🔍 Провери
          </button>

          {/* Results */}
          {results && results.error && (
            <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 text-center">
              <span className="text-amber-700 font-medium">
                ⚠️ Тази клинична пътека все още не е конфигурирана.
              </span>
            </div>
          )}

          {results && !results.error && (
            <div className="space-y-4 animate-fadeIn">
              {/* Progress bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-gray-500 font-medium">
                  <span>Намерени: {results.found.length} / {results.total}</span>
                  <span>{pct}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      pct === 100 ? "bg-green-500" : pct > 60 ? "bg-yellow-500" : "bg-red-500"
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              {/* Success / Failure banner */}
              {results.missing.length === 0 ? (
                <div className="bg-green-50 border-2 border-green-400 rounded-2xl p-8 text-center">
                  <div className="text-7xl mb-3">✅</div>
                  <h2 className="text-3xl font-extrabold text-green-700">
                    Mission complete!
                  </h2>
                  <p className="text-green-600 mt-2">
                    Всички {results.total} задължителни изследвания са налични.
                  </p>
                </div>
              ) : (
                <div className="bg-red-50 border-2 border-red-400 rounded-2xl p-6 text-center">
                  <div className="text-7xl mb-3">⚡</div>
                  <h2 className="text-2xl font-extrabold text-red-700">
                    Stop!
                  </h2>
                  <p className="text-red-600 mt-1 mb-4 font-medium">
                    {results.missing.length === 1
                      ? `„${results.missing[0].label}" липсва!`
                      : `${results.missing.length} изследвания липсват!`}
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {results.missing.map((m, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 bg-red-100 text-red-800 px-3 py-1.5 rounded-full text-sm font-semibold border border-red-200"
                      >
                        ❌ {m.label}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Detailed toggle */}
              <button
                onClick={() => setShowDetails(!showDetails)}
                className="text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1.5 transition"
              >
                <span className="text-xs">{showDetails ? "▼" : "▶"}</span>
                Детайлен преглед
              </button>

              {showDetails && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-80 overflow-y-auto pr-1">
                  {results.checked.map((r, i) => (
                    <div
                      key={i}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${
                        r.found
                          ? "bg-green-50 text-green-800"
                          : "bg-red-50 text-red-800 font-semibold"
                      }`}
                    >
                      <span className="flex-shrink-0">{r.found ? "✅" : "❌"}</span>
                      <span>{r.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-400 mt-4">
          Клинична Пътека Валидатор v1.0
        </p>
      </div>
    </div>
  );
}
