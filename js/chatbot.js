(() => {
  // Local, extractive RAG: retrieve portfolio evidence and respond only with its facts.
  const destinations = new Set([
    "about.html#skills", "about.html#experience", "about.html#certificates", "about.html#contact",
    "portfolio.html#projects", "portfolio.html#her-code", "portfolio.html#health-sg",
    "portfolio.html#staycationx", "portfolio.html#garnier-charm-studio", "staycationx.html",
    "huawei-competition.html", "herephogood3.html", "e-health-sg.html", "garnier-charm-studio.html",
    "nie351.html", "social-impact.html#her-code", "social-impact.html#dell-innovatefest",
    "suss-revamp.html", "index.html#projects", "index.html#contact",
    "https://www.linkedin.com/in/hgnu412/", "https://github.com/Jasmine-sunday"
  ]);

  // Curated evidence chunks from the local portfolio. Keep answers factual and link to the source page.
  const knowledge = [
    { title: "Profile and capabilities", tags: "profile skills build services capability front end frontend web UX UI website automation AI agent OutSystems workflow integration", answer: "Jasmine is a software engineer and AI integrator. Her work includes responsive web development and UX, OutSystems applications, workflow automation, AI-agent integration, and Southeast Asian language data quality.", target: "about.html#skills" },
    { title: "What Jasmine has built", tags: "built build creates created made developed implemented projects examples apps websites prototype portfolio what has", answer: "Jasmine has worked on several kinds of projects: she modernised the e_Health SG Flutter and Dart mobile app; built StaycationX, a Flask and MongoDB staycation-booking application; and contributed as the ICT student to the Garnier G×U Charm Studio team project, using Three.js for an interactive 3D prototype. She has also worked on the SUSS Graduate Studies website, contributed to Her Code and IM-FIT team concepts, and built earlier sensor and electronics projects including a Smart Urban Planter concept and a remote sliding-door control system. The portfolio project cards link to the full details and her specific contributions.", target: "portfolio.html#projects" },
    { title: "Technologies and what Jasmine builds", tags: "technology technologies tech stack programming languages developer engineer framework tools Arduino Raspberry Pi Node.js Flask MongoDB Python Dart JavaScript HTML CSS", answer: "Jasmine builds responsive websites, mobile apps, API-backed services, interactive 3D prototypes, AI-assisted concepts, and sensor projects. Technologies shown across her project pages include HTML, CSS, JavaScript, Python, Dart, Flutter, Flask, Node.js, MongoDB, Firebase, Three.js, Arduino, and Raspberry Pi. Open the project pages for each project's specific technology map.", target: "portfolio.html#projects" },
    { title: "Full-stack experience", tags: "full stack fullstack backend back end API database role hire", answer: "Jasmine has worked across web interfaces, data, APIs, and cloud services, with professional depth in web design, OutSystems low-code systems, and AI workflows. Her portfolio demonstrates Flutter and Firebase, Flask and MongoDB, and JavaScript projects. For a role requiring deep production back-end ownership, the specific scope should be discussed.", target: "about.html#skills" },
    { title: "Education", tags: "education school study degree diploma SUSS NYP scholarship ASEAN", answer: "Jasmine studies Information & Communication Technology at SUSS with a minor in Generative Artificial Intelligence. She holds a Diploma in Multimedia & Infocomm Technology from Nanyang Polytechnic and received the ASEAN Undergraduate Scholarship.", target: "about.html#experience" },
    { title: "Work experience", tags: "experience work history intern employment ST Engineering AI Singapore NTT SUSS content", answer: "Jasmine’s experience includes software engineering and AI work at ST Engineering, Vietnamese-language data quality work at AI Singapore, digital content and website work at SUSS Graduate Studies, and a software engineering internship at NTT DATA Singapore.", target: "about.html#experience" },
    { title: "Certificates and awards", tags: "certificate credential certification AWS Huawei Google Gemini educator competition award second prize", answer: "Jasmine lists AWS Certified Cloud Practitioner, Huawei Cloud Service Computing Micro-Certification, Google Gemini Certified Educator, and the SCS-AWS GenAI Foundational Programme. Her team also won Second Prize in the Huawei ICT Competition Global Final Cloud Track.", target: "about.html#certificates" },
    { title: "Contact Jasmine", tags: "contact email LinkedIn github reach connect", answer: "You can contact Jasmine at nqnhu1@gmail.com, connect on LinkedIn, or browse her projects on GitHub.", target: "about.html#contact" },
    { title: "e_Health SG Flutter app", tags: "health SG Flutter Dart Firebase mobile Android Firestore Storage OneMap map hospital article", answer: "Jasmine modernised e_Health SG, a Flutter and Dart mobile app. It brings together Firebase authentication and profiles, Singapore health articles, nearby hospital search with OneMap, and Google Maps. Its project page explains the architecture and the profile data-boundary learning.", target: "e-health-sg.html" },
    { title: "Garnier G×U Charm Studio", tags: "Garnier charm studio Three.js 3D AI mascot character PNG model product design marketing MKT BA business analysis team", answer: "The Garnier G×U Charm Studio is a team product-design concept with an interactive 3D charm configurator. Jasmine learned to work across Marketing and Business Analysis, use Three.js for the 3D experience, and explore AI-created character concepts moving from a 2D PNG toward a 3D mascot. The project page includes the presentation and prototype.", target: "garnier-charm-studio.html" },
    { title: "StaycationX", tags: "StaycationX Flask Python MongoDB MongoEngine REST API Docker Nginx booking hotel full stack", answer: "StaycationX is a Flask and MongoDB staycation booking system. It includes account registration and login, hotel-package browsing, booking create/read/update/delete flows, and token-based API routes. The project uses MongoEngine, Docker, and Nginx. Its case study explains the booking lifecycle and the learning from following a user action through the stack.", target: "staycationx.html" },
    { title: "Huawei ICT Competition", tags: "Huawei cloud competition global final Shenzhen second prize team high availability multi region failover AI monitoring", answer: "Jasmine’s team won Second Prize in the Huawei ICT Competition 2025–2026 Global Final Cloud Track. Their challenge involved designing a high-availability, multi-region cloud topology with automated failover and AI performance monitoring. Jasmine’s reflection discusses system reasoning and team communication.", target: "huawei-competition.html" },
    { title: "NIE351 Manila learning", tags: "NIE351 Manila Bahay Pagasa Navotas visit children community intercultural systems thinking empathy", answer: "During NIE351’s Manila learning visit to Bahay Pag-Asa in Navotas, Jasmine listened to young people and community members. The experience challenged assumptions she had formed from media portrayals and helped her connect social and economic conditions with the importance of listening before proposing solutions.", target: "nie351.html" },
    { title: "HerePhoGood3 volunteering", tags: "volunteer volunteering HerePhoGood3 Youth Corps Vietnam Trà Vinh service library school STEM sustainability English carnival", answer: "Jasmine volunteered with Youth Corps Singapore on HerePhoGood3, a cross-cultural service-learning project in Trà Vinh, Vietnam. The 28-member team worked with Eco Vietnam Group and the Hoa Tan community on school learning activities, a community-library entrance gate, playground murals, and a student welfare carnival.", target: "herephogood3.html" },
    { title: "Social-impact projects", tags: "Her Code breast cancer patient emotional check in resources IM-FIT Dell InnovateFest seniors isolation social physical activity", answer: "Jasmine’s social-impact projects include Her Code, Her Cause, a supportive app concept for breast cancer patients, and IM-FIT, a web concept encouraging social and physical activity among seniors. Their project page reflects on designing around human needs.", target: "social-impact.html#her-code" },
    { title: "SUSS Graduate Studies website", tags: "SUSS Graduate Studies website revamp redesign UX UI content navigation prospective students HTML CSS", answer: "Jasmine worked on the SUSS Graduate Studies website and digital content, applying UX principles to information structure, navigation, and clarity for prospective students. The case study describes how she considered whether people could find and use information confidently.", target: "suss-revamp.html" },
    { title: "Portfolio navigation", tags: "portfolio projects work showcase browse navigation", answer: "Jasmine’s portfolio includes technical projects, service learning, competition reflections, and professional work. Choose a project card to read its full case study or use the About page for her experience, skills, and credentials.", target: "portfolio.html#projects" }
  ];

  const synonyms = {
    developer: ["software", "engineer"], programmer: ["software", "developer"], coding: ["development", "programming"],
    built: ["build", "create", "created", "made", "developed", "implemented", "project", "projects"],
    frontend: ["front", "end", "web", "UX"], backend: ["back", "end", "API", "database"],
    ai: ["artificial", "intelligence", "generative", "mascot", "character"], mascot: ["character", "AI", "3D"],
    threejs: ["three", "js", "3D"], "3d": ["three", "js", "model", "mascot"],
    volunteer: ["volunteering", "service", "community"], kids: ["children", "young", "people"],
    job: ["work", "experience", "role"], hire: ["role", "skills", "experience"],
    marketing: ["MKT", "brand", "audience"], business: ["analysis", "BA", "team"],
    mobile: ["Flutter", "Dart", "Android"], hospital: ["OneMap", "maps", "care"],
    award: ["Huawei", "prize", "competition"], contact: ["email", "LinkedIn"],
    teamwork: ["team", "collaboration"], collaborate: ["team", "collaboration"], learned: ["learning"],
    technologies: ["technology", "tools", "stack"], tools: ["technology", "stack"], projects: ["project", "work"]
  };
  const stopWords = new Set("a an and are as at be can do does for from how i in is it me my of on or she tell that the their them they this to was what when where which who with you your jasmine about please her has have".split(" "));
  const normalize = value => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const tokenize = value => (normalize(value).match(/[a-z0-9+#]+/g) || []).map(token => {
    if (token.length > 4 && token.endsWith("ies")) return `${token.slice(0, -3)}y`;
    if (token.length > 3 && token.endsWith("s") && !token.endsWith("ss")) return token.slice(0, -1);
    return token;
  });
  const flower = '<span class="pc-jasmine" aria-hidden="true"><i class="pc-petal petal-top"></i><i class="pc-petal petal-right-top"></i><i class="pc-petal petal-right-bottom"></i><i class="pc-petal petal-left-bottom"></i><i class="pc-petal petal-left-top"></i><b class="pc-flower-face"></b><em class="pc-leaf"></em></span>';
  const template = `
    <button class="pc-launch" type="button" aria-label="Open portfolio guide" aria-expanded="false">${flower}<span class="pc-launch-label">Jasmine's Portfolio Guide</span></button>
    <section class="pc-panel" role="dialog" aria-label="Jasmine's portfolio guide" aria-modal="false" hidden>
      <header class="pc-header"><div class="pc-heading">${flower.replace('pc-jasmine"', 'pc-jasmine pc-jasmine-small"')}<div><span class="pc-kicker">LOCAL PORTFOLIO GUIDE</span><h2>What can I help you find?</h2></div></div><button class="pc-close" type="button" aria-label="Close chat">×</button></header>
      <div class="pc-messages" aria-live="polite" aria-relevant="additions"><div class="pc-message pc-bot">Hi! Ask me about Jasmine’s projects, experience, skills, or education. I search the portfolio locally, so no AI API or credits are needed. 🌼</div></div>
      <div class="pc-quick"><button type="button">What has Jasmine built?</button><button type="button">Tell me about the Garnier project</button></div>
      <form class="pc-form"><label class="pc-sr-only" for="pc-input">Your question</label><input id="pc-input" name="message" maxlength="1000" placeholder="Ask about the portfolio…" autocomplete="off" required><button type="submit" aria-label="Search portfolio">↑</button></form>
      <p class="pc-footnote">Local retrieval from Jasmine’s portfolio · No external AI service</p>
    </section>`;
  document.body.insertAdjacentHTML("beforeend", template);

  const launch = document.querySelector(".pc-launch");
  const panel = document.querySelector(".pc-panel");
  const feed = document.querySelector(".pc-messages");
  const form = document.querySelector(".pc-form");
  const input = document.querySelector("#pc-input");

  function openChat(open) {
    panel.hidden = !open;
    launch.setAttribute("aria-expanded", String(open));
    launch.setAttribute("aria-label", open ? "Close portfolio guide" : "Open portfolio guide");
    if (open) input.focus();
  }
  launch.addEventListener("click", () => openChat(panel.hidden));
  document.querySelector(".pc-close").addEventListener("click", () => openChat(false));

  function addMessage(text, role, targetUrl) {
    const bubble = document.createElement("div");
    bubble.className = `pc-message ${role === "user" ? "pc-user" : "pc-bot"}`;
    bubble.textContent = text;
    if (targetUrl && destinations.has(targetUrl)) {
      const action = document.createElement("a");
      action.className = "pc-action";
      action.textContent = targetUrl.startsWith("https:") ? "Open link ↗" : "Read more →";
      action.href = targetUrl;
      if (targetUrl.startsWith("https:")) { action.target = "_blank"; action.rel = "noopener noreferrer"; }
      action.addEventListener("click", event => {
        const [page, anchor] = targetUrl.split("#");
        const currentPage = location.pathname.split("/").pop() || "index.html";
        if (anchor && page === currentPage) {
          const section = document.getElementById(anchor);
          if (section) { event.preventDefault(); section.scrollIntoView({ behavior: "smooth" }); window.history.pushState(null, "", `#${anchor}`); openChat(false); }
        }
      });
      bubble.append(action);
    }
    feed.append(bubble);
    feed.scrollTop = feed.scrollHeight;
  }

  function retrieve(question) {
    const queryTerms = tokenize(question).filter(term => !stopWords.has(term));
    const expanded = new Set(queryTerms);
    queryTerms.forEach(term => (synonyms[term] || []).forEach(alias => tokenize(alias).forEach(token => expanded.add(token))));
    const normalizedQuestion = normalize(question).trim();
    const ranked = knowledge.map(item => {
      const text = normalize(`${item.title} ${item.tags} ${item.answer}`);
      const terms = new Set(tokenize(text));
      let score = 0;
      expanded.forEach(term => { if (terms.has(term)) score += queryTerms.includes(term) ? 2 : 0.8; });
      const normalizedTitle = normalize(item.title);
      if (normalizedQuestion.length > 3 && normalizedTitle.includes(normalizedQuestion)) score += 4;
      return { item, score };
    }).sort((a, b) => b.score - a.score);
    if (!ranked.length || ranked[0].score < 1.3) {
      return { reply: "I couldn’t find a close match in the portfolio. Try asking about a project, skill, job, education, certificate, or contact detail.", targetUrl: "portfolio.html#projects" };
    }
    const best = ranked[0];
    const second = ranked[1];
    const includeSecond = second && second.score >= 3.5 && second.score >= best.score * 0.58;
    const selected = includeSecond ? [best.item, second.item] : [best.item];
    return { reply: selected.map(item => item.answer).join(" "), targetUrl: best.item.target };
  }

  document.querySelectorAll(".pc-quick button").forEach(button => button.addEventListener("click", () => {
    input.value = button.textContent.includes("Garnier") ? "Tell me about the Garnier project" : "What has Jasmine built?";
    form.requestSubmit();
  }));

  form.addEventListener("submit", event => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    input.value = "";
    addMessage(question, "user");
    const submitButton = form.querySelector("button");
    submitButton.disabled = true;
    const pending = document.createElement("div");
    pending.className = "pc-message pc-bot pc-pending";
    pending.textContent = "Searching Jasmine’s portfolio…";
    feed.append(pending);
    // Keep the interaction async so the pending state is visible on slower devices.
    window.setTimeout(() => {
      const result = retrieve(question);
      pending.remove();
      addMessage(result.reply, "assistant", result.targetUrl);
      submitButton.disabled = false;
      input.focus();
    }, 80);
  });
})();
