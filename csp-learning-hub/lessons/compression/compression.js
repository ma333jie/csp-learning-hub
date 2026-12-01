function runLengthEncode(value) {
  if (!value) return "";
  let result = ""; let runCharacter = value[0]; let runLength = 1;
  for (let index = 1; index <= value.length; index += 1) {
    if (value[index] === runCharacter) runLength += 1;
    else { result += `${runLength}${runCharacter}`; runCharacter = value[index]; runLength = 1; }
  }
  return result;
}

function setupRleLab() {
  const input = document.querySelector("#rleInput"); const button = document.querySelector("#compressButton");
  const original = document.querySelector("#originalValue"); const compressed = document.querySelector("#compressedValue"); const result = document.querySelector("#compressionResult");
  if (!input || !button || !original || !compressed || !result) return;
  function update() {
    const value = input.value; const encoded = runLengthEncode(value);
    original.textContent = value || "—"; compressed.textContent = encoded || "—";
    if (!value) result.textContent = "Enter repeated characters to test the method.";
    else if (encoded.length < value.length) result.textContent = `${value.length} symbols → ${encoded.length} symbols · ${value.length - encoded.length} fewer`;
    else result.textContent = `${value.length} symbols → ${encoded.length} symbols · RLE is not efficient for this pattern`;
  }
  button.addEventListener("click", update); input.addEventListener("input", update); update();
}

function displayCharacter(character) { return character === " " ? "space" : character; }

function buildHuffmanCodes(value) {
  const frequencies = new Map();
  for (const character of value) frequencies.set(character, (frequencies.get(character) || 0) + 1);
  const nodes = [...frequencies.entries()].map(([character, frequency]) => ({ character, frequency, order: character }));
  if (!nodes.length) return { frequencies, codes: new Map() };
  let nextOrder = 0;
  while (nodes.length > 1) {
    nodes.sort((a, b) => a.frequency - b.frequency || a.order.localeCompare(b.order));
    const left = nodes.shift(); const right = nodes.shift();
    nodes.push({ frequency: left.frequency + right.frequency, left, right, order: `~${nextOrder++}` });
  }
  const codes = new Map();
  function visit(node, code) { if (node.character !== undefined) { codes.set(node.character, code || "0"); return; } visit(node.left, `${code}0`); visit(node.right, `${code}1`); }
  visit(nodes[0], "");
  return { frequencies, codes };
}

function setupHuffmanLab() {
  const input = document.querySelector("#huffmanInput"); const button = document.querySelector("#buildHuffmanButton"); const table = document.querySelector("#huffmanTable");
  if (!input || !button || !table) return;
  function update() {
    const value = input.value.toUpperCase(); const { frequencies, codes } = buildHuffmanCodes(value);
    const entries = [...frequencies.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    const symbols = entries.length; const fixedWidth = symbols > 1 ? Math.ceil(Math.log2(symbols)) : 1; const fixed = value.length * fixedWidth;
    const huffman = entries.reduce((total, [character, count]) => total + count * codes.get(character).length, 0);
    table.innerHTML = entries.map(([character, count]) => `<div class="huffman-row"><strong>${displayCharacter(character)}</strong><span>${count} time${count === 1 ? "" : "s"}</span><code>${codes.get(character)}</code></div>`).join("") || "<p>Enter a message to build a code table.</p>";
    document.querySelector("#fixedBits").textContent = value ? `${fixed} bits` : "—";
    document.querySelector("#fixedBitsNote").textContent = value ? `${symbols} symbols × ${fixedWidth} bits each` : "—";
    document.querySelector("#huffmanBits").textContent = value ? `${huffman} bits` : "—";
    document.querySelector("#huffmanBitsNote").textContent = value ? "Uses variable-length binary codes" : "—";
    document.querySelector("#huffmanSaving").textContent = value ? `${fixed - huffman} bits` : "—";
    const common = entries[0];
    document.querySelector("#huffmanTakeaway").textContent = common ? `“${displayCharacter(common[0])}” appears most often (${common[1]} times), so its code is ${codes.get(common[0]).length} bit${codes.get(common[0]).length === 1 ? "" : "s"} long.` : "Enter a message to see its Huffman codes.";
  }
  button.addEventListener("click", update); input.addEventListener("input", update); update();
}

function setupFormatPicker() {
  const feedback = document.querySelector("#formatFeedback");
  document.querySelectorAll("[data-format-choice]").forEach((button) => button.addEventListener("click", () => { const correct = button.dataset.formatChoice === "jpg"; feedback.textContent = correct ? "Correct. JPEG is commonly a strong choice for detailed photographs because it can reduce file size." : "Not this time. PNG is excellent for sharp graphics and transparency; the detailed photo is usually better as a JPEG."; feedback.style.color = correct ? "#198065" : "#b74444"; }));
}

const COMPRESSION_STATE_KEY = "apCspCompressionLessonV4";
const COMPRESSION_QUESTION_IDS = Array.from(document.querySelectorAll("[data-compression-question]"), (form) => form.dataset.compressionQuestion);
function compressionQuestionPoints(id) {
  const form = document.querySelector(`[data-compression-question="${id}"]`);
  return Number(form?.dataset.points || 10);
}
function emptyCompressionState() { return { studentName: "", questions: {} }; }
function readCompressionState() { try { const saved = JSON.parse(CSPProgress.storage.getItem(COMPRESSION_STATE_KEY)); return saved && typeof saved === "object" ? saved : emptyCompressionState(); } catch { return emptyCompressionState(); } }
function writeCompressionState(state) { try { CSPProgress.storage.setItem(COMPRESSION_STATE_KEY, JSON.stringify(state)); } catch { /* The page still works until refresh. */ } }
function compressionScore(state = readCompressionState()) { return COMPRESSION_QUESTION_IDS.reduce((total, id) => total + (state.questions[id]?.correct ? compressionQuestionPoints(id) : 0), 0); }
function compressionCompleted(state = readCompressionState()) { return COMPRESSION_QUESTION_IDS.filter((id) => { const question = state.questions[id]; return question?.correct || question?.attempts >= 2; }).length; }

function updateCompressionProgress() {
  const state = readCompressionState(); const score = compressionScore(state); const completed = compressionCompleted(state); const studentName = state.studentName || "Student";
  document.querySelector("#compressionHeaderScore").textContent = `${score} / 100`;
  document.querySelector("#compressionResultScore").textContent = `${score} / 100`;
  document.querySelectorAll("[data-compression-student]").forEach((element) => { element.textContent = studentName; });
  const questionCount = COMPRESSION_QUESTION_IDS.length;
  document.querySelector("#compressionAssessmentProgress").textContent = completed === questionCount ? `All ${questionCount} questions completed.` : `${completed} of ${questionCount} questions completed.`;
  document.querySelector("#compressionResultCard").hidden = completed !== questionCount;
}

function setupCompressionName() {
  const form = document.querySelector("#compressionNameForm"); const input = document.querySelector("#compressionStudentName"); const feedback = document.querySelector("#compressionNameFeedback"); if (!form || !input || !feedback) return;
  const state = readCompressionState(); input.value = state.studentName || ""; if (state.studentName) feedback.textContent = `Ready, ${state.studentName}.`;
  form.addEventListener("submit", (event) => { event.preventDefault(); const name = input.value.trim(); if (!name) { feedback.textContent = "Enter your name before beginning the assessment."; input.focus(); return; } const current = readCompressionState(); current.studentName = name; writeCompressionState(current); feedback.textContent = `Ready, ${name}.`; updateCompressionProgress(); });
}
function disableCompressionQuestion(form) { form.querySelectorAll("input, button[type='submit']").forEach((control) => { control.disabled = true; }); }
function renderCompressionQuestion(form, questionState) {
  if (!questionState) return; const feedback = form.querySelector(".compression-question-feedback"); form.classList.remove("correct", "incorrect");
  if (questionState.correct) { const points = Number(form.dataset.points || 10); form.classList.add("correct"); feedback.textContent = `Correct — ${points} points earned on attempt ${questionState.attempts}.`; disableCompressionQuestion(form); }
  else if (questionState.attempts >= 2) { form.classList.add("incorrect"); feedback.textContent = "Two attempts used. Review the lesson explanation above."; disableCompressionQuestion(form); }
  else { form.classList.add("incorrect"); feedback.textContent = "Not yet. You have one attempt remaining."; }
}
function setupCompressionAssessment() {
  const nameInput = document.querySelector("#compressionStudentName"); const nameFeedback = document.querySelector("#compressionNameFeedback");
  document.querySelectorAll("[data-compression-question]").forEach((form) => {
    const id = form.dataset.compressionQuestion; renderCompressionQuestion(form, readCompressionState().questions[id]);
    form.addEventListener("submit", (event) => { event.preventDefault(); const state = readCompressionState(); const feedback = form.querySelector(".compression-question-feedback");
      if (!state.studentName) { nameFeedback.textContent = "Enter and save your name before answering."; nameInput.focus(); return; }
      const existing = state.questions[id] || { attempts: 0, correct: false }; if (existing.correct || existing.attempts >= 2) return;
      const selected = form.querySelector('input[name="answer"]:checked'); if (!selected) { feedback.textContent = "Choose an answer first."; return; }
      existing.attempts += 1; existing.correct = selected.value === form.dataset.answer; state.questions[id] = existing; writeCompressionState(state); renderCompressionQuestion(form, existing); updateCompressionProgress(); CSPProgress.report("assessment",{points:compressionScore(state),max_points:100,answered:compressionCompleted(state),total:13,completed:compressionCompleted(state)===13});
    });
  });
  document.querySelector("#resetCompressionAssessment")?.addEventListener("click", () => { try { CSPProgress.newAttempt("assessment");CSPProgress.storage.removeItem(COMPRESSION_STATE_KEY); } catch { /* Reload either way. */ } window.location.reload(); });
}

setupRleLab();
setupHuffmanLab();
setupFormatPicker();
setupCompressionName();
setupCompressionAssessment();
updateCompressionProgress();
