// ============================================================================
// Core Data Types for Resonance Network
// ============================================================================

export type Database = {
  public: {
    Tables: {
      users: User;
      assessments: Assessment;
      trait_scores: TraitScore;
      user_reports: UserReport;
      matches: Match;
      conversations: Conversation;
      messages: Message;
      network: NetworkConnection;
    };
  };
};

// ============================================================================
// User Types
// ============================================================================

export interface User {
  id: string;
  email: string;
  name: string;
  photo_url?: string;
  location?: {
    latitude: number;
    longitude: number;
  };
  location_name?: string;
  created_at: string;
  updated_at: string;
}

export interface UserProfile extends User {
  trait_scores?: TraitScores;
  assessment_completed: boolean;
  report?: UserReport;
}

// ============================================================================
// Assessment Types
// ============================================================================

export type AssessmentCategory =
  | 'love_map'
  | 'money_flow'
  | 'purpose_flow'
  | 'mind_emotion'
  | 'social_resonance'
  | 'creative_frequency'
  | 'work_collaboration'
  | 'spiritual_compass'
  | 'body_vitality'
  | 'home_environment'
  | 'intellect_curiosity'
  | 'power_influence'
  | 'time_structure'
  | 'knowledge_learning'
  | 'legacy_contribution';

export interface QuestionOption {
  label: string;
  value: string | number;
  description?: string;
}

export interface QuestionScale {
  min: number;
  max: number;
  step?: number;
  minLabel?: string;
  maxLabel?: string;
}

export interface AssessmentQuestion {
  id: string;
  category: AssessmentCategory;
  question_number: number;
  question_text: string;
  response_type: 'scale' | 'multiple_choice' | 'text';
  helper_text?: string;
  options?: QuestionOption[];
  scale?: QuestionScale;
  placeholder?: string;
  traits_measured: TraitKey[];
}

export interface AssessmentAnswer {
  question_id: string;
  value: number | string;
  answered_at: string;
}

export interface Assessment {
  id: string;
  user_id: string;
  category: AssessmentCategory;
  answers: AssessmentAnswer[];
  completed_at?: string;
  created_at: string;
}

export interface AssessmentProgress {
  category: AssessmentCategory;
  completed: boolean;
  answers_count: number;
  total_questions: number;
}

// ============================================================================
// Trait Types
// ============================================================================

export type TraitKey =
  | 'empathy'
  | 'structure'
  | 'risk'
  | 'energy'
  | 'openness'
  | 'discipline'
  | 'focus'
  | 'creativity'
  | 'trust'
  | 'generosity'
  | 'communication'
  | 'vision';

export type TraitScores = Record<TraitKey, number>;

export interface TraitScore {
  id: string;
  user_id: string;
  empathy: number;
  structure: number;
  risk: number;
  energy: number;
  openness: number;
  discipline: number;
  focus: number;
  creativity: number;
  trust: number;
  generosity: number;
  communication: number;
  vision: number;
  updated_at: string;
}

export interface TraitInfo {
  key: TraitKey;
  name: string;
  description: string;
  icon: string;
}

// ============================================================================
// Report Types
// ============================================================================

export interface UserReport {
  id: string;
  user_id: string;
  insights: string;
  strengths: string[];
  growth_areas: string[];
  relationship_style?: string;
  work_purpose?: string;
  recommendations?: string[];
  generated_at: string;
}

// ============================================================================
// Matching Types
// ============================================================================

export type MatchStatus = 'pending' | 'accepted' | 'rejected';

export const MATCH_STATUS_LABELS: Record<MatchStatus, string> = {
  pending: 'Awaiting response',
  accepted: 'Connected',
  rejected: 'Archived',
};

export interface Match {
  id: string;
  user_id: string;
  matched_user_id: string;
  compatibility_score: number;
  category_scores: Partial<Record<AssessmentCategory, number>>;
  created_at: string;
  updated_at?: string;
  status: MatchStatus;
}

export interface MatchProfile {
  match: Match;
  profile: UserProfile;
  distance?: number; // in kilometers
  insights?: string[];
}

export interface CompatibilityBreakdown {
  overall_score: number;
  trait_comparison: {
    trait: TraitKey;
    user_score: number;
    match_score: number;
    similarity: number;
  }[];
  category_scores: {
    category: AssessmentCategory;
    score: number;
  }[];
  top_similarities: string[];
  potential_challenges: string[];
}

// ============================================================================
// Chat/Messaging Types
// ============================================================================

export interface Conversation {
  id: string;
  user_1_id: string;
  user_2_id: string;
  last_message_at: string;
  created_at: string;
}

export interface ConversationWithDetails extends Conversation {
  other_user: UserProfile;
  last_message?: Message;
  unread_count: number;
}

export interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  content: string;
  read_at?: string;
  created_at: string;
}

export interface MessageWithSender extends Message {
  sender: Pick<User, 'id' | 'name' | 'photo_url'>;
  is_own_message: boolean;
}

// ============================================================================
// Network Types
// ============================================================================

export interface NetworkConnection {
  id: string;
  user_id: string;
  connection_id: string;
  added_at: string;
}

export interface NetworkMember {
  connection: NetworkConnection;
  user: UserProfile;
  distance?: number;
}

// ============================================================================
// Location Types
// ============================================================================

export interface Location {
  latitude: number;
  longitude: number;
}

export interface LocationWithName extends Location {
  name: string;
  address?: string;
}

// ============================================================================
// Filter Types
// ============================================================================

export interface MatchFilters {
  max_distance?: number; // in kilometers
  min_compatibility?: number; // 0-100
  age_range?: {
    min: number;
    max: number;
  };
}

export interface NetworkFilters {
  max_distance?: number;
  search_query?: string;
}

// ============================================================================
// API Response Types
// ============================================================================

export interface ApiResponse<T> {
  data?: T;
  error?: ApiError;
  success: boolean;
}

export interface ApiError {
  message: string;
  code?: string;
  details?: unknown;
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  page_size: number;
  total: number;
  has_more: boolean;
}

// ============================================================================
// Auth Types
// ============================================================================

export interface AuthUser {
  id: string;
  email: string;
  user_metadata?: {
    name?: string;
    photo_url?: string;
  };
}

export interface Session {
  access_token: string;
  refresh_token: string;
  expires_at: number;
  user: AuthUser;
}

export interface SignUpData {
  email: string;
  password: string;
  name: string;
}

export interface SignInData {
  email: string;
  password: string;
}

// ============================================================================
// Form Types
// ============================================================================

export interface ProfileFormData {
  name: string;
  photo_url?: string;
  location_name?: string;
  location?: Location;
}

export interface AssessmentFormData {
  category: AssessmentCategory;
  answers: Record<string, number | string>;
}

// ============================================================================
// Navigation Types
// ============================================================================

export type RootStackParamList = {
  Welcome: undefined;
  SignIn: undefined;
  SignUp: undefined;
  Main: undefined;
  Assessment: { category: AssessmentCategory };
  AssessmentIntro: undefined;
  Report: undefined;
  MatchProfile: { matchId: string };
  Chat: { conversationId: string };
  Profile: { userId: string };
  EditProfile: undefined;
  Settings: undefined;
};

// ============================================================================
// Store Types (for Zustand)
// ============================================================================

export interface AuthStore {
  user: AuthUser | null;
  profile: UserProfile | null;
  session: Session | null;
  loading: boolean;
  signIn: (data: SignInData) => Promise<ApiResponse<Session>>;
  signUp: (data: SignUpData) => Promise<ApiResponse<Session>>;
  signOut: () => Promise<void>;
  updateProfile: (data: Partial<UserProfile>) => Promise<ApiResponse<UserProfile>>;
  fetchProfile: () => Promise<void>;
  setUser: (user: AuthUser | null) => void;
  setProfile: (profile: UserProfile | null) => void;
}

export interface AssessmentStore {
  assessments: Assessment[];
  progress: Record<AssessmentCategory, AssessmentProgress>;
  responses: Record<AssessmentCategory, Record<string, AssessmentAnswer>>;
  saveState: Record<AssessmentCategory, { status: 'idle' | 'saving' | 'saved'; lastSavedAt: string | null }>;
  currentCategory: AssessmentCategory | null;
  loading: boolean;
  saveAnswer: (category: AssessmentCategory, answer: AssessmentAnswer) => Promise<void>;
  submitAssessment: (category: AssessmentCategory) => Promise<ApiResponse<Assessment>>;
  fetchAssessments: () => Promise<void>;
  setCurrentCategory: (category: AssessmentCategory | null) => void;
}

export interface MatchStore {
  matches: MatchProfile[];
  filters: MatchFilters;
  loading: boolean;
  error: string | null;
  fetchMatches: (filters?: MatchFilters) => Promise<void>;
  updateFilters: (filters: Partial<MatchFilters>) => void;
  acceptMatch: (matchId: string) => Promise<ApiResponse<Match>>;
  rejectMatch: (matchId: string) => Promise<ApiResponse<Match>>;
}

export interface ChatStore {
  conversations: ConversationWithDetails[];
  currentConversation: string | null;
  messages: Record<string, MessageWithSender[]>;
  loading: boolean;
  fetchConversations: () => Promise<void>;
  fetchMessages: (conversationId: string) => Promise<void>;
  sendMessage: (conversationId: string, content: string) => Promise<ApiResponse<Message>>;
  markAsRead: (messageId: string) => Promise<void>;
  setCurrentConversation: (conversationId: string | null) => void;
}

export interface NetworkStore {
  connections: NetworkMember[];
  filters: NetworkFilters;
  loading: boolean;
  fetchNetwork: (filters?: NetworkFilters) => Promise<void>;
  addToNetwork: (userId: string) => Promise<ApiResponse<NetworkConnection>>;
  removeFromNetwork: (connectionId: string) => Promise<void>;
  updateFilters: (filters: Partial<NetworkFilters>) => void;
}
