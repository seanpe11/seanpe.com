/**
 * Papers. Every field here was checked against the PDF itself
 * (vault: 03-Library/Publications/). Both are group work, so the site never
 * claims what Sean's individual part was; `contribution` is his to write.
 *
 * Label honestly: a course paper is not a peer-reviewed publication, and no
 * venue or "published" goes in `context` unless the PDF states where it appeared.
 *
 * PDFs (decision revised 2026-12-04, Sean's ask): hosted under public/papers/ as
 * redacted copies. The originals print every co-author's university email, so
 * the copies here had the email lines removed with PyMuPDF redaction (text
 * deleted, not covered) and the metadata stripped; verified with pdftotext.
 * Never put an unredacted original in public/ or a co-author email in this file.
 * Originals live in the vault: 03-Library/Publications/.
 */
export const SHOW_PAPER_PDFS = true;

export type Paper = {
  slug: string;
  title: string;
  /** In the paper's order, spelled as printed. `self` marks Sean. */
  authors: { name: string; self?: boolean }[];
  year: string;
  /** What kind of paper and where it came from. No venue unless the PDF says so. */
  context: string;
  /** Two sentences, plain language. */
  summary: string;
  tools: string[];
  /** Sean's role in the group work, in his words. Shown only when filled in. */
  contribution: string;
  /** Site-relative path to the redacted copy under public/papers/. */
  pdf?: string;
};

export const PAPERS: Paper[] = [
  {
    slug: "speech-emotion-vgg16",
    title: "Comparison of MFCCs and Mel-Spectrograms as Training Input for VGG-16 for Classifying Emotions in Speech",
    authors: [
      { name: "Gwyneth Ang" },
      { name: "Dianne Chong" },
      { name: "Johann Gonzales" },
      { name: "Sean Pe", self: true },
    ],
    // The PDF prints no date; 2021 is from Sean's Notion timeline (AFFECTV dataset, Apr–Aug 2021).
    year: "2021",
    context: "Course paper, Affective Computing (AFFECTV), De La Salle University. Not peer-reviewed.",
    summary:
      "We turned 2,800 short recordings of spoken words from the Toronto Emotional Speech Set into two kinds of images, MFCCs and Mel-spectrograms, and used transfer learning on the VGG-16 image classifier to recognise seven emotions from each. Both inputs reached about 95% accuracy, but Mel-spectrograms looked more distinct between emotions and scored higher on top-1 accuracy, so the paper recommends them as the input.",
    tools: ["python", "tensorflow / keras", "vgg-16", "transfer learning", "librosa"],
    contribution: "Author",
    pdf: "/papers/speech-emotion-vgg16.pdf",
  },
  {
    slug: "luna-doctor-recommender",
    title: "LUNA: Designing a Doctor Recommendation System",
    authors: [
      { name: "Jose Lorenzo Cansana" },
      { name: "Gabriel Rasheed Jamalul" },
      { name: "Sean Michael Pe", self: true },
      { name: "Ryan Austin Fernandez" },
    ],
    year: "2022",
    context: "Undergraduate thesis paper, De La Salle University.",
    summary:
      "A web app for people who know their symptoms but not which kind of doctor to see: it asks for symptoms and preferences in a doctor and consultation, then recommends a doctor who fits. Built through a needfinding study and usability tests with 22 participants, it was reviewed by six doctors, who flagged its reliance on the ApiMedic diagnosis API and its fit to the Philippines, and the 27 users in acceptance testing rated it useful and easy to use.",
    tools: ["vue.js", "express.js", "figma", "apimedic api"],
    contribution: "Author",
    pdf: "/papers/luna-doctor-recommender.pdf",
  },
];
