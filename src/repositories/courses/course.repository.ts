import { mapProductToCourse } from '@/features/courses/mappers/course.mapper';
import type { Course, CoursesResult, GetCoursesParams } from '@/features/courses/types/course.types';
import { apiClient } from '@/lib/api/client';
import { COURSE_API_PATHS, RANDOM_USER_API_PATHS } from '@/lib/api/endpoints';
import type {
  FreeApiProductDto,
  FreeApiProductsPageData,
  FreeApiRandomUserDto,
  FreeApiResponse,
  RandomUserResult,
} from '@/lib/api/types';
import { CourseError, toCourseError } from '@/repositories/courses/course.errors';

const DEFAULT_LIMIT = 30;

type ProductsPage = {
  products: FreeApiProductDto[];
  total: number;
  skip: number;
  limit: number;
};

function skipToPage(skip: number, limit: number): number {
  return Math.floor(skip / limit) + 1;
}

function mapProductsPage(pageData: FreeApiProductsPageData, skip: number): ProductsPage {
  return {
    products: pageData.data,
    total: pageData.totalItems,
    skip,
    limit: pageData.limit,
  };
}

function toInstructorResult(user: FreeApiRandomUserDto): RandomUserResult {
  return {
    name: user.name,
    picture: user.picture,
  };
}

export class CourseRepository {
  async getCourses(params: GetCoursesParams = {}): Promise<CoursesResult> {
    try {
      const { search, limit = DEFAULT_LIMIT, skip = 0 } = params;
      const productsResponse = search
        ? await this.fetchProductsBySearch(search, limit, skip)
        : await this.fetchProducts(limit, skip);

      const courses = await this.mapProductsToCourses(productsResponse.products);

      return {
        courses,
        total: productsResponse.total,
        skip: productsResponse.skip,
        limit: productsResponse.limit,
      };
    } catch (error) {
      throw toCourseError(error);
    }
  }

  async getCourse(id: string): Promise<Course> {
    try {
      const productId = Number(id);

      if (!Number.isFinite(productId) || productId <= 0) {
        throw new CourseError('The requested course could not be found.');
      }

      const { data } = await apiClient.get<FreeApiResponse<FreeApiProductDto>>(
        `${COURSE_API_PATHS.PRODUCTS}/${productId}`,
      );

      const instructor = await this.fetchInstructor(productId);

      return mapProductToCourse(data.data, instructor);
    } catch (error) {
      throw toCourseError(error);
    }
  }

  private async fetchProducts(limit: number, skip: number): Promise<ProductsPage> {
    const { data } = await apiClient.get<FreeApiResponse<FreeApiProductsPageData>>(
      COURSE_API_PATHS.PRODUCTS,
      {
        params: {
          limit,
          page: skipToPage(skip, limit),
        },
      },
    );

    return mapProductsPage(data.data, skip);
  }

  private async fetchProductsBySearch(
    search: string,
    limit: number,
    skip: number,
  ): Promise<ProductsPage> {
    const { data } = await apiClient.get<FreeApiResponse<FreeApiProductsPageData>>(
      COURSE_API_PATHS.PRODUCT_SEARCH,
      {
        params: {
          query: search,
          limit,
          page: skipToPage(skip, limit),
        },
      },
    );

    return mapProductsPage(data.data, skip);
  }

  private async mapProductsToCourses(products: FreeApiProductDto[]): Promise<Course[]> {
    return Promise.all(
      products.map(async (product) => {
        const instructor = await this.fetchInstructor(product.id);
        return mapProductToCourse(product, instructor);
      }),
    );
  }

  private async fetchInstructor(productId: number): Promise<RandomUserResult> {
    const { data } = await apiClient.get<FreeApiResponse<FreeApiRandomUserDto>>(
      `${RANDOM_USER_API_PATHS.USER_BY_ID}/${productId}`,
    );

    return toInstructorResult(data.data);
  }
}

export const courseRepository = new CourseRepository();
