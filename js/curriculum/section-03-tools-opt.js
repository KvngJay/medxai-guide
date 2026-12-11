/**
 * The MedXAI Guide — Section III: Specialized AI Tools (Optional Reference Directory, Lessons 19–22)
 * 100% General AI Core · Calm Precision voice · Non-repetitive composable blocks
 * Optional reference lessons: freely jumpable/skippable and never block core graduation.
 * Strict Lesson <-> Quiz alignment enforced.
 */

export const SECTION_03_LESSONS = [
  {
    id: 19,
    sectionId: 'tools-opt',
    optional: true,
    title: 'Research AI (Perplexity, NotebookLM, Consensus, Elicit)',
    hook: 'General chat assistants answer from memory. Specialized research tools anchor every claim to live web pages, your own files, or peer-reviewed studies.',
    readTimeMinutes: 6,
    edition: '2026 Edition',
    glossaryTerms: ['citation', 'deep-research', 'grounding'],
    blocks: [
      {
        type: 'prose',
        heading: 'Match the research tool to the source base',
        html: `
          <p>A standard chat assistant predicts plausible answers from its training data. That works well for brainstorming or drafting, but the moment accuracy carries real stakes—a client proposal, a pricing comparison, or an evidence review—guessing from memory creates quiet errors.</p>
          <p>Research AI tools solve this through strict <strong>grounding</strong>: instead of answering off the cuff, they pull passages from a defined source base and attach clickable <strong>inline citations</strong> to each claim. Even better, modern tools offer <strong>Deep Research</strong> mode, which runs multiple follow-up searches, cross-checks dozens of sources, and builds a structured brief while you work on something else.</p>
          <p>You do not need all four tools in this directory. Pick by where the truth lives for your task: the <strong>live open web</strong> (Perplexity), <strong>your own closed library of files</strong> (NotebookLM), or <strong>peer-reviewed academic papers</strong> (Consensus and Elicit). Remember one calm rule across every tool below: a clickable citation is a shortcut to verify the source yourself, never automatic proof that the summary got every nuance right.</p>
        `
      },
      {
        type: 'comparisonTable',
        caption: 'The 4 Research AI Tools Compared (2026 Reference)',
        headers: ['Tool', 'Source Base', 'Free Tier Reality', 'Best Everyday Job', 'Watch Out For'],
        rows: [
          [
            'Perplexity',
            'Live public web pages, news, reports, and filings',
            'Generous standard cited searches; limited daily Pro & Deep Research runs',
            'Fast fact-finding, market comparisons, and current-event briefs with numbered links',
            'Web search still pulls thin blogs or SEO pages—check the domain behind each link'
          ],
          [
            'NotebookLM (Google)',
            'Strictly your uploaded PDFs, docs, slides, web links, and YouTube videos',
            'Generous free notebooks and source uploads with a standard Google account',
            'Synthesizing contracts, policy binders, lecture notes, or project packs without outside drift',
            'Closed-book means it only knows what you upload—outdated or one-sided files produce blind spots'
          ],
          [
            'Consensus',
            'Peer-reviewed academic & scientific research papers',
            'Free searches with monthly limits on AI summary and synthesis features',
            'Quickly seeing where published studies agree or split on an empirical question',
            'A simple Yes/No evidence snapshot never replaces checking sample size, methods, and year'
          ],
          [
            'Elicit',
            'Peer-reviewed papers plus your own uploaded PDF studies',
            'Starter free credits to test structured tables; heavy reviews need paid credits',
            'Extracting a clean side-by-side matrix (methods, sample size, main findings) across many papers',
            'Automated table cells can misread dense charts or caveats—spot-check critical rows in the PDF'
          ]
        ]
      },
      {
        type: 'scenarioWalkthrough',
        title: 'Walkthrough: Building a verified brief on 4-day workweek productivity',
        steps: [
          {
            step: '1. Scan current examples (Perplexity)',
            action: 'Run a cited search or Deep Research pass for recent company pilot programs and 2025–2026 operational results.',
            result: 'Produces a fast landscape overview with direct links to original reports and reputable journalism.'
          },
          {
            step: '2. Check peer-reviewed evidence (Consensus or Elicit)',
            action: 'Query Consensus for the overall balance of workplace studies, or use Elicit to extract a table comparing study size, industry, and turnover metrics across 10 papers.',
            result: 'Separates marketing anecdotes from measured academic findings.'
          },
          {
            step: '3. Lock your own reading pack (NotebookLM)',
            action: 'Upload the 5 strongest PDFs and your company’s own shift schedule into one NotebookLM notebook, then ask how those findings apply to your team.',
            result: 'Every answer stays tightly grounded in your verified pack with paragraph-level pointers.'
          },
          {
            step: '4. Audit high-stakes claims',
            action: 'Click the inline citations behind every statistic or quote you plan to place into your final proposal.',
            result: 'Catches misquoted numbers or weak blog sources before your name goes on the document.'
          }
        ]
      },
      {
        type: 'tryItPicker',
        title: 'Which Research AI fits your next question?',
        instruction: 'Answer three quick questions about a research task on your desk this week to get a clean starting match.',
        questions: [
          {
            prompt: 'Where does the most reliable information for this task live?',
            options: [
              { label: 'Across live websites, news, and recent industry pricing', tag: 'perplexity' },
              { label: 'Inside PDFs, reports, or notes I already have on my computer', tag: 'notebooklm' },
              { label: 'Inside peer-reviewed university or policy studies', tag: 'academic' }
            ]
          },
          {
            prompt: 'What is your biggest risk if the AI gets something wrong?',
            options: [
              { label: 'Quoting outdated facts from two years ago', tag: 'perplexity' },
              { label: 'Mixing random internet opinions into my private project documents', tag: 'notebooklm' },
              { label: 'Relying on blog rumors instead of measured research methods', tag: 'academic' }
            ]
          },
          {
            prompt: 'What output would save you the most time right now?',
            options: [
              { label: 'A concise web briefing with numbered source links', tag: 'perplexity' },
              { label: 'Q&A and study notes pinned to exact pages inside my own files', tag: 'notebooklm' },
              { label: 'An evidence overview or comparison table across published papers', tag: 'academic' }
            ]
          }
        ],
        outcomes: {
          perplexity: {
            title: 'Start with Perplexity (Free Tier)',
            body: 'Use Perplexity for live web retrieval and clickable inline citations. Save your limited free Deep Research runs for multi-angle questions where you want a full structured brief, then inspect the top domains before quoting.'
          },
          notebooklm: {
            title: 'Start with NotebookLM (Free)',
            body: 'Upload your specific PDFs, docs, or slide decks into a dedicated notebook so the model works strictly inside your own source pack and links directly back to the exact supporting paragraph.'
          },
          academic: {
            title: 'Start with Consensus + Elicit',
            body: 'Use Consensus for a fast overview of what peer-reviewed studies conclude, and reach for Elicit when you need a structured table pulling sample sizes, methods, and findings across multiple papers.'
          }
        }
      },
      {
        type: 'johnsNote',
        title: "Dr. John's Note",
        body: 'Free Perplexity plus free NotebookLM covers about 90% of real-world research without adding a single monthly bill. Keep Consensus and Elicit bookmarked strictly for moments when peer-reviewed literature genuinely matters—and treat every citation badge as a link to open, not a rubber stamp.'
      }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: 'You have six internal policy PDFs and a 40-page vendor contract on your laptop. You need answers drawn strictly from those files—with exact paragraph pointers and zero outside blog opinions mixed in. Which tool fits best?',
          options: [
            'Consensus, because it searches peer-reviewed academic journals',
            'Perplexity standard search, because it scans the open web rapidly',
            'NotebookLM, because it works as a closed-book workspace grounded solely in your uploaded sources',
            'Elicit, because it replaces internal contracts with published papers'
          ],
          correctIndex: 2,
          explanation: 'NotebookLM grounds answers strictly in the files and links you upload, jumping straight to the exact supporting passage without pulling in unverified web chatter.'
        },
        {
          prompt: 'You are reviewing 15 peer-reviewed studies on urban public transit adoption and want a structured comparison table listing each paper’s sample size, methodology, and main findings side by side. Which tool is built specifically for this?',
          options: [
            'Perplexity, for quick news headlines',
            'Elicit, for structured table extraction across research papers',
            'NotebookLM, for searching live academic databases automatically',
            'A standard ungrounded chatbot answering from memory'
          ],
          correctIndex: 1,
          explanation: 'While Consensus gives a fast snapshot of overall evidence agreement, Elicit specializes in extracting structured comparison columns (methods, sample sizes, findings) across papers.'
        },
        {
          prompt: 'Perplexity’s Deep Research mode returns a crisp report on commercial solar battery costs with 18 numbered inline citations. What is the right Calm Precision move before putting two statistics from that report into a client proposal?',
          options: [
            'Copy the figures directly because 18 citations prove every number is verified',
            'Ask Perplexity to double the number of citations without opening any of them',
            'Remove the numbers so the proposal contains only general opinions',
            'Click the specific inline citations behind those figures to verify the source domain and exact numbers'
          ],
          correctIndex: 3,
          explanation: 'An inline citation is a fast verification shortcut, not automatic proof—always inspect the original source domain and exact figure before putting high-stakes numbers under your name.'
        },
        {
          prompt: 'Even though NotebookLM stays strictly grounded in your uploaded documents and rarely invents outside facts, why can it still produce a misleading brief?',
          options: [
            'Because it only knows what you upload—if your source pack is outdated, incomplete, or one-sided, its synthesis will mirror those gaps',
            'Because it ignores uploaded PDFs longer than two pages',
            'Because it secretly replaces your uploaded files with random social media posts',
            'Because closed-book tools cannot summarize more than one document at a time'
          ],
          correctIndex: 0,
          explanation: 'Closed-book grounding eliminates outside drift, which means the quality and balance of your uploaded source pack directly determine the completeness of the answer.'
        }
      ]
    }
  },

  {
    id: 20,
    sectionId: 'tools-opt',
    optional: true,
    title: 'Image AI (Midjourney, GPT-Image, Nano Banana, Firefly)',
    hook: 'Image generators are no longer interchangeable—pick by whether you need mood, accurate text, fast photo edits, or commercially cleared assets.',
    readTimeMinutes: 6,
    edition: '2026 Edition',
    glossaryTerms: ['negative-prompt', 'aspect-ratio', 'iteration'],
    blocks: [
      {
        type: 'prose',
        heading: 'Pick the right generator, then control the frame',
        html: `
          <p>When an AI graphic comes back oddly cropped, cluttered, or stamped with garbled letters, most beginners assume the model is weak. In practice, two simple habits fix most weak visuals: choosing the right tool for the job, and naming your frame constraints before hitting generate.</p>
          <p>You do not need four image subscriptions. For 90% of everyday graphics—slide visuals, clean diagrams, readable labels, and quick photo edits—free-tier access in <strong>GPT-Image</strong> (inside ChatGPT) or <strong>Nano Banana</strong> (Google’s fast native image model inside Gemini and AI Studio) gets you there fast. Only reach for <strong>Midjourney</strong> when high-craft art direction truly drives your brand, or <strong>Adobe Firefly</strong> (alongside lightweight layout tools like Canva) when licensed commercial clearance and Photoshop retouching matter.</p>
          <p>Before writing a single prompt, lock two levers: set your <strong>aspect ratio</strong> to match the destination frame (<code>16:9</code> for slides and headers, <code>1:1</code> for square feeds, <code>9:16</code> for vertical phones), and include a brief <strong>negative prompt</strong> spelling out what to leave out—such as stray text overlays, crowded backgrounds, or harsh glare. Then refine calmly through short rounds of <strong>iteration</strong> instead of discarding a strong composition.</p>
        `
      },
      {
        type: 'stepperTabs',
        title: 'The 4 Image AI Tools Compared (2026)',
        steps: [
          {
            label: 'Midjourney',
            title: 'Best for high-craft art direction, lighting & visual mood',
            body: 'Unmatched for editorial illustrations, rich photography textures, and cohesive atmospheric scenes. Paid-only subscription (no permanent free tier) via its web editor or Discord.',
            example: 'Watch out: weaker than conversational models at exact multi-line text layouts, and standard entry plans publish renders to a public community gallery unless you pay for Stealth mode.'
          },
          {
            label: 'GPT-Image',
            title: 'Best for readable text, layouts & conversational edits',
            body: 'Built straight into ChatGPT. Excels at accurate in-image typography (posters, labels, clean process graphics) and following plain-English revision notes across back-and-forth turns. Free tier gives limited daily renders; Plus raises caps.',
            example: 'Watch out: outputs can lean overly warm or glossy unless you specify restrained natural lighting, and long multi-turn edit chains can subtly drift small logo or face details.'
          },
          {
            label: 'Nano Banana',
            title: 'Best for ultra-fast photo edits & subject consistency',
            body: 'Google’s native image model inside Gemini and Google AI Studio. Standout speed for swapping backgrounds, adjusting lighting, keeping a product or character consistent across scenes, and rendering crisp text—with generous free daily limits.',
            example: 'Watch out: carries invisible SynthID watermarking, and dense crowd scenes can still warp tiny background signage or hands—always inspect at 100% zoom before publishing.'
          },
          {
            label: 'Firefly',
            title: 'Best for commercially safe brand assets & Photoshop retouching',
            body: 'Trained on licensed Adobe Stock and public-domain media, making it the safest fit for client campaigns and corporate teams. Tightly built into Photoshop (Generative Fill) and Illustrator, with a modest monthly pool of free starter credits.',
            example: 'Watch out: raw illustrations can look more conservative or stock-like than Midjourney, so it shines brightest for clean product backdrops, object removal, and safe commercial layouts.'
          }
        ]
      },
      {
        type: 'beforeAfter',
        label: 'Vague image wish vs. frame-controlled visual prompt',
        before: 'Make a cool coffee shop banner for my newsletter.',
        after: 'Editorial overhead photograph of freshly roasted coffee beans beside a matte ceramic pour-over dripper on a warm oak counter, soft natural morning window light from the left, clean negative space on the right for a headline, 16:9 widescreen aspect ratio. Avoid: no text overlays, no brand logos, no cluttered cups, no harsh flash glare.',
        takeaway: 'Naming the lighting, composition space, exact aspect ratio, and what to exclude turns generic clutter into a usable asset on round one.'
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Commercial rights, privacy & public galleries',
        body: 'Never assume every generated image is cleared for trademarked packaging or paid client merch—use licensed-training tools like Adobe Firefly when legal indemnity matters. Keep private IDs and unreleased proprietary prototypes out of consumer image chats, and remember Midjourney’s lower paid plans display renders publicly by default.'
      },
      {
        type: 'tryItBuilder',
        title: 'Build a frame-controlled image prompt',
        instruction: 'Customize the four slots below, copy the prompt, and test it in free GPT-Image or Nano Banana to see how clean frame constraints tighten the result.',
        fields: [
          {
            key: 'subject',
            label: 'Main subject & style',
            placeholder: 'e.g., minimalist flat-lay of a leather notebook and fountain pen',
            defaultValue: 'minimalist editorial photo of a linen notebook, brass pen, and espresso cup on a slate desk'
          },
          {
            key: 'settingLight',
            label: 'Lighting & mood',
            placeholder: 'e.g., soft overcast daylight from the side, calm neutral palette',
            defaultValue: 'soft overcast window light from the left, calm obsidian-teal and warm cream palette'
          },
          {
            key: 'aspectRatio',
            label: 'Destination aspect ratio',
            placeholder: 'e.g., 16:9 widescreen, 1:1 square, or 9:16 vertical',
            defaultValue: '16:9 widescreen slide header with clean open space on the right'
          },
          {
            key: 'avoid',
            label: 'Negative prompt (what to exclude)',
            placeholder: 'e.g., no text, no watermarks, no cluttered cables',
            defaultValue: 'no text overlays, no watermarks, no cluttered cables, no harsh neon glare'
          }
        ],
        template: 'Create a {{subject}}. Lighting and palette: {{settingLight}}. Frame: {{aspectRatio}}. Avoid: {{avoid}}.'
      }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: 'A design studio needs to extend the background of a client’s product photograph inside Photoshop and assure the client the generated fill comes from a licensed, commercially safe training library. Which tool fits best?',
          options: [
            'Midjourney on its entry public plan',
            'A text-only research assistant',
            'Whisper audio transcription',
            'Adobe Firefly, trained on licensed Adobe Stock and wired into Photoshop Generative Fill'
          ],
          correctIndex: 3,
          explanation: 'Adobe Firefly is trained on licensed Adobe Stock and public-domain content and integrates directly with Photoshop Generative Fill for commercially safe retouching.'
        },
        {
          prompt: 'You want to draft an event flyer with cleanly spelled headline text and adjust the layout across two follow-up messages—without paying for a new subscription. Which options fit best?',
          options: [
            'GPT-Image (ChatGPT) or Nano Banana (Gemini / AI Studio), both offering free-tier access, crisp text rendering, and conversational edits',
            'Midjourney, because it has a permanent unlimited free tier built for multi-line flyers',
            'HeyGen, because it specializes in still typography posters',
            'Consensus, because it scores poster fonts automatically'
          ],
          correctIndex: 0,
          explanation: 'Both GPT-Image and Nano Banana provide free daily access, strong in-image typography, and natural-language editing across follow-up turns.'
        },
        {
          prompt: 'You are generating a widescreen header for a workshop slide deck, but the tool keeps delivering a tight square crop and scattering garbled fake words across the background. Which two controls address this directly?',
          options: [
            'Switching to dark mode and making the prompt three times longer',
            'Asking the model to add five extra brand logos for balance',
            'Specifying a 16:9 aspect ratio upfront and adding a negative prompt excluding text overlays and background clutter',
            'Running the exact same vague one-line prompt ten more times'
          ],
          correctIndex: 2,
          explanation: 'Declaring the exact aspect ratio matches your destination frame, while a negative prompt explicitly filters out stray text and visual clutter.'
        },
        {
          prompt: 'A freelancer uses Midjourney’s entry paid plan to explore packaging mockups for an unreleased, confidential client product. What specific watch-out from this lesson did they overlook?',
          options: [
            'Midjourney only outputs black-and-white sketches on paid plans',
            'Standard entry Midjourney plans publish generated images to a public community gallery by default unless Stealth mode is enabled',
            'Midjourney automatically emails every prompt to Adobe Stock',
            'Midjourney cannot generate packaging shapes or lighting'
          ],
          correctIndex: 1,
          explanation: 'Unless you pay for a tier with Stealth mode, Midjourney renders appear in public community galleries—making entry plans unsafe for confidential unreleased concepts.'
        }
      ]
    }
  },

  {
    id: 21,
    sectionId: 'tools-opt',
    optional: true,
    title: 'Video AI (Google Veo, Runway, Kling, HeyGen)',
    hook: 'Video AI burns compute credits faster than any other category. Know the two distinct tool types—and why locking a still frame first saves hours.',
    readTimeMinutes: 6,
    edition: '2026 Edition',
    glossaryTerms: ['text-to-video', 'image-to-video', 'aspect-ratio'],
    blocks: [
      {
        type: 'prose',
        heading: 'Two completely different video jobs',
        html: `
          <p>Video AI is the fastest category in AI to waste money if you treat it like a slot machine—typing vague movie wishes, clicking generate ten times, and hoping something usable falls out.</p>
          <p>Start by separating two distinct tool categories. The first is <strong>generative scene and b-roll models</strong>—like <strong>Google Veo</strong>, <strong>Runway</strong>, and <strong>Kling</strong>—which create 5-to-8-second visual shots from text or a starting image. The second is <strong>scripted avatar and localization studios</strong>—led by <strong>HeyGen</strong>—which turn written scripts into talking-head presenters or translate existing videos into other languages with synchronized lip movement.</p>
          <p>Inside generative scene tools, the single highest-leverage habit is favoring <strong>image-to-video</strong> over raw <strong>text-to-video</strong> whenever consistency matters. Writing a prompt from scratch re-invents your product, colors, and lighting on every single shot. Generating one crisp still frame first (using Lesson 20’s free tools) at your exact <strong>aspect ratio</strong> (<code>16:9</code> horizontal or <code>9:16</code> vertical), then animating that locked image, keeps every clip visually cohesive and cuts wasted credit retries in half.</p>
        `
      },
      {
        type: 'mythBuster',
        title: 'Three expensive Video AI myths',
        items: [
          {
            myth: 'Write one detailed prompt to generate a finished 2-minute promo film in one click.',
            reality: 'Generative video models shine in short 5–8 second single-action shots. Plan a simple 3-to-5-shot storyboard, generate each short beat cleanly, and splice them in any basic editor.'
          },
          {
            myth: 'Text-to-video gives you the tightest control over a brand product or character.',
            reality: 'Image-to-video wins for control. Locking a still reference frame first preserves exact colors, shapes, and framing while you focus your video prompt purely on camera motion and action.'
          },
          {
            myth: 'Avatar tools like HeyGen are only for gimmicky synthetic influencers.',
            reality: 'Their real everyday value is practical communication: updating team onboarding videos in minutes when policies change, recording crisp product walkthroughs, and localizing talks into new languages with full speaker consent.'
          }
        ]
      },
      {
        type: 'comparisonTable',
        caption: 'The 4 Video AI Tools at a Glance (2026 Reference)',
        headers: ['Tool', 'Category', 'Free Tier Reality', 'Best Everyday Job', 'Watch Out For'],
        rows: [
          [
            'Google Veo',
            'Generative scene + native audio',
            'Limited free/trial access via Gemini, AI Studio, or Flow; higher volume requires paid plans or API credits',
            'Realistic physics, smooth cinema camera moves, and clips with native synchronized ambient audio or dialogue',
            'Credits burn quickly on retries, and complex multi-person action still warps past 5–8 seconds'
          ],
          [
            'Runway',
            'Generative creator studio',
            'Small one-time starter credits (watermarked); recurring clean HD exports require a paid plan',
            'Directorial control—camera motion paths, style references, and targeted edits across campaign shots',
            'Starter credits vanish in a few experimental prompts if you skip locking a storyboard and still frame first'
          ],
          [
            'Kling',
            'Generative scene & fluid motion',
            'Recurring free credits with slower generation queue and watermark; paid plans speed up and remove watermarks',
            'Expressive motion and strong image-to-video fidelity at a competitive cost per clip',
            'Peak-hour free queues can stall for minutes, and fast hand movement or tiny text can still morph'
          ],
          [
            'HeyGen',
            'Presenter avatars & translation',
            'Small free trial of short watermarked clips; clean business or creator exports require paid tiers',
            'Scripted talking-head explainers, rapid training updates, and lip-synced multilingual video translation',
            'Reads stiff if your script sounds like an essay—and never clone anyone’s likeness without explicit consent'
          ]
        ]
      },
      {
        type: 'copyablePrompt',
        title: '5-Second Shot Director Template (Veo, Runway, or Kling)',
        prompt: `SHOT TYPE & FRAME: Medium close-up, 16:9 widescreen (or 9:16 vertical).
SUBJECT & SINGLE ACTION: A barista pours steamed milk slowly into a ceramic latte cup on a warm wood counter; gentle steam rises from the cup.
CAMERA MOVE: One slow, steady push-in toward the cup over 5 seconds—no sudden cuts or fast pans.
LIGHTING & STYLE: Soft natural morning window light, shallow depth of field, realistic film grain, calm neutral tones.
AUDIO (for Veo): Quiet café room tone with gentle pouring sound, no background music.`
      },
      {
        type: 'johnsNote',
        title: "Dr. John's Note",
        body: 'Do not buy a monthly video subscription until you have actually storyboarded a real project. Draft your 3-shot sequence on paper, lock your still frames in a free image tool first, and spend video credits only on the exact 5-second clips that carry motion.'
      }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: 'You are producing a 15-second launch teaser for a new ceramic travel mug and want the mug’s exact shape and matte green finish to stay consistent across three shots. Why does this lesson recommend an image-to-video workflow over raw text-to-video?',
          options: [
            'Because text-to-video models cannot render objects smaller than a car',
            'Because animating a locked reference image preserves the exact product shape, color, and lighting instead of re-randomizing it on every clip',
            'Because image-to-video clips are always unlimited and completely free',
            'Because image-to-video automatically writes your marketing script'
          ],
          correctIndex: 1,
          explanation: 'Locking a still frame first anchors the visual design, letting the video model focus cleanly on motion and camera movement without drifting your product’s appearance.'
        },
        {
          prompt: 'A small software team wants to turn a 90-second written onboarding script into a clean talking-head walkthrough in English, Spanish, and French—and update it easily next quarter without booking another studio shoot. Which tool fits this category?',
          options: [
            'Kling, because it focuses on silent b-roll queues',
            'Runway camera motion brushes, because they animate landscapes',
            'HeyGen, because it specializes in scripted talking-head presenters and lip-synced multilingual translation',
            'Perplexity Deep Research, because it compiles live links'
          ],
          correctIndex: 2,
          explanation: 'HeyGen lives in the presenter avatar and video localization category, built specifically for scripted talking-head updates and synced multilingual translation.'
        },
        {
          prompt: 'You want a 5-second scenic café shot with realistic motion and native synchronized ambient pouring audio generated in one pass rather than hunting for separate sound effects. Which generator highlighted in this lesson stands out for native synchronized audio?',
          options: [
            'Google Veo',
            'NotebookLM',
            'Adobe Firefly',
            'Elicit'
          ],
          correctIndex: 0,
          explanation: 'Google Veo stands out among generative scene models for pairing realistic physics and camera movement with native synchronized ambient audio or dialogue.'
        },
        {
          prompt: 'A beginner types one giant prompt asking Runway to generate an entire 2-minute promotional film with five different scenes, burning through their starter credits on warped footage. What workflow principle from this lesson fixes this?',
          options: [
            'Switch from 16:9 to 1:1 so the model generates two minutes cleanly',
            'Add twenty extra camera movements into the same single prompt',
            'Keep regenerating the exact 2-minute prompt until the slot machine hits',
            'Break the video into short 5–8 second single-action shots on a storyboard, generate each beat cleanly, and splice them together'
          ],
          correctIndex: 3,
          explanation: 'Generative video models perform best on focused 5–8 second single-action shots; storyboarding short beats and editing them together protects both quality and credits.'
        }
      ]
    }
  },

  {
    id: 22,
    sectionId: 'tools-opt',
    optional: true,
    title: 'Audio & Voice AI (ElevenLabs, Whisper, NotebookLM Audio)',
    hook: 'Speak drafts three times faster than you type, turn heavy reading into commute briefings, and produce clean narration without a recording booth.',
    readTimeMinutes: 5,
    edition: '2026 Edition',
    glossaryTerms: ['transcription', 'voice-cloning', 'multimodal'],
    blocks: [
      {
        type: 'prose',
        heading: 'Three everyday audio jobs worth knowing',
        html: `
          <p>Most people speak roughly three times faster than they type—and spend hours each week walking, commuting, or running errands when they cannot stare at a screen. Audio AI turns that dead time into useful output across three distinct jobs.</p>
          <p>First is <strong>voice-to-text</strong> (<strong>transcription</strong>): speaking rough ideas, meeting recaps, or project briefs out loud and turning them into clean editable text with tools powered by <strong>Whisper</strong>. Second is <strong>text-to-voice</strong> (<strong>voice synthesis</strong>): turning written scripts into clear, studio-grade narration or multilingual dubs with <strong>ElevenLabs</strong>. Third is <strong>docs-to-audio</strong>: using <strong>multimodal</strong> tools like <strong>NotebookLM Audio</strong> to turn dense PDFs or study packs into conversational podcast-style briefings you can review hands-free. (If you ever need royalty-free background music or short jingles for videos, dedicated music tools like Suno sit beside these three workhorses.)</p>
          <p>One bright ethical line governs every voice tool you touch: <strong>never clone or mimic another person’s voice without their explicit permission</strong>. Even when narrating your own material, verify licensing terms before using free-tier audio in paid client or commercial projects.</p>
        `
      },
      {
        type: 'toolScorecard',
        toolName: 'ElevenLabs (Voice Synthesis & Dubbing)',
        bestFor: 'Studio-grade spoken narration, product walkthrough voiceovers, audiobooks, and multilingual video dubbing.',
        freeTier: 'Roughly 10,000 free characters per month (~10 minutes of speech) for non-commercial testing with attribution required; commercial rights and instant voice cloning sit on paid plans.',
        bestUseCase: 'Updating one changed paragraph of a tutorial voiceover cleanly in 30 seconds without re-booking a quiet room or matching old microphone acoustics.',
        watchOut: 'Spoken narration exposes stiff written prose instantly—edit scripts in short conversational sentences first, and never clone anyone’s voice without explicit written consent.'
      },
      {
        type: 'toolScorecard',
        toolName: 'Whisper (OpenAI Speech-to-Text Engine)',
        bestFor: 'Accurate, low-friction transcription across accents, background noise, and dozens of languages.',
        freeTier: 'Open-weight engine: free to run locally via apps like MacWhisper (free tier), built free into ChatGPT voice input, or pennies per hour through API-backed transcription apps.',
        bestUseCase: 'Recording a 2-minute spoken brain-dump of a complex email or project spec while walking, then handing the raw transcript to your primary assistant to tidy into clear bullet points.',
        watchOut: 'Captures spoken filler words faithfully and can occasionally misspell uncommon proper names, brand acronyms, or numbers—always run a quick 15-second scan before sending.'
      },
      {
        type: 'toolScorecard',
        toolName: 'NotebookLM Audio (Audio Overviews)',
        bestFor: 'Turning dense PDFs, long industry reports, lecture notes, or policy manuals into a two-host conversational briefing.',
        freeTier: 'Free with a standard Google account (subject to daily generation caps), including Interactive Mode where you can interrupt and ask follow-up questions aloud.',
        bestUseCase: 'Listening to an 8-minute briefing of a 35-page market report during your commute so you arrive at a meeting already familiar with the core arguments.',
        watchOut: 'Treat it strictly as a review aid, not a primary source—conversational hosts simplify technical caveats to keep momentum lively, so check exact figures back in your source files.'
      },
      {
        type: 'tryIt',
        id: 'try-l22-voice-draft',
        title: '5-minute voice-to-clean-draft test',
        instruction: 'Experience the highest-ROI everyday audio habit with zero new paid accounts. Try this once on your phone or laptop before heading into Section IV.',
        checklist: [
          'Record or dictate a 60–90 second rough voice note explaining a real email, plan, or summary using ChatGPT voice input or a Whisper-powered dictation app.',
          'Ask your primary AI assistant to strip filler words and organize your transcript into crisp paragraphs while keeping your natural tone.',
          'Scan the cleaned draft specifically for proper names, brand spellings, and numbers before copying it out.',
          'Optional bonus: upload one long non-confidential PDF into free NotebookLM and generate a short Audio Overview to test hands-free review.'
        ]
      }
    ],
    quiz: {
      passScore: 2,
      questions: [
        {
          prompt: 'You have a packed morning and need to draft a detailed project update without staring at a blank page. Which Whisper-based workflow taught in this lesson saves the most time cleanly?',
          options: [
            'Paste a blank outline into ElevenLabs and hope it guesses the project details',
            'Record a 90-second spoken voice note and publish the raw unedited transcript immediately',
            'Dictate a rough spoken overview with Whisper-powered transcription, have your primary AI assistant clean filler words while keeping your tone, and scan names and numbers',
            'Upload an empty slide deck into NotebookLM Audio so two hosts invent your update'
          ],
          correctIndex: 2,
          explanation: 'Speaking rough thoughts into Whisper transcription, cleaning filler words with your main assistant, and spot-checking proper nouns and numbers turns a 20-minute typing chore into a 3-minute draft.'
        },
        {
          prompt: 'You use NotebookLM Audio to turn a 35-page annual market report into an 8-minute briefing during your morning commute. Before quoting a specific growth figure from that audio in a client presentation, what should you do?',
          options: [
            'Verify the exact number and surrounding caveats back in the original uploaded report',
            'Quote the audio host word for word because Audio Overviews preserve every footnote automatically',
            'Regenerate the audio three times and average the numbers you hear',
            'Use ElevenLabs to re-read the audio transcript aloud first'
          ],
          correctIndex: 0,
          explanation: 'NotebookLM Audio is a powerful hands-free review aid, but conversational hosts simplify technical caveats—always verify high-stakes figures directly in the source document.'
        },
        {
          prompt: 'A teammate sends you a clip of a well-known podcast host and suggests cloning that voice in ElevenLabs on the free tier to narrate your company’s paid ad. Which two rules from this lesson block that immediately?',
          options: [
            'ElevenLabs only supports Whisper transcripts and cannot export audio files',
            'Never clone another person’s voice without explicit consent, and ElevenLabs’ free tier is limited to non-commercial use with attribution',
            'Voice synthesis only works on 16:9 video screens and cannot exceed 10 seconds',
            'Audio AI tools are prohibited for any company tutorial or marketing voiceover'
          ],
          correctIndex: 1,
          explanation: 'Voice cloning requires explicit consent from the speaker, and ElevenLabs’ ~10,000-character free tier is strictly non-commercial (requiring attribution) rather than cleared for paid ads.'
        }
      ]
    }
  }
];
