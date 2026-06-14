// ============================================================
// 心灵守护站 - 线下预约系统（分年级服务筛选）
// ============================================================
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GRADE_LABELS } from '../types';
import type { GradeLevel } from '../types';
import { mockAppointments } from '../data/mockData';

const typeLabels: Record<string, string> = {
  individual: '个体咨询', group: '团体辅导', lecture: '讲座', workshop: '工作坊',
};

function Appointment() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [gradeFilter, setGradeFilter] = useState<GradeLevel | 'all'>(user?.grade || 'all');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const filtered = mockAppointments.filter(a => {
    const gradeMatch = gradeFilter === 'all' ? true : a.targetGrades.includes(gradeFilter);
    const typeMatch = typeFilter === 'all' ? true : a.type === typeFilter;
    return gradeMatch && typeMatch;
  });

  const handleBook = (appointmentId: string) => {
    alert('预约成功！系统将在活动开始前24小时发送提醒。\n\n预约编号：' + Date.now().toString(36).toUpperCase());
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate('/student/home')}>←</button>
        <div>
          <h1>📅 线下服务预约</h1>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>团体辅导 · 讲座 · 个体咨询</span>
        </div>
      </div>

      <div style={{ flex: 1, overflow: 'auto' }}>
        <div className="page">
          {/* Filters */}
          <div className="filter-bar">
            {[{ value: 'all', label: '全部年级' } as const,
              ...(Object.entries(GRADE_LABELS) as [GradeLevel, string][]).map(([v, l]) => ({ value: v, label: l })),
            ].map(f => (
              <button key={f.value} className={`filter-chip ${gradeFilter === f.value ? 'active' : ''}`}
                onClick={() => setGradeFilter(f.value as GradeLevel | 'all')}>
                {f.label}
              </button>
            ))}
          </div>

          <div className="filter-bar">
            {[
              { value: 'all', label: '全部类型' },
              { value: 'individual', label: '个体咨询' },
              { value: 'group', label: '团体辅导' },
              { value: 'lecture', label: '讲座' },
              { value: 'workshop', label: '工作坊' },
            ].map(f => (
              <button key={f.value} className={`filter-chip ${typeFilter === f.value ? 'active' : ''}`}
                onClick={() => setTypeFilter(f.value)}>
                {f.label}
              </button>
            ))}
          </div>

          {/* Priority Notice for Seniors */}
          {user?.grade === 'senior' && (
            <div className="card card-highlight" style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 14, fontWeight: 600 }}>🎓 大四优先通道</div>
              <div style={{ fontSize: 12, color: 'var(--text-light)', marginTop: 4 }}>
                就业季期间，大四同学享有优先预约权。高危预警触发后24小时内保证安排咨询。
              </div>
            </div>
          )}

          {/* Appointment List */}
          {filtered.map(a => (
            <div key={a.id} className="card">
              <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
                <span className="badge badge-primary">{typeLabels[a.type]}</span>
                {a.targetGrades.map(g => (
                  <span key={g} className="badge badge-secondary">{GRADE_LABELS[g]}</span>
                ))}
              </div>

              <div style={{ fontWeight: 600, fontSize: 15 }}>{a.title}</div>
              <div style={{ fontSize: 13, color: 'var(--text-light)', marginTop: 4 }}>{a.description}</div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4, marginTop: 10, fontSize: 13 }}>
                <div>🗓 {a.date} {a.time}</div>
                <div>📍 {a.location}</div>
                <div>👩‍🏫 {a.counselor}</div>
                <div>
                  <span style={{ color: a.slots - a.booked <= 3 ? 'var(--danger)' : 'var(--text-light)', fontWeight: 600 }}>
                    剩余 {a.slots - a.booked}/{a.slots}
                  </span>
                </div>
              </div>

              <button className="btn btn-primary btn-block" style={{ marginTop: 12 }}
                disabled={a.slots - a.booked <= 0}
                onClick={() => handleBook(a.id)}>
                {a.slots - a.booked <= 0 ? '已约满' : '立即预约'}
              </button>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="empty-state">
              <div className="icon">📅</div>
              <p>暂无匹配的服务</p>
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
          <button key={item.path} className={`bottom-nav-item ${item.label === '科普' ? '' : ''}`}
            onClick={() => navigate(item.path)}>
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Appointment;
