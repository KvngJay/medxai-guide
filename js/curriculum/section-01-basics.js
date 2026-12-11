/**
 * The MedXAI Guide — Section I: What Is AI & How It Works (Lessons 6–11)
 * 100% General AI Core · Calm Precision voice · Non-repetitive composable blocks
 * Strict Lesson <-> Quiz alignment enforced.
 */

export const SECTION_01_LESSONS = [
  {
    id: 6,
    sectionId: 'basics',
    optional: false,
    title: 'What AI actually is (and what it isn’t)',
    hook: 'Strip away the sci-fi headlines and modern AI becomes much simpler—and far more useful: high-speed pattern software, not a digital mind.',
    readTimeMinutes: 6,
    edition: '2026 Edition',
    glossaryTerms: ['training-data', 'multimodal', 'llm'],
    blocks: [
      {
        type: 'prose',
        heading: 'You have been using AI for years—something specific just changed',
        html: `
          <p>Before chat boxes dominated the news, you were already relying on artificial intelligence every morning. Your email spam filter, map traffic estimates, bank fraud alerts, and phone keyboard autocorrect all use <strong>narrow AI</strong>—software trained to spot patterns for one fixed job.</p>
          <p>What changed over the last few years is the arrival of <strong>general-purpose generative AI</strong>, powered by systems like an LLM. Instead of following hand-coded "if-then" rules for one task, these models study massive libraries of training data—text, code, images, and audio—until they learn deep statistical patterns across how humans write, reason, and structure information.</p>
          <p>Today’s leading systems are also <strong>multimodal</strong>: inside a single conversation, the same model can read a PDF contract, inspect a photo of a handwritten whiteboard, analyze a spreadsheet chart, and answer in plain English. Still, underneath all that versatility, it remains pattern software running math on servers—not a conscious mind with feelings, personal beliefs, or built-in common sense.</p>
        `
      },
      {
        type: 'mythBuster',
        title: 'Four myths that trip up beginners',
        items: [
          {
            myth: 'AI thinks, understands, and has real judgment the way a human colleague does.',
            reality: 'AI computes statistical relationships across language, images, and code. It does not experience the world, hold intentions, or genuinely "know" what a bad decision costs you.'
          },
          {
            myth: 'Asking an AI a question is the same as looking up a verified entry in a live database.',
            reality: 'By default, a model generates answers from patterns compressed during training—not from live records—unless web search or your own files are explicitly attached.'
          },
          {
            myth: 'If the reply sounds calm, structured, and authoritative, the model must have double-checked it.',
            reality: 'Confident tone is just a writing pattern. An AI can deliver a crisp, polite, completely invented answer with zero hesitation.'
          },
          {
            myth: 'Modern AI assistants are only good for typing text back and forth.',
            reality: 'Multimodal models handle screenshots, voice memos, PDFs, tables, and diagrams in the same thread—often faster than retyping everything yourself.'
          }
        ]
      },
      {
        type: 'comparisonTable',
        caption: 'Three generations of software at a glance',
        headers: ['Type of Software', 'How It Works', 'Everyday Example', 'Main Limit'],
        rows: [
          [
            'Traditional Software',
            'Follows exact step-by-step rules written by programmers.',
            'A spreadsheet formula or calendar reminder.',
            'Breaks the moment an input falls outside its fixed rules.'
          ],
          [
            'Narrow AI',
            'Learns statistical patterns to solve one single task well.',
            'Spam filtering, route arrival times, or credit-card fraud flags.',
            'Cannot step outside its lane—a spam filter cannot draft a memo.'
          ],
          [
            'Generative & Multimodal AI',
            'Learns broad patterns across massive training data to create text, visuals, audio, and code.',
            'Summarizing a photographed whiteboard, drafting a proposal, or building a web calculator.',
            'Predicts plausible outputs rather than verifying truth automatically.'
          ]
        ]
      },
      {
        type: 'callout',
        variant: 'remember',
        title: 'Remember this',
        body: 'Treat AI as a fast, versatile pattern engine—never as an infallible oracle and never as a colleague with lived common sense. Once you stop expecting a mind and start directing a pattern engine, your results jump immediately.'
      }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: 'A teammate reads a polished AI reply and says, "It clearly understood our budget strategy and verified the tone—look how confident it sounds." What key reality from this lesson are they missing?',
          options: [
            'AI models cannot generate polite business language without paid upgrades',
            'AI produces fluent, confident text through statistical pattern matching, not human understanding or automatic fact-checking',
            'Confident replies only appear when a model has verified every claim against a live database',
            'Traditional spreadsheet software is more fluent than generative AI'
          ],
          correctIndex: 1,
          explanation: 'Fluency and confidence are learned style patterns—not evidence of human comprehension or verification.'
        },
        {
          prompt: 'Which example best illustrates the jump from narrow AI to generative multimodal AI?',
          options: [
            'Setting a recurring Monday morning alarm on your phone',
            'Using a spam filter that only moves junk mail into a separate folder',
            'Uploading a photo of a handwritten meeting whiteboard and getting a structured project plan back in the same chat',
            'Sorting a list of customer names alphabetically in a spreadsheet'
          ],
          correctIndex: 2,
          explanation: 'Narrow AI performs one fixed task like spam filtering, whereas generative multimodal AI interprets images and produces structured text inside one general workspace.'
        },
        {
          prompt: 'Someone asks a standard AI chat (with web search turned off) for yesterday’s airline delay numbers and assumes it pulled live official data. Why is that assumption flawed?',
          options: [
            'Without live search or attached files, an LLM generates answers from patterns compressed in its training data rather than querying a live database',
            'AI models can only answer questions about software engineering',
            'Training data updates automatically every five minutes without internet access',
            'Multimodal models refuse to read numbers unless they are uploaded as audio'
          ],
          correctIndex: 0,
          explanation: 'By default, an LLM draws from compressed training patterns—not live records—unless web search or current reference files are explicitly connected.'
        },
        {
          prompt: 'What does it mean when a 2026 AI assistant is described as "multimodal"?',
          options: [
            'It requires at least three separate paid apps to finish one task',
            'It only works when connected to a desktop monitor',
            'It can understand and work across multiple formats—such as text, images, PDFs, and audio—inside a single conversation',
            'It automatically guarantees 100% factual accuracy across every topic'
          ],
          correctIndex: 2,
          explanation: 'Multimodal AI processes and combines different media formats—like screenshots, PDFs, voice notes, and text—within one thread.'
        }
      ]
    }
  },

  {
    id: 7,
    sectionId: 'basics',
    optional: false,
    title: 'How LLMs actually work (in plain English)',
    hook: 'You do not need calculus to master AI. One plain-English mental model—next-token prediction—explains almost every strength and quirk you will ever see.',
    readTimeMinutes: 6,
    glossaryTerms: ['llm', 'token', 'parameters', 'training-data'],
    blocks: [
      {
        type: 'prose',
        heading: 'One surprisingly simple engine under the hood',
        html: `
          <p>When an LLM writes a clean three-paragraph reply or a working webpage, it is easy to imagine a hidden filing cabinet of pre-written answers. In reality, nothing is pre-written. The model generates every response <strong>one tiny piece at a time</strong>, continually asking a single question: <em>"Given all the text so far, what is the most useful next chunk?"</em></p>
          <p>Those small chunks are called <strong>tokens</strong>—roughly three-quarters of an English word each. Short common words like <em>"plan"</em> count as one token, while longer or rarer words split into two or three pieces. That is why you watch replies stream across your screen piece by piece instead of appearing from a lookup table.</p>
          <p>How does predicting the next token produce real skill? Because to predict the next piece accurately across billions of books, manuals, and codebases in its training data, the model has to compress grammar, logic, structure, and relationships into billions of internal numerical dials called <strong>parameters</strong> (also known as weights). You never need to touch those dials—you only need to remember that every word you put into your prompt steers which tokens become most likely next.</p>
        `
      },
      {
        type: 'stepperTabs',
        title: 'From raw text to a helpful assistant in 4 stages',
        steps: [
          {
            label: 'Tokenize',
            title: '1. Text splits into tokens',
            body: 'Before reading your message, the model chops sentences into small word-and-syllable chunks called tokens and converts each chunk into a number.',
            example: 'Rule of thumb: 100 tokens is roughly 75 English words. Punctuation and spaces count too.'
          },
          {
            label: 'Pre-train',
            title: '2. Parameters learn patterns from training data',
            body: 'During pre-training, the model plays trillions of "guess the missing next token" rounds across huge text and code libraries, nudging billions of parameters (weights) slightly each time until strong patterns stick.',
            example: 'It does not save a literal copy of every webpage—it stores compressed statistical patterns inside its weights.'
          },
          {
            label: 'Post-train',
            title: '3. Raw autocomplete becomes a helpful assistant',
            body: 'A freshly pre-trained base model just continues whatever text you give it—ask it a question and it might simply write five more questions. Post-training teaches it to follow instructions, answer directly, format cleanly, and decline harmful requests.',
            example: 'This alignment stage is why modern chat models feel like calm assistants instead of chaotic sentence-finishers.'
          },
          {
            label: 'Predict',
            title: '4. Your prompt steers the live reply token by token',
            body: 'When you hit Send, the model scores thousands of possible next tokens, picks one, appends it, and repeats until the reply finishes. Every sentence it writes becomes input for the very next token.',
            example: 'Start with a vague prompt and the model drifts toward the generic average of the internet; start with sharp framing and it locks onto a far stronger track.'
          }
        ]
      },
      {
        type: 'beforeAfter',
        label: 'Why next-token prediction rewards specific framing from word one',
        before: 'Prompt: "Give me tips for better focus." → High-probability continuation: generic textbook advice ("turn off notifications, drink water, take breaks") that looks identical to ten thousand blog posts.',
        after: 'Prompt: "I run a 1-person design studio and lose two hours every morning jumping between client emails and Figma. Give me a concrete 9:00–12:00 focus routine with 3 firm rules and zero generic clichés." → High-probability continuation: a tailored morning block built around client communication batches and deep design sprints.',
        takeaway: 'Because each token follows the pattern you start, specific constraints act like rails that keep the model off generic autopilot.'
      },
      {
        type: 'johnsNote',
        title: "Dr. John's Note",
        body: 'Once next-token prediction clicks, AI stops feeling mysterious. You stop blaming the tool when a five-word prompt gives you a bland average—and you immediately see why ten extra seconds of clear context changes the entire trajectory of the reply.'
      },
      {
        type: 'tryIt',
        id: 'try-l7-prediction',
        title: 'Run a 2-minute live steering test',
        instruction: 'Open one of your free AI assistants and see next-token steering firsthand before taking the Quick Check.',
        checklist: [
          'Send a vague 5-word prompt (for example: "Tips for running better meetings") and scan how generic the reply feels.',
          'In a new chat, add your real situation, audience, and format rule ("30-minute weekly check-in with 4 remote teammates who ramble—give a 3-part agenda with time caps").',
          'Compare both outputs side by side and notice how upfront framing shifted the quality immediately.'
        ]
      }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: 'How does an LLM break down and process the text you type into a prompt?',
          options: [
            'It looks up every whole paragraph in an internal encyclopedia of saved answers',
            'It splits text into small word or subword chunks called tokens (roughly three-quarters of an English word each) and processes them as numbers',
            'It removes punctuation and stores only the main nouns from each sentence',
            'It matches each full sentence against a fixed lookup table of dictionary definitions'
          ],
          correctIndex: 1,
          explanation: 'Models tokenize text into small chunks (~¾ of an English word each, including punctuation) and predict responses one token at a time.'
        },
        {
          prompt: 'In plain English, what are a model’s "parameters" (weights)?',
          options: [
            'The daily usage limits placed on your free account',
            'A hidden folder storing exact copies of every website the model ever read',
            'Billions of numerical dials tuned during pre-training that store compressed language and reasoning patterns',
            'The custom tone rules you type at the top of each new chat'
          ],
          correctIndex: 2,
          explanation: 'Parameters are the billions of numerical weights adjusted during training to encode grammar, relationships, and reasoning patterns without storing literal copies of every source.'
        },
        {
          prompt: 'A freshly pre-trained base model often continues your question by writing more questions instead of answering. What stage turns that raw predictor into a helpful assistant?',
          options: [
            'Tokenization, which splits sentences into smaller subword chunks',
            'Post-training (alignment), which teaches the model to follow instructions and answer helpfully',
            'Expanding the pre-training library with more unformatted web pages',
            'Raising the model’s word-count limit per response'
          ],
          correctIndex: 1,
          explanation: 'Pre-training teaches general language patterns, while post-training aligns the model to follow instructions, format answers clearly, and act like a helpful assistant.'
        },
        {
          prompt: 'Applying the next-token mental model, why did adding concrete context ("1-person design studio, 9:00–12:00 routine, 3 firm rules") dramatically sharpen the output?',
          options: [
            'Because longer prompts switch the model into live web search automatically',
            'Because every predicted token depends on the words already on the page, so specific constraints steer the probabilities away from generic internet averages',
            'Because naming a profession unlocks a separate hidden library of studio-only templates',
            'Because models ignore formatting constraints unless a prompt includes clock times'
          ],
          correctIndex: 1,
          explanation: 'Each generated token is conditioned on your opening words; crisp constraints steer the probability distribution onto a much higher-quality track from word one.'
        }
      ]
    }
  },

  {
    id: 8,
    sectionId: 'basics',
    optional: false,
    title: 'AI words you need to know',
    hook: 'Jargon makes simple ideas sound exclusive. Master twelve plain-English AI terms here—and flip through the live deck until they feel second nature.',
    readTimeMinutes: 7,
    glossaryTerms: ['temperature', 'reasoning-model', 'rag', 'fine-tuning'],
    blocks: [
      {
        type: 'prose',
        heading: 'Twelve words cover 90% of AI conversations',
        html: `
          <p>When people say AI feels intimidating, half the intimidation is just vocabulary. Release notes, tool settings, and workplace discussions recycle the same dozen terms over and over—and once you know what they mean in plain English, the fog disappears.</p>
          <p>Four words deserve special attention because people mix them up constantly. First, <strong>temperature</strong> is the creativity dial controlling how predictable versus varied a model’s word choices are: low temperature stays steady and factual, while higher temperature explores wider brainstorming options. Second, a <strong>reasoning model</strong> (often labeled "thinking mode") spends extra internal scratchpad steps planning and checking logic before answering—slower than a fast standard reply, but noticeably stronger on multi-step math, code debugging, and tricky planning.</p>
          <p>The other pair people confuse is <strong>RAG (Retrieval-Augmented Generation)</strong> versus <strong>fine-tuning</strong>. RAG leaves the base model untouched and simply fetches relevant snippets from your own files or live search right before the model answers—like handing someone an open-book reference binder. Fine-tuning actually retrains the model’s weights on curated examples to teach a narrower house style, strict output format, or specialized skill.</p>
        `
      },
      {
        type: 'comparisonTable',
        caption: 'Four everyday AI terms people mix up most often',
        headers: ['Term', 'Plain-English Meaning', 'When You Actually Want It'],
        rows: [
          [
            'Temperature',
            'Creativity vs. predictability dial on word choices.',
            'Low for clean data extraction or steady formatting; higher for naming ideas or creative angles.'
          ],
          [
            'Reasoning Model',
            'Spends extra hidden steps checking logic before replying.',
            'Multi-step planning, tricky trade-offs, spreadsheet logic, or debugging code—not quick 1-line rewrites.'
          ],
          [
            'RAG (Retrieval-Augmented Generation)',
            'Pulls relevant chunks from your docs or search into context before answering.',
            'Whenever facts change often (company policies, product catalogs, research notes) and answers need up-to-date sources.'
          ],
          [
            'Fine-Tuning',
            'Extra specialized training on curated examples to shift model weights.',
            'When an engineering team needs a strict recurring style, tone, or narrow task pattern baked into a model.'
          ]
        ]
      },
      {
        type: 'tryItFlashcards',
        title: 'Try It · 12 Essential AI Terms Deck',
        termIds: [
          'llm',
          'token',
          'context',
          'parameters',
          'temperature',
          'reasoning-model',
          'rag',
          'fine-tuning',
          'hallucination',
          'grounding',
          'multimodal',
          'prompt'
        ]
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'The RAG vs. Fine-Tuning Rule of Thumb',
        body: 'Almost every non-technical team that thinks they need to "train a custom AI" actually just needs RAG—attaching clean reference files or using a dedicated Project workspace. Updating a document takes ten seconds; retraining a model takes datasets, time, and money.'
      }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: 'An online bookstore updates its shipping rates and return policy every month and wants an AI helper to answer customer questions from the latest PDFs. Which approach fits best?',
          options: [
            'Fine-tuning the model weights from scratch every month',
            'RAG (Retrieval-Augmented Generation), so the assistant fetches the latest relevant sections from the current PDFs before answering',
            'Raising the temperature setting to maximum so answers feel fresher',
            'Turning off all document uploads so the model relies on older training data'
          ],
          correctIndex: 1,
          explanation: 'RAG gives the model open-book access to current files at question time—when policies change next month, you just swap the file with zero retraining.'
        },
        {
          prompt: 'You have two tasks today: (A) fixing a typo in a two-sentence thank-you email, and (B) untangling a complex 6-step pricing formula with conflicting edge cases. Where does a reasoning model ("thinking mode") pay off most?',
          options: [
            'Task A, because short emails require deep multi-step verification',
            'Neither task—reasoning models only generate images',
            'Task B, because spending extra internal planning and verification steps shines on multi-step logic and tricky trade-offs',
            'Both equally, because reasoning models are always faster than standard models'
          ],
          correctIndex: 2,
          explanation: 'Reasoning models trade a few extra seconds of latency for internal step-by-step checking—ideal for complex logic, debugging, and planning, unnecessary for tiny edits.'
        },
        {
          prompt: 'You are extracting invoice numbers, client names, and due dates from pasted emails into a clean table and want steady, predictable output with zero creative improvisation. Which temperature setting matches best?',
          options: [
            'Low temperature, because it keeps word choices predictable and tightly anchored to the most likely accurate tokens',
            'High temperature, because wider randomness guarantees cleaner spreadsheets',
            'Temperature only controls how fast text streams onto your screen',
            'Temperature determines how many files you can upload per day'
          ],
          correctIndex: 0,
          explanation: 'Low temperature narrows word selection to steady, factual, repeatable choices; high temperature pushes the model toward more varied brainstorming options.'
        },
        {
          prompt: 'When does fine-tuning genuinely make sense compared to RAG?',
          options: [
            'Whenever you want the model to read today’s breaking news or live prices',
            'When a team wants to bake a narrow, consistent house style, format, or specialized task behavior into an existing base model using curated training examples',
            'Whenever you want to ask quick questions about a single PDF this afternoon',
            'Whenever you want to replace weekly document updates without maintaining source files'
          ],
          correctIndex: 1,
          explanation: 'Fine-tuning adjusts model behavior and style through curated extra training, whereas RAG supplies fresh or changeable factual knowledge on demand.'
        }
      ]
    }
  },

  {
    id: 9,
    sectionId: 'basics',
    optional: false,
    title: 'Context windows, tokens & why AI forgets',
    hook: 'Ever wonder why an AI follows your rules perfectly on message 2, then breaks them completely on message 28? It is not being stubborn—the desk ran out of clean space.',
    readTimeMinutes: 6,
    glossaryTerms: ['context', 'token', 'rag'],
    blocks: [
      {
        type: 'prose',
        heading: 'AI does not "remember" a chat—it re-reads the desk every turn',
        html: `
          <p>Imagine collaborating with a sharp assistant across a shared desk. Every note, instruction, and uploaded PDF you want them to consider has to sit physically on that desk. In AI, the size of that desk is the <strong>context window</strong>, measured in <strong>tokens</strong>.</p>
          <p>Keep one quick conversion in your head: <strong>1,000 tokens is roughly 750 English words</strong>. So a 3,000-word report uses about 4,000 tokens, and a 128,000-token context window holds roughly 95,000 words—close to a full book. Here is the catch most beginners miss: an LLM has no persistent human memory between messages. On turn 20 of a conversation, the app re-sends turns 1 through 19, every attached file, and your new message back through the context window together.</p>
          <p>That creates two ways AI "forgets." First is <strong>hard overflow</strong>: once a sprawling thread exceeds the context window, the oldest messages slide off the desk completely. Second—and far more common day to day—is <strong>context clutter ("lost in the middle")</strong>: long before the hard limit is full, mixing three unrelated tasks, contradictory drafts, and giant pasted walls of text buries your original rules in noise, causing attention to drift.</p>
        `
      },
      {
        type: 'scenarioWalkthrough',
        title: 'How a 30-message chat silently loses the plot—and how to reset it cleanly',
        steps: [
          {
            step: 'Message 1',
            action: 'You open a fresh chat to plan a 45-minute weekend photography workshop, setting crisp rules: beginner-friendly tone, bullet lists under 12 words, budget under $150.',
            result: 'Output is sharp, concise, and follows every constraint.'
          },
          {
            step: 'Messages 10–24',
            action: 'In the same thread, you paste three long competitor outlines, brainstorm unrelated social media captions, and argue through two discarded schedules.',
            result: 'The desk fills with contradictory drafts; your original rules are now buried miles up the scroll bar.'
          },
          {
            step: 'Message 28',
            action: 'You ask for the final printable handout. The AI writes dense academic paragraphs and suggests renting $600 lighting gear.',
            result: 'Classic context clutter—old discarded ideas are competing directly with message 1.'
          },
          {
            step: 'The 30-Second Reset',
            action: 'You ask for a 10-line Handoff Summary of only the final decisions and rules, paste it into a brand-new chat, and request the handout there.',
            result: 'Clean desk—the output snaps right back to sharp, budget-accurate bullets.'
          }
        ]
      },
      {
        type: 'copyablePrompt',
        title: 'The Clean Chat Handoff Prompt (Use Whenever a Long Thread Drifts)',
        prompt: `We are moving to a fresh chat to keep context clean. Summarize our current work into a compact handoff brief under 200 words with exactly four headings:
1. Goal & Audience
2. Locked Decisions (only what we kept—ignore discarded ideas)
3. Formatting & Tone Rules
4. Exact Next Step

Keep every bullet concrete and ready to paste as message 1 of a new chat.`
      },
      {
        type: 'tryItBuilder',
        title: 'Build a clean top-of-chat context brief',
        instruction: 'Instead of dragging 30 messy messages into a task, fill in these three fields to generate a crisp, low-noise opener for a fresh thread.',
        fields: [
          {
            key: 'goal',
            label: 'Single task goal',
            placeholder: 'e.g., Turn my rough project update into a 1-page Friday brief',
            defaultValue: 'Turn my rough project notes into a clean 1-page Friday update for stakeholders'
          },
          {
            key: 'mustKeep',
            label: 'Non-negotiable rules or facts',
            placeholder: 'e.g., Max 250 words, 3 bullet sections, plain everyday language',
            defaultValue: 'Under 250 words, three clear headings (Done, Next, Blockers), plain direct tone'
          },
          {
            key: 'avoid',
            label: 'What to leave out',
            placeholder: 'e.g., Do not invent dates or add motivational fluff',
            defaultValue: 'No corporate buzzwords, no guessed timelines, and no long intro paragraph'
          }
        ],
        template: 'Task: {{goal}}.\nNon-negotiable rules: {{mustKeep}}.\nAvoid: {{avoid}}.\nConfirm you understand these rules, then wait for my notes—or apply them directly to the text below.'
      },
      {
        type: 'johnsNote',
        title: "Dr. John's Note",
        body: 'Big context windows look impressive on launch announcements, but a clean desk beats a cluttered warehouse every single time. Keep one topic per chat, and the moment a thread starts repeating old mistakes, grab a Handoff Summary and open a fresh tab.'
      }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: 'Using the token rule of thumb from this lesson (1,000 tokens ≈ 750 English words), roughly how many tokens does a 3,000-word report consume inside a context window?',
          options: [
            'About 300 tokens',
            'About 1,000 tokens',
            'About 4,000 tokens',
            'About 30,000 tokens'
          ],
          correctIndex: 2,
          explanation: 'At roughly 750 words per 1,000 tokens (¾ of a word per token), a 3,000-word report takes up approximately 4,000 tokens.'
        },
        {
          prompt: 'On message 28 of a long chat where you mixed three different topics and several discarded drafts, the AI ignores the tone and budget rules from message 1—even though the thread has not hit the hard token limit. What is happening?',
          options: [
            'Context clutter ("lost in the middle")—old discarded text and mixed topics bury your original instructions and degrade attention',
            'Your original instructions expired automatically after twenty minutes of clock time',
            'The model stops applying formatting rules whenever a reply goes past three bullet points',
            'Formatting rules only stay active if you repeat them in all capital letters'
          ],
          correctIndex: 0,
          explanation: 'Even before hard overflow happens, cramming unrelated topics and rejected drafts into one thread creates noise that dilutes earlier instructions.'
        },
        {
          prompt: 'When a productive chat gets long and starts drifting back toward outdated assumptions, what is the cleanest recovery move taught in this lesson?',
          options: [
            'Repeat your original instructions in all capital letters five times in the same messy thread',
            'Ask the model for a compact Handoff Summary of locked decisions and rules, then paste it into a fresh chat',
            'Upload three more unrelated PDFs to reset its focus',
            'Wait 24 hours so the thread forgets the middle messages automatically'
          ],
          correctIndex: 1,
          explanation: 'A compact Handoff Summary preserves only your locked decisions and constraints while leaving discarded drafts behind in the old thread.'
        },
        {
          prompt: 'How does an AI chat app keep track of what you discussed in messages 1 through 14 when you send message 15?',
          options: [
            'It re-sends the conversation history, active files, and message 15 back through the context window together on every turn',
            'It permanently retrains its billions of parameters after every single message you type',
            'It stores a human-like emotional memory separate from tokens',
            'It only reads your very first message and ignores everything between message 2 and message 14'
          ],
          correctIndex: 0,
          explanation: 'LLMs do not retain live memories between messages on their own—the app feeds prior turns and attached files back into the context window with each new prompt.'
        }
      ]
    }
  },

  {
    id: 10,
    sectionId: 'basics',
    optional: false,
    title: 'What AI is great at—and where it fails',
    hook: 'The difference between saving five hours a week and getting burned by a confident mistake comes down to knowing one boundary cold.',
    readTimeMinutes: 6,
    glossaryTerms: ['hallucination', 'grounding', 'llm'],
    blocks: [
      {
        type: 'prose',
        heading: 'Calibrated trust beats blind faith—and beats cynicism',
        html: `
          <p>Two people use the exact same AI tool for a week. One saves half a workday summarizing messy notes, drafting outlines, and cleaning spreadsheet text. The other asks for five exact statistics for a presentation, pastes them unchecked, gets caught citing a study that does not exist, and decides AI is useless.</p>
          <p>Both saw real behavior from the same engine. AI <strong>shines</strong> whenever the raw material is already on the table: summarizing text you pasted, rewriting for a different audience, extracting action items, brainstorming angles, explaining unfamiliar concepts step by step, or turning plain-English specs into working code.</p>
          <p>AI reliably <strong>fails</strong> when you ask it to recall obscure facts, live prices, exact quotes, or page-numbered citations from bare memory—or to add long columns of decimal numbers through plain text prediction instead of a spreadsheet or code tool. When a model invents a plausible-sounding fact, quote, or citation and delivers it calmly, that is a <strong>hallucination</strong>. Your strongest defense is <strong>grounding</strong>: anchoring the model to uploaded primary documents, exact pasted passages, or live web search with clickable sources so it works from evidence instead of guessing.</p>
        `
      },
      {
        type: 'stepperTabs',
        title: 'The 3-part reliability lens before you trust an answer',
        steps: [
          {
            label: 'Source Check',
            title: '1. Provided text vs. bare memory',
            body: 'Ask yourself one question: are all the facts already inside the text or file I pasted, or am I asking the model to recall an outside fact from training memory?',
            example: 'Summarizing a transcript you uploaded = high reliability. Recalling a 2025 contract clause or book quote from memory = verify every word.'
          },
          {
            label: 'Grounding',
            title: '2. Turn on grounding and allow "I don’t know"',
            body: 'When accuracy matters, attach the source file or enable live web search—and explicitly add: "Answer only from the provided text or cited links. If something is missing, say Not found."',
            example: 'Explicit permission to say "Not found" sharply cuts down smooth gap-filling.'
          },
          {
            label: 'Stakes Test',
            title: '3. Match verification effort to the cost of being wrong',
            body: 'Low-stakes ideation (workshop title ideas, dinner plans) needs zero fact-checking. High-stakes output (client pricing, public statistics, legal terms, financial totals) requires clicking primary sources or running exact formulas yourself.',
            example: 'Use spreadsheets or code scripts for arithmetic—never ask raw chat text prediction to certify 50 decimal invoices.'
          }
        ]
      },
      {
        type: 'tryItDrill',
        title: 'Where does AI shine—and where is it a hallucination trap?',
        instruction: 'Sort these five everyday work scenarios before taking the Quick Check.',
        choices: ['AI Shines Here', 'Needs Grounding / Verification', 'High Hallucination Trap'],
        items: [
          {
            scenario: 'Turning your own pasted 1,200-word team meeting notes into 6 clear action items with owners and deadlines.',
            correctIndex: 0,
            feedback: 'Every fact is already inside the pasted notes—transforming structure and extracting action items is an LLM sweet spot.'
          },
          {
            scenario: 'Asking a chat box with web search off to provide five exact page-numbered quotes from a 2025 industry report you did not upload.',
            correctIndex: 2,
            feedback: 'Classic hallucination trap. Models routinely fabricate realistic titles, quotes, and page numbers when asked to cite from bare memory.'
          },
          {
            scenario: 'Using an AI assistant with live web search enabled to compare current shipping rates across three courier companies for your online store.',
            correctIndex: 1,
            feedback: 'Web grounding gets you close quickly, but carrier rates and surcharges shift often—click the linked source pages before quoting customers.'
          },
          {
            scenario: 'Brainstorming 10 clear titles and a 4-part outline for a beginner budgeting workshop you are teaching next month.',
            correctIndex: 0,
            feedback: 'Ideation and outlining carry low factual risk and high leverage—AI excels at giving you strong raw material to pick from.'
          },
          {
            scenario: 'Pasting 47 messy decimal expense entries into a plain chat (with no spreadsheet or code tool) and trusting its raw text reply as your final tax total.',
            correctIndex: 2,
            feedback: 'Plain next-token prediction approximates arithmetic rather than computing it reliably. Put the numbers in a spreadsheet—or ask AI to write the formula.'
          }
        ]
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Fluency Is Never Proof',
        body: 'Clean bullet points and an assured tone tell you nothing about factual accuracy. Whenever you rely on AI for numbers, citations, current rules, or real-world claims, supply the primary source through grounding and verify before your name goes on the work.'
      }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: 'Why does an AI model sometimes invent a realistic-looking quote or book citation and state it calmly as fact?',
          options: [
            'Because the model merges two verified live databases without citing either one',
            'Because its core job is predicting plausible next tokens, so when asked to recall gaps from memory it fills them smoothly—a hallucination',
            'Because accurate quotes and citations only work on paid subscriptions',
            'Because copyright filters deliberately rewrite true quotes into fictional ones'
          ],
          correctIndex: 1,
          explanation: 'A hallucination happens because next-token prediction rewards smooth, plausible continuation rather than verifying whether a specific memory actually exists.'
        },
        {
          prompt: 'What is "grounding," and how does it make an AI answer more trustworthy?',
          options: [
            'Limiting the model to 50-word replies so it has less room to make mistakes',
            'Anchoring the model’s answer to uploaded primary documents, pasted passages, or live search results with clickable sources so it guesses less',
            'Lowering the creativity dial so the model answers strictly from its original training memory',
            'Asking the same ungrounded question three times and picking the most confident wording'
          ],
          correctIndex: 1,
          explanation: 'Grounding gives the model real evidence to work from—your files or live cited pages—dramatically lowering bare-memory guessing.'
        },
        {
          prompt: 'Which task sits squarely in the high-reliability "AI Shines Here" zone?',
          options: [
            'Adding 50 decimal invoices in a plain chat without a spreadsheet or code tool',
            'Listing exact page numbers from a book you did not upload while offline',
            'Converting your pasted meeting transcript into a crisp summary with owners and next steps',
            'Guessing today’s local tax filing deadline without live search'
          ],
          correctIndex: 2,
          explanation: 'When all source details are pasted directly into the prompt, restructuring, summarizing, and extracting action items is one of AI’s strongest and safest capabilities.'
        },
        {
          prompt: 'You have 47 expense lines in an email and need an exact quarterly total for a client invoice. What is the smartest way to use AI here?',
          options: [
            'Trust the plain chat reply as long as the numbers line up neatly in a markdown table',
            'Use a spreadsheet directly—or have AI format the rows and write the exact SUM formula or script so real math computes the total',
            'Ask the model to "double-check its math very carefully" in plain text without tools',
            'Round every number up to the nearest hundred before asking'
          ],
          correctIndex: 1,
          explanation: 'Next-token prediction can silently slip on long multi-digit sums; let spreadsheets or executed formulas handle exact arithmetic.'
        },
        {
          prompt: 'You enable live web search grounding and the AI gives three industry statistics for an upcoming client proposal. Applying the Stakes Test, what should you do next?',
          options: [
            'Paste them straight into the deck because live search eliminates every possible error',
            'Click through the cited links to verify the numbers on the original pages before putting your name on the proposal',
            'Delete the citations so the slide looks cleaner',
            'Ask a second offline chatbot if the statistics sound reasonable'
          ],
          correctIndex: 1,
          explanation: 'Grounding helps tremendously, but search snippets can still be misread or outdated—whenever stakes are real, verify the primary source directly.'
        }
      ]
    }
  },

  {
    id: 11,
    sectionId: 'basics',
    optional: false,
    title: 'Free vs. paid: what you actually need in 2026',
    hook: 'Subscription creep is the quietest beginner tax in AI. Here is what free plans already cover in 2026—and the exact signal that justifies paying for one tool.',
    readTimeMinutes: 5,
    edition: '2026 Edition',
    glossaryTerms: ['rate-limit', 'reasoning-model', 'context'],
    blocks: [
      {
        type: 'prose',
        heading: 'Stop paying $80 a month to feel productive',
        html: `
          <p>Every time a new AI model launches, social feeds make it sound like you need four separate $20/month subscriptions just to keep up. For almost everyone learning or working day to day, that is pure subscription creep. You end up juggling four half-used dashboards and mastering none of them.</p>
          <p>In 2026, free tiers from the major assistants already cover roughly <strong>80% of everyday use</strong>: strong writing, summarizing, brainstorming, multimodal image/PDF uploads, web search, and light coding. The main constraint on free plans is not intelligence—it is your <strong>rate limit</strong>: a cap on how many top-tier messages, large file uploads, or reasoning-model replies you can send inside a few-hour window.</p>
          <p>Pairing <strong>two free accounts</strong> (the setup from Lesson 4) glides right past occasional limits while you learn. Upgrade only when real work proves it: the day free rate limits, large context sessions, or reusable workspace features actively interrupt your workflow <strong>three days in a row</strong>. And when that day arrives, buy <strong>ONE</strong> paid flagship plan (~$20/month) for your primary daily tool—and keep your backup on its free tier.</p>
        `
      },
      {
        type: 'comparisonTable',
        caption: 'Free stack vs. Single Paid Pro vs. Stacked Subscriptions (2026)',
        headers: ['Setup', 'Monthly Cost', 'What You Actually Get', 'Who It Fits Best'],
        rows: [
          [
            '2 Free Core Accounts (Recommended Start)',
            '$0',
            'Access to strong modern models, web search, light uploads, and a backup when one hits a rate limit.',
            'Beginners, students, and anyone using AI a few times a week or completing this guide.'
          ],
          [
            '1 Paid Pro Plan + 1 Free Backup',
            '~$20 / month',
            'Much higher rate limits, steady access to top reasoning models, larger file/context sessions, and saved Projects/workspaces.',
            'Daily work users, freelancers, and active builders who hit free limits several times a week.'
          ],
          [
            '3–4 Stacked Paid Plans',
            '$60–$100+ / month',
            'Overlapping features you rarely max out—plus higher tab-switching friction.',
            'Specialist power users or teams billing client work directly to specific platforms (rarely needed early on).'
          ]
        ]
      },
      {
        type: 'tryItPicker',
        title: 'Should you stay free or upgrade to one Pro plan right now?',
        instruction: 'Answer all five honest check-ins to get a clear, zero-hype recommendation for your current stage.',
        questions: [
          {
            prompt: 'How often do you use AI for real work, study, or building right now?',
            options: [
              { label: 'A few times a week or still building the habit', tag: 'free' },
              { label: 'Every workday across multiple sessions', tag: 'pro' }
            ]
          },
          {
            prompt: 'How often do free rate limits interrupt you in the middle of a task?',
            options: [
              { label: 'Rarely—switching to my backup free tool covers it cleanly', tag: 'free' },
              { label: 'Several days a week—waiting for resets genuinely slows me down', tag: 'pro' }
            ]
          },
          {
            prompt: 'How heavy are the files, notes, or builds you work on?',
            options: [
              { label: 'Short drafts, quick research, and single-page notes', tag: 'free' },
              { label: 'Long PDFs, messy spreadsheets, or multi-file app builds', tag: 'pro' }
            ]
          },
          {
            prompt: 'Do you regularly rely on deep reasoning mode or saved reusable Projects?',
            options: [
              { label: 'Not yet—standard chats handle what I need right now', tag: 'free' },
              { label: 'Yes—I run recurring weekly workflows or tough analysis', tag: 'pro' }
            ]
          },
          {
            prompt: 'Would saving 2+ hours every week comfortably justify ~$20/month in your budget?',
            options: [
              { label: 'I prefer keeping my setup at $0 while I master the fundamentals', tag: 'free' },
              { label: 'Yes—one reliable paid tool would pay for itself quickly', tag: 'pro' }
            ]
          }
        ],
        outcomes: {
          free: {
            title: 'Stay on the $0 Two-Tool Free Stack',
            body: 'Keep your card in your wallet for now. Pairing two free accounts handles everything in this guide—including shipping your live digital tool in Section V. Revisit upgrading only if free rate limits interrupt real work three days in a row.'
          },
          pro: {
            title: 'One Paid Pro Plan (~$20/mo) + One Free Backup',
            body: 'You are getting real daily leverage where higher rate limits, sustained reasoning-model access, and reusable Projects will quickly pay back ~$20/month in saved time. Finish Section II to pick your ONE primary assistant, upgrade only that one, and keep your second tool free.'
          }
        }
      },
      {
        type: 'beforeAfter',
        label: 'Subscription panic vs. calm budget discipline',
        before: 'Week 1 beginner signs up for ChatGPT Plus, Claude Pro, Gemini Advanced, and an image tool ($80+/month), feels guilty trying to justify all four, hops tabs constantly, and builds zero lasting workflows.',
        after: 'Calm builder runs two free accounts through Sections I–II, learns which single assistant fits their daily work best, and upgrades only that ONE tool once free rate limits genuinely slow them down—keeping the backup free.',
        takeaway: 'Paying earlier does not make you sharper. Real friction tells you when—and which single tool—is actually worth paying for.'
      },
      {
        type: 'johnsNote',
        title: "Dr. John's Note",
        body: 'You can finish every lesson in this guide and publish a live digital tool on the internet without spending a single dollar on AI subscriptions. Save your money until free limits genuinely annoy you during real work—then pay for one tool you open every morning and ignore the rest.'
      }
    ],
    quiz: {
      passScore: 2,
      questions: [
        {
          prompt: 'What is a "rate limit" on an AI platform, and why does pairing two free accounts work so well while you are starting out?',
          options: [
            'A restriction blocking all PDF uploads on free plans; two accounts unlock developer settings',
            'A cap on how many messages, uploads, or top-tier model replies you can send within a time window; a free backup account lets you keep working smoothly at $0',
            'A fee charged per word typed; two accounts cut the monthly bill in half',
            'A permanent limit restricting free accounts to one chat thread per month'
          ],
          correctIndex: 1,
          explanation: 'Rate limits cap usage per time window on free (and even paid) tiers; having one backup free account keeps you moving smoothly without paying prematurely.'
        },
        {
          prompt: 'According to this lesson, what is the clearest real-world signal that it is time to pay for a ~$20/month Pro plan?',
          options: [
            'A viral social media thread announces a brand-new model release',
            'You want to start Section II of this guide',
            'Free rate limits, large file needs, or reasoning-model caps actively interrupt your real work three days in a row',
            'You want to guarantee zero hallucinations on every future answer'
          ],
          correctIndex: 2,
          explanation: 'Let genuine recurring workflow friction—not hype or FOMO—trigger your upgrade decision.'
        },
        {
          prompt: 'Once your daily AI work truly justifies paying, which subscription strategy does this lesson recommend?',
          options: [
            'Pay for three or four flagship plans at once so you never miss any feature',
            'Upgrade ONE primary assistant you actually use every morning and keep a second assistant on its free tier as a backup',
            'Rotate a new paid subscription every four days',
            'Avoid paid plans forever even if free limits block hours of client work every week'
          ],
          correctIndex: 1,
          explanation: 'One paid primary tool plus one free backup gives you depth, steady limits, and reusable workspaces without $80+/month subscription creep.'
        }
      ]
    }
  }
];
