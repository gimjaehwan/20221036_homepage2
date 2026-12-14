(() => {
  const KEY = 'pin-lab-practice-records-v1';
  const DRAFT_KEY = 'pin-lab-practice-draft-v2';
  const data = window.PinLabPractice;
  const $ = selector => document.querySelector(selector);
  const form = $('#practiceForm');
  if (!form || !data) return;
  const fields = Object.fromEntries(['playDate', 'location', 'focus', 'ball', 'memo', 'good', 'improve', 'nextGoal'].map(id => [id, $('#' + id)]));
  const list = $('#recordList');
  let records = [], editingId = null, deleted = null, limit = 10, readError = false, originalValue = null;
  const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const format = value => value === null ? '—' : value.toFixed(1);
  const node = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  };
  function message(text, error = false, target = '#formMessage') {
    $(target).textContent = text;
    $(target).classList.toggle('is-error', error);
  }
  function scoreInputs() { return [...$('#gameScores').querySelectorAll('input')]; }
  function sessionAverage() {
    const inputs = scoreInputs();
    const valid = inputs.filter(input => input.value !== '' && input.validity.valid).map(input => Number(input.value));
    $('#sessionAverage').textContent = valid.length ? `평균 ${format(data.average(valid))}점` : '평균 —';
  }
  function drawScores(values = ['']) {
    const rows = $('#gameScores'); rows.replaceChildren();
    values.forEach((value, index) => {
      const row = node('div', 'journal-game-row');
      const label = node('label', '', `${index + 1}게임`);
      const input = node('input'); input.id = index === 0 ? 'score' : `gameScore${index + 1}`;
      label.htmlFor = input.id; input.type = 'number'; input.min = '0'; input.max = '300'; input.step = '1'; input.required = true; input.placeholder = '0–300'; input.value = value;
      const remove = node('button', 'journal-game-remove', '×'); remove.type = 'button'; remove.disabled = values.length === 1;
      remove.setAttribute('aria-label', `${index + 1}게임 입력칸 삭제`);
      remove.addEventListener('click', () => { const next = scoreInputs().map(i => i.value); next.splice(index, 1); drawScores(next); storeDraft(); });
      row.append(label, input, remove); rows.append(row);
    });
    $('#addGame').disabled = values.length >= 12; sessionAverage();
  }
  function capture() { return { editingId, fields: Object.fromEntries(Object.entries(fields).map(([id, el]) => [id, el.value])), scores: scoreInputs().map(input => input.value) }; }
  function storeDraft() {
    sessionAverage();
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(capture())); $('#draftState').textContent = '작성 중인 내용을 임시 저장했습니다.'; }
    catch { $('#draftState').textContent = '임시 저장을 할 수 없습니다. 기록을 저장하거나 백업해 주세요.'; }
  }
  function editingState() {
    $('#formHeading').textContent = editingId ? '연습 기록 수정' : '오늘의 연습 남기기';
    $('#formEyebrow').textContent = editingId ? 'EDIT PRACTICE' : 'NEW PRACTICE';
    $('#saveRecord').textContent = editingId ? '수정 내용 저장' : '연습 기록 저장';
    $('#cancelEdit').hidden = !editingId;
  }
  function resetForm() {
    editingId = null; form.reset(); fields.playDate.value = today(); drawScores(); editingState();
    try { localStorage.removeItem(DRAFT_KEY); } catch {}
    $('#draftState').textContent = '작성 중인 내용은 자동으로 임시 저장됩니다.';
  }
  function commit(next) {
    if (readError) throw Error('기존 기록을 읽지 못해 덮어쓰기를 중단했습니다. 먼저 기록 백업으로 원본을 보관해 주세요.');
    try { localStorage.setItem(KEY, JSON.stringify(next)); }
    catch { throw Error('기록을 저장하지 못했습니다. 브라우저 저장 공간을 확인하고 기록을 백업해 주세요.'); }
    records = next;
  }
  function displayStats() {
    const stats = data.summary(records);
    $('#statGames').replaceChildren(document.createTextNode(String(stats.games)), node('small', '', '게임'));
    $('#statAverage').textContent = stats.average === null ? '—' : format(stats.average) + '점';
    $('#statBest').textContent = stats.best === null ? '—' : stats.best + '점';
    $('#statRecent').textContent = stats.recent === null ? '—' : format(stats.recent) + '점';
    $('#recordCount').textContent = `${records.length}회 연습`;
    const latest = [...records].sort((a, b) => b.date.localeCompare(a.date)).find(record => record.nextGoal);
    $('#nextGoalCard').hidden = !latest;
    $('#latestGoal').textContent = latest ? latest.nextGoal : '';
    drawTrend(data.recentGames(records));
  }
  function drawTrend(games) {
    const chart = $('#trendChart');
    const selected = $('#trendSelected');
    const tableBody = $('#trendTableBody');
    chart.replaceChildren(); tableBody.replaceChildren();
    $('#trendData').hidden = !games.length;
    selected.textContent = '';
    if (!games.length) {
      const empty = node('div', 'trend-empty');
      empty.append(node('span', 'trend-empty-mark', 'MY FIRST GAME'), node('h4', '', '나의 흐름은 첫 게임부터.'), node('p', '', '점수를 남기면 이곳에 나만의 그래프가 그려집니다.'));
      const link = node('a', '', '첫 게임 기록하기'); link.href = '#practiceForm'; empty.append(link); chart.append(empty);
      return;
    }
    const svgNode = (tag, attributes, text) => {
      const element = document.createElementNS('http://www.w3.org/2000/svg', tag);
      for (const [key, value] of Object.entries(attributes || {})) element.setAttribute(key, value);
      if (text !== undefined) element.textContent = text;
      return element;
    };
    const width = Math.max(280, Math.min(800, Math.round(chart.getBoundingClientRect().width || 800)));
    const left = 40, right = width - 24;
    const svg = svgNode('svg', { viewBox: `0 0 ${width} 235`, class: 'trend-svg', role: 'group', 'aria-labelledby': 'trendSvgTitle trendSvgDescription' });
    svg.append(svgNode('title', { id: 'trendSvgTitle' }, `최근 ${games.length}게임의 점수 추이`), svgNode('desc', { id: 'trendSvgDescription' }, '가로는 오래된 게임부터 최신 게임 순서, 세로는 0점부터 300점입니다. 각 점을 선택하면 날짜와 점수를 확인할 수 있습니다.'));
    const x = i => games.length === 1 ? (left + right) / 2 : left + i * (right - left) / (games.length - 1);
    const y = score => 185 - score * 160 / 300;
    for (const score of [0, 100, 200, 300]) {
      svg.append(svgNode('line', { x1: left, x2: right, y1: y(score), y2: y(score), class: 'trend-grid' }), svgNode('text', { x: 28, y: y(score) + 4, 'text-anchor': 'end', class: 'trend-axis' }, score));
    }
    if (games.length > 1) {
      const path = games.map((game, i) => `${i ? 'L' : 'M'}${x(i)},${y(game.score)}`).join(' ');
      svg.append(svgNode('path', { d: `${path} L${right},185 L${left},185 Z`, class: 'trend-area' }), svgNode('path', { d: path, class: 'trend-line' }));
    }
    const points = [];
    let selectedIndex = games.length - 1;
    const navigation = node('div', 'trend-navigation');
    const previous = node('button', '', '이전 게임'), next = node('button', '', '다음 게임');
    previous.type = next.type = 'button';
    previous.addEventListener('click', () => selectPoint(selectedIndex - 1));
    next.addEventListener('click', () => selectPoint(selectedIndex + 1));
    navigation.append(previous, next);
    function selectPoint(index) {
      selectedIndex = Math.min(games.length - 1, Math.max(0, index));
      index = selectedIndex;
      points.forEach((point, i) => point.classList.toggle('is-selected', i === index));
      previous.disabled = index === 0; next.disabled = index === games.length - 1;
      const game = games[index];
      selected.textContent = `${game.date.replaceAll('-', '.')} · ${game.game}게임 · ${game.score}점${games.length === 1 ? ' — 다음 기록부터 흐름을 비교해보세요.' : ''}`;
    }
    games.forEach((game, i) => {
      const description = `${game.date} ${game.game}게임 ${game.score}점`;
      const group = svgNode('g', { class: 'trend-point', role: 'button', tabindex: '0', 'aria-label': description });
      group.append(svgNode('title', {}, description), svgNode('circle', { cx: x(i), cy: y(game.score), r: 20, class: 'trend-hit' }), svgNode('circle', { cx: x(i), cy: y(game.score), r: 5, class: 'trend-dot' }));
      group.addEventListener('click', () => selectPoint(i));
      group.addEventListener('focus', () => selectPoint(i));
      group.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); selectPoint(i); }
        const next = event.key === 'ArrowLeft' ? Math.max(0, i - 1) : event.key === 'ArrowRight' ? Math.min(games.length - 1, i + 1) : null;
        if (next !== null) { event.preventDefault(); points[next].focus(); }
      });
      points.push(group); svg.append(group);
      const row = node('tr'); row.append(node('td', '', game.date), node('td', '', `${game.game}게임`), node('td', '', `${game.score}점`)); tableBody.append(row);
    });
    const label = game => `${game.date.slice(5).replace('-', '.')} · ${game.game}게임`;
    svg.append(svgNode('text', { x: games.length === 1 ? (left + right) / 2 : left, y: 220, class: 'trend-axis', 'text-anchor': games.length === 1 ? 'middle' : 'start' }, label(games[0])));
    if (games.length > 1) svg.append(svgNode('text', { x: right, y: 220, class: 'trend-axis', 'text-anchor': 'end' }, label(games.at(-1))));
    chart.append(svg, navigation); selectPoint(games.length - 1);
  }
  let trendResize;
  window.addEventListener('resize', () => { clearTimeout(trendResize); trendResize = setTimeout(() => drawTrend(data.recentGames(records)), 150); });
  function note(parent, label, value) {
    if (!value) return;
    const paragraph = node('p', 'journal-record-note'); paragraph.append(node('b', '', label), document.createTextNode(value)); parent.append(paragraph);
  }
  function render() {
    displayStats(); list.replaceChildren();
    const query = $('#recordSearch').value.trim().toLocaleLowerCase();
    const filtered = records.filter(record => (!$('#focusFilter').value || record.focus === $('#focusFilter').value) && (!query || [record.location, record.ball, record.focus, record.memo, record.good, record.improve, record.nextGoal, record.date].join(' ').toLocaleLowerCase().includes(query)));
    const order = $('#recordSort').value;
    filtered.sort((a, b) => order === 'score' ? data.average(b.scores) - data.average(a.scores) || b.date.localeCompare(a.date) : order === 'oldest' ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date));
    if (!filtered.length) list.append(node('div', 'empty journal-empty', records.length ? '검색 조건에 맞는 기록이 없습니다.' : '아직 남긴 기록이 없습니다.\n오늘의 첫 게임부터 차근차근 적어보세요.'));
    for (const record of filtered.slice(0, limit)) {
      const article = node('article', 'record journal-record');
      const top = node('div', 'record-top'), avg = node('strong'); avg.append(node('small', '', '평균'), document.createTextNode(format(data.average(record.scores)) + '점'));
      const time = node('time', '', record.date.replaceAll('-', '.')); time.dateTime = record.date; top.append(avg, time); article.append(top);
      const chips = node('div', 'journal-game-chips');
      record.scores.forEach((score, i) => { const chip = node('span'); chip.append(node('small', '', `${i + 1}게임`), node('b', '', `${score}`)); chips.append(chip); }); article.append(chips);
      article.append(node('span', 'tag', record.focus));
      if (record.location || record.ball) article.append(node('p', 'journal-record-meta', [record.location, record.ball].filter(Boolean).join(' · ')));
      note(article, '연습 메모', record.memo);
      if (record.good || record.improve || record.nextGoal) {
        const details = node('details'); details.append(node('summary', '', '회고와 다음 목표 보기'));
        note(details, '잘된 점', record.good); note(details, '개선할 점', record.improve); note(details, '다음 연습 목표', record.nextGoal); article.append(details);
      }
      const actions = node('div', 'journal-record-actions');
      const edit = node('button', '', '수정'); edit.type = 'button'; edit.setAttribute('aria-label', `${record.date} 연습 기록 수정`);
      edit.addEventListener('click', () => {
        editingId = record.id; fields.playDate.value = record.date;
        for (const id of ['location', 'ball', 'memo', 'good', 'improve', 'nextGoal']) fields[id].value = record[id];
        if (![...fields.focus.options].some(option => option.value === record.focus)) fields.focus.add(new Option(record.focus, record.focus));
        fields.focus.value = record.focus; drawScores(record.scores); editingState(); storeDraft(); message('기록을 불러왔습니다. 내용을 바꾼 뒤 수정 내용 저장을 눌러주세요.');
        form.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' }); fields.playDate.focus({ preventScroll: true });
      });
      const remove = node('button', '', '삭제'); remove.type = 'button'; remove.setAttribute('aria-label', `${record.date} 연습 기록 삭제`);
      remove.addEventListener('click', () => {
        const index = records.findIndex(r => r.id === record.id);
        try { commit(records.filter(r => r.id !== record.id)); }
        catch (error) { return message(error.message, true, '#recordMessage'); }
        deleted = { record, index }; $('#undoDelete').hidden = false;
        if (editingId === record.id) resetForm();
        message('기록을 삭제했습니다. 되돌리기로 복구할 수 있어요.', false, '#recordMessage'); render();
      });
      actions.append(edit, remove); article.append(actions); list.append(article);
    }
    $('#moreRecords').hidden = filtered.length <= limit;
  }
  $('#addGame').addEventListener('click', () => { const values = scoreInputs().map(i => i.value); if (values.length >= 12) return; drawScores([...values, '']); storeDraft(); scoreInputs().at(-1).focus(); });
  form.addEventListener('input', storeDraft); form.addEventListener('change', storeDraft);
  form.addEventListener('submit', event => {
    event.preventDefault(); if (!form.reportValidity()) return;
    let record;
    try {
      record = data.normalize({ id: editingId || (window.crypto?.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`), date: fields.playDate.value, scores: scoreInputs().map(i => Number(i.value)), focus: fields.focus.value, ...Object.fromEntries(['location', 'ball', 'memo', 'good', 'improve', 'nextGoal'].map(id => [id, fields[id].value.trim()])) });
      commit(editingId ? records.map(r => r.id === editingId ? record : r) : [record, ...records]);
    } catch (error) { return message(error.message, true); }
    const wasEditing = !!editingId; resetForm(); limit = 10; render(); message(wasEditing ? '연습 기록을 수정했습니다.' : '연습 기록을 저장했습니다. 다음 연습도 응원할게요.');
  });
  $('#cancelEdit').addEventListener('click', () => { resetForm(); message('수정을 취소했습니다. 저장한 기록은 그대로입니다.'); });
  $('#undoDelete').addEventListener('click', () => {
    if (!deleted) return;
    if (records.some(record => record.id === deleted.record.id)) {
      deleted = null; $('#undoDelete').hidden = true;
      return message('해당 기록은 이미 복구되어 있습니다.', false, '#recordMessage');
    }
    const next = [...records]; next.splice(Math.min(deleted.index, next.length), 0, deleted.record);
    try { commit(next); } catch (error) { return message(error.message, true, '#recordMessage'); }
    deleted = null; $('#undoDelete').hidden = true; render(); message('삭제한 기록을 복구했습니다.', false, '#recordMessage');
  });
  for (const id of ['recordSearch', 'focusFilter', 'recordSort']) $( '#' + id).addEventListener(id === 'recordSearch' ? 'input' : 'change', () => { limit = 10; render(); });
  $('#moreRecords').addEventListener('click', () => { limit += 10; render(); });
  $('#exportRecords').addEventListener('click', () => {
    const content = readError ? originalValue || '[]' : JSON.stringify({ app: 'PIN LAB', version: 2, exportedAt: new Date().toISOString(), records }, null, 2);
    const url = URL.createObjectURL(new Blob([content], { type: 'application/json;charset=utf-8' }));
    const link = node('a'); link.href = url; link.download = `pin-lab-practice-${today()}.json`; document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    message('백업 파일을 다운로드했습니다.', false, '#recordMessage');
  });
  $('#importRecords').addEventListener('click', () => $('#importFile').click());
  $('#importFile').addEventListener('change', async event => {
    const file = event.target.files[0]; if (!file) return;
    try {
      if (file.size > 2 * 1024 * 1024) throw Error('백업 파일은 2MB 이하로 선택해 주세요.');
      const incoming = data.readBackup(JSON.parse(await file.text()));
      const merged = data.merge(records, incoming); commit(merged.records); limit = 10; render();
      message(`${merged.added}개의 연습 기록을 추가했습니다. 기존 기록과 중복된 항목은 유지했습니다.`, false, '#recordMessage');
    } catch (error) { message(error instanceof SyntaxError ? 'JSON 백업 파일을 읽지 못했습니다.' : error.message, true, '#recordMessage'); }
    finally { event.target.value = ''; }
  });
  try {
    originalValue = localStorage.getItem(KEY);
    const raw = originalValue ? JSON.parse(originalValue) : [];
    if (!Array.isArray(raw)) throw Error();
    records = raw.map(data.normalize);
  } catch { readError = true; message('기존 기록을 불러오지 못했습니다. 기록 백업으로 원본을 보관해 주세요.', true); }
  let savedDraft = null;
  try { savedDraft = JSON.parse(localStorage.getItem(DRAFT_KEY)); } catch {}
  resetForm();
  if (savedDraft && savedDraft.fields && Array.isArray(savedDraft.scores) && savedDraft.scores.length > 0 && savedDraft.scores.length <= 12) {
    editingId = records.some(r => r.id === savedDraft.editingId) ? savedDraft.editingId : null;
    for (const [id, element] of Object.entries(fields)) {
      const value = savedDraft.fields[id];
      if (typeof value !== 'string') continue;
      if (id === 'playDate') { if (data.validDate(value)) element.value = value; }
      else if (id === 'focus') { if ([...element.options].some(o => o.value === value)) element.value = value; }
      else element.value = value.slice(0, element.maxLength);
    }
    drawScores(savedDraft.scores.map(value => String(value).slice(0, 4)));
    editingState(); storeDraft(); $('#draftState').textContent = '이전에 작성하던 내용을 불러왔습니다.';
  }
  render();
})();
