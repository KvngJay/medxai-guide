/**
 * The MedXAI Guide — Section VI: Proof of Work & Community (Lessons 42–44)
 * 100% General AI Core · Calm Precision voice · Non-repetitive composable blocks
 * Strict Lesson <-> Quiz alignment enforced.
 */

export const SECTION_06_LESSONS = [
  {
    id: 42,
    sectionId: 'community',
    optional: false,
    title: 'Turning what you built into a mini case study',
    hook: 'Claims on a resume are easy to ignore. A tight 4-part mini case study with a live working link proves you actually ship.',
    readTimeMinutes: 6,
    glossaryTerms: ['case-study', 'user-testing', 'prototype'],
    blocks: [
      {
        type: 'prose',
        heading: 'Why proof of work beats claiming "AI skills"',
        html: `
          <p>Scroll through LinkedIn or a stack of resumes and almost everyone now writes the same vague line: <em>"Proficient in AI tools."</em> Hiring managers, freelance clients, and team leads skim right past it because anyone can type those four words in five seconds.</p>
          <p>What stops someone mid-scroll is <strong>proof of work</strong>—specifically a crisp <strong>mini case study</strong> paired with a working URL they can tap on their phone right now. You do not need a ten-page report or dramatic marketing copy. Four short parts do all the heavy lifting: <strong>The Problem</strong>, <strong>What I Built</strong>, <strong>What Changed After Testing</strong>, and the <strong>Live Link</strong>.</p>
          <p>Pay special attention to part three: <strong>What Changed After Testing</strong>. Almost anyone can screenshot a rough first prototype and post it online. Naming one or two concrete friction points you caught during user testing—and showing the exact adjustment you shipped in v2—quietly proves you build for real people, not just for applause.</p>
        `
      },
      {
        type: 'promptFormula',
        title: 'The 4-Part Mini Case Study Formula',
        parts: [
          {
            tag: 'Part 1',
            label: 'The Problem (1–2 sentences)',
            example: 'Our small design studio spent 40 minutes every week answering the same pricing questions over DM, and prospects still dropped off before booking a call.'
          },
          {
            tag: 'Part 2',
            label: 'What I Built (clear input → output)',
            example: 'A phone-first single-page Quote Estimator built from a 1-page spec. Visitors choose project scope, timeline, and add-ons and see an instant transparent range.'
          },
          {
            tag: 'Part 3',
            label: 'What Changed After Testing (v1 → v2)',
            example: 'Three prospective clients tried v1 on their phones. Two missed the reset button and wondered if revisions were included—so v2 added a plain summary card and larger tap targets.'
          },
          {
            tag: 'Part 4',
            label: 'Live Link (+ 1 honest visual)',
            example: 'Hosted free on GitHub Pages at a public URL, paired with one crisp mobile screenshot or a quiet 20-second screen recording so anyone can see it working before clicking.'
          }
        ]
      },
      {
        type: 'beforeAfter',
        label: 'Empty self-promotion vs. Calm Precision mini case study',
        before: 'Vague post: "Excited to announce I am officially an AI builder! I built an amazing app in just minutes. AI is changing everything—DM me if you want to work together!" (Zero context, zero friction solved, no link to test.)',
        after: 'Mini case study: "Problem: Freelance clients kept waiting days for rough estimates before our intro call. Built: A phone-friendly Quote Estimator hosted free on GitHub Pages. After 3 real people tested v1, I cut two confusing sliders and added a copyable breakdown. Try v2 live here: [URL]."',
        takeaway: 'Specific friction, honest v1-to-v2 refinement, and a clickable live link build more credibility in four sentences than a full page of hype.'
      },
      {
        type: 'tryItBuilder',
        title: 'Build your LinkedIn or portfolio mini case study',
        instruction: 'Fill in the five fields using the digital tool you shipped in Section V (or your next planned build). Your clean 4-part case study updates live below—copy it straight to LinkedIn, your portfolio, or MedXAI Builders.',
        fields: [
          {
            key: 'toolName',
            label: 'Tool name',
            placeholder: 'e.g., Freelance Quote Estimator',
            defaultValue: 'Client Quote Estimator'
          },
          {
            key: 'problem',
            label: '1. The Problem (who struggled and what it cost them)',
            placeholder: 'e.g., Prospects kept waiting 2 days for basic price ranges and dropped off',
            defaultValue: 'Prospective clients kept messaging for rough price ranges, costing 30+ minutes a week in repetitive back-and-forth'
          },
          {
            key: 'built',
            label: '2. What I Built (core inputs → clear output)',
            placeholder: 'e.g., A phone-first web app where visitors pick scope and get an instant breakdown',
            defaultValue: 'A lightweight, phone-first web app where visitors pick project scope and timeline to see an instant transparent estimate'
          },
          {
            key: 'changed',
            label: '3. What Changed After Testing (v1 → v2)',
            placeholder: 'e.g., Three testers tripped on unclear labels, so v2 simplified options and enlarged buttons',
            defaultValue: 'After 3 real people tested v1 on their phones, two hesitated on vague labels—so v2 tightened the wording and added a copyable summary'
          },
          {
            key: 'liveLink',
            label: '4. Live Link (GitHub Pages or public URL)',
            placeholder: 'https://yourusername.github.io/your-tool/',
            defaultValue: 'https://yourusername.github.io/quote-estimator/'
          }
        ],
        template: `Built & shipped: {{toolName}}

1. The Problem
{{problem}}.

2. What I Built
{{built}}.

3. What Changed After Testing (v1 -> v2)
{{changed}}.

4. Try It Live
{{liveLink}}

Always open to honest feedback on what would make v3 even clearer.`
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Pair your link with one crisp visual',
        body: 'People reading on a phone rarely tap a bare URL first. Attach one clean mobile screenshot—or a quiet 20-second screen recording of the tool actually running—right beside your 4-part mini case study so readers see the value before they even click.'
      }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: 'A colleague finishes building a useful tracker and posts on LinkedIn: "Thrilled to share I am now an AI builder and just made an awesome app! DM me to connect!" What is the biggest reason readers scroll past it?',
          options: [
            'The post is too short to appear on mobile screens',
            'It makes broad claims without proof of work—no concrete problem, no v1-to-v2 refinement, and no live link anyone can test',
            'Mini case studies must include the entire raw code pasted inside the post',
            'You should wait until a tool has 1,000 paid users before mentioning it publicly'
          ],
          correctIndex: 1,
          explanation: 'Specific proof of work—a clear problem, what you built, what changed after testing, and a live URL—earns far more trust than broad self-promotion.'
        },
        {
          prompt: 'You drafted a mini case study with "The Problem," "What I Built," and "Live Link," but left out the feedback you got from three testers. Which part of the 4-part formula is missing, and how should you fill it?',
          options: [
            '"What Changed After Testing"—add one or two concrete lines naming where testers hesitated and the exact fix you shipped in v2',
            '"AI Model Specs"—list the exact token limit and parameter count of every model used',
            '"Future Pricing Tiers"—publish three paid plans before anyone tests v1',
            'Nothing is missing because user-testing adjustments should always stay hidden'
          ],
          correctIndex: 0,
          explanation: 'Documenting real v1-to-v2 changes from user testing completes the 4-part formula and shows disciplined iteration.'
        },
        {
          prompt: 'Your 4-part mini case study is sharp and includes your public GitHub Pages link, yet mobile readers rarely tap through to try it. What quick upgrade from this lesson fixes that?',
          options: [
            'Triple the length of the post with general commentary about the future of AI',
            'Remove the live link and ask interested readers to send you an email instead',
            'Attach one crisp mobile screenshot or a short 20-second screen recording showing the tool running',
            'Delete "The Problem" section so the link appears on the very first line'
          ],
          correctIndex: 2,
          explanation: 'Pairing your mini case study with one clean screenshot or 20-second clip lets mobile readers see the working tool immediately before tapping the URL.'
        },
        {
          prompt: 'Why does the "What Changed After Testing" section act as such a strong credibility signal in a mini case study?',
          options: [
            'It proves you wrote every line of code manually without any AI assistance',
            'It replaces the need to host a live working link online',
            'It guarantees your v2 design will never need another update',
            'It shows real people actually used your v1 prototype and you fixed genuine friction instead of just posting an untested first draft'
          ],
          correctIndex: 3,
          explanation: 'Anyone can screenshot an untested first prompt; sharing real user-testing feedback and the concrete v2 fix proves you ship tools that work for actual humans.'
        }
      ]
    }
  },

  {
    id: 43,
    sectionId: 'community',
    optional: false,
    title: 'Staying current without AI fatigue',
    hook: 'Every Tuesday someone declares yesterday’s tools obsolete. Here is a calm 30-minute weekly filter that keeps you sharp without burning out.',
    readTimeMinutes: 5,
    edition: '2026 Edition',
    glossaryTerms: ['benchmark', 'grounding', 'workflow'],
    blocks: [
      {
        type: 'prose',
        heading: 'Separate durable fundamentals from weekly churn',
        html: `
          <p>The fastest way to burn out with AI is treating social media feeds like a daily syllabus. Refreshing feeds every morning leaves you with forty unread bookmarks, a nagging sense that you are already behind, and less actual work shipped than last month.</p>
          <p>Staying calm starts with noticing a simple divide. <strong>Surface churn</strong> moves fast and ages quickly: new button layouts, dramatic launch trailers, viral thread summaries, and weekly leaderboard wars. <strong>Durable fundamentals</strong> age slowly: writing a clear spec, supplying strong context, grounding claims in primary sources, and refining outputs calmly. Those fundamentals carry over cleanly no matter which model leads six months from now.</p>
          <p>Instead of chasing daily alerts, run a <strong>30-minute weekly curation routine</strong> backed by two guardrails: a <strong>primary-source check</strong> (verify loud claims against official release notes or hands-on testing rather than recycled screenshots) and a <strong>1–2 week wait-and-see buffer</strong> on noisy launches unless a release directly fixes a real workflow bottleneck you already have.</p>
        `
      },
      {
        type: 'mythBuster',
        title: 'Three fatigue traps to drop immediately',
        items: [
          {
            myth: 'If I do not test every new AI launch on day one, I am falling behind.',
            reality: 'Day-one launches are full of waitlists, broken edge cases, and overheated clips. Waiting 1 to 2 weeks lets real reliability surface while you keep shipping actual work.'
          },
          {
            myth: 'A viral benchmark chart proves I need to switch my primary assistant tonight.',
            reality: 'A benchmark measures standardized lab exams, not your real writing, spreadsheets, or builds. One 5-minute side-by-side test on your own workflow beats ten leaderboard screenshots.'
          },
          {
            myth: 'Scrolling AI commentary for 45 minutes a day keeps me informed.',
            reality: 'Social algorithms reward panic and exaggeration, not signal. One deliberate 30-minute check of primary sources each week keeps you better informed in a fraction of the time.'
          }
        ]
      },
      {
        type: 'stepperTabs',
        title: 'Your 30-Minute Weekly Curation Routine',
        steps: [
          {
            label: '10 min · Scan',
            title: 'Check primary sources, skip panic feeds',
            body: 'Once a week—say Friday afternoon or Sunday evening—skim official release notes or changelogs for the 1–2 core tools you actually rely on, plus at most one calm curated summary. Skip countdown threads and "50 tools you must try" lists.',
            example: 'Primary-source check: Did the team actually ship this in their official changelog, or is it a single unverified clip?'
          },
          {
            label: '15 min · Test',
            title: 'Test at most ONE feature on a real task you already do',
            body: 'Pick one update that genuinely connects to your current work and run it side-by-side against your existing setup using a real input from your own week—an actual document, spreadsheet, or app bug.',
            example: 'Real-world grounding: Same input, same task, real output—never synthetic trick riddles.'
          },
          {
            label: '5 min · Decide',
            title: 'Adopt cleanly or close the tab without guilt',
            body: 'Update your workflow only if the new option clearly improves accuracy, speed, or clarity on your own work. If not, close the tab guilt-free—you are finished with AI news until next week.',
            example: 'Keep your stack lean: Adding a new tool should usually retire an older one.'
          }
        ]
      },
      {
        type: 'comparisonTable',
        caption: 'Primary-source filter vs. social media panic',
        headers: ['Habit', 'Social Media Panic', 'Primary-Source Filter'],
        rows: [
          [
            'Where you hear it',
            'Viral thread declaring "Everything just changed overnight"',
            'Official release blog, changelog, or a working peer demo in MedXAI Builders'
          ],
          [
            'How you verify it',
            'Bookmark 12 loud posts without opening a single one again',
            'Check official docs or run a 5-minute test on one real task from your week'
          ],
          [
            'When you switch tools',
            'Every Friday whenever a new benchmark screenshot trends',
            'Only when a candidate clearly beats your current workflow on real outputs'
          ],
          [
            'How you feel afterward',
            'Scattered, anxious, and behind on real deliverables',
            'Calm, current, and focused on shipping'
          ]
        ]
      },
      {
        type: 'tryItDrill',
        title: 'Signal, Wait-and-See, or Ignore the Noise?',
        instruction: 'Practice your weekly filter on five realistic moments that show up in every AI user’s feed. Pick the calmest response for each.',
        choices: ['Test in my 30-min block (Signal)', 'Wait 1–2 weeks (Wait-and-See)', 'Scroll past (Ignore Noise)'],
        items: [
          {
            scenario: 'Your primary assistant publishes an official changelog note adding direct spreadsheet analysis to the free tier you already use every week.',
            correctIndex: 0,
            feedback: 'Clear signal. It comes straight from a primary source and directly improves a workflow you already run.'
          },
          {
            scenario: 'A viral post with 40,000 likes shares a dramatic 10-second clip claiming "Every desk job ends by Friday" and links to a paid prompt pack.',
            correctIndex: 2,
            feedback: 'Pure engagement bait. Zero primary source and zero practical upgrade—scroll past and protect your focus.'
          },
          {
            scenario: 'A brand-new startup announces an open-weight model with huge hype, a closed waitlist, and conflicting early reports on reliability.',
            correctIndex: 1,
            feedback: 'Textbook Wait-and-See. Give it 1 to 2 weeks for real documentation and steady user feedback before investing your time.'
          },
          {
            scenario: 'A fellow builder in MedXAI Builders posts a live GitHub Pages demo plus a 3-step breakdown solving a mobile layout issue you hit yesterday.',
            correctIndex: 0,
            feedback: 'High-value signal. Verified proof of work tied directly to a real bottleneck on your plate.'
          },
          {
            scenario: 'Someone posts a crowded screenshot comparing 18 models on an obscure academic math benchmark unrelated to anything you work on.',
            correctIndex: 2,
            feedback: 'Ignore the noise. Benchmark charts detached from your actual workflows create distraction, not better results.'
          }
        ]
      }
    ],
    quiz: {
      passScore: 3,
      questions: [
        {
          prompt: 'A trending post shares a benchmark chart showing a newly released chatbot scoring 4% higher than your current assistant, urging everyone to switch today. Applying this lesson’s filter, what is the smartest move?',
          options: [
            'Keep your current setup until your weekly 30-minute block—and only switch if the new model clearly beats it on a real task from your own workflow',
            'Migrate all your saved projects and workflows immediately before the day ends',
            'Bookmark ten more comparison threads and stop using AI until every benchmark hits 100%',
            'Pay for both accounts plus three extra apps just to be safe'
          ],
          correctIndex: 0,
          explanation: 'Benchmarks reflect standardized lab tests, not your everyday work; test any serious candidate side-by-side on one real workflow task inside your weekly curation block before switching.'
        },
        {
          prompt: 'A loud new AI app launches today behind a waitlist with dramatic 10-second social clips, though it does not solve any bottleneck you currently face. What does this lesson recommend?',
          options: [
            'Spend your evening hunting for an invite code so you do not fall behind on day one',
            'Apply the 1–2 week wait-and-see buffer so primary docs and real user feedback settle—and skip it completely if it does not improve an actual workflow',
            'Delete your current working prompts to clear room for the launch',
            'Repost the launch clip right away so colleagues see you are following the news'
          ],
          correctIndex: 1,
          explanation: 'Waiting 1 to 2 weeks filters out fragile day-one hype while keeping your energy focused on tools that genuinely improve your real work.'
        },
        {
          prompt: 'How is the 30-minute weekly curation routine in this lesson structured so you stay current without losing hours to feeds?',
          options: [
            '30 minutes scrolling trending AI hashtags every morning before breakfast',
            '20 minutes reading rumor threads and 10 minutes signing up for every new free trial',
            '10 minutes scanning primary sources, 15 minutes testing at most one feature on a real task, and 5 minutes deciding whether to adopt or close the tab',
            '30 minutes memorizing model leaderboard scores once a week'
          ],
          correctIndex: 2,
          explanation: 'The 10 / 15 / 5 weekly rhythm replaces anxious daily scrolling with primary-source scanning, one grounded workflow test, and a clean keep-or-drop decision.'
        },
        {
          prompt: 'Why do skills like writing a clear spec, grounding claims in primary sources, and calm iteration stay valuable even when AI apps change every quarter?',
          options: [
            'Because AI platforms are forbidden from changing their user interfaces',
            'Because benchmark scores never change once a model launches',
            'Because those skills only apply to offline text editors',
            'Because they are durable fundamentals that transfer across tools, whereas weekly app interfaces and viral tricks are surface churn'
          ],
          correctIndex: 3,
          explanation: 'Surface interfaces evolve constantly, while clear thinking, grounding, and calm iteration transfer cleanly to whatever tool leads next.'
        }
      ]
    }
  },

  {
    id: 44,
    sectionId: 'community',
    optional: false,
    title: 'Personal notes & growing with MedXAI Builders',
    hook: 'You did not just read about AI—you built with it. Here is a candid closing note from Dr. John Afam, what happens next for your certificate, and where we grow from here.',
    readTimeMinutes: 5,
    glossaryTerms: ['workflow', 'vibe-coding', 'case-study'],
    blocks: [
      {
        type: 'johnsNote',
        title: 'A Personal Note from Dr. John Afam',
        body: 'If you are reading Lesson 44, pause for ten seconds and recognize how rare this is. Most people collect AI links, watch ten loud videos, feel slightly overwhelmed, and never cross the line from watching to building. You showed up lesson by lesson—through how models actually work, through calm prompting and verification, all the way to writing a 1-page spec, shipping a live digital tool, and putting it in front of real people. Confidence never arrives before your first build; it arrives right after you ship something small that genuinely works. Thank you for trusting this guide with your time.'
      },
      {
        type: 'prose',
        heading: 'How to keep your momentum after Lesson 44',
        html: `
          <p>Finishing a curriculum feels great, yet the real compounding starts in the month after you close Lesson 44. Three quiet habits separate people who keep sharpening their craft from people who drift back to casual one-line chatting:</p>
          <p><strong>1. Ship one small useful thing each month.</strong> Do not wait for a grand startup idea. Spot one small recurring friction in your own week—a messy intake step, a repetitive summary workflow, a resource directory—write a 1-page spec, use vibe coding to get v1 live, and refine v2 after real feedback. Twelve tiny working builds in a year change how you see problems permanently.</p>
          <p><strong>2. Grow inside MedXAI Builders, not in isolation.</strong> Your sidebar links straight to the <strong>MedXAI Builders</strong> WhatsApp Group. Drop your Lesson 42 mini case study and live link there, give honest v1 testing feedback to a peer, and bring real troubleshooting questions when a build stalls. Calm builders make each other sharper.</p>
          <p><strong>3. Optional next horizon (strictly post-core).</strong> Everything you completed across these 40 required core lessons stands on its own as a 100% general AI literacy and building foundation. If you happen to work in healthcare—or are curious how these exact foundations apply in a specialized regulated field later—you will also find a separate post-core <strong>AI in Healthcare</strong> flagship track with an <strong>"I Want Early Access"</strong> waitlist button in your dashboard once core is complete.</p>
        `
      },
      {
        type: 'scenarioWalkthrough',
        title: 'What happens next: your 3-step graduation path',
        steps: [
          {
            step: '1. Final Scenario Check',
            action: 'Pass the short Quick Check below to hit 40/40 required core lessons, then open your Profile / Graduation view to complete the applied Final Scenario Check',
            result: 'Verifies practical judgment across prompting, verification, and building—and awards bonus XP on the Hall of Fame'
          },
          {
            step: '2. Quick Graduate Review',
            action: 'Submit the short 4-field review (at least 2 complete sentences on what changed for you, plus 3 optional prompts including how we can improve this guide)',
            result: 'Helps sharpen the guide for the next wave of learners and immediately unlocks your credential'
          },
          {
            step: '3. Claim Your Certificate',
            action: 'Download your classic white-and-gold Practical AI and Building Fundamentals certificate PNG, add it to LinkedIn in one click, and share your milestone and live tool in MedXAI Builders',
            result: 'Verified credential paired with real proof of work anyone can test'
          }
        ]
      },
      {
        type: 'interactiveChecklist',
        trackerId: 'graduation-launch-l44',
        title: 'Your Graduation & Community Launch Checklist',
        groups: [
          {
            label: 'Today · Graduation Steps',
            items: [
              { id: 'g44-1', text: 'Complete the Final Scenario Check in my Profile / Graduation view' },
              { id: 'g44-2', text: 'Submit my quick graduate review (at least 2 complete sentences + improvement note)' },
              { id: 'g44-3', text: 'Download my Practical AI and Building Fundamentals certificate and add it to LinkedIn' }
            ]
          },
          {
            label: 'This Week · Growing with MedXAI Builders',
            items: [
              { id: 'g44-4', text: 'Post my 4-part mini case study and live link in the MedXAI Builders WhatsApp Group' },
              { id: 'g44-5', text: 'Test a fellow builder’s live v1 tool and share 2 lines of honest, helpful feedback' },
              { id: 'g44-6', text: 'Optional: Tap "I Want Early Access" if I want notified when the separate AI in Healthcare track opens' }
            ]
          }
        ]
      },
      {
        type: 'callout',
        variant: 'remember',
        title: 'Keep calm precision with you',
        body: 'The certificate marks the end of the structured core—not the end of building. Pick one real friction next month, write a plain-English 1-page spec, ship v1, listen to three real people, and share what you learned with MedXAI Builders.'
      }
    ],
    quiz: {
      passScore: 2,
      questions: [
        {
          prompt: 'How does the upcoming AI in Healthcare flagship track relate to the 40-lesson core curriculum you just completed?',
          options: [
            'It is a separate post-core track with an optional "I Want Early Access" waitlist—never required to graduate or earn the Practical AI and Building Fundamentals certificate',
            'It must be completed before your core certificate becomes valid',
            'It replaces Section V (Build & Ship With AI) for everyday learners',
            'It automatically enrolls every graduate without offering a choice'
          ],
          correctIndex: 0,
          explanation: 'The 40 required core lessons form a complete general AI foundation on their own; AI in Healthcare lives strictly as an optional separate post-core track via the Early Access waitlist.'
        },
        {
          prompt: 'Once you pass Lesson 44 and reach 40/40 required core lessons, what is the exact sequence to unlock your Practical AI and Building Fundamentals certificate?',
          options: [
            'Wait 30 days for manual review without taking any further action',
            'Pass the Final Scenario Check, then submit the brief 4-field graduate review (including at least 2 complete sentences on what shifted for you)',
            'Complete all four optional Section III lessons and pass an oral interview',
            'Invite ten new members to the WhatsApp group first'
          ],
          correctIndex: 1,
          explanation: 'Reaching 40/40 required core lessons unlocks the Final Scenario Check, followed by the short graduate review (at least 2 sentences), which unlocks your certificate immediately.'
        },
        {
          prompt: 'What is the highest-value way to stay active in the MedXAI Builders WhatsApp Group after graduating?',
          options: [
            'Forward unverified AI panic headlines every morning without testing them',
            'Stay completely silent until you have built a large venture-backed company',
            'Share your mini case study and live link, give honest v1 testing feedback to fellow builders, and bring specific questions when a build hits friction',
            'Ask other members to write your graduate review for you'
          ],
          correctIndex: 2,
          explanation: 'Sharing live proof of work, offering honest peer feedback on v1 tools, and troubleshooting calmly together keeps your building skills compounding.'
        }
      ]
    }
  }
];
