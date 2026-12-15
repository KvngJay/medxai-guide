/**
 * The MedXAI Guide — Global Clickable Glossary Engine (v1.1 — Full 44-Lesson Registry)
 * Single source of truth for AI terminology across Start Here & Sections I–VI.
 * Walks DOM text nodes safely (never corrupting HTML attributes, code, links, or headings).
 */

export const GLOSSARY = {
  // === Start Here (Lessons 1–5) ===
  'llm': {
    term: 'LLM (Large Language Model)',
    aliases: ['large language model', 'large language models', 'llms', 'llm'],
    category: 'Core Concepts',
    shortDef: 'An AI system trained on vast amounts of text to predict, generate, summarize, and reason across language and code.',
    analogy: 'A hyper-read research assistant who has studied millions of public books and codebases and predicts the most useful next words for your task.',
    introducedIn: 1
  },
  'prompt': {
    term: 'Prompt',
    aliases: ['prompts', 'prompting'],
    category: 'Prompting',
    shortDef: 'The instruction, question, and background context you give an AI model to steer its response.',
    analogy: 'A clear brief handed to a capable contractor—the clearer the brief, the stronger the result.',
    introducedIn: 1
  },
  'context': {
    term: 'Context Window',
    aliases: ['context window', 'context windows', 'context'],
    category: 'Prompting',
    shortDef: 'All the background facts, examples, files, and conversation history an AI model can hold in working memory at once.',
    analogy: 'The size of the desk you and an assistant share—once the desk fills up, older papers slide off the edge.',
    introducedIn: 1
  },
  'vibe-coding': {
    term: 'Vibe Coding',
    aliases: ['vibe-coding', 'vibe code'],
    category: 'Building',
    shortDef: 'Building working software by describing goals, layouts, and fixes in plain English while an AI assistant writes and edits the code.',
    analogy: 'Acting as the architect and quality inspector while an AI builder handles the carpentry.',
    introducedIn: 2
  },
  'prototype': {
    term: 'Prototype',
    aliases: ['prototypes', 'prototyping'],
    category: 'Building',
    shortDef: 'A fast, working first version of a digital tool built to test an idea before investing weeks polishing it.',
    analogy: 'A cardboard scale model of a house you walk through before pouring concrete.',
    introducedIn: 2
  },
  'spec': {
    term: 'Spec (Specification)',
    aliases: ['1-page spec', 'plain-english spec', 'specification'],
    category: 'Building',
    shortDef: 'A short, plain-English document spelling out who uses a tool, what inputs it takes, and what "done" looks like before generating code.',
    analogy: 'A recipe card you agree on before turning on the stove.',
    introducedIn: 2
  },
  'workflow': {
    term: 'Workflow',
    aliases: ['workflows'],
    category: 'Tools',
    shortDef: 'A repeatable sequence of steps—combining human judgment and AI prompts—that reliably turns raw inputs into a finished result.',
    analogy: 'A repeatable checklist for your weekly work so you stop improvising from scratch every Monday.',
    introducedIn: 2
  },
  'iteration': {
    term: 'Iteration',
    aliases: ['iterating', 'iterate'],
    category: 'Prompting',
    shortDef: 'Improving an AI draft or digital tool across 2–4 focused back-and-forth rounds instead of expecting perfection from one prompt.',
    analogy: 'Sculpting clay—rough shape first, then refining the details until it fits.',
    introducedIn: 3
  },
  'data-privacy': {
    term: 'Training Opt-Out',
    aliases: ['training opt-out', 'data privacy', 'privacy settings'],
    category: 'Tools',
    shortDef: 'An account setting inside AI tools that stops your chats and uploaded files from being used to train future models.',
    analogy: 'Closing the blinds in a meeting room so your private whiteboard notes stay inside the room.',
    introducedIn: 4
  },

  // === Section I: What Is AI & How It Works (Lessons 6–11) ===
  'training-data': {
    term: 'Training Data',
    aliases: ['training dataset'],
    category: 'Core Concepts',
    shortDef: 'The massive library of text, code, images, and audio an AI model studies during training to learn language and reasoning patterns.',
    analogy: 'Every textbook, article, and manual a student reads before walking into an open-ended exam.',
    introducedIn: 6
  },
  'multimodal': {
    term: 'Multimodal AI',
    aliases: ['multimodal'],
    category: 'Core Concepts',
    shortDef: 'An AI model that can understand and generate more than one format—such as text, images, audio, PDFs, and video—inside one conversation.',
    analogy: 'An assistant who can read a printed receipt, listen to a voice memo, and sketch a diagram all at the same desk.',
    introducedIn: 6
  },
  'token': {
    term: 'Token',
    aliases: ['tokens', 'tokenization'],
    category: 'Core Concepts',
    shortDef: 'The small chunks of words or characters AI models read and count internally (roughly ¾ of an English word per token).',
    analogy: 'Like syllables or Lego bricks an AI snaps together to read your prompt and write its reply.',
    introducedIn: 7
  },
  'parameters': {
    term: 'Parameters (Weights)',
    aliases: ['parameters', 'model weights', 'weights'],
    category: 'Core Concepts',
    shortDef: 'The billions of numerical dials adjusted during training that store an AI model’s learned patterns.',
    analogy: 'Millions of tiny tuning knobs on a soundboard calibrated to produce clear music instead of static.',
    introducedIn: 7
  },
  'temperature': {
    term: 'Temperature',
    aliases: [],
    category: 'Core Concepts',
    shortDef: 'A setting controlling how predictable versus creative an AI’s word choices are—lower values stay factual and steady, higher values explore wilder options.',
    analogy: 'A creativity dial ranging from a careful accountant (low) to a playful brainstorming partner (high).',
    introducedIn: 8
  },
  'reasoning-model': {
    term: 'Reasoning Model',
    aliases: ['reasoning models', 'thinking mode'],
    category: 'Core Concepts',
    shortDef: 'An AI model designed to spend extra internal steps planning, checking logic, and verifying work before showing its final answer.',
    analogy: 'Using scratch paper to work through a tough puzzle instead of blurting out the first guess.',
    introducedIn: 8
  },
  'rag': {
    term: 'RAG (Retrieval-Augmented Generation)',
    aliases: ['retrieval-augmented generation', 'rag'],
    category: 'Core Concepts',
    shortDef: 'Fetching relevant snippets from your own documents or live search results and pasting them into the model’s context before it answers.',
    analogy: 'Giving a smart candidate an open-book reference binder before asking specific questions about your company.',
    introducedIn: 8
  },
  'fine-tuning': {
    term: 'Fine-Tuning',
    aliases: ['fine-tuned'],
    category: 'Core Concepts',
    shortDef: 'Additional specialized training on a curated dataset to teach an existing base model a narrower style, format, or domain skill.',
    analogy: 'Sending a general chef to a three-month pastry residency so desserts become second nature.',
    introducedIn: 8
  },
  'hallucination': {
    term: 'Hallucination',
    aliases: ['hallucinations', 'hallucinate', 'hallucinating'],
    category: 'Core Concepts',
    shortDef: 'When an AI model invents a fact, quote, citation, or number and presents it in a confident, plausible tone.',
    analogy: 'An eloquent guest who hates saying "I do not know" and fills in a blank smoothly on the spot.',
    introducedIn: 10
  },
  'grounding': {
    term: 'Grounding',
    aliases: ['web search grounding', 'grounded'],
    category: 'Core Concepts',
    shortDef: 'Anchoring an AI model’s response to live search results, uploaded files, or cited primary sources so it guesses less.',
    analogy: 'Asking someone to point to the exact page in the handbook instead of quoting from memory.',
    introducedIn: 10
  },
  'rate-limit': {
    term: 'Rate Limit',
    aliases: ['rate limits', 'usage cap'],
    category: 'Tools',
    shortDef: 'A cap on how many messages, uploads, or top-tier model replies you can send within a set time window on free or paid plans.',
    analogy: 'A speed limit or hourly lane cap keeping highway traffic moving for everyone.',
    introducedIn: 11
  },

  // === Section II: The Core AI Tools (Lessons 12–18) ===
  'artifacts': {
    term: 'Artifacts / Canvas',
    aliases: ['artifacts', 'claude artifacts', 'canvas'],
    category: 'Tools',
    shortDef: 'A side-by-side interactive workspace inside chat tools (like Claude or ChatGPT) that renders live documents, charts, or single-page web apps.',
    analogy: 'A live drafting easel right beside your conversation where changes appear immediately.',
    introducedIn: 12
  },
  'projects-gems': {
    term: 'Projects & Gems',
    aliases: ['custom gpts', 'gems', 'claude projects', 'projects'],
    category: 'Tools',
    shortDef: 'Dedicated reusable workspaces inside ChatGPT, Claude, or Gemini where you save standing instructions and reference files once.',
    analogy: 'Keeping a labeled folder for each recurring job so you never have to re-explain your setup.',
    introducedIn: 13
  },
  'open-weight': {
    term: 'Open-Weight Model',
    aliases: ['open-weight', 'open-weight models', 'open weights'],
    category: 'Core Concepts',
    shortDef: 'An AI model whose trained parameter files are published publicly so developers and businesses can inspect, host, or run them privately.',
    analogy: 'A published blueprint anyone can build in their own workshop instead of renting access from one factory.',
    introducedIn: 16
  },
  'benchmark': {
    term: 'Benchmark',
    aliases: ['benchmarks'],
    category: 'Core Concepts',
    shortDef: 'A standardized test suite used to compare AI models on math, coding, writing, or reasoning—useful as a rough signal, not the full story.',
    analogy: 'Standardized exam scores: helpful for spotting strong students, but real-world work still tests them best.',
    introducedIn: 16
  },
  'latency': {
    term: 'Latency',
    aliases: [],
    category: 'Core Concepts',
    shortDef: 'How fast an AI model starts responding and finishes generating its reply.',
    analogy: 'The pause between asking a colleague a question and hearing the answer.',
    introducedIn: 18
  },

  // === Section III: Specialized AI Tools — Optional (Lessons 19–22) ===
  'citation': {
    term: 'Inline Citation',
    aliases: ['citations', 'source citations'],
    category: 'Tools',
    shortDef: 'Clickable links pointing straight to the exact web page, paper, or uploaded paragraph backing up an AI claim.',
    analogy: 'Footnotes in a well-researched report that let you verify every claim in one click.',
    introducedIn: 19
  },
  'deep-research': {
    term: 'Deep Research',
    aliases: ['deep research mode'],
    category: 'Tools',
    shortDef: 'An agentic research mode where an AI plans multi-step searches, reads dozens of sources, and compiles a cited structured report.',
    analogy: 'Assigning an analyst 15 minutes in a library to return with an organized brief and source list.',
    introducedIn: 19
  },
  'negative-prompt': {
    term: 'Negative Prompt',
    aliases: ['negative prompts'],
    category: 'Prompting',
    shortDef: 'Instructions telling an image or video generator what to avoid—such as cluttered backgrounds, extra text, or harsh lighting.',
    analogy: 'Telling a photographer "no busy crowds and no harsh flash" before taking the shot.',
    introducedIn: 20
  },
  'aspect-ratio': {
    term: 'Aspect Ratio',
    aliases: ['aspect ratios'],
    category: 'Tools',
    shortDef: 'The width-to-height proportion of an image or video frame—like 16:9 for widescreen, 1:1 for square, or 9:16 for phone vertical.',
    analogy: 'Choosing a portrait photo frame versus a landscape cinema screen before painting.',
    introducedIn: 20
  },
  'text-to-video': {
    term: 'Text-to-Video',
    aliases: ['t2v'],
    category: 'Tools',
    shortDef: 'Generating a short moving video clip directly from a written scene description covering subject, motion, lighting, and camera angle.',
    analogy: 'Handing a storyboard description to a miniature animation crew and getting a 5-second shot back.',
    introducedIn: 21
  },
  'image-to-video': {
    term: 'Image-to-Video',
    aliases: ['i2v'],
    category: 'Tools',
    shortDef: 'Animating a starting reference photo or illustration into a smooth video clip to preserve exact subjects, colors, and style.',
    analogy: 'Starting with a still photograph and instructing the camera exactly how to pan or bring the scene to life.',
    introducedIn: 21
  },
  'transcription': {
    term: 'Transcription',
    aliases: ['speech-to-text', 'whisper'],
    category: 'Tools',
    shortDef: 'Converting spoken audio—such as voice memos, interviews, or lectures—into clean searchable text automatically.',
    analogy: 'A fast stenographer turning your 10-minute voice note into neat paragraphs.',
    introducedIn: 22
  },
  'voice-cloning': {
    term: 'Voice Synthesis',
    aliases: ['voice cloning', 'text-to-speech', 'tts'],
    category: 'Tools',
    shortDef: 'Generating natural-sounding spoken narration from a written script, or recreating an authorized speaker’s voice with consent.',
    analogy: 'A digital studio narrator that reads your script cleanly whenever you revise a line.',
    introducedIn: 22
  },

  // === Section IV: Using AI Day-to-Day (Lessons 23–32) ===
  'role-prompting': {
    term: 'Role Framing',
    aliases: ['role prompting', 'persona'],
    category: 'Prompting',
    shortDef: 'Telling the AI what perspective or standard to apply (such as a strict editor or skeptical customer) to sharpen relevance and tone.',
    analogy: 'Asking a colleague to read your pitch wearing their "tough client hat" instead of being polite.',
    introducedIn: 24
  },
  'few-shot': {
    term: 'Few-Shot Examples',
    aliases: ['few-shot', 'few-shot prompting', 'examples'],
    category: 'Prompting',
    shortDef: 'Including 1 to 3 short examples of the exact tone or format you want inside your prompt so the AI matches your style accurately.',
    analogy: 'Showing a designer two sample slides you love instead of describing "modern and clean" for twenty minutes.',
    introducedIn: 24
  },
  'output-format': {
    term: 'Output Format',
    aliases: ['structured output', 'format constraints'],
    category: 'Prompting',
    shortDef: 'Explicitly specifying how the response should be structured—such as a 3-column table, 5 bullet points under 12 words, or JSON.',
    analogy: 'Handing someone a fill-in-the-blank form instead of a blank sheet of paper.',
    introducedIn: 24
  },
  'system-prompt': {
    term: 'Custom Instructions',
    aliases: ['system prompt', 'custom instructions'],
    category: 'Prompting',
    shortDef: 'Standing rules saved once in your AI tool that automatically shape tone, formatting, and constraints in every new chat.',
    analogy: 'A house style guide taped above a writer’s desk so you never repeat your preferences.',
    introducedIn: 25
  },
  'style-reference': {
    term: 'Style Consistency',
    aliases: ['style reference', 'seed'],
    category: 'Prompting',
    shortDef: 'Reusing a reference image, color palette, or fixed lighting descriptor across visual prompts so a whole set of graphics looks cohesive.',
    analogy: 'Using the same camera lens and lighting setup for every photo in a lookbook.',
    introducedIn: 29
  },
  'prompt-injection': {
    term: 'Prompt Injection',
    aliases: [],
    category: 'Core Concepts',
    shortDef: 'Hidden or malicious instructions tucked inside untrusted web pages or files designed to trick an AI assistant into ignoring your rules.',
    analogy: 'A sticky note slipped inside a stack of receipts telling an assistant to ignore their boss’s instructions.',
    introducedIn: 32
  },

  // === Section V: Build & Ship With AI (Lessons 33–41) ===
  'ide': {
    term: 'AI Code Editor (IDE)',
    aliases: ['code editor', 'ai code editor', 'ide'],
    category: 'Building',
    shortDef: 'A workspace on your computer (like Cursor, Antigravity, or Claude Code) where an AI assistant reads your full project folder and edits files cleanly.',
    analogy: 'A full carpenter’s workshop with blueprints on the wall, compared to sketching on a napkin in a chat box.',
    introducedIn: 33
  },
  'html-css-js': {
    term: 'HTML / CSS / JS',
    aliases: ['vanilla web stack', 'static web app'],
    category: 'Building',
    shortDef: 'The three native building blocks every browser already runs without extra installs: HTML (structure), CSS (design), and JavaScript (interactivity).',
    analogy: 'The framing (HTML), paint and furniture (CSS), and electrical switches (JS) of a house.',
    introducedIn: 35
  },
  'dom': {
    term: 'DOM (Document Object Model)',
    aliases: ['dom'],
    category: 'Building',
    shortDef: 'The live tree of buttons, text, and cards inside a web page that JavaScript reads and updates when a user clicks or types.',
    analogy: 'The living blueprint a browser updates in real time whenever someone flips a switch on the page.',
    introducedIn: 35
  },
  'json': {
    term: 'JSON',
    aliases: ['json data'],
    category: 'Building',
    shortDef: 'A clean, human-readable text format for storing structured lists and records—like tools, flashcards, or directory entries—that apps load cleanly.',
    analogy: 'A neatly labeled index-card box that both humans and web apps can read effortlessly.',
    introducedIn: 36
  },
  'local-storage': {
    term: 'LocalStorage',
    aliases: ['local storage', 'localstorage'],
    category: 'Building',
    shortDef: 'Small built-in browser storage that remembers a user’s preferences or progress on that specific device without needing a server.',
    analogy: 'A notepad kept in the desk drawer—instant to read, but only available at that one desk.',
    introducedIn: 37
  },
  'firebase': {
    term: 'Firebase',
    aliases: ['firestore', 'cloud database'],
    category: 'Building',
    shortDef: 'Google’s backend platform that gives web apps passwordless sign-in and a real-time cloud database without managing servers.',
    analogy: 'Plugging your house into the city power and water grid instead of building your own power plant.',
    introducedIn: 37
  },
  'api': {
    term: 'API',
    aliases: ['apis'],
    category: 'Building',
    shortDef: 'A structured doorway that lets one app safely request data or actions from another service (like a database or AI model).',
    analogy: 'A restaurant menu and waiter connecting your table cleanly to the kitchen without you walking behind the stove.',
    introducedIn: 37
  },
  'responsive-design': {
    term: 'Mobile-First Design',
    aliases: ['responsive design', 'mobile-first'],
    category: 'Building',
    shortDef: 'Designing layouts, font sizes, and tap targets for phone screens (375px+) first so the tool feels crisp on mobile as well as desktop.',
    analogy: 'Packing a carry-on bag cleanly first so everything fits anywhere before expanding into a large suitcase.',
    introducedIn: 38
  },
  'console-error': {
    term: 'Console Error',
    aliases: ['browser console', 'devtools console', 'console errors'],
    category: 'Building',
    shortDef: 'The exact error message and file line number shown in your browser’s Developer Tools when something in a web app breaks.',
    analogy: 'The check-engine diagnostic code that tells a mechanic exactly which sensor tripped instead of guessing.',
    introducedIn: 39
  },
  'version-control': {
    term: 'Git & Commits',
    aliases: ['version control', 'git', 'commit', 'commits'],
    category: 'Building',
    shortDef: 'A snapshot system that saves clean checkpoints of your project so you can experiment freely and roll back instantly if an edit breaks things.',
    analogy: 'Save slots in a video game before entering a boss room.',
    introducedIn: 39
  },
  'github-pages': {
    term: 'GitHub Pages',
    aliases: ['static hosting'],
    category: 'Building',
    shortDef: 'A free hosting service from GitHub that turns a repository of HTML, CSS, and JavaScript files into a live public URL.',
    analogy: 'A free public storefront window that updates automatically whenever you push changes.',
    introducedIn: 40
  },
  'pwa': {
    term: 'PWA (Progressive Web App)',
    aliases: ['progressive web app', 'pwa', 'service worker'],
    category: 'Building',
    shortDef: 'A regular website enhanced with a manifest and service worker so phones can install it to the home screen and keep loading it offline.',
    analogy: 'A web page that behaves like a lightweight mobile app without needing App Store approval.',
    introducedIn: 40
  },
  'user-testing': {
    term: 'User Testing',
    aliases: ['usability testing'],
    category: 'Building',
    shortDef: 'Watching 3 to 5 real people try your live tool without coaching them so you see where they hesitate, tap wrong, or get confused.',
    analogy: 'Watching guests walk into a new café without signs to discover where the menu board actually belongs.',
    introducedIn: 41
  },

  // === Section VI: Proof of Work & Community (Lessons 42–44) ===
  'case-study': {
    term: 'Mini Case Study',
    aliases: ['case study', 'proof of work'],
    category: 'Building',
    shortDef: 'A concise 1-page breakdown showing a real problem, what you built to solve it, a live link, and what changed after testing.',
    analogy: 'Before-and-after photos with the blueprint attached—far stronger than claiming skills on a resume.',
    introducedIn: 42
  }
};

const SKIP_SELECTOR = 'code, pre, a, button, h1, h2, h3, h4, h5, h6, [data-no-glossary]';

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const MATCH_ENTRIES = (() => {
  const list = [];
  for (const [id, entry] of Object.entries(GLOSSARY)) {
    const phrases = [entry.term, ...(entry.aliases || [])]
      .map((p) => p.trim())
      .filter((p) => p.length >= 2);
    for (const phrase of phrases) {
      list.push({ id, phrase });
    }
  }
  list.sort((a, b) => b.phrase.length - a.phrase.length);
  return list;
})();

const MASTER_REGEX = new RegExp(
  `\\b(${MATCH_ENTRIES.map((e) => escapeRegex(e.phrase)).join('|')})\\b`,
  'gi'
);

const PHRASE_TO_ID = new Map(MATCH_ENTRIES.map((e) => [e.phrase.toLowerCase(), e.id]));

export function autoLinkGlossary(rootEl) {
  if (!rootEl) return;
  const linkedCounts = new Map();

  const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      const parent = node.parentElement;
      if (!parent || parent.closest(SKIP_SELECTOR)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });

  const textNodes = [];
  while (walker.nextNode()) {
    textNodes.push(walker.currentNode);
  }

  for (const textNode of textNodes) {
    const text = textNode.nodeValue;
    MASTER_REGEX.lastIndex = 0;
    if (!MASTER_REGEX.test(text)) continue;

    MASTER_REGEX.lastIndex = 0;
    const frag = document.createDocumentFragment();
    let lastIdx = 0;
    let changed = false;
    let match;

    while ((match = MASTER_REGEX.exec(text)) !== null) {
      const matchedText = match[0];
      const termId = PHRASE_TO_ID.get(matchedText.toLowerCase());
      if (!termId) continue;

      const count = linkedCounts.get(termId) || 0;
      if (count >= 2) continue;

      if (match.index > lastIdx) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
      }

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'glossary-term';
      btn.dataset.term = termId;
      btn.setAttribute('aria-expanded', 'false');
      btn.textContent = matchedText;
      frag.appendChild(btn);

      linkedCounts.set(termId, count + 1);
      lastIdx = match.index + matchedText.length;
      changed = true;
    }

    if (changed) {
      if (lastIdx < text.length) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx)));
      }
      textNode.parentNode.replaceChild(frag, textNode);
    }
  }
}

let activeAnchor = null;

export function closeGlossaryPopover() {
  const popover = document.getElementById('glossaryPopover');
  if (popover) popover.classList.add('hidden');
  if (activeAnchor) {
    activeAnchor.setAttribute('aria-expanded', 'false');
    activeAnchor = null;
  }
}

export function openGlossaryPopover(termId, anchorEl) {
  const entry = GLOSSARY[termId];
  const popover = document.getElementById('glossaryPopover');
  if (!entry || !popover) return;

  if (activeAnchor && activeAnchor !== anchorEl) {
    activeAnchor.setAttribute('aria-expanded', 'false');
  }

  document.getElementById('popoverCategory').textContent = entry.category;
  document.getElementById('popoverTermTitle').textContent = entry.term;
  document.getElementById('popoverShortDef').textContent = entry.shortDef;
  document.getElementById('popoverAnalogy').textContent = `Analogy: ${entry.analogy}`;
  document.getElementById('popoverIntroducedIn').textContent = `Introduced in Lesson ${entry.introducedIn}`;

  popover.classList.remove('hidden');

  if (anchorEl) {
    anchorEl.setAttribute('aria-expanded', 'true');
    activeAnchor = anchorEl;
    positionPopover(popover, anchorEl);
  }
}

function positionPopover(popover, anchorEl) {
  const rect = anchorEl.getBoundingClientRect();
  const popRect = popover.getBoundingClientRect();
  const margin = 12;

  let left = rect.left + rect.width / 2 - popRect.width / 2;
  left = Math.max(margin, Math.min(left, window.innerWidth - popRect.width - margin));

  let top = rect.bottom + 10;
  if (top + popRect.height > window.innerHeight - margin) {
    top = rect.top - popRect.height - 10;
  }
  top = Math.max(margin, Math.min(top, window.innerHeight - popRect.height - margin));

  popover.style.left = `${Math.round(left)}px`;
  popover.style.top = `${Math.round(top)}px`;
}

export function renderGlossaryDirectory({ query = '', category = 'all', onJumpToLesson = null } = {}) {
  const container = document.getElementById('glossaryList');
  if (!container) return;

  const q = query.trim().toLowerCase();
  const entries = Object.entries(GLOSSARY)
    .filter(([, item]) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      const hay = [item.term, ...(item.aliases || []), item.shortDef, item.analogy, item.category]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    })
    .sort(([, a], [, b]) => a.term.localeCompare(b.term));

  if (entries.length === 0) {
    container.innerHTML = '';
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.textContent = `No matching AI terms found for "${query}".`;
    container.appendChild(empty);
    return;
  }

  container.innerHTML = entries
    .map(
      ([id, item]) => `
      <article class="glossary-card" data-glossary-id="${id}">
        <div style="display:flex; justify-content:space-between; align-items:baseline; gap:10px; margin-bottom:6px;">
          <h3 style="font-size:1.18rem;">${item.term}</h3>
          <span class="muted" style="font-size:0.8rem;">${item.category}</span>
        </div>
        <p style="font-size:0.95rem;">${item.shortDef}</p>
        <div class="glossary-analogy"><strong>Everyday picture:</strong> ${item.analogy}</div>
        <div style="margin-top:10px; display:flex; justify-content:space-between; align-items:center;">
          <span class="tabular muted" style="font-size:0.8rem;">Introduced in Lesson ${item.introducedIn}</span>
        </div>
      </article>
    `
    )
    .join('');

  if (typeof onJumpToLesson === 'function') {
    container.querySelectorAll('[data-jump-lesson]').forEach((btn) => {
      btn.addEventListener('click', () => onJumpToLesson(Number(btn.dataset.jumpLesson)));
    });
  }
}

export function wireGlobalGlossaryEvents(onOpenFullGlossary) {
  document.addEventListener('click', (e) => {
    const termBtn = e.target.closest('.glossary-term');
    if (termBtn) {
      e.stopPropagation();
      const termId = termBtn.dataset.term;
      if (activeAnchor === termBtn) {
        closeGlossaryPopover();
      } else {
        openGlossaryPopover(termId, termBtn);
      }
      return;
    }

    const popover = document.getElementById('glossaryPopover');
    if (popover && !popover.classList.contains('hidden') && !popover.contains(e.target)) {
      closeGlossaryPopover();
    }
  });

  const closeBtn = document.getElementById('closeGlossaryPopover');
  if (closeBtn) closeBtn.addEventListener('click', closeGlossaryPopover);

  const openFullBtn = document.getElementById('popoverOpenGlossaryBtn');
  if (openFullBtn && typeof onOpenFullGlossary === 'function') {
    openFullBtn.addEventListener('click', () => {
      closeGlossaryPopover();
      onOpenFullGlossary();
    });
  }
}
