import { mapProductToCourse } from '@/features/courses/mappers/course.mapper';
import type { DummyJsonProduct, RandomUserResult } from '@/lib/api/types';

const mockProduct: DummyJsonProduct = {
  id: 42,
  title: 'TypeScript Masterclass',
  description: 'Learn TypeScript from scratch.',
  category: 'programming',
  price: 49.99,
  thumbnail: 'https://example.com/thumb.jpg',
};

const mockInstructor: RandomUserResult = {
  name: {
    first: 'Jane',
    last: 'Doe',
  },
  picture: {
    large: 'https://example.com/large.jpg',
    medium: 'https://example.com/medium.jpg',
    thumbnail: 'https://example.com/small.jpg',
  },
};

describe('mapProductToCourse', () => {
  it('maps product fields to course domain model', () => {
    const course = mapProductToCourse(mockProduct, mockInstructor);

    expect(course).toEqual({
      id: '42',
      title: 'TypeScript Masterclass',
      description: 'Learn TypeScript from scratch.',
      thumbnail: 'https://example.com/thumb.jpg',
      category: 'programming',
      price: 49.99,
      instructorName: 'Jane Doe',
      instructorAvatar: 'https://example.com/medium.jpg',
    });
  });

  it('maps instructor name and avatar from random user result', () => {
    const instructor: RandomUserResult = {
      name: { first: 'John', last: 'Smith' },
      picture: {
        large: 'large',
        medium: 'medium-uri',
        thumbnail: 'thumb',
      },
    };

    const course = mapProductToCourse(mockProduct, instructor);

    expect(course.instructorName).toBe('John Smith');
    expect(course.instructorAvatar).toBe('medium-uri');
  });

  it('handles missing instructor last name by trimming', () => {
    const instructor: RandomUserResult = {
      name: { first: 'Solo', last: '' },
      picture: {
        large: 'large',
        medium: 'medium-uri',
        thumbnail: 'thumb',
      },
    };

    const course = mapProductToCourse(mockProduct, instructor);

    expect(course.instructorName).toBe('Solo');
  });

  it('stringifies numeric product id', () => {
    const course = mapProductToCourse({ ...mockProduct, id: 7 }, mockInstructor);

    expect(course.id).toBe('7');
    expect(typeof course.id).toBe('string');
  });
});
