const questions = [
  {
    id: 1,
    section: "ส่วนที่ 1: ความรู้สึกและอาการ",
    prompt: "ช่วงนี้คุณรู้สึกเศร้าหรือหดหู่บ่อยแค่ไหน?",
    type: "scale",
  },
  {
    id: 2,
    section: "ส่วนที่ 1: ความรู้สึกและอาการ",
    prompt: "คุณรู้สึกไม่ค่อยสนใจ หรือไม่อยากทำสิ่งที่เคยชอบหรือไม่?",
    type: "scale",
  },
  {
    id: 3,
    section: "ส่วนที่ 1: ความรู้สึกและอาการ",
    prompt: "คุณรู้สึกเหนื่อยง่าย หรือไม่มีแรงทำอะไรหรือเปล่า?",
    type: "scale",
  },
  {
    id: 4,
    section: "ส่วนที่ 1: ความรู้สึกและอาการ",
    prompt: "คุณมีปัญหาเรื่องการนอน (นอนไม่หลับ / นอนมากเกินไป) หรือไม่?",
    type: "scale",
  },
  {
    id: 5,
    section: "ส่วนที่ 1: ความรู้สึกและอาการ",
    prompt: "คุณรู้สึกว่าตัวเองไม่มีค่า หรือรู้สึกผิดกับตัวเองบ่อยไหม?",
    type: "scale",
  },
  {
    id: 6,
    section: "ส่วนที่ 1: ความรู้สึกและอาการ",
    prompt: "คุณมีสมาธิลดลง เช่น เรียนไม่เข้าใจ หรือวอกแวกง่ายหรือไม่?",
    type: "scale",
  },
  {
    id: 7,
    section: "ส่วนที่ 1: ความรู้สึกและอาการ",
    prompt: "คุณรู้สึกเคลื่อนไหวช้าลง หรือกระสับกระส่ายมากผิดปกติหรือไม่?",
    type: "scale",
  },
  {
    id: 8,
    section: "ส่วนที่ 1: ความรู้สึกและอาการ",
    prompt: "คุณรู้สึกเบื่อชีวิต หรือรู้สึกว่าทุกอย่างไม่มีความหมายหรือไม่?",
    type: "scale",
  },
  {
    id: 9,
    section: "ส่วนที่ 1: ความรู้สึกและอาการ",
    prompt: "คุณมีความอยากอาหารเปลี่ยนไป (กินน้อยลง / มากขึ้น) หรือไม่?",
    type: "scale",
  },
  {
    id: 10,
    section: "ส่วนที่ 1: ความรู้สึกและอาการ",
    prompt: "คุณรู้สึกโดดเดี่ยว หรือเหมือนไม่มีใครเข้าใจคุณหรือไม่?",
    type: "scale",
  },
  {
    id: 11,
    section: "ส่วนที่ 2: ความเสี่ยงสำคัญ",
    prompt: "คุณเคยมีความคิดอยากหายไป หรือไม่อยากมีชีวิตอยู่หรือไม่?",
    type: "yesno",
  },
  {
    id: 12,
    section: "ส่วนที่ 2: ความเสี่ยงสำคัญ",
    prompt: "คุณเคยคิดจะทำร้ายตัวเอง หรือเคยวางแผนไว้หรือไม่?",
    type: "yesno",
  },
  {
    id: 13,
    section: "ส่วนที่ 3: ปัจจัยแวดล้อม",
    prompt: "ช่วงนี้คุณมีความเครียดจากเรื่องไหนมากที่สุด?",
    type: "stress",
  },
  {
    id: 14,
    section: "ส่วนที่ 3: ปัจจัยแวดล้อม",
    prompt: "คุณมีใครสักคนที่คุณสามารถคุย หรือขอความช่วยเหลือได้ไหม?",
    type: "support",
  },
  {
    id: 15,
    section: "ส่วนที่ 4: คำถามปลายเปิด",
    prompt: "ตอนนี้อะไรคือสิ่งที่ทำให้คุณรู้สึกหนักใจที่สุด?",
    type: "text",
  },
];

const optionSets = {
  scale: [
    { value: "0", title: "ไม่เลย", subtitle: "0 คะแนน" },
    { value: "1", title: "บางวัน", subtitle: "1 คะแนน" },
    { value: "2", title: "บ่อย", subtitle: "2 คะแนน" },
    { value: "3", title: "เกือบทุกวัน", subtitle: "3 คะแนน" },
  ],
  yesno: [
    { value: "yes", title: "ใช่", subtitle: "มีความเสี่ยงสำคัญ ควรได้รับการดูแลต่อ" },
    { value: "no", title: "ไม่ใช่", subtitle: "ขอบคุณที่ตอบอย่างตรงไปตรงมา" },
  ],
  stress: [
    { value: "การเรียน", title: "การเรียน", subtitle: "ภาระงาน การสอบ หรือการบ้าน" },
    { value: "ครอบครัว", title: "ครอบครัว", subtitle: "เรื่องในบ้านหรือความคาดหวัง" },
    { value: "เพื่อน", title: "เพื่อน", subtitle: "ความสัมพันธ์หรือความกดดันจากสังคม" },
    { value: "ความรัก", title: "ความรัก", subtitle: "ความสัมพันธ์ที่ทำให้กังวลใจ" },
    { value: "อื่น ๆ", title: "อื่น ๆ", subtitle: "มีปัจจัยอื่นที่ทำให้รู้สึกเครียด" },
  ],
  support: [
    { value: "มี", title: "มี", subtitle: "มีคนที่คุณคิดว่าสามารถพูดคุยได้" },
    { value: "ไม่มี", title: "ไม่มี", subtitle: "ตอนนี้ยังไม่รู้สึกว่ามีคนให้พึ่งพา" },
    { value: "ไม่แน่ใจ", title: "ไม่แน่ใจ", subtitle: "ยังไม่แน่ใจว่ามีใครพร้อมรับฟังหรือไม่" },
  ],
};

const resultMap = {
  normal: {
    headline: "อยู่ในระดับปกติ",
    interpretation: "คะแนนรวมอยู่ในช่วงที่ยังไม่พบความเสี่ยงเด่นชัดจากคำถามข้อ 1-10",
    supportive: "ถึงอย่างนั้น ความรู้สึกของคุณก็ยังสำคัญเสมอ หากวันไหนเริ่มหนักขึ้น คุณสามารถกลับมาประเมินใหม่ได้",
    nextStep: "ดูแลการพักผ่อน การนอน และแบ่งเวลาผ่อนคลายให้ตัวเองอย่างสม่ำเสมอ",
  },
  mild: {
    headline: "มีความเสี่ยงเล็กน้อย",
    interpretation: "มีสัญญาณบางอย่างที่บอกว่าคุณอาจกำลังเครียดหรือเหนื่อยล้าทางใจในช่วงนี้",
    supportive: "ความรู้สึกแบบนี้ไม่ได้แปลว่าคุณอ่อนแอ การหยุดพักและขอพื้นที่ปลอดภัยให้ตัวเองเป็นเรื่องที่ทำได้",
    nextStep: "ลองพักให้เพียงพอ ลดภาระที่กดดัน และพูดคุยกับคนที่ไว้ใจได้",
  },
  moderate: {
    headline: "อยู่ในระดับปานกลาง",
    interpretation: "คำตอบของคุณสะท้อนว่าความเครียดหรืออารมณ์ด้านลบเริ่มส่งผลต่อชีวิตประจำวัน",
    supportive: "คุณไม่จำเป็นต้องจัดการทุกอย่างเพียงคนเดียว การขอความช่วยเหลือเร็วขึ้นสามารถช่วยให้เบาลงได้",
    nextStep: "ควรหาโอกาสคุยกับครูที่ปรึกษา นักจิตวิทยา หรือผู้เชี่ยวชาญที่เหมาะสม",
  },
  high: {
    headline: "อยู่ในระดับสูง",
    interpretation: "มีความเป็นไปได้ว่าคุณกำลังเผชิญความทุกข์ใจค่อนข้างมากในช่วงนี้",
    supportive: "สิ่งที่คุณรู้สึกมีความหมาย และควรได้รับการดูแลอย่างจริงจัง",
    nextStep: "แนะนำให้ติดต่อผู้เชี่ยวชาญด้านสุขภาพจิต หรือโรงพยาบาลใกล้บ้านโดยเร็ว",
  },
  urgent: {
    headline: "เร่งด่วน ควรขอความช่วยเหลือทันที",
    interpretation: "มีคำตอบในข้อความเสี่ยงสำคัญที่ควรได้รับการช่วยเหลือทันที แม้คะแนนรวมจะไม่สูงก็ตาม",
    supportive: "ตอนนี้คุณไม่ต้องรับมือเพียงลำพังนะ การติดต่อคนที่ไว้ใจได้หรือหน่วยช่วยเหลือคือสิ่งสำคัญมาก",
    nextStep: "โทร 1323 ไปโรงพยาบาลใกล้บ้าน หรือแจ้งบุคคลที่ไว้ใจได้ให้ช่วยอยู่ข้างคุณทันที",
  },
};

// ใส่ URL ของ Google Apps Script Web App ตรง endpoint แล้วเปลี่ยน enabled เป็น true เมื่อต้องการบันทึกลงชีตจริง
const sheetConfig = {
  endpoint: "https://script.google.com/macros/s/AKfycbz9VelH65u4xm17fdCz4AOkHmGvm8Q77X1KoGsjzki9rWyJ-GYz6cVJl8xEq16heRI1-w/exec",
  enabled: true,
};

const state = {
  currentIndex: 0,
  answers: {},
  submission: {
    attempted: false,
    status: "idle",
  },
};

const elements = {
  questionSection: document.getElementById("question-section"),
  questionCounter: document.getElementById("question-counter"),
  questionTitle: document.getElementById("question-title"),
  assistantMessage: document.getElementById("assistant-message"),
  answerArea: document.getElementById("answer-area"),
  validationMessage: document.getElementById("validation-message"),
  progressFill: document.getElementById("progress-fill"),
  questionForm: document.getElementById("question-form"),
  prevButton: document.getElementById("prev-button"),
  nextButton: document.getElementById("next-button"),
  resultSection: document.getElementById("result-section"),
  urgentBanner: document.getElementById("urgent-banner"),
  resultTone: document.getElementById("result-tone"),
  resultHeadline: document.getElementById("result-headline"),
  resultScore: document.getElementById("result-score"),
  sheetStatus: document.getElementById("sheet-status"),
  resultInterpretation: document.getElementById("result-interpretation"),
  resultSupportive: document.getElementById("result-supportive"),
  resultNextStep: document.getElementById("result-next-step"),
  summaryStress: document.getElementById("summary-stress"),
  summarySupport: document.getElementById("summary-support"),
  summaryOpenText: document.getElementById("summary-open-text"),
  restartButton: document.getElementById("restart-button"),
};

function getCurrentQuestion() {
  return questions[state.currentIndex];
}

function getAssistantMessage(question) {
  if (question.id <= 10) {
    return "เราอยากเข้าใจคุณมากขึ้นนะ ลองเลือกความถี่ที่ใกล้กับความรู้สึกของคุณที่สุด";
  }

  if (question.id <= 12) {
    return "ข้อต่อไปนี้เป็นคำถามสำคัญเพื่อช่วยดูแลคุณอย่างเหมาะสม ตอบตามจริงได้เลยนะ";
  }

  if (question.id <= 14) {
    return "อีกนิดเดียว เราอยากรู้บริบทแวดล้อมของคุณเพื่อช่วยตีความผลได้อ่อนโยนขึ้น";
  }

  return "หากคุณอยากระบายเพิ่มเติม ตรงนี้เป็นพื้นที่ของคุณ พิมพ์ได้ตามที่สบายใจ";
}

function renderOptions(question, savedValue) {
  const options = optionSets[question.type] || [];

  elements.answerArea.innerHTML = options
    .map((option, index) => {
      const checked = savedValue === option.value;
      const badge = String.fromCharCode(65 + index);
      return `
        <label class="option-card ${checked ? "selected" : ""}">
          <input type="radio" name="answer" value="${option.value}" ${checked ? "checked" : ""} />
          <span class="option-badge">${badge}</span>
          <span class="option-copy">
            <span class="option-title">${option.title}</span>
            <span class="option-score">${option.subtitle}</span>
          </span>
        </label>
      `;
    })
    .join("");

  elements.answerArea.querySelectorAll(".option-card").forEach((card) => {
    card.addEventListener("click", () => {
      elements.answerArea.querySelectorAll(".option-card").forEach((item) => item.classList.remove("selected"));
      card.classList.add("selected");
    });
  });
}

function renderTextArea(savedValue) {
  elements.answerArea.innerHTML = `
    <label for="open-answer" class="option-title">พิมพ์คำตอบของคุณได้ที่นี่</label>
    <textarea id="open-answer" class="text-answer" placeholder="เล่าสิ่งที่กำลังหนักใจที่สุดได้ตามที่คุณสบายใจ">${savedValue || ""}</textarea>
  `;
}

function renderQuestion() {
  const question = getCurrentQuestion();
  const savedValue = state.answers[question.id] || "";
  const progress = ((state.currentIndex + 1) / questions.length) * 100;

  elements.questionSection.textContent = question.section;
  elements.questionCounter.textContent = `ข้อ ${state.currentIndex + 1} จาก ${questions.length}`;
  elements.questionTitle.textContent = question.prompt;
  elements.assistantMessage.textContent = getAssistantMessage(question);
  elements.progressFill.style.width = `${progress}%`;
  elements.prevButton.disabled = state.currentIndex === 0;
  elements.nextButton.textContent = state.currentIndex === questions.length - 1 ? "ดูผลการประเมิน" : "ถัดไป";
  elements.validationMessage.hidden = true;

  if (question.type === "text") {
    renderTextArea(savedValue);
  } else {
    renderOptions(question, savedValue);
  }
}

function getCurrentAnswer() {
  const question = getCurrentQuestion();

  if (question.type === "text") {
    const textarea = document.getElementById("open-answer");
    return textarea ? textarea.value.trim() : "";
  }

  const checked = document.querySelector('input[name="answer"]:checked');
  return checked ? checked.value : "";
}

function saveCurrentAnswer() {
  const question = getCurrentQuestion();
  const answer = getCurrentAnswer();

  if (!answer) {
    elements.validationMessage.hidden = false;
    return false;
  }

  state.answers[question.id] = answer;
  elements.validationMessage.hidden = true;
  return true;
}

function calculateScore() {
  let total = 0;

  for (let index = 1; index <= 10; index += 1) {
    total += Number(state.answers[index] || 0);
  }

  return total;
}

function classifyResult(totalScore) {
  const urgent = state.answers[11] === "yes" || state.answers[12] === "yes";

  if (urgent) {
    return { key: "urgent", totalScore, urgent: true };
  }

  if (totalScore <= 4) {
    return { key: "normal", totalScore, urgent: false };
  }

  if (totalScore <= 9) {
    return { key: "mild", totalScore, urgent: false };
  }

  if (totalScore <= 19) {
    return { key: "moderate", totalScore, urgent: false };
  }

  return { key: "high", totalScore, urgent: false };
}

function buildSubmissionPayload(result) {
  return {
    submittedAt: new Date().toISOString(),
    totalScore: result.totalScore,
    riskLevel: result.key,
    urgent: result.urgent ? "ใช่" : "ไม่ใช่",
    answers: {
      q1: state.answers[1] || "",
      q2: state.answers[2] || "",
      q3: state.answers[3] || "",
      q4: state.answers[4] || "",
      q5: state.answers[5] || "",
      q6: state.answers[6] || "",
      q7: state.answers[7] || "",
      q8: state.answers[8] || "",
      q9: state.answers[9] || "",
      q10: state.answers[10] || "",
      q11: state.answers[11] || "",
      q12: state.answers[12] || "",
      q13: state.answers[13] || "",
      q14: state.answers[14] || "",
      q15: state.answers[15] || "",
    },
  };
}

function updateSheetStatus(message, type) {
  elements.sheetStatus.textContent = message;
  elements.sheetStatus.className = `sheet-status${type ? ` ${type}` : ""}`;
}

async function submitToGoogleSheet(result) {
  if (!sheetConfig.enabled || !sheetConfig.endpoint) {
    updateSheetStatus("ยังไม่ได้เชื่อม Google Sheet สามารถใส่ URL ของ Google Apps Script ภายหลังได้", "");
    return;
  }

  if (state.submission.attempted) {
    return;
  }

  state.submission.attempted = true;
  state.submission.status = "loading";
  updateSheetStatus("กำลังบันทึกข้อมูลแบบสอบถามลง Google Sheet...", "");

  try {
    const response = await fetch(sheetConfig.endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(buildSubmissionPayload(result)),
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    state.submission.status = "success";
    updateSheetStatus("บันทึกข้อมูลเรียบร้อยแล้ว ขอบคุณที่ช่วยตอบแบบสอบถาม", "success");
  } catch (error) {
    state.submission.status = "error";
    updateSheetStatus("ยังบันทึกลง Google Sheet ไม่สำเร็จ กรุณาตรวจสอบ URL ของ Apps Script แล้วลองใหม่อีกครั้ง", "error");
  }
}

function showResult() {
  const totalScore = calculateScore();
  const result = classifyResult(totalScore);
  const content = resultMap[result.key];

  document.querySelector(".questionnaire-card").hidden = true;
  elements.resultSection.hidden = false;
  elements.urgentBanner.hidden = !result.urgent;
  elements.resultTone.className = `result-tone ${result.key}`;
  elements.resultHeadline.textContent = content.headline;
  elements.resultScore.textContent = `คะแนนรวม ${result.totalScore} / 30`;
  elements.resultInterpretation.textContent = content.interpretation;
  elements.resultSupportive.textContent = content.supportive;
  elements.resultNextStep.textContent = content.nextStep;
  elements.summaryStress.textContent = state.answers[13] || "-";
  elements.summarySupport.textContent = state.answers[14] || "-";
  elements.summaryOpenText.textContent = state.answers[15] || "-";
  window.scrollTo({ top: 0, behavior: "smooth" });
  submitToGoogleSheet(result);
}

function resetQuestionnaire() {
  state.currentIndex = 0;
  state.answers = {};
  state.submission = {
    attempted: false,
    status: "idle",
  };
  elements.resultSection.hidden = true;
  document.querySelector(".questionnaire-card").hidden = false;
  renderQuestion();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

elements.questionForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!saveCurrentAnswer()) {
    return;
  }

  if (state.currentIndex === questions.length - 1) {
    showResult();
    return;
  }

  state.currentIndex += 1;
  renderQuestion();
});

elements.prevButton.addEventListener("click", () => {
  const question = getCurrentQuestion();
  const answer = getCurrentAnswer();
  if (answer) {
    state.answers[question.id] = answer;
  }

  if (state.currentIndex > 0) {
    state.currentIndex -= 1;
    renderQuestion();
  }
});

elements.restartButton.addEventListener("click", resetQuestionnaire);

renderQuestion();
