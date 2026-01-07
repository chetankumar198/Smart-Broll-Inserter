import { useState } from "react";
import UploadForm from "../components/UploadForm";
import TranscriptView from "../components/TranscriptView";
import TimelineView from "../components/TimelineView";

export default function Home() {
  const [result, setResult] = useState(null);

  return (
    <div className="app">
      {/*  Header */}
      <header className="header">
        <h1>🎬 Smart B-Roll Inserter</h1>
        <p>
          Automatically plan where B-roll visuals should appear in a UGC
          talking-head video using AI.
        </p>
      </header>

      {/*  Upload */}
      <section className="card">
        <div className="section-title">Step 1 · Upload A-Roll Video</div>
        <UploadForm onResult={setResult} />
      </section>

      {/* Empty State */}
      {!result && (
        <div
          style={{
            marginTop: 32,
            textAlign: "center",
            color: "#6b7280",
            fontSize: 14
          }}
        >
          Upload a video to generate transcript and B-roll suggestions
        </div>
      )}

      {result && (
        <>
          {/*  Transcript */}
          <section className="card">
            <div className="section-title">
              Step 2 · Transcript (Timestamped)
            </div>
            <TranscriptView transcript={result.transcript} />
          </section>

          {/* Timeline */}
          <section className="card">
            <div className="section-title">
              Step 3 · Proposed B-Roll Insertions
            </div>
            <TimelineView insertions={result.timeline.insertions} />
          </section>

          {/*  Export */}
          <section
            className="card"
            style={{ textAlign: "center" }}
          >
            <div className="section-title">
              Step 4 · Export Output
            </div>

            <button
              onClick={() => {
                const blob = new Blob(
                  [JSON.stringify(result, null, 2)],
                  { type: "application/json" }
                );
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = "broll_plan.json";
                a.click();
              }}
            >
              📤 Export Timeline JSON
            </button>
          </section>
        </>
      )}

      {/* Footer */}
      <footer
        style={{
          marginTop: 48,
          textAlign: "center",
          color: "#9ca3af",
          fontSize: 13
        }}
      >
        Built as a take-home assignment · Smart B-Roll Inserter
      </footer>
    </div>
  );
}
