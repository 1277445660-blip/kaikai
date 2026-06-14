// ============================================================
// 心灵守护站 - 注册页面
// ============================================================
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GRADE_LABELS } from '../types';
import type { GradeLevel, UserRole } from '../types';

function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    studentId: '', name: '', password: '', confirmPassword: '',
    grade: '' as GradeLevel | '', role: 'student' as UserRole,
  });
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) { setError('两次密码不一致'); return; }
    if (!form.grade) { setError('请选择年级'); return; }
    const ok = await register({
      studentId: form.studentId, name: form.name,
      password: form.password, grade: form.grade as GradeLevel, role: form.role,
    });
    if (ok) navigate('/student/home');
  };

  return (
    <div className="page fade-in">
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate('/login')}>←</button>
        <h1>注册账号</h1>
      </div>
      <form onSubmit={handleSubmit} style={{ marginTop: 16 }}>
        <div className="form-group">
          <label className="form-label">姓名</label>
          <input className="form-input" type="text" placeholder="请输入真实姓名" value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })} required />
        </div>
        <div className="form-group">
          <label className="form-label">学号</label>
          <input className="form-input" type="text" placeholder="请输入学号" value={form.studentId}
            onChange={e => setForm({ ...form, studentId: e.target.value })} required />
        </div>
        <div className="form-group">
          <label className="form-label">年级</label>
          <select className="form-select" value={form.grade}
            onChange={e => setForm({ ...form, grade: e.target.value as GradeLevel })} required>
            <option value="">请选择年级</option>
            {(Object.entries(GRADE_LABELS) as [GradeLevel, string][]).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">角色</label>
          <select className="form-select" value={form.role}
            onChange={e => setForm({ ...form, role: e.target.value as UserRole })}>
            <option value="student">学生</option>
            <option value="counselor">辅导员/教师</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">密码</label>
          <input className="form-input" type="password" placeholder="请设置密码" value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })} required />
        </div>
        <div className="form-group">
          <label className="form-label">确认密码</label>
          <input className="form-input" type="password" placeholder="请再次输入密码" value={form.confirmPassword}
            onChange={e => setForm({ ...form, confirmPassword: e.target.value })} required />
        </div>
        {error && <p style={{ color: 'var(--danger)', fontSize: 13, marginBottom: 12 }}>{error}</p>}
        <button type="submit" className="btn btn-primary btn-block btn-lg">注册</button>
      </form>
    </div>
  );
}

export default Register;
