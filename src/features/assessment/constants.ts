import { AssessmentCategory, TraitKey } from '@/src/types';

export type AssessmentCategoryMeta = {
  title: string;
  subtitle: string;
  keyBenefits: string[];
  traits: TraitKey[];
  gradient: [string, string];
  icon: 'heart' | 'coins' | 'sparkles' | 'brain' | 'users' | 'palette' | 'briefcase' | 'compass' | 'activity' | 'home' | 'book' | 'crown' | 'clock' | 'graduationCap' | 'star';
};

export const ASSESSMENT_CATEGORY_ORDER: AssessmentCategory[] = [
  'love_map',
  'money_flow',
  'purpose_flow',
  'mind_emotion',
  'social_resonance',
  'creative_frequency',
  'work_collaboration',
  'spiritual_compass',
  'body_vitality',
  'home_environment',
  'intellect_curiosity',
  'power_influence',
  'time_structure',
  'knowledge_learning',
  'legacy_contribution',
];

export const ASSESSMENT_CATEGORY_META: Record<AssessmentCategory, AssessmentCategoryMeta> = {
  love_map: {
    title: 'Love Map',
    subtitle: 'Emotional safety & attachment style',
    keyBenefits: [
      'Understand how you bond',
      'Share emotional needs clearly',
      'Shape deeper connections intentionally',
    ],
    traits: ['empathy', 'trust', 'communication'],
    gradient: ['#ec4899', '#f472b6'],
    icon: 'heart',
  },
  money_flow: {
    title: 'Money Flow',
    subtitle: 'Financial values & rhythms',
    keyBenefits: [
      'Map your relationship with money',
      'Spot harmony or friction points',
      'Align giving/saving/earning styles',
    ],
    traits: ['risk', 'discipline', 'generosity'],
    gradient: ['#22c55e', '#16a34a'],
    icon: 'coins',
  },
  purpose_flow: {
    title: 'Purpose & Flow',
    subtitle: 'Motivation & life direction',
    keyBenefits: [
      'Clarify what energizes you',
      'See how you pursue goals',
      'Align work with meaning',
    ],
    traits: ['vision', 'focus', 'creativity'],
    gradient: ['#14b8a6', '#0ea5e9'],
    icon: 'sparkles',
  },
  mind_emotion: {
    title: 'Mind & Emotion',
    subtitle: 'Emotional literacy & regulation',
    keyBenefits: [
      'Track inner weather patterns',
      'Understand processing styles',
      'Share needs with language that lands',
    ],
    traits: ['empathy', 'structure', 'trust'],
    gradient: ['#6366f1', '#8b5cf6'],
    icon: 'brain',
  },
  social_resonance: {
    title: 'Social Resonance',
    subtitle: 'Social energy & pacing',
    keyBenefits: [
      'Name your capacity levels',
      'Identify ideal interaction formats',
      'Plan authentic social rituals',
    ],
    traits: ['energy', 'communication', 'openness'],
    gradient: ['#0ea5e9', '#2563eb'],
    icon: 'users',
  },
  creative_frequency: {
    title: 'Creative Frequency',
    subtitle: 'Expression & experimentation',
    keyBenefits: [
      'Spot your inspiration sources',
      'Understand collaboration needs',
      'Plan creative recovery time',
    ],
    traits: ['creativity', 'openness', 'discipline'],
    gradient: ['#d946ef', '#a855f7'],
    icon: 'palette',
  },
  work_collaboration: {
    title: 'Work & Collaboration',
    subtitle: 'Team rhythms & contribution',
    keyBenefits: [
      'Clarify preferred roles',
      'Spot support needs',
      'Design healthy team agreements',
    ],
    traits: ['structure', 'communication', 'generosity'],
    gradient: ['#f97316', '#ea580c'],
    icon: 'briefcase',
  },
  spiritual_compass: {
    title: 'Spiritual Compass',
    subtitle: 'Meaning-making & ritual',
    keyBenefits: [
      'Articulate guiding beliefs',
      'Share grounding practices',
      'Build compassionate boundaries',
    ],
    traits: ['openness', 'trust', 'vision'],
    gradient: ['#8b5cf6', '#db2777'],
    icon: 'compass',
  },
  body_vitality: {
    title: 'Body & Vitality',
    subtitle: 'Somatic awareness & care',
    keyBenefits: [
      'Recognize energy signals',
      'Align movement/rest routines',
      'Communicate capacity honestly',
    ],
    traits: ['energy', 'discipline', 'focus'],
    gradient: ['#22d3ee', '#0ea5e9'],
    icon: 'activity',
  },
  home_environment: {
    title: 'Home & Environment',
    subtitle: 'Spatial needs & atmospheres',
    keyBenefits: [
      'Define nourishing spaces',
      'Balance order with spontaneity',
      'Design shared environments consciously',
    ],
    traits: ['structure', 'creativity', 'openness'],
    gradient: ['#f87171', '#fb7185'],
    icon: 'home',
  },
  intellect_curiosity: {
    title: 'Intellect & Curiosity',
    subtitle: 'Learning style & discourse',
    keyBenefits: [
      'Share how you process ideas',
      'Align preferred depth & pace',
      'Co-create learning rituals',
    ],
    traits: ['openness', 'focus', 'communication'],
    gradient: ['#06b6d4', '#3b82f6'],
    icon: 'book',
  },
  power_influence: {
    title: 'Power & Influence',
    subtitle: 'Leadership & advocacy',
    keyBenefits: [
      'Understand your influence style',
      'Set ethical guardrails',
      'Balance visibility with rest',
    ],
    traits: ['energy', 'communication', 'vision'],
    gradient: ['#facc15', '#eab308'],
    icon: 'crown',
  },
  time_structure: {
    title: 'Time & Structure',
    subtitle: 'Planning & follow-through',
    keyBenefits: [
      'Reveal natural cadences',
      'Align on accountability',
      'Design supportive constraints',
    ],
    traits: ['structure', 'discipline', 'focus'],
    gradient: ['#0ea5e9', '#1d4ed8'],
    icon: 'clock',
  },
  knowledge_learning: {
    title: 'Knowledge & Learning',
    subtitle: 'Skill stacking & mentorship',
    keyBenefits: [
      'Express learning incentives',
      'Spot co-learning opportunities',
      'Track preferred feedback loops',
    ],
    traits: ['openness', 'discipline', 'communication'],
    gradient: ['#a3e635', '#4ade80'],
    icon: 'graduationCap',
  },
  legacy_contribution: {
    title: 'Legacy & Contribution',
    subtitle: 'Impact & stewardship',
    keyBenefits: [
      'Name the change you hope to leave',
      'Align contribution vehicles',
      'Track sustainability and pacing',
    ],
    traits: ['vision', 'generosity', 'empathy'],
    gradient: ['#f472b6', '#fb923c'],
    icon: 'star',
  },
};
