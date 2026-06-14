// ============================================================
// 心灵守护站 - 心理测评中心（分年级量表体系）
// ============================================================
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GRADE_LABELS } from '../types';
import type { GradeLevel } from '../types';
import { mockAssessments } from '../data/mockData';

const gradeFilters: { value: GradeLevel | 'all'; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'freshman', label: '大一专属' },
  { value: 'sophomore', label: '大二专属' },
  { value: 'junior', label: '大三专属' },
  { value: 'senior', label: '大四专属' },
];

function Assessment() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<GradeLevel | 'all'>(user?.grade || 'all');

  const filtered = mockAssessments.filter(a =>
    filter === 'all' ? true : a.targetGrades.includes(filter)
  );

  const handleStart = (id: string) => {
    navigate(`/student/assessment/${id}/take`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate('/student/home')}>←</button>
        <div>
          <h1>📋 心理测评中心</h1>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>匿名测评 · 即时反馈</span>
        </div>
      </div>

      <div style={{ flex: 1, overflow: 'auto' }}>
        <div className="page">
          {/* Grade Filter */}
          <div className="filter-bar">
            {gradeFilters.map(f => (
              <button key={f.value} className={`filter-chip ${filter === f.value ? 'active' : ''}`}
                onClick={() => setFilter(f.value)}>
                {f.label}
              </button>
            ))}
          </div>

          {/* Recommended Banner */}
          {user?.grade && (
            <div className="card card-highlight" style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 14 }}>
                🌟 <strong>{GRADE_LABELS[user.grade]}推荐量表</strong>
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-light)', marginTop: 4 }}>
                基于你的年级，我们推荐针对性的评估量表，帮助你更好地了解当前阶段的心理状态。
              </div>
            </div>
          )}

          {/* Assessment Cards */}
          {filtered.map(a => {
            const isTargeted = user?.grade && a.targetGrades.includes(user.grade);
            return (
              <div key={a.id} className={`card ${isTargeted ? 'card-highlight' : ''}`}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 4 }}>
                      {isTargeted && <span className="badge badge-secondary">推荐</span>}
                      <span className="badge badge-primary">
                        {a.targetGrades.map(g => GRADE_LABELS[g]).join('/')}
                      </span>
                    </div>
                    <div style={{ fontWeight: 600, fontSize: 16 }}>{a.title}</div>
                    <div style={{ fontSize: 13, color: 'var(--text-light)', marginTop: 6 }}>{a.description}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 16, marginTop: 12, fontSize: 12, color: 'var(--text-muted)' }}>
                  <span>⏱ {a.duration}分钟</span>
                  <span>📝 {a.questionCount}题</span>
                  <span>👥 {a.completions}人完成</span>
                </div>

                {/* Dimensions */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 8 }}>
                  {a.dimensions.map(d => (
                    <span key={d} style={{ fontSize: 11, padding: '2px 8px', background: '#F1F3F5', borderRadius: 4, color: 'var(--text-light)' }}>{d}</span>
                  ))}
                </div>

                <button className="btn btn-primary btn-block" style={{ marginTop: 12 }}
                  onClick={() => handleStart(a.id)}>
                  开始测评
                </button>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="empty-state">
              <div className="icon">📋</div>
              <p>该分类暂无测评量表</p>
            </div>
          )}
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
          <button key={item.path} className={`bottom-nav-item ${item.label === '测评' ? 'active' : ''}`}
            onClick={() => navigate(item.path)}>
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Assessment;
