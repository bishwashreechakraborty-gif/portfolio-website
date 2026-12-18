import { jsPDF } from 'jspdf';
import { buildDynamicResumeData } from './resumeService.js';

const PAGE = {
  width: 210,
  height: 297,
  marginX: 12,
  marginTop: 9.5,
  marginBottom: 9.5,
};

const COLORS = {
  primary: [15, 60, 115], // Navy Blue (#0F3C73)
  dark: [24, 24, 27], // Charcoal (#18181B)
  muted: [75, 85, 99], // Slate Gray (#4B5563)
  rule: [209, 213, 219], // Subtle Divider (#D1D5DB)
};

/**
 * Replaces characters outside standard WinAnsi PDF encoding so text never renders garbled.
 */
function sanitizeText(value) {
  if (!value) return '';
  return String(value)
    .replace(/\u2014/g, ' - ')
    .replace(/\u2013/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2022/g, '-')
    .replace(/\u00B7/g, '|')
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Renders centered inline segments with optional clickable hyperlinks.
 */
function drawCenteredLinkRow(doc, segments, y, fontSize = 8.5) {
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(fontSize);

  const totalWidth = segments.reduce((sum, seg) => sum + doc.getTextWidth(seg.text), 0);
  let cursorX = (PAGE.width - totalWidth) / 2;

  for (const seg of segments) {
    const segWidth = doc.getTextWidth(seg.text);
    if (seg.url) {
      doc.setTextColor(...COLORS.primary);
      doc.textWithLink(seg.text, cursorX, y, { url: seg.url });
    } else {
      doc.setTextColor(...COLORS.muted);
      doc.text(seg.text, cursorX, y);
    }
    cursorX += segWidth;
  }
}

/**
 * Generates an ATS-friendly jsPDF document instance from structured resume data.
 */
export function createResumePdfDocument(resumeData) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const contentWidth = PAGE.width - PAGE.marginX * 2;
  const maxY = PAGE.height - PAGE.marginBottom;
  let y = PAGE.marginTop;

  const ensureSpace = (neededMm) => {
    if (y + neededMm > maxY) {
      doc.addPage();
      y = PAGE.marginTop;
    }
  };

  const drawSectionHeader = (title) => {
    ensureSpace(8);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...COLORS.primary);
    doc.text(sanitizeText(title).toUpperCase(), PAGE.marginX, y);

    y += 1.2;
    doc.setDrawColor(...COLORS.rule);
    doc.setLineWidth(0.28);
    doc.line(PAGE.marginX, y, PAGE.width - PAGE.marginX, y);
    y += 3.3;
  };

  const drawBullet = (text, fontSize = 8.1, lineHeight = 3.25) => {
    const clean = sanitizeText(text);
    if (!clean) return;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(...COLORS.dark);

    const indent = 3.2;
    const lines = doc.splitTextToSize(clean, contentWidth - indent);
    ensureSpace(lines.length * lineHeight + 0.6);

    doc.text('-', PAGE.marginX + 0.8, y);
    doc.text(lines, PAGE.marginX + indent, y, { lineHeightFactor: 1.1 });
    y += lines.length * lineHeight + 0.35;
  };

  const { profile, education, experience, skills, projects, certifications } = resumeData;

  doc.setProperties({
    title: `${profile.name} - Resume`,
    subject: profile.headline,
    author: profile.name,
    keywords: 'Software Developer, Python, AI, Machine Learning, React, Computer Vision, CSE',
  });

  // ===== HEADER =====
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(...COLORS.primary);
  doc.text(sanitizeText(profile.name).toUpperCase(), PAGE.width / 2, y + 2.5, { align: 'center' });
  y += 6.4;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(...COLORS.dark);
  doc.text(sanitizeText(profile.headline), PAGE.width / 2, y, { align: 'center' });
  y += 3.8;

  drawCenteredLinkRow(
    doc,
    [
      { text: `${sanitizeText(profile.location)}  |  ${sanitizeText(profile.phone)}  |  ` },
      { text: sanitizeText(profile.email), url: `mailto:${profile.email}` },
    ],
    y,
    8.1
  );
  y += 3.5;

  drawCenteredLinkRow(
    doc,
    [
      { text: 'Portfolio', url: profile.portfolioUrl },
      { text: '  |  ' },
      { text: 'GitHub', url: profile.githubUrl },
      { text: '  |  ' },
      { text: 'LinkedIn', url: profile.linkedinUrl },
    ],
    y,
    8.1
  );
  y += 4.5;

  // ===== PROFESSIONAL SUMMARY =====
  drawSectionHeader('Professional Summary');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(...COLORS.dark);
  const summaryLines = doc.splitTextToSize(sanitizeText(profile.summary), contentWidth);
  ensureSpace(summaryLines.length * 3.3 + 1.5);
  doc.text(summaryLines, PAGE.marginX, y, { lineHeightFactor: 1.1 });
  y += summaryLines.length * 3.3 + 1.8;

  // ===== EDUCATION =====
  drawSectionHeader('Education');
  for (const edu of education) {
    ensureSpace(8);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.6);
    doc.setTextColor(...COLORS.dark);
    doc.text(sanitizeText(edu.degree), PAGE.marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.muted);
    doc.text(sanitizeText(edu.date), PAGE.width - PAGE.marginX, y, { align: 'right' });
    y += 3.3;

    const subParts = [edu.institution, edu.location, edu.grade].filter(Boolean).map(sanitizeText);
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.muted);
    doc.text(subParts.join(' | '), PAGE.marginX, y);
    y += 3.3;

    if (Array.isArray(edu.resumeBullets)) {
      for (const bullet of edu.resumeBullets) {
        drawBullet(bullet, 7.9, 3.15);
      }
    }
    y += 0.6;
  }
  y += 0.8;

  // ===== EXPERIENCE =====
  drawSectionHeader('Experience');
  for (const exp of experience) {
    ensureSpace(10);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.6);
    doc.setTextColor(...COLORS.dark);
    doc.text(sanitizeText(exp.resumeRole || exp.role), PAGE.marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.muted);
    doc.text(sanitizeText(exp.date), PAGE.width - PAGE.marginX, y, { align: 'right' });
    y += 3.3;

    const subLine = [exp.company, exp.resumeLocation || exp.location]
      .filter(Boolean)
      .map(sanitizeText)
      .join(' | ');
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.muted);
    doc.text(subLine, PAGE.marginX, y);
    y += 3.4;

    const bullets =
      Array.isArray(exp.resumeBullets) && exp.resumeBullets.length > 0
        ? exp.resumeBullets
        : [exp.desc];
    for (const bullet of bullets) {
      drawBullet(bullet, 8, 3.2);
    }
    y += 0.6;
  }
  y += 0.8;

  // ===== TECHNICAL SKILLS =====
  drawSectionHeader('Technical Skills');
  for (const group of skills) {
    const labelText = `${sanitizeText(group.label)}: `;
    const itemsText = group.items.map(sanitizeText).join(', ');
    const fullLines = doc.splitTextToSize(`${labelText}${itemsText}`, contentWidth);
    ensureSpace(fullLines.length * 3.25 + 0.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.1);
    doc.setTextColor(...COLORS.dark);
    const labelWidth = doc.getTextWidth(labelText);

    if (fullLines.length === 1) {
      doc.text(labelText, PAGE.marginX, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...COLORS.muted);
      doc.text(itemsText, PAGE.marginX + labelWidth + 0.8, y);
      y += 3.4;
    } else {
      doc.text(labelText, PAGE.marginX, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...COLORS.muted);
      const wrappedItems = doc.splitTextToSize(itemsText, contentWidth - labelWidth - 0.8);
      doc.text(wrappedItems[0], PAGE.marginX + labelWidth + 0.8, y);
      let rem = wrappedItems.slice(1).join(' ');
      if (rem) {
        y += 3.2;
        const nextLines = doc.splitTextToSize(rem, contentWidth);
        doc.text(nextLines, PAGE.marginX, y, { lineHeightFactor: 1.1 });
        y += nextLines.length * 3.2;
      } else {
        y += 3.2;
      }
      y += 0.25;
    }
  }
  y += 1.4;

  // ===== SELECTED PROJECTS =====
  drawSectionHeader('Selected Projects');
  for (const project of projects) {
    ensureSpace(14);

    // Project Title + clickable repository / live demo links on right
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.7);
    doc.setTextColor(...COLORS.dark);
    const titleText = sanitizeText(project.title);
    doc.text(titleText, PAGE.marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    const links = [];
    if (project.githubUrl) links.push({ text: 'GitHub', url: project.githubUrl });
    if (project.demoUrl) links.push({ text: 'Live Demo', url: project.demoUrl });

    if (links.length > 0) {
      const separator = ' | ';
      const totalLinksWidth =
        links.reduce((acc, l) => acc + doc.getTextWidth(l.text), 0) +
        (links.length > 1 ? doc.getTextWidth(separator) : 0);
      let linkX = PAGE.width - PAGE.marginX - totalLinksWidth;

      links.forEach((link, idx) => {
        if (idx > 0) {
          doc.setTextColor(...COLORS.muted);
          doc.text(separator, linkX, y);
          linkX += doc.getTextWidth(separator);
        }
        doc.setTextColor(...COLORS.primary);
        doc.textWithLink(link.text, linkX, y, { url: link.url });
        linkX += doc.getTextWidth(link.text);
      });
    }
    y += 3.2;

    if (project.tech) {
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(7.8);
      doc.setTextColor(...COLORS.muted);
      const techLines = doc.splitTextToSize(`Tech: ${sanitizeText(project.tech)}`, contentWidth);
      doc.text(techLines, PAGE.marginX, y);
      y += techLines.length * 3.0 + 0.3;
    }

    for (const bullet of project.bullets.slice(0, 2)) {
      drawBullet(bullet, 8, 3.2);
    }
    y += 0.8;
  }
  y += 0.8;

  // ===== CERTIFICATIONS =====
  drawSectionHeader('Certifications');
  for (const cert of certifications) {
    const idSuffix =
      cert.includeCredentialInResume && cert.credentialId ? ` | ID: ${cert.credentialId}` : '';
    const line = `${cert.title} - ${cert.issuer} (${cert.date})${idSuffix}`;
    drawBullet(line, 7.9, 3.15);
  }

  return doc;
}

/**
 * Dynamically fetches latest portfolio + GitHub data, generates an ATS-friendly PDF,
 * and triggers browser download.
 */
export async function downloadDynamicResumePdf({ forceRefresh = false } = {}) {
  const resumeData = await buildDynamicResumeData({ forceRefresh });
  const doc = createResumePdfDocument(resumeData);
  doc.save('Bishwashree_Chakraborty_Resume.pdf');
  return resumeData;
}
