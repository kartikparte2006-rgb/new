import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { COURSES, type CourseId } from '../data/courses';
import type { AppRoute } from '../utils/leadValidation';

interface NavbarProps {
  route: AppRoute;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateCourse: (courseId: CourseId) => void;
  onBookClick: () => void;
}

export function Navbar({
  route,
  onNavigateHome,
  onNavigateCourse,
  onBookClick,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onNavigateHome('top')}
          className="font-display text-2xl font-bold tracking-tight text-[#111827] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
        >
          Learn<span className="text-[#2563EB]">Mize</span>
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => onNavigateHome('top')}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#2563EB] ${
              route.page === 'home' ? 'text-[#2563EB] font-semibold' : ''
            }`}
          >
            Home
          </button>
          {COURSES.map((course) => {
            const isActive = route.page === 'course' && route.courseId === course.id;
            return (
              <button
                key={course.id}
                type="button"
                onClick={() => onNavigateCourse(course.id)}
                className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#2563EB] ${
                  isActive
                    ? 'text-[#2563EB] font-semibold underline underline-offset-8 decoration-2 decoration-[#8B5CF6]'
                    : ''
                }`}
              >
                {course.shortTitle}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => onNavigateHome('outcomes')}
            className="whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#2563EB]"
          >
            Outcomes
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-full px-5 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <span>Book Free Demo</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#F4F3FA] text-[#111827] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-2 shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateHome('top');
              }}
              className="py-2.5 text-left text-sm font-medium text-[#111827] hover:text-[#2563EB]"
            >
              Home
            </button>
            {COURSES.map((course) => (
              <button
                key={course.id}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigateCourse(course.id);
                }}
                className="py-2.5 text-left text-sm font-medium text-[#111827] hover:text-[#2563EB]"
              >
                {course.title}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateHome('outcomes');
              }}
              className="py-2.5 text-left text-sm font-medium text-[#111827] hover:text-[#2563EB]"
            >
              Student Outcomes
            </button>
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookClick();
            }}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-full px-5 py-3 text-xs font-semibold transition-colors"
          >
            <span>Book Free Demo</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </header>
  );
}
