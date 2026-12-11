import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCoursePlan,
  filterOutcomesByCourse,
  formatInr,
  generateCampusPassId,
  getCourseHash,
  matchCourseQuiz,
  normalizePhoneDigits,
  parseRouteFromHash,
  validateLeadSubmission,
} from './leadValidation';
import { STUDENT_OUTCOMES } from '../data/courses';

test('parseRouteFromHash resolves all 3 course pages and defaults to home', () => {
  assert.deepEqual(parseRouteFromHash(''), { page: 'home' });
  assert.deepEqual(parseRouteFromHash('#/courses/data-science-genai'), {
    page: 'course',
    courseId: 'data-science-genai',
  });
  assert.deepEqual(parseRouteFromHash('#/courses/fullstack-genai'), {
    page: 'course',
    courseId: 'fullstack-genai',
  });
  assert.deepEqual(parseRouteFromHash('#/courses/java-dsa'), {
    page: 'course',
    courseId: 'java-dsa',
  });
  assert.deepEqual(parseRouteFromHash('#/courses/unknown'), { page: 'home' });
  assert.equal(getCourseHash('java-dsa'), '#/courses/java-dsa');
});

test('normalizePhoneDigits strips +91 and formatting characters', () => {
  assert.equal(normalizePhoneDigits('+91 98204-71590'), '9820471590');
  assert.equal(normalizePhoneDigits('09820471590'), '9820471590');
});

test('validateLeadSubmission catches empty and invalid inputs', () => {
  const result = validateLeadSubmission({
    fullName: 'A',
    email: 'invalid-email',
    phone: '12345',
    city: '',
    courseId: 'fullstack-genai',
    batchTiming: '',
    careerGoal: '',
    requestType: 'demo-visit',
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.city);
  assert.ok(result.errors.batchTiming);
});

test('validateLeadSubmission accepts valid offline campus booking', () => {
  const result = validateLeadSubmission({
    fullName: 'Aarav Sharma',
    email: 'aarav.sharma@example.com',
    phone: '+91 98765 43210',
    city: 'Bengaluru',
    courseId: 'data-science-genai',
    batchTiming: 'Morning (9:30 AM – 12:30 PM)',
    careerGoal: 'Transition to Data Science & Gen AI',
    requestType: 'seat-reservation',
  });

  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('calculateCoursePlan computes net fee and monthly EMI accurately', () => {
  const plan = calculateCoursePlan('fullstack-genai', 12, true);
  assert.equal(plan.tuitionFeeInr, 54000);
  assert.equal(plan.earlySeatSavingsInr, 4000);
  assert.equal(plan.netFeeInr, 50000);
  assert.equal(plan.monthlyEmiInr, 4167);
  assert.equal(formatInr(plan.netFeeInr), '₹50,000');
});

test('generateCampusPassId formats track prefix and phone tail deterministically', () => {
  assert.equal(generateCampusPassId('java-dsa', '+91 9876543210', 4), 'LMZ-JDSA-3210-104');
});

test('filterOutcomesByCourse returns all or track-specific outcomes', () => {
  const all = filterOutcomesByCourse(STUDENT_OUTCOMES, 'all');
  const dsaOnly = filterOutcomesByCourse(STUDENT_OUTCOMES, 'java-dsa');
  assert.equal(all.length, STUDENT_OUTCOMES.length);
  assert.ok(dsaOnly.length > 0);
  assert.ok(dsaOnly.every((o) => o.courseId === 'java-dsa'));
});

test('matchCourseQuiz maps each quiz option to the expected course track', () => {
  assert.equal(matchCourseQuiz('quiz-data').courseId, 'data-science-genai');
  assert.equal(matchCourseQuiz('quiz-fullstack').courseId, 'fullstack-genai');
  assert.equal(matchCourseQuiz('quiz-java').courseId, 'java-dsa');
  assert.equal(matchCourseQuiz('quiz-beginner').courseId, 'data-science-genai');
});
