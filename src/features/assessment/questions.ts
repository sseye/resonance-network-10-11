import {
  AssessmentCategory,
  AssessmentQuestion,
} from '@/src/types';
import {
  ASSESSMENT_CATEGORY_META,
  ASSESSMENT_CATEGORY_ORDER,
} from './constants';

type QuestionOverride = Partial<
  Pick<
    AssessmentQuestion,
    'response_type' | 'helper_text' | 'options' | 'scale' | 'placeholder'
  >
>;

const DEFAULT_SCALE = {
  min: 1,
  max: 5,
  step: 1,
  minLabel: 'Low',
  maxLabel: 'High',
};

const RAW_QUESTIONS: Record<AssessmentCategory, string[]> = {
  love_map: [
    'How comfortable are you with expressing affection openly?',
    'When conflict arises, do you tend to withdraw or confront it?',
    'How much alone time do you need to feel balanced?',
    'Which feels more natural: giving or receiving love?',
    'How secure do you feel when your partner is distant?',
    "What's your favorite way to show care? (acts, words, time, touch, gifts)",
    'Do you value shared goals or emotional closeness more?',
    'How important is deep communication over physical chemistry?',
    'What usually restores harmony after disagreement?',
    'What do you most want to experience in love right now?',
  ],
  money_flow: [
    'How confident are you in managing money day to day?',
    'Do you enjoy taking financial risks?',
    'How stable are your current income sources?',
    'Do you usually spend for comfort or invest for growth?',
    'How organized are you with budgeting or saving?',
    'What do you most enjoy doing that could earn income?',
    'How important is freedom versus security in your work life?',
    'When money flows in, do you share, reinvest, or hold?',
    "What skill or asset do you think you're underusing?",
    'What kind of partnership could improve your financial life?',
  ],
  purpose_flow: [
    'What activities make you lose track of time?',
    'Do you work best alone or in a group?',
    'How often do you feel connected to a larger purpose?',
    'Do you prefer to start things or finish them?',
    'How comfortable are you with uncertainty in life direction?',
    'What themes keep reappearing in your interests?',
    'What kind of environment makes you feel in flow?',
    'When you hit obstacles, do you persist or pivot?',
    "What's one contribution you want to make to others?",
    'How supported do you feel in pursuing that purpose?',
  ],
  mind_emotion: [
    'How aware are you of your emotions in real time?',
    'How easily do you recover after setbacks?',
    'How often do you suppress emotion to stay composed?',
    'Do you process feelings internally or by sharing them?',
    'How well do you understand what others feel?',
    'When stressed, what helps you regain balance fastest?',
    'How do you react to criticism?',
    'How do you usually make important decisions (logic or intuition)?',
    'What emotion are you most comfortable showing?',
    'What emotion do you find hardest to express?',
  ],
  social_resonance: [
    'How energized do you feel by social gatherings?',
    'How comfortable are you initiating conversations?',
    'Do people often seek your advice or approval?',
    'How much do you rely on humor to connect?',
    'How do you handle awkward silence?',
    'Do you prefer small groups or large crowds?',
    'How easily do you read social cues?',
    'How often do you lead versus follow in group settings?',
    'How open are you to new people?',
    'What makes you feel most seen socially?',
  ],
  creative_frequency: [
    'How often do you create purely for pleasure?',
    'Do ideas come in bursts or gradually?',
    'How disciplined are you about finishing creative work?',
    'Do you prefer structure or improvisation when creating?',
    'How do you handle creative blocks?',
    'What inspires your imagination most often?',
    'How sensitive are you to beauty, color, or sound?',
    'Do you like sharing your creations publicly?',
    'How do you respond to feedback on your work?',
    'What creative dream would you pursue if nothing held you back?',
  ],
  work_collaboration: [
    'How reliable are you with deadlines?',
    'Do you prefer clear instructions or open freedom?',
    'How do you handle team conflict?',
    'How comfortable are you delegating work?',
    'What motivates you more: recognition or results?',
    'How do you respond when plans change suddenly?',
    'Do you thrive in leadership or support roles?',
    'How do you track your progress toward goals?',
    'How do you prefer feedback: gentle or direct?',
    'What type of teammate brings out your best?',
  ],
  spiritual_compass: [
    'Do you feel life has an underlying purpose?',
    'How often do you reflect or meditate?',
    'How comfortable are you with uncertainty or mystery?',
    'Where do you find strength during difficulty?',
    'How much do you value ritual or sacred practice?',
    'What beliefs guide your daily choices?',
    'How do you experience connection to something larger than yourself?',
    'How tolerant are you of differing beliefs?',
    'How often do you feel gratitude spontaneously?',
    'What brings you the deepest peace?',
  ],
  body_vitality: [
    'How much energy do you typically have during the day?',
    'How consistent are your sleep habits?',
    'How active are you weekly?',
    'How aware are you of signals from your body?',
    'How do you handle physical stress or pain?',
    'Do you prefer stillness or movement for restoration?',
    'How mindful are you about food and nutrition?',
    'How do you manage rest versus drive?',
    'How often do you feel physically confident?',
    'What physical practice grounds you most?',
  ],
  home_environment: [
    'How important is aesthetic beauty in your surroundings?',
    'Do you keep your space minimal or filled with life?',
    'How affected are you by clutter or disorder?',
    'How attached are you to your current location?',
    'How often do you rearrange or refresh your space?',
    'How do you feel in nature?',
    'Do you prefer stability or frequent change of environment?',
    'How do you welcome guests or visitors?',
    'How well does your space reflect your inner self?',
    "What's missing from your ideal environment?",
  ],
  intellect_curiosity: [
    'How often do you seek out new ideas or knowledge?',
    'How comfortable are you with abstract thinking?',
    'Do you prefer theory or practical application?',
    'How do you organize what you learn?',
    'How often do you question assumptions?',
    'How do you respond to unfamiliar perspectives?',
    'Do you enjoy teaching others what you know?',
    'Do you work better with structure or exploration?',
    'How easily do you focus for long periods?',
    'What topic could you talk about endlessly?',
  ],
  power_influence: [
    'How easily do you speak up in groups?',
    'Do you enjoy taking responsibility for outcomes?',
    'How persuasive are you when presenting ideas?',
    'How comfortable are you with competition?',
    'How do you handle authority figures?',
    'Do others naturally follow your lead?',
    'How often do you stand up for others?',
    'Do you prefer guiding or collaborating?',
    'How do you respond when challenged publicly?',
    'What cause or mission would you champion if you had full influence?',
  ],
  time_structure: [
    'How punctual are you naturally?',
    'Do you plan ahead or act spontaneously?',
    'How do you track your tasks or goals?',
    'How often do you feel rushed?',
    'How comfortable are you with routine?',
    'How do you respond when plans collapse?',
    'Do you multitask or focus deeply on one thing?',
    'How long can you stay disciplined on repetitive work?',
    'How often do you reflect on how you spend time?',
    'What one habit would make your life smoother?',
  ],
  knowledge_learning: [
    'Do you learn best by reading, watching, or doing?',
    'How often do you seek feedback on your learning?',
    'Do you prefer solitary or group learning?',
    'How do you handle not knowing something?',
    'How often do you teach or mentor others?',
    'How do you track your progress when learning new things?',
    'Do you enjoy mastery or exploration more?',
    'How often do you update your beliefs with new information?',
    'How do you evaluate sources of truth?',
    'What skill are you most excited to learn next?',
  ],
  legacy_contribution: [
    'What kind of mark do you hope to leave on others?',
    'How much do you think about your long-term impact?',
    'How often do you contribute to something beyond yourself?',
    'How comfortable are you sharing credit for success?',
    'How do you define success personally?',
    'What problem in the world pulls at you most?',
    'How much do you value recognition versus quiet influence?',
    'Who do you most want to help or empower?',
    'How consistent are your actions with your values?',
    'If you had full resources, what would you build or change first?',
  ],
};

const QUESTION_OVERRIDES: Partial<Record<string, QuestionOverride>> = {
  love_map_2: {
    scale: {
      ...DEFAULT_SCALE,
      minLabel: 'Withdraw',
      maxLabel: 'Lean in',
    },
  },
  love_map_3: {
    scale: {
      ...DEFAULT_SCALE,
      minLabel: 'Rarely need space',
      maxLabel: 'Need lots of solitude',
    },
  },
  love_map_6: {
    response_type: 'multiple_choice',
    options: [
      { label: 'Acts of service', value: 'acts' },
      { label: 'Words of affirmation', value: 'words' },
      { label: 'Quality time', value: 'time' },
      { label: 'Physical touch', value: 'touch' },
      { label: 'Thoughtful gifts', value: 'gifts' },
    ],
    helper_text: 'Pick the way you most naturally show care.',
  },
  love_map_10: {
    response_type: 'text',
    placeholder: 'Describe the connection you want to create or deepen.',
    helper_text: '2-3 sentences is perfect.',
  },
  money_flow_2: {
    scale: {
      ...DEFAULT_SCALE,
      minLabel: 'Avoid risk',
      maxLabel: 'Love bold moves',
    },
  },
  money_flow_4: {
    response_type: 'multiple_choice',
    options: [
      { label: 'Spend for comfort now', value: 'comfort' },
      { label: 'Save for stability', value: 'save' },
      { label: 'Invest for growth', value: 'invest' },
      { label: 'Blend of all three', value: 'balance' },
    ],
  },
  money_flow_10: {
    response_type: 'text',
    placeholder: 'Describe the collaborator, mentor, or system you need.',
    helper_text: 'Share what kind of partnership would unlock momentum.',
  },
  purpose_flow_2: {
    response_type: 'multiple_choice',
    options: [
      { label: 'Solo focus time', value: 'solo' },
      { label: 'Small trusted team', value: 'small_team' },
      { label: 'Large collaborative group', value: 'community' },
    ],
  },
  purpose_flow_5: {
    scale: {
      ...DEFAULT_SCALE,
      minLabel: 'Need certainty',
      maxLabel: 'Comfortable exploring',
    },
  },
  purpose_flow_10: {
    response_type: 'text',
    placeholder: 'Who or what currently supports your purpose?',
    helper_text: 'Name resources, people, or communities that have your back.',
  },
  mind_emotion_3: {
    scale: {
      ...DEFAULT_SCALE,
      minLabel: 'Rarely suppress',
      maxLabel: 'Often suppress',
    },
  },
  mind_emotion_4: {
    response_type: 'multiple_choice',
    options: [
      { label: 'Process internally first', value: 'internal' },
      { label: 'Share with one trusted person', value: 'trusted_circle' },
      { label: 'Talk it out with a few people', value: 'group' },
      { label: 'Write or create to express it', value: 'creative' },
    ],
  },
  mind_emotion_10: {
    response_type: 'text',
    placeholder: 'Name the emotion that feels hardest to show.',
    helper_text: 'Share why it feels challenging if you know.',
  },
  social_resonance_1: {
    scale: {
      ...DEFAULT_SCALE,
      minLabel: 'Drains me',
      maxLabel: 'Energizes me',
    },
  },
  social_resonance_6: {
    response_type: 'multiple_choice',
    options: [
      { label: 'One-on-one or duo', value: 'duo' },
      { label: 'Small, intimate groups', value: 'small_group' },
      { label: 'Medium gatherings', value: 'medium' },
      { label: 'Large, buzzing crowds', value: 'crowd' },
    ],
  },
  social_resonance_10: {
    response_type: 'text',
    placeholder: 'Describe a moment when you felt truly seen.',
    helper_text: 'Details help others understand how to show up for you.',
  },
  creative_frequency_2: {
    scale: {
      ...DEFAULT_SCALE,
      minLabel: 'Sudden bursts',
      maxLabel: 'Slow build',
    },
  },
  creative_frequency_4: {
    response_type: 'multiple_choice',
    options: [
      { label: 'Clear structure and briefs', value: 'structured' },
      { label: 'Blend of structure and play', value: 'mixed' },
      { label: 'Pure improvisation', value: 'improv' },
    ],
  },
  creative_frequency_10: {
    response_type: 'text',
    placeholder: 'What creative dream feels most alive right now?',
    helper_text: 'It can be big or small—just be honest.',
  },
  work_collaboration_2: {
    scale: {
      ...DEFAULT_SCALE,
      minLabel: 'Need detailed plans',
      maxLabel: 'Crave full freedom',
    },
  },
  work_collaboration_5: {
    response_type: 'multiple_choice',
    options: [
      { label: 'Public recognition', value: 'recognition' },
      { label: 'Shared wins with the team', value: 'shared_success' },
      { label: 'Seeing real-world impact', value: 'impact' },
    ],
  },
  work_collaboration_10: {
    response_type: 'text',
    placeholder: 'Describe the teammate who brings out your best.',
    helper_text: 'Think about traits, rhythms, or support styles.',
  },
  spiritual_compass_3: {
    scale: {
      ...DEFAULT_SCALE,
      minLabel: 'Need clear answers',
      maxLabel: 'Comfortable with mystery',
    },
  },
  spiritual_compass_5: {
    response_type: 'multiple_choice',
    options: [
      { label: 'Daily ritual or prayer', value: 'daily' },
      { label: 'Seasonal or life-event based', value: 'seasonal' },
      { label: 'Intuitive, as needed', value: 'intuitive' },
      { label: 'Still exploring', value: 'seeking' },
    ],
  },
  spiritual_compass_10: {
    response_type: 'text',
    placeholder: 'Describe what peace feels like in your body or life.',
    helper_text: 'Use sensory details if it helps.',
  },
  body_vitality_1: {
    scale: {
      ...DEFAULT_SCALE,
      minLabel: 'Low energy',
      maxLabel: 'High energy',
    },
  },
  body_vitality_6: {
    response_type: 'multiple_choice',
    options: [
      { label: 'Stillness (meditation, rest)', value: 'stillness' },
      { label: 'Movement (walk, dance, gym)', value: 'movement' },
      { label: 'Mix of both', value: 'mix' },
    ],
  },
  body_vitality_10: {
    response_type: 'text',
    placeholder: 'Share the practices that ground you most.',
    helper_text: 'List routines, rituals, or activities that anchor you.',
  },
  home_environment_2: {
    response_type: 'multiple_choice',
    options: [
      { label: 'Minimal and calm', value: 'minimal' },
      { label: 'Curated with meaningful items', value: 'curated' },
      { label: 'Full of life and texture', value: 'full' },
    ],
  },
  home_environment_7: {
    scale: {
      ...DEFAULT_SCALE,
      minLabel: 'Need stability',
      maxLabel: 'Crave change',
    },
  },
  home_environment_10: {
    response_type: 'text',
    placeholder: 'Describe what your ideal space is missing.',
    helper_text: 'Think about light, people, rituals, or objects.',
  },
  intellect_curiosity_3: {
    response_type: 'multiple_choice',
    options: [
      { label: 'Theory and concepts', value: 'theory' },
      { label: 'Blend of both', value: 'balanced' },
      { label: 'Practical application', value: 'practical' },
    ],
  },
  intellect_curiosity_5: {
    scale: {
      ...DEFAULT_SCALE,
      minLabel: 'Rarely question',
      maxLabel: 'Question constantly',
    },
  },
  intellect_curiosity_10: {
    response_type: 'text',
    placeholder: 'What topic lights you up every time?',
    helper_text: 'Share what you could discuss for hours.',
  },
  power_influence_2: {
    response_type: 'multiple_choice',
    options: [
      { label: 'I thrive with responsibility', value: 'love_it' },
      { label: 'Depends on the context', value: 'depends' },
      { label: 'Prefer supporting roles', value: 'support' },
    ],
  },
  power_influence_4: {
    scale: {
      ...DEFAULT_SCALE,
      minLabel: 'Avoid competition',
      maxLabel: 'Love competition',
    },
  },
  power_influence_10: {
    response_type: 'text',
    placeholder: 'What mission would you champion with full influence?',
    helper_text: 'Paint the change you would drive.',
  },
  time_structure_2: {
    scale: {
      ...DEFAULT_SCALE,
      minLabel: 'Spontaneous',
      maxLabel: 'Plan everything',
    },
  },
  time_structure_5: {
    response_type: 'multiple_choice',
    options: [
      { label: 'Thrive with routine', value: 'thrive' },
      { label: 'Need flexibility', value: 'flexible' },
      { label: 'Resist structure', value: 'resist' },
    ],
  },
  time_structure_10: {
    response_type: 'text',
    placeholder: 'Name one habit that would smooth your days.',
    helper_text: 'Keep it practical and personal.',
  },
  knowledge_learning_1: {
    response_type: 'multiple_choice',
    options: [
      { label: 'Reading or study', value: 'reading' },
      { label: 'Watching or listening', value: 'watching' },
      { label: 'Hands-on doing', value: 'doing' },
    ],
  },
  knowledge_learning_3: {
    scale: {
      ...DEFAULT_SCALE,
      minLabel: 'Prefer solo',
      maxLabel: 'Prefer group',
    },
  },
  knowledge_learning_10: {
    response_type: 'text',
    placeholder: 'What skill are you excited to learn next?',
    helper_text: 'Mention why it matters to you.',
  },
  legacy_contribution_2: {
    scale: {
      ...DEFAULT_SCALE,
      minLabel: 'Rarely consider it',
      maxLabel: 'Think about it daily',
    },
  },
  legacy_contribution_7: {
    response_type: 'multiple_choice',
    options: [
      { label: 'Public recognition matters', value: 'spotlight' },
      { label: 'Shared credit feels best', value: 'shared' },
      { label: 'Quiet, behind-the-scenes impact', value: 'quiet' },
    ],
  },
  legacy_contribution_10: {
    response_type: 'text',
    placeholder: 'If resources were unlimited, what would you build first?',
    helper_text: 'Dream big and be specific.',
  },
};

const buildQuestions = () => {
  const entries = Object.entries(RAW_QUESTIONS) as [
    AssessmentCategory,
    string[],
  ][];

  return entries.reduce<Record<AssessmentCategory, AssessmentQuestion[]>>(
    (acc, [category, questions]) => {
      acc[category] = questions.map((questionText, index) => {
        const id = `${category}_${index + 1}`;
        const override = QUESTION_OVERRIDES[id] ?? {};
        const responseType = override.response_type ?? 'scale';
        const question: AssessmentQuestion = {
          id,
          category,
          question_number: index + 1,
          question_text: questionText,
          response_type: responseType,
          helper_text: override.helper_text,
          traits_measured: ASSESSMENT_CATEGORY_META[category].traits,
        };

        if (responseType === 'scale') {
          question.scale = override.scale ?? { ...DEFAULT_SCALE };
        }

        if (override.options) {
          question.options = override.options;
        }

        if (override.placeholder) {
          question.placeholder = override.placeholder;
        }

        return question;
      });

      return acc;
    },
    {} as Record<AssessmentCategory, AssessmentQuestion[]>
  );
};

export const ASSESSMENT_QUESTIONS = buildQuestions();

export const TOTAL_ASSESSMENT_QUESTION_COUNT =
  ASSESSMENT_CATEGORY_ORDER.reduce((total, category) => {
    return total + (ASSESSMENT_QUESTIONS[category]?.length ?? 0);
  }, 0);

export const getAssessmentQuestions = (
  category: AssessmentCategory
): AssessmentQuestion[] => {
  return ASSESSMENT_QUESTIONS[category] ?? [];
};

export const getAssessmentQuestionById = (
  category: AssessmentCategory,
  questionId: string
): AssessmentQuestion | undefined => {
  return ASSESSMENT_QUESTIONS[category]?.find(
    (question) => question.id === questionId
  );
};
