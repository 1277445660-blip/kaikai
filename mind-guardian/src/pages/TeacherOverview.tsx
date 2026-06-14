// ============================================================
// 心灵守护站 - 辅导员/教师端（分年级学生心理概览 + 预警通知）
// ============================================================
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GRADE_LABELS, RISK_LABELS, RISK_COLORS } from '../types';
import type { GradeLevel } from '../types';
import { mockCrisisAlerts, gradeStats, gradeThresholds } from '../data/mockData';

function TeacherOverview() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const assignedGrades = user?.assignedGrades || ['junior', 'senior'];
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel>(assignedGrades[0]);

  const alertsForGrade = mockCrisisAlerts.filter(a => a.grade === selectedGrade);
  const stats = gradeStats[selectedGrade];
  const thresholds = gradeThresholds[selectedGrade];

  const dangerAlerts = alertsForGrade.filter(a => a.riskLevel === 'danger');
  const warningAlerts = alertsForGrade.filter(a => a.riskLevel === 'warning');

  const handleRespond = (alertId: string) => {
    alert('已接取预警任务！\n请按分年级干预流程执行：\n1. 24小时内联系学生\n2. 填写初步评估\n3. 制定干预方案\n4. 定期跟踪回访');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Top Bar */}
      <div style={{ padding: '12px 16px', background: 'var(--primary)', color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontWeight: 600, fontSize: 16 }}>心灵守护站 · 辅导员工作台</div>
          <div style={{ fontSize: 11, opacity: 0.8 }}>{user?.name} · 负责年级：{assignedGrades.map(g => GRADE_LABELS[g]).join('、')}</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-sm" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}
            onClick={() => navigate('/login')}>切换角色</button>
          <button className="btn btn-sm" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}
            onClick={logout}>退出</button>
        </div>
      </div>

      <div style={{ flex: 1, background: '#f5f7fa' }}>
        <div className="page" style={{ maxWidth: 1200, margin: '0 auto' }}>
          {/* Grade Tabs */}
          <div className="tabs">
            {assignedGrades.map(grade => (
              <button key={grade} className={`tab ${selectedGrade === grade ? 'active' : ''}`}
                onClick={() => setSelectedGrade(grade)}>
                {GRADE_LABELS[grade]}概况
              </button>
            ))}
          </div>

          {/* Stats Overview */}
          <div className="grid-4" style={{ marginBottom: 16 }}>
            <div className="card stat-card">
              <div className="stat-value">{stats.total}</div>
              <div className="stat-label">年级总人数</div>
            </div>
            <div className="card stat-card" style={{ borderTop: '3px solid var(--primary)' }}>
              <div className="stat-value">{stats.riskScore}</div>
              <div className="stat-label">综合风险分</div>
            </div>
            <div className="card stat-card" style={{ borderTop: '3px solid var(--warning)' }}>
              <div className="stat-value" style={{ color: 'var(--warning)' }}>{stats.alertCount}</div>
              <div className="stat-label">预警人数</div>
            </div>
            <div className="card stat-card">
              <div className="stat-value" style={{ fontSize: 14 }}>{stats.trend}</div>
              <div className="stat-label">趋势</div>
            </div>
          </div>

          {/* Threshold Reference */}
          <div className="card card-highlight" style={{ marginBottom: 16, padding: 12 }}>
            <div style={{ fontSize: 13 }}>
              📌 <strong>{GRADE_LABELS[selectedGrade]}预警阈值参考：</strong>
              关注 ≥{thresholds.attention} | 预警 ≥{thresholds.warning} | 高危 ≥{thresholds.danger}
              {selectedGrade === 'senior' && <span style={{ color: 'var(--danger)' }}> （就业季已调低敏感度阈值）</span>}
            </div>
          </div>

          {/* Danger Alerts */}
          {dangerAlerts.length > 0 && (
            <div className="card card-danger" style={{ marginBottom: 16 }}>
              <div className="section-title" style={{ color: 'var(--danger)' }}>🔴 高危预警 — 需要立即处理</div>
              {dangerAlerts.map(alert => (
                <div key={alert.id} style={{ padding: '12px 0', borderBottom: '1px solid rgba(224,85,85,0.2)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <code>{alert.anonymousId}</code>
                      <span className="badge badge-danger" style={{ marginLeft: 8 }}>高危</span>
                      <span className="badge badge-secondary" style={{ marginLeft: 4 }}>
                        {alert.triggerSource === 'assessment' ? '测评触发' : alert.triggerSource === 'ai_chat' ? 'AI对话触发' : '自报'}
                      </span>
                    </div>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{alert.createdAt}</span>
                  </div>
                  <div style={{ fontSize: 12, marginTop: 4, color: 'var(--text-light)' }}>
                    {Object.entries(alert.indicators).map(([k, v]) => (
                      <span key={k} style={{ marginRight: 8, color: v > 80 ? 'var(--danger)' : 'inherit' }}>
                        {k}: <strong>{v}</strong>
                      </span>
                    ))}
                  </div>
                  <button className="btn btn-danger btn-sm" style={{ marginTop: 6 }}
                    onClick={() => handleRespond(alert.id)}>
                    立即处理
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Warning Alerts */}
          {warningAlerts.length > 0 && (
            <div className="card" style={{ marginBottom: 16, border: '1px solid var(--warning)' }}>
              <div className="section-title">🟠 待处理预警</div>
              {warningAlerts.map(alert => (
                <div key={alert.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <code>{alert.anonymousId}</code>
                      <span className="badge badge-warning" style={{ marginLeft: 8 }}>预警</span>
                    </div>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{alert.createdAt}</span>
                  </div>
                  <div style={{ fontSize: 12, marginTop: 4, color: 'var(--text-light)' }}>
                    {Object.entries(alert.indicators).map(([k, v]) => (
                      <span key={k} style={{ marginRight: 8 }}>{k}: <strong>{v}</strong></span>
                    ))}
                  </div>
                  <button className="btn btn-primary btn-sm" style={{ marginTop: 6 }}
                    onClick={() => handleRespond(alert.id)}>
                    接取处理
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Attention Alerts */}
          <div className="card">
            <div className="section-title">🟡 关注列表</div>
            <table className="data-table">
              <thead>
                <tr><th>匿名ID</th><th>风险等级</th><th>触发来源</th><th>核心指标</th><th>时间</th><th>操作</th></tr>
              </thead>
              <tbody>
                {alertsForGrade.filter(a => a.riskLevel === 'attention').map(alert => (
                  <tr key={alert.id}>
                    <td><code>{alert.anonymousId}</code></td>
                    <td>
                      <span className="risk-dot" style={{ backgroundColor: RISK_COLORS[alert.riskLevel] }}></span>
                      {RISK_LABELS[alert.riskLevel]}
                    </td>
                    <td>{alert.triggerSource === 'assessment' ? '测评' : 'AI对话'}</td>
                    <td style={{ fontSize: 12 }}>
                      {Object.entries(alert.indicators).map(([k, v]) => (
                        <span key={k} style={{ marginRight: 6 }}>{k}: {v}</span>
                      ))}
                    </td>
                    <td style={{ fontSize: 12 }}>{alert.createdAt}</td>
                    <td>
                      <button className="btn btn-outline btn-sm" onClick={() => handleRespond(alert.id)}>发送关怀</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {alertsForGrade.filter(a => a.riskLevel === 'attention').length === 0 && (
              <div style={{ textAlign: 'center', padding: 20, color: 'var(--text-muted)', fontSize: 14 }}>
                暂无关注项
              </div>
            )}
          </div>

          {/* Intervention Guide */}
          <div className="card card-highlight" style={{ marginTop: 16 }}>
            <div className="section-title">📋 {GRADE_LABELS[selectedGrade]}危机干预流程参考</div>
            <div style={{ fontSize: 13, color: 'var(--text-light)', lineHeight: 1.8 }}>
              {selectedGrade === 'freshman' && (
                <>① 辅导员 + 学班（学长班主任）24h内联系评估<br/>
                  ② 重点评估：适应困难、社交状况、是否有自伤念头<br/>
                  ③ 安排新生适应团体辅导或个体咨询<br/>
                  ④ 联动室友与学班提供朋辈支持<br/>
                  ⑤ 2周/4周/8周跟踪回访</>
              )}
              {selectedGrade === 'senior' && (
                <>① 辅导员 + 就业指导中心联合评估<br/>
                  ② 重点评估：就业进展、论文压力、经济压力、家庭期望<br/>
                  ③ 安排就业心理专询（绿色通道）<br/>
                  ④ 就业指导中心介入提供求职支持<br/>
                  ⑤ 导师介入（论文压力叠加时）<br/>
                  ⑥ 2周/4周/8周跟踪回访</>
              )}
              {(selectedGrade === 'sophomore' || selectedGrade === 'junior') && (
                <>① 辅导员联系学生评估心理状态<br/>
                  ② {selectedGrade === 'junior' ? '重点评估考研压力与职业迷茫度' : '重点评估学业压力与人际关系'}<br/>
                  ③ 安排相应主题的个体咨询或团体辅导<br/>
                  ④ 定期跟踪，2周/4周/8周回访</>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TeacherOverview;
