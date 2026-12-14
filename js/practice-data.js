(function (root) {
  const focusItems = ["어프로치", "릴리스", "스트라이크 라인", "스페어 처리", "멘탈과 루틴"];
  const average = scores => scores.reduce((sum, value) => sum + value, 0) / scores.length;
  const validDate = value => {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value < "1900-01-01") return false;
    const date = new Date(value + "T00:00:00Z");
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
  };
  function normalize(record) {
    if (!record || typeof record.id !== "string" || !record.id || record.id.length > 120 || !validDate(record.date)) throw Error("기록의 날짜나 식별자가 올바르지 않습니다.");
    const scores = Array.isArray(record.scores) ? record.scores : [record.score];
    if (!scores.length || scores.length > 12 || scores.some(n => !Number.isInteger(n) || n < 0 || n > 300)) throw Error("게임 점수는 0–300점의 정수여야 합니다.");
    const limits = { location: 60, ball: 60, memo: 1000, good: 500, improve: 500, nextGoal: 500 };
    const normalized = { id: record.id, date: record.date, scores: [...scores], score: scores[0], focus: typeof record.focus === "string" ? record.focus.slice(0, 60) : focusItems[0] };
    for (const [key, max] of Object.entries(limits)) {
      if (record[key] !== undefined && (typeof record[key] !== "string" || record[key].length > max)) throw Error("기록의 메모나 장소가 너무 길거나 형식이 올바르지 않습니다.");
      normalized[key] = (record[key] || "").trim();
    }
    return normalized;
  }
  function summary(records) {
    const ordered = [...records].sort((a, b) => b.date.localeCompare(a.date));
    const all = ordered.flatMap(r => r.scores);
    // Reverse scores within a session: the last game is the most recent game.
    const recent = ordered.flatMap(r => [...r.scores].reverse()).slice(0, 5);
    return { games: all.length, average: all.length ? average(all) : null, best: all.length ? all.reduce((best, score) => Math.max(best, score), 0) : null, recent: recent.length ? average(recent) : null };
  }
  function readBackup(value) {
    const raw = Array.isArray(value) ? value : value?.app === "PIN LAB" && Array.isArray(value.records) ? value.records : null;
    if (!raw || raw.length > 10000) throw Error("PIN LAB 기록 백업 파일을 선택해 주세요.");
    return raw.map(normalize);
  }
  function recentGames(records) {
    // Match the journal's recent-average order, then draw oldest to newest.
    return [...records].sort((a, b) => b.date.localeCompare(a.date))
      .flatMap(record => record.scores.map((score, index) => ({ date: record.date, game: index + 1, score })).reverse())
      .slice(0, 12).reverse();
  }
  function merge(existing, incoming) {
    const ids = new Set(existing.map(r => r.id));
    const additions = incoming.filter(r => { if (ids.has(r.id)) return false; ids.add(r.id); return true; });
    return { records: [...additions, ...existing], added: additions.length };
  }
  const api = { focusItems, average, validDate, normalize, summary, recentGames, readBackup, merge };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.PinLabPractice = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
