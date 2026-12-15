// MPS-TST-002 CR-002 PDF export tests (TC-11)
const pdfExport = require('../src/report/pdfExport');

describe('CR-002 PDF export (FR018)', () => {
  test('TC-11: builds a valid PDF from the problem summary', async () => {
    const summary = { generatedAt: new Date().toISOString(), problems: [{ title: 'WiFi down in FKMT', category: 'Technical', status: 'Open', voteTotal: 3, avgRating: 4 }] };
    const pdf = await pdfExport.build(summary);
    expect(Buffer.isBuffer(pdf)).toBe(true);
    expect(pdf.slice(0, 4).toString()).toBe('%PDF');
  });

  test('TC-11b: builds a PDF even when there are no open problems', async () => {
    const pdf = await pdfExport.build({ generatedAt: new Date().toISOString(), problems: [] });
    expect(pdf.slice(0, 4).toString()).toBe('%PDF');
  });
});
