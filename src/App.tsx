import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CourseDetailPage } from './components/CourseDetailPage';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { JavaDsaPage } from './components/JavaDsaPage';
import { Navbar } from './components/Navbar';
import { COURSES, type CourseId } from './data/courses';
import {
  getCourseHash,
  parseRouteFromHash,
  type AppRoute,
  type LeadBookingConfirmation,
} from './utils/leadValidation';

const STORAGE_KEY = 'learnmize_lead_bookings_v1';

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseRouteFromHash(typeof window !== 'undefined' ? window.location.hash : '')
  );
  const [selectedCourseId, setSelectedCourseId] = useState<CourseId>('data-science-genai');
  const [bookings, setBookings] = useState<LeadBookingConfirmation[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  useEffect(() => {
    const handleHashChange = () => {
      const nextRoute = parseRouteFromHash(window.location.hash);
      setRoute(nextRoute);
      if (nextRoute.page === 'course') {
        setSelectedCourseId(nextRoute.courseId);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage write errors
    }
  }, [bookings]);

  const navigateHome = (sectionId?: string) => {
    if (window.location.hash) {
      window.location.hash = '';
    }
    setRoute({ page: 'home' });

    if (sectionId && sectionId !== 'top') {
      requestAnimationFrame(() => {
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateCourse = (courseId: CourseId) => {
    const targetHash = getCourseHash(courseId);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setRoute({ page: 'course', courseId });
    setSelectedCourseId(courseId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookClick = () => {
    if (route.page === 'course') {
      document.getElementById('course-enroll')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    } else {
      navigateHome('enroll');
    }
  };

  const handleBookingCreated = (booking: LeadBookingConfirmation) => {
    setBookings((prev) => [booking, ...prev]);
  };

  const activeCourse =
    route.page === 'course'
      ? COURSES.find((c) => c.id === route.courseId) ?? COURSES[0]
      : null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#111827]">
        <Navbar
          route={route}
          onNavigateHome={navigateHome}
          onNavigateCourse={navigateCourse}
          onBookClick={handleBookClick}
        />

        <main className="flex-1 w-full">
          {route.page === 'course' && activeCourse ? (
            activeCourse.id === 'java-dsa' ? (
              <JavaDsaPage
                course={activeCourse}
                onNavigateHome={navigateHome}
                onNavigateCourse={navigateCourse}
                bookingsCount={bookings.length}
                latestBooking={bookings[0] ?? null}
                onBookingCreated={handleBookingCreated}
              />
            ) : (
              <CourseDetailPage
                course={activeCourse}
                onNavigateHome={navigateHome}
                onNavigateCourse={navigateCourse}
                bookingsCount={bookings.length}
                latestBooking={bookings[0] ?? null}
                onBookingCreated={handleBookingCreated}
              />
            )
          ) : (
            <HomePage
              selectedCourseId={selectedCourseId}
              onCourseChange={setSelectedCourseId}
              onNavigateCourse={navigateCourse}
              bookingsCount={bookings.length}
              latestBooking={bookings[0] ?? null}
              onBookingCreated={handleBookingCreated}
            />
          )}
        </main>

        <Footer
          onNavigateHome={navigateHome}
          onNavigateCourse={navigateCourse}
          onBookClick={handleBookClick}
        />
      </div>
    </MotionConfig>
  );
}
