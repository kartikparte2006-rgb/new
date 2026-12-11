import { COURSES, type CourseId, type StudentOutcome } from '../data/courses';

export interface LeadFormInput {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  courseId: CourseId;
  batchTiming: string;
  careerGoal: string;
  requestType: 'demo-visit' | 'seat-reservation';
}

export interface LeadValidationErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  city?: string;
  batchTiming?: string;
}

export interface LeadBookingConfirmation {
  passId: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  courseId: CourseId;
  courseTitle: string;
  batchTiming: string;
  requestType: 'demo-visit' | 'seat-reservation';
  createdAtIso: string;
}

export interface PlanSummary {
  courseTitle: string;
  tuitionFeeInr: number;
  earlySeatSavingsInr: number;
  netFeeInr: number;
  monthlyEmiInr: number;
  emiMonths: 6 | 9 | 12;
  seatsRemaining: number;
}

export type AppRoute =
  | { page: 'home' }
  | { page: 'course'; courseId: CourseId };

export function parseRouteFromHash(hash: string): AppRoute {
  const clean = hash.replace(/^#\/?/, '').trim();
  if (clean.startsWith('courses/')) {
    const slug = clean.slice('courses/'.length);
    const matched = COURSES.find((c) => c.id === slug);
    if (matched) {
      return { page: 'course', courseId: matched.id };
    }
  }
  return { page: 'home' };
}

export function getCourseHash(courseId: CourseId): string {
  return `#/courses/${courseId}`;
}

export function normalizePhoneDigits(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function validateLeadSubmission(input: LeadFormInput): {
  isValid: boolean;
  errors: LeadValidationErrors;
} {
  const errors: LeadValidationErrors = {};
  const trimmedName = input.fullName.trim();
  const trimmedEmail = input.email.trim();
  const trimmedCity = input.city.trim();
  const normalizedPhone = normalizePhoneDigits(input.phone);

  if (trimmedName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (normalizedPhone.length < 10 || normalizedPhone.length > 13) {
    errors.phone = 'Please enter a valid 10-digit mobile number.';
  }

  if (trimmedCity.length < 2) {
    errors.city = 'Please enter your city (e.g. Bengaluru, Bhopal, Indore).';
  }

  if (!input.batchTiming.trim()) {
    errors.batchTiming = 'Please choose your preferred offline batch timing.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function calculateCoursePlan(
  courseId: CourseId,
  emiMonths: 6 | 9 | 12 = 12,
  applyEarlyCampusGrant = true
): PlanSummary {
  const course = COURSES.find((c) => c.id === courseId) ?? COURSES[0];
  const earlySeatSavingsInr = applyEarlyCampusGrant ? 4000 : 0;
  const netFeeInr = Math.max(0, course.tuitionFeeInr - earlySeatSavingsInr);
  const monthlyEmiInr = Math.round(netFeeInr / emiMonths);

  return {
    courseTitle: course.title,
    tuitionFeeInr: course.tuitionFeeInr,
    earlySeatSavingsInr,
    netFeeInr,
    monthlyEmiInr,
    emiMonths,
    seatsRemaining: course.seatsRemaining,
  };
}

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function generateCampusPassId(courseId: CourseId, phone: string, seedIndex: number): string {
  const prefixMap: Record<CourseId, string> = {
    'data-science-genai': 'DSAI',
    'fullstack-genai': 'FSAI',
    'java-dsa': 'JDSA',
  };
  const digits = normalizePhoneDigits(phone);
  const tail = digits.slice(-4).padStart(4, '0');
  const seq = String(100 + (seedIndex % 900));
  return `LMZ-${prefixMap[courseId]}-${tail}-${seq}`;
}

export function filterOutcomesByCourse(
  outcomes: StudentOutcome[],
  filter: CourseId | 'all'
): StudentOutcome[] {
  if (filter === 'all') {
    return outcomes;
  }
  return outcomes.filter((item) => item.courseId === filter);
}

export function matchCourseQuiz(optionId: string): {
  courseId: CourseId;
  courseTitle: string;
  tuitionFeeInr: number;
  emiPerMonthInr: number;
} {
  const map: Record<string, CourseId> = {
    'quiz-data': 'data-science-genai',
    'quiz-fullstack': 'fullstack-genai',
    'quiz-java': 'java-dsa',
    'quiz-beginner': 'data-science-genai',
  };
  const courseId = map[optionId] ?? 'data-science-genai';
  const course = COURSES.find((c) => c.id === courseId) ?? COURSES[0];
  return {
    courseId: course.id,
    courseTitle: course.title,
    tuitionFeeInr: course.tuitionFeeInr,
    emiPerMonthInr: course.emiPerMonthInr,
  };
}

