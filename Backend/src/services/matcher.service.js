export async function matchBrolls(transcript, brolls = []) {
  const matches = [];
  let lastInsertTime = -5;

  transcript.forEach((segment) => {
    const text = segment.text.toLowerCase();
    const start = Number(segment.start.toFixed(1));

    // prevent overuse (minimum 5s gap)
    if (start - lastInsertTime < 5) return;

    let bestMatch = null;
    let bestScore = 0;

    for (const broll of brolls) {
      let score = 0;

      // derive keywords if not explicitly provided
      const keywords =
        broll.keywords ??
        broll.metadata
          ?.toLowerCase()
          .split(/[,\s]+/)
          .filter((w) => w.length > 3) ??
        [];

      for (const keyword of keywords) {
        if (text.includes(keyword)) {
          score += 0.2;
        }
      }

      if (score > bestScore) {
        bestScore = score;
        bestMatch = broll;
      }
    }

    // accuracy label
    let accuracy = null;
    if (bestScore >= 0.75) accuracy = "High";
    else if (bestScore >= 0.5) accuracy = "Medium";
    else if (bestScore >= 0.35) accuracy = "Low";

    if (bestMatch && bestScore >= 0.35) {
      matches.push({
        start_sec: start,
        duration_sec: Number(
          Math.min(4, segment.end - segment.start).toFixed(1)
        ),
        broll_id: bestMatch.id || bestMatch.filename,
        confidence: Number(bestScore.toFixed(2)),
        accuracy,
        reason: `Visual context matches narration keywords`
      });

      lastInsertTime = start;
    }
  });

  return matches;
}
