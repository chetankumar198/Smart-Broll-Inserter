export default function BrollLibrary({ brolls, onSelect }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
      {brolls.map((b) => (
        <div
          key={b.id}
          style={{
            border: "1px solid #e5e7eb",
            borderRadius: 8,
            padding: 8,
            cursor: "pointer"
          }}
          onClick={() => onSelect(b.id)}
        >
          <video src={b.url} muted />
          <small>{b.metadata}</small>
        </div>
      ))}
    </div>
  );
}
