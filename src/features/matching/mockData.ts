import { MatchProfile } from '@/src/types';

export const MOCK_MATCHES: MatchProfile[] = [
  {
    match: {
      id: 'match_1',
      user_id: 'demo-user',
      matched_user_id: 'match-a',
      compatibility_score: 86,
      status: 'pending',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      category_scores: {},
    },
    profile: {
      id: 'match-a',
      email: 'aurora@example.com',
      name: 'Aurora',
      photo_url:
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=60',
      location_name: 'Vancouver, BC',
      assessment_completed: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    insights: [
      'Values quiet mornings and depth before speed.',
      'High empathy + structure scores align with your top categories.',
    ],
  },
  {
    match: {
      id: 'match_2',
      user_id: 'demo-user',
      matched_user_id: 'match-b',
      compatibility_score: 74,
      status: 'pending',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      category_scores: {},
    },
    profile: {
      id: 'match-b',
      email: 'luca@example.com',
      name: 'Luca',
      photo_url:
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=60',
      location_name: 'Lisbon, Portugal',
      assessment_completed: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    insights: [
      'Creative Frequency + Social Resonance alignment.',
      'Prefers slow-build conversations with audio notes.',
    ],
  },
  {
    match: {
      id: 'match_3',
      user_id: 'demo-user',
      matched_user_id: 'match-c',
      compatibility_score: 62,
      status: 'pending',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      category_scores: {},
    },
    profile: {
      id: 'match-c',
      email: 'maya@example.com',
      name: 'Maya',
      photo_url:
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=60',
      location_name: 'Cape Town, SA',
      assessment_completed: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    insights: [
      'Shared focus on Mind & Emotion growth.',
      'Both value reflective journaling + async chats.',
    ],
  },
];

export const compatibilityTone = (score: number) => {
  if (score >= 80) return { label: 'High resonance', color: '#a5b4fc' };
  if (score >= 65) return { label: 'Aligned', color: '#67e8f9' };
  return { label: 'Curious fit', color: '#fcd34d' };
};
