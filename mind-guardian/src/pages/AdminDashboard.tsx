// ============================================================
// 心灵守护站 - 管理员端预警看板（分年级数据监测 + 风险报表）
// ============================================================
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GRADE_LABELS, RISK_LABELS, RISK_COLORS } from '../types';
import type { GradeLevel } from '../types';
import { mockCrisisAlerts, gradeStats, gradeThresholds } from '../data/mockData';

function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel | 'all'>('all');
  const [view, setView] = useState<'dashboard' | 'alerts' | 'reports'>('dashboard');

  const filteredAlerts = mockCrisisAlerts.filter(a =>
    selectedGrade === 'all' ? true : a.grade === selectedGrade
  );

  const dangerCount = filteredAlerts.filter(a => a.riskLevel === 'danger').length;
  const warningCount = filteredAlerts.filter(a => a.riskLevel === 'warning').length;
  const attentionCount = filteredAlerts.filter(a => a.riskLevel === 'attention').length;

  const handleIntervene = () => {
    alert('干预流程已启动！\n已通知相关辅导员和心理中心。\n系统将自动生成干预任务并跟踪进度。');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Top Bar */}
      <div style={{ padding: '12px 16px', background: 'var(--primary-dark)', color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 20 }}>🛡️</span>
          <div>
            <div style={{ fontWeight: 600, fontSize: 16 }}>心灵守护站 · 管理后台</div>
            <div style={{ fontSize: 11, opacity: 0.8 }}>危机干预预警系统</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button className="btn btn-sm" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}
            onClick={() => navigate('/login')}>切换角色</button>
          <button className="btn btn-sm" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}
            onClick={logout}>退出</button>
        </div>
      </div>

      <div style={{ flex: 1, background: '#f5f7fa' }}>
        <div className="page" style={{ maxWidth: 1200, margin: '0 auto' }}>
          {/* Grade Tabs */}
          <div className="tabs" style={{ marginBottom: 16 }}>
            {[
              { value: 'all' as const, label: '全校总览' },
              ...(Object.entries(GRADE_LABELS) as [GradeLevel, string][]).map(([v, l]) => ({
                value: v, label: l,
              })),
            ].map(t => (
              <button key={t.value} className={`tab ${selectedGrade === t.value ? 'active' : ''}`}
                onClick={() => setSelectedGrade(t.value)}>
                {t.label}
              </button>
            ))}
            <button className={`tab ${view === 'reports' ? 'active' : ''}`}
              onClick={() => setView('reports')} style={{ marginLeft: 'auto' }}>
              📊 分年级报表
            </button>
          </div>

          {view === 'reports' ? (
            /* ---- 分年级报表 ---- */
            <div>
              <div className="section-title">📊 分年级风险数据报表</div>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>年级</th><th>在校人数</th><th>综合风险分</th><th>预警人数</th><th>高危人数</th><th>趋势</th><th>阈值(关注/预警/高危)</th>
                  </tr>
                </thead>
                <tbody>
                  {(Object.entries(gradeStats) as [GradeLevel, typeof gradeStats[keyof typeof gradeStats]][]).map(([grade, stats]) => {
                    const th = gradeThresholds[grade];
                    return (
                      <tr key={grade}>
                        <td><strong>{GRADE_LABELS[grade]}</strong></td>
                        <td>{stats.total}</td>
                        <td>
                          <span style={{ color: stats.riskScore >= (th.danger) ? 'var(--danger)' : stats.riskScore >= (th.warning) ? 'var(--warning)' : 'var(--text)' }}>
                            {stats.riskScore}
                          </span>
                        </td>
                        <td>{mockCrisisAlerts.filter(a => a.grade === grade && (a.riskLevel === 'warning')).length}</td>
                        <td style={{ color: 'var(--danger)' }}>{mockCrisisAlerts.filter(a => a.grade === grade && a.riskLevel === 'danger').length}</td>
                        <td><span className={`badge ${stats.trend.includes('显著') ? 'badge-danger' : stats.trend.includes('上升') ? 'badge-warning' : 'badge-success'}`}>{stats.trend}</span></td>
                        <td style={{ fontSize: 12 }}>{th.attention}/{th.warning}/{th.danger}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              <div className="section-title" style={{ marginTop: 24 }}>📈 分年级趋势对比</div>
              <div className="card" style={{ padding: 24 }}>
                {(['freshman', 'sophomore', 'junior', 'senior'] as GradeLevel[]).map(grade => {
                  const stats = gradeStats[grade];
                  const maxScore = 100;
                  const barWidth = (stats.riskScore / maxScore) * 100;
                  return (
                    <div key={grade} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                      <span style={{ width: 60, fontSize: 13, fontWeight: 600 }}>{GRADE_LABELS[grade]}</span>
                      <div style={{ flex: 1, height: 24, background: '#F1F3F5', borderRadius: 4, overflow: 'hidden' }}>
                        <div style={{
                          height: '100%', width: `${barWidth}%`,
                          background: barWidth > 70 ? 'var(--danger)' : barWidth > 45 ? 'var(--warning)' : 'var(--primary)',
                          borderRadius: 4, transition: 'width 1s ease',
                          display: 'flex', alignItems: 'center', paddingLeft: 8,
                        }}>
                          <span style={{ fontSize: 12, color: '#fff', fontWeight: 600 }}>{stats.riskScore}</span>
                        </div>
                      </div>
                      <span className={`badge ${stats.trend.includes('显著') ? 'badge-danger' : stats.trend.includes('上升') ? 'badge-warning' : 'badge-success'}`} style={{ width: 140, textAlign: 'center' }}>
                        {stats.trend}
                      </span>
                    </div>
                  );
                })}
              </div>

              <button className="btn btn-outline btn-block" style={{ marginTop: 16 }}
                onClick={() => setView('dashboard')}>
                ← 返回预警看板
              </button>
            </div>
          ) : (
            /* ---- 预警看板 ---- */
            <>
              {/* Stat Cards */}
              <div className="grid-4" style={{ marginBottom: 16 }}>
                <div className="card stat-card">
                  <div className="stat-value" style={{ color: 'var(--text)' }}>{filteredAlerts.length}</div>
                  <div className="stat-label">总预警</div>
                </div>
                <div className="card stat-card" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="stat-value" style={{ color: 'var(--danger)' }}>{dangerCount}</div>
                  <div className="stat-label">🔴 高危</div>
                </div>
                <div className="card stat-card" style={{ borderTop: '3px solid var(--warning)' }}>
                  <div className="stat-value" style={{ color: 'var(--warning)' }}>{warningCount}</div>
                  <div className="stat-label">🟠 预警</div>
                </div>
                <div className="card stat-card" style={{ borderTop: '3px solid #FF9800' }}>
                  <div className="stat-value">{attentionCount}</div>
                  <div className="stat-label">🟡 关注</div>
                </div>
              </div>

              {/* Grade Alert Summary */}
              <div className="grid-4" style={{ marginBottom: 16 }}>
                {(Object.entries(gradeStats) as [GradeLevel, typeof gradeStats[keyof typeof gradeStats]][]).map(([g, s]) => (
                  <div key={g} className={`card stat-card ${g === 'senior' ? 'card-danger' : g === 'junior' ? '' : ''}`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelectedGrade(g)}>
                    <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{GRADE_LABELS[g]}</div>
                    <div className="stat-value" style={{ fontSize: 22, color: g === 'senior' ? 'var(--danger)' : 'var(--text)' }}>
                      {s.riskScore}
                    </div>
                    <div className="stat-label">预警 {s.alertCount}人</div>
                    <div className="badge badge-warning" style={{ marginTop: 4 }}>{s.trend}</div>
                  </div>
                ))}
              </div>

              {/* Alert Table */}
              <div className="card">
                <div className="section-title">
                  {selectedGrade === 'all' ? '🚨 预警清单' : `🚨 ${GRADE_LABELS[selectedGrade]}预警清单`}
                  <span className="badge badge-danger" style={{ marginLeft: 8 }}>大四阈值下调10-15%</span>
                </div>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>匿名ID</th><th>年级</th><th>风险等级</th><th>触发来源</th><th>核心指标</th><th>时间</th><th>状态</th><th>操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAlerts.map(alert => (
                      <tr key={alert.id} style={{
                        background: alert.riskLevel === 'danger' ? '#FFF5F5' : alert.riskLevel === 'warning' ? '#FFF8E1' : 'transparent',
                      }}>
                        <td><code>{alert.anonymousId}</code></td>
                        <td><span className="badge badge-primary">{GRADE_LABELS[alert.grade]}</span></td>
                        <td>
                          <span className="risk-dot" style={{ backgroundColor: RISK_COLORS[alert.riskLevel] }}></span>
                          <strong style={{ color: RISK_COLORS[alert.riskLevel] }}>{RISK_LABELS[alert.riskLevel]}</strong>
                        </td>
                        <td>
                          <span className="badge badge-secondary">
                            {alert.triggerSource === 'assessment' ? '测评' : alert.triggerSource === 'ai_chat' ? 'AI对话' : '自报'}
                          </span>
                        </td>
                        <td style={{ fontSize: 12 }}>
                          {Object.entries(alert.indicators).map(([k, v]) => (
                            <span key={k} style={{ marginRight: 6, color: v > 80 ? 'var(--danger)' : 'var(--text-light)' }}>
                              {k}: {v}
                            </span>
                          ))}
                        </td>
                        <td style={{ fontSize: 12 }}>{alert.createdAt}</td>
                        <td>
                          <span className={`badge ${alert.status === 'resolved' ? 'badge-success' : alert.status === 'processing' ? 'badge-primary' : 'badge-warning'}`}>
                            {alert.status === 'resolved' ? '已处理' : alert.status === 'processing' ? '处理中' : '待处理'}
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-sm"
                            style={{
                              background: alert.riskLevel === 'danger' ? 'var(--danger)' : 'var(--primary)',
                              color: '#fff', fontSize: 12,
                            }}
                            onClick={() => handleIntervene()}>
                            {alert.status === 'pending' ? '发起干预' : '查看详情'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {filteredAlerts.length === 0 && (
                  <div className="empty-state">
                    <div className="icon">✅</div>
                    <p>该年级暂无预警</p>
                  </div>
                )}
              </div>

              {/* Notification Rules */}
              <div className="card" style={{ marginTop: 16 }}>
                <div className="section-title">⚙️ 分年级预警阈值配置</div>
                <table className="data-table">
                  <thead>
                    <tr><th>年级</th><th>关注阈值</th><th>预警阈值</th><th>高危阈值</th><th>特色说明</th></tr>
                  </thead>
                  <tbody>
                    {(Object.entries(gradeThresholds) as [GradeLevel, { attention: number; warning: number; danger: number }][]).map(([grade, th]) => (
                      <tr key={grade}>
                        <td><strong>{GRADE_LABELS[grade]}</strong></td>
                        <td>≥{th.attention}</td>
                        <td>≥{th.warning}</td>
                        <td>≥{th.danger}</td>
                        <td style={{ fontSize: 12 }}>
                          {grade === 'senior' ? '就业季阈值降低10-15%，提升敏感度' :
                            grade === 'junior' ? '考研压力权重提升至30%' :
                              grade === 'freshman' ? '适应困难权重提升至35%' : '标准配置'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
