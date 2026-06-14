// ============================================================
// 心灵守护站 - 个人中心/自助工具聚合页
// ============================================================
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GRADE_LABELS } from '../types';
import { mockSelfHelpTools, mockAssessments, mockAppointments } from '../data/mockData';

function SelfHelp() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mood, setMood] = useState<number | null>(null);
  const [moodNote, setMoodNote] = useState('');
  const [moodSaved, setMoodSaved] = useState(false);

  const grade = user?.grade;
  const tool = mockSelfHelpTools.find(t => t.type === 'mood_diary');

  const handleMoodSave = () => {
    if (mood === null) return;
    setMoodSaved(true);
    setTimeout(() => setMoodSaved(false), 2000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <div className="page-header">
        <h1>👤 我的</h1>
        <button className="btn btn-outline btn-sm" style={{ marginLeft: 'auto' }} onClick={logout}>退出</button>
      </div>

      <div style={{ flex: 1, overflow: 'auto' }}>
        <div className="page">
          {/* User Card */}
          <div className="card card-highlight">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, color: '#fff' }}>
                {user?.name?.charAt(0)}
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 16 }}>{user?.name}</div>
                <div style={{ fontSize: 13, color: 'var(--text-light)' }}>
                  {grade ? GRADE_LABELS[grade] : ''} · 学号 {user?.studentId}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Mood Check-in */}
          <div className="card" style={{ marginTop: 16 }}>
            <div className="section-title">📔 今日情绪打卡</div>
            {tool && grade && tool.gradeTips[grade] && (
              <div style={{ fontSize: 13, color: 'var(--primary-dark)', marginBottom: 12, fontStyle: 'italic' }}>
                💡 {tool.gradeTips[grade]}
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              {['😢', '😟', '😐', '🙂', '😄'].map((emoji, i) => (
                <button key={i}
                  onClick={() => setMood(i)}
                  style={{
                    fontSize: 32, cursor: 'pointer', border: mood === i ? '3px solid var(--primary)' : '3px solid transparent',
                    borderRadius: 12, padding: 8, background: mood === i ? '#E8F5F3' : 'transparent', transition: 'all 0.2s',
                  }}>
                  {emoji}
                </button>
              ))}
            </div>

            <textarea className="form-input" placeholder="今天有什么想记录的吗？" value={moodNote}
              onChange={e => setMoodNote(e.target.value)}
              style={{ minHeight: 60, resize: 'vertical' }} />

            <button className="btn btn-primary btn-block btn-sm" style={{ marginTop: 8 }}
              onClick={handleMoodSave} disabled={mood === null}>
              {moodSaved ? '✅ 已保存！' : '保存情绪记录'}
            </button>
          </div>

          {/* Self-help Tools Quick Access */}
          <div className="section-title" style={{ marginTop: 20 }}>🧘 自助工具</div>
          <div className="grid-2">
            {mockSelfHelpTools.map(tool => (
              <div key={tool.id} className="card" style={{ textAlign: 'center', cursor: 'pointer' }}
                onClick={() => navigate('/student/knowledge')}>
                <div style={{ fontSize: 32, marginBottom: 6 }}>
                  {tool.type === 'mood_diary' ? '📔' : tool.type === 'breathing' ? '🌬️' : tool.type === 'meditation' ? '🧘' : '🃏'}
                </div>
                <div style={{ fontWeight: 600, fontSize: 13 }}>{tool.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>⏱ {tool.duration}分钟</div>
              </div>
            ))}
          </div>

          {/* My Assessments */}
          <div className="section-title" style={{ marginTop: 20 }}>📋 我的测评记录</div>
          <div className="card" onClick={() => navigate('/student/assessment')} style={{ cursor: 'pointer' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>查看测评历史</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>匿名记录 · 仅自己可见</div>
              </div>
              <span>→</span>
            </div>
          </div>

          {/* My Appointments */}
          <div className="section-title" style={{ marginTop: 20 }}>📅 我的预约</div>
          <div className="card" onClick={() => navigate('/student/appointment')} style={{ cursor: 'pointer' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>查看预约记录</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>线上预约 · 安全便捷</div>
              </div>
              <span>→</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bottom-nav">
        {[
          { icon: '🏠', label: '首页', path: '/student/home' },
          { icon: '💬', label: 'AI树洞', path: '/student/chat' },
          { icon: '📋', label: '测评', path: '/student/assessment' },
          { icon: '📚', label: '科普', path: '/student/knowledge' },
          { icon: '👤', label: '我的', path: '/student/selfhelp' },
        ].map(item => (
          <button key={item.path} className={`bottom-nav-item ${item.label === '我的' ? 'active' : ''}`}
            onClick={() => navigate(item.path)}>
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SelfHelp;
