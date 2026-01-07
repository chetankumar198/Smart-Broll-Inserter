export default function TimelineView({ insertions }) {
  const hasBroll = insertions && insertions.length > 0;

  return (
    <>
      {hasBroll && (
        <>
          {insertions.map((item, i) => (
            <div className="timeline-item" key={i}>
              <div className="timeline-time">
                {item.start_sec}s → {item.start_sec + item.duration_sec}s
              </div>

              <div className="badge">{item.broll_id}</div>

              <div className="confidence">
                <span>{Math.round(item.confidence * 100)}%</span>
                <div className="confidence-bar">
                  <div
                    className="confidence-fill"
                    style={{ width: `${item.confidence * 100}%` }}
                  />
                </div>
              </div>

              <div className="timeline-reason">
                {item.reason}
              </div>
            </div>
          ))}
        </>
      )}

      {/* ALWAYS show explanation */}
      <div className="narration-note">
        ℹ️ Some portions of this video are narration-focused and do not require
        visual cutaways. B-roll is suggested only where it adds visual clarity.
      </div>
    </>
  );
}
