// ============================================================
// 心灵守护站 - 学生端首页（分年级差异化展示）
// ============================================================
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GRADE_LABELS } from '../types';
import type { GradeLevel } from '../types';
import { mockKnowledge, mockNotifications, mockAppointments } from '../data/mockData';

const gradeThemes: Record<GradeLevel, { emoji: string; tagline: string; subtitle: string }> = {
  freshman: { emoji: '🌱', tagline: '新起点 · 适应期', subtitle: '大学第一年，我们一起适应新生活' },
  sophomore: { emoji: '🌿', tagline: '探索中 · 发展期', subtitle: '专业深入与自我成长的旅程' },
  junior: { emoji: '🌳', tagline: '抉择时 · 关键期', subtitle: '考研与就业的十字路口' },
  senior: { emoji: '🎓', tagline: '毕业季 · 转折期', subtitle: '从校园到职场，每一步都很重要' },
};

const gradeQuickActions: Record<GradeLevel, { icon: string; label: string; path: string }[]> = {
  freshman: [
    { icon: '🤖', label: 'AI树洞', path: '/student/chat' },
    { icon: '📋', label: '适应测评', path: '/student/assessment' },
    { icon: '📚', label: '适应指南', path: '/student/knowledge' },
    { icon: '📅', label: '新生沙龙', path: '/student/appointment' },
  ],
  sophomore: [
    { icon: '🤖', label: 'AI树洞', path: '/student/chat' },
    { icon: '📋', label: '压力评估', path: '/student/assessment' },
    { icon: '📚', label: '学业心理', path: '/student/knowledge' },
    { icon: '📅', label: '预约咨询', path: '/student/appointment' },
  ],
  junior: [
    { icon: '🤖', label: 'AI树洞', path: '/student/chat' },
    { icon: '📋', label: '考研心理', path: '/student/assessment' },
    { icon: '📚', label: '考研调适', path: '/student/knowledge' },
    { icon: '📅', label: '考研互助', path: '/student/appointment' },
  ],
  senior: [
    { icon: '🤖', label: 'AI树洞', path: '/student/chat' },
    { icon: '📋', label: '就业焦虑', path: '/student/assessment' },
    { icon: '📚', label: '求职心理', path: '/student/knowledge' },
    { icon: '📅', label: '就业辅导', path: '/student/appointment' },
  ],
};

function StudentHome() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  if (!user || !user.grade) return null;
  const grade = user.grade;
  const theme = gradeThemes[grade];

  const notifications = mockNotifications.filter(n => n.targetGrades.includes(grade));
  const knowledge = mockKnowledge.filter(k => k.targetGrades.includes(grade)).slice(0, 3);
  const appointments = mockAppointments.filter(a => a.targetGrades.includes(grade)).slice(0, 2);

  return (
    <div className="fade-in">
      {/* Top Bar */}
      <div style={{ padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)' }}>
        <div>
          <span style={{ fontSize: 13, color: 'var(--text-light)' }}>心灵守护站</span>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span className="badge badge-primary">{GRADE_LABELS[grade]}</span>
          <button className="btn btn-outline btn-sm" onClick={logout}>退出</button>
        </div>
      </div>

      <div className="page">
        {/* Hero Banner */}
        <div className="card card-highlight" style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
            <span style={{ fontSize: 36 }}>{theme.emoji}</span>
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>你好，{user.name}</h2>
              <p style={{ fontSize: 13, color: 'var(--primary)' }}>{theme.tagline}</p>
            </div>
          </div>
          <p style={{ fontSize: 14, color: 'var(--text-light)' }}>{theme.subtitle}</p>
        </div>

        {/* Quick Actions Grid */}
        <div className="grid-2" style={{ marginBottom: 16 }}>
          {gradeQuickActions[grade].map(action => (
            <button key={action.path} className="card" style={{ cursor: 'pointer', textAlign: 'center', padding: '20px 12px' }}
              onClick={() => navigate(action.path)}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>{action.icon}</div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{action.label}</div>
            </button>
          ))}
        </div>

        {/* Grade Notifications */}
        {notifications.length > 0 && (
          <>
            <div className="section-title">🔔 {GRADE_LABELS[grade]}专属通知</div>
            {notifications.slice(0, 3).map(n => (
              <div key={n.id} className="card" style={{ borderLeft: '3px solid var(--primary)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <span className={`badge ${n.type === 'alert' ? 'badge-danger' : n.type === 'care' ? 'badge-primary' : 'badge-secondary'}`}>
                    {n.type === 'alert' ? '重要' : n.type === 'care' ? '关怀' : n.type === 'lecture' ? '讲座' : '活动'}
                  </span>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{n.createdAt}</span>
                </div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{n.title}</div>
                <div style={{ fontSize: 13, color: 'var(--text-light)', marginTop: 4 }}>{n.content}</div>
              </div>
            ))}
          </>
        )}

        {/* Recommended Content */}
        {knowledge.length > 0 && (
          <>
            <div className="section-title" style={{ marginTop: 16 }}>📖 为你推荐</div>
            {knowledge.map(k => (
              <div key={k.id} className="card" style={{ cursor: 'pointer' }} onClick={() => navigate('/student/knowledge')}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{k.title}</div>
                <div style={{ fontSize: 13, color: 'var(--text-light)', marginTop: 4 }}>{k.summary}</div>
                <div style={{ display: 'flex', gap: 4, marginTop: 8 }}>
                  {k.tags.map(t => <span key={t} className="badge badge-primary" style={{ fontSize: 11 }}>{t}</span>)}
                  <span style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 'auto' }}>👁 {k.readCount}</span>
                </div>
              </div>
            ))}
          </>
        )}

        {/* Upcoming Appointments */}
        {appointments.length > 0 && (
          <>
            <div className="section-title" style={{ marginTop: 16 }}>📅 近期活动</div>
            {appointments.map(a => (
              <div key={a.id} className="card">
                <div style={{ fontWeight: 600, fontSize: 14 }}>{a.title}</div>
                <div style={{ fontSize: 13, color: 'var(--text-light)', marginTop: 4 }}>
                  🗓 {a.date} {a.time} · 📍 {a.location}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
                  剩余名额 {a.slots - a.booked}/{a.slots} · 咨询师：{a.counselor}
                </div>
              </div>
            ))}
            <button className="btn btn-outline btn-block btn-sm" onClick={() => navigate('/student/appointment')}>
              查看全部活动 →
            </button>
          </>
        )}

        {/* Self-help tools quick access */}
        <div className="card card-highlight" style={{ marginTop: 16, cursor: 'pointer' }} onClick={() => navigate('/student/selfhelp')}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 24 }}>🧘</span>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>自助放松工具</div>
              <div style={{ fontSize: 13, color: 'var(--text-light)' }}>情绪日记 · 呼吸训练 · 正念冥想</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bottom-nav">
        {[
          { icon: '🏠', label: '首页', path: '/student/home' },
          { icon: '💬', label: 'AI树洞', path: '/student/chat' },
          { icon: '📋', label: '测评', path: '/student/assessment' },
          { icon: '📚', label: '科普', path: '/student/knowledge' },
          { icon: '👤', label: '我的', path: '/student/selfhelp' },
        ].map(item => (
          <button key={item.path} className="bottom-nav-item active"
            onClick={() => navigate(item.path)}>
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default StudentHome;
