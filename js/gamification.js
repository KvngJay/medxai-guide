/**
 * The MedXAI Guide — Phase 3 Graduation, Review Validation & White-and-Gold Certificate
 * - Final Scenario Check (5-question applied capstone; unlocks at 40/40 required core)
 * - Compulsory review validator (minimum 2 real sentences for the required reflection)
 * - Deterministic Credential ID (PAIB-YYYY-XXXXXX)
 * - LinkedIn "Add to Profile" pre-filled URL for "Practical AI and Building Fundamentals"
 * - Classic Ivory White & Burnished Gold landscape Certificate rendered on HTML5 Canvas
 */

import { CERT_CONFIG } from './config.js';

export const FINAL_SCENARIO_CHECK = {
  title: 'Final Scenario Check',
  subtitle: 'Five applied judgment scenarios covering how AI works, everyday workflows, and building & shipping real digital tools.',
  passScore: 4,
  bonusXp: 200,
  questions: [
    {
      prompt: 'An AI assistant writes a crisp summary citing three 2025 industry statistics with exact percentages and report titles. Before pasting them into a client deck, what is the calm-precision move?',
      options: [
        'Use them immediately because exact percentages mean the model retrieved verified numbers',
        'Verify each source and number directly—LLMs predict plausible text and can hallucinate confident-sounding citations',
        'Ask the same chat "Are you 100% sure?" and trust it if it replies yes',
        'Remove the numbers and replace them with guesses of your own'
      ],
      correctIndex: 1,
      explanation: 'LLMs can generate fluent, confident citations that do not exist. Always verify numbers, quotes, and sources against primary material before publishing.'
    },
    {
      prompt: 'Your team repeats a weekly task: turning raw notes into structured social updates in the same house voice. Which solution level fits best without over-engineering?',
      options: [
        'Re-explain your tone from scratch in a blank chat every Monday',
        'Build a custom native iOS mobile app from scratch',
        'Package your context, voice rules, and output format into a reusable Project / prompt workflow (or lightweight internal tool if multiple people use it)',
        'Switch to a different AI platform every week for variety'
      ],
      correctIndex: 2,
      explanation: 'Match solution weight to repetition: saved workflows or lightweight shared web tools eliminate repetitive setup without unnecessary complexity.'
    },
    {
      prompt: 'You want to use vibe coding to build a phone-friendly interactive quote calculator for prospective clients. What step before generating code prevents the most messy rewrites?',
      options: [
        'Writing a concise 1-page plain-English spec defining the user, inputs, calculation rules, and mobile layout',
        'Asking the AI to "build a full enterprise SaaS platform with 20 features" in one message',
        'Memorizing 500 lines of JavaScript syntax before opening an AI editor',
        'Skipping mobile layout checks until after launching publicly'
      ],
      correctIndex: 0,
      explanation: 'A clear 1-page spec anchors users, inputs, outputs, and boundaries so the first working prototype lands close to what you actually need.'
    },
    {
      prompt: 'While building your tool, clicking the Submit button does nothing and a red error appears in the browser console. What is the fastest way to debug cleanly with AI?',
      options: [
        'Delete the entire project and regenerate it from scratch',
        'Reply with only "it is broken, fix it"',
        'Share the exact error message, what you clicked, and the relevant file/function—and ask for a targeted fix without altering working features',
        'Ignore console errors as long as the hero banner still looks nice'
      ],
      correctIndex: 2,
      explanation: 'Concrete evidence (exact console error + reproduction step + narrow scope) lets an AI assistant diagnose root cause cleanly without breaking working parts.'
    },
    {
      prompt: 'Your v1 digital app is live on GitHub Pages and works on your laptop. What is the highest-leverage next step before publishing your mini case study?',
      options: [
        'Spend three more months adding hidden features nobody asked for',
        'Test it on a smartphone and watch 3 real people click through it so you can fix real friction for v2',
        'Take it offline until you have 10,000 followers',
        'Hide the live URL and only share screenshots'
      ],
      correctIndex: 1,
      explanation: 'Real-device mobile checks plus observing 3 real users exposes immediate friction and turns a rough prototype into credible proof of work.'
    }
  ]
};

/**
 * Counts meaningful sentences (separated by ., !, ?, or line breaks, with >= 3 words each)
 * to enforce the 2-sentence minimum on the required review prompt.
 */
export function countMeaningfulSentences(text = '') {
  const cleaned = String(text || '').trim();
  if (!cleaned) return 0;
  const segments = cleaned
    .split(/(?:[.!?]+|\n+)/)
    .map((s) => s.trim())
    .filter((s) => {
      const words = s.split(/\s+/).filter((w) => /[a-zA-Z0-9]/.test(w));
      return words.length >= 3;
    });
  return segments.length;
}

/**
 * Generates a deterministic Credential ID from the learner's UID (e.g. PAIB-2026-4F9A2C).
 */
export function generateCertId(uid = 'guest') {
  let hash = 2166136261;
  const str = String(uid || 'paib-guest');
  for (let i = 0; i < str.length; i += 1) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const hex = (hash >>> 0).toString(16).toUpperCase().padStart(6, '0').slice(0, 6);
  const year = new Date().getFullYear();
  return `PAIB-${year}-${hex}`;
}

/**
 * Builds LinkedIn's standard "Add to Profile" pre-filled certification URL
 * for "Practical AI and Building Fundamentals".
 */
export function buildLinkedInCertUrl({ certId, issueDate = new Date() }) {
  const year = String(issueDate.getFullYear());
  const month = String(issueDate.getMonth() + 1);
  const verifyUrl = `${CERT_CONFIG.verifyBaseUrl}?cert=${encodeURIComponent(certId)}`;

  const params = new URLSearchParams({
    startTask: 'CERTIFICATION_NAME',
    name: CERT_CONFIG.name,
    organizationName: CERT_CONFIG.organizationName,
    issueYear: year,
    issueMonth: month,
    certId,
    certUrl: verifyUrl
  });

  return `https://www.linkedin.com/profile/add?${params.toString()}`;
}

/**
 * Builds a clean WhatsApp share link celebrating graduation.
 */
export function buildWhatsAppShareUrl({ displayName, certId }) {
  const namePart = displayName && displayName !== 'Guest Learner' ? `${displayName} just` : 'I just';
  const text = `${namePart} earned my certificate in ${CERT_CONFIG.name} (40 core lessons + Final Scenario Check)! Credential ID: ${certId}. Start here: ${CERT_CONFIG.verifyBaseUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

/**
 * Draws a classic embossed gold rosette seal on the certificate canvas.
 */
function drawGoldSeal(ctx, cx, cy, outerR) {
  ctx.save();

  // Two subtle gold ribbons hanging beneath seal
  ctx.fillStyle = '#B88B2E';
  ctx.beginPath();
  ctx.moveTo(cx - 26, cy + outerR - 14);
  ctx.lineTo(cx - 46, cy + outerR + 58);
  ctx.lineTo(cx - 20, cy + outerR + 40);
  ctx.lineTo(cx - 2, cy + outerR + 58);
  ctx.lineTo(cx - 2, cy + outerR - 14);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#9E7422';
  ctx.beginPath();
  ctx.moveTo(cx + 2, cy + outerR - 14);
  ctx.lineTo(cx + 2, cy + outerR + 58);
  ctx.lineTo(cx + 20, cy + outerR + 40);
  ctx.lineTo(cx + 46, cy + outerR + 58);
  ctx.lineTo(cx + 26, cy + outerR - 14);
  ctx.closePath();
  ctx.fill();

  // Scalloped metallic gold outer edge
  const points = 28;
  ctx.beginPath();
  for (let i = 0; i < points * 2; i += 1) {
    const r = i % 2 === 0 ? outerR : outerR - 7;
    const angle = (i * Math.PI) / points;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();

  const sealGrad = ctx.createRadialGradient(cx - 20, cy - 22, 8, cx, cy, outerR);
  sealGrad.addColorStop(0, '#F5E1A4');
  sealGrad.addColorStop(0.45, '#D2A648');
  sealGrad.addColorStop(0.85, '#AE8229');
  sealGrad.addColorStop(1, '#8C651B');
  ctx.fillStyle = sealGrad;
  ctx.fill();

  // Inner engraved rings
  ctx.strokeStyle = 'rgba(255, 250, 232, 0.78)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, outerR - 16, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(120, 84, 18, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, outerR - 22, 0, Math.PI * 2);
  ctx.stroke();

  // Seal text
  ctx.fillStyle = '#FFFDF5';
  ctx.textAlign = 'center';
  ctx.font = '700 15px "JetBrains Mono", monospace';
  ctx.fillText('VERIFIED', cx, cy - 4);
  ctx.font = '700 20px Georgia, serif';
  ctx.fillText(String(new Date().getFullYear()), cx, cy + 20);

  ctx.restore();
}

/**
 * Draws delicate gold geometric corner accents inside the certificate border.
 */
function drawCornerOrnaments(ctx, left, top, right, bottom) {
  const size = 28;
  ctx.save();
  ctx.strokeStyle = '#C59B41';
  ctx.lineWidth = 2.5;

  const corners = [
    [left, top, 1, 1],
    [right, top, -1, 1],
    [left, bottom, 1, -1],
    [right, bottom, -1, -1]
  ];

  corners.forEach(([x, y, dx, dy]) => {
    ctx.beginPath();
    ctx.moveTo(x, y + dy * size);
    ctx.lineTo(x, y);
    ctx.lineTo(x + dx * size, y);
    ctx.stroke();

    ctx.fillStyle = '#C59B41';
    ctx.beginPath();
    ctx.arc(x + dx * 10, y + dy * 10, 3, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.restore();
}

/**
 * Renders a classic Ivory White & Burnished Gold Certificate (1600x1130 landscape).
 */
export function renderCertificateCanvas(canvas, { displayName = 'Graduate Name', certId, coreCount = 40 }) {
  if (!canvas) return null;
  const ctx = canvas.getContext('2d');
  const W = 1600;
  const H = 1130;
  canvas.width = W;
  canvas.height = H;

  // 1. Crisp Ivory White Paper Background
  ctx.fillStyle = '#FFFEFA';
  ctx.fillRect(0, 0, W, H);

  // Subtle warm champagne inner parchment tone
  const paperGrad = ctx.createRadialGradient(W / 2, H / 2, 120, W / 2, H / 2, W * 0.62);
  paperGrad.addColorStop(0, '#FFFFFF');
  paperGrad.addColorStop(1, '#F8F3E6');
  ctx.fillStyle = paperGrad;
  ctx.fillRect(46, 46, W - 92, H - 92);

  // 2. Classic Metallic Gold Double Border Frame
  const goldBorderGrad = ctx.createLinearGradient(0, 0, W, H);
  goldBorderGrad.addColorStop(0, '#D8B45E');
  goldBorderGrad.addColorStop(0.35, '#B68A2E');
  goldBorderGrad.addColorStop(0.65, '#E4C77B');
  goldBorderGrad.addColorStop(1, '#A67B24');

  ctx.strokeStyle = goldBorderGrad;
  ctx.lineWidth = 8;
  ctx.strokeRect(46, 46, W - 92, H - 92);

  ctx.strokeStyle = '#D5B56B';
  ctx.lineWidth = 1.8;
  ctx.strokeRect(64, 64, W - 128, H - 128);

  drawCornerOrnaments(ctx, 78, 78, W - 78, H - 78);

  // 3. Top Header Crest & Ceremonial Title
  ctx.textAlign = 'center';

  // Gold horizontal flourish with center diamond
  ctx.strokeStyle = '#C9A148';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 140, 152);
  ctx.lineTo(W / 2 - 18, 152);
  ctx.moveTo(W / 2 + 18, 152);
  ctx.lineTo(W / 2 + 140, 152);
  ctx.stroke();

  ctx.fillStyle = '#C59B41';
  ctx.beginPath();
  ctx.moveTo(W / 2, 142);
  ctx.lineTo(W / 2 + 10, 152);
  ctx.lineTo(W / 2, 162);
  ctx.lineTo(W / 2 - 10, 152);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#9C7524';
  ctx.font = '700 24px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText('C E R T I F I C A T E   O F   C O M P L E T I O N', W / 2, 212);

  ctx.fillStyle = '#6B6860';
  ctx.font = 'italic 30px Georgia, "Times New Roman", serif';
  ctx.fillText('This certifies that', W / 2, 294);

  // 4. Learner Name (Centerpiece)
  const safeName = String(displayName || 'Course Graduate').trim().slice(0, 34);
  ctx.fillStyle = '#181A1D';
  ctx.font = '700 76px Georgia, "Times New Roman", serif';
  ctx.fillText(safeName, W / 2, 398);

  // Elegant burnished-gold underline beneath recipient name
  const nameLineGrad = ctx.createLinearGradient(W / 2 - 340, 0, W / 2 + 340, 0);
  nameLineGrad.addColorStop(0, 'rgba(197, 155, 65, 0)');
  nameLineGrad.addColorStop(0.2, '#C59B41');
  nameLineGrad.addColorStop(0.8, '#C59B41');
  nameLineGrad.addColorStop(1, 'rgba(197, 155, 65, 0)');
  ctx.strokeStyle = nameLineGrad;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 340, 428);
  ctx.lineTo(W / 2 + 340, 428);
  ctx.stroke();

  // 5. Certification Body Copy & Name ("Practical AI and Building Fundamentals")
  ctx.fillStyle = '#53514A';
  ctx.font = '400 28px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText(`has successfully completed all ${coreCount} core lessons and passed the Final Scenario Check for`, W / 2, 502);

  ctx.fillStyle = '#181A1D';
  ctx.font = '700 50px Georgia, "Times New Roman", serif';
  ctx.fillText(CERT_CONFIG.name, W / 2, 586);

  ctx.fillStyle = '#736F66';
  ctx.font = '500 23px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText('Demonstrating foundational fluency in AI models, everyday workflows, and building & shipping digital tools.', W / 2, 646);

  // 6. Bottom Ceremonial Row: Instructor Signature | Gold Seal | Date & Credential ID
  const baseY = 895;

  // Left: Instructor Signature
  ctx.textAlign = 'center';
  ctx.fillStyle = '#1F2328';
  ctx.font = 'italic 38px Georgia, "Times New Roman", serif';
  ctx.fillText('Dr. John Afam', 340, baseY - 22);

  ctx.strokeStyle = '#C59B41';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(170, baseY);
  ctx.lineTo(510, baseY);
  ctx.stroke();

  ctx.fillStyle = '#7A756B';
  ctx.font = '600 18px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText('COURSE INSTRUCTOR', 340, baseY + 34);

  // Center: Burnished Gold Embossed Seal
  drawGoldSeal(ctx, W / 2, baseY - 22, 74);

  // Right: Date Issued & Credential ID
  const dateLabel = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  ctx.fillStyle = '#1F2328';
  ctx.font = '600 28px Georgia, "Times New Roman", serif';
  ctx.fillText(dateLabel, W - 340, baseY - 24);

  ctx.strokeStyle = '#C59B41';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(W - 490, baseY);
  ctx.lineTo(W - 190, baseY);
  ctx.stroke();

  ctx.fillStyle = '#7A756B';
  ctx.font = '600 18px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText('DATE ISSUED', W - 340, baseY + 34);

  // Subtle bottom credential ID bar
  ctx.fillStyle = '#8F897D';
  ctx.font = '600 19px "JetBrains Mono", monospace';
  ctx.fillText(`CREDENTIAL ID: ${certId || 'PAIB-2026-000000'}`, W / 2, 1026);

  return canvas.toDataURL('image/png');
}

/**
 * Triggers high-resolution PNG download of the white-and-gold Certificate.
 */
export function downloadCertificatePng(canvas, certInfo) {
  const dataUrl = renderCertificateCanvas(canvas, certInfo);
  if (!dataUrl) return;
  const link = document.createElement('a');
  link.download = `Practical-AI-Building-Fundamentals-${certInfo.certId || 'Certificate'}.png`;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  link.remove();
}
