import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND, COURSES, type CourseId } from '../data/courses';

interface FooterProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateCourse: (courseId: CourseId) => void;
  onBookClick: () => void;
}

export function Footer({ onNavigateHome, onNavigateCourse, onBookClick }: FooterProps) {
  return (
    <footer className="w-full bg-white">
      {/* Full-Width Cobalt-to-Purple Presentation CTA Band */}
      <div className="w-full bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#7C3AED] text-white py-16 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
            Ready to learn inside a real classroom?
          </h2>
          <p className="text-sm sm:text-base text-indigo-100 leading-relaxed max-w-2xl mx-auto">
            Join 22,000+ learners building practical Data Science, Full Stack + Gen AI, and Java DSA skills inside LearnMize offline cohorts.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center gap-2 bg-white hover:bg-[#EDE9FE] text-[#1E3A8A] rounded-full px-7 py-3.5 text-sm font-semibold cursor-pointer transition-colors shadow-md"
            >
              <span>Book Free Offline Demo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Full-Width Clean Light Footer Links Band */}
      <div className="w-full bg-[#181A20] text-slate-300 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            {/* Brand */}
            <div className="lg:col-span-4 space-y-3">
              <button
                type="button"
                onClick={() => onNavigateHome('top')}
                className="font-display text-2xl font-bold tracking-tight text-white cursor-pointer"
              >
                Learn<span className="text-[#93C5FD]">Mize</span>
              </button>
              <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
                LearnMize ({BRAND.domain}) is an offline tech coaching agency offering 100% classroom cohorts in Data Science + Gen AI, Full Stack + Gen AI, and Java + DSA.
              </p>
              <p className="text-xs font-mono text-[#C4B5FD]">
                {BRAND.domain} · {BRAND.hours}
              </p>
            </div>

            {/* 3 Offline Course Pages */}
            <div className="lg:col-span-3 space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Dedicated Course Pages
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                {COURSES.map((course) => (
                  <li key={course.id}>
                    <button
                      type="button"
                      onClick={() => onNavigateCourse(course.id)}
                      className="text-left hover:text-[#93C5FD] transition-colors cursor-pointer"
                    >
                      {course.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Explore Links */}
            <div className="lg:col-span-2 space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Explore
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateHome('courses')}
                    className="hover:text-[#93C5FD] cursor-pointer"
                  >
                    All Courses
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateHome('enroll')}
                    className="hover:text-[#93C5FD] cursor-pointer"
                  >
                    Book Free Demo
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateHome('outcomes')}
                    className="hover:text-[#93C5FD] cursor-pointer"
                  >
                    Student Stories
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateHome('faqs')}
                    className="hover:text-[#93C5FD] cursor-pointer"
                  >
                    FAQs
                  </button>
                </li>
              </ul>
            </div>

            {/* Offline Campuses & Support */}
            <div className="lg:col-span-3 space-y-2.5 text-sm text-slate-300">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Campuses &amp; Admissions
              </h3>
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#93C5FD] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BRAND.campusLocations[0].address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#93C5FD] shrink-0" aria-hidden="true" />
                <span className="font-mono text-white">{BRAND.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#93C5FD] shrink-0" aria-hidden="true" />
                <span>{BRAND.email}</span>
              </p>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© 2027 LearnMize ({BRAND.domain}). All rights reserved.</p>
            <p>100% Offline Classroom Coaching · Bengaluru · Bhopal · Indore</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
