import { useState, useRef } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock,
  Code2,
  Cpu,
  Database,
  Globe,
  MapPin,
  Star,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  BRAND,
  COURSES,
  FAQS,
  STUDENT_OUTCOMES,
  type CourseId,
} from '../data/courses';
import {
  filterOutcomesByCourse,
  formatInr,
  type LeadBookingConfirmation,
} from '../utils/leadValidation';
import { LeadBookingCard } from './LeadBookingCard';

interface HomePageProps {
  selectedCourseId: CourseId;
  onCourseChange: (courseId: CourseId) => void;
  onNavigateCourse: (courseId: CourseId) => void;
  bookingsCount: number;
  latestBooking: LeadBookingConfirmation | null;
  onBookingCreated: (booking: LeadBookingConfirmation) => void;
}

const FEATURED_LEARN_CARDS: {
  courseId: CourseId;
  levelBadge: string;
  image: string;
  alt: string;
  instructorName: string;
  instructorRole: string;
  instructorAvatar: string;
  learners: string;
  hours: string;
  keySummary: string;
}[] = [
  {
    courseId: 'data-science-genai',
    levelBadge: 'Beginner to Applied',
    image: '/src/assets/images/marketian_course_data_1796889952793.jpg',
    alt: 'Indian mentor and student analyzing RAG vector pipelines and Power BI charts in the LearnMize offline lab',
    instructorName: 'Vikramaditya Rao',
    instructorRole: 'Lead Data & Gen AI Faculty',
    instructorAvatar: '/src/assets/images/mentor_avatar_vikram.jpg',
    learners: '3,420 Learners',
    hours: '360 Hours',
    keySummary:
      'Master Python, SQL, Power BI dashboards, predictive machine learning, and enterprise RAG Generative AI pipelines inside an offline lab.',
  },
  {
    courseId: 'fullstack-genai',
    levelBadge: 'Production Track',
    image: '/src/assets/images/campus_mentor_session_1796897567361.jpg',
    alt: 'Indian engineering architect mentoring learners on React, APIs, and database architecture inside LearnMize classroom',
    instructorName: 'Nandini Kulkarni',
    instructorRole: 'Principal Full Stack Architect',
    instructorAvatar: '/src/assets/images/mentor_avatar_nandini.jpg',
    learners: '2,890 Learners',
    hours: '420 Hours',
    keySummary:
      'Build scalable TypeScript, React, Next.js, Node.js, and PostgreSQL web apps powered by live AI workflows and AWS deployment.',
  },
  {
    courseId: 'java-dsa',
    levelBadge: 'SDE Interview Prep',
    image: '/src/assets/images/career_mock_interview_1796896858453.jpg',
    alt: 'Indian software developer explaining microservices and Java system architecture on a glass whiteboard at LearnMize',
    instructorName: 'Raghavendra Joshi',
    instructorRole: 'Staff DSA & Java Mentor',
    instructorAvatar: '/src/assets/images/mentor_avatar_raghav.jpg',
    learners: '4,180 Learners',
    hours: '300 Hours',
    keySummary:
      'Master Core Java 21, Trees, Graphs, Dynamic Programming, 400+ coding problems, and Spring Boot backend APIs with daily whiteboard drills.',
  },
];

const CAMPUS_GALLERY = [
  {
    key: 'gallery-pod',
    src: '/src/assets/images/learnmize_studio_pod.jpg',
    alt: 'LearnMize glass-walled counseling and career mentorship pod with learners',
    label: 'Glass Counseling Lounge',
  },
  {
    key: 'gallery-corridor',
    src: '/src/assets/images/learnmize_studio_corridor.jpg',
    alt: 'LearnMize signature wave-ceiling corridor and studio reception entrance',
    label: 'LearnMize Studio Entrance',
  },
  {
    key: 'gallery-facade',
    src: '/src/assets/images/learnmize_studio_facade.jpg',
    alt: 'LearnMize main offline coaching campus building storefront and illuminated lobby',
    label: 'Main Coaching Campus',
  },
  {
    key: 'gallery-hall',
    src: '/src/assets/images/campus_bengaluru_hall_1796897565529.jpg',
    alt: 'Sunlit LearnMize offline workstation classroom with dual monitors',
    label: 'Dual-Monitor Lab Studio',
  },
  {
    key: 'gallery-session',
    src: '/src/assets/images/campus_mentor_session_1796897567361.jpg',
    alt: 'Senior engineering mentor teaching software architecture inside LearnMize classroom',
    label: 'Live Architecture Room',
  },
];

const COURSE_ICONS: Record<CourseId, typeof Database> = {
  'data-science-genai': Database,
  'fullstack-genai': Code2,
  'java-dsa': Cpu,
};

const SECTION_REVEAL = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 as const },
  transition: { duration: 0.48, ease: [0.16, 1, 0.3, 1] as const },
};

export function HomePage({
  selectedCourseId,
  onCourseChange,
  onNavigateCourse,
  bookingsCount,
  latestBooking,
  onBookingCreated,
}: HomePageProps) {
  const [activeShowcaseIdx, setActiveShowcaseIdx] = useState<number>(0);
  const [isLearnSliderPaused, setIsLearnSliderPaused] = useState<boolean>(false);
  const [outcomeFilter, setOutcomeFilter] = useState<CourseId | 'all'>('all');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [startX, setStartX] = useState<number>(0);
  const [scrollLeft, setScrollLeft] = useState<number>(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    if (scrollContainerRef.current) {
      setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
      setScrollLeft(scrollContainerRef.current.scrollLeft);
    }
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  const visibleOutcomes = filterOutcomesByCourse(STUDENT_OUTCOMES, outcomeFilter);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const markImgErr = (key: string) => {
    setImgErrors((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <div className="w-full overflow-x-clip">
      {/* 1. HERO SECTION — Full-Width Reference-Style Centered Mentor Portrait + Dark Floating Stat Dock */}
      <section
        id="top"
        className="w-full bg-white pt-6 sm:pt-8 relative overflow-hidden"
      >
        {/* Subtle Light Purple & Soft Blue Radial Aura Behind Hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 w-[780px] h-[380px] rounded-full bg-gradient-to-r from-[#EDE9FE]/75 via-[#DBEAFE]/65 to-[#E0E7FF]/75 blur-3xl opacity-80"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Compact Social Proof Avatar Cluster */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center justify-center gap-3 mb-3.5"
          >
            <div className="flex -space-x-2.5">
              {[
                {
                  key: 'av1',
                  src: '/src/assets/images/hero_campus_mentor_1796888062368.jpg',
                  alt: 'LearnMize mentor',
                },
                {
                  key: 'av2',
                  src: '/src/assets/images/student_demo_day_1796896859856.jpg',
                  alt: 'LearnMize learner',
                },
                {
                  key: 'av3',
                  src: '/src/assets/images/alumni_offer_celebration_1796897568612.jpg',
                  alt: 'LearnMize graduate',
                },
              ].map((av) => (
                <div
                  key={av.key}
                  className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-white bg-[#EDE9FE]"
                >
                  {!imgErrors[av.key] && (
                    <img
                      src={av.src}
                      alt={av.alt}
                      referrerPolicy="no-referrer"
                      onError={() => markImgErr(av.key)}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              ))}
            </div>
            <span className="text-xs sm:text-sm font-medium text-[#111827]">
              22,000+ Satisfied Learners · {BRAND.domain}
            </span>
          </motion.div>

          {/* Centered Bold Two-Line Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="mx-auto max-w-4xl font-display font-bold tracking-tight text-[#111827] text-[clamp(2rem,4vw,3.35rem)] leading-[1.08]"
          >
            Build Real Tech Careers With{' '}
            <span className="block bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#7C3AED] bg-clip-text text-transparent">
              Offline Classroom Mastery
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="mt-3 mx-auto max-w-2xl text-sm sm:text-base text-slate-600 leading-relaxed"
          >
            100% in-person coaching in Bengaluru, Bhopal &amp; Indore across Data Science + Gen AI, Full Stack + Gen AI, and Java + DSA.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="mt-5 flex flex-wrap items-center justify-center gap-3"
          >
            <button
              type="button"
              onClick={() => scrollToSection('enroll')}
              className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-full px-6 py-3 text-xs sm:text-sm font-semibold cursor-pointer transition-colors shadow-sm"
            >
              <span>Book Free Offline Demo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('courses')}
              className="inline-flex items-center gap-2 bg-[#EDE9FE] hover:bg-[#DDD6FE] text-[#3B0764] rounded-full px-6 py-3 text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
            >
              <span>Explore Our 3 Courses</span>
            </button>
          </motion.div>

          {/* Centered Studio Mentor Portrait Standing Directly Above the Dark Floating Stat Dock */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="mt-4 sm:mt-5 max-w-3xl mx-auto"
          >
            <div className="h-[220px] sm:h-[270px] lg:h-[295px] overflow-hidden flex items-end justify-center">
              {!imgErrors['hero-mentors'] ? (
                <img
                  src="/src/assets/images/hero_mentors_group_1796897564906.jpg"
                  alt="Three LearnMize lead engineering and data science mentors in our studio"
                  referrerPolicy="no-referrer"
                  onError={() => markImgErr('hero-mentors')}
                  className="w-full h-full object-cover object-top brightness-[1.07] contrast-[1.06] mix-blend-multiply [mask-image:radial-gradient(ellipse_74%_95%_at_50%_62%,black_62%,transparent_98%)]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#F4F3FA] rounded-t-3xl font-display text-2xl font-semibold text-[#2563EB]">
                  LearnMize Classroom Mentors
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Split Backdrop Behind Floating Dark Dock Bar (White top -> Soft Lavender-Grey #F4F3FA bottom) */}
        <div className="relative w-full pb-4">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 top-1/2 bg-[#F4F3FA]"
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
          >
            <div className="bg-[#181A20] rounded-[28px] p-4 sm:p-5 shadow-[0_24px_48px_-16px_rgba(17,24,39,0.28)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 items-stretch">
              {/* Primary Vibrant Electric Blue Action Stat Card */}
              <div className="bg-[#2563EB] text-white rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-display text-3xl sm:text-4xl font-bold tabular-nums">
                      22K+
                    </p>
                    <p className="text-xs font-medium text-blue-100 mt-0.5">
                      Learners Mentored
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => scrollToSection('courses')}
                    aria-label="Explore our 3 offline courses"
                    className="w-10 h-10 rounded-full bg-white text-[#111827] hover:bg-[#EDE9FE] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
                <p className="mt-4 text-xs text-blue-100 leading-relaxed">
                  In-person mentors across Bengaluru, Bhopal &amp; Indore studios.
                </p>
              </div>

              {/* Clean White Stat Cards */}
              <div className="bg-white text-[#111827] rounded-2xl p-5 sm:p-6 flex flex-col justify-center text-center">
                <p className="font-display text-3xl sm:text-4xl font-bold tabular-nums">
                  91.4%
                </p>
                <p className="mt-1.5 text-xs sm:text-sm font-medium text-slate-600">
                  Placement Rate
                </p>
              </div>

              <div className="bg-white text-[#111827] rounded-2xl p-5 sm:p-6 flex flex-col justify-center text-center">
                <p className="font-display text-3xl sm:text-4xl font-bold tabular-nums">
                  25 Max
                </p>
                <p className="mt-1.5 text-xs sm:text-sm font-medium text-slate-600">
                  Students Per Room
                </p>
              </div>

              <div className="bg-white text-[#111827] rounded-2xl p-5 sm:p-6 flex flex-col justify-center text-center">
                <p className="font-display text-3xl sm:text-4xl font-bold tabular-nums">
                  85+
                </p>
                <p className="mt-1.5 text-xs sm:text-sm font-medium text-slate-600">
                  Hiring Partners
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. EXPLORE OUR COURSES — Full-Width Soft Lavender-Grey Band */}
      <section id="courses" className="w-full bg-[#F4F3FA] py-16 sm:py-24">
        <motion.div
          {...SECTION_REVEAL}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED]">
                Explore Our Courses
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111827]">
                Three job-ready{' '}
                <span className="text-[#2563EB]">offline programs</span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection('enroll')}
              className="self-start md:self-auto inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-full px-6 py-3 text-xs sm:text-sm font-semibold cursor-pointer transition-colors whitespace-nowrap shrink-0"
            >
              <span>Book Free Demo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {COURSES.map((course, idx) => {
              const IconComp = COURSE_ICONS[course.id];
              return (
                <motion.article
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-[28px] p-6 flex flex-col justify-between space-y-5 shadow-[0_12px_32px_-12px_rgba(37,99,235,0.08)]"
                >
                  <div className="space-y-4">
                    <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-[#EDE9FE]">
                      {!imgErrors[course.id] ? (
                        <img
                          src={course.image}
                          alt={course.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() => markImgErr(course.id)}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center p-4 text-center font-display text-lg font-semibold text-[#2563EB]">
                          {course.title}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                          idx === 1
                            ? 'bg-[#DBEAFE] text-[#2563EB]'
                            : 'bg-[#EDE9FE] text-[#7C3AED]'
                        }`}
                      >
                        <IconComp className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <p className="text-xs font-medium text-slate-500">
                        {course.code} · {course.durationWeeks} Weeks · ★ {course.rating}
                      </p>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-[#111827] leading-snug">
                      {course.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">{course.tagline}</p>

                    <p className="text-xs text-slate-500 leading-relaxed">
                      {course.tools.join(' · ')}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 space-y-3.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="font-display text-xl font-bold text-[#111827] tabular-nums">
                        {formatInr(course.tuitionFeeInr)}
                        <span className="ml-2 text-xs font-normal text-slate-500 font-mono">
                          {formatInr(course.emiPerMonthInr)}/mo EMI
                        </span>
                      </div>
                      <span className="text-xs font-mono font-semibold text-[#7C3AED]">
                        {course.seatsRemaining} seats left
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => onNavigateCourse(course.id)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-full px-4 py-2.5 text-xs font-semibold cursor-pointer transition-colors"
                      >
                        <span>Open Course Page</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onCourseChange(course.id);
                          scrollToSection('enroll');
                        }}
                        className="inline-flex items-center justify-center bg-[#EDE9FE] hover:bg-[#DDD6FE] text-[#4C1D95] rounded-full px-4 py-2.5 text-xs font-semibold cursor-pointer transition-colors"
                      >
                        <span>Enquire</span>
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* 3. WHY CHOOSE OUR COURSES? — Ascending 3-Step Showcase (LearnMize Palette & Course Visuals) */}
      <section id="why-choose" className="w-full bg-white py-16 sm:py-24 overflow-hidden">
        <motion.div
          {...SECTION_REVEAL}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-end">
            {/* Column 1: Editorial Highlight Heading Above Step 1 Card */}
            <div className="flex flex-col justify-between gap-7">
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#7C3AED]">
                  Why Choose Our Courses?
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#111827] leading-[1.14]">
                  We Are Coaching{' '}
                  <span className="inline-block bg-[#EDE9FE] text-[#2563EB] px-2.5 py-0.5 rounded-xl">
                    Across
                  </span>{' '}
                  3 Offline Campuses
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Daily desk-side mentoring in Bengaluru, Bhopal &amp; Indore—zero passive video courses.
                </p>
              </div>

              {/* Step Card 1 — Light Electric-Blue to Lavender Surface */}
              <motion.article
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                whileHover={{ y: -6 }}
                onClick={() => scrollToSection('enroll')}
                className="cursor-pointer rounded-[26px] overflow-hidden bg-gradient-to-br from-[#DBEAFE] via-[#E0E7FF] to-[#DDD6FE] text-[#111827] min-h-[295px] flex flex-col justify-between shadow-[0_18px_40px_-18px_rgba(37,99,235,0.28)]"
              >
                <div className="p-6 sm:p-7 space-y-2.5">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#111827]">
                    25-Seat Live Classrooms
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Every student writes code daily inside physical studio rooms paired with desk-side mentor debugging in Python, React, SQL &amp; Java.
                  </p>
                </div>

                <div className="bg-white/55 backdrop-blur-xs px-6 py-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-14 h-10 rounded-xl overflow-hidden bg-white shrink-0 ring-2 ring-white/90 shadow-xs">
                      {!imgErrors['why-step-1'] && (
                        <img
                          src="/src/assets/images/campus_bengaluru_hall_1796897565529.jpg"
                          alt="LearnMize 25-seat dual-monitor offline classroom studio"
                          referrerPolicy="no-referrer"
                          onError={() => markImgErr('why-step-1')}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#111827] truncate">Max 25 Seats</p>
                      <p className="text-[11px] text-slate-600 truncate">Bengaluru · Bhopal · Indore</p>
                    </div>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-[#181A20] text-white text-xs font-bold inline-flex items-center justify-center shrink-0">
                    1
                  </span>
                </div>
              </motion.article>
            </div>

            {/* Column 2: Medium-Height Soft Lavender Studio Mentor Card */}
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              whileHover={{ y: -6 }}
              onClick={() => scrollToSection('enroll')}
              className="relative cursor-pointer rounded-[26px] overflow-hidden bg-[#F4F3FA] text-[#111827] min-h-[420px] lg:min-h-[435px] flex flex-col justify-between shadow-[0_18px_40px_-18px_rgba(124,58,237,0.16)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-[#DDD6FE]/70 blur-2xl"
              />

              <div className="relative z-10 p-6 sm:p-7 space-y-2.5">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#111827]">
                  Gen AI &amp; Live Capstones
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Ship 3 production projects across Data Science RAG pipelines, Full Stack AI SaaS apps, and Java Spring Boot systems—defended live with senior architects.
                </p>
              </div>

              <div className="relative z-10 px-6 pt-3 flex items-end justify-center">
                <div className="w-full h-[215px] rounded-t-2xl overflow-hidden bg-white ring-4 ring-white shadow-md">
                  {!imgErrors['why-step-2'] ? (
                    <img
                      src="/src/assets/images/campus_mentor_session_1796897567361.jpg"
                      alt="Senior engineering mentor guiding learners on software architecture in LearnMize classroom"
                      referrerPolicy="no-referrer"
                      onError={() => markImgErr('why-step-2')}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-display text-sm font-semibold text-[#2563EB]">
                      3 Production Capstones
                    </div>
                  )}
                </div>

                <span className="absolute bottom-4 right-9 w-8 h-8 rounded-full bg-[#181A20] text-white text-xs font-bold inline-flex items-center justify-center shadow-md ring-2 ring-white">
                  2
                </span>
              </div>
            </motion.article>

            {/* Column 3: Tallest Deep Obsidian Placement Advantage Card */}
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              whileHover={{ y: -6 }}
              onClick={() => scrollToSection('enroll')}
              className="relative cursor-pointer rounded-[26px] overflow-hidden bg-[#181A20] text-white min-h-[470px] lg:min-h-[545px] flex flex-col justify-between shadow-[0_24px_50px_-16px_rgba(17,24,39,0.45)]"
            >
              {/* Flowing Deep Indigo & Electric Blue Wave Background */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 420"
                className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
                fill="none"
              >
                <defs>
                  <linearGradient id="obsidianWave" x1="0" y1="0" x2="400" y2="420" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#2563EB" stopOpacity="0.45" />
                    <stop offset="55%" stopColor="#6D28D9" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#181A20" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M-30 140C65 95 160 195 270 150C340 122 390 85 430 105V430H-30V140Z"
                  fill="url(#obsidianWave)"
                />
                <path
                  d="M-20 245C90 195 190 295 310 245C365 222 405 195 430 210"
                  stroke="#60A5FA"
                  strokeOpacity="0.22"
                  strokeWidth="1.5"
                />
              </svg>

              <div className="relative z-10 p-6 sm:p-8 space-y-3">
                <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#C4B5FD]">
                  The LearnMize Advantage
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  6 Mock Rounds &amp; Drives
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Structured offline attendance, 6 whiteboard mock technical interviews, and direct referrals across 85+ hiring partner companies until you sign your offer letter.
                </p>

                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  <div className="rounded-xl bg-white/10 backdrop-blur-xs px-3.5 py-2.5">
                    <p className="font-display text-lg font-bold text-white tabular-nums">91.4%</p>
                    <p className="text-[11px] text-indigo-200">Placement Rate</p>
                  </div>
                  <div className="rounded-xl bg-white/10 backdrop-blur-xs px-3.5 py-2.5">
                    <p className="font-display text-lg font-bold text-white tabular-nums">85+</p>
                    <p className="text-[11px] text-indigo-200">Hiring Partners</p>
                  </div>
                </div>
              </div>

              <div className="relative z-10 px-6 sm:px-8 pb-6 space-y-4">
                <div className="relative h-[165px] rounded-2xl overflow-hidden bg-slate-900 ring-1 ring-white/15">
                  {!imgErrors['why-step-3'] ? (
                    <img
                      src="/src/assets/images/career_mock_interview_1796896858453.jpg"
                      alt="Graduate presenting microservices architecture on glass whiteboard during LearnMize offline mock round"
                      referrerPolicy="no-referrer"
                      onError={() => markImgErr('why-step-3')}
                      className="w-full h-full object-cover opacity-90"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-display text-sm font-semibold text-[#93C5FD]">
                      6 Offline Mock Rounds
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181A20]/70 via-transparent to-transparent" />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-mono text-[#C4B5FD]">
                    Bengaluru · Bhopal · Indore
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#DBEAFE] text-[#111827] text-xs font-bold inline-flex items-center justify-center shrink-0">
                    3
                  </span>
                </div>
              </div>
            </motion.article>
          </div>
        </motion.div>
      </section>

      {/* 4. WHAT WILL YOU LEARN? — Full-Width Continuous Slider (Pauses on Hover) */}
      <section id="what-you-learn" className="w-full bg-[#F1EFFC] py-16 sm:py-24 overflow-hidden">
        <motion.div {...SECTION_REVEAL} className="space-y-10">
          {/* Centered Reference-Style Heading */}
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
            <div className="inline-flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              <span className="w-10 h-px bg-[#7C3AED]/40" aria-hidden="true" />
              <span>What Will You Learn?</span>
              <span className="w-10 h-px bg-[#7C3AED]/40" aria-hidden="true" />
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#111827] leading-tight">
              Master Core Skills with Our{' '}
              <span className="whitespace-nowrap">Top-Rated</span>{' '}
              <span className="inline-block bg-gradient-to-r from-[#2563EB] to-[#6D28D9] text-white rounded-xl px-3.5 py-0.5 shadow-xs">
                Offline Classes
              </span>
            </h2>
          </div>

          {/* Continuous Edge-to-Edge Marquee Slider — Pauses Immediately on Hover */}
          <div
            data-testid="what-you-learn-slider"
            data-paused={isLearnSliderPaused ? 'true' : 'false'}
            onMouseEnter={() => setIsLearnSliderPaused(true)}
            onMouseLeave={() => setIsLearnSliderPaused(false)}
            onFocusCapture={() => setIsLearnSliderPaused(true)}
            onBlurCapture={() => setIsLearnSliderPaused(false)}
            className="learn-marquee-viewport relative w-full overflow-hidden py-3"
          >
            <div className="learn-marquee-track flex gap-6 sm:gap-8 w-max px-4 sm:px-6">
              {[...FEATURED_LEARN_CARDS, ...FEATURED_LEARN_CARDS].map((card, loopIdx) => {
                const trackIdx = loopIdx % FEATURED_LEARN_CARDS.length;
                const course = COURSES.find((c) => c.id === card.courseId) ?? COURSES[0];
                const isHighlighted = activeShowcaseIdx === trackIdx;
                return (
                  <article
                    key={`${card.courseId}-${loopIdx}`}
                    onMouseEnter={() => setActiveShowcaseIdx(trackIdx)}
                    onClick={() => onNavigateCourse(course.id)}
                    className={`group cursor-pointer w-[330px] sm:w-[660px] lg:w-[820px] shrink-0 bg-white rounded-[28px] p-5 sm:p-7 grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-7 items-center transition-all duration-300 shadow-[0_14px_38px_-14px_rgba(37,99,235,0.12)] hover:-translate-y-1 hover:shadow-[0_22px_48px_-14px_rgba(37,99,235,0.24)] ${
                      isHighlighted ? 'ring-2 ring-[#2563EB]/25' : ''
                    }`}
                  >
                    {/* Left: Authentic Indian Classroom Photograph with Top-Left Level & Bottom-Right Price Badge */}
                    <div className="sm:col-span-5 relative pb-3 pr-2">
                      <div className="aspect-[16/10] sm:aspect-[4/3] rounded-2xl overflow-hidden bg-[#EDE9FE]">
                        {!imgErrors[`featured-${card.courseId}`] ? (
                          <img
                            src={card.image}
                            alt={card.alt}
                            referrerPolicy="no-referrer"
                            onError={() => markImgErr(`featured-${card.courseId}`)}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center p-6 font-display text-lg font-semibold text-[#2563EB]">
                            {course.shortTitle}
                          </div>
                        )}
                      </div>

                      <span className="absolute top-3 left-3 bg-[#2563EB] text-white text-[11px] font-semibold px-3 py-1 rounded-lg shadow-sm">
                        {card.levelBadge}
                      </span>

                      <span className="absolute bottom-0 right-0 bg-gradient-to-r from-[#2563EB] to-[#6D28D9] text-white text-sm font-bold px-4 py-1.5 rounded-full shadow-md tabular-nums">
                        {formatInr(course.tuitionFeeInr)}
                      </span>
                    </div>

                    {/* Right: Minimal Mentor, Rating, Title, Concise Skill Summary & Icon Stats */}
                    <div className="sm:col-span-7 space-y-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-[#EDE9FE] bg-[#EDE9FE] shrink-0">
                          {!imgErrors[`avatar-${card.courseId}`] && (
                            <img
                              src={card.instructorAvatar}
                              alt={card.instructorName}
                              referrerPolicy="no-referrer"
                              onError={() => markImgErr(`avatar-${card.courseId}`)}
                              className="w-full h-full object-cover object-top"
                            />
                          )}
                        </div>
                        <div>
                          <p className="text-xs sm:text-sm font-semibold text-[#111827]">
                            {card.instructorName}
                          </p>
                          <p className="text-xs text-slate-500">{card.instructorRole}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-semibold text-[#2563EB] tabular-nums">
                          ({course.rating})
                        </span>
                        <div className="flex items-center gap-0.5 text-amber-400" aria-hidden="true">
                          {Array.from({ length: 5 }).map((_, starIdx) => (
                            <Star key={starIdx} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          ))}
                        </div>
                        <span className="text-slate-500 font-medium">
                          {course.reviewCount} Reviews
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#111827] leading-snug group-hover:text-[#2563EB] transition-colors">
                          {course.title}
                        </h3>
                        <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {card.keySummary}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#111827]">
                          <span className="inline-flex items-center gap-1.5">
                            <span className="w-6 h-6 rounded-full bg-gradient-to-br from-[#2563EB] to-[#6D28D9] text-white inline-flex items-center justify-center shrink-0">
                              <Users className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                            <span>{card.learners}</span>
                          </span>

                          <span className="inline-flex items-center gap-1.5">
                            <span className="w-6 h-6 rounded-full bg-gradient-to-br from-[#2563EB] to-[#6D28D9] text-white inline-flex items-center justify-center shrink-0">
                              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                            <span>Offline · Eng/Hin</span>
                          </span>

                          <span className="inline-flex items-center gap-1.5">
                            <span className="w-6 h-6 rounded-full bg-gradient-to-br from-[#2563EB] to-[#6D28D9] text-white inline-flex items-center justify-center shrink-0">
                              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                            <span>{card.hours}</span>
                          </span>
                        </div>

                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] group-hover:translate-x-0.5 transition-transform">
                          <span>View Syllabus</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Reference-Style Bottom Indicator Dots */}
          <div className="flex items-center justify-center gap-2 pt-1">
            {FEATURED_LEARN_CARDS.map((card, idx) => {
              const active = activeShowcaseIdx === idx;
              return (
                <button
                  key={card.courseId}
                  type="button"
                  aria-label={`Highlight ${card.courseId} track`}
                  onClick={() => setActiveShowcaseIdx(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    active ? 'w-9 bg-[#2563EB]' : 'w-2.5 bg-white hover:bg-[#DDD6FE]'
                  }`}
                />
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* 5. OUR LEARNING APPROACH — Staggered Studio Photo Collage + Concise Highlights */}
      <section id="learning-approach" className="w-full bg-white py-16 sm:py-24 overflow-hidden">
        <motion.div
          {...SECTION_REVEAL}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left: Tilted Studio Demo Photo + Coding Desk Lab + Overlapping Experience Sticker */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-[540px] pt-4 pb-10">
                {/* Subtle Violet Dot Pattern Behind Right Photo */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 120 120"
                  className="pointer-events-none absolute top-0 right-16 w-28 h-28 text-[#DDD6FE]"
                  fill="currentColor"
                >
                  {Array.from({ length: 6 }).map((_, row) =>
                    Array.from({ length: 6 }).map((__, col) => (
                      <circle key={`${row}-${col}`} cx={10 + col * 18} cy={10 + row * 18} r="2.2" />
                    ))
                  )}
                </svg>

                {/* Primary Tilted Classroom Demo Photograph */}
                <motion.div
                  whileHover={{ rotate: -1, scale: 1.015 }}
                  transition={{ duration: 0.3 }}
                  className="relative z-10 w-[62%] sm:w-[58%] aspect-[4/5] -rotate-[3.5deg] rounded-2xl overflow-hidden bg-[#F4F3FA] ring-4 ring-white shadow-[0_24px_50px_-14px_rgba(37,99,235,0.22)]"
                >
                  {!imgErrors['approach-demo'] ? (
                    <img
                      src="/src/assets/images/student_demo_day_1796896859856.jpg"
                      alt="Indian LearnMize instructor and learners presenting live analytics and software projects in offline classroom"
                      referrerPolicy="no-referrer"
                      onError={() => markImgErr('approach-demo')}
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-6 font-display text-lg font-semibold text-[#2563EB]">
                      Daily Offline Classroom Mentorship
                    </div>
                  )}
                </motion.div>

                {/* Secondary Staggered Coding Lab Photograph */}
                <motion.div
                  whileHover={{ y: -4, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="absolute top-6 right-0 z-20 w-[46%] sm:w-[45%] aspect-[5/4] rounded-2xl overflow-hidden bg-[#F4F3FA] ring-4 ring-white shadow-[0_20px_44px_-14px_rgba(17,24,39,0.22)]"
                >
                  {!imgErrors['approach-studio'] ? (
                    <img
                      src="/src/assets/images/hero_coding_studio_1796888064191.jpg"
                      alt="Coding workstation and Merge Sort algorithm notebook inside LearnMize offline lab"
                      referrerPolicy="no-referrer"
                      onError={() => markImgErr('approach-studio')}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-4 font-display text-sm font-semibold text-[#2563EB]">
                      Hands-On Studio Lab
                    </div>
                  )}
                </motion.div>

                {/* Dashed Curved Trail & Paper-Plane Motif (Blue-Violet Theme) */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 120"
                  className="pointer-events-none hidden sm:block absolute bottom-1 left-2 z-20 w-36 h-24 text-[#7C3AED]/65"
                  fill="none"
                >
                  <path
                    d="M16 14C4 52 28 96 86 92C102 91 102 74 88 76C75 78 84 102 128 94"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeDasharray="4 4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M136 90L164 78L150 106L145 95L136 90Z"
                    stroke="#2563EB"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>

                {/* Overlapping Blue-Purple Curled Experience Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.12 }}
                  className="absolute bottom-1 left-[24%] sm:left-[28%] z-30"
                >
                  <div className="relative overflow-hidden rounded-lg bg-gradient-to-r from-[#2563EB] to-[#6D28D9] text-white px-6 py-4 ring-4 ring-white shadow-[0_18px_36px_-10px_rgba(37,99,235,0.45)] flex items-center gap-3.5">
                    <span className="font-display text-3xl sm:text-4xl font-bold leading-none tabular-nums">
                      10+
                    </span>
                    <div className="text-xs sm:text-sm font-medium leading-tight text-indigo-50">
                      <span className="block">Years of</span>
                      <span className="block">Offline Coaching</span>
                    </div>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-0 bottom-0 w-4 h-4 bg-white/30 rounded-tl-md"
                    />
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Right: Minimal Headline, Concise Summary, 2x2 Feature Pills & Pill CTA */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2563EB]">
                  Our Learning Approach
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#111827] leading-[1.14]">
                  From your first demo to{' '}
                  <span className="text-[#2563EB]">day-one readiness</span>
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg">
                  Every batch blends daily whiteboard reasoning, hands-on studio coding, 3 live capstones, and offline mock interviews until offer day.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 pt-1 max-w-md">
                {[
                  { label: 'Senior live mentors', circleClass: 'bg-[#2563EB]' },
                  { label: '25-seat lab studios', circleClass: 'bg-[#7C3AED]' },
                  { label: '3 real AI capstones', circleClass: 'bg-[#4F46E5]' },
                  { label: '6 mock interviews', circleClass: 'bg-[#0EA5E9]' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3">
                    <span
                      className={`w-8 h-8 rounded-full ${item.circleClass} text-white inline-flex items-center justify-center shrink-0 shadow-xs`}
                      aria-hidden="true"
                    >
                      <Check className="w-4 h-4 stroke-[2.75]" />
                    </span>
                    <span className="font-display text-sm sm:text-[15px] font-semibold text-[#111827]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('enroll')}
                  className="inline-flex items-center justify-center bg-[#181A20] hover:bg-[#2563EB] text-white rounded-full px-7 py-3.5 text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors shadow-sm"
                >
                  Book Free Demo
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* CAMPUS DEMO BOOKING — Clean Centered Lead Form Band (Without Career Opportunities & Quiz) */}
      <section id="enroll" className="w-full bg-[#F4F3FA] py-16 sm:py-24">
        <motion.div
          {...SECTION_REVEAL}
          className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <LeadBookingCard
            selectedCourseId={selectedCourseId}
            onCourseChange={onCourseChange}
            bookingsCount={bookingsCount}
            latestBooking={latestBooking}
            onBookingCreated={onBookingCreated}
            title="Book Free Offline Demo Session"
          />
        </motion.div>
      </section>

      {/* 7. STUDENT PLACEMENT & TESTIMONIALS — Cursor-Draggable Horizontal Container (No Auto-Slider) */}
      <section id="outcomes" className="w-full bg-[#FAFAFC] py-16 sm:py-24 overflow-hidden">
        <motion.div {...SECTION_REVEAL} className="space-y-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="text-center sm:text-left space-y-4 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#7C3AED]">
                « Student Placements &amp; Testimonials »
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#111827] leading-[1.15]">
                Inspiring Success with Hands-On Offline Coaching &amp; Placements for...
              </h2>
            </div>
            {/* Scroll Navigation Buttons */}
            <div className="flex items-center justify-center sm:justify-end gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  if (scrollContainerRef.current) {
                    scrollContainerRef.current.scrollBy({ left: -380, behavior: 'smooth' });
                  }
                }}
                aria-label="Scroll left"
                className="w-11 h-11 rounded-full bg-white border border-slate-200 text-[#111827] hover:bg-[#EDE9FE] hover:border-[#7C3AED] flex items-center justify-center shadow-xs transition-colors cursor-pointer"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => {
                  if (scrollContainerRef.current) {
                    scrollContainerRef.current.scrollBy({ left: 380, behavior: 'smooth' });
                  }
                }}
                aria-label="Scroll right"
                className="w-11 h-11 rounded-full bg-white border border-slate-200 text-[#111827] hover:bg-[#EDE9FE] hover:border-[#7C3AED] flex items-center justify-center shadow-xs transition-colors cursor-pointer"
              >
                →
              </button>
            </div>
          </div>

          {/* Cursor-Draggable / Horizontally Scrollable Container */}
          <div
            ref={scrollContainerRef}
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
            data-testid="success-stories-draggable"
            className="w-full overflow-x-auto scrollbar-none cursor-grab active:cursor-grabbing select-none py-4 px-4 sm:px-6 lg:px-8"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <div className="flex gap-6 sm:gap-7 w-max">
              {[
                {
                  id: 'pl-1',
                  role: 'Fresh Graduates',
                  tagline: 'Growing future SDEs & analysts',
                  desc: 'Zero prior coding needed. Ramps up beginners in Bengaluru, Bhopal & Indore into high-paying product tech roles.',
                  image: '/src/assets/images/student_demo_day_1796896859856.jpg',
                  alt: 'LearnMize students presenting capstone projects',
                },
                {
                  id: 'pl-2',
                  role: 'Career Switchers',
                  tagline: 'Reigniting technical passion',
                  desc: 'Transition from B.Com, QA, MIS, or mechanical engineering into Python Data Science and Full Stack AI with 1-on-1 mentorship.',
                  image: '/src/assets/images/hero_campus_mentor_1796888062368.jpg',
                  alt: 'Mentor desk-side coding support',
                },
                {
                  id: 'pl-3',
                  role: 'Working Professionals',
                  tagline: 'Upgrading to Gen AI & Java',
                  desc: 'Master RAG pipelines, LLM agent tool-calling, and Java Spring Boot microservices with evening and weekend offline batches.',
                  image: '/src/assets/images/campus_mentor_session_1796897567361.jpg',
                  alt: 'Software architecture mentorship',
                },
                {
                  id: 'pl-4',
                  role: 'Tier-1 Placements',
                  tagline: 'Bridging capability gaps',
                  desc: '6 simulated mock whiteboard interviews and direct referrals across 85+ hiring partner companies until offer letter sign-off.',
                  image: '/src/assets/images/career_mock_interview_1796896858453.jpg',
                  alt: 'Whiteboard mock interview session',
                },
                {
                  id: 'pl-5',
                  role: 'Final Year Students',
                  tagline: 'Securing pre-graduation offers',
                  desc: 'Build 3 production portfolio capstones in physical 25-seat labs so campus recruiters hire you before graduation day.',
                  image: '/src/assets/images/alumni_offer_celebration_1796897568612.jpg',
                  alt: 'Placed LearnMize alumni celebrating offers',
                },
                {
                  id: 'pl-6',
                  role: 'Non-Tech Backgrounds',
                  tagline: 'Guaranteed desk-side support',
                  desc: 'Never get stuck on broken syntax or setup errors again. Senior engineers sit beside you every day until logic clicks.',
                  image: '/src/assets/images/marketian_course_data_1796889952793.jpg',
                  alt: 'Data science lab student coaching',
                },
              ].map((item) => (
                <div
                  key={item.id}
                  onClick={() => scrollToSection('enroll')}
                  className="group cursor-pointer w-[310px] sm:w-[360px] shrink-0 bg-white rounded-[32px] p-6 sm:p-7 flex flex-col justify-between shadow-[0_16px_42px_-14px_rgba(17,24,39,0.12)] hover:shadow-[0_24px_54px_-14px_rgba(37,99,235,0.22)] transition-all relative pointer-events-auto"
                >
                  <div className="space-y-4">
                    <div className="relative rounded-[24px] overflow-hidden aspect-[4/3] bg-[#F4F3FA]">
                      <img
                        src={item.image}
                        alt={item.alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 pointer-events-none"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181A20]/80 via-[#181A20]/20 to-transparent" />

                      {/* Floating Arrow Badge mimicking reference layout */}
                      <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-sm rounded-xl px-3 py-2 flex items-center justify-between shadow-md">
                        <span className="font-display text-xs font-bold text-[#111827]">
                          {item.tagline}
                        </span>
                        <span className="w-6 h-6 rounded-full bg-[#2563EB] text-white text-xs inline-flex items-center justify-center font-bold">
                          →
                        </span>
                      </div>
                    </div>

                    <div className="pt-2 space-y-1.5">
                      <h3 className="font-display text-xl font-bold text-[#111827] group-hover:text-[#2563EB] transition-colors flex items-center gap-2">
                        <span>•</span>
                        <span>{item.role}</span>
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#2563EB]">
                    <span>Explore offline batch</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* WHERE LEARNING HAPPENS — Full-Width Edge-to-Edge Studio Gallery Band */}
      <section
        id="where-learning-happens"
        className="w-full bg-[#F4F3FA] py-16 sm:py-24 overflow-hidden"
      >
        <motion.div {...SECTION_REVEAL} className="space-y-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED]">
              Offline Studios
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#111827]">
              Where{' '}
              <span className="bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#7C3AED] bg-clip-text text-transparent">
                Learning Happens
              </span>
            </h2>
            <p className="mt-3 mx-auto max-w-xl text-sm sm:text-base text-slate-600 leading-relaxed">
              Step inside our physical LearnMize studios—built with acoustic glass counseling pods, architectural lounges, and dedicated lab classrooms.
            </p>
          </div>

          {/* Edge-to-Edge Full-Width Animated Photo Strip */}
          <div className="relative w-full overflow-hidden">
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 42, ease: 'linear', repeat: Infinity }}
              className="flex gap-5 sm:gap-6 w-max px-4 sm:px-6"
            >
              {[...CAMPUS_GALLERY, ...CAMPUS_GALLERY].map((photo, idx) => (
                <motion.div
                  key={`${photo.key}-${idx}`}
                  whileHover={{ y: -4, scale: 1.01 }}
                  transition={{ duration: 0.25 }}
                  className="group relative w-[320px] sm:w-[440px] lg:w-[500px] h-[220px] sm:h-[275px] lg:h-[305px] shrink-0 rounded-[24px] overflow-hidden bg-white shadow-[0_14px_34px_-16px_rgba(37,99,235,0.22)]"
                >
                  {!imgErrors[photo.key] ? (
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      referrerPolicy="no-referrer"
                      onError={() => markImgErr(photo.key)}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#EDE9FE] font-display text-lg font-semibold text-[#2563EB]">
                      {photo.label}
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#111827]/70 via-[#111827]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <span className="text-xs font-semibold text-white tracking-wide">
                      {photo.label}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 8. FREQUENTLY ASKED QUESTIONS — Reference Layout (Left Plant/Campus Image + Right Numbered Accordion) */}
      <section id="faqs" className="w-full bg-white py-16 sm:py-24">
        <motion.div
          {...SECTION_REVEAL}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12"
        >
          {/* Top Heading matching Reference Style */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-100 pb-10">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight text-[#111827] leading-[1.12]">
                Questions deserve clear answers.
              </h2>
            </div>
            <div className="hidden lg:block">
              <span className="font-display text-7xl font-bold tracking-wider text-slate-100 uppercase select-none">
                F A Q
              </span>
            </div>
          </div>

          {/* Main Grid: Left Image Card + Right Numbered Accordion Items */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column: Vertical Rounded Image Card with Overlay Badge */}
            <div className="lg:col-span-5 relative rounded-[32px] overflow-hidden bg-[#181A20] min-h-[460px] flex flex-col justify-end shadow-[0_20px_50px_-16px_rgba(17,24,39,0.3)]">
              {!imgErrors['faq-ref-left'] ? (
                <img
                  src="/src/assets/images/campus_bengaluru_hall_1796897565529.jpg"
                  alt="LearnMize offline lab architecture and greenery"
                  referrerPolicy="no-referrer"
                  onError={() => markImgErr('faq-ref-left')}
                  className="absolute inset-0 w-full h-full object-cover opacity-90"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center font-display text-xl font-semibold text-white">
                  LearnMize Campuses
                </div>
              )}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-[#111827]/30 to-transparent" />

              <div className="relative z-10 p-6 sm:p-8">
                <div className="bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-lg space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <p className="font-display text-xs font-bold text-[#111827]">
                      Personal guidance. Not video lectures.
                    </p>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    LearnMize turns offline attendance into hands-on coding confidence across Bengaluru, Bhopal &amp; Indore.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Numbered Accordion Items matching Reference */}
            <div className="lg:col-span-7 space-y-3.5 flex flex-col justify-center">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqId === faq.id;
                const numStr = `0${idx + 1}`.slice(-2);
                return (
                  <div
                    key={faq.id}
                    className={`rounded-2xl transition-all duration-300 ${
                      isOpen
                        ? 'bg-[#F4F3FA] ring-2 ring-[#7C3AED]/25 shadow-sm'
                        : 'bg-[#F9FAFB] hover:bg-[#F4F3FA]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="w-full px-5 sm:px-6 py-4.5 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <span
                          className={`w-9 h-9 rounded-xl inline-flex items-center justify-center text-xs font-mono font-bold shrink-0 transition-colors ${
                            isOpen ? 'bg-[#84CC16] text-[#111827]' : 'bg-slate-200/80 text-slate-700'
                          }`}
                        >
                          {numStr}
                        </span>
                        <span className="font-display font-semibold text-sm sm:text-base text-[#111827] truncate">
                          {faq.question}
                        </span>
                      </div>
                      <span className="text-lg font-bold text-slate-500 shrink-0 select-none">
                        {isOpen ? '—' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 ml-13 sm:ml-14">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
