import type { DummyJsonProduct, RandomUserResult } from '@/lib/api/types';
import type { Course } from '@/features/courses/types/course.types';

export function mapProductToCourse(
  product: DummyJsonProduct,
  instructor: RandomUserResult,
): Course {
  return {
    id: String(product.id),
    title: product.title,
    description: product.description,
    thumbnail: product.thumbnail,
    category: product.category,
    price: product.price,
    instructorName: `${instructor.name.first} ${instructor.name.last}`.trim(),
    instructorAvatar: instructor.picture.medium,
  };
}
