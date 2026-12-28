import { jsPDF } from 'jspdf';

/**
 * Generate and trigger download of a subject's syllabus PDF.
 * @param {object} subject
 */
export function downloadSyllabusPdf(subject) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 44;
  const maxWidth = pageWidth - margin * 2;
  let y = 50;

  function ensureSpace(needed = 24) {
    if (y + needed > 790) {
      doc.addPage();
      y = 50;
    }
  }

  function addHeading(text) {
    ensureSpace(32);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(16, 185, 129);
    doc.text(text, margin, y);
    y += 18;
    doc.setTextColor(15, 23, 42);
  }

  function addParagraph(text, fontSize = 10, bold = false) {
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(fontSize);
    const lines = doc.splitTextToSize(String(text), maxWidth);
    for (const line of lines) {
      ensureSpace(16);
      doc.text(line, margin, y);
      y += 14;
    }
  }

  // Title banner
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text(`${subject.code} — ${subject.name}`, margin, y);
  y += 22;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(71, 85, 105);
  doc.text(
    `Branch: ${subject.branch} | Semester: ${subject.semester} | L-T-P: ${subject.ltp} | Credits: ${subject.credits}`,
    margin,
    y
  );
  y += 16;
  doc.text(`Category: ${subject.category}`, margin, y);
  y += 24;
  doc.setTextColor(15, 23, 42);

  // Course Objectives
  if (subject.objectives?.length) {
    addHeading('Course Objectives');
    subject.objectives.forEach((obj, idx) => {
      addParagraph(`${idx + 1}. ${obj}`);
    });
    y += 8;
  }

  // Unit-wise Syllabus
  if (subject.units?.length) {
    addHeading('Unit-wise Syllabus');
    subject.units.forEach((unit) => {
      addParagraph(`${unit.title} (${unit.hours} Hours)`, 10, true);
      addParagraph(unit.topics, 9.5, false);
      y += 6;
    });
    y += 6;
  }

  // Recommended Books
  if (subject.books?.length) {
    addHeading('Recommended Books');
    subject.books.forEach((book, idx) => {
      addParagraph(
        `${idx + 1}. [${book.category}] ${book.title} — ${book.authors} (${book.edition}, ${book.publisher}, ${book.year})`,
        9.5
      );
    });
    y += 8;
  }

  // Web References
  if (subject.webReferences?.length) {
    addHeading('Web References');
    subject.webReferences.forEach((url, idx) => {
      addParagraph(`${idx + 1}. ${url}`, 9.5);
    });
    y += 8;
  }

  // Course Outcomes
  if (subject.courseOutcomes?.length) {
    addHeading('Course Outcomes (COs)');
    subject.courseOutcomes.forEach((co) => {
      addParagraph(`${co.coNumber} (${co.knowledgeLevel}): ${co.statement}`, 9.5);
    });
    y += 8;
  }

  // Evaluation Pattern
  if (subject.evaluationPattern) {
    const ep = subject.evaluationPattern;
    addHeading('Evaluation Pattern');
    addParagraph(
      `Mid Term I: ${ep.mt1} | Mid Term II: ${ep.mt2} | End Term: ${ep.endTerm} | CIA: ${ep.cia} | Total Marks: ${ep.total}`,
      9.5
    );
  }

  doc.save(`${subject.code}_Syllabus.pdf`);
}
