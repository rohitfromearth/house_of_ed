import { useCallback } from 'react';

import { useEnrollmentStore } from '@/store/enrollment/enrollment.store';

export function useEnrollment(courseId: string) {
  const isEnrolled = useEnrollmentStore((state) => state.enrolledCourseIds.includes(courseId));
  const enroll = useEnrollmentStore((state) => state.enroll);

  const handleEnroll = useCallback(() => {
    enroll(courseId);
  }, [courseId, enroll]);

  return {
    isEnrolled,
    enroll: handleEnroll,
  };
}
