import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Code2,
  Cpu,
  MapPin,
  Star,
  Terminal,
} from 'lucide-react';
import {
  BRAND,
  COURSES,
  STUDENT_OUTCOMES,
  type Course,
  type CourseId,
} from '../data/courses';
import {
  JAVA_COMPLEXITY_BENCHMARKS,
  JAVA_DSA_HIGHLIGHTS,
  JAVA_DSA_MENTORS,
  JAVA_DSA_OVERVIEW_ITEMS,
  JAVA_DSA_PROJECT_TABS,
  JAVA_DSA_TRACKS,
  type DsaProjectCategory,
  type DsaTrackPath,
} from '../data/javaDsaData';
import {
  calculateCoursePlan,
  filterOutcomesByCourse,
  formatInr,
  type LeadBookingConfirmation,
} from '../utils/leadValidation';
import { LeadBookingCard } from './LeadBookingCard';

interface JavaDsaPageProps {
  course: Course;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateCourse: (courseId: CourseId) => void;
  bookingsCount: number;
  latestBooking: LeadBookingConfirmation | null;
  onBookingCreated: (booking: LeadBookingConfirmation) => void;
}

const SECTION_LINKS = [
  { id: 'dsa-overview', label: 'Overview' },
  { id: 'dsa-highlights', label: 'Highlights' },
  { id: 'dsa-curriculum', label: 'Curriculum' },
  { id: 'dsa-projects', label: 'Projects' },
  { id: 'dsa-mentors', label: 'Mentors & Outcomes' },
  { id: 'course-enroll', label: 'Tuition & EMI' },
  { id: 'dsa-faq', label: 'FAQs' },
];

export function JavaDsaPage({
  course,
  onNavigateHome,
  onNavigateCourse,
  bookingsCount,
  latestBooking,
  onBookingCreated,
}: JavaDsaPageProps) {
  const [openOverviewIdx, setOpenOverviewIdx] = useState<number | null>(0);
  const [selectedTrackId, setSelectedTrackId] = useState<DsaTrackPath['id']>('beginner');
  const [selectedModuleIdx, setSelectedModuleIdx] = useState<number>(0);
  const [selectedProjectTab, setSelectedProjectTab] =
    useState<DsaProjectCategory['id']>('engines');
  const [emiMonths, setEmiMonths] = useState<6 | 9 | 12>(12);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [whiteboardImgErr, setWhiteboardImgErr] = useState(false);
  const [labImgErr, setLabImgErr] = useState(false);

  useEffect(() => {
    setSelectedModuleIdx(0);
  }, [selectedTrackId]);

  const activeTrack =
    JAVA_DSA_TRACKS.find((t) => t.id === selectedTrackId) ?? JAVA_DSA_TRACKS[0];
  const activeModule = activeTrack.modules[selectedModuleIdx] ?? activeTrack.modules[0];
  const activeProjectCategory =
    JAVA_DSA_PROJECT_TABS.find((tab) => tab.id === selectedProjectTab) ??
    JAVA_DSA_PROJECT_TABS[0];

  const plan = calculateCoursePlan(course.id, emiMonths, true);
  const javaOutcomes = filterOutcomesByCourse(STUDENT_OUTCOMES, 'java-dsa');

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="py-6 sm:py-8 space-y-8 sm:space-y-10">
      {/* 1. BREADCRUMB + 3-COURSE SWITCHER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl px-5 py-3.5 shadow-[0_6px_20px_-10px_rgba(15,23,42,0.06)] flex flex-col md:flex-row md:items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500">
            <button
              type="button"
              onClick={() => onNavigateHome('top')}
              className="hover:text-[#2563EB] font-medium cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onNavigateHome('courses')}
              className="hover:text-[#2563EB] font-medium cursor-pointer"
            >
              Courses
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            <span className="font-semibold text-[#111827] truncate">{course.title}</span>
          </nav>

          <div
            className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-[#EFF2F6] rounded-2xl"
            aria-label="Switch course page"
          >
            {COURSES.map((item) => {
              const active = item.id === course.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigateCourse(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#2563EB] text-white shadow-sm'
                      : 'text-slate-600 hover:text-[#111827]'
                  }`}
                >
                  {item.shortTitle}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. CLEAN PRESENTATION ENGINEERING HERO + INLINE DEMO REGISTRATION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[32px] shadow-[0_14px_40px_-14px_rgba(15,23,42,0.08)] p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
            {/* Left Column: Soft Cobalt/Light Pitch */}
            <div className="lg:col-span-6 bg-[#2563EB] text-white rounded-[28px] p-6 sm:p-8 space-y-4 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 -bottom-10 text-white/10 font-display text-[170px] leading-none font-bold select-none"
              >
                ↗
              </div>

              <p className="relative text-xs font-mono text-[#EDE9FE]">
                {course.code} · {course.batchMode} · {course.level}
              </p>

              <h1 className="relative font-display font-semibold tracking-tight text-white text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.15]">
                Master Java &amp; Data Structures for{' '}
                <span className="bg-[#EDE9FE] text-[#111827] px-2.5 py-0.5 rounded-xl inline-block">
                  SDE Interviews
                </span>
              </h1>

              <p className="relative text-sm text-blue-50 leading-relaxed max-w-xl">
                {course.heroSummary}
              </p>

              <ul className="relative space-y-2 text-xs sm:text-sm text-white">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#EDE9FE] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Daily glass-whiteboard recursion, tree, graph &amp; DP dry-runs in Java 21
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#EDE9FE] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    400+ pattern-tagged problems + 20 Saturday 90-minute proctored campus contests
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#EDE9FE] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Java Spring Boot microservices + 6 simulated Tier-1 SDE whiteboard rounds
                  </span>
                </li>
              </ul>

              {/* Metrics Strip */}
              <div className="relative grid grid-cols-3 gap-2.5 pt-1">
                <div className="bg-white/12 rounded-2xl px-3 py-2.5">
                  <div className="flex items-center gap-1 text-[11px] text-blue-100">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" aria-hidden="true" />
                    <span>Rating</span>
                  </div>
                  <p className="mt-0.5 font-display font-semibold text-sm text-white tabular-nums">
                    {course.rating} ({course.reviewCount})
                  </p>
                </div>

                <div className="bg-white/12 rounded-2xl px-3 py-2.5">
                  <p className="text-[11px] text-blue-100">Next Cohort</p>
                  <p className="mt-0.5 font-display font-semibold text-sm text-[#EDE9FE]">
                    {course.nextCohortDate}
                  </p>
                </div>

                <div className="bg-white/12 rounded-2xl px-3 py-2.5">
                  <p className="text-[11px] text-blue-100">Target CTC</p>
                  <p className="mt-0.5 font-display font-semibold text-sm text-white tabular-nums">
                    {course.salaryRange}
                  </p>
                </div>
              </div>

              <div className="relative flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToSection('dsa-curriculum')}
                  className="inline-flex items-center gap-2 bg-[#EDE9FE] hover:bg-[#DDD6FE] text-[#111827] rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
                >
                  <span>Explore Track Syllabus</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="text-xs font-mono text-blue-100">
                  {course.seatsRemaining}/{course.seatsTotal} seats remaining
                </span>
              </div>
            </div>

            {/* Right Column: Clean Borderless Registration Form */}
            <div className="lg:col-span-6">
              <LeadBookingCard
                selectedCourseId="java-dsa"
                onCourseChange={onNavigateCourse}
                lockCourse={true}
                bookingsCount={bookingsCount}
                latestBooking={latestBooking}
                onBookingCreated={onBookingCreated}
                title="Book Free Java + DSA Demo Class"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. IN-PAGE SECTION JUMP BAR */}
      <nav aria-label="Java + DSA page sections" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl px-4 py-2.5 shadow-[0_6px_20px_-10px_rgba(15,23,42,0.06)] overflow-x-auto">
          <div className="flex items-center gap-1 sm:gap-2 min-w-max">
            {SECTION_LINKS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                className="px-3.5 py-1.5 rounded-xl text-xs font-medium text-slate-600 hover:text-[#2563EB] hover:bg-[#EFF2F6] cursor-pointer transition-colors whitespace-nowrap"
              >
                {sec.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* 4. DSA OVERVIEW ACCORDION + WHITEBOARD LAB VISUAL */}
      <section id="dsa-overview" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[32px] shadow-[0_14px_40px_-14px_rgba(15,23,42,0.07)] p-7 sm:p-12">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              01. Program Architecture
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#111827]">
              Why Java &amp; Data Structures{' '}
              <span className="bg-[#EDE9FE] px-2.5 py-0.5 rounded-xl inline-block">
                matter
              </span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Built to take you from foundational Java OOP syntax to tracing complex Graph and Dynamic Programming state machines under interview pressure.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Accordion */}
            <div className="lg:col-span-6 space-y-3">
              {JAVA_DSA_OVERVIEW_ITEMS.map((item, idx) => {
                const isOpen = openOverviewIdx === idx;
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl overflow-hidden transition-colors ${
                      isOpen ? 'bg-[#EFF2F6]' : 'bg-[#F5F7FA] hover:bg-[#EFF2F6]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenOverviewIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="font-display font-semibold text-sm sm:text-base text-[#111827]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#2563EB] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-6 pt-3 bg-white border-t border-slate-100 space-y-3.5">
                        <p className="text-sm text-slate-600 leading-relaxed">{item.summary}</p>
                        <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                          {item.keyTakeaways.map((point) => (
                            <li key={point} className="flex items-start gap-2.5">
                              <CheckCircle2
                                className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Whiteboard Photo & Complexity Reference */}
            <div className="lg:col-span-6 space-y-5">
              <div className="rounded-[24px] overflow-hidden bg-[#EFF2F6]">
                <div className="aspect-[16/10] overflow-hidden">
                  {!whiteboardImgErr ? (
                    <img
                      src={course.image}
                      alt={course.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setWhiteboardImgErr(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-6 text-center font-display text-2xl font-semibold text-[#2563EB]">
                      LearnMize Java &amp; DSA Whiteboard Lab
                    </div>
                  )}
                </div>
                <div className="px-5 py-3.5 bg-[#111827] text-white flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-medium text-[#EDE9FE]">
                    Live Whiteboard Lab · Bengaluru · Bhopal · Indore
                  </span>
                  <span className="text-slate-300">Max 25 students · Daily code checks</span>
                </div>
              </div>

              <div className="bg-[#EFF2F6] rounded-2xl p-5">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#2563EB]">
                    Core Interview Complexity Benchmarks
                  </p>
                  <Cpu className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  {JAVA_COMPLEXITY_BENCHMARKS.map((row) => (
                    <div
                      key={row.pattern}
                      className="bg-white rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-[#111827]">{row.pattern}</p>
                        <p className="text-slate-500">{row.useCase}</p>
                      </div>
                      <div className="text-right font-mono font-semibold tabular-nums">
                        <span className="text-[#2563EB]">{row.time}</span>
                        <span className="text-slate-300 mx-1.5">·</span>
                        <span className="text-[#111827]">{row.space}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. KEY PROGRAM HIGHLIGHTS (01 - 06) + SATURDAY PROCTORED LAB */}
      <section id="dsa-highlights" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[32px] shadow-[0_14px_40px_-14px_rgba(15,23,42,0.07)] p-7 sm:p-12 space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              02. Offline Coaching Advantage
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#111827]">
              Key highlights of the Java + DSA program
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Six classroom mechanisms designed to replace passive video watching with deliberate, daily algorithmic practice.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {JAVA_DSA_HIGHLIGHTS.map((item, idx) => (
              <article
                key={item.number}
                className={`${
                  idx === 3 ? 'bg-[#EDE9FE]' : 'bg-[#EFF2F6]'
                } rounded-3xl p-6 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-2xl font-semibold text-[#2563EB] tabular-nums">
                      {item.number}
                    </span>
                    <span className="font-mono text-xs font-medium text-slate-600">
                      {item.metric}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Lab Banner */}
          <div className="bg-[#F5F7FA] rounded-[28px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto lg:h-full bg-[#EFF2F6] overflow-hidden">
              {!labImgErr ? (
                <img
                  src="/src/assets/images/hero_coding_studio_1796888064191.jpg"
                  alt="LearnMize Java algorithm notebook and workstation setup during a Saturday timed coding contest"
                  referrerPolicy="no-referrer"
                  onError={() => setLabImgErr(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full min-h-[220px] flex items-center justify-center p-6 font-display text-xl font-semibold text-[#2563EB]">
                  Saturday 90-Minute Coding Lab
                </div>
              )}
            </div>

            <div className="lg:col-span-7 p-6 sm:p-9 space-y-4">
              <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#2563EB]">
                Target Roles · {course.salaryRange}
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#111827]">
                Built for campus freshers &amp; working developers alike
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every learner graduates with a verified problem portfolio, clean OOP machine-coding fluency, and Java Spring Boot API experience across three target career profiles:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                {course.targetRoles.map((role) => (
                  <div
                    key={role}
                    className="bg-white rounded-xl px-3.5 py-2.5 text-xs font-semibold text-[#111827]"
                  >
                    {role}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE CURRICULUM BY TRACK (Beginner / Intermediate / SDE-Switch) */}
      <section id="dsa-curriculum" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[32px] shadow-[0_14px_40px_-14px_rgba(15,23,42,0.07)] p-7 sm:p-12 space-y-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              03. Structured Classroom Paths
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#111827]">
              Choose your pace: Beginner, Intermediate, or SDE-Switch
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Select a track below and click any module to inspect the classroom topics, offline lab deliverable, and Java tools covered.
            </p>
          </div>

          {/* Path Tabs */}
          <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Java DSA learning paths">
            {JAVA_DSA_TRACKS.map((track) => {
              const active = track.id === selectedTrackId;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTrackId(track.id)}
                  className={`px-5 py-3 rounded-2xl text-left cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#2563EB] text-white shadow-sm'
                      : 'bg-[#EFF2F6] text-[#111827] hover:bg-slate-200/70'
                  }`}
                >
                  <div className="font-display font-semibold text-sm">{track.label}</div>
                  <div
                    className={`font-mono text-xs ${
                      active ? 'text-[#EDE9FE]' : 'text-slate-500'
                    }`}
                  >
                    {track.durationBadge}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Track Summary Strip */}
          <div className="bg-[#EFF2F6] rounded-2xl px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <p className="text-sm text-slate-700">{activeTrack.audience}</p>
            <span className="font-mono text-xs font-semibold text-[#2563EB] whitespace-nowrap">
              {activeTrack.problemTarget}
            </span>
          </div>

          {/* Interactive Module Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Module Selector List */}
            <div className="lg:col-span-5 space-y-2.5">
              {activeTrack.modules.map((mod, idx) => {
                const isSelected = idx === selectedModuleIdx;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setSelectedModuleIdx(idx)}
                    aria-pressed={isSelected}
                    className={`w-full text-left rounded-2xl p-4 sm:p-5 cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-[#EDE9FE] text-[#111827]'
                        : 'bg-[#F5F7FA] hover:bg-[#EFF2F6] text-[#111827]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-mono font-semibold text-[#2563EB]">
                      <span>
                        {mod.code} · {mod.weekRange}
                      </span>
                      <span className="text-slate-600">{mod.hoursLabel}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-base sm:text-lg font-semibold">
                      {mod.title}
                    </h3>
                  </button>
                );
              })}
            </div>

            {/* Right Selected Module Detail Card */}
            <div className="lg:col-span-7 bg-[#F5F7FA] rounded-[24px] p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono font-semibold text-[#2563EB]">
                  <span>
                    {activeTrack.label} · {activeModule.code} · {activeModule.weekRange}
                  </span>
                  <span className="text-slate-600 tabular-nums">{activeModule.hoursLabel}</span>
                </div>
                <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold text-[#111827]">
                  {activeModule.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {activeModule.overview}
                </p>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Core Topics &amp; Whiteboard Practice
                </p>
                {activeModule.learningPoints.map((pt) => (
                  <div
                    key={pt.step}
                    className="bg-white rounded-2xl p-4 flex items-start gap-3.5"
                  >
                    <span className="font-mono font-semibold text-sm text-[#2563EB] shrink-0 pt-0.5 tabular-nums">
                      {pt.step}
                    </span>
                    <div>
                      <h4 className="font-semibold text-sm text-[#111827]">{pt.heading}</h4>
                      <p className="mt-0.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {pt.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-[#F1EFFC] rounded-2xl p-4 space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#111827]">
                  Offline Lab Milestone Deliverable
                </p>
                <p className="text-sm font-semibold text-[#111827]">{activeModule.deliverable}</p>
              </div>

              <div className="pt-2 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="font-mono font-medium text-slate-600">
                  Stack: {activeModule.tools.join(' · ')}
                </span>
                <button
                  type="button"
                  onClick={() => scrollToSection('course-enroll')}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#2563EB] hover:underline cursor-pointer"
                >
                  <span>Reserve demo for {activeTrack.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. JAVA & DSA ENGINEERING PROJECTS SHOWCASE */}
      <section id="dsa-projects" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[32px] shadow-[0_14px_40px_-14px_rgba(15,23,42,0.07)] p-7 sm:p-12 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                04. Real-World Builds
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#111827]">
                Production Java &amp; algorithmic projects
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Prove your engineering depth with thread-safe Java cores, graph-powered Spring Boot APIs, and a 400-problem portfolio.
              </p>
            </div>

            <div
              className="inline-flex flex-wrap gap-1.5 p-1 bg-[#EFF2F6] rounded-2xl"
              role="tablist"
              aria-label="Java DSA project tracks"
            >
              {JAVA_DSA_PROJECT_TABS.map((tab) => {
                const active = tab.id === selectedProjectTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedProjectTab(tab.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#2563EB] text-white shadow-sm'
                        : 'text-slate-600 hover:text-[#111827]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-[#EFF2F6] rounded-2xl px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-display font-semibold text-base sm:text-lg text-[#111827]">
                {activeProjectCategory.headline}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">{activeProjectCategory.summary}</p>
            </div>
            <Code2 className="w-6 h-6 text-[#2563EB] shrink-0 hidden sm:block" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeProjectCategory.projects.map((proj, idx) => (
              <article
                key={proj.title}
                className={`${
                  idx === 0 ? 'bg-[#F5F7FA] text-[#111827]' : 'bg-[#2563EB] text-white'
                } rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-5`}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono font-semibold">
                    <span className={idx === 0 ? 'text-[#2563EB]' : 'text-[#EDE9FE]'}>
                      {proj.code}
                    </span>
                    <span
                      className={
                        idx === 0
                          ? 'bg-white px-2.5 py-1 rounded-lg text-[#111827]'
                          : 'bg-white/15 px-2.5 py-1 rounded-lg text-white'
                      }
                    >
                      {proj.complexityGuarantee}
                    </span>
                  </div>

                  <h4 className="font-display text-xl font-semibold">{proj.title}</h4>

                  <p
                    className={`text-sm leading-relaxed ${
                      idx === 0 ? 'text-slate-600' : 'text-blue-100'
                    }`}
                  >
                    {proj.description}
                  </p>

                  <ul className="space-y-2 pt-1 text-xs sm:text-sm">
                    {proj.architectureSteps.map((step) => (
                      <li key={step} className="flex items-start gap-2.5">
                        <Terminal
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            idx === 0 ? 'text-[#2563EB]' : 'text-[#EDE9FE]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`pt-4 border-t text-xs font-mono font-medium ${
                    idx === 0 ? 'border-slate-200/70 text-slate-600' : 'border-white/15 text-blue-100'
                  }`}
                >
                  {proj.stack.join(' · ')}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. MENTORS & VERIFIED JAVA OUTCOMES */}
      <section id="dsa-mentors" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[32px] shadow-[0_14px_40px_-14px_rgba(15,23,42,0.07)] p-7 sm:p-12 space-y-10">
          {/* Mentors */}
          <div>
            <div className="max-w-2xl mb-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                05. Offline Whiteboard Faculty &amp; Alumni
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#111827]">
                Learn side-by-side with Java practitioners
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {JAVA_DSA_MENTORS.map((mentor) => (
                <article
                  key={mentor.id}
                  className="bg-[#EFF2F6] rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono font-semibold text-[#2563EB]">
                        {mentor.experience}
                      </span>
                      <Award className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-2 font-display text-xl font-semibold text-[#111827]">
                      {mentor.name}
                    </h3>
                    <p className="text-xs font-medium text-slate-600 mt-0.5">
                      {mentor.title} · {mentor.focus}
                    </p>
                    <p className="mt-3 text-sm text-slate-700 leading-relaxed">{mentor.bio}</p>
                  </div>

                  <div className="bg-white rounded-2xl p-4 text-xs text-[#111827]">
                    <span className="font-semibold text-[#2563EB] block mb-0.5">
                      Whiteboard Coaching Rule:
                    </span>
                    &ldquo;{mentor.whiteboardNote}&rdquo;
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Alumni Outcomes */}
          <div className="pt-8 border-t border-slate-100">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#111827]">
                  Verified Java + DSA career transitions
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Graduates moving from QA, support, and campus cohorts into backend SDE roles.
                </p>
              </div>
              <button
                type="button"
                onClick={() => scrollToSection('course-enroll')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline cursor-pointer"
              >
                <span>Join the Next Cohort</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {javaOutcomes.map((item) => (
                <article
                  key={item.id}
                  className="bg-[#F5F7FA] rounded-3xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#2563EB]">{item.courseLabel}</span>
                      <span className="font-mono font-semibold text-[#111827] bg-[#EDE9FE] px-2 py-0.5 rounded-lg tabular-nums">
                        {item.packageJump}
                      </span>
                    </div>
                    <blockquote className="mt-3 text-sm text-slate-700 leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200/70">
                    <p className="font-semibold text-sm text-[#111827]">{item.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {item.previousBackground} →{' '}
                      <strong className="text-[#111827]">{item.placedRole}</strong> at {item.company}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. TUITION BREAKDOWN + PRE-LOCKED ENROLLMENT */}
      <section id="course-enroll" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-white rounded-[32px] shadow-[0_14px_40px_-14px_rgba(15,23,42,0.07)] p-7 sm:p-8 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                06. Program Tuition &amp; Scholarship
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#111827]">
                Enroll in {course.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Includes {course.hoursTotal} hours of offline whiteboard coaching, 20 Saturday proctored contests, 6 mock SDE rounds, and placement support.
              </p>
            </div>

            <div className="bg-[#EFF2F6] rounded-2xl p-5 space-y-4">
              <div>
                <p className="text-xs font-semibold text-[#111827] mb-2">
                  Select Zero-Cost EMI Tenure
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {([6, 9, 12] as const).map((months) => {
                    const active = emiMonths === months;
                    return (
                      <button
                        key={months}
                        type="button"
                        onClick={() => setEmiMonths(months)}
                        aria-pressed={active}
                        className={`py-2 px-3 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                          active
                            ? 'bg-[#2563EB] text-white shadow-sm'
                            : 'bg-white text-slate-700 hover:bg-[#EDE9FE] hover:text-[#111827]'
                        }`}
                      >
                        {months} Months
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2 text-sm pt-2 border-t border-slate-200/70">
                <div className="flex justify-between">
                  <span className="text-slate-600">Standard Program Fee</span>
                  <span className="font-mono font-medium text-slate-800 tabular-nums">
                    {formatInr(plan.tuitionFeeInr)}
                  </span>
                </div>
                <div className="flex justify-between text-[#7C3AED] font-semibold">
                  <span>Early Campus-Visit Scholarship</span>
                  <span className="font-mono tabular-nums">
                    −{formatInr(plan.earlySeatSavingsInr)}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-200 font-semibold text-[#111827]">
                  <span>Net Offline Tuition</span>
                  <span className="font-mono text-[#2563EB] tabular-nums">
                    {formatInr(plan.netFeeInr)}
                  </span>
                </div>
                <div className="flex justify-between items-baseline bg-[#EDE9FE] rounded-xl p-3 mt-2">
                  <span className="text-xs font-semibold text-[#111827]">
                    Zero-Cost Monthly EMI ({emiMonths} mo)
                  </span>
                  <span className="font-mono text-lg font-bold text-[#111827] tabular-nums">
                    {formatInr(plan.monthlyEmiInr)}/mo
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-[#F5F7FA] rounded-2xl p-4 text-xs text-slate-600 space-y-1">
              <p className="font-semibold text-[#111827] flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                <span>Offline Campuses · {BRAND.hours}</span>
              </p>
              <p>Bengaluru (Indiranagar) · Bhopal (MP Nagar) · Indore (Madhumilan Square)</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <LeadBookingCard
              selectedCourseId="java-dsa"
              onCourseChange={onNavigateCourse}
              lockCourse={true}
              bookingsCount={bookingsCount}
              latestBooking={latestBooking}
              onBookingCreated={onBookingCreated}
              title="Lock Your Java + DSA Offline Seat"
            />
          </div>
        </div>
      </section>

      {/* 10. JAVA + DSA FAQS */}
      <section id="dsa-faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
        <div className="text-center mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            07. Java + DSA Admissions FAQ
          </p>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#111827]">
            Frequently asked questions
          </h2>
        </div>

        <div className="space-y-3">
          {course.faqs.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={faq.question}
                className="bg-white rounded-2xl shadow-[0_6px_20px_-8px_rgba(15,23,42,0.06)] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#F8FAFC] transition-colors"
                >
                  <span className="font-semibold text-sm sm:text-base text-[#111827]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#2563EB] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-2 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
