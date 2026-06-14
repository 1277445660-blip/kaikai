// ============================================================
// 心灵守护站 - 测评答题页（逐题作答 + 进度追踪）
// ============================================================
import { useState, useMemo, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { mockAssessments, assessmentQuestions, gradeThresholds } from '../data/mockData';
import { GRADE_LABELS, RISK_LABELS } from '../types';
import type { AssessmentQuestion, AssessmentResult, RiskLevel } from '../types';

function AssessmentTake() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const assessment = mockAssessments.find(a => a.id === id);
  const questions = assessment ? (assessmentQuestions[assessment.type] || []) : [];
  const grade = user?.grade || 'senior';
  const thresholds = gradeThresholds[grade];

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  // 反向计分题（某些题分越高表示状态越好，需要反转）
  const reverseScored = useMemo(() => new Set(
    questions.filter(q =>
      q.text.includes('我能') || q.text.includes('我相信') ||
      q.text.includes('我知道') || q.text.includes('我觉得一切都很好') ||
      q.text.includes('我觉得心平气和') || q.text.includes('我容易入睡') ||
      q.text.includes('家人') && q.text.includes('支持') ||
      q.text.includes('有一起备考') || q.text.includes('知道该向谁') ||
      q.text.includes('能找到方法') || q.text.includes('能保持较好')
    ).map(q => q.id)
  ), [questions]);

  const answeredCount = Object.keys(answers).length;
  const totalCount = questions.length;
  const progress = totalCount > 0 ? Math.round((answeredCount / totalCount) * 100) : 0;
  const currentQuestion = questions[currentIndex];
  const isLast = currentIndex === totalCount - 1;
  const allAnswered = answeredCount === totalCount;

  const handleAnswer = useCallback((questionId: string, value: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  }, []);

  const goNext = () => {
    if (currentIndex < totalCount - 1) setCurrentIndex(currentIndex + 1);
  };

  const goPrev = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  const jumpTo = (index: number) => {
    setCurrentIndex(index);
  };

  const computeResult = useCallback((): AssessmentResult => {
    // 按维度聚合分数
    const dimScores: Record<string, { sum: number; count: number }> = {};
    for (const q of questions) {
      if (!dimScores[q.dimension]) dimScores[q.dimension] = { sum: 0, count: 0 };
      let rawScore = answers[q.id] || 1;
      // 反向计分
      if (reverseScored.has(q.id)) rawScore = 6 - rawScore;
      dimScores[q.dimension].sum += rawScore;
      dimScores[q.dimension].count++;
    }

    // 计算每个维度的百分制得分
    const dimensions: Record<string, number> = {};
    let totalWeighted = 0;
    let totalWeights = 0;
    for (const [dim, data] of Object.entries(dimScores)) {
      const maxScore = data.count * 5;
      const pct = Math.round((data.sum / maxScore) * 100);
      dimensions[dim] = pct;
      totalWeighted += pct * data.count; // 按题目数加权
      totalWeights += data.count;
    }

    const overallScore = totalWeights > 0 ? Math.round(totalWeighted / totalWeights) : 0;

    // 风险判定
    let risk: RiskLevel = 'normal';
    if (overallScore >= thresholds.danger) risk = 'danger';
    else if (overallScore >= thresholds.warning) risk = 'warning';
    else if (overallScore >= thresholds.attention) risk = 'attention';

    return {
      id: `r_${Date.now()}`,
      userId: user?.id || 'anonymous',
      assessmentType: assessment?.type || 'scl90',
      score: overallScore,
      riskLevel: risk,
      dimensions,
      completedAt: new Date().toISOString(),
      anonymousToken: `A${Math.floor(Math.random() * 9000) + 1000}`,
      answers,
    };
  }, [questions, answers, reverseScored, thresholds, user, assessment]);

  const handleSubmit = () => {
    if (!allAnswered) {
      const unconfirmed = confirm(`还有 ${totalCount - answeredCount} 题未作答，确定提交吗？未答题目将计为最低分。`);
      if (!unconfirmed) return;
    }
    setSubmitted(true);
    const result = computeResult();
    // 将结果暂存到 sessionStorage（实际项目用后端存储）
    sessionStorage.setItem('mg_last_result', JSON.stringify(result));
    // 标记为已完成，更新测评完成人数
    navigate(`/student/assessment/${id}/result`, { state: { result } });
  };

  if (questions.length === 0) {
    return (
      <div className="empty-state" style={{ paddingTop: 80 }}>
        <div className="icon">📋</div>
        <p>该测评暂未开放</p>
        <button className="btn btn-outline btn-sm" style={{ marginTop: 12 }} onClick={() => navigate('/student/assessment')}>返回测评列表</button>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      {/* Header */}
      <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', background: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
          <button className="back-btn" onClick={() => {
            if (answeredCount > 0) {
              if (confirm('退出将丢失当前作答进度，确定退出吗？')) navigate('/student/assessment');
            } else {
              navigate('/student/assessment');
            }
          }}>←</button>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: 15 }}>{assessment?.title}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              {GRADE_LABELS[grade]} · {totalCount}题 · 匿名作答
            </div>
          </div>
          <div style={{ fontSize: 13, color: 'var(--primary)', fontWeight: 600 }}>
            {answeredCount}/{totalCount}
          </div>
        </div>
        {/* Progress bar */}
        <div style={{ height: 4, background: '#F1F3F5', borderRadius: 2, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${progress}%`, background: 'var(--primary)', borderRadius: 2, transition: 'width 0.3s ease' }} />
        </div>
        {/* Question number dots */}
        <div style={{ display: 'flex', gap: 4, marginTop: 8, flexWrap: 'wrap' }}>
          {questions.map((q, i) => (
            <button key={q.id}
              onClick={() => jumpTo(i)}
              style={{
                width: 24, height: 24, borderRadius: '50%', border: 'none', cursor: 'pointer',
                fontSize: 10, fontWeight: 600,
                background: answers[q.id]
                  ? i === currentIndex ? 'var(--primary)' : 'var(--primary-light)'
                  : i === currentIndex ? 'var(--border)' : '#F1F3F5',
                color: answers[q.id] ? '#fff' : i === currentIndex ? 'var(--text)' : 'var(--text-muted)',
                transition: 'all 0.2s',
              }}
              title={`第${i + 1}题${answers[q.id] ? ' ✓已答' : ''}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Question Area */}
      <div style={{ flex: 1, overflow: 'auto', padding: '16px' }}>
        {currentQuestion && (
          <div className="fade-in" key={currentQuestion.id}>
            {/* Dimension tag */}
            <span className="badge badge-primary" style={{ marginBottom: 8 }}>
              {currentQuestion.dimension}
            </span>

            {/* Question text */}
            <div style={{ fontSize: 17, fontWeight: 500, marginBottom: 20, lineHeight: 1.5 }}>
              <span style={{ color: 'var(--primary)', fontWeight: 700, marginRight: 6 }}>
                {currentIndex + 1}.
              </span>
              {currentQuestion.text}
            </div>

            {/* Options */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {currentQuestion.options.map(opt => {
                const selected = answers[currentQuestion.id] === opt.value;
                return (
                  <button
                    key={opt.value}
                    onClick={() => handleAnswer(currentQuestion.id, opt.value)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 10,
                      padding: '12px 16px',
                      border: selected ? '2px solid var(--primary)' : '1.5px solid var(--border)',
                      borderRadius: 'var(--radius-sm)',
                      background: selected ? '#E8F5F3' : '#fff',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.15s ease',
                      fontSize: 14,
                    }}
                  >
                    <span style={{
                      width: 22, height: 22, borderRadius: '50%',
                      border: selected ? '2px solid var(--primary)' : '2px solid var(--border)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 12, flexShrink: 0,
                      background: selected ? 'var(--primary)' : 'transparent',
                      color: selected ? '#fff' : 'transparent',
                    }}>
                      {selected ? '✓' : ''}
                    </span>
                    <span style={{ color: selected ? 'var(--primary-dark)' : 'var(--text)' }}>
                      {opt.label}
                    </span>
                    {/* Score indicator for reference */}
                    <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--text-muted)' }}>
                      {opt.value}分
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Navigation Footer */}
      <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', background: '#fff', display: 'flex', gap: 8, alignItems: 'center' }}>
        <button className="btn btn-outline btn-sm" onClick={goPrev} disabled={currentIndex === 0}>
          ← 上一题
        </button>

        <div style={{ flex: 1, textAlign: 'center', fontSize: 13, color: 'var(--text-muted)' }}>
          {currentIndex + 1} / {totalCount}
        </div>

        {isLast ? (
          <button
            className="btn btn-primary btn-sm"
            onClick={handleSubmit}
            disabled={submitted}
            style={{ background: allAnswered ? 'var(--primary)' : 'var(--secondary)' }}
          >
            {submitted ? '提交中...' : allAnswered ? '✓ 提交答卷' : `提交（差${totalCount - answeredCount}题）`}
          </button>
        ) : (
          <button className="btn btn-primary btn-sm" onClick={goNext} disabled={!answers[currentQuestion?.id]}>
            {answers[currentQuestion?.id] ? '下一题 →' : '请先作答'}
          </button>
        )}
      </div>
    </div>
  );
}

export default AssessmentTake;
