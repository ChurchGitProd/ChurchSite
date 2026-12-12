'use client';

import Link from 'next/link';
import { CheckCircle2, Circle, Download, FileText } from 'lucide-react';
import { useCourseProgress } from '@/lib/useCourseProgress';
import ReadPdfLink from '@/components/common/ReadPdfLink';
import DownloadButton from '@/components/common/DownloadButton';
import { isValidPdfUrl } from '@/lib/media';

export interface LessonCardData {
  slug: string;
  title: string;
  reference: string;
  division: string;
  genre?: string | null;
  teacher: string;
  description: string;
  pdfFile?: string | null;
  language?: string | null;
}

interface LessonCardProps {
  lesson: LessonCardData;
}

export default function LessonCard({ lesson }: LessonCardProps) {
  const { isCompleted, toggleLesson, mounted } = useCourseProgress();
  const completed = mounted && isCompleted(lesson.slug);
  const hasPdf = isValidPdfUrl(lesson.pdfFile);
  const safeFilename = `${(lesson.slug.split('/').pop() || 'lesson').replace(/[^a-zA-Z0-9_-]/g, '-')}.pdf`;

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-md transition-all flex flex-col justify-between p-5 space-y-4">
      <div className="space-y-2.5">
        <div className="flex justify-between items-center gap-2 text-[10px] text-muted-foreground font-semibold">
          <div className="flex items-center gap-1.5 flex-wrap">
            {lesson.language && (
              <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-primary text-primary-foreground shadow-sm">
                {lesson.language}
              </span>
            )}
            {lesson.genre && (
              <span className="text-[9px] font-semibold text-primary uppercase px-1.5 py-0.5 bg-primary/10 rounded border border-primary/20">
                {lesson.genre}
              </span>
            )}
            <span className="text-tertiary uppercase tracking-wider">
              {lesson.division}
            </span>
          </div>
          <button
            type="button"
            onClick={() => toggleLesson(lesson.slug)}
            aria-pressed={completed}
            title={completed ? 'Mark as incomplete' : 'Mark lesson complete'}
            aria-label={completed ? 'Mark lesson incomplete' : 'Mark lesson complete'}
            className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide transition-colors cursor-pointer shrink-0 ${
              completed ? 'text-emerald-600' : 'text-muted-foreground hover:text-tertiary'
            }`}
          >
            {completed ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Done</span>
              </>
            ) : (
              <>
                <Circle className="w-4 h-4" />
                <span>In progress</span>
              </>
            )}
          </button>
        </div>

        {lesson.reference && (
          <div className="text-[11px] font-semibold text-muted-foreground">
            {lesson.reference}
          </div>
        )}

        <h3 className="text-base font-heading font-bold text-primary leading-snug">
          <Link
            href={`/lessons/${lesson.slug}`}
            className="hover:text-tertiary transition-colors"
          >
            {lesson.title}
          </Link>
        </h3>
        <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
          {lesson.description}
        </p>
      </div>

      <div className="pt-3 border-t border-border/60 flex items-center justify-between gap-2 text-xs text-muted-foreground">
        <span className="truncate">{lesson.teacher || 'Jesus Loves Ministry'}</span>
        <div className="flex items-center gap-3 shrink-0">
          {hasPdf && (
            <DownloadButton
              file={lesson.pdfFile || undefined}
              filename={safeFilename}
              title="Download Lesson PDF"
              ariaLabel={`Download ${lesson.title} PDF`}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-tertiary hover:text-primary transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>PDF</span>
            </DownloadButton>
          )}
          <ReadPdfLink
            pdfFile={lesson.pdfFile}
            className="inline-flex items-center gap-1 text-primary font-semibold hover:underline"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Read Lesson</span>
          </ReadPdfLink>
        </div>
      </div>
    </div>
  );
}
