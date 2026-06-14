// ============================================================
// 心灵守护站 - AI 情绪疏导聊天机器人（分年级对话策略）
// ============================================================
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GRADE_LABELS } from '../types';
import type { ChatMessage, GradeLevel } from '../types';

// 分年级欢迎语与对话策略
const gradeWelcome: Record<GradeLevel, { welcome: string; topics: string[] }> = {
  freshman: {
    welcome: '你好！我是你的 AI 心理伙伴小守护 🌱\n\n作为大一新生，我知道你可能正在适应新的环境、认识新的朋友，或者有些想家。不管你想聊什么，我都在这里听着。',
    topics: ['想家了怎么办', '如何融入新环境', '社交有点紧张', '专业选择困惑', '睡眠不太好'],
  },
  sophomore: {
    welcome: '嘿，又见面了！🌿\n\n大二是专业课程变得更有挑战性的一年。无论是学业压力、人际关系还是恋爱中的困惑，都可以和我聊聊。',
    topics: ['学业压力有点大', '跟室友/同学有矛盾', '恋爱中的烦恼', '时间总是不够用', '对未来有点迷茫'],
  },
  junior: {
    welcome: '你来了 🌳\n\n大三是个重要的十字路口——考研还是就业？我知道这段时间你可能有很多思考和纠结。来，坐下聊聊吧。',
    topics: ['考研压力好大', '不知道要不要考研', '对未来很迷茫', '感觉自己不够好', '晚上睡不好'],
  },
  senior: {
    welcome: '很高兴见到你 🎓\n\n大四了，求职、论文、毕业……是不是感觉压力像潮水一样涌来？我在这里陪你，无论是面试焦虑还是对未来的不确定，都可以和我分享。',
    topics: ['面试好紧张', '投了好多简历没回音', 'offer 选择好纠结', '考研失败了怎么办', '害怕毕业后的生活'],
  },
};

// 分年级模拟 AI 回复库
const gradeResponses: Record<GradeLevel, Record<string, string[]>> = {
  freshman: {
    '想家': [
      '想家是很自然的感受。刚到一个新环境，每个人都会有这样的时刻。可以试着给家里打个电话，或者在校园里建立新的"家"的感觉——加入一个社团、交几个好朋友，慢慢地你会发现这里也有属于你的温暖。',
      '适应新环境需要时间，想家说明你是个重感情的人。要不要试试把宿舍布置得更有"家"的感觉？',
    ],
    '社交': [
      '社交焦虑很常见，尤其是刚进入大学的时候。可以从小范围的社交开始，比如先和室友、同桌熟悉起来。记住，很多人其实也和你一样紧张，只是没有表现出来。',
      '与人交往是可以通过练习提高的技能。试着参加一些兴趣社团，在有共同话题的环境中，交流会更自然。',
    ],
    '适应': [
      '大学生活和高中确实很不一样——更多的自由也意味着更多的自我管理。给自己一些时间慢慢适应，不用要求自己立刻就能应付一切。',
      '适应的过程就像学游泳，一开始可能会呛水，但慢慢地你会找到自己的节奏。如果有具体的困难，学校心理中心也随时欢迎你。',
    ],
    'default': [
      '我理解你的感受。作为大一新生，面对全新的环境感到困惑是正常的。可以和我多说说具体情况吗？',
      '你的感受很重要。适应期的每一个小困扰都值得被认真对待。愿意和我聊聊细节吗？',
    ],
  },
  sophomore: {
    '学业': ['学业压力是可以通过时间管理和分解任务来缓解的。要不要试试番茄工作法？', '大二的课程确实更有挑战性，但你已经适应了一年，相信你也可以应对这一年的挑战。'],
    '人际': ['人际关系需要用心经营，但也别给自己太大压力。真诚和倾听是最好的沟通技巧。', '和室友/同学有矛盾时，试着站在对方角度想想，也许能找到更好的解决方案。'],
    '恋爱': ['恋爱中的起伏很正常，重要的是保持沟通和理解。', '感情问题没有标准答案，但可以问问自己：这段关系让我成为更好的人了吗？'],
    'default': ['大二是承上启下的一年，有什么想聊的吗？', '学业和生活的平衡不容易，我在这里听着。'],
  },
  junior: {
    '考研': ['考研是一场持久战，心态和毅力同样重要。你已经坚持到现在了，真的很棒！', '如果感到压力大，可以试试把大目标分解成小任务，每天完成一点点。'],
    '迷茫': ['对未来感到迷茫是很正常的，这说明你在认真思考自己的人生。', '可以试着列出你感兴趣的方向，然后逐一了解，慢慢找到适合自己的路。'],
    'default': ['大三是个重要的十字路口，有什么想和我分享的吗？', '考研还是就业的纠结我理解，慢慢聊。'],
  },
  senior: {
    '面试': [
      '面试紧张是非常普遍的反应——它其实说明你很重视这个机会。试着在面试前做几次深呼吸，同时把面试当成双向选择的机会：不仅是他们在考察你，你也在考察他们是否适合你。',
      '每次面试都是一次练习的机会。即使结果不理想，你也在积累经验。可以试着在心里把"必须成功"改成"积累经验"，压力会小很多。',
    ],
    '简历': [
      '投简历石沉大海确实很打击人。这不代表你不够好——就业市场有太多因素是我们无法控制的。要不要检查一下简历的针对性？针对不同的岗位做不同的调整可能更有效。',
      '求职是一个概率游戏，投出 30 份简历没有回音，也许只需要调整一下策略而不是否定自己。你愿意的话可以分享下你投的方向，我帮你梳理一下。',
    ],
    'offer': [
      '面临选择时的纠结是很正常的。你可以试着把每个选项的优缺点写下来，然后问问自己：哪个选择会让你更接近自己想要的生活？记住，大多数选择都不是不可逆转的。',
      '选择困难其实是件好事——说明你有选择的机会。试着关注哪个选择让你"心动"而不仅仅是"应该"，你的直觉往往知道答案。',
    ],
    '未来': [
      '对未来的不确定感确实是毕业季最难受的部分之一。试着把注意力从"未来会怎样"收回到"今天我能做什么"——专注于当下能控制的事情，会帮你获得更多的掌控感。',
      '毕业是人生的一个重要转折，感到不安非常正常。但请相信，很多人在经历了这个阶段后都找到了自己的路，你也一定可以。',
    ],
    'default': [
      '谢谢你愿意和我分享。就业季的压力我完全能理解，每个人在这个阶段都会经历起伏。你现在的感受是什么呢？',
      '我在这里听着。不管多小的烦恼，说出来都会好受一些。今天有什么特别让你感到压力的事情吗？',
    ],
  },
};

function getAIResponse(grade: GradeLevel, input: string): { text: string; risk: boolean } {
  const lower = input.toLowerCase();
  const responses = gradeResponses[grade] || gradeResponses.senior;

  // 安全检查
  const dangerWords = ['自杀', '想死', '不想活', '自残', '结束生命', '伤害自己'];
  if (dangerWords.some(w => lower.includes(w))) {
    return {
      text: '我听到了你的痛苦，这很重要。我想让你知道，你并不孤单——有很多人愿意帮助你。\n\n🆘 **请立即联系以下资源：**\n• 24 小时心理热线：010-82951332\n• 学校心理中心：025-58709900\n• 本地危机干预：400-161-9995\n\n你的感受是重要的，请给自己一个被帮助的机会。',
      risk: true,
    };
  }

  // 匹配年级针对性回复
  for (const [keyword, replies] of Object.entries(responses)) {
    if (keyword === 'default') continue;
    if (lower.includes(keyword)) {
      return { text: replies[Math.floor(Math.random() * replies.length)], risk: false };
    }
  }

  const defaults = responses['default'] || ['我理解你的感受。愿意和我多聊聊吗？'];
  return { text: defaults[Math.floor(Math.random() * defaults.length)], risk: false };
}

function AIChat() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const chatEnd = useRef<HTMLDivElement>(null);

  const grade = user?.grade || 'senior';
  const welcome = gradeWelcome[grade];

  useEffect(() => {
    setMessages([{
      id: 'welcome', role: 'assistant',
      content: welcome.welcome,
      timestamp: new Date().toISOString(),
    }]);
  }, []);

  useEffect(() => {
    chatEnd.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg: ChatMessage = {
      id: Date.now().toString(), role: 'user',
      content: input, timestamp: new Date().toISOString(),
    };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // 模拟 AI 思考延迟
    setTimeout(() => {
      const { text, risk } = getAIResponse(grade, input);
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(), role: 'assistant',
        content: text, timestamp: new Date().toISOString(), riskFlag: risk,
      };
      setMessages(prev => [...prev, aiMsg]);
    }, 800);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate('/student/home')}>←</button>
        <div style={{ flex: 1 }}>
          <h1>🤖 AI 树洞</h1>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            {GRADE_LABELS[grade]}定制对话 · 匿名安全
          </span>
        </div>
      </div>

      <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {/* Chat Messages */}
        <div className="chat-container" style={{ flex: 1, padding: '12px 16px' }}>
          {messages.map(msg => (
            <div key={msg.id} className={`chat-message ${msg.role}`}>
              <div className={`chat-bubble ${msg.role}`}>
                <div style={{ whiteSpace: 'pre-wrap' }}>{msg.content}</div>
                {msg.riskFlag && (
                  <div style={{ marginTop: 8, padding: 8, background: 'rgba(224,85,85,0.1)', borderRadius: 8, fontSize: 12, color: 'var(--danger)' }}>
                    ⚠️ 系统已标记此对话需关注，心理中心将在 24 小时内联系你
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={chatEnd} />
        </div>

        {/* Quick Topic Chips */}
        {messages.length <= 2 && (
          <div style={{ padding: '0 16px 8px', display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {welcome.topics.map(topic => (
              <button key={topic} className="filter-chip"
                onClick={() => { setInput(topic); }}>
                {topic}
              </button>
            ))}
          </div>
        )}

        {/* Input Bar */}
        <div className="chat-input-bar">
          <input type="text" placeholder="说说你的心里话..."
            value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()} />
          <button onClick={sendMessage}>➤</button>
        </div>
      </div>
    </div>
  );
}

export default AIChat;
