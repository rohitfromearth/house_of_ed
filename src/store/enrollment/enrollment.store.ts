import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { AsyncStorage } from '@/lib/storage/async-storage';
import { STORAGE_KEYS } from '@/lib/storage/storage-keys';

type EnrollmentState = {
  enrolledCourseIds: string[];
};

type EnrollmentActions = {
  enroll: (id: string) => void;
  isEnrolled: (id: string) => boolean;
};

type EnrollmentStore = EnrollmentState & EnrollmentActions;

export const useEnrollmentStore = create<EnrollmentStore>()(
  persist(
    (set, get) => ({
      enrolledCourseIds: [],
      enroll: (id) =>
        set((state) => ({
          enrolledCourseIds: state.enrolledCourseIds.includes(id)
            ? state.enrolledCourseIds
            : [...state.enrolledCourseIds, id],
        })),
      isEnrolled: (id) => get().enrolledCourseIds.includes(id),
    }),
    {
      name: STORAGE_KEYS.ENROLLMENTS,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ enrolledCourseIds: state.enrolledCourseIds }),
    },
  ),
);
