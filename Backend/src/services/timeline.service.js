export function buildTimeline(matches) {
  if (!matches || matches.length === 0) {
    return {
      insertions: []
    };
  }

  return {
    insertions: matches
  };
}
