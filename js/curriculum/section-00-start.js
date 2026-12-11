/**
 * The MedXAI Guide — Start Here (Lessons 1–3 authored; Lessons 4–5 next)
 * 100% General AI Core · Calm Precision voice · Non-repetitive composable blocks
 * Strict Lesson <-> Quiz alignment enforced.
 */

export const SECTION_00_LESSONS = [
  {
    id: 1,
    sectionId: 'start',
    optional: false,
    title: 'How this guide works',
    hook: 'Short lessons, clickable AI vocabulary, hands-on practice, and a straight line from curious beginner to shipping your first digital tool.',
    readTimeMinutes: 5,
    edition: '2026 Edition',
    glossaryTerms: ['llm', 'prompt', 'context'],
    blocks: [
      {
        type: 'prose',
        heading: 'Built to be finished, not bookmarked',
        html: `
          <p>Most people do not fail at AI because the technology is too technical. They stall because every week brings ten new apps, fifty loud threads, and no clear order for what to learn first.</p>
          <p>This guide cuts through that noise. Across <strong>40 required core lessons</strong> (plus <strong>4 optional tool spotlights</strong> in Section III that never block graduation), we move in one straight line: understand how an LLM actually works, master everyday prompting and context, and build and publish a real digital tool of your own.</p>
          <p>Every lesson takes <strong>5 to 7 minutes</strong> and reads comfortably on a phone. Whenever you see a word underlined with coral dots, tap it for an instant plain-English definition without losing your place.</p>
        `
      },
      {
        type: 'stepperTabs',
        title: 'How each lesson works (4 parts)',
        steps: [
          {
            label: 'Read',
            title: 'Plain English first, zero filler',
            body: 'Short paragraphs focused on durable mental models that still work even when AI interfaces change next month.',
            example: 'Every registered AI term is also collected in the searchable Glossary tab in your menu.'
          },
          {
            label: 'Try It',
            title: 'One hands-on micro-exercise',
            body: 'Reading feels productive, but skill only sticks when you apply it. Lessons include practical scenario drills, checklists, or live builders.',
            example: 'You leave with reusable assets—clean prompts, a 1-page spec, or a working web app.'
          },
          {
            label: 'Quick Check',
            title: 'Short applied questions—no joke answers',
            body: 'Passing a 3–5 question applied check (~60–67%) earns XP and unlocks the next required core lesson. Every answer gives an instant explanation.',
            example: 'Optional Section III lessons stay freely open from day one so you can browse or skip them anytime.'
          },
          {
            label: 'Cloud Sync',
            title: 'Zero signup wall on Lesson 1, full sync at Lesson 3',
            body: 'A silent anonymous cloud session starts automatically right now so nothing slows you down. After Lesson 3, linking Google or Email preserves your exact progress across devices and unlocks the 600+ AI Prompt Book.',
            example: 'Questions along the way? The MedXAI Builders WhatsApp Group is open in the sidebar from Lesson 1.'
          }
        ]
      },
      {
        type: 'mythBuster',
        title: 'Three myths to leave at the door',
        items: [
          {
            myth: 'I need a coding background before I can build a real digital tool with AI.',
            reality: 'Clear thinking and plain-English instructions matter more than memorizing code syntax. Section V walks you step by step from idea to live link.'
          },
          {
            myth: 'Skilled AI users rely on secret "magic prompts."',
            reality: 'Magic prompts break the moment your real work changes. Giving clear context and refining calmly beats copied formulas every time.'
          },
          {
            myth: 'I have to master every new AI app launched this week.',
            reality: 'Depth on one or two core tools beats shallow dabbling across twelve. That is why Section III stays optional.'
          }
        ]
      },
      {
        type: 'johnsNote',
        title: "Dr. John's Note",
        body: 'Do not binge twenty lessons in one night. Two calm lessons a day—actually pausing to complete the Try It exercise—will put you further ahead in a month than passively watching ten hours of AI hype videos.'
      },
      {
        type: 'tryIt',
        id: 'try-l1-ready',
        title: 'Quick 30-second orientation check',
        instruction: 'Tick these three small checks before taking your first Quick Check.',
        checklist: [
          'I tapped at least one dotted coral glossary word above to test the instant definition popover.',
          'I know optional Section III lessons can be jumped into or skipped without blocking graduation.',
          'I am pacing myself steadily toward building and shipping a real digital tool in Section V.'
        ]
      }
    ],
    quiz: {
      passScore: 2,
      questions: [
        {
          prompt: 'You want to complete the course and graduate, but you do not need Video AI right now. How should you handle Section III (Specialized AI Tools)?',
          options: [
            'Finish all four Section III lessons first because every lesson in the guide is mandatory',
            'Skip or browse Section III freely—those 4 lessons are optional and never block graduation',
            'Wait until you finish Lesson 44 before opening any Section III lesson',
            'Start over from Lesson 1 and switch to a shorter track'
          ],
          correctIndex: 1,
          explanation: 'Section III (Lessons 19–22) is an optional reference directory. You can explore it anytime or skip it completely without blocking core progress or graduation.'
        },
        {
          prompt: 'Why does the guide start silently without a signup wall on Lesson 1, then prompt you to link Google or Email after Lesson 3?',
          options: [
            'Because progress in Lessons 1–3 is never saved',
            'So you can experience the guide immediately with zero friction, then preserve that exact progress across devices and unlock the 600+ AI Prompt Book',
            'Because anonymous sessions expire after 60 seconds',
            'So you can bypass the Quick Check quizzes in Lessons 1–3'
          ],
          correctIndex: 1,
          explanation: 'Silent anonymous sync removes upfront friction on Lesson 1; linking Google or Email after Lesson 3 keeps your exact session synced across devices and unlocks the 600+ Prompt Book.'
        },
        {
          prompt: 'According to the Myth vs. Reality section in this lesson, what beats memorizing copied "magic prompts"?',
          options: [
            'Installing at least ten new AI apps every month',
            'Giving clear context and refining your outputs calmly',
            'Bingeing twenty lessons in one sitting without doing exercises',
            'Writing all software code completely by hand first'
          ],
          correctIndex: 1,
          explanation: 'Copied "magic prompts" break as soon as your real task shifts; clear context and calm refinement work reliably across any tool.'
        }
      ]
    }
  },

  {
    id: 2,
    sectionId: 'start',
    optional: false,
    title: "What you'll be able to do (and build) by the end",
    hook: 'Casual chatting is only the ground floor. Here are the three concrete levels of AI capability this guide builds—ending with a live digital tool of your own.',
    readTimeMinutes: 6,
    edition: '2026 Edition',
    glossaryTerms: ['workflow', 'vibe-coding', 'prototype', 'spec'],
    blocks: [
      {
        type: 'prose',
        heading: 'The gap between casual chatting and real output',
        html: `
          <p>Most people open an AI chat box, type a vague one-liner, get a bland paragraph back, and conclude that AI is mostly good for rewriting emails. That is not a tool limit—it is a level-one habit.</p>
          <p>This guide takes you through <strong>three clear levels</strong>: knowing how to pick and prompt the right tool (Level 1), turning repetitive tasks into reliable content and work workflows (Level 2), and using vibe coding to ship an actual interactive digital app people can open via a live URL (Level 3).</p>
          <p>Every tool you build in Section V starts the same way: a short <strong>plain-English 1-page spec</strong> spelling out who uses it, what inputs it takes, and what result it produces. That single page is what turns a vague wish into a clean working prototype on the first try.</p>
        `
      },
      {
        type: 'beforeAfter',
        label: 'Same bottleneck — casual prompting vs. building a practical digital tool',
        before: 'Casual user: Every week they paste rough notes into chat, ask "write me 5 posts and a summary," re-explain their tone and format from scratch, and still spend an hour editing.',
        after: 'AI Builder: Turns that process into a lightweight content workflow web app—drop in raw notes, pick audience and format, generate structured drafts with built-in checklists, and share the link with their team or clients.',
        takeaway: 'When a task repeats across people or clients, turning it into a small interactive digital app saves orders of magnitude more time than re-prompting from scratch.'
      },
      {
        type: 'comparisonTable',
        caption: 'The three levels you will move through in this guide',
        headers: ['Level', 'What changes in your work', 'Concrete output'],
        rows: [
          [
            '1. Clear Operator (Sections I–II)',
            'Understand how models work, pick 1–2 primary tools, and stop falling for confident wrong answers.',
            'Reliable daily answers with clear verification habits.'
          ],
          [
            '2. Workflow Practitioner (Section IV)',
            'Combine context, structured prompts, docs, visuals, and video into repeatable weekly workflows.',
            'A repeatable content workflow, research synthesizer, or spreadsheet cleaner.'
          ],
          [
            '3. Practical Builder (Sections V–VI)',
            'Write a plain-English 1-page spec, build an interactive prototype, add cloud storage, and publish it live for free.',
            'A live digital app: interactive quote calculator, content workflow generator, searchable resource hub, or client intake portal.'
          ]
        ]
      },
      {
        type: 'tryItDrill',
        title: 'Quick Prompt, Repeatable Workflow, or Digital App Build?',
        instruction: 'Good builders never over-engineer a 30-second task—and never stay stuck manually repeating a workflow that deserves a real tool. Pick the best level for each scenario.',
        choices: ['Quick Prompt', 'Repeatable Workflow', 'Digital App Build'],
        items: [
          {
            scenario: 'You need to soften the tone of one awkward email before sending it in two minutes.',
            correctIndex: 0,
            feedback: 'Spot on. A one-off task with no repetition only needs one clean prompt.'
          },
          {
            scenario: 'Every Friday you turn raw meeting transcripts into a 5-bullet client update following your exact house format.',
            correctIndex: 1,
            feedback: 'Yes. Weekly repetition with fixed structure is the ideal fit for a saved Project/prompt workflow.'
          },
          {
            scenario: 'Prospective clients keep DMing you asking for prices; you want a shareable phone-friendly quote calculator where they pick options and see an instant estimate.',
            correctIndex: 2,
            feedback: 'Exactly. Interactive user inputs plus a shareable URL is a textbook single-page digital app.'
          },
          {
            scenario: 'You want a searchable community resource hub where members filter verified tools, templates, and guides on their phones.',
            correctIndex: 2,
            feedback: 'Right. Searchable, filterable digital hubs are one of the highest-value micro-apps you can ship in Section V.'
          },
          {
            scenario: 'You want five headline variations for a slide deck you are presenting once this afternoon.',
            correctIndex: 0,
            feedback: 'Correct. One-time ideation is a classic quick prompt.'
          }
        ]
      }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: 'Someone spends two hours building an interactive web app just to rewrite a single one-off email they need to send today. What principle from this lesson did they miss?',
          options: [
            'Matching the solution level to the task—one-off jobs only need a quick prompt, not a full app build',
            'Interactive web apps cannot handle text or email formatting',
            'You must buy a paid enterprise AI subscription before building anything',
            'Workflows are only meant for video editing'
          ],
          correctIndex: 0,
          explanation: 'Good AI judgment means picking the lightest level that solves the job: Quick Prompt for one-offs, Repeatable Workflow for recurring formats, and Digital App Build for interactive shareable tools.'
        },
        {
          prompt: 'Before asking an AI builder tool to generate a working prototype, what single plain-English document does this lesson say keeps your first version clean and on target?',
          options: [
            'A 50-page software engineering textbook',
            'A short 1-page spec spelling out who uses the tool, what inputs it takes, and what result it produces',
            'A blank prompt asking the AI to "surprise me with a useful app"',
            'A spreadsheet listing every AI company founded since 2020'
          ],
          correctIndex: 1,
          explanation: 'A concise 1-page spec defines users, inputs, and outputs in plain English so the AI builds a focused prototype instead of guessing.'
        },
        {
          prompt: 'Which of these is the strongest example of a Level 3 (Digital App Build) from this lesson?',
          options: [
            'Asking an assistant for three dinner ideas tonight',
            'Summarizing one article you will never read again',
            'Shipping a phone-friendly interactive quote calculator or searchable resource hub that clients or a team can open via a link',
            'Checking the spelling of a single paragraph'
          ],
          correctIndex: 2,
          explanation: 'Interactive inputs, filtering, or a shareable link used repeatedly by others is where small digital web apps create huge leverage.'
        },
        {
          prompt: 'What separates a Level 2 Workflow Practitioner from a Level 1 casual user?',
          options: [
            'Using AI exclusively for one-line questions',
            'Turning recurring weekly tasks (like content drafts or client summaries) into repeatable structured workflows instead of re-explaining from scratch every time',
            'Switching to a brand-new AI tool every Monday morning',
            'Avoiding all verification checks to save time'
          ],
          correctIndex: 1,
          explanation: 'Level 2 moves past one-off chatting by packaging your context, tone, and structure into reusable workflows you run consistently.'
        }
      ]
    }
  },

  {
    id: 3,
    sectionId: 'start',
    optional: false,
    title: 'Your 10-week roadmap',
    hook: 'A calm, 4-stage self-paced plan from zero to shipping your first live digital tool—built for busy schedules, not rigid daily countdowns.',
    readTimeMinutes: 6,
    edition: '2026 Edition',
    glossaryTerms: ['iteration', 'workflow', 'prototype'],
    blocks: [
      {
        type: 'prose',
        heading: 'Why stage-based pacing beats rigid daily streaks',
        html: `
          <p>Self-paced courses usually fail in one of two ways: either there is no structure at all and "later" turns into never, or there is a rigid daily countdown that makes you feel behind the first week life gets busy.</p>
          <p>This guide uses a <strong>4-stage, 10-week roadmap</strong> instead. At roughly <strong>four short lessons a week</strong> (~25 minutes total per week), you move smoothly from foundations to shipping a live digital tool—and if a hectic week hits, you simply pick up cleanly at your next unlocked lesson without starting over.</p>
          <p>Notice the deliberate sequence: <strong>Stage 1</strong> builds foundations and settles you on 1–2 primary tools so you stop tool-hopping; <strong>Stage 2</strong> turns everyday work into repeatable workflows; <strong>Stage 3</strong> builds and publishes your digital tool; and <strong>Stage 4</strong> puts your v1 in front of 3 real people so their honest feedback shapes a polished v2 and LinkedIn case study.</p>
        `
      },
      {
        type: 'roadmapTabs',
        stages: [
          {
            label: 'Weeks 1–2',
            title: 'Stage 1: Clear Foundations',
            summary: 'Understand how models predict and fail, master essential AI words, and choose 1–2 primary assistants instead of chasing every new headline.',
            steps: [
              { text: 'Complete Start Here & Section I (What Is AI & How It Works)' },
              { text: 'Practice core AI terms with the Lesson 8 interactive flashcard deck' },
              { text: 'Pick 1 primary assistant + 1 backup in Section II so your skill compounds' }
            ]
          },
          {
            label: 'Weeks 3–5',
            title: 'Stage 2: Everyday Workflows',
            summary: 'Turn AI into a steady multiplier across reading, docs, brainstorming, spreadsheets, visuals, and short video—backed by calm fact-checking.',
            steps: [
              { text: 'Apply the 4-part prompt structure and multi-round iteration loop' },
              { text: 'Set up Custom Instructions or a reusable Project for your top weekly workflow' },
              { text: 'Lock in hallucination checks and privacy hygiene in Lesson 32' }
            ]
          },
          {
            label: 'Weeks 6–8',
            title: 'Stage 3: Build & Ship Your Digital Tool',
            summary: 'Cross from user to builder: write a 1-page spec, build practical single-page and data-backed digital apps, polish them for phones, and host them live for free.',
            steps: [
              { text: 'Ship Build #1: a practical single-page calculator, intake tool, or content workflow app' },
              { text: 'Ship Build #2: turn structured notes, PDFs, or spreadsheets into a live interactive mini-app' },
              { text: 'Publish live on GitHub Pages and verify every button works on your phone' }
            ]
          },
          {
            label: 'Weeks 9–10',
            title: 'Stage 4: Real Users & Proof of Work',
            summary: 'Put your live link in front of 3 real people, fix the friction they actually hit, write a crisp 1-page case study, and claim your MedXAI credential.',
            steps: [
              { text: 'Watch 3 real people use your live v1 and ship a cleaner v2' },
              { text: 'Write a short case study linking the problem, your build, and the live URL' },
              { text: 'Pass the Final Scenario Check and add your certificate to LinkedIn' }
            ]
          }
        ]
      },
      {
        type: 'callout',
        variant: 'remember',
        title: 'Remember this',
        body: 'Four short lessons a week finishes all 40 required core lessons in 10 weeks—leaving you with a live digital tool you built, not just a folder of unread bookmarks.'
      },
      {
        type: 'interactiveChecklist',
        trackerId: 'roadmap-10w',
        title: 'Your 10-Week Milestone Tracker (Synced to Your Account)',
        groups: [
          {
            label: 'Stage 1 · Foundations (Weeks 1–2)',
            items: [
              { id: 'r1-1', text: 'Completed Start Here and set my weekly study rhythm' },
              { id: 'r1-2', text: 'Understood LLMs, tokens, context windows, and hallucinations' },
              { id: 'r1-3', text: 'Settled on 1–2 primary AI assistants and stopped tool-hopping' }
            ]
          },
          {
            label: 'Stage 2 · Everyday Workflows (Weeks 3–5)',
            items: [
              { id: 'r2-1', text: 'Built a reusable content or admin workflow I use every week' },
              { id: 'r2-2', text: 'Created a clean visual or short video clip with AI' },
              { id: 'r2-3', text: 'Audited my privacy settings and verification habits' }
            ]
          },
          {
            label: 'Stage 3–4 · Build & Ship (Weeks 6–10)',
            items: [
              { id: 'r3-1', text: 'Wrote a plain-English 1-page spec for a digital tool I want to ship' },
              { id: 'r3-2', text: 'Published a live working tool online for free on GitHub Pages' },
              { id: 'r3-3', text: 'Tested v1 with 3 real people, shipped v2, and earned my LinkedIn certificate' }
            ]
          }
        ]
      },
      {
        type: 'johnsNote',
        title: "Dr. John's Note",
        body: 'Right after you pass this Quick Check, a short prompt will offer to link Google or Email. Take ten seconds to save your account—it keeps your roadmap ticks synced between phone and laptop, puts you on the Hall of Fame, and unlocks the protected 600+ AI Prompt Book right in your sidebar.'
      }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: 'Work gets chaotic and you miss five days of the guide. Following this lesson’s stage-based pacing, what should you do next?',
          options: [
            'Reset back to Lesson 1 because you missed a daily streak',
            'Resume calmly at your next unlocked lesson and keep moving toward your current stage milestone',
            'Skip straight to Lesson 40 without reading Sections I–IV',
            'Read twenty lessons in one night without doing any Try It exercises'
          ],
          correctIndex: 1,
          explanation: 'The 4-stage roadmap is built for real schedules—picking up calmly at your next unlocked lesson beats guilt-quitting or rushing.'
        },
        {
          prompt: 'Roughly how many short lessons per week does it take to finish all 40 required core lessons in 10 weeks?',
          options: [
            'About 1 lesson a month',
            'About 4 short lessons a week',
            'At least 15 lessons every single weekend',
            'All 40 lessons must be finished inside Week 1'
          ],
          correctIndex: 1,
          explanation: 'At four short 5–7 minute lessons a week, you finish the entire 40-lesson core smoothly in 10 weeks.'
        },
        {
          prompt: 'Why does Stage 4 ask you to put your live v1 tool in front of 3 real people before writing your final case study?',
          options: [
            'Because GitHub Pages blocks links until three visitors click them',
            'So honest feedback from real users exposes friction you can fix for a polished v2',
            'To prove you avoided using AI during development',
            'Because the certificate requires 3,000 social media followers'
          ],
          correctIndex: 1,
          explanation: 'Watching 3 real people test your v1 catches real usability friction quickly so your v2 and case study reflect something genuinely useful.'
        },
        {
          prompt: 'What unlocks when you pass Lesson 3 and link your Google or Email account?',
          options: [
            'Automatic credit for Lessons 4 through 44',
            'Cross-device sync for your progress and roadmap tracker, Hall of Fame standings, and the protected 600+ AI Prompt Book',
            'Free paid Pro accounts on every AI platform',
            'Immediate download of the final graduation certificate'
          ],
          correctIndex: 1,
          explanation: 'Linking Google or Email preserves your exact Lessons 1–3 progress across phone and laptop, joins the Hall of Fame, and unlocks the 600+ AI Prompt Book.'
        }
      ]
    }
  },

  {
    id: 4,
    sectionId: 'start',
    optional: false,
    title: 'Setting up your free AI workspace',
    hook: 'You do not need a credit card or ten browser tabs. Set up one clean, private free workspace in five minutes.',
    readTimeMinutes: 5,
    edition: '2026 Edition',
    glossaryTerms: ['data-privacy', 'workflow'],
    blocks: [
      {
        type: 'prose',
        heading: 'Clean workspace, calmer thinking',
        html: `
          <p>Beginners often open six AI accounts on day one, leave privacy settings on default, lose track of their best prompts inside messy chat histories, and feel overwhelmed before week two.</p>
          <p>Before learning theory, set up a <strong>lightweight, free workspace</strong>: two free core AI accounts (we compare them thoroughly in Section II, so start with whichever two are easiest—such as ChatGPT, Claude, or Gemini), one simple notes folder for saving prompts that worked, and your privacy controls flipped cleanly before uploading any work files.</p>
          <p>Inside your AI account settings, look for the <strong>training opt-out</strong> toggle (often labeled "Improve the model for everyone" or "Chat history &amp; training"). Turning it off takes ten seconds and prevents your everyday drafts from feeding future training runs. Even with it off, treat every free web chat like a shared office whiteboard: never paste passwords, bank credentials, or confidential personal IDs.</p>
        `
      },
      {
        type: 'stepperTabs',
        title: 'Your 5-minute free workspace setup',
        steps: [
          {
            label: 'Two Accounts',
            title: 'Create 2 free core assistant accounts',
            body: 'Having one primary tool plus one backup keeps you moving smoothly when one hits a free usage limit or gives a flat first draft.',
            example: 'Popular zero-cost pairs: ChatGPT + Claude, or Gemini + Claude.'
          },
          {
            label: 'Privacy First',
            title: 'Check your training opt-out toggle',
            body: 'Open Settings → Data Controls (or Privacy) and disable model training on your chats. Keep private IDs, passwords, and financial keys out of prompts altogether.',
            example: 'Replace real names or account numbers with clean placeholders like "Client A" or "Company X" before pasting.'
          },
          {
            label: 'Prompt Bank',
            title: 'Pin one plain folder or doc for reusable prompts',
            body: 'Create a single note in Apple Notes, Google Docs, or Notion called "My Working Prompts." Every time a prompt produces an unusually crisp output, paste it there immediately.',
            example: 'In three weeks you will have a personal playbook tailored to your own job—worth far more than random viral lists.'
          },
          {
            label: 'Browser Tidy',
            title: 'Bookmark your workspace strip',
            body: 'Pin your two AI tools, your Working Prompts note, and this guide side by side in a bookmarks bar or phone home screen so starting a session takes one tap.',
            example: 'You can install this guide onto your phone home screen via your browser menu ("Add to Home Screen") so it works even offline.'
          }
        ]
      },
      {
        type: 'interactiveChecklist',
        trackerId: 'workspace-setup-l4',
        title: 'Workspace Setup Checklist',
        groups: [
          {
            label: 'Complete once before Section I',
            items: [
              { id: 'ws-1', text: 'Signed into 2 free core AI assistants (primary + backup)' },
              { id: 'ws-2', text: 'Checked Settings → Privacy / Data Controls for training opt-out' },
              { id: 'ws-3', text: 'Created a single "My Working Prompts" note to save prompts that work well' },
              { id: 'ws-4', text: 'Bookmarked my workspace (or added The MedXAI Guide to my phone home screen)' }
            ]
          }
        ]
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Simple Anonymization Habit',
        body: 'Before pasting sensitive notes, swap identifying details for labels like "Person A" or "Project North." You get the exact same strategic help with zero unnecessary exposure.'
      }
    ],
    quiz: {
      passScore: 2,
      questions: [
        {
          prompt: 'Why does this lesson recommend starting with two free core AI accounts instead of signing up for ten different AI apps on day one?',
          options: [
            'Because browsers only allow two AI accounts per laptop',
            'One primary assistant plus one backup keeps your workspace tidy and lets you keep working if one hits a free limit or gives a weak draft',
            'Because paid tools automatically stop working if you sign up for more than two free apps',
            'Because two accounts automatically sync their chat histories together'
          ],
          correctIndex: 1,
          explanation: 'A primary tool plus a single backup removes clutter while protecting your momentum against usage limits or off-day outputs.'
        },
        {
          prompt: 'You want an AI assistant to polish a draft email containing a client’s private phone number and bank details. What is the cleanest habit taught in this lesson?',
          options: [
            'Paste everything as-is once you turn on dark mode',
            'Turn on your training opt-out setting AND replace sensitive identifiers with placeholders like "Client A" before pasting',
            'Send the details in five separate short messages instead of one',
            'Avoid using AI for any business writing at all'
          ],
          correctIndex: 1,
          explanation: 'Enabling training opt-out reduces retention risk, and swapping private identifiers for placeholders guarantees sensitive data never enters a chat box.'
        },
        {
          prompt: 'What is the purpose of keeping a single "My Working Prompts" note from day one?',
          options: [
            'To collect 10,000 unverified prompts scraped from social media',
            'To save prompts that genuinely worked well on your own tasks so you build a reusable personal playbook instead of digging through old chats',
            'Because AI tools delete every chat after 24 hours by law',
            'To share your account passwords across devices'
          ],
          correctIndex: 1,
          explanation: 'Capturing your own proven prompts builds a practical, personalized workflow library you can reuse in seconds.'
        }
      ]
    }
  },

  {
    id: 5,
    sectionId: 'start',
    optional: false,
    title: 'The "Calm Precision" mindset',
    hook: 'The people getting real value from AI are rarely the loudest on social media. They operate by four quiet rules.',
    readTimeMinutes: 5,
    glossaryTerms: ['iteration', 'prompt', 'context'],
    blocks: [
      {
        type: 'prose',
        heading: 'Why hype makes you worse at using AI',
        html: `
          <p>Open any social feed and you will see two extremes: breathless hype claiming every new release changes human history by Tuesday, or cynical dismissal claiming AI is useless because it tripped on one riddle.</p>
          <p>Neither extreme helps you ship better work. The operating philosophy behind this entire guide is <strong>Calm Precision</strong>—treating AI as a fast, capable, fallible collaborator whose output rises or falls based on the clarity of your thinking.</p>
          <p>Calm Precision rests on four practical rules: <strong>1) Clarity before speed</strong> (know what a good answer looks like before prompting); <strong>2) Verify anything that carries stakes</strong> (numbers, names, code behavior); <strong>3) Iterate calmly instead of restarting in frustration</strong> (give specific surgical feedback on round two); and <strong>4) Own the final output</strong> (your name goes on the work, not the model’s).</p>
        `
      },
      {
        type: 'beforeAfter',
        label: 'Frustrated reacting vs. Calm Precision when an AI output misses the mark',
        before: 'Reaction: AI gives a stiff, overly long draft → User types "This sucks, make it better" → Gets another stiff draft → Closes the tab thinking AI cannot write.',
        after: 'Calm Precision: User spots the exact two issues and replies: "Cut this by half, remove the formal opening, and replace the abstract bullet points with one concrete example from a small online bakery." → Clean usable draft in 20 seconds.',
        takeaway: 'Specific critique beats vague frustration. Treat round one as raw clay, not a pass/fail verdict.'
      },
      {
        type: 'scenarioWalkthrough',
        title: 'The 4 Calm Precision habits in action',
        steps: [
          {
            step: '1. Clarity first',
            action: 'Spend 20 seconds writing down your real audience and goal before opening the chat.',
            result: 'Cuts vague back-and-forth in half.'
          },
          {
            step: '2. Surgical iteration',
            action: 'Tell the model exactly what to keep, cut, or change on round two.',
            result: 'Outputs sharpen dramatically instead of drifting randomly.'
          },
          {
            step: '3. Verification where stakes matter',
            action: 'Double-check statistics, quotes, dates, and button behavior before sending or shipping.',
            result: 'Zero embarrassing errors under your name.'
          },
          {
            step: '4. Human ownership',
            action: 'Read the final output aloud or test the final build yourself before publishing.',
            result: 'Work sounds unmistakably like you—not generic template output.'
          }
        ]
      },
      {
        type: 'tryItBuilder',
        title: 'Practice a surgical round-2 revision prompt',
        instruction: 'Fill in the three blanks below to practice giving calm, specific feedback instead of typing "make it better."',
        fields: [
          { key: 'keep', label: 'What to keep from draft 1', placeholder: 'e.g., the 3-step structure', defaultValue: 'the 3-step structure' },
          { key: 'cut', label: 'What to cut or trim', placeholder: 'e.g., the long intro paragraph and buzzwords', defaultValue: 'the long intro paragraph and stiff opening' },
          { key: 'add', label: 'What concrete detail to add', placeholder: 'e.g., one short example for a busy student', defaultValue: 'one plain-English example a beginner recognizes immediately' }
        ],
        template: 'Good starting structure. Keep {{keep}}, cut {{cut}}, and add {{add}}. Keep sentences short and direct.'
      },
      {
        type: 'johnsNote',
        title: "Dr. John's Note",
        body: 'AI amplifies whatever habit you bring to the keyboard. Bring rushed thinking and it prints polished noise at high speed. Bring calm precision and it gives you hours of your week back.'
      }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: 'An AI assistant returns a first draft that feels too long and overly formal. Applying Calm Precision, what is the strongest round-2 reply?',
          options: [
            '"This is terrible, try again from scratch."',
            '"Make it much better and more engaging please."',
            '"Keep the three main points, cut the word count by half, remove the formal opening, and write in short direct sentences."',
            'Close the app because the model cannot match human tone.'
          ],
          correctIndex: 2,
          explanation: 'Surgical feedback—naming what to keep, cut, and adjust—steers the model cleanly in one round instead of gambling on vague retries.'
        },
        {
          prompt: 'Which of these best captures the "Human ownership" rule of Calm Precision?',
          options: [
            'Adding an AI disclaimer so you do not have to check facts',
            'Reviewing, editing, or testing the final deliverable yourself because your name—not the model’s—goes on the finished work',
            'Never letting AI write a first draft',
            'Publishing raw AI output immediately to save maximum time'
          ],
          correctIndex: 1,
          explanation: 'AI can draft and accelerate, but the person publishing or shipping the work always owns its accuracy, clarity, and quality.'
        },
        {
          prompt: 'Why does Calm Precision emphasize spending 20 seconds on "Clarity first" before prompting?',
          options: [
            'Because AI tools charge extra if you send a message too fast',
            'Knowing your audience and what a good result looks like upfront prevents vague prompts and cuts messy back-and-forth in half',
            'Because every prompt must be at least 500 words long',
            'So you never need to iterate a second time'
          ],
          correctIndex: 1,
          explanation: 'Clarity before speed ensures your prompt gives the model clear direction from turn one.'
        },
        {
          prompt: 'When an AI output contains statistics or factual claims for an important document, what does Calm Precision require?',
          options: [
            'Trusting any numbers formatted neatly in a table',
            'Verifying the numbers and sources independently before publishing',
            'Replacing all numbers with adjectives so nothing can be checked',
            'Asking a second chatbot if the numbers look plausible without checking primary sources'
          ],
          correctIndex: 1,
          explanation: 'Whenever accuracy carries stakes, verify numbers, citations, and behavior directly rather than trusting fluent formatting.'
        }
      ]
    }
  }
];

