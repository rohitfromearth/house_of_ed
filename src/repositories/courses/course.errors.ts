import { getCourseErrorMessage } from '@/lib/error/error-messages';

export class CourseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CourseError';
  }
}

export function toCourseError(error: unknown): CourseError {
  if (error instanceof CourseError) {
    return error;
  }

  return new CourseError(getCourseErrorMessage(error));
}
