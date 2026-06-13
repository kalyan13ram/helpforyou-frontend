// 📁 FILE PATH: helpforyou/frontend/src/App.jsx
// పాత App.jsx తో REPLACE చేయండి — BlogAdmin route add చేయబడింది

import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import LoadingSpinner from './components/layout/LoadingSpinner';

// Core pages
const Home               = lazy(() => import('./pages/Home'));
const PdfTools           = lazy(() => import('./pages/PdfTools'));
const About              = lazy(() => import('./pages/About'));
const Contact            = lazy(() => import('./pages/Contact'));
const PrivacyPolicy      = lazy(() => import('./pages/PrivacyPolicy'));
const TermsAndConditions = lazy(() => import('./pages/TermsAndConditions'));

// Blog
const Blog               = lazy(() => import('./pages/blog/Blog'));
const BlogPost           = lazy(() => import('./pages/blog/BlogPost'));
const BlogAdmin          = lazy(() => import('./pages/blog/BlogAdmin')); // ← NEW

// PDF Convert
const PdfToJpg           = lazy(() => import('./pages/convert/PdfToJpg'));
const PdfToWord          = lazy(() => import('./pages/convert/PdfToWord'));
const RotatePdf          = lazy(() => import('./pages/convert/RotatePdf'));
const WatermarkPdf       = lazy(() => import('./pages/convert/WatermarkPdf'));
const WordToPdf          = lazy(() => import('./pages/convert/WordToPdf'));

// PDF Edit
const AddPageNumbersPdf  = lazy(() => import('./pages/edit/AddPageNumbersPdf'));
const CompressPdf        = lazy(() => import('./pages/edit/CompressPdf'));
const MetadataPdf        = lazy(() => import('./pages/edit/MetadataPdf'));

// PDF Organize
const DeletePagesPdf     = lazy(() => import('./pages/organize/DeletePagesPdf'));
const ExtractPagesPdf    = lazy(() => import('./pages/organize/ExtractPagesPdf'));
const MergePdf           = lazy(() => import('./pages/organize/MergePdf'));
const ReorderPagesPdf    = lazy(() => import('./pages/organize/ReorderPagesPdf'));
const SplitPdf           = lazy(() => import('./pages/organize/SplitPdf'));

// Security
const ProtectPdf         = lazy(() => import('./pages/security/ProtectPdf'));
const UnlockPdf          = lazy(() => import('./pages/security/UnlockPdf'));

// AI Tools
const ATSChecker              = lazy(() => import('./pages/ai/ATSChecker'));
const InterviewQuestionGenerator = lazy(() => import('./pages/ai/InterviewQuestionGenerator'));
const NotesGenerator          = lazy(() => import('./pages/ai/NotesGenerator'));
const OcrScanner              = lazy(() => import('./pages/ai/OcrScanner'));
const PdfChat                 = lazy(() => import('./pages/ai/PdfChat'));
const PdfComparison           = lazy(() => import('./pages/ai/PdfComparison'));
const PdfSummarizer           = lazy(() => import('./pages/ai/PdfSummarizer'));
const PdfTextExtractor        = lazy(() => import('./pages/ai/PdfTextExtractor'));
const PdfTranslator           = lazy(() => import('./pages/ai/PdfTranslator'));
const ResumeAnalyzer          = lazy(() => import('./pages/ai/ResumeAnalyzer'));

export default function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="tools"              element={<PdfTools />} />
          <Route path="about"              element={<About />} />
          <Route path="contact"            element={<Contact />} />
          <Route path="privacy-policy"     element={<PrivacyPolicy />} />
          <Route path="terms-and-conditions" element={<TermsAndConditions />} />

          {/* Blog */}
          <Route path="blog"               element={<Blog />} />
          <Route path="blog/admin"         element={<BlogAdmin />} /> {/* ← NEW */}
          <Route path="blog/:slug"         element={<BlogPost />} />

          {/* PDF Convert */}
          <Route path="convert/pdf-to-jpg"    element={<PdfToJpg />} />
          <Route path="convert/pdf-to-word"   element={<PdfToWord />} />
          <Route path="convert/rotate-pdf"    element={<RotatePdf />} />
          <Route path="convert/watermark-pdf" element={<WatermarkPdf />} />
          <Route path="convert/word-to-pdf"   element={<WordToPdf />} />

          {/* PDF Edit */}
          <Route path="edit/add-page-numbers" element={<AddPageNumbersPdf />} />
          <Route path="edit/compress-pdf"     element={<CompressPdf />} />
          <Route path="edit/metadata-pdf"     element={<MetadataPdf />} />

          {/* PDF Organize */}
          <Route path="organize/delete-pages"  element={<DeletePagesPdf />} />
          <Route path="organize/extract-pages" element={<ExtractPagesPdf />} />
          <Route path="organize/merge-pdf"     element={<MergePdf />} />
          <Route path="organize/reorder-pages" element={<ReorderPagesPdf />} />
          <Route path="organize/split-pdf"     element={<SplitPdf />} />

          {/* Security */}
          <Route path="security/protect-pdf"  element={<ProtectPdf />} />
          <Route path="security/unlock-pdf"   element={<UnlockPdf />} />

          {/* AI Tools */}
          <Route path="ai/ats-checker"            element={<ATSChecker />} />
          <Route path="ai/interview-questions"    element={<InterviewQuestionGenerator />} />
          <Route path="ai/notes-generator"        element={<NotesGenerator />} />
          <Route path="ai/ocr-scanner"            element={<OcrScanner />} />
          <Route path="ai/pdf-chat"               element={<PdfChat />} />
          <Route path="ai/pdf-comparison"         element={<PdfComparison />} />
          <Route path="ai/pdf-summarizer"         element={<PdfSummarizer />} />
          <Route path="ai/pdf-text-extractor"     element={<PdfTextExtractor />} />
          <Route path="ai/pdf-translator"         element={<PdfTranslator />} />
          <Route path="ai/resume-analyzer"        element={<ResumeAnalyzer />} />
        </Route>
      </Routes>
    </Suspense>
  );
}