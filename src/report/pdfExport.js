const PDFDocument = require('pdfkit');

// CR-002 (FR018): build the problem summary report as a PDF Buffer
function build(summary) {
  const reportTitle = "Problem Summary";
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 50 });
    const chunks = [];
    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    doc.fontSize(18).text('META ProbSolve! Problem Summary Report', { align: 'center' });
    doc.moveDown().fontSize(10).text(`Generated: ${new Date(summary.generatedAt).toLocaleString('en-MY')}`);
    doc.moveDown();

    if (summary.problems.length === 0) {
      doc.fontSize(12).text('No open problems.');
    } else {
      summary.problems.forEach((p, i) => {
        const rating = p.avgRating === null || p.avgRating === undefined ? '-' : p.avgRating.toFixed(1);
        doc.fontSize(12).text(`${i + 1}. ${p.title}`, { underline: true });
        doc.fontSize(10).text(`Category: ${p.category || '-'} | Status: ${p.status || '-'} | Votes: ${p.voteTotal} | Rating: ${rating}`);
        doc.moveDown(0.5);
      });
    }
    doc.end();
  });
}

module.exports = { build };
