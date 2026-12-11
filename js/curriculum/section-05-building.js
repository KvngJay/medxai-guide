/**
 * The MedXAI Guide — Section V: Build & Ship With AI (Lessons 33–41 — REQUIRED CORE)
 * 100% General AI Core · Calm Precision voice · Non-repetitive composable blocks
 * Strict Lesson <-> Quiz alignment enforced.
 */

export const SECTION_05_LESSONS = [
  {
    id: 33,
    sectionId: 'building',
    optional: false,
    title: 'What building with AI looks like (and picking your tool)',
    hook: 'You do not need to memorize code syntax to ship real software—you need clear thinking, a sharp eye, and the right builder tier for your project.',
    readTimeMinutes: 7,
    edition: '2026 Edition',
    glossaryTerms: ['vibe-coding', 'ide', 'artifacts', 'prototype'],
    blocks: [
      {
        type: 'prose',
        heading: 'Vibe coding, minus the social-media hype',
        html: `
          <p>For decades, turning an idea into a working web tool meant learning programming syntax first and building months later. Today, <strong>vibe coding</strong> flips that order: you describe the goal, inputs, layout, and fixes in plain English while an AI assistant writes and edits the code.</p>
          <p>Do not let the casual name fool you. Good vibe coding is not typing "build me a billion-dollar app" and hoping for luck. You act as the <strong>architect and quality inspector</strong>—deciding what the tool should do, testing every button in your browser, spotting edge cases, and asking for narrow, calm revisions while the AI handles the carpentry.</p>
          <p>Before building anything, you need to pick the right category of builder tool. Almost every AI building workspace in 2026 falls into <strong>three practical tiers</strong>: Chat Canvases (like Claude Artifacts, ChatGPT Canvas, or Google AI Studio), Browser App Builders (like Lovable or Bolt), and Local AI Code Editors / IDEs (like Cursor, Claude Code, or Antigravity). Picking the tier that matches your project saves hours of frustration.</p>
        `
      },
      {
        type: 'mythBuster',
        title: 'Three building myths worth clearing upfront',
        items: [
          {
            myth: 'If I cannot read every line of JavaScript, I cannot build anything reliable.',
            reality: 'You need to understand what the pieces do—structure, data, inputs, and outputs—not write syntax from memory. Testing real behavior in the browser catches far more issues than staring at code.'
          },
          {
            myth: 'Great AI builds happen in one giant prompt.',
            reality: 'One-shot prompts produce brittle demos. Real builders ship a clean v1 prototype quickly, then refine it across 3 to 5 focused rounds.'
          },
          {
            myth: 'Serious builders must start in a complex terminal or developer editor on day one.',
            reality: 'Starting in a zero-setup chat canvas lets you test an idea in ten minutes. Move to an AI code editor when you want multi-file projects, version control, and free public hosting.'
          }
        ]
      },
      {
        type: 'comparisonTable',
        caption: 'The 3 tiers of AI building tools (2026 landscape)',
        headers: ['Builder Tier', 'Examples', 'Best For', 'Trade-off to Watch'],
        rows: [
          [
            'Tier 1: Chat Canvas & Playground',
            'Claude Artifacts, ChatGPT Canvas, Google AI Studio',
            'Fast 10-minute single-page prototypes, calculators, and interactive demos with zero installation.',
            'Harder to manage multi-file projects, custom domains, or permanent databases.'
          ],
          [
            'Tier 2: Browser App Builders',
            'Lovable, Bolt.new, v0',
            'Full multi-screen web apps spun up in a browser with built-in previews and one-click cloud hosting.',
            'Monthly credits burn fast during messy debugging loops, and generated projects can get complex under the hood.'
          ],
          [
            'Tier 3: Local AI Code Editor (IDE)',
            'Cursor, Claude Code, Antigravity',
            'Full ownership of plain HTML/CSS/JS files on your computer, clean Git save points, and free GitHub Pages hosting.',
            'Takes 10 minutes to install once, and asks you to keep a tidy project folder.'
          ]
        ]
      },
      {
        type: 'tryItPicker',
        title: 'Pick your starting builder tier',
        instruction: 'Answer these four quick questions about the first tool you want to build in Section V.',
        questions: [
          {
            prompt: 'How much setup are you willing to do today?',
            options: [
              { label: 'Zero—I want to preview inside a chat tab right now', tag: 'canvas' },
              { label: 'Sign into a web app builder, no desktop install', tag: 'appbuilder' },
              { label: 'Happy to spend 10 minutes installing a desktop editor', tag: 'ide' }
            ]
          },
          {
            prompt: 'What does your v1 tool look like?',
            options: [
              { label: 'A single-screen calculator, quiz, or quick utility', tag: 'canvas' },
              { label: 'A multi-page prototype with built-in hosted preview', tag: 'appbuilder' },
              { label: 'A clean tool I want to own locally and publish free on GitHub Pages', tag: 'ide' }
            ]
          },
          {
            prompt: 'How do you feel about controlling your own files and hosting cost?',
            options: [
              { label: 'I just want to test if the idea works first', tag: 'canvas' },
              { label: 'Convenience matters most; I do not mind platform credits', tag: 'appbuilder' },
              { label: 'I want full file ownership and zero monthly hosting fees', tag: 'ide' }
            ]
          },
          {
            prompt: 'How often will you revise and expand this tool over time?',
            options: [
              { label: 'Once or twice as a quick helper', tag: 'canvas' },
              { label: 'A few hosted iterations with visual browser previews', tag: 'appbuilder' },
              { label: 'Regular v1, v2, and v3 updates backed by Git save points', tag: 'ide' }
            ]
          }
        ],
        outcomes: {
          canvas: {
            title: 'Tier 1 — Chat Canvas (Claude Artifacts / ChatGPT Canvas / Google AI Studio)',
            body: 'Start right inside a browser chat workspace with zero installation. Build your first working prototype in 15 minutes, then copy the finished HTML file into a folder when you are ready to publish.'
          },
          appbuilder: {
            title: 'Tier 2 — Browser App Builder (Lovable / Bolt)',
            body: 'Great for fast visual prototypes in the browser without local setup. Keep your spec tight before prompting so you do not burn credits fixing vague layouts.'
          },
          ide: {
            title: 'Tier 3 — Local AI Code Editor (Cursor / Claude Code / Antigravity)',
            body: 'The strongest long-term home for calm builders. You own every file locally, save clean Git checkpoints, and publish your finished tool live for free on GitHub Pages.'
          }
        }
      },
      {
        type: 'johnsNote',
        title: "Dr. John's Note",
        body: 'Start light, graduate early. Prototype Build #1 inside Claude Artifacts or Google AI Studio if you want instant momentum today, then open a local AI code editor like Cursor, Claude Code, or Antigravity as soon as you want full control over your files and free permanent hosting.'
      }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: 'In calm vibe coding, what is your primary role while the AI writes the code?',
          options: [
            'Memorizing syntax rules so you can type every function and bracket by hand first',
            'Writing one long master prompt and publishing the first output without browser checks',
            'Acting as architect and quality inspector—defining goals, testing behavior, and requesting narrow fixes',
            'Switching to a brand-new AI builder every time a button spacing looks slightly off'
          ],
          correctIndex: 2,
          explanation: 'Effective vibe coding depends on your judgment as architect and inspector: clear intent, hands-on browser testing, and focused revisions.'
        },
        {
          prompt: 'You want to test a simple 1-screen freelance rate calculator in the next 10 minutes with zero desktop installation. Which builder tier fits best?',
          options: [
            'Tier 1: Chat Canvas & Playground (Claude Artifacts, ChatGPT Canvas, or Google AI Studio)',
            'Tier 2: Configuring a paid multi-page cloud deployment pipeline before writing a prompt',
            'Tier 3: Installing and configuring three separate local developer editors before prototyping',
            'Renting a dedicated virtual server and setting up a custom backend database first'
          ],
          correctIndex: 0,
          explanation: 'Tier 1 chat canvases require zero setup and let you validate a single-screen interactive prototype in minutes.'
        },
        {
          prompt: 'What is the main trade-off to watch for with Tier 2 Browser App Builders like Lovable or Bolt?',
          options: [
            'They cannot display live interactive previews inside a normal web browser window',
            'They require you to write every HTML tag and CSS rule completely by hand',
            'They only produce static screenshots rather than clickable web pages',
            'Monthly credits burn fast during messy debugging loops, and generated projects can grow complex under the hood'
          ],
          correctIndex: 3,
          explanation: 'Browser app builders offer fast hosted previews, but vague prompts and unfocused retries can exhaust credits quickly and complicate the project.'
        },
        {
          prompt: 'Why do builders graduate to a Tier 3 Local AI Code Editor (IDE) like Cursor, Claude Code, or Antigravity?',
          options: [
            'Because chat canvases are incapable of generating valid HTML, CSS, or JavaScript',
            'To gain full local file ownership, clean Git save points, multi-file control, and free GitHub Pages hosting',
            'Because desktop editors automatically guarantee zero bugs without needing browser testing',
            'Because browsers only load websites that were written inside a paid desktop editor'
          ],
          correctIndex: 1,
          explanation: 'A local AI code editor gives you full file ownership, clean version-control checkpoints, and straightforward free static hosting.'
        }
      ]
    }
  },

  {
    id: 34,
    sectionId: 'building',
    optional: false,
    title: 'Turning a daily problem into a 1-page spec',
    hook: 'Most messy AI builds fail before a single line of code is written—because the builder started with a vague wish instead of a one-page spec.',
    readTimeMinutes: 6,
    glossaryTerms: ['spec', 'prototype', 'output-format'],
    blocks: [
      {
        type: 'beforeAfter',
        label: 'Vague wish vs. plain-English 1-page spec',
        before: 'Prompt: "Build me a cool freelance pricing app with a modern dashboard, analytics, login, invoice history, and smart recommendations." → AI guesses 14 half-broken buttons, invents fake charts, and breaks on mobile.',
        after: '1-Page Spec: "Who: Solo graphic designer. Problem: Quoting logo packages takes 20 minutes of manual math. Inputs: Package tier, number of revision rounds, rush-delivery toggle. Outputs: Clear itemized total + 1-click Copy Quote button. Constraints: Single page, plain HTML/CSS/JS, phone-friendly, zero login. Done: Designer calculates and copies an accurate quote in under 30 seconds."',
        takeaway: 'Every missing decision in your spec becomes a random guess by the AI. Deciding six simple facts upfront eliminates 80% of early bugs.'
      },
      {
        type: 'prose',
        heading: 'Six lines that save three hours of rework',
        html: `
          <p>When you hand an AI builder a fuzzy one-line wish, the model tries to be helpful by inventing everything you left out—extra tabs, fake login screens, made-up pricing formulas, and cluttered dashboards. You then spend two hours deleting features you never asked for.</p>
          <p>A <strong>1-page spec</strong> stops that sprawl cold. It is not a technical engineering blueprint; it is six plain-English sections you can write in five minutes in a notes app before opening any builder tool.</p>
          <p>The hardest—and most important—line is <strong>Constraints</strong> (what the v1 will explicitly <em>not</em> include). If you want to ship a useful prototype this week, put one core job in v1 and park every bonus idea in a separate "v2 Later" list.</p>
        `
      },
      {
        type: 'promptFormula',
        title: 'The 6-Part Plain-English Spec Framework',
        parts: [
          {
            tag: '01',
            label: 'WHO — One specific user',
            example: 'A freelance photographer responding to event inquiries on their phone between shoots.'
          },
          {
            tag: '02',
            label: 'PROBLEM — One real bottleneck',
            example: 'Repeating the same back-and-forth DMs to estimate event hours, travel fees, and turnaround speed.'
          },
          {
            tag: '03',
            label: 'INPUTS — 3 to 5 simple controls',
            example: 'Event hours slider (2–10 hrs), location zone dropdown, second-shooter toggle, express editing checkbox.'
          },
          {
            tag: '04',
            label: 'OUTPUTS — Exact visible result',
            example: 'Instant itemized estimate range, clear turnaround date, and a "Copy Quote Summary" button formatted for WhatsApp or email.'
          },
          {
            tag: '05',
            label: 'CONSTRAINTS — Guardrails & what to leave OUT',
            example: 'Single-page HTML/CSS/JS, mobile-first at 375px width, no user login, no payment processing, no database in v1.'
          },
          {
            tag: '06',
            label: 'DONE — Concrete pass test',
            example: 'User picks options on a phone, sees the total update live with zero layout overflow, and copies a clean 4-line summary in one tap.'
          }
        ]
      },
      {
        type: 'tryItBuilder',
        title: 'Draft your live 1-page spec',
        instruction: 'Fill in the six blanks for a real tool you want to build—a quote calculator, content workflow helper, client intake form, or study planner—then copy your spec.',
        fields: [
          {
            key: 'who',
            label: '1. Who uses this tool?',
            placeholder: 'e.g., Solo video editor sending weekly client quotes',
            defaultValue: 'Solo creator planning weekly social posts from rough notes'
          },
          {
            key: 'problem',
            label: '2. What daily bottleneck does it solve?',
            placeholder: 'e.g., Rebuilding the same structure from scratch every Monday',
            defaultValue: 'Turning messy voice-note drafts into a consistent post plan takes 45 minutes of scattered editing'
          },
          {
            key: 'inputs',
            label: '3. Inputs (keep v1 to 3–5 simple inputs)',
            placeholder: 'e.g., Topic, target audience, platform selector, key takeaway',
            defaultValue: 'Core topic, audience selector, platform (LinkedIn/X/Newsletter), and 3 raw bullet points'
          },
          {
            key: 'outputs',
            label: '4. Outputs (what appears on screen?)',
            placeholder: 'e.g., Structured brief + 1-click Copy button',
            defaultValue: 'A clean formatted content brief, hook checklist, and 1-click Copy Brief button'
          },
          {
            key: 'constraints',
            label: '5. Constraints (tech + what stays OUT of v1)',
            placeholder: 'e.g., Single-page HTML/CSS/JS, mobile-first, no login in v1',
            defaultValue: 'Single-page plain HTML/CSS/JS, mobile-first (375px), warm clean design, no login or backend in v1'
          },
          {
            key: 'done',
            label: '6. Done criteria (how do you test v1?)',
            placeholder: 'e.g., Complete one real run on a phone in under 60 seconds',
            defaultValue: 'Fill inputs on a phone, generate a clean brief with zero overlap, and copy it in one tap'
          }
        ],
        template: '# 1-Page Build Spec (v1)\n\n- **Who:** {{who}}\n- **Problem:** {{problem}}\n- **Inputs:** {{inputs}}\n- **Outputs:** {{outputs}}\n- **Constraints:** {{constraints}}\n- **Definition of Done:** {{done}}\n\nBuild ONLY this v1 scope cleanly. Do not add extra tabs, fake logins, or unrequested features.'
      },
      {
        type: 'callout',
        variant: 'remember',
        title: 'Scope kills v1 faster than bugs do',
        body: 'Keep your v1 spec to one clear job and 3 to 5 inputs. Whenever a cool bonus feature pops into your head mid-build, write it in a "v2 Later" note instead of cramming it into your first prototype.'
      }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: 'Why does handing an AI builder a vague one-line wish ("build me a cool pricing app with dashboards") usually create more work?',
          options: [
            'Every unspecified decision forces the AI to guess—adding unwanted tabs, fake features, and bloated layouts',
            'AI models automatically reject any build prompt that is shorter than five full paragraphs',
            'Interactive pricing calculators cannot be created cleanly using HTML, CSS, and JavaScript',
            'Visual dashboards only function properly when built across separate mobile and desktop apps'
          ],
          correctIndex: 0,
          explanation: 'Missing decisions turn into AI guesses. Spelling out who, inputs, outputs, and constraints upfront keeps the prototype tight and predictable.'
        },
        {
          prompt: 'In the 6-part 1-Page Spec framework, what is the specific purpose of the "Constraints" section?',
          options: [
            'Listing every ambitious dream feature you might want to add over the next two years',
            'Describing your personal work history so the model adopts a warmer writing style',
            'Picking five different decorative fonts and color animations for the hero banner',
            'Setting technical guardrails and explicitly naming what stays OUT of v1 to stop scope creep'
          ],
          correctIndex: 3,
          explanation: 'Constraints establish boundaries—such as single-page HTML/CSS/JS, mobile-first width, and no login in v1—preventing unwanted feature bloat.'
        },
        {
          prompt: 'Which "Done" criterion is strongest for testing a freelance quote calculator v1?',
          options: [
            '"The overall interface feels modern, polished, and impressive at first glance"',
            '"The generated project includes at least 800 lines of organized JavaScript code"',
            '"User picks 3 options on a phone, sees an accurate total with zero overflow, and copies a summary in one tap"',
            '"Three colleagues reply in chat saying the concept sounds practical and useful"'
          ],
          correctIndex: 2,
          explanation: 'A strong Definition of Done is observable and testable—you can verify it directly on a real phone in under a minute.'
        },
        {
          prompt: 'Halfway through writing your v1 spec for a simple client intake form, you think of adding automated billing, calendar sync, and an admin dashboard. What is the disciplined move?',
          options: [
            'Fold all three features into v1 right away so the first launch feels comprehensive',
            'Park the extra ideas in a separate "v2 Later" note and keep v1 locked to the one core intake job',
            'Drop the client intake form entirely and pivot v1 into a full billing platform instead',
            'Ask the AI builder to brainstorm five additional bonus modules so nothing is left out'
          ],
          correctIndex: 1,
          explanation: 'Parking bonus ideas in a "v2 Later" list protects your momentum so v1 actually ships cleanly.'
        }
      ]
    }
  },

  {
    id: 35,
    sectionId: 'building',
    optional: false,
    title: 'Build #1: A useful single-page tool in 15 minutes',
    hook: 'Your first real build does not need servers, frameworks, or installs—just one clean HTML/CSS/JS tool that solves a recurring problem immediately.',
    readTimeMinutes: 7,
    glossaryTerms: ['html-css-js', 'dom', 'iteration'],
    blocks: [
      {
        type: 'prose',
        heading: 'Why plain HTML, CSS, and JavaScript is your secret superpower',
        html: `
          <p>When beginners ask AI to build an app without constraints, the model often reaches for heavy developer frameworks that require command-line installs, package managers, and fragile build steps. For a single-page utility, that complexity is pure friction.</p>
          <p>Every web browser on every phone and laptop already runs <strong>HTML, CSS, and JavaScript</strong> natively with zero installation: <strong>HTML</strong> defines the structure (headings, inputs, buttons), <strong>CSS</strong> controls the visual layout and spacing, and <strong>JavaScript</strong> handles interactive logic by reading and updating the live <strong>DOM</strong> whenever someone clicks or types.</p>
          <p>That makes plain HTML/CSS/JS the fastest path to real daily tools you can double-click locally or share online: a <strong>freelance quote calculator</strong>, a <strong>content workflow brief builder</strong>, a <strong>client intake form with formatted copy-out</strong>, or a <strong>study session planner</strong>.</p>
        `
      },
      {
        type: 'stepperTabs',
        title: 'The 15-minute Build #1 workflow',
        steps: [
          {
            label: 'Pick',
            title: 'Choose one high-leverage utility',
            body: 'Pick something with 3 to 5 inputs and one clear calculated or formatted output—like a project quote estimator, client onboarding summary generator, or weekly content repurposing helper.',
            example: 'Skip multi-user social networks for Build #1; aim for a crisp tool you can actually use tomorrow morning.'
          },
          {
            label: 'Generate',
            title: 'Paste your 1-page spec + the starter prompt below',
            body: 'Ask the AI for a single self-contained index.html file (or clean index.html + styles.css + app.js) using zero external frameworks so it opens immediately with no setup.',
            example: 'In Claude Artifacts or Google AI Studio, it previews live on the spot. In an IDE, open index.html in Chrome or Safari.'
          },
          {
            label: 'Stress-Test',
            title: 'Try breaking it with messy real inputs',
            body: 'Click every button. Leave an input blank, type a giant number like 99999, toggle checkboxes on and off, and shrink your browser window to phone width.',
            example: 'Most v1 bugs hide in blank fields (showing "NaN" instead of $0) or forgotten Reset and Copy buttons.'
          },
          {
            label: 'Refine',
            title: 'Run 2 narrow polish rounds',
            body: 'Instead of regenerating from scratch, list 2 or 3 surgical tweaks in one message: fix a calculation edge case, tighten button labels, and add subtle "Copied!" feedback.',
            example: 'Two calm 3-minute iteration rounds turn a rough draft into a genuinely reliable tool.'
          }
        ]
      },
      {
        type: 'copyablePrompt',
        title: 'Build #1 Starter Prompt (Single-Page HTML/CSS/JS Tool)',
        prompt: `Act as a careful front-end builder. Turn the 1-page spec below into a clean, self-contained single-page web tool using ONLY plain HTML, CSS, and vanilla JavaScript (no React, no Tailwind CDN, no npm build steps).

Requirements:
- Mobile-first layout comfortable at 375px width, scaling cleanly to desktop.
- Calm editorial design: off-white background, dark slate text, one primary accent color, generous padding, zero emoji icons in UI labels or buttons.
- Handle empty or invalid inputs gracefully (never show "NaN" or "undefined").
- Include a 1-click "Copy Result" button with brief visual confirmation and a "Reset" button.
- Keep JavaScript clean and clearly structured so individual functions are easy to edit later.

Here is my 1-page spec:
[PASTE YOUR 1-PAGE SPEC FROM LESSON 34 HERE]`
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Why zero-dependency builds break far less often',
        body: 'When your tool relies only on native HTML, CSS, and JavaScript, AI models cannot hallucinate outdated library versions or broken npm installs—and your file will still open cleanly in any browser five years from now.'
      },
      {
        type: 'tryIt',
        id: 'try-l35-build1',
        title: 'Ship your 15-minute Build #1 prototype',
        instruction: 'Use your Lesson 34 spec and the Copyable Prompt above right now in Claude Artifacts, Google AI Studio, or your AI code editor.',
        checklist: [
          'Generated a working single-page HTML/CSS/JS prototype with zero external build tools.',
          'Tested blank inputs, big numbers, and Reset so the display never prints "NaN" or "undefined."',
          'Verified the 1-click Copy Result button pastes clean, usable text.',
          'Ran at least one calm, surgical round-2 revision to tighten labels or layout.'
        ]
      }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: 'When you click a checkbox in a single-page quote calculator and the total price updates on screen instantly, which web layer is updating the DOM?',
          options: [
            'HTML alone, because HTML tags execute live pricing formulas automatically',
            'CSS, because stylesheets handle arithmetic whenever an element is hovered',
            'JavaScript, which reads user inputs and updates the live DOM elements',
            'The browser’s local bookmark manager refreshing the cached page title'
          ],
          correctIndex: 2,
          explanation: 'HTML gives structure, CSS handles styling, and JavaScript runs interactive logic that reads inputs and updates the live DOM.'
        },
        {
          prompt: 'Why does this lesson recommend plain HTML, CSS, and vanilla JavaScript for Build #1 instead of a heavy web framework?',
          options: [
            'Zero installs or build steps—it runs directly in any browser and avoids hallucinated packages or broken dependencies',
            'Modern mobile browsers have dropped support for external JavaScript frameworks altogether',
            'Plain HTML/CSS/JS automatically provisions user accounts and a live cloud database',
            'Web frameworks are restricted to multi-page blogs and cannot calculate form totals'
          ],
          correctIndex: 0,
          explanation: 'Native HTML/CSS/JS runs directly in every browser with zero setup and eliminates an entire category of dependency and build-tool failures.'
        },
        {
          prompt: 'During your Build #1 stress-test, you clear the "Hours" box in your quote calculator and the total suddenly displays "$NaN". What should you ask the AI on round two?',
          options: [
            'Abandon the quote calculator idea and switch to building a static PDF instead',
            'Remove the live total box and tell users to add the line items manually',
            'Add a popup warning instructing users never to clear a number field',
            'Apply a narrow fix so empty or non-numeric inputs safely default to 0 instead of printing "NaN"'
          ],
          correctIndex: 3,
          explanation: 'Stress-testing empty and messy inputs exposes edge cases like "NaN" immediately so one surgical revision makes the tool solid.'
        },
        {
          prompt: 'Which of these is the strongest fit for a 15-minute single-page Build #1?',
          options: [
            'A multi-user video-streaming social network with live messaging and subscriptions',
            'A phone-friendly client intake form that turns answers into a 1-click copyable project brief',
            'A custom desktop operating system supporting hardware drivers and file encryption',
            'A multi-company enterprise accounting suite with automated bank reconciliation'
          ],
          correctIndex: 1,
          explanation: 'Single-screen utilities with 3–5 clear inputs and an immediate formatted or calculated output ship cleanly in 15 minutes and save real time right away.'
        }
      ]
    }
  },

  {
    id: 36,
    sectionId: 'building',
    optional: false,
    title: 'Build #2: Turning notes, PDFs, or spreadsheets into a live mini-app',
    hook: 'Most useful knowledge dies inside messy spreadsheets and long PDFs. Separate your data cleanly into JSON and turn it into a fast searchable hub.',
    readTimeMinutes: 7,
    glossaryTerms: ['json', 'workflow', 'prototype'],
    blocks: [
      {
        type: 'prose',
        heading: 'From static files to living, searchable tools',
        html: `
          <p>Look at the files sitting in your folders right now: a spreadsheet of trusted vendors or tools, a 30-page PDF handbook, curated reading notes, or an FAQ document clients keep asking you about. Nobody enjoys pinching and zooming a spreadsheet on a phone.</p>
          <p>The cleanest way to turn static knowledge into an interactive mini-app is a <strong>two-layer build</strong>: first convert your raw notes, CSV rows, or PDF sections into clean structured <strong>JSON</strong> (a neatly labeled list of records), and then build a lightweight viewer app that searches, filters, and displays those records.</p>
          <p>Why keep data separate from layout? Because next month, when you want to add five new items or update a link, you edit one clean JSON list in ten seconds—without risking a single typo in your app’s HTML or layout code.</p>
        `
      },
      {
        type: 'scenarioWalkthrough',
        title: 'Turning a 35-row spreadsheet into a live Resource Hub (4 steps)',
        steps: [
          {
            step: '1. Clean & structure to JSON',
            action: 'Paste your CSV rows or rough notes into your AI assistant and ask it to output one consistent JSON array with fixed fields (id, title, category, summary, link, tags).',
            result: 'Messy notes become clean, uniform index cards an app can filter reliably.'
          },
          {
            step: '2. Spot-check the data first',
            action: 'Scan the generated JSON for missing fields, inconsistent category spellings ("Design" vs. "design"), or any link the model accidentally invented.',
            result: 'Catches bad data before you write a single line of interface code.'
          },
          {
            step: '3. Build the filterable viewer',
            action: 'Ask your AI builder to render the JSON array as clean cards with a live search bar, category filter pills, and a visible result count.',
            result: 'Users find the exact entry they need in two taps on any screen.'
          },
          {
            step: '4. Add zero-result & action polish',
            action: 'Add a friendly empty state ("No items matched—clear filters") plus a direct action on each card (open link, copy template, or expand details).',
            result: 'Feels like a real published directory rather than a dumped table.'
          }
        ]
      },
      {
        type: 'beforeAfter',
        label: 'Hardcoded HTML paragraphs vs. JSON-powered mini-app',
        before: 'Hardcoded approach: All 40 study resources are typed manually inside 40 separate HTML <div> blocks. Adding search is painful, fixing one badge style means editing 40 places, and adding item #41 often breaks a closing tag.',
        after: 'JSON-powered approach: One clean RESOURCES array holds all 40 records with identical keys, while one small JavaScript function renders cards, powers instant keyword search, and builds category pills automatically.',
        takeaway: 'Separate content (JSON) from presentation (HTML/CSS/JS). You design the card once, and the app scales effortlessly from 10 items to 500.'
      },
      {
        type: 'copyablePrompt',
        title: 'Two-Step Prompt: Convert Raw Notes/CSV to JSON, Then Build the Hub',
        prompt: `STEP 1 — DATA EXTRACTION (run this first):
Convert the raw notes/CSV below into a valid JSON array.
Rules:
- Use this exact schema for every item: { "id", "title", "category", "summary", "actionLabel", "actionTextOrUrl", "tags": [] }
- Standardize category names (max 5 clean categories).
- Keep summaries to 1–2 crisp sentences.
- Do NOT invent missing links, prices, or facts; use "" if a field is not present in my source text.

Raw source material:
[PASTE YOUR NOTES, CSV, OR PDF EXCERPT HERE]

---
STEP 2 — MINI-APP BUILD (run after reviewing the JSON):
Build a single-page HTML/CSS/JS searchable resource hub powered by the verified JSON array below.
Include: instant keyword search (matching title, summary, and tags), clickable category filter pills ("All" + each category), a live result counter, an empty-state reset button, and mobile-first cards with 44px+ tap targets.`
      },
      {
        type: 'johnsNote',
        title: "Dr. John's Note",
        body: 'Some of the highest-leverage digital tools you will ever build do not invent new algorithms—they rescue valuable guides, directories, checklists, or study banks that were trapped inside unreadable PDFs and turn them into calm, searchable phone apps.'
      }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: 'Why is storing 40 directory entries in a structured JSON array better than hardcoding 40 separate HTML card blocks?',
          options: [
            'Browsers refuse to render pages that contain more than 20 static HTML card elements',
            'JSON files automatically check every external URL to confirm it is still active online',
            'Using a JSON array removes the need to write any CSS layout or typography rules',
            'Separating structured data from layout makes search, filtering, style updates, and adding items clean and low-risk'
          ],
          correctIndex: 3,
          explanation: 'Keeping data in JSON lets one clean renderer power search, filters, and consistent cards—so updating content never risks breaking page layout.'
        },
        {
          prompt: 'You paste a 25-row vendor spreadsheet into AI to convert into JSON. Before building the interface, what is the smartest spot-check to run on the JSON output?',
          options: [
            'Sort every single record strictly by character length from shortest to longest',
            'Check consistent category spellings, missing fields, and confirm the AI did not invent links absent from your source',
            'Strip out all descriptions and tags so every card only displays a raw record ID',
            'Export the structured JSON straight back into a static PDF before writing code'
          ],
          correctIndex: 1,
          explanation: 'Inconsistent categories ("Design" vs. "design") break filter pills, and checking against your source catches hallucinated URLs or fields before coding.'
        },
        {
          prompt: 'Why does the two-step prompt separate "Data Extraction to JSON" from "Mini-App Build" instead of combining raw messy notes and UI code in one shot?',
          options: [
            'Reviewing clean JSON first ensures your app runs on accurate, uniform records instead of mixing data bugs with UI bugs',
            'AI assistants cannot process spreadsheet rows and HTML templates inside the same account',
            'Step one automatically hosts your original spreadsheet file on a public cloud server',
            'Splitting the prompt lets the finished hub skip keyword search and category filters'
          ],
          correctIndex: 0,
          explanation: 'Validating your structured JSON before building the UI isolates data cleanup from layout work, preventing messy double-debugging.'
        },
        {
          prompt: 'A user types a misspelled word into your searchable hub and zero items match. What small polish detail keeps the experience calm and helpful?',
          options: [
            'Leave the card grid completely blank so the user assumes the list finished loading',
            'Force the entire browser tab to reload automatically every two seconds until results appear',
            'Display a clear empty-state message with a one-tap "Clear filters" button',
            'Hide the search bar and category pills as soon as a query returns zero matches'
          ],
          correctIndex: 2,
          explanation: 'A clear empty state with a reset button reassures the user the app is working and brings them back to the full list in one tap.'
        }
      ]
    }
  },

  {
    id: 37,
    sectionId: 'building',
    optional: false,
    title: 'Adding memory & user data (without writing backend code)',
    hook: 'Static tools forget everything on refresh. Learn when browser LocalStorage is enough, when to plug in Firebase, and four security rules every builder must keep.',
    readTimeMinutes: 7,
    edition: '2026 Edition',
    glossaryTerms: ['local-storage', 'firebase', 'api'],
    blocks: [
      {
        type: 'prose',
        heading: 'Two clean ways to give your tool memory',
        html: `
          <p>Right now, your single-page tools live in temporary browser memory—close the tab or hit refresh, and every checkbox or custom entry resets. Giving an app memory used to mean renting a server, managing a database, and building password systems from scratch.</p>
          <p>Today, practical builders cover 95% of real-world needs with two lightweight options:</p>
          <ul>
            <li><strong>LocalStorage</strong> (built into every browser): zero setup, zero accounts, instant saving—ideal when one person uses a tool on one device (like a personal habit tracker, study checklist, or saved draft preferences). The catch: data stays locked to that single browser and disappears if the user switches phones or clears browser storage.</li>
            <li><strong>Firebase (Auth + Firestore)</strong>: Google’s managed backend platform that your plain HTML/CSS/JS app connects to directly through clean browser <strong>APIs</strong>. Use Firebase whenever users need cross-device sync (phone + laptop), passwordless sign-in, a shared community board, or a real inbox capturing client intake forms or waitlist signups.</li>
          </ul>
        `
      },
      {
        type: 'comparisonTable',
        caption: 'Choosing the right memory layer for your tool',
        headers: ['Option', 'Where Data Lives', 'Syncs Across Devices?', 'Best Use Cases'],
        rows: [
          [
            'No Storage (Stateless)',
            'Temporary tab memory only',
            'No—resets on refresh',
            'Quick quote calculators, unit converters, one-off brief generators.'
          ],
          [
            'Browser LocalStorage',
            'Inside that user’s single browser',
            'No—device-specific',
            'Personal study checklists, theme preferences, draft auto-save for solo tools.'
          ],
          [
            'Firebase (Auth + Firestore)',
            'Managed cloud database',
            'Yes—instant across phone & laptop',
            'Multi-device trackers, client intake submissions, waitlists, shared resource directories.'
          ]
        ]
      },
      {
        type: 'stepperTabs',
        title: 'Four simple security rules for non-backend builders',
        steps: [
          {
            label: 'Secret Keys',
            title: 'Never paste paid secret API keys into browser JS',
            body: 'Anyone can right-click your live site and read your HTML and JavaScript files. A Firebase web config object is designed to be public (because Firestore Security Rules protect the database), whereas private secret keys—like paid OpenAI, Claude, or Stripe keys—must NEVER sit in frontend code.',
            example: 'If your app needs a paid AI API call, route it through a lightweight cloud function or serverless proxy—never paste sk-... keys into GitHub Pages.'
          },
          {
            label: 'Access Rules',
            title: 'Lock down Firestore Security Rules before sharing',
            body: 'During a quick 10-minute test, tutorials often use open "test mode" rules that let anyone read or delete every record. Before sharing your live link, tell your AI assistant to write strict rules matching user ownership (request.auth.uid == userId).',
            example: 'For a public waitlist form, allow anyone to create a submission with valid fields, while blocking public users from reading everyone else’s email addresses.'
          },
          {
            label: 'Passwordless',
            title: 'Skip custom passwords—use Google or Email links',
            body: 'Never build your own password database. Firebase Auth gives you 1-click Google sign-in and passwordless email links out of the box—safer for users and dramatically faster to ship.',
            example: 'You can even start users with silent anonymous sessions and let them link Google later without losing a single click of progress.'
          },
          {
            label: 'Data Diet',
            title: 'Collect only the fields you genuinely need',
            body: 'Every extra piece of personal data you store creates extra responsibility. If a waitlist only needs a first name and email, do not ask for home addresses, phone numbers, or birthdates.',
            example: 'Less stored data means cleaner forms, higher conversion, and smaller security risk.'
          }
        ]
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Public Firebase config vs. secret API keys',
        body: 'Everything shipped in your browser HTML/CSS/JS is publicly readable. Firebase’s project config identifies your project and relies on Firestore Security Rules for protection—but private AI or payment API keys grant direct billing access and must NEVER be placed in frontend code.'
      },
      {
        type: 'tryIt',
        id: 'try-l37-memory',
        title: 'Decide your tool’s memory & security plan',
        instruction: 'Before adding storage to your build, check these four architecture decisions.',
        checklist: [
          'Picked the lightest storage layer that fits: stateless, LocalStorage, or Firebase.',
          'Listed the exact minimum fields my tool needs to save (zero unnecessary personal data).',
          'Confirmed zero private/paid API keys (such as AI or payment keys) exist in my frontend JS files.',
          'If using Firestore, drafted explicit Security Rules so users cannot read or overwrite other people’s private data.'
        ]
      }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: 'You built a personal Pomodoro & study checklist for yourself that you only ever open on your laptop browser, and you want zero account setup. Which memory option is the cleanest fit?',
          options: [
            'Browser LocalStorage—instant device-local persistence with zero backend setup',
            'Provisioning a custom multi-region SQL server cluster and user login flow',
            'Keeping the tool stateless so every completed task wipes whenever you refresh',
            'Writing your daily checkboxes into a public editable document anyone can modify'
          ],
          correctIndex: 0,
          explanation: 'LocalStorage requires zero setup or sign-in and persists preferences cleanly inside that single browser.'
        },
        {
          prompt: 'A friend uses your habit tracker on their laptop in the morning, then opens the same link on their phone at night—and wants their ticks synced automatically. Why is LocalStorage no longer enough?',
          options: [
            'LocalStorage is only supported on desktop computers and does not run in mobile browsers',
            'LocalStorage automatically wipes every saved key after sixty seconds of inactivity',
            'LocalStorage stays locked to one browser on one device; cross-device sync needs a cloud database like Firebase Firestore',
            'LocalStorage can only remember theme colors and cannot store checkbox lists'
          ],
          correctIndex: 2,
          explanation: 'LocalStorage stays inside one device’s browser. Syncing across phone and laptop requires cloud storage such as Firebase Auth + Firestore.'
        },
        {
          prompt: 'You want your static GitHub Pages app to call a paid AI API using your private billing key (`sk-...`). Why must you NEVER paste that key directly into your frontend `app.js` file?',
          options: [
            'Browser JavaScript engines reject text strings that start with the prefix "sk-"',
            'GitHub Pages blocks all JavaScript execution whenever an external URL is called',
            'Paid API keys only authenticate properly when placed inside a CSS stylesheet',
            'Anyone can inspect your public frontend code, copy your key, and rack up charges on your billing account'
          ],
          correctIndex: 3,
          explanation: 'Browser code is completely visible to any visitor. Private billing keys belong on a secure server or cloud function—never in frontend JS.'
        },
        {
          prompt: 'You set up a public "Early Access Waitlist" form writing to Firestore. What should your Firestore Security Rules enforce?',
          options: [
            'Open read and write access so any visitor can inspect, edit, or delete every waitlist row',
            'Allow visitors to create a valid waitlist entry while blocking public reads of everyone else’s emails',
            'Deny every read and write rule permanently so no visitor can submit the form',
            'Omit security rules completely and rely on keeping the GitHub link unlisted'
          ],
          correctIndex: 1,
          explanation: 'Firestore security comes from server-enforced rules—letting users submit validated entries while blocking public reads of other people’s emails.'
        },
        {
          prompt: 'Why does this lesson advise using passwordless sign-in (Google 1-click or email magic links) via Firebase Auth instead of coding a custom password table?',
          options: [
            'Modern web browsers have removed standard HTML support for password input fields',
            'Custom password authentication automatically disables all Firestore Security Rules',
            'Managed passwordless sign-in is safer for users, avoids handling password storage yourself, and ships much faster',
            'Email magic links eliminate the need for a database when storing user progress'
          ],
          correctIndex: 2,
          explanation: 'Delegating authentication to Firebase’s passwordless providers removes risky password-handling mistakes and cuts friction for your users.'
        }
      ]
    }
  },

  {
    id: 38,
    sectionId: 'building',
    optional: false,
    title: 'Making it look good (especially on phones)',
    hook: 'People judge whether to trust your tool within three seconds on a phone screen. Strip away generic AI visual clutter and design mobile-first.',
    readTimeMinutes: 6,
    glossaryTerms: ['responsive-design', 'html-css-js', 'iteration'],
    blocks: [
      {
        type: 'beforeAfter',
        label: 'Generic "AI-generated" default vs. calm mobile-first craft',
        before: 'Default AI output: Neon purple-blue gradient banner, rocket and sparkle emojis beside every heading, 3 narrow columns crammed onto a 375px phone screen, faint 12px grey labels, and tiny 26px buttons stacked touching each other.',
        after: 'Calm mobile-first upgrade: Warm off-white background with crisp dark slate text, one confident brand accent, zero emoji icons in the UI, single-column phone layout at 375px with generous breathing room, 16px readable text, and 44px+ thumb-friendly buttons.',
        takeaway: 'You do not need to be a graphic designer to make a tool look credible—removing generic AI clutter and fixing mobile spacing solves 90% of visual problems.'
      },
      {
        type: 'prose',
        heading: 'Five high-leverage upgrades that cure the "AI-slop" look',
        html: `
          <p>Most people will open your finished link from a WhatsApp message, text, or LinkedIn post—meaning <strong>their very first impression happens on a 375px-wide phone screen</strong>, not your 15-inch laptop.</p>
          <p>AI models default to loud, cluttered templates unless you give clear visual guardrails. Apply these five calm rules on every build:</p>
          <ul>
            <li><strong>1. Design for 375px mobile-first:</strong> Stack inputs and cards cleanly in a single column on phones with zero horizontal side-scrolling, then let wider laptop screens add breathing room or two-column grids.</li>
            <li><strong>2. Respect 44px minimum tap targets:</strong> Every button, tab, checkbox row, and input should be at least 44px tall with clean space between neighbors so thumbs never mis-tap.</li>
            <li><strong>3. Cut emoji clutter:</strong> Replace scattered rockets, fire icons, and sparkles on headings and buttons with crisp typography, clear uppercase labels, or minimal single-color SVG icons.</li>
            <li><strong>4. Limit your palette to 2 real colors:</strong> Pick a warm neutral background, high-contrast dark text, one primary structural color, and one accent for primary buttons—never five competing gradients.</li>
            <li><strong>5. Keep body text at 16px+ with strong contrast:</strong> Tiny 12px pale-grey text looks fragile on phones and makes iOS Safari auto-zoom awkwardly when tapping inputs smaller than 16px.</li>
          </ul>
        `
      },
      {
        type: 'tryItDrill',
        title: 'Spot the visual or mobile flaw',
        instruction: 'Imagine opening each v1 tool on a 375px phone screen. Choose the strongest next action.',
        choices: [
          'Fix mobile layout & tap targets',
          'Strip generic AI visual clutter',
          'Clean and ready to ship'
        ],
        items: [
          {
            scenario: 'A quote calculator puts four filter buttons side-by-side at 24px height, and the right edge of the total card scrolls off-screen on a phone.',
            correctIndex: 0,
            feedback: 'Right. Buttons under 44px cause thumb mis-taps, and horizontal overflow at 375px breaks mobile trust immediately.'
          },
          {
            scenario: 'A client intake tool opens with a bright cyan-to-magenta gradient hero, glowing drop shadows on every box, and emojis prefixed onto all 9 form labels.',
            correctIndex: 1,
            feedback: 'Spot on. Stripping neon gradients, heavy glow shadows, and decorative emojis immediately makes the tool look calm and trustworthy.'
          },
          {
            scenario: 'A resource hub uses warm off-white surfaces, crisp 16px dark text, a single-column card layout at 375px, clear text labels, and 48px search/filter controls.',
            correctIndex: 2,
            feedback: 'Yes. High contrast, calm palette, single-column mobile rhythm, and generous tap targets—ready for real users.'
          },
          {
            scenario: 'Form input fields use 13px font size on an iPhone, causing the screen to awkwardly zoom in every time someone taps a box to type.',
            correctIndex: 0,
            feedback: 'Exactly. Setting mobile input font-size to at least 16px prevents jarring iOS auto-zoom and improves readability.'
          },
          {
            scenario: 'Every card on a clean study guide has a different rainbow border color and an animated bouncing "NEW!" badge fighting for attention.',
            correctIndex: 1,
            feedback: 'Correct. Competing colors and distracting motion dilute focus; one disciplined accent color lets the content lead.'
          }
        ]
      },
      {
        type: 'copyablePrompt',
        title: 'The "De-Slop & Mobile-First Polish" Revision Prompt',
        prompt: `Polish the visual design and mobile experience of this tool WITHOUT breaking any existing JavaScript behavior or changing calculation logic.

Apply these exact design rules:
1. Mobile-first at 375px width: single-column flow, zero horizontal scrolling, clean max-width (680px–960px) centered on desktop.
2. Tap targets: make every button, tab, and form input at least 44px tall with clear spacing; use at least 16px font size on inputs and body text.
3. Calm editorial palette: warm off-white page surface, pure white elevated cards with subtle 1px borders, high-contrast dark ink text, and ONE disciplined accent color for primary buttons.
4. Zero generic AI clutter: remove all decorative emojis from headings/buttons, remove neon gradients, and replace heavy shadows with clean whitespace and clear typography.
5. Keep all existing IDs, event handlers, and features working identically.`
      },
      {
        type: 'johnsNote',
        title: "Dr. John's Note",
        body: 'Design polish is not decoration—it is quiet credibility. Before sending your link to anyone, shrink your browser to 375px (or open it on your actual phone) and tap through the entire flow with one thumb. Five minutes of mobile polish makes a beginner build feel like a real product.'
      }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: 'Why should you test and design your tool for a 375px screen width first instead of only checking it on a wide laptop monitor?',
          options: [
            'Desktop laptops are unable to render centered single-column web layouts cleanly',
            'GitHub Pages refuses to publish repositories whose stylesheets exceed 375px',
            'JavaScript calculations run noticeably faster when the viewport width is narrow',
            'Most people first open shared links on a phone, so catching cramped controls and side-scrolling early builds instant trust'
          ],
          correctIndex: 3,
          explanation: 'Shared links are most often opened first on phones. Designing mobile-first at 375px eliminates side-scrolling and cramped layouts before scaling up to desktop.'
        },
        {
          prompt: 'What is the recommended minimum tap-target height for buttons, tabs, and inputs on phones—and why does it matter?',
          options: [
            'At least 44px tall with clean spacing so thumbs tap accurately without hitting neighboring controls',
            'Around 18px tall so twenty compact controls can stay visible above the fold at once',
            'At least 120px tall so users only ever see one button on the phone screen at a time',
            'Tap height does not affect usability as long as the button uses a bright gradient fill'
          ],
          correctIndex: 0,
          explanation: 'A 44px minimum target height matches human fingertip ergonomics and prevents frustrating mis-taps on mobile screens.'
        },
        {
          prompt: 'Which combination of changes best removes the generic "AI-generated" look from a rough v1 tool?',
          options: [
            'Adding extra sparkle emojis, bright neon gradients, and animated badges on every card',
            'Shrinking body text to 11px pale grey so long forms fit without scrolling on a phone',
            'Warm neutral surfaces, high-contrast dark text, one disciplined accent color, generous spacing, and zero UI emojis',
            'Pairing four distinct decorative display fonts across headings, inputs, and buttons'
          ],
          correctIndex: 2,
          explanation: 'Calm typography, strong contrast, generous whitespace, and a restrained color palette immediately replace loud AI template clutter with real craft.'
        },
        {
          prompt: 'Why does the "De-Slop & Mobile-First Polish" prompt explicitly say to keep existing IDs and JavaScript behavior untouched?',
          options: [
            'Because CSS stylesheets cannot override button colors if JavaScript exists on the page',
            'So the AI focuses strictly on visual and mobile CSS upgrades without renaming hooks or breaking working logic',
            'Because static hosts delete pages whenever HTML element IDs change between commits',
            'So the polished stylesheet only applies on desktop monitors while leaving mobile unchanged'
          ],
          correctIndex: 1,
          explanation: 'Locking scope during a visual polish pass stops the model from refactoring working logic or breaking button event listeners.'
        }
      ]
    }
  },

  {
    id: 39,
    sectionId: 'building',
    optional: false,
    title: 'When things break: practical debugging with AI',
    hook: 'Every builder breaks their app—usually right after a "quick tweak." Calm debugging is a four-step habit, not a coding superpower.',
    readTimeMinutes: 6,
    glossaryTerms: ['console-error', 'version-control', 'context'],
    blocks: [
      {
        type: 'prose',
        heading: 'Stop saying "it is broken"—hand the AI real evidence',
        html: `
          <p>Sooner or later, you will click a button and nothing will happen, or a sleek layout edit will wipe out your calculator logic. Beginners panic and type <em>"It’s broken!! Fix it!"</em>—which forces the AI to guess wildly and often rewrite working parts of your app into a bigger mess.</p>
          <p>Calm builders treat debugging like a mechanic checking a car’s fault code. Your browser already has a built-in inspection panel: open <strong>Developer Tools</strong> (Right-click → Inspect → <strong>Console</strong> tab). Whenever JavaScript hits a snag, a red <strong>console error</strong> appears showing the exact message, file name, and line number.</p>
          <p>Pair that exact error with two habits—<strong>clean reproduction steps</strong> (plus a quick screenshot if the bug is visual) and <strong>Git commits as save points</strong> before risky edits—and almost any bug resolves in one focused round.</p>
        `
      },
      {
        type: 'scenarioWalkthrough',
        title: 'Fixing a broken button calmly in 5 steps',
        steps: [
          {
            step: '1. Protect your working baseline first',
            action: 'Before asking AI for a big feature or layout change, make a quick Git commit (e.g., "Working v1 quote calculator").',
            result: 'You have an instant undo slot if the next edit goes sideways.'
          },
          {
            step: '2. Reproduce the bug cleanly',
            action: 'Refresh the page and repeat the exact sequence: enter "5" in Hours, toggle Rush Delivery on, click Calculate.',
            result: 'You confirm the failure happens reliably—not from a stale browser tab.'
          },
          {
            step: '3. Grab the Console evidence',
            action: 'Open DevTools → Console, copy the red error text (e.g., TypeError: Cannot read properties of null at app.js:42), and take a screenshot if anything looks visually misaligned.',
            result: 'Replaces vague guesswork with the exact broken line.'
          },
          {
            step: '4. Send a tight, scope-locked fix prompt',
            action: 'Share the repro steps, expected vs. actual behavior, and exact console error—ending with "Fix only the broken handler in app.js; do not rewrite HTML or CSS."',
            result: 'AI delivers a surgical 3-line fix instead of scrambling your whole project.'
          },
          {
            step: '5. Retest & save a new checkpoint',
            action: 'Reload, repeat the exact failing steps plus one happy path, confirm zero red Console errors, and commit the fix.',
            result: 'Your clean baseline moves forward safely.'
          }
        ]
      },
      {
        type: 'beforeAfter',
        label: 'Panic debugging vs. Calm Precision bug report',
        before: 'Panic prompt: "Hey the app is totally broken after your last change, clicking calculate does nothing. Please rewrite the whole thing so it actually works." → AI rewrites CSS, loses your custom palette, and introduces two new bugs.',
        after: 'Calm Precision report: "Repro: Enter 5 hours and click Calculate. Expected: Shows $500 total. Actual: Nothing updates. Console error: Uncaught TypeError: Cannot set properties of null (setting \'textContent\') at app.js:38. Scope lock: Fix only the element ID mismatch in app.js; keep all CSS and other functions untouched."',
        takeaway: 'An exact Console error plus a scope lock turns a 45-minute doom loop into a 30-second surgical fix.'
      },
      {
        type: 'promptFormula',
        title: 'The 4-Part Bug Report Formula',
        parts: [
          {
            tag: '01',
            label: 'REPRO — Exact 2–3 clicks or inputs',
            example: 'Open page on 375px width, type "Design" in search, click "Clear filters."'
          },
          {
            tag: '02',
            label: 'EXPECTED VS. ACTUAL — Clear contrast',
            example: 'Expected: All 30 cards reappear. Actual: The search box clears, but the card list stays filtered to 4 items.'
          },
          {
            tag: '03',
            label: 'EVIDENCE — Exact Console error or screenshot',
            example: 'Paste the full red Console error + line number (or attach a screenshot for layout bugs).'
          },
          {
            tag: '04',
            label: 'SCOPE LOCK — Protect working code',
            example: '"Fix only the resetFilter() function. Do not change my layout, colors, or data structure."'
          }
        ]
      },
      {
        type: 'callout',
        variant: 'remember',
        title: 'Treat Git commits like video-game save slots',
        body: 'Never make three risky edits in a row without saving a clean working checkpoint. If an AI edit tangles your app after two attempts, roll back cleanly to your last working commit and approach the change in a smaller step.'
      }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: 'You click "Generate Brief" in your tool and nothing happens on screen. What is the highest-leverage step to take before messaging your AI assistant?',
          options: [
            'Delete the project folder and ask the AI to rebuild the entire app from scratch',
            'Message the AI "this is totally broken, rewrite it" so it guesses a fresh approach',
            'Open browser DevTools → Console tab and copy the exact red error message and file line number',
            'Switch browsers or restart your Wi-Fi router without checking for JavaScript errors'
          ],
          correctIndex: 2,
          explanation: 'The browser Console reveals the exact error message and line number so the AI can pinpoint the true cause immediately instead of guessing.'
        },
        {
          prompt: 'Why should your bug report include an explicit "Scope Lock" (such as "Fix only the calculateTotal function; leave CSS untouched")?',
          options: [
            'Because AI editors refuse to modify JavaScript functions unless CSS is mentioned',
            'Because a Scope Lock automatically clears red warning messages inside DevTools',
            'Because longer prompts force the model to rebuild every file in the repository',
            'To stop the AI from rewriting working layout, styling, or unrelated features while fixing one small bug'
          ],
          correctIndex: 3,
          explanation: 'Without a scope lock, AI assistants often regenerate whole files—accidentally erasing visual polish or introducing brand-new bugs.'
        },
        {
          prompt: 'When is a screenshot especially useful alongside your bug report?',
          options: [
            'When the problem is visual—like overlapping buttons, misaligned cards, or side-scrolling on a phone screen',
            'When you want to skip writing down which buttons you clicked to reproduce the bug',
            'As a complete replacement for checking the Console tab when a JavaScript button fails',
            'Only after the bug is resolved and you are archiving the old version'
          ],
          correctIndex: 0,
          explanation: 'Screenshots let multimodal AI builders see exact spacing, contrast, and alignment issues directly, while Console errors pinpoint broken JavaScript logic.'
        },
        {
          prompt: 'How should a calm builder use Git commits while iterating on a working v1 tool?',
          options: [
            'Wait until the final v3 product is finished before creating the very first commit',
            'Save a clean Git commit whenever the tool works—before every risky change—so you can roll back in seconds',
            'Commit broken experiments repeatedly without testing so every error stays live',
            'Skip version control completely until a larger engineering team joins the project'
          ],
          correctIndex: 1,
          explanation: 'Frequent working commits act like game save slots, giving you total freedom to experiment without risking a working version.'
        }
      ]
    }
  },

  {
    id: 40,
    sectionId: 'building',
    optional: false,
    title: 'Putting your tool live for free (GitHub Pages)',
    hook: 'A working folder on your laptop is still a private draft. Turn it into a public, shareable HTTPS link in five minutes—with zero hosting bill.',
    readTimeMinutes: 6,
    glossaryTerms: ['github-pages', 'pwa', 'version-control'],
    blocks: [
      {
        type: 'prose',
        heading: 'From local folder to a public URL anyone can tap',
        html: `
          <p>Nothing makes your work real like a live URL. Because your Section V tools use plain HTML, CSS, and JavaScript with zero build step, you do not need paid servers or monthly subscriptions to publish them. <strong>GitHub Pages</strong> hosts static web apps completely free at a clean HTTPS address: <code>https://your-username.github.io/your-repo-name/</code>.</p>
          <p>Every time you commit and push an improvement to your repository’s <code>main</code> branch, GitHub Pages updates your public site automatically within about a minute. Just make sure your starting file is named exactly <code>index.html</code> (all lowercase) at the root of the repository.</p>
          <p>Want your live link to feel even closer to a native phone app? Adding two tiny optional <strong>PWA (Progressive Web App)</strong> files—a <code>manifest.webmanifest</code> (app name, theme color, icon) and a basic <code>service-worker.js</code> (caching your core HTML/CSS/JS)—lets people tap "Add to Home Screen" so your tool launches full-screen and even keeps opening on spotty connections.</p>
        `
      },
      {
        type: 'stepperTabs',
        title: 'Publish on GitHub Pages in 5 calm steps',
        steps: [
          {
            label: 'Check Files',
            title: 'Verify index.html & relative paths',
            body: 'Confirm your entry file is named index.html (lowercase) in the main folder, and make sure CSS, JS, and image links use relative paths like ./styles.css and ./app.js—never leading-slash paths like /styles.css.',
            example: 'Also double-check that zero private API keys or sensitive personal notes sit inside the folder before uploading.'
          },
          {
            label: 'Create Repo',
            title: 'Create a free public GitHub repository',
            body: 'Sign into GitHub, click New Repository, give it a clean lowercase URL-friendly name (like quote-calculator or creator-hub), select Public, and click Create.',
            example: 'Keep the repo name short and clear—it becomes the ending of your shareable public link.'
          },
          {
            label: 'Push Code',
            title: 'Push (or upload) your clean project files',
            body: 'From your AI code editor terminal—or using GitHub’s web "Upload files" button for a quick first launch—push your index.html, CSS, JS, and data files to the main branch.',
            example: 'Commit message tip: "Ship v1 quote calculator" keeps your history clear from day one.'
          },
          {
            label: 'Enable Pages',
            title: 'Turn on GitHub Pages in Settings',
            body: 'Open your repo’s Settings → Pages. Under Build and deployment, choose "Deploy from a branch", select Branch: main and Folder: / (root), then click Save.',
            example: 'Wait 30–90 seconds and refresh Settings → Pages to see your live green HTTPS URL appear at the top.'
          },
          {
            label: 'Phone Test',
            title: 'Open the live URL on your phone (not just your laptop)',
            body: 'Text or AirDrop the live link to your own phone and test every input, filter, and copy button on cellular data or an incognito tab.',
            example: 'Testing in a fresh phone browser catches broken image paths or stale desktop caches immediately.'
          }
        ]
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'The #1 GitHub Pages blank-page bug: leading-slash paths',
        body: 'GitHub Pages publishes project sites inside a subfolder URL (username.github.io/repo-name/). If your HTML links to "/styles.css" or "/app.js", the browser looks at the root domain instead of your repo folder and drops all styling and scripts. Always use relative paths like "./styles.css" and "./app.js".'
      },
      {
        type: 'interactiveChecklist',
        trackerId: 'ship-github-pages-l40',
        title: 'Live Launch Checklist (GitHub Pages + Mobile Check)',
        groups: [
          {
            label: 'Pre-Flight Folder Check',
            items: [
              { id: 'ghp-1', text: 'Main entry file is named index.html (lowercase) in the repository root' },
              { id: 'ghp-2', text: 'All CSS, JS, and data paths use relative ./ paths (no leading / root paths)' },
              { id: 'ghp-3', text: 'Zero private API keys or sensitive files are inside the repository' },
              { id: 'ghp-4', text: 'Page has a clean <title> so shared links look neat in WhatsApp or LinkedIn' }
            ]
          },
          {
            label: 'Live Deployment & Verification',
            items: [
              { id: 'ghp-5', text: 'GitHub Pages enabled on main branch / root folder' },
              { id: 'ghp-6', text: 'Opened live HTTPS URL on my own phone and completed one full user flow' },
              { id: 'ghp-7', text: 'Verified zero red Console errors on the live URL' },
              { id: 'ghp-8', text: 'Optional: added a PWA manifest so users can tap "Add to Home Screen"' }
            ]
          }
        ]
      },
      {
        type: 'johnsNote',
        title: "Dr. John's Note",
        body: 'The moment you send your own live HTTPS link to a friend and watch them open and use it on their phone is a quiet milestone. You are no longer just someone reading about AI—you are someone who ships working tools onto the live web.'
      }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: 'Your tool looked great locally on your laptop, but after publishing to `https://alex.github.io/quote-tool/`, all CSS styling disappeared and the JavaScript failed to load. What is the most likely culprit?',
          options: [
            'GitHub Pages restricts free repositories to plain text and strips CSS files on deploy',
            'Your HTML used leading-slash root paths like `/styles.css` instead of relative paths like `./styles.css`',
            'Static hosting requires every CSS file to be bundled through a paid build server first',
            'The browser automatically blocks local stylesheets on HTTPS domains ending in `.github.io`'
          ],
          correctIndex: 1,
          explanation: 'Project sites live under `/repo-name/`. Leading-slash paths point to the root domain and 404, whereas relative `./` paths resolve cleanly both locally and on GitHub Pages.'
        },
        {
          prompt: 'What must the main starting page of your repository be named so GitHub Pages loads it automatically at your live URL?',
          options: [
            'home_page_final_v2.html placed inside a docs archive folder',
            'main-app.js placed beside a zipped copy of your stylesheet',
            'index.html (all lowercase at the configured root folder)',
            'launch.pdf exported directly from your browser print menu'
          ],
          correctIndex: 2,
          explanation: 'GitHub Pages automatically serves `index.html` (exact lowercase) from the configured root folder as the default landing page.'
        },
        {
          prompt: 'What practical benefit do the two lightweight PWA files (`manifest.webmanifest` and a simple `service-worker.js`) add to a static GitHub Pages tool?',
          options: [
            'They let users add the tool to their phone home screen like an app and keep core assets loading on spotty connections',
            'They automatically submit and publish your website inside the Apple App Store without review',
            'They replace HTML and CSS completely with compiled native mobile code',
            'They encrypt public GitHub repositories so nobody can inspect frontend JavaScript'
          ],
          correctIndex: 0,
          explanation: 'A manifest enables home-screen installation with your app name and icon, and a service worker caches static assets for faster, offline-resilient loads.'
        },
        {
          prompt: 'After enabling GitHub Pages, how do you publish a future bug fix or v2 improvement?',
          options: [
            'Delete the existing repository and publish your updated files under a brand-new URL',
            'Submit a manual review ticket to GitHub support whenever your CSS or JS changes',
            'Export a fresh ZIP archive and email it manually to everyone who opened v1',
            'Commit and push your updated files to the `main` branch so GitHub Pages refreshes your live URL automatically'
          ],
          correctIndex: 3,
          explanation: 'GitHub Pages watches your chosen branch (`main`) and automatically redeploys your live link whenever you push new commits.'
        }
      ]
    }
  },

  {
    id: 41,
    sectionId: 'building',
    optional: false,
    title: 'Testing with 3 real people & shipping v2',
    hook: 'You are too close to your own build to see where new users stumble. Watch three real people try v1 silently, triage what matters, and ship a sharper v2.',
    readTimeMinutes: 5,
    glossaryTerms: ['user-testing', 'iteration', 'prototype'],
    blocks: [
      {
        type: 'mythBuster',
        title: 'Three user-testing habits that mislead new builders',
        items: [
          {
            myth: 'I need 50 survey replies before knowing what to improve in v2.',
            reality: 'Watching just 3 real people attempt one concrete task live exposes the biggest usability blockers far faster than 50 polite survey answers.'
          },
          {
            myth: 'If a tester hesitates, I should lean in and explain where to click.',
            reality: 'Coaching hides the exact friction you need to see. Stay silent—if you have to explain a button in person, the label or layout needs fixing.'
          },
          {
            myth: 'Every suggestion a tester makes belongs in v2.',
            reality: 'Helpful friends love pitching bonus features. Fix actual stumbling blocks first, and park extra feature wishes in a "Later" note.'
          }
        ]
      },
      {
        type: 'prose',
        heading: 'The Rule of 3: watch silently, then triage calmly',
        html: `
          <p>When you built a tool yourself, your brain fills in every gap automatically—you already know what "Tier B" means, why a field expects hours instead of days, and where the Copy button sits. Fresh users have none of that hidden context.</p>
          <p>Before declaring your project done, run <strong>silent user testing</strong> with <strong>3 real people</strong> who match (or resemble) your target user. Hand them your live GitHub Pages link on their phone, give them one realistic scenario (for example, <em>"Estimate a 6-hour weekend event shoot and copy the quote"</em>), ask them to think aloud, and <strong>do not interrupt or rescue them</strong>.</p>
          <p>Three five-minute sessions take fifteen minutes total—and almost always reveal the exact 2 or 3 small tweaks that make v2 feel effortlessly clear.</p>
        `
      },
      {
        type: 'comparisonTable',
        caption: 'How to triage v1 feedback before touching code',
        headers: ['Feedback Bucket', 'What You Observed', 'Action for v2'],
        rows: [
          [
            '1. Must-Fix Blocker',
            'A button fails on Safari, a calculation is off, or 2+ testers cannot finish the core task.',
            'Fix immediately—top priority for v2.'
          ],
          [
            '2. Clarity & Friction Fix',
            'Tester paused 5 seconds wondering what an input unit meant, or missed the Copy button below the fold.',
            'Tighten wording, add a short placeholder example, or simplify layout in v2.'
          ],
          [
            '3. Nice-to-Have Wish',
            '"It would be cool if this also generated slides, sent reminders, and synced with three calendars."',
            'Thank them warmly and park it in a "v3 / Later" note so v2 stays sharp.'
          ]
        ]
      },
      {
        type: 'scenarioWalkthrough',
        title: 'Your 20-minute v1 → v2 ship cycle',
        steps: [
          {
            step: '1. Give one realistic prompt, zero coaching',
            action: 'Send your live link to 3 people with one task: "Use this to plan one real post / estimate one real project, and tell me aloud wherever you hesitate."',
            result: 'Produces honest behavioral signals instead of polite "looks great!" compliments.'
          },
          {
            step: '2. Log exact moments of hesitation',
            action: 'Jot down where each person paused, tapped the wrong label, scrolled awkwardly, or asked "what goes here?" without jumping in to guide them.',
            result: 'A concrete, objective friction list.'
          },
          {
            step: '3. Circle patterns across the 3 testers',
            action: 'Sort notes into Must-Fix, Clarity Fix, and Later. Anything 2 or 3 people tripped over goes straight to the top.',
            result: '2 to 4 surgical changes instead of a messy full rebuild.'
          },
          {
            step: '4. Ship v2 in one clean commit',
            action: 'Apply those targeted fixes with your AI assistant, test on your phone, commit ("Ship v2 after 3-user test"), push to GitHub Pages, and share the updated link back with your testers.',
            result: 'A battle-tested v2 ready for your Section VI case study and portfolio.'
          }
        ]
      },
      {
        type: 'tryIt',
        id: 'try-l41-v2ship',
        title: 'Run your 3-person test and ship v2',
        instruction: 'Complete these four concrete steps on your live GitHub Pages tool to close out Section V as a true shipped builder.',
        checklist: [
          'Shared my live v1 link with 3 real people along with one specific realistic task.',
          'Watched or listened silently without coaching them through any button or label.',
          'Sorted their feedback into Must-Fix / Clarity Fixes vs. Parked Nice-to-Haves.',
          'Pushed at least 2 targeted v2 improvements live to GitHub Pages and verified them on a phone.'
        ]
      }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: 'During a v1 test of your quote calculator, a friend stares at the "Scope" dropdown for six seconds and asks, "Wait, what does Standard vs. Plus include?" What is the right response during the test?',
          options: [
            'Reach over, tap the right option on their phone for them, and explain your pricing logic',
            'Remind them gently that the pricing tiers are obvious once they finish reading the footer',
            'Remove the Scope dropdown immediately before letting them complete the rest of the flow',
            'Note the hesitation calmly, ask what they expected it to mean without defending the UI, and clarify the label in v2'
          ],
          correctIndex: 3,
          explanation: 'User testing measures the interface, not the user. Capturing hesitation without coaching reveals the exact unclear copy to fix in v2.'
        },
        {
          prompt: 'After testing your searchable resource hub with 3 people, here are four pieces of feedback. Which one should you park in "Later" instead of adding to v2?',
          options: [
            'Two testers missed the category filter pills because they clipped off-screen on mobile',
            'One featured template link opened a broken 404 error page',
            'One tester said "It would be fun if this also had a social feed, chat rooms, and weekly automated podcasts"',
            'All three testers paused because the Reset Filters button had no visible label'
          ],
          correctIndex: 2,
          explanation: 'Broken links and real usability friction belong in v2 right away; broad new feature wishes that expand scope should be parked for later.'
        },
        {
          prompt: 'Why is asking 3 people to complete one specific realistic task better than texting "Check out my app and tell me what you think!"?',
          options: [
            'Open-ended requests invite polite vague compliments, whereas a concrete task exposes real stumbling blocks and unclear labels',
            'Messaging apps automatically shorten links unless a two-sentence task prompt is included',
            'GitHub Pages requires at least three completed user tasks before activating mobile layouts',
            'Giving a task guarantees testers will suggest at least five new features to build'
          ],
          correctIndex: 0,
          explanation: 'Concrete tasks trigger real interaction and reveal exact friction points, while open-ended opinions mostly yield polite surface praise.'
        },
        {
          prompt: 'Why are you—the creator—the worst solo tester of your own v1 interface?',
          options: [
            'Web browsers render cached CSS differently for the GitHub account that owns the repository',
            'You already carry hidden context about what every label means and where every button hides, blinding you to first-time confusion',
            'Creators cannot run phone-width tests on their own GitHub Pages links until v2 is live',
            'Only dedicated QA engineers with specialized testing software can spot unclear button labels'
          ],
          correctIndex: 1,
          explanation: 'Familiarity hides ambiguity. Fresh eyes from 3 real people instantly reveal assumptions you did not realize you baked into your UI.'
        }
      ]
    }
  }
];
