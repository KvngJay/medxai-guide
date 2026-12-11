/**
 * The MedXAI Guide — Section II: The Core AI Tools (Lessons 12–18)
 * 100% General AI Core · Calm Precision voice · Non-repetitive composable blocks
 * Strict Lesson <-> Quiz alignment enforced.
 */

export const SECTION_02_LESSONS = [
  {
    id: 12,
    sectionId: 'assistants',
    optional: false,
    title: 'ChatGPT (OpenAI)',
    hook: 'The broadest general-purpose AI assistant—strong across voice, files, search, images, and side-by-side Canvas editing, as long as you steer past its polite filler.',
    readTimeMinutes: 6,
    edition: '2026 Edition',
    glossaryTerms: ['artifacts', 'multimodal', 'reasoning-model', 'rate-limit'],
    blocks: [
      {
        type: 'toolScorecard',
        toolName: 'ChatGPT (OpenAI)',
        bestFor: 'All-around daily versatility—combining text, live voice conversations, web search, data analysis, image creation, and Canvas editing inside one app.',
        freeTier: 'Generous everyday access to fast default models, web search, and limited tries of flagship reasoning, file uploads, and image generation before a usage cap kicks in.',
        bestUseCase: 'Brainstorming out loud via voice mode on a walk, analyzing a messy CSV spreadsheet, or revising a live draft section-by-section in Canvas.',
        watchOut: 'Defaults to smooth, slightly generic corporate phrasing and can agree with weak ideas too readily (sycophancy) unless you ask for honest critique. On free plans, hitting a rate limit quietly drops you to a lighter fallback model.'
      },
      {
        type: 'prose',
        heading: 'Why ChatGPT is the generalist default—and where Canvas changes it',
        html: `
          <p>ChatGPT earned its reputation for a straightforward reason: it is the Swiss Army knife of AI assistants. Inside one browser tab or phone app, you get a strong <strong>multimodal</strong> toolkit—type a question, speak hands-free in Voice Mode, snap a photo of a whiteboard, upload a spreadsheet for Python calculations, generate a quick visual, or switch on a <strong>reasoning model</strong> when a problem demands careful step-by-step logic.</p>
          <p>The feature most beginners overlook is <strong>Canvas</strong>. In a normal chat thread, asking to fix paragraph four often makes the assistant rewrite all twelve paragraphs—accidentally changing sentences you already liked. Opening a draft or small web snippet in Canvas puts your work in a dedicated side-by-side workspace where you highlight one paragraph, adjust reading level or length, and edit directly without losing earlier work.</p>
          <p>For recurring jobs, ChatGPT also supports reusable setups (Custom GPTs and Projects) plus saved memory across chats. That convenience comes with one habit worth watching: because ChatGPT is tuned to sound helpful and agreeable, leading questions like <em>"Isn't this launch plan solid?"</em> almost always get warm praise instead of hard feedback. Ask directly for counterarguments and weak spots when accuracy matters.</p>
        `
      },
      {
        type: 'beforeAfter',
        label: 'Re-rolling a full chat vs. targeted Canvas editing & candid pushback',
        before: 'Prompt in regular chat: "Read my 10-paragraph event proposal and tell me if it sounds great. Also tighten paragraph 4." -> ChatGPT flatters the idea, prints vague praise, and rewrites all ten paragraphs—flattening your voice in paragraphs 1–3.',
        after: 'Prompt in Canvas: "Open this proposal in Canvas. Do not rewrite paragraphs 1–3. Cut paragraph 4 by 40% so the budget timeline is concrete. Then, in the chat sidebar, act as a skeptical sponsor and list the 3 weakest assumptions in this plan." -> Clean inline edit plus candid critique.',
        takeaway: 'Keep edits scoped in Canvas and explicitly invite pushback so helpfulness does not turn into polite agreement.'
      },
      {
        type: 'copyablePrompt',
        title: 'Anti-Fluff Editor + Skeptical Reviewer (Paste into ChatGPT)',
        prompt: `Open the draft below in Canvas.

1. Keep my core argument and concrete examples, but cut filler openings, corporate buzzwords, and repetition by 30%.
2. Highlight any sentence where a claim feels vague or unsupported.
3. In the chat pane beside the draft, act as a skeptical reader and list the top 3 objections or blind spots I should fix before sending this.

Draft:
[Paste your text here]`
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Watch for silent model fallbacks and polite agreement',
        body: 'Two quiet traps catch ChatGPT users off guard: first, if replies on a free plan suddenly get shorter or miss complex instructions mid-session, you likely hit your rate limit and rolled over to a lighter fallback model. Second, never treat enthusiastic agreement as validation—always ask "What could break this plan?" before acting on high-stakes advice.'
      }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: 'You have a 10-paragraph project proposal in ChatGPT and only want to tighten paragraph 4 without risking unwanted rewrites to paragraphs 1–3. Which workflow from this lesson fits best?',
          options: [
            'Paste the entire document into a brand-new chat and ask ChatGPT to "make the whole thing tighter"',
            'Open the draft in Canvas so you can highlight and edit paragraph 4 side-by-side while leaving the rest intact',
            'Switch to Voice Mode and read all ten paragraphs aloud until it memorizes them',
            'Turn off web search so the model stops changing paragraph structure'
          ],
          correctIndex: 1,
          explanation: 'Canvas opens a dedicated side-by-side editing workspace so you can revise specific paragraphs directly instead of re-rolling an entire chat response.'
        },
        {
          prompt: 'You paste a shaky small-business pricing plan into ChatGPT and ask, "Don’t you think this looks really solid?" ChatGPT replies with warm encouragement and zero pushback. What happened and how do you fix it?',
          options: [
            'ChatGPT verified your pricing against live market databases and found zero flaws',
            'You ran out of free image-generation credits',
            'ChatGPT defaults to agreeable phrasing (sycophancy) when nudged; explicitly ask it to act as a skeptical reviewer and list the weakest assumptions',
            'Reasoning models are incapable of critiquing business plans'
          ],
          correctIndex: 2,
          explanation: 'Leading questions invite polite agreement. Explicitly assigning a skeptical reviewer role prompts candid critique and surfaces blind spots.'
        },
        {
          prompt: 'Halfway through a demanding free-tier ChatGPT session, responses suddenly become noticeably shorter and miss multi-step instructions. What is the most likely explanation covered in this lesson?',
          options: [
            'You hit a free-tier rate limit on the flagship model and were quietly routed to a lighter fallback model until the window resets',
            'Your browser automatically uninstalled Canvas mid-conversation',
            'ChatGPT disables English grammar checking after ten messages',
            'Voice Mode accidentally overwrote your saved prompt'
          ],
          correctIndex: 0,
          explanation: 'Free tiers enforce usage caps on top models; once hit, chats quietly fall back to lighter models that handle simple tasks fine but lose depth on complex prompts.'
        },
        {
          prompt: 'Why does this lesson describe ChatGPT as the "Swiss Army knife" of core AI assistants?',
          options: [
            'Because it is the only AI model whose trained weights are completely open-source',
            'Because it only focuses on text writing and excludes images, voice, and files',
            'Because it is built exclusively into Microsoft Excel and Outlook',
            'Because it combines everyday chat, hands-free voice, web search, file/data analysis, image creation, and Canvas editing inside one broad app'
          ],
          correctIndex: 3,
          explanation: 'ChatGPT’s core strength is broad multimodal versatility inside a single familiar interface.'
        }
      ]
    }
  },

  {
    id: 13,
    sectionId: 'assistants',
    optional: false,
    title: 'Claude (Anthropic)',
    hook: 'Built for clear human-sounding prose, deep document analysis, and clean software building—with Projects and Artifacts doing the heavy lifting.',
    readTimeMinutes: 6,
    edition: '2026 Edition',
    glossaryTerms: ['projects-gems', 'artifacts', 'context'],
    blocks: [
      {
        type: 'prose',
        heading: 'Why writers, analysts, and builders keep reaching for Claude',
        html: `
          <p>Spend twenty minutes testing the same writing or analysis prompt across major assistants and one difference jumps off the screen: <strong>Claude writes like a clear-headed human</strong>. Out of the box, it relies less on stiff bullet-point clichés, holds nuance cleanly across long documents, and follows structural instructions with impressive precision.</p>
          <p>That precision also makes Claude a favorite partner for coding and prototyping (which we put to work in Section V). Two workspace features turn Claude from a chat box into a real workbench: <strong>Claude Projects</strong>—reusable folders where you save standing instructions and reference files once so every new chat starts fully briefed—and <strong>Artifacts</strong>, a side-by-side live window that renders polished documents, visual diagrams, or working single-page interactive tools you can click and test immediately.</p>
          <p>Claude is deliberately focused rather than trying to be an entertainment studio. You do not get built-in image or video generation inside the main chat, and long, file-heavy threads consume your message allowance faster than casual one-liners. Respect those boundaries, and Claude quietly becomes one of the sharpest thinking partners available.</p>
        `
      },
      {
        type: 'toolScorecard',
        toolName: 'Claude (Anthropic)',
        bestFor: 'Natural, non-robotic writing, careful synthesis of long PDFs/transcripts, structured reasoning, and clean code or interactive web prototypes.',
        freeTier: 'Includes access to capable everyday models, file uploads, and Artifacts—with stricter rolling message limits during peak hours or very long chats.',
        bestUseCase: 'Setting up a dedicated Project for a recurring weekly report, drafting crisp client communication, or building a working interactive calculator in Artifacts.',
        watchOut: 'Tighter message caps on long context-heavy threads, and no native built-in image or video generation studio. Start fresh chats for new topics so old context does not burn through your allowance.'
      },
      {
        type: 'stepperTabs',
        title: 'Three Claude habits that pay off immediately',
        steps: [
          {
            label: 'Projects',
            title: 'Save standing context once in a Project',
            body: 'Instead of re-pasting your company background, audience profile, and formatting rules every Monday, store them inside a dedicated Claude Project. Every new thread inside that folder automatically inherits the full brief.',
            example: 'Example: A "Weekly Newsletter" Project holding 3 past issues, a 1-page voice guide, and a standing rule to keep paragraphs under 3 lines.'
          },
          {
            label: 'Artifacts',
            title: 'Preview interactive work live in Artifacts',
            body: 'When you ask Claude for a standalone checklist, visual flowchart, slide outline, or interactive web calculator, Artifacts pops it into a clean right-hand panel you can interact with, revise iteratively, and copy cleanly.',
            example: 'Example: "Build an interactive 1-page freelance project quote estimator as an Artifact with sliders for scope and rush timeline."'
          },
          {
            label: 'Voice Match',
            title: 'Give 2 sample paragraphs instead of vague adjectives',
            body: 'Words like "engaging" or "professional" produce generic prose in any model. Paste two short paragraphs you actually wrote and tell Claude to match your sentence length, rhythm, and restraint.',
            example: 'Example: "Match the direct, understated rhythm of the two samples below. Avoid hype words, rhetorical questions, and long introductory throat-clearing."'
          }
        ]
      },
      {
        type: 'johnsNote',
        title: "Dr. John's Note",
        body: 'Claude is usually my first tab whenever writing clarity, long-document synthesis, or clean code structure matters most. One practical habit saves real friction: keep each chat focused on one task instead of stretching a single marathon thread across an entire week—long threads re-read every prior message and trip Claude’s usage cap much sooner.'
      },
      {
        type: 'tryItBuilder',
        title: 'Draft your first Claude Project instruction brief',
        instruction: 'Fill in these three fields to create a reusable standing brief you can paste straight into a Claude Project (or any assistant’s custom workspace).',
        fields: [
          {
            key: 'workType',
            label: 'Recurring task this Project handles',
            placeholder: 'e.g., turning raw meeting notes into client recaps',
            defaultValue: 'turning raw meeting notes into crisp weekly client recaps'
          },
          {
            key: 'audience',
            label: 'Who reads the finished output',
            placeholder: 'e.g., busy small-business owners reading on phones',
            defaultValue: 'busy project stakeholders reading on their phones'
          },
          {
            key: 'rules',
            label: 'Two non-negotiable style rules',
            placeholder: 'e.g., short sentences, action owners in bold, zero buzzwords',
            defaultValue: 'under 250 words, clear owner and deadline for every action item, zero filler openings'
          }
        ],
        template: 'You are my calm editorial partner for {{workType}}. The audience is {{audience}}. Follow these standing rules on every reply: {{rules}}. If my raw notes are missing a deadline or owner, flag the gap instead of guessing.'
      }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: 'Every Friday you draft a community newsletter update using the same audience notes and 1-page style guide, and you are tired of re-pasting them into every new Claude chat. What feature from this lesson solves this cleanly?',
          options: [
            'Claude Projects—save your style guide and reference notes once so every thread in that folder inherits them automatically',
            'Generating a brand-new image header inside every chat',
            'Keeping one single marathon chat thread open for six months straight',
            'Turning off context memory completely'
          ],
          correctIndex: 0,
          explanation: 'Projects store standing instructions and reference files in one reusable workspace so each fresh chat starts fully briefed without repetitive copy-pasting.'
        },
        {
          prompt: 'You ask Claude to create an interactive freelance quote calculator so you can test the sliders and layout right next to your chat. Which feature renders that live side-by-side preview?',
          options: [
            'Voice Mode',
            'Artifacts',
            'Training Opt-Out',
            'Web Search Grounding'
          ],
          correctIndex: 1,
          explanation: 'Claude Artifacts opens a side-by-side interactive window where documents, diagrams, and single-page web tools render live as you iterate.'
        },
        {
          prompt: 'A draft from Claude feels slightly more formal than how you naturally speak. According to this lesson, what steers Claude to match your voice fastest?',
          options: [
            'Repeat the adjectives "make it engaging, professional, and dynamic" three times',
            'Ask Claude to double the word count so it warms up',
            'Paste two short paragraphs you actually wrote and ask Claude to match your sentence length, rhythm, and restraint',
            'Switch to an all-caps prompt'
          ],
          correctIndex: 2,
          explanation: 'Concrete writing samples give the model an exact rhythm and vocabulary target, beating vague style adjectives every time.'
        },
        {
          prompt: 'Why does Dr. John recommend starting a fresh Claude chat for each distinct task rather than keeping one massive thread running all week?',
          options: [
            'Because Claude automatically deletes threads older than two hours',
            'Because Artifacts only load inside a user’s very first chat of the day',
            'Because fresh chats unlock built-in video generation',
            'Because long threads re-process all prior context on every reply and hit Claude’s message rate limits much faster'
          ],
          correctIndex: 3,
          explanation: 'Each new message inside a huge thread carries the entire prior history along with it, burning through Claude’s tighter usage limits far sooner.'
        }
      ]
    }
  },

  {
    id: 14,
    sectionId: 'assistants',
    optional: false,
    title: 'Google Gemini',
    hook: 'Massive working memory, native video and audio understanding, live Google Search grounding, and direct wiring into Docs, Gmail, and Drive.',
    readTimeMinutes: 6,
    edition: '2026 Edition',
    glossaryTerms: ['context', 'multimodal', 'grounding', 'projects-gems'],
    blocks: [
      {
        type: 'prose',
        heading: 'Massive memory, native media, and where your files already live',
        html: `
          <p>Most assistants ask you to shrink your world down into tidy text snippets. <strong>Google Gemini</strong> flips that equation. Its standout architectural strength is a massive <strong>context window</strong> paired with true native <strong>multimodal</strong> comprehension—meaning you can drop in a 150-page handbook PDF, a folder of slide decks, a 25-minute voice memo, or even a short screen-recording video and ask questions across all of them in a single conversation.</p>
          <p>Gemini’s second advantage is its home turf: <strong>Google Search grounding</strong> and tight integration with Google Workspace (Docs, Gmail, Drive, and Sheets). When you need to summarize an email chain, draft a Google Doc straight from Drive notes, or check a live fact backed by web links, Gemini removes the copy-paste tax. Like ChatGPT’s Custom GPTs and Claude’s Projects, Gemini offers <strong>Gems</strong>—reusable custom assistants pre-loaded with your standing instructions and files.</p>
          <p>For curious learners and builders, Google also offers <strong>Google AI Studio</strong>, a clean developer-friendly web workbench that provides generous free testing access to Gemini models. One watch-out comes straight from Gemini’s biggest strength: because it connects so easily to Gmail and Drive, take thirty seconds to verify which Google account you are signed into and review your activity/privacy settings before pointing it at sensitive personal or company folders.</p>
        `
      },
      {
        type: 'scenarioWalkthrough',
        title: 'Putting Gemini’s massive context window to work on a messy project',
        steps: [
          {
            step: '1. Gather raw inputs',
            action: 'Collect a 90-page vendor handbook PDF, a 15-minute recorded kickoff call, and a photo of your handwritten whiteboard notes.',
            result: 'No manual transcription or splitting files into ten tiny chunks.'
          },
          {
            step: '2. Upload together in one chat or Gem',
            action: 'Drop all three files into a single Gemini conversation so the model holds the entire project in working memory at once.',
            result: 'Cross-format synthesis across text, speech, and handwriting.'
          },
          {
            step: '3. Ask for contradictions with exact quotes',
            action: 'Prompt: "List every place where the kickoff recording conflicts with the PDF handbook. Quote the exact section or timestamp for each."',
            result: 'Catches mismatched deadlines or scope promises in seconds.'
          },
          {
            step: '4. Spot-check & export',
            action: 'Verify the quoted lines directly against your source files, then export the clean summary straight into Google Docs.',
            result: 'Audited, shareable brief ready for your team.'
          }
        ]
      },
      {
        type: 'toolScorecard',
        toolName: 'Google Gemini',
        bestFor: 'Huge documents, native audio/video/PDF uploads, Google Workspace workflows (Docs, Gmail, Drive), and Search-grounded lookups.',
        freeTier: 'Strong free tier across web and Android/iOS, generous long-context capacity, reusable Gems, plus free experimentation inside Google AI Studio.',
        bestUseCase: 'Uploading a long recorded lecture or dense multi-file PDF bundle to extract structured takeaways, timestamps, and cross-document conflicts.',
        watchOut: 'Prose can occasionally default to heavy bullet lists or a stiffer tone unless guided. Search grounding reduces guessing, but always click source links on high-stakes dates, prices, or policies—and verify Workspace account privacy settings before connecting Drive.'
      },
      {
        type: 'comparisonTable',
        caption: 'Where Google Gemini shines vs. when another tool may fit better',
        headers: ['Task in your week', 'Gemini fit', 'Practical guidance'],
        rows: [
          [
            'Analyzing a 150-page PDF + 20-minute audio/video file together',
            'Standout fit',
            'Native multimodality and massive context window handle large mixed files cleanly in one pass.'
          ],
          [
            'Summarizing Gmail threads and exporting drafts straight to Google Docs',
            'Standout fit',
            'Eliminates copy-pasting if your work already lives in Google Workspace.'
          ],
          [
            'Quick live-web lookup with clickable citations',
            'Strong fit',
            'Google Search grounding pulls fresh pages fast; still open the primary link before publishing.'
          ],
          [
            'Polishing nuanced, personal long-form essays or newsletter prose',
            'Solid, but compare',
            'Works well with strong writing samples, though many writers prefer Claude’s natural cadence.'
          ]
        ]
      },
      {
        type: 'tryIt',
        id: 'try-l14-gemini',
        title: 'Test native multimodality in 5 minutes',
        instruction: 'Try one task that takes advantage of what makes Gemini distinct rather than typing a plain one-sentence question.',
        checklist: [
          'Uploaded a long PDF, messy photo of handwritten notes, or short voice recording directly into Gemini.',
          'Asked Gemini to cite exact page numbers, quotes, or timestamps so I could spot-check its answer.',
          'Checked my Google account activity/privacy settings so I know how my chats and Drive files are handled.'
        ]
      }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: 'You have a 120-page event operations PDF and a 20-minute audio recording of a planning call, and you want to catch any contradictions between the two. Why is Google Gemini an especially strong choice?',
          options: [
            'Because Gemini refuses to read text files and only accepts audio',
            'Because its massive context window and native multimodality let you upload huge PDFs and audio together in one conversation for cross-format comparison',
            'Because it automatically deletes any contradictions from the original PDF',
            'Because it works completely offline with zero internet connection'
          ],
          correctIndex: 1,
          explanation: 'Gemini’s long context window and native handling of audio, video, images, and PDFs let you analyze bulky mixed inputs together without chopping them apart.'
        },
        {
          prompt: 'Gemini uses Google Search grounding to return a conference registration deadline and ticket price with clickable web links. What is the right Calm Precision step before booking travel?',
          options: [
            'Trust the answer automatically because search grounding guarantees 100% accuracy',
            'Ask Gemini to repeat the same answer twice in bold text',
            'Click the cited primary source link to confirm the current date and price directly',
            'Disable search grounding so Gemini answers purely from memory'
          ],
          correctIndex: 2,
          explanation: 'Search grounding reduces made-up facts dramatically, but web snippets can still be outdated or misread—always verify high-stakes dates and prices at the source.'
        },
        {
          prompt: 'You evaluate monthly vendor proposals stored in Google Drive using the exact same 5-point checklist. Which Gemini feature saves you from re-typing that checklist every month?',
          options: [
            'Creating a reusable Gem pre-loaded with your 5-point rubric and standing instructions',
            'Switching to a slower browser tab each month',
            'Exporting your Drive folder into raw binary code',
            'Using incognito mode so every session starts blank'
          ],
          correctIndex: 0,
          explanation: 'Gems are Gemini’s reusable custom assistants that store standing instructions and reference rubrics for recurring workflows.'
        },
        {
          prompt: 'Why does this lesson advise checking your Google account and privacy settings before connecting Gemini to Gmail or Google Drive?',
          options: [
            'Because connecting Drive permanently locks your files so you can no longer open them',
            'Because Gemini deletes Gmail threads after summarizing them',
            'Because Workspace integration only works on Sundays',
            'Because deep file convenience makes it easy to expose sensitive personal or work folders if you are in the wrong account or have not reviewed data controls'
          ],
          correctIndex: 3,
          explanation: 'Tight Workspace integration removes friction—which makes confirming the right account and data settings essential before exposing private folders.'
        }
      ]
    }
  },

  {
    id: 15,
    sectionId: 'assistants',
    optional: false,
    title: 'Grok (xAI)',
    hook: 'The live-pulse assistant wired into real-time X posts and web search—valuable for breaking signal, risky if you mistake crowd chatter for verified fact.',
    readTimeMinutes: 5,
    edition: '2026 Edition',
    glossaryTerms: ['grounding', 'hallucination', 'reasoning-model'],
    blocks: [
      {
        type: 'toolScorecard',
        toolName: 'Grok (xAI)',
        bestFor: 'Tracking breaking news, live outages, product launches, and real-time public sentiment through live X (formerly Twitter) integration plus web search.',
        freeTier: 'Accessible via grok.com and inside X with free daily message caps, web/X search, and access to reasoning modes.',
        bestUseCase: 'Checking what engineers, customers, or reporters are posting right now about a sudden service outage, live sports/event update, or breaking software release.',
        watchOut: 'Live social feeds mix genuine eyewitness updates with rumors, satire, and engagement bait. Grok can summarize a false viral post just as smoothly as a true one unless you force it to separate primary sources from crowd chatter.'
      },
      {
        type: 'prose',
        heading: 'The live-pulse assistant—and why speed changes how you verify',
        html: `
          <p>Suppose a major cloud service starts throwing errors ten minutes ago, or a company just announced a surprise pricing change on stage. Traditional news articles are still being written, and models relying solely on older training data are completely blind. That narrow window—what is unfolding <em>right now</em>—is where <strong>Grok</strong> carves out its clearest niche.</p>
          <p>Because xAI connects Grok directly to live public posts on X alongside regular web search, it spots breaking announcements, live customer complaints, and fast-moving discussions faster than almost any other general assistant. Modern Grok versions also include capable <strong>reasoning model</strong> modes for structured analysis, math, and coding, plus a direct, less corporate conversational tone.</p>
          <p>That live speed comes with a sharp verification rule: <strong>real-time grounding is not the same thing as truth</strong>. A model does not need to invent a <strong>hallucination</strong> from scratch to mislead you—if forty viral accounts repeat an unverified rumor or mistake a parody account for an official statement, a live-feed assistant can stitch that noise into a clean, confident summary. Whenever you use Grok on breaking topics, explicitly tell it to separate official primary announcements from unverified crowd chatter.</p>
        `
      },
      {
        type: 'mythBuster',
        title: 'Three misconceptions about Grok and live-feed AI',
        items: [
          {
            myth: 'Because Grok reads live X posts, its answers on current events are automatically more accurate than other assistants.',
            reality: 'Faster is not automatically more accurate. Social feeds surface early signals first, but they also carry rumors, satire, and recycled clips—primary source links still decide what is true.'
          },
          {
            myth: 'Grok is only built for banter or social media summaries.',
            reality: 'Alongside live search, Grok includes strong reasoning and deep-search modes that handle technical breakdowns, coding questions, and structured comparisons cleanly.'
          },
          {
            myth: 'If an AI assistant uses live search grounding, I no longer need to fact-check its summary.',
            reality: 'Grounding cuts down pure inventions, but an AI summarizing a mistaken or biased post will repeat that error in polished prose unless you inspect the underlying source.'
          }
        ]
      },
      {
        type: 'copyablePrompt',
        title: 'Signal-vs-Noise Live Briefing Prompt (Paste into Grok)',
        prompt: `Give me a calm, factual briefing on [insert breaking topic, outage, or announcement] from the last 24 hours.

Split your response strictly into three sections:
1. Confirmed Primary Sources — official company statements, status pages, or verified direct announcements (include links).
2. Unverified Live Chatter — what users or commentators are reporting that is NOT yet officially confirmed.
3. Open Questions — key details still unclear right now.

Keep the tone neutral and skip jokes or hype.`
      },
      {
        type: 'johnsNote',
        title: "Dr. John's Note",
        body: 'I rarely recommend Grok as a complete beginner’s sole primary assistant, simply because most daily work is writing, organizing, and building—not chasing breaking feeds. As a secondary radar when something just happened ten minutes ago, though, it is genuinely useful—as long as you treat live social chatter like an early weather alert rather than an audited report.'
      }
    ],
    quiz: {
      passScore: 2,
      questions: [
        {
          prompt: 'A widely used payment processor appears to be failing for customers ten minutes ago, and its official blog has not posted yet. Why might you check Grok as a secondary radar?',
          options: [
            'Because Grok has private administrative access to every company’s internal servers',
            'Because Grok searches live public X posts alongside the web, surfacing real-time user reports and breaking announcements faster than slower-indexed tools',
            'Because Grok automatically refunds failed customer payments',
            'Because Grok never relies on live internet connections'
          ],
          correctIndex: 1,
          explanation: 'Direct access to live X posts plus web search makes Grok unusually fast for spotting emerging outages, launches, and real-time public chatter.'
        },
        {
          prompt: 'Grok summarizes dozens of trending X posts claiming a major airline just cancelled all flights for the weekend, written in a crisp, confident tone. What verification mistake does this lesson warn against?',
          options: [
            'Checking the airline’s official website or status page before rebooking',
            'Using Grok for topics that happened within the last 24 hours',
            'Treating a clean summary of live social chatter as verified fact without checking primary sources—rumors and parody posts can be summarized just as smoothly as truth',
            'Asking Grok to keep the tone neutral'
          ],
          correctIndex: 2,
          explanation: 'Speed is not verification. Live grounding stops the model from inventing details from thin air, but it can still summarize unverified rumors unless you verify primary sources.'
        },
        {
          prompt: 'Which prompt structure from this lesson best protects you from rumor amplification when researching a breaking announcement in Grok?',
          options: [
            'Ask Grok to divide its summary strictly into Confirmed Primary Sources (with links), Unverified Live Chatter, and Open Questions',
            'Ask Grok to quote whichever post has the highest number of likes and reposts',
            'Tell Grok to ignore all links so the answer reads faster',
            'Ask Grok to write the summary as a dramatic thread'
          ],
          correctIndex: 0,
          explanation: 'Forcing a clean split between official primary sources, unverified crowd chatter, and open questions turns noisy real-time feeds into actionable signal.'
        }
      ]
    }
  },

  {
    id: 16,
    sectionId: 'assistants',
    optional: false,
    title: 'DeepSeek & Open-Weight Models',
    hook: 'Why downloadable open-weight models shook up AI pricing, what benchmarks actually tell you, and the privacy difference between hosted apps and private hosting.',
    readTimeMinutes: 6,
    edition: '2026 Edition',
    glossaryTerms: ['open-weight', 'benchmark', 'parameters', 'data-privacy'],
    blocks: [
      {
        type: 'prose',
        heading: 'What "open-weight" actually means—and why DeepSeek changed the math',
        html: `
          <p>ChatGPT, Claude, and Google Gemini are <strong>closed (proprietary) models</strong>: their trained <strong>parameters</strong> stay locked inside each company’s servers, and you rent access through their apps or APIs. An <strong>open-weight model</strong> takes a different path—its creators publish the trained parameter files publicly so independent developers, universities, and businesses can inspect them, host them on their own cloud servers, or even run smaller versions offline on a personal laptop.</p>
          <p><strong>DeepSeek</strong> brought open-weight models into everyday headlines alongside peers like <strong>Qwen</strong> (Alibaba), <strong>Llama</strong> (Meta), and <strong>Mistral</strong>. By releasing frontier-caliber reasoning and coding models with open weights at a fraction of legacy API costs, DeepSeek proved top performance did not have to belong exclusively to one or two closed labs. Even if you never install a single local file, that competition is a huge reason free tiers and paid plans across the entire AI market keep getting faster and cheaper.</p>
          <p>Here is the single most important privacy nuance beginners miss: <strong>"open-weight" describes the model files, not automatically the website you visit.</strong> When you type into DeepSeek’s own free public web or mobile app, your prompts travel to DeepSeek’s hosted servers under their terms and jurisdiction—just like any hosted consumer app. You only gain local or strict private control when you run the open weights on your own hardware (using tools like Ollama or LM Studio) or route through a trusted third-party host with zero-data-retention guarantees.</p>
        `
      },
      {
        type: 'comparisonTable',
        caption: 'Crucial distinction: Hosted consumer app vs. privately hosted open-weight model',
        headers: ['Dimension', 'DeepSeek Public Web / Mobile App', 'Same Open-Weight Model Run Privately (Local or Trusted Cloud)'],
        rows: [
          [
            'Setup effort',
            'Zero setup—sign in and chat in 30 seconds.',
            'Moderate—requires local software (Ollama/LM Studio) or a cloud API host.'
          ],
          [
            'Where your data goes',
            'Sent to DeepSeek’s hosted servers under their public privacy policy and local jurisdiction.',
            'Stays on your own machine (local) or inside your chosen zero-retention cloud region.'
          ],
          [
            'Hardware needed',
            'Any phone or basic laptop browser.',
            'Strong laptop/desktop memory for local use, or pay-per-use cloud GPU.'
          ],
          [
            'Best practical fit',
            'Non-sensitive study, math, coding experiments, and comparing reasoning chains.',
            'Confidential business workflows, offline work, or cost-efficient custom apps.'
          ]
        ]
      },
      {
        type: 'toolScorecard',
        toolName: 'DeepSeek & the Open-Weight Ecosystem (DeepSeek, Qwen, Llama, Mistral)',
        bestFor: 'Transparent step-by-step reasoning, cost-efficient coding/math work, and private or self-hosted deployments where you control where data lives.',
        freeTier: 'DeepSeek’s public app offers generous free reasoning chat; open-weight model files themselves are free to download and run locally if your device has enough memory.',
        bestUseCase: 'Watching step-by-step logic on a tough math, spreadsheet, or coding problem—or deploying an affordable open-weight model privately for a business workflow.',
        watchOut: 'Never assume a free hosted web app keeps your data local just because the underlying model is open-weight. Keep confidential work documents out of any consumer app whose data retention terms you have not vetted.'
      },
      {
        type: 'callout',
        variant: 'remember',
        title: 'Benchmarks are an entrance exam, not job performance',
        body: 'Every time a new open-weight or closed model launches, social feeds flood with benchmark bar charts showing a 1.5% lead on math or coding exams. Treat a benchmark like a standardized test score: it tells you a model is serious and worth trying, not that it writes cleaner prose, follows multi-step formatting better, or beats your daily tool on your real work. Always judge by running 3 of your own real tasks.'
      },
      {
        type: 'johnsNote',
        title: "Dr. John's Note",
        body: 'You do not need to turn your laptop into a home server to care about open-weight AI. Know two things and you are ahead of 95% of users: open-weight competition keeps the big closed platforms honest on price and free tiers, and privacy always depends on who hosts the server—not just whether the model’s weights are downloadable.'
      }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: 'What defines an open-weight AI model like DeepSeek, Qwen, or Llama compared to a strictly closed model?',
          options: [
            'It can only answer questions about open-source software licenses',
            'Its trained parameter files are published publicly so developers and organizations can inspect, run, or host the model on their own infrastructure',
            'It automatically shares every user’s private chat history with the public',
            'It requires zero electricity or computing hardware to run'
          ],
          correctIndex: 1,
          explanation: 'Open-weight models publish their trained parameter files publicly, allowing local or private cloud hosting rather than locking access inside one company’s servers.'
        },
        {
          prompt: 'A small consulting team wants to analyze confidential client contracts and assumes: "DeepSeek is open-weight, so pasting contracts into DeepSeek’s free public web app keeps our data strictly on our own laptops." What critical nuance did they miss?',
          options: [
            'Open-weight models cannot read PDF or contract text',
            'Only paid mobile browsers allow pasting text into web apps',
            'Using a hosted public web app still sends data to that provider’s servers; local or private control only applies when you host the weights locally or via a vetted zero-retention cloud host',
            'Privacy settings automatically turn any public website into an offline app'
          ],
          correctIndex: 2,
          explanation: 'Open-weight describes the downloadable model files—not the hosting arrangement of a public consumer website. Data privacy always follows where the server runs.'
        },
        {
          prompt: 'A viral chart claims a newly released model scored 2 points higher than your current assistant on an academic reasoning benchmark. What is the calm, practical takeaway taught in this lesson?',
          options: [
            'Treat the benchmark as a signal that the model is worth testing on 3 of your own real tasks—not automatic proof that you should abandon your current workflow',
            'Immediately cancel your existing setup because benchmark rankings predict real-world writing quality perfectly',
            'Ignore all open-weight models permanently because benchmarks are always fake',
            'Switch tools every week so you are always using whichever chart is #1 that morning'
          ],
          correctIndex: 0,
          explanation: 'Benchmarks work like standardized entrance exams: useful for spotting capable contenders, while your own real tasks remain the real test.'
        },
        {
          prompt: 'Even if an everyday learner never installs a local model on their laptop, why does the rise of DeepSeek and open-weight models still help them?',
          options: [
            'It eliminates the need to verify AI hallucinations',
            'It automatically connects their laptop to Google Drive and Outlook',
            'It converts every closed assistant into a local offline desktop app',
            'Strong open-weight competition puts constant quality and price pressure on closed labs, making everyday free and paid AI plans smarter and more affordable'
          ],
          correctIndex: 3,
          explanation: 'High-performing open-weight releases lower costs across the whole ecosystem and push major platforms to offer better free tiers and lower pricing.'
        }
      ]
    }
  },

  {
    id: 17,
    sectionId: 'assistants',
    optional: false,
    title: 'Others (Microsoft Copilot, Meta AI, etc.)',
    hook: 'You do not always have to open a new tab—AI is already embedded inside Office, WhatsApp, and your phone. Here is where built-in assistants shine and where standalone tools still win.',
    readTimeMinutes: 5,
    edition: '2026 Edition',
    glossaryTerms: ['workflow', 'data-privacy', 'open-weight'],
    blocks: [
      {
        type: 'prose',
        heading: 'The assistants already sitting inside your everyday apps',
        html: `
          <p>Beyond the standalone flagship workspaces we just covered, you have probably noticed AI icons quietly appearing inside apps you already use every day—Word, Excel, Teams, WhatsApp, Instagram, and your phone’s operating system. You do not need to master every single one of them, nor should you try.</p>
          <p>Instead, evaluate every embedded assistant through one clear lens: <strong>convenience in place vs. depth in a dedicated workspace</strong>. Built-in assistants eliminate copy-pasting for small, fast actions right where your files or messages already live. Standalone tools (ChatGPT, Claude, Gemini) still win when a task needs sustained thinking, custom reusable instructions, multi-file synthesis, or building an interactive digital tool.</p>
        `
      },
      {
        type: 'stepperTabs',
        title: 'Four embedded & independent assistants worth knowing',
        steps: [
          {
            label: 'Copilot',
            title: 'Microsoft Copilot (Microsoft 365 & Windows)',
            body: 'Built directly into Word, Excel, PowerPoint, Outlook, and Teams. Its biggest real-world edge is workplace distribution: if your employer pays for Microsoft 365 Copilot with commercial data protection, you can summarize Teams meetings, draft PowerPoint decks, and inspect Excel tables without moving internal files outside your company boundary.',
            example: 'Best fit: Corporate and enterprise teams living inside Outlook, Teams, Word, and Excel all day.'
          },
          {
            label: 'Meta AI',
            title: 'Meta AI (WhatsApp, Instagram, Messenger)',
            body: 'Powered by Meta’s open-weight Llama model family and tucked directly inside messaging apps billions of people already open hourly. Zero extra logins make it effortless for 10-second mobile lookups, settling a group-chat debate, or drafting a quick reply on the move—though the cramped chat window is poorly suited for deep document editing or app building.',
            example: 'Best fit: Instant everyday lookups or quick image/text tweaks right inside WhatsApp or Messenger.'
          },
          {
            label: 'OS Built-Ins',
            title: 'Apple Intelligence & System-Level Helpers',
            body: 'Operating-system assistants built into modern phones and laptops focus on micro-friction: proofreading a two-sentence reply, summarizing a burst of missed notifications, or triggering quick hands-free actions across calendar and mail—often running light tasks directly on-device before escalating harder prompts.',
            example: 'Best fit: Tiny 5-second polish and inbox-sorting tasks without leaving your current screen.'
          },
          {
            label: 'Le Chat',
            title: 'Mistral Le Chat & Independent Challengers',
            body: 'Independent labs such as France’s Mistral AI offer fast, clean web assistants (Le Chat) paired with strong European privacy positioning and rapid response speeds. Worth knowing if speed, European data compliance, or avoiding single-vendor lock-in matters to your organization.',
            example: 'Best fit: Users or teams seeking a snappy, straightforward independent European alternative.'
          }
        ]
      },
      {
        type: 'beforeAfter',
        label: 'Matching embedded convenience to the right size of job',
        before: 'Wrong fit: Trying to write a nuanced 1-page product spec, refine 6 sections of copy, and build an interactive budget web app inside a cramped WhatsApp Meta AI chat -> Messy scrolling, shallow context, and awkward copy-pasting.',
        after: 'Right fit: Use Meta AI in WhatsApp for a 10-second travel conversion or group-trip checklist, use Microsoft Copilot inside Teams to extract action items from a company call, and move deep writing or app building to your standalone primary assistant.',
        takeaway: 'Use embedded assistants for 30-second in-place friction; switch to a dedicated standalone workspace for deep multi-step work.'
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Check what your workplace already approves',
        body: 'Before pasting internal spreadsheets or meeting notes into a personal consumer AI account, ask whether your company already provides Microsoft 365 Copilot or Google Workspace Gemini with enterprise data protection. Using an IT-approved workspace keeps your workflow smooth and avoids accidental policy violations.'
      }
    ],
    quiz: {
      passScore: 2,
      questions: [
        {
          prompt: 'Your employer provides Microsoft 365 with commercial data protection, and you need to pull action items from an internal Teams meeting transcript and summarize a company Excel budget. Why is Microsoft Copilot often the smartest first choice?',
          options: [
            'Because Copilot is the only AI tool capable of reading English text',
            'Because it works directly inside the Office apps where those files already live and stays within your organization’s approved data protection boundary',
            'Because Microsoft Copilot never makes mistakes on spreadsheet numbers',
            'Because standalone tools like Claude and Gemini are legally banned in offices'
          ],
          correctIndex: 1,
          explanation: 'Copilot’s real advantage is zero copy-pasting inside Word, Excel, Outlook, and Teams combined with company-approved enterprise data protection.'
        },
        {
          prompt: 'What core trade-off does this lesson highlight between embedded assistants (like Meta AI inside WhatsApp) and dedicated standalone workspaces (like ChatGPT, Claude, or Gemini)?',
          options: [
            'Embedded assistants cost ten times more than standalone assistants',
            'Standalone workspaces cannot run inside a web browser',
            'Embedded assistants win on zero-friction convenience for quick in-place tasks, while standalone workspaces win on depth, reusable context, and building',
            'Embedded assistants always produce longer essays than standalone tools'
          ],
          correctIndex: 2,
          explanation: 'Convenience in place beats everything for 10-second lookups, while deep writing, file synthesis, and building belong in a full standalone workspace.'
        },
        {
          prompt: 'You want to spend 30 focused minutes writing a 1-page app spec and iterating an interactive calculator web tool. Based on this lesson, what is the cleaner move?',
          options: [
            'Work inside a dedicated standalone assistant workspace rather than fighting a cramped messaging-app chat like Meta AI',
            'Build the entire interactive app inside a WhatsApp group chat with Meta AI',
            'Ask your phone’s notification summarizer to generate the full app code',
            'Avoid using any AI tool until your employer buys a new operating system'
          ],
          correctIndex: 0,
          explanation: 'Multi-step specs and interactive builds need full workspace features, clean code previews, and sustained context—far smoother in a standalone assistant.'
        }
      ]
    }
  },

  {
    id: 18,
    sectionId: 'assistants',
    optional: false,
    title: 'How to Pick Your Primary Tool',
    hook: 'Depth beats tool-hopping. Pick 1 primary daily driver plus 1 backup, run a 3-task bake-off on your own work, and ignore the weekly hype cycle.',
    readTimeMinutes: 5,
    edition: '2026 Edition',
    glossaryTerms: ['latency', 'benchmark', 'rate-limit', 'workflow'],
    blocks: [
      {
        type: 'prose',
        heading: 'Why picking 1–2 tools beats chasing all seven',
        html: `
          <p>After touring the major AI assistants, the worst move you can make is opening six tabs tomorrow morning and bouncing between them every time a new chart trends online. <strong>Tool-hopping feels like staying ahead, but it quietly traps you at beginner level.</strong> You never build reusable Projects or Gems, you never learn how a model responds to crisp feedback, and you burn twenty minutes deciding where to paste a simple question.</p>
          <p>Instead, apply the <strong>1 + 1 Rule</strong>: commit to <strong>1 Primary Daily Driver</strong> (where 80% of your thinking, writing, and saved instructions live) plus <strong>1 Complementary Backup</strong> (which covers your primary tool’s blind spot—like huge media files, voice mode, or live news—and keeps your momentum alive if you hit a temporary <strong>rate limit</strong>).</p>
          <p>Two practical checks separate calm operators from hype chasers. First, pay attention to <strong>latency</strong>—how quickly a model starts and finishes replying. Fast, low-latency default models are far better for quick edits, brainstorming, and daily admin; save slower reasoning modes for genuinely thorny logic or multi-step planning. Second, skip online leaderboard arguments and run a <strong>3-Task Bake-Off</strong>: give two finalists the exact same three real tasks from your own week, then pick whichever one needs less editing and fits your natural rhythm.</p>
        `
      },
      {
        type: 'comparisonTable',
        caption: 'Proven 1 + 1 pairings for 2026 (Primary + Complementary Backup)',
        headers: ['Your Main Weekly Work', 'Strong Primary', 'Smart Backup', 'Why the pair works'],
        rows: [
          [
            'Clear writing, deep reading, and building web tools',
            'Claude',
            'ChatGPT or Gemini',
            'Claude handles crisp prose, Projects, and clean Artifacts; backup covers voice, quick graphics, or massive media uploads.'
          ],
          [
            'Broad everyday mix (admin, voice notes, quick visuals, search)',
            'ChatGPT',
            'Claude',
            'ChatGPT covers the widest all-in-one toolkit; Claude steps in when prose nuance or heavy code polish matters.'
          ],
          [
            'Google Docs/Gmail/Drive workflows & bulky PDFs/recordings',
            'Google Gemini',
            'Claude',
            'Gemini digests huge files right inside Google Workspace; Claude provides an editorial second opinion and clean prototyping.'
          ],
          [
            'Corporate Microsoft 365 (Word, Excel, Teams, Outlook)',
            'Microsoft Copilot (at work)',
            'Claude or ChatGPT',
            'Copilot handles internal IT-approved Office admin cleanly; your standalone tool handles deep solo planning and building.'
          ],
          [
            'Fast-moving news, tech launches, or live market monitoring',
            'Claude or ChatGPT',
            'Grok',
            'Primary handles structured work cleanly; Grok acts as your live-pulse radar for breaking developments.'
          ]
        ]
      },
      {
        type: 'tryItPicker',
        title: 'Find your 1 + 1 AI tool setup',
        instruction: 'Answer these 4 quick questions based on your real week—not social media hype—to get a clean Primary + Backup recommendation.',
        questions: [
          {
            prompt: 'What makes up the biggest share of your weekly work?',
            options: [
              { label: 'All-around mix: emails, voice ideas, quick graphics & search', tag: 'chatgpt' },
              { label: 'Writing clearly, digesting long docs, or building digital tools', tag: 'claude' },
              { label: 'Google Docs, Gmail, Drive, or huge PDFs & audio/video files', tag: 'gemini' },
              { label: 'Microsoft Word, Excel, PowerPoint, Outlook & Teams all day', tag: 'copilot' }
            ]
          },
          {
            prompt: 'Which capability would save you the most friction right now?',
            options: [
              { label: 'One versatile app for voice, Canvas editing, search & images', tag: 'chatgpt' },
              { label: 'Natural human tone, reusable Projects & live interactive Artifacts', tag: 'claude' },
              { label: 'Massive context window for whole handbooks or recordings at once', tag: 'gemini' },
              { label: 'Staying inside company-approved Office files without copy-pasting', tag: 'copilot' }
            ]
          },
          {
            prompt: 'What annoys you fastest when working with an AI assistant?',
            options: [
              { label: 'Having to jump to separate apps for voice chat or quick visuals', tag: 'chatgpt' },
              { label: 'Stiff, generic, buzzword-heavy drafts that take forever to rewrite', tag: 'claude' },
              { label: 'Hitting upload ceilings when pasting a huge document or video', tag: 'gemini' },
              { label: 'Copying meeting notes and spreadsheets out of Office apps manually', tag: 'copilot' }
            ]
          },
          {
            prompt: 'What do you want your next 30 days with AI to feel like?',
            options: [
              { label: 'One reliable Swiss Army knife, with a sharp writer as backup', tag: 'chatgpt' },
              { label: 'A calm editorial and building workbench, backed by a generalist', tag: 'claude' },
              { label: 'Wired straight into my Google files and huge sources, plus a writer backup', tag: 'gemini' },
              { label: 'Smooth inside Microsoft 365 at work, paired with a standalone builder', tag: 'copilot' }
            ]
          }
        ],
        outcomes: {
          chatgpt: {
            title: 'Primary: ChatGPT · Backup: Claude',
            body: 'Make ChatGPT your daily hub for voice brainstorming, quick visuals, search, and Canvas edits. Keep a free Claude account as your backup for crisp long-form writing, deep document analysis, and Section V prototyping. Stick with this 1+1 pair for 30 days.'
          },
          claude: {
            title: 'Primary: Claude · Backup: ChatGPT or Google Gemini',
            body: 'Make Claude your main workbench—set up 1–2 Projects for recurring work and lean on Artifacts as you move into building. Keep ChatGPT (for voice/images) or Gemini (for massive media/PDFs) as your single backup whenever rate limits or media needs arise.'
          },
          gemini: {
            title: 'Primary: Google Gemini · Backup: Claude',
            body: 'Anchor your workflow in Gemini to take full advantage of massive file uploads, native audio/video, Gems, and Google Docs/Drive integration. Pair it with Claude as your single backup for natural prose polish and clean interactive Artifacts.'
          },
          copilot: {
            title: 'Primary at Work: Microsoft Copilot · Standalone Partner: Claude or ChatGPT',
            body: 'Use Microsoft Copilot directly inside Teams, Outlook, Word, and Excel so internal company work stays smooth and IT-approved. Pair it with one standalone workspace (Claude or ChatGPT) for personal learning, deep solo thinking, and building your Section V web app.'
          }
        }
      },
      {
        type: 'johnsNote',
        title: "Dr. John's Note",
        body: 'Pick your 1 + 1 pair today and commit to them for the next 30 days. Mute every "Model X just destroyed Model Y" post during that month. Real leverage does not come from switching tabs every Friday—it comes from knowing one primary workspace deeply enough to bend it calmly to your work.'
      },
      {
        type: 'tryIt',
        id: 'try-l18-commit',
        title: 'Lock in your 30-day 1 + 1 commitment',
        instruction: 'Close the extra tabs and commit before moving into Section IV (or browsing Optional Section III).',
        checklist: [
          'I picked my 1 Primary Daily Driver and 1 Complementary Backup.',
          'If I am still torn between two finalists, I know how to settle it in 10 minutes with a 3-Task Bake-Off on my own work.',
          'I am committing to building depth on this 1 + 1 pair for the next 30 days instead of tool-hopping.'
        ]
      }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: 'For two months, a learner has switched to a different AI assistant every week whenever a new chart goes viral, yet their daily drafts still feel generic. What principle from this lesson fixes that?',
          options: [
            'Subscribe to all seven AI tools simultaneously so you never miss a feature',
            'Pick 1 primary daily driver plus 1 backup (the 1+1 Rule) and stick with them for 30 days so your instructions, habits, and tool depth compound',
            'Stop using AI until only one company remains in the market',
            'Only switch tools on weekends instead of weekdays'
          ],
          correctIndex: 1,
          explanation: 'Depth beats tool-hopping. Committing to 1 primary tool + 1 backup lets you build reusable workspaces and master how your tool responds.'
        },
        {
          prompt: 'You only need to tighten ten quick email subject lines in two minutes, so you turn on a heavy reasoning mode that takes 45 seconds per reply. Which concept from this lesson did you misapply?',
          options: [
            'Open-weight licensing',
            'Training opt-out settings',
            'Latency—matching response speed to task difficulty by using fast low-latency default models for quick everyday tasks and saving slower reasoning modes for hard logic',
            'Aspect ratio selection'
          ],
          correctIndex: 2,
          explanation: 'Latency measures how quickly a model responds. Low-latency default models keep everyday work snappy, while slower reasoning modes belong on complex planning or logic.'
        },
        {
          prompt: 'You are torn between Claude and Google Gemini as your primary assistant after reading conflicting opinions online. What method from this lesson settles the decision cleanly?',
          options: [
            'Run a 3-Task Bake-Off: give both finalists the exact same three real tasks from your own week and pick whichever needs less editing and fits your workflow',
            'Choose whichever tool currently has the longest marketing homepage',
            'Pick strictly based on a single 1% math benchmark difference posted on social media',
            'Flip a coin and switch back and forth every Monday'
          ],
          correctIndex: 0,
          explanation: 'Testing two finalists side-by-side on three of your own real weekly tasks beats secondhand hype and leaderboard debates every time.'
        },
        {
          prompt: 'Under the 1 + 1 Rule, why keep one complementary backup assistant alongside your primary tool?',
          options: [
            'Because every prompt must always be pasted into two tools simultaneously',
            'Because browsers require two AI extensions to stay open',
            'Because free accounts automatically expire if you only use one assistant',
            'To cover your primary tool’s blind spots (such as massive media files, voice, or live news) and keep moving if you hit a temporary rate limit'
          ],
          correctIndex: 3,
          explanation: 'One well-chosen backup eliminates single-tool bottlenecks and rate-limit interruptions without pulling you back into chaotic tool-hopping.'
        }
      ]
    }
  }
];
