const LAB_KEY = "apCspEncodingLabV3";
const QUESTION_IDS = [
  "text-1", "text-2", "text-3",
  "digitization-1",
  "image-1", "image-2", "image-3",
  "sound-1", "sound-2", "sound-3"
];

function addCourseNavigation() {
  const navigation = document.querySelector(".site-nav");
  if (!navigation || navigation.querySelector("[data-course-home]")) return;
  const courseHome = document.createElement("a");
  courseHome.href = "../../index.html";
  courseHome.textContent = "Course Home";
  courseHome.dataset.courseHome = "true";
  navigation.prepend(courseHome);
}

function emptyState() {
  return { studentName: "", questions: {} };
}

function readLabState() {
  try {
    const saved = JSON.parse(CSPProgress.storage.getItem(LAB_KEY));
    return saved && typeof saved === "object" ? saved : emptyState();
  } catch {
    return emptyState();
  }
}

function writeLabState(state) {
  try {
    CSPProgress.storage.setItem(LAB_KEY, JSON.stringify(state));
  } catch {
    // The lab still works on the current page if storage is unavailable.
  }
}

function getScore(state = readLabState()) {
  return QUESTION_IDS.reduce((score, id) => {
    return score + (state.questions[id]?.correct ? 10 : 0);
  }, 0);
}

function updateSharedUI() {
  const state = readLabState();
  const score = getScore(state);
  document.querySelectorAll("[data-score]").forEach((element) => {
    element.textContent = `${score} / 100`;
  });
  document.querySelectorAll("[data-student-name]").forEach((element) => {
    element.textContent = state.studentName || "Student";
  });
}

function requireStudentName() {
  if (document.body.dataset.requiresName !== "true") return true;
  const state = readLabState();
  if (state.studentName) return true;
  window.location.replace("index.html");
  return false;
}

function setupHome() {
  const form = document.querySelector("#nameForm");
  const input = document.querySelector("#studentName");
  const message = document.querySelector("#nameMessage");
  if (!form || !input || !message) return;

  const state = readLabState();
  input.value = state.studentName || "";

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = input.value.trim();
    if (!name) {
      message.textContent = "Please enter your name before starting.";
      input.focus();
      return;
    }
    state.studentName = name;
    writeLabState(state);
    window.location.href = "text.html";
  });

  document.querySelectorAll("[data-needs-name]").forEach((link) => {
    link.addEventListener("click", (event) => {
      const currentName = input.value.trim() || readLabState().studentName;
      if (!currentName) {
        event.preventDefault();
        message.textContent = "Enter your name first, then choose a section.";
        input.focus();
        return;
      }
      const currentState = readLabState();
      currentState.studentName = currentName;
      writeLabState(currentState);
    });
  });
}

function normalizeAnswer(value, mode) {
  const trimmed = String(value ?? "").trim();
  if (mode === "number") return trimmed.replace(/[,\s]/g, "");
  if (mode === "upper") return trimmed.toUpperCase();
  if (mode === "binary-rows") return trimmed.replace(/\s+/g, " ");
  return trimmed;
}

function getQuestionResponse(form) {
  const checked = form.querySelector('input[type="radio"]:checked');
  if (checked) return checked.value;
  return form.elements.answer?.value ?? "";
}

function disableQuestion(form) {
  form.querySelectorAll("input, button[type='submit']").forEach((control) => {
    control.disabled = true;
  });
}

function renderQuestionState(form, questionState) {
  if (!questionState) return;
  const feedback = form.querySelector(".question-feedback");
  if (questionState.correct) {
    form.classList.add("correct");
    feedback.textContent = `Correct — 10 points earned on attempt ${questionState.attempts}.`;
    disableQuestion(form);
  } else if (questionState.attempts >= 2) {
    form.classList.add("incorrect");
    feedback.textContent = `Two attempts used. Correct answer: ${form.dataset.answer}.`;
    disableQuestion(form);
  } else if (questionState.attempts === 1) {
    form.classList.add("incorrect");
    feedback.textContent = "Not yet. You have one attempt remaining.";
  }
}

function setupQuestions() {
  document.querySelectorAll(".question-card[data-question-id]").forEach((form) => {
    const id = form.dataset.questionId;
    renderQuestionState(form, readLabState().questions[id]);

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const state = readLabState();
      const existing = state.questions[id] || { attempts: 0, correct: false };
      if (existing.correct || existing.attempts >= 2) return;

      const rawResponse = getQuestionResponse(form);
      const feedback = form.querySelector(".question-feedback");
      if (!String(rawResponse).trim()) {
        feedback.textContent = "Choose or enter an answer first.";
        return;
      }

      const mode = form.dataset.normalize || "";
      const expectedAnswers = form.dataset.answer
        .split("|")
        .map((answer) => normalizeAnswer(answer, mode));
      const response = normalizeAnswer(rawResponse, mode);
      const isCorrect = expectedAnswers.includes(response);

      existing.attempts += 1;
      existing.correct = isCorrect;
      state.questions[id] = existing;
      writeLabState(state);
      const answered=Object.values(state.questions).filter(q=>q.correct||q.attempts>=2).length;
      CSPProgress.report("assessment",{points:getScore(state),max_points:100,answered,total:10,completed:answered===10});

      form.classList.remove("correct", "incorrect");
      renderQuestionState(form, existing);
      updateSharedUI();
    });
  });
}

function renderAscii(message) {
  const output = document.querySelector("#asciiOutput");
  if (!output) return;
  output.innerHTML = "";
  const characters = [...message].filter((character) => character.charCodeAt(0) <= 127);
  if (!characters.length) {
    output.innerHTML = "<p>Type an ASCII message to see its codes.</p>";
    return;
  }
  characters.forEach((character) => {
    const code = character.charCodeAt(0);
    const token = document.createElement("div");
    token.className = "ascii-token";
    const visibleCharacter = character === " " ? "␠" : character;
    const characterLabel = document.createElement("strong");
    const decimalLabel = document.createElement("span");
    const binaryLabel = document.createElement("code");
    characterLabel.textContent = visibleCharacter;
    decimalLabel.textContent = `decimal ${code}`;
    binaryLabel.textContent = code.toString(2).padStart(8, "0");
    token.append(characterLabel, decimalLabel, binaryLabel);
    output.append(token);
  });
}

function setupTextLab() {
  const asciiInput = document.querySelector("#asciiInput");
  const binaryInput = document.querySelector("#binaryTextInput");
  const decodeButton = document.querySelector("#decodeTextButton");
  const decodedOutput = document.querySelector("#decodedText");
  if (asciiInput) {
    renderAscii(asciiInput.value);
    asciiInput.addEventListener("input", () => renderAscii(asciiInput.value));
  }

  function decodeText() {
    if (!binaryInput || !decodedOutput) return;
    const groups = binaryInput.value.trim().split(/\s+/).filter(Boolean);
    const valid = groups.length && groups.every((group) => /^[01]{8}$/.test(group));
    if (!valid) {
      decodedOutput.textContent = "Use complete 8-bit groups, such as 01000001.";
      return;
    }
    decodedOutput.textContent = groups
      .map((group) => String.fromCharCode(Number.parseInt(group, 2)))
      .join("");
  }

  decodeButton?.addEventListener("click", decodeText);
}

function setupAsciiTable() {
  const tableBody = document.querySelector("#asciiTableBody");
  const searchInput = document.querySelector("#asciiSearch");
  const status = document.querySelector("#asciiTableStatus");
  if (!tableBody || !searchInput || !status) return;

  const controlCodes = [
    ["NUL", "Null"], ["SOH", "Start of Heading"], ["STX", "Start of Text"],
    ["ETX", "End of Text"], ["EOT", "End of Transmission"], ["ENQ", "Enquiry"],
    ["ACK", "Acknowledge"], ["BEL", "Bell"], ["BS", "Backspace"],
    ["HT", "Horizontal Tab"], ["LF", "Line Feed (newline)"], ["VT", "Vertical Tab"],
    ["FF", "Form Feed"], ["CR", "Carriage Return"], ["SO", "Shift Out"],
    ["SI", "Shift In"], ["DLE", "Data Link Escape"], ["DC1", "Device Control 1"],
    ["DC2", "Device Control 2"], ["DC3", "Device Control 3"], ["DC4", "Device Control 4"],
    ["NAK", "Negative Acknowledge"], ["SYN", "Synchronous Idle"],
    ["ETB", "End of Transmission Block"], ["CAN", "Cancel"], ["EM", "End of Medium"],
    ["SUB", "Substitute"], ["ESC", "Escape"], ["FS", "File Separator"],
    ["GS", "Group Separator"], ["RS", "Record Separator"], ["US", "Unit Separator"]
  ];

  const entries = Array.from({ length: 128 }, (_, decimal) => {
    const binary = decimal.toString(2).padStart(8, "0");
    if (decimal < 32) {
      return {
        decimal,
        binary,
        character: controlCodes[decimal][0],
        description: `${controlCodes[decimal][1]} control code`
      };
    }
    if (decimal === 32) {
      return { decimal, binary, character: "SP", description: "Space" };
    }
    if (decimal === 127) {
      return { decimal, binary, character: "DEL", description: "Delete control code" };
    }

    const character = String.fromCharCode(decimal);
    let description = "Printable punctuation or symbol";
    if (decimal >= 48 && decimal <= 57) description = "Decimal digit";
    if (decimal >= 65 && decimal <= 90) description = "Uppercase letter";
    if (decimal >= 97 && decimal <= 122) description = "Lowercase letter";
    return { decimal, binary, character, description };
  });

  function renderTable() {
    const rawQuery = searchInput.value.trim();
    const query = rawQuery.toLowerCase();
    const isSingleCharacter = rawQuery.length === 1 && !/^\d$/.test(rawQuery);
    const filtered = entries.filter((entry) => {
      if (!query) return true;
      if (isSingleCharacter) return entry.character === rawQuery;
      return [
        String(entry.decimal),
        entry.binary,
        entry.character,
        entry.description
      ].some((value) => value.toLowerCase().includes(query));
    });

    tableBody.innerHTML = "";
    filtered.forEach((entry) => {
      const row = document.createElement("tr");
      [entry.decimal, entry.binary, entry.character, entry.description].forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.append(cell);
      });
      tableBody.append(row);
    });

    status.textContent = query
      ? `Showing ${filtered.length} matching ASCII code${filtered.length === 1 ? "" : "s"}.`
      : "Showing all 128 ASCII codes.";
  }

  searchInput.addEventListener("input", renderTable);
  renderTable();
}

function setupClockComparison() {
  const hourHand = document.querySelector("#hourHand");
  const minuteHand = document.querySelector("#minuteHand");
  const secondHand = document.querySelector("#secondHand");
  const digitalTime = document.querySelector("#digitalClockTime");
  if (!hourHand || !minuteHand || !secondHand || !digitalTime) return;

  let lastDisplayedSecond = -1;

  function updateClock() {
    const now = new Date();
    const milliseconds = now.getMilliseconds();
    const seconds = now.getSeconds() + milliseconds / 1000;
    const minutes = now.getMinutes() + seconds / 60;
    const hours = (now.getHours() % 12) + minutes / 60;

    hourHand.style.transform = `rotate(${hours * 30}deg)`;
    minuteHand.style.transform = `rotate(${minutes * 6}deg)`;
    secondHand.style.transform = `rotate(${seconds * 6}deg)`;

    if (now.getSeconds() !== lastDisplayedSecond) {
      lastDisplayedSecond = now.getSeconds();
      digitalTime.textContent = [
        now.getHours(),
        now.getMinutes(),
        now.getSeconds()
      ].map((value) => String(value).padStart(2, "0")).join(":");
    }
  }

  updateClock();
  window.setInterval(updateClock, 50);
}

function setupClassificationPractice() {
  document.querySelectorAll(".classification-card").forEach((card) => {
    const output = card.querySelector("output");
    const buttons = card.querySelectorAll("button[data-choice]");
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const choice = button.dataset.choice;
        const isCorrect = choice === card.dataset.correct;
        card.classList.toggle("correct", isCorrect);
        card.classList.toggle("incorrect", !isCorrect);
        buttons.forEach((option) => {
          option.setAttribute("aria-pressed", option === button ? "true" : "false");
        });
        output.textContent = isCorrect
          ? `Correct — this is ${choice} data.`
          : `Try again. Look for whether the values are continuous or discrete.`;
      });
    });
  });
}

function drawColorSmile(context, size) {
  context.clearRect(0, 0, size, size);
  context.fillStyle = "#f6f8fc";
  context.fillRect(0, 0, size, size);
  context.fillStyle = "#f2bc36";
  context.strokeStyle = "#172033";
  context.lineWidth = size * 0.035;
  context.beginPath();
  context.arc(size / 2, size / 2, size * 0.38, 0, Math.PI * 2);
  context.fill();
  context.stroke();

  context.fillStyle = "#172033";
  context.beginPath();
  context.arc(size * 0.38, size * 0.42, size * 0.04, 0, Math.PI * 2);
  context.arc(size * 0.62, size * 0.42, size * 0.04, 0, Math.PI * 2);
  context.fill();

  context.lineWidth = size * 0.045;
  context.lineCap = "round";
  context.beginPath();
  context.arc(size / 2, size * 0.52, size * 0.2, 0.15 * Math.PI, 0.85 * Math.PI);
  context.stroke();
}

function setupImageSampling() {
  const smile100 = document.querySelector("#smile100");
  const smile16 = document.querySelector("#smile16");
  if (!smile100 || !smile16) return;

  const master = document.createElement("canvas");
  master.width = 1000;
  master.height = 1000;
  drawColorSmile(master.getContext("2d"), 1000);

  [smile100, smile16].forEach((canvas) => {
    const context = canvas.getContext("2d");
    context.imageSmoothingEnabled = true;
    context.drawImage(master, 0, 0, canvas.width, canvas.height);
  });
}

function setupColorBits() {
  const container = document.querySelector("#colorBits");
  const swatch = document.querySelector("#colorSwatch");
  const binaryOutput = document.querySelector("#colorBinary");
  const valuesOutput = document.querySelector("#colorValues");
  const redSwatch = document.querySelector("#redSwatch");
  const greenSwatch = document.querySelector("#greenSwatch");
  const blueSwatch = document.querySelector("#blueSwatch");
  const redBits = document.querySelector("#redBits");
  const greenBits = document.querySelector("#greenBits");
  const blueBits = document.querySelector("#blueBits");
  const redValue = document.querySelector("#redValue");
  const greenValue = document.querySelector("#greenValue");
  const blueValue = document.querySelector("#blueValue");
  if (!container || !swatch || !binaryOutput || !valuesOutput) return;

  const buttons = [...container.querySelectorAll("button")];

  function update() {
    const bits = buttons.map((button) => button.firstChild.nodeValue.trim());
    buttons.forEach((button, index) => {
      button.setAttribute("aria-pressed", bits[index] === "1" ? "true" : "false");
    });
    const redCode = Number.parseInt(bits.slice(0, 3).join(""), 2);
    const greenCode = Number.parseInt(bits.slice(3, 6).join(""), 2);
    const blueCode = Number.parseInt(bits.slice(6, 8).join(""), 2);
    const red = redCode * 255 / 7;
    const green = greenCode * 255 / 7;
    const blue = blueCode * 255 / 3;
    const rgb = [red, green, blue].map(Math.round);
    swatch.style.backgroundColor = `rgb(${rgb.join(",")})`;
    binaryOutput.textContent = bits.join("");
    valuesOutput.textContent = `R ${rgb[0]} · G ${rgb[1]} · B ${rgb[2]}`;
    if (redSwatch) redSwatch.style.backgroundColor = `rgb(${rgb[0]}, 0, 0)`;
    if (greenSwatch) greenSwatch.style.backgroundColor = `rgb(0, ${rgb[1]}, 0)`;
    if (blueSwatch) blueSwatch.style.backgroundColor = `rgb(0, 0, ${rgb[2]})`;
    if (redBits) redBits.textContent = bits.slice(0, 3).join("");
    if (greenBits) greenBits.textContent = bits.slice(3, 6).join("");
    if (blueBits) blueBits.textContent = bits.slice(6, 8).join("");
    if (redValue) redValue.textContent = `${redCode} of 7 → ${rgb[0]}`;
    if (greenValue) greenValue.textContent = `${greenCode} of 7 → ${rgb[1]}`;
    if (blueValue) blueValue.textContent = `${blueCode} of 3 → ${rgb[2]}`;
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const bit = button.firstChild.nodeValue.trim();
      button.firstChild.nodeValue = bit === "1" ? "0" : "1";
      update();
    });
  });
  update();
}

function drawBinarySmile(context, size) {
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, size, size);
  context.fillStyle = "#172033";
  context.beginPath();
  context.arc(size / 2, size / 2, size * 0.39, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "#ffffff";
  context.beginPath();
  context.arc(size * 0.38, size * 0.42, size * 0.055, 0, Math.PI * 2);
  context.arc(size * 0.62, size * 0.42, size * 0.055, 0, Math.PI * 2);
  context.fill();

  context.strokeStyle = "#ffffff";
  context.lineWidth = size * 0.07;
  context.lineCap = "round";
  context.beginPath();
  context.arc(size / 2, size * 0.51, size * 0.2, 0.16 * Math.PI, 0.84 * Math.PI);
  context.stroke();
}

function setupImageQuantization() {
  const sourceCanvas = document.querySelector("#coverageSmile");
  const resultCanvas = document.querySelector("#quantizedSmile");
  const applyButton = document.querySelector("#applyQuantizationButton");
  const reading = document.querySelector("#coverageReading");
  if (!sourceCanvas || !resultCanvas || !applyButton || !reading) return;

  const gridSize = 16;
  const masterSize = 640;
  const master = document.createElement("canvas");
  master.width = masterSize;
  master.height = masterSize;
  const masterContext = master.getContext("2d", { willReadFrequently: true });
  drawBinarySmile(masterContext, masterSize);

  const cellSize = masterSize / gridSize;
  const coverages = [];
  for (let row = 0; row < gridSize; row += 1) {
    for (let column = 0; column < gridSize; column += 1) {
      const pixels = masterContext.getImageData(
        column * cellSize,
        row * cellSize,
        cellSize,
        cellSize
      ).data;
      let darkPixels = 0;
      for (let index = 0; index < pixels.length; index += 4) {
        if (pixels[index] < 128) darkPixels += 1;
      }
      coverages.push(darkPixels / (pixels.length / 4));
    }
  }

  let selectedCell = null;

  function drawSource() {
    const context = sourceCanvas.getContext("2d");
    context.clearRect(0, 0, sourceCanvas.width, sourceCanvas.height);
    context.drawImage(master, 0, 0, sourceCanvas.width, sourceCanvas.height);
    const displayCell = sourceCanvas.width / gridSize;
    context.strokeStyle = "rgba(49, 89, 217, 0.5)";
    context.lineWidth = 1;
    for (let index = 0; index <= gridSize; index += 1) {
      const position = index * displayCell;
      context.beginPath();
      context.moveTo(position, 0);
      context.lineTo(position, sourceCanvas.height);
      context.stroke();
      context.beginPath();
      context.moveTo(0, position);
      context.lineTo(sourceCanvas.width, position);
      context.stroke();
    }
    if (selectedCell !== null) {
      const row = Math.floor(selectedCell / gridSize);
      const column = selectedCell % gridSize;
      context.strokeStyle = "#e6a31a";
      context.lineWidth = 4;
      context.strokeRect(
        column * displayCell + 2,
        row * displayCell + 2,
        displayCell - 4,
        displayCell - 4
      );
    }
  }

  function drawPlaceholder() {
    const context = resultCanvas.getContext("2d");
    context.fillStyle = "#eef1f6";
    context.fillRect(0, 0, gridSize, gridSize);
  }

  function applyRule() {
    const context = resultCanvas.getContext("2d");
    coverages.forEach((coverage, index) => {
      const row = Math.floor(index / gridSize);
      const column = index % gridSize;
      context.fillStyle = coverage > 0.5 ? "#172033" : "#ffffff";
      context.fillRect(column, row, 1, 1);
    });
    applyButton.textContent = "Rule applied: more than half = 1";
  }

  sourceCanvas.addEventListener("click", (event) => {
    const bounds = sourceCanvas.getBoundingClientRect();
    const column = Math.min(
      gridSize - 1,
      Math.floor(((event.clientX - bounds.left) / bounds.width) * gridSize)
    );
    const row = Math.min(
      gridSize - 1,
      Math.floor(((event.clientY - bounds.top) / bounds.height) * gridSize)
    );
    selectedCell = row * gridSize + column;
    const coverage = coverages[selectedCell];
    const bit = coverage > 0.5 ? 1 : 0;
    reading.innerHTML = "";
    const label = document.createElement("span");
    const result = document.createElement("strong");
    const detail = document.createElement("small");
    label.textContent = `Row ${row + 1}, column ${column + 1}`;
    result.textContent = `${(coverage * 100).toFixed(1)}% covered → ${bit}`;
    detail.textContent = bit === 1
      ? "More than half is covered, so record 1."
      : "Half or less is covered, so record 0.";
    reading.append(label, result, detail);
    drawSource();
  });

  applyButton.addEventListener("click", applyRule);
  drawSource();
  drawPlaceholder();
}

function setupBinaryImageExamples() {
  document.querySelectorAll("[data-pattern]").forEach((container) => {
    const grid = container.matches(".challenge-binary-grid")
      ? container
      : container.querySelector(".mini-binary-grid");
    if (!grid) return;
    const pattern = container.dataset.pattern.replace(/\s/g, "");
    grid.innerHTML = "";
    pattern.split("").forEach((bit) => {
      const pixel = document.createElement("i");
      pixel.className = bit === "1" ? "on" : "";
      pixel.setAttribute("aria-hidden", "true");
      grid.append(pixel);
    });
  });
}

function numberValue(selector) {
  return Math.max(0, Number(document.querySelector(selector)?.value || 0));
}

function setupImageCalculator() {
  const inputs = ["#imageWidth", "#imageHeight", "#imageDepth"]
    .map((selector) => document.querySelector(selector))
    .filter(Boolean);
  const output = document.querySelector("#imageSizeOutput");
  if (!inputs.length || !output) return;

  function update() {
    const bits = numberValue("#imageWidth") * numberValue("#imageHeight") * numberValue("#imageDepth");
    output.textContent = `${bits.toLocaleString()} bits = ${(bits / 8).toLocaleString()} bytes`;
  }
  inputs.forEach((input) => input.addEventListener("input", update));
  update();
}

function setupSoundGraph() {
  const canvas = document.querySelector("#soundCanvas");
  const samplesInput = document.querySelector("#soundSamples");
  const bitsInput = document.querySelector("#soundBits");
  const samplesValue = document.querySelector("#soundSamplesValue");
  const bitsValue = document.querySelector("#soundBitsValue");
  const sampleValues = document.querySelector("#soundSampleValues");
  if (!canvas || !samplesInput || !bitsInput || !samplesValue || !bitsValue) return;

  const context = canvas.getContext("2d");

  function waveAt(t) {
    return 0.58 * Math.sin(t * Math.PI * 4) + 0.17 * Math.sin(t * Math.PI * 9);
  }

  function draw() {
    const width = canvas.width;
    const height = canvas.height;
    const pad = 48;
    const plotWidth = width - pad * 2;
    const plotHeight = height - pad * 2;
    const count = Number(samplesInput.value);
    const bitDepth = Number(bitsInput.value);
    const levels = 2 ** bitDepth;

    samplesValue.textContent = `${count} samples`;
    bitsValue.textContent = `${bitDepth} bits = ${levels} levels`;
    context.clearRect(0, 0, width, height);

    context.strokeStyle = "#e2e7ef";
    context.lineWidth = 1;
    for (let level = 0; level < levels; level += 1) {
      const y = pad + (level / (levels - 1)) * plotHeight;
      context.beginPath();
      context.moveTo(pad, y);
      context.lineTo(width - pad, y);
      context.stroke();
    }

    context.strokeStyle = "#3159d9";
    context.lineWidth = 4;
    context.beginPath();
    for (let x = 0; x <= plotWidth; x += 2) {
      const t = x / plotWidth;
      const y = pad + plotHeight / 2 - waveAt(t) * plotHeight * 0.46;
      if (x === 0) context.moveTo(pad + x, y);
      else context.lineTo(pad + x, y);
    }
    context.stroke();

    const points = [];
    for (let index = 0; index < count; index += 1) {
      const t = index / (count - 1);
      const analog = waveAt(t);
      const normalized = (1 - analog) / 2;
      const quantizedLevel = Math.round(normalized * (levels - 1));
      points.push({
        x: pad + t * plotWidth,
        y: pad + (quantizedLevel / (levels - 1)) * plotHeight,
        level: quantizedLevel
      });
    }

    context.strokeStyle = "#e6a31a";
    context.lineWidth = 3;
    context.beginPath();
    points.forEach((point, index) => {
      if (index === 0) context.moveTo(point.x, point.y);
      else {
        context.lineTo(point.x, points[index - 1].y);
        context.lineTo(point.x, point.y);
      }
    });
    context.stroke();

    points.forEach((point) => {
      context.fillStyle = "#1f3b96";
      context.beginPath();
      context.arc(point.x, point.y, 5, 0, Math.PI * 2);
      context.fill();
    });

    context.fillStyle = "#657188";
    context.font = "700 17px system-ui, sans-serif";
    context.fillText("amplitude", 12, 28);
    context.fillText("time →", width - 105, height - 13);

    if (sampleValues) {
      sampleValues.innerHTML = "";
      points.forEach((point, index) => {
        const card = document.createElement("div");
        const label = document.createElement("span");
        const decimal = document.createElement("strong");
        const binary = document.createElement("code");
        label.textContent = `Sample ${index + 1}`;
        decimal.textContent = `Level ${point.level}`;
        binary.textContent = point.level.toString(2).padStart(bitDepth, "0");
        card.append(label, decimal, binary);
        sampleValues.append(card);
      });
    }
  }

  samplesInput.addEventListener("input", draw);
  bitsInput.addEventListener("input", draw);
  draw();
}

function setupSoundCalculator() {
  const inputs = ["#soundRate", "#soundDepth", "#soundDuration"]
    .map((selector) => document.querySelector(selector))
    .filter(Boolean);
  const output = document.querySelector("#soundSizeOutput");
  if (!inputs.length || !output) return;

  function update() {
    const bits = numberValue("#soundRate") * numberValue("#soundDepth") * numberValue("#soundDuration");
    output.textContent = `${bits.toLocaleString()} bits = ${(bits / 8).toLocaleString()} bytes`;
  }
  inputs.forEach((input) => input.addEventListener("input", update));
  update();
}

function setupResults() {
  const names = document.querySelectorAll("[data-result-name]");
  const score = document.querySelector("[data-result-score]");
  const note = document.querySelector("#resultNote");
  const restart = document.querySelector("#restartLab");
  if (!names.length || !score) return;

  const state = readLabState();
  const total = getScore(state);
  const completed = QUESTION_IDS.filter((id) => {
    const question = state.questions[id];
    return question?.correct || question?.attempts >= 2;
  }).length;

  names.forEach((name) => {
    name.textContent = state.studentName;
  });
  score.textContent = `${total} / 100`;
  if (note) {
    note.textContent = completed === QUESTION_IDS.length
      ? "All ten challenges have been completed."
      : `${completed} of 10 challenges completed. You can revisit a section to finish.`;
  }

  restart?.addEventListener("click", () => {
    try {
      CSPProgress.newAttempt("assessment");CSPProgress.storage.removeItem(LAB_KEY);
    } catch {
      // Continue to the home page even if storage cannot be cleared.
    }
    window.location.href = "index.html";
  });
}

function initializeLab() {
  addCourseNavigation();
  if (!requireStudentName()) return;
  setupHome();
  setupQuestions();
  setupTextLab();
  setupAsciiTable();
  setupClockComparison();
  setupClassificationPractice();
  setupImageSampling();
  setupColorBits();
  setupImageQuantization();
  setupBinaryImageExamples();
  setupImageCalculator();
  setupSoundGraph();
  setupSoundCalculator();
  setupResults();
  updateSharedUI();
}

initializeLab();
