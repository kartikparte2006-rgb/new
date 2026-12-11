import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Layers,
  MapPin,
  Star,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  BRAND,
  COURSES,
  STUDENT_OUTCOMES,
  type Course,
  type CourseId,
} from '../data/courses';
import {
  calculateCoursePlan,
  filterOutcomesByCourse,
  formatInr,
  type LeadBookingConfirmation,
} from '../utils/leadValidation';
import { LeadBookingCard } from './LeadBookingCard';

interface CourseDetailPageProps {
  course: Course;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateCourse: (courseId: CourseId) => void;
  bookingsCount: number;
  latestBooking: LeadBookingConfirmation | null;
  onBookingCreated: (booking: LeadBookingConfirmation) => void;
}

const REVEAL = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 as const },
  transition: { duration: 0.42 },
};

export function CourseDetailPage({
  course,
  onNavigateHome,
  onNavigateCourse,
  bookingsCount,
  latestBooking,
  onBookingCreated,
}: CourseDetailPageProps) {
  const [emiMonths, setEmiMonths] = useState<6 | 9 | 12>(12);
  const [openModuleIdx, setOpenModuleIdx] = useState<number | null>(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [heroImgError, setHeroImgError] = useState(false);

  useEffect(() => {
    setOpenModuleIdx(0);
    setOpenFaqIdx(0);
    setHeroImgError(false);
  }, [course.id]);

  const plan = calculateCoursePlan(course.id, emiMonths, true);
  const courseOutcomes = filterOutcomesByCourse(STUDENT_OUTCOMES, course.id);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full overflow-x-clip">
      {/* 1. BREADCRUMB + QUICK COURSE SWITCHER */}
      <div className="w-full bg-[#F4F3FA] border-b border-slate-200/70 py-3.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-3">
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
            <span className="font-semibold text-[#111827] truncate">{course.shortTitle}</span>
          </nav>

          {/* Dedicated 3-Course Switcher */}
          <div
            className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-white rounded-2xl shadow-xs"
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

      {/* 2. FULL-WIDTH HERO SECTION */}
      <section className="w-full bg-white py-12 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
        >
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-mono font-semibold text-[#7C3AED]">
              {course.code} · {course.batchMode} · {course.level}
            </p>

            <h1 className="font-display font-bold tracking-tight text-[#111827] text-[clamp(2rem,4.2vw,3.3rem)] leading-[1.12]">
              {course.title}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              {course.heroSummary}
            </p>

            {/* Rating & Outcomes Summary */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#111827]">
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-amber-400 text-amber-500" aria-hidden="true" />
                <span className="font-mono font-semibold">{course.rating}</span>
                <span className="text-slate-500">({course.reviewCount} reviews)</span>
              </div>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span>
                Target Package:{' '}
                <strong className="font-mono bg-[#EDE9FE] text-[#4C1D95] px-2.5 py-0.5 rounded-lg">
                  {course.salaryRange}
                </strong>
              </span>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span className="font-semibold text-[#2563EB]">
                {course.seatsRemaining}/{course.seatsTotal} seats remaining
              </span>
            </div>

            {/* 4 Key Cohort Facts */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-[#F4F3FA] rounded-2xl p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Clock className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
                  <span>Duration</span>
                </div>
                <p className="mt-1 font-display font-semibold text-base text-[#111827] tabular-nums">
                  {course.durationWeeks} Weeks
                </p>
              </div>

              <div className="bg-[#F4F3FA] rounded-2xl p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Layers className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
                  <span>Lab Hours</span>
                </div>
                <p className="mt-1 font-display font-semibold text-base text-[#111827] tabular-nums">
                  {course.hoursTotal} Hrs Live
                </p>
              </div>

              <div className="bg-[#F4F3FA] rounded-2xl p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Calendar className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
                  <span>Next Cohort</span>
                </div>
                <p className="mt-1 font-display font-semibold text-base text-[#111827]">
                  {course.nextCohortDate}
                </p>
              </div>

              <div className="bg-[#EDE9FE] rounded-2xl p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#4C1D95]">
                  <Users className="w-3.5 h-3.5 text-[#7C3AED]" aria-hidden="true" />
                  <span>Batch Cap</span>
                </div>
                <p className="mt-1 font-display font-semibold text-base text-[#3B0764] tabular-nums">
                  Max {course.seatsTotal} Seats
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => scrollToSection('course-enroll')}
                className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-full px-6 py-3.5 text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
              >
                <span>Reserve Your Seat</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('course-syllabus')}
                className="inline-flex items-center gap-2 bg-[#EDE9FE] hover:bg-[#DDD6FE] text-[#3B0764] rounded-full px-6 py-3.5 text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
              >
                <span>View Syllabus</span>
              </button>
            </div>
          </div>

          {/* Course Visual Mosaic */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-[28px] overflow-hidden bg-[#F4F3FA]">
              <div className="aspect-[4/3] overflow-hidden">
                {!heroImgError ? (
                  <img
                    src={course.image}
                    alt={course.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6 text-center font-display text-2xl font-semibold text-[#2563EB]">
                    {course.title}
                  </div>
                )}
              </div>
            </div>

            <div className="bg-gradient-to-r from-[#2563EB] to-[#6D28D9] text-white rounded-[24px] p-5 sm:p-6 space-y-2">
              <p className="text-xs font-mono text-indigo-100">
                Bengaluru · Bhopal · Indore (100% Classroom Lab)
              </p>
              <p className="text-xs sm:text-sm text-indigo-50 leading-relaxed">
                <strong className="text-[#DDD6FE]">Capstone Focus:</strong>{' '}
                {course.capstoneHighlight}
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 3. WHO SHOULD JOIN + CORE TOOLS & TARGET ROLES */}
      <section className="w-full bg-[#F4F3FA] py-16">
        <motion.div
          {...REVEAL}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
          <div className="lg:col-span-6 bg-white rounded-[28px] p-7 sm:p-9 shadow-xs">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED]">
              Program Fit
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#111827]">
              Who should join this{' '}
              <span className="text-[#2563EB]">offline</span> track
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-slate-700">
              {course.whoShouldJoin.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#2563EB] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 bg-gradient-to-br from-[#2563EB] to-[#6D28D9] text-white rounded-[28px] p-7 sm:p-9 flex flex-col justify-between space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-100">
                Core Technologies &amp; Career Outcomes
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-semibold text-white">
                Tools &amp; target engineering roles
              </h2>

              <div className="mt-4">
                <p className="text-xs text-indigo-100 uppercase tracking-wider">Mastered Stack</p>
                <p className="mt-1.5 font-mono text-sm font-medium text-[#DDD6FE] leading-relaxed">
                  {course.tools.join(' · ')}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/15">
              <p className="text-xs text-indigo-100 uppercase tracking-wider">
                Placement Target Roles ({course.salaryRange})
              </p>
              <ul className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {course.targetRoles.map((role) => (
                  <li
                    key={role}
                    className="bg-white/12 rounded-xl px-3 py-2.5 text-xs font-semibold text-white"
                  >
                    {role}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 4. WEEK-BY-WEEK OFFLINE SYLLABUS */}
      <section id="course-syllabus" className="w-full bg-white py-16">
        <motion.div
          {...REVEAL}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED]">
              Structured Classroom Curriculum
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#111827]">
              Week-by-week offline syllabus ({course.durationWeeks} Weeks)
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Every module pairs instructor-led classroom theory with lab assignments and a verified milestone deliverable.
            </p>
          </div>

          <div className="space-y-3">
            {course.modules.map((mod, idx) => {
              const isOpen = openModuleIdx === idx;
              return (
                <div
                  key={mod.title}
                  className="bg-[#F4F3FA] rounded-2xl overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenModuleIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#EDE9FE]/70 transition-colors"
                  >
                    <div>
                      <span className="text-xs font-mono font-semibold text-[#2563EB] uppercase">
                        {mod.weekRange}
                      </span>
                      <h3 className="mt-0.5 font-display text-lg font-semibold text-[#111827]">
                        {mod.title}
                      </h3>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#2563EB] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-3 bg-white border-t border-slate-100 space-y-4">
                      <ul className="space-y-2 text-sm text-slate-700">
                        {mod.topics.map((topic) => (
                          <li key={topic} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className="w-4 h-4 text-[#2563EB] shrink-0 mt-1"
                              aria-hidden="true"
                            />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="bg-[#EDE9FE] rounded-xl px-4 py-3 text-xs text-[#3B0764]">
                        <span className="font-semibold uppercase tracking-wider">
                          Offline Lab Deliverable:{' '}
                        </span>
                        <span className="font-semibold">{mod.deliverable}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* 5. 3 REAL CAPSTONE PROJECTS */}
      <section className="w-full bg-[#F1EFFC] py-16">
        <motion.div
          {...REVEAL}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED]">
              Production Portfolio Builds
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#111827]">
              3 real capstones built in the {course.shortTitle} lab
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {course.capstones.map((cap, i) => (
              <motion.article
                key={cap.title}
                whileHover={{ y: -3 }}
                className={`${
                  i === 1 ? 'bg-[#2563EB] text-white' : 'bg-white text-[#111827]'
                } rounded-3xl p-6 flex flex-col justify-between shadow-xs`}
              >
                <div>
                  <p
                    className={`text-xs font-mono font-semibold ${
                      i === 1 ? 'text-[#DDD6FE]' : 'text-[#7C3AED]'
                    }`}
                  >
                    Capstone 0{i + 1}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold leading-snug">
                    {cap.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      i === 1 ? 'text-indigo-100' : 'text-slate-600'
                    }`}
                  >
                    {cap.description}
                  </p>
                </div>

                <div
                  className={`mt-5 pt-4 border-t ${
                    i === 1 ? 'border-white/15' : 'border-slate-200/70'
                  }`}
                >
                  <p className="text-xs font-mono font-medium">{cap.stack.join(' · ')}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 6. COURSE-SPECIFIC STUDENT PLACEMENTS */}
      <section className="w-full bg-white py-16">
        <motion.div
          {...REVEAL}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-2xl mb-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED]">
              Verified Alumni Outcomes
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#111827]">
              {course.shortTitle} placement stories
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {courseOutcomes.map((item) => (
              <article
                key={item.id}
                className="bg-[#F4F3FA] rounded-3xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#2563EB]">{item.courseLabel}</span>
                    <span className="font-mono font-semibold text-[#4C1D95] bg-[#EDE9FE] px-2.5 py-0.5 rounded-lg tabular-nums">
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
        </motion.div>
      </section>

      {/* 7. TUITION CALCULATOR + PRE-LOCKED SEAT RESERVATION FORM */}
      <section id="course-enroll" className="w-full bg-[#F4F3FA] py-16">
        <motion.div
          {...REVEAL}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Tuition & Zero-Cost EMI Breakdown */}
          <div className="lg:col-span-5 bg-white rounded-[28px] p-7 sm:p-8 space-y-6 shadow-xs">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED]">
                Transparent Fees &amp; Zero-Cost EMI
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#111827]">
                Enroll in {course.shortTitle}
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Includes {course.hoursTotal} hours of offline classroom mentoring, 6 mock interviews, and full placement support.
              </p>
            </div>

            <div className="bg-[#F4F3FA] rounded-2xl p-5 space-y-4">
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
                            : 'bg-white text-slate-700 hover:bg-[#EDE9FE] hover:text-[#4C1D95]'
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
                  <span className="text-xs font-semibold text-[#3B0764]">
                    Zero-Cost Monthly EMI ({emiMonths} mo)
                  </span>
                  <span className="font-mono text-lg font-bold text-[#4C1D95] tabular-nums">
                    {formatInr(plan.monthlyEmiInr)}/mo
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-500 font-medium flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
              <span>
                Campuses open {BRAND.hours} · Next cohort begins{' '}
                <strong className="text-[#111827]">{course.nextCohortDate}</strong>
              </span>
            </p>
          </div>

          {/* Pre-Locked Lead Form */}
          <div className="lg:col-span-7">
            <LeadBookingCard
              selectedCourseId={course.id}
              onCourseChange={onNavigateCourse}
              lockCourse={true}
              bookingsCount={bookingsCount}
              latestBooking={latestBooking}
              onBookingCreated={onBookingCreated}
              title={`Reserve Your ${course.shortTitle} Offline Demo`}
            />
          </div>
        </motion.div>
      </section>

      {/* 8. COURSE-SPECIFIC FAQS */}
      <section className="w-full bg-white py-16">
        <motion.div
          {...REVEAL}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED]">
              {course.shortTitle} FAQs
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#111827]">
              Frequently asked questions
            </h2>
          </div>

          <div className="space-y-3">
            {course.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.question}
                  className="bg-[#F4F3FA] rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#EDE9FE]/70 transition-colors"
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
                    <div className="px-6 pb-5 pt-2 text-sm text-slate-600 leading-relaxed bg-white border-t border-slate-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      </section>
    </div>
  );
}
