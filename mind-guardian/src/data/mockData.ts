// ============================================================
// 心灵守护站 - Mock数据（基于年级维度）
// ============================================================

import type {
  User, Assessment, Appointment, KnowledgeArticle,
  SelfHelpTool, GradeNotification, CrisisAlert, GradeLevel, AssessmentQuestion
} from '../types';

// ---------- 测试用户 ----------
export const mockUsers: User[] = [
  { id: 'u1', name: '李明', role: 'student', grade: 'freshman', studentId: '2024001' },
  { id: 'u2', name: '王芳', role: 'student', grade: 'sophomore', studentId: '2023001' },
  { id: 'u3', name: '张伟', role: 'student', grade: 'junior', studentId: '2022001' },
  { id: 'u4', name: '赵雪', role: 'student', grade: 'senior', studentId: '2021001' },
  { id: 'u5', name: '陈老师', role: 'counselor', studentId: 'T001', assignedGrades: ['freshman', 'sophomore'] },
  { id: 'u6', name: '刘老师', role: 'counselor', studentId: 'T002', assignedGrades: ['junior', 'senior'] },
  { id: 'u7', name: '系统管理员', role: 'admin', studentId: 'A001' },
];

// ---------- 分年级测评量表 ----------
export const mockAssessments: Assessment[] = [
  {
    id: 'a1', type: 'freshman_adapt', title: '大一新生适应综合量表',
    description: '评估入学后的学业适应、社交适应、情绪适应与机构依附情况，帮助了解你的适应状态。',
    targetGrades: ['freshman'], duration: 15, questionCount: 40,
    dimensions: ['学业适应', '社交适应', '情绪适应', '机构依附'],
    completions: 412,
  },
  {
    id: 'a2', type: 'sophomore_stress', title: '大二学业压力源评估',
    description: '针对专业课程压力、时间管理、竞争感等维度进行深度评估。',
    targetGrades: ['sophomore'], duration: 12, questionCount: 30,
    dimensions: ['课程难度感知', '时间管理', '竞争压力', '自我效能'],
    completions: 285,
  },
  {
    id: 'a3', type: 'junior_postgrad', title: '大三考研心理准备度量表',
    description: '评估考研动机水平、抗压能力、时间投入与社会支持系统。',
    targetGrades: ['junior'], duration: 15, questionCount: 35,
    dimensions: ['考研动机', '抗压能力', '时间投入', '社会支持'],
    completions: 198,
  },
  {
    id: 'a4', type: 'senior_employ', title: '大四就业焦虑综合评估',
    description: '全面评估求职压力、面试焦虑、结果不确定性应对能力与同辈比较压力。',
    targetGrades: ['senior'], duration: 15, questionCount: 38,
    dimensions: ['求职压力', '面试焦虑', '不确定性容忍', '同辈比较'],
    completions: 328,
  },
  {
    id: 'a5', type: 'scl90', title: 'SCL-90 症状自评量表',
    description: '经典心理健康综合筛查工具，评估多维度心理症状。',
    targetGrades: ['freshman', 'sophomore', 'junior', 'senior'],
    duration: 20, questionCount: 90,
    dimensions: ['躯体化', '强迫', '人际敏感', '抑郁', '焦虑', '敌对', '恐怖', '偏执', '精神病性'],
    completions: 1560,
  },
  {
    id: 'a6', type: 'sds', title: 'SDS 抑郁自评量表',
    description: '国际通用的抑郁程度自评工具，帮助你了解近一周的情绪状态。',
    targetGrades: ['freshman', 'sophomore', 'junior', 'senior'],
    duration: 8, questionCount: 20,
    dimensions: ['情感症状', '躯体症状', '精神运动', '心理症状'],
    completions: 890,
  },
  {
    id: 'a7', type: 'sas', title: 'SAS 焦虑自评量表',
    description: '评估近一周焦虑水平，了解你的紧张、担忧与不安程度。',
    targetGrades: ['freshman', 'sophomore', 'junior', 'senior'],
    duration: 8, questionCount: 20,
    dimensions: ['心理焦虑', '躯体焦虑'],
    completions: 920,
  },
];

// ---------- 分年级线下服务 ----------
export const mockAppointments: Appointment[] = [
  // 大一
  { id: 'ap1', type: 'group', title: '大一新生适应成长团体', description: '8次结构化团体辅导，帮助你平稳度过大学适应期。', targetGrades: ['freshman'], counselor: '张老师', date: '2026-06-20', time: '14:00-15:30', slots: 12, booked: 8, location: '心理中心团体室A' },
  { id: 'ap2', type: 'workshop', title: '新生人际沟通训练营', description: '通过角色扮演与小组互动提升社交技能。', targetGrades: ['freshman'], counselor: '张老师', date: '2026-06-22', time: '15:00-17:00', slots: 20, booked: 14, location: '学生活动中心301' },
  { id: 'ap3', type: 'lecture', title: '新生心理沙龙：我的大学生活', description: '轻松交流分享会，与学长学姐一起探讨大学生活。', targetGrades: ['freshman'], counselor: '陈老师', date: '2026-06-25', time: '18:30-20:00', slots: 30, booked: 22, location: '图书馆报告厅' },
  // 大二/大三
  { id: 'ap4', type: 'workshop', title: '学业压力管理工作坊', description: '学习时间管理、压力调节与考试焦虑应对技巧。', targetGrades: ['sophomore', 'junior'], counselor: '陈老师', date: '2026-06-21', time: '14:00-16:00', slots: 15, booked: 10, location: '心理中心团体室B' },
  { id: 'ap5', type: 'group', title: '考研互助心理小组', description: '为考研同学提供心理支持、经验分享与压力释放空间。', targetGrades: ['junior'], counselor: '刘老师', date: '2026-06-23', time: '19:00-20:30', slots: 10, booked: 7, location: '心理中心团体室A' },
  // 大四
  { id: 'ap6', type: 'lecture', title: '就业焦虑缓解专题讲座', description: '专业心理咨询师教你应对求职过程中的各种心理挑战。', targetGrades: ['senior'], counselor: '刘老师', date: '2026-06-20', time: '18:30-20:00', slots: 50, booked: 47, location: '就业指导中心报告厅' },
  { id: 'ap7', type: 'workshop', title: '模拟面试心理辅导', description: '模拟真实面试场景，学习面试中的心理调节技巧。', targetGrades: ['senior'], counselor: '刘老师', date: '2026-06-24', time: '14:00-17:00', slots: 8, booked: 5, location: '就业指导中心面试室' },
  { id: 'ap8', type: 'individual', title: '大四专属一对一职业规划咨询', description: '结合心理测评结果，提供个性化职业方向指导与心理支持。', targetGrades: ['senior'], counselor: '刘老师', date: '2026-06-26', time: '10:00-10:50', slots: 1, booked: 0, location: '心理中心咨询室3' },
];

// ---------- 分年级科普内容 ----------
export const mockKnowledge: KnowledgeArticle[] = [
  // 大一
  { id: 'k1', title: '如何快速融入大学生活', category: '新生适应', targetGrades: ['freshman'], summary: '从高中到大学是一次重要的过渡，本文分享五个实用策略帮你平稳度过适应期。', content: '...', readCount: 2340, tags: ['适应', '新生', '校园生活'] },
  { id: 'k2', title: '室友相处的5个黄金法则', category: '人际沟通', targetGrades: ['freshman'], summary: '宿舍是大学生活的第一社交场，掌握这些沟通技巧让寝室关系更和谐。', content: '...', readCount: 1890, tags: ['室友', '沟通', '人际关系'] },
  { id: 'k3', title: '认识你的性格优势', category: '自我认知', targetGrades: ['freshman'], summary: '了解自己的性格特点，发挥优势应对大学新环境的挑战。', content: '...', readCount: 1230, tags: ['性格', '自我探索', '优势'] },
  // 大二
  { id: 'k4', title: '如何应对专业课压力', category: '学业压力', targetGrades: ['sophomore'], summary: '大二是专业课程最集中的阶段，学习科学的压力管理方法很重要。', content: '...', readCount: 1560, tags: ['学业', '压力', '时间管理'] },
  { id: 'k5', title: '恋爱中的心理边界', category: '人际关系', targetGrades: ['sophomore'], summary: '建立健康的亲密关系需要清晰的心理边界，本文帮你识别与维护它。', content: '...', readCount: 2100, tags: ['恋爱', '边界', '亲密关系'] },
  { id: 'k6', title: '战胜拖延的心理学方法', category: '自我成长', targetGrades: ['sophomore', 'junior'], summary: '了解拖延背后的心理机制，掌握行为激活技巧。', content: '...', readCount: 1890, tags: ['拖延', '时间管理', '行为改变'] },
  // 大三
  { id: 'k7', title: '考研路上的心态管理', category: '考研心理', targetGrades: ['junior'], summary: '考研不仅是知识的比拼，更是心态的较量。学会在备考中保持心理平衡。', content: '...', readCount: 3200, tags: ['考研', '心态', '压力管理'] },
  { id: 'k8', title: '如何找到你的职业方向', category: '职业探索', targetGrades: ['junior', 'senior'], summary: '结合兴趣、能力与价值观，探索适合自己的职业发展路径。', content: '...', readCount: 1780, tags: ['职业规划', '自我认知', '就业'] },
  // 大四
  { id: 'k9', title: '面试紧张的心理学应对', category: '求职心理', targetGrades: ['senior'], summary: '面试焦虑是常见的求职心理反应，学习系统脱敏与认知重构技巧。', content: '...', readCount: 2560, tags: ['面试', '焦虑', '求职'] },
  { id: 'k10', title: '等待offer期间的心理调适', category: '求职心理', targetGrades: ['senior'], summary: '不确定性是就业季最大的心理挑战，学会与其共处。', content: '...', readCount: 1980, tags: ['offer', '等待', '不确定性'] },
  { id: 'k11', title: '从校园到职场的心理过渡', category: '职业适应', targetGrades: ['senior'], summary: '毕业是人生的重要转折，做好心理准备迎接职场新阶段。', content: '...', readCount: 1430, tags: ['毕业', '职场', '角色转换'] },
  { id: 'k12', title: '毕业季，如何好好说再见', category: '毕业心理', targetGrades: ['senior'], summary: '分离是成长的必经之路，学会健康地处理离别情绪。', content: '...', readCount: 1200, tags: ['毕业', '分离', '成长'] },
];

// ---------- 自助工具 ----------
export const mockSelfHelpTools: SelfHelpTool[] = [
  {
    id: 't1', name: '情绪日记', type: 'mood_diary',
    description: '每日情绪打卡，AI帮你分析情绪变化趋势',
    gradeTips: {
      freshman: '今天认识了几个新朋友？与新环境相处得如何？',
      sophomore: '今天的课程难度如何？有没有感到时间不够用？',
      junior: '考研复习进度如何？现在的焦虑水平是几分？',
      senior: '今天投了几份简历？面试感觉怎么样？',
    },
    duration: 5,
  },
  {
    id: 't2', name: '呼吸训练', type: 'breathing',
    description: '引导式呼吸练习，快速缓解紧张与焦虑',
    gradeTips: {
      freshman: '适应新环境前，先来一次深呼吸',
      senior: '面试前5分钟的快速镇定呼吸法',
    },
    duration: 3,
  },
  {
    id: 't3', name: '正念冥想', type: 'meditation',
    description: '音频引导冥想课程，培养觉察与专注力',
    gradeTips: {
      freshman: '专注力入门冥想 — 帮助提升课堂注意力',
      senior: '压力释放主题冥想 — 放下求职焦虑，回归当下',
    },
    duration: 10,
  },
  {
    id: 't4', name: '认知重构卡片', type: 'cognitive_card',
    description: '记录负面想法，AI引导建立替代性思考',
    gradeTips: {
      junior: '考研焦虑专属卡组：应对"我考不上"的自动思维',
      senior: '求职挫折卡组：重新看待"被拒绝"的意义',
    },
    duration: 8,
  },
];

// ---------- 分年级通知 ----------
export const mockNotifications: GradeNotification[] = [
  { id: 'n1', title: '新生心理适应指南已上线', content: '专为大一同学准备的心理适应系列课程已发布，快来查看吧！', targetGrades: ['freshman'], type: 'care', createdAt: '2026-06-10' },
  { id: 'n2', title: '期中考试压力管理提醒', content: '考试季来临，心理中心为你准备了压力管理小贴士与放松训练。', targetGrades: ['sophomore', 'junior'], type: 'care', createdAt: '2026-06-12' },
  { id: 'n3', title: '秋招求职心理准备系列讲座', content: '就业指导中心联合心理中心推出大四专属求职心理赋能系列，本周四晚开讲。', targetGrades: ['senior'], type: 'lecture', createdAt: '2026-06-11' },
  { id: 'n4', title: '大学生心理健康节活动通知', content: '全校心理健康主题活动将于下周举办，欢迎各年级同学积极参与。', targetGrades: ['freshman', 'sophomore', 'junior', 'senior'], type: 'activity', createdAt: '2026-06-08' },
  { id: 'n5', title: '大四就业心理支持绿色通道开通', content: '为应对就业季心理压力，心理中心开通大四专属快速预约通道，24小时内安排咨询。', targetGrades: ['senior'], type: 'alert', createdAt: '2026-06-13' },
  { id: 'n6', title: '考研暑期心理调适指南', content: '大三考研同学请注意，暑期是备考关键期，这里有一份心理调适方案请查收。', targetGrades: ['junior'], type: 'care', createdAt: '2026-06-09' },
];

// ---------- 预警数据（B端看板用） ----------
export const mockCrisisAlerts: CrisisAlert[] = [
  { id: 'c1', anonymousId: 'A1024', grade: 'senior', riskLevel: 'danger', triggerSource: 'assessment', indicators: { employment_anxiety: 98, depression: 72, social_support: 15 }, createdAt: '2026-06-12', status: 'processing', assignedTo: '刘老师' },
  { id: 'c2', anonymousId: 'A1056', grade: 'senior', riskLevel: 'warning', triggerSource: 'assessment', indicators: { employment_anxiety: 85, interview_fear: 78, peer_comparison: 80 }, createdAt: '2026-06-11', status: 'pending' },
  { id: 'c3', anonymousId: 'A1103', grade: 'senior', riskLevel: 'warning', triggerSource: 'ai_chat', indicators: { employment_anxiety: 82, hopelessness: 65 }, createdAt: '2026-06-10', status: 'pending' },
  { id: 'c4', anonymousId: 'A1201', grade: 'senior', riskLevel: 'attention', triggerSource: 'assessment', indicators: { employment_anxiety: 75, interview_fear: 60 }, createdAt: '2026-06-09', status: 'pending' },
  { id: 'c5', anonymousId: 'B2045', grade: 'junior', riskLevel: 'warning', triggerSource: 'assessment', indicators: { postgrad_stress: 82, sleep_quality: 30 }, createdAt: '2026-06-12', status: 'processing', assignedTo: '刘老师' },
  { id: 'c6', anonymousId: 'B2067', grade: 'junior', riskLevel: 'attention', triggerSource: 'assessment', indicators: { postgrad_stress: 72, career_confusion: 68 }, createdAt: '2026-06-11', status: 'pending' },
  { id: 'c7', anonymousId: 'C3012', grade: 'freshman', riskLevel: 'warning', triggerSource: 'assessment', indicators: { adapt_difficulty: 85, loneliness: 78, social_avoidance: 70 }, createdAt: '2026-06-12', status: 'processing', assignedTo: '陈老师' },
  { id: 'c8', anonymousId: 'C3025', grade: 'freshman', riskLevel: 'attention', triggerSource: 'ai_chat', indicators: { adapt_difficulty: 68, homesickness: 75 }, createdAt: '2026-06-10', status: 'pending' },
  { id: 'c9', anonymousId: 'D4088', grade: 'sophomore', riskLevel: 'attention', triggerSource: 'assessment', indicators: { academic_stress: 72, time_management: 35 }, createdAt: '2026-06-11', status: 'pending' },
  { id: 'c10', anonymousId: 'A1310', grade: 'senior', riskLevel: 'danger', triggerSource: 'ai_chat', indicators: { employment_anxiety: 95, self_harm_risk: 60, hopelessness: 88 }, createdAt: '2026-06-13', status: 'pending' },
];

// ---------- 分年级预警阈值配置 ----------
export const gradeThresholds: Record<GradeLevel, { attention: number; warning: number; danger: number }> = {
  freshman: { attention: 35, warning: 55, danger: 75 },
  sophomore: { attention: 35, warning: 55, danger: 75 },
  junior: { attention: 40, warning: 60, danger: 80 },
  senior: { attention: 35, warning: 50, danger: 70 }, // 就业季阈值降低
};

// ---------- 分年级统计概览 ----------
export const gradeStats: Record<GradeLevel, { total: number; riskScore: number; alertCount: number; trend: string }> = {
  freshman: { total: 1200, riskScore: 12, alertCount: 2, trend: '平稳' },
  sophomore: { total: 1150, riskScore: 18, alertCount: 3, trend: '略升' },
  junior: { total: 1080, riskScore: 35, alertCount: 8, trend: '上升' },
  senior: { total: 1050, riskScore: 62, alertCount: 15, trend: '显著上升（就业季）' },
};

// ============================================================
// 分年级测评题库
// ============================================================
// Likert 5点选项（通用）
const L5 = [
  { value: 1, label: '完全不符合' },
  { value: 2, label: '比较不符合' },
  { value: 3, label: '一般' },
  { value: 4, label: '比较符合' },
  { value: 5, label: '完全符合' },
];

const L5_FREQ = [
  { value: 1, label: '从不' },
  { value: 2, label: '偶尔' },
  { value: 3, label: '有时' },
  { value: 4, label: '经常' },
  { value: 5, label: '总是' },
];

export const assessmentQuestions: Record<string, AssessmentQuestion[]> = {

  // ---------- 大一新生适应综合量表 ----------
  freshman_adapt: [
    { id: 'fa01', dimension: '学业适应', text: '我能跟上大学课程的进度', options: L5 },
    { id: 'fa02', dimension: '学业适应', text: '我知道如何高效地做课堂笔记和复习', options: L5 },
    { id: 'fa03', dimension: '学业适应', text: '遇到学习困难时，我知道该向谁求助', options: L5 },
    { id: 'fa04', dimension: '社交适应', text: '我在大学里已经交到了新朋友', options: L5 },
    { id: 'fa05', dimension: '社交适应', text: '我能够自如地与同学和老师交流', options: L5 },
    { id: 'fa06', dimension: '社交适应', text: '参加社团或集体活动时我感到自在', options: L5 },
    { id: 'fa07', dimension: '情绪适应', text: '近两周我的情绪总体稳定', options: L5 },
    { id: 'fa08', dimension: '情绪适应', text: '我能有效应对生活中的小挫折', options: L5 },
    { id: 'fa09', dimension: '情绪适应', text: '我经常想念家人或以前的朋友', options: L5 },
    { id: 'fa10', dimension: '机构依附', text: '我觉得自己属于这所大学的一员', options: L5 },
    { id: 'fa11', dimension: '机构依附', text: '我知道学校有哪些资源可以帮到我', options: L5 },
    { id: 'fa12', dimension: '机构依附', text: '如果有机会重新选择，我仍会选择这所学校', options: L5 },
  ],

  // ---------- 大二学业压力源评估 ----------
  sophomore_stress: [
    { id: 'ss01', dimension: '课程难度感知', text: '我觉得专业课的难度超出了我的预期', options: L5 },
    { id: 'ss02', dimension: '课程难度感知', text: '跟上课程进度需要投入大量时间和精力', options: L5 },
    { id: 'ss03', dimension: '课程难度感知', text: '我担心自己的专业基础不够扎实', options: L5 },
    { id: 'ss04', dimension: '时间管理', text: '我能合理安排学习、休息和娱乐的时间', options: L5 },
    { id: 'ss05', dimension: '时间管理', text: '我经常在截止日期前赶作业', options: L5 },
    { id: 'ss06', dimension: '时间管理', text: '繁重的课业让我没有时间做自己喜欢的事', options: L5 },
    { id: 'ss07', dimension: '竞争压力', text: '我经常拿自己和同学比较成绩', options: L5 },
    { id: 'ss08', dimension: '竞争压力', text: '看到别人比自己优秀让我感到焦虑', options: L5 },
    { id: 'ss09', dimension: '竞争压力', text: '我担心自己的成绩会影响未来发展', options: L5 },
    { id: 'ss10', dimension: '自我效能', text: '我相信自己有能力克服学业中的困难', options: L5 },
    { id: 'ss11', dimension: '自我效能', text: '即使考试成绩不理想，我也能调整心态继续努力', options: L5 },
    { id: 'ss12', dimension: '自我效能', text: '我对自己的学习能力有信心', options: L5 },
  ],

  // ---------- 大三考研心理准备度量表 ----------
  junior_postgrad: [
    { id: 'jp01', dimension: '考研动机', text: '我清楚自己为什么要考研', options: L5 },
    { id: 'jp02', dimension: '考研动机', text: '考研是我自己的选择，而非家人或环境的压力', options: L5 },
    { id: 'jp03', dimension: '考研动机', text: '即使考研失败，我也有备选方案', options: L5 },
    { id: 'jp04', dimension: '抗压能力', text: '备考期间我能保持较好的睡眠质量', options: L5 },
    { id: 'jp05', dimension: '抗压能力', text: '遇到复习瓶颈时我能找到方法突破', options: L5 },
    { id: 'jp06', dimension: '抗压能力', text: '我能处理好备考与日常生活的平衡', options: L5 },
    { id: 'jp07', dimension: '时间投入', text: '我每天能保持稳定的复习时间', options: L5 },
    { id: 'jp08', dimension: '时间投入', text: '我能按照自己制定的计划推进复习', options: L5 },
    { id: 'jp09', dimension: '时间投入', text: '即使进度落后，我也能及时调整计划', options: L5 },
    { id: 'jp10', dimension: '社会支持', text: '家人对我的考研决定给予了支持', options: L5 },
    { id: 'jp11', dimension: '社会支持', text: '我有一起备考的同伴可以互相鼓励', options: L5 },
    { id: 'jp12', dimension: '社会支持', text: '需要心理支持时我知道该找谁', options: L5 },
  ],

  // ---------- 大四就业焦虑综合评估 ----------
  senior_employ: [
    { id: 'se01', dimension: '求职压力', text: '找工作这件事让我感到很大的心理压力', options: L5 },
    { id: 'se02', dimension: '求职压力', text: '我经常浏览招聘信息到深夜，影响睡眠', options: L5 },
    { id: 'se03', dimension: '求职压力', text: '投递简历没有回音时，我会怀疑自己的能力', options: L5 },
    { id: 'se04', dimension: '面试焦虑', text: '面试前我会感到心跳加速、手心出汗', options: L5 },
    { id: 'se05', dimension: '面试焦虑', text: '一想到要面试我就紧张得睡不好', options: L5 },
    { id: 'se06', dimension: '面试焦虑', text: '面试中大脑一片空白，准备好的内容说不出来', options: L5 },
    { id: 'se07', dimension: '不确定性容忍', text: '等待offer结果的日子让我度日如年', options: L5 },
    { id: 'se08', dimension: '不确定性容忍', text: '我能接受求职过程中的各种不确定性', options: L5 },
    { id: 'se09', dimension: '不确定性容忍', text: '毕业后的去向不确定让我无法安心做其他事', options: L5 },
    { id: 'se10', dimension: '同辈比较', text: '看到同学拿到offer而我没有，会让我焦虑', options: L5 },
    { id: 'se11', dimension: '同辈比较', text: '我不由自主地关注别人的求职进展', options: L5 },
    { id: 'se12', dimension: '同辈比较', text: '家人的期望增加了我的就业压力', options: L5 },
  ],

  // ---------- SCL-90 症状自评（简化版）----------
  scl90: [
    { id: 'sc01', dimension: '躯体化', text: '最近经常头痛或头晕', options: L5_FREQ },
    { id: 'sc02', dimension: '躯体化', text: '感到身体某部位麻木或刺痛', options: L5_FREQ },
    { id: 'sc03', dimension: '强迫', text: '即使已经完成了也要反复检查', options: L5_FREQ },
    { id: 'sc04', dimension: '强迫', text: '头脑中有不必要的想法挥之不去', options: L5_FREQ },
    { id: 'sc05', dimension: '人际敏感', text: '感觉别人不理解你或不同情你', options: L5_FREQ },
    { id: 'sc06', dimension: '人际敏感', text: '与人交往时感到不自在', options: L5_FREQ },
    { id: 'sc07', dimension: '抑郁', text: '感到精力不足或活动减慢', options: L5_FREQ },
    { id: 'sc08', dimension: '抑郁', text: '对事物没有兴趣，感到前途渺茫', options: L5_FREQ },
    { id: 'sc09', dimension: '焦虑', text: '无缘无故地感到害怕或紧张', options: L5_FREQ },
    { id: 'sc10', dimension: '焦虑', text: '心跳得很厉害，坐立不安', options: L5_FREQ },
    { id: 'sc11', dimension: '敌对', text: '容易烦恼和激动，控制不住脾气', options: L5_FREQ },
    { id: 'sc12', dimension: '恐怖', text: '在人多的地方感到不自在或恐慌', options: L5_FREQ },
    { id: 'sc13', dimension: '偏执', text: '觉得别人在背后议论你', options: L5_FREQ },
    { id: 'sc14', dimension: '精神病性', text: '感到孤独，即使和别人在一起', options: L5_FREQ },
    { id: 'sc15', dimension: '精神病性', text: '睡眠质量差，入睡困难或多梦', options: L5_FREQ },
  ],

  // ---------- SDS 抑郁自评量表 ----------
  sds: [
    { id: 'sd01', dimension: '情感症状', text: '我觉得闷闷不乐，情绪低沉', options: L5_FREQ },
    { id: 'sd02', dimension: '情感症状', text: '我觉得一天之中早晨心情最差', options: L5_FREQ },
    { id: 'sd03', dimension: '情感症状', text: '我一阵阵哭出来或觉得想哭', options: L5_FREQ },
    { id: 'sd04', dimension: '躯体症状', text: '我晚上睡眠不好，入睡困难或容易醒', options: L5_FREQ },
    { id: 'sd05', dimension: '躯体症状', text: '我吃得比平时少，没有胃口', options: L5_FREQ },
    { id: 'sd06', dimension: '躯体症状', text: '我感到体重减轻了', options: L5_FREQ },
    { id: 'sd07', dimension: '精神运动', text: '我做事情比平时慢，缺乏干劲', options: L5_FREQ },
    { id: 'sd08', dimension: '精神运动', text: '我坐卧不安，难以保持安静', options: L5_FREQ },
    { id: 'sd09', dimension: '心理症状', text: '我对将来感到悲观失望', options: L5_FREQ },
    { id: 'sd10', dimension: '心理症状', text: '我觉得自己是个无用的人', options: L5_FREQ },
    { id: 'sd11', dimension: '心理症状', text: '我做决定比以前困难', options: L5_FREQ },
    { id: 'sd12', dimension: '心理症状', text: '我对平时感兴趣的事失去了兴趣', options: L5_FREQ },
  ],

  // ---------- SAS 焦虑自评量表 ----------
  sas: [
    { id: 'sa01', dimension: '心理焦虑', text: '我觉得比平时容易紧张和着急', options: L5_FREQ },
    { id: 'sa02', dimension: '心理焦虑', text: '我无缘无故地感到害怕', options: L5_FREQ },
    { id: 'sa03', dimension: '心理焦虑', text: '我容易心里烦乱或觉得惊恐', options: L5_FREQ },
    { id: 'sa04', dimension: '躯体焦虑', text: '我觉得我可能将要发疯', options: L5_FREQ },
    { id: 'sa05', dimension: '心理焦虑', text: '我觉得一切都很好，也不会发生什么不幸', options: L5_FREQ },
    { id: 'sa06', dimension: '躯体焦虑', text: '我手脚发抖打颤', options: L5_FREQ },
    { id: 'sa07', dimension: '躯体焦虑', text: '我因为头痛、颈痛和背痛而苦恼', options: L5_FREQ },
    { id: 'sa08', dimension: '躯体焦虑', text: '我感觉容易衰弱和疲乏', options: L5_FREQ },
    { id: 'sa09', dimension: '心理焦虑', text: '我觉得心平气和，并且容易安静坐着', options: L5_FREQ },
    { id: 'sa10', dimension: '躯体焦虑', text: '我觉得心跳得很快', options: L5_FREQ },
    { id: 'sa11', dimension: '心理焦虑', text: '我因为一阵阵头晕而苦恼', options: L5_FREQ },
    { id: 'sa12', dimension: '躯体焦虑', text: '我容易入睡并且一夜睡得很好', options: L5_FREQ },
  ],
};
