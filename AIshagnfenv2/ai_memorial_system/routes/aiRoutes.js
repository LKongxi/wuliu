const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// 模拟AI助手配置数据
const mockAIConfigs = [
  {
    id: 1,
    userId: 1,
    memorialId: 1,
    personality: '慈父形象，温和善良，关心子女',
    voiceType: '男声，温和',
    isActive: true
  },
  {
    id: 2,
    userId: 1,
    memorialId: 2,
    personality: '慈母形象，贤良淑德，关爱家人',
    voiceType: '女声，温柔',
    isActive: true
  }
];

// 模拟灵堂数据（用于验证灵堂存在性）
const mockMemorials = [
  { id: 1, userId: 1, name: '张公讳德' },
  { id: 2, userId: 1, name: '李母讳秀兰' }
];

// 配置AI助手
router.post('/config', auth, async (req, res) => {
  try {
    const { memorialId, personality, voiceType } = req.body;
    
    // 检查灵堂是否存在且属于当前用户
    const memorial = mockMemorials.find(m => m.id === parseInt(memorialId));
    if (!memorial) {
      return res.status(404).json({ message: '灵堂不存在' });
    }
    
    if (memorial.userId !== req.user.id) {
      return res.status(403).json({ message: '无权访问此灵堂' });
    }
    
    // 检查是否已存在配置
    let config = mockAIConfigs.find(c => c.memorialId === parseInt(memorialId));
    
    if (config) {
      // 更新配置
      config.personality = personality;
      config.voiceType = voiceType;
    } else {
      // 创建新配置
      config = {
        id: mockAIConfigs.length + 1,
        userId: req.user.id,
        memorialId: parseInt(memorialId),
        personality,
        voiceType,
        isActive: true,
      };
      mockAIConfigs.push(config);
    }
    
    res.status(200).json({ message: '配置AI助手成功', config });
  } catch (error) {
    res.status(500).json({ message: '配置AI助手失败', error: error.message });
  }
});

// 获取AI助手配置
router.get('/config/:memorialId', auth, async (req, res) => {
  try {
    const { memorialId } = req.params;
    
    // 检查灵堂是否存在且属于当前用户
    const memorial = mockMemorials.find(m => m.id === parseInt(memorialId));
    if (!memorial) {
      return res.status(404).json({ message: '灵堂不存在' });
    }
    
    if (memorial.userId !== req.user.id) {
      return res.status(403).json({ message: '无权访问此灵堂' });
    }
    
    const config = mockAIConfigs.find(c => c.memorialId === parseInt(memorialId));
    
    if (!config) {
      return res.status(404).json({ message: 'AI助手配置不存在' });
    }
    
    res.status(200).json({ config });
  } catch (error) {
    res.status(500).json({ message: '获取AI助手配置失败', error: error.message });
  }
});

// 激活/停用AI助手
router.put('/config/:memorialId/active', auth, async (req, res) => {
  try {
    const { memorialId } = req.params;
    const { isActive } = req.body;
    
    // 检查灵堂是否存在且属于当前用户
    const memorial = mockMemorials.find(m => m.id === parseInt(memorialId));
    if (!memorial) {
      return res.status(404).json({ message: '灵堂不存在' });
    }
    
    if (memorial.userId !== req.user.id) {
      return res.status(403).json({ message: '无权访问此灵堂' });
    }
    
    const config = mockAIConfigs.find(c => c.memorialId === parseInt(memorialId));
    
    if (!config) {
      return res.status(404).json({ message: 'AI助手配置不存在' });
    }
    
    config.isActive = isActive;
    
    res.status(200).json({ message: '更新AI助手状态成功', config });
  } catch (error) {
    res.status(500).json({ message: '更新AI助手状态失败', error: error.message });
  }
});

// 与AI助手对话（模拟）
router.post('/chat', auth, async (req, res) => {
  try {
    const { memorialId, message } = req.body;
    
    // 检查灵堂是否存在且属于当前用户
    const memorial = mockMemorials.find(m => m.id === parseInt(memorialId));
    if (!memorial) {
      return res.status(404).json({ message: '灵堂不存在' });
    }
    
    if (memorial.userId !== req.user.id) {
      return res.status(403).json({ message: '无权访问此灵堂' });
    }
    
    // 检查AI助手是否已配置并激活
    const config = mockAIConfigs.find(c => c.memorialId === parseInt(memorialId));
    
    if (!config || !config.isActive) {
      return res.status(400).json({ message: 'AI助手未配置或未激活' });
    }
    
    // 模拟AI回复（实际项目中应集成真实的AI模型）
    const replies = [
      `孩子，看到你来看我，我很高兴。最近过得怎么样？`,
      `我很好，不用为我担心。你要照顾好自己，好好生活。`,
      `人生短暂，要珍惜当下，多关心家人，多做有意义的事情。`,
      `谢谢你还记得我，我会一直在你心里陪着你。`,
      `遇到困难不要怕，坚持下去，你一定能克服的。`,
    ];
    
    const randomReply = replies[Math.floor(Math.random() * replies.length)];
    
    res.status(200).json({ 
      message: '对话成功', 
      reply: randomReply,
      memorialName: memorial.name 
    });
  } catch (error) {
    res.status(500).json({ message: '对话失败', error: error.message });
  }
});

module.exports = router;