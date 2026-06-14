// ============================================================
// 心灵守护站 - 测评结果页（真实评分 + 分级反馈）
// ============================================================
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { mockAssessments, gradeThresholds } from '../data/mockData';
import { GRADE_LABELS, RISK_LABELS, RISK_COLORS } from '../types';
import type { AssessmentResult as ResultType } from '../types';

function AssessmentResult() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const location = useLocation();

  const assessment = mockAssessments.find(a => a.id === id);
  const grade = user?.grade || 'senior';
  const thresholds = gradeThresholds[grade];

  // 优先使用 navigate state 传来的结果，其次从 sessionStorage 恢复
  const result: ResultType | null = (location.state as any)?.result
    || (() => {
      try {
        const saved = sessionStorage.getItem('mg_last_result');
        return saved ? JSON.parse(saved) : null;
      } catch { return null; }
    })();

  if (!assessment) {
    return (
      <div className="empty-state" style={{ paddingTop: 80 }}>
        <div className="icon">📋</div>
        <p>测评不存在</p>
        <button className="btn btn-outline btn-sm" style={{ marginTop: 12 }} onClick={() => navigate('/student/assessment')}>返回测评列表</button>
      </div>
    );
  }

  if (!result) {
    return (
      <div style={{ padding: '40px 16px', textAlign: 'center' }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>📋</div>
        <p style={{ marginBottom: 16, color: 'var(--text-light)' }}>未找到测评结果，请先完成答题</p>
        <button className="btn btn-primary" onClick={() => navigate(`/student/assessment/${id}/take`)}>
          开始答题
        </button>
      </div>
    );
  }

  const { score, riskLevel, dimensions, completedAt, anonymousToken, answers } = result;

  return (
    <div className="fade-in">
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate('/student/assessment')}>←</button>
        <h1>测评报告</h1>
        <button className="btn btn-outline btn-sm" style={{ marginLeft: 'auto' }}
          onClick={() => navigate(`/student/assessment`)}>
          完成
        </button>
      </div>

      <div className="page">
        {/* Meta Info */}
        <div className="card">
          <div style={{ textAlign: 'center', marginBottom: 12 }}>
            <div style={{ fontWeight: 600, fontSize: 15 }}>{assessment.title}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
              完成时间：{new Date(completedAt).toLocaleString()} · 匿名ID：{anonymousToken}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
              已答 {Object.keys(answers || {}).length}/{assessment.questionCount} 题
            </div>
          </div>

          {/* Overall Score */}
          <div className={`card ${riskLevel === 'danger' ? 'card-danger' : riskLevel === 'warning' ? 'card-highlight' : ''}`}
            style={{ textAlign: 'center', padding: '20px 16px' }}>
            <div style={{ fontSize: 14, color: 'var(--text-light)', marginBottom: 8 }}>综合风险得分</div>
            <div style={{ fontSize: 56, fontWeight: 700, color: RISK_COLORS[riskLevel], lineHeight: 1 }}>
              {score}
            </div>
            <div style={{ fontSize: 16, marginTop: 4, fontWeight: 600 }}>
              <span className="risk-dot" style={{ backgroundColor: RISK_COLORS[riskLevel] }}></span>
              风险等级：<strong style={{ color: RISK_COLORS[riskLevel] }}>{RISK_LABELS[riskLevel]}</strong>
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6 }}>
              {GRADE_LABELS[grade]}阈值：关注≥{thresholds.attention} | 预警≥{thresholds.warning} | 高危≥{thresholds.danger}
            </div>
          </div>

          {/* Dimension Breakdown */}
          <div className="section-title" style={{ marginTop: 20 }}>📊 各维度得分</div>
          {Object.entries(dimensions).map(([dim, dimScore]) => (
            <div key={dim} style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
                <span style={{ fontSize: 14, fontWeight: 500 }}>{dim}</span>
                <span style={{
                  fontSize: 16, fontWeight: 700,
                  color: dimScore > 70 ? 'var(--danger)' : dimScore > 50 ? 'var(--warning)' : 'var(--success)',
                }}>
                  {dimScore}
                </span>
              </div>
              <div style={{ height: 8, background: '#F1F3F5', borderRadius: 4, overflow: 'hidden' }}>
                <div style={{
                  height: '100%',
                  width: `${Math.min(dimScore, 100)}%`,
                  background: dimScore > 70
                    ? 'linear-gradient(90deg, #FF9800, #F44336)'
                    : dimScore > 50
                      ? 'linear-gradient(90deg, #FFC107, #FF9800)'
                      : 'linear-gradient(90deg, #4CAF50, #8BC34A)',
                  borderRadius: 4,
                  transition: 'width 1.2s ease',
                }} />
              </div>
            </div>
          ))}

          {/* Personalized Recommendation */}
          <div className={`card ${riskLevel === 'danger' ? 'card-danger' : riskLevel === 'warning' ? 'card-highlight' : ''}`}
            style={{ marginTop: 20 }}>
            <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 10 }}>
              {riskLevel === 'danger' ? '🔴 高危关注建议'
                : riskLevel === 'warning' ? '🟠 预警关注建议'
                  : riskLevel === 'attention' ? '🟡 需要关注'
                    : '🟢 状态良好'}
            </div>

            <div style={{ fontSize: 13, color: 'var(--text-light)', lineHeight: 1.8 }}>
              {/* Dynamic advice based on highest dimension */}
              {(() => {
                const sorted = Object.entries(dimensions).sort(([, a], [, b]) => b - a);
                const highest = sorted[0];
                const lowest = sorted[sorted.length - 1];

                return (
                  <>
                    {riskLevel === 'danger' && (
                      <>
                        <p style={{ marginBottom: 8 }}>⚠️ 你的测评结果显示当前心理压力水平<strong style={{ color: 'var(--danger)' }}>较高</strong>，尤其在<strong>「{highest[0]}」</strong>维度得分突出（{highest[1]}分）。</p>
                        <p style={{ marginBottom: 8 }}>📌 <strong>建议行动：</strong></p>
                        <ul style={{ paddingLeft: 18, marginBottom: 8 }}>
                          <li>系统已为你<strong>开通绿色预约通道</strong>，请在24小时内预约心理咨询</li>
                          <li>尝试使用<strong>AI树洞</strong>倾诉，缓解即时情绪压力</li>
                          <li>心理中心将在<strong>24小时内主动联系</strong>你</li>
                          <li>如有自伤念头，请立即拨打24小时心理热线：<strong>010-82951332</strong></li>
                        </ul>
                      </>
                    )}
                    {riskLevel === 'warning' && (
                      <>
                        <p style={{ marginBottom: 8 }}>📌 你在<strong>「{highest[0]}」</strong>方面得分偏高（{highest[1]}分），建议重点关注。</p>
                        <ul style={{ paddingLeft: 18, marginBottom: 8 }}>
                          <li>建议预约一次<strong>心理咨询</strong>，深入探讨当前困扰</li>
                          <li>利用<strong>AI树洞</strong>进行日常情绪疏导</li>
                          <li>浏览{GRADE_LABELS[grade]}专属科普内容，学习应对技巧</li>
                        </ul>
                      </>
                    )}
                    {riskLevel === 'attention' && (
                      <>
                        <p style={{ marginBottom: 8 }}>整体状态尚可，但在<strong>「{highest[0]}」</strong>维度值得留意。</p>
                        <ul style={{ paddingLeft: 18, marginBottom: 8 }}>
                          <li>建议定期使用<strong>AI树洞</strong>保持情绪觉察</li>
                          <li>可以浏览相关科普内容，学习自我调适方法</li>
                          <li>如有需要，随时可以预约咨询</li>
                        </ul>
                      </>
                    )}
                    {riskLevel === 'normal' && (
                      <>
                        <p style={{ marginBottom: 8 }}>👍 你当前的心理状态<strong>总体良好</strong>！各维度得分较为均衡。</p>
                        <ul style={{ paddingLeft: 18, marginBottom: 8 }}>
                          <li>保持现在的<strong>自我照顾</strong>习惯</li>
                          <li>像<strong>体检</strong>一样定期关注心理健康</li>
                          <li>AI树洞随时为你敞开</li>
                        </ul>
                      </>
                    )}
                    {/* 年级专属建议 */}
                    <div style={{ marginTop: 10, padding: '10px 12px', background: '#F8F9FA', borderRadius: 8, fontSize: 12 }}>
                      💡 <strong>{GRADE_LABELS[grade]}专属提醒：</strong>
                      {grade === 'senior' && '就业季是压力高峰期，这份测评帮你看到了当前状态。每一次面试都是一次成长，每一个offer都是新的可能。'}
                      {grade === 'junior' && '考研或就业都是人生的重要选择，没有标准答案。给你的心态多留一些弹性空间。'}
                      {grade === 'sophomore' && '大二是扎根的一年，学业压力是成长的一部分。别忘了在忙碌中给自己留一些休息的时刻。'}
                      {grade === 'freshman' && '适应需要时间，你已经走在了解自己的路上。大学的每一步都算数，不必急于求成。'}
                    </div>
                  </>
                );
              })()}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid-2" style={{ marginTop: 20 }}>
            <button className="btn btn-primary" onClick={() => navigate('/student/chat')}>
              🤖 去AI树洞聊聊
            </button>
            {riskLevel !== 'normal' ? (
              <button className="btn btn-outline" onClick={() => navigate('/student/appointment')}>
                📅 预约咨询
              </button>
            ) : (
              <button className="btn btn-outline" onClick={() => navigate('/student/assessment')}>
                📋 再做一次
              </button>
            )}
          </div>

          <button className="btn btn-outline btn-block btn-sm" style={{ marginTop: 8 }}
            onClick={() => navigate('/student/knowledge')}>
            📚 浏览{GRADE_LABELS[grade]}专属科普
          </button>
        </div>
      </div>
    </div>
  );
}

export default AssessmentResult;
