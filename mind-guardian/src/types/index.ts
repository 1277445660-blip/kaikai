// ============================================================
// 心灵守护站 - 核心类型定义
// ============================================================

export type GradeLevel = 'freshman' | 'sophomore' | 'junior' | 'senior';
export type UserRole = 'student' | 'counselor' | 'admin' | 'career_center';
export type RiskLevel = 'normal' | 'attention' | 'warning' | 'danger';
export type AssessmentType = 'freshman_adapt' | 'sophomore_stress' | 'junior_postgrad' | 'senior_employ' | 'scl90' | 'sds' | 'sas';

export const GRADE_LABELS: Record<GradeLevel, string> = {
  freshman: '大一',
  sophomore: '大二',
  junior: '大三',
  senior: '大四',
};

export const RISK_LABELS: Record<RiskLevel, string> = {
  normal: '正常',
  attention: '关注',
  warning: '预警',
  danger: '高危',
};

export const RISK_COLORS: Record<RiskLevel, string> = {
  normal: '#4CAF50',
  attention: '#FF9800',
  warning: '#F44336',
  danger: '#B71C1C',
};

export interface User {
  id: string;
  name: string;
  role: UserRole;
  grade?: GradeLevel;
  studentId: string;
  avatar?: string;
  assignedGrades?: GradeLevel[]; // for counselors/admins
}

export interface Assessment {
  id: string;
  type: AssessmentType;
  title: string;
  description: string;
  targetGrades: GradeLevel[];
  duration: number; // minutes
  questionCount: number;
  dimensions: string[];
  completions: number;
}

export interface AssessmentQuestion {
  id: string;
  dimension: string;
  text: string;
  options: { value: number; label: string }[];
}

export interface AssessmentResult {
  id: string;
  userId: string;
  assessmentType: AssessmentType;
  score: number;
  riskLevel: RiskLevel;
  dimensions: Record<string, number>;
  completedAt: string;
  anonymousToken: string;
  answers: Record<string, number>; // questionId -> selected value
}

export interface Appointment {
  id: string;
  type: 'individual' | 'group' | 'lecture' | 'workshop';
  title: string;
  description: string;
  targetGrades: GradeLevel[];
  counselor: string;
  date: string;
  time: string;
  slots: number;
  booked: number;
  location: string;
}

export interface CrisisAlert {
  id: string;
  anonymousId: string;
  grade: GradeLevel;
  riskLevel: RiskLevel;
  triggerSource: 'assessment' | 'ai_chat' | 'self_report';
  indicators: Record<string, number>;
  createdAt: string;
  status: 'pending' | 'processing' | 'resolved';
  assignedTo?: string;
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  category: string;
  targetGrades: GradeLevel[];
  summary: string;
  content: string;
  readCount: number;
  tags: string[];
}

export interface SelfHelpTool {
  id: string;
  name: string;
  type: 'mood_diary' | 'breathing' | 'meditation' | 'cognitive_card';
  description: string;
  gradeTips: Partial<Record<GradeLevel, string>>;
  duration: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  riskFlag?: boolean;
}

export interface GradeNotification {
  id: string;
  title: string;
  content: string;
  targetGrades: GradeLevel[];
  type: 'activity' | 'lecture' | 'care' | 'alert';
  createdAt: string;
}
