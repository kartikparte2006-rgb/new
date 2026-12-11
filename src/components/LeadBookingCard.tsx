import { useEffect, useState } from 'react';
import { ArrowRight, MapPin, ShieldCheck } from 'lucide-react';
import { BRAND, COURSES, type CourseId } from '../data/courses';
import {
  calculateCoursePlan,
  formatInr,
  generateCampusPassId,
  validateLeadSubmission,
  type LeadBookingConfirmation,
  type LeadValidationErrors,
} from '../utils/leadValidation';

interface LeadBookingCardProps {
  selectedCourseId: CourseId;
  onCourseChange: (courseId: CourseId) => void;
  lockCourse?: boolean;
  bookingsCount: number;
  latestBooking: LeadBookingConfirmation | null;
  onBookingCreated: (booking: LeadBookingConfirmation) => void;
  title?: string;
}

export function LeadBookingCard({
  selectedCourseId,
  onCourseChange,
  lockCourse = false,
  bookingsCount,
  latestBooking,
  onBookingCreated,
  title = 'Register for Free Offline Demo Class',
}: LeadBookingCardProps) {
  const [requestType, setRequestType] = useState<'demo-visit' | 'seat-reservation'>('demo-visit');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Bengaluru');
  const [batchTiming, setBatchTiming] = useState<string>(BRAND.batchTimings[0]);
  const [careerGoal, setCareerGoal] = useState('');
  const [errors, setErrors] = useState<LeadValidationErrors>({});
  const [showFormOverride, setShowFormOverride] = useState(false);

  const plan = calculateCoursePlan(selectedCourseId, 12, true);

  useEffect(() => {
    setShowFormOverride(false);
  }, [latestBooking?.passId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateLeadSubmission({
      fullName,
      email,
      phone,
      city,
      courseId: selectedCourseId,
      batchTiming,
      careerGoal,
      requestType,
    });

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const course = COURSES.find((c) => c.id === selectedCourseId) ?? COURSES[0];
    const passId = generateCampusPassId(selectedCourseId, phone, bookingsCount + 1);

    onBookingCreated({
      passId,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      city: city.trim(),
      courseId: selectedCourseId,
      courseTitle: course.title,
      batchTiming,
      requestType,
      createdAtIso: new Date().toISOString(),
    });

    setFullName('');
    setPhone('');
    setEmail('');
    setCareerGoal('');
  };

  const showingConfirmation = Boolean(latestBooking) && !showFormOverride;

  if (showingConfirmation && latestBooking) {
    return (
      <div
        data-testid="booking-confirmation"
        className="bg-white rounded-[32px] shadow-[0_20px_50px_-16px_rgba(15,23,42,0.15)] p-8 sm:p-10 space-y-6"
      >
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#4C1D95] bg-[#EDE9FE] rounded-xl px-3.5 py-1.5">
          <ShieldCheck className="w-4 h-4 text-[#7C3AED]" aria-hidden="true" />
          <span>Offline Campus Pass Confirmed</span>
        </div>

        <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#111827]">
          You&apos;re Registered, {latestBooking.fullName}
        </h3>

        <div className="bg-[#F4F3FA] rounded-2xl p-5 space-y-3 text-sm">
          <div className="flex justify-between gap-2">
            <span className="text-slate-600 font-medium">Pass ID</span>
            <span className="font-mono font-semibold text-[#2563EB]">{latestBooking.passId}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-slate-600 font-medium">Course</span>
            <span className="font-semibold text-right text-[#111827]">
              {latestBooking.courseTitle}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-slate-600 font-medium">Campus City</span>
            <span className="font-semibold text-[#111827]">{latestBooking.city}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-slate-600 font-medium">Batch Timing</span>
            <span className="font-semibold text-right text-[#111827]">
              {latestBooking.batchTiming}
            </span>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed flex items-start gap-2.5">
          <MapPin className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Our academic counselor will message your campus pass and seat details to{' '}
            <strong className="text-[#111827]">{latestBooking.phone}</strong>.
          </span>
        </p>

        <button
          type="button"
          onClick={() => setShowFormOverride(true)}
          className="w-full inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-full px-6 py-4 text-sm font-bold cursor-pointer transition-colors"
        >
          <span>Book Another Campus Session</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[36px] shadow-[0_24px_60px_-16px_rgba(37,99,235,0.18)] p-4 sm:p-6 lg:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left Column: Dark Gradient Image Card with Inspiring Copy */}
      <div className="lg:col-span-5 relative rounded-[28px] overflow-hidden bg-[#181A20] text-white p-7 sm:p-8 flex flex-col justify-between min-h-[420px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40 bg-gradient-to-t from-[#2563EB] via-[#7C3AED]/20 to-transparent"
        />

        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-[11px] font-mono text-indigo-200">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span>LearnMize Offline Studios</span>
          </span>
        </div>

        <div className="relative z-10 space-y-3 pt-12">
          <h3 className="font-display text-3xl sm:text-[34px] font-bold text-white leading-[1.12]">
            Build your tech career with offline mastery.
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Bengaluru · Bhopal · Indore
          </p>
        </div>

        <div className="relative z-10 pt-6 flex items-center justify-between text-xs text-slate-400 font-mono">
          <span>{plan.seatsRemaining} seats left</span>
          <span className="text-[#93C5FD]">learnmize.com</span>
        </div>
      </div>

      {/* Right Column: Clean Form Container matching Reference UI */}
      <div className="lg:col-span-7 p-2 sm:p-4 flex flex-col justify-center">
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="space-y-1">
            <div className="w-8 h-8 rounded-xl bg-[#EDE9FE] text-[#7C3AED] inline-flex items-center justify-center font-bold text-sm mb-1">
              ⚡
            </div>
            <h3 className="font-display text-2xl font-bold text-[#111827]">{title}</h3>
            <p className="text-xs text-slate-500 font-medium">
              Welcome to LearnMize — Let&apos;s get started
            </p>
          </div>

          {/* Mode Switch Tabs */}
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F4F3FA] rounded-2xl">
            <button
              type="button"
              onClick={() => setRequestType('demo-visit')}
              aria-pressed={requestType === 'demo-visit'}
              className={`py-2 px-3 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                requestType === 'demo-visit'
                  ? 'bg-[#2563EB] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#111827]'
              }`}
            >
              Free Offline Demo
            </button>
            <button
              type="button"
              onClick={() => setRequestType('seat-reservation')}
              aria-pressed={requestType === 'seat-reservation'}
              className={`py-2 px-3 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                requestType === 'seat-reservation'
                  ? 'bg-[#2563EB] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#111827]'
              }`}
            >
              Reserve Cohort Seat
            </button>
          </div>

          <div className="space-y-3.5">
            <div>
              <label htmlFor="lead-name" className="block text-xs font-semibold text-slate-700 mb-1">
                Full Name *
              </label>
              <input
                id="lead-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Aarav Sharma"
                className="w-full bg-[#F5F7FA] border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#2563EB]"
              />
              {errors.fullName && (
                <p role="alert" className="mt-1 text-xs text-rose-600 font-medium">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="lead-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                  Phone / WhatsApp *
                </label>
                <input
                  id="lead-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full bg-[#F5F7FA] border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#2563EB]"
                />
                {errors.phone && (
                  <p role="alert" className="mt-1 text-xs text-rose-600 font-medium">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="lead-email" className="block text-xs font-semibold text-slate-700 mb-1">
                  Email *
                </label>
                <input
                  id="lead-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full bg-[#F5F7FA] border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#2563EB]"
                />
                {errors.email && (
                  <p role="alert" className="mt-1 text-xs text-rose-600 font-medium">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label htmlFor="lead-city" className="block text-xs font-semibold text-slate-700 mb-1">
                  Campus City *
                </label>
                <select
                  id="lead-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#F5F7FA] border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-[#111827] focus:outline-none focus:bg-white focus:border-[#2563EB]"
                >
                  {BRAND.campusLocations.map((loc) => (
                    <option key={loc.city} value={loc.city}>
                      {loc.city}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="lead-course" className="block text-xs font-semibold text-slate-700 mb-1">
                  Course Track
                </label>
                <select
                  id="lead-course"
                  value={selectedCourseId}
                  disabled={lockCourse}
                  onChange={(e) => onCourseChange(e.target.value as CourseId)}
                  className="w-full bg-[#F5F7FA] border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-[#111827] disabled:opacity-75 focus:outline-none focus:bg-white focus:border-[#2563EB]"
                >
                  {COURSES.map((course) => (
                    <option key={course.id} value={course.id}>
                      {course.shortTitle}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="lead-timing" className="block text-xs font-semibold text-slate-700 mb-1">
                  Batch Slot
                </label>
                <select
                  id="lead-timing"
                  value={batchTiming}
                  onChange={(e) => setBatchTiming(e.target.value)}
                  className="w-full bg-[#F5F7FA] border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-[#111827] focus:outline-none focus:bg-white focus:border-[#2563EB]"
                >
                  {BRAND.batchTimings.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot.split(' ')[0]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="bg-[#EDE9FE]/70 rounded-xl px-3.5 py-2.5 flex items-center justify-between text-xs">
            <span className="font-medium text-[#3B0764]">Scholarship price:</span>
            <span className="font-mono font-semibold text-[#4C1D95]">
              {formatInr(plan.netFeeInr)} · {formatInr(plan.monthlyEmiInr)}/mo
            </span>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-xl px-6 py-3.5 text-sm font-bold cursor-pointer transition-colors shadow-md"
          >
            <span>
              {requestType === 'seat-reservation'
                ? 'Lock My Offline Seat'
                : 'Create new account & Register'}
            </span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <p className="text-center text-xs text-slate-500 pt-1">
            Already registered?{' '}
            <button
              type="button"
              onClick={() => setShowFormOverride(true)}
              className="text-[#2563EB] font-semibold hover:underline cursor-pointer"
            >
              Sign In
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
