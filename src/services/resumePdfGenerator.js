import { jsPDF } from 'jspdf';
import { buildDynamicResumeData } from './resumeService.js';

const PAGE = {
  width: 210,
  height: 297,
  marginX: 17,
  marginTop: 16,
  marginBottom: 16,
};

const COLORS = {
  background: [255, 255, 255], // Pure White (#FFFFFF)
  text: [38, 50, 56], // Deep Charcoal (#263238)
  heading: [36, 71, 107], // Elegant Navy Blue (#24476B)
  accent: [197, 161, 90], // Muted Gold (#C5A15A)
  secondary: [100, 116, 139], // Slate Grey (#64748B)
  divider: [226, 232, 240], // Light Grey (#E2E8F0)
};

const PT_TO_MM = 0.352778;

const TYPOGRAPHY = {
  nameSize: 18.5,
  headlineSize: 10,
  metaSize: 9,
  sectionSize: 10.2,
  entryTitleSize: 9.8,
  subtitleSize: 9,
  dateSize: 8.8,
  bodySize: 9.2,
  lineHeightFactor: 1.28,
  bodyLineHeight: 9.2 * PT_TO_MM * 1.28,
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
 * Paints a crisp pure-white page background to guarantee a consistent light theme.
 */
function paintPageBackground(doc) {
  doc.setFillColor(...COLORS.background);
  doc.rect(0, 0, PAGE.width, PAGE.height, 'F');
}

/**
 * Renders centered inline segments with optional clickable hyperlinks.
 */
function drawCenteredLinkRow(doc, segments, y, fontSize = TYPOGRAPHY.metaSize) {
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(fontSize);

  const totalWidth = segments.reduce((sum, seg) => sum + doc.getTextWidth(seg.text), 0);
  let cursorX = (PAGE.width - totalWidth) / 2;

  for (const seg of segments) {
    const segWidth = doc.getTextWidth(seg.text);
    if (seg.url) {
      doc.setTextColor(...COLORS.heading);
      doc.textWithLink(seg.text, cursorX, y, { url: seg.url });
    } else {
      doc.setTextColor(...COLORS.secondary);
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

  paintPageBackground(doc);

  const contentWidth = PAGE.width - PAGE.marginX * 2;
  const maxY = PAGE.height - PAGE.marginBottom;
  const bulletIndent = 4.5;
  const bulletGapAfter = 1.9;
  const sectionRuleOffset = 2;
  const sectionGapAfter = 5.2;
  const sectionHeaderHeight = 4.2 + sectionRuleOffset + sectionGapAfter;

  let y = PAGE.marginTop;

  const ensureSpace = (neededMm) => {
    if (y + neededMm > maxY) {
      doc.addPage();
      paintPageBackground(doc);
      y = PAGE.marginTop;
      return true;
    }
    return false;
  };

  const measureBullet = (text, fontSize = TYPOGRAPHY.bodySize, lineHeight = TYPOGRAPHY.bodyLineHeight) => {
    const clean = sanitizeText(text);
    if (!clean) return { clean: '', lines: [], height: 0 };
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(fontSize);
    const lines = doc.splitTextToSize(clean, contentWidth - bulletIndent);
    const height = lines.length * lineHeight + bulletGapAfter;
    return { clean, lines, height };
  };

  const drawBullet = (text, fontSize = TYPOGRAPHY.bodySize, lineHeight = TYPOGRAPHY.bodyLineHeight) => {
    const measured = measureBullet(text, fontSize, lineHeight);
    if (!measured.clean) return;

    ensureSpace(measured.height);

    // Selectable hyphen/bullet in muted gold accent for clean visual scan & full ATS compatibility
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(fontSize);
    doc.setTextColor(...COLORS.accent);
    doc.text('-', PAGE.marginX + 1.1, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(...COLORS.text);
    doc.text(measured.lines, PAGE.marginX + bulletIndent, y, {
      lineHeightFactor: TYPOGRAPHY.lineHeightFactor,
    });

    y += measured.height;
  };

  const drawSectionHeader = (title, minFollowingBlockHeight = 14) => {
    // Keep section heading paired with at least its first block so headings are never orphaned
    if (y > PAGE.marginTop + 1 && y + sectionHeaderHeight + minFollowingBlockHeight > maxY) {
      doc.addPage();
      paintPageBackground(doc);
      y = PAGE.marginTop;
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(TYPOGRAPHY.sectionSize);
    doc.setTextColor(...COLORS.heading);
    doc.text(sanitizeText(title).toUpperCase(), PAGE.marginX, y, { charSpace: 0.35 });

    y += sectionRuleOffset;
    // Full-width subtle light grey rule with restrained muted-gold accent bar on the left
    doc.setDrawColor(...COLORS.divider);
    doc.setLineWidth(0.32);
    doc.line(PAGE.marginX, y, PAGE.width - PAGE.marginX, y);

    doc.setDrawColor(...COLORS.accent);
    doc.setLineWidth(0.65);
    doc.line(PAGE.marginX, y, PAGE.marginX + 16, y);

    y += sectionGapAfter;
  };

  const measureEducationHeight = (edu) => {
    let height = 4.2 + 4.3; // Degree + institution subline
    if (Array.isArray(edu.resumeBullets)) {
      for (const b of edu.resumeBullets) {
        height += measureBullet(b).height;
      }
    }
    return height + 2.6;
  };

  const measureExperienceHeight = (exp) => {
    let height = 4.2 + 4.3; // Role + company subline
    const bullets =
      Array.isArray(exp.resumeBullets) && exp.resumeBullets.length > 0
        ? exp.resumeBullets
        : [exp.desc];
    for (const b of bullets) {
      height += measureBullet(b).height;
    }
    return height + 2.8;
  };

  const measureProjectHeight = (project) => {
    let height = 4.3; // Title + links line
    if (project.tech) {
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(TYPOGRAPHY.subtitleSize);
      const techLines = doc.splitTextToSize(`Tech: ${sanitizeText(project.tech)}`, contentWidth);
      height += techLines.length * 3.8 + 1.1;
    }
    for (const b of project.bullets.slice(0, 2)) {
      height += measureBullet(b).height;
    }
    return height + 3.2;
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
  doc.setFontSize(TYPOGRAPHY.nameSize);
  doc.setTextColor(...COLORS.heading);
  doc.text(sanitizeText(profile.name).toUpperCase(), PAGE.width / 2, y + 3, {
    align: 'center',
    charSpace: 0.45,
  });
  y += 8.6;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(TYPOGRAPHY.headlineSize);
  doc.setTextColor(...COLORS.text);
  doc.text(sanitizeText(profile.headline), PAGE.width / 2, y, { align: 'center' });
  y += 5.4;

  drawCenteredLinkRow(
    doc,
    [
      { text: `${sanitizeText(profile.location)}  |  ${sanitizeText(profile.phone)}  |  ` },
      { text: sanitizeText(profile.email), url: `mailto:${profile.email}` },
    ],
    y,
    TYPOGRAPHY.metaSize
  );
  y += 4.6;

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
    TYPOGRAPHY.metaSize
  );
  y += 4.6;

  // Clean header bottom divider with centered muted-gold highlight
  doc.setDrawColor(...COLORS.divider);
  doc.setLineWidth(0.32);
  doc.line(PAGE.marginX, y, PAGE.width - PAGE.marginX, y);
  doc.setDrawColor(...COLORS.accent);
  doc.setLineWidth(0.65);
  doc.line(PAGE.width / 2 - 14, y, PAGE.width / 2 + 14, y);
  y += 7.5;

  // ===== PROFESSIONAL SUMMARY =====
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(TYPOGRAPHY.bodySize);
  const summaryLines = doc.splitTextToSize(sanitizeText(profile.summary), contentWidth);
  const summaryHeight = summaryLines.length * TYPOGRAPHY.bodyLineHeight;
  drawSectionHeader('Professional Summary', summaryHeight);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(TYPOGRAPHY.bodySize);
  doc.setTextColor(...COLORS.text);
  doc.text(summaryLines, PAGE.marginX, y, { lineHeightFactor: TYPOGRAPHY.lineHeightFactor });
  y += summaryHeight + 5.8;

  // ===== EDUCATION =====
  const firstEduHeight = education.length > 0 ? measureEducationHeight(education[0]) : 16;
  drawSectionHeader('Education', firstEduHeight);
  for (let i = 0; i < education.length; i++) {
    const edu = education[i];
    ensureSpace(measureEducationHeight(edu));

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(TYPOGRAPHY.entryTitleSize);
    doc.setTextColor(...COLORS.text);
    doc.text(sanitizeText(edu.degree), PAGE.marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(TYPOGRAPHY.dateSize);
    doc.setTextColor(...COLORS.secondary);
    doc.text(sanitizeText(edu.date), PAGE.width - PAGE.marginX, y, { align: 'right' });
    y += 4.5;

    const subParts = [edu.institution, edu.location, edu.grade].filter(Boolean).map(sanitizeText);
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(TYPOGRAPHY.subtitleSize);
    doc.setTextColor(...COLORS.secondary);
    doc.text(subParts.join(' | '), PAGE.marginX, y);
    y += 4.6;

    if (Array.isArray(edu.resumeBullets) && edu.resumeBullets.length > 0) {
      for (const bullet of edu.resumeBullets) {
        drawBullet(bullet);
      }
    }

    y += i < education.length - 1 ? 3.2 : 0;
  }
  y += 5.4;

  // ===== EXPERIENCE =====
  const firstExpHeight = experience.length > 0 ? measureExperienceHeight(experience[0]) : 18;
  drawSectionHeader('Experience', firstExpHeight);
  for (let i = 0; i < experience.length; i++) {
    const exp = experience[i];
    ensureSpace(measureExperienceHeight(exp));

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(TYPOGRAPHY.entryTitleSize);
    doc.setTextColor(...COLORS.text);
    doc.text(sanitizeText(exp.resumeRole || exp.role), PAGE.marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(TYPOGRAPHY.dateSize);
    doc.setTextColor(...COLORS.secondary);
    doc.text(sanitizeText(exp.date), PAGE.width - PAGE.marginX, y, { align: 'right' });
    y += 4.5;

    const subLine = [exp.company, exp.resumeLocation || exp.location]
      .filter(Boolean)
      .map(sanitizeText)
      .join(' | ');
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(TYPOGRAPHY.subtitleSize);
    doc.setTextColor(...COLORS.secondary);
    doc.text(subLine, PAGE.marginX, y);
    y += 4.7;

    const bullets =
      Array.isArray(exp.resumeBullets) && exp.resumeBullets.length > 0
        ? exp.resumeBullets
        : [exp.desc];
    for (const bullet of bullets) {
      drawBullet(bullet);
    }

    y += i < experience.length - 1 ? 3.4 : 0;
  }
  y += 5.4;

  // ===== TECHNICAL SKILLS =====
  const skillLabelColWidth = 52;
  const skillItemsWidth = contentWidth - skillLabelColWidth;
  const measureSkillRow = (group) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(TYPOGRAPHY.bodySize);
    const itemsText = group.items.map(sanitizeText).join(', ');
    const itemLines = doc.splitTextToSize(itemsText, skillItemsWidth);
    return {
      labelText: `${sanitizeText(group.label)}:`,
      itemLines,
      height: itemLines.length * TYPOGRAPHY.bodyLineHeight + 2.2,
    };
  };

  const firstSkillMeasured = skills.length > 0 ? measureSkillRow(skills[0]).height : 12;
  drawSectionHeader('Technical Skills', firstSkillMeasured);
  for (let i = 0; i < skills.length; i++) {
    const { labelText, itemLines, height } = measureSkillRow(skills[i]);
    ensureSpace(height);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(TYPOGRAPHY.bodySize);
    doc.setTextColor(...COLORS.text);
    doc.text(labelText, PAGE.marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(TYPOGRAPHY.bodySize);
    doc.setTextColor(...COLORS.secondary);
    doc.text(itemLines, PAGE.marginX + skillLabelColWidth, y, {
      lineHeightFactor: TYPOGRAPHY.lineHeightFactor,
    });

    y += itemLines.length * TYPOGRAPHY.bodyLineHeight + (i < skills.length - 1 ? 2.2 : 0);
  }
  y += 5.8;

  // ===== SELECTED PROJECTS =====
  const firstProjectHeight = projects.length > 0 ? measureProjectHeight(projects[0]) : 24;
  drawSectionHeader('Selected Projects', firstProjectHeight);
  for (let i = 0; i < projects.length; i++) {
    const project = projects[i];
    ensureSpace(measureProjectHeight(project));

    // Project Title + clickable repository / live demo links on right
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(TYPOGRAPHY.entryTitleSize);
    doc.setTextColor(...COLORS.text);
    doc.text(sanitizeText(project.title), PAGE.marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(TYPOGRAPHY.dateSize);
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
          doc.setTextColor(...COLORS.secondary);
          doc.text(separator, linkX, y);
          linkX += doc.getTextWidth(separator);
        }
        doc.setTextColor(...COLORS.heading);
        doc.textWithLink(link.text, linkX, y, { url: link.url });
        linkX += doc.getTextWidth(link.text);
      });
    }
    y += 4.5;

    if (project.tech) {
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(TYPOGRAPHY.subtitleSize);
      doc.setTextColor(...COLORS.secondary);
      const techLines = doc.splitTextToSize(`Tech: ${sanitizeText(project.tech)}`, contentWidth);
      doc.text(techLines, PAGE.marginX, y, { lineHeightFactor: 1.22 });
      y += techLines.length * 4 + 1.2;
    }

    for (const bullet of project.bullets.slice(0, 2)) {
      drawBullet(bullet);
    }

    y += i < projects.length - 1 ? 3.8 : 0;
  }
  y += 5.4;

  // ===== CERTIFICATIONS =====
  const certLines = certifications.map((cert) => {
    const idSuffix =
      cert.includeCredentialInResume && cert.credentialId ? ` | ID: ${cert.credentialId}` : '';
    return `${cert.title} - ${cert.issuer} (${cert.date})${idSuffix}`;
  });
  const firstCertHeight = certLines.length > 0 ? measureBullet(certLines[0]).height : 10;
  drawSectionHeader('Certifications', firstCertHeight);
  for (const line of certLines) {
    drawBullet(line);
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
