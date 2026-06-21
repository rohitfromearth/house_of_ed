import { Stack, useLocalSearchParams } from 'expo-router';

import { ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';



import { PulseSkeleton } from '@/components/ui/pulse-skeleton';

import { theme } from '@/constants/theme';

import { CourseDetailActions } from '@/features/courses/components/course-detail-actions';

import { CourseDetailHeader } from '@/features/courses/components/course-detail-header';

import { CourseMeta } from '@/features/courses/components/course-meta';

import { useCourse } from '@/features/courses/hooks/use-course';

import { useEnrollment } from '@/features/courses/hooks/use-enrollment';

import { CourseError } from '@/repositories/courses/course.errors';



function CourseDetailSkeleton() {

  return (

    <View className="flex-1 bg-lms-background">

      <PulseSkeleton className="h-64 rounded-b-3xl bg-gray-200" />

      <View className="gap-3 px-5 pt-6">

        <PulseSkeleton className="h-8 w-4/5 rounded-xl bg-gray-200" />

        <View className="mt-2 flex-row items-center gap-3">

          <PulseSkeleton className="h-12 w-12 rounded-full bg-gray-200" />

          <View className="gap-2">

            <PulseSkeleton className="h-3 w-20 rounded bg-gray-200" />

            <PulseSkeleton className="h-5 w-36 rounded bg-gray-200" />

          </View>

        </View>

        <View className="mt-2 flex-row items-center justify-between">

          <PulseSkeleton className="h-7 w-24 rounded-full bg-gray-200" />

          <PulseSkeleton className="h-8 w-20 rounded bg-gray-200" />

        </View>

        <PulseSkeleton className="mt-6 h-5 w-40 rounded bg-gray-200" />

        <PulseSkeleton className="h-4 w-full rounded bg-gray-200" />

        <PulseSkeleton className="h-4 w-full rounded bg-gray-200" />

        <PulseSkeleton className="h-4 w-3/4 rounded bg-gray-200" />

        <View className="mt-6 flex-row gap-3">

          <PulseSkeleton className="h-11 flex-1 rounded-xl bg-gray-200" />

          <PulseSkeleton className="h-11 flex-1 rounded-xl bg-gray-200" />

        </View>

      </View>

    </View>

  );

}



function getErrorMessage(error: unknown): string {

  if (!error) {

    return 'Failed to load course.';

  }



  if (error instanceof CourseError) {

    return error.message;

  }



  return 'Failed to load course. Please try again.';

}



function resolveCourseId(id: string | string[] | undefined): string {

  if (Array.isArray(id)) {

    return id[0] ?? '';

  }



  return id ?? '';

}



export default function CourseDetailScreen() {

  const { id } = useLocalSearchParams<{ id: string }>();

  const courseId = resolveCourseId(id);

  const { data: course, isLoading, error, refetch } = useCourse(courseId);

  const { isEnrolled, enroll } = useEnrollment(courseId);



  const handleRetry = () => {

    void refetch();

  };



  if (isLoading) {

    return (

      <>

        <Stack.Screen options={{ headerShown: true, title: 'Course' }} />

        <SafeAreaView className="flex-1 bg-lms-background" edges={['bottom']}>

          <CourseDetailSkeleton />

          <View className="absolute inset-0 items-center justify-center">

            <ActivityIndicator

              accessibilityLabel="Loading course"

              color={theme.colors.primary}

              size="large"

            />

          </View>

        </SafeAreaView>

      </>

    );

  }



  if (error || !course) {

    return (

      <>

        <Stack.Screen options={{ headerShown: true, title: 'Course' }} />

        <SafeAreaView className="flex-1 bg-lms-background px-6" edges={['bottom']}>

          <View className="flex-1 items-center justify-center">

            <Text

              accessibilityRole="header"

              className="text-center text-xl font-semibold text-lms-text"

            >

              Unable to load course

            </Text>

            <Text className="mt-2 text-center text-base text-lms-muted">

              {getErrorMessage(error)}

            </Text>

            <Pressable

              accessibilityRole="button"

              accessibilityLabel="Retry loading course"

              className="mt-6 min-h-11 rounded-xl bg-lms-primary px-6 py-3 shadow-sm"

              onPress={handleRetry}

            >

              <Text className="text-base font-semibold text-white">Retry</Text>

            </Pressable>

          </View>

        </SafeAreaView>

      </>

    );

  }



  return (

    <>

      <Stack.Screen options={{ headerShown: true, title: course.title }} />

      <SafeAreaView className="flex-1 bg-lms-background" edges={['bottom']}>

        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>

          <CourseDetailHeader course={course} />

          <CourseMeta course={course} />

          <CourseDetailActions courseId={course.id} isEnrolled={isEnrolled} onEnroll={enroll} />

        </ScrollView>

      </SafeAreaView>

    </>

  );

}


