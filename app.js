/**
 * BioVoice — Interactive Photosynthesis Simulation & AI Voice Learning Platform
 * Made by MSU–IIT students under BSEd Biology, Department of Science and Mathematics Education
 * Researchers: Abdillah G. Sangcopan & Karen M. Villa
 * Adviser: Prof. Vanjoreeh Madale
 * Research Site: Iligan City National High School (Senior High School Learners, SY 2026–2027)
 */

(function () {
  "use strict";

  // ==========================================================================
  // 1. SCIENTIFIC CONSTANTS, PLANT PROFILES & ACTIVITY STEP DEFINITIONS
  // ==========================================================================
  const LIGHT_CONDITIONS = [
    {
      key: "10",
      label: "10 cm (High Light)",
      shortLabel: "10 cm",
      lux: 2500,
      lampX: 420,
      coneOpacity: 0.88,
      heatWaveOpacity: 0.78,
      tempC: 26.0,
      // Controlled trial-to-trial variation ranges (saturating curve)
      rangesByPlant: {
        Hydrilla: [39, 45],
        Elodea: [33, 39],
        "Water Hyacinth": [2, 5],
      },
    },
    {
      key: "20",
      label: "20 cm (Med-High Light)",
      shortLabel: "20 cm",
      lux: 625,
      lampX: 310,
      coneOpacity: 0.64,
      heatWaveOpacity: 0.35,
      tempC: 26.0,
      rangesByPlant: {
        Hydrilla: [30, 35],
        Elodea: [25, 30],
        "Water Hyacinth": [1, 4],
      },
    },
    {
      key: "30",
      label: "30 cm (Medium Light)",
      shortLabel: "30 cm",
      lux: 278,
      lampX: 200,
      coneOpacity: 0.42,
      heatWaveOpacity: 0.12,
      tempC: 26.0,
      rangesByPlant: {
        Hydrilla: [13, 17],
        Elodea: [10, 14],
        "Water Hyacinth": [1, 3],
      },
    },
    {
      key: "40",
      label: "40 cm (Low Light)",
      shortLabel: "40 cm",
      lux: 156,
      lampX: 90,
      coneOpacity: 0.24,
      heatWaveOpacity: 0.0,
      tempC: 26.0,
      rangesByPlant: {
        Hydrilla: [6, 10],
        Elodea: [5, 8],
        "Water Hyacinth": [0, 2],
      },
    },
    {
      key: "dark",
      label: "Dark Control (Lamp Off)",
      shortLabel: "Dark",
      lux: 0,
      lampX: 90,
      coneOpacity: 0.0,
      heatWaveOpacity: 0.0,
      tempC: 26.0,
      rangesByPlant: {
        Hydrilla: [0, 2],
        Elodea: [0, 2],
        "Water Hyacinth": [0, 1],
      },
    },
  ];

  const PLANT_PROFILES = {
    Hydrilla: {
      name: "Hydrilla",
      scientific: "Hydrilla verticillata",
      habit: "Submerged Aquatic Macrophyte",
      svgLabel: "Specimen: Hydrilla verticillata (Submerged shoot) · 0.2% NaHCO₃ Bath (26.0 °C Start; Coupled Warming)",
      description:
        "Submerged stems with whorled serrated leaves (4–8 per node). Oxygen produced during Photosystem II water splitting (photolysis) nucleates at the cut stem and leaf nodes as countable rising bubbles in the simulated mathematical model.",
      bubbleOriginY: 176,
    },
    Elodea: {
      name: "Elodea",
      scientific: "Elodea canadensis",
      habit: "Submerged Aquatic Macrophyte",
      svgLabel: "Specimen: Elodea canadensis (Submerged shoot) · 0.2% NaHCO₃ Bath (26.0 °C Start; Coupled Warming)",
      description:
        "Submerged pondweed with thicker stems and dense, broader smooth oval leaves in whorls of 3–4. Releases steady streams of underwater oxygen bubbles from cut stem vessels under illumination.",
      bubbleOriginY: 177,
    },
    "Water Hyacinth": {
      name: "Water Hyacinth",
      scientific: "Eichhornia crassipes",
      habit: "Surface-Floating Aquatic Macrophyte",
      svgLabel:
        "Specimen: Eichhornia crassipes (Floating at water surface; hanging submerged roots)",
      description:
        "Free-floating surface plant with swollen spongy aerenchyma petioles and aerial leaf blades above the waterline, plus dark feathery hanging roots below. Because its photosynthetic leaves are aerial, most oxygen escapes into the air through stomata rather than forming underwater bubbles!",
      bubbleOriginY: 145,
    },
  };

  const ACTIVITY_STEPS = [
    {
      index: 0,
      sp: "sp1",
      spCode: "SP1",
      stepLabel: "Step 1 of 6",
      partTitle: "Part 1: Predict — Support Point SP1",
      lcTag: "Support Point SP1 · LC 1 & LC 2",
      prompt:
        "Before running the trials: Which light condition (10 cm, 20 cm, 30 cm, 40 cm, or Dark) do you predict will produce the most bubbles in 60 seconds, and what gas is inside those bubbles?",
      placeholder:
        "Write your prediction (e.g., 'I predict 10 cm will produce the most oxygen bubbles because light intensity is highest...')",
      minChars: 8,
      requiresTrial: false,
    },
    {
      index: 1,
      sp: "sp2",
      spCode: "SP2",
      stepLabel: "Step 2 of 6",
      partTitle: "Part 2: Plan — Support Point SP2",
      lcTag: "Support Point SP2 · Inquiry Design & Variables",
      prompt:
        "Identify your manipulated condition (lamp distance/light with coupled mild radiant warmth), dependent variable (simulated bubbles counted per 60 s), and controlled constants (plant shoot, 0.2% NaHCO₃, white LED + heat filter, 60 s timer, 26.0 °C starting bath). Why do we perform 3 trials per condition?",
      placeholder:
        "List the independent, dependent, and constant variables, and explain why 3 trials improve reliability...",
      minChars: 8,
      requiresTrial: false,
    },
    {
      index: 2,
      sp: "sp3",
      spCode: "SP3",
      stepLabel: "Step 3 of 6",
      partTitle: "Part 3: Investigate — Support Point SP3",
      lcTag: "Support Point SP3 · LC 2 & LC 3 (60-Second Observations)",
      prompt:
        "Run 60-second observation trials across the light conditions (10 cm, 20 cm, 30 cm, 40 cm, and Dark). Observe the rising bubbles and record what pattern you notice as the lamp moves farther away.",
      placeholder:
        "Describe your observation from the 60-second trials (complete at least one 60-second trial above)...",
      minChars: 6,
      requiresTrial: true,
    },
    {
      index: 3,
      sp: "sp4",
      spCode: "SP4",
      stepLabel: "Step 4 of 6",
      partTitle: "Part 4: Explain — Support Point SP4",
      lcTag: "Support Point SP4 · LC 3 & LC 4 (Data & Limiting Factors)",
      prompt:
        "Compare your mean bubble counts from 40 cm to 10 cm and the Dark control. Why does the bubble rate increase with closer light, and why does it begin to level off (plateau) at very high light intensity?",
      placeholder:
        "Explain the trend using your mean bubble data and what becomes limiting at high light...",
      minChars: 8,
      requiresTrial: false,
    },
    {
      index: 4,
      sp: "sp5",
      spCode: "SP5",
      stepLabel: "Step 5 of 6",
      partTitle: "Part 5a: Connect — Support Point SP5",
      lcTag: "Support Point SP5 · LC 1, LC 4 & LC 5",
      prompt:
        "Connect your observations to the chloroplast: How do ATP and NADPH from the light-dependent reactions in the thylakoid power the Calvin cycle in the stroma to build glucose? Why is this vital for ecosystems?",
      placeholder:
        "Explain how light reactions (ATP, NADPH, O₂) connect to the Calvin cycle (glucose) and food webs...",
      minChars: 8,
      requiresTrial: false,
    },
    {
      index: 5,
      sp: "sp6",
      spCode: "SP6",
      stepLabel: "Step 6 of 6",
      partTitle: "Part 5b: Revise — Support Point SP6",
      lcTag: "Support Point SP6 · LC 1–LC 5 Synthesis",
      prompt:
        "Review your initial prediction from Step 1 and refine your final scientific conclusion in your own words, citing specific mean bubble counts from your table and graph.",
      placeholder:
        "Write your revised scientific explanation citing your recorded mean bubble counts...",
      minChars: 8,
      requiresTrial: false,
    },
  ];

  const IDEA_CATALOG = {
    I1: "Need for light & raw materials/products",
    I2: "Bubble count as O₂ rate & water photolysis",
    I3: "Lamp distance & light intensity (lux)",
    I4: "Dark Control (0 lx) & cellular respiration",
    I5: "High-light leveling off & limiting factors",
    I6: "Repeated 3 trials & Mean calculation",
    I7: "Controlled vs. coupled factors & fair-test design",
    I8: "Light energy (ATP/NADPH) to glucose & biomass",
    I9: "Value of photosynthesis & environmental carbon (LC 5)",
  };

  const FIDELITY_ITEMS = [
    "F1. Shared orientation and coded participant privacy check completed",
    "F2. Printed Student Activity Sheet (Appendix G) distributed to all students",
    "F3. Simulation / station setup verified (0.2% NaHCO₃, 60 s timer, 26.0 °C starting bath with thermometer monitoring coupled light–warming / dark–night modes)",
    "F4. 60-second observation timing procedure explained clearly",
    "F5. Intervention/Comparison group condition and Pretest/Posttest AI lock strictly maintained without cross-contamination",
    "F6. Students completed Part 1 (Predict) and Part 2 (Plan) prior to data collection",
    "F7. Students recorded 3 trials and calculated means across light conditions",
    "F8. BioVoice Hint-First protocol (H → C → E) functioned as intended across SP1–SP6 alongside facilitating teacher oversight",
    "F9. Teacher prompted students to verify explanations against their activity sheet",
    "F10. Session concluded on schedule with all worksheet steps reviewed",
  ];

  // Salted SHA-256 digests for static-host fallback (no plaintext credentials in JS)
  const FALLBACK_AUTH_HASHES = {
    admins: [
      {
        user: "abdillah",
        hash: "ff50b19d55f84a9df2284095ff160a90cd700c8affb0123d2ad9aeae5c8fabf6",
      },
      {
        user: "researcher_admin",
        hash: "8705839f808478279130209c7c8eefef402a084fce22dc03b238c255a68a12a0",
      },
    ],
    teacherUser: "biology_teacher",
    teacherHash: "80bc8a54f4146a5770f5de2bb34261668706162104383dd22a2b5886c79f6ab9",
  };

  // ==========================================================================
  // 2. APPLICATION STATE
  // ==========================================================================
  const state = {
    // Active screen: "welcome" | "learning" | "dashboard"
    currentScreen: "welcome",
    sessionCode: "",
    isNightTime: false,
    lastLitDistance: "10",
    liveWaterTemp: 26.0,
    // Role: null | "student" | "admin" | "teacher" | "guest"
    activeRole: null,
    // Pending student verification before group confirmation & terms
    pendingParticipant: null,
    // Confirmed session info
    participantCode: null,
    participantGroup: null, // "Intervention" | "Comparison" | "Guest Sandbox" | "Teacher" | "Admin Preview"
    consentVerified: false,
    assentVerified: false,
    termsAccepted: false,
    isSandbox: false,
    bioVoiceAllowed: false,
    bioVoicePanelVisible: true,

    // Staff auth
    staffToken: null,
    staffUser: null,
    staffRole: null,

    // Study configuration
    studyConfig: {
      studyPhase: "Implementation",
      activeSession: "Session 1",
      requirePin: true,
      strictAssignedOnly: true,
      requireConsentVerification: true,
      classAccessPin: "2026",
      officialPlantSpecies: "Hydrilla",
      teacherPermissions: {
        viewActivityAndGuide: true,
        accessSimulation: true,
        monitorClassroomSession: true,
        recordObservations: true,
        reviewFidelity: true,
        viewAnonymizedLogs: false,
        exportRawData: false,
      },
    },

    // Simulation state
    selectedPlant: "Hydrilla",
    selectedDistance: "10",
    timerMode: "accelerated", // "realtime" (60s) | "accelerated" (60s scaled over 6s)
    timerRunning: false,
    timerPaused: false,
    remainingSeconds: 60,
    elapsedSeconds: 0,
    targetTrialBubbles: 0,
    liveBubblesCounted: 0,
    bubbleSchedule: [], // Seconds at which each bubble is released
    activeSvgBubbles: [],
    timerIntervalId: null,
    swayAnimFrameId: null,
    swayPhase: 0,

    // Action-dependent data tables (Strictly starts empty — "Not yet performed")
    tableMode: "simulated", // "simulated" | "physical"
    officialSimTable: createEmptySimTable(),
    exploratorySimTables: {
      Hydrilla: createEmptySimTable(),
      Elodea: createEmptySimTable(),
      "Water Hyacinth": createEmptySimTable(),
    },
    physicalTable: createEmptyPhysicalTable(),
    trialVariationHistory: {}, // Tracks previous counts per plant+distance to guarantee realistic variation

    // Sequential 1-at-a-time Activity Stepper (Steps 0..5)
    currentStepIndex: 0,
    stepNotes: ["", "", "", "", "", ""],
    stepCompleted: [false, false, false, false, false, false],

    // BioVoice Multi-Turn Conversational AI & Voice State
    languageMode: "auto", // "auto" | "en-PH" | "fil-PH" | "ceb-PH"
    lastDetectedLanguage: "en-PH",
    lastDetectedLanguageLabel: "English",
    supportPoint: "sp1",
    supportType: "hint", // "hint" | "clarification" | "explanation"
    voiceMuted: false,
    voiceSpeed: 1.0,
    voicePersona: "nova", // "nova" | "mentor" | "studio"
    speechSequenceId: 0,
    speechTimers: [],
    activeUtterance: null,
    activeVoiceName: "",
    lastSpokenText: "",
    lastSpokenLang: "en-PH",
    lastInteractionId: null,
    isListening: false,
    recognition: null,
    conversationMemory: {
      turnCount: 0,
      lastIdeaCode: "I1",
      lastTopicKey: "",
      lastSupportPoint: "sp1",
      lastSupportType: "hint",
      simplificationDepth: 0,
      pendingQuiz: null,
      lastQuestion: "",
      lastReply: "",
      messages: [],
    },

    // Researcher Dashboard Data
    dashboardData: {
      participants: [],
      realLogs: [],
      syntheticLogs: [],
      monitoringLogs: [],
      summary: {},
    },
  };

  function createEmptySimTable() {
    const tbl = {};
    LIGHT_CONDITIONS.forEach((cond) => {
      tbl[cond.key] = [null, null, null];
    });
    return tbl;
  }

  function createEmptyPhysicalTable() {
    const tbl = {};
    LIGHT_CONDITIONS.forEach((cond) => {
      tbl[cond.key] = { trials: [null, null, null], temp: "26.0" };
    });
    return tbl;
  }

  // ==========================================================================
  // 3. HELPER UTILITIES & CRYPTO FALLBACK
  // ==========================================================================
  function $(id) {
    return document.getElementById(id);
  }

  function resolveApiUrl(path) {
    try {
      const params = new URLSearchParams(window.location.search);
      const qApi = params.get("api");
      if (qApi) {
        const cleanQ = qApi.replace(/\/+$/, "");
        localStorage.setItem("biovoice_api_base", cleanQ);
        return cleanQ + path;
      }
      const winBase = (window.BIOVOICE_API_BASE || "").trim().replace(/\/+$/, "");
      if (winBase) return winBase + path;
      const savedBase = (localStorage.getItem("biovoice_api_base") || "").trim().replace(/\/+$/, "");
      if (savedBase) return savedBase + path;
      const host = (window.location.hostname || "").toLowerCase();
      if (host.endsWith("github.io") || host.endsWith("web.app") || host.endsWith("firebaseapp.com")) {
        return "https://biovoiceiit.pythonanywhere.com" + path;
      }
    } catch (_) {}
    return path;
  }

  async function sha256Hex(message) {
    if (window.crypto && window.crypto.subtle) {
      const msgBuffer = new TextEncoder().encode(message);
      const hashBuffer = await window.crypto.subtle.digest("SHA-256", msgBuffer);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    return "";
  }

  function deterministicPinForCode(code) {
    // Matches the non-trivial 4-digit PIN logic if running in static fallback mode
    let hash = 2166136261;
    const str = code + "-msuiit-biovoice-pin-2026";
    for (let i = 0; i < str.length; i++) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    let pin = (Math.abs(hash) % 8999) + 1000;
    const last3 = code.split("-")[1] || "000";
    if (String(pin).endsWith(last3)) {
      pin = ((pin + 137) % 8999) + 1000;
    }
    return String(pin);
  }

  function isPilotActivePhase(phase) {
    return phase === "Pilot" || phase === "Implementation";
  }

  function isInterventionGroup(group) {
    return group === "Intervention" || group === "Pilot Class";
  }

  function saveLocalRegister(participants) {
    try {
      const slim = (participants || []).map((p) => ({
        code: p.code,
        group: p.group,
        status: p.status,
        consentVerified: p.consentVerified,
        assentVerified: p.assentVerified,
        notes: p.notes || "",
      }));
      localStorage.setItem("biovoice_local_register", JSON.stringify(slim));
    } catch (_) {}
  }

  function applyLocalRegisterOverrides(list) {
    try {
      const saved = JSON.parse(localStorage.getItem("biovoice_local_register") || "[]");
      const map = {};
      saved.forEach((s) => (map[s.code] = s));
      list.forEach((p) => {
        const s = map[p.code];
        if (s) Object.assign(p, s);
      });
    } catch (_) {}
    return list;
  }

  function generateFallback200Codes() {
    return applyLocalRegisterOverrides(buildDefault200Codes());
  }

  function buildDefault200Codes() {
    const list = [];
    for (let i = 1; i <= 200; i++) {
      const code = "BV-" + String(i).padStart(3, "0");
      let group = "Reserve";
      let status = "Unassigned";
      let consentVerified = false;
      let assentVerified = false;
      if (i >= 1 && i <= 54) {
        group = "Intervention";
        status = "Assigned";
        consentVerified = true;
        assentVerified = true;
      } else if (i === 55) {
        group = "Intervention";
        status = "Assigned";
        consentVerified = false;
        assentVerified = false;
      } else if (i >= 56 && i <= 99) {
        group = "Intervention";
        status = "Unassigned";
      } else if (i >= 100 && i <= 154) {
        group = "Comparison";
        status = "Assigned";
        consentVerified = true;
        assentVerified = true;
      } else if (i >= 155 && i <= 180) {
        group = "Comparison";
        status = "Unassigned";
      }
      list.push({
        no: i,
        code,
        group,
        status,
        consentVerified,
        assentVerified,
        accessPin: deterministicPinForCode(code),
        interactionCount: 0,
        notes: "",
      });
    }
    return list;
  }

  function getActiveSimTable() {
    const officialSpecies = state.studyConfig.officialPlantSpecies || "Hydrilla";
    if (state.activeRole === "student" && state.selectedPlant === officialSpecies) {
      return state.officialSimTable;
    }
    if (state.activeRole === "student" && state.selectedPlant !== officialSpecies) {
      return state.exploratorySimTables[state.selectedPlant];
    }
    return state.exploratorySimTables[state.selectedPlant] || state.officialSimTable;
  }

  function computeMean(trials) {
    const valid = (trials || []).filter((v) => typeof v === "number" && !Number.isNaN(v));
    if (!valid.length) return null;
    const sum = valid.reduce((a, b) => a + b, 0);
    return Number((sum / valid.length).toFixed(1));
  }

  function countCompletedTrialsInTable(tbl) {
    let total = 0;
    Object.values(tbl || {}).forEach((arr) => {
      (arr || []).forEach((v) => {
        if (typeof v === "number") total++;
      });
    });
    return total;
  }

  // ==========================================================================
  // 4. SCREEN NAVIGATION & POP-UP MODAL SYSTEM
  // ==========================================================================
  function showScreen(screenName) {
    state.currentScreen = screenName;
    const welcomeEl = $("screen-welcome");
    const learningEl = $("screen-learning");
    const dashEl = $("screen-dashboard");

    if (welcomeEl) welcomeEl.hidden = screenName !== "welcome";
    if (learningEl) learningEl.hidden = screenName !== "learning";
    if (dashEl) dashEl.hidden = screenName !== "dashboard";

    // Condition Equivalence & Role Visibility on Learning Screen
    if (screenName === "learning") {
      const isComparison = state.participantGroup === "Comparison";
      const isGuest = state.activeRole === "guest" || state.isSandbox;
      const isStudent = state.activeRole === "student" && !isGuest;
      const aiLockedAssessment = isStudent && !isComparison && !state.bioVoiceAllowed;
      const sidebar = $("biovoice-side-panel");
      const toggleBtn = $("toggle-biovoice-panel-btn");
      const askStepBtn = $("stepper-ask-biovoice-btn");
      const compBanner = $("comparison-teacher-banner");
      const groupBadge = $("participant-group-badge");
      const saveBtn = $("topbar-save-progress-btn");
      const speakerBox = $("active-speaker-container");

      // Guest mode cannot save progress or display an official participant tracking badge
      if (saveBtn) {
        saveBtn.hidden = !isStudent;
        saveBtn.disabled = !isStudent;
        saveBtn.style.display = isStudent ? "" : "none";
      }
      if (speakerBox) {
        speakerBox.hidden = !isStudent;
        speakerBox.style.display = isStudent ? "" : "none";
      }
      if (compBanner) {
        const showCompBanner = isStudent && isComparison;
        compBanner.hidden = !showCompBanner;
        compBanner.style.display = showCompBanner ? "" : "none";
      }

      if (isGuest) {
        if (sidebar) sidebar.style.display = "";
        if (toggleBtn) toggleBtn.style.display = "";
        if (groupBadge) groupBadge.textContent = "Guest Sandbox (Exploration Only · Not Saved)";
      } else if (isComparison) {
        if (sidebar) {
          sidebar.hidden = true;
          sidebar.style.display = "none";
        }
        if (toggleBtn) {
          toggleBtn.hidden = true;
          toggleBtn.style.display = "none";
        }
        if (askStepBtn) askStepBtn.hidden = true;
        if (groupBadge) {
          groupBadge.textContent = "Comparison Group · Simulation + Teacher-Led Support (BioVoice Off)";
        }
      } else if (aiLockedAssessment) {
        if (sidebar) {
          sidebar.hidden = true;
          sidebar.style.display = "none";
        }
        if (toggleBtn) {
          toggleBtn.hidden = true;
          toggleBtn.style.display = "none";
        }
        if (askStepBtn) askStepBtn.hidden = true;
        if (groupBadge) {
          const lockPhase = state.studyConfig.studyPhase || "Pretest / Posttest";
          groupBadge.textContent = `${lockPhase} Lock · BioVoice Disabled (Simulation Only)`;
        }
      } else {
        if (sidebar) sidebar.style.display = "";
        if (toggleBtn) toggleBtn.style.display = "";
        if (groupBadge) {
          groupBadge.textContent = isStudent
            ? "Intervention Group · Senior High School Learners"
            : `Preview Mode (${state.participantGroup || state.activeRole})`;
        }
      }

      setDayNightMode(state.isNightTime ? "night" : "day", true);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openModal(modalId) {
    const el = $(modalId);
    if (el) {
      el.hidden = false;
    }
  }

  function closeModal(modalId) {
    const el = $(modalId);
    if (el) {
      el.hidden = true;
    }
  }

  function showAlert(elId, message, isOk) {
    const el = $(elId);
    if (!el) return;
    if (!message) {
      el.hidden = true;
      el.textContent = "";
      return;
    }
    el.hidden = false;
    el.textContent = message;
    el.className = "login-alert" + (isOk ? " ok" : "");
  }

  // ==========================================================================
  // 5. WELCOME SCREEN, 4-ROLE LOGIN, GROUP CONFIRMATION & TERMS POP-UP
  // ==========================================================================
  async function loadPublicConfig() {
    try {
      const res = await fetch(resolveApiUrl("/api/public-config"), { cache: "no-store" });
      if (res.ok) {
        const cfg = await res.json();
        Object.assign(state.studyConfig, cfg);
      }
    } catch (_) {
      // Static fallback uses default studyConfig
    }
  }

  async function handleStudentLoginSubmit(ev) {
    ev.preventDefault();
    showAlert("student-login-alert", "");

    const codeInput = $("student-code-input");
    const pinInput = $("student-pin-input");
    const rawCode = (codeInput ? codeInput.value : "").trim().toUpperCase();
    const rawPin = (pinInput ? pinInput.value : "").trim();

    if (!/^BV-(00[1-9]|0[1-9][0-9]|1[0-9]{2}|200)$/.test(rawCode)) {
      showAlert(
        "student-login-alert",
        "Invalid participant code format. Please enter an official code from BV-001 through BV-200."
      );
      return;
    }

    const lastThree = rawCode.split("-")[1];
    if (!rawPin || rawPin === lastThree) {
      showAlert(
        "student-login-alert",
        "Incorrect Participant PIN. Do not use the last 3 digits of your code; please enter your separate researcher-issued PIN."
      );
      return;
    }

    const verifyParticipantFallback = () => {
      const fallbackCodes = generateFallback200Codes();
      const found = fallbackCodes.find((c) => c.code === rawCode);
      if (!found) {
        showAlert("student-login-alert", "Participant code not found in official register.");
        return;
      }
      if (found.status !== "Assigned") {
        showAlert(
          "student-login-alert",
          `Participant code ${rawCode} is currently '${found.status}' and has not been assigned for this research session.`
        );
        return;
      }
      if (rawPin !== state.studyConfig.classAccessPin && rawPin !== found.accessPin) {
        showAlert(
          "student-login-alert",
          "Incorrect Participant PIN. Please enter the separate researcher-issued PIN."
        );
        return;
      }
      if (
        state.studyConfig.requireConsentVerification &&
        (!found.consentVerified || !found.assentVerified)
      ) {
        showAlert(
          "student-login-alert",
          `Participant code ${rawCode} does not yet have verified Parental Consent and Student Assent (Appendix A). Please contact the research team.`
        );
        return;
      }
      presentGroupConfirmationStep({
        valid: true,
        code: found.code,
        group: found.group,
        status: found.status,
        consentVerified: found.consentVerified,
        assentVerified: found.assentVerified,
        studyPhase: state.studyConfig.studyPhase,
        activeSession: state.studyConfig.activeSession,
        officialPlantSpecies: state.studyConfig.officialPlantSpecies,
        bioVoiceAllowed:
          isInterventionGroup(found.group) && isPilotActivePhase(state.studyConfig.studyPhase),
      });
    };

    try {
      const res = await fetch(resolveApiUrl("/api/session"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: rawCode, pin: rawPin }),
      });
      const data = await res.json();
      const errText = String((data && data.error) || "");
      if (!res.ok && /only intervention|single-group/i.test(errText)) {
        verifyParticipantFallback();
        return;
      }
      if (!res.ok || !data.valid) {
        showAlert(
          "student-login-alert",
          data.error || "Unable to verify participant code and PIN."
        );
        return;
      }
      presentGroupConfirmationStep(data);
    } catch (_) {
      // Static-host fallback verification (GitHub Pages / Firebase Hosting)
      verifyParticipantFallback();
    }
  }

  function presentGroupConfirmationStep(sessionData) {
    state.pendingParticipant = sessionData;
    const grid = $("role-cards-grid");
    const panel = $("group-confirm-panel");
    if (grid) grid.hidden = true;
    if (panel) panel.hidden = false;

    showAlert("group-confirm-alert", "");
    if ($("confirm-code-display")) $("confirm-code-display").textContent = sessionData.code;
    if ($("confirm-status-display")) $("confirm-status-display").textContent = sessionData.status;
    if ($("confirm-consent-display")) {
      $("confirm-consent-display").textContent =
        sessionData.consentVerified && sessionData.assentVerified ? "Verified" : "Pending";
    }

    const regName = $("registered-group-name");
    const regDesc = $("registered-group-desc");
    const intBtn = $("confirm-intervention-btn") || $("confirm-pilot-btn");
    const cmpBtn = $("confirm-comparison-btn");

    const lockPhase = state.studyConfig.studyPhase || "Implementation";
    if (isInterventionGroup(sessionData.group)) {
      if (regName) regName.textContent = "INTERVENTION GROUP";
      if (regDesc) {
        regDesc.textContent = isPilotActivePhase(lockPhase)
          ? "Your participant code is officially registered in the Intervention Group (Interactive Photosynthesis Simulation + BioVoice AI Voice Companion)."
          : `Your participant code is registered in the Intervention Group. BioVoice AI is currently LOCKED for ${lockPhase} (Form A / Form B diagnostic testing).`;
      }
      if (intBtn) intBtn.classList.add("is-recommended");
      if (cmpBtn) cmpBtn.classList.remove("is-recommended");
    } else {
      if (regName) regName.textContent = "COMPARISON GROUP";
      if (regDesc) {
        regDesc.textContent =
          "Your participant code is officially registered in the Comparison Group (Interactive Photosynthesis Simulation + Teacher-Led Investigation; BioVoice AI Off).";
      }
      if (cmpBtn) cmpBtn.classList.add("is-recommended");
      if (intBtn) intBtn.classList.remove("is-recommended");
    }
  }

  async function handleGroupConfirmChoice(chosenGroup) {
    if (!state.pendingParticipant) return;
    const expectedGroup = state.pendingParticipant.group || "Intervention";
    const groupMatched =
      (isInterventionGroup(chosenGroup) && isInterventionGroup(expectedGroup)) ||
      chosenGroup === expectedGroup;

    // Verify with backend if available
    try {
      const res = await fetch(resolveApiUrl("/api/session/confirm-group"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: state.pendingParticipant.code,
          selectedGroup: chosenGroup,
        }),
      });
      const data = await res.json();
      const errText = String((data && data.error) || "");
      if ((!res.ok || !data.confirmed) && !(groupMatched && /only the intervention group is active/i.test(errText))) {
        showAlert(
          "group-confirm-alert",
          groupMatched
            ? data.error || "Unable to verify your research group assignment. Please try again."
            : `Your selected group does not match your registered research group (${expectedGroup}). Please select your assigned group.`
        );
        return;
      }
    } catch (_) {
      if (!groupMatched) {
        showAlert(
          "group-confirm-alert",
          `Your selected group does not match your registered research group (${expectedGroup}). Please select your assigned group.`
        );
        return;
      }
    }

    showAlert("group-confirm-alert", "");
    // Open Part 3: Terms and Conditions Pop-Up ("Before You Begin")
    openModal("terms-dialog");
  }

  function handleTermsAgree() {
    if (!state.pendingParticipant) {
      closeModal("terms-dialog");
      return;
    }
    const p = state.pendingParticipant;
    if (!p.consentVerified || !p.assentVerified) {
      closeModal("terms-dialog");
      showAlert(
        "group-confirm-alert",
        "Parental consent and student assent (Appendix A) must be verified by the researcher before research data collection can begin."
      );
      return;
    }

    state.activeRole = "student";
    state.participantCode = p.code;
    state.participantGroup = isInterventionGroup(p.group) ? "Intervention" : p.group;
    state.consentVerified = true;
    state.assentVerified = true;
    state.termsAccepted = true;
    state.isSandbox = false;
    state.bioVoiceAllowed =
      isInterventionGroup(p.group) && isPilotActivePhase(state.studyConfig.studyPhase);
    state.bioVoicePanelVisible = state.bioVoiceAllowed;
    state.selectedPlant = state.studyConfig.officialPlantSpecies || "Hydrilla";

    closeModal("terms-dialog");
    configureAndEnterLearningEnvironment();
  }

  function handleTermsDecline() {
    closeModal("terms-dialog");
    handleLogout();
  }

  async function tryLocalStaffFallback(username, password, roleTarget) {
    const digest = await sha256Hex(`msuiit-biovoice-auth:${username}:${password}`);
    const adminMatch = (FALLBACK_AUTH_HASHES.admins || []).some(
      (a) => username === a.user && digest === a.hash
    );
    if (roleTarget === "admin" && adminMatch) {
      completeStaffLogin(username, "Researcher/Admin", "static-admin-token", null);
      return true;
    }
    if (
      roleTarget === "teacher" &&
      username === FALLBACK_AUTH_HASHES.teacherUser &&
      digest === FALLBACK_AUTH_HASHES.teacherHash
    ) {
      completeStaffLogin(
        username,
        "Authorized Reviewer/Teacher",
        "static-teacher-token",
        state.studyConfig.teacherPermissions
      );
      return true;
    }
    return false;
  }

  async function handleStaffLogin(ev, roleTarget) {
    ev.preventDefault();
    const isTeacher = roleTarget === "teacher";
    const alertId = isTeacher ? "teacher-login-alert" : "admin-login-alert";
    showAlert(alertId, "");

    const userEl = $(isTeacher ? "teacher-username-input" : "admin-username-input");
    const passEl = $(isTeacher ? "teacher-password-input" : "admin-password-input");
    const username = (userEl ? userEl.value : "").trim();
    const password = (passEl ? passEl.value : "").trim();

    if (!username || !password) {
      showAlert(alertId, "Please enter both username and password.");
      return;
    }

    try {
      const res = await fetch(resolveApiUrl("/api/researcher/login"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, roleTarget }),
      });
      const data = await res.json();
      if (!res.ok || !data.authenticated) {
        if (res.status === 401 && (await tryLocalStaffFallback(username, password, roleTarget))) {
          return;
        }
        showAlert(alertId, data.error || "Invalid credentials.");
        return;
      }
      completeStaffLogin(data.username, data.role, data.token, data.teacherPermissions);
    } catch (_) {
      // Static-host fallback using salted SHA-256 digest
      if (!(await tryLocalStaffFallback(username, password, roleTarget))) {
        showAlert(alertId, "Invalid credentials. Please verify your username and password.");
      }
    }
  }

  function completeStaffLogin(username, role, token, teacherPerms) {
    state.staffUser = username;
    state.staffRole = role;
    state.staffToken = token;
    if (teacherPerms) {
      state.studyConfig.teacherPermissions = teacherPerms;
    }

    if (role === "Researcher/Admin") {
      state.activeRole = "admin";
      state.participantCode = "ADMIN-PREVIEW";
      state.participantGroup = "Admin Preview";
      state.isSandbox = true;
      state.bioVoiceAllowed = true;
      state.bioVoicePanelVisible = true;
      loadResearcherDashboard();
      showScreen("dashboard");
    } else {
      state.activeRole = "teacher";
      state.participantCode = "TEACHER-SESSION";
      state.participantGroup = "Teacher Facilitation";
      state.isSandbox = true;
      state.bioVoiceAllowed = true;
      state.bioVoicePanelVisible = true;
      loadResearcherDashboard();
      configureAndEnterLearningEnvironment();
    }
  }

  function handleGuestLogin() {
    state.activeRole = "guest";
    state.participantCode = "GUEST-SANDBOX";
    state.participantGroup = "Guest Sandbox";
    state.consentVerified = false;
    state.assentVerified = false;
    state.termsAccepted = true;
    state.isSandbox = true;
    state.bioVoiceAllowed = true;
    state.bioVoicePanelVisible = true;
    state.selectedPlant = "Hydrilla";

    configureAndEnterLearningEnvironment();
  }

  function handleLogout() {
    stopSimulationTimer();
    stopSpeechOutput();
    state.activeRole = null;
    state.pendingParticipant = null;
    state.participantCode = null;
    state.participantGroup = null;
    state.consentVerified = false;
    state.assentVerified = false;
    state.termsAccepted = false;
    state.isSandbox = false;
    state.bioVoiceAllowed = false;
    state.staffToken = null;
    state.staffUser = null;
    state.staffRole = null;

    if ($("role-cards-grid")) $("role-cards-grid").hidden = false;
    if ($("group-confirm-panel")) $("group-confirm-panel").hidden = true;
    if ($("student-pin-input")) $("student-pin-input").value = "";
    if ($("admin-password-input")) $("admin-password-input").value = "";
    if ($("teacher-password-input")) $("teacher-password-input").value = "";
    showAlert("student-login-alert", "");
    showAlert("admin-login-alert", "");
    showAlert("teacher-login-alert", "");
    showAlert("group-confirm-alert", "");

    showScreen("welcome");
  }

  // ==========================================================================
  // 6. CONFIGURING THE MAIN LEARNING ENVIRONMENT BY ROLE & GROUP
  // ==========================================================================
  function configureAndEnterLearningEnvironment() {
    const modePill = $("active-mode-banner-pill");
    const profileBadge = $("profile-session-badge");
    const ctxTitle = $("role-context-title");
    const ctxDetail = $("role-context-detail");
    const toggleBvBtn = $("toggle-biovoice-panel-btn");
    const bvPanel = $("biovoice-side-panel");
    const bvBadge = $("bv-logging-badge");
    const teacherBtn = $("open-teacher-modal-btn");
    const dashReturnBtn = $("return-dashboard-btn");
    const askStepBtn = $("stepper-ask-biovoice-btn");

    const compBanner = $("comparison-teacher-banner");

    if (teacherBtn) {
      teacherBtn.hidden = !(state.activeRole === "teacher" || state.activeRole === "admin");
    }
    if (dashReturnBtn) {
      dashReturnBtn.hidden = state.activeRole !== "admin";
    }
    if (compBanner) {
      const showComp = state.activeRole === "student" && state.participantGroup === "Comparison";
      compBanner.hidden = !showComp;
      compBanner.style.display = showComp ? "" : "none";
    }

    if (state.activeRole === "student") {
      const speakerBadge = $("active-speaker-badge");
      if (speakerBadge) speakerBadge.textContent = state.participantCode || "Participant";
      if (state.participantGroup === "Comparison") {
        if (modePill) modePill.textContent = "Comparison Group · Simulation + Teacher Support";
        if (profileBadge) profileBadge.textContent = `${state.participantCode} · Comparison`;
        if (ctxTitle) ctxTitle.textContent = `Comparison Group (${state.participantCode})`;
        if (ctxDetail) {
          ctxDetail.textContent =
            "Interactive Photosynthesis Simulation + Printed Activity Sheet & Teacher-Led Investigation (BioVoice Disabled per Protocol)";
        }
        if (bvBadge) {
          bvBadge.textContent = `Comparison · BioVoice Off · ${state.participantCode}`;
        }
      } else if (state.bioVoiceAllowed) {
        if (modePill) modePill.textContent = "Intervention Group · BioVoice Active";
        if (profileBadge) profileBadge.textContent = `${state.participantCode} · Intervention`;
        if (ctxTitle) ctxTitle.textContent = `Intervention Group (${state.participantCode})`;
        if (ctxDetail) {
          ctxDetail.textContent =
            "Interactive Photosynthesis Simulation + BioVoice AI Voice Companion (Official Appendix I Research Logging Enabled)";
        }
        if (bvBadge) {
          bvBadge.textContent = `Intervention · ${state.participantCode}`;
        }
      } else {
        const lockPhase = state.studyConfig.studyPhase || "Pretest / Posttest";
        if (modePill) modePill.textContent = `${lockPhase} AI Lock · Simulation Only`;
        if (profileBadge) profileBadge.textContent = `${state.participantCode} · Intervention`;
        if (ctxTitle) ctxTitle.textContent = `Intervention Group (${state.participantCode}) — ${lockPhase} AI Lock`;
        if (ctxDetail) {
          ctxDetail.textContent =
            `BioVoice AI is locked during ${lockPhase} (Pretest Form A / Posttest Form B) per protocol.`;
        }
        if (bvBadge) {
          bvBadge.textContent = `AI Locked (${lockPhase}) · ${state.participantCode}`;
        }
      }
    } else if (state.activeRole === "guest") {
      if (modePill) modePill.textContent = "Guest Demonstration Mode (Sandbox)";
      if (profileBadge) profileBadge.textContent = "Guest · Sandbox Mode";
      if (ctxTitle) ctxTitle.textContent = "Guest Sandbox Exploration";
      if (ctxDetail) {
        ctxDetail.textContent =
          "Demonstration Mode: Explore Hydrilla, Elodea, and Water Hyacinth freely. Sandbox BioVoice interactions are never counted as research data.";
      }
      if (bvBadge) {
        bvBadge.textContent = "Sandbox Demo Mode · Never Logged as Research Data";
      }
    } else if (state.activeRole === "teacher") {
      if (modePill) modePill.textContent = "Teacher Classroom Facilitation Mode";
      if (profileBadge) profileBadge.textContent = `${state.staffUser} · Teacher`;
      if (ctxTitle) ctxTitle.textContent = "Teacher Classroom Portal";
      if (ctxDetail) {
        ctxDetail.textContent =
          "Demonstrate the simulation, preview the Activity Guide, and record Appendix J classroom observations via 'Classroom Monitor'.";
      }
      if (bvBadge) {
        bvBadge.textContent = "Teacher Demonstration Mode · Sandbox Only";
      }
    } else if (state.activeRole === "admin") {
      if (modePill) modePill.textContent = "Researcher / Admin Workspace Preview";
      if (profileBadge) profileBadge.textContent = `${state.staffUser} · Researcher`;
      if (ctxTitle) ctxTitle.textContent = "Researcher Simulation & BioVoice Preview";
      if (ctxDetail) {
        ctxDetail.textContent =
          "Full preview of the learning environment. Click 'Researcher Dashboard' in the top bar to return to the private console.";
      }
      if (bvBadge) {
        bvBadge.textContent = "Researcher Preview · Sandbox Mode";
      }
    }

    // Show/hide BioVoice panel and controls strictly by group & phase
    if (state.bioVoiceAllowed) {
      if (toggleBvBtn) toggleBvBtn.hidden = false;
      if (askStepBtn) askStepBtn.hidden = false;
      setBioVoicePanelVisibility(true);
      initBioVoiceGreeting();
    } else {
      if (toggleBvBtn) toggleBvBtn.hidden = true;
      if (askStepBtn) askStepBtn.hidden = true;
      if (bvPanel) bvPanel.hidden = true;
    }

    updatePlantSelectionUI(state.selectedPlant);
    updateDistanceSelectionUI(state.selectedDistance);
    renderStepperUI();
    renderDataTablesAndGraph();
    showScreen("learning");
    startUnderwaterSwayAnimation();
  }

  function setBioVoicePanelVisibility(visible) {
    state.bioVoicePanelVisible = Boolean(visible);
    const panel = $("biovoice-side-panel");
    const toggleBtn = $("toggle-biovoice-panel-btn");
    const toggleLbl = $("toggle-biovoice-label");
    if (!state.bioVoiceAllowed) {
      if (panel) panel.hidden = true;
      if (toggleBtn) toggleBtn.hidden = true;
      return;
    }
    if (panel) panel.hidden = !state.bioVoicePanelVisible;
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-expanded", String(state.bioVoicePanelVisible));
      toggleBtn.classList.toggle("is-collapsed", !state.bioVoicePanelVisible);
    }
    if (toggleLbl) {
      toggleLbl.textContent = state.bioVoicePanelVisible ? "Hide BioVoice" : "Show BioVoice";
    }
  }

  // ==========================================================================
  // 7. SIMULATION WORKSPACE: 3 AQUATIC PLANTS, SECONDS TIMER & DATA RECORDING
  // ==========================================================================
  function updatePlantSelectionUI(species) {
    if (!PLANT_PROFILES[species]) species = "Hydrilla";
    if (state.timerRunning) {
      stopSimulationTimer();
    }
    state.selectedPlant = species;
    const profile = PLANT_PROFILES[species];
    const officialSpecies = state.studyConfig.officialPlantSpecies || "Hydrilla";

    document.querySelectorAll(".plant-species-btn").forEach((btn) => {
      const sp = btn.getAttribute("data-plant-species");
      btn.classList.toggle("is-active", sp === species);
    });

    // Toggle SVG plant groups
    const hydrillaG = $("plant-visual-hydrilla");
    const elodeaG = $("plant-visual-elodea");
    const hyacinthG = $("plant-visual-hyacinth");
    const funnelEl = $("sim-glass-funnel");
    const tubeEl = $("sim-collection-tube");

    if (hydrillaG) hydrillaG.style.display = species === "Hydrilla" ? "block" : "none";
    if (elodeaG) elodeaG.style.display = species === "Elodea" ? "block" : "none";
    if (hyacinthG) hyacinthG.style.display = species === "Water Hyacinth" ? "block" : "none";

    // Water Hyacinth floats at the water surface, so hide submerged funnel when viewing Water Hyacinth
    if (funnelEl) funnelEl.style.opacity = species === "Water Hyacinth" ? "0.18" : "1";
    if (tubeEl) tubeEl.style.opacity = species === "Water Hyacinth" ? "0.18" : "1";

    if ($("svg-species-label")) $("svg-species-label").textContent = profile.svgLabel;
    if ($("readout-plant-species")) {
      $("readout-plant-species").innerHTML = `<em>${profile.scientific}</em> (${profile.habit.split(" ")[0]})`;
    }

    const noticeBox = $("plant-species-notice");
    const noticeTitle = $("plant-species-title");
    const noticeDesc = $("plant-species-desc");

    if (state.activeRole === "student" && species !== officialSpecies) {
      if (noticeBox) noticeBox.classList.add("exploratory-warning");
      if (noticeTitle) {
        noticeTitle.innerHTML = `Exploratory Plant View — <em>${profile.scientific}</em> (${profile.habit}):`;
      }
      if (noticeDesc) {
        noticeDesc.textContent = `${profile.description} (Note: Official research data for your session uses ${officialSpecies}; exploratory ${species} runs are kept separate so your official table is never mixed.)`;
      }
    } else {
      if (noticeBox) noticeBox.classList.remove("exploratory-warning");
      if (noticeTitle) {
        noticeTitle.innerHTML = `<em>${profile.scientific}</em> (${profile.habit}):`;
      }
      if (noticeDesc) {
        noticeDesc.textContent = profile.description;
      }
    }

    renderDataTablesAndGraph();
  }

  /**
   * Synchronizes thermometer mercury, temperature text, and species water readout.
   */
  function updateSimulationEnvironmentUI(tempC) {
    const temp = typeof tempC === "number" ? tempC : 26.0;
    state.liveWaterTemp = temp;

    if ($("readout-water-temp")) {
      let hint = "Stabilized 0.2% NaHCO₃ · Active Enzymes";
      if (state.isNightTime) {
        hint = "Cold Night · Slower Enzymes (0.2% NaHCO₃)";
      } else if (state.selectedDistance === "dark") {
        hint = "Dark Control · 0.2% NaHCO₃ Buffer";
      } else if (temp > 26.2) {
        hint = "Lamp Warmth · Active Enzymes (0.2% NaHCO₃)";
      }
      $("readout-water-temp").textContent = `${temp.toFixed(1)} °C (${hint})`;
    }

    if ($("svg-temp-text")) {
      $("svg-temp-text").textContent = `${temp.toFixed(1)}°C`;
    }

    if ($("sim-thermo-mercury")) {
      const bottomY = 185;
      const mercuryHeight = Math.max(22, Math.min(165, Math.round(92 + (temp - 26.0) * 6)));
      $("sim-thermo-mercury").setAttribute("y", String(bottomY - mercuryHeight));
      $("sim-thermo-mercury").setAttribute("height", String(mercuryHeight));
    }

    if ($("svg-species-label")) {
      const profile = PLANT_PROFILES[state.selectedPlant] || PLANT_PROFILES.Hydrilla;
      const modeLabel = state.isNightTime ? "Night (Lamp OFF)" : "Day (Lamp ON)";
      $("svg-species-label").textContent =
        `Specimen: ${profile.scientific} · ${modeLabel} · Water Temp: ${temp.toFixed(1)} °C`;
    }
  }

  function updateDistanceSelectionUI(distKey) {
    const cond = LIGHT_CONDITIONS.find((c) => c.key === String(distKey)) || LIGHT_CONDITIONS[0];
    if (state.timerRunning) {
      // Changing condition mid-trial cancels the incomplete run without recording
      stopSimulationTimer();
      if ($("sim-completion-banner")) {
        $("sim-completion-banner").textContent =
          "Light condition changed — timer reset to 60 seconds. Click 'Start 60-Second Observation' to begin.";
        $("sim-completion-banner").classList.remove("is-complete");
      }
    }

    // Choosing an active lamp distance automatically turns Day/Lamp ON; Night keeps Lamp OFF
    if (cond.key !== "dark") {
      state.lastLitDistance = cond.key;
      if (state.isNightTime) {
        setDayNightMode("day", true);
      }
    }

    state.selectedDistance = cond.key;
    const effectiveDark = cond.key === "dark" || state.isNightTime;

    document.querySelectorAll(".distance-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-distance") === cond.key);
    });

    // Update SVG Lamp position, light beam cone, and visual heat waves
    const lampGroup = $("sim-lamp-group");
    const lightCone = $("sim-light-cone");
    const lampHalo = $("sim-lamp-halo");
    const lampBulb = $("sim-lamp-bulb");
    const lampTag = $("sim-lamp-tag");
    const heatWaves = $("sim-heat-waves");

    if (lampGroup) {
      lampGroup.setAttribute("transform", `translate(${cond.lampX}, 0)`);
    }
    if (lightCone) {
      const startX = cond.lampX + 25;
      lightCone.setAttribute("points", `${startX},185 695,92 695,298`);
      lightCone.style.opacity = effectiveDark ? "0" : String(cond.coneOpacity);
    }
    if (lampHalo) {
      lampHalo.style.opacity = effectiveDark ? "0" : String(cond.coneOpacity);
    }
    if (lampBulb) {
      lampBulb.setAttribute("fill", effectiveDark ? "#475569" : "#fde047");
    }
    if (lampTag) {
      if (state.isNightTime) {
        lampTag.textContent = "Night · Lamp Off (0 lx)";
      } else {
        lampTag.textContent =
          cond.key === "dark" ? "Lamp Off (0 lx)" : `${cond.shortLabel} (${cond.lux.toLocaleString()} lx)`;
      }
    }
    if (heatWaves) {
      heatWaves.style.opacity = effectiveDark ? "0" : String(cond.heatWaveOpacity);
      heatWaves.setAttribute("transform", `translate(${cond.lampX - 420}, 0)`);
    }

    if ($("readout-light-condition")) {
      if (state.isNightTime) {
        $("readout-light-condition").textContent = "Night Darkness · Lamp OFF (0 lx)";
      } else {
        $("readout-light-condition").textContent = `${cond.shortLabel} · ${cond.lux.toLocaleString()} lx`;
      }
    }

    let previewTemp = state.isNightTime ? 18.5 : cond.tempC;
    if (typeof window !== "undefined" && window.PhotosynthesisModel && window.PhotosynthesisModel.calculateLiveTemperature) {
      const previewSec = effectiveDark ? 0 : 25;
      previewTemp = window.PhotosynthesisModel.calculateLiveTemperature(
        cond.key,
        previewSec,
        effectiveDark,
        state.isNightTime
      );
    }
    updateSimulationEnvironmentUI(previewTemp);
  }

  function generateControlledTrialBubbleCount(plantSpecies, distKey) {
    const historyKey = `${plantSpecies}:${distKey}:${state.isNightTime ? "night" : "day"}`;
    const prevCounts = state.trialVariationHistory[historyKey] || [];
    const trialSlot = (prevCounts.length % 3) + 1;

    // Night always keeps the lamp OFF -> 0 photosynthetic oxygen bubbles
    if (state.isNightTime) {
      return 0;
    }

    // Use pure scientific model if available (temperature + distance + species coupled)
    if (typeof window !== "undefined" && window.PhotosynthesisModel && window.PhotosynthesisModel.generateTrialCount) {
      const val = window.PhotosynthesisModel.generateTrialCount(distKey, trialSlot, plantSpecies, {
        species: plantSpecies,
        isNight: state.isNightTime,
        tempC: state.liveWaterTemp,
      });
      prevCounts.push(val);
      if (prevCounts.length > 3) prevCounts.shift();
      state.trialVariationHistory[historyKey] = prevCounts;
      return val;
    }

    const cond = LIGHT_CONDITIONS.find((c) => c.key === String(distKey)) || LIGHT_CONDITIONS[0];
    const range =
      (cond.rangesByPlant && cond.rangesByPlant[plantSpecies]) || cond.rangesByPlant.Hydrilla;
    const [minVal, maxVal] = range;

    let candidate = minVal;
    for (let attempt = 0; attempt < 12; attempt++) {
      candidate = Math.floor(minVal + Math.random() * (maxVal - minVal + 1));
      if (!prevCounts.includes(candidate) || maxVal - minVal <= 1) {
        break;
      }
    }
    prevCounts.push(candidate);
    if (prevCounts.length > 3) prevCounts.shift();
    state.trialVariationHistory[historyKey] = prevCounts;
    return candidate;
  }

  function buildBubbleScheduleFor60Seconds(totalBubbles) {
    // Distributes `totalBubbles` events across seconds 1..60 so live counter & SVG bubbles match 1-to-1
    const schedule = new Array(61).fill(0);
    if (totalBubbles <= 0) return schedule;
    for (let i = 0; i < totalBubbles; i++) {
      const baseSec = Math.min(
        60,
        Math.max(1, Math.round(((i + 0.5) / totalBubbles) * 59) + (i % 2 === 0 ? 0 : 1))
      );
      schedule[baseSec] += 1;
    }
    return schedule;
  }

  function startSimulationTrial() {
    stopSimulationTimer();
    const paceSelect = $("sim-pace-select");
    state.timerMode = paceSelect ? paceSelect.value : "accelerated";

    state.remainingSeconds = 60;
    state.elapsedSeconds = 0;
    state.liveBubblesCounted = 0;
    state.targetTrialBubbles = generateControlledTrialBubbleCount(
      state.selectedPlant,
      state.selectedDistance
    );
    state.bubbleSchedule = buildBubbleScheduleFor60Seconds(state.targetTrialBubbles);
    state.activeSvgBubbles = [];
    clearSvgBubbles();

    state.timerRunning = true;
    state.timerPaused = false;
    updateTimerControlsUI();
    updateTimerDisplayUI();

    const banner = $("sim-completion-banner");
    if (banner) {
      banner.textContent = `Counting oxygen bubbles for ${state.selectedPlant} at ${state.selectedDistance === "dark" ? "Dark Control" : state.selectedDistance + " cm"}...`;
      banner.classList.remove("is-complete");
    }

    const tickMs = state.timerMode === "realtime" ? 1000 : 95;
    state.timerIntervalId = window.setInterval(tickSimulationSecond, tickMs);
  }

  function tickSimulationSecond() {
    if (!state.timerRunning || state.timerPaused) return;

    state.elapsedSeconds += 1;
    state.remainingSeconds = Math.max(0, 60 - state.elapsedSeconds);

    // Live water temperature simulation: Day warms with solar/lamp proximity; Night cools cold
    const isDarkCondition = state.selectedDistance === "dark" || state.isNightTime;
    if (typeof window !== "undefined" && window.PhotosynthesisModel && window.PhotosynthesisModel.calculateLiveTemperature) {
      const nextTemp = window.PhotosynthesisModel.calculateLiveTemperature(
        state.selectedDistance,
        state.elapsedSeconds,
        isDarkCondition,
        state.isNightTime
      );
      updateSimulationEnvironmentUI(nextTemp);
    }

    const scheduledNow = state.bubbleSchedule[state.elapsedSeconds] || 0;
    for (let b = 0; b < scheduledNow; b++) {
      state.liveBubblesCounted += 1;
      spawnSynchronizedSvgBubble();
    }

    updateTimerDisplayUI();

    if (state.remainingSeconds <= 0) {
      completeSixtySecondObservation();
    }
  }

  function pauseSimulationTrial() {
    if (!state.timerRunning || state.timerPaused) return;
    state.timerPaused = true;
    updateTimerControlsUI();
    if ($("sim-timer-state-badge")) {
      $("sim-timer-state-badge").textContent = `Paused at ${state.remainingSeconds} seconds`;
    }
  }

  function resumeSimulationTrial() {
    if (!state.timerRunning || !state.timerPaused) return;
    state.timerPaused = false;
    updateTimerControlsUI();
    if ($("sim-timer-state-badge")) {
      $("sim-timer-state-badge").textContent = "Observation running...";
    }
  }

  function stopSimulationTimer() {
    if (state.timerIntervalId) {
      window.clearInterval(state.timerIntervalId);
      state.timerIntervalId = null;
    }
    state.timerRunning = false;
    state.timerPaused = false;
    state.remainingSeconds = 60;
    state.elapsedSeconds = 0;
    state.liveBubblesCounted = 0;
    clearSvgBubbles();
    updateTimerControlsUI();
    updateTimerDisplayUI();
  }

  function completeSixtySecondObservation() {
    if (state.timerIntervalId) {
      window.clearInterval(state.timerIntervalId);
      state.timerIntervalId = null;
    }
    state.timerRunning = false;
    state.timerPaused = false;
    state.remainingSeconds = 0;
    state.liveBubblesCounted = state.targetTrialBubbles;

    // Record into the active table (Trial 1 -> Trial 2 -> Trial 3)
    const activeTable = getActiveSimTable();
    const row = activeTable[state.selectedDistance] || [null, null, null];
    let recordedTrialSlot = 1;
    const openIdx = row.findIndex((v) => v === null);
    if (openIdx !== -1) {
      row[openIdx] = state.targetTrialBubbles;
      recordedTrialSlot = openIdx + 1;
    } else {
      // Shift or update Trial 3 if all 3 are already filled
      row[0] = row[1];
      row[1] = row[2];
      row[2] = state.targetTrialBubbles;
      recordedTrialSlot = 3;
    }
    activeTable[state.selectedDistance] = row;

    updateTimerControlsUI();
    if ($("sim-seconds-display")) $("sim-seconds-display").textContent = "0 seconds";
    if ($("sim-timer-state-badge")) {
      $("sim-timer-state-badge").textContent = "Observation complete — 60 seconds.";
    }
    if ($("sim-timer-progress-bar")) {
      $("sim-timer-progress-bar").style.width = "100%";
    }
    if ($("sim-live-bubbles")) {
      $("sim-live-bubbles").textContent = String(state.targetTrialBubbles);
    }

    const condLabel =
      state.selectedDistance === "dark" ? "Dark Control" : `${state.selectedDistance} cm`;
    const banner = $("sim-completion-banner");
    if (banner) {
      banner.textContent = `Observation complete — 60 seconds. Recorded ${state.targetTrialBubbles} bubbles in Trial ${recordedTrialSlot} for ${condLabel} (${state.selectedPlant}).`;
      banner.classList.add("is-complete");
    }

    renderDataTablesAndGraph();
  }

  function updateTimerControlsUI() {
    const startBtn = $("sim-start-btn");
    const pauseBtn = $("sim-pause-btn");
    const resumeBtn = $("sim-resume-btn");

    if (startBtn) startBtn.disabled = state.timerRunning;
    if (pauseBtn) {
      pauseBtn.disabled = !state.timerRunning || state.timerPaused;
      pauseBtn.hidden = state.timerPaused;
    }
    if (resumeBtn) {
      resumeBtn.hidden = !state.timerPaused;
    }
  }

  function updateTimerDisplayUI() {
    const secEl = $("sim-seconds-display");
    const badgeEl = $("sim-timer-state-badge");
    const barEl = $("sim-timer-progress-bar");
    const liveEl = $("sim-live-bubbles");

    if (secEl) {
      secEl.textContent = `${state.remainingSeconds} ${state.remainingSeconds === 1 ? "second" : "seconds"}`;
    }
    if (badgeEl && state.timerRunning && !state.timerPaused) {
      badgeEl.textContent = `Observing (${state.elapsedSeconds}s / 60s elapsed)`;
    } else if (badgeEl && !state.timerRunning && state.remainingSeconds === 60) {
      badgeEl.textContent = "Ready to start 60-second run";
    }
    if (barEl) {
      const pct = Math.min(100, Math.round((state.elapsedSeconds / 60) * 100));
      barEl.style.width = `${pct}%`;
    }
    if (liveEl) {
      liveEl.textContent = String(state.liveBubblesCounted);
    }
  }

  // ==========================================================================
  // 8. REALISTIC UNDERWATER SWAY & SYNCHRONIZED BUBBLE ANIMATION
  // ==========================================================================
  function spawnSynchronizedSvgBubble() {
    const layer = $("sim-bubbles-layer");
    if (!layer) return;
    const profile = PLANT_PROFILES[state.selectedPlant] || PLANT_PROFILES.Hydrilla;
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    // Variable bubble size (r = 2.6 to 5.6 px)
    const radius = Number((2.6 + Math.random() * 3.0).toFixed(1));
    const startX = 621 + (Math.random() * 12 - 6);
    const startY = profile.bubbleOriginY;

    circle.setAttribute("cx", String(startX));
    circle.setAttribute("cy", String(startY));
    circle.setAttribute("r", String(radius));
    circle.setAttribute("fill", "url(#o2BubbleGrad)");
    layer.appendChild(circle);

    state.activeSvgBubbles.push({
      el: circle,
      x: startX,
      y: startY,
      r: radius,
      vy: 1.35 + Math.random() * 0.75,
      wobbleOffset: Math.random() * Math.PI * 2,
    });
  }

  function clearSvgBubbles() {
    state.activeSvgBubbles = [];
    const layer = $("sim-bubbles-layer");
    if (layer) layer.innerHTML = "";
  }

  function startUnderwaterSwayAnimation() {
    if (state.swayAnimFrameId) return;

    function stepAnimation() {
      state.swayPhase += 0.035;
      const swayDeg = Math.sin(state.swayPhase) * 1.65;
      const bobY = Math.cos(state.swayPhase * 0.85) * 1.4;

      const hydrillaG = $("plant-visual-hydrilla");
      const elodeaG = $("plant-visual-elodea");
      const hyacinthG = $("plant-visual-hyacinth");

      if (hydrillaG && state.selectedPlant === "Hydrilla") {
        hydrillaG.setAttribute("transform", `rotate(${swayDeg.toFixed(2)} 627 302)`);
      }
      if (elodeaG && state.selectedPlant === "Elodea") {
        elodeaG.setAttribute("transform", `rotate(${(swayDeg * 0.85).toFixed(2)} 627 302)`);
      }
      if (hyacinthG && state.selectedPlant === "Water Hyacinth") {
        hyacinthG.setAttribute(
          "transform",
          `translate(0, ${bobY.toFixed(2)}) rotate(${(swayDeg * 0.45).toFixed(2)} 627 132)`
        );
      }

      // Animate rising synchronized oxygen bubbles
      for (let i = state.activeSvgBubbles.length - 1; i >= 0; i--) {
        const b = state.activeSvgBubbles[i];
        b.y -= b.vy;
        const curX = b.x + Math.sin(state.swayPhase * 2 + b.wobbleOffset) * 2.2;
        if (b.y <= 108) {
          if (b.el && b.el.parentNode) b.el.parentNode.removeChild(b.el);
          state.activeSvgBubbles.splice(i, 1);
        } else if (b.el) {
          b.el.setAttribute("cx", curX.toFixed(1));
          b.el.setAttribute("cy", b.y.toFixed(1));
        }
      }

      state.swayAnimFrameId = window.requestAnimationFrame(stepAnimation);
    }

    state.swayAnimFrameId = window.requestAnimationFrame(stepAnimation);
  }

  // ==========================================================================
  // 9. COMPACT 1-AT-A-TIME SEQUENTIAL ACTIVITY STEPPER (STEPS 1..6)
  // ==========================================================================
  function renderStepperUI() {
    const step = ACTIVITY_STEPS[state.currentStepIndex] || ACTIVITY_STEPS[0];
    if ($("stepper-counter-badge")) $("stepper-counter-badge").textContent = step.stepLabel;
    if ($("stepper-sp-badge")) $("stepper-sp-badge").textContent = step.lcTag;
    if ($("stepper-current-title")) $("stepper-current-title").textContent = step.partTitle;
    if ($("stepper-current-prompt")) $("stepper-current-prompt").textContent = step.prompt;

    const noteInput = $("stepper-response-input");
    if (noteInput) {
      noteInput.placeholder = step.placeholder;
      noteInput.value = state.stepNotes[step.index] || "";
    }

    document.querySelectorAll(".step-dot").forEach((dot) => {
      const idx = Number(dot.getAttribute("data-step-index"));
      dot.classList.toggle("is-active", idx === step.index);
      dot.classList.toggle("is-completed", Boolean(state.stepCompleted[idx]));
    });

    if ($("stepper-prev-btn")) $("stepper-prev-btn").disabled = step.index === 0;
    if ($("stepper-next-btn")) {
      $("stepper-next-btn").disabled = step.index === ACTIVITY_STEPS.length - 1;
    }

    const completeBtn = $("stepper-complete-btn");
    if (completeBtn) {
      completeBtn.textContent = state.stepCompleted[step.index]
        ? `✓ Step ${step.index + 1} Completed`
        : `✓ Mark Step ${step.index + 1} Complete`;
    }

    const askBtn = $("stepper-ask-biovoice-btn");
    if (askBtn) {
      askBtn.textContent = `🎙️ Ask BioVoice about ${step.spCode}`;
    }
    if ($("comp-sp-label")) $("comp-sp-label").textContent = step.spCode;

    // Sync BioVoice Support Point selector
    state.supportPoint = step.sp;
    const spSelect = $("support-point-select");
    if (spSelect && spSelect.value !== step.sp) {
      spSelect.value = step.sp;
    }
    renderPromptChips();
  }

  function handleMarkStepComplete() {
    const step = ACTIVITY_STEPS[state.currentStepIndex];
    const noteEl = $("stepper-response-input");
    const noteText = (noteEl ? noteEl.value : "").trim();
    state.stepNotes[step.index] = noteText;

    const msgEl = $("stepper-validation-msg");
    if (step.requiresTrial) {
      const completedCount = countCompletedTrialsInTable(getActiveSimTable());
      if (completedCount === 0) {
        if (msgEl) {
          msgEl.hidden = false;
          msgEl.className = "stepper-validation-msg";
          msgEl.textContent =
            "Please run at least one complete 60-second observation trial above before marking Step 3 (Investigate) complete.";
        }
        return;
      }
    }

    if (noteText.length < step.minChars) {
      if (msgEl) {
        msgEl.hidden = false;
        msgEl.className = "stepper-validation-msg";
        msgEl.textContent =
          "Please write a brief scientific note or prediction in the box above before marking this step complete.";
      }
      return;
    }

    state.stepCompleted[step.index] = true;
    if (msgEl) {
      msgEl.hidden = false;
      msgEl.className = "stepper-validation-msg ok";
      msgEl.textContent = `${step.stepLabel} (${step.spCode}) marked complete!`;
    }
    renderStepperUI();
  }

  // ==========================================================================
  // 10. DATA TABLE (BELOW SIMULATION) & GRAPH (BELOW DATA TABLE)
  // ==========================================================================
  function renderDataTablesAndGraph() {
    const simTbody = $("sim-data-tbody");
    const physTbody = $("physical-data-tbody");
    const activeTable = getActiveSimTable();

    if (simTbody) {
      simTbody.innerHTML = LIGHT_CONDITIONS.map((cond) => {
        const trials = activeTable[cond.key] || [null, null, null];
        const mean = computeMean(trials);
        const completed = trials.filter((v) => typeof v === "number").length;
        const statusText =
          completed === 0
            ? '<span class="cell-empty">Not yet performed</span>'
            : completed < 3
            ? `<span class="status-pill">${completed} of 3 trials recorded</span>`
            : `<span class="status-pill assigned">Complete (3/3 trials)</span>`;

        return `
          <tr>
            <td><strong>${cond.label}</strong></td>
            <td>${cond.lux.toLocaleString()} lx</td>
            <td class="${trials[0] === null ? "cell-empty" : "cell-recorded"}">${trials[0] === null ? "—" : trials[0]}</td>
            <td class="${trials[1] === null ? "cell-empty" : "cell-recorded"}">${trials[1] === null ? "—" : trials[1]}</td>
            <td class="${trials[2] === null ? "cell-empty" : "cell-recorded"}">${trials[2] === null ? "—" : trials[2]}</td>
            <td class="${mean === null ? "cell-empty" : "cell-mean"}">${mean === null ? "—" : mean.toFixed(1)}</td>
            <td>${statusText}</td>
          </tr>
        `;
      }).join("");
    }

    if (physTbody) {
      physTbody.innerHTML = LIGHT_CONDITIONS.map((cond) => {
        const row = state.physicalTable[cond.key] || { trials: [null, null, null], temp: "26.0" };
        const mean = computeMean(row.trials);
        return `
          <tr>
            <td><strong>${cond.label}</strong></td>
            ${[0, 1, 2]
              .map(
                (idx) => `
              <td>
                <input
                  type="number"
                  min="0"
                  max="150"
                  class="phys-trial-input"
                  data-cond="${cond.key}"
                  data-trial-idx="${idx}"
                  value="${row.trials[idx] === null ? "" : row.trials[idx]}"
                  placeholder="—"
                  style="width:72px;padding:0.28rem 0.45rem;"
                />
              </td>
            `
              )
              .join("")}
            <td class="${mean === null ? "cell-empty" : "cell-mean"}">${mean === null ? "—" : mean.toFixed(1)}</td>
            <td>26.0 °C</td>
          </tr>
        `;
      }).join("");

      physTbody.querySelectorAll(".phys-trial-input").forEach((inp) => {
        inp.addEventListener("change", (e) => {
          const ck = e.target.getAttribute("data-cond");
          const ti = Number(e.target.getAttribute("data-trial-idx"));
          const raw = e.target.value.trim();
          state.physicalTable[ck].trials[ti] = raw === "" ? null : Math.max(0, Number(raw));
          renderDataTablesAndGraph();
        });
      });
    }

    renderGraphBelowTable();
  }

  function renderGraphBelowTable() {
    const svg = $("sim-graph-svg");
    const statusBadge = $("graph-status-badge");
    if (!svg) return;

    const isPhysical = state.tableMode === "physical";
    const activeTable = getActiveSimTable();
    const points = LIGHT_CONDITIONS.map((cond, idx) => {
      const trials = isPhysical
        ? (state.physicalTable[cond.key] || {}).trials
        : activeTable[cond.key];
      const mean = computeMean(trials);
      return {
        cond,
        idx,
        mean,
      };
    });

    const validPoints = points.filter((p) => p.mean !== null);
    if (statusBadge) {
      statusBadge.textContent =
        validPoints.length === 0
          ? "Complete a 60-second trial to plot data points"
          : `Plotting ${validPoints.length} of 5 conditions (${state.selectedPlant})`;
    }

    const padL = 68;
    const padR = 36;
    const padT = 28;
    const padB = 48;
    const plotW = 760 - padL - padR;
    const plotH = 280 - padT - padB;
    const maxY = 50;

    let gridHtml = "";
    for (let yVal = 0; yVal <= maxY; yVal += 10) {
      const yPos = padT + plotH - (yVal / maxY) * plotH;
      gridHtml += `
        <line x1="${padL}" y1="${yPos}" x2="${760 - padR}" y2="${yPos}" stroke="#e2e8f0" stroke-width="1" />
        <text x="${padL - 10}" y="${yPos + 4}" text-anchor="end" font-size="11" fill="#64748b" font-family="JetBrains Mono, monospace">${yVal}</text>
      `;
    }

    const xPositions = points.map((_, i) => padL + (i * plotW) / (points.length - 1));
    let xLabelsHtml = points
      .map(
        (p, i) => `
        <text x="${xPositions[i]}" y="${280 - 16}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">${p.cond.shortLabel}</text>
      `
      )
      .join("");

    let barsAndLineHtml = "";
    const polyCoords = [];

    points.forEach((p, i) => {
      if (p.mean !== null) {
        const x = xPositions[i];
        const y = padT + plotH - (Math.min(maxY, p.mean) / maxY) * plotH;
        const barH = padT + plotH - y;
        polyCoords.push(`${x},${y}`);
        barsAndLineHtml += `
          <rect x="${x - 22}" y="${y}" width="44" height="${barH}" rx="5" fill="rgba(16, 185, 129, 0.22)" stroke="#10b981" stroke-width="1.5" />
          <circle cx="${x}" cy="${y}" r="5.5" fill="#047857" stroke="#ffffff" stroke-width="2" />
          <text x="${x}" y="${y - 10}" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46" font-family="JetBrains Mono, monospace">${p.mean.toFixed(1)}</text>
        `;
      }
    });

    if (polyCoords.length >= 2) {
      barsAndLineHtml =
        `<polyline points="${polyCoords.join(" ")}" fill="none" stroke="#059669" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />` +
        barsAndLineHtml;
    }

    if (validPoints.length === 0) {
      barsAndLineHtml += `
        <text x="395" y="142" text-anchor="middle" font-size="13" font-weight="700" fill="#64748b">
          No trials recorded yet — Run a 60-second observation above to plot your experimental data.
        </text>
      `;
    }

    svg.innerHTML = `
      ${gridHtml}
      <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="#94a3b8" stroke-width="1.5" />
      <line x1="${padL}" y1="${padT + plotH}" x2="${760 - padR}" y2="${padT + plotH}" stroke="#94a3b8" stroke-width="1.5" />
      <text x="18" y="145" transform="rotate(-90 18 145)" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">
        Mean Bubbles / 60 Seconds
      </text>
      ${xLabelsHtml}
      ${barsAndLineHtml}
    `;
  }

  // ==========================================================================
  // 11. AUTOMATIC LANGUAGE DETECTION (EN / FIL / CEB + CODE-SWITCHING)
  // ==========================================================================
  function detectLanguageUtterance(text, mode) {
    if (mode && mode !== "auto" && ["en-PH", "fil-PH", "ceb-PH"].includes(mode)) {
      const manualLabels = {
        "en-PH": "English (Manual)",
        "fil-PH": "Filipino (Manual)",
        "ceb-PH": "Cebuano / Bisaya (Manual)",
      };
      return { code: mode, label: manualLabels[mode] || "English" };
    }

    const cleaned = String(text || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s\-']/g, " ");
    const tokens = cleaned.split(/\s+/).filter(Boolean);

    const cebMarkers = new Set([
      "ngano", "nganong", "unsa", "unsay", "unsaon", "adunay", "naay", "naa",
      "kaayo", "tanom", "kahayag", "ngitngit", "duol", "layo", "kini", "kana",
      "niini", "gihapon", "diay", "mao", "dili", "wala", "walay", "daghan",
      "daghang", "gamay", "kon", "ug", "nga", "man", "bula", "tubig", "unsaon",
      "mahitabo", "tungod", "kay", "pila", "ipatin-aw", "pasabot"
    ]);
    const filMarkers = new Set([
      "bakit", "paano", "ano", "anong", "kapag", "halaman", "liwanag", "dilim",
      "malapit", "malayo", "dahil", "kasi", "yung", "iyong", "naman", "po",
      "opo", "ba", "kaya", "marami", "maraming", "konti", "kaunti", "walang",
      "ito", "iyan", "nangyayari", "ibig", "sabihin", "tungkol", "nakakaapekto",
      "masyadong", "habang", "para"
    ]);

    let cebScore = 0;
    let filScore = 0;

    tokens.forEach((tok) => {
      if (cebMarkers.has(tok)) {
        cebScore += ["ngano", "nganong", "unsa", "unsay", "unsaon", "adunay", "naay", "tanom", "kahayag", "ngitngit", "dili", "kaayo", "ug"].includes(tok) ? 2 : 1;
      }
      if (/^(mu-|mo-|nag-|mag-|makapahimo)/.test(tok)) {
        cebScore += 2;
      }
      if (filMarkers.has(tok)) {
        filScore += ["bakit", "paano", "anong", "kapag", "halaman", "liwanag", "dilim", "malapit", "malayo", "dahil", "kasi", "yung", "nangyayari"].includes(tok) ? 2 : 1;
      }
    });

    if (cebScore > filScore && cebScore >= 2) {
      return { code: "ceb-PH", label: "Cebuano (Bisaya)" };
    }
    if (filScore > cebScore && filScore >= 2) {
      return { code: "fil-PH", label: "Filipino" };
    }
    if (cebScore >= 2 && cebScore === filScore) {
      return { code: "ceb-PH", label: "Cebuano (Bisaya)" };
    }
    return { code: "en-PH", label: "English" };
  }

  // ==========================================================================
  // 12. MULTI-TURN CONVERSATIONAL BIOVOICE COGNITIVE TUTOR (APPENDIX H)
  // ==========================================================================
  const IDEA_KNOWLEDGE_BASE = {
    I1: {
      title: "Why Plants Need Light",
      en: {
        H: "Think of green chlorophyll pigments in the thylakoid like tiny solar antennas passing light energy to Photosystem II. When the lamp is switched off, does Photosystem II get light energy to split water apart?",
        C: "Here's the simple idea: chlorophyll pigments in chloroplast thylakoids absorb red and blue light and transfer excitation energy to Photosystem II, where the water-splitting complex splits water—releasing O₂ and helping generate ATP and NADPH for making glucose!",
        E: "Think of photosynthesis like a solar-powered kitchen! Chlorophyll pigments in the chloroplast thylakoids act like light-harvesting antennas that absorb light and pass energy to Photosystem II and Photosystem I. At Photosystem II, water molecules are split (photolysis) to release the simulated oxygen bubbles you count while electron transport drives ATP and NADPH formation to build glucose in the Calvin cycle.",
      },
      fil: {
        H: "Isipin mong parang maliliit na solar panel ang green chlorophyll sa loob ng dahon. Kapag patay ang lamp, may enerhiya ba itong makukuha para hatiin ang tubig?",
        C: "Ganito lang kasimple: ang chlorophyll ay parang solar panel ng halaman. Kapag tinamaan ito ng liwanag mula sa lamp, nagkakaroon ito ng sapat na enerhiya para hatiin ang tubig—at diyan nagsisimula ang paggawa ng pagkain at oxygen!",
        E: "Isipin mong parang solar-powered na kusina ang photosynthesis! Ang green chlorophyll sa dahon ang nagsisilbing maliliit na solar panel. Kapag tumama ang liwanag ng lamp dito, binibigyan nito ng lakas ang halaman para hatiin ang tubig—ang prosesong tinatawag na photolysis. Dito lumalabas ang nakikita mong oxygen bubbles, habang nag-iipon ito ng enerhiya para makagawa ng glucose!",
      },
      ceb: {
        H: "Hunahunaa nga ang green chlorophyll murag gagmayng solar panel sulod sa dahon. Kon palong ang suga, naa bay enerhiya nga mosulod aron mabahin ang tubig?",
        C: "Ingon ani lang ni kasayon: ang chlorophyll murag solar panel sa tanom. Kon maigo kini sa kahayag gikan sa lamp, makakuha kini og kusog aron mapikas ang tubig—ug diha magsugod ang paghimo og oxygen ug pagkaon!",
        E: "Hunahunaa nga murag solar-powered kitchen ang photosynthesis! Ang green chlorophyll mao ang gagmayng solar panel sa dahon. Kon moigo ang kahayag, gamiton niini ang enerhiya aron pikas-pikason ang tubig—gitawag ni og photolysis. Mao na ang mopagawas og oxygen bubbles nga imong makita, samtang magtigom og kusog para makahimo og asukar nga glucose!",
      },
    },
    I2: {
      title: "Why Counting Bubbles Shows the Rate",
      en: {
        H: "Watch the little gas bubbles floating up from the cut stem! Since the plant releases one specific gas every time it splits water with light, counting them for 60 seconds tells you how fast what process is happening?",
        C: "Every bubble rising from the Hydrilla shoot is oxygen gas escaping as a side product when light splits water inside the leaves. So more bubbles in 60 seconds simply means photosynthesis is running faster!",
        E: "Great question! When chlorophyll captures light, the leaf uses that energy to split water into building blocks it needs—and oxygen gas is left over. Underwater, that leftover oxygen forms tiny visible bubbles rising from the cut stem! By timing exactly 60 seconds and counting those bubbles, we turn an invisible cellular reaction into something easy to measure and compare across lamp distances!",
      },
      fil: {
        H: "Panoorin ang maliliit na bula na umaakyat mula sa pinutol na tangkay! Dahil lumalabas ang gas na ito tuwing hinahati ang tubig gamit ang ilaw, ano ang ipinapakita ng bilang ng bula sa 60 seconds?",
        C: "Bawat bulang umaakyat mula sa Hydrilla ay oxygen gas na nabubuo kapag hinati ng liwanag ang tubig. Kaya mas maraming bula sa 60 seconds, ibig sabihin ay mas mabilis tumatakbo ang photosynthesis!",
        E: "Magandang obserbasyon! Kapag ginagamit ng dahon ang liwanag para hatiin ang tubig, may sobrang oxygen gas na lumalabas. Sa ilalim ng tubig, nagiging maliliit na bula ito mula sa tangkay! Kaya kapag binilang natin ito sa loob ng 60 seconds, madali nating nasusukat kung gaano kabilis nagaganap ang photosynthesis sa bawat distansya.",
      },
      ceb: {
        H: "Tan-awa ang gagmayng bula nga mosaka gikan sa putol nga tangkay! Matag higayon nga mapikas ang tubig tungod sa kahayag, usa ka gas ang mogawas. Unsa man ang gipakita sa kadaghanon sa bula sulod sa 60 seconds?",
        C: "Ang matag bula nga mosaka gikan sa Hydrilla kay oxygen gas nga sobra inig pikas sa tubig. Busa, kon mas daghang bula sulod sa 60 seconds, pasabot ana mas paspas ang photosynthesis!",
        E: "Nindot nga pangutana! Kon gamiton sa tanom ang kahayag aron pikason ang tubig, naay sobrang oxygen gas nga mogawas. Ilawom sa tubig, mahimo kining gagmayng bula sa tangkay! Pinaagi sa pag-ihap sa bula sulod sa 60 seconds, dali nato masukod ug matandi kon unsa kapaspas ang photosynthesis sa matag gilay-on sa suga.",
      },
    },
    I3: {
      title: "Why Lamp Distance Changes Bubble Speed",
      en: {
        H: "Picture a flashlight shining on a wall: when you step back from 10 cm to 40 cm, does the light stay tightly focused on the plant, or does it spread out thinner?",
        C: "Think of a flashlight! At 10 cm (2,500 lx), light hits the plant in a tight, super-bright beam. When you slide the lamp back to 40 cm (156 lx), that same light spreads wide and thin—so fewer light packets hit the leaves each second, making bubbles slow way down!",
        E: "Picture shining a flashlight onto your notebook. Hold it close at 10 cm (2,500 lux), and all the brightness hits one small spot—giving chlorophyll plenty of energy to churn out roughly 39 to 45 bubbles per minute! Now pull that lamp back to 20 cm (625 lux) or all the way to 40 cm (156 lux). Because light spreads outward in two directions—wider AND taller—doubling the distance drops brightness to one-fourth! With way dimmer light hitting the leaf, water splits slower and bubble count drops cleanly.",
      },
      fil: {
        H: "Isipin mong may hawak kang flashlight: kapag inilayo mo ito mula 10 cm papuntang 40 cm, naiipon ba ang liwanag sa dahon o kumakalat ito at humihina?",
        C: "Parang flashlight lang iyan! Sa 10 cm (2,500 lx), tutok na tutok ang malakas na ilaw sa halaman. Pagdating sa 40 cm (156 lx), kumakalat na nang malawak ang ilaw kaya mas kaunting liwanag ang nakakaabot sa dahon—at bumabagal din ang paglabas ng mga bula!",
        E: "Isipin mong tumututok ka ng flashlight sa papel. Kapag malapit sa 10 cm (2,500 lux), siksik ang liwanag sa isang lugar kaya nakakagawa ito ng mga 39 hanggang 45 bubbles kada 60 seconds! Pero kapag inilayo sa 20 cm (625 lux) hanggang 40 cm (156 lux), kumakalat ang liwanag sa mas malaking espasyo kaya nagiging mas mahina ang sikat sa bawat dahon—at bumababa nang malinaw ang bilang ng bula.",
      },
      ceb: {
        H: "Hunahunaa ang flashlight nga gitutok sa bungbong: kon imong ilayo gikan sa 10 cm ngadto sa 40 cm, magpabilin bang kusog ang kahayag o mokatag ug mohinay na?",
        C: "Murag flashlight ra gyud na! Sa 10 cm (2,500 lx), nakapokus kaayo ang hayag sa tanom. Kon ilayo sa 40 cm (156 lx), mokatag ang kahayag sa dako nga lugar maong mas gamay nga hayag ang moigo sa dahon—ug mohinay pud ang bula!",
        E: "Hunahunaa nga nagtutok ka og flashlight sa notebook. Kon duol sa 10 cm (2,500 lux), tipon kaayo ang kahayag sa usa ka lugar maong makahimo og mga 39 hangtod 45 ka bula sa usa ka minuto! Kon ilayo ngadto sa 20 cm (625 lux) o 40 cm (156 lux), mokatag ang kahayag sa gilapdon ug gitas-on maong mokunhod dayon ang kusog niini ngadto sa dahon ug mogamay ang bula.",
      },
    },
    I4: {
      title: "Why We Need the Dark Control",
      en: {
        H: "If everything else—the plant, water temperature, and baking soda water—stays identical when the lamp goes completely off, what does getting 0 bubbles in the dark prove?",
        C: "The Dark Control (0 lx) is our 'just-to-be-sure' baseline check! When the lamp shuts off and bubbles stop right away even though water and carbon dioxide are still there, it proves the bubbles in your lit runs really came from light-driven photosynthesis!",
        E: "Every good science test needs a baseline comparison—that's what our Dark Control (0 lux, held at 26.0 °C) does! Here we keep the same Hydrilla shoot, the same 0.2% sodium bicarbonate solution, and the exact same 60-second timer, with light switched off (0 lx). Simulated bubble counts drop immediately to 0–1 bubbles per 60 s (and 0 in cold 18.5 °C Night mode), showing that the lit bubbles depend on light-driven photosynthesis while cellular respiration continues quietly.",
      },
      fil: {
        H: "Kung pareho pa rin ang halaman, tubig, at NaHCO₃ pero patay na ang lamp, ano ang pinapatunayan kung biglang maging halos zero ang bubbles?",
        C: "Ang Dark Control (0 lx) ang nagsisilbing baseline comparison natin! Dahil humihinto ang mga bula pagkatay ng ilaw kahit nariyan pa ang tubig at CO₂, siguradong liwanag talaga ang nagpapagana sa paggawa ng oxygen bubbles!",
        E: "Sa anumang eksperimento, kailangan ng baseline comparison—iyon ang trabaho ng Dark Control (0 lux). Pareho pa rin ang halaman, ang 0.2% NaHCO₃ na tubig, at ang 60 seconds, pero pinatay natin ang ilaw. Agad bumabagsak sa 0 hanggang 2 bubbles lang! Pinatutunayan nito na ang nakitang bula ay hindi basta bula ng tubig kundi dulot talaga ng liwanag.",
      },
      ceb: {
        H: "Kon pareho ra gihapon ang tanom, tubig, ug NaHCO₃ pero gipalong ang suga, unsay mapamatud-an kon mohunong o halos mawala ang mga bula?",
        C: "Ang Dark Control (0 lx) mao ang atong baseline test! Tungod kay mohunong man ang bula inig palong sa suga bisan naa gihapon ang tubig ug CO₂, nagpamatuod ni nga kahayag gyud ang nagpadagan sa paghimo og oxygen bubbles!",
        E: "Ang matag maayong eksperimento nanginahanglan og baseline comparison—mao kana ang Dark Control (0 lux). Pareho ra ang Hydrilla, ang 0.2% NaHCO₃ sa tubig, ug ang 60 seconds, apan walay suga. Inig ka ngitngit, mahimong 0 hangtod 2 na lang ang bula—nga nagpamatuod nga gikan gyud sa kahayag ang mga bula nga imong naihap!",
      },
    },
    I5: {
      title: "Why the Graph Levels Off at High Light (Bottleneck)",
      en: {
        H: "Think about a busy burger kitchen: even if you turn on four times brighter ceiling lights, can the cooks flip burgers four times faster if they only have so many buns or hands?",
        C: "Even when light jumps 4 times brighter from 20 cm (625 lx) to 10 cm (2,500 lx), the leaf's food-making workers (enzymes) and carbon dioxide supply already reach top speed! Whatever runs out or hits max capacity first acts as a bottleneck—called a limiting factor.",
        E: "Picture a tiny bakery! Between 20 cm (625 lux) and 10 cm (2,500 lux), light energy becomes four times stronger—yet bubbles don't jump four times higher! Why? Because the chlorophyll 'solar panels' are already working at full blast! Now the overall speed is bottlenecked by other ingredients: how fast dissolved carbon dioxide reaches the cells and how quickly helper enzymes inside the leaf can assemble sugar. Scientists call that flattening plateau 'light saturation,' and the bottleneck item is the limiting factor!",
      },
      fil: {
        H: "Isipin mong parang kusina: kahit gawin mong apat na beses mas maliwanag ang ilaw sa kisame, bibilis din ba nang apat na beses ang luto kung limitado lang ang kamay ng tagaluto at sangkap?",
        C: "Kahit lumakas nang apat na beses ang liwanag mula 20 cm (625 lx) tungong 10 cm (2,500 lx), umaabot na sa pinakamabilis nilang kaya ang mga helper enzymes at suplay ng dissolved CO₂! Iyon ang bottleneck o tinatawag nating limiting factor.",
        E: "Parang panaderya lang iyan! Mula 20 cm (625 lux) papuntang 10 cm (2,500 lux), sobrang dami nang ilaw ang dumating, pero hindi na tumataas nang apat na beses ang bula. Puno na kasi ang kapasidad ng solar panels sa dahon, kaya nagkakaroon ng bottleneck sa dami ng dissolved CO₂ at bilis ng enzymes sa loob—iyan ang tinatawag nating light saturation at limiting factor!",
      },
      ceb: {
        H: "Hunahunaa ang usa ka kusina: bisan pag pil-on nimo og ka-upat kakusog ang suga, mopaspas ba og ka-upat ang pagluto kon limitado ra ang kamot sa kusinero ug ang sagol?",
        C: "Bisan og ni-upat ka pilo ang kahayag gikan 20 cm (625 lx) ngadto sa 10 cm (2,500 lx), puno na sa ilang kinapaspasan ang enzymes sa tanom ug ang suplay sa dissolved CO₂! Kana nga limitasyon mao ang gitawag nga limiting factor.",
        E: "Murag panaderya ra gyud! Gikan sa 20 cm (625 lux) padulong sa 10 cm (2,500 lux), sobra na kadaghan ang kahayag, apan dili mo-upat ka pilo ang bula. Ngano man? Kay abot na sa kinatumyan ang trabaho sa chlorophyll, busa ang suplay sa CO₂ ug ang katulinon sa enzymes na ang mahimong bottleneck—gitawag ni sa science nga light saturation!",
      },
    },
    I6: {
      title: "Why We Repeat 3 Trials & Use the Mean",
      en: {
        H: "If you measure a friend's basketball free throws, would you trust just 1 shot or average 3 rounds? Why might a living Hydrilla plant vary a little from minute to minute?",
        C: "Living plants aren't identical robots—one minute 40 bubbles pop off the stem, the next minute 43 pop off! Taking 3 trials and averaging them (T1 + T2 + T3, divided by 3) smooths out random blips so your graph shows the real pattern.",
        E: "Because Hydrilla is a living plant, tiny random things happen every minute—like a couple of bubbles sticking briefly to a leaf before floating up, giving 40 bubbles once and 43 the next time! If you only trusted 1 trial, you might get fooled by a lucky or slow minute. Running 3 repeated trials and finding the Mean—adding Trial 1 plus Trial 2 plus Trial 3 and dividing by 3—gives a fair, steady score you can trust on your graph!",
      },
      fil: {
        H: "Kung titignan mo ang score ng basketball player, sapat na ba ang 1 tira lang o mas mainam ang average ng 3 subok? Bakit nagbabago nang konti ang bula ng buhay na halaman bawat minuto?",
        C: "Hindi robot ang buhay na Hydrilla—minsan 40 bubbles sa isang minuto, minsan 43! Kaya kumukuha tayo ng 3 trials at kinukwenta ang Mean (T1 + T2 + T3, divided by 3) para mawala ang tsamba at makita ang totoong trend.",
        E: "Dahil buhay na halaman ang Hydrilla, natural lang na magbago nang konti ang labas ng bula—halimbawa, may ilang bulang dumidikit saglit sa dahon bago umakyat! Kaya kung 1 trial lang, pwedeng malinlang tayo ng konting swerte o bagal. Sa pagkuha ng 3 trials at pag-average gamit ang Mean—(T1 + T2 + T3) ÷ 3—mas tumpak at patas ang ipapakita ng ating graph!",
      },
      ceb: {
        H: "Kon mosukod ka og basketball free throws, mosalig ka ba sa 1 ka itsa ra o sa average sa 3 ka suway? Nganong maglahi-lahi man og gamay ang ihap sa bula sa buhing Hydrilla matag minuto?",
        C: "Dili robot ang buhing tanom—usahay 40 ka bula, sunod minuto 43! Mao nga maghimo ta og 3 ka trials ug kuhaon ang Mean (T1 + T2 + T3, divided by 3) aron makuha ang tinuod nga pattern sa imong graph.",
        E: "Tungod kay buhing tanom ang Hydrilla, normal ang gamay nga kalainan matag minuto—pananglitan naay bula nga mopilit una kadiyot sa dahon sa dili pa molutaw! Kon usa ra ka trial, basin matsansingan og taas o ubos ra kaayo. Pero kon 3 ka trials ug kuhaon ang Mean gamit ang (T1 + T2 + T3) ÷ 3, lig-on ug kasaligan ang atong resulta!",
      },
    },
    I7: {
      title: "Understanding Your Experimental Variables (Fair Test)",
      en: {
        H: "Notice what stays fixed in our setup and what changes when you slide the lamp closer: lamp distance changes light strength AND slightly warms the water bath in the model—can you tell which constants stay fixed for a fair comparison?",
        C: "In our simulation: Manipulated condition = lamp distance (light intensity + mild radiant warming from 26.0 °C baseline, or Night cooling); Dependent variable = simulated O₂ bubbles per 60 s; Controlled constants = same Hydrilla shoot, 0.2% NaHCO₃, white LED + heat filter, and 60-second timer!",
        E: "Let's distinguish the variables cleanly! First, moving the lamp (10, 20, 30, 40 cm, or Dark) manipulates illuminance and, in this coupled model, also adds slight proximity warming (up to ~27.4 °C in 60 s at 10 cm, compared with 26.0 °C in Dark Control and 18.5 → 18.1 °C in Night mode). Second, the Dependent Variable is the simulated oxygen bubbles counted in 60 seconds. Third, Controlled Constants stay identical across runs: the same plant specimen, 0.2% NaHCO₃ dissolved CO₂ buffer, LED lamp with heat filter, and 60-second timer.",
      },
      fil: {
        H: "Isipin mong binago mo na ang distansya ng lamp, tapos pinalamig mo pa ang tubig nang sabay—malalaman mo pa ba kung alin ang nagpababa ng bubbles?",
        C: "Madali lang tandaan ang tatlong variables: Independent Variable = ang BINABAGO mo (distansya ng lamp); Dependent Variable = ang SINUSUKAT mo (bilang ng oxygen bubbles); Constant Variables = ang HINDI PINAPALITAN (halaman, 0.2% NaHCO₃, 60 seconds, at kontroladong temperatura) para patas ang eksperimento!",
        E: "Hatiin natin nang simple ang tatlong variables! Una, Independent Variable ang iisang bagay na ikaw ang pumipili o nagbabago—dito, ang distansya ng lamp (10 hanggang 40 cm o Dark). Pangalawa, Dependent Variable ang resultang binibilang mo—ang oxygen bubbles sa 60 seconds, dahil nakadepende ito sa liwanag! Pangatlo, Constant Variables ang lahat ng pinanatiling pareho tulad ng halaman, 0.2% NaHCO₃ (pinagkukunan ng dissolved CO₂), at 60 seconds timer para maging patas at malinaw ang test.",
      },
      ceb: {
        H: "Hunahunaa kon imong gilayo ang suga UNYA gipabugnaw pa gyud nimo ang tubig sa parehong higayon—mahibal-an pa ba nimo kon asa anang duha ang nakapahinay sa bula?",
        C: "Sayon ra kaayo hinumdoman ang tulo ka variables: Independent = imong GIUSAB (gilay-on sa suga); Dependent = imong GISUKOD (ihap sa oxygen bubbles); Constant = GIPABILIN NGA PAREHO (tanom, 0.2% NaHCO₃, 60 seconds, ug kontroladong temperatura) aron patas ang eksperimento!",
        E: "Atong sabton sa pinakasayon nga paagi ang tulo ka variables! Una, Independent Variable ang usa ra ka butang nga imong tuyoon og usab—ang gilay-on sa suga (10, 20, 30, 40 cm, o Dark). Ikaduha, Dependent Variable ang resulta nga imong giihap—ang kadaghanon sa oxygen bubbles sulod sa 60 seconds. Ikatulo, Constant Variables ang tanang gipabilin nga pareho: ang parehong tanom, 0.2% NaHCO₃ (tinubdan sa CO₂), ug 60 seconds timer aron seguradong kahayag ra ang hinungdan sa kalainan!",
      },
    },
    I8: {
      title: "How Light Turns Into Plant Food (2 Stages)",
      en: {
        H: "Photosynthesis works like a two-room workshop inside the chloroplast! Stage 1 catches light to charge up tiny energy batteries—what happens in Stage 2 inside the surrounding fluid?",
        C: "Think of a chloroplast as a two-part kitchen! Stage 1 (in coin-shaped stacks called thylakoids) catches light, splits water to release oxygen bubbles, and charges up two tiny energy batteries (ATP and NADPH). Stage 2 (Calvin cycle in the surrounding fluid, the stroma) uses those charged batteries to snap carbon dioxide into glucose sugar!",
        E: "Here's the cleanest way to picture what happens inside every green chloroplast cell—it's a two-step workshop! Step 1 happens on stacked green solar discs called thylakoids: light hits chlorophyll, snaps water apart so oxygen bubbles float out, and charges two tiny energy batteries called ATP and NADPH. Step 2 happens in the watery workspace around them—the stroma—and scientists call it the Calvin cycle. There, helper enzymes take those charged batteries plus dissolved carbon dioxide from the water and build real glucose sugar!",
      },
      fil: {
        H: "Parang dalawang kwartong pagawaan ang loob ng chloroplast! Sa Unang Kwarto, nangunguha ng liwanag para mag-charge ng energy batteries—ano naman ang ginagawa sa Pangalawang Kwarto?",
        C: "Isipin mong two-part kitchen ang chloroplast! Sa Stage 1 (sa thylakoids), hinahati ng liwanag ang tubig para lumabas ang oxygen bubbles at mag-charge ng maliliit na energy batteries (ATP at NADPH). Sa Stage 2 (Calvin cycle sa fluid na tinatawag na stroma), ginagamit ang mga batteries na iyon para buuin ang CO₂ tungong glucose sugar!",
        E: "Ganito ang pinakasimpleng kwento ng dalawang yugto sa loob ng chloroplast! Una, sa mga patong-patong na berdeng disc na thylakoids: sinasagap ang ilaw para hatiin ang tubig (kaya may oxygen bubbles!) at mag-charge ng dalawang energy power banks na ATP at NADPH. Pangalawa, sa likidong tinatawag na stroma: ginagamit ng Calvin cycle ang enerhiya ng ATP at NADPH para pagsama-samahin ang carbon dioxide at makabuo ng glucose na pagkain ng halaman!",
      },
      ceb: {
        H: "Murag duha ka kwarto nga factory ang sulod sa chloroplast! Sa Unang Kwarto, nag-charge og gagmayng energy batteries gamit ang kahayag—unsa may buhaton sa Ikaduhang Kwarto?",
        C: "Murag duha ka bahin nga kusina ang chloroplast! Sa Stage 1 (sulod sa thylakoids), gamiton ang kahayag aron pikason ang tubig (ug mogawas ang oxygen bubbles!) samtang mag-charge og energy batteries nga ATP ug NADPH. Sa Stage 2 (Calvin cycle sa likidong stroma), gamiton kadtong batteries ug CO₂ aron makahimo og asukar nga glucose!",
        E: "Ingon ani kasayon sabton ang duha ka lakang sulod sa chloroplast! Una, sa green solar stacks nga thylakoids: kuhaon sa chlorophyll ang kahayag, pikason ang tubig aron mogawas ang oxygen bubbles, ug mag-charge og gagmayng baterya nga ATP ug NADPH. Ikaduha, sa likido palibot niini nga gitawag og stroma: gamiton sa Calvin cycle kadtong baterya ug carbon dioxide gikan sa tubig aron makaluto og tinuod nga glucose sugar!",
      },
    },
    I9: {
      title: "Why Photosynthesis Keeps Earth Alive",
      en: {
        H: "Look outside our little beaker for a moment: what two gifts do plants produce during photosynthesis that fish, humans, and whole ecosystems depend on every single second?",
        C: "Every oxygen bubble you counted in the beaker is part of how plants keep water and air breathable—and the glucose sugar they build becomes the foundation of nearly every food chain on Earth!",
        E: "Each tiny oxygen bubble rising from Hydrilla tells a giant story! Photosynthesis hands almost every living creature on Earth two essential gifts: first, fresh oxygen gas dissolved into rivers for fish and released into the sky for humans and animals to breathe; second, stored chemical food energy (glucose) inside leaves, stems, and fruits that feeds plant-eaters, predators, and entire food webs!",
      },
      fil: {
        H: "Isipin ang labas ng beaker sandali: anong dalawang regalong ibinibigay ng mga halaman mula sa photosynthesis na kailangan ng mga isda, tao, at buong kalikasan?",
        C: "Bawat oxygen bubble na nabilang mo ang nagbibigay ng hininga sa tubig at hangin—at ang glucose na binubuo ng halaman ang pinakapundasyon ng pagkain sa halos lahat ng food webs sa mundo!",
        E: "Ang bawat munting oxygen bubble mula sa Hydrilla ay may napakalaking papel sa buhay! Nagbibigay ang photosynthesis ng dalawang pangunahing biyaya sa buong mundo: una, oxygen na kailangan ng mga isda sa tubig at ng mga tao at hayop sa paghinga; pangalawa, pagkaing glucose na nagiging enerhiya ng lahat ng halaman at hayop sa buong food chain!",
      },
      ceb: {
        H: "Hunahunaa ang kalibutan gawas sa beaker: unsang duha ka kinahanglanon nga gas ug pagkaon ang gihatag sa tanom gikan sa photosynthesis nga gisaligan sa isda, hayop, ug katawhan?",
        C: "Matag oxygen bubble nga imong naihap mao ang naghatag og ginhawa sa tubig ug kahanginan—ug ang glucose nga nahimo sa tanom mao ang sinugdanan sa enerhiya sa halos tanang food chain sa kalibutan!",
        E: "Ang matag gamayng bula gikan sa Hydrilla usa ka dakong regalo sa kinaiyahan! Duha ka kinahanglanon kaayo ang gihatag sa photosynthesis sa kalibutan: una, preskong oxygen nga gihanggab sa mga isda sa tubig ug sa katawhan sa yuta; ikaduha, pagkaon nga glucose nga mosulod sa dahon ug bunga aron pakan-on ang tibuok food web sa ecosystem!",
      },
    },
  };

  // Deep Plain-Language Concept & Variable Tutor Bank (covers specific student pain points!)
  const CONCEPT_TUTOR_TOPICS = {
    variables_all: {
      ideaCode: "I7",
      en: {
        summary: "Let's make experimental variables super clear in this coupled simulation! You manipulate the light condition (10–40 cm, Dark Control, or Night mode)—which changes illuminance and gently couples with water temperature (26.0 °C daytime start warming up to 27.4 °C over 60 s at 10 cm; 18.5 → 18.1 °C at Night). Your Dependent Variable is simulated oxygen bubbles in 60 seconds. Your Controlled Constants stay identical: same Hydrilla shoot, 0.2% NaHCO₃ dissolved CO₂ buffer, white LED + heat filter, and 60-second timer.",
        analogy: "Here's an easy everyday picture for variables: imagine baking cookies! If you want to test whether oven temperature changes crunchiness, the Independent Variable is the temperature knob YOU turn; the Dependent Variable is how crunchy the cookie turns out; and Controlled Variables are keeping the exact same dough recipe, tray, and baking time so nothing else tricks your result!"
      },
      fil: {
        summary: "Gawin nating sobrang dali ang tatlong variables! Una, Independent Variable ang iisang bagay na IKAW ang sadyang nagbabago—sa lab natin, iyan ang distansya ng lamp (10 hanggang 40 cm, o Dark/Night). Pangalawa, Dependent Variable ang binabantayan at binibilang mo bilang resulta—ang dami ng oxygen bubbles sa 60 seconds! Pangatlo, Constant o Controlled Variables ang lahat ng pare-pareho para maging fair test: parehong halaman, 0.2% NaHCO₃ na tubig para sa CO₂, 60 seconds timer, at kontroladong baseline na temperatura.",
        analogy: "Isipin mong nagtitimpla ka ng kape! Kung gusto mong i-test kung nakakatamis ang dami ng asukal: Independent Variable ang kutsara ng asukal na binabago mo; Dependent Variable ang lasa; at Constant Variables ang parehong baso, tubig, at kape para patas ang test!"
      },
      ceb: {
        summary: "Atong himuong sayon kaayo sabton ang mga variables! Una, Independent Variable ang usa ra ka butang nga IKAW ang mag-ilis-ilis—diri sa lab, kana ang gilay-on sa suga (10 hangtod 40 cm, o Dark/Night). Ikaduha, Dependent Variable ang imong sukdon o ihapon isip resulta—ang oxygen bubbles sulod sa 60 seconds! Ikatulo, Constant o Controlled Variables ang tanang pareho aron patas: parehong tanom, 0.2% NaHCO₃ para sa CO₂, 60 seconds timer, ug kontroladong temperatura.",
        analogy: "Murag magtimpla ka og juice! Kon i-test nimo ang katam-is depende sa kutsara sa asukar: ang gidaghanon sa asukar nga imong giusab mao ang Independent Variable; ang lasa mao ang Dependent Variable; ug ang parehong tubig ug baso mao ang Constant Variables!"
      }
    },
    independent_variable: {
      ideaCode: "I7",
      en: {
        summary: "The Independent Variable starts with 'I'—think 'I change this!' It's the single condition you purposely adjust in an experiment to see what happens. In our photosynthesis simulation, YOUR Independent Variable is the Light Condition—sliding the lamp to 10 cm, 20 cm, 30 cm, 40 cm, or shutting it off in Dark/Night mode!",
        analogy: "Think of it like adjusting the volume knob on a speaker—you turn the knob (Independent Variable) to see how loud the music gets!"
      }
    },
    dependent_variable: {
      ideaCode: "I2",
      en: {
        summary: "The Dependent Variable is the 'Data' you collect—it DEPENDS on the change you just made! In this Hydrilla experiment, your Dependent Variable is the number of oxygen bubbles released in 60 seconds (your photosynthesis rate). When light gets stronger, that bubble count climbs; when light dims, it drops!",
        analogy: "If Independent is turning the gas pedal in a car, Dependent is watching the speedometer needle react!"
      }
    },
    constant_variable: {
      ideaCode: "I7",
      en: {
        summary: "Controlled Constants are the conditions kept identical across runs: the same aquatic plant shoot, the same 0.2% sodium bicarbonate (NaHCO₃) dissolved CO₂ buffer, the white LED + heat filter lamp, and the 60-second clock. Note that water temperature starts at a 26.0 °C daytime baseline and shows mild lamp-distance warming in the model (up to 27.4 °C in 60 s at 10 cm), while cooling to 18.5 → 18.1 °C in Night mode—so the thermometer tracks those coupled light–temperature conditions rather than holding temperature strictly fixed!",
        analogy: "It's like two runners racing—both start at the exact same line with the same 60-second stopwatch so the race stays 100% fair!"
      }
    },
    nahco3_co2: {
      ideaCode: "I7",
      en: {
        summary: "Great question! Plants need carbon dioxide gas (CO₂) as a raw building block to make glucose sugar—just like you need flour to bake bread! Since Hydrilla lives completely underwater, it can't grab CO₂ from the air. So we mix a small 0.2% pinch of sodium bicarbonate—everyday baking soda!—into the water bath. That dissolves gently to give the plant a steady, unlimited supply of dissolved CO₂ all throughout your trials so CO₂ doesn't run out halfway.",
        analogy: "Think of 0.2% sodium bicarbonate like an underwater pantry stocked with plenty of flour (carbon dioxide), so whenever the plant gets light, it always has ingredients ready to bake sugar!"
      },
      fil: {
        summary: "Magandang tanong! Kailangan ng halaman ng carbon dioxide (CO₂) para makabuo ng pagkaing glucose. Dahil nakalubog sa tubig ang Hydrilla, hindi ito nakakahigop ng CO₂ mula sa hangin—kaya naghahalo tayo ng 0.2% sodium bicarbonate (baking soda!) sa tubig. Nagbibigay ito ng tuloy-tuloy na dissolved CO₂ para hindi maubusan ang halaman habang nag-eeksperimento!",
        analogy: "Parang laging punong pantry ng harina ang 0.2% NaHCO₃ sa ilalim ng tubig—laging handa ang CO₂ na sangkap basta may sikat ng ilaw!"
      },
      ceb: {
        summary: "Maayong pangutana! Kinahanglan sa tanom ang carbon dioxide (CO₂) isip sangkap sa paghimo og pagkaon. Tungod kay nakalubog man ang Hydrilla, dili ni makakuha og CO₂ sa hangin—maong gibutangan nato ang tubig og 0.2% sodium bicarbonate (baking soda!). Kini naghatag og steady nga dissolved CO₂ sulod sa tubig aron dili mahutdan ang tanom samtang mag-ihap ta og bula!",
        analogy: "Murag puno nga kusina sa harina ang 0.2% NaHCO₃—naay kanunay nga suplay sa CO₂ kon moigo na ang kahayag!"
      }
    },
    temperature_enzymes: {
      ideaCode: "I7",
      en: {
        summary: "Awesome observation about temperature! Inside every leaf, helper enzymes like RuBisCO assemble CO₂ into glucose and respond to temperature. In our simulation, light and temperature are coupled: Night mode turns the lamp OFF and cools water (18.5 → 18.1 °C), slowing enzymes with 0 light and 0 simulated bubbles, while Day runs start at 26.0 °C and warm mildly with lamp proximity (up to 27.4 °C in 60 s / 28.6 °C equilibrium at 10 cm), keeping enzymes active alongside high illuminance!",
        analogy: "Imagine your fingers trying to button a shirt in freezing cold water versus comfortable warm room temperature—helper enzymes work smoothly in mild warmth (~26–28 °C) and slow way down in chilly Night water (~18.5 °C)!"
      },
      fil: {
        summary: "Magandang tanong tungkol sa temperatura! Sa loob ng dahon, may maliliit na helper workers na tinatawag na enzymes (tulad ng RuBisCO) na bumubuo ng glucose. Kapag malamig ang tubig sa Night mode (~18.5 °C) at patay ang lamp, bumabagal ang galaw ng mga enzymes na ito kaya zero bubbles din. Sa Day mode, tinutulungan ng banayad na init ng lamp (~26.0–28.6 °C sa 0.2% NaHCO₃) na manatiling aktibo ang enzymes habang binabantayan ng thermometer para hindi sumobra ang init!",
        analogy: "Parang kamay na giniginaw sa yelo vs kamay sa katamtamang init—mas mabilis gumalaw ang helper enzymes sa banayad na init kaysa sa malamig na tubig!"
      },
      ceb: {
        summary: "Nindot nga pangutana bahin sa temperatura! Sulod sa dahon, naay gagmayng helper workers nga gitawag og enzymes (sama sa RuBisCO) nga naghimo og glucose. Sa bugnaw nga gabii (~18.5 °C, palong ang lamp), mohinay ni sila ug walay bula nga mahimo. Sa adlaw, ang banayad nga init gikan sa lamp (~26.0–28.6 °C sulod sa 0.2% NaHCO₃) makapabaskog sa ilang trabaho samtang gibantayan sa thermometer aron patas gihapon ang eksperimento!",
        analogy: "Murag tudlo nga nikurog sa katugnaw kumpara sa komportableng kainit—mas abtik motrabaho ang enzymes sa 26–28 °C kaysa bugnaw nga 18.5 °C!"
      }
    },
    chloroplast_parts: {
      ideaCode: "I8",
      en: {
        summary: "Let's make the inside of a chloroplast cell super simple—think of it as a two-part solar bakery! Part 1 happens inside green coin stacks called thylakoids: chlorophyll grabs light energy to snap water (H₂O) apart, letting oxygen bubbles escape while charging up two tiny biological batteries named ATP and NADPH. Part 2 happens in the clear surrounding liquid called the stroma (this stage is the Calvin cycle): helper enzymes take those charged ATP and NADPH batteries and combine them with carbon dioxide from the water to bake glucose sugar! Two stages, one connected assembly line.",
        analogy: "Stage 1 (Thylakoids) = Solar panels on the roof charging power banks (ATP & NADPH) and letting spare oxygen vent out. Stage 2 (Calvin cycle in Stroma) = Bakers inside using those charged power banks plus CO₂ flour to make glucose!"
      }
    },
    chlorophyll_green: {
      ideaCode: "I8",
      en: {
        summary: "Sunlight actually carries all the colors of the rainbow mixed together! Inside plant leaves, green chlorophyll a and chlorophyll b pigments are picky light-eaters: they eagerly drink in blue-violet and red light energy to power photosynthesis, while bouncing green light straight off back to your eyes—that's why healthy leaves look green! That also explains why white patches on variegated leaves can't make oxygen or food: they have no chlorophyll solar panels to catch those red and blue rays.",
        analogy: "Think of a red basketball jersey—it absorbs other colors and bounces red back to your eyes! Chlorophyll drinks red and blue energy for work and lets green bounce off."
      }
    },
    inverse_square_lux: {
      ideaCode: "I3",
      en: {
        summary: "Ever wonder why 20 cm gets 625 lux instead of half of 2,500 lux? It's because light doesn't just spread side-to-side when you back a lamp away—it spreads side-to-side AND up-and-down in two dimensions! So when you double the distance from 10 cm to 20 cm, the beam covers 2 × 2 = 4 times more space. Dividing 2,500 lux by 4 gives 625 lux! Triple the distance to 30 cm, and it spreads over 3 × 3 = 9 times more area (~278 lux); four times farther at 40 cm gives 1/16th brightness (~156 lux)!",
        analogy: "Imagine stretching a square piece of stretchy dough twice as wide AND twice as tall—its thickness becomes 1/4 as thick, not 1/2! Light energy thins out the exact same way."
      }
    },
    limiting_factor_plateau: {
      ideaCode: "I5",
      en: {
        summary: "Look at your graph between 20 cm and 10 cm—even though 10 cm is four times brighter (2,500 lux vs 625 lux), bubbles don't jump four times higher (~42 instead of 120)! Why? Think about a cashier line at a store: you can send 4× more shoppers through the door, but if there's only 1 cashier scanning items, checkout speed levels off! Inside Hydrilla at 10 cm, light is already overflowing—so the leaf's carbon dioxide supply (CO₂) and Calvin-cycle enzyme speed (RuBisCO) become the bottleneck, called the limiting factor. Scientists name this flat top 'light saturation.'",
        analogy: "You can plug a toaster into a power plant, but it still only toasts two slices at a time—at 10 cm, the plant's sugar-making machinery is simply running at full speed!"
      }
    },
    dark_night_respiration: {
      ideaCode: "I4",
      en: {
        summary: "Great question—plants don't actually 'sleep' or turn off living at night! Just like animals and humans, plants stay alive 24 hours a day through cellular respiration inside tiny cell powerhouses called mitochondria, which gently use a little oxygen to turn sugar into cell energy. During the Day (Lamp ON), chloroplasts make SO much fresh oxygen that extra O₂ streams out as bubbles. At Night (Lamp OFF, cold ~18.5 °C), photosynthesis stops completely—so 0 oxygen bubbles come out, while cooler mitochondria slowly sip dissolved oxygen in the water!",
        analogy: "Think of photosynthesis like a daytime solar charger pouring extra electricity into the grid, while cellular respiration is the tiny nightlight that stays quietly running 24/7!"
      }
    },
    equation_walkthrough: {
      ideaCode: "I2",
      en: {
        summary: "Let's read the photosynthesis formula without any scary symbols! On the left are the two raw ingredients: Carbon Dioxide (from 0.2% NaHCO₃ in the water) plus Water, powered by Light Energy inside green Chlorophyll. On the right are the two finished goods: Glucose Sugar (plant food!) plus Oxygen Gas—those rising bubbles you count! Put together: Water + Carbon Dioxide + Light inside Chlorophyll makes Glucose + Oxygen.",
        analogy: "Ingredients in the bowl (Water + CO₂) + Stove heat (Light in Chlorophyll) = Fresh baked bread (Glucose) + Steam rising out (Oxygen bubbles)!"
      }
    },
    plant_comparison: {
      ideaCode: "I2",
      en: {
        summary: "Such a cool comparison! Both Hydrilla and Elodea spend their entire lives completely submerged underwater—so when their leaves make oxygen, that gas gets squeezed out underwater from cut stems and leaves as bubbles you can easily count! Water Hyacinth is different: it has swollen air-filled petioles that float it RIGHT on top of the water, holding glossy leaves out in the open air. Because its photosynthetic leaves sit in the air, almost all of its oxygen drifts straight into the sky through microscopic leaf pores called stomata instead of making underwater bubbles!",
        analogy: "Hydrilla and Elodea exhale underwater like scuba divers making bubbles, while floating Water Hyacinth breathes straight into the open air above the pool!"
      }
    },
    ecosystem_value: {
      ideaCode: "I9",
      en: {
        summary: "Every bubble you count shows photosynthesis keeping our planet alive in two huge ways! First, it makes glucose sugar—the stored food energy inside leaves, stems, fruits, and roots that starts almost every food chain on Earth (from pond snails and insects all the way to us!). Second, it continuously refills oxygen in rivers for fish AND in the sky for people and animals to breathe while absorbing carbon dioxide.",
        analogy: "Without photosynthetic plants, Earth would lose both its global grocery store (glucose food) and its oxygen tank at the exact same time!"
      }
    }
  };

  // Super-simple ELIF analogy stories when student says "simpler / I don't understand / analogy"
  const SIMPLER_ANALOGY_BANK = {
    I1: "Let's make it super simple! Imagine a solar-powered fan: shine a bright lamp on its panel, and the fan spins right away; turn the lamp off, and it stops. Chlorophyll inside a green leaf works just like that solar panel—it needs light energy to wake up and split water into oxygen bubbles!",
    I2: "Super simple version: imagine a tiny soda bottle fizzing only when you shine a light on it! Each bubble popping out of the cut Hydrilla stem is pure oxygen gas left over when the leaf makes food—so counting more bubbles in 60 seconds just means the leaf is making food faster!",
    I3: "Imagine standing close to a campfire versus walking ten steps away—the closer you stand, the stronger the warmth hits you! Similarly, at 10 cm the plant gets slammed with bright light (2,500 lux), while at 40 cm the beam spreads way out and gets weak (156 lux), so photosynthesis slows down.",
    I4: "Super simple: the Dark Control is our 'light-off test.' By leaving the plant in the exact same water and temperature with zero light, seeing bubbles drop to 0 proves those bubbles weren't random fizz—light truly caused them!",
    I5: "Imagine pouring water into a bottle through a narrow funnel: pouring 4× faster doesn't make the bottle fill 4× faster if the funnel neck can only let a trickle through! At 10 cm, light is super strong, so CO₂ supply and leaf helper enzymes become that narrow funnel neck!",
    I6: "Think of flipping a coin or shooting 3 basketball free throws! One try can be unusually high or low by chance—taking 3 tries and finding the middle average (Mean) gives a fair score you can rely on.",
    I7: "Easy 3-word trick for variables: YOU change Independent (lamp distance); YOU count Dependent (bubbles); YOU freeze Constant variables (same plant, baking soda water, time, and temp control) so nobody can blame anything else for your results!",
    I8: "Two easy steps inside a leaf cell: Step 1 (Thylakoids) uses sunlight + water to release oxygen bubbles and charge up tiny battery packs. Step 2 (Calvin cycle in Stroma) uses those battery packs + carbon dioxide to build sweet glucose sugar!",
    I9: "Every plant is like nature's free bakery and oxygen pump combined: it creates glucose (food energy for animals and humans) and pumps out fresh oxygen for fish in water and us on land!"
  };

  // Built-in factual knowledge base for instant general Q&A (always available offline)
  const GENERAL_KNOWLEDGE_MINI_KB = {
    "pro bono": "Pro bono comes from the Latin phrase 'pro bono publico,' meaning 'for the public good.' In everyday life, it describes skilled work—like a lawyer helping someone in court or a doctor volunteering at a free clinic—done completely free of charge to help people in need!",
    "pro bono publico": "Pro bono publico is Latin for 'for the public good'—meaning professional services donated voluntarily for free to help the community.",
    "quid pro quo": "Quid pro quo is a Latin expression meaning 'something for something'—basically a fair trade or favor exchanged for another favor!",
    "status quo": "Status quo is a Latin term meaning 'the way things currently are right now'—keeping existing rules or habits unchanged.",
    "carpe diem": "Carpe diem means 'seize the day' in Latin—a friendly reminder to make the most of today!",
    "empathy": "Empathy means stepping into someone else's shoes—truly understanding and feeling what another person is experiencing.",
    "osmosis": "Osmosis is just water molecules naturally moving from a watery area (lots of free water, less salt/sugar) across a cell membrane into a saltier or more crowded area until balanced!",
    "diffusion": "Diffusion is molecules naturally spreading out on their own from a crowded spot into an open spot—just like perfume scent drifting across a whole room!",
    "mitosis": "Mitosis is how one regular body cell copies its DNA and splits cleanly into two identical daughter cells so you can grow or heal a cut!",
    "homeostasis": "Homeostasis is your body's built-in autopilot keeping internal conditions steady—like sweating when you're hot or shivering when you're cold to keep your body near 37 °C!",
    "gravity": "Gravity is the invisible pulling force between objects with mass—Earth's huge mass keeps our feet on the ground and keeps the Moon orbiting safely above us.",
    "dna": "DNA is like a cell's master instruction book written in chemical letters—it holds the recipe for how every living thing grows, looks, and functions.",
    "rna": "RNA is the helpful messenger molecule that copies instructions out of DNA so your cell's factories know which proteins to build!",
    "inflation": "Inflation is when everyday prices for food, fares, and goods gradually go up over time, meaning the same 100 pesos buys slightly less than before.",
    "artificial intelligence": "Artificial intelligence—or AI—is computer software trained to understand human questions, spot patterns, reason through problems, and converse naturally like a helpful partner!",
    "ai": "AI (Artificial Intelligence) is technology that lets computers understand language, analyze data patterns, and assist humans intelligently in real time.",
  };

  function buildFullSimulationSnapshot() {
    const activeTbl = getActiveSimTable();
    const recordedConditions = {};
    LIGHT_CONDITIONS.forEach((c) => {
      const trials = activeTbl[c.key] || [null, null, null];
      recordedConditions[c.key] = {
        label: c.label,
        lux: state.isNightTime ? 0 : c.lux,
        trials: trials.slice(),
        mean: computeMean(trials),
      };
    });

    const physicalConditions = {};
    LIGHT_CONDITIONS.forEach((c) => {
      const entry = (state.physicalTable && state.physicalTable[c.key]) || { trials: [null, null, null], temp: "26.0" };
      physicalConditions[c.key] = {
        trials: (entry.trials || [null, null, null]).slice(),
        mean: computeMean(entry.trials),
        tempC: entry.temp || "26.0",
      };
    });

    const stepObj = ACTIVITY_STEPS[state.currentStepIndex] || ACTIVITY_STEPS[0];
    const currentCond = LIGHT_CONDITIONS.find((c) => c.key === state.selectedDistance) || LIGHT_CONDITIONS[0];

    return {
      participantCode: state.participantCode || "Student",
      selectedPlant: state.selectedPlant,
      selectedDistance: state.selectedDistance,
      currentLux: state.isNightTime ? 0 : currentCond.lux,
      dayNightMode: state.isNightTime ? "Night (Lamp OFF · Cold)" : "Day (Lamp ON · Warm)",
      isNightTime: state.isNightTime,
      liveWaterTemp: Number((state.liveWaterTemp || 26.0).toFixed(1)),
      chemicalBuffer: "0.2% NaHCO3 (Baking Soda / Dissolved CO2 Source)",
      tableMode: state.tableMode,
      recordedConditions,
      physicalConditions,
      currentStep: stepObj.partTitle,
      supportPoint: stepObj.spCode,
      studentStepNotes: (state.stepNotes && state.stepNotes[state.currentStepIndex]) || "",
    };
  }

  function isStrictlyLabProtocolQuery(q) {
    return /\b(hydrilla|elodea|water hyacinth|hyacinth|eichhornia|nahco3|bicarbonate|baking soda|lux|10\s*cm|20\s*cm|30\s*cm|40\s*cm|dark control|limiting factor|light saturation|thylakoid|stroma|rubisco|photolysis|nadph|atp|chloroplast|chlorophyll|support point|sp[1-6]|trial\s*[123]|bubble\s*(?:count|rate|mean|table|graph)|independent variable|dependent variable|constant variable|controlled variable|prediction\s*part|beaker|thermometer|photosynth)\b/i.test(
      q
    );
  }

  function ensureConversationMemoryDefaults() {
    if (!state.conversationMemory || typeof state.conversationMemory !== "object") {
      state.conversationMemory = {};
    }
    const mem = state.conversationMemory;
    if (!mem.topicVisitCounts) mem.topicVisitCounts = {};
    if (!Array.isArray(mem.recentReplies)) mem.recentReplies = [];
    if (!Array.isArray(mem.messages)) mem.messages = [];
    if (typeof mem.turnCount !== "number") mem.turnCount = 0;
    return mem;
  }

  function detectVariableOrConceptTopic(low) {
    if (/\b(independent variable|manipulated variable)\b/i.test(low)) return "independent_variable";
    if (/\b(dependent variable|responding variable)\b/i.test(low)) return "dependent_variable";
    if (/\b(constant variable|controlled variable|control variable|variables.*constant|keep.*same|fair test)\b/i.test(low)) {
      return "constant_variable";
    }
    if (/\b(variables|variable|what.*change.*measure|explain.*variable)\b/i.test(low)) return "variables_all";
    if (/\b(nahco3|sodium bicarbonate|baking soda|bicarbonate|dissolved co2|co2 source|carbon dioxide source)\b/i.test(low)) {
      return "nahco3_co2";
    }
    if (/\b(temperature|temp\b|warm|cold|cool|heat waves|thermometer|enzyme|enzymes|26\.0|18\.5|28\.\d)\b/i.test(low)) {
      return "temperature_enzymes";
    }
    if (/\b(photolysis|split(?:ting)?\s+water|where\s+do(?:es)?\s+(?:oxygen|o2|bubbles?)\s+come\s+from)\b/i.test(low)) {
      return "photolysis_water";
    }
    if (/\b(atp|nadph|energy\s+carrier|battery|batteries)\b/i.test(low)) {
      return "atp_nadph_batteries";
    }
    if (/\b(calvin|rubisco|light[- ]independent|dark\s+reaction)\b/i.test(low)) {
      return "calvin_rubisco";
    }
    if (/\b(thylakoid|stroma|two stages|light[- ]dependent|inside.*chloroplast|chloroplast.*work)\b/i.test(low)) {
      return "chloroplast_parts";
    }
    if (/\b(variegated|starch\s+test|iodine\s+test|white edge|white patch)\b/i.test(low)) {
      return "starch_iodine";
    }
    if (/\b(chlorophyll|wavelength|absorb|reflect|why.*leaves?\s+(?:are\s+)?green|why.*plants?\s+(?:are\s+)?green)\b/i.test(low)) {
      return "chlorophyll_green";
    }
    if (/\b(inverse[- ]square|625|278|156|2,?500|lux|why.*quarter|half.*distance|illuminance)\b/i.test(low)) {
      return "inverse_square_lux";
    }
    if (/\b(level off|plateau|limiting|saturat|bottleneck|why.*not.*quadruple|stop increasing|10 cm and 20 cm|10 cm vs 20 cm)\b/i.test(low)) {
      return "limiting_factor_plateau";
    }
    if (/\b(mitochondria|respiration|breathe.*night|dark control|0 lx|lamp off|night time|24[- ]hour)\b/i.test(low)) {
      return "dark_night_respiration";
    }
    if (/\b(stomata|guard\s+cell|leaf\s+pore)\b/i.test(low)) {
      return "stomata_function";
    }
    if (/\b(what.*plant.*do.*glucose|why.*make\s+glucose|purpose\s+of\s+glucose|why.*sugar)\b/i.test(low)) {
      return "glucose_purpose";
    }
    if (/\b(why.*count.*bubbles?|bubbles?\s+measure|cut\s+stem.*bubbles?)\b/i.test(low)) {
      return "bubble_counting_validity";
    }
    if (/\b(equation|formula|6\s*co2|reactant|product|raw material|inputs? and outputs?)\b/i.test(low)) {
      return "equation_walkthrough";
    }
    if (/\b(hyacinth|water hyacinth|eichhornia|floating|elodea|compare plant|three plants|species)\b/i.test(low)) {
      return "plant_comparison";
    }
    if (/\b(ecosystem|food web|food chain|value of photosynthesis|why.*photosynthesis.*important)\b/i.test(low)) {
      return "ecosystem_value";
    }
    return null;
  }

  // Multi-angle follow-ups & granular concept explanations so BioVoice never repeats verbatim
  const MICRO_CONCEPT_ANSWERS = {
    photolysis_water: {
      ideaCode: "I2",
      angles: [
        "Every oxygen bubble starts from plain water (H₂O)! When light energy slams into green chlorophyll inside the thylakoid discs, it acts like tiny scissors snapping water apart—keeping hydrogen energy for plant food and letting spare oxygen gas bubble out.",
        "Think of it underwater right in your beaker: Hydrilla pulls H₂O straight into its thin leaves, uses light like solar pliers to pull oxygen off the hydrogen, and vents that extra O₂ out the cut stem as rising bubbles!",
        "Microscopic detail made easy: splitting 2 H₂O molecules releases electrons chlorophyll needs to charge batteries, hydrogen protons for making ATP, and 1 molecule of O₂ gas that escapes upward!",
      ],
    },
    atp_nadph_batteries: {
      ideaCode: "I8",
      angles: [
        "Think of ATP and NADPH as two rechargeable power banks! Chloroplast thylakoids charge them up using sunlight and water, then carry them into the watery stroma so the Calvin cycle has electricity to turn CO₂ into glucose sugar.",
        "Once ATP and NADPH hand off their energy in Stage 2 (assembling sugar), they turn back into empty rechargeable batteries (ADP and NADP⁺) and zip right back to the thylakoids to get recharged by the next flash of light!",
      ],
    },
    calvin_rubisco: {
      ideaCode: "I8",
      angles: [
        "The Calvin cycle happens in the chloroplast's fluid (stroma)—no direct light needed, just the charged ATP and NADPH power banks! An enzyme helper called RuBisCO grabs carbon dioxide (CO₂ from your baking soda water) and stitches carbons together into glucose sugar.",
        "Why does warm Day water (~26–28 °C) speed up the Calvin cycle while cold Night water (~18.5 °C) slows it down? Because RuBisCO is a temperature-sensitive protein enzyme—chilly water slows molecular bumping, whereas gentle warmth keeps sugar-building brisk!",
      ],
    },
    starch_iodine: {
      ideaCode: "I1",
      angles: [
        "Plants pack extra glucose together into long storage chains called starch—just like storing loose coins in a piggy bank! When you drop iodine on a leaf, chlorophyll-rich green parts turn dark blue-black (starch present), while white edges stay yellow-brown because they lacked chlorophyll to capture light.",
        "Wait—remember how glucose dissolves in water while starch stays tucked inside leaf cells? That's why turning extra sugar into starch stops leaves from bloating with osmotic water and lets students test past photosynthesis with iodine!",
      ],
    },
    stomata_function: {
      ideaCode: "I2",
      angles: [
        "Stomata are microscopic trapdoors on leaves that open to let CO₂ in and O₂ out. Land plants and floating Water Hyacinth rely on leaf stomata in open air—while submerged Hydrilla absorbs dissolved carbon dioxide directly through wafer-thin leaf skin and releases oxygen bubbles underwater!",
      ],
    },
    glucose_purpose: {
      ideaCode: "I9",
      angles: [
        "Plants don't just make glucose sugar for snacks—they burn it inside mitochondria for energy to grow new shoots, stack it into cellulose for sturdy stems and cell walls, or tuck extra sugar away as starch inside roots and fruits!",
        "Plus, every fruit, grain, vegetable, and underwater leaf packed with plant-made glucose feeds animals, fish, and humans at the base of nearly every food web on Earth!",
      ],
    },
    bubble_counting_validity: {
      ideaCode: "I2",
      angles: [
        "Counting bubbles works because photosynthesis produces oxygen (O₂) as a by-product released from Photosystem II water splitting. With a fixed 60-second clock, constant 0.2% NaHCO₃, and identical specimen geometry, simulated bubble rates track the coupled light and mild warming response across lamp distances.",
        "Scientists still use 3 trials per condition and check Water Hyacinth separately because bubble size can vary slightly and floating leaves vent gas straight into air instead of underwater!",
      ],
    },
  };

  const TOPIC_EXTRA_ANGLES = {
    variables_all: [
      "Think about tuning a guitar string: you manipulate the lamp condition (lamp distance/light with coupled mild warming), measure the simulated bubble count (Dependent Variable), and keep the same Hydrilla shoot, 0.2% NaHCO₃ buffer, white LED + heat filter, and 60s timer identical (Controlled Constants)!",
      "Quick lab check: in your simulation right now, you pick the light condition (10 to 40 cm or Dark) FIRST—which manipulates illuminance along with mild radiant warming from the 26.0 °C baseline. You count the simulated bubbles AFTERWARD—that's Dependent. Everything else kept identical (plant specimen, 0.2% NaHCO₃, heat-filtered LED lamp, 60s clock) stays Controlled!",
    ],
    chlorophyll_green: [
      "Here's the twist most people miss: plants actually use RED and BLUE wavelengths best and practically bounce GREEN light back out like a mirror! That's why shining a pure green spotlight onto Hydrilla would actually starve the leaf and crash bubble counts!",
      "Two chlorophyll helpers (a and b) act like paired solar antennas catching red/blue photons, backed up by orange-yellow carotenoids that catch extra blue light and protect cells from bright glare.",
    ],
    temperature_enzymes: [
      "Think of water temperature like kitchen thermostat speed: cool 18.5 °C Night water slows enzymes down like cold molasses (and with Lamp OFF, 0 photons enter anyway!). Warm 26–28.6 °C Day lamp water keeps enzyme motion lively—while anything boiling hot (>45–50 °C) unravels enzymes permanently!",
    ],
    limiting_factor_plateau: [
      "Look closely at why doubling brightness stops boosting bubbles at 10 cm: photolysis on the thylakoids is spinning fast, yet the Calvin-cycle bakery in the stroma can only grab dissolved CO₂ molecules and run RuBisCO enzymes so fast—whichever step lags behind caps the whole factory!",
    ],
    inverse_square_lux: [
      "Imagine a square spray-paint nozzle: 10 cm away paints a tight 1×1 square with super thick paint (2,500 lx). Step twice as far back to 20 cm, and the exact same paint spreads across a 2×2 square (4× bigger area = 1/4 thickness = 625 lx)!",
    ],
    ecosystem_value: [
      "Think of Earth as a closed spacecraft: animals and humans exhale CO₂ and consume oxygen + calories, while photosynthetic leaves and ocean algae recycle that exact CO₂ back into breathable O₂ and fresh glucose energy!",
    ],
  };

  const CORE_COMPARISON_BANK = {
    "photosynthesis|respiration": "Photosynthesis and cellular respiration are exact mirror partners! Photosynthesis happens inside green chloroplasts (only with light) to CAPTURE solar energy—turning carbon dioxide + water into glucose sugar + oxygen. Cellular respiration happens inside mitochondria 24 hours a day (day AND night!) to RELEASE that stored energy—using oxygen + glucose to power living cells and releasing carbon dioxide + water!",
    "chlorophyll|chloroplast": "Easy visual difference: a CHLOROPLAST is the whole microscopic kitchen/organelle inside a plant cell, while CHLOROPHYLL is the green solar-panel pigment molecule packed inside the chloroplast's thylakoid discs! Think of a chloroplast as a solar house and chlorophyll as the solar tiles on its roof.",
    "thylakoid|stroma": "Both live inside the chloroplast, doing back-to-back shifts! Thylakoids are stacked green coin discs where Stage 1 uses light to split water, release O₂ bubbles, and charge ATP + NADPH batteries. Stroma is the clear fluid surrounding those stacks where Stage 2 (the Calvin cycle) uses those charged batteries to build CO₂ into glucose sugar!",
    "atp|nadph": "Both are tiny charged energy carriers made in thylakoids to power sugar-building in the stroma, just with slightly different jobs: ATP delivers pure chemical energy bursts (like a battery pack's voltage), while NADPH carries both high-energy electrons AND hydrogen atoms needed to stitch CO₂ into glucose!",
    "independent|dependent": "Quick memory trick: YOU change the Independent Variable ('I' change it = lamp distance 10–40 cm or Dark), while the Dependent Variable ('D'ata you watch) reacts automatically—how many O₂ bubbles rise in 60 seconds because its speed DEPENDS on the light!",
    "hydrilla|hyacinth": "Hydrilla lives 100% submerged underwater, so every oxygen molecule its leaves release squeezes out underwater as countable bubbles! Water Hyacinth floats at the surface with leaves in open air—so its oxygen escapes invisibly through leaf stomata straight into the air rather than forming underwater bubbles!",
    "hydrilla|elodea": "Both Hydrilla verticillata and Elodea canadensis are submerged aquatic plants that produce countable underwater O₂ bubbles! In our study, Hydrilla is our official standardized plant (~42 bubbles/min at 10 cm), while Elodea serves as a slightly gentler comparison submerged species (~38 bubbles/min at 10 cm).",
    "day|night": "In Day mode, the lamp switches ON (up to 2,500 lx) and radiant heat keeps water warm (~26–28.6 °C), powering brisk photolysis and active enzymes so O₂ bubbles stream upward! In Night mode, the lamp switches OFF (0 lx) and water cools to ~18.5 °C—stopping chloroplasts cleanly while chilly mitochondria still respire quietly.",
    "trial|mean": "A Trial (T1, T2, or T3) is ONE single 60-second bubble count—which can wiggle slightly due to a living leaf. The Mean averages all completed trials together, (T1 + T2 + T3) ÷ 3, filtering out random blips so your graph shows the true photosynthesis trend!",
  };

  function buildDynamicOfferBridge(topicKey, langKey, snapshot) {
    const offerMap = {
      variables_all: {
        type: "drill_down",
        choices: ["independent_variable", "dependent_variable", "constant_variable"],
        defaultTopic: "independent_variable",
        prompt: {
          en: "Want me to zoom in on the first one (Independent), the second (Dependent), or how Constant variables keep it a fair test?",
          fil: "Gusto mo bang unahin natin ang una (Independent), pangalawa (Dependent), o Constant variables?",
          ceb: "Gusto ka bang tutokan nato ang una (Independent), ikaduha (Dependent), o ang Constant variables?",
        },
      },
      chloroplast_parts: {
        type: "drill_down",
        choices: ["photolysis_water", "atp_nadph_batteries", "calvin_rubisco"],
        defaultTopic: "atp_nadph_batteries",
        prompt: {
          en: "Want to see how the ATP & NADPH batteries actually charge up, or test how chloroplasts act during Night mode?",
          fil: "Gusto mo bang makita kung paano nagcha-charge ang ATP at NADPH, o ano nangyayari sa Night mode?",
          ceb: "Gusto ka bang tan-awon giunsa pag-charge sa ATP ug NADPH, o unsay mahitabo sa Night mode?",
        },
      },
    };
    const entry = offerMap[topicKey];
    if (!entry) return null;
    ensureConversationMemoryDefaults().pendingOffer = entry;
    return entry.prompt[langKey] || entry.prompt.en;
  }

  function handleSelfAwarenessQuery(low, langKey, snapshot) {
    const mem = ensureConversationMemoryDefaults();
    const visit = (mem.topicVisitCounts.__self || 0) + 1;
    mem.topicVisitCounts.__self = visit;
    const distLabel = snapshot.selectedDistance === "dark" ? "Dark Control" : `${snapshot.selectedDistance} cm`;

    if (/\b(repeat|same\s+answer|answer(?:\s+\w+){0,2}\s+the\s+same|always\s+(?:say|answer)|the\s+same\s+(?:thing|reply|response)|why\s+do\s+you\s+(?:answer|say)\s+the\s+same|not\s+smart|dumb|scripted|boring|stale)\b/i.test(low)) {
      return `Fair callout—thank you for telling me straight! When a live cloud Gemini key isn't connected on the backend yet, older keyword matching could fall back onto the same canned paragraphs. I've now upgraded how I think: I check live open web facts for any general question, run real 'what-if' and comparison logic on your Hydrilla setup (${distLabel}, ${snapshot.liveWaterTemp} °C), and track earlier turns so I don't feed you the same text twice! Hit me with a tough question right now—like 'what if we used green light?' or 'who is Nikola Tesla?'—and test me!`;
    }

    if (/\b(who\s+made|who\s+built|who\s+created|creators?|researchers?|thesis|msu-?iit)\b/i.test(low)) {
      return "I'm BioVoice—made by MSU–IIT students under BSEd Biology, Department of Science and Mathematics Education (Abdillah G. Sangcopan and Karen M. Villa, advised by Prof. Vanjoreeh Madale) for an undergraduate Biology education thesis! I help Grade 12 senior high school learners at Iligan City National High School explore Cell Metabolism and photosynthesis.";
    }

    if (/\b(how\s+do\s+you\s+work|how\s+do\s+you\s+think|are\s+you\s+an?\s+ai|real\s+ai|gemini|what\s+model)\b/i.test(low)) {
      if (visit % 2 === 1) {
        return `Great question about my own wiring! I work as a hybrid AI biology partner: when the PythonAnywhere backend has a Google Gemini key linked by the researcher, full Gemini generative reasoning powers my replies. Whenever I'm running standalone in your browser like right now, I combine live beaker telemetry (${snapshot.selectedPlant} at ${distLabel}, ${snapshot.liveWaterTemp} °C), multi-angle photosynthesis reasoning, causal 'what-if' rules, math calculation, and live Wikipedia & dictionary lookups—so I can tackle both outside curiosity and deep lab science!`;
      }
      return "Under the hood, I keep one eye on your live simulation (lamp distance, Day/Night temp, baking soda CO₂ source, and your 3-trial table) and the other eye on open-world facts! Whenever Gemini cloud mode is linked in the Researcher Console, it handles every free-form thought dynamically; offline or standalone, my upgraded causal & multi-angle engine keeps you moving without repeating scripts!";
    }

    if (/\b(what\s+can\s+you\s+do|what\s+can\s+i\s+ask|capabilities|help\s+me)\b/i.test(low)) {
      return `Ask me literally anything! You can test me on: 1) ANY general knowledge question ('what is black hole radiation?' or 'who wrote Noli Me Tangere?')—I'll answer cleanly and tie back to science; 2) 'What-if' lab experiments ('what happens if the lamp turns green or water boils?'); 3) Concept & variable comparisons ('photosynthesis vs respiration', 'chlorophyll vs chloroplast'); 4) Your own live Hydrilla table, Mean math, or draft check; or 5) Ask me to quiz you or explain anything with a simpler everyday analogy!`;
    }

    // Default rich self-introduction (varies across visits)
    if (visit === 1) {
      return `Hey—I'm BioVoice, speaking with my Nova personality! I'm your interactive senior high school biology companion (made by MSU–IIT students under BSEd Biology, Department of Science and Mathematics Education): smart enough to chat about everyday topics or science trivia you throw at me, while staying anchored to helping you master photosynthesis, variables, and your live ${snapshot.selectedPlant} experiment (currently at ${distLabel}, ${snapshot.liveWaterTemp} °C). Ask me something tricky—let's see what you're curious about!`;
    }
    return `Still me—BioVoice! Think of me as your voice-first lab coach for senior high school Biology. Unlike a static textbook, I read your live ${snapshot.selectedPlant} beaker (${snapshot.dayNightMode}, ${snapshot.liveWaterTemp} °C), walk through variables in everyday words, test 'what-if' ideas with you, and look up real-world facts on the fly! What would you like to throw at me next?`;
  }

  function tryAnswerWhatIfScenario(low, langKey, snapshot) {
    const isHypothetical = /\b(what\s+if|what\s+happens\s+if|what\s+would\s+happen|suppose|if\s+i\s+|if\s+we\s+|if\s+the\s+|without\s+(?:light|sun|co2|water|chlorophyll|baking\s+soda|plants))\b/i.test(
      low
    );
    if (!isHypothetical) return null;

    if (/\b(green\s+light|green\s+lamp|green\s+bulb|green\s+wavelength)\b/i.test(low)) {
      return "Ooh, awesome 'what-if'! If you switched the lamp to pure GREEN light, bubble count would plunge down almost like being in the dark! Why? Because green chlorophyll pigments actually REFLECT green wavelengths back at your eyes instead of absorbing them—red and blue bulbs give the plant tons of usable energy, while green light bounces right off!";
    }
    if (/\b(red\s+light|blue\s+light|purple\s+light|violet\s+light)\b/i.test(low)) {
      return "Great prediction! Both RED and BLUE light sit right inside chlorophyll's favorite energy sweet spots, so Hydrilla absorbs them strongly and keeps producing brisk oxygen bubbles—blue packs the highest energy per photon, while red drives chlorophyll most efficiently!";
    }
    if (/\b(boil|hot\s+water|50\s*°?c|60\s*°?c|70\s*°?c|80\s*°?c|90\s*°?c|100\s*°?c|too\s+hot|overheat)\b/i.test(low)) {
      return "Ooh, careful there—if water heats above ~45 to 50 °C (or boils!), photosynthesis crashes straight to ZERO! Even though gentle warmth (~26–29 °C) helps helper enzymes like RuBisCO move faster, intense heat scrambles and destroys those delicate protein shapes (called denaturing), killing the plant cells permanently.";
    }
    if (/\b(ice|freez|0\s*°?c|very\s+cold|frost|fridge)\b/i.test(low)) {
      return "In icy water near 0 °C, enzyme molecules inside the chloroplast barely wiggle around—like trying to run in thick mud! Plus ice blocks gas movement, so oxygen bubble output drops close to zero even if a bright lamp is shining.";
    }
    if (/\b(no\s+co2|without\s+co2|no\s+baking\s+soda|no\s+nahco3|without\s+nahco3|without\s+baking\s+soda|pure\s+water|distilled\s+water|tap\s+water)\b/i.test(low)) {
      return "Smart variable test! If you left out the 0.2% baking soda (NaHCO₃) and used pure distilled water with almost zero dissolved carbon dioxide, light could still hit chlorophyll—yet the Calvin cycle in the stroma would run out of carbon ingredients right away! Oxygen bubbles would quickly drop way down because Stage 1 stalls whenever Stage 2 backs up without CO₂!";
    }
    if (/\b(more\s+co2|extra\s+co2|more\s+baking\s+soda|double\s+co2|higher\s+co2)\b/i.test(low)) {
      return "Ooh, think back to limiting factors! At 10 cm (2,500 lx), dissolved CO₂ is part of what bottlenecks the speed. Adding a bit extra dissolved CO₂ while keeping temperature gentle (~26–28 °C) would actually lift that 10 cm plateau higher—until chlorophyll or enzyme speed itself becomes the new ceiling!";
    }
    if (/\b(change\s+two|two\s+variables|different\s+plant|different\s+temp|unfair\s+test|dont\s+control|not\s+controlled)\b/i.test(low)) {
      return "If you changed TWO variables at once—say, sliding the lamp back to 40 cm AND dropping ice cubes into the water—your data wouldn't tell you whether dim light OR chilly enzymes caused the bubble drop! That's the whole reason Controlled Variables lock plant size, 0.2% NaHCO₃, and 60s time steady while testing light.";
    }
    if (/\b(no\s+plants|all\s+plants\s+died|plants\s+disappear|no\s+photosynthesis\s+on\s+earth)\b/i.test(low)) {
      return "Whoa—big ecological scenario! Without photosynthesis on land and by ocean algae, fresh oxygen production stops so dissolved O₂ in rivers and atmospheric O₂ slowly get used up by respiration, while Earth's food chains collapse at the base because no glucose gets built from sunlight!";
    }
    if (/\b(without\s+water|no\s+water|out\s+of\s+water|dry\s+land)\b/i.test(low)) {
      return "Without water (H₂O), Stage 1 photolysis in the thylakoids has nothing left to split—stopping oxygen release and starving chlorophyll of replacement electrons, while Hydrilla leaves dry out completely!";
    }
    return null;
  }

  async function tryAnswerComparisonQuery(rawQuestion, low, langKey, snapshot) {
    const cmpMatch =
      low.match(/difference\s+between\s+(.+?)\s+(?:and|vs\.?|versus)\s+(.+?)[?!.]*$/i) ||
      low.match(/compare\s+(.+?)\s+(?:and|with|to|vs\.?|versus)\s+(.+?)[?!.]*$/i) ||
      low.match(/^(.+?)\s+(?:vs\.?|versus)\s+(.+?)[?!.]*$/i) ||
      low.match(/how\s+(?:is|are)\s+(.+?)\s+different\s+from\s+(.+?)[?!.]*$/i);
    if (!cmpMatch) return null;

    const cleanSide = (s) =>
      s
        .replace(/^(?:the|a|an)\s+/i, "")
        .replace(/\bvariables?\b/gi, "")
        .trim();
    const sideA = cleanSide(cmpMatch[1]);
    const sideB = cleanSide(cmpMatch[2]);

    for (const [pairKey, pairText] of Object.entries(CORE_COMPARISON_BANK)) {
      const [k1, k2] = pairKey.split("|");
      const matchesOrder1 = sideA.includes(k1) && sideB.includes(k2);
      const matchesOrder2 = sideA.includes(k2) && sideB.includes(k1);
      if (matchesOrder1 || matchesOrder2) {
        return { reply: pairText, ideaCode: pairKey.includes("independent") ? "I7" : pairKey.includes("trial") ? "I6" : "I8" };
      }
    }

    // Live dual lookup for arbitrary comparison pairs!
    if (sideA.length >= 2 && sideB.length >= 2) {
      const [infoA, infoB] = await Promise.all([lookupWikipediaSummary(sideA), lookupWikipediaSummary(sideB)]);
      if (infoA || infoB) {
        const firstPart = infoA ? `First, ${sideA}: ${infoA}` : `First, ${sideA} is its own distinct concept.`;
        const secondPart = infoB ? ` Meanwhile, ${sideB}: ${infoB}` : "";
        const bridge = buildTopicalPhotosynthesisBridge(rawQuestion, langKey, snapshot);
        return { reply: `Great comparison! ${firstPart}${secondPart} ${bridge}`.trim(), ideaCode: "I1" };
      }
    }
    return null;
  }

  function tryAnswerStepOrStatusQuery(low, langKey, snapshot) {
    if (/\b(fun\s+fact|cool\s+fact|trivia|amazing\s+fact|did\s+you\s+know|surprise\s+me)\b/i.test(low)) {
      const facts = [
        "Fun fact! Over HALF of the breathable oxygen on Earth—50% to 70%—actually comes from microscopic ocean plankton and algae doing underwater photosynthesis just like Hydrilla, not just forest trees!",
        "Cool plant physics fact: chloroplasts can actually migrate inside a leaf cell! In gentle dim light they spread wide like solar panels to catch every photon, while under harsh glare they tuck sideways along cell walls so they don't burn!",
        "Mind-blowing photosynthesis fact: the enzyme RuBisCO inside leaf stroma is the single most abundant protein on planet Earth—literally because every plant leaf needs huge teams of RuBisCO workers grabbing CO₂ out of water and air!",
        "Water Hyacinth vs Hydrilla twist: Hydrilla grows completely underwater so its stems pack tiny air tubes (aerenchyma) that funnel pure oxygen bubbles up—the exact trick letting you measure photosynthesis speed visually!",
      ];
      const pick = facts[(ensureConversationMemoryDefaults().turnCount || 0) % facts.length];
      return { reply: pick, ideaCode: "I9" };
    }

    if (/\b(what\s+step\s+am\s+i|where\s+am\s+i|current\s+step|my\s+progress|status\s+of\s+my\s+lab|what\s+did\s+i\s+write|my\s+notes|what.*water\s+temp|current\s+setup|current\s+beaker)\b/i.test(low)) {
      const step = ACTIVITY_STEPS[state.currentStepIndex] || ACTIVITY_STEPS[0];
      const completed = Object.entries(snapshot.recordedConditions)
        .filter(([, v]) => v.mean !== null)
        .map(([k, v]) => `${k === "dark" ? "Dark" : k + " cm"} (Mean ${v.mean.toFixed(1)})`);
      const notesSnippet = snapshot.studentStepNotes
        ? `Your saved note here says "${snapshot.studentStepNotes.slice(0, 75)}${snapshot.studentStepNotes.length > 75 ? "..." : ""}".`
        : "You haven't written a note in this step box yet.";
      const tableSummary = completed.length
        ? `Recorded runs so far: ${completed.join(", ")}.`
        : "No 60-second runs are saved in your table yet—pick 10 cm or another distance and hit Start!";
      return {
        reply: `Right now you're on ${step.partTitle} (${step.spCode}) with ${snapshot.selectedPlant} set at ${snapshot.selectedDistance === "dark" ? "Dark Control (0 lx)" : snapshot.selectedDistance + " cm (" + snapshot.currentLux + " lx)"} in ${snapshot.dayNightMode} at ${snapshot.liveWaterTemp} °C. ${tableSummary} ${notesSnippet}`,
        ideaCode: step.sp === "sp2" ? "I7" : "I6",
      };
    }
    return null;
  }

  const FOLLOW_UP_ANGLE_REGEX = /\b(another\s+way|explain(?:\s+(?:that|it|this))?\s+differently|in\s+a\s+different\s+way|say\s+(?:that|it)\s+differently|different\s+example|different\s+analogy|another\s+analogy|rephrase|tell\s+me\s+more|go\s+deeper)\b/i;

  function handleConversationalFollowUp(low, langKey, snapshot) {
    const mem = ensureConversationMemoryDefaults();
    const lastTopicKey = mem.lastTopicKey;
    const offer = mem.pendingOffer;

    const isAffirmative = /^(yes|yeah|yep|yup|sure|ok|okay|please|go ahead|go on|continue|yes please|tell me more|more|next|oo|sige|oo nga|cge)[!.?,\s]*$/i.test(
      low
    );
    const ordinalMatch = low.match(/\b(first|1st|number\s*1|one|second|2nd|number\s*2|two|third|3rd|number\s*3|three)\b/i);

    if (offer && (isAffirmative || ordinalMatch)) {
      let chosenTopic = offer.defaultTopic;
      if (ordinalMatch && Array.isArray(offer.choices)) {
        const w = ordinalMatch[1].toLowerCase();
        if (/second|2|two/.test(w) && offer.choices[1]) chosenTopic = offer.choices[1];
        else if (/third|3|three/.test(w) && offer.choices[2]) chosenTopic = offer.choices[2];
        else if (offer.choices[0]) chosenTopic = offer.choices[0];
      }
      mem.pendingOffer = null;
      if (chosenTopic) {
        return pickFreshTopicReply(chosenTopic, langKey, snapshot, false);
      }
    }

    const asksAnotherAngle = isAffirmative || FOLLOW_UP_ANGLE_REGEX.test(low);

    if (asksAnotherAngle && mem.turnCount > 0) {
      if (lastTopicKey && (CONCEPT_TUTOR_TOPICS[lastTopicKey] || MICRO_CONCEPT_ANSWERS[lastTopicKey])) {
        return pickFreshTopicReply(lastTopicKey, langKey, snapshot, true);
      }
      const nextIdea = mem.lastIdeaCode || "I1";
      const altStory = SIMPLER_ANALOGY_BANK[nextIdea] || SIMPLER_ANALOGY_BANK.I1;
      return {
        reply: `Let's look at that from a fresh everyday angle! ${altStory} How does that connect to what you see in your beaker right now?`,
        ideaCode: nextIdea,
        actualType: "E",
        topicKey: lastTopicKey,
      };
    }

    return null;
  }

  function pickFreshTopicReply(topicKey, langKey, snapshot, forceNextAngle) {
    const mem = ensureConversationMemoryDefaults();
    const visitIdx = (mem.topicVisitCounts[topicKey] || 0);
    mem.topicVisitCounts[topicKey] = visitIdx + 1;

    // 1. Check granular micro-concepts
    const micro = MICRO_CONCEPT_ANSWERS[topicKey];
    if (micro && Array.isArray(micro.angles) && micro.angles.length) {
      const idx = (forceNextAngle ? Math.max(1, visitIdx) : visitIdx) % micro.angles.length;
      return {
        reply: micro.angles[idx],
        ideaCode: micro.ideaCode || "I8",
        actualType: "E",
        topicKey,
      };
    }

    // 2. Check main CONCEPT_TUTOR_TOPICS with rotating analogies + alternate angles
    const topicObj = CONCEPT_TUTOR_TOPICS[topicKey];
    if (topicObj) {
      const localized = topicObj[langKey] || topicObj.en;
      const candidatePool = [];
      if (localized.summary) candidatePool.push(localized.summary);
      if (localized.analogy) {
        candidatePool.push(`Here's a fresh everyday picture for that! ${localized.analogy} Pretty intuitive once you visualize it, right?`);
      }
      const extras = TOPIC_EXTRA_ANGLES[topicKey] || [];
      extras.forEach((ex) => candidatePool.push(ex));

      const chosenIndex = (forceNextAngle ? Math.max(1, visitIdx) : visitIdx) % Math.max(1, candidatePool.length);
      let body = candidatePool[chosenIndex] || localized.summary;
      if (chosenIndex === 0) {
        const bridgeOffer = buildDynamicOfferBridge(topicKey, langKey, snapshot);
        if (bridgeOffer && !body.includes("?") && langKey === "en") {
          body = `${body} ${bridgeOffer}`;
        }
      }
      const simAdd = topicKey === "plant_comparison" ? "" : buildSimulationContextAddendum(langKey);
      return {
        reply: `${body}${simAdd}`.trim(),
        ideaCode: topicObj.ideaCode || "I1",
        actualType: "E",
        topicKey,
      };
    }
    return null;
  }

  function classifyQuestionAndConversationalIntent(rawQuestion) {
    const q = String(rawQuestion || "").trim();
    const low = q.toLowerCase();
    const mem = ensureConversationMemoryDefaults();

    // 1. Strict Assessment Guardrail: refuse direct quiz/test answer keys
    if (
      /\b(test answer|quiz answer|form a|form b|pretest|posttest|what is the letter|correct letter|choose a b c d|answer key|sagot sa test|tubag sa test)\b/i.test(
        low
      )
    ) {
      return { intent: "test_refusal", ideaCode: mem.lastIdeaCode || "I1", topicKey: null };
    }

    // 2. BioVoice Self-Awareness ("who are you", "explain yourself", "why do you say the same", "what can you do")
    if (
      /\b(who are you|what are you|what is biovoice|about yourself|your own self|explain yourself|about biovoice|who made you|who created you|who built you|are you an? ai|are you smart|are you a robot|how do you work|how do you think|why do you (?:answer|say|repeat)|always the same|same answer|repeating yourself|only answers? the same|what can you do|what can i ask|your capabilities|how smart are you|your name|what is nova)\b/i.test(
        low
      )
    ) {
      return { intent: "self_inquiry", ideaCode: mem.lastIdeaCode || "I1", topicKey: "__self" };
    }

    // 3. Answering an active BioVoice practice quiz
    if (mem.pendingQuiz && !/^(skip|stop|cancel|hint|new topic)/i.test(low)) {
      return {
        intent: "quiz_grade",
        ideaCode: mem.pendingQuiz.ideaCode || "I1",
        topicKey: mem.lastTopicKey,
      };
    }

    // 4. Student asks BioVoice to check/review their draft or hypothesis
    if (
      /\b(check my|is my answer|am i right|review my|is my prediction|check if|tama ba|sakto ba|is this right|what do you think of my)\b/i.test(
        low
      )
    ) {
      return { intent: "check_my_work", ideaCode: mem.lastIdeaCode || "I1", topicKey: null };
    }

    // 5. Student asks for a practice quiz question
    if (/\b(quiz me|test me|ask me a question|practice question|tanungin mo ako|pangutan-a ko)\b/i.test(low)) {
      return { intent: "quiz_request", ideaCode: mem.lastIdeaCode || "I1", topicKey: null };
    }

    // 6. Math calculations
    if (
      /\b(calculate|compute|what is|average of|mean of|plus|minus|times|divided by)\b/i.test(low) &&
      /[0-9]+\s*(?:\+|\-|\*|\/|÷|x|\,|plus|minus|divided|times)/i.test(low) &&
      !/\b(trial|bubble|cm|lux|dark)\b/i.test(low)
    ) {
      return { intent: "math_eval", ideaCode: mem.lastIdeaCode || "I6", topicKey: null };
    }

    // 7. Live Simulation Data & Quantitative Result Queries
    const hasMetricNumber = /\b\d+(?:\.\d+)?\b/.test(low);
    const asksOwnData =
      /\b(my|our|i got|we got|did i|trial\s*[123]|in trial|bubble count|why is my|mean is|mean in|explain my|my table|my graph|my data|compare my|my results|my trend|current temp|water temp right now)\b/i.test(
        low
      ) ||
      (hasMetricNumber && /\b(bubble|bubbles|mean|average|trial|count|rate|temp|celsius)\b/i.test(low) && !/\bwhy does 10 cm\b/i.test(low));
    if (asksOwnData) {
      return { intent: "sim_data_query", ideaCode: "I6", topicKey: "sim_data_query" };
    }

    // 8. Conversational continuation / "yes" / "tell me more" / "explain that differently"
    if (
      /^(yes|yeah|yep|yup|sure|ok|okay|please|go ahead|go on|continue|yes please|tell me more|more|next|oo|sige|oo nga|cge|(?:the\s+)?(?:first|1st|second|2nd|third|3rd)\s+one)[!.?,\s]*$/i.test(
        low
      ) ||
      (FOLLOW_UP_ANGLE_REGEX.test(low) && mem.turnCount > 0)
    ) {
      return { intent: "conversational_follow_up", ideaCode: mem.lastIdeaCode || "I1", topicKey: mem.lastTopicKey || null };
    }

    // 9. Simplification / Beginner Follow-up
    const asksSimplerOrFollowUp =
      /\b(simpler|simplify|simple words|easier to understand|easy words|hard to understand|confusing|don't get it|dont get it|don't understand|dont understand|didn't get|analogy|like i'm|beginner|layman|in simpler|break it down|elaborate)\b/i.test(
        low
      ) ||
      (low.split(/\s+/).length <= 5 &&
        /^(?:why|why is that|why does that happen|how come|again|what do you mean|ngano man|ngano diay|unsa pasabot|bakit ganun|bakit po|paano yun|mas simple|more detail)[?!.\s]*$/i.test(
          low
        ));
    if (asksSimplerOrFollowUp && mem.turnCount > 0 && !detectVariableOrConceptTopic(low)) {
      return {
        intent: "simplify_follow_up",
        ideaCode: mem.lastIdeaCode || "I1",
        topicKey: mem.lastTopicKey || null,
      };
    }

    // 10. Friendly Smalltalk / Greetings / Acknowledgements
    if (
      /^(hi|hello|hey|yo|good morning|good afternoon|good evening|kumusta|kamusta|thank you|thanks|ty|salamat|got it|cool|awesome|nice|great|how are you|hello biovoice|hi biovoice|hey nova)[!.?,\s]*$/i.test(
        low
      )
    ) {
      return { intent: "conversational_smalltalk", ideaCode: mem.lastIdeaCode || "I1", topicKey: null };
    }

    // 11. Current status, step info, or rotating photosynthesis fun fact
    if (
      /\b(fun\s+fact|cool\s+fact|trivia|amazing\s+fact|did\s+you\s+know|surprise\s+me|what\s+step\s+am\s+i|where\s+am\s+i|current\s+step|my\s+progress|status\s+of\s+my\s+lab|what\s+did\s+i\s+write|my\s+notes|current\s+setup|current\s+beaker)\b/i.test(
        low
      )
    ) {
      return { intent: "step_status_or_fact", ideaCode: mem.lastIdeaCode || "I1", topicKey: null };
    }

    // 12. Counterfactual "What if..." lab scenarios
    if (
      /\b(what\s+if|what\s+happens\s+if|what\s+would\s+happen|suppose|if\s+i\s+|if\s+we\s+|if\s+the\s+|without\s+(?:light|sun|co2|water|chlorophyll|baking\s+soda|plants))\b/i.test(
        low
      )
    ) {
      return { intent: "what_if_scenario", ideaCode: mem.lastIdeaCode || "I7", topicKey: null };
    }

    // 13. Side-by-side comparison / "difference between X and Y" / "X vs Y"
    if (/\b(difference\s+between|compare\s+.+\s+(?:and|with|to|vs)|versus|\bvs\.?\b|different\s+from)\b/i.test(low)) {
      return { intent: "comparison_query", ideaCode: mem.lastIdeaCode || "I8", topicKey: null };
    }

    // 14. Dedicated Plain-Language Lab Concept & Variable Topics
    const matchedTopic = detectVariableOrConceptTopic(low);
    if (matchedTopic) {
      const topicObj = CONCEPT_TUTOR_TOPICS[matchedTopic] || MICRO_CONCEPT_ANSWERS[matchedTopic];
      return {
        intent: "concept_tutor",
        topicKey: matchedTopic,
        ideaCode: (topicObj && topicObj.ideaCode) || "I1",
      };
    }

    // 15. General Open-World OR Non-Lab Biology Questions -> Live Web Knowledge + Core Photosynthesis Bridge!
    if (!isStrictlyLabProtocolQuery(low)) {
      return {
        intent: "general_knowledge_redirect",
        ideaCode: mem.lastIdeaCode || "I1",
        topicKey: null,
      };
    }

    // 16. Core Idea Mapping I1–I9 (only for explicit Hydrilla/simulation protocol queries)
    if (/\b(dark|night|ngitngit|dilim|0 lx|lamp off|palong|patay ang ilaw|control setup)\b/i.test(low)) {
      return { intent: "concept", ideaCode: "I4", topicKey: "dark_night_respiration" };
    }
    if (/\b(level off|plateau|saturat|limiting|double|stop increasing|limit)\b/i.test(low)) {
      return { intent: "concept", ideaCode: "I5", topicKey: "limiting_factor_plateau" };
    }
    if (/\b(trial|3 trials|three trials|mean|average|vary|variation|magkaiba|lahi-lahi)\b/i.test(low)) {
      return { intent: "concept", ideaCode: "I6", topicKey: null };
    }
    if (/\b(constant|fair test|temperature|temp|cold|warm|26|thermometer|heat|nahco3|bicarbonate|buffer|enzyme|init)\b/i.test(low)) {
      return { intent: "concept", ideaCode: "I7", topicKey: "variables_all" };
    }
    if (/\b(calvin|stroma|atp|nadph|glucose|sugar|chemical energy|thylakoid)\b/i.test(low)) {
      return { intent: "concept", ideaCode: "I8", topicKey: "chloroplast_parts" };
    }
    if (/\b(ecosystem|food web|food chain|environment|important|value|organisme|halaga|hinungdanon)\b/i.test(low)) {
      return { intent: "concept", ideaCode: "I9", topicKey: "ecosystem_value" };
    }
    if (/\b(distance|10 cm|20 cm|30 cm|40 cm|farther|closer|duol|layo|malapit|malayo|lux)\b/i.test(low)) {
      return { intent: "concept", ideaCode: "I3", topicKey: "inverse_square_lux" };
    }
    if (/\b(bubble|bula|oxygen|o2|gas|count|rate)\b/i.test(low)) {
      return { intent: "concept", ideaCode: "I2", topicKey: "equation_walkthrough" };
    }
    if (/\b(light|chlorophyll|photon|kahayag|liwanag|predict|photosynthesis)\b/i.test(low)) {
      return { intent: "concept", ideaCode: "I1", topicKey: "equation_walkthrough" };
    }

    const spDefaultMap = { sp1: "I1", sp2: "I7", sp3: "I3", sp4: "I5", sp5: "I8", sp6: "I9" };
    return { intent: "concept", ideaCode: spDefaultMap[state.supportPoint] || "I1", topicKey: null };
  }

  function isDirectExplanationRequest(rawQuestion) {
    const low = String(rawQuestion || "").trim().toLowerCase();
    // If the student clicked the explicit "Hint for Part X" button or literally asks for a hint -> keep H!
    if (/\b(give me a hint|hint for part|just a hint|clue)\b/i.test(low)) {
      return false;
    }
    return /\b(explain|what is|what are|what's|what does|how does|how do|how is|why does|why do|why is|why are|define|meaning of|break down|simpler|simple|analogy|compare|difference|variables?|ano ang|paano|bakit|unsa ang|ngano|giunsa)\b/i.test(
      low
    );
  }

  function tryEvaluateMathQuery(rawQuestion) {
    const q = String(rawQuestion || "").trim();
    const avgMatch = q.match(/(?:average|mean)\s+(?:of\s+)?([0-9.\s,]+(?:and\s+[0-9.]+)?)/i);
    if (avgMatch) {
      const nums = avgMatch[1].match(/\d+(?:\.\d+)?/g);
      if (nums && nums.length >= 2) {
        const vals = nums.map(Number);
        const sum = vals.reduce((a, b) => a + b, 0);
        const mean = (sum / vals.length).toFixed(2).replace(/\.00$/, "");
        return `Sure thing! Adding ${vals.join(" + ")} gives ${sum}, and dividing by ${vals.length} gives a Mean of ${mean}.`;
      }
    }
    // Extract safe arithmetic expression containing only numbers and + - * / ( )
    let expr = q
      .replace(/÷/g, "/")
      .replace(/×/g, "*")
      .replace(/\bplus\b/gi, "+")
      .replace(/\bminus\b/gi, "-")
      .replace(/\btimes\b/gi, "*")
      .replace(/\bdivided by\b/gi, "/");
    const match = expr.match(/([0-9().\s]+(?:[+\-*/][0-9().\s]+)+)/);
    if (!match) return null;
    const cleanExpr = match[1].replace(/\s+/g, "");
    if (!/^[0-9+\-*/().]+$/.test(cleanExpr) || cleanExpr.length > 48) return null;
    try {
      const result = Function(`"use strict"; return (${cleanExpr});`)();
      if (typeof result === "number" && Number.isFinite(result)) {
        const formatted = Number.isInteger(result) ? String(result) : result.toFixed(3).replace(/0+$/, "").replace(/\.$/, "");
        return `Quick math check: ${cleanExpr} equals ${formatted}!`;
      }
    } catch (_) {}
    return null;
  }

  function analyzeSimulationDataQuestion(rawQuestion, langKey, snapshot) {
    const q = String(rawQuestion || "").toLowerCase();
    const trialMatch = q.match(/\btrial\s*([123])\b|\bt([123])\b/i);
    const trialNum = trialMatch ? Number(trialMatch[1] || trialMatch[2]) : null;
    const distMatch = q.match(/\b(10|20|30|40)\s*cm\b|\b(dark)\b/i);
    let targetDist = distMatch ? (distMatch[1] || distMatch[2]).toLowerCase() : null;

    // Summarize ALL completed conditions if the student asks about their overall table/results/trend
    const filledEntries = Object.entries(snapshot.recordedConditions).filter(([, info]) => info.mean !== null);
    if (/\b(my table|my data|my results|all my|my trend|compare my|check my data|what does my graph)\b/i.test(q)) {
      if (!filledEntries.length) {
        return `Hey! Looking at your ${snapshot.selectedPlant} table right now, no 60-second runs are saved yet! Pick a light distance like 10 cm, hit 'Start 60-Second Observation', and once your numbers appear, ask me again and I'll walk through your exact trend!`;
      }
      const summaryParts = filledEntries.map(([k, info]) => `${k === "dark" ? "Dark" : k + " cm"} (Mean ${info.mean.toFixed(1)})`);
      const litMeans = filledEntries.filter(([k]) => k !== "dark").map(([k, info]) => ({ k: Number(k), mean: info.mean }));
      let trendNote = "";
      if (litMeans.length >= 2) {
        litMeans.sort((a, b) => a.k - b.k);
        const top = litMeans[0];
        const bottom = litMeans[litMeans.length - 1];
        trendNote = `Notice how moving the lamp closer—from ${bottom.k} cm (${bottom.mean.toFixed(1)} bubbles) to ${top.k} cm (${top.mean.toFixed(1)} bubbles)—pushes your bubble rate up! That's because closer light packs more energy onto every Hydrilla leaf.`;
      }
      return `Let's read your live ${snapshot.selectedPlant} table together! So far you've recorded: ${summaryParts.join(", ")}. ${trendNote} Want to run the remaining distances or talk about why the steepest drop happens as you pull the lamp back?`;
    }

    // Extract any bubble count number mentioned
    const cleanedForNum = q
      .replace(/\btrial\s*[123]\b/g, "")
      .replace(/\b(10|20|30|40)\s*cm\b/g, "")
      .replace(/\b60\s*s(?:ec(?:onds)?)?\b/g, "");
    const numMatch = cleanedForNum.match(/\b(\d+(?:\.\d+)?)\b/);
    const mentionedVal = numMatch ? parseFloat(numMatch[1]) : null;

    // Match recorded condition closest to mentioned number
    if (!targetDist && mentionedVal !== null) {
      let bestKey = null;
      let bestDiff = Infinity;
      Object.entries(snapshot.recordedConditions).forEach(([k, info]) => {
        const candidates = [...info.trials.filter((v) => typeof v === "number"), info.mean].filter((v) => v !== null);
        candidates.forEach((v) => {
          const diff = Math.abs(v - mentionedVal);
          if (diff < bestDiff) {
            bestDiff = diff;
            bestKey = k;
          }
        });
      });
      if (bestKey && bestDiff <= 4) {
        targetDist = bestKey;
      }
    }

    if (!targetDist) {
      if (mentionedVal !== null && snapshot.selectedPlant === "Hydrilla") {
        if (mentionedVal >= 36) targetDist = "10";
        else if (mentionedVal >= 22) targetDist = "20";
        else if (mentionedVal >= 11) targetDist = "30";
        else if (mentionedVal >= 3) targetDist = "40";
        else targetDist = "dark";
      } else {
        targetDist = snapshot.selectedDistance;
      }
    }

    const condData = snapshot.recordedConditions[targetDist] || snapshot.recordedConditions[snapshot.selectedDistance];
    const distLabel = targetDist === "dark" ? "Dark Control (0 lux)" : `${targetDist} cm (${condData.lux.toLocaleString()} lux)`;
    const recordedT1 = condData.trials[0];
    const recordedMean = condData.mean;
    const asksMeanAndTrial = trialNum !== null && /\b(mean|average)\b/i.test(q);
    const activeTemp = snapshot.liveWaterTemp;

    let observedSummary = "";
    if (recordedMean !== null) {
      const doneList = condData.trials
        .map((v, idx) => (typeof v === "number" ? `Trial ${idx + 1}: ${v}` : null))
        .filter(Boolean)
        .join(", ");
      observedSummary = `Ooh, let's check your live numbers! For ${snapshot.selectedPlant} at ${distLabel}, your table has ${doneList}, giving a Mean of ${recordedMean.toFixed(1)} bubbles in 60 seconds. `;
    } else if (mentionedVal !== null) {
      observedSummary = `Good catch! A count around ${mentionedVal} bubbles in 60 seconds matches ${snapshot.selectedPlant} right around ${distLabel}. `;
    } else {
      observedSummary = `Right now your beaker holds ${snapshot.selectedPlant} at ${distLabel} in ${snapshot.dayNightMode}, sitting at ${activeTemp} degrees Celsius. `;
    }

    const trialVsMeanNote = asksMeanAndTrial
      ? `Quick tip on those labels: Trial ${trialNum} is just one single 60-second run, while Mean averages all runs filled in that row—so if only Trial ${trialNum} (${mentionedVal !== null ? mentionedVal : recordedT1 !== null ? recordedT1 : "one run"}) is recorded so far, your Mean stays equal to that single number until Trials 2 and 3 finish! `
      : "";

    let mechanismReason = "";
    if (snapshot.isNightTime || targetDist === "dark") {
      mechanismReason = snapshot.isNightTime
        ? `Because we're in Night mode—lamp switched OFF (0 lux) and water chilled to ${activeTemp} °C—leaf chlorophyll gets zero light energy AND chilly helper enzymes slow down, so oxygen bubbles drop right to zero!`
        : `In the Dark Control, zero light hits the leaves, so the water-splitting reaction pauses completely—leaving only 0 to 2 tiny trapped gas bubbles.`;
    } else if (targetDist === "10") {
      mechanismReason = `Why does it hit around 39 to 45 bubbles here? At 10 cm (2,500 lux), the light is super close and bright, AND the lamp's gentle warmth (${activeTemp} °C in your 0.2% baking soda water) keeps leaf enzymes moving briskly! It doesn't shoot infinitely higher because carbon dioxide uptake and leaf enzymes eventually reach top speed.`;
    } else if (targetDist === "20") {
      mechanismReason = `Here's why ~30 bubbles makes total sense at 20 cm! When you move the lamp twice as far—from 10 cm back to 20 cm—brightness actually drops to one-fourth (625 lux instead of 2,500 lux), because light spreads wider AND taller. That medium-high light at ${activeTemp} °C inside 0.2% sodium bicarbonate gives steady ~30–35 bubbles per minute instead of ~42 at 10 cm!`;
    } else {
      mechanismReason = `At ${distLabel} and ${activeTemp} °C inside 0.2% sodium bicarbonate water, the light beam has spread out thinner, so fewer light packets hit the green leaves every second—making oxygen bubbles pop off more slowly. Repeating 3 trials averages out natural plant fluctuations!`;
    }

    if (langKey === "fil") {
      const filNote = asksMeanAndTrial
        ? `Paalala lang: isang 60-second run pa lang ang Trial ${trialNum}, at average ng lahat ng trials ang Mean. `
        : "";
      return `${observedSummary}${filNote}Sa ${distLabel} at ${activeTemp} °C na may 0.2% NaHCO₃ (pinagkukunan ng CO₂), humihina ang sikat ng ilaw habang lumalayo ang lamp kaya natural na ganyan ang bilang ng bula!`;
    }
    if (langKey === "ceb") {
      const cebNote = asksMeanAndTrial
        ? `Timan-i: usa pa ka 60-second run ang Trial ${trialNum}, ug average sa tanang trials ang Mean. `
        : "";
      return `${observedSummary}${cebNote}Sa ${distLabel} ug ${activeTemp} °C sulod sa 0.2% NaHCO₃, nagdepende ang bula sa kakusgon sa kahayag ug kabaskog sa enzymes—mao nga sakto ra kaayo nang imong resulta!`;
    }

    return `${observedSummary}${trialVsMeanNote}${mechanismReason}`.trim();
  }

  function evaluateStudentWorkDraft(rawQuestion, langKey, snapshot) {
    const inlineClaim = rawQuestion
      .replace(/^(?:check my answer|check my|is my answer|am i right|review my|is this right|check if)[:,\s-]*/i, "")
      .trim();
    const draft = (inlineClaim.length >= 12 ? inlineClaim : "") || String(snapshot.studentStepNotes || "").trim();
    const step = ACTIVITY_STEPS[state.currentStepIndex] || ACTIVITY_STEPS[0];

    if (!draft) {
      return `I'd love to check your answer! Type your idea for ${step.partTitle} inside the Student Activity box—or just write it right here to me—and I'll tell you what's already awesome and how to make it even stronger!`;
    }

    const low = draft.toLowerCase();
    const strengths = [];
    const tips = [];

    if (/10\s*cm|closer|high light|bright/i.test(low)) strengths.push("correctly spotting that 10 cm / brighter light gives the fastest rate");
    if (/oxygen|o2/i.test(low)) strengths.push("identifying the bubble gas correctly as oxygen (O₂)");
    if (/independent|dependent|constant|fair|nahco3|26|60|3 trials|mean/i.test(low)) {
      strengths.push("connecting the experimental variables or repeated trials for a fair test");
    }
    if (/level|plateau|limit|co2|enzyme|calvin|rubisco/i.test(low)) strengths.push("catching why the curve slows down (limiting factors)");
    if (/glucose|food|respir|ecosystem|atp|nadph|thylakoid|stroma/i.test(low)) {
      strengths.push("linking light reactions to glucose and living ecosystems");
    }

    if (step.sp === "sp1" && !/oxygen|o2/i.test(low)) tips.push("make sure you name the gas inside the bubbles—oxygen (O₂)!");
    if (step.sp === "sp2" && !/3 trials|mean|average|constant|nahco3/i.test(low)) {
      tips.push("mention keeping 0.2% sodium bicarbonate, temperature, plant shoot, and 60s constant—and averaging 3 trials to reduce random blips.");
    }
    if (step.sp === "sp4" && !/limit|co2|enzyme|level|saturat/i.test(low)) {
      tips.push("add a line about why 10 cm levels off slightly—because helper enzymes or CO₂ reach max capacity!");
    }
    if (step.sp === "sp5" && !/glucose|sugar|food|respir|ecosystem/i.test(low)) {
      tips.push("connect ATP and NADPH to building glucose sugar for ecosystems!");
    }

    const praiseText = strengths.length
      ? `Nice job—you nailed ${strengths.join(", and ")}!`
      : `Good effort putting your thinking in your own words!`;
    const tipText = tips.length
      ? `One quick polish to level it up: ${tips.join(" Also, ")}`
      : `That explanation hits all the key senior high school biology ideas cleanly! Ready for the next step?`;

    return `Let's review what you wrote ("${draft.slice(0, 90)}${draft.length > 90 ? "..." : ""}")! ${praiseText} ${tipText}`;
  }

  function generateQuizQuestion(snapshot) {
    const quizzes = {
      sp1: {
        q: "Quick check! If you slide the lamp closer from 40 cm to 10 cm, what happens to the oxygen bubble count in 60 seconds—and WHY?",
        keywords: ["increase", "more", "higher", "faster", "more light", "stronger", "energy", "chlorophyll"],
        ideal: "Bubble count shoots up because closer light gives chlorophyll much more light energy every second to split water and release oxygen!",
      },
      sp2: {
        q: "Pop quiz on variables! In our Hydrilla setup, which one is the Independent Variable (what YOU change), and why do we run 3 trials instead of 1?",
        keywords: ["distance", "lamp", "light", "average", "mean", "reliable", "accurate", "variation", "error"],
        ideal: "Lamp distance is the Independent Variable we change, and 3 trials let us calculate a reliable Mean that smooths out small biological fluctuations!",
      },
      sp3: {
        q: "Think like a scientist: Why did Water Hyacinth produce almost no underwater bubbles compared to Hydrilla even under the same 10 cm lamp?",
        keywords: ["float", "air", "surface", "stomata", "above"],
        ideal: "Because Water Hyacinth's leaves float above water in the air, so its oxygen escapes straight into the air through leaf stomata instead of forming underwater bubbles!",
      },
      sp4: {
        q: "Brain teaser! 10 cm is 4× brighter than 20 cm—so why doesn't Hydrilla make 4× more bubbles at 10 cm?",
        keywords: ["limit", "co2", "enzyme", "saturat", "fast", "bottleneck", "max", "full"],
        ideal: "Because chlorophyll is already at max speed, so dissolved CO₂ or helper enzymes inside the leaf become the limiting factor bottleneck!",
      },
      sp5: {
        q: "Chloroplast check! What are the two energy-carrying 'batteries' made in the thylakoids that power glucose-building in the Calvin cycle?",
        keywords: ["atp", "nadph"],
        ideal: "ATP and NADPH! They carry energy from Stage 1 (thylakoids) to Stage 2 (Calvin cycle in the stroma) to make glucose sugar.",
      },
      sp6: {
        q: "Big-picture check! What happens to net oxygen bubbles if we flip to Night mode (lamp OFF, water ~18.5 °C), and why?",
        keywords: ["0", "zero", "stop", "no light", "respir", "cold", "slow"],
        ideal: "Bubbles drop to zero! Without light, photosynthesis pauses completely—while chilled mitochondria quietly keep doing cellular respiration 24/7.",
      },
    };
    const pick = quizzes[state.supportPoint] || quizzes.sp1;
    ensureConversationMemoryDefaults().pendingQuiz = {
      ideaCode: (ACTIVITY_STEPS[state.currentStepIndex] && ACTIVITY_STEPS[state.currentStepIndex].sp === "sp2") ? "I7" : "I3",
      keywords: pick.keywords,
      ideal: pick.ideal,
      askedAt: Date.now(),
    };
    return `${pick.q} Give me your best shot in a sentence—no pressure!`;
  }

  function gradeStudentQuizReply(rawQuestion) {
    const mem = ensureConversationMemoryDefaults();
    const pq = mem.pendingQuiz;
    mem.pendingQuiz = null;
    if (!pq) return "Awesome curiosity! Let's jump right back into the simulation—what would you like to explore?";
    const low = String(rawQuestion || "").toLowerCase();
    const hits = (pq.keywords || []).filter((kw) => low.includes(kw));
    if (hits.length >= 2 || (hits.length === 1 && low.length >= 16)) {
      return `Spot on!! You hit the core idea (${hits.slice(0, 3).join(", ")})! ${pq.ideal} Want another quick question, or shall we check your simulation?`;
    }
    return `Ooh, good try! Let's sharpen that thought together: ${pq.ideal} Makes more sense now?`;
  }

  function extractSearchTopicFromQuestion(rawQuestion) {
    let clean = String(rawQuestion || "").trim();
    clean = clean
      .replace(/[?!.]+$/g, "")
      .replace(/^(?:hey\s+biovoice|biovoice|nova|please|can\s+you|could\s+you|tell\s+me|explain\s+to\s+me|help\s+me\s+understand|do\s+you\s+know|teach\s+me\s+about)\s+/i, "")
      .replace(/^(?:what\s+is\s+the\s+meaning\s+of|what\s+does\s+|what\s+is|what's|what\s+are|who\s+is|who\s+was|who\s+invented|how\s+does|how\s+do|how\s+is|why\s+is|why\s+are|why\s+do|why\s+does|define|meaning\s+of|explain|about|ano\s+ang|ano\s+ibig\s+sabihin\s+ng|unsa\s+ang|unsay\s+pasabot\s+sa)\s+/i, "")
      .replace(/\b(?:mean|means|meaning|work|works)\s*$/i, "")
      .replace(/^(?:a|an|the)\s+/i, "")
      .trim();
    return clean;
  }

  function cleanEncyclopediaExtract(rawText) {
    const clean = String(rawText || "")
      .replace(/\[[0-9]+\]/g, "")
      .replace(/\s*\([^)]*(?:listen|pronunciation|\/[^/]+\/)[^)]*\)/gi, "")
      .replace(/\s+/g, " ")
      .trim();
    if (!clean) return "";
    const sentences = clean.match(/[^.!?]+[.!?]+/g) || [clean];
    let joined = "";
    for (let i = 0; i < Math.min(3, sentences.length); i++) {
      const next = (joined ? joined + " " : "") + sentences[i].trim();
      if (joined && next.length > 360) break;
      joined = next;
    }
    return joined.trim();
  }

  async function lookupWikipediaSummary(topic) {
    if (!topic || typeof fetch !== "function") return null;
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 4500) : null;
    const sig = ctrl ? ctrl.signal : undefined;
    try {
      // 1. Single-shot Wikipedia full-query Search + Extracts API (handles full natural questions!)
      const searchExtractUrl =
        `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(topic)}` +
        `&gsrlimit=1&prop=extracts&exintro=1&explaintext=1&exsentences=3&format=json&origin=*`;
      const qRes = await fetch(searchExtractUrl, { signal: sig });
      if (qRes.ok) {
        const qJson = await qRes.json();
        const pages = qJson && qJson.query && qJson.query.pages ? Object.values(qJson.query.pages) : [];
        if (pages.length && pages[0].extract) {
          const polished = cleanEncyclopediaExtract(pages[0].extract);
          if (polished && !/may refer to:\s*$/i.test(polished)) {
            return polished;
          }
        }
      }

      // 2. Direct Wikimedia REST Page Summary
      const slug = encodeURIComponent(topic.replace(/\s+/g, "_"));
      const directRes = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${slug}`, { signal: sig });
      if (directRes.ok) {
        const data = await directRes.json();
        if (data && data.extract && data.type !== "disambiguation") {
          return cleanEncyclopediaExtract(data.extract);
        }
      }

      // 3. Free Dictionary API (helpful for vocabulary words / phrases like idioms or terms)
      if (topic.split(/\s+/).length <= 2) {
        const dictRes = await fetch(
          `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(topic.toLowerCase())}`,
          { signal: sig }
        );
        if (dictRes.ok) {
          const entries = await dictRes.json();
          const firstDef =
            Array.isArray(entries) &&
            entries[0] &&
            Array.isArray(entries[0].meanings) &&
            entries[0].meanings[0] &&
            Array.isArray(entries[0].meanings[0].definitions) &&
            entries[0].meanings[0].definitions[0];
          if (firstDef && firstDef.definition) {
            return cleanEncyclopediaExtract(`${topic} (${entries[0].meanings[0].partOfSpeech || "term"}): ${firstDef.definition}`);
          }
        }
      }

      // 4. DuckDuckGo Instant Answer JSON fallback
      const ddgRes = await fetch(
        `https://api.duckduckgo.com/?q=${encodeURIComponent(topic)}&format=json&no_html=1&skip_disambig=1`,
        { signal: sig }
      );
      if (ddgRes.ok) {
        const ddg = await ddgRes.json();
        const abs = (ddg && (ddg.AbstractText || ddg.Definition || ddg.Answer)) || "";
        if (abs) return cleanEncyclopediaExtract(abs);
      }
    } catch (_) {
      // Network offline or timeout
    } finally {
      if (timer) clearTimeout(timer);
    }
    return null;
  }

  function buildTopicalPhotosynthesisBridge(rawQuestion, langKey, snapshot) {
    const low = String(rawQuestion || "").toLowerCase();
    const distLabel = snapshot.selectedDistance === "dark" ? "Dark Control" : `${snapshot.selectedDistance} cm`;
    const turn = (ensureConversationMemoryDefaults().turnCount || 0);

    if (langKey === "fil") {
      const opts = [
        `Balik tayo sa lab natin sandali: sa photosynthesis, ganyan din ka-konektado ang liwanag, tubig, at CO₂ para makagawa ng oxygen at pagkain sa ${snapshot.selectedPlant} mo sa ${distLabel}!`,
        `Ngayon, pag-usapan natin ulit ang ${snapshot.selectedPlant} sa ${distLabel} (${snapshot.liveWaterTemp} °C)—ano ang gusto mong i-test o itanong sa ${snapshot.currentStep}?`,
      ];
      return opts[turn % opts.length];
    }
    if (langKey === "ceb") {
      const opts = [
        `Karon balik ta sa core sa photosynthesis: sama sa imong gipangutana, nindot sab tan-awon giunsa pagbag-o sa ${snapshot.selectedPlant} sa ${distLabel} (${snapshot.liveWaterTemp} °C) ang kahayag ngadto sa preskong oxygen!`,
        `Balik ta sa atong ${snapshot.currentStep}—naa ba kay gustong sulayan o ipasabot sa imong ${snapshot.selectedPlant} setup?`,
      ];
      return opts[turn % opts.length];
    }

    if (/\b(light|color|sky|sun|solar|star|rainbow|wavelength|photon|blue|red|green)\b/i.test(low)) {
      return `Speaking of light—right here in photosynthesis, ${snapshot.selectedPlant} uses those exact red and blue light waves like tiny solar panels! Your lamp at ${distLabel} is testing how light brightness drives oxygen bubble speed.`;
    }
    if (/\b(food|eat|sugar|bread|cook|energy|calorie|fruit|glucose)\b/i.test(low)) {
      return `Speaking of food energy—almost every calorie in our diet traces back to plants turning sunlight, water, and CO₂ into glucose sugar right inside the chloroplast's stroma! Want to see how ${snapshot.selectedPlant} at ${distLabel} is doing right now?`;
    }
    if (/\b(air|breath|lung|oxygen|co2|carbon|climate|ocean|water|fish|warm|earth)\b/i.test(low)) {
      return `Notice the cool Earth link: every bubble escaping ${snapshot.selectedPlant} in your beaker is the same photosynthetic cycle keeping atmospheric oxygen breathable and pulling carbon dioxide out of air and water!`;
    }

    const rotatingBridges = [
      `Connecting back to our core topic: photosynthesis powers life on Earth the same clean way—turning light + water + CO₂ into oxygen and food right inside ${snapshot.selectedPlant} (${distLabel}, ${snapshot.liveWaterTemp} °C)!`,
      `Now tying that curiosity back into ${snapshot.currentStep}: want to test a variable, inspect what happens in Night mode, or check any concept from your Hydrilla beaker?`,
      `Pretty fascinating, right? Whenever you're ready to jump back to photosynthesis—ask me why brightness plateaus at 10 cm, test a 'what-if' scenario, or ask another outside question!`,
    ];
    return rotatingBridges[turn % rotatingBridges.length];
  }

  async function answerGeneralQuestionWithRedirect(rawQuestion, langKey, snapshot) {
    const topic = extractSearchTopicFromQuestion(rawQuestion);
    const topicLower = topic.toLowerCase();

    let factAnswer = GENERAL_KNOWLEDGE_MINI_KB[topicLower] || "";
    if (!factAnswer) {
      const matchedKey = Object.keys(GENERAL_KNOWLEDGE_MINI_KB).find(
        (k) => topicLower.includes(k) && k.length >= 3
      );
      if (matchedKey) factAnswer = GENERAL_KNOWLEDGE_MINI_KB[matchedKey];
    }
    if (!factAnswer && topic.length >= 2) {
      factAnswer = (await lookupWikipediaSummary(topic)) || "";
      if (!factAnswer && rawQuestion.trim().toLowerCase() !== topicLower) {
        factAnswer = (await lookupWikipediaSummary(rawQuestion.trim())) || "";
      }
    }

    const bridge = buildTopicalPhotosynthesisBridge(rawQuestion, langKey, snapshot);
    if (factAnswer) {
      const hooks = ["Ooh, great question!", "Oh, I've got you!", "Good one!", "Here's the clear scoop:"];
      const hook = hooks[(ensureConversationMemoryDefaults().turnCount || 0) % hooks.length];
      return `${hook} ${factAnswer} ${bridge}`;
    }

    const distLabel = snapshot.selectedDistance === "dark" ? "Dark Control" : `${snapshot.selectedDistance} cm`;
    const uncertainBridges = {
      en: `I'm not sure about "${topic || rawQuestion}" right now—please double-check with your Biology teacher or a reliable reference source. Whenever you're ready, let's continue exploring photosynthesis in your ${snapshot.selectedPlant} setup at ${distLabel} (${snapshot.currentStep})!`,
      fil: `Hindi ako sigurado sa sagot tungkol sa "${topic || rawQuestion}" sa ngayon—pakisuyo na itanong o i-check ito sa iyong Biology teacher o mapagkakatiwalaang sanggunian. Pagkatapos, ituloy natin ang pag-aaral ng photosynthesis sa iyong ${snapshot.selectedPlant} setup sa ${distLabel} (${snapshot.currentStep})!`,
      ceb: `Dili ko sigurado sa eksaktong tubag bahin sa "${topic || rawQuestion}" karon—palihog pangutana o i-check kini sa imong Biology teacher o kasaligan nga reperensya. Human niini, magpadayon ta sa imong photosynthesis activity sa ${snapshot.selectedPlant} sa ${distLabel} (${snapshot.currentStep})!`,
    };
    return uncertainBridges[langKey] || uncertainBridges.en;
  }

  function buildSimulationContextAddendum(langKey) {
    const activeTable = getActiveSimTable();
    const curTrials = activeTable[state.selectedDistance] || [null, null, null];
    const mean = computeMean(curTrials);
    const distLabel =
      state.selectedDistance === "dark" ? "Dark Control (0 lux)" : `${state.selectedDistance} cm`;

    if (mean !== null) {
      if (langKey === "fil") {
        return ` Sa live table mo ngayon para sa ${state.selectedPlant} sa ${distLabel} (${state.liveWaterTemp.toFixed(1)} °C), ang Mean mo ay ${mean.toFixed(1)} bubbles/60s!`;
      }
      if (langKey === "ceb") {
        return ` Sa imong live table karon alang sa ${state.selectedPlant} sa ${distLabel} (${state.liveWaterTemp.toFixed(1)} °C), ang imong Mean kay ${mean.toFixed(1)} bubbles/60s!`;
      }
      return ` Looking at your live table right now for ${state.selectedPlant} at ${distLabel} (${state.liveWaterTemp.toFixed(1)} °C), your current Mean is ${mean.toFixed(1)} bubbles in 60 seconds!`;
    }
    return "";
  }

  function ensureNonRepetitiveReply(candidateReply, langKey, snapshot) {
    const mem = ensureConversationMemoryDefaults();
    const norm = String(candidateReply || "").toLowerCase().replace(/\s+/g, " ").trim().slice(0, 140);
    const isDuplicate = mem.recentReplies.some((prev) => prev === norm);
    if (!isDuplicate) return candidateReply;

    // Guarantee fresh response on rare exact duplicate collisions
    const altStory = SIMPLER_ANALOGY_BANK[mem.lastIdeaCode] || SIMPLER_ANALOGY_BANK.I1;
    const distLabel = snapshot.selectedDistance === "dark" ? "Dark Control" : `${snapshot.selectedDistance} cm`;
    return `Let me put that a totally fresh way so I'm not repeating myself! ${altStory} Looking at ${snapshot.selectedPlant} right now at ${distLabel} (${snapshot.liveWaterTemp} °C), want to test a 'what-if' change or try a 1-question check?`;
  }

  async function generateConversationalBioVoiceReply(questionText, langCode) {
    const langKey = langCode === "fil-PH" ? "fil" : langCode === "ceb-PH" ? "ceb" : "en";
    const mem = ensureConversationMemoryDefaults();
    const classification = classifyQuestionAndConversationalIntent(questionText);
    const ideaCode = classification.ideaCode;
    const reqMap = { hint: "H", clarification: "C", explanation: "E" };
    let targetTier = reqMap[state.supportType] || "H";
    if (isDirectExplanationRequest(questionText)) {
      targetTier = "E";
    }
    const snapshot = buildFullSimulationSnapshot();
    const distLabel = snapshot.selectedDistance === "dark" ? "Dark Control" : `${snapshot.selectedDistance} cm`;
    const low = String(questionText || "").trim().toLowerCase();

    const finishReply = (rawReply, usedIdeaCode, actualType, topicKey, hintFirst) => {
      const reply = ensureNonRepetitiveReply(rawReply, langKey, snapshot);
      const sig = reply.toLowerCase().replace(/\s+/g, " ").trim().slice(0, 140);
      mem.recentReplies.push(sig);
      if (mem.recentReplies.length > 8) mem.recentReplies.shift();

      mem.turnCount += 1;
      mem.lastIdeaCode = usedIdeaCode || ideaCode;
      if (topicKey !== undefined) mem.lastTopicKey = topicKey;
      mem.lastSupportPoint = state.supportPoint;
      mem.lastSupportType = actualType;
      mem.lastQuestion = questionText;
      mem.lastReply = reply;
      return { reply, ideaCode: usedIdeaCode || ideaCode, actualType, hintFirst: Boolean(hintFirst) };
    };

    // 1. Guardrail: Direct test/quiz answer refusal
    if (classification.intent === "test_refusal") {
      const refusals = {
        en: "I'm cheering for you to earn that score yourself, so I can't reveal Pretest or Posttest letters! Tell me which concept or variable from the question feels fuzzy, and I'll break it down super clearly with a quick example!",
        fil: "Gusto kong makita na ikaw mismo ang nakakaintindi kaya hindi ako makapagbibigay ng sagot sa Pretest o Posttest! Sabihin mo na lang kung aling concept ang nakakalito at ipapaliwanag ko ito nang napakasimple!",
        ceb: "Gusto nako nga makat-on ka mismo maong dili ko makahatag og tubag sa Pretest o Posttest! Ingna lang ko unsang konsepto ang lisod sabton, ug ako ning pasimplehon para nimo!",
      };
      return finishReply(refusals[langKey], ideaCode, "H", mem.lastTopicKey, true);
    }

    // 2. BioVoice Self-Awareness
    if (classification.intent === "self_inquiry") {
      const selfText = handleSelfAwarenessQuery(low, langKey, snapshot);
      return finishReply(selfText, mem.lastIdeaCode || "I1", "C", "__self", false);
    }

    // 3. Friendly Smalltalk / Greetings
    if (classification.intent === "conversational_smalltalk") {
      const nameTag = state.isSandbox ? "friend" : (state.participantCode || "friend");
      const greetings = {
        en: `Hey ${nameTag}! I'm BioVoice—ready when you are! Right now we've got ${snapshot.selectedPlant} set at ${distLabel} in ${snapshot.dayNightMode} (${snapshot.liveWaterTemp} °C). Ask me literally anything—variables, 'what-if' ideas, tough terms, or even an outside trivia question!`,
        fil: `Kumusta ${nameTag}! Ako si BioVoice, handang tumulong anumang oras! Naka-setup ngayon ang ${snapshot.selectedPlant} sa ${distLabel} (${snapshot.liveWaterTemp} °C). Magtanong ka ng kahit ano—tungkol sa variables, eksperimento, o iba pang paksa!`,
        ceb: `Kumusta ${nameTag}! Ako si BioVoice, andam kanunay motabang! Naa karon ang ${snapshot.selectedPlant} sa ${distLabel} (${snapshot.liveWaterTemp} °C). Pangutana lang bisan unsa—variables, 'what-if' ideas, o bisan unsang pangutana sa kalibutan!`,
      };
      return finishReply(greetings[langKey], ideaCode, "C", mem.lastTopicKey, false);
    }

    // 4. Student Answer / Prediction Draft Checker
    if (classification.intent === "check_my_work") {
      const checkReply = evaluateStudentWorkDraft(questionText, langKey, snapshot);
      return finishReply(checkReply, ideaCode, "C", mem.lastTopicKey, false);
    }

    // 5. Interactive Quiz Mode
    if (classification.intent === "quiz_request") {
      const qReply = generateQuizQuestion(snapshot);
      return finishReply(qReply, ideaCode, "H", mem.lastTopicKey, true);
    }
    if (classification.intent === "quiz_grade") {
      const gReply = gradeStudentQuizReply(questionText);
      return finishReply(gReply, ideaCode, "E", mem.lastTopicKey, false);
    }

    // 6. Safe Arithmetic / Mean Calculator
    if (classification.intent === "math_eval") {
      const mathAns = tryEvaluateMathQuery(questionText);
      if (mathAns) {
        return finishReply(`${mathAns} Now let's hop back to your ${snapshot.selectedPlant} setup at ${distLabel}—any trial numbers you'd like to interpret?`, "I6", "E", "math_eval", false);
      }
    }

    // 7. Live Simulation Data & Quantitative Result Analysis
    if (classification.intent === "sim_data_query") {
      const dataReply = analyzeSimulationDataQuestion(questionText, langKey, snapshot);
      return finishReply(dataReply, "I6", "E", "sim_data_query", false);
    }

    // 8. Conversational Follow-up ("yes", "sure", "the first one", "explain differently")
    if (classification.intent === "conversational_follow_up") {
      const cont = handleConversationalFollowUp(low, langKey, snapshot);
      if (cont) {
        return finishReply(cont.reply, cont.ideaCode, cont.actualType || "E", cont.topicKey, false);
      }
    }

    // 9. Simplification / Everyday-Analogy Follow-up
    if (classification.intent === "simplify_follow_up") {
      const prevTopicKey = mem.lastTopicKey;
      const prevTopic = prevTopicKey && CONCEPT_TUTOR_TOPICS[prevTopicKey];
      mem.simplificationDepth = (mem.simplificationDepth || 0) + 1;
      if (prevTopic && prevTopic[langKey] && prevTopic[langKey].analogy) {
        return finishReply(
          `Ooh, let's drop all the textbook words and make this crystal clear! ${prevTopic[langKey].analogy} Makes way more sense when you picture it like that, right?`,
          prevTopic.ideaCode || ideaCode,
          "E",
          prevTopicKey,
          false
        );
      }
      if (prevTopic && prevTopic.en && prevTopic.en.analogy) {
        return finishReply(
          `Let's strip out the jargon and use an easy everyday picture! ${prevTopic.en.analogy} Pretty neat when you see it that way, right?`,
          prevTopic.ideaCode || ideaCode,
          "E",
          prevTopicKey,
          false
        );
      }
      const simpleStory = SIMPLER_ANALOGY_BANK[ideaCode] || SIMPLER_ANALOGY_BANK.I1;
      return finishReply(
        `Let's make it super easy with zero complicated words! ${simpleStory} Want to try seeing that happen right in your beaker?`,
        ideaCode,
        "E",
        prevTopicKey,
        false
      );
    }

    // 10. Status, Progress & Fun Facts
    if (classification.intent === "step_status_or_fact") {
      const statusOut = tryAnswerStepOrStatusQuery(low, langKey, snapshot);
      if (statusOut) return finishReply(statusOut.reply, statusOut.ideaCode, "C", mem.lastTopicKey, false);
    }

    // 11. Compositional "What-If" Causal Scenarios
    if (classification.intent === "what_if_scenario") {
      const whatIfOut = tryAnswerWhatIfScenario(low, langKey, snapshot);
      if (whatIfOut) return finishReply(whatIfOut, "I7", "E", "what_if_scenario", false);
      // General "what if" outside core lab falls through smoothly to open knowledge!
      const openWhatIf = await answerGeneralQuestionWithRedirect(questionText, langKey, snapshot);
      return finishReply(openWhatIf, ideaCode, "C", mem.lastTopicKey, false);
    }

    // 12. Side-by-Side Comparison / Contrast ("X vs Y", "difference between X and Y")
    if (classification.intent === "comparison_query") {
      const cmpOut = await tryAnswerComparisonQuery(questionText, low, langKey, snapshot);
      if (cmpOut) return finishReply(cmpOut.reply, cmpOut.ideaCode, "E", "comparison", false);
    }

    // 13. Multi-Angle Granular Concept & Variable Tutor
    if (classification.intent === "concept_tutor" && classification.topicKey) {
      mem.simplificationDepth = 0;
      const picked = pickFreshTopicReply(classification.topicKey, langKey, snapshot, false);
      if (picked) {
        return finishReply(picked.reply, picked.ideaCode, picked.actualType, picked.topicKey, false);
      }
    }

    // 14. Open-World & Non-Lab Biology Live Knowledge Lookup + Core Photosynthesis Bridge
    if (classification.intent === "general_knowledge_redirect") {
      const replyText = await answerGeneralQuestionWithRedirect(questionText, langKey, snapshot);
      return finishReply(replyText, ideaCode, "C", mem.lastTopicKey, false);
    }

    // 15. Multi-angle core Idea I1–I9 fallback for direct Hydrilla lab questions
    let followUpPrefix = "";
    if (mem.turnCount > 0 && mem.lastIdeaCode === ideaCode && targetTier !== "E") {
      const prevTier = mem.lastSupportType || "H";
      targetTier = prevTier === "H" ? "C" : "E";
      const prefixes = {
        en: "Let's dig a little deeper on that! ",
        fil: "Palalimin natin nang simple iyon! ",
        ceb: "Atong palawman og gamay pero sayon gihapon! ",
      };
      followUpPrefix = prefixes[langKey];
    }

    const entry = IDEA_KNOWLEDGE_BASE[ideaCode] || IDEA_KNOWLEDGE_BASE.I1;
    const baseText = (entry[langKey] && entry[langKey][targetTier]) || entry.en[targetTier];
    const simAddendum = targetTier !== "H" ? buildSimulationContextAddendum(langKey) : "";

    const finalReply = `${followUpPrefix}${baseText}${simAddendum}`.trim();
    return finishReply(finalReply, ideaCode, targetTier, classification.topicKey || mem.lastTopicKey, targetTier === "H");
  }

  function initBioVoiceGreeting() {
    const stream = $("chat-messages");
    if (!stream) return;
    stream.innerHTML = "";
    state.conversationMemory = {
      turnCount: 0,
      lastIdeaCode: "I1",
      lastTopicKey: "",
      lastSupportPoint: state.supportPoint,
      lastSupportType: "hint",
      simplificationDepth: 0,
      pendingQuiz: null,
      pendingOffer: null,
      topicVisitCounts: {},
      recentReplies: [],
      lastQuestion: "",
      lastReply: "",
      messages: [],
    };

    const greeting =
      state.isSandbox
        ? "Hey there! I'm BioVoice—your AI biology partner! Ask me literally anything—like what I am, 'what if we use green light?', breaking down variables simply, or any real-world question—and I'll talk it through clearly while tying it back to photosynthesis!"
        : `Hey ${state.participantCode}! I'm BioVoice, your AI Biology partner! Ask me anything in English, Filipino, or Cebuano—variables, 'what-if' tests, simple analogies, your bubble numbers, or everyday curiosity—and I'll guide you step by step!`;

    appendChatBubble("assistant", greeting, "BioVoice · Nova Companion Ready (Ask Anything · Photosynthesis Core)");
    renderPromptChips();
  }

  /** Escape HTML special characters so dynamic text renders safely inside templates. */
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function appendChatBubble(role, text, metaLabel) {
    const stream = $("chat-messages");
    if (!stream) return;
    const div = document.createElement("div");
    div.className = `chat-bubble ${role}`;
    const safeHtml = escapeHtml(text)
      .replace(/\$\\text\{CO\}_2\$/g, "CO₂")
      .replace(/\$\\text\{H\}_2\\text\{O\}\$/g, "H₂O")
      .replace(/\$\\text\{O\}_2\$/g, "O₂")
      .replace(/\$\\text\{C\}_6\\text\{H\}_\{12\}\\text\{O\}_6\$/g, "C₆H₁₂O₆")
      .replace(/\$\\text\{NaHCO\}_3\$/g, "NaHCO₃")
      .replace(/\$26\.0\\text\{ \}\^\\circ\\text\{C\}\$/g, "26.0 °C")
      .replace(/\$0\.2\\%\$/g, "0.2%")
      .replace(/\$0\.2\\%\\text\{ NaHCO\}_3\$/g, "0.2% NaHCO₃")
      .replace(/\$60\\text\{ seconds\}\$/g, "60 seconds")
      .replace(/\$\(\\text\{T1\}\+\\text\{T2\}\+\\text\{T3\}\)\÷ 3\$/g, "(T1+T2+T3) ÷ 3")
      .replace(/\$\(\\text\{T1\}\+\\text\{T2\}\+\\text\{T3\}\)\/3\$/g, "(T1+T2+T3)/3")
      .replace(/\\div/g, "÷");

    div.innerHTML = `<span class="chat-meta-tag">${metaLabel}</span><div>${safeHtml}</div>`;
    stream.appendChild(div);
    stream.scrollTop = stream.scrollHeight;
  }

  function renderPromptChips() {
    const container = $("prompt-chips");
    if (!container) return;

    const chipsBySp = {
      sp1: [
        "Explain photosynthesis in simple everyday words",
        "Why does the plant need light?",
        "Ngano man nga adunay bubbles ang Hydrilla?",
        "Bakit kailangan ng liwanag sa photosynthesis?",
      ],
      sp2: [
        "Explain all 3 variables simply (Independent, Dependent, Constant)",
        "Why do we put 0.2% NaHCO₃ (baking soda) in the water?",
        "Why do we run 3 trials per distance?",
      ],
      sp3: [
        "Compare my results and explain my trend",
        "Why did bubbles drop at 40 cm vs 10 cm?",
        "Why does Water Hyacinth make fewer underwater bubbles?",
      ],
      sp4: [
        "Why doesn't 10 cm make 4× more bubbles than 20 cm?",
        "How does temperature affect enzymes in Day vs Night?",
        "Quiz me on this step!",
      ],
      sp5: [
        "Explain thylakoids, stroma, ATP & NADPH like I'm a beginner",
        "Why is photosynthesis important to ecosystems?",
      ],
      sp6: [
        "Check my answer for this step!",
        "Can you explain that simpler with an analogy?",
      ],
    };

    const chips = chipsBySp[state.supportPoint] || chipsBySp.sp1;
    container.innerHTML = chips
      .map(
        (c) => `<button type="button" class="prompt-chip" data-chip-prompt="${c.replace(/"/g, "&quot;")}">${c}</button>`
      )
      .join("");

    container.querySelectorAll(".prompt-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        const promptText = btn.getAttribute("data-chip-prompt");
        const input = $("question-input");
        if (input) input.value = promptText;
        submitBioVoiceQuestion(promptText, "typed");
      });
    });
  }

  async function submitBioVoiceQuestion(rawQuestion, inputMode) {
    const question = String(rawQuestion || "").trim();
    if (!question) return;

    if (!state.bioVoiceAllowed) {
      appendChatBubble(
        "assistant",
        "BioVoice is disabled for your current session mode or group assignment.",
        "System Notice"
      );
      return;
    }

    // 1. Detect language automatically (or use manual override)
    const detected = detectLanguageUtterance(question, state.languageMode);
    state.lastDetectedLanguage = detected.code;
    state.lastDetectedLanguageLabel = detected.label;

    const langBadge = $("detected-language-badge");
    if (langBadge) {
      langBadge.textContent = `Detected: ${detected.label}`;
    }

    const stepObj = ACTIVITY_STEPS[state.currentStepIndex] || ACTIVITY_STEPS[0];
    appendChatBubble(
      "user",
      question,
      `${state.participantCode || "You"} · ${stepObj.spCode} · ${inputMode === "voice" ? "🎙️ Spoken" : "⌨️ Typed"}`
    );

    const inputEl = $("question-input");
    if (inputEl) inputEl.value = "";

    state.conversationMemory.messages.push({ role: "user", text: question });

    // 2. Query /api/chat with full live simulation snapshot (supports live Gemini AI + Cognitive Tutor)
    let finalReplyObj = null;
    let activeProviderTag = "Smart Tutor";
    const fullSnapshot = buildFullSimulationSnapshot();
    try {
      const res = await fetch(resolveApiUrl("/api/chat"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          participantCode: state.participantCode,
          isSandbox: state.isSandbox,
          supportPoint: state.supportPoint,
          supportType: state.supportType,
          languageMode: state.languageMode,
          question,
          messages: state.conversationMemory.messages,
          simulationContext: fullSnapshot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        appendChatBubble("assistant", data.error || "Access restricted.", "Protocol Guardrail");
        return;
      }
      if (data.detectedLanguage) {
        state.lastDetectedLanguage = data.detectedLanguage;
        state.lastDetectedLanguageLabel = data.detectedLanguageLabel || detected.label;
        if (langBadge) langBadge.textContent = `Detected: ${state.lastDetectedLanguageLabel}`;
      }
      if (data.useCuratedEngine === false && data.reply) {
        const cls = classifyQuestionAndConversationalIntent(question);
        activeProviderTag = data.provider && data.provider.includes("gemini") ? "Gemini AI" : "AI Tutor";
        finalReplyObj = {
          reply: data.reply,
          ideaCode: cls.ideaCode,
          actualType: isDirectExplanationRequest(question)
            ? "E"
            : state.supportType === "explanation"
            ? "E"
            : state.supportType === "clarification"
            ? "C"
            : "H",
          hintFirst: state.supportType === "hint" && !isDirectExplanationRequest(question),
        };
      }
    } catch (_) {
      // Offline / static host uses Cognitive Tutor + Live Knowledge Lookup
    }

    if (!finalReplyObj) {
      finalReplyObj = await generateConversationalBioVoiceReply(question, state.lastDetectedLanguage);
    }

    state.conversationMemory.messages.push({ role: "assistant", text: finalReplyObj.reply });

    const typeLabels = { H: "Hint (H)", C: "Clarification (C)", E: "Explanation (E)" };
    appendChatBubble(
      "assistant",
      finalReplyObj.reply,
      `BioVoice (${activeProviderTag}) · ${stepObj.spCode} · ${typeLabels[finalReplyObj.actualType] || "Explanation"} · ${finalReplyObj.ideaCode} · ${state.lastDetectedLanguageLabel}`
    );

    // 3. Speak response out loud with expressive intonation if voice is enabled
    speakBioVoiceResponse(finalReplyObj.reply, state.lastDetectedLanguage);

    // 4. Show student worksheet/teacher check bar
    const checkBar = $("student-check-bar");
    if (checkBar) checkBar.hidden = false;

    // 5. Log interaction to Appendix I if official Intervention participant (never log Guest/Sandbox)
    if (!state.isSandbox && state.activeRole === "student" && isInterventionGroup(state.participantGroup)) {
      await recordAppendixILog({
        participantCode: state.participantCode,
        session: state.studyConfig.activeSession,
        activityPart: stepObj.partTitle.split(" — ")[0],
        supportPoint: stepObj.spCode,
        requestType: finalReplyObj.actualType,
        actualResponseType: finalReplyObj.actualType,
        ideaCode: finalReplyObj.ideaCode,
        topicTitle: IDEA_CATALOG[finalReplyObj.ideaCode] || "",
        inputMode,
        language: state.lastDetectedLanguage,
        detectedLanguageLabel: state.lastDetectedLanguageLabel,
        studentRequestSummary: question.slice(0, 220),
        bioVoiceResponseSummary: finalReplyObj.reply.slice(0, 260),
        hintFirst: finalReplyObj.hintFirst ? "Yes" : "No",
      });
    }
  }

  async function recordAppendixILog(payload) {
    payload = Object.assign({}, payload, {
      studentRequestSummary: cleanMathNotation(payload.studentRequestSummary),
      bioVoiceResponseSummary: cleanMathNotation(payload.bioVoiceResponseSummary),
    });
    try {
      const res = await fetch(resolveApiUrl("/api/logs"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.interactionId) {
          state.lastInteractionId = data.interactionId;
        }
      }
    } catch (_) {
      // Queue in localStorage if running on static host
      const localLogs = JSON.parse(localStorage.getItem("biovoice_offline_logs") || "[]");
      const id = "BVLOG-LOCAL-" + Date.now();
      state.lastInteractionId = id;
      localLogs.push(Object.assign({ interactionId: id, timestamp: new Date().toISOString() }, payload));
      localStorage.setItem("biovoice_offline_logs", JSON.stringify(localLogs));
    }
  }

  async function handleStudentVerificationCheck(checkType) {
    const checkBar = $("student-check-bar");
    if (checkBar) checkBar.hidden = true;
    if (!state.lastInteractionId) return;
    try {
      await fetch(resolveApiUrl("/api/logs"), {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          interactionId: state.lastInteractionId,
          action: "student_check",
          checkedWithSheetOrTeacher: checkType,
        }),
      });
    } catch (_) {}
  }

  // ==========================================================================
  // 13. NATURAL VOICE INTERACTION (SPEECH SYNTHESIS & RECOGNITION)
  // ==========================================================================
  function cleanTextForNaturalSpeech(rawText) {
    return String(rawText || "")
      .replace(/6\s*CO₂\s*\+\s*6\s*H₂O[^→]*→[^\n]+/gi, "six carbon dioxide plus six water, with light and chlorophyll, make glucose and six oxygen")
      .replace(/CO₂|CO2/g, "carbon dioxide")
      .replace(/H₂O|H2O/g, "water")
      .replace(/O₂|O2/g, "oxygen")
      .replace(/C₆H₁₂O₆|C6H12O6/g, "glucose")
      .replace(/0\.2%\s*NaHCO₃|0\.2%\s*NaHCO3/gi, "0.2 percent sodium bicarbonate")
      .replace(/NaHCO₃|NaHCO3/g, "sodium bicarbonate")
      .replace(/(\d+(?:\.\d+)?)\s*°C/g, "$1 degrees Celsius")
      .replace(/\blx\b/gi, "lux")
      .replace(/(\d+)\s*cm\b/gi, "$1 centimeters")
      .replace(/bubbles\/60s/gi, "bubbles per 60 seconds")
      .replace(/\b60s\b/gi, "60 seconds")
      .replace(/~(\d)/g, "about $1")
      .replace(/\bQ₁₀\b|Q10/g, "temperature Q10 factor")
      .replace(/(\d+(?:\.\d+)?)%/g, "$1 percent")
      .replace(/\be\.g\.,?/gi, "for example,")
      .replace(/\bi\.e\.,?/gi, "that is,")
      .replace(/\\text\{([^}]+)\}/g, "$1")
      .replace(/[\$\\*_`~•]/g, "")
      .replace(/&rarr;|→/g, " makes ")
      .replace(/&uarr;|↑/g, " gas ")
      .replace(/÷/g, " divided by ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function scoreVoiceForPersona(voice, langCode, persona) {
    const name = (voice.name || "").toLowerCase();
    const lang = (voice.lang || "").toLowerCase();
    let score = 0;

    // Penalize legacy/robotic voices strongly
    if (/fred|albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|organ|trinoids|whisper|zarvox|kathy|ralph|junior|bruce|victoria|agnes|vicki|espeak|compact/i.test(name)) {
      score -= 120;
    }

    // Huge boost for neural / enhanced / premium natural synthesis voices
    if (/natural|neural|online|wavenet|studio|enhanced|premium|siri/i.test(name)) {
      score += 140;
    }

    // Warm Nova-like expressive voice preferences
    if (/ava|emma|aria|jenny|nova|samantha|serena|zoe|nicky|allison|stephanie|joanna|salli|karen|tessa|moira|google uk english female|google us english/i.test(name)) {
      score += persona === "nova" ? 95 : 75;
    } else if (/google|microsoft|apple|daniel|arthur|oliver|guy|andrew/i.test(name)) {
      score += persona === "studio" ? 75 : 40;
    }

    // Language alignment
    if (langCode === "fil-PH" || langCode === "ceb-PH") {
      if (/fil|tl|ph/.test(lang) || /filipino|tagalog|philippines|blessica|angelo/i.test(name)) {
        score += 110;
      } else if (/en/.test(lang)) {
        score += 20;
      }
    } else {
      if (lang === "en-us" || lang === "en-gb" || lang === "en-ph" || lang === "en-au") {
        score += 80;
      } else if (/^en/.test(lang)) {
        score += 55;
      } else {
        score -= 50;
      }
    }

    if (voice.localService === false) {
      score += 20;
    }
    return score;
  }

  function selectBestVoice(langCode) {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;

    const persona = state.voicePersona || "nova";
    let bestVoice = voices[0];
    let bestScore = -Infinity;
    for (let i = 0; i < voices.length; i++) {
      const sc = scoreVoiceForPersona(voices[i], langCode, persona);
      if (sc > bestScore) {
        bestScore = sc;
        bestVoice = voices[i];
      }
    }
    state.activeVoiceName = (bestVoice && bestVoice.name) || "";
    return bestVoice;
  }

  function splitIntoNaturalSentences(text) {
    const raw = String(text || "").trim();
    if (!raw) return [];
    const masked = raw
      .replace(/(\d)\.(?=\d)/g, "$1\uE000")
      .replace(/\.\.\./g, "\uE001")
      .replace(/\b(e\.g|i\.e|vs|etc|approx|dr|mr|ms)\./gi, (m) => m.replace(/\./g, "\uE000"));
    return masked
      .replace(/([.!?]+)(?=\s|$)/g, "$1\uE002")
      .split("\uE002")
      .map((p) => p.replace(/\uE000/g, ".").replace(/\uE001/g, "...").trim())
      .filter(Boolean);
  }

  /**
   * Segments cleaned text into lively 4-12 word breath phrases preserving expressive cues.
   */
  function segmentIntoIntonationPhrases(cleanText) {
    const sentences = splitIntoNaturalSentences(cleanText);
    const phrases = [];

    for (let i = 0; i < sentences.length; i++) {
      const s = sentences[i];
      // Split question tag tails like ", right?" or ", makes sense?" for audible rising inflection
      const qTag = s.match(/^(.{14,}?),\s*((?:right|okay|yeah|no|makes sense|pretty cool|cool)\?)$/i);
      if (qTag) {
        phrases.push({ text: qTag[1].trim(), cue: "pivot" });
        phrases.push({ text: qTag[2].trim(), cue: "question_tag" });
        continue;
      }

      // Split on expressive punctuation (em-dashes, ellipses, colons, semicolons)
      const firstSplit = s
        .replace(/\s*—\s*/g, "—| ")
        .replace(/\.\.\.\s*/g, "...| ")
        .replace(/:\s+/g, ":| ")
        .replace(/;\s+/g, ";| ")
        .split("|")
        .map((c) => c.trim())
        .filter(Boolean);

      const expanded = [];
      for (let j = 0; j < firstSplit.length; j++) {
        let seg = firstSplit[j];
        // Further split long segments cleanly on natural causal/contrast commas
        if (seg.length >= 68) {
          const commaParts = seg.split(/,\s+(?=(?:because|so|while|which|whereas|meaning|and\s+that|making|letting|giving|since|though)\b)/i);
          if (commaParts.length > 1) {
            commaParts.forEach((cp, ci) => {
              expanded.push(ci < commaParts.length - 1 ? cp.trim() + "," : cp.trim());
            });
            continue;
          }
          // Generic mid-comma split if still very long
          const midIdx = seg.indexOf(", ", Math.floor(seg.length * 0.35));
          if (midIdx > 22 && midIdx < seg.length - 20) {
            expanded.push(seg.slice(0, midIdx + 1).trim());
            expanded.push(seg.slice(midIdx + 2).trim());
            continue;
          }
        }
        expanded.push(seg);
      }

      expanded.forEach((part, idxInSent) => {
        const cleanSpoken = part.replace(/\s*—/g, ",").replace(/\.\.\./g, ",").replace(/\s+/g, " ").trim();
        if (!cleanSpoken) return;
        let cue = "body";
        if (/[!]$/.test(part) || /^(ooh|aha|oh|hey|wow|spot on|nice|awesome|picture|imagine|let's|wait)\b/i.test(part)) {
          cue = "hook";
        } else if (/\?$/.test(part)) {
          cue = "question";
        } else if (/[—:]$|\.\.\.$/.test(part)) {
          cue = "pivot";
        } else if (/\(.*\)/.test(part) || /^(for example|like|basically|even|pretty|quick tip|actually)\b/i.test(part)) {
          cue = "aside";
        } else if (
          /\b(independent variable|dependent variable|controlled variable|constant variable|limiting factor|light saturation|bottleneck|photolysis|chlorophyll|slows|stops|speeds|important|key|depends on|turns into|four times|one-fourth)\b/i.test(
            part
          )
        ) {
          cue = "emphasis";
        } else if (i === sentences.length - 1 && idxInSent === expanded.length - 1 && sentences.length > 1) {
          cue = "warm_close";
        }

        // Merge tiny < 10 char fragments except hooks/tags
        if (
          phrases.length > 0 &&
          cleanSpoken.length < 11 &&
          cue !== "hook" &&
          cue !== "question_tag" &&
          cue !== "question"
        ) {
          phrases[phrases.length - 1].text += " " + cleanSpoken;
        } else {
          phrases.push({ text: cleanSpoken, cue });
        }
      });
    }
    return phrases;
  }

  function computePhraseProsody(unit, idx, total, persona) {
    const profile =
      persona === "mentor"
        ? { basePitch: 0.99, swing: 0.75, baseRate: 0.95 }
        : persona === "studio"
        ? { basePitch: 1.03, swing: 0.88, baseRate: 1.08 }
        : { basePitch: 1.07, swing: 1.0, baseRate: 1.02 }; // nova expressive default

    const sw = profile.swing;
    let pitchOffset = 0;
    let rateMult = 1.0;
    let pauseMs = 55;

    switch (unit.cue) {
      case "hook":
        pitchOffset = 0.16 * sw;
        rateMult = 1.06;
        pauseMs = 95;
        break;
      case "question_tag":
        pitchOffset = 0.21 * sw;
        rateMult = 0.93;
        pauseMs = 155;
        break;
      case "question":
        pitchOffset = 0.14 * sw;
        rateMult = 0.96;
        pauseMs = 150;
        break;
      case "pivot":
        pitchOffset = 0.10 * sw;
        rateMult = 1.02;
        pauseMs = 85;
        break;
      case "aside":
        pitchOffset = 0.11 * sw;
        rateMult = 1.07;
        pauseMs = 45;
        break;
      case "emphasis":
        pitchOffset = -0.09 * sw;
        rateMult = 0.90;
        pauseMs = 85;
        break;
      case "warm_close":
        pitchOffset = -0.06 * sw;
        rateMult = 0.96;
        pauseMs = 0;
        break;
      default: {
        // Dynamic undulating conversational contour so body phrases never sound steady-state
        const wavePitch = [0.07, -0.06, 0.09, -0.05][idx % 4];
        const waveRate = [1.04, 0.94, 1.05, 0.97][idx % 4];
        pitchOffset = wavePitch * sw;
        rateMult = waveRate;
        pauseMs = idx === total - 1 ? 0 : 40;
        break;
      }
    }

    return {
      pitch: Math.max(0.84, Math.min(1.34, profile.basePitch + pitchOffset)),
      rateMult: profile.baseRate * rateMult,
      pauseMs,
    };
  }

  function speakBioVoiceResponse(text, langCode) {
    const clean = cleanTextForNaturalSpeech(text);
    state.lastSpokenText = clean;
    state.lastSpokenLang = langCode || "en-PH";

    if (state.voiceMuted || !("speechSynthesis" in window) || !clean) return;

    stopSpeechOutput();
    const seqId = state.speechSequenceId;
    const orb = $("bv-orb-indicator");
    if (orb) orb.classList.add("is-speaking");

    const persona = state.voicePersona || "nova";
    const userRate = Number(state.voiceSpeed) || 1.0;
    const chosenVoice = selectBestVoice(state.lastSpokenLang);
    const units = segmentIntoIntonationPhrases(clean);
    const resolvedLang = chosenVoice && chosenVoice.lang
      ? chosenVoice.lang
      : state.lastSpokenLang === "en-PH"
      ? "en-US"
      : "fil-PH";

    function speakUnitAt(idx) {
      if (seqId !== state.speechSequenceId || state.voiceMuted) return;
      if (idx >= units.length) {
        state.activeUtterance = null;
        if (orb) orb.classList.remove("is-speaking");
        return;
      }

      const unit = units[idx];
      const prosody = computePhraseProsody(unit, idx, units.length, persona);
      const utterance = new SpeechSynthesisUtterance(unit.text);
      state.activeUtterance = utterance; // Prevent Safari GC from dropping mid-speech callbacks
      if (chosenVoice) utterance.voice = chosenVoice;
      utterance.lang = resolvedLang;
      utterance.rate = Math.max(0.76, Math.min(1.40, userRate * prosody.rateMult));
      utterance.pitch = prosody.pitch;
      utterance.volume = 1.0;

      let finished = false;
      const advance = () => {
        if (finished || seqId !== state.speechSequenceId) return;
        finished = true;
        const tid = setTimeout(() => speakUnitAt(idx + 1), prosody.pauseMs);
        state.speechTimers.push(tid);
      };

      utterance.onend = advance;
      utterance.onerror = () => {
        if (seqId === state.speechSequenceId && orb) {
          orb.classList.remove("is-speaking");
        }
        state.activeUtterance = null;
      };

      window.speechSynthesis.speak(utterance);
    }

    speakUnitAt(0);
  }

  function stopSpeechOutput() {
    state.speechSequenceId = (state.speechSequenceId || 0) + 1;
    state.activeUtterance = null;
    if (Array.isArray(state.speechTimers)) {
      state.speechTimers.forEach((tid) => clearTimeout(tid));
      state.speechTimers = [];
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    const orb = $("bv-orb-indicator");
    if (orb) orb.classList.remove("is-speaking");
  }

  function toggleVoiceRecording() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const statusEl = $("speech-status-text");
    const micBtn = $("mic-btn");
    const micLbl = $("mic-btn-label");
    const orb = $("bv-orb-indicator");

    if (!SpeechRec) {
      if (statusEl) {
        statusEl.textContent = "Browser speech recognition unavailable — please type your question below.";
      }
      return;
    }

    if (state.isListening && state.recognition) {
      state.recognition.stop();
      return;
    }

    stopSpeechOutput();
    const rec = new SpeechRec();
    state.recognition = rec;
    rec.lang =
      state.languageMode === "fil-PH"
        ? "fil-PH"
        : state.languageMode === "ceb-PH"
        ? "ceb-PH"
        : "en-PH";
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    rec.onstart = () => {
      state.isListening = true;
      if (micBtn) micBtn.classList.add("is-listening");
      if (micLbl) micLbl.textContent = "Listening...";
      if (orb) orb.classList.add("is-listening");
      if (statusEl) statusEl.textContent = "Listening now — speak your question clearly...";
    };

    rec.onresult = (event) => {
      const transcript =
        event.results && event.results[0] && event.results[0][0]
          ? event.results[0][0].transcript
          : "";
      if (transcript) {
        if ($("question-input")) $("question-input").value = transcript;
        submitBioVoiceQuestion(transcript, "voice");
      }
    };

    rec.onerror = () => {
      if (statusEl) {
        statusEl.textContent = "Could not hear clearly — tap to speak again or type below.";
      }
    };

    rec.onend = () => {
      state.isListening = false;
      if (micBtn) micBtn.classList.remove("is-listening");
      if (micLbl) micLbl.textContent = "Tap to Speak";
      if (orb) orb.classList.remove("is-listening");
    };

    rec.start();
  }

  // ==========================================================================
  // 14. PRIVATE RESEARCHER DASHBOARD & TEACHER PORTAL
  // ==========================================================================
  function recalculateFallbackSummary(participants, logs) {
    const list = participants || [];
    const realLogs = logs || [];
    return {
      totalRegisteredCodes: list.length || 200,
      assignedCodes: list.filter((c) => c.status === "Assigned").length,
      consentVerifiedCount: list.filter(
        (c) => c.consentVerified && c.assentVerified
      ).length,
      interventionPool: list.filter((c) => isInterventionGroup(c.group)).length,
      comparisonPool: list.filter((c) => c.group === "Comparison").length,
      interventionAssigned: list.filter(
        (c) => isInterventionGroup(c.group) && c.status === "Assigned"
      ).length,
      comparisonAssigned: list.filter(
        (c) => c.group === "Comparison" && c.status === "Assigned"
      ).length,
      interventionUnassigned: list.filter(
        (c) => isInterventionGroup(c.group) && c.status !== "Assigned"
      ).length,
      totalInteractions: realLogs.length,
      activeBioVoiceUsers: new Set(realLogs.map((r) => r.participantCode)).size,
      pendingReviewCount: realLogs.length,
    };
  }

  function getDeletedLogIds() {
    try {
      const arr = JSON.parse(localStorage.getItem("biovoice_deleted_log_ids") || "[]");
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (_) {
      return new Set();
    }
  }

  function markLogDeletedLocally(logId) {
    if (!logId) return;
    try {
      const set = getDeletedLogIds();
      set.add(String(logId));
      localStorage.setItem("biovoice_deleted_log_ids", JSON.stringify(Array.from(set)));
    } catch (_) {}
  }

  function applyDeletedLogsFilter(data) {
    if (!data) return data;
    const deleted = getDeletedLogIds();
    if (!deleted.size) return data;
    if (Array.isArray(data.realLogs)) {
      data.realLogs = data.realLogs.filter((r) => !deleted.has(r.interactionId));
    }
    if (Array.isArray(data.syntheticLogs)) {
      data.syntheticLogs = data.syntheticLogs.filter((r) => !deleted.has(r.interactionId));
    }
    const realLogs = data.realLogs || [];
    if (Array.isArray(data.participants)) {
      const counts = {};
      realLogs.forEach((r) => {
        if (r.participantCode) counts[r.participantCode] = (counts[r.participantCode] || 0) + 1;
      });
      data.participants.forEach((p) => {
        p.interactionCount = counts[p.code] || 0;
      });
    }
    if (data.summary) {
      data.summary.totalInteractions = realLogs.length;
      data.summary.activeBioVoiceUsers = new Set(
        realLogs.map((r) => r.participantCode).filter(Boolean)
      ).size;
      data.summary.pendingReviewCount = realLogs.filter(
        (r) => !r.accuracyAndScope || String(r.accuracyAndScope).startsWith("Pending")
      ).length;
    }
    return data;
  }

  async function loadResearcherDashboard() {
    try {
      const res = await fetch(resolveApiUrl("/api/researcher/overview"), {
        headers: { Authorization: `Bearer ${state.staffToken}` },
      });
      if (res.ok) {
        const data = applyDeletedLogsFilter(await res.json());
        state.dashboardData = data;
        if (data.studyConfig) {
          Object.assign(state.studyConfig, data.studyConfig);
        }
        renderDashboardUI();
        return;
      }
    } catch (_) {}

    // Fallback when running on static host
    const fallbackParticipants =
      (state.dashboardData && state.dashboardData.participants && state.dashboardData.participants.length
        ? state.dashboardData.participants
        : null) || generateFallback200Codes();
    const deleted = getDeletedLogIds();
    const localLogs = JSON.parse(localStorage.getItem("biovoice_offline_logs") || "[]").filter(
      (r) => !deleted.has(r.interactionId)
    );
    state.dashboardData = {
      summary: recalculateFallbackSummary(fallbackParticipants, localLogs),
      participants: fallbackParticipants,
      realLogs: localLogs,
      syntheticLogs: [],
      monitoringLogs: [],
    };
    renderDashboardUI();
  }

  function renderDashboardUI() {
    const sum = state.dashboardData.summary || {};
    const participants = state.dashboardData.participants || [];
    const interventionAssigned =
      sum.interventionAssigned ??
      sum.pilotClassAssigned ??
      participants.filter((c) => isInterventionGroup(c.group) && c.status === "Assigned").length;
    const comparisonAssigned =
      sum.comparisonAssigned ??
      participants.filter((c) => c.group === "Comparison" && c.status === "Assigned").length;
    if ($("metric-total-codes")) $("metric-total-codes").textContent = String(sum.totalRegisteredCodes || 200);
    if ($("metric-assigned-codes")) $("metric-assigned-codes").textContent = String(sum.assignedCodes || 0);
    if ($("metric-group-breakdown")) {
      $("metric-group-breakdown").textContent = `Intervention: ${interventionAssigned} | Comparison: ${comparisonAssigned}`;
    }
    if ($("metric-consent-verified")) {
      $("metric-consent-verified").textContent = String(sum.consentVerifiedCount || 0);
    }
    if ($("metric-real-logs")) $("metric-real-logs").textContent = String(sum.totalInteractions || 0);
    if ($("metric-active-users")) {
      $("metric-active-users").textContent = `${sum.activeBioVoiceUsers || 0} active Intervention codes`;
    }
    if ($("metric-pending-review")) {
      $("metric-pending-review").textContent = String(sum.pendingReviewCount || 0);
    }

    // Teacher modal readouts
    if ($("teacher-session-readout")) $("teacher-session-readout").textContent = state.studyConfig.activeSession;
    if ($("teacher-assigned-readout")) {
      $("teacher-assigned-readout").textContent = `${interventionAssigned} / ${comparisonAssigned}`;
    }

    // Sync study config controls
    const rawPhase = state.studyConfig.studyPhase || "Implementation";
    if ($("cfg-study-phase")) $("cfg-study-phase").value = rawPhase;
    if ($("cfg-active-session")) $("cfg-active-session").value = state.studyConfig.activeSession || "Session 1";
    if ($("cfg-official-plant")) {
      $("cfg-official-plant").value = state.studyConfig.officialPlantSpecies || "Hydrilla";
    }
    if ($("cfg-class-pin")) $("cfg-class-pin").value = state.studyConfig.classAccessPin || "2026";
    if ($("cfg-require-pin")) $("cfg-require-pin").checked = Boolean(state.studyConfig.requirePin);
    if ($("cfg-strict-assigned")) {
      $("cfg-strict-assigned").checked = Boolean(state.studyConfig.strictAssignedOnly);
    }
    if ($("cfg-require-consent")) {
      $("cfg-require-consent").checked = Boolean(state.studyConfig.requireConsentVerification);
    }

    const perms = state.studyConfig.teacherPermissions || {};
    if ($("perm-teacher-guide")) $("perm-teacher-guide").checked = perms.viewActivityAndGuide !== false;
    if ($("perm-teacher-sim")) $("perm-teacher-sim").checked = perms.accessSimulation !== false;
    if ($("perm-teacher-monitor")) $("perm-teacher-monitor").checked = perms.monitorClassroomSession !== false;
    if ($("perm-teacher-obs")) $("perm-teacher-obs").checked = perms.recordObservations !== false;
    if ($("perm-teacher-fidelity")) $("perm-teacher-fidelity").checked = perms.reviewFidelity !== false;
    if ($("perm-teacher-logs")) $("perm-teacher-logs").checked = Boolean(perms.viewAnonymizedLogs);

    const aiStatus = state.dashboardData && state.dashboardData.aiStatus ? state.dashboardData.aiStatus : null;
    if (aiStatus) {
      if ($("cfg-gemini-model") && aiStatus.model) $("cfg-gemini-model").value = aiStatus.model;
      const badge = $("ai-status-badge");
      if (badge) {
        if (aiStatus.configured) {
          badge.textContent = `Live Gemini Connected (${aiStatus.model || "gemini-2.5-flash"})`;
          badge.style.background = "#dcfce7";
          badge.style.color = "#166534";
        } else {
          badge.textContent = "Smart Built-in Engine (No Key Saved)";
          badge.style.background = "#fef3c7";
          badge.style.color = "#92400e";
        }
      }
      const aiMsg = $("ai-config-status");
      if (aiMsg) {
        if (aiStatus.configured || aiStatus.lastError) {
          aiMsg.hidden = false;
          aiMsg.textContent = aiStatus.configured
            ? `Active provider: Google Gemini (${aiStatus.model || "gemini-2.5-flash"}) via ${aiStatus.source || "server"} (${aiStatus.maskedKey || "key saved"}).${aiStatus.lastError ? ` Last warning: ${aiStatus.lastError}` : ""}`
            : `Fallback active: ${aiStatus.lastError || "No GEMINI_API_KEY configured on the server yet."}`;
        } else {
          aiMsg.hidden = true;
          aiMsg.textContent = "";
        }
      }
    }

    renderParticipantsTable();
    renderInteractionLogsTable();
    renderAnalyticsBreakdown();
  }

  function renderParticipantsTable() {
    const tbody = $("participants-tbody");
    if (!tbody) return;
    const searchVal = ($("participant-search-input") ? $("participant-search-input").value : "")
      .trim()
      .toUpperCase();
    const groupFilter = $("participant-group-filter") ? $("participant-group-filter").value : "ALL";
    const statusFilter = $("participant-status-filter") ? $("participant-status-filter").value : "ALL";

    const list = (state.dashboardData.participants || []).filter((p) => {
      if (groupFilter !== "ALL") {
        const matchesGroup =
          groupFilter === "Intervention" ? isInterventionGroup(p.group) : p.group === groupFilter;
        if (!matchesGroup) return false;
      }
      if (statusFilter !== "ALL" && p.status !== statusFilter) return false;
      if (
        searchVal &&
        !p.code.toUpperCase().includes(searchVal) &&
        !(p.notes || "").toUpperCase().includes(searchVal)
      ) {
        return false;
      }
      return true;
    });

    tbody.innerHTML = list
      .map(
        (p) => {
          const normGroup = isInterventionGroup(p.group) ? "Intervention" : p.group || "Reserve";
          return `
        <tr>
          <td>${p.no}</td>
          <td><strong>${p.code}</strong></td>
          <td><code>${p.accessPin || "—"}</code></td>
          <td>
            <select class="p-group-sel" data-code="${p.code}" aria-label="Group for ${p.code}">
              <option value="Intervention" ${normGroup === "Intervention" ? "selected" : ""}>Intervention</option>
              <option value="Comparison" ${normGroup === "Comparison" ? "selected" : ""}>Comparison</option>
              <option value="Reserve" ${normGroup === "Reserve" ? "selected" : ""}>Reserve</option>
            </select>
          </td>
          <td>
            <select class="p-status-sel" data-code="${p.code}">
              <option value="Assigned" ${p.status === "Assigned" ? "selected" : ""}>Assigned</option>
              <option value="Unassigned" ${p.status === "Unassigned" ? "selected" : ""}>Unassigned</option>
              <option value="Withdrawn" ${p.status === "Withdrawn" ? "selected" : ""}>Withdrawn</option>
              <option value="Not eligible" ${p.status === "Not eligible" ? "selected" : ""}>Not eligible</option>
            </select>
          </td>
          <td>
            <label class="check-label">
              <input type="checkbox" class="p-consent-chk" data-code="${p.code}" ${p.consentVerified && p.assentVerified ? "checked" : ""} />
              <span>${p.consentVerified && p.assentVerified ? "Verified" : "Pending"}</span>
            </label>
          </td>
          <td>${p.interactionCount || 0}</td>
          <td>
            <input type="text" class="p-notes-inp" data-code="${p.code}" value="${(p.notes || "").replace(/"/g, "&quot;")}" placeholder="Notes..." style="width:120px;padding:0.25rem 0.4rem;" />
          </td>
          <td>
            <button type="button" class="mini-btn p-save-btn" data-code="${p.code}">Save</button>
          </td>
        </tr>
      `;
        }
      )
      .join("");

    const applyLocalParticipantUpdate = (code, group, status, consent, notes) => {
      const target = (state.dashboardData.participants || []).find((x) => x.code === code);
      if (target) {
        target.group = group;
        target.status = status;
        target.consentVerified = consent;
        target.assentVerified = consent;
        target.notes = notes;
      }
      saveLocalRegister(state.dashboardData.participants);
      state.dashboardData.summary = recalculateFallbackSummary(
        state.dashboardData.participants,
        state.dashboardData.realLogs
      );
      renderDashboardUI();
    };

    tbody.querySelectorAll(".p-save-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const code = btn.getAttribute("data-code");
        const row = btn.closest("tr");
        const group = row.querySelector(".p-group-sel").value;
        const status = row.querySelector(".p-status-sel").value;
        const consent = row.querySelector(".p-consent-chk").checked;
        const notes = row.querySelector(".p-notes-inp").value;

        const flashRowSaved = () => {
          const freshBtn = document.querySelector(`.p-save-btn[data-code="${code}"]`);
          if (freshBtn) {
            freshBtn.textContent = "Saved ✓";
            freshBtn.style.color = "#166534";
            freshBtn.style.borderColor = "#166534";
            setTimeout(() => {
              freshBtn.textContent = "Save";
              freshBtn.style.color = "";
              freshBtn.style.borderColor = "";
            }, 1800);
          }
        };

        if (state.staffToken === "static-admin-token") {
          applyLocalParticipantUpdate(code, group, status, consent, notes);
          flashRowSaved();
          return;
        }

        try {
          const res = await fetch(resolveApiUrl("/api/researcher/participants"), {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${state.staffToken}`,
            },
            body: JSON.stringify({
              action: "update_single",
              code,
              group,
              status,
              consentVerified: consent,
              assentVerified: consent,
              notes,
              adminOverride: true,
              reason: "Researcher/Admin updated assignment",
            }),
          });
          const data = await res.json();
          if (!res.ok) {
            if (res.status === 401 || res.status === 403) {
              applyLocalParticipantUpdate(code, group, status, consent, notes);
              flashRowSaved();
              return;
            }
            alert(data.error || "Update blocked by protocol safeguard.");
          } else {
            await loadResearcherDashboard();
            flashRowSaved();
          }
        } catch (_) {
          applyLocalParticipantUpdate(code, group, status, consent, notes);
          flashRowSaved();
        }
      });
    });
  }

  function getActiveDashboardLogs() {
    const showSynth = $("toggle-synthetic-logs") && $("toggle-synthetic-logs").checked;
    const deleted = getDeletedLogIds();
    const list = showSynth
      ? state.dashboardData.syntheticLogs || []
      : state.dashboardData.realLogs || [];
    return deleted.size ? list.filter((r) => !deleted.has(r.interactionId)) : list;
  }

  // Converts stray LaTeX such as $\text{H}_2\text{O}$ into readable text (H₂O).
  function cleanMathNotation(text) {
    let s = String(text == null ? "" : text);
    if (!/[\\$^]|_\{/.test(s)) return s;
    const SUB = "₀₁₂₃₄₅₆₇₈₉₊₋";
    const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻";
    const map = (str, table) =>
      str.replace(/[0-9+-]/g, (ch) => table["0123456789+-".indexOf(ch)]);
    s = s.replace(/\\(?:text|mathrm|mathbf|textbf)\{([^{}]*)\}/g, "$1");
    s = s.replace(/\^\s*\\circ|\\circ\b/g, "°").replace(/\\%/g, "%");
    s = s
      .replace(/\\rightarrow|\\to\b/g, "→")
      .replace(/\\times/g, "×")
      .replace(/\\div\b/g, "÷")
      .replace(/\\approx\b/g, "≈")
      .replace(/\\leq\b/g, "≤")
      .replace(/\\geq\b/g, "≥")
      .replace(/\\pm\b/g, "±")
      .replace(/\\cdot\b/g, "·");
    s = s.replace(/\\(?:,|;|!|quad|qquad)/g, " ");
    s = s.replace(/_\{([0-9+-]+)\}|_([0-9])/g, (m, a, b) => map(a || b, SUB));
    s = s.replace(/\^\{([0-9+-]+)\}|\^([0-9])/g, (m, a, b) => map(a || b, SUP));
    s = s.replace(/\$([^$]*)\$/g, "$1").replace(/\$/g, "");
    return s.replace(/[ \t]{2,}/g, " ");
  }

  async function deleteInteractionLog(logId) {
    if (!logId) return;
    const isSynthetic = $("toggle-synthetic-logs") && $("toggle-synthetic-logs").checked;
    if (!window.confirm(`Permanently delete interaction record ${logId}? This cannot be undone.`)) return;
    closeModal("review-dialog");
    const dropLocal = () => {
      markLogDeletedLocally(logId);
      try {
        const offline = JSON.parse(localStorage.getItem("biovoice_offline_logs") || "[]");
        localStorage.setItem(
          "biovoice_offline_logs",
          JSON.stringify(offline.filter((x) => x.interactionId !== logId))
        );
      } catch (_) {}
      applyDeletedLogsFilter(state.dashboardData);
      renderDashboardUI();
    };
    if (state.staffToken === "static-admin-token") {
      dropLocal();
      return;
    }
    try {
      const res = await fetch(resolveApiUrl("/api/logs"), {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${state.staffToken}`,
        },
        body: JSON.stringify({ interactionId: logId, isSynthetic, action: "delete" }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data && data.deleted) {
        markLogDeletedLocally(logId);
        await loadResearcherDashboard();
      } else {
        // Persist deletion locally even if remote server has not pulled the delete handler yet
        dropLocal();
      }
    } catch (_) {
      dropLocal();
    }
  }

  function renderInteractionLogsTable() {
    const tbody = $("logs-tbody");
    if (!tbody) return;

    const search = ($("log-search-input") ? $("log-search-input").value : "").trim().toLowerCase();
    const spF = $("log-sp-filter") ? $("log-sp-filter").value : "ALL";
    const typeF = $("log-type-filter") ? $("log-type-filter").value : "ALL";
    const ideaF = $("log-idea-filter") ? $("log-idea-filter").value : "ALL";

    const logs = getActiveDashboardLogs().filter((r) => {
      if (spF !== "ALL" && r.supportPoint !== spF) return false;
      if (typeF !== "ALL" && r.requestType !== typeF) return false;
      if (ideaF !== "ALL" && r.ideaCode !== ideaF) return false;
      if (
        search &&
        !`${r.participantCode} ${r.exchangeSummary} ${r.ideaCode}`.toLowerCase().includes(search)
      ) {
        return false;
      }
      return true;
    });

    if (!logs.length) {
      tbody.innerHTML = `<tr><td colspan="12" class="cell-empty">No matching BioVoice interaction records found.</td></tr>`;
      return;
    }

    tbody.innerHTML = logs
      .map(
        (r) => `
        <tr>
          <td><code>${r.interactionId}</code></td>
          <td><strong>${r.participantCode}</strong></td>
          <td>${r.date || ""} ${r.time || ""}</td>
          <td><span class="status-pill">${r.supportPoint}</span></td>
          <td><strong>${r.requestType}</strong></td>
          <td><span class="status-pill assigned">${r.ideaCode}</span></td>
          <td>${r.inputMode || "typed"} · ${r.language || "en-PH"}</td>
          <td>${cleanMathNotation(r.exchangeSummary || "").slice(0, 140)}</td>
          <td>${r.hintFirst || "Yes"}</td>
          <td>${r.checkedWithSheetOrTeacher || "Pending"}</td>
          <td>${r.accuracyAndScope || "Pending researcher review"}</td>
          <td>
            <button type="button" class="mini-btn review-log-btn" data-log-id="${r.interactionId}">
              Review
            </button>
            <button type="button" class="mini-btn delete-log-btn" data-log-id="${r.interactionId}" style="margin-top:0.3rem;color:#b3261e;border-color:#b3261e;">
              Delete
            </button>
          </td>
        </tr>
      `
      )
      .join("");

    tbody.querySelectorAll(".delete-log-btn").forEach((btn) => {
      btn.addEventListener("click", () => deleteInteractionLog(btn.getAttribute("data-log-id")));
    });

    tbody.querySelectorAll(".review-log-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const logId = btn.getAttribute("data-log-id");
        const rec = getActiveDashboardLogs().find((x) => x.interactionId === logId);
        if (!rec) return;
        if ($("review-log-id")) $("review-log-id").value = rec.interactionId;
        if ($("review-exchange-preview")) {
          $("review-exchange-preview").textContent = cleanMathNotation(rec.exchangeSummary || "");
        }
        if ($("review-sp-select")) $("review-sp-select").value = rec.supportPoint || "SP1";
        if ($("review-type-select")) $("review-type-select").value = rec.requestType || "H";
        if ($("review-idea-select")) $("review-idea-select").value = rec.ideaCode || "I1";
        if ($("review-accuracy-select")) {
          $("review-accuracy-select").value = rec.accuracyAndScope || "Pending researcher review";
        }
        if ($("review-remarks-input")) $("review-remarks-input").value = rec.remarks || "";
        openModal("review-dialog");
      });
    });
  }

  function renderAnalyticsBreakdown() {
    const grid = $("analytics-breakdown-grid");
    if (!grid) return;
    const logs = getActiveDashboardLogs();

    const spCounts = { SP1: 0, SP2: 0, SP3: 0, SP4: 0, SP5: 0, SP6: 0 };
    const typeCounts = { H: 0, C: 0, E: 0 };
    const ideaCounts = { I1: 0, I2: 0, I3: 0, I4: 0, I5: 0, I6: 0, I7: 0, I8: 0, I9: 0 };

    logs.forEach((r) => {
      if (spCounts[r.supportPoint] !== undefined) spCounts[r.supportPoint]++;
      if (typeCounts[r.requestType] !== undefined) typeCounts[r.requestType]++;
      if (ideaCounts[r.ideaCode] !== undefined) ideaCounts[r.ideaCode]++;
    });

    grid.innerHTML = `
      <div class="breakdown-card">
        <h3>By Support Point (SP1–SP6)</h3>
        ${Object.entries(spCounts)
          .map(([k, v]) => `<div class="breakdown-row"><span>${k}</span><strong>${v}</strong></div>`)
          .join("")}
      </div>
      <div class="breakdown-card">
        <h3>By Request Type (H / C / E)</h3>
        <div class="breakdown-row"><span>Hint (H)</span><strong>${typeCounts.H}</strong></div>
        <div class="breakdown-row"><span>Clarification (C)</span><strong>${typeCounts.C}</strong></div>
        <div class="breakdown-row"><span>Explanation (E)</span><strong>${typeCounts.E}</strong></div>
      </div>
      <div class="breakdown-card">
        <h3>By Idea Code (I1–I9)</h3>
        ${Object.entries(ideaCounts)
          .map(
            ([k, v]) =>
              `<div class="breakdown-row"><span>${k} · ${IDEA_CATALOG[k]}</span><strong>${v}</strong></div>`
          )
          .join("")}
      </div>
    `;
  }

  // ==========================================================================
  // 15. CSV & EXCEL (.XLS) EXPORTS
  // ==========================================================================
  function downloadBlobFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function exportCsvFile(filename, headers, rows) {
    const escapeCsv = (val) => `"${String(val === null || val === undefined ? "" : val).replace(/"/g, '""')}"`;
    const csvContent =
      "\uFEFF" +
      [headers.map(escapeCsv).join(","), ...rows.map((r) => r.map(escapeCsv).join(","))].join("\r\n");
    downloadBlobFile(filename, csvContent, "text/csv;charset=utf-8");
  }

  function handleExportLogsCsv() {
    const logs = getActiveDashboardLogs();
    const headers = [
      "Interaction_ID",
      "Participant_Code",
      "Date",
      "Time",
      "Session",
      "Activity_Part",
      "Support_Point",
      "Request_Type",
      "Idea_Code",
      "Input_Mode",
      "Language",
      "Student_Request_Summary",
      "BioVoice_Response_Summary",
      "Hint_First",
      "Checked_With_Sheet_Or_Teacher",
      "Accuracy_And_Scope",
      "Remarks",
    ];
    const rows = logs.map((r) => [
      r.interactionId,
      r.participantCode,
      r.date,
      r.time,
      r.session,
      r.activityPart,
      r.supportPoint,
      r.requestType,
      r.ideaCode,
      r.inputMode,
      r.language,
      cleanMathNotation(r.studentRequestSummary),
      cleanMathNotation(r.bioVoiceResponseSummary),
      r.hintFirst,
      r.checkedWithSheetOrTeacher,
      r.accuracyAndScope,
      r.remarks,
    ]);
    exportCsvFile("BioVoice_Appendix_I_Interaction_Log.csv", headers, rows);
  }

  function handleExportParticipantsCsv() {
    const list = state.dashboardData.participants || [];
    const headers = [
      "No",
      "Participant_Code",
      "Assigned_Group",
      "Status",
      "Consent_Assent_Verified",
      "Interaction_Count",
      "Notes",
    ];
    const rows = list.map((p) => [
      p.no,
      p.code,
      p.group,
      p.status,
      p.consentVerified && p.assentVerified ? "Yes" : "No",
      p.interactionCount || 0,
      p.notes || "",
    ]);
    exportCsvFile("BioVoice_Participant_Register_BV001-BV200.csv", headers, rows);
  }

  function handleExportExcelWorkbook() {
    const logs = getActiveDashboardLogs();
    const participants = state.dashboardData.participants || [];
    const htmlTable = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel">
      <head><meta charset="UTF-8"><title>BioVoice Research Export</title></head>
      <body>
        <h2>Sheet 1: Appendix I — BioVoice Use and Prompt Log</h2>
        <table border="1">
          <tr>
            <th>Interaction ID</th><th>Participant Code</th><th>Date</th><th>Time</th>
            <th>Support Point</th><th>Request Type</th><th>Idea Code</th><th>Language</th>
            <th>Exchange Summary</th><th>Hint First</th><th>Sheet/Teacher Check</th><th>Accuracy &amp; Scope</th>
          </tr>
          ${logs
            .map(
              (r) => `
            <tr>
              <td>${r.interactionId}</td><td>${r.participantCode}</td><td>${r.date || ""}</td><td>${r.time || ""}</td>
              <td>${r.supportPoint}</td><td>${r.requestType}</td><td>${r.ideaCode}</td><td>${r.language || ""}</td>
              <td>${cleanMathNotation(r.exchangeSummary || "")}</td><td>${r.hintFirst}</td><td>${r.checkedWithSheetOrTeacher}</td><td>${r.accuracyAndScope}</td>
            </tr>`
            )
            .join("")}
        </table>
        <h2>Sheet 2: Official 200-Code Register (BV-001 to BV-200)</h2>
        <table border="1">
          <tr><th>No</th><th>Code</th><th>Group</th><th>Status</th><th>Consent Verified</th><th>Interactions</th></tr>
          ${participants
            .map(
              (p) => `
            <tr>
              <td>${p.no}</td><td>${p.code}</td><td>${p.group}</td><td>${p.status}</td>
              <td>${p.consentVerified && p.assentVerified ? "Verified" : "Pending"}</td><td>${p.interactionCount || 0}</td>
            </tr>`
            )
            .join("")}
        </table>
      </body></html>
    `;
    downloadBlobFile(
      "BioVoice_Complete_Research_Workbook.xls",
      htmlTable,
      "application/vnd.ms-excel"
    );
  }

  // ==========================================================================
  // 16. EVENT BINDINGS & INITIALIZATION
  // ==========================================================================
  function renderFidelityChecklist() {
    const container = $("fidelity-checklist-container");
    if (!container) return;
    container.innerHTML = FIDELITY_ITEMS.map(
      (item, idx) => `
        <div class="breakdown-row">
          <span>${item}</span>
          <select class="fidelity-item-sel" data-fidelity-idx="${idx}">
            <option value="Yes" selected>Yes</option>
            <option value="Partial">Partial</option>
            <option value="No">No</option>
          </select>
        </div>
      `
    ).join("");
  }


  // ==========================================================================
  // 15. NEW THESIS UPGRADES (BIOVOICE 2026-2027)
  // ==========================================================================

  // --- Upgrade: Save Student Progress to Server & LocalStorage ---
  async function handleSaveStudentProgress() {
    if (state.activeRole === "guest" || state.isSandbox) {
      return;
    }

    const saveBtn = $("topbar-save-progress-btn");
    if (saveBtn) {
      saveBtn.disabled = true;
      saveBtn.textContent = "💾 Saving...";
    }

    // Gather active step text
    const activeText = $("stepper-response-input") ? $("stepper-response-input").value.trim() : "";
    if (activeText && state.stepNotes) {
      state.stepNotes[state.currentStepIndex] = activeText;
    }

    const payload = {
      participantCode: state.participantCode || "",
      participantGroup: state.participantGroup || "",
      sessionCode: state.sessionCode || "",
      activeStepIndex: state.currentStepIndex,
      stepNotes: state.stepNotes || [],
      stepCompleted: state.stepCompleted || [],
      simTable: state.officialSimTable || {},
      physicalTable: state.physicalTable || {},
      timestamp: new Date().toISOString()
    };

    try {
      localStorage.setItem(`biovoice_saved_progress_${payload.participantCode}`, JSON.stringify(payload));
    } catch (_) {}

    try {
      const res = await fetch(resolveApiUrl("/api/session/save-progress"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        showSaveToast("✓ Progress successfully saved to research server!");
      } else {
        showSaveToast("✓ Saved locally in browser storage.");
      }
    } catch (err) {
      showSaveToast("✓ Saved locally in browser storage.");
    } finally {
      if (saveBtn) {
        saveBtn.disabled = false;
        saveBtn.textContent = "💾 Save Progress";
      }
    }
  }

  function showSaveToast(msg) {
    let toast = $("bv-save-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "bv-save-toast";
      toast.style.cssText = "position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#065f46;color:#ffffff;padding:10px 20px;border-radius:24px;font-weight:600;font-size:0.9rem;box-shadow:0 4px 12px rgba(0,0,0,0.2);z-index:9999;transition:opacity 0.3s ease;";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.opacity = "1";
    setTimeout(() => {
      if (toast) toast.style.opacity = "0";
    }, 2800);
  }

  // --- Cellular Level Exploration: Clickable Structure Explanations ---
  const MICRO_STRUCTURE_DATA = {
    thylakoid: {
      title: "Thylakoid Grana — Light Absorption & Photosystem II Water Splitting",
      body: "Inside chloroplasts, chlorophyll pigments in stacked thylakoid membranes absorb light energy and transfer excitation energy to Photosystem II and Photosystem I. At the Photosystem II water-splitting complex, water (H₂O) is oxidized (photolysis) to release O₂ bubbles while electron transport drives ATP and NADPH synthesis. In the coupled model, closer Day lamp distances increase lux and gently warm the water (up to 27.4 °C in 60 s at 10 cm); at Night (Lamp OFF, 0 lx), water cools (18.5 → 18.1 °C) and photosynthetic O₂ stops."
    },
    stroma: {
      title: "Stroma Fluid — The Sugar Kitchen & Active Enzymes",
      body: "Inside the stroma fluid around the thylakoids, Calvin-cycle enzymes assemble CO₂ into glucose. Here, dissolved CO₂ (0.2% NaHCO₃) stays constant while Water Temperature is coupled to the light condition: daytime lamp runs start at 26.0 °C and warm slightly (up to 27.4 °C in 60 s at 10 cm, 28.6 °C eq), keeping enzymes active, whereas Night cooling (18.5 → 18.1 °C) slows enzyme activity."
    },
    photons: {
      title: "Light Photons & Chlorophyll — The Green Light Catchers",
      body: "Imagine light as tiny energy packets hitting a green net (chlorophyll). Light Brightness (Lamp ON during Day vs. OFF at Night) and Pigment Presence decide how much energy gets caught. Green chlorophyll absorbs red and blue light best; white leaf patches without chlorophyll or Night darkness (0 lx) catch zero energy and produce 0 O₂ bubbles."
    },
    membrane: {
      title: "Chloroplast Envelope & Aquatic Leaves — Underwater Doors",
      body: "Unlike land leaves with thick wax, submerged Hydrilla leaves act like thin underwater sponges. Here, Dissolved CO₂ (kept constant with 0.2% NaHCO₃) and Water Temperature team up: bicarbonate slips straight through the thin cell and chloroplast doors, and warmer Day water lets molecules move inside faster than cold Night water."
    },
    oxygen: {
      title: "Oxygen (O₂) Output — Chloroplasts Making vs. Mitochondria Using",
      body: "Two organelles share a tug-of-war: Chloroplasts make O₂ when the Light is ON, while Mitochondria quietly use a tiny amount of O₂ all day and night for cellular respiration. The bubbles you count (our Dependent Variable) show NET Oxygen left over: in warm Day light, chloroplasts make far more O₂ than mitochondria use so bubbles stream up; at cold Night (Lamp OFF), net O₂ bubbles drop to zero."
    }
  };

  function selectMicroStructure(structureKey) {
    const info = MICRO_STRUCTURE_DATA[structureKey] || MICRO_STRUCTURE_DATA.thylakoid;
    document.querySelectorAll(".micro-hotspot, .micro-pill-btn").forEach((el) => {
      el.classList.toggle("is-selected", el.getAttribute("data-micro-structure") === structureKey);
    });
    const detail = $("micro-structure-detail");
    if (detail) {
      detail.innerHTML = `<strong class="micro-detail-title">${escapeHtml(info.title)}</strong><p class="micro-detail-body">${escapeHtml(info.body)}</p>`;
    }
  }

  function setVariegatedLeafZone(zone) {
    const greenBtn = $("test-green-leaf-btn");
    const whiteBtn = $("test-white-leaf-btn");
    const resEl = $("variegated-result-text");
    const isGreen = zone !== "white";

    if (greenBtn) greenBtn.classList.toggle("is-active", isGreen);
    if (whiteBtn) whiteBtn.classList.toggle("is-active", !isGreen);
    if (resEl) {
      resEl.innerHTML = isGreen
        ? "<strong>Green Center:</strong> Contains chlorophyll inside chloroplasts &rarr; Absorbs light &amp; transfers energy to Photosystem II &rarr; Water splits in PSII (releasing O₂) &amp; ATP/NADPH drive Calvin cycle glucose synthesis (stored as starch)."
        : "<strong>White Edge (No Chlorophyll):</strong> Lacks chlorophyll inside plastids &rarr; Cannot absorb light photons even under bright light &rarr; Photolysis and starch synthesis do not occur (remains yellow-brown in iodine test).";
    }
  }

  // --- Day & Night Explorer (Day = Light Bg + Lamp ON + Warm; Night = Dark Bg + Lamp OFF + Cold) ---
  function setDayNightMode(mode, skipDistanceUpdate) {
    const isNight = mode === "night";
    const strip = document.querySelector(".day-night-strip");
    const dayBtn = $("dn-day-btn");
    const nightBtn = $("dn-night-btn");
    const expEl = $("day-night-explanation");
    const bgRect = $("sim-bg-rect");
    const dayCue = $("sim-sky-day-cue");
    const nightCue = $("sim-sky-night-cue");
    const titleEl = $("svg-chamber-title");
    const speciesEl = $("svg-species-label");
    const benchEl = $("sim-bench-rect");
    const rulerLabelsEl = $("svg-ruler-labels");
    const beakerGlassEl = $("svg-beaker-glass");
    const beakerLipEl = $("svg-beaker-lip");
    const beakerTicksEl = $("svg-beaker-ticks");
    const lampTagEl = $("sim-lamp-tag");
    const lampRadiantEl = $("sim-lamp-radiant-text");

    if (isNight && state.selectedDistance !== "dark") {
      state.lastLitDistance = state.selectedDistance;
    }
    state.isNightTime = isNight;

    if (strip) strip.classList.toggle("is-night-active", isNight);
    if (dayBtn) dayBtn.classList.toggle("is-active", !isNight);
    if (nightBtn) nightBtn.classList.toggle("is-active", isNight);

    // Light Day background vs Dark Night background on #sim-svg
    if (bgRect) bgRect.setAttribute("fill", isNight ? "url(#nightBgGrad)" : "url(#dayBgGrad)");
    if (dayCue) dayCue.setAttribute("opacity", isNight ? "0" : "1");
    if (nightCue) nightCue.setAttribute("opacity", isNight ? "1" : "0");
    if (titleEl) titleEl.setAttribute("fill", isNight ? "#a7f3d0" : "#065f46");
    if (speciesEl) speciesEl.setAttribute("fill", isNight ? "#cbd5e1" : "#334155");
    if (benchEl) {
      benchEl.setAttribute("fill", isNight ? "#1e293b" : "#cbd5e1");
      benchEl.setAttribute("stroke", isNight ? "#334155" : "#94a3b8");
    }
    if (rulerLabelsEl) rulerLabelsEl.setAttribute("fill", isNight ? "#cbd5e1" : "#334155");
    if (beakerGlassEl) {
      beakerGlassEl.setAttribute("fill", isNight ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.45)");
      beakerGlassEl.setAttribute("stroke", isNight ? "#94a3b8" : "#64748b");
    }
    if (beakerLipEl) beakerLipEl.setAttribute("stroke", isNight ? "#cbd5e1" : "#475569");
    if (beakerTicksEl) {
      beakerTicksEl.setAttribute("fill", isNight ? "#cbd5e1" : "#334155");
      beakerTicksEl.setAttribute("stroke", isNight ? "rgba(226,232,240,0.42)" : "rgba(15,23,42,0.35)");
    }
    if (lampTagEl) lampTagEl.setAttribute("fill", isNight ? "#fef08a" : "#92400e");
    if (lampRadiantEl) lampRadiantEl.setAttribute("fill", isNight ? "#fed7aa" : "#9a3412");

    if (expEl) {
      if (isNight) {
        expEl.innerHTML =
          "<strong>Night Condition (Lamp OFF · Cold Water ~18.5 °C):</strong> At night the lamp is turned OFF (0 lx) and cold water temperatures slow enzyme activity. Photolysis ceases completely (0 O₂ bubbles) while cooler mitochondria still consume dissolved O₂ in cellular respiration.";
      } else {
        expEl.innerHTML =
          "<strong>Day Condition (Lamp ON · Warm Water ~26.0–28.6 °C):</strong> Lamp light &amp; radiant warmth energize active enzymes inside the 0.2% NaHCO₃ water bath. Photosynthesis produces oxygen bubbles &amp; glucose while mitochondria respire 24/7. <em>Net oxygen balance is positive!</em>";
      }
    }

    if (!skipDistanceUpdate) {
      if (isNight) {
        updateDistanceSelectionUI("dark");
      } else {
        const restoreDist = state.selectedDistance === "dark" ? (state.lastLitDistance || "10") : state.selectedDistance;
        updateDistanceSelectionUI(restoreDist);
      }
    }
  }

  // --- Digital Auto-Scorers in Researcher Dashboard (Appendices F, K, B) ---
  const APPENDIX_F_KEYS = {
    A: [
      null,
      ["B", "3", { A: "M2", B: "OK", C: "M1", D: "M6" }, { 1: "M1", 2: "M2", 3: "OK", 4: "M6" }],
      ["D", "1", { A: "M2", B: "M2", C: "M3", D: "OK" }, { 1: "OK", 2: "M2", 3: "M3", 4: "M2" }],
      ["A", "4", { A: "OK", B: "M4", C: "M5", D: "M0" }, { 1: "M4", 2: "M5", 3: "M2", 4: "OK" }],
      ["C", "2", { A: "M7", B: "M3", C: "OK", D: "M1" }, { 1: "M7", 2: "OK", 3: "M3", 4: "M1" }],
      ["A", "3", { A: "OK", B: "M2", C: "M5", D: "M0" }, { 1: "M2", 2: "M5", 3: "OK", 4: "M0" }],
      ["D", "1", { A: "M3", B: "M5", C: "M1", D: "OK" }, { 1: "OK", 2: "M3", 3: "M5", 4: "M1" }],
      ["C", "2", { A: "M1", B: "M3", C: "OK", D: "M2" }, { 1: "M1", 2: "OK", 3: "M3", 4: "M2" }],
      ["B", "4", { A: "M1", B: "OK", C: "M3", D: "M2" }, { 1: "M1", 2: "M3", 3: "M2", 4: "OK" }],
      ["D", "1", { A: "M7", B: "M7", C: "M4", D: "OK" }, { 1: "OK", 2: "M7", 3: "M4", 4: "M3" }],
      ["A", "3", { A: "OK", B: "M7", C: "M2", D: "M4" }, { 1: "M7", 2: "M2", 3: "OK", 4: "M4" }],
      ["C", "2", { A: "M7", B: "M3", C: "OK", D: "M2" }, { 1: "M7", 2: "OK", 3: "M3", 4: "M2" }],
      ["B", "4", { A: "M2", B: "OK", C: "M2", D: "M3" }, { 1: "M2", 2: "M2", 3: "M3", 4: "OK" }],
      ["A", "3", { A: "OK", B: "M2", C: "M2", D: "M7" }, { 1: "M2", 2: "M2", 3: "OK", 4: "M7" }],
      ["C", "1", { A: "M8", B: "M8", C: "OK", D: "M1" }, { 1: "OK", 2: "M8", 3: "M8", 4: "M1" }],
      ["A", "1", { A: "OK", B: "M9", C: "M2", D: "M9" }, { 1: "OK", 2: "M9", 3: "M2", 4: "M9" }],
    ],
    B: [
      null,
      ["D", "1", { A: "M2", B: "M1", C: "M6", D: "OK" }, { 1: "OK", 2: "M1", 3: "M2", 4: "M6" }],
      ["B", "3", { A: "M2", B: "OK", C: "M2", D: "M3" }, { 1: "M2", 2: "M3", 3: "OK", 4: "M2" }],
      ["C", "2", { A: "M4", B: "M5", C: "OK", D: "M0" }, { 1: "M4", 2: "OK", 3: "M5", 4: "M2" }],
      ["A", "4", { A: "OK", B: "M7", C: "M3", D: "M1" }, { 1: "M7", 2: "M3", 3: "M1", 4: "OK" }],
      ["D", "2", { A: "M2", B: "M5", C: "M0", D: "OK" }, { 1: "M2", 2: "OK", 3: "M5", 4: "M0" }],
      ["B", "4", { A: "M5", B: "OK", C: "M3", D: "M1" }, { 1: "M5", 2: "M3", 3: "M1", 4: "OK" }],
      ["A", "3", { A: "OK", B: "M1", C: "M3", D: "M2" }, { 1: "M1", 2: "M3", 3: "OK", 4: "M2" }],
      ["C", "1", { A: "M1", B: "M3", C: "OK", D: "M2" }, { 1: "OK", 2: "M1", 3: "M3", 4: "M2" }],
      ["B", "4", { A: "M7", B: "OK", C: "M7", D: "M4" }, { 1: "M7", 2: "M4", 3: "M3", 4: "OK" }],
      ["D", "2", { A: "M7", B: "M2", C: "M4", D: "OK" }, { 1: "M7", 2: "OK", 3: "M2", 4: "M4" }],
      ["A", "3", { A: "OK", B: "M7", C: "M3", D: "M2" }, { 1: "M7", 2: "M3", 3: "OK", 4: "M2" }],
      ["C", "1", { A: "M2", B: "M2", C: "OK", D: "M3" }, { 1: "OK", 2: "M2", 3: "M2", 4: "M3" }],
      ["D", "2", { A: "M2", B: "M2", C: "M4", D: "OK" }, { 1: "M2", 2: "OK", 3: "M2", 4: "M4" }],
      ["B", "4", { A: "M8", B: "OK", C: "M8", D: "M1" }, { 1: "M8", 2: "M8", 3: "M1", 4: "OK" }],
      ["A", "1", { A: "OK", B: "M9", C: "M2", D: "M3" }, { 1: "OK", 2: "M9", 3: "M2", 4: "M3" }],
    ],
  };

  const MISCONCEPTION_NAMES = {
    M1: "Plants get their food or body mass from the soil.",
    M2: "Photosynthesis is confused with respiration or gas exchange (e.g., plants respire only at night; plants only photosynthesize; oxygen is needed to build food).",
    M3: "Light or energy is treated as matter or as food (e.g., sunlight is the food; light is stored as such; energy is created).",
    M4: "The oxygen released by plants comes from carbon dioxide.",
    M5: "Chlorophyll and chloroplasts are misunderstood (e.g., chlorophyll is only a color; chlorophyll alone makes or stores the food; chlorophyll works only when it is hot).",
    M6: "Water is not a raw material of photosynthesis (it only keeps the plant firm).",
    M7: "The light-independent (\"dark\") reactions occur only at night or do not depend on the light-dependent stage.",
    M8: "Rate misconception: light alone determines the rate or more light always increases the rate even when another factor is limiting.",
    M9: "Photosynthesis is assumed to permanently remove all absorbed atmospheric CO₂; carbon return through respiration, decomposition, fire, and land-use change is ignored.",
  };

  const scorerFBatches = { A: null, B: null };

  function classifyTable4Proficiency(score15) {
    const pct = (score15 / 15) * 100;
    if (pct >= 85) return { band: "Very High / Proficient (85.00%–100.00%)", color: "#065f46" };
    if (pct >= 70) return { band: "High / Approaching Proficiency (70.00%–84.99%)", color: "#047857" };
    if (pct >= 50) return { band: "Moderate / Developing (50.00%–69.99%)", color: "#b45309" };
    if (pct >= 30) return { band: "Low / Beginning (30.00%–49.99%)", color: "#c2410c" };
    return { band: "Very Low / Needs Remediation (0.00%–29.99%)", color: "#b91c1c" };
  }

  function classifyTable5Perception(mean) {
    if (mean >= 3.25) return { label: "Strongly Agree / Very High (3.25–4.00)", color: "#065f46" };
    if (mean >= 2.5) return { label: "Agree / High (2.50–3.24)", color: "#047857" };
    if (mean >= 1.75) return { label: "Disagree / Low (1.75–2.49)", color: "#c2410c" };
    return { label: "Strongly Disagree / Very Low (1.00–1.74)", color: "#b91c1c" };
  }

  function parseTwoTierLine(rawLine, defaultForm) {
    let line = rawLine.trim();
    if (!line) return null;
    let form = defaultForm === "B" ? "B" : "A";
    let studentId = "";
    let body = line;

    const colonIdx = line.indexOf(":");
    if (colonIdx !== -1) {
      const prefix = line.slice(0, colonIdx).trim();
      body = line.slice(colonIdx + 1).trim();
      if (/\b(POST|FORM\s*B|-B)\b/i.test(prefix)) form = "B";
      else if (/\b(PRE|FORM\s*A|-A)\b/i.test(prefix)) form = "A";
      const codeMatch = prefix.match(/BV-\d{3}/i);
      studentId = codeMatch ? codeMatch[0].toUpperCase() : prefix.replace(/\(?(PRE|POST|FORM\s*[AB])\)?/gi, "").trim();
    }

    const pairs = [];
    const regex = /([A-D])\s*[,\-/ ]?\s*([1-4])/gi;
    let m;
    while ((m = regex.exec(body)) !== null && pairs.length < 15) {
      pairs.push([m[1].toUpperCase(), m[2]]);
    }
    if (!pairs.length) return null;
    return { studentId: studentId || "Row", form, pairs };
  }

  function evaluateTwoTierBatch(rows, formLetter) {
    const keyTable = APPENDIX_F_KEYS[formLetter] || APPENDIX_F_KEYS.A;
    const miscCounts = { M1: 0, M2: 0, M3: 0, M4: 0, M5: 0, M6: 0, M7: 0, M8: 0, M9: 0 };
    const pairedStudentsMap = {};
    const scoredRows = rows.map((row, idx) => {
      let score = 0;
      let sound = 0;
      let partial = 0;
      let pairedMisc = 0;
      let lackKnowledge = 0;
      const studentMisc = new Set();

      for (let q = 1; q <= 15; q++) {
        const pair = row.pairs[q - 1];
        if (!pair) continue;
        const [ans1, ans2] = pair;
        const [key1, key2, map1, map2] = keyTable[q];
        if (ans1 === key1 && ans2 === key2) {
          score += 1;
          sound += 1;
        } else {
          const m1 = map1[ans1] || "M0";
          const m2 = map2[ans2] || "M0";
          if (ans1 === key1 || ans2 === key2) {
            partial += 1;
            // Operational scoring rule: either tier correct -> Partial knowledge; no misconception coded
          } else if (m1 !== "M0" && m1 === m2 && miscCounts[m1] !== undefined) {
            pairedMisc += 1;
            studentMisc.add(m1);
          } else {
            lackKnowledge += 1;
            // Operational scoring rule: both wrong with mismatched or M0 codes -> Lack of knowledge / inconsistent response
          }
        }
      }

      studentMisc.forEach((code) => {
        miscCounts[code] += 1;
      });
      const label = row.studentId === "Row" ? `Student ${idx + 1}` : row.studentId;
      const prof = classifyTable4Proficiency(score);
      const out = {
        studentId: label,
        score,
        pct: (score / 15) * 100,
        sound,
        partial,
        pairedMisc,
        lackKnowledge,
        miscList: Array.from(studentMisc).sort(),
        proficiency: prof.band,
        color: prof.color,
      };
      pairedStudentsMap[label] = out;
      return out;
    });

    const n = scoredRows.length;
    const meanScore = n ? scoredRows.reduce((a, r) => a + r.score, 0) / n : 0;
    const meanPct = (meanScore / 15) * 100;
    const meanProf = classifyTable4Proficiency(meanScore);
    const flaggedMisc = Object.entries(miscCounts)
      .filter(([, count]) => n > 0 && (count / n) >= 0.2)
      .map(([code, count]) => ({
        code,
        count,
        pct: ((count / n) * 100).toFixed(1),
        name: MISCONCEPTION_NAMES[code] || code,
      }));

    return { formLetter, n, meanScore, meanPct, meanProf, scoredRows, byStudent: pairedStudentsMap, miscCounts, flaggedMisc };
  }

  function loadSampleConceptTestData() {
    const form = $("scorer-f-form-select") ? $("scorer-f-form-select").value : "A";
    const sampleA = [
      "BV-001 (PRE): B3 B2 A4 C2 C1 D1 C2 B4 D1 A3 C2 B4 A3 A2 B2",
      "BV-002 (PRE): C1 D1 A4 A1 B2 D1 A1 B4 A2 A3 A1 B4 C2 C1 A1",
      "BV-003 (PRE): B3 D1 B1 C2 A3 D1 C2 A1 D1 B1 C2 A1 A3 C1 A1",
      "BV-004 (PRE): C1 D1 A4 C2 A3 D1 C2 B4 D1 A3 C2 B4 A3 C1 B2",
      "BV-005 (PRE): B3 B2 B1 C2 B2 D1 B3 B4 C3 A3 B3 B4 B2 A2 A1",
    ].join("\n");
    const sampleB = [
      "BV-001 (POST): D1 B3 C2 A4 D2 B4 A3 C1 B4 D2 A3 C1 D2 B4 A1",
      "BV-002 (POST): D1 B3 C2 A4 B2 B4 A3 C1 B4 D2 A3 C1 D2 B4 A1",
      "BV-003 (POST): D1 B3 A1 A4 D2 B4 A3 C1 B4 D2 A3 C1 D2 B4 A1",
      "BV-004 (POST): D1 B3 C2 A4 D2 B4 A3 C1 B4 D2 C2 C1 D2 B4 A1",
      "BV-005 (POST): D1 B3 C2 A4 D2 D3 A3 C1 B4 D2 A3 C1 D2 C3 A1",
    ].join("\n");
    if ($("scorer-f-input")) {
      $("scorer-f-input").value = form === "B" ? sampleB : sampleA;
    }
  }

  function runConceptTestScorer() {
    const inputEl = $("scorer-f-input");
    const resultEl = $("scorer-f-results");
    if (!inputEl || !resultEl) return;

    const selectedForm = $("scorer-f-form-select") ? $("scorer-f-form-select").value : "A";
    const lines = inputEl.value
      .split(/\n+/)
      .map((l) => parseTwoTierLine(l, selectedForm))
      .filter(Boolean);

    if (!lines.length) {
      resultEl.hidden = false;
      resultEl.innerHTML =
        `<div style="background:#fef2f2;border:1px solid #ef4444;border-radius:8px;padding:12px;margin-top:10px;">Enter at least one 15-item two-tier response row (e.g., <code>BV-001: B3 D1 ...</code>) or click <strong>Load Sample Two-Tier Data</strong>.</div>`;
      return;
    }

    const grouped = { A: [], B: [] };
    lines.forEach((row) => grouped[row.form === "B" ? "B" : "A"].push(row));

    const evalA = grouped.A.length ? evaluateTwoTierBatch(grouped.A, "A") : null;
    const evalB = grouped.B.length ? evaluateTwoTierBatch(grouped.B, "B") : null;
    if (evalA) scorerFBatches.A = evalA;
    if (evalB) scorerFBatches.B = evalB;

    const primary = (selectedForm === "B" ? evalB : evalA) || evalA || evalB;
    const preRef = evalA || scorerFBatches.A;
    const postRef = evalB || scorerFBatches.B;

    let hakeHtml = "";
    if (preRef && postRef) {
      const preMean = preRef.meanScore;
      const postMean = postRef.meanScore;
      const g = 15 - preMean > 0 ? ((postMean - preMean) / (15 - preMean)).toFixed(2) : "0.00";
      const diff = (postMean - preMean).toFixed(2);
      hakeHtml = `
        <div style="margin-top:10px;padding:10px;background:#f0fdf4;border:1px solid #86efac;border-radius:8px;">
          <strong>Paired Pilot Comparison (Form A → Form B, RQ2 / H₀₁):</strong>
          Pretest Mean = <strong>${preMean.toFixed(2)}/15</strong> (${preRef.meanPct.toFixed(1)}%) &rarr;
          Posttest Mean = <strong>${postMean.toFixed(2)}/15</strong> (${postRef.meanPct.toFixed(1)}%) &nbsp;|&nbsp;
          <strong>Gain (&Delta;):</strong> ${Number(diff) >= 0 ? "+" : ""}${diff} &nbsp;|&nbsp;
          <strong>Hake &langle;g&rangle;:</strong> ${g}
        </div>`;
    }

    const miscHtml = primary.flaggedMisc.length
      ? primary.flaggedMisc
          .map(
            (m) =>
              `<span class="status-pill" style="background:#fef3c7;color:#92400e;margin:2px 4px 2px 0;">${m.code}: ${m.count}/${primary.n} (${m.pct}%) — ${m.name}</span>`
          )
          .join("")
      : `<span style="color:#047857;">No misconception category reached the &ge; 20% class threshold in this batch.</span>`;

    const rowsHtml = primary.scoredRows
      .slice(0, 15)
      .map(
        (r) => `
        <tr>
          <td><strong>${escapeHtml(r.studentId)}</strong></td>
          <td>${r.score} / 15 (${r.pct.toFixed(1)}%)</td>
          <td><span class="status-pill" style="background:${r.color};color:#fff;">${r.proficiency}</span></td>
          <td>${r.sound} SU · ${r.partial} PK · ${r.pairedMisc} PM · ${r.lackKnowledge} LK</td>
          <td>${r.miscList.length ? r.miscList.join(", ") : "None"}</td>
        </tr>`
      )
      .join("");

    resultEl.hidden = false;
    resultEl.innerHTML = `
      <div style="background:#ecfdf5;border:1px solid #10b981;border-radius:8px;padding:12px;margin-top:10px;">
        <div>
          <strong>Form ${primary.formLetter} (${primary.formLetter === "A" ? "Pretest — App. D" : "Posttest — App. E"}):</strong>
          N = ${primary.n} &nbsp;|&nbsp;
          <strong>Mean Score:</strong> ${primary.meanScore.toFixed(2)} / 15 (${primary.meanPct.toFixed(1)}%) &nbsp;|&nbsp;
          <strong>Table 4 Proficiency:</strong> <span class="badge" style="background:${primary.meanProf.color};color:#fff;">${primary.meanProf.band}</span>
        </div>
        <div style="margin-top:8px;"><strong>Operational Scoring Rule (adapted from Haslam &amp; Treagust, 1987):</strong> Misconceptions M1–M9 are counted <em>only</em> when both tiers are wrong and carry the same code (both-wrong mismatched codes &rarr; Lack of knowledge / inconsistent response [LK]; partial tier correct [PK] &rarr; 0 misconceptions added).</div>
        <div style="margin-top:8px;"><strong>Misconception Flags (&ge; 20% Threshold, H₀₂):</strong><br/>${miscHtml}</div>
        ${hakeHtml}
        <table class="data-table" style="margin-top:10px;background:#fff;">
          <thead><tr><th>Code</th><th>Score</th><th>Table 4 Band</th><th>Tier Breakdown</th><th>M1–M9 (Matched Both-Wrong)</th></tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>`;
  }

  function loadSamplePerceptionData() {
    if ($("scorer-k-input")) {
      $("scorer-k-input").value = [
        "BV-001: 4 4 3 4 4 3 4 3 4 4 3 4 4 4 3 4 4 3 4 3 2 1 2 2 1",
        "BV-002: 3 4 4 3 3 4 3 4 3 4 4 3 3 4 4 3 4 4 3 4 2 2 2 1 2",
        "BV-003: 4 3 4 4 4 4 3 3 4 3 4 4 4 3 4 4 3 4 4 3 1 2 1 2 2",
        "BV-004: 3 3 4 3 4 3 4 4 3 3 3 4 3 4 3 4 3 3 4 4 2 2 2 2 1",
      ].join("\n");
    }
  }

  function runPerceptionScorer() {
    const inputEl = $("scorer-k-input");
    const resultEl = $("scorer-k-results");
    if (!inputEl || !resultEl) return;

    const lines = inputEl.value
      .split(/\n+/)
      .map((l) => l.trim())
      .filter(Boolean);
    const studentVectors = lines
      .map((line) => {
        const body = line.includes(":") ? line.split(":").slice(1).join(":") : line;
        return body.split(/[^1-4]/).filter(Boolean).map(Number);
      })
      .filter((arr) => arr.length >= 20);

    if (!studentVectors.length) {
      resultEl.hidden = false;
      resultEl.innerHTML =
        `<div style="background:#fef2f2;border:1px solid #ef4444;border-radius:8px;padding:12px;margin-top:10px;">Paste 25 four-point ratings (1–4) per line (or at least Items 1–20), or click <strong>Load Sample Perception Data</strong>.</div>`;
      return;
    }

    const computeSubscale = (startIdx, endIdx) => {
      const vals = [];
      studentVectors.forEach((vec) => {
        for (let i = startIdx; i <= endIdx && i < vec.length; i++) vals.push(vec[i]);
      });
      if (!vals.length) return { mean: 0, sd: 0 };
      const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
      const variance = vals.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / vals.length;
      return { mean, sd: Math.sqrt(variance) };
    };

    const subscales = [
      { name: "Usefulness (Items 1–6)", ...computeSubscale(0, 5) },
      { name: "Ease of Use (Items 7–12)", ...computeSubscale(6, 11) },
      { name: "Clarity (Items 13–16)", ...computeSubscale(12, 15) },
      { name: "Trustworthiness (Items 17–20)", ...computeSubscale(16, 19) },
    ];
    const overallPos = computeSubscale(0, 19);
    const concerns = computeSubscale(20, 24);
    const interpPos = classifyTable5Perception(overallPos.mean);

    resultEl.hidden = false;
    resultEl.innerHTML = `
      <div style="background:#f0fdf4;border:1px solid #86efac;border-radius:8px;padding:12px;margin-top:10px;">
        <div>
          <strong>Respondents (N):</strong> ${studentVectors.length} &nbsp;|&nbsp;
          <strong>Items 1–20 Composite Mean (4-pt Scale):</strong> ${overallPos.mean.toFixed(2)} / 4.00 (SD ${overallPos.sd.toFixed(2)}) &nbsp;|&nbsp;
          <strong>Table 5 Interpretation:</strong> <span class="badge" style="background:${interpPos.color};color:#fff;">${interpPos.label}</span>
        </div>
        <div style="margin-top:8px;display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:6px;">
          ${subscales
            .map(
              (s) =>
                `<div style="background:#fff;padding:6px 8px;border-radius:6px;border:1px solid #d1fae5;"><strong>${s.name}:</strong> ${s.mean.toFixed(2)} (SD ${s.sd.toFixed(2)})</div>`
            )
            .join("")}
        </div>
        <div style="margin-top:8px;background:#fffbeb;border:1px solid #fde68a;border-radius:6px;padding:6px 8px;">
          <strong>Concerns Domain (Items 21–25 · Standalone Negative-Polarity Index):</strong> Weighted Mean = ${concerns.mean ? concerns.mean.toFixed(2) : "—"} (SD ${concerns.sd ? concerns.sd.toFixed(2) : "—"})
        </div>
      </div>`;
  }

  function loadSampleICVIData() {
    if ($("scorer-b-input")) {
      $("scorer-b-input").value = [
        "1. Appendix G Student Activity Sheet (Coupled Model & SP1–SP6 Mapping): 4, 4, 4, 4, 4",
        "2. Appendix H BioVoice Website & AI Prompt Guide (Answer-and-Return & R2): 4, 4, 4, 3, 4",
        "3. Appendix G-2 Language Clarity Across English, Filipino, and Cebuano (R10): 3, 4, 4, 4, 3",
        "4. Appendix K-1 Student Perception Questionnaire (Items 1–25 & Part C): 4, 4, 4, 4, 4",
        "5. Appendix K-2 Facilitating Biology Teacher Perception Questionnaire (RQ4): 4, 4, 4, 4, 4",
        "6. Appendix B Simulation Alignment (Hydrilla, 0.2% NaHCO3, Coupled Temp): 4, 4, 4, 4, 4",
      ].join("\n");
    }
  }

  function runICVICalculator() {
    const inputEl = $("scorer-b-input");
    const resultEl = $("scorer-b-results");
    if (!inputEl || !resultEl) return;

    const lines = inputEl.value
      .split(/\n+/)
      .map((l) => l.trim())
      .filter(Boolean);

    const parsedItems = lines
      .map((line, idx) => {
        const hasColon = line.includes(":");
        const label = hasColon ? line.split(":")[0].trim() : `Item ${idx + 1}`;
        const ratingsStr = hasColon ? line.split(":").slice(1).join(":") : line;
        const ratings = ratingsStr.split(/[^1-4]/).filter(Boolean).map(Number);
        if (!ratings.length) return null;
        const agreeing = ratings.filter((r) => r >= 3).length;
        const icvi = agreeing / ratings.length;
        const lynnRequired = ratings.length <= 5 ? 1.0 : 0.78;
        const ok = icvi >= lynnRequired;
        const status =
          ratings.length <= 5
            ? icvi >= 1.0
              ? "Valid (I-CVI = 1.00; Lynn, 1986 for ≤ 5 experts)"
              : "Revise (< 1.00; Lynn, 1986 unanimous rule for ≤ 5 experts)"
            : icvi >= 0.78
            ? "Valid (≥ 0.78; Lynn, 1986 for ≥ 6 experts)"
            : "Revise (< 0.78; Lynn, 1986)";
        return { label, nExperts: ratings.length, agreeing, icvi, status, ok };
      })
      .filter(Boolean);

    if (!parsedItems.length) {
      resultEl.hidden = false;
      resultEl.innerHTML =
        `<div style="background:#fef2f2;border:1px solid #ef4444;border-radius:8px;padding:12px;margin-top:10px;">Enter expert ratings (1–4) per line (e.g., <code>Item 1: 4, 4, 3, 4, 4</code>) or click <strong>Load Validation Ratings</strong>.</div>`;
      return;
    }

    const scviAve = parsedItems.reduce((a, it) => a + it.icvi, 0) / parsedItems.length;
    const scviUa = parsedItems.filter((it) => it.icvi >= 1.0 - 1e-9).length / parsedItems.length;
    const scviOk = scviAve >= 0.9;

    resultEl.hidden = false;
    resultEl.innerHTML = `
      <div style="background:${scviOk ? "#ecfdf5" : "#fffbeb"};border:1px solid ${scviOk ? "#10b981" : "#f59e0b"};border-radius:8px;padding:12px;margin-top:10px;">
        <div>
          <strong>Items Evaluated:</strong> ${parsedItems.length} &nbsp;|&nbsp;
          <strong>S-CVI/Ave:</strong> ${scviAve.toFixed(3)} (&ge; 0.90 target; Polit &amp; Beck, 2006) &nbsp;|&nbsp;
          <strong>S-CVI/UA:</strong> ${scviUa.toFixed(3)} (&ge; 0.80 reference) &nbsp;|&nbsp;
          ${scviOk ? "<span style='color:#065f46;font-weight:700;'>✓ Meets S-CVI/Ave ≥ 0.90</span>" : "<span style='color:#b45309;font-weight:700;'>Below 0.90 S-CVI/Ave Target</span>"}
        </div>
        <p style="margin:6px 0 0;font-size:0.8rem;color:#334155;"><em>Scope note: Researcher-adapted Pretest Form A and Posttest Form B are excluded from CVI calculations per the study delimitation plan and undergo Appendix C/F blueprint alignment and pilot KR-20 reliability testing instead.</em></p>
        <table class="data-table" style="margin-top:10px;background:#fff;">
          <thead><tr><th>Item / Criterion</th><th>Experts Agree (3–4)</th><th>I-CVI</th><th>Interpretation</th></tr></thead>
          <tbody>
            ${parsedItems
              .map(
                (it) =>
                  `<tr><td>${escapeHtml(it.label)}</td><td>${it.agreeing} / ${it.nExperts}</td><td><strong>${it.icvi.toFixed(2)}</strong></td><td>${it.status}</td></tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>`;
  }

  function renderSessionCodesList(sessions) {
    const listEl = $("active-session-codes-list");
    if (!listEl) return;
    if (!sessions || !sessions.length) {
      listEl.innerHTML = `<p style="color:var(--text-muted);font-size:0.86rem;">No classroom session codes generated yet.</p>`;
      return;
    }
    listEl.innerHTML = sessions
      .slice(0, 12)
      .map(
        (s) =>
          `<span class="status-pill assigned" style="margin:3px 6px 3px 0;"><code>${escapeHtml(s.sessionCode || s.code)}</code> · ${escapeHtml(s.sessionLabel || "Session")} (${escapeHtml(s.groupName || "Intervention")})</span>`
      )
      .join("");
  }

  async function handleGenerateSessionCode() {
    const labelEl = $("gen-session-label");
    const sessionLabel = labelEl ? labelEl.value : "Session 1";
    const sNum = (sessionLabel.match(/[1-4]/) || ["1"])[0];
    const randomSuffix = Math.random().toString(36).substring(2, 6).toUpperCase();
    const fallbackCode = `BV-S${sNum}-${randomSuffix}`;
    let createdSession = {
      sessionCode: fallbackCode,
      sessionLabel,
      groupName: "Intervention",
    };

    try {
      const headers = { "Content-Type": "application/json" };
      if (state.staffToken) headers.Authorization = `Bearer ${state.staffToken}`;
      const res = await fetch(resolveApiUrl("/api/session/generate-code"), {
        method: "POST",
        headers,
        body: JSON.stringify({
          sessionLabel,
          groupName: "Intervention",
          sessionCode: fallbackCode,
          createdBy: state.staffUser || "Researcher Console",
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.session) createdSession = data.session;
      }
    } catch (_) {}

    if ($("generated-session-code-display")) {
      $("generated-session-code-display").textContent = createdSession.sessionCode;
    }
    await handleRefreshActiveProgress(createdSession);
  }

  async function handleRefreshActiveProgress(newlyCreatedSession) {
    const tbody = $("student-progress-tbody") || $("active-progress-tbody");
    if (tbody) {
      tbody.innerHTML = "<tr><td colspan='5' style='text-align:center;'>Loading live student records...</td></tr>";
    }

    try {
      const res = await fetch(resolveApiUrl("/api/session/active-codes"));
      if (!res.ok) throw new Error("Fetch failed");
      const data = await res.json();
      const sessions = data.activeSessions || [];
      renderSessionCodesList(
        newlyCreatedSession && newlyCreatedSession.sessionCode && !sessions.some((s) => s.sessionCode === newlyCreatedSession.sessionCode)
          ? [newlyCreatedSession, ...sessions]
          : sessions
      );
      const records = data.savedProgress || [];

      if (!tbody) return;
      if (!records.length) {
        tbody.innerHTML = "<tr><td colspan='5' style='text-align:center;'>No saved student records found yet.</td></tr>";
        return;
      }

      tbody.innerHTML = records
        .map((r) => {
          const notesCount = r.studentNotes ? Object.values(r.studentNotes).filter(Boolean).length : 0;
          return `
        <tr>
          <td><strong>${escapeHtml(r.participantCode || "-")}</strong></td>
          <td><code>${escapeHtml(r.sessionCode || "-")}</code></td>
          <td>Part ${Number(r.activeStepIndex || 0) + 1}</td>
          <td>${notesCount} step note(s)</td>
          <td>${escapeHtml(r.savedAt || "Active")}</td>
        </tr>`;
        })
        .join("");
    } catch (_) {
      if (newlyCreatedSession && newlyCreatedSession.sessionCode) {
        renderSessionCodesList([newlyCreatedSession]);
      }
      if (tbody) {
        tbody.innerHTML =
          "<tr><td colspan='5' style='text-align:center;color:var(--text-muted);'>Unable to reach live backend; display shows local session codes only.</td></tr>";
      }
    }
  }

  function bindAllEvents() {
    // Save Progress, Day/Night & Cellular Exploration Listeners
    if ($("topbar-save-progress-btn")) {
      $("topbar-save-progress-btn").addEventListener("click", handleSaveStudentProgress);
    }
    if ($("toggle-ilo-btn")) {
      $("toggle-ilo-btn").addEventListener("click", () => {
        const panel = $("ilo-content-collapse");
        const icon = $("ilo-toggle-icon");
        const btn = $("toggle-ilo-btn");
        if (!panel) return;
        const nextHidden = !panel.hidden;
        panel.hidden = nextHidden;
        if (btn) btn.setAttribute("aria-expanded", String(!nextHidden));
        if (icon) icon.textContent = nextHidden ? "▼ View Objectives" : "▲ Hide Objectives";
      });
    }
    if ($("toggle-micro-btn")) {
      $("toggle-micro-btn").addEventListener("click", () => {
        const body = $("micro-card-body");
        const btn = $("toggle-micro-btn");
        if (!body || !btn) return;
        const nextHidden = !body.hidden;
        body.hidden = nextHidden;
        btn.setAttribute("aria-expanded", String(!nextHidden));
        btn.textContent = nextHidden ? "Show Microscopic View" : "Hide Microscopic View";
      });
    }
    document.querySelectorAll(".micro-hotspot, .micro-pill-btn, .micro-clickable-card").forEach((el) => {
      const trigger = () => {
        const key = el.getAttribute("data-micro-structure");
        if (key) selectMicroStructure(key);
      };
      el.addEventListener("click", trigger);
      el.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          trigger();
        }
      });
    });
    if ($("test-green-leaf-btn")) {
      $("test-green-leaf-btn").addEventListener("click", () => setVariegatedLeafZone("green"));
    }
    if ($("test-white-leaf-btn")) {
      $("test-white-leaf-btn").addEventListener("click", () => setVariegatedLeafZone("white"));
    }
    if ($("dn-day-btn")) {
      $("dn-day-btn").addEventListener("click", () => setDayNightMode("day"));
    }
    if ($("dn-night-btn")) {
      $("dn-night-btn").addEventListener("click", () => setDayNightMode("night"));
    }

    // Researcher Dashboard Scorer Tabs & Runners
    const scorerTabs = [
      { btnId: "tab-scorer-f", panelId: "scorer-f-panel" },
      { btnId: "tab-scorer-k", panelId: "scorer-k-panel" },
      { btnId: "tab-scorer-b", panelId: "scorer-b-panel" },
      { btnId: "tab-class-sessions", panelId: "class-sessions-panel" }
    ];
    scorerTabs.forEach((tab) => {
      if ($(tab.btnId)) {
        $(tab.btnId).addEventListener("click", () => {
          scorerTabs.forEach((t) => {
            if ($(t.btnId)) $(t.btnId).classList.toggle("is-active", t.btnId === tab.btnId);
            if ($(t.panelId)) $(t.panelId).hidden = t.panelId !== tab.panelId;
          });
          if (tab.btnId === "tab-class-sessions") {
            handleRefreshActiveProgress();
          }
        });
      }
    });
    if ($("btn-load-sample-f")) {
      $("btn-load-sample-f").addEventListener("click", loadSampleConceptTestData);
    }
    if ($("btn-run-scorer-f")) {
      $("btn-run-scorer-f").addEventListener("click", runConceptTestScorer);
    }
    if ($("btn-load-sample-k")) {
      $("btn-load-sample-k").addEventListener("click", loadSamplePerceptionData);
    }
    if ($("btn-run-scorer-k")) {
      $("btn-run-scorer-k").addEventListener("click", runPerceptionScorer);
    }
    if ($("btn-load-sample-b")) {
      $("btn-load-sample-b").addEventListener("click", loadSampleICVIData);
    }
    if ($("btn-run-scorer-b")) {
      $("btn-run-scorer-b").addEventListener("click", runICVICalculator);
    }
    if ($("score-concept-test-btn")) {
      $("score-concept-test-btn").addEventListener("click", runConceptTestScorer);
    }
    if ($("score-perception-btn")) {
      $("score-perception-btn").addEventListener("click", runPerceptionScorer);
    }
    if ($("calc-icvi-btn")) {
      $("calc-icvi-btn").addEventListener("click", runICVICalculator);
    }
    if ($("btn-generate-session-code")) {
      $("btn-generate-session-code").addEventListener("click", handleGenerateSessionCode);
    }
    if ($("gen-session-code-btn")) {
      $("gen-session-code-btn").addEventListener("click", handleGenerateSessionCode);
    }
    if ($("refresh-progress-btn")) {
      $("refresh-progress-btn").addEventListener("click", () => handleRefreshActiveProgress());
    }

    // Welcome & 4-Role Login Forms
    const studentForm = $("student-login-form");
    if (studentForm) studentForm.addEventListener("submit", handleStudentLoginSubmit);

    const adminForm = $("admin-login-form");
    if (adminForm) adminForm.addEventListener("submit", (e) => handleStaffLogin(e, "admin"));

    const teacherForm = $("teacher-login-form");
    if (teacherForm) teacherForm.addEventListener("submit", (e) => handleStaffLogin(e, "teacher"));

    const guestBtn = $("guest-login-btn");
    if (guestBtn) guestBtn.addEventListener("click", handleGuestLogin);

    // Group Confirmation Step (Intervention & Comparison)
    const intConfirmBtn = $("confirm-intervention-btn") || $("confirm-pilot-btn");
    if (intConfirmBtn) {
      intConfirmBtn.addEventListener("click", () => handleGroupConfirmChoice("Intervention"));
    }
    const cmpConfirmBtn = $("confirm-comparison-btn");
    if (cmpConfirmBtn) {
      cmpConfirmBtn.addEventListener("click", () => handleGroupConfirmChoice("Comparison"));
    }
    const cancelConfirmBtn = $("group-confirm-cancel-btn");
    if (cancelConfirmBtn) {
      cancelConfirmBtn.addEventListener("click", () => {
        state.pendingParticipant = null;
        if ($("group-confirm-panel")) $("group-confirm-panel").hidden = true;
        if ($("role-cards-grid")) $("role-cards-grid").hidden = false;
      });
    }

    // Terms & Conditions Modal ("Before You Begin")
    if ($("terms-agree-btn")) $("terms-agree-btn").addEventListener("click", handleTermsAgree);
    if ($("terms-decline-btn")) $("terms-decline-btn").addEventListener("click", handleTermsDecline);

    // Activity Guide & About BioVoice Pop-Up Modals
    ["welcome-guide-btn", "open-guide-modal-btn"].forEach((id) => {
      if ($(id)) $(id).addEventListener("click", () => openModal("guide-dialog"));
    });
    ["close-guide-modal-btn", "guide-modal-done-btn"].forEach((id) => {
      if ($(id)) $(id).addEventListener("click", () => closeModal("guide-dialog"));
    });

    ["welcome-about-btn", "open-about-modal-btn"].forEach((id) => {
      if ($(id)) $(id).addEventListener("click", () => openModal("about-dialog"));
    });
    ["close-about-modal-btn", "about-modal-done-btn"].forEach((id) => {
      if ($(id)) $(id).addEventListener("click", () => closeModal("about-dialog"));
    });

    // Teacher Classroom Monitor Modal
    if ($("open-teacher-modal-btn")) {
      $("open-teacher-modal-btn").addEventListener("click", () => openModal("teacher-dialog"));
    }
    if ($("close-teacher-modal-btn")) {
      $("close-teacher-modal-btn").addEventListener("click", () => closeModal("teacher-dialog"));
    }

    // Review Dialog Modal
    if ($("close-review-modal-btn")) {
      $("close-review-modal-btn").addEventListener("click", () => closeModal("review-dialog"));
    }

    // Close modals on backdrop click or Escape key
    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop && backdrop.id !== "terms-dialog") {
          backdrop.hidden = true;
        }
      });
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        ["guide-dialog", "about-dialog", "teacher-dialog", "review-dialog"].forEach(closeModal);
      }
    });

    // Hideable BioVoice Panel Toggles & Mobile VisualViewport Synchronization
    function syncMobileBioVoiceViewport() {
      const panel = $("biovoice-side-panel");
      if (!panel) return;
      if (window.innerWidth > 980 || !window.visualViewport) {
        panel.style.removeProperty("--bv-vv-max-h");
        panel.style.removeProperty("--bv-kb-bottom");
        return;
      }
      const vv = window.visualViewport;
      const kbGap = Math.max(0, Math.round(window.innerHeight - (vv.height + vv.offsetTop)));
      const maxH = Math.max(280, Math.round(vv.height * (kbGap > 60 ? 0.94 : 0.84)));
      panel.style.setProperty("--bv-vv-max-h", `${maxH}px`);
      panel.style.setProperty("--bv-kb-bottom", `${kbGap}px`);
    }

    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", syncMobileBioVoiceViewport);
      window.visualViewport.addEventListener("scroll", syncMobileBioVoiceViewport);
    }
    window.addEventListener("resize", syncMobileBioVoiceViewport);
    if ($("question-input")) {
      $("question-input").addEventListener("focus", () => {
        setTimeout(() => {
          syncMobileBioVoiceViewport();
          const stream = $("chat-messages");
          if (stream) stream.scrollTop = stream.scrollHeight;
        }, 120);
      });
      $("question-input").addEventListener("blur", () => {
        setTimeout(syncMobileBioVoiceViewport, 150);
      });
    }

    if ($("toggle-biovoice-panel-btn")) {
      $("toggle-biovoice-panel-btn").addEventListener("click", () => {
        setBioVoicePanelVisibility(!state.bioVoicePanelVisible);
        syncMobileBioVoiceViewport();
      });
    }
    if ($("close-biovoice-panel-btn")) {
      $("close-biovoice-panel-btn").addEventListener("click", () => {
        setBioVoicePanelVisibility(false);
      });
    }
    syncMobileBioVoiceViewport();

    // Logout & Dashboard Navigation
    ["logout-btn", "dashboard-logout-btn"].forEach((id) => {
      if ($(id)) $(id).addEventListener("click", handleLogout);
    });
    if ($("return-dashboard-btn")) {
      $("return-dashboard-btn").addEventListener("click", () => {
        loadResearcherDashboard();
        showScreen("dashboard");
      });
    }
    if ($("dashboard-preview-sim-btn")) {
      $("dashboard-preview-sim-btn").addEventListener("click", () => {
        configureAndEnterLearningEnvironment();
      });
    }
    if ($("dashboard-refresh-btn")) {
      $("dashboard-refresh-btn").addEventListener("click", loadResearcherDashboard);
    }

    // Aquatic Plant Species Buttons (Hydrilla, Elodea, Water Hyacinth)
    document.querySelectorAll(".plant-species-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        updatePlantSelectionUI(btn.getAttribute("data-plant-species"));
      });
    });

    // Lamp Distance Buttons (10 cm, 20 cm, 30 cm, 40 cm, Dark)
    document.querySelectorAll(".distance-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        updateDistanceSelectionUI(btn.getAttribute("data-distance"));
      });
    });

    // Simulation Timer Controls
    if ($("sim-start-btn")) $("sim-start-btn").addEventListener("click", startSimulationTrial);
    if ($("sim-pause-btn")) $("sim-pause-btn").addEventListener("click", pauseSimulationTrial);
    if ($("sim-resume-btn")) $("sim-resume-btn").addEventListener("click", resumeSimulationTrial);
    if ($("sim-reset-btn")) {
      $("sim-reset-btn").addEventListener("click", () => {
        stopSimulationTimer();
        if ($("sim-completion-banner")) {
          $("sim-completion-banner").textContent =
            "Timer reset to 60 seconds. Click 'Start 60-Second Observation' to begin a new run.";
          $("sim-completion-banner").classList.remove("is-complete");
        }
      });
    }
    if ($("sim-clear-table-btn")) {
      $("sim-clear-table-btn").addEventListener("click", () => {
        stopSimulationTimer();
        const tbl = getActiveSimTable();
        LIGHT_CONDITIONS.forEach((c) => {
          tbl[c.key] = [null, null, null];
        });
        renderDataTablesAndGraph();
      });
    }

    // Dataset Mode Tabs (Simulated vs Physical Classroom)
    document.querySelectorAll(".dataset-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tableMode = btn.getAttribute("data-table-mode");
        document.querySelectorAll(".dataset-tab-btn").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        if ($("simulated-table-container")) {
          $("simulated-table-container").hidden = state.tableMode !== "simulated";
        }
        if ($("physical-table-container")) {
          $("physical-table-container").hidden = state.tableMode !== "physical";
        }
        renderDataTablesAndGraph();
      });
    });

    // Compact 1-at-a-Time Activity Stepper Controls
    if ($("stepper-prev-btn")) {
      $("stepper-prev-btn").addEventListener("click", () => {
        if ($("stepper-response-input")) {
          state.stepNotes[state.currentStepIndex] = $("stepper-response-input").value;
        }
        if (state.currentStepIndex > 0) {
          state.currentStepIndex -= 1;
          if ($("stepper-validation-msg")) $("stepper-validation-msg").hidden = true;
          renderStepperUI();
        }
      });
    }
    if ($("stepper-next-btn")) {
      $("stepper-next-btn").addEventListener("click", () => {
        if ($("stepper-response-input")) {
          state.stepNotes[state.currentStepIndex] = $("stepper-response-input").value;
        }
        if (state.currentStepIndex < ACTIVITY_STEPS.length - 1) {
          state.currentStepIndex += 1;
          if ($("stepper-validation-msg")) $("stepper-validation-msg").hidden = true;
          renderStepperUI();
        }
      });
    }
    document.querySelectorAll(".step-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        if ($("stepper-response-input")) {
          state.stepNotes[state.currentStepIndex] = $("stepper-response-input").value;
        }
        state.currentStepIndex = Number(dot.getAttribute("data-step-index"));
        if ($("stepper-validation-msg")) $("stepper-validation-msg").hidden = true;
        renderStepperUI();
      });
    });
    if ($("stepper-complete-btn")) {
      $("stepper-complete-btn").addEventListener("click", handleMarkStepComplete);
    }
    if ($("stepper-ask-biovoice-btn")) {
      $("stepper-ask-biovoice-btn").addEventListener("click", () => {
        if (!state.bioVoiceAllowed) return;
        setBioVoicePanelVisibility(true);
        const step = ACTIVITY_STEPS[state.currentStepIndex];
        submitBioVoiceQuestion(`Can you give me a hint for ${step.partTitle}?`, "typed");
      });
    }

    // BioVoice Controls
    if ($("language-select")) {
      $("language-select").addEventListener("change", (e) => {
        state.languageMode = e.target.value;
        const badge = $("detected-language-badge");
        if (badge) {
          badge.textContent =
            state.languageMode === "auto"
              ? "Auto Detect Ready"
              : `Mode: ${e.target.options[e.target.selectedIndex].text}`;
        }
      });
    }
    if ($("support-point-select")) {
      $("support-point-select").addEventListener("change", (e) => {
        state.supportPoint = e.target.value;
        const idx = ACTIVITY_STEPS.findIndex((s) => s.sp === state.supportPoint);
        if (idx !== -1 && idx !== state.currentStepIndex) {
          state.currentStepIndex = idx;
          renderStepperUI();
        } else {
          renderPromptChips();
        }
      });
    }
    document.querySelectorAll(".support-type-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.supportType = btn.getAttribute("data-support-type");
        document.querySelectorAll(".support-type-pill").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
      });
    });

    // Voice Playback Controls
    if ($("voice-mute-btn")) {
      $("voice-mute-btn").addEventListener("click", () => {
        state.voiceMuted = !state.voiceMuted;
        $("voice-mute-btn").textContent = state.voiceMuted ? "🔇 Muted" : "🔊 Voice On";
        if (state.voiceMuted) stopSpeechOutput();
      });
    }
    if ($("voice-replay-btn")) {
      $("voice-replay-btn").addEventListener("click", () => {
        if (state.lastSpokenText) {
          state.voiceMuted = false;
          if ($("voice-mute-btn")) $("voice-mute-btn").textContent = "🔊 Voice On";
          speakBioVoiceResponse(state.lastSpokenText, state.lastSpokenLang);
        }
      });
    }
    if ($("voice-stop-btn")) {
      $("voice-stop-btn").addEventListener("click", stopSpeechOutput);
    }
    if ($("voice-persona-select")) {
      $("voice-persona-select").addEventListener("change", (e) => {
        state.voicePersona = e.target.value || "nova";
        if (state.lastSpokenText && !state.voiceMuted) {
          speakBioVoiceResponse(state.lastSpokenText, state.lastSpokenLang);
        }
      });
    }
    if ($("voice-speed-select")) {
      $("voice-speed-select").addEventListener("change", (e) => {
        state.voiceSpeed = Number(e.target.value) || 1.0;
      });
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
      };
    }

    if ($("mic-btn")) $("mic-btn").addEventListener("click", toggleVoiceRecording);
    if ($("chat-form")) {
      $("chat-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const q = $("question-input") ? $("question-input").value : "";
        submitBioVoiceQuestion(q, "typed");
      });
    }
    if ($("mark-checked-sheet-btn")) {
      $("mark-checked-sheet-btn").addEventListener("click", () =>
        handleStudentVerificationCheck("Yes — checked with Activity Sheet")
      );
    }
    if ($("mark-checked-teacher-btn")) {
      $("mark-checked-teacher-btn").addEventListener("click", () =>
        handleStudentVerificationCheck("Yes — checked with Teacher")
      );
    }

    // Researcher Dashboard Controls
    if ($("save-study-config-btn")) {
      $("save-study-config-btn").addEventListener("click", async () => {
        const body = {
          studyPhase: $("cfg-study-phase").value,
          activeSession: $("cfg-active-session").value,
          officialPlantSpecies: $("cfg-official-plant").value,
          classAccessPin: $("cfg-class-pin").value.trim(),
          requirePin: $("cfg-require-pin").checked,
          strictAssignedOnly: $("cfg-strict-assigned").checked,
          requireConsentVerification: $("cfg-require-consent").checked,
          teacherPermissions: {
            viewActivityAndGuide: $("perm-teacher-guide").checked,
            accessSimulation: $("perm-teacher-sim").checked,
            monitorClassroomSession: $("perm-teacher-monitor").checked,
            recordObservations: $("perm-teacher-obs").checked,
            reviewFidelity: $("perm-teacher-fidelity").checked,
            viewAnonymizedLogs: $("perm-teacher-logs").checked,
          },
        };
        try {
          const res = await fetch(resolveApiUrl("/api/researcher/study-config"), {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${state.staffToken}`,
            },
            body: JSON.stringify(body),
          });
          if (res.ok) {
            const data = await res.json();
            Object.assign(state.studyConfig, data.studyConfig);
            const st = $("study-config-status");
            if (st) {
              st.hidden = false;
              st.textContent = "Study configuration and Teacher permissions saved.";
            }
          }
        } catch (_) {}
      });
    }

    const submitAiConfigAction = async (action) => {
      const st = $("ai-config-status");
      const keyInput = $("cfg-gemini-key");
      const modelSelect = $("cfg-gemini-model");
      const geminiApiKey = keyInput ? keyInput.value.trim() : "";
      const geminiModel = modelSelect ? modelSelect.value : "gemini-2.5-flash";

      if (st) {
        st.hidden = false;
        st.textContent = action === "clear" ? "Removing saved runtime Gemini key..." : "Saving Gemini AI configuration...";
      }

      try {
        const res = await fetch(resolveApiUrl("/api/researcher/ai-config"), {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${state.staffToken}`
          },
          body: JSON.stringify({ action, geminiApiKey, geminiModel })
        });
        const rawText = await res.text();
        let data = {};
        try {
          data = rawText ? JSON.parse(rawText) : {};
        } catch (_) {
          data = {
            error: `Backend returned non-JSON HTTP ${res.status}. Pull the latest server.py to PythonAnywhere and click Reload in the Web tab first.`
          };
        }
        if (!res.ok) {
          if (st) {
            st.hidden = false;
            st.textContent = data.error || `Unable to update AI provider settings (HTTP ${res.status}).`;
          }
          return;
        }
        if (keyInput) keyInput.value = "";
        if (data.aiStatus) {
          if (!state.dashboardData) state.dashboardData = {};
          state.dashboardData.aiStatus = data.aiStatus;
          renderDashboardUI();
        }
        if (st) {
          st.hidden = false;
          st.textContent = action === "clear"
            ? "Runtime Gemini key cleared. Built-in tutor engine is active unless an environment key is set."
            : `Gemini AI connected (${(data.aiStatus && data.aiStatus.model) || geminiModel}). Live student queries will now use Gemini.`;
        }
      } catch (_) {
        if (st) {
          st.hidden = false;
          st.textContent = "Could not reach the backend server to update AI settings.";
        }
      }
    };

    if ($("save-ai-config-btn")) {
      $("save-ai-config-btn").addEventListener("click", () => submitAiConfigAction("save"));
    }
    if ($("clear-ai-config-btn")) {
      $("clear-ai-config-btn").addEventListener("click", () => submitAiConfigAction("clear"));
    }

    if ($("validate-codes-btn")) {
      $("validate-codes-btn").addEventListener("click", async () => {
        try {
          const res = await fetch(resolveApiUrl("/api/researcher/validate-codes"), {
            method: "POST",
            headers: { Authorization: `Bearer ${state.staffToken}` },
          });
          if (res.ok) {
            const rep = await res.json();
            const b = $("code-validation-banner");
            if (b) {
              b.hidden = false;
              b.textContent = `200-Code Register Validated: ${rep.total} total codes | BV-001: ${rep.hasBV001} | BV-200: ${rep.hasBV200} | Duplicates: ${rep.duplicates} | Missing: ${rep.missingCount}`;
            }
          }
        } catch (_) {}
      });
    }

    ["participant-search-input", "participant-group-filter", "participant-status-filter"].forEach(
      (id) => {
        if ($(id)) $(id).addEventListener("input", renderParticipantsTable);
        if ($(id)) $(id).addEventListener("change", renderParticipantsTable);
      }
    );

    if ($("bulk-apply-btn")) {
      $("bulk-apply-btn").addEventListener("click", async () => {
        const startNo = Number($("bulk-start-no").value);
        const endNo = Number($("bulk-end-no").value);
        const action = $("bulk-status-select").value;
        const statusEl = $("bulk-save-status");
        const btn = $("bulk-apply-btn");
        const participants = state.dashboardData.participants || [];
        const byCode = {};
        participants.forEach((p) => (byCode[p.code] = p));

        // 1. Collect every row the researcher edited on screen (unsaved progress)
        const changes = {};
        document.querySelectorAll("#participants-tbody tr").forEach((row) => {
          const sel = row.querySelector(".p-group-sel");
          if (!sel) return;
          const code = sel.getAttribute("data-code");
          const p = byCode[code];
          if (!p) return;
          const group = sel.value;
          const status = row.querySelector(".p-status-sel").value;
          const consent = row.querySelector(".p-consent-chk").checked;
          const notes = row.querySelector(".p-notes-inp").value;
          const curGroup = isInterventionGroup(p.group) ? "Intervention" : p.group || "Reserve";
          const curConsent = Boolean(p.consentVerified && p.assentVerified);
          if (group !== curGroup || status !== p.status || consent !== curConsent || notes !== (p.notes || "")) {
            changes[code] = { code, group, status, consent, notes, edited: true };
          }
        });

        // 2. Apply the bulk action to the range (rows edited by hand keep their edits)
        if (action !== "SaveOnly") {
          participants.forEach((p) => {
            if (p.no < startNo || p.no > endNo || changes[p.code]) return;
            const base = {
              code: p.code,
              group: isInterventionGroup(p.group) ? "Intervention" : p.group || "Reserve",
              status: p.status,
              consent: Boolean(p.consentVerified && p.assentVerified),
              notes: p.notes || "",
            };
            if (action === "Pending") base.consent = false;
            else if (action === "UnassignedPending") {
              base.status = "Unassigned";
              base.consent = false;
            } else if (action === "Assigned") {
              base.status = "Assigned";
              base.consent = true;
            } else if (action === "Unassigned") base.status = "Unassigned";
            changes[p.code] = base;
          });
        }

        const list = Object.values(changes);
        if (!list.length) {
          if (statusEl) statusEl.textContent = "No changes to save.";
          return;
        }

        const applyLocal = () => {
          list.forEach((c) => {
            const p = byCode[c.code];
            if (!p) return;
            p.group = c.group;
            p.status = c.status;
            p.consentVerified = c.consent;
            p.assentVerified = c.consent;
            p.notes = c.notes;
          });
          saveLocalRegister(participants);
          state.dashboardData.summary = recalculateFallbackSummary(participants, state.dashboardData.realLogs);
          renderDashboardUI();
        };

        if (btn) btn.disabled = true;
        if (statusEl) statusEl.textContent = `Saving ${list.length} code(s)...`;

        if (state.staffToken === "static-admin-token") {
          applyLocal();
          if (btn) btn.disabled = false;
          if (statusEl) statusEl.textContent = `Saved ✓ ${list.length} code(s)`;
          return;
        }

        let saved = 0;
        let failed = 0;
        const sendOne = async (c) => {
          try {
            const res = await fetch(resolveApiUrl("/api/researcher/participants"), {
              method: "PATCH",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${state.staffToken}`,
              },
              body: JSON.stringify({
                action: "update_single",
                code: c.code,
                group: c.group,
                status: c.status,
                consentVerified: c.consent,
                assentVerified: c.consent,
                notes: c.notes,
                adminOverride: true,
                reason: "Researcher/Admin bulk save",
              }),
            });
            if (res.ok) saved++;
            else failed++;
          } catch (_) {
            failed++;
          }
          if (statusEl) statusEl.textContent = `Saving ${saved + failed}/${list.length}...`;
        };
        for (let i = 0; i < list.length; i += 8) {
          await Promise.all(list.slice(i, i + 8).map(sendOne));
        }

        // Update the on-screen register with what was saved, then re-sync from the server
        applyLocal();
        await loadResearcherDashboard();
        if (btn) btn.disabled = false;
        if (statusEl) {
          statusEl.textContent = failed
            ? `Saved ${saved}, failed ${failed} (check login/server)`
            : `Saved ✓ ${saved} code(s)`;
        }
      });
    }

    [
      "log-search-input",
      "log-sp-filter",
      "log-type-filter",
      "log-idea-filter",
      "toggle-synthetic-logs",
    ].forEach((id) => {
      if ($(id)) $(id).addEventListener("input", renderInteractionLogsTable);
      if ($(id)) {
        $(id).addEventListener("change", () => {
          renderInteractionLogsTable();
          renderAnalyticsBreakdown();
        });
      }
    });

    if ($("review-log-form")) {
      $("review-log-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const interactionId = $("review-log-id").value;
        const isSynthetic = $("toggle-synthetic-logs") && $("toggle-synthetic-logs").checked;
        try {
          const res = await fetch(resolveApiUrl("/api/logs"), {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${state.staffToken}`,
            },
            body: JSON.stringify({
              interactionId,
              isSynthetic,
              supportPoint: $("review-sp-select").value,
              requestType: $("review-type-select").value,
              ideaCode: $("review-idea-select").value,
              accuracyAndScope: $("review-accuracy-select").value,
              remarks: $("review-remarks-input").value,
              reason: "Researcher verification review",
            }),
          });
          if (res.ok) {
            closeModal("review-dialog");
            await loadResearcherDashboard();
          }
        } catch (_) {}
      });
    }

    if ($("review-delete-btn")) {
      $("review-delete-btn").addEventListener("click", () => {
        const interactionId = $("review-log-id") ? $("review-log-id").value : "";
        if (interactionId) deleteInteractionLog(interactionId);
      });
    }

    if ($("monitoring-form")) {
      $("monitoring-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const fidelityItems = Array.from(document.querySelectorAll(".fidelity-item-sel")).map(
          (sel, i) => ({
            item: FIDELITY_ITEMS[i],
            rating: sel.value,
          })
        );
        try {
          const res = await fetch(resolveApiUrl("/api/researcher/monitoring"), {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${state.staffToken}`,
            },
            body: JSON.stringify({
              sessionNo: $("mon-session-no").value,
              groupCondition: $("mon-group-condition").value,
              studentsPresent: $("mon-students-present").value,
              teacherFacilitator: $("mon-teacher-name").value,
              fidelityItems,
              issuesAndAdjustments: $("mon-issues-notes").value,
            }),
          });
          if (res.ok && $("monitoring-save-status")) {
            $("monitoring-save-status").textContent = "✓ Saved Appendix J observation record.";
          }
        } catch (_) {}
      });
    }

    if ($("export-logs-csv-btn")) {
      $("export-logs-csv-btn").addEventListener("click", handleExportLogsCsv);
    }
    if ($("export-participants-csv-btn")) {
      $("export-participants-csv-btn").addEventListener("click", handleExportParticipantsCsv);
    }
    if ($("export-summary-csv-btn")) {
      $("export-summary-csv-btn").addEventListener("click", handleExportParticipantsCsv);
    }
    if ($("export-excel-workbook-btn")) {
      $("export-excel-workbook-btn").addEventListener("click", handleExportExcelWorkbook);
    }
  }

  function initApp() {
    renderFidelityChecklist();
    bindAllEvents();
    loadPublicConfig();
    renderDataTablesAndGraph();
    showScreen("welcome");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
  } else {
    initApp();
  }
})();
