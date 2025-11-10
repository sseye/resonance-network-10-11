import { create } from 'zustand';

import { supabase } from '../services/supabase';
import { useAuthStore } from './useAuthStore';
import {
  Assessment,
  AssessmentAnswer,
  AssessmentCategory,
  AssessmentProgress,
  AssessmentStore,
  ApiResponse,
} from '../types';
import { ASSESSMENT_CATEGORY_ORDER } from '../features/assessment/constants';
import { ASSESSMENT_QUESTIONS } from '../features/assessment/questions';

const draftTimers: Partial<
  Record<AssessmentCategory, ReturnType<typeof setTimeout>>
> = {};

const createInitialProgress = (): Record<
  AssessmentCategory,
  AssessmentProgress
> => {
  return ASSESSMENT_CATEGORY_ORDER.reduce((acc, category) => {
    acc[category] = {
      category,
      completed: false,
      answers_count: 0,
      total_questions: ASSESSMENT_QUESTIONS[category]?.length ?? 0,
    };
    return acc;
  }, {} as Record<AssessmentCategory, AssessmentProgress>);
};

const createInitialResponses = (): Record<
  AssessmentCategory,
  Record<string, AssessmentAnswer>
> => {
  return ASSESSMENT_CATEGORY_ORDER.reduce((acc, category) => {
    acc[category] = {};
    return acc;
  }, {} as Record<AssessmentCategory, Record<string, AssessmentAnswer>>);
};

const createInitialSaveState = (): Record<
  AssessmentCategory,
  { status: 'idle' | 'saving' | 'saved'; lastSavedAt: string | null }
> => {
  return ASSESSMENT_CATEGORY_ORDER.reduce((acc, category) => {
    acc[category] = {
      status: 'idle',
      lastSavedAt: null,
    };
    return acc;
  }, {} as Record<AssessmentCategory, { status: 'idle' | 'saving' | 'saved'; lastSavedAt: string | null }>);
};

const mapAnswersToRecord = (
  answers: unknown
): Record<string, AssessmentAnswer> => {
  if (!Array.isArray(answers)) {
    return {};
  }

  return answers.reduce<Record<string, AssessmentAnswer>>((acc, answer) => {
    if (
      answer &&
      typeof answer === 'object' &&
      'question_id' in answer &&
      typeof answer.question_id === 'string'
    ) {
      acc[answer.question_id] = {
        question_id: answer.question_id,
        value: (answer as AssessmentAnswer).value,
        answered_at:
          (answer as AssessmentAnswer).answered_at ||
          new Date().toISOString(),
      };
    }
    return acc;
  }, {});
};

const upsertAssessmentList = (
  assessments: Assessment[],
  updated: Assessment
): Assessment[] => {
  const filtered = assessments.filter(
    (item) =>
      !(
        item.user_id === updated.user_id &&
        item.category === updated.category
      )
  );
  return [...filtered, updated];
};

export const useAssessmentStore = create<AssessmentStore>((set, get) => {
  const persistCategoryAnswers = async (
    category: AssessmentCategory,
    options: { markCompleted?: boolean; silent?: boolean } = {}
  ): Promise<ApiResponse<Assessment>> => {
    const { markCompleted = false, silent = false } = options;
    const user = useAuthStore.getState().user;

    if (!user) {
      return {
        success: false,
        error: { message: 'Please sign in to save your assessment.' },
      };
    }

    const responses = get().responses[category] || {};
    const answers = Object.values(responses);

    if (answers.length === 0) {
      return {
        success: false,
        error: { message: 'Please answer at least one question first.' },
      };
    }

    const existing = get().assessments.find(
      (assessment) =>
        assessment.user_id === user.id && assessment.category === category
    );

    if (!silent) {
      set({ loading: true });
    }

    try {
      const payload = {
        user_id: user.id,
        category,
        answers,
        completed_at: markCompleted
          ? new Date().toISOString()
          : existing?.completed_at ?? null,
      };

      const { data, error } = await supabase
        .from('assessments')
        .upsert(payload, { onConflict: 'user_id,category' })
        .select()
        .single();

      if (error) {
        return {
          success: false,
          error: {
            message: error.message,
            code: error.code,
          },
        };
      }

      const typedData = data as Assessment;

      set((state) => {
        const totalQuestions =
          ASSESSMENT_QUESTIONS[category]?.length ?? answers.length;
        const answersCount = answers.length;

        return {
          assessments: upsertAssessmentList(state.assessments, typedData),
          progress: {
            ...state.progress,
            [category]: {
              category,
              answers_count: answersCount,
              total_questions: totalQuestions,
              completed: Boolean(typedData.completed_at),
            },
          },
          saveState: {
            ...state.saveState,
            [category]: {
              status: 'saved',
              lastSavedAt: new Date().toISOString(),
            },
          },
        };
      });

      return {
        success: true,
        data: typedData,
      };
    } catch (error) {
      return {
        success: false,
        error: {
          message:
            error instanceof Error ? error.message : 'Unable to save answers.',
        },
      };
    } finally {
      if (!silent) {
        set({ loading: false });
      }
    }
  };

  return {
    assessments: [],
    progress: createInitialProgress(),
    responses: createInitialResponses(),
    saveState: createInitialSaveState(),
    currentCategory: null,
    loading: false,

    setCurrentCategory: (category) => set({ currentCategory: category }),

    fetchAssessments: async () => {
      const user = useAuthStore.getState().user;
      if (!user) return;

      set({ loading: true });

      try {
        const { data, error } = await supabase
          .from('assessments')
          .select('*')
          .eq('user_id', user.id)
          .order('updated_at', { ascending: true });

        if (error) {
          console.error('Error fetching assessments:', error);
          return;
        }

        const nextProgress = createInitialProgress();
        const nextResponses = createInitialResponses();
        const nextSaveState = createInitialSaveState();

        (data as Assessment[]).forEach((assessment) => {
          const answerRecord = mapAnswersToRecord(assessment.answers);
          nextResponses[assessment.category] = answerRecord;
          nextProgress[assessment.category] = {
            category: assessment.category,
            total_questions:
              ASSESSMENT_QUESTIONS[assessment.category]?.length ??
              Object.keys(answerRecord).length,
            answers_count: Object.keys(answerRecord).length,
            completed: Boolean(assessment.completed_at),
          };
          nextSaveState[assessment.category] = {
            status: 'saved',
            lastSavedAt: assessment.updated_at || assessment.created_at || null,
          };
        });

        set({
          assessments: (data as Assessment[]) || [],
          progress: nextProgress,
          responses: nextResponses,
          saveState: nextSaveState,
        });
      } catch (error) {
        console.error('Unexpected error fetching assessments:', error);
      } finally {
        set({ loading: false });
      }
    },

    saveAnswer: async (category, answer) => {
      const stampedAnswer: AssessmentAnswer = {
        ...answer,
        answered_at: answer.answered_at || new Date().toISOString(),
      };

      set((state) => {
        const nextResponses = { ...state.responses };
        const categoryResponses = {
          ...(nextResponses[category] || {}),
          [stampedAnswer.question_id]: stampedAnswer,
        };

        nextResponses[category] = categoryResponses;

        const totalQuestions =
          ASSESSMENT_QUESTIONS[category]?.length ?? 0;
        const answersCount = Object.keys(categoryResponses).length;

        return {
          responses: nextResponses,
          progress: {
            ...state.progress,
            [category]: {
              category,
              total_questions: totalQuestions,
              answers_count: answersCount,
              completed:
                state.progress[category]?.completed ||
                answersCount >= totalQuestions,
            },
          },
          saveState: {
            ...state.saveState,
            [category]: {
              status: 'saving',
              lastSavedAt: state.saveState[category]?.lastSavedAt ?? null,
            },
          },
        };
      });

      if (draftTimers[category]) {
        clearTimeout(draftTimers[category]);
      }

      draftTimers[category] = setTimeout(() => {
        persistCategoryAnswers(category, { silent: true }).catch(() => {
          /* ignore background errors */
        });
      }, 800);
    },

    submitAssessment: async (category) => {
      if (draftTimers[category]) {
        clearTimeout(draftTimers[category]);
      }
      return persistCategoryAnswers(category, { markCompleted: true });
    },
  };
});
