const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// 模拟时光信箱数据
const mockMails = [
  {
    id: 1,
    userId: 1,
    memorialId: 1,
    title: '给爸爸的生日祝福',
    content: '爸爸，今天是您的生日，虽然您已经不在我们身边，但我们永远怀念您。希望您在天堂一切安好...',
    sendDate: '2023-05-15',
    status: 'sent'
  },
  {
    id: 2,
    userId: 1,
    memorialId: 2,
    title: '母亲节的思念',
    content: '妈妈，今天是母亲节，我想您了。您做的红烧肉，您织的毛衣，您的笑容，我都记得...',
    sendDate: '2023-05-14',
    status: 'sent'
  },
  {
    id: 3,
    userId: 1,
    memorialId: 1,
    title: '清明节的思念',
    content: '爸爸，今天是清明节，我们来看您了。您在那边还好吗？我们都很想您...',
    sendDate: '2023-04-05',
    status: 'read'
  },
  {
    id: 4,
    userId: 1,
    memorialId: null,
    title: '新年祝福',
    content: '爸爸妈妈，新年快乐！这是我们第一个没有你们的新年，家里很冷清...',
    sendDate: '2023-01-22',
    status: 'read'
  }
];

// 发送邮件
router.post('/', auth, async (req, res) => {
  try {
    const { memorialId, title, content, sendDate } = req.body;
    
    const newMail = {
      id: mockMails.length + 1,
      userId: req.user.id,
      memorialId,
      title,
      content,
      sendDate: sendDate || new Date().toISOString().split('T')[0],
      status: 'sent',
    };
    
    mockMails.push(newMail);
    
    res.status(201).json({ message: '发送邮件成功', mail: newMail });
  } catch (error) {
    res.status(500).json({ message: '发送邮件失败', error: error.message });
  }
});

// 获取邮件列表
router.get('/', auth, async (req, res) => {
  try {
    const { memorialId, status } = req.query;
    let filteredMails = mockMails.filter(mail => mail.userId === req.user.id);
    
    if (memorialId) {
      filteredMails = filteredMails.filter(mail => mail.memorialId === parseInt(memorialId));
    }
    
    if (status) {
      filteredMails = filteredMails.filter(mail => mail.status === status);
    }
    
    res.status(200).json({ mails: filteredMails });
  } catch (error) {
    res.status(500).json({ message: '获取邮件列表失败', error: error.message });
  }
});

// 获取邮件详情
router.get('/:id', auth, async (req, res) => {
  try {
    const mail = mockMails.find(m => m.id === parseInt(req.params.id));
    
    if (!mail) {
      return res.status(404).json({ message: '邮件不存在' });
    }
    
    if (mail.userId !== req.user.id) {
      return res.status(403).json({ message: '无权访问此邮件' });
    }
    
    // 标记为已读
    if (mail.status === 'sent') {
      mail.status = 'read';
    }
    
    res.status(200).json({ mail });
  } catch (error) {
    res.status(500).json({ message: '获取邮件详情失败', error: error.message });
  }
});

// 更新邮件
router.put('/:id', auth, async (req, res) => {
  try {
    const { title, content, sendDate, status } = req.body;
    const mail = mockMails.find(m => m.id === parseInt(req.params.id));
    
    if (!mail) {
      return res.status(404).json({ message: '邮件不存在' });
    }
    
    if (mail.userId !== req.user.id) {
      return res.status(403).json({ message: '无权修改此邮件' });
    }
    
    // 更新邮件信息
    if (title) mail.title = title;
    if (content) mail.content = content;
    if (sendDate) mail.sendDate = sendDate;
    if (status) mail.status = status;
    
    res.status(200).json({ message: '更新邮件成功', mail });
  } catch (error) {
    res.status(500).json({ message: '更新邮件失败', error: error.message });
  }
});

// 删除邮件
router.delete('/:id', auth, async (req, res) => {
  try {
    const mailIndex = mockMails.findIndex(m => m.id === parseInt(req.params.id));
    
    if (mailIndex === -1) {
      return res.status(404).json({ message: '邮件不存在' });
    }
    
    if (mockMails[mailIndex].userId !== req.user.id) {
      return res.status(403).json({ message: '无权删除此邮件' });
    }
    
    mockMails.splice(mailIndex, 1);
    
    res.status(200).json({ message: '删除邮件成功' });
  } catch (error) {
    res.status(500).json({ message: '删除邮件失败', error: error.message });
  }
});

module.exports = router;