/* ============================================================
   Bayview YMCA — Y Summer Camp STEAM Dashboard — UI logic
   ============================================================ */

(function () {
  const STORAGE_KEY = "steamCampChecks.v2";
  const data = window.CAMP_DATA;
  const VALID_WEEKS = Object.keys(data.weeks);
  const VALID_DAYS  = ["mon", "tue", "wed", "thu", "fri", "pe", "log"];

  // ---- storage helpers ----
  const loadState = () => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
    catch { return {}; }
  };
  const saveState = (s) => localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  let state = loadState();

  // ---- DOM refs ----
  const dayView  = document.getElementById("day-view");
  const tagline  = document.getElementById("hero-tagline");
  const dayTabs  = Array.from(document.querySelectorAll(".day-tab"));
  const weekTabs = Array.from(document.querySelectorAll(".week-btn"));
  const resetBtn = document.getElementById("reset-day");

  // ---- state ----
  let currentWeek = "week1";
  let currentDay  = "mon";

  // ---- helpers ----
  const escapeHTML = (str) =>
    String(str).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));

  const checkKey = (weekId, segId, actIdx, supIdx) =>
    `${weekId}::${segId}::${actIdx}::${supIdx}`;

  // Returns true if a time string is 12:30 PM or later (afternoon)
  const isAfternoonTime = (timeStr) => {
    if (!timeStr) return false;
    const m = timeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
    if (!m) return false;
    let h = parseInt(m[1]), min = parseInt(m[2]), period = m[3].toUpperCase();
    if (period === "PM" && h !== 12) h += 12;
    if (period === "AM" && h === 12) h = 0;
    return h > 12 || (h === 12 && min >= 30);
  };

  // ---- activity renderer ----
  const renderActivity = (weekId, segId, act, actIdx, staffRole = "STEAM Specialist") => {
    const supplies = act.supplies.map((item, i) => {
      const key     = checkKey(weekId, segId, actIdx, i);
      const checked = state[key] ? "checked" : "";
      return `<li><label><input type="checkbox" data-key="${key}" ${checked} /><span>${escapeHTML(item)}</span></label></li>`;
    }).join("");

    const steps   = act.steps.map((s)  => `<li>${escapeHTML(s)}</li>`).join("");
    const scripts = act.script.map((s) => `<li>${escapeHTML(s)}</li>`).join("");
    const challengeHTML = act.challenge
      ? `<div class="section-block challenge">
           <span class="section-label">⭐ Older Camper Challenge (Ages 9–11)</span>
           <p class="challenge-text">${escapeHTML(act.challenge)}</p>
         </div>`
      : "";

    const totalChecks = act.supplies.length;
    const doneChecks  = act.supplies.filter((_, i) => state[checkKey(weekId, segId, actIdx, i)]).length;
    const pct = totalChecks ? Math.round((doneChecks / totalChecks) * 100) : 0;

    return `
      <article class="activity" data-segment="${segId}" data-activity="${actIdx}">
        <header class="act-header">
          <span class="act-badge">${escapeHTML(act.badge)}</span>
          <h3 class="act-title">${escapeHTML(act.title)}</h3>
        </header>
        <div class="section-block hook">
          <span class="section-label">🎣 The Hook</span>
          <p class="hook-text">${escapeHTML(act.hook)}</p>
        </div>
        <div class="section-block steps">
          <span class="section-label">📋 Instructions</span>
          <ol class="step-list">${steps}</ol>
        </div>
        <div class="section-block supplies">
          <span class="section-label">✅ Materials Checklist</span>
          <ul class="check-list">${supplies}</ul>
          <div class="progress-row">
            <span class="progress-label">${doneChecks} / ${totalChecks} packed</span>
            <div class="progress-bar"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
          </div>
        </div>
        <div class="section-block script">
          <span class="section-label">🗣️ ${escapeHTML(staffRole)} Script</span>
          <ul class="script-list">${scripts}</ul>
        </div>
        ${challengeHTML}
      </article>`;
  };

  // ---- Accordion helper ----
  const ACCORDION_ONCLICK = `(function(btn){var e=btn.getAttribute('aria-expanded')==='true';btn.setAttribute('aria-expanded',String(!e));document.getElementById(btn.getAttribute('aria-controls')).hidden=e;btn.querySelector('.seg-caret').textContent=e?'\u25bc':'\u25b2';})(this)`;

  const wrapAccordion = (uid, theme, icon, eyebrow, title, time, bodyHtml) => `
    <section class="segment theme-${theme} seg-accordion">
      <button class="seg-head seg-toggle" aria-expanded="false" aria-controls="${uid}" onclick="${ACCORDION_ONCLICK}">
        <div class="seg-icon" aria-hidden="true">${icon}</div>
        <div class="seg-titles">
          <span class="seg-eyebrow">${escapeHTML(eyebrow)}</span>
          <h2 class="seg-title">${escapeHTML(title)}</h2>
        </div>
        <span class="seg-time">${escapeHTML(time)}</span>
        <span class="seg-caret">&#9660;</span>
      </button>
      <div id="${uid}" class="seg-body" hidden>${bodyHtml}</div>
    </section>`;

  // Library/Park phase blocks
  const TRIP_PHASES_HTML = `
    <div class="trip-phases">
      <div class="trip-phase"><span class="trip-phase-icon">\uD83D\uDE8C</span><div><strong class="trip-phase-label">Travel / Safety</strong><p class="trip-phase-desc">Review buddy system, boundaries, and travel rules before leaving. Count heads before and after transit.</p></div></div>
      <div class="trip-phase"><span class="trip-phase-icon">\uD83C\uDFAF</span><div><strong class="trip-phase-label">Focused Activity</strong><p class="trip-phase-desc">Lead the main planned activity — see activity cards below for full instructions and materials.</p></div></div>
      <div class="trip-phase"><span class="trip-phase-icon">\uD83C\uDF31</span><div><strong class="trip-phase-label">Open Exploration</strong><p class="trip-phase-desc">Campers explore freely within boundaries. Encourage curiosity, questions, and independent discovery.</p></div></div>
      <div class="trip-phase"><span class="trip-phase-icon">\uD83E\uDDF9</span><div><strong class="trip-phase-label">Cleanup / Return</strong><p class="trip-phase-desc">Collect all materials, do a final head count, leave the space better than you found it, and travel back together.</p></div></div>
    </div>`;

  const isLibraryOrPark = (seg) => {
    const eb = (seg.eyebrow || "").toLowerCase();
    return eb.includes("library") || eb.includes("park");
  };

  const renderSegment = (weekId, seg) => {
    const staffRole = isAfternoonTime(seg.time) ? "Enrichment Specialist" : "STEAM Specialist";
    const acts      = seg.activities.map((a, i) => renderActivity(weekId, seg.id, a, i, staffRole)).join("");
    const noticeHTML = seg.notice
      ? `<div class="seg-notice">${escapeHTML(seg.notice)}</div>`
      : "";
    const phasesHTML = isLibraryOrPark(seg) ? TRIP_PHASES_HTML : "";
    const uid = `seg-body-${seg.id}`;
    return `
      <section class="segment theme-${seg.theme} seg-accordion" data-segment-id="${seg.id}">
        <button class="seg-head seg-toggle" aria-expanded="false" aria-controls="${uid}" onclick="${ACCORDION_ONCLICK}">
          <div class="seg-icon" aria-hidden="true">${seg.icon}</div>
          <div class="seg-titles">
            <span class="seg-eyebrow">${escapeHTML(seg.eyebrow)}</span>
            <h2 class="seg-title">${escapeHTML(seg.title)}</h2>
          </div>
          <span class="seg-time">${escapeHTML(seg.time)}</span>
          <span class="seg-caret">&#9660;</span>
        </button>
        <div id="${uid}" class="seg-body" hidden>
          ${noticeHTML}
          ${phasesHTML}
          <div class="activities">${acts}</div>
        </div>
      </section>`;
  };

  // ---- Friday field trip view ----
  const renderFieldTripView = (weekTitle) => {
    return `
      <div class="fieldtrip-view">
        <div class="fieldtrip-card">
          <div class="fieldtrip-icon">🚌</div>
          <h2 class="fieldtrip-title">Friday Field Trip Day!</h2>
          <p class="fieldtrip-sub">${escapeHTML(weekTitle)} · All Aboard!</p>
          <div class="fieldtrip-checklist">
            <h3>📋 Staff Checklist</h3>
            <ul>
              <li>Permission slips collected for every camper</li>
              <li>First-aid kit packed and accessible</li>
              <li>Sunscreen applied before departure</li>
              <li>Water bottles filled (one per camper)</li>
              <li>Buddy pairs assigned and confirmed</li>
              <li>Head count done before boarding</li>
              <li>Emergency contact list with you</li>
              <li>Snacks packed (if applicable)</li>
              <li>Head count done on arrival at destination</li>
              <li>Head count done before returning to bus</li>
            </ul>
          </div>
        </div>
      </div>`;
  };

  // ---- PE Games view ----
  const PE_GAMES = {
    communityBuilders: [
      {
        emoji: "🙌",
        title: "Name + Action Circle",
        ages: "All Ages",
        desc: "Each camper says their name while doing a silly action — the whole group repeats it back!",
        steps: [
          "Stand in a circle.",
          "First person says their name + does a move (jump, spin, clap).",
          "Everyone repeats: 'Hi [Name]!' and copies the move.",
          "Go around the circle until everyone has gone.",
          "Bonus round: try to do them all in a row from memory."
        ],
        tip: "Great first-day icebreaker. Encourage BIG, goofy moves!"
      },
      {
        emoji: "🪢",
        title: "Human Knot",
        ages: "Ages 7–11",
        desc: "Campers grab hands across a circle, then work together to untangle the knot without letting go.",
        steps: [
          "Stand in a circle, shoulder to shoulder.",
          "Reach across and grab two different people's hands (not the person next to you).",
          "Without letting go, work together to untangle the knot.",
          "The goal: one big circle (or two smaller ones — both count!)."
        ],
        tip: "Ages 5–6: Do a simpler version — step over/under a hula hoop while holding hands."
      },
      {
        emoji: "🫧",
        title: "Blob Tag",
        ages: "All Ages",
        desc: "One person is 'It'. When they tag someone, they join hands — the blob grows with every tag!",
        steps: [
          "One camper starts as the blob.",
          "When they tag someone, that person joins, holding hands.",
          "The blob grows and must work together to tag others.",
          "Last person free wins and becomes the new starting blob."
        ],
        tip: "Play in a defined area. The blob must stay connected — if hands break, they freeze for 5 seconds."
      },
      {
        emoji: "🔵",
        title: "Four Corners",
        ages: "All Ages",
        desc: "Campers sneak to one of four labeled corners while the 'caller' counts to 10 with eyes closed.",
        steps: [
          "Label the 4 corners: 1, 2, 3, 4 (use cones or tape).",
          "One camper is the caller — they close their eyes and count to 10.",
          "Everyone quietly moves to a corner.",
          "Caller calls a number — everyone in that corner is out (or does a silly challenge).",
          "Last person standing becomes the caller."
        ],
        tip: "Instead of eliminating campers, give them a fun challenge: 5 jumping jacks, sing a line of a song, etc."
      },
      {
        emoji: "⚡",
        title: "Zip Zap Zop",
        ages: "Ages 6–11",
        desc: "A fast-paced energy and focus game — campers pass 'energy' around the circle with eye contact.",
        steps: [
          "Stand in a circle.",
          "One person points at someone across, says 'ZIP!' — that person points to someone else and says 'ZAP!'",
          "The next person points and says 'ZOP!'",
          "Repeat the pattern. Speed it up each round.",
          "Miss the word or hesitate too long? Do a fun forfeit (wiggle dance, frog jump)."
        ],
        tip: "Start slow. Once kids know the pattern, challenge them to go faster each round."
      },
      {
        emoji: "🗿",
        title: "Wax Museum",
        ages: "All Ages",
        desc: "Campers pose like museum statues — one 'visitor' tries to make them laugh without touching them.",
        steps: [
          "All campers freeze in a silly pose when the Enrichment Specialist says 'Museum opens!'",
          "One camper is the 'visitor' — they walk around making faces, jokes, silly sounds.",
          "If a statue laughs or moves, they join the visitor team.",
          "Last statue wins!"
        ],
        tip: "Great for focus and self-control. Younger kids love this — give big laughers a 'reset' so they can keep playing."
      }
    ],
    peGames: [
      {
        emoji: "🐉",
        title: "Dragon Tail Tag",
        ages: "All Ages",
        desc: "Everyone tucks a flag/ribbon in their waistband — try to grab others' tails while protecting your own!",
        steps: [
          "Each camper tucks a flag or ribbon 'tail' into the back of their waistband.",
          "On 'GO!' — everyone runs to grab tails while protecting their own.",
          "If your tail is grabbed, you're out (or do 5 jumping jacks to re-enter).",
          "Last tail standing wins!"
        ],
        tip: "Use the re-entry rule to keep everyone moving and engaged."
      },
      {
        emoji: "🦈",
        title: "Sharks & Minnows",
        ages: "All Ages",
        desc: "Minnows try to cross the ocean — but the sharks are waiting!",
        steps: [
          "Define the 'ocean' — two end lines across the play space.",
          "1–2 campers are sharks, standing in the middle.",
          "Enrichment Specialist yells 'Fishy fishy, come out and play!'",
          "Minnows run across. Sharks try to tag them.",
          "Tagged minnows become sharks for the next round."
        ],
        tip: "Younger kids: use a walk/jog version. Older kids: add multiple sharks early for more action."
      },
      {
        emoji: "🕺",
        title: "Freeze Dance",
        ages: "All Ages",
        desc: "Dance when the music plays — freeze completely when it stops!",
        steps: [
          "Play music and have campers dance however they want.",
          "Pause the music randomly — everyone FREEZES.",
          "Anyone who moves after the music stops does a silly task (3 spins, 2 hops).",
          "Resume music. Repeat!"
        ],
        tip: "Theme it to the week — STEAM week = robot dances, Sports week = athlete poses."
      },
      {
        emoji: "🤖",
        title: "Simon Says",
        ages: "All Ages",
        desc: "Classic focus and listening game — only do it if Simon says!",
        steps: [
          "One camper or Program Leader is Simon.",
          "'Simon says touch your nose' → everyone does it.",
          "'Touch your nose' (no 'Simon says') → don't do it!",
          "Anyone who moves on a non-Simon command is out (or does a funny move to stay in).",
          "Rotate Simons frequently so everyone leads."
        ],
        tip: "Older kids can be Simon. Makes them think strategically about tricky commands."
      },
      {
        emoji: "🏃",
        title: "Animal Relay Races",
        ages: "All Ages",
        desc: "Teams race across the field moving like different animals!",
        steps: [
          "Divide into 2–3 teams. Set a start and turnaround cone.",
          "Call an animal: frog (hop), crab (walk sideways), bear (crawl), bunny (jump).",
          "First person races to the cone and back, then tags the next.",
          "First team to finish wins the round — best of 5 animals!"
        ],
        tip: "Let kids vote on the next animal. Ages 5–6 go first so they have a head start."
      },
      {
        emoji: "⭕",
        title: "Hula Hoop Pass",
        ages: "All Ages",
        desc: "Teams hold hands and pass a hula hoop down the line without letting go!",
        steps: [
          "Campers stand in a line holding hands. First person has the hoop on their arm.",
          "Without breaking the hand chain, pass the hoop from person to person down the line.",
          "Time each team — race against the clock or another team.",
          "Try it with eyes closed for an extra challenge!"
        ],
        tip: "Great for cooperation. Restart the timer if hands break instead of eliminating."
      },
      {
        emoji: "🎶",
        title: "Cooperative Musical Chairs",
        ages: "All Ages",
        desc: "Just like musical chairs — but nobody gets eliminated! Share the chairs!",
        steps: [
          "Set up chairs (one fewer than number of campers).",
          "Walk around chairs while music plays. When music stops — find a seat.",
          "No one is out — everyone must fit! Share, sit on laps, squeeze in.",
          "Remove another chair each round. Can everyone still fit?"
        ],
        tip: "Builds problem-solving and cooperation. Great for mixed ages — bigger kids help smaller ones."
      },
      {
        emoji: "🔴",
        title: "Red Light Green Light",
        ages: "All Ages",
        desc: "Advance on green, stop on red — first to the finish line wins!",
        steps: [
          "One camper or Program Leader is the traffic light at one end.",
          "'Green light!' — everyone moves toward the light.",
          "'Red light!' — everyone FREEZES.",
          "Anyone caught moving on red goes back to the start.",
          "First to reach the traffic light wins and becomes the new light."
        ],
        tip: "Add 'Yellow Light' = slow-motion walk for extra challenge."
      },
      {
        emoji: "🏐",
        title: "Ball Toss Count",
        ages: "All Ages",
        desc: "How high can the group count without dropping the ball? Teamwork in action!",
        steps: [
          "Stand in a circle. One beach ball in the middle.",
          "Tap the ball up — group counts 1, 2, 3... out loud each tap.",
          "No one may tap it twice in a row.",
          "If the ball hits the ground, restart at 0.",
          "Set a class record and try to beat it!"
        ],
        tip: "Track the class record on a whiteboard. Groups love competing against themselves."
      },
      {
        emoji: "🌊",
        title: "The Floor is Lava",
        ages: "All Ages",
        desc: "Use 'rocks' (paper plates, carpet squares) to cross the lava without touching the floor!",
        steps: [
          "Lay carpet squares or paper plates as stepping stones.",
          "Teams must travel from one side to the other using only the stones.",
          "If you touch the lava (floor), restart from the beginning.",
          "Add challenge: remove one stone per round."
        ],
        tip: "Great problem-solving + teamwork. Older campers can help design the route for younger ones."
      }
    ]
  };

  const renderPeCard = (game) => `
    <div class="pe-card">
      <div class="pe-card-header">
        <div class="pe-card-emoji">${game.emoji}</div>
        <div>
          <div class="pe-card-title">${escapeHTML(game.title)}</div>
          <span class="pe-card-ages">${escapeHTML(game.ages)}</span>
        </div>
      </div>
      <p class="pe-card-desc">${escapeHTML(game.desc)}</p>
      <div class="pe-how-label">HOW TO PLAY</div>
      <ol class="pe-steps">${game.steps.map((s) => `<li>${escapeHTML(s)}</li>`).join("")}</ol>
      ${game.tip ? `<div class="pe-tip">💡 ${escapeHTML(game.tip)}</div>` : ""}
    </div>`;

  const renderPeView = (dayKey = "mon") => {
    const peDays    = ["mon","tue","wed","thu","fri"];
    const safe      = peDays.includes(dayKey) ? dayKey : "mon";
    const dayLabels = { mon: "MON", tue: "TUE", wed: "WED", thu: "THU", fri: "FRI" };
    const dayNames  = { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday" };

    const tabsHtml = peDays.map(d => `
      <button class="pe-day-tab${d === safe ? " pe-day-tab-active" : ""}"
        onclick="document.querySelectorAll('.pe-day-panel').forEach(function(p){p.hidden=true}); document.querySelectorAll('.pe-day-tab').forEach(function(t){t.classList.remove('pe-day-tab-active')}); document.getElementById('pe-dpanel-${d}').hidden=false; this.classList.add('pe-day-tab-active');">
        ${dayLabels[d]}
      </button>`).join("");

    const panelsHtml = peDays.map(d => {
      const plan  = PE_BY_DAY[d];
      const steps = plan.steps.map(s => `<li>${escapeHTML(s)}</li>`).join("");
      return `
        <div id="pe-dpanel-${d}" class="pe-day-panel"${d !== safe ? " hidden" : ""}>
          <div class="pe-curriculum-card">
            <div class="pe-curriculum-card-header">
              <span class="pe-curriculum-emoji">${plan.emoji}</span>
              <div class="pe-curriculum-card-text">
                <span class="pe-curriculum-day">${dayNames[d]}</span>
                <span class="pe-curriculum-title">${escapeHTML(plan.title)}</span>
                <span class="pe-curriculum-desc">${escapeHTML(plan.desc)}</span>
              </div>
            </div>
            <div class="pe-curriculum-steps-label">HOW TO RUN IT</div>
            <ol class="pe-curriculum-steps">${steps}</ol>
          </div>
        </div>`;
    }).join("");

    const builders = PE_GAMES.communityBuilders.map(renderPeCard).join("");
    const games    = PE_GAMES.peGames.map(renderPeCard).join("");
    return `
      <div class="pe-view">
        <div class="pe-curriculum-section">
          <div class="pe-curriculum-section-header">
            <span class="pe-curriculum-section-icon">🏃</span>
            <div>
              <div class="pe-curriculum-section-title">Today's P.E. Curriculum</div>
              <div class="pe-curriculum-section-sub">12:30 – 1:30 PM · Select a day to view the activity plan</div>
            </div>
          </div>
          <div class="pe-day-tabs">${tabsHtml}</div>
          ${panelsHtml}
        </div>
        <div>
          <button class="pe-section-toggle" aria-expanded="false" aria-controls="pe-builders-body" onclick="this.setAttribute('aria-expanded', this.getAttribute('aria-expanded')==='true'?'false':'true'); document.getElementById('pe-builders-body').hidden = this.getAttribute('aria-expanded')!=='true'; this.querySelector('.pe-toggle-arrow').textContent = this.getAttribute('aria-expanded')==='true' ? '▲' : '▼';">
            🤝 Community Builders
            <span class="pe-toggle-arrow">▼</span>
          </button>
          <div id="pe-builders-body" class="pe-section-body" hidden>
            <div class="pe-grid">${builders}</div>
          </div>
        </div>
        <div>
          <button class="pe-section-toggle" aria-expanded="false" aria-controls="pe-games-body" onclick="this.setAttribute('aria-expanded', this.getAttribute('aria-expanded')==='true'?'false':'true'); document.getElementById('pe-games-body').hidden = this.getAttribute('aria-expanded')!=='true'; this.querySelector('.pe-toggle-arrow').textContent = this.getAttribute('aria-expanded')==='true' ? '▲' : '▼';">
            ⚽ P.E. Games for Ages 5–11
            <span class="pe-toggle-arrow">▼</span>
          </button>
          <div id="pe-games-body" class="pe-section-body" hidden>
            <div class="pe-grid">${games}</div>
          </div>
        </div>
      </div>`;
  };

  // ---- Digital Literacy + Math (Group B rotation for Tue/Thu) ----
  const DIGITAL_LITERACY_ACTIVITIES = [
    {
      badge: "💻 Digital Literacy",
      title: "Typing + Keyboard Basics",
      steps: [
        "Open typing program (Typing.com / Dance Mat Typing — free, no login needed).",
        "Younger campers (5–7): home row finger placement, type their name and simple words.",
        "Older campers (8–11): timed typing challenge — how many words per minute?",
        "Record each camper's WPM score on a class chart. Try to beat it next session.",
        "Wrap up: Name 3 things you use a keyboard for in real life."
      ],
      supplies: ["Chromebooks or laptops (1 per camper or 1 per pair)", "Typing.com loaded (free)", "Class WPM tracking chart", "Pencils for recording scores"]
    },
    {
      badge: "🔢 Math Practice",
      title: "Digital Math Games",
      steps: [
        "Open Digital Literacy Games — typing drills on Typing.com or Dance Mat Typing, plus logic puzzles (all free, no login needed).",
        "Younger campers (5–7): home row typing practice, type their name, and play beginner logic/pattern games.",
        "Older campers (8–11): timed typing challenges (how many words per minute?) and multi-step logic puzzles.",
        "STEAM Specialist circulates — asks 'how did you figure that out?' not just 'is it right?'",
        "Last 5 min: each camper shares one strategy they used to solve a hard problem or beat their typing score."
      ],
      supplies: ["Chromebooks or laptops (1 per camper or pair)", "Typing.com or Dance Mat Typing (free, no login)", "Logic puzzle sites: Puzzle Baron, Logic Puzzles for Kids (free)", "Optional: printed logic puzzle backup if no internet"]
    },
    {
      badge: "🎨 Creative Tech",
      title: "Digital Drawing + Storytelling",
      steps: [
        "Open Google Drawings, Canva for Education (free), or Sketchpad.io — no login needed.",
        "Younger campers (5–7): draw a picture of their favorite camp activity using digital tools.",
        "Older campers (8–11): create a simple 3-panel digital comic strip about a STEAM adventure.",
        "Save or screenshot completed work. Print if printer available — add to scrapbook!",
        "Share with the group: what tool was hardest to figure out?"
      ],
      supplies: ["Chromebooks or laptops", "Sketchpad.io or Google Drawings (free, no login)", "Optional: printer for printing digital art"]
    }
  ];

  // ---- Two-group rotation renderer for Tue/Thu ----
  const renderCraftCornerRotation = () => {
    const groupA = CRAFT_CORNER_ACTIVITIES.map((act, i) => {
      const steps = act.steps.map(s => `<li>${escapeHTML(s)}</li>`).join("");
      const supps = act.supplies.map(s => `<li>${escapeHTML(s)}</li>`).join("");
      return `<div class="rotation-activity">
        <span class="rotation-act-badge">${escapeHTML(act.badge)}</span>
        <h4 class="rotation-act-title">${escapeHTML(act.title)}</h4>
        <ol class="rotation-act-steps">${steps}</ol>
        <div class="rotation-supplies-label">📦 Supplies</div>
        <ul class="rotation-supplies-list">${supps}</ul>
      </div>`;
    }).join("");
    const groupB = DIGITAL_LITERACY_ACTIVITIES.map((act) => {
      const steps = act.steps.map(s => `<li>${escapeHTML(s)}</li>`).join("");
      const supps = act.supplies.map(s => `<li>${escapeHTML(s)}</li>`).join("");
      return `<div class="rotation-activity">
        <span class="rotation-act-badge">${escapeHTML(act.badge)}</span>
        <h4 class="rotation-act-title">${escapeHTML(act.title)}</h4>
        <ol class="rotation-act-steps">${steps}</ol>
        <div class="rotation-supplies-label">📦 Supplies</div>
        <ul class="rotation-supplies-list">${supps}</ul>
      </div>`;
    }).join("");
    return `<div class="rotation-wrap">
      <div class="rotation-header">
        <span class="rotation-header-icon">🔄</span>
        <div class="rotation-header-text">
          <span class="rotation-header-title">Craft Corner · 1:30 – 3:30 PM</span>
          <span class="rotation-header-sub">Group 1 &amp; Group 2 switch after 30 min · Each group does BOTH over the week</span>
        </div>
      </div>
      <div class="rotation-cols">
        <div class="rotation-group">
          <div class="rotation-group-header group-a">
            <span class="rotation-group-badge">Group A</span>
            <span class="rotation-group-title">✂️ Craft Corner — Scrapbooking</span>
          </div>
          <div class="rotation-group-body">${groupA}</div>
        </div>
        <div class="rotation-group">
          <div class="rotation-group-header group-b">
            <span class="rotation-group-badge">Group B</span>
            <span class="rotation-group-title">💻 Digital Literacy Games</span>
          </div>
          <div class="rotation-group-body">${groupB}</div>
        </div>
      </div>
    </div>`;
  };

  // ---- Logistics view ----
  const renderLogisticsView = () => `
    <div class="log-view">
      <h2 class="log-section-title">📋 Camp Logistics — Staff Reference</h2>

      <div class="log-section">
        <h3 class="log-section-title">🚫 No Program Days</h3>
        <div class="log-card" style="background:#fff3cd; border-color:#f3c94b;">
          <h4>Closed Dates — No Campers</h4>
          <ul>
            <li><strong>June 19</strong> — Juneteenth (Federal Holiday)</li>
            <li><strong>July 3</strong> — July 4th Holiday Observance</li>
          </ul>
          <p style="margin-top:10px;">Notify families at least 1 week in advance. Update sign-in sheets and attendance records accordingly.</p>
        </div>
      </div>

      <div class="log-section">
        <h3 class="log-section-title">✂️ Tuesday &amp; Thursday — Craft Corner</h3>
        <div class="log-card">
          <div class="log-timing-grid">
            <div class="lth">Time</div><div class="lth">Group A</div><div class="lth">Group B</div>
            <div>1:30–2:30</div>
            <div class="ltd col-a">✂️ Craft Corner<br><small>Scrapbooks / Scavenger Hunt</small></div>
            <div class="ltd col-b">💻 Digital Literacy Games<br><small>Typing / Logic Puzzles / Creative Tech</small></div>
            <div>2:30–2:45</div>
            <div colspan="2" style="grid-column:span 2; background:#f5f5f5; border-radius:8px; padding:6px 10px;">🔄 Bathroom Break + Switch Groups</div>
            <div>2:45–3:45</div>
            <div class="ltd col-a">💻 Digital Literacy Games</div>
            <div class="ltd col-b">✂️ Craft Corner</div>
          </div>
        </div>
        <div class="log-card">
          <h4>Group Assignment Tips</h4>
          <ul>
            <li>Split campers by age or alphabetically — keep groups consistent week to week.</li>
            <li>Group A ≈ 8–12 campers; Group B ≈ 8–12 campers (adjust to total enrollment).</li>
            <li>Older campers (9–11) can be peer mentors for the Digital Literacy group.</li>
            <li>Post group assignments on a visible board each morning so campers know their group.</li>
          </ul>
        </div>
      </div>

      <div class="log-section">
        <h3 class="log-section-title">💻 Digital Literacy Station Setup</h3>
        <div class="log-card">
          <span class="log-tag tag-b">Group B Station</span>
          <h4>Before Campers Arrive</h4>
          <ol>
            <li>Charge all Chromebooks/laptops the night before. Aim for 100% charge.</li>
            <li>Open tabs: <strong>Typing.com</strong> (or Dance Mat Typing) + <strong>Digital Literacy Games</strong> — logic puzzles for all ages (free, no login required).</li>
            <li>Set up class WPM tracking chart on whiteboard or printed sheet.</li>
            <li>Ensure Wi-Fi is working — have offline worksheet backup printed just in case.</li>
          </ol>
        </div>
        <div class="log-card">
          <span class="log-tag tag-b">Screen Time Guidelines</span>
          <h4>Tech Use Rules for Campers</h4>
          <ul>
            <li>Hands on the keyboard only — no food, drinks near devices.</li>
            <li>Stay on assigned tabs only. No YouTube, games, or social media.</li>
            <li>Raise hand if you need help — no calling out.</li>
            <li>Log off completely before returning device to cart.</li>
          </ul>
        </div>
      </div>

      <div class="log-section">
        <h3 class="log-section-title">✂️ Craft Corner Station Setup</h3>
        <div class="log-card">
          <span class="log-tag tag-a">Group A Station</span>
          <h4>Materials to Set Out Daily</h4>
          <ul>
            <li>Pre-cut scrapbook pages (2 per camper) — cardstock or construction paper</li>
            <li>Stickers, stamps, washi tape, magazines for cut-outs</li>
            <li>Markers, colored pencils, glue sticks, safety scissors</li>
            <li>Each camper's personal scrapbook folder (stored in cubbies)</li>
          </ul>
        </div>
      </div>

      <div class="log-section">
        <h3 class="log-section-title">👥 Staff Roles During Rotation</h3>
        <div class="log-card">
          <ul>
            <li><strong>STEAM Specialist</strong> — Rotates between both stations, leads instruction, checks in on all campers.</li>
            <li><strong>Enrichment Specialist</strong> — Leads Craft Corner station full-time during rotation block.</li>
            <li><strong>Program Leader</strong> — Monitors Digital Literacy station, enforces tech rules, assists with Digital Literacy Games navigation.</li>
          </ul>
        </div>
      </div>

      <div class="log-section">
        <h3 class="log-section-title">🕐 Daily Timing Quick Reference</h3>
        <div class="log-card">
          <ul style="list-style:none; padding:0;">
            <li>☀️ <strong>8:00 AM</strong> — Drop-off / Free play begins</li>
            <li>🎯 <strong>9:00 AM</strong> — Morning Enrichment</li>
            <li>🔬 <strong>9:45 AM</strong> — STEAM PBL: Whatchamacallit Project Week (Wk 1) · STEAM Design Challenge (Wks 2–4) — led by STEAM Specialist</li>
            <li>🍎 <strong>10:30 AM</strong> — Snack + Bathroom Break</li>
            <li>🧠 <strong>10:45 AM</strong> — Idea Lab STEAM Activity</li>
            <li>🥪 <strong>11:50 AM</strong> — Lunch</li>
            <li>🤝 <strong>12:30 PM</strong> — Community Builder + PE</li>
            <li>🚌 <strong>1:30 PM</strong> — Library (Mon) · Craft Corner (Tue/Thu) · Park (Wed) · Field Trip (Fri)</li>
            <li>✂️ <strong>2:30 PM</strong> — Station Swap (Tue/Thu)</li>
            <li>⭕ <strong>3:45 PM</strong> — Closing Circle</li>
            <li>🎒 <strong>4:00 PM</strong> — Free Play / Pick Up begins</li>
            <li>🏠 <strong>5:30 PM</strong> — Facility closed</li>
          </ul>
        </div>
      </div>

      <div class="log-section">
        <h3 class="log-section-title">🛒 Master Materials Shopping List</h3>
        <p style="font-family:'Fredoka',sans-serif;font-size:15px;color:rgba(20,17,15,0.65);margin:-4px 0 14px;">Everything needed across all 4 weeks. Buy once before camp starts — quantities based on ~20 campers.</p>

        <div class="log-card">
          <span class="log-tag tag-both">✏️ Paper &amp; Drawing Supplies</span>
          <ul>
            <li>Blank white copy/printer paper — 2 reams (500 sheets each)</li>
            <li>Construction paper — 2 packs assorted colors</li>
            <li>Cardstock — 1 pack (50 sheets) for scrapbook pages</li>
            <li>Graph paper — 1 pack (for measurement + data activities)</li>
            <li>Index cards (4×6) — 3 packs of 100</li>
            <li>Pencils — 2 boxes (pre-sharpen before each week)</li>
            <li>Colored pencils — 20 individual sets OR 3 class sets</li>
            <li>Markers (washable) — 3 sets of 10-packs</li>
            <li>Watercolor paint sets — 20 individual trays (Color Science Studio)</li>
            <li>Paintbrushes — 1 pack of 20</li>
          </ul>
        </div>

        <div class="log-card">
          <span class="log-tag tag-both">🏗️ Building &amp; Engineering Materials</span>
          <ul>
            <li>Masking tape — 4 rolls (used heavily every week)</li>
            <li>Scotch/clear tape — 2 rolls</li>
            <li>Straws (paper or plastic) — 2 boxes of 100</li>
            <li>Pipe cleaners — 2 packs of 100 assorted colors</li>
            <li>Popsicle / craft sticks — 1 bag of 150</li>
            <li>Small binder clips — 1 box of 50</li>
            <li>Rubber bands (assorted) — 1 bag</li>
            <li>Foam sheets / foam pieces — 2 packs</li>
            <li>Cardboard scraps — collect from boxes ahead of camp (free)</li>
            <li>Recyclables (egg cartons, toilet paper rolls, cups) — collect ahead of time (free)</li>
            <li>Toothpicks — 1 box (bridge/tower building)</li>
            <li>Mini marshmallows — 2 bags (bridge/tower building)</li>
          </ul>
        </div>

        <div class="log-card">
          <span class="log-tag tag-both">🔬 Science Supplies</span>
          <ul>
            <li>Food coloring (red, blue, yellow) — 2 sets</li>
            <li>Small plastic cups — 1 pack of 100</li>
            <li>Plastic palette trays (for color mixing) — 10</li>
            <li>Baking soda — 1 large box</li>
            <li>White vinegar — 1 gallon jug</li>
            <li>Cornstarch — 1 box (oobleck)</li>
            <li>Dish soap — 1 small bottle</li>
            <li>Ziplock bags (sandwich size) — 1 box of 50</li>
            <li>Magnifying glasses — 5–10 (shared)</li>
            <li>Measuring tape — 2</li>
            <li>Rulers — 10</li>
            <li>Clipboards — 10 (shared for data collection)</li>
          </ul>
        </div>

        <div class="log-card">
          <span class="log-tag tag-a">✂️ Craft Corner — Scrapbook Supplies</span>
          <ul>
            <li>Scrapbook folders / portfolios — 1 per camper (20–25) for storing pages</li>
            <li>Sticker sheets (assorted) — 5–10 packs</li>
            <li>Washi tape (assorted patterns) — 5–8 rolls</li>
            <li>Rubber stamps + stamp pads — 3–5 sets (optional)</li>
            <li>Old magazines for cut-outs — 10–15 (ask families to donate)</li>
            <li>Glue sticks — 20</li>
            <li>Safety scissors — 20</li>
          </ul>
        </div>

        <div class="log-card">
          <span class="log-tag tag-both">🍳 Kitchen / Food Science (Week 4)</span>
          <ul>
            <li>Baking soda — extra box (volcano / reaction demos)</li>
            <li>Lemons — 1 bag (lemon battery activity)</li>
            <li>Gallon freezer bags — 1 box (no-bake cooking)</li>
            <li>Plastic spoons — 1 pack of 50</li>
            <li>Paper bowls — 1 pack of 50</li>
            <li>Salt + sugar (small containers)</li>
            <li>Food coloring — extra set for food science</li>
            <li><em>Note: confirm any food allergies with families before Week 4</em></li>
          </ul>
        </div>

        <div class="log-card">
          <span class="log-tag tag-both">💡 Whatchamacallit Showcase (Week 1)</span>
          <ul>
            <li>Design paper — 3 sheets per camper for sketching (Mon–Tue)</li>
            <li>Build materials kit per table: index cards, masking tape, straws, pipe cleaners, binder clips, rubber bands, foam/cardboard scraps</li>
            <li>Optional: participation certificates to celebrate every camper's project</li>
          </ul>
        </div>

        <div class="log-card">
          <span class="log-tag tag-both">🖨️ Print Before Camp Starts</span>
          <ul>
            <li>Whatchamacallit Invention Contest rules sheet — 1 per camper</li>
            <li>Award certificates (3 categories + participation) — print and fill names Friday of Week 1</li>
            <li>Camper WPM tracking chart (Digital Literacy) — 1 large class chart per week</li>
            <li>Offline math worksheet backup — print 25 copies before Weeks 2–4</li>
            <li>Group assignment list (A/B rotation) — post visibly each Tue/Thu</li>
            <li>Field trip permission slips — 1 per camper (collect Week 1)</li>
          </ul>
        </div>
      </div>
    </div>`;

  // ---- Enrichment Specialist static segments ----
  // Monday — kids just came from Portola Library → Reading & STEAM enrichment
  const ENRICHMENT_MON = {
    icon: "📚",
    eyebrow: "Enrichment Specialist · Portola Library Day",
    title: "Reading & STEAM — Library Enrichment",
    time: "2:30 – 3:45 PM",
    theme: "orange",
    activities: [
      {
        badge: "📖 Story + STEAM",
        title: "Book → Build Challenge",
        hook: "We just read about it — now let's BUILD it! Pick one idea from the book and create a mini model or drawing.",
        steps: [
          "STEAM Specialist reads aloud a short picture book with a STEAM connection (engineering, nature, cooking, invention).",
          "Campers discuss: What did the character need to solve? What would YOU build?",
          "Each camper sketches or builds a quick model using recycled materials, blocks, or paper.",
          "Gallery walk — campers explain their creation in one sentence."
        ],
        supplies: ["Picture book (STEAM theme)", "Recycled materials / blocks", "Paper + pencils", "Sticky notes for labels"],
        script: [
          "\"Before we read, I want you to be INVENTORS. Every time the character has a problem, think: how would YOU solve it?\"",
          "\"Sketch first — your brain works better when your hand is moving.\"",
          "\"There's no wrong build — tell me WHY you made it that way.\""
        ],
        challenge: "Write a one-sentence 'inventor's note' explaining your design choice. What problem does it solve?"
      },
      {
        badge: "🔬 Read & Respond",
        title: "STEAM Reading Stations",
        hook: "Three stations, three ways to connect reading to STEAM. Rotate every 15 minutes!",
        steps: [
          "Station 1 — READ IT: Campers read a nonfiction STEAM book or article (leveled by age).",
          "Station 2 — MAKE IT: Build or draw a response to what you read (diagram, model, comic strip).",
          "Station 3 — TALK IT: Partner share — one thing you learned, one question you still have.",
          "Rotate every 15 min. STEAM Specialist facilitates and asks probing questions."
        ],
        supplies: ["Leveled nonfiction books (3–4 titles)", "Drawing paper + markers", "Crayons + pencils", "Discussion prompt cards"],
        script: [
          "\"Station 1 is quiet read time — really absorb what you're reading.\"",
          "\"Station 2 — your job is to SHOW me what you learned, not just tell me.\"",
          "\"Station 3 — your partner learned something different than you. Find out what!\""
        ],
        challenge: "Ages 9–11: Write a headline and two facts as if you're a news reporter covering the STEAM topic."
      },
      {
        badge: "✍️ Author's Workshop",
        title: "Write Your Own STEAM Mini-Book",
        hook: "Every scientist, engineer, and inventor had to explain their ideas to others. Today YOU are the author!",
        steps: [
          "Fold two sheets of paper to make a 4-page mini-book.",
          "Page 1 — Cover: title + author name + illustration.",
          "Page 2 — The Problem: draw or write a problem that STEAM could solve.",
          "Page 3 — My Solution: explain your invention or idea with words AND a labeled diagram.",
          "Page 4 — Back cover: one fun fact about your topic.",
          "Share with a partner. Pair up to read each other's books aloud."
        ],
        supplies: ["White paper (2 per camper)", "Pencils + colored pencils", "Markers", "Stapler (STEAM Specialist use)"],
        script: [
          "\"A real book has a beginning, middle, and end. Your STEAM book needs a PROBLEM and a SOLUTION.\"",
          "\"Label your diagram — scientists always label their drawings.\"",
          "\"Read your book to me like you're proud of it. Because you should be!\""
        ],
        challenge: "Add a 'Did You Know?' facts page using something you found in a library book today."
      }
    ]
  };

  // Wednesday — kids just came from Palega Park → Outdoor Field Games enrichment
  const ENRICHMENT_WED = {
    icon: "🌳",
    eyebrow: "Enrichment Specialist · Palega Park Day",
    title: "Outdoor Field Games — Park Enrichment",
    time: "2:30 – 3:45 PM",
    theme: "green",
    activities: [
      {
        badge: "🏃 Field Science",
        title: "Nature Scavenger Hunt + Science Race",
        hook: "Scientists explore the world around them. Today we're scientists AND athletes — observe, collect, and RACE!",
        steps: [
          "Each camper (or pair) gets a scavenger hunt card with 10 items to find outside.",
          "Items are science-focused: something rough, something that rolls, something alive, something that casts a shadow.",
          "First pair to find all 10 AND describe one science observation wins a point.",
          "Share finds as a group — what patterns do we notice?"
        ],
        supplies: ["Printed scavenger hunt cards (1 per pair)", "Small collection bags", "Pencils", "Cones for boundaries"],
        script: [
          "\"You're not just looking — you're OBSERVING. What do you NOTICE about it?\"",
          "\"A scientist asks: why does this look this way? You have 30 seconds to answer that before you move on.\"",
          "\"Every item you find is data. Scientists collect data before drawing conclusions.\""
        ],
        challenge: "Ages 9–11: Sketch and label 3 items you found. Include one question a scientist would ask about each."
      },
      {
        badge: "⚽ Sports Science",
        title: "Physics Through Outdoor Sports",
        hook: "Every throw, kick, and jump is PHYSICS in action. Let's prove it!",
        steps: [
          "Station 1 — Kick Physics: Kick a ball from different distances. Does distance change force needed?",
          "Station 2 — Throw Science: Throw a ball underhand vs. overhand. Which goes further? Why?",
          "Station 3 — Jump Math: Campers measure their standing broad jump with tape on the ground. Record results.",
          "Debrief: What forces did we see? (gravity, friction, air resistance)."
        ],
        supplies: ["Soccer ball / foam ball", "Measuring tape", "Chalk or tape for marking", "Clipboard + tally sheet", "Cones"],
        script: [
          "\"Before you kick — predict: will a big kick or small kick send it further?\"",
          "\"Scientists test one thing at a time. Only change the ANGLE, not the strength, for station 2.\"",
          "\"Your jump distance is real data. What could make it go farther tomorrow?\""
        ],
        challenge: "Record your results in a 3-row data table. Write one conclusion sentence based on your data."
      },
      {
        badge: "🤝 Team Outdoor Challenge",
        title: "Cooperative Field Obstacle Course",
        hook: "Can your team work together to complete the course? Every obstacle needs STRATEGY, not just speed!",
        steps: [
          "Set up a 5-station outdoor obstacle course using cones, hula hoops, and pool noodles.",
          "Teams plan their strategy before starting — 2 minutes of planning time.",
          "Each team runs the course together — no one finishes until everyone does.",
          "After each attempt, teams debrief: what worked? What would you change?",
          "Run 2–3 rounds. Teams try to beat their own best time."
        ],
        supplies: ["Cones (8+)", "Hula hoops (4)", "Pool noodles (4)", "Stopwatch", "Clipboards + pencils for planning"],
        script: [
          "\"Two minutes to plan. Assign everyone a role — nobody is just waiting.\"",
          "\"Your team's score only counts if EVERYONE crosses the finish. Support each other.\"",
          "\"After round 1 — what did you learn? How will you change your strategy for round 2?\""
        ],
        challenge: "Ages 9–11: Be the team 'coach' — draw a diagram of your strategy and present it to your team before round 2."
      }
    ]
  };

  // ---- Park Day outdoor games — week-specific (Wednesday afternoon left column) ----
  const PARK_BY_WEEK = {
    week1: {
      badge: "🔬", title: "Nature Scavenger Hunt + Science Race",
      subtitle: "Find science items, observe, and race as a team!",
      steps: [
        "Each pair gets a scavenger hunt card with 10 items to find: something rough, something that rolls, something alive, something that casts a shadow.",
        "Teams fan out — first pair to find all 10 AND describe one science observation wins a point.",
        "Reconvene and share finds as a group: what patterns do we notice?",
        "Older campers (9–11): sketch and label 3 items with one scientist question about each."
      ],
      supplies: ["Printed scavenger hunt cards (1 per pair)", "Small collection bags", "Pencils", "Cones for boundaries"]
    },
    week2: {
      badge: "🎨", title: "Sidewalk Chalk Art Challenge",
      subtitle: "Transform the blacktop into a giant open-air gallery!",
      steps: [
        "Divide into teams of 2–3 and assign each a theme: animals, outer space, food, or camp life.",
        "Each team has a 6-foot blacktop section — fill every inch with color and creativity!",
        "Add a title and artist name to your mural — counselor photographs each piece.",
        "Gallery walk: everyone strolls the row and gives a 'wow word' compliment to each team's work."
      ],
      supplies: ["Sidewalk chalk (assorted colors, 2–3 boxes)", "Damp sponges for corrections", "Water bucket", "Phone/tablet to photograph art"]
    },
    week3: {
      badge: "🤝", title: "Team Outdoor Obstacle Course",
      subtitle: "Work together to beat your own best time every round!",
      steps: [
        "Set up 5 stations: jump a low rope, zigzag cones, hula hoop spin (10 rotations), crawl under a noodle arch, tag the finish cone.",
        "Teams get 2 minutes to plan strategy — assign roles, no one waits idly.",
        "Each team runs together: no one's time stops until EVERYONE crosses the finish.",
        "Run 2–3 rounds — after each, debrief: what worked? What would you change?"
      ],
      supplies: ["Cones (8+)", "Hula hoops (4)", "Pool noodles (4)", "Jump rope", "Stopwatch"]
    },
    week4: {
      badge: "⚽", title: "Sports Science Stations",
      subtitle: "Prove that every throw, kick, and jump is physics in action!",
      steps: [
        "Station 1 — Kick Physics: kick a ball from 3 distances. Does distance change the force needed?",
        "Station 2 — Throw Science: underhand vs. overhand — which travels farther? Why?",
        "Station 3 — Jump Math: measure standing broad jump with chalk marks. Record each camper's result.",
        "Debrief: name the forces you felt — gravity, friction, air resistance. What would change your result tomorrow?"
      ],
      supplies: ["Soccer ball / foam ball", "Measuring tape", "Chalk or tape for marking", "Clipboard + tally sheet", "Cones"]
    }
  };

  // ---- Free-play laptop games (Wednesday afternoon right column) ----
  const FREE_PLAY_GAMES = [
    { emoji: "🏎️", title: "Chrome Dino / Paper Toss", desc: "Classic browser mini-games — race the dino or toss paper into the virtual bin.", link: "Built into Chrome (spacebar on the no-internet page)" },
    { emoji: "🎯", title: "Typing.com Practice", desc: "Race through beginner typing lessons and aim for a new personal best WPM score!", link: "typing.com" },
    { emoji: "🧩", title: "Jigsaw Planet", desc: "Pick any puzzle size and topic — the more pieces, the bigger the bragging rights.", link: "jigsawplanet.com" },
    { emoji: "🎨", title: "Sketchpad / AutoDraw", desc: "Draw freehand, or let AutoDraw guess your sketch — compare with a neighbor!", link: "sketch.io or autodraw.com" }
  ];

  // ---- Monday Afternoon Enrichment: Library Day timetables (per week) ----
  const LIBRARY_LOGISTICS = {
    week1: {
      title: "Book Design Upgrade",
      description: "Y CAMP littles travel to Portola Library to pick a book and engage their imagination + design thinking.",
      schedule: [
        {
          time: "1:30\u20131:40", activity: "Travel to Library", type: "travel",
          details: ["Material Prep: Make an example display for how you read a book and then change the story / character using materials given."],
          script: ["\u201cToday you\u2019re going to pick your OWN story\u2026 but you\u2019re not just reading \u2014 you\u2019re thinking about how the story is told and how you\u2019d change the story / character!\u201d"]
        },
        {
          time: "1:40\u20132:05", activity: "Book Hunt \u2014 Choice Time", type: "activity",
          details: ["Kids pick a book with a character they like", "No sitting and reading the whole book", "Flip, scan, look at pictures", "Pick FAST (15 min max)"],
          script: ["\u201cWho is your character?\u201d", "\u201cDo they have a problem?\u201d", "\u201cCould they be better?\u201d"]
        },
        {
          time: "2:05\u20132:15", activity: "Travel Back + Reset", type: "travel",
          details: [],
          script: ["\u201cHold your idea in your brain\u2026 we\u2019re about to upgrade it!\u201d"]
        },
        {
          time: "2:15\u20132:30", activity: "Intro: Engineer\u2019s Mindset", type: "intro",
          details: ["Engineers and inventors don\u2019t just accept things the way they are\u2026 they make them BETTER.", "Examples \u2014 Act it out: \u201cWhat if your character could fly?\u201d \u201cWhat if they had robot arms?\u201d \u201cWhat if their tool never broke?\u201d"],
          script: []
        },
        {
          time: "2:30\u20133:00", activity: "Design Your Upgrade", type: "design",
          details: ["Campers draw AND act out their \u201cDesign Upgrade\u201d", "\u201cTake your character and make them STRONGER, SMARTER, or FASTER.\u201d"],
          script: ["\u201cWhat did you add?\u201d", "\u201cHow does it help them?\u201d"],
          leaderNote: "Push thinking, not perfection. Encourage campers to think differently from one another."
        },
        {
          time: "3:00\u20133:25", activity: "Build / Create \u2014 Hands-On", type: "build",
          details: ["Paper + markers + cardboard \u2192 quick design expression"],
          script: [],
          leaderNote: "Keep it light! Not full builds \u2014 quick creative expression.",
          materials: ["Paper", "Markers", "Cardboard pieces"]
        },
        {
          time: "3:25\u20133:40", activity: "Share Out", type: "share",
          details: ["\u201cThis is ______ BEFORE\u2026\u201d", "\u201cThis is ______ AFTER\u2026\u201d"],
          script: ["Encourage acting + energy from each presenter"]
        }
      ]
    },
    week2: null,
    week3: null,
    week4: null
  };

  const renderLibraryTimetable = (weekKey) => {
    const log = LIBRARY_LOGISTICS[weekKey];
    if (!log) return `<div class="seg-notice">Week-specific library logistics coming soon. Use the general schedule above as a guide.</div>`;
    const typeEmoji = { travel: "&#128652;", activity: "&#128218;", intro: "&#128161;", design: "&#9999;&#65039;", build: "&#128736;&#65039;", share: "&#127908;" };
    const typeLabel = { travel: "Travel", activity: "Activity", intro: "Intro", design: "Design", build: "Build", share: "Share Out" };
    const rows = log.schedule.map(row => {
      const emoji = typeEmoji[row.type] || "&#128197;";
      const detailsHtml = row.details.length
        ? `<ul class="lib-row-details">${row.details.map(d => `<li>${escapeHTML(d)}</li>`).join("")}</ul>` : "";
      const scriptHtml = row.script && row.script.length
        ? `<div class="lib-row-script"><span class="lib-script-label">&#128483;&#65039; Say:</span><ul>${row.script.map(s => `<li>${escapeHTML(s)}</li>`).join("")}</ul></div>` : "";
      const noteHtml = row.leaderNote
        ? `<div class="lib-row-note"><strong>&#128161; Leader Note:</strong> ${escapeHTML(row.leaderNote)}</div>` : "";
      const materialsHtml = row.materials && row.materials.length
        ? `<div class="lib-row-materials"><strong>&#128230; Materials:</strong> ${row.materials.map(m => escapeHTML(m)).join(" &middot; ")}</div>` : "";
      return `
        <div class="lib-row lib-row-${row.type}">
          <div class="lib-row-time">${escapeHTML(row.time)}</div>
          <div class="lib-row-content">
            <div class="lib-row-header">
              <span class="lib-row-emoji">${emoji}</span>
              <span class="lib-row-activity">${escapeHTML(row.activity)}</span>
              <span class="lib-row-type-badge">${typeLabel[row.type] || row.type}</span>
            </div>
            ${detailsHtml}${scriptHtml}${noteHtml}${materialsHtml}
          </div>
        </div>`;
    }).join("");
    return `
      <div class="lib-description">${escapeHTML(log.description)}</div>
      <div class="lib-timetable">${rows}</div>`;
  };

  // Tuesday & Thursday — Group 2 stays at camp for Craft Corner rotation
  const CRAFT_CORNER_ACTIVITIES = [
    {
      badge: "📔 Scrapbook Studio",
      title: "Camp Memory Scrapbook",
      hook: "Every great camp needs a great memory book! You're the artist AND the storyteller — make a page that's totally YOU.",
      steps: [
        "Each camper gets 1–2 pre-cut scrapbook pages (cardstock or construction paper).",
        "Choose a theme: Today's highlight / My favorite activity / Something I learned / A friend I made.",
        "Decorate using stickers, stamps, drawings, cut-outs from magazines, and handwriting.",
        "Write at least one sentence (or a caption) explaining your page.",
        "Optional: trade pages with a friend to write a short compliment on the back."
      ],
      supplies: ["Cardstock or construction paper (pre-cut)", "Stickers, stamps, washi tape", "Magazines for cut-outs", "Markers + colored pencils", "Glue sticks", "Safety scissors"],
      script: [
        "\"This page is YOUR story — there's no right or wrong way to tell it.\"",
        "\"Use colors that match the FEELING of your memory, not just what it looked like.\"",
        "\"If you write a compliment on someone's page, make it specific — not just 'cool' but WHY it's cool.\""
      ],
      challenge: "Ages 9–11: Add a timeline or map element to your page — where were you, what time was it, and what happened step by step?"
    },
    {
      badge: "🔍 STEAM Scavenger Hunt",
      title: "Indoor STEAM Scavenger Hunt",
      hook: "STEAM is hiding EVERYWHERE around you — in shapes, materials, patterns, and tools. Find it!",
      steps: [
        "Each camper or pair gets a laminated STEAM Scavenger Hunt card with 12 items to find in the room.",
        "Examples: something that conducts heat / something that reflects light / something symmetrical / a right angle / something that absorbs water.",
        "Campers write or draw where they found each item and explain WHY it fits.",
        "First group done shares their answers — the group votes on the most creative find.",
        "Bonus round: can you find something that fits TWO categories?"
      ],
      supplies: ["Laminated STEAM scavenger hunt cards (1 per pair)", "Pencils", "Clipboards", "Optional: magnifying glasses"],
      script: [
        "\"Don't just find it — EXPLAIN it. Why does that object fit the clue?\"",
        "\"A scientist doesn't rush — look carefully before you move to the next clue.\"",
        "\"Bonus round: can the same object fit two clues? That's critical thinking!\""
      ],
      challenge: "Create your own STEAM scavenger hunt clue for someone else to solve. Write the clue, the answer, and why it's a STEAM connection."
    },
    {
      badge: "🔢 Math Games + Puzzles",
      title: "STEAM Math Stations",
      hook: "Math isn't just worksheets — it's puzzles, games, patterns, and MAGIC TRICKS. Let's play!",
      steps: [
        "Station 1 — Pattern Play: Use pattern blocks or colored tiles to extend and create patterns. Challenge: find a pattern that repeats every 4 steps.",
        "Station 2 — Math Card Games: Play 'War' with addition (flip 2 cards, add them, highest sum wins) OR 'Multiplication Snap' for older campers.",
        "Station 3 — Tangram Puzzles: Use tangram pieces to build animals, people, or the challenge shape of the day.",
        "Station 4 — Logic Puzzles: Solve a printed grid logic puzzle (who ate which lunch? which camper has which pet?).",
        "Rotate every 12–15 minutes. Enrichment Specialist keeps time and floats between stations."
      ],
      supplies: ["Pattern blocks or colored tiles", "Deck of cards (1 per 2 campers)", "Tangram sets (1 per camper)", "Printed logic puzzle sheets", "Pencils"],
      script: [
        "\"Math games are about THINKING, not speed. A slow careful answer beats a fast wrong one.\"",
        "\"When you're stuck on the tangram, try ROTATING the piece — your brain sees new shapes when pieces move.\"",
        "\"At the card station: predict who will win before you flip. That's mathematical intuition!\""
      ],
      challenge: "Ages 9–11: At the pattern station, create your own 'pattern rule' and challenge a partner to extend it 6 more steps. Can they figure out your rule?"
    }
  ];

  const ENRICHMENT_TUE = {
    icon: "✂️",
    eyebrow: "Craft Corner · Group 2 Rotation",
    title: "Scrapbooks · Scavenger Hunt · Math",
    time: "2:45 – 3:45 PM",
    theme: "lavender",
    activities: CRAFT_CORNER_ACTIVITIES
  };

  const ENRICHMENT_THU = {
    icon: "✂️",
    eyebrow: "Craft Corner · Group 2 Rotation",
    title: "Scrapbooks · Scavenger Hunt · Math",
    time: "2:45 – 3:45 PM",
    theme: "lavender",
    activities: CRAFT_CORNER_ACTIVITIES
  };

  // ---- Week + Day specific Craft Corner data (4 weeks × Tue/Thu) ----
  const CRAFT_BY_WEEK_DAY = {
    week1: {
      tue: {
        badge: "📿", title: "DIY Friendship Bracelets", subtitle: "Use beads, string, and charms",
        journalConnection: "Week 1 Tuesday — My Camp Friends",
        purpose: "Campers create friendship bracelets while reflecting on the new friendships they've made in their first week of camp.",
        steps: [
          "Cut two strands of string about 12 inches long and tie a knot at the top.",
          "Pick your bead colors — try using your friend's favorite colors!",
          "Thread beads onto one strand, then cross the second strand through each bead.",
          "Tie off the end, trim any extra string, and exchange with a friend!"
        ],
        supplies: ["Colorful string / elastic cord", "Assorted beads", "Charms", "Scissors", "Tape (to anchor)"]
      },
      thu: {
        badge: "🫙", title: "Decorate a Memory Jar", subtitle: "Add drawings, stickers, and words",
        journalConnection: "Week 1 Thursday — My Favorite Memory So Far",
        purpose: "Campers create a personal keepsake while capturing and reflecting on their favorite moments from their first week at camp.",
        steps: [
          "Write your name and the summer date on a label and stick it on your jar.",
          "Draw tiny pictures of your favorite camp moments on small paper strips.",
          "Roll each strip up and drop it inside the jar — memories saved!",
          "Decorate the outside with stickers, washi tape, and colorful markers."
        ],
        supplies: ["Clear jar (small)", "Paper strips", "Stickers & washi tape", "Markers", "Glue"]
      }
    },
    week2: {
      tue: {
        badge: "🏺", title: "Clay Pinch Pots", subtitle: "Shape air-dry clay and paint with bright patterns",
        journalConnection: "Week 2 Tuesday — Things I've Made",
        purpose: "Campers explore 3D art through clay sculpting while reflecting on creativity and the experience of making something from scratch.",
        steps: [
          "Take a golf-ball-sized piece of air-dry clay and roll it into a smooth ball.",
          "Press your thumb into the center — pinch and rotate the walls to make them even.",
          "Smooth the edges with a damp sponge until the pot stands on its own.",
          "Let it dry completely (24 hrs), then decorate with bright acrylic paint and bold patterns!"
        ],
        supplies: ["Air-dry clay (golf-ball size per camper)", "Plastic mats", "Damp sponges", "Acrylic paint + brushes"]
      },
      thu: {
        badge: "🎨", title: "Tie-Dye Bandanas", subtitle: "Use rubber bands and vibrant fabric dyes",
        journalConnection: "Week 2 Thursday — My Favorite Colors + Patterns",
        purpose: "Campers create wearable art through tie-dye while exploring color mixing, design choices, and the science behind fabric dyes.",
        steps: [
          "Lay your bandana flat and pinch the center — twist and wrap rubber bands every inch.",
          "Put on gloves, then squeeze your chosen dye colors onto each banded section.",
          "Flip the bandana over and repeat the dye application on the other side.",
          "Wrap in plastic wrap for 20 minutes, then rinse with cold water and unfold your design!"
        ],
        supplies: ["White cotton bandanas", "Fabric dye (pre-mixed)", "Rubber bands", "Gloves", "Plastic wrap"]
      }
    },
    week3: {
      tue: {
        badge: "🔑", title: "Beaded Keychains", subtitle: "Create animal shapes using pony beads",
        journalConnection: "Week 3 Tuesday — Animals I Love",
        purpose: "Campers craft personalized animal keychains using pony bead patterns while connecting to wildlife and Sports Around the World themes.",
        steps: [
          "Cut a 12-inch length of lanyard string and fold it through the keyring loop.",
          "Select pony beads to create your animal shape — use a reference card for the pattern.",
          "Thread beads onto both strings in the pattern, crossing the strings through each bead.",
          "Tie a firm double knot at the bottom, trim excess string, and clip it to your bag!"
        ],
        supplies: ["Pony beads (assorted colors)", "Lanyard string", "Keyring clips", "Scissors", "Animal shape reference cards"]
      },
      thu: {
        badge: "✏️", title: "Custom Pencil Pouches", subtitle: "Decorate canvas cases with fabric markers",
        journalConnection: "Week 3 Thursday — My Favorite Sport",
        purpose: "Campers personalize a useful canvas accessory while reflecting on the global sports and cultural connections they've explored this week.",
        steps: [
          "Lay your canvas pencil case flat and tape the edges with painter's tape to keep lines clean.",
          "Use fabric markers to write your name in big bold letters across the front.",
          "Fill the rest with patterns, drawings, or camp symbols — press firmly for vivid color.",
          "Let ink dry 5 minutes, then a counselor heat-sets it with a warm iron for a permanent design!"
        ],
        supplies: ["Canvas pencil cases", "Fabric markers (assorted)", "Painter's tape", "Iron + cloth (counselor only)"]
      }
    },
    week4: {
      tue: {
        badge: "🪨", title: "Painted Pet Rocks", subtitle: "Turn smooth stones into monsters or animals",
        journalConnection: "Week 4 Tuesday — Foods That Tell My Story",
        purpose: "Campers transform smooth stones into painted characters while connecting creativity to food culture, storytelling, and self-expression.",
        steps: [
          "Choose a smooth, flat rock and give it a base coat of white paint — let dry 3 minutes.",
          "Lightly sketch your animal or monster design with pencil before you start painting.",
          "Paint the body, eyes, and details with bright acrylic colors, drying between layers.",
          "Add a Mod Podge sealant coat once dry to protect your pet rock and give it a glossy finish!"
        ],
        supplies: ["Smooth rocks (1–2 per camper)", "White + acrylic paint", "Small brushes", "Pencils", "Mod Podge or clear sealant"]
      },
      thu: {
        badge: "🖼️", title: "Wooden Picture Frames", subtitle: "Glue and decorate popsicle sticks with gems",
        journalConnection: "Week 4 Thursday — Celebrate You",
        purpose: "Campers build a magnetic picture frame keepsake while celebrating everything they've learned, created, and achieved throughout camp.",
        steps: [
          "Arrange 8–10 popsicle sticks into a square frame and glue the corners — press flat to dry.",
          "Use a heavy book to keep the frame flat for 5 minutes while the glue sets.",
          "Decorate with acrylic paint, gems, stickers, glitter, and washi tape patterns.",
          "A counselor hot-glues a magnetic strip to the back so it sticks to any locker or fridge!"
        ],
        supplies: ["Popsicle sticks (10 per camper)", "Craft glue", "Acrylic paint + brushes", "Gems/stickers/glitter", "Magnetic strips"]
      }
    }
  };

  // ---- Week + Day specific Digital / Laptop activities ----
  const ESCAPE_ROOM_BY_WEEK_DAY = {
    week1: {
      tue: {
        emoji: "⛏️", title: "Minecraft Escape Room", org: "Google Forms Web Game",
        desc: "Mine your way through tricky riddles and block-world clues to find the exit before time runs out!",
        linkNote: "🔗 Link: shared in counselor's morning briefing notes",
        steps: [
          "Open Chrome and search \"Minecraft Escape Room Regency Park Library\" — use the Google Forms link from counselor notes.",
          "Grab scrap paper and pencil — jot down every code, clue, and number you spot!",
          "Work solo or in pairs and answer each question carefully before moving to the next.",
          "Victory screen? Give a thumbs-up and call a counselor over to celebrate!"
        ]
      },
      thu: {
        emoji: "🐇", title: "Escape from Wonderland", org: "Alice in Wonderland — Google Forms Puzzle",
        desc: "Follow the White Rabbit through Alice's strange digital world and solve your way out before it's too late!",
        linkNote: "🔗 Link: shared in counselor's morning briefing notes",
        steps: [
          "Open Chrome and search \"Escape from Wonderland digital breakout\" — use the Google Forms link from counselor notes.",
          "Grab scrap paper and pencil — Wonderland is full of riddles that need writing down!",
          "Work solo or in pairs — every clue matters, so read each question carefully.",
          "Found the exit? Raise your hand and show a counselor your victory screen!"
        ]
      }
    },
    week2: {
      tue: {
        emoji: "🎨", title: "Gartic.io / Skribbl.io", org: "Free multiplayer drawing & guessing game — private room",
        desc: "Take turns drawing while teammates race to guess — counselor creates a private room code so the whole class plays together safely!",
        linkNote: "🌐 gartic.io — counselor creates the private room code",
        steps: [
          "Counselor opens gartic.io and creates a private room — join using the room code written on the board.",
          "Pick a fun player name and wait for everyone to join before the first round starts!",
          "Take turns: one player draws the word while everyone else types their guesses in the chat.",
          "Most correct guesses wins the round — cheer for great drawings and be a good sport!"
        ]
      },
      thu: {
        emoji: "🔓", title: "Classic Room Escape Web Games", org: "CrazyGames.com — free instant-play browser puzzles",
        desc: "Explore a virtual room, collect objects, and solve clever puzzles to unlock the exit — no download, no account needed!",
        linkNote: "🌐 crazygames.com — search 'escape room' for free browser games",
        steps: [
          "Open Chrome and go to crazygames.com — search 'escape room' and click the top free browser puzzle game.",
          "Read the intro story carefully — every detail in the room is a potential clue!",
          "Click around to examine objects, collect items, and combine them to solve puzzles.",
          "Escaped? Share your favorite puzzle moment and how you figured it out with the group!"
        ]
      }
    },
    week3: {
      tue: {
        emoji: "⚡", title: "Pokémon Gym Battle Escape", org: "Anime-themed digital breakout — Google Forms",
        desc: "Use Pokémon knowledge and logic to battle through gym puzzles and prove you're ready for the Championship!",
        linkNote: "🔗 Link: shared in counselor's morning briefing notes",
        steps: [
          "Open Chrome and search \"Pokémon Gym Battle Escape Google Forms\" — use the link from your counselor's notes.",
          "Grab scrap paper — write down gym names, move types, and any numbers or codes you see.",
          "Use Pokémon knowledge and logical thinking to defeat each gym puzzle in order.",
          "Victory! Strike your best Pokémon pose and call a counselor to verify your Championship win!"
        ]
      },
      thu: {
        emoji: "🕳️", title: "Hole.io / Paper.io", org: "Casual real-time multiplayer browser games — no account needed",
        desc: "Swallow the map or claim territory in real-time — counselor sets a 5-minute round timer and everyone competes together!",
        linkNote: "🌐 hole-io.com or paper-io.com — loads instantly!",
        steps: [
          "Open Chrome and go to hole-io.com or paper-io.com — loads instantly, zero account needed.",
          "Counselor sets a 5-minute round timer. Everyone picks a color and starts playing immediately!",
          "Swallow as much of the map as possible or claim the most territory before the timer hits zero.",
          "Biggest hole or most territory wins the round — play 3 rounds and tally the overall champion!"
        ]
      }
    },
    week4: {
      tue: {
        emoji: "🏺", title: "Ancient Egypt Mummy's Tomb", org: "History mystery digital breakout — Google Forms",
        desc: "Decipher hieroglyphs, decode maps, and crack number codes to escape the Mummy's Tomb before time runs out!",
        linkNote: "🔗 Link: shared in counselor's morning briefing notes",
        steps: [
          "Open Chrome and search \"Ancient Egypt Mummy's Tomb digital escape\" — use the Google Forms link from counselor notes.",
          "Grab scrap paper — this mystery has hieroglyphs, maps, and number codes to decipher!",
          "Work through each puzzle in order — clues build on each other, so don't skip ahead.",
          "Tomb unlocked! Show a counselor your victory screen and share the sneakiest clue you found."
        ]
      },
      thu: {
        emoji: "🕵️", title: "The Spy Apprentice Digital Breakout", org: "Secret agent puzzle game — Google Forms",
        desc: "Decode secret messages, crack spy codes, and complete your mission — first team to the victory screen earns their spy badge!",
        linkNote: "🔗 Link: shared in counselor's morning briefing notes",
        steps: [
          "Open Chrome and search \"Spy Apprentice Digital Breakout Google Forms\" — use the link from your morning briefing.",
          "Write your codename on scrap paper — real spies always take notes on every clue they find!",
          "Decode secret messages and submit answers — work solo or with a partner agent.",
          "First team to complete the mission shows a counselor their victory screen to earn the spy badge!"
        ]
      }
    }
  };

  // ---- Day-specific P.E. Curriculum ----
  const PE_BY_DAY = {
    mon: {
      emoji: "🗺️", title: "Camp Explorer Scavenger Hunt",
      desc: "Find items around camp and track points in competing teams",
      steps: [
        "Divide into 2–3 teams and hand each team a scavenger hunt card listing 10 items to locate around camp.",
        "Teams fan out and sketch or describe each item they find on their card — no picking up nature items!",
        "Reconvene after 20 minutes. Score 1 point per item found — team with the most points wins the Explorer Trophy.",
        "Debrief: 'What was the trickiest item? What would you add to make the next hunt even harder?'"
      ]
    },
    tue: {
      emoji: "🦁", title: "Animal Adventure Hunt",
      desc: "Find hidden animal cards and mimic each animal's movement back to the start line",
      steps: [
        "Before campers arrive, hide 15–20 animal-themed cards around the play area — mix easy and tricky spots.",
        "On GO!, campers scatter to find a card. When they find one, they read the animal name aloud.",
        "Mimic that animal's movement ALL THE WAY back to the start — frog hops, bear crawl, penguin waddle!",
        "Drop the card in the team bin and head back out — most cards AND best impressions wins the round!"
      ]
    },
    wed: {
      emoji: "🌈", title: "Color Quest Tag",
      desc: "Stay safe only by touching a designated base color — safe zones shift every 3 rounds!",
      steps: [
        "Set up 5–6 safe 'base' colors around the space using colored cones, mats, or tape markers.",
        "Two campers are 'It' — they count to 5 while everyone scrambles to stand on a base color.",
        "Anyone NOT touching a designated color when counting ends gets tagged and joins the 'It' team.",
        "Switch which colors are safe every 3 rounds to keep everyone moving, thinking, and laughing!"
      ]
    },
    thu: {
      emoji: "🔺", title: "Shape Search Relay",
      desc: "Sprint to retrieve objects matching geometric shapes — first back with the right shape scores a point!",
      steps: [
        "Scatter physical objects around the play area matching 5 shapes: circle, square, triangle, rectangle, oval.",
        "Split into 2–4 relay teams. Counselor calls a shape — one runner per team sprints to find a matching object.",
        "First runner back with a correct shape earns a point for their team. Return the object and reset.",
        "Play 10 rounds — team with the most correct shapes wins the Shape Search Championship!"
      ]
    },
    fri: {
      emoji: "🏅", title: "Summer Memory Obstacle Course",
      desc: "Multi-station outdoor course — shout a summer memory at the finish line before your time stops!",
      steps: [
        "Set up 5 stations: jump a low rope, zigzag through cones, roll a ball into a target, walk a balance beam, finish-line freeze dance.",
        "Divide into groups and run timed heats — each group completes all 5 stations in order as fast as they can.",
        "After crossing the finish, each camper shouts one favorite summer camp memory before their time is recorded.",
        "Run a final whole-group relay with everyone cheering each other across — post the winning time on the board!"
      ]
    }
  };

  // ---- Morning STEAM PBL — all 4 weeks ----
  const MORNING_PBL = {
    week1: {
      icon: "💡",
      eyebrow: "Whatchamacallit · Week 1: STEAM Explorers",
      title: "Whatchamacallit Project Week",
      time: "9:45 – 10:30 AM",
      theme: "orange",
      activities: [
        {
          badge: "💡 The Challenge",
          title: "This Week's Big Invention Challenge",
          hook: "This week's big challenge: each camper invents their own WHATCHAMACALLIT project.",
          steps: [
            "MONDAY — Project Overview, Explain Rules, and Sketch Day. STEAM Specialist introduces the Whatchamacallit event. Walk through the week plan, hand out design paper, and let campers begin their first sketch.",
            "TUESDAY — Continued Sketching and Design. Campers refine their invention drawings. STEAM Specialist circulates with guiding questions: 'What does this part do? What problem does it solve? What will you name it?'",
            "WEDNESDAY — Build Day. Campers use the materials kit to begin constructing their prototype. Focus on construction and prototyping — connect at least 2 parts that do something.",
            "THURSDAY — Build Day (continued). Campers keep building and improving their prototype. STEAM Specialist visits each camper with one encouraging idea or observation.",
            "FRIDAY — Project Showcasing. Each camper presents their Whatchamacallit to the group and explains what it does. Celebrate everyone's creativity and ideas together!"
          ],
          supplies: [
            "Blank white design paper — 3 sheets per camper",
            "Pencils + colored pencils — 1 set per camper",
            "Index cards — 10 per camper",
            "Masking tape — 24-inch strip per camper",
            "Straws — 6 per camper",
            "Pipe cleaners — 4 per camper",
            "Small binder clips — 4 per camper",
            "Foam pieces or cardboard scraps — 1 bag per table",
            "Rubber bands — 3 per camper"
          ],
          script: [
            "\"A Whatchamacallit is any invention whose name you don't know yet — and YOU get to name yours!\"",
            "\"Every single one of you is an inventor this week. Your idea matters and we can't wait to see what you make.\"",
            "\"The best inventions solve a problem — even a tiny, silly one. What's something that bugs you that a machine could fix?\"",
            "\"On Friday we're going to celebrate everyone's amazing creations together — every Whatchamacallit is worth sharing!\""
          ],
          challenge: "Ages 9–11: Write a 3-sentence 'instruction manual' for your Whatchamacallit — what does it do, how do you use it, and what would you improve in version 2?"
        }
      ]
    },
    week2: {
      icon: "🎨",
      eyebrow: "STEAM Design Challenge · Week 2: Creative STEAM",
      title: "Design Studio Challenge",
      time: "9:45 – 10:30 AM",
      theme: "lavender",
      activities: [
        {
          badge: "✏️ Invention Sketch",
          title: "Dream Up & Draw It",
          hook: "Every invention starts as a drawing in someone's head. Today YOU are the inventor — what problem will YOU solve?",
          steps: [
            "STEAM Specialist poses the daily challenge: 'What's something at camp that could be better? Invent a solution!'",
            "Campers choose a problem (too hot at lunch? backpack too heavy? can't find your water bottle?) and brainstorm solutions.",
            "Each camper sketches their invention on blank paper — label at least 3 parts.",
            "Share with a neighbor: explain what it does and how it works in 30 seconds.",
            "Optional: vote on the most creative, most useful, and most surprising invention."
          ],
          supplies: ["Blank white paper (2 per camper)", "Pencils + colored pencils", "Rulers for straight lines", "Sticky label dots for voting"],
          script: [
            "\"Real inventors sketch BEFORE they build. Your drawing is your plan — take it seriously.\"",
            "\"Label every part. If I can't figure out what it does by reading your labels, add more detail.\"",
            "\"There are no bad inventions — only inventions that need more revision!\""
          ],
          challenge: "Ages 9–11: Add a 'Materials List' and 'Step-by-Step Instructions' section so someone else could actually build your invention."
        },
        {
          badge: "🏗️ Build It Fast",
          title: "60-Second STEAM Sprint",
          hook: "Designers work under DEADLINES. You have the materials in front of you and 10 minutes — let's go!",
          steps: [
            "Each group of 2–3 campers gets a bag of materials (index cards, tape, straws, pipe cleaners, small binder clips).",
            "Daily challenge is revealed: build the longest bridge / tallest tower / widest arch / strongest platform.",
            "Teams have exactly 10 minutes to build. Enrichment Specialist calls time at 5 min, 2 min, 30 sec.",
            "Test structures (place a book on the bridge, measure the tower, etc.).",
            "Debrief: what design choice made the biggest difference?"
          ],
          supplies: ["Index cards (10 per team)", "Masking tape (12 inch strip per team)", "Straws (5 per team)", "Pipe cleaners (3 per team)", "Small binder clips (4 per team)", "Ruler + book for testing"],
          script: [
            "\"Plan for 2 minutes BEFORE you touch the materials. Your brain is your best tool.\"",
            "\"When your structure fails — and it might — that is INFORMATION. Use it.\"",
            "\"Engineers don't copy each other. Keep your eyes on your own design.\""
          ],
          challenge: "Draw a revised design diagram AFTER building. Show what you'd change and why — this is called iteration."
        },
        {
          badge: "🌈 Art + Science Mix",
          title: "Color Science Studio",
          hook: "Color isn't just art — it's chemistry, physics, and math! Let's make some color MAGIC happen.",
          steps: [
            "Demonstrate: mix red + blue food coloring in water. Ask: what will happen? (science prediction)",
            "Campers explore color mixing using watercolor paints or food coloring + water in cups.",
            "Challenge 1: make as many different shades of green as possible (how many can you find?).",
            "Challenge 2: create a color pattern using only primary colors and their mixtures.",
            "Document results: draw a 'color map' showing which colors made which results."
          ],
          supplies: ["Watercolor paints OR food coloring", "Small plastic cups or palette trays", "Water cups", "Paintbrushes (1 per camper)", "White paper", "Pencils for labeling"],
          script: [
            "\"Color mixing is chemistry — you're changing two substances to make a new one.\"",
            "\"A scientist records EVERYTHING — write the ratio (2 drops red, 1 drop blue) next to each color sample.\"",
            "\"Can you mix your way back to white? Try it — what do you notice?\""
          ],
          challenge: "Ages 9–11: Create a color mixing 'recipe card' — write exact ratios (like 2:1 blue to yellow) and label the result. Can a classmate recreate your shade?"
        }
      ]
    },
    week3: {
      icon: "🏅",
      eyebrow: "STEAM Design Challenge · Week 3: Sports Around the World",
      title: "STEAM Sports Lab",
      time: "9:45 – 10:30 AM",
      theme: "green",
      activities: [
        {
          badge: "📏 Measurement Lab",
          title: "Sports Science Data Collection",
          hook: "Every world record was measured by a scientist. Today WE are the scientists — and YOU might break your personal best!",
          steps: [
            "Station 1: Standing broad jump — measure distance with tape measure and record.",
            "Station 2: Paper plane throw — which design flies furthest? Test 2 different fold styles.",
            "Station 3: Beanbag accuracy toss — toss into targets at increasing distances. Record hit/miss.",
            "Each camper records data on a tally sheet (clipboards provided).",
            "Group: find the AVERAGE jump distance. STEAM Specialist demonstrates how to add and divide."
          ],
          supplies: ["Measuring tape (2)", "Tape measure or yard sticks", "Paper for planes", "Beanbags (4)", "Hula hoop targets", "Clipboards + tally sheets", "Pencils"],
          script: [
            "\"An athlete uses data to improve. You can't get better at something you never measure.\"",
            "\"Predict first — how far do you THINK you'll jump? Then test. Scientists always predict before they measure.\"",
            "\"If your paper plane crashes, that's DATA — what did the crash tell you about the design?\""
          ],
          challenge: "Calculate the class average for one event. Display results in a bar graph. Label the axes, add a title, and circle the highest score."
        },
        {
          badge: "🌍 Sports Around the World",
          title: "Global Sports Map + Mini-Trivia",
          hook: "Did you know sepak takraw is basically soccer + gymnastics + volleyball? The world plays games we've never even heard of — let's explore!",
          steps: [
            "STEAM Specialist shows a world map. Ask: 'Can you point to where soccer was invented? Cricket? Capoeira?'",
            "Campers get a 'World Sports Fact Card' — one sport per group, from a different country.",
            "Groups have 8 minutes to learn 3 facts about their sport and create a quick 'flag + sport' drawing.",
            "Each group presents in 60 seconds: sport name, country, one interesting rule, and one STEAM connection.",
            "Add sport stickers to the world map together."
          ],
          supplies: ["World map poster or printed map", "World Sports Fact Cards (pre-printed, 1 per group)", "Crayons + markers", "Stickers or sticky notes for map pins"],
          script: [
            "\"Sports aren't just games — they're culture, physics, strategy, and math all in one.\"",
            "\"The STEAM connection is the key: what science, technology, engineering, art, or math is in your sport?\"",
            "\"Teach us like you're experts — because after 8 minutes of research, you kind of are!\""
          ],
          challenge: "Ages 9–11: Write a 3-sentence paragraph about your sport's STEAM connection. How does physics (forces, angles, speed) affect how the sport is played?"
        },
        {
          badge: "🎯 Design a Sport",
          title: "Invent Your Own Game",
          hook: "Every sport was invented by someone — FIFA rules, Olympic events, NBA policies — all DESIGNED. Today YOU design the rules!",
          steps: [
            "Each team of 3–4 invents a sport using only the supplies in their bag (balloon, pool noodle, hoop, dice).",
            "Rules to follow: at least 3 rules, must involve teamwork, must have a way to score points.",
            "Teams write out their rules on an index card and give their sport a name.",
            "Playtest for 5 minutes. Then present rules to another team who tries to play.",
            "Debrief: what was hardest to design? What rule did you have to change?"
          ],
          supplies: ["Balloons (2 per team)", "Pool noodles (1 per team)", "Hula hoop (1 per team)", "Dice (2 per team)", "Index cards + pencils for rules"],
          script: [
            "\"A good rule is CLEAR — if two people read it and disagree, it needs more detail.\"",
            "\"Test early: don't wait until everything's perfect. Find the problems while you can still fix them.\"",
            "\"If the other team is confused, that's feedback — revise your rules, don't blame the players!\""
          ],
          challenge: "Add a 'scoring system' with different point values for different achievements. Then write one rule specifically for younger vs. older players."
        }
      ]
    },
    week4: {
      icon: "🍳",
      eyebrow: "STEAM Design Challenge · Week 4: Little Chefs, Big Flavors",
      title: "Kitchen Science Lab",
      time: "9:45 – 10:30 AM",
      theme: "orange",
      activities: [
        {
          badge: "🧪 Food Chemistry",
          title: "Kitchen Reactions",
          hook: "Your kitchen is a chemistry lab! Every time you cook, bake, or mix — you're doing science. Let's prove it.",
          steps: [
            "Demo: combine baking soda + vinegar in a cup. Ask: 'What do you OBSERVE? What caused it?'",
            "Campers test: does lemon juice react the same way? Does water? Why or why not?",
            "Predict what happens when you mix milk + vinegar (it curdles — forms a polymer!). Test it together.",
            "Discuss: acids vs. bases (simple definition: sour = usually acidic). Name foods that are acidic.",
            "Wrap up: what did these reactions have in common? What do chefs need to understand about chemistry?"
          ],
          supplies: ["Baking soda (1 tsp per station)", "Vinegar (1 oz per station)", "Lemon juice (small cup)", "Milk (1 oz per station)", "Small plastic cups", "Spoons", "Tray to catch spills"],
          script: [
            "\"Chemistry is happening every time you cook. Baking is chemistry — too much of one ingredient and the whole thing changes.\"",
            "\"OBSERVE before you explain. What do you SEE? What do you SMELL? What does it LOOK like?\"",
            "\"A chef who understands chemistry can fix a recipe that goes wrong. That's a superpower.\""
          ],
          challenge: "Ages 9–11: Design a 'Reaction Record Sheet' — draw the before and after for each test, label what you added, and write one explanation sentence."
        },
        {
          badge: "📊 Flavor Data",
          title: "Taste Test & Tally",
          hook: "Food companies pay SCIENTISTS to figure out what people like. Today WE are the food scientists — and you get to eat the research!",
          steps: [
            "Set up 4 tasting stations with small samples: salty, sweet, sour, savory (1 cracker, 1 fruit piece, 1 lemon slice, 1 cheese bite — or similar).",
            "Each camper has a tally card. Rate each sample 1–5 stars and write one describing word.",
            "Collect all cards. STEAM Specialist tallies on the board: which flavor was most popular?",
            "Calculate: what percentage of campers liked sour best? (Age-appropriate division.)",
            "Discuss: why do food companies do taste tests? How is this connected to math and science?"
          ],
          supplies: ["4 small food samples per camper (allergy-checked)", "Tally/rating cards (printed)", "Pencils", "Whiteboard or poster for class tallying", "Water cups for palate cleansing"],
          script: [
            "\"A food scientist doesn't just SAY 'this is good' — they MEASURE how many people think so and WHY.\"",
            "\"Describing words are data too: 'sour' and 'sharp' and 'tangy' are not the same thing — be precise.\"",
            "\"After we tally, look at the results: does our class match what the food company would expect from kids your age?\""
          ],
          challenge: "Create a bar graph of the class flavor preferences. Label each bar with the flavor name, star total, and a percentage. Write one conclusion sentence."
        },
        {
          badge: "🏗️ Edible Engineering",
          title: "Build It and Eat It",
          hook: "Can you build a bridge strong enough to hold 5 crackers using ONLY food? Engineering never tasted this good!",
          steps: [
            "Challenge: build a freestanding structure at least 3 inches tall using provided edible materials only.",
            "Materials: pretzel sticks, mini marshmallows, grapes, celery sticks, peanut butter or cream cheese (as adhesive).",
            "No external tools other than hands. Plan first (2 min sketch), then build (10 min), then test.",
            "Test: structure must hold a cracker flat on top for 10 seconds.",
            "Gallery walk. Then: EAT your structure! (Clean hands required.)"
          ],
          supplies: ["Pretzel sticks", "Mini marshmallows", "Grapes (halved)", "Celery sticks (cut small)", "Peanut butter OR cream cheese (adhesive, allergy-checked)", "Small plates", "Wet wipes"],
          script: [
            "\"Engineers design for a PURPOSE — your structure must actually work, not just look cool.\"",
            "\"The marshmallow glue is like mortar in a real building. Use enough to hold, not so much it collapses.\"",
            "\"When it falls (and some will fall!): DON'T start over — REVISE. Change one thing and test again.\""
          ],
          challenge: "Ages 9–11: After building, draw a labeled diagram of your structure from the side and the top (both views, like a real blueprint). Mark which joint was the weakest."
        }
      ]
    }
  };

  // ---- Morning PBL — standalone accordion (9:45–10:30 AM) ----
  const renderMorningPBL = (weekKey) => {
    const pbl = MORNING_PBL[weekKey];
    if (!pbl) return "";
    const uid = `morning-pbl-body-${weekKey}`;
    const acts = pbl.activities.map((act, i) => {
      const supplies = act.supplies.map((item, si) => {
        const key     = `enrich::${pbl.title}::${i}::${si}`;
        const checked = state[key] ? "checked" : "";
        return `<li><label><input type="checkbox" data-key="${key}" ${checked} /><span>${escapeHTML(item)}</span></label></li>`;
      }).join("");
      const steps   = act.steps.map(s => `<li>${escapeHTML(s)}</li>`).join("");
      const scripts = act.script ? act.script.map(s => `<li>${escapeHTML(s)}</li>`).join("") : "";
      const total   = act.supplies.length;
      const done    = act.supplies.filter((_, si) => state[`enrich::${pbl.title}::${i}::${si}`]).length;
      const pct     = total ? Math.round((done / total) * 100) : 0;
      const challengeHTML = act.challenge
        ? `<div class="section-block challenge"><span class="section-label">&#11088; Older Camper Challenge (Ages 9&#8211;11)</span><p class="challenge-text">${escapeHTML(act.challenge)}</p></div>`
        : "";
      return `
        <article class="activity" data-segment="morning-pbl-${i}" data-activity="${i}">
          <header class="act-header">
            <span class="act-badge">${escapeHTML(act.badge)}</span>
            <h3 class="act-title">${escapeHTML(act.title)}</h3>
          </header>
          <div class="section-block hook"><span class="section-label">&#127907; The Hook</span><p class="hook-text">${escapeHTML(act.hook)}</p></div>
          <div class="section-block steps"><span class="section-label">&#128203; Instructions</span><ol class="step-list">${steps}</ol></div>
          <div class="section-block supplies">
            <span class="section-label">&#9989; Materials Checklist</span>
            <ul class="check-list">${supplies}</ul>
            <div class="progress-row">
              <span class="progress-label">${done} / ${total} packed</span>
              <div class="progress-bar"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
            </div>
          </div>
          <div class="section-block script"><span class="section-label">&#128483;&#65039; STEAM Specialist Script</span><ul class="script-list">${scripts}</ul></div>
          ${challengeHTML}
        </article>`;
    }).join("");
    return `
      <section class="segment theme-${pbl.theme} seg-accordion">
        <button class="seg-head seg-toggle" aria-expanded="false" aria-controls="${uid}" onclick="${ACCORDION_ONCLICK}">
          <div class="seg-icon" aria-hidden="true">${pbl.icon}</div>
          <div class="seg-titles">
            <span class="seg-eyebrow">STEAM PBL</span>
            <h2 class="seg-title">${escapeHTML(pbl.title)}</h2>
          </div>
          <span class="seg-time">9:45 AM &#8211; 11:50 AM</span>
          <span class="seg-caret">&#9660;</span>
        </button>
        <div id="${uid}" class="seg-body" hidden>
          <div class="activities">${acts}</div>
        </div>
      </section>`;
  };

  // ---- Idea Lab logistics data — 4 weeks × Mon–Thu ----
  // format:"linear" = Mon kickoff (3 sequential phases)
  // format:"rotation" = Tue–Thu (2 simultaneous activities, rotate at 11:20)
  const IDEA_LAB_LOGISTICS = {
    week1: {
      mon: {
        format: "linear", title: "STEAM Explorers Kickoff",
        phases: [
          {
            time: "10:45–11:00", duration: "10 min", emoji: "&#127775;", label: "What is a STEAM Explorer?",
            steps: [
              "Gather all campers in a circle — make sure everyone can see you.",
              "Hold both hands up: 'Big idea hands! Show me YOUR big idea hands!'",
              "Say: 'Today you become a STEAM Explorer — Science, Tech, Engineering, Art, and Math — but really it means we GET to play, build, and learn together!'",
              "Set the 4 Idea Lab rules: try your best · share your ideas · care for materials · listen to friends.",
              "Tease the week: 'This week we'll watch water walk, build rockets, splash with science, and design crazy mazes!' Transition: 'Are you ready for your first explorer challenge?'"
            ],
            materials: ["Carpet spots or rug circle", "Optional: 'STEAM Explorer' name stickers", "4 Idea Lab rules poster"]
          },
          {
            time: "11:00–11:15", duration: "15 min", emoji: "&#127968;", label: "Mystery Object Bag — Touch + Guess",
            steps: [
              "Show the closed bag to the group. Shake gently — 'What do you HEAR?'",
              "Call up 1–2 campers at a time: hand inside, eyes up at the ceiling — no peeking!",
              "Ask: 'What does it FEEL like? Hard or soft? What do you THINK it is?'",
              "Let the whole group guess aloud. Cheer for every answer — wild ideas welcome!",
              "REVEAL slowly and dramatically. Teaching moment: 'STEAM Explorers use CLUES — even when they can't see!'"
            ],
            materials: ["1 fabric bag or pillowcase", "Feather · smooth rock · magnet · sponge · small toy car · bonus mystery item"]
          },
          {
            time: "11:15–11:50", duration: "35 min", emoji: "&#128640;", label: "Chalk Rockets — Chemical Reaction Lab",
            steps: [
              "Hook: 'Today we're making rockets using bubbles and pressure — what do you think makes a rocket blast off?' Quick demo: launch 1 rocket without explaining. Let kids react.",
              "Build + First Launch (15 min): campers help add cornstarch, food coloring, water. Intern drops tablet + seals lid. Everyone steps back and observes. Do 1–2 rounds.",
              "Investigation Time (15 min): small groups test — more vs. less water, half vs. full tablet, different colors, tight vs. loose lid. Have kids predict: 'Which will pop faster?'",
              "Fastest Rocket Challenge: each group launches their best design — celebrate every pop!",
              "Reflection: 'What made the biggest pop? What changed with more or less water? What caused the explosion?' → 'You were scientists — you tested ideas and learned from results.'"
            ],
            materials: ["Film canisters with tight lids (10–15)", "Cornstarch (~1 box)", "Water", "Food coloring (multiple colors)", "Alka-Seltzer tablets (halved or quartered)", "Chalk for launch zones"],
            note: "STEAM Specialist controls tablet + lid for safety. Always step back before launch. Outdoor only — expect mess. Prep multiple canisters for quick reset."
          }
        ]
      },
      tue: {
        format: "rotation", title: "Marshmallow Towers + Create a Creature",
        rotateTime: "11:20 AM",
        groups: [
          {
            label: "Activity A", emoji: "&#127970;", title: "Marshmallow Tower Challenge",
            phases: [
              { label: "Intro", duration: "5 min", steps: ["Explain: 'You are engineers and architects — your mission is to build the tallest tower!'", "Show example: 3 marshmallows + 3 toothpicks = a triangle. Triangles are SUPER strong!", "Put kids in pairs. Give each pair 1 paper plate, 30 marshmallows, 30 toothpicks."] },
              { label: "Build Time", duration: "15 min", steps: ["Start timer — encourage testing, working together, fixing mistakes.", "Specialist floats and encourages: 'What would make it taller? Stronger?'", "Use a visual YouTube countdown timer kids can see."] },
              { label: "Measure + Celebrate", duration: "5 min", steps: ["STOP when timer dings. Measure each tower with a ruler.", "Check if towers can stand on their own.", "Celebrate every group's effort! Take a photo for the Camper Journal."] },
              { label: "Reflection", duration: "5 min", steps: ["'What made your tower strong?'", "'What was challenging?'", "'What would you change next time?'"] }
            ],
            materials: ["Paper plates (1 per pair)", "Mini marshmallows (1 large bag)", "Toothpicks (1 box)", "Ruler", "Wet wipes (sticky fingers!)", "Polaroid or tablet camera"]
          },
          {
            label: "Activity B", emoji: "&#129422;", title: "Create a Creature Challenge",
            phases: [
              { label: "Intro", duration: "5 min", steps: ["'Today your team will invent a brand-new creature that has never existed before!'", "Your creature needs: a name · a habitat · a special power · a way to move.", "Show a quick example: 'This is a Lava Bunny. It lives in volcanoes and jumps super high.'"] },
              { label: "Planning", duration: "5 min", steps: ["Groups discuss: what their creature looks like, what materials they'll use, name and powers.", "Specialist walks around: 'What makes it unique? How does it survive?'"] },
              { label: "Build Time", duration: "15 min", steps: ["Build creatures using provided materials. Everyone should contribute.", "Give time reminders: '10 minutes left! · 5 minutes left! · 1 minute left!'", "No 'wrong' creature — celebrate creativity."] },
              { label: "Share Out", duration: "5 min", steps: ["Each group presents: name · habitat · special power · favorite part of build.", "Celebrate creativity and teamwork."] }
            ],
            materials: ["Construction paper", "Tape", "Glue sticks", "Scissors", "Markers / crayons", "Pipe cleaners", "Groups of 3–5 campers"]
          }
        ]
      },
      wed: {
        format: "rotation", title: "Save the Egg + Mini Boat Float",
        rotateTime: "11:20 AM",
        groups: [
          {
            label: "Activity A", emoji: "&#129370;", title: "Save the Egg Spaceship Challenge",
            phases: [
              { label: "Intro", duration: "5 min", steps: ["'Your mission: help an astronaut land safely. Build something that protects your astronaut (egg) during the drop test.'", "'Your spaceship must help the egg survive the landing!'"] },
              { label: "Planning", duration: "5 min", steps: ["Group discussion: how to protect the egg, what materials to use, how to slow the fall or soften the landing.", "Specialist asks: 'Should it be light or heavy? How can you stop it from cracking?'"] },
              { label: "Build Time", duration: "15 min", steps: ["Groups build their designs. Specialist encourages testing ideas and supports teamwork.", "Help with tape/cutting as needed."] },
              { label: "Drop Test + Reflection", duration: "5 min", steps: ["Specialist drops each creation from a set height.", "'Did it work? What helped protect the egg? What would you change?'"] }
            ],
            materials: ["1 egg per group", "Tape", "Straws", "Paper", "Cotton balls", "Popsicle sticks", "Cups", "Scissors"]
          },
          {
            label: "Activity B", emoji: "&#9973;&#65039;", title: "Mini Boat Float Challenge",
            phases: [
              { label: "Intro", duration: "5 min", steps: ["'Today you will become boat builders! Your challenge: build a boat that floats and can carry treasure.'", "Show a quick example of floating vs. sinking."] },
              { label: "Planning", duration: "5 min", steps: ["Groups discuss: boat shape, how to keep it balanced, what materials to use.", "Specialist: 'What shape helps things float? How can you stop water from getting in?'"] },
              { label: "Build Time", duration: "15 min", steps: ["Build and test. Allow redesigns — encourage iteration.", "Time reminders: '5 minutes left! · 1 minute left!'"] },
              { label: "Float Test", duration: "5 min", steps: ["Place boats in water. Add treasure slowly: pennies, counters, mini erasers.", "See which boat holds the most before sinking. Celebrate creative designs and teamwork!"] }
            ],
            materials: ["Aluminum foil", "Straws", "Tape", "Popsicle sticks", "Paper", "Plastic lids or cups", "Pennies / counters / mini erasers", "Small tubs of water"]
          }
        ]
      },
      thu: {
        format: "rotation", title: "Marble Mazes + Pattern Builders",
        rotateTime: "11:20 AM",
        groups: [
          {
            label: "Activity A", emoji: "&#128300;", title: "Paper Plate Marble Mazes",
            phases: [
              { label: "Intro", duration: "5 min", steps: ["'Maze masters, your mission: design a twisty, turny path on a paper plate so a marble has to roll all the way to the finish!'", "Give each kid 1 paper plate, 1 marker, and pre-cut paper-strip walls."] },
              { label: "Design + Build", duration: "20 min", steps: ["Draw START and FINISH. Demo a simple maze with 1–2 strip walls.", "Kids design their own: encourage curves, dead-ends, and surprises. Tape walls down.", "STEAM Specialist helps with tape for younger campers."] },
              { label: "Test + Trade", duration: "5 min", steps: ["Test with a marble — tilt the plate gently. Adjust walls if too easy or hard.", "Trade plates with a friend. Cheer for finishers!", "Snap a photo of every camper with their maze for the Camper Journal."] }
            ],
            materials: ["Sturdy paper plates (1 per kid)", "Pre-cut card-stock strips (~4 per kid)", "Washable markers", "Masking or painter's tape", "Marbles or pom-poms (safer for younger campers)", "Camera / tablet"]
          },
          {
            label: "Activity B", emoji: "&#127381;", title: "Pattern Builder Challenge",
            phases: [
              { label: "Intro", duration: "5 min", steps: ["'Pattern masters — every scientist, engineer, and artist uses patterns! Today you'll BUILD patterns and then BREAK your partner's pattern code!'", "Show example: red-blue-red-blue. Ask: 'What comes next?'"] },
              { label: "Build Your Pattern", duration: "15 min", steps: ["Using pattern blocks, colored tiles, or sticker shapes, each camper builds a repeating pattern of at least 10 steps.", "Specialist challenges: 'Can you make a pattern that repeats every 3? Every 4?'", "Older campers: create a growing pattern (1-2-3, 2-4-6, etc.)."] },
              { label: "Partner Challenge", duration: "10 min", steps: ["Trade pattern rows with a partner — can they extend it 6 more steps?", "'What is my rule?' Partner guesses the rule before extending.", "Share out: each pair explains their favorite pattern to the group."] }
            ],
            materials: ["Pattern blocks or colored tiles", "Sticker shapes (circles, squares, triangles — assorted colors)", "Pattern tally recording sheet", "Pencils", "Whiteboards or paper strips (for recording)"]
          }
        ]
      }
    },
    week2: {
      mon: {
        format: "linear", title: "Creative STEAM Kickoff",
        phases: [
          {
            time: "10:45–11:00", duration: "10 min", emoji: "&#127912;", label: "What is Creative STEAM?",
            steps: [
              "Gather campers in a circle. Hold up a blank piece of paper: 'This week we turn SCIENCE into ART and ART into SCIENCE — they are the same thing!'",
              "Introduce the week: 'This is Creative STEAM week. We will make art that defies gravity, color that explodes, and creatures that never existed before.'",
              "Ask: 'Name one color and one science word.' Chart answers on a flip pad.",
              "Tease the week's activities: salt paintings, color explosions, watercolors that dance.",
              "Transition: 'Let's start by warming up our color brains!'"
            ],
            materials: ["Flip-chart paper + marker", "Blank paper scraps for early arrivers"]
          },
          {
            time: "11:00–11:15", duration: "15 min", emoji: "&#127752;", label: "Color Mixing Warm-Up",
            steps: [
              "Give each camper a white paper plate and 3 droppers of paint (red, yellow, blue).",
              "Challenge: mix 2 colors together — 'What color do you GET?'",
              "Predict before mixing: 'Will red + blue make green or purple?'",
              "Record results on a simple color wheel chart.",
              "Teaching moment: 'Artists and scientists both PREDICT and then TEST — that's the STEAM connection!'"
            ],
            materials: ["White paper plates (1 per camper)", "Tempera paint droppers (red, yellow, blue)", "Color wheel recording sheet", "Wet wipes"]
          },
          {
            time: "11:15–11:50", duration: "35 min", emoji: "&#127774;", label: "Salt + Watercolor Magic Paintings",
            steps: [
              "Hook: 'What would happen if you sprinkled SALT on wet watercolor paint? Let's find out!'",
              "Demo: brush watercolor onto heavy paper. While wet, sprinkle salt. Watch together — 'What do you see happening?'",
              "Campers create their own salt paintings. Encourage layering colors while wet.",
              "While paintings dry, discuss: 'Why does salt do that? Salt PULLS water toward it — it's called osmosis!'",
              "Gallery walk: place finished paintings side by side. Each camper names their piece and shares one science observation."
            ],
            materials: ["Heavy watercolor paper (1 sheet per camper)", "Watercolor paint sets", "Large brushes (1 per camper)", "Table salt (2–3 shakers)", "Water cups", "Newspaper for tables"],
            note: "Works best on heavy paper (100 lb+). Let paintings dry completely before handling — 15–20 min."
          }
        ]
      },
      tue: {
        format: "rotation", title: "Invent-a-Creature + Texture Collage",
        rotateTime: "11:20 AM",
        groups: [
          {
            label: "Activity A", emoji: "&#129422;", title: "Invent-a-Creature Lab",
            phases: [
              { label: "Intro", duration: "5 min", steps: ["'Today your team will design a creature that has never existed — using science AND art!'", "Your creature needs: a habitat, an adaptation, a special power, and a name.", "Specialist shows a quick example: 'The Glitter Octopus — lives underwater, shoots glitter ink to confuse enemies.'"] },
              { label: "Planning", duration: "5 min", steps: ["Groups sketch their creature on planning sheet before building.", "Specialist: 'What does it eat? What eats IT? How does it survive?'"] },
              { label: "Build Time", duration: "15 min", steps: ["Build creature using mixed media. Everyone contributes.", "No wrong answers — wild and creative is the goal.", "Give time reminders at 10, 5, and 1 minute."] },
              { label: "Present", duration: "5 min", steps: ["Each group presents: name · habitat · adaptation · favorite feature.", "Audience gives one 'Wow + Wonder' response: 'I love the ___ and I wonder if ___'"] }
            ],
            materials: ["Construction paper", "Tissue paper", "Pipe cleaners", "Googly eyes", "Pom-poms", "Tape + glue sticks", "Scissors", "Markers"]
          },
          {
            label: "Activity B", emoji: "&#127774;", title: "Texture Rubbings + Nature Collage",
            phases: [
              { label: "Intro", duration: "5 min", steps: ["'Artists use TEXTURE to make flat things feel real! Today we capture textures from the world around us.'", "Demo: place paper over a textured surface, rub a crayon sideways — the texture appears!"] },
              { label: "Rubbing Hunt", duration: "10 min", steps: ["Campers move around the room with paper + crayons capturing 5 different textures: floor, wall, shoe sole, book cover, table edge.", "Label each rubbing with what surface it came from."] },
              { label: "Collage Build", duration: "10 min", steps: ["Cut + arrange rubbings + tissue paper scraps into a collage composition.", "Add drawn details — creatures, buildings, anything that fits the textures.", "Glue and press down firmly."] },
              { label: "Share", duration: "5 min", steps: ["Hold up collages. 'Which texture is your favorite? Can your partner guess where it came from?'"] }
            ],
            materials: ["White paper (3 sheets per camper)", "Unwrapped crayons (thick ones work best)", "Scissors", "Glue sticks", "Tissue paper scraps (assorted colors)"]
          }
        ]
      },
      wed: {
        format: "rotation", title: "Magic Milk Explosion + Giant Bubbles",
        rotateTime: "11:20 AM",
        groups: [
          {
            label: "Activity A", emoji: "&#127757;", title: "Magic Milk Color Explosion",
            phases: [
              { label: "Intro", duration: "5 min", steps: ["'What if I told you dish soap could make colors EXPLODE across milk? Let's test it!'", "Pour milk into a shallow dish. Add 4 drops of food coloring around the edge.", "Ask: 'What do you predict will happen when I touch dish soap to the center?'"] },
              { label: "Experiment", duration: "15 min", steps: ["Dip a cotton swab in dish soap and gently touch the center of the milk.", "Watch the explosion! 'What do you see? WHY do you think that's happening?'", "Each camper gets their own shallow dish to experiment with colors + soap."] },
              { label: "Science Talk + Art", duration: "10 min", steps: ["'The soap breaks down the fat in the milk and pushes the colors away — that's surface tension!'", "Press paper gently on the milk surface to make a print. Let dry.", "Gallery share: each camper names their swirl print."] }
            ],
            materials: ["Whole milk (1 quart)", "Shallow plates or pie tins (1 per camper)", "Food coloring (4 colors)", "Dish soap", "Cotton swabs", "White paper for prints"]
          },
          {
            label: "Activity B", emoji: "&#129706;", title: "Giant Bubble Science",
            phases: [
              { label: "Intro", duration: "5 min", steps: ["'Bubbles are spheres — the strongest 3D shape. Today we make the BIGGEST bubbles we can and investigate why they pop!'", "Show bubble wand options: string loops, hands, wire hoops."] },
              { label: "Bubble Mix + Test", duration: "15 min", steps: ["Mix the bubble solution: 6 cups water + 1 cup dish soap + 1 tablespoon glycerin.", "Campers test different wand shapes: which makes the biggest bubble?", "Predict: 'Will a bigger wand always make a bigger bubble?'"] },
              { label: "Record + Reflect", duration: "10 min", steps: ["Draw your biggest bubble attempt on the record sheet — estimate the diameter.", "'What made bubbles last longer? Pop faster?'", "Teaching moment: 'Bubbles are spheres because a sphere uses the LEAST surface to hold the MOST air.'"] }
            ],
            materials: ["Water (6 cups per group)", "Dish soap (1 cup per group)", "Glycerin (1 tbsp per group)", "String loops + wire bubble wands", "Trays for catching drips", "Bubble observation record sheets"]
          }
        ]
      },
      thu: {
        format: "rotation", title: "Cardboard Robots + Dot Art Illusions",
        rotateTime: "11:20 AM",
        groups: [
          {
            label: "Activity A", emoji: "&#129302;", title: "Cardboard Robot Builders",
            phases: [
              { label: "Intro", duration: "5 min", steps: ["'Today you design AND build a robot — it needs a name, a job it does, and one special feature!'", "Show a quick example robot made from boxes + tubes + foil.", "Ask: 'What's the most useful job a robot could have?'"] },
              { label: "Planning", duration: "5 min", steps: ["Sketch robot design on planning sheet: head, body, arms, legs, special feature.", "Decide: what does each part DO? Label them."] },
              { label: "Build", duration: "15 min", steps: ["Assemble using tape and glue. Decorate with foil, pipe cleaners, bottle caps.", "Specialist encourages: 'How does your robot move? What powers it?'", "Time reminders at 10 and 5 minutes."] },
              { label: "Robot Showcase", duration: "5 min", steps: ["Each camper introduces their robot: name, job, special feature.", "Audience votes for most creative, most useful, most surprising."] }
            ],
            materials: ["Small cardboard boxes (cereal boxes, tissue boxes)", "Cardboard tubes", "Aluminum foil squares", "Pipe cleaners", "Bottle caps / buttons", "Strong tape + glue sticks", "Markers + paint pens", "Robot planning sheet"]
          },
          {
            label: "Activity B", emoji: "&#127775;", title: "Dot Art + Optical Illusions",
            phases: [
              { label: "Intro", duration: "5 min", steps: ["'Your brain can be TRICKED — optical illusions make us see things that aren't really there!'", "Show 2–3 classic illusion cards: the moving spiral, the vase/faces, the café wall.", "Ask: 'What do you SEE? What does your neighbor see?'"] },
              { label: "Dot Art Exploration", duration: "10 min", steps: ["Show pointillism: art made only from dots. Demo a simple circle using only dot stamps.", "Campers use cotton swabs + paint to create a 'dot landscape' on black paper.", "No brushes — only dots of different sizes and colors."] },
              { label: "Design an Illusion", duration: "15 min", steps: ["Guided step-by-step: draw concentric circles, then add checker pattern inside — the rings appear to spiral!", "Color alternating squares. Hold up and spin slowly — observe the effect.", "Optional: create a zootrope strip to animate their design."] }
            ],
            materials: ["Black construction paper", "Cotton swabs (lots!)", "Tempera paint (dots only)", "White paper for illusion drawings", "Pencils + rulers for concentric circles", "Illusion example cards (printed)"]
          }
        ]
      }
    },
    week3: {
      mon: {
        format: "linear", title: "Sports Science Kickoff",
        phases: [
          {
            time: "10:45–11:00", duration: "10 min", emoji: "&#127942;", label: "What is Sports Science?",
            steps: [
              "Gather campers in a circle. Ask: 'What is your favorite sport? What makes athletes great?'",
              "Introduce the concept: 'Every sport is secretly full of SCIENCE — gravity, force, friction, aerodynamics!'",
              "Name each letter: S — Speed science. T — Teamwork strategy. E — Energy + endurance. A — Angles + aim. M — Math + measurement.",
              "Tease the week: 'This week we'll test throwing power, design our own sport, and experiment with force.'",
              "Transition: 'Let's warm up our bodies AND our brains for Sports Science!'"
            ],
            materials: ["Sports equipment display (ball, cone, rope)", "S-T-E-A-M poster for sports context"]
          },
          {
            time: "11:00–11:15", duration: "15 min", emoji: "&#129488;", label: "Human Body Movement Circuit",
            steps: [
              "5-station circuit, 2 minutes each: balance on one foot · jumping jacks count + record · farthest reach from a seated position · reaction time test (drop a ruler and catch) · grip strength (squeeze a rolled sock).",
              "Record results on a tally sheet — this is YOUR sports science baseline data.",
              "Ask after each: 'What MUSCLE did you use? What FORCE made that move?'",
              "Teaching moment: 'Athletes train these exact things — and scientists MEASURE them to help athletes improve.'"
            ],
            materials: ["Ruler (1 per pair)", "Rolled socks (grip test)", "Tally recording sheets", "Pencils", "Stopwatch or timer app", "Tape for balance spots"]
          },
          {
            time: "11:15–11:50", duration: "35 min", emoji: "&#127992;", label: "Force + Distance Science Experiments",
            steps: [
              "Station 1 — Throw Science: underhand vs. overhand — which travels farther? Mark landing spots with chalk or tape and measure.",
              "Station 2 — Kick Physics: kick a ball from 3 different distances. Does force change the landing spot?",
              "Station 3 — Spin Science: spin a ball with different amounts of spin — does it curve? Track the path on paper.",
              "Record all data: distance + force used (light / medium / hard) + result.",
              "Reflection: 'What force made the ball go farthest? What would change the result tomorrow?'"
            ],
            materials: ["Foam balls (3–4)", "Measuring tape or chalk for marking distances", "Data recording sheets", "Cones for targets", "Pencils"],
            note: "Run outdoors or in a large indoor space. Ensure clear boundaries and rotate groups every 8 minutes."
          }
        ]
      },
      tue: {
        format: "rotation", title: "Design Your Game + Cardboard Pinball",
        rotateTime: "11:20 AM",
        groups: [
          {
            label: "Activity A", emoji: "&#127919;", title: "Design Your Own Olympiad Game",
            phases: [
              { label: "Intro", duration: "5 min", steps: ["'Every sport you love was INVENTED by someone — today YOU are the inventors!'", "Your game needs: a name, 2–4 players, 1 piece of equipment, a goal, and 3 rules.", "Show example: 'Cone Tag' — run, dodge cones, touch the flag without getting tagged."] },
              { label: "Planning", duration: "5 min", steps: ["Each group fills out a Game Design Sheet: name · equipment · how to win · 3 rules.", "Specialist: 'Is it fair? Can everyone play? How do you score?'"] },
              { label: "Build + Test", duration: "15 min", steps: ["Set up the game using available equipment (cones, tape lines, balls, hoops).", "Play a quick test round — adjust any rules that don't work.", "Write down the final rules clearly."] },
              { label: "Teach It", duration: "5 min", steps: ["One group teaches their game to the group in 60 seconds.", "'What's the hardest rule to explain? What would make it more fun?'"] }
            ],
            materials: ["Game Design Sheet (printed)", "Cones", "Tape or chalk for lines", "Foam balls", "Hula hoops", "Pencils"]
          },
          {
            label: "Activity B", emoji: "&#127299;", title: "Cardboard Obstacle Pinball Machine",
            phases: [
              { label: "Intro", duration: "5 min", steps: ["'Engineering challenge: build a ramp + obstacle course that guides a ball from START to FINISH using only cardboard and tape!'", "Show a simple example: a tilted cardboard ramp with 2 bumpers."] },
              { label: "Planning", duration: "5 min", steps: ["Sketch the ramp layout on paper: how many bumpers, angle of tilt, where is the target.", "Decide: will the ball roll, bounce, or slide?"] },
              { label: "Build", duration: "15 min", steps: ["Build using cardboard strips, tape, and cups as bumpers.", "Test the ball's path after each piece is added — adjust as needed.", "Engineering rule: if it doesn't work, change ONE thing at a time."] },
              { label: "Final Run", duration: "5 min", steps: ["Each group demonstrates their machine — time how long the ball takes to reach the goal.", "'What was hardest to engineer? What surprised you?'"] }
            ],
            materials: ["Cardboard strips (pre-cut, various lengths)", "Masking tape", "Small foam ball or marble", "Paper cups (bumpers)", "Books or binders (for tilt/slope)", "Stopwatch"]
          }
        ]
      },
      wed: {
        format: "rotation", title: "Throwing Science + Balance Challenge",
        rotateTime: "11:20 AM",
        groups: [
          {
            label: "Activity A", emoji: "&#127987;&#65039;", title: "Science of Throwing + Catching",
            phases: [
              { label: "Intro", duration: "5 min", steps: ["'Did you know throwing a ball is PHYSICS? Force, angle, and release point all change where it lands!'", "Demo: throw a ball with different angles — high arc vs. flat throw. Ask: 'Which went farther?'"] },
              { label: "Experiment", duration: "15 min", steps: ["Test 3 throwing angles (low/medium/high) and mark landing spots with numbered cones.", "Repeat each 3 times. Record the average distance on the data sheet.", "Underhand vs. overhand test: which is more accurate to a target?"] },
              { label: "Catching Science", duration: "5 min", steps: ["Test reaction time: partner tosses, other camper catches with one hand then the other.", "Record which hand is faster. 'Why do you think your dominant hand is better?'"] },
              { label: "Reflection", duration: "5 min", steps: ["'What angle threw farthest? What changed your accuracy?'", "Connection: 'This is how coaches use video + data to train athletes!'"] }
            ],
            materials: ["Foam balls (1 per pair)", "Numbered cones", "Measuring tape", "Data recording sheet", "Pencils"]
          },
          {
            label: "Activity B", emoji: "&#9878;&#65039;", title: "Balance + Core Challenge Stations",
            phases: [
              { label: "Intro", duration: "5 min", steps: ["'Balance is the secret skill of EVERY sport — gymnasts, soccer players, skaters all need it.'", "Test right now: stand on one foot. How long can you hold it?"] },
              { label: "Station Rotation", duration: "15 min", steps: ["Station 1 — One-foot balance: eyes open vs. eyes closed. Time each. Record.", "Station 2 — Balance beam walk: walk a tape line heel-to-toe without stepping off.", "Station 3 — Plank hold: how many seconds can you hold a plank? Count together.", "Station 4 — Slow-motion race: walk as slowly as possible from cone to cone — who is last?"] },
              { label: "Data Collection", duration: "5 min", steps: ["Record all results. Rank: which station was hardest? Which improved after 2 tries?"] },
              { label: "Reflection", duration: "5 min", steps: ["'Which muscle helped the most? What body part is your 'balance center'?'", "Answer: 'Your INNER EAR + your CORE work together to keep you balanced!'"] }
            ],
            materials: ["Masking tape line (balance beam)", "Stopwatch", "Balance recording sheet", "Pencils", "Optional: balance boards or wobble cushions"]
          }
        ]
      },
      thu: {
        format: "rotation", title: "Invent Your Sport + Sports Stats Lab",
        rotateTime: "11:20 AM",
        groups: [
          {
            label: "Activity A", emoji: "&#129351;", title: "Invent Your Own Sport",
            phases: [
              { label: "Intro", duration: "5 min", steps: ["'This is the final boss challenge of Sports Science week: you are going to INVENT a brand-new sport that the whole world could play someday.'", "Requirements: team of 2–6, 1 unique piece of equipment, scoring system, 5 official rules."] },
              { label: "Planning", duration: "5 min", steps: ["Fill out the Sport Design Blueprint: sport name · equipment · goal · how to score · 5 rules · team name.", "Specialist: 'Is it safe? Is it fair? Can ALL ages play it?'"] },
              { label: "Build + Play", duration: "15 min", steps: ["Set up the sport using available equipment and tape/cone boundaries.", "Play 2–3 rounds. Adjust rules after round 1 if something isn't fair or fun."] },
              { label: "Present", duration: "5 min", steps: ["Present the sport: name, rules, a 30-second live demo.", "'What would you need to make this a REAL sport played in schools?'"] }
            ],
            materials: ["Sport Design Blueprint sheet", "Cones, tape, foam balls, hula hoops", "Pencils for rules writing", "Team name signs (blank cards + markers)"]
          },
          {
            label: "Activity B", emoji: "&#128202;", title: "Sports Stats Lab",
            phases: [
              { label: "Intro", duration: "5 min", steps: ["'Every pro team has a DATA scientist who tracks player stats — today you are that scientist!'", "Show a simple sports stat table: player name · shots taken · shots made · percentage."] },
              { label: "Data Collection", duration: "15 min", steps: ["Each camper takes 10 shots/throws/kicks at a target from a set distance.", "Partner records: how many went in? How many missed? Calculate percentage.", "Try 2 rounds: standing vs. moving. Does it change your accuracy?"] },
              { label: "Graph It", duration: "10 min", steps: ["Plot results on a bar graph: camper names on X-axis, score on Y-axis.", "Color the bars using team colors. Add a title: 'Our Sports Stats Lab Results.'"] },
              { label: "Reflection", duration: "5 min", steps: ["'Who improved most between round 1 and round 2? WHY?'", "'How do coaches use data like this to help athletes?'"] }
            ],
            materials: ["Target (hula hoop, cone, box)", "Foam balls (1 per camper)", "Stats recording sheet", "Bar graph paper", "Colored pencils", "Ruler", "Pencils"]
          }
        ]
      }
    },
    week4: {
      mon: {
        format: "linear", title: "Kitchen Science Kickoff",
        phases: [
          {
            time: "10:45–11:00", duration: "10 min", emoji: "&#128104;&#8205;&#127859;", label: "What is Kitchen Science?",
            steps: [
              "Gather campers. Hold up a lemon and a box of baking soda: 'Everything in a kitchen is a CHEMICAL — and when chemicals meet, SCIENCE happens!'",
              "This week is Little Chefs, Big Flavors — we cook, taste, mix, and investigate food using ALL our STEAM skills.",
              "Quick poll: 'Who cooks at home? Who has seen something bubble in the kitchen?'",
              "Tease the week: volcanoes, density towers, seed science, and an assembly line kitchen challenge.",
              "Safety rules: wash hands before every activity · ask before tasting · handle sharp tools only with a counselor."
            ],
            materials: ["Lemon + baking soda for demo", "Hand sanitizer station", "Kitchen safety rules poster"]
          },
          {
            time: "11:00–11:15", duration: "15 min", emoji: "&#127778;", label: "Density Jar Investigation",
            steps: [
              "Give each pair a clear cup. Add in layers: honey → dish soap → water → vegetable oil → rubbing alcohol.",
              "Do NOT stir — observe the layers forming.",
              "Ask: 'Why do they stay separate? Which is heaviest? Lightest?'",
              "Drop in a small object (coin, grape, raisin). Which layer does it sink to?",
              "Teaching moment: 'Density = how tightly packed the molecules are. Heavy things SINK, light things FLOAT — even in liquid!'"
            ],
            materials: ["Clear plastic cups (1 per pair)", "Honey, dish soap, water (colored), vegetable oil, rubbing alcohol", "Droppers", "Small objects to drop (coin, grape, raisin, pom-pom)"]
          },
          {
            time: "11:15–11:50", duration: "35 min", emoji: "&#127755;", label: "Baking Soda Volcano Challenge",
            steps: [
              "Hook: 'When baking soda meets vinegar, a CHEMICAL REACTION happens — CO₂ gas is released so fast it looks like a real eruption!'",
              "Each group builds a volcano shape using clay or playdough around a small cup.",
              "Add 2 tablespoons baking soda inside the cup. Add a few drops of food coloring.",
              "Pour vinegar in — WATCH THE ERUPTION. Record: 'How long did it last? What color was it?'",
              "Investigation: test variables — more baking soda? Warm vs. cold vinegar? Add dish soap?",
              "Reflection: 'What is this reaction called? What are the two products it creates? (CO₂ gas + water)'"
            ],
            materials: ["Clay or playdough (1 small ball per group)", "Small plastic cups (volcano cores)", "Baking soda (1 box)", "White vinegar (1 bottle)", "Food coloring", "Dish soap", "Measuring spoons", "Newspaper for table cover"],
            note: "Work on trays or newspaper — this gets messy! Have paper towels ready. Safety: food-safe vinegar only."
          }
        ]
      },
      tue: {
        format: "rotation", title: "Rainbow Fruit Kebabs + Color Science",
        rotateTime: "11:20 AM",
        groups: [
          {
            label: "Activity A", emoji: "&#127827;", title: "Rainbow Fruit Kebabs — Color Your Plate!",
            phases: [
              { label: "Intro", duration: "5 min", steps: ["'Chefs use COLOR to make food look delicious — eating a rainbow means eating NUTRIENTS from every color!'", "Name the rainbow: Red (strawberries) · Orange (cantaloupe) · Yellow (pineapple) · Green (grapes) · Blue/Purple (blueberries).", "Today you are designing AND assembling a rainbow kebab!"] },
              { label: "Design Planning", duration: "5 min", steps: ["Draw your kebab design on a planning sheet — what order will the colors go? How will it look?", "Specialist: 'What color is hardest to find in food? Hint: blue is RARE in nature!'"] },
              { label: "Assembly", duration: "15 min", steps: ["Wash hands thoroughly. Use a blunt skewer or straw to assemble the fruit in rainbow order.", "Each kebab must have at least 5 different colors.", "Specialty challenge: make a pattern (AB, ABC, ABCD) using fruit colors."] },
              { label: "Taste + Reflect", duration: "5 min", steps: ["Share and taste! 'Which color tastes sweetest? Which has the strongest flavor?'", "Connection: 'Different colored foods have different vitamins — eating a rainbow is eating a variety of nutrients!'"] }
            ],
            materials: ["Strawberries, cantaloupe, pineapple, green grapes, blueberries (pre-washed + cut)", "Blunt skewers or thick straws", "Paper plates", "Napkins", "Planning sheets + pencils", "Hand sanitizer", "Allergy check list"]
          },
          {
            label: "Activity B", emoji: "&#129514;", title: "pH Color Science — Red Cabbage Lab",
            phases: [
              { label: "Intro", duration: "5 min", steps: ["'This purple liquid is a SECRET pH indicator — it changes color when it touches acids or bases!'", "Show the red cabbage juice: purple. 'What do you think will happen when I add lemon juice?'", "Introduce vocabulary: ACID (sour, like lemon) vs. BASE (soapy, like baking soda)."] },
              { label: "Testing Round 1", duration: "10 min", steps: ["Add cabbage juice to small cups. Test: lemon juice · vinegar · water · baking soda solution · milk.", "Record color changes: acids turn PINK, bases turn GREEN or YELLOW, neutral stays PURPLE.", "Predict before testing each one."] },
              { label: "Testing Round 2", duration: "10 min", steps: ["Test mystery liquids (labeled A, B, C). Record color changes and identify: acid, base, or neutral?", "Create a pH color chart by arranging results from most acidic (pink) to most basic (green)."] },
              { label: "Reflection", duration: "5 min", steps: ["'Which common food was most acidic? Most basic?'", "'How do chefs use pH? Baking soda in cookies helps them RISE because it reacts with acid in buttermilk!'"] }
            ],
            materials: ["Red cabbage juice (pre-made: boil cabbage, strain)", "Small clear cups (6 per group)", "Lemon juice, white vinegar, water, baking soda solution, milk", "Droppers", "pH observation chart", "Pencils"]
          }
        ]
      },
      wed: {
        format: "rotation", title: "Seed + Plant Science + Mini Terrariums",
        rotateTime: "11:20 AM",
        groups: [
          {
            label: "Activity A", emoji: "&#127807;", title: "Seed Science — Plant, Label, Predict",
            phases: [
              { label: "Intro", duration: "5 min", steps: ["'Every plant on Earth started as a tiny seed — today you will start a plant that YOU can take home at the end of the week!'", "Show the parts of a seed: seed coat, embryo, food storage.", "Ask: 'What does a seed need to grow? Light · water · air · soil.'"] },
              { label: "Plant Your Seed", duration: "15 min", steps: ["Fill a clear plastic cup ¾ with potting soil.", "Press 2–3 seeds (bean, sunflower, or herb) against the side of the cup where they're visible.", "Cover with a thin layer of soil. Water gently — soil should be damp, not soaked.", "Label with name + date + seed type."] },
              { label: "Predict + Record", duration: "5 min", steps: ["Draw a prediction: 'What will your plant look like in 3 days? 1 week?'", "Record starting conditions: amount of light, amount of water.", "Place cups in the designated sunny window spot."] },
              { label: "Reflection", duration: "5 min", steps: ["'What would happen if we gave it NO water? Too much water?'", "'What is the green stuff that grows from seeds called? (Sprout / seedling!)'"] }
            ],
            materials: ["Clear plastic cups (1 per camper)", "Potting soil", "Fast-germinating seeds (bean, sunflower, or basil)", "Watering cups", "Prediction record sheet + pencils", "Permanent markers for labeling"]
          },
          {
            label: "Activity B", emoji: "&#129716;", title: "Mini Terrarium Build",
            phases: [
              { label: "Intro", duration: "5 min", steps: ["'A terrarium is a tiny ecosystem you can hold in your hands! It has soil, plants, water, and air — everything a miniature world needs.'", "Show a completed example. Ask: 'What layer goes at the bottom? Why?'"] },
              { label: "Layer Assembly", duration: "15 min", steps: ["Layer 1: small pebbles at the bottom (drainage)", "Layer 2: activated charcoal sprinkle (keeps it fresh)", "Layer 3: potting soil (2–3 inches)", "Layer 4: plant a small succulent, moss, or herb cutting", "Layer 5: decorate with small rocks, bark, or tiny figurines"] },
              { label: "Name + Design", duration: "5 min", steps: ["Name your terrarium ecosystem. Write it on a mini flag and plant it in the soil.", "Add one creative element that tells a story about the 'world' inside."] },
              { label: "Care Instructions", duration: "5 min", steps: ["Write care instructions: how often to water, how much light it needs.", "'If you seal the lid, it creates a water cycle inside — it rains on itself!'"] }
            ],
            materials: ["Clear containers with lids (mason jars, plastic cups with lids)", "Small pebbles", "Activated charcoal", "Potting soil", "Small succulents / moss / herb cuttings", "Decorative rocks, bark, mini figurines", "Mini flag sticks + markers"]
          }
        ]
      },
      thu: {
        format: "rotation", title: "Ants on a Log Assembly Line + Recipe Math",
        rotateTime: "11:20 AM",
        groups: [
          {
            label: "Activity A", emoji: "&#129406;", title: "Ants on a Log — Team Chef Assembly Line",
            phases: [
              { label: "Intro", duration: "5 min", steps: ["'In a professional kitchen, EVERY chef has one job — and the whole team works together to get food out fast. Today you run a real assembly line kitchen!'", "Explain ants on a log: celery + peanut butter + raisins (the ants!).", "Safety check: allergy list confirmed before starting. Substitute sunflower butter if needed."] },
              { label: "Assembly Line Setup", duration: "5 min", steps: ["Assign roles: washer · cutter (counselor only) · spreader · placer · plater · quality checker.", "Each station has exactly ONE job.", "Specialist: 'In a real kitchen, what happens if one person falls behind?'"] },
              { label: "Run the Line", duration: "15 min", steps: ["Wash hands. Start the assembly line — time how long it takes to make 10 portions.", "Run it twice: round 1 for practice, round 2 trying to beat your time.", "Quality checker approves each plate before it goes to the 'customer.'"] },
              { label: "Taste + Reflect", duration: "5 min", steps: ["Eat! 'Which job was hardest? Which was most important?'", "'How is this like a factory? How is it like a sports team?'"] }
            ],
            materials: ["Celery stalks (pre-washed)", "Peanut butter or sunflower butter", "Raisins", "Butter knives (safe, for spreading)", "Paper plates + napkins", "Allergy checklist", "Timer", "Hand sanitizer station"]
          },
          {
            label: "Activity B", emoji: "&#129518;", title: "Recipe Math — Double It, Half It!",
            phases: [
              { label: "Intro", duration: "5 min", steps: ["'Every chef uses math EVERY DAY — if a recipe serves 4 but you need to feed 8, you have to DOUBLE it. Too much food? HALVE it!'", "Show a simple recipe: 2 cups flour, 1 egg, ½ cup sugar, 1 tsp vanilla."] },
              { label: "Math Challenge Round 1", duration: "10 min", steps: ["Using the base recipe, calculate: if we double it, how much flour? How many eggs?", "Work on recipe math sheets. Use fractions and multiplication.", "Check answers with a partner before writing them on the 'scaled recipe card.'"] },
              { label: "Build a New Recipe", duration: "10 min", steps: ["In groups, create your own imaginary recipe for a new snack (real or invented).", "It must have: at least 4 ingredients with specific measurements.", "Scale it up to feed 20 people — show your math work."] },
              { label: "Present", duration: "5 min", steps: ["Each group reads their recipe aloud. Audience guesses: what would it taste like?", "'What measurement did you use most? What fraction was hardest?'"] }
            ],
            materials: ["Recipe math worksheets", "Base recipe card (printed, 1 per camper)", "Pencils", "Rulers (for measuring units visually)", "Measuring cups + spoons (for hands-on reference)", "Blank 'scaled recipe cards' (half-sheet, each group gets 2)"]
          }
        ]
      }
    }
  };

  // ---- Idea Lab renderer — day-aware logistics view ----
  const renderIdeaLabBlock = (weekKey, dayKey) => {
    const entry = (IDEA_LAB_LOGISTICS[weekKey] || {})[dayKey];
    const uid = `idea-lab-${weekKey}-${dayKey}`;

    if (!entry) {
      return `
        <section class="segment theme-lavender seg-accordion">
          <button class="seg-head seg-toggle" aria-expanded="false" aria-controls="${uid}" onclick="${ACCORDION_ONCLICK}">
            <div class="seg-icon" aria-hidden="true">&#128300;</div>
            <div class="seg-titles">
              <span class="seg-eyebrow">Idea Lab &#183; 10:45 &#8211; 11:50 AM</span>
              <h2 class="seg-title">Idea Lab</h2>
            </div>
            <span class="seg-time">10:45 &#8211; 11:50 AM</span>
            <span class="seg-caret">&#9660;</span>
          </button>
          <div id="${uid}" class="seg-body" hidden>
            <div class="seg-notice">No Idea Lab scheduled for this day.</div>
          </div>
        </section>`;
    }

    let bodyHtml = "";

    if (entry.format === "linear") {
      const phasesHtml = entry.phases.map((p, i) => {
        const steps = p.steps.map(s => `<li>${escapeHTML(s)}</li>`).join("");
        const mats  = p.materials ? `
          <div class="il-phase-mats-label">&#128230; Materials</div>
          <ul class="il-phase-mats">${p.materials.map(m => `<li>${escapeHTML(m)}</li>`).join("")}</ul>` : "";
        const note  = p.note ? `<div class="il-phase-note">&#9888;&#65039; ${escapeHTML(p.note)}</div>` : "";
        return `
          <div class="il-phase il-phase--${i === 0 ? "open" : i === entry.phases.length - 1 ? "main" : "mid"}">
            <div class="il-phase-header">
              <span class="il-phase-emoji">${p.emoji}</span>
              <div class="il-phase-title-group">
                <span class="il-phase-label">${escapeHTML(p.label)}</span>
                <span class="il-phase-time">${escapeHTML(p.time)} &nbsp;&#183;&nbsp; ${escapeHTML(p.duration)}</span>
              </div>
            </div>
            <div class="il-phase-body">
              <ol class="il-phase-steps">${steps}</ol>
              ${mats}${note}
            </div>
          </div>`;
      }).join("");

      bodyHtml = `<div class="il-linear-body">${phasesHtml}</div>`;

    } else {
      const [gA, gB] = entry.groups;
      const makeGroup = (g) => {
        const phasesHtml = g.phases.map(p => {
          const steps = p.steps.map(s => `<li>${escapeHTML(s)}</li>`).join("");
          const mats  = p.materials ? `<ul class="il-rot-mats">${p.materials.map(m => `<li>${escapeHTML(m)}</li>`).join("")}</ul>` : "";
          return `
            <div class="il-rot-phase">
              <div class="il-rot-phase-label">${escapeHTML(p.label)} <span class="il-rot-phase-dur">${escapeHTML(p.duration)}</span></div>
              <ol class="il-phase-steps">${steps}</ol>
              ${mats}
            </div>`;
        }).join("");
        return `
          <div class="il-rot-col">
            <div class="il-rot-col-header">
              <span class="il-rot-col-emoji">${g.emoji}</span>
              <div>
                <div class="il-rot-col-badge">${escapeHTML(g.label)}</div>
                <div class="il-rot-col-title">${escapeHTML(g.title)}</div>
              </div>
            </div>
            <div class="il-rot-phases">${phasesHtml}</div>
          </div>`;
      };

      bodyHtml = `
        <div class="il-rotation-body">
          <div class="il-rotation-note">
            &#128256; Campers split into two groups &#8212; each group runs one activity simultaneously.
            Groups rotate at <strong>${escapeHTML(entry.rotateTime)}</strong> so every camper experiences both workshops.
            ACE Interns remain at their station and facilitate the same activity twice.
          </div>
          <div class="il-rotation-grid">
            ${makeGroup(gA)}
            ${makeGroup(gB)}
          </div>
        </div>`;
    }

    return `
      <section class="segment theme-lavender seg-accordion">
        <button class="seg-head seg-toggle" aria-expanded="false" aria-controls="${uid}" onclick="${ACCORDION_ONCLICK}">
          <div class="seg-icon" aria-hidden="true">&#128300;</div>
          <div class="seg-titles">
            <span class="seg-eyebrow">Idea Lab &#183; 10:45 &#8211; 11:50 AM</span>
            <h2 class="seg-title">${escapeHTML(entry.title)}</h2>
          </div>
          <span class="seg-time">10:45 &#8211; 11:50 AM</span>
          <span class="seg-caret">&#9660;</span>
        </button>
        <div id="${uid}" class="seg-body" hidden>${bodyHtml}</div>
      </section>`;
  };

  // ---- Community Builders / P.E. — inline curriculum plan + collapsible game library ----
  const renderCommunityPEBlock = (dayKey) => {
    const plan    = PE_BY_DAY[dayKey] || PE_BY_DAY.mon;
    const steps   = plan.steps.map(s => `<li>${escapeHTML(s)}</li>`).join("");
    const bId     = `inline-cb-${dayKey}`;
    const gId     = `inline-pg-${dayKey}`;
    const builders = PE_GAMES.communityBuilders.map(renderPeCard).join("");
    const games    = PE_GAMES.peGames.map(renderPeCard).join("");
    const bodyHtml = `
      <div class="pe-inline-body">
        <div class="pe-curriculum-card pe-curriculum-card--inline">
          <div class="pe-curriculum-card-header">
            <span class="pe-curriculum-emoji">${plan.emoji}</span>
            <div class="pe-curriculum-card-text">
              <span class="pe-curriculum-title">${escapeHTML(plan.title)}</span>
              <span class="pe-curriculum-desc">${escapeHTML(plan.desc)}</span>
            </div>
          </div>
          <div class="pe-curriculum-steps-label">HOW TO RUN IT</div>
          <ol class="pe-curriculum-steps">${steps}</ol>
        </div>
        <div class="pe-inline-library-label">&#128218; Games Library &amp; Community Builders</div>
        <div>
          <button class="pe-section-toggle" aria-expanded="false" aria-controls="${bId}"
            onclick="this.setAttribute('aria-expanded',this.getAttribute('aria-expanded')==='true'?'false':'true');document.getElementById('${bId}').hidden=this.getAttribute('aria-expanded')!=='true';this.querySelector('.pe-toggle-arrow').textContent=this.getAttribute('aria-expanded')==='true'?'\u25b2':'\u25bc';">
            🤝 Community Builders <span class="pe-toggle-arrow">▼</span>
          </button>
          <div id="${bId}" class="pe-section-body" hidden>
            <div class="pe-grid">${builders}</div>
          </div>
        </div>
        <div>
          <button class="pe-section-toggle" aria-expanded="false" aria-controls="${gId}"
            onclick="this.setAttribute('aria-expanded',this.getAttribute('aria-expanded')==='true'?'false':'true');document.getElementById('${gId}').hidden=this.getAttribute('aria-expanded')!=='true';this.querySelector('.pe-toggle-arrow').textContent=this.getAttribute('aria-expanded')==='true'?'\u25b2':'\u25bc';">
            &#9917; P.E. Games for Ages 5&#8211;11 <span class="pe-toggle-arrow">▼</span>
          </button>
          <div id="${gId}" class="pe-section-body" hidden>
            <div class="pe-grid">${games}</div>
          </div>
        </div>
      </div>`;
    return `
      <section class="segment theme-teal seg-accordion">
        <button class="seg-head seg-toggle" aria-expanded="false" aria-controls="community-pe-body-${dayKey}" onclick="${ACCORDION_ONCLICK}">
          <div class="seg-icon" aria-hidden="true">&#129309;</div>
          <div class="seg-titles">
            <span class="seg-eyebrow">Daily Routine</span>
            <h2 class="seg-title">Community Builders / P.E.</h2>
          </div>
          <span class="seg-time">12:30 &#8211; 1:30 PM</span>
          <span class="seg-caret">&#9660;</span>
        </button>
        <div id="community-pe-body-${dayKey}" class="seg-body" hidden>${bodyHtml}</div>
      </section>`;
  };

  // ---- Craft Corner Rotations — Rotation 1 / Break / Rotation 2 ----
  const renderCraftCornerRotations = (dayId) => {
    const uid = `craft-rotations-body-${dayId}`;
    const makeGroup = (activities) => activities.map(act => {
      const steps = act.steps.map(s => `<li>${escapeHTML(s)}</li>`).join("");
      const supps = act.supplies.map(s => `<li>${escapeHTML(s)}</li>`).join("");
      return `<div class="rotation-activity">
        <span class="rotation-act-badge">${escapeHTML(act.badge)}</span>
        <h4 class="rotation-act-title">${escapeHTML(act.title)}</h4>
        <ol class="rotation-act-steps">${steps}</ol>
        <div class="rotation-supplies-label">&#128230; Supplies</div>
        <ul class="rotation-supplies-list">${supps}</ul>
      </div>`;
    }).join("");

    const craftHtml   = makeGroup(CRAFT_CORNER_ACTIVITIES);
    const digitalHtml = makeGroup(DIGITAL_LITERACY_ACTIVITIES);

    const rotationCols = (aLabel, aHtml, bLabel, bHtml) => `
      <div class="rotation-cols">
        <div class="rotation-group">
          <div class="rotation-group-header group-a">
            <span class="rotation-group-badge">Group A</span>
            <span class="rotation-group-title">${aLabel}</span>
          </div>
          <div class="rotation-group-body">${aHtml}</div>
        </div>
        <div class="rotation-group">
          <div class="rotation-group-header group-b">
            <span class="rotation-group-badge">Group B</span>
            <span class="rotation-group-title">${bLabel}</span>
          </div>
          <div class="rotation-group-body">${bHtml}</div>
        </div>
      </div>`;

    const bodyHtml = `
      <div class="craft-rotations-body">
        <div class="craft-rotation-slot">
          <div class="craft-rotation-slot-header">
            <span class="craft-rotation-slot-num">Rotation 1</span>
            <span class="craft-rotation-slot-time">1:30 PM &#8211; 2:30 PM</span>
          </div>
          ${rotationCols("&#9986;&#65039; Craft Corner &#8212; Scrapbooking", craftHtml, "&#128187; Digital Literacy Games", digitalHtml)}
        </div>

        <div class="craft-rotation-break">
          <span class="craft-rotation-break-icon">&#128701;</span>
          <div class="craft-rotation-break-text">
            <strong>Bathroom / Transition Break</strong>
            <span>2:30 PM &#8211; 2:45 PM</span>
          </div>
        </div>

        <div class="craft-rotation-slot">
          <div class="craft-rotation-slot-header">
            <span class="craft-rotation-slot-num">Rotation 2</span>
            <span class="craft-rotation-slot-time">2:45 PM &#8211; 3:45 PM</span>
          </div>
          ${rotationCols("&#128187; Digital Literacy Games", digitalHtml, "&#9986;&#65039; Craft Corner &#8212; Scrapbooking", craftHtml)}
        </div>
      </div>`;

    return `
      <section class="segment theme-lavender seg-accordion">
        <button class="seg-head seg-toggle" aria-expanded="false" aria-controls="${uid}" onclick="${ACCORDION_ONCLICK}">
          <div class="seg-icon" aria-hidden="true">&#9986;&#65039;</div>
          <div class="seg-titles">
            <span class="seg-eyebrow">Afternoon Block</span>
            <h2 class="seg-title">Craft Corner Rotations</h2>
          </div>
          <span class="seg-time">1:30 PM &#8211; 3:45 PM</span>
          <span class="seg-caret">&#9660;</span>
        </button>
        <div id="${uid}" class="seg-body" hidden>${bodyHtml}</div>
      </section>`;
  };

  // ---- Digital Literacy approved websites ----
  const DIGITAL_LITERACY_SITES = [
    { emoji: "🎮", title: "PBS Kids Games",           url: "https://pbskids.org/games",                    desc: "Educational games from Curious George, Wild Kratts, and more!" },
    { emoji: "🎮", title: "ABCya Games",              url: "https://www.abcya.com",                         desc: "Fun learning games for every grade — reading, math, art, and more." },
    { emoji: "🎮", title: "Coolmath Games",           url: "https://www.coolmathgames.com",                 desc: "Strategy, logic, and puzzle games that are actually fun to play!" },
    { emoji: "🎮", title: "Poki Games",               url: "https://poki.com",                              desc: "Hundreds of free browser games — action, sports, puzzles, and more." },
    { emoji: "🌎", title: "National Geographic Kids", url: "https://kids.nationalgeographic.com/games",     desc: "Science, animals, and exploration games from the NatGeo kids team." },
    { emoji: "🏰", title: "Disney Games",             url: "https://games.disney.com",                      desc: "Play games featuring your favorite Disney and Pixar characters!" },
    { emoji: "✏️", title: "Highlights Kids",          url: "https://www.highlightskids.com/games",          desc: "Brain games, hidden pictures, and creative activities for all ages." },
    { emoji: "💻", title: "Scratch Jr",               url: "https://www.scratchjr.org",                     desc: "Create your own interactive stories and games — coding for ages 5–7!" }
  ];

  // ---- Shared cleanup expectations (Craft Corner) ----
  const CRAFT_CLEANUP_STEPS = [
    "Throw away all scraps and wrapper materials in the trash bin.",
    "Cap and sort all markers, crayons, and pens back into their containers.",
    "Complete your journal page and add it to your camper folder.",
    "Return all craft materials to their labeled bins.",
    "Push in your chair and wait quietly for the rotation signal."
  ];

  // ---- Enrichment Specialist notes (shared for all Tue/Thu sessions) ----
  const SPECIALIST_NOTES = {
    before: [
      "Print camper journal pages for the day and place them at craft stations.",
      "Prep craft materials in labeled bins — one bin per table group.",
      "Charge all laptops and open / bookmark all 8 approved websites.",
      "Set up Group A and Group B station signs at each area.",
      "Place camper folders on tables before campers arrive."
    ],
    during: [
      "Split campers clearly into Group A (crafts) and Group B (laptops).",
      "Explain both rotations before starting — show what each station looks like.",
      "Start a visible timer for each 60-minute rotation block.",
      "Give a 5-minute cleanup warning before each rotation ends.",
      "Monitor laptop browsing, sound levels, and safe website use.",
      "Collect completed journal pages and store in camper folders."
    ],
    after: [
      "Collect all remaining journal pages and store by camper name.",
      "Plug all laptops back in to charge for tomorrow.",
      "Reset craft materials — sort, re-label, and restock bins.",
      "Wipe tables if paint or glue was used.",
      "Prepare tomorrow's materials and print any needed journal pages."
    ]
  };

  // ---- Craft Corner + Digital Literacy (Tue/Thu afternoon rotation) ----
  const renderCraftCorner = (weekKey, dayKey) => {
    const craft = (CRAFT_BY_WEEK_DAY[weekKey] || {})[dayKey] || CRAFT_BY_WEEK_DAY.week1.tue;
    const uid   = `cc-${weekKey}-${dayKey}`;

    const craftSteps = [
      `<li>${escapeHTML("Write your name and today's date on your journal page — set it aside to complete after your craft.")}</li>`,
      ...craft.steps.map(s => `<li>${escapeHTML(s)}</li>`),
      `<li>Complete the <strong>${escapeHTML(craft.journalConnection)}</strong> journal prompt when your craft is finished or drying.</li>`,
      `<li>${escapeHTML("Add your completed journal page to your camper folder.")}</li>`
    ].join("");

    const craftSupps = [...craft.supplies, "Printed camper journal page", "Pencils / markers for journal"]
      .map(s => `<li>${escapeHTML(s)}</li>`).join("");
    const cleanupHtml = CRAFT_CLEANUP_STEPS.map(s => `<li>${escapeHTML(s)}</li>`).join("");

    const craftColHtml = (groupLabel) => `
      <div class="cc-col cc-col-craft">
        <div class="cc-col-header">
          <span class="cc-col-icon">&#9986;&#65039;</span>
          <div class="cc-col-header-text">
            <span class="cc-col-group">${escapeHTML(groupLabel)} &#8212; Craft Corner + Camper Journal</span>
            <span class="cc-col-title">${escapeHTML(craft.badge)} ${escapeHTML(craft.title)}</span>
            <span class="cc-col-sub">${escapeHTML(craft.subtitle)}</span>
          </div>
        </div>
        <div class="cc-journal-card">
          <span class="cc-journal-icon">&#128221;</span>
          <div>
            <div class="cc-journal-label">Journal Connection</div>
            <div class="cc-journal-title">${escapeHTML(craft.journalConnection)}</div>
          </div>
        </div>
        <div class="cc-purpose-block">
          <span class="cc-purpose-label">&#127919; Purpose</span>
          <p class="cc-purpose-text">${escapeHTML(craft.purpose)}</p>
        </div>
        <div class="cc-section-label">&#128203; Instructions</div>
        <ol class="cc-steps">${craftSteps}</ol>
        <div class="cc-supplies-label">&#128230; Supplies</div>
        <ul class="cc-supplies-list">${craftSupps}</ul>
        <div class="cc-cleanup-label">&#129529; Cleanup Expectations</div>
        <ol class="cc-cleanup-list">${cleanupHtml}</ol>
      </div>`;

    const siteCardsHtml = DIGITAL_LITERACY_SITES.map(s => `
      <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="cc-dl-site-card">
        <span class="cc-dl-site-emoji">${s.emoji}</span>
        <div class="cc-dl-site-text">
          <div class="cc-dl-site-title">${escapeHTML(s.title)}</div>
          <div class="cc-dl-site-desc">${escapeHTML(s.desc)}</div>
        </div>
        <span class="cc-dl-site-arrow">&#8594;</span>
      </a>`).join("");

    const camperSteps = [
      "Open Chrome on your laptop.",
      "Choose one approved website from the list above.",
      "Use headphones if available — keep volume low.",
      "Stay on approved camp websites only.",
      "Work independently or with a partner sitting next to you.",
      "Ask a counselor if a game freezes or won't load.",
      "Close all tabs and push in your chair before the rotation signal."
    ].map(s => `<li>${escapeHTML(s)}</li>`).join("");

    const facilitatorItems = [
      "Demonstrate how to open websites before free play begins.",
      "Younger campers (ages 5–7) may need help navigating to sites and browser tabs.",
      "Encourage respectful collaboration — share screens, take turns.",
      "Monitor sound levels and safe browsing throughout the rotation.",
      "Allow campers to switch games if they get frustrated — flexibility is key.",
      "Keep the environment calm, structured, and fun."
    ].map(s => `<li>${escapeHTML(s)}</li>`).join("");

    const digitalColHtml = (groupLabel) => `
      <div class="cc-col cc-col-digital">
        <div class="cc-col-header">
          <span class="cc-col-icon">&#128187;</span>
          <div class="cc-col-header-text">
            <span class="cc-col-group">${escapeHTML(groupLabel)} &#8212; Digital Literacy</span>
            <span class="cc-col-title">&#127918; Computer Free Play</span>
            <span class="cc-col-sub">Safe websites &#183; partner collaboration &#183; digital exploration</span>
          </div>
        </div>
        <div class="cc-dl-sites">${siteCardsHtml}</div>
        <details class="cc-dl-accordion">
          <summary class="cc-dl-accordion-trigger">&#128203; Camper Instructions</summary>
          <ol class="cc-dl-instructions">${camperSteps}</ol>
        </details>
        <details class="cc-dl-accordion">
          <summary class="cc-dl-accordion-trigger">&#128101; Facilitator Notes</summary>
          <ul class="cc-dl-facilitator">${facilitatorItems}</ul>
        </details>
      </div>`;

    const makePhase = (label, items) => `
      <div class="cc-specialist-phase">
        <div class="cc-specialist-phase-label">${label}</div>
        <ul class="cc-specialist-list">${items.map(s => `<li>${escapeHTML(s)}</li>`).join("")}</ul>
      </div>`;

    const specialistNotesHtml = `
      <div class="cc-specialist-notes">
        <div class="cc-specialist-notes-header">
          <span>&#128203;</span>
          <span class="cc-specialist-notes-title">Enrichment Specialist Notes</span>
        </div>
        <div class="cc-specialist-cols">
          ${makePhase("&#9648; Before Program", SPECIALIST_NOTES.before)}
          ${makePhase("&#9654; During Program", SPECIALIST_NOTES.during)}
          ${makePhase("&#9724; End of Program", SPECIALIST_NOTES.after)}
        </div>
      </div>`;

    const bodyHtml = `
      <div class="cc-rotations">
        <div class="cc-rotation-block">
          <div class="cc-rot-header">
            <div class="cc-rot-header-left">
              <span class="cc-rot-label">Rotation 1</span>
              <span class="cc-rot-time">1:30 PM &#8211; 2:30 PM</span>
            </div>
            <span class="cc-rot-sub">Group A &#8594; Craft Corner + Camper Journal &nbsp;&#183;&nbsp; Group B &#8594; Digital Literacy</span>
          </div>
          <div class="cc-col-grid">
            ${craftColHtml("&#9995; Group A")}
            ${digitalColHtml("&#128187; Group B")}
          </div>
        </div>

        <div class="cc-break-bar">
          <span class="cc-break-icon">&#128699;</span>
          <div class="cc-break-text">
            <strong>Bathroom Break + Rotate</strong>
            <span>2:30 PM &#8211; 2:45 PM &nbsp;&#183;&nbsp; Groups switch stations</span>
          </div>
        </div>

        <div class="cc-rotation-block">
          <div class="cc-rot-header">
            <div class="cc-rot-header-left">
              <span class="cc-rot-label">Rotation 2</span>
              <span class="cc-rot-time">2:45 PM &#8211; 3:45 PM</span>
            </div>
            <span class="cc-rot-sub">Group B &#8594; Craft Corner + Camper Journal &nbsp;&#183;&nbsp; Group A &#8594; Digital Literacy</span>
          </div>
          <div class="cc-col-grid">
            ${craftColHtml("&#9995; Group B")}
            ${digitalColHtml("&#128187; Group A")}
          </div>
        </div>

        ${specialistNotesHtml}
      </div>`;

    return `
      <section class="segment theme-lavender seg-accordion">
        <button class="seg-head seg-toggle" aria-expanded="false" aria-controls="${uid}" onclick="${ACCORDION_ONCLICK}">
          <div class="seg-icon" aria-hidden="true">&#9986;&#65039;</div>
          <div class="seg-titles">
            <span class="seg-eyebrow">Afternoon Block &#183; 1:30 &#8211; 3:45 PM Rotation</span>
            <h2 class="seg-title">Craft Corner + Digital Literacy</h2>
          </div>
          <span class="seg-time">1:30 &#8211; 3:45 PM</span>
          <span class="seg-caret">&#9660;</span>
        </button>
        <div id="${uid}" class="seg-body" hidden>${bodyHtml}</div>
      </section>`;
  };

  // ---- Single "Afternoon Enrichment" accordion — content changes per day ----
  // ---- Park Day — Wednesday whole-group structured outdoor games ----
  const PARK_GAMES = [
    {
      emoji: "&#128678;", title: "Red Light Green Light",
      steps: [
        "One facilitator stands at the front as the \"traffic light.\"",
        "Campers line up shoulder to shoulder at the starting line.",
        "\"Green Light\" = walk or run forward. \"Red Light\" = freeze immediately.",
        "Any camper who moves during Red Light returns to the starting line.",
        "First camper to reach the facilitator wins — play 3 rounds!"
      ],
      skills: ["Listening", "Self-control", "Reaction speed"]
    },
    {
      emoji: "&#129416;", title: "Sharks & Minnows",
      steps: [
        "Select 2–3 campers as \"sharks\" — they stand in the middle of the field.",
        "Remaining campers are \"minnows\" lined up on one side of the field.",
        "On the signal, minnows run to the opposite side without getting tagged.",
        "Tagged minnows become sharks and join the middle.",
        "Continue until one minnow remains — that camper is the champion!"
      ],
      skills: ["Movement", "Agility", "Confidence"]
    },
    {
      emoji: "&#127937;", title: "Relay Races",
      steps: [
        "Divide campers into equal teams and set cones for start and finish lines.",
        "Campers run one at a time, tag the next teammate, then go to the back of the line.",
        "Variation A: hopping on one foot · Variation B: skipping.",
        "Variation C: crab walk · Variation D: backwards walk.",
        "Teams vote on their favorite variation for the final championship race!"
      ],
      skills: ["Teamwork", "Coordination", "Encouragement"]
    },
    {
      emoji: "&#129482;", title: "Freeze Dance",
      steps: [
        "Play upbeat music on the speaker — campers dance and move freely.",
        "When the music stops, EVERYONE freezes in their best pose.",
        "Campers who move during the freeze do 3 jumping jacks and rejoin.",
        "Play 5–8 rounds — make the music stops shorter and more surprising each time!"
      ],
      skills: ["Listening", "Creativity", "Body control"]
    },
    {
      emoji: "&#129698;", title: "Jump Rope Challenge",
      steps: [
        "Distribute jump ropes — campers start with individual practice jumps.",
        "Challenge Level 1: 10 jumps in a row without stopping.",
        "Challenge Level 2: partner jumps — two campers, one rope.",
        "Challenge Level 3: backwards jumps or max-speed round — count your personal best!"
      ],
      skills: ["Perseverance", "Coordination", "Confidence"]
    }
  ];

  const PARK_SPECIALIST_NOTES = {
    before: [
      "Set up cones and clearly mark park boundaries.",
      "Organize equipment bins — ropes, cones, speaker.",
      "Fill water jug and bring cups for hydration breaks.",
      "Test speaker and music playlist before leaving.",
      "Review game order and transitions with all staff.",
      "Prep transition signals (whistle cues for each game)."
    ],
    during: [
      "Lead large-group game instructions — model each game first.",
      "Keep all campers engaged and moving throughout the block.",
      "Call out and celebrate examples of great sportsmanship.",
      "Encourage inclusion — no camper sits out unnecessarily.",
      "Run hydration breaks every 20–25 minutes.",
      "Adjust game pacing based on camper energy and weather."
    ],
    after: [
      "Collect all equipment and count cones, ropes, and supplies.",
      "Gather campers for the Cool Down Circle before leaving the park.",
      "Clean up the park area — leave it better than you found it.",
      "Return all equipment to bins and reset for next week.",
      "Debrief with staff: what worked well, what to adjust?"
    ]
  };

  const renderParkDayCorner = (weekKey) => {
    const uid = `park-corner-${weekKey}`;

    const openingItems = [
      "Gather all campers together in a circle at the park.",
      "Review park boundaries and point out safety zones.",
      "Explain teamwork and sportsmanship expectations for the day.",
      "Introduce today's games — model any that are new.",
      "Confirm everyone understands the whistle / freeze command."
    ].map(s => `<li>${escapeHTML(s)}</li>`).join("");

    const openingReminders = [
      "\"Keep hands and feet to yourself.\"",
      "\"Cheer each other on — no put-downs.\"",
      "\"Listen for the whistle or freeze command.\"",
      "\"Everyone participates — we go together.\""
    ].map(s => `<li>${escapeHTML(s)}</li>`).join("");

    const gamesHtml = PARK_GAMES.map(g => {
      const steps = g.steps.map(s => `<li>${escapeHTML(s)}</li>`).join("");
      const skills = g.skills.map(s => `<span class="park-skill-tag">${escapeHTML(s)}</span>`).join("");
      return `
        <div class="park-game-card">
          <div class="park-game-header">
            <span class="park-game-emoji">${g.emoji}</span>
            <span class="park-game-name">${escapeHTML(g.title)}</span>
          </div>
          <ol class="park-game-steps">${steps}</ol>
          <div class="park-game-skills">${skills}</div>
        </div>`;
    }).join("");

    const coolDownItems = [
      "Gather campers back in a circle at the park.",
      "Lead a group stretch — arms overhead, side bends, shake it out.",
      "Ask the group these reflection questions:"
    ].map(s => `<li>${escapeHTML(s)}</li>`).join("");

    const coolDownQuestions = [
      "\"What game was hardest today?\"",
      "\"Who showed great teamwork — give them a shout-out!\"",
      "\"What made you laugh today?\""
    ].map(s => `<li>${escapeHTML(s)}</li>`).join("");

    const equipmentItems = [
      "Cones (8+)", "Whistle", "Jump ropes (1 per 2 campers)",
      "Speaker + music playlist", "Soccer balls / foam balls",
      "Relay race markers", "Chalk", "Water jug + cups",
      "Sunscreen", "First aid kit"
    ].map(s => `<li>${escapeHTML(s)}</li>`).join("");

    const optionalItems = [
      "Parachute", "Bean bags", "Pool noodles", "Pinnies / team bands"
    ].map(s => `<li>${escapeHTML(s)}</li>`).join("");

    const makePhase = (label, items) => `
      <div class="cc-specialist-phase">
        <div class="cc-specialist-phase-label">${label}</div>
        <ul class="cc-specialist-list">${items.map(s => `<li>${escapeHTML(s)}</li>`).join("")}</ul>
      </div>`;

    const bodyHtml = `
      <div class="park-body">
        <p class="park-desc">Campers participate together in structured outdoor movement games and team-building activities that encourage teamwork, listening skills, leadership, confidence, sportsmanship, and physical activity.</p>

        <div class="park-phase">
          <div class="park-phase-header">
            <span class="park-phase-icon">&#127795;</span>
            <span class="park-phase-title">Opening Circle</span>
            <span class="park-phase-time">5&#8211;10 min</span>
          </div>
          <div class="park-phase-body">
            <div class="park-phase-label">&#128101; Facilitator Instructions</div>
            <ul class="park-phase-list">${openingItems}</ul>
            <div class="park-phase-label park-reminders-label">&#128172; Example Reminders to Campers</div>
            <ul class="park-reminder-list">${openingReminders}</ul>
          </div>
        </div>

        <div class="park-phase">
          <div class="park-phase-header">
            <span class="park-phase-icon">&#127939;</span>
            <span class="park-phase-title">Whole Group Outdoor Games</span>
            <span class="park-phase-time">60&#8211;70 min</span>
          </div>
          <div class="park-games-grid">${gamesHtml}</div>
        </div>

        <div class="park-phase">
          <div class="park-phase-header">
            <span class="park-phase-icon">&#129488;</span>
            <span class="park-phase-title">Cool Down Circle</span>
            <span class="park-phase-time">5&#8211;10 min</span>
          </div>
          <div class="park-phase-body">
            <ul class="park-phase-list">${coolDownItems}</ul>
            <ul class="park-reminder-list">${coolDownQuestions}</ul>
            <div class="park-cooldown-note">&#127881; Celebrate camper participation &#8212; shout-outs, high fives, and good energy to close the day!</div>
          </div>
        </div>

        <div class="park-supplies">
          <div class="park-supplies-header">&#9973;&#65039; Supplies</div>
          <div class="park-supplies-cols">
            <div>
              <div class="park-supplies-colhead">Outdoor Equipment</div>
              <ul class="cc-supplies-list">${equipmentItems}</ul>
            </div>
            <div>
              <div class="park-supplies-colhead">Optional</div>
              <ul class="cc-supplies-list">${optionalItems}</ul>
            </div>
          </div>
        </div>

        <div class="cc-specialist-notes">
          <div class="cc-specialist-notes-header">
            <span>&#128203;</span>
            <span class="cc-specialist-notes-title">Enrichment Specialist Responsibilities</span>
          </div>
          <div class="cc-specialist-cols">
            ${makePhase("&#9648; Before Program", PARK_SPECIALIST_NOTES.before)}
            ${makePhase("&#9654; During Program", PARK_SPECIALIST_NOTES.during)}
            ${makePhase("&#9724; End of Program", PARK_SPECIALIST_NOTES.after)}
          </div>
        </div>
      </div>`;

    return `
      <section class="segment theme-green seg-accordion">
        <button class="seg-head seg-toggle" aria-expanded="false" aria-controls="${uid}" onclick="${ACCORDION_ONCLICK}">
          <div class="seg-icon" aria-hidden="true">&#127795;</div>
          <div class="seg-titles">
            <span class="seg-eyebrow">Afternoon Enrichment &#183; Palega Park Day</span>
            <h2 class="seg-title">Structured Outdoor Games</h2>
          </div>
          <span class="seg-time">2:30 &#8211; 3:45 PM</span>
          <span class="seg-caret">&#9660;</span>
        </button>
        <div id="${uid}" class="seg-body" hidden>${bodyHtml}</div>
      </section>`;
  };

  const renderAfternoonEnrichment = (weekKey, dayKey) => {
    if (dayKey === "fri") {
      const week = data.weeks[weekKey];
      const uid = `afternoon-enrich-${weekKey}-fri`;
      return `
        <section class="segment theme-orange seg-accordion">
          <button class="seg-head seg-toggle" aria-expanded="false" aria-controls="${uid}" onclick="${ACCORDION_ONCLICK}">
            <div class="seg-icon" aria-hidden="true">&#128652;</div>
            <div class="seg-titles">
              <span class="seg-eyebrow">Field Trip Day</span>
              <h2 class="seg-title">Afternoon Enrichment &#8212; Field Trips</h2>
            </div>
            <span class="seg-time">All Day</span>
            <span class="seg-caret">&#9660;</span>
          </button>
          <div id="${uid}" class="seg-body" hidden>${renderFieldTripView(week ? week.title : "")}</div>
        </section>`;
    }

    const uid = `afternoon-enrich-${weekKey}-${dayKey}`;
    let icon, eyebrow, title, time, bodyHtml, theme;

    if (dayKey === "mon") {
      icon = "&#128218;"; eyebrow = "Portola Library"; title = "Afternoon Enrichment \u2014 Library Day"; time = "1:30 \u2013 3:45 PM"; theme = "orange";
      bodyHtml = renderLibraryTimetable(weekKey);
    } else if (dayKey === "tue" || dayKey === "thu") {
      return renderCraftCorner(weekKey, dayKey);
    } else if (dayKey === "wed") {
      return renderParkDayCorner(weekKey);
    } else {
      return "";
    }

    return `
      <section class="segment theme-${theme} seg-accordion">
        <button class="seg-head seg-toggle" aria-expanded="false" aria-controls="${uid}" onclick="${ACCORDION_ONCLICK}">
          <div class="seg-icon" aria-hidden="true">${icon}</div>
          <div class="seg-titles">
            <span class="seg-eyebrow">${eyebrow}</span>
            <h2 class="seg-title">${title}</h2>
          </div>
          <span class="seg-time">${time}</span>
          <span class="seg-caret">&#9660;</span>
        </button>
        <div id="${uid}" class="seg-body" hidden>${bodyHtml}</div>
      </section>`;
  };

  const renderEnrichmentSegment = (enrichment) => {
    const acts = enrichment.activities.map((act, i) => {
      const supplies = act.supplies.map((item, si) => {
        const key = `enrich::${enrichment.title}::${i}::${si}`;
        const checked = state[key] ? "checked" : "";
        return `<li><label><input type="checkbox" data-key="${key}" ${checked} /><span>${escapeHTML(item)}</span></label></li>`;
      }).join("");
      const steps   = act.steps.map((s)  => `<li>${escapeHTML(s)}</li>`).join("");
      const scripts = act.script.map((s) => `<li>${escapeHTML(s)}</li>`).join("");
      const total   = act.supplies.length;
      const done    = act.supplies.filter((_, si) => state[`enrich::${enrichment.title}::${i}::${si}`]).length;
      const pct     = total ? Math.round((done / total) * 100) : 0;
      const challengeHTML = act.challenge
        ? `<div class="section-block challenge"><span class="section-label">⭐ Older Camper Challenge (Ages 9–11)</span><p class="challenge-text">${escapeHTML(act.challenge)}</p></div>`
        : "";
      return `
        <article class="activity" data-segment="enrich-${i}" data-activity="${i}">
          <header class="act-header">
            <span class="act-badge">${escapeHTML(act.badge)}</span>
            <h3 class="act-title">${escapeHTML(act.title)}</h3>
          </header>
          <div class="section-block hook"><span class="section-label">🎣 The Hook</span><p class="hook-text">${escapeHTML(act.hook)}</p></div>
          <div class="section-block steps"><span class="section-label">📋 Instructions</span><ol class="step-list">${steps}</ol></div>
          <div class="section-block supplies">
            <span class="section-label">✅ Materials Checklist</span>
            <ul class="check-list">${supplies}</ul>
            <div class="progress-row">
              <span class="progress-label">${done} / ${total} packed</span>
              <div class="progress-bar"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
            </div>
          </div>
          <div class="section-block script"><span class="section-label">🗣️ STEAM Specialist Script</span><ul class="script-list">${scripts}</ul></div>
          ${challengeHTML}
        </article>`;
    }).join("");

    const uid = `enrich-body-${enrichment.title.replace(/[^a-z0-9]/gi, "-").toLowerCase().slice(0, 40)}`;
    return `
      <section class="segment theme-${enrichment.theme} seg-accordion">
        <button class="seg-head seg-toggle" aria-expanded="false" aria-controls="${uid}" onclick="${ACCORDION_ONCLICK}">
          <div class="seg-icon" aria-hidden="true">${enrichment.icon}</div>
          <div class="seg-titles">
            <span class="seg-eyebrow">${escapeHTML(enrichment.eyebrow)}</span>
            <h2 class="seg-title">${escapeHTML(enrichment.title)}</h2>
          </div>
          <span class="seg-time">${escapeHTML(enrichment.time)}</span>
          <span class="seg-caret">&#9660;</span>
        </button>
        <div id="${uid}" class="seg-body" hidden>
          <div class="activities">${acts}</div>
        </div>
      </section>`;
  };

  // ---- day context banner (always-visible "you are here" strip) ----
  const DAY_META = {
    mon: { label: "Monday",    sub: "Library Day",         icon: "📚" },
    tue: { label: "Tuesday",   sub: "Craft Corner", icon: "✂️" },
    wed: { label: "Wednesday", sub: "Park Day",    icon: "🌳" },
    thu: { label: "Thursday",  sub: "Craft Corner", icon: "✂️" },
    fri: { label: "Friday",    sub: "Field Trip Day",        icon: "🚌" },
    pe:  { label: "PE",        sub: "Games + Fun",           icon: "🏃" },
    log: { label: "Logistics", sub: "Staff Reference",       icon: "📋" },
  };

  const renderContextBanner = (weekKey, dayKey) => {
    const w = data.weeks[weekKey];
    const d = DAY_META[dayKey] || { label: dayKey, sub: "", icon: "📅" };
    const weekNum = weekKey.replace("week", "");
    return `<div class="ctx-banner">
      <span class="ctx-week">Week ${weekNum}: ${escapeHTML(w ? w.title : weekKey)}</span>
      <span class="ctx-sep">·</span>
      <span class="ctx-day">${d.icon} ${d.label}</span>
      ${d.sub ? `<span class="ctx-sub">${escapeHTML(d.sub)}</span>` : ""}
      <span class="ctx-tip">✅ Check off supplies as you prep each activity</span>
    </div>`;
  };

  // ---- main view renderer ----
  const renderView = () => {
    const banner = renderContextBanner(currentWeek, currentDay);

    if (currentDay === "pe") {
      dayView.innerHTML = banner + renderPeView(currentDay);
      return;
    }
    if (currentDay === "log") {
      dayView.innerHTML = banner + renderLogisticsView();
      return;
    }

    const week = data.weeks[currentWeek];
    if (tagline) tagline.textContent = week.tagline;

    // Strict 4-block layout for all Mon–Fri days
    let html = banner;
    html += renderMorningPBL(currentWeek);                     // 1. Whatchamacallit (9:45–11:50 AM)
    html += renderIdeaLabBlock(currentWeek, currentDay);       // 2. Idea Lab (10:45–11:50 AM)
    html += renderCommunityPEBlock(currentDay);                // 3. Community Builders / P.E. (12:30–1:30 PM)
    html += renderAfternoonEnrichment(currentWeek, currentDay); // 4. Afternoon Enrichment (day-specific)
    dayView.innerHTML = html;
    bindCheckboxes();
  };

  // ---- checkbox binding ----
  const bindCheckboxes = () => {
    dayView.querySelectorAll('input[type="checkbox"]').forEach((box) => {
      box.addEventListener("change", (e) => {
        const key = e.target.dataset.key;
        if (e.target.checked) state[key] = true;
        else delete state[key];
        saveState(state);
        updateActivityProgress(e.target.closest(".activity"));
      });
    });
  };

  const updateActivityProgress = (activityEl) => {
    if (!activityEl) return;
    const boxes = activityEl.querySelectorAll('input[type="checkbox"]');
    const total = boxes.length;
    const done  = Array.from(boxes).filter((b) => b.checked).length;
    const pct   = total ? Math.round((done / total) * 100) : 0;
    const fill  = activityEl.querySelector(".progress-bar-fill");
    const label = activityEl.querySelector(".progress-label");
    if (fill)  fill.style.width  = pct + "%";
    if (label) label.textContent = `${done} / ${total} packed`;
  };

  // ---- tab UI helpers ----
  const updateDayTabsUI = () => {
    dayTabs.forEach((t) => {
      const active = t.dataset.day === currentDay;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", active ? "true" : "false");
    });
  };
  const updateWeekTabsUI = () => {
    weekTabs.forEach((t) => {
      const active = t.dataset.week === currentWeek;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", active ? "true" : "false");
    });
  };

  const updateHash = () => {
    history.replaceState(null, "", `#${currentWeek}/${currentDay}`);
  };

  const setActiveDay = (dayKey) => {
    if (!VALID_DAYS.includes(dayKey)) return;
    currentDay = dayKey;
    updateDayTabsUI();
    renderView();
    updateHash();
  };

  const setActiveWeek = (weekKey) => {
    if (!VALID_WEEKS.includes(weekKey)) return;
    currentWeek = weekKey;
    updateWeekTabsUI();
    renderView();
    updateHash();
  };

  // ---- listeners ----
  dayTabs.forEach((tab)   => tab.addEventListener("click",  () => setActiveDay(tab.dataset.day)));
  weekTabs.forEach((tab)  => tab.addEventListener("click",  () => setActiveWeek(tab.dataset.week)));

  // ---- reset ----
  resetBtn.addEventListener("click", () => {
    if (currentDay === "pe" || currentDay === "fri") {
      flashBtn("No checkboxes here!");
      return;
    }
    const day    = data.weeks[currentWeek].days[currentDay];
    const segIds = day.segments.map((s) => s.id);
    let removed  = 0;
    Object.keys(state).forEach((k) => {
      const prefix = `${currentWeek}::`;
      if (!k.startsWith(prefix)) return;
      if (segIds.some((id) => k.startsWith(`${prefix}${id}::`))) {
        delete state[k]; removed++;
      }
    });
    if (removed === 0) { flashBtn("Nothing to reset!"); return; }
    saveState(state);
    renderView();
    flashBtn(`Reset ${removed} item${removed === 1 ? "" : "s"} ✨`);
  });

  const flashBtn = (msg) => {
    const original = resetBtn.textContent;
    resetBtn.textContent = msg;
    resetBtn.disabled = true;
    setTimeout(() => {
      resetBtn.textContent = original;
      resetBtn.disabled = false;
    }, 1400);
  };

  // ---- schedule panel toggle ----
  const schedToggle = document.getElementById("sched-toggle");
  const schedWrap   = document.getElementById("sched-table-wrap");
  if (schedToggle && schedWrap) {
    schedToggle.addEventListener("click", () => {
      const expanded = schedToggle.getAttribute("aria-expanded") === "true";
      schedToggle.setAttribute("aria-expanded", String(!expanded));
      schedWrap.hidden = expanded;
      schedToggle.querySelector(".sched-toggle-label").textContent =
        expanded ? "View Full Day Schedule" : "Hide Full Day Schedule";
    });
  }

  // ---- initial load ----
  const parseHash = () => {
    const raw = location.hash.replace("#", "");
    if (!raw) return null;
    const parts = raw.split("/");
    const out   = {};
    parts.forEach((p) => {
      if (VALID_WEEKS.includes(p)) out.week = p;
      else if (VALID_DAYS.includes(p)) out.day = p;
    });
    return out;
  };
  const fromHash = parseHash() || {};
  currentWeek = fromHash.week || "week1";
  currentDay  = fromHash.day  || "mon";
  updateWeekTabsUI();
  updateDayTabsUI();
  renderView();
  updateHash();
})();
