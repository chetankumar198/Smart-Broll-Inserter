export default function TranscriptView({ transcript }) {
  return (
    <div>
      {transcript.map((t, i) => (
        <div key={i} className="transcript-line">
          <span
            style={{
              fontWeight: 600,
              marginRight: 8,
              color: "#1f2937"
            }}
          >
            {t.start}s – {t.end}s
          </span>

          <span style={{ color: "#374151" }}>
            {t.text}
          </span>
        </div>
      ))}
    </div>
  );
}
