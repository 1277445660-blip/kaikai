// ============================================================
// 心灵守护站 - 心理科普与自助工具（分年级内容）
// ============================================================
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GRADE_LABELS } from '../types';
import type { GradeLevel } from '../types';
import { mockKnowledge, mockSelfHelpTools } from '../data/mockData';

const categories = ['全部', '新生适应', '人际沟通', '学业压力', '考研心理', '职业探索', '求职心理', '毕业心理', '自我成长'];

function Knowledge() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [gradeFilter, setGradeFilter] = useState<GradeLevel | 'all'>(user?.grade || 'all');
  const [catFilter, setCatFilter] = useState('全部');
  const [tab, setTab] = useState<'article' | 'tool'>('article');

  const filteredArticles = mockKnowledge.filter(k => {
    const gradeMatch = gradeFilter === 'all' ? true : k.targetGrades.includes(gradeFilter);
    const catMatch = catFilter === '全部' ? true : k.category === catFilter;
    return gradeMatch && catMatch;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate('/student/home')}>←</button>
        <div>
          <h1>📚 心理科普</h1>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>知识就是力量</span>
        </div>
      </div>

      <div style={{ flex: 1, overflow: 'auto' }}>
        <div className="page">
          {/* Tabs */}
          <div className="tabs">
            <button className={`tab ${tab === 'article' ? 'active' : ''}`} onClick={() => setTab('article')}>📖 科普文章</button>
            <button className={`tab ${tab === 'tool' ? 'active' : ''}`} onClick={() => setTab('tool')}>🧘 自助工具</button>
          </div>

          {tab === 'article' ? (
            <>
              {/* Grade Filter */}
              <div className="filter-bar">
                {[{ value: 'all' as const, label: '全部年级' },
                  ...(Object.entries(GRADE_LABELS) as [GradeLevel, string][]).map(([v, l]) => ({ value: v, label: l })),
                ].map(f => (
                  <button key={f.value} className={`filter-chip ${gradeFilter === f.value ? 'active' : ''}`}
                    onClick={() => setGradeFilter(f.value as GradeLevel | 'all')}>
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Category Filter */}
              <div className="filter-bar">
                {categories.map(c => (
                  <button key={c} className={`filter-chip ${catFilter === c ? 'active' : ''}`}
                    onClick={() => setCatFilter(c)}>
                    {c}
                  </button>
                ))}
              </div>

              {/* Grade Banner */}
              {user?.grade && (
                <div className="card card-highlight" style={{ marginBottom: 12 }}>
                  <div style={{ fontSize: 13 }}>
                    📌 <strong>{GRADE_LABELS[user.grade]}专属内容</strong> — 为你精选的专题知识
                  </div>
                </div>
              )}

              {filteredArticles.map(k => (
                <div key={k.id} className="card">
                  <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
                    <span className="badge badge-primary">{k.category}</span>
                    {k.targetGrades.map(g => (
                      <span key={g} className="badge badge-secondary">{GRADE_LABELS[g]}</span>
                    ))}
                  </div>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>{k.title}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-light)', marginTop: 6 }}>{k.summary}</div>
                  <div style={{ display: 'flex', gap: 4, marginTop: 8, flexWrap: 'wrap' }}>
                    {k.tags.map(t => <span key={t} style={{ fontSize: 11, padding: '2px 6px', background: '#F1F3F5', borderRadius: 4 }}>{t}</span>)}
                    <span style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 'auto' }}>👁 {k.readCount} 阅读</span>
                  </div>
                </div>
              ))}

              {filteredArticles.length === 0 && (
                <div className="empty-state">
                  <div className="icon">📚</div>
                  <p>暂无匹配的文章</p>
                </div>
              )}
            </>
          ) : (
            <>
              <p style={{ fontSize: 13, color: 'var(--text-light)', marginBottom: 16 }}>
                以下自助工具根据{user?.grade ? GRADE_LABELS[user.grade] : '各'}年级特点提供定制化提示语，帮助你获得更有针对性的自我关怀体验。
              </p>

              {mockSelfHelpTools.map(tool => (
                <div key={tool.id} className="card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                    <span style={{ fontSize: 32 }}>
                      {tool.type === 'mood_diary' ? '📔' : tool.type === 'breathing' ? '🌬️' : tool.type === 'meditation' ? '🧘' : '🃏'}
                    </span>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 15 }}>{tool.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>⏱ {tool.duration}分钟</div>
                    </div>
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-light)', marginBottom: 8 }}>{tool.description}</div>
                  {user?.grade && tool.gradeTips[user.grade] && (
                    <div className="card card-highlight" style={{ padding: 10 }}>
                      <div style={{ fontSize: 12, color: 'var(--primary-dark)' }}>
                        💡 {GRADE_LABELS[user.grade]}专属提示：{tool.gradeTips[user.grade]}
                      </div>
                    </div>
                  )}
                  <button className="btn btn-outline btn-block btn-sm" style={{ marginTop: 8 }}>
                    开始使用
                  </button>
                </div>
              ))}
            </>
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
          <button key={item.path} className={`bottom-nav-item ${item.label === '科普' ? 'active' : ''}`}
            onClick={() => navigate(item.path)}>
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Knowledge;
