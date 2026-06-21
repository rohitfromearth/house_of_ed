import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

import { useEnrollmentStore } from '@/store/enrollment/enrollment.store';

describe('useEnrollmentStore', () => {
  beforeEach(async () => {
    await mockAsyncStorage.clear();
    useEnrollmentStore.setState({ enrolledCourseIds: [] });
  });

  it('enroll adds a course id', () => {
    useEnrollmentStore.getState().enroll('course-1');

    expect(useEnrollmentStore.getState().enrolledCourseIds).toEqual(['course-1']);
    expect(useEnrollmentStore.getState().isEnrolled('course-1')).toBe(true);
  });

  it('prevents duplicate enrollments for the same course id', () => {
    useEnrollmentStore.getState().enroll('course-1');
    useEnrollmentStore.getState().enroll('course-1');

    expect(useEnrollmentStore.getState().enrolledCourseIds).toEqual(['course-1']);
  });

  it('tracks multiple unique enrollments', () => {
    useEnrollmentStore.getState().enroll('course-1');
    useEnrollmentStore.getState().enroll('course-2');

    expect(useEnrollmentStore.getState().enrolledCourseIds).toEqual(['course-1', 'course-2']);
    expect(useEnrollmentStore.getState().isEnrolled('course-2')).toBe(true);
    expect(useEnrollmentStore.getState().isEnrolled('course-3')).toBe(false);
  });
});
