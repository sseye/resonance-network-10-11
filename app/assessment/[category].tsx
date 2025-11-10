import React, {
  useEffect,
  useMemo,
  useState,
  useCallback,
  useRef,
} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import tw from 'twrnc';
import {
  Activity,
  Book,
  Brain,
  Briefcase,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Coins,
  Compass,
  Crown,
  GraduationCap,
  Heart,
  Home,
  Palette,
  Sparkles,
  Star,
  Users,
  type LucideIcon,
} from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, Card, CardContent, RadioGroup, Slider, Textarea } from '@/components/ui';
import {
  ASSESSMENT_CATEGORY_META,
  ASSESSMENT_CATEGORY_ORDER,
  type AssessmentCategoryMeta,
} from '@/src/features/assessment/constants';
import {
  getAssessmentQuestions,
  ASSESSMENT_QUESTIONS,
} from '@/src/features/assessment/questions';
import { useAssessmentStore } from '@/src/stores/useAssessmentStore';
import type {
  AssessmentCategory,
  AssessmentQuestion,
} from '@/src/types';

const CATEGORY_ICON_MAP: Record<
  AssessmentCategoryMeta['icon'],
  LucideIcon
> = {
  heart: Heart,
  coins: Coins,
  sparkles: Sparkles,
  brain: Brain,
  users: Users,
  palette: Palette,
  briefcase: Briefcase,
  compass: Compass,
  activity: Activity,
  home: Home,
  book: Book,
  crown: Crown,
  clock: Clock,
  graduationCap: GraduationCap,
  star: Star,
};

export default function AssessmentCategoryScreen() {
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ScrollView | null>(null);
  const params = useLocalSearchParams<{ category?: AssessmentCategory }>();
  const category = params.category as AssessmentCategory | undefined;
  const isValidCategory =
    !!category && ASSESSMENT_CATEGORY_ORDER.includes(category);

  const responses = useAssessmentStore((state) => state.responses);
  const progress = useAssessmentStore((state) => state.progress);
  const saveState = useAssessmentStore((state) => state.saveState);
  const saveAnswer = useAssessmentStore((state) => state.saveAnswer);
  const submitAssessment = useAssessmentStore((state) => state.submitAssessment);
  const fetchAssessments = useAssessmentStore((state) => state.fetchAssessments);
  const loading = useAssessmentStore((state) => state.loading);
  const setCurrentCategory = useAssessmentStore((state) => state.setCurrentCategory);

  useEffect(() => {
    fetchAssessments();
  }, [fetchAssessments]);

  const questions = useMemo(() => {
    if (!category || !isValidCategory) return [];
    return getAssessmentQuestions(category);
  }, [category, isValidCategory]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [hasSyncedInitialIndex, setHasSyncedInitialIndex] = useState(false);
  const previousCategoryRef = useRef<AssessmentCategory | null>(null);

  useEffect(() => {
    if (!category || !isValidCategory) return;
    if (previousCategoryRef.current !== category) {
      previousCategoryRef.current = category;
      setActiveIndex(0);
      setHasSyncedInitialIndex(false);
    }
  }, [category, isValidCategory]);

  useEffect(() => {
    if (
      !category ||
      !isValidCategory ||
      hasSyncedInitialIndex ||
      questions.length === 0
    ) {
      return;
    }

    const categoryResponses = responses[category] || {};
    const firstIncompleteIndex = questions.findIndex(
      (question) => !categoryResponses[question.id]
    );
    setActiveIndex(
      firstIncompleteIndex >= 0 ? firstIncompleteIndex : 0
    );
    setHasSyncedInitialIndex(true);
  }, [
    category,
    isValidCategory,
    questions,
    responses,
    hasSyncedInitialIndex,
  ]);

  const meta = category ? ASSESSMENT_CATEGORY_META[category] : null;
  const Icon = meta ? CATEGORY_ICON_MAP[meta.icon] : null;
  const currentQuestion: AssessmentQuestion | undefined =
    questions[activeIndex];
  const answersForCategory = category ? responses[category] || {} : {};
  const answeredCount = Object.keys(answersForCategory).length;
  const totalQuestions = category
    ? ASSESSMENT_QUESTIONS[category]?.length ?? 0
    : 0;
  const canSubmit = answeredCount === totalQuestions && totalQuestions > 0;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ y: 0, animated: true });
    }
  }, [activeIndex]);

  const handleValueChange = useCallback(
    (value: string | number) => {
      if (!category || !currentQuestion) return;
      saveAnswer(category, {
        question_id: currentQuestion.id,
        value,
      });
    },
    [category, currentQuestion, saveAnswer]
  );

  const getQuestionValue = () => {
    if (!category || !currentQuestion) return undefined;
    return answersForCategory[currentQuestion.id]?.value;
  };

  const questionHasAnswer = useMemo(() => {
    const value = getQuestionValue();
    if (value === undefined || value === null) return false;
    if (
      currentQuestion?.response_type === 'text' &&
      typeof value === 'string'
    ) {
      return value.trim().length > 0;
    }
    return true;
  }, [currentQuestion, answersForCategory]);

  const handlePrev = () => {
    setActiveIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleNext = () => {
    if (activeIndex < questions.length - 1) {
      setActiveIndex((prev) => prev + 1);
    }
  };

  const handleSubmitCategory = async () => {
    if (!category) return;

    if (!canSubmit) {
      Alert.alert(
        'Complete all questions',
        'Please answer every question before submitting this category.'
      );
      return;
    }

    const result = await submitAssessment(category);

    if (result.success) {
      Alert.alert(
        'Category complete',
        'Great work! This assessment will now inform your personalized matches.',
        [
          {
            text: 'Done',
            onPress: () => router.push('/assessment'),
          },
        ]
      );
    } else if (result.error) {
      Alert.alert(
        'Unable to submit',
        result.error.message || 'Please try again in a moment.'
      );
    }
  };

  const handleCategoryChange = useCallback(
    (nextCategory: AssessmentCategory) => {
      if (nextCategory === category) return;
      setCurrentCategory(nextCategory);
      router.replace({
        pathname: '/assessment/[category]',
        params: { category: nextCategory },
      });
    },
    [category, setCurrentCategory]
  );

  if (!isValidCategory || !category || !meta || !currentQuestion) {
    return (
      <View style={tw`flex-1 items-center justify-center bg-white px-6`}>
        <Text style={tw`text-xl font-semibold mb-3`}>
          This category is not available.
        </Text>
        <Text style={tw`text-gray-600 text-center mb-6`}>
          Try opening the assessment again from the overview screen.
        </Text>
        <Button onPress={() => router.replace('/assessment')}>
          Go to Assessment Overview
        </Button>
      </View>
    );
  }

  const renderScaleInput = () => {
    const savedValue = getQuestionValue();
    const scale = currentQuestion.scale ?? {
      min: 1,
      max: 5,
      step: 1,
      minLabel: 'Low',
      maxLabel: 'High',
    };
    const defaultValue = Math.round((scale.min + scale.max) / 2);
    const sliderValue =
      typeof savedValue === 'number' ? savedValue : defaultValue;

    return (
      <Slider
        value={sliderValue}
        min={scale.min}
        max={scale.max}
        step={scale.step}
        minLabel={scale.minLabel}
        maxLabel={scale.maxLabel}
        showLabels
        onChange={(value) => handleValueChange(value)}
      />
    );
  };

  const renderMultipleChoiceInput = () => {
    const savedValue = getQuestionValue();
    return (
      <RadioGroup
        options={currentQuestion.options || []}
        value={savedValue}
        onChange={(value) => handleValueChange(value)}
      />
    );
  };

  const renderTextInput = () => {
    const savedValue = getQuestionValue();
    return (
      <Textarea
        placeholder={currentQuestion.placeholder}
        value={typeof savedValue === 'string' ? savedValue : ''}
        onChangeText={(text) => handleValueChange(text)}
        helperText={
          currentQuestion.helper_text ??
          'Short paragraphs help us understand the nuance.'
        }
        rows={5}
      />
    );
  };

  const currentSaveState = category ? saveState[category] : undefined;

  const saveMessage = useMemo(() => {
    if (!currentSaveState) {
      return 'Answers save automatically as you go.';
    }
    if (currentSaveState.status === 'saving') {
      return 'Saving…';
    }
    if (currentSaveState.lastSavedAt) {
      return `Saved ${formatRelativeLabel(currentSaveState.lastSavedAt)}`;
    }
    return 'Answers saved.';
  }, [currentSaveState]);

  const renderQuestionInput = () => {
    switch (currentQuestion.response_type) {
      case 'multiple_choice':
        return renderMultipleChoiceInput();
      case 'text':
        return renderTextInput();
      case 'scale':
      default:
        return renderScaleInput();
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={tw`flex-1 bg-gray-50 dark:bg-gray-950`}
    >
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={meta.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[tw`px-6 pb-10 rounded-b-3xl`, { paddingTop: insets.top + 16 }]}
        >
          <TouchableOpacity
            onPress={() => router.back()}
            style={tw`flex-row items-center mb-4`}
          >
            <ChevronLeft color="#ffffff" size={20} />
            <Text style={tw`text-white ml-2 font-semibold`}>
              Back to Assessment
            </Text>
          </TouchableOpacity>

          <View style={tw`flex-row items-center mb-4`}>
            <View
              style={tw`w-12 h-12 rounded-2xl bg-white/15 items-center justify-center mr-4`}
            >
              {Icon && <Icon color="#ffffff" size={24} />}
            </View>
            <View style={tw`flex-1`}>
              <Text style={tw`text-white/80 text-xs uppercase`}>
                {meta.subtitle}
              </Text>
              <Text style={tw`text-white text-2xl font-bold`}>
                {meta.title}
              </Text>
            </View>
          </View>

          <View style={tw`flex-row flex-wrap gap-2`}>
            {meta.traits.map((trait) => (
              <View
                key={trait}
                style={tw`px-2 py-1 rounded-full bg-white/20`}
              >
                <Text style={tw`text-white text-xs font-semibold`}>
                  {trait}
                </Text>
              </View>
            ))}
          </View>

          <View style={tw`mt-4`}>
            <Text style={tw`text-white text-sm`}>
              Question {activeIndex + 1} of {questions.length}
            </Text>
            <View style={tw`h-2 rounded-full bg-white/30 mt-2`}>
              <View
                style={[
                  tw`h-full rounded-full bg-white`,
                  {
                    width: `${((activeIndex + 1) / questions.length) * 100}%`,
                  },
                ]}
              />
            </View>
          </View>
        </LinearGradient>

        <View style={tw`px-6 -mt-8`}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={tw`pb-4`}
          >
            {ASSESSMENT_CATEGORY_ORDER.map((cat) => {
              const meta = ASSESSMENT_CATEGORY_META[cat];
              const isCurrentCategory = cat === category;
              const catProgress = progress[cat];
              return (
                <TouchableOpacity
                  key={cat}
                  onPress={() => handleCategoryChange(cat)}
                  style={[
                    tw`px-4 py-2 mr-3 rounded-full border`,
                    isCurrentCategory
                      ? tw`bg-blue-600 border-blue-600`
                      : catProgress?.completed
                      ? tw`border-green-400`
                      : tw`border-gray-300`,
                  ]}
                >
                  <Text
                    style={[
                      tw`text-xs font-semibold`,
                      isCurrentCategory
                        ? tw`text-white`
                        : catProgress?.completed
                        ? tw`text-green-700`
                        : tw`text-gray-600`,
                    ]}
                  >
                    {meta.title.split('&')[0].trim()}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <Card className="shadow-lg mb-4">
            <CardContent>
              <Text style={tw`text-xs uppercase text-gray-400 mb-2`}>
                Question {activeIndex + 1}
              </Text>
              <Text style={tw`text-xl font-semibold text-gray-900 mb-3`}>
                {currentQuestion.question_text}
              </Text>
              {currentQuestion.helper_text && currentQuestion.response_type !== 'text' && (
                <Text style={tw`text-sm text-gray-500 mb-4`}>
                  {currentQuestion.helper_text}
                </Text>
              )}
              {renderQuestionInput()}
            </CardContent>
          </Card>

          <Card className="mb-4">
            <CardContent>
              <Text style={tw`text-sm text-gray-500`}>
                {saveMessage}
              </Text>
              <View style={tw`flex-row items-center mt-3`}>
                <CheckCircle2 color={tw.color('green-500')} size={20} />
                <Text style={tw`ml-2 text-sm text-gray-600`}>
                  {answeredCount} of {questions.length} answers saved
                </Text>
              </View>
            </CardContent>
          </Card>

          <View style={tw`flex-row flex-wrap gap-2 mb-6`}>
            {questions.map((question, index) => {
              const answered = Boolean(answersForCategory[question.id]);
              const isActive = index === activeIndex;

              return (
                <TouchableOpacity
                  key={question.id}
                  onPress={() => setActiveIndex(index)}
                  style={[
                    tw`w-8 h-8 rounded-full items-center justify-center border`,
                    isActive
                      ? tw`bg-blue-600 border-blue-600`
                      : answered
                      ? tw`border-green-500`
                      : tw`border-gray-300`,
                    answered && !isActive && tw`bg-green-50`,
                  ]}
                >
                  <Text
                    style={[
                      tw`text-xs font-semibold`,
                      isActive
                        ? tw`text-white`
                        : answered
                        ? tw`text-green-700`
                        : tw`text-gray-500`,
                    ]}
                  >
                    {index + 1}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={tw`flex-row items-center justify-between gap-3`}>
            <Button
              variant="ghost"
              className="flex-1 bg-gray-100"
              onPress={handlePrev}
              disabled={activeIndex === 0}
            >
              <Text style={tw`text-gray-700 font-semibold`}>
                Previous
              </Text>
            </Button>

            {activeIndex === questions.length - 1 ? (
              <Button
                className="flex-1"
                onPress={handleSubmitCategory}
                disabled={!canSubmit || loading}
                loading={loading}
              >
                Complete Category
              </Button>
            ) : (
              <Button
                className="flex-1"
                onPress={handleNext}
                disabled={!questionHasAnswer}
              >
                Next
              </Button>
            )}
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function formatRelativeLabel(timestamp: string) {
  const date = new Date(timestamp);
  const diff = Date.now() - date.getTime();
  if (Number.isNaN(diff)) {
    return 'Saved';
  }
  if (diff < 60 * 1000) {
    return 'just now';
  }
  if (diff < 60 * 60 * 1000) {
    const minutes = Math.round(diff / (60 * 1000));
    return `${minutes}m ago`;
  }
  return `at ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
}

  const renderQuestionInput = () => {
}
