// ============================================================
// 心灵守护站 - 登录页面
// ============================================================
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { UserRole } from '../types';

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const ok = await login(studentId, password);
      if (ok) {
        const saved = localStorage.getItem('mg_user');
        const user = saved ? JSON.parse(saved) : null;
        if (user) {
          navigateByRole(user.role, navigate);
        }
      } else {
        setError('学号或密码错误，请重试');
      }
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = async (id: string) => {
    setLoading(true);
    const ok = await login(id, '123456');
    if (ok) {
      const saved = localStorage.getItem('mg_user');
      const user = saved ? JSON.parse(saved) : null;
      if (user) navigateByRole(user.role, navigate);
    }
    setLoading(false);
  };

  return (
    <div className="page fade-in">
      <div style={{ textAlign: 'center', padding: '40px 0 24px' }}>
        <div style={{ fontSize: 48, marginBottom: 8 }}>🛡️</div>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: 'var(--primary-dark)' }}>心灵守护站</h1>
        <p style={{ color: 'var(--text-light)', fontSize: 14, marginTop: 4 }}>校园心理支持与危机干预服务系统</p>
      </div>

      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label className="form-label">学号</label>
          <input className="form-input" type="text" placeholder="请输入学号" value={studentId} onChange={e => setStudentId(e.target.value)} required />
        </div>
        <div className="form-group">
          <label className="form-label">密码</label>
          <input className="form-input" type="password" placeholder="请输入密码" value={password} onChange={e => setPassword(e.target.value)} required />
        </div>
        {error && <p style={{ color: 'var(--danger)', fontSize: 13, marginBottom: 12 }}>{error}</p>}
        <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={loading}>
          {loading ? '登录中...' : '登录'}
        </button>
      </form>

      <div style={{ textAlign: 'center', marginTop: 16 }}>
        <button className="btn btn-outline btn-sm" onClick={() => navigate('/register')}>还没有账号？立即注册</button>
      </div>

      <div style={{ marginTop: 32 }}>
        <p style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', marginBottom: 8 }}>👇 快速体验（点击直接登录）</p>
        <div className="grid-2">
          {[
            { id: '2024001', grade: '大一', role: '新生' },
            { id: '2023001', grade: '大二', role: '学生' },
            { id: '2022001', grade: '大三', role: '学生' },
            { id: '2021001', grade: '大四', role: '毕业生' },
            { id: 'T001', grade: '大一二', role: '辅导员' },
            { id: 'A001', grade: '全部', role: '管理员' },
          ].map(item => (
            <button key={item.id} className="card" style={{ cursor: 'pointer', textAlign: 'center' }}
              onClick={() => quickLogin(item.id)}>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{item.role}</div>
              <div style={{ color: 'var(--text-light)', fontSize: 12 }}>{item.grade} · {item.id}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function navigateByRole(role: UserRole, navigate: (path: string) => void) {
  switch (role) {
    case 'admin': navigate('/admin/dashboard'); break;
    case 'counselor': navigate('/teacher/overview'); break;
    default: navigate('/student/home'); break;
  }
}

export default Login;
