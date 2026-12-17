/**
 * KRIYA QUEST SCANNER DATABASE (data.js)
 * 
 * Local JSON database containing experiment codes, titles, 
 * instruction manuals, and YouTube videos.
 */

const scannerData = {
  "emotions": {
    title: "Emotions - Face and feelings",
    manualUrl: "",
    buildVideo: "https://youtu.be/F9fpULO4D9U",
    explainerVideo: "",
    extraVideo: ""
  },
  "habits": {
    title: "Nutrition and habits",
    manualUrl: "",
    buildVideo: "https://youtu.be/sK6YA1NRNhQ",
    explainerVideo: "",
    extraVideo: ""
  },
  "internalorgans": {
    title: "Human body and internal organs",
    manualUrl: "",
    buildVideo: "https://youtu.be/HWvUIi_pgE0",
    explainerVideo: "",
    extraVideo: ""
  },
  "maps": {
    title: "Maps and directions",
    manualUrl: "",
    buildVideo: "https://youtu.be/rfpclg3ICsg",
    explainerVideo: "",
    extraVideo: ""
  },
  "skeleton": {
    title: "Skeleton and muscular system",
    manualUrl: "",
    buildVideo: "https://youtu.be/ceSAxID9PLI",
    explainerVideo: "",
    extraVideo: ""
  },
  "nutritiontests": {
    title: "Nutrition and food tests",
    manualUrl: "",
    buildVideo: "https://youtu.be/wQ-lU7neulg",
    explainerVideo: "",
    extraVideo: ""
  },
  "heateffects": {
    title: "Heat and its effects",
    manualUrl: "",
    buildVideo: "https://youtu.be/XoIo05xvvzY",
    explainerVideo: "",
    extraVideo: ""
  },
  "irrigation": {
    title: "Irrigation systems",
    manualUrl: "",
    buildVideo: "https://youtu.be/Ej0TRH9TQVY",
    buildLabel: "Drip Irrigation",
    buildHeader: "💧 Drip Irrigation System",
    buildDesc: "Follow along to assemble the drip irrigation model, observing how water is slowly and directly delivered to plant roots.",
    explainerVideo: "https://youtu.be/U8ch83-6hl0",
    explainerLabel: "Sprinkler Irrigation",
    explainerHeader: "💦 Sprinkler Irrigation System",
    explainerIcon: "build",
    explainerDesc: "Construct a mini sprinkler system to see how water disperses over a field. This hands-on model demonstrates pressure, distribution patterns, and efficient watering techniques — making irrigation science clear and engaging.",
    extraVideo: ""
  },
  "atomicmodel": {
    title: "Atomic model",
    manualUrl: "",
    buildVideo: "https://youtu.be/_bKrxZfcahE",
    explainerVideo: "",
    extraVideo: ""
  },
  "acidsandcompounds": {
    title: "Acids and compounds",
    manualUrl: "",
    buildVideo: "https://youtu.be/ZDp599AQvZI",
    buildLabel: "Acids and Bases",
    buildHeader: "🧪 Acids and Bases",
    explainerVideo: "https://youtu.be/24_Rm9TYz90",
    explainerLabel: "Molecules",
    explainerHeader: "⚛️ Molecules",
    explainerIcon: "build",
    extraVideo: ""
  },
  "microscope": {
    title: "Microscope",
    manualUrl: "",
    buildVideo: "https://youtu.be/q08uPUpdjlA",
    buildLabel: "Build",
    buildHeader: "🛠️ Building a microscope",
    buildDesc: "Follow along with the step-by-step video to build your microscope.",
    explainerVideo: "https://youtu.be/Qu3ilRo3MP8",
    explainerLabel: "KQ Microscope",
    explainerHeader: "🔬 KQ Microscope",
    explainerDesc: "Watch the KQ Microscope video.",
    explainerIcon: "build",
    extraVideo: "https://youtu.be/N7FFR5qoGsQ",
    extraLabel: "How it works",
    extraHeader: "💡 How a microscope works",
    extraDesc: "Watch how a microscope works and the science behind it.",
    extraIcon: "understand",
    lab: "lens",
    labLabel: "Lens Lab",
    labHeader: "🔬 Lens Lab",
    labDesc: "Build a microscope with real lens physics and see how the picture changes."
  },
  "familytree": {
    title: "Family trees",
    manualUrl: "",
    buildVideo: "https://youtu.be/UZLzKtctG8g",
    buildLabel: "Family Tree",
    buildHeader: "🌳 Family Tree",
    explainerVideo: "https://youtu.be/0SEq0FeS5cA",
    explainerLabel: "Helper Hats",
    explainerHeader: "👨‍🚒 Community Helper Hats",
    explainerIcon: "build",
    extraVideo: "https://youtu.be/Bi1tHnIi1KI",
    extraLabel: "Helper Game",
    extraHeader: "❓ Guess the Helper Game",
    extraIcon: "build"
  },
  "naturecells": {
    title: "Electricity: Nature cells",
    manualUrl: "",
    buildVideo: "https://youtu.be/ODoSoVPB2jI",
    explainerVideo: "",
    extraVideo: ""
  },
  "electromagnet": {
    title: "Electromagnet",
    manualUrl: "",
    buildVideo: "https://youtu.be/ODoSoVPB2jI",
    explainerVideo: "",
    extraVideo: ""
  },
  "funmagnets": {
    title: "Fun with magnets",
    manualUrl: "",
    buildVideo: "https://youtu.be/5Tc3EHcgYYs",
    explainerVideo: "",
    extraVideo: ""
  },
  "magicofmagnets": {
    title: "Magic of magnets",
    manualUrl: "",
    // Two temporary videos; replace with proper build/explainer videos later.
    buildVideo: "https://youtu.be/VvHiZh8nRoQ",
    buildLabel: "Zippy V",
    buildHeader: "🛠️ Zippy V",
    explainerVideo: "https://youtu.be/zptl0Cn6dIo",
    explainerLabel: "Zippy VW",
    explainerHeader: "🛠️ Zippy VW",
    explainerDesc: "Follow along with the step-by-step video instructions to assemble your kit components correctly.",
    explainerIcon: "build",
    extraVideo: ""
  },
  "ballooncar": {
    title: "Balloon car",
    manualUrl: "",
    buildVideo: "https://youtu.be/5Tc3EHcgYYs",
    explainerVideo: "",
    extraVideo: ""
  },
  "forcesaroundus": {
    title: "Forces around us",
    manualUrl: "",
    buildVideo: "https://youtu.be/K2W4su8f6Jk",
    explainerVideo: "https://youtu.be/puCTqe4y8uQ",
    explainerLabel: "Vacuum cleaner",
    explainerHeader: "💡 How a vacuum cleaner works",
    explainerDesc: "Watch how a vacuum cleaner works and the forces behind it.",
    extraVideo: ""
  },
  "workandfriction": {
    title: "Work and friction",
    manualUrl: "",
    buildVideo: "https://youtu.be/wuqE_GEC-1Y",
    explainerVideo: "",
    extraVideo: ""
  },
  "lifecycle": {
    title: "Life cycle",
    manualUrl: "",
    buildVideo: "https://youtu.be/gFcLtI1jJKA",
    explainerVideo: "",
    extraVideo: ""
  },
  "heredity": {
    title: "Heredity",
    manualUrl: "",
    buildVideo: "https://youtu.be/aH-Kpt_g4ZA",
    buildLabel: "Heredity",
    buildHeader: "🧬 Heredity",
    explainerVideo: "https://youtu.be/UIJRTYCjZHQ",
    explainerLabel: "Heredity Activity Kit Explanation",
    explainerHeader: "📖 Heredity Activity Kit Explanation",
    explainerIcon: "understand",
    extraVideo: "",
    answers: [
      { father: "M1", mother: "F8", children: ["C14", "C6"] },
      { father: "M2", mother: "F6", children: ["C13", "C5"] },
      { father: "M3", mother: "F4", children: ["C10", "C11"] },
      { father: "M4", mother: "F2", children: ["C9", "C1"] },
      { father: "M5", mother: "F7", children: ["C12", "C4"] },
      { father: "M6", mother: "F5", children: ["C3", "C8"] },
      { father: "M7", mother: "F3", children: ["C2"] },
      { father: "M8", mother: "F1", children: ["C7"] }
    ]
  },
  "motioneffects": {
    title: "Motions and its effects",
    manualUrl: "",
    buildVideo: "https://youtu.be/1SuP9TEjcn0",
    buildDesc: "Linear & circular motion observation. Speed & distance-time graphing.",
    explainerVideo: "",
    extraVideo: "",
    lab: "propeller"
  },
  "indiasymbols": {
    title: "India and its symbols",
    manualUrl: "",
    buildVideo: "https://youtu.be/JgFxbX_58K8",
    explainerVideo: "",
    extraVideo: ""
  },
  "germination": {
    title: "Germination",
    manualUrl: "",
    buildVideo: "https://youtu.be/1GHJ1jEpkvU",
    explainerVideo: "",
    extraVideo: ""
  },
  // This link is printed on the QR code: it shows one button per topic.
  "electriccircuits": {
    title: "Circuits, lens and mirrors",
    manualUrl: "",
    buildVideo: "",
    explainerVideo: "",
    extraVideo: "",
    topics: [
      { label: "Electric circuits", code: "circuits" },
      { label: "Lens and mirrors", code: "lensandmirrors" }
    ]
  },
  "lensandmirrors": {
    title: "Lens and mirrors",
    manualUrl: "",
    buildVideo: "",
    explainerVideo: "",
    extraVideo: "",
    parent: "electriccircuits",
    // Two tabs, 4 chapters each. Same narration in both; only the pictures differ.
    // src = page under /labs/ (self-contained lesson file from the co-founder).
    series: [
      { tab: "Manual based", parts: [
        { name: "Meet your light lab", src: "lensandmirrors/manual/video1.html" },
        { name: "Steering a laser beam", src: "lensandmirrors/manual/video2.html" },
        { name: "The upside-down flame", src: "lensandmirrors/manual/video3.html" },
        { name: "The mirror that makes pictures", src: "lensandmirrors/manual/video4.html" }
      ] },
      { tab: "Explainer", parts: [
        { name: "Meet your light lab", src: "lensandmirrors/digital/video1.html" },
        { name: "Steering a laser beam", src: "lensandmirrors/digital/video2.html" },
        { name: "The upside-down flame", src: "lensandmirrors/digital/video3.html" },
        { name: "The mirror that makes pictures", src: "lensandmirrors/digital/video4.html" }
      ] }
    ]
  },
  "circuits": {
    title: "Electric Circuits & Conductors",
    manualUrl: "",
    buildVideo: "",
    explainerVideo: "",
    extraVideo: "",
    parent: "electriccircuits",
    activities: [
      { name: "Light up home activity", build: "https://youtu.be/PDHwbD1MNz0", explain: "https://youtu.be/Cy5zy3rht2c" },
      { name: "Simple circuit and conductivity", build: "https://youtu.be/yyydrEPebtI", explain: "https://youtu.be/pG3B5QOi0VA" },
      { name: "3-pin toggle switch", build: "https://youtu.be/F9axoqIFAyc", explain: "https://youtu.be/luCwleJxuts" },
      { name: "Ring wire game", build: "https://youtu.be/U6LCTNlogNM", explain: "https://youtu.be/fManTTqydIw" }
    ]
  },
  "ouruniverse": {
    title: "Our universe: Beyond Earth",
    manualUrl: "",
    buildVideo: "https://youtu.be/LnU4s6jmNj0",
    explainerVideo: "",
    extraVideo: ""
  },
  "eclipses": {
    title: "Earth & Celestial Bodies: Eclipses",
    manualUrl: "",
    buildVideo: "https://youtu.be/nAIx-6vxRk0",
    explainerVideo: "",
    extraVideo: ""
  },
  "miniboat": {
    title: "Mini boat",
    manualUrl: "",
    buildVideo: "",
    explainerVideo: "",
    extraVideo: "",
    lab: "miniboat",
    labLabel: "Assembly video",
    labHeader: "🎬 Assembly video",
    labDesc: "Watch the mini boat go together, step by step. Press Play to hear the instructions."
  },
  "transferofenergy": {
    title: "Transfer of energy",
    manualUrl: "",
    buildVideo: "https://youtu.be/nCkCJw7gC5c",
    explainerVideo: "",
    extraVideo: ""
  },
  "resistors": {
    title: "Resistors",
    manualUrl: "",
    buildVideo: "https://youtu.be/ts4lakKlitw",
    explainerVideo: "",
    extraVideo: ""
  },
  // Wonders of light kit: one QR page with a button per topic.
  "wondersoflight": {
    title: "Wonders of light",
    manualUrl: "",
    buildVideo: "",
    explainerVideo: "",
    extraVideo: "",
    topics: [
      { label: "Pinhole camera and Newton disk", code: "pinholeandnewton" },
      { label: "Periscope and kaleidoscope", code: "periscopeandkaleidoscope" }
    ]
  },
  "pinholeandnewton": {
    title: "Pinhole camera and Newton disk",
    manualUrl: "",
    buildVideo: "https://youtu.be/Dze_ZHG9xwc",
    explainerVideo: "",
    extraVideo: "",
    parent: "wondersoflight"
  },
  "periscopeandkaleidoscope": {
    title: "Periscope and kaleidoscope",
    manualUrl: "",
    buildVideo: "https://youtu.be/4ITr-75_ZHA",
    explainerVideo: "",
    extraVideo: "",
    parent: "wondersoflight"
  }
};

// Make the data accessible to app.js
window.scannerDataFallback = scannerData;
