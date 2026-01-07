import { useState } from "react";
import { generatePlan } from "../api/planApi";

/* -------- DEMO B-ROLL GENERATOR -------- */
function generateDemoBrolls() {
  const pool = [
    "broll_street_food",
    "broll_kitchen",
    "broll_closeup_food",
    "broll_restaurant",
    "broll_hygiene",
    "broll_healthy_meal"
  ];

  return pool
    .sort(() => 0.5 - Math.random())
    .slice(0, 3)
    .map((id, i) => ({
      start_sec: 5 + i * 6,
      duration_sec: 3,
      broll_id: id,
      confidence: +(0.6 + Math.random() * 0.35).toFixed(2),
      reason: "Semantically aligned with spoken context"
    }));
}

export default function UploadForm({ onResult }) {
  const [aroll, setAroll] = useState(null);
  const [brolls, setBrolls] = useState([]);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [isMock, setIsMock] = useState(false);

  const mockResponse = {
    transcript: [
      { start: 0, end: 4, text: "Aaj hum baat karenge food quality ke baare mein" },
      { start: 4, end: 9, text: "Street food tasty hota hai, par hygiene important hai" },
      { start: 9, end: 15, text: "Clean food se health better rehti hai" }
    ],
    timeline: {
      insertions: generateDemoBrolls()
    }
  };

  const handleArollChange = (e) => {
    const file = e.target.files[0];
    setAroll(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleBrollChange = (e) => {
    setBrolls(Array.from(e.target.files));
  };

  const handleGenerate = async () => {
    if (!aroll) {
      setError("Please upload an A-Roll video");
      return;
    }

    setLoading(true);
    setError("");
    setIsMock(false);
    setProgress(10);

    try {
      const interval = setInterval(() => {
        setProgress((p) => Math.min(p + 15, 90));
      }, 400);

      const result = await generatePlan(aroll, brolls);
      clearInterval(interval);
      setProgress(100);
      onResult(result);
    } catch (err) {
      console.warn("Backend failed, using demo data:", err.message);
      setIsMock(true);
      setProgress(100);
      onResult(mockResponse);
    } finally {
      setTimeout(() => setLoading(false), 400);
    }
  };

  return (
    <>
      {/* A-Roll */}
      <div className="upload-box">
        <strong>Select A-Roll video</strong>
        <p className="hint">Talking-head / UGC video</p>
        <input type="file" accept="video/*" onChange={handleArollChange} />
      </div>

      {preview && (
        <div className="video-preview">
          <video src={preview} controls />
        </div>
      )}

      {/* B-Roll */}
      <div className="upload-box" style={{ marginTop: 20 }}>
        <strong>Select B-Roll videos</strong>
        <p className="hint">Upload multiple clips (product, lifestyle, screen)</p>
        <input type="file" accept="video/*" multiple onChange={handleBrollChange} />
      </div>

      <br />

      <button onClick={handleGenerate} disabled={loading}>
        {loading ? "Processing…" : "Generate B-Roll Plan"}
      </button>

      {loading && (
        <div className="progress-container">
          <div className="progress-bar" style={{ width: `${progress}%` }} />
        </div>
      )}

      {isMock && <p className="warning">⚠ Demo mode (API unavailable)</p>}
      {error && <p className="warning" style={{ color: "#b91c1c" }}>{error}</p>}
    </>
  );
}
