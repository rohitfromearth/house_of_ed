export type Course = {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  instructorName: string;
  instructorAvatar: string;
  category: string;
  price: number;
};

export type CoursesResult = {
  courses: Course[];
  total: number;
  skip: number;
  limit: number;
};

export type GetCoursesParams = {
  search?: string;
  limit?: number;
  skip?: number;
};
