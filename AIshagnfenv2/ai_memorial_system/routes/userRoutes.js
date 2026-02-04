const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const jwt = require('jsonwebtoken');

// 模拟用户数据
const mockUsers = [
  {
    id: 1,
    username: 'testuser',
    password: '123456',
    name: '测试用户',
    email: 'test@example.com',
    phone: '13800138000'
  }
];

// 注册
router.post('/register', async (req, res) => {
  try {
    const { username, password, name, email, phone } = req.body;
    
    // 检查用户名是否已存在
    const existingUser = mockUsers.find(user => user.username === username);
    if (existingUser) {
      return res.status(400).json({ message: '用户名已存在' });
    }
    
    // 检查邮箱是否已存在
    const existingEmail = mockUsers.find(user => user.email === email);
    if (existingEmail) {
      return res.status(400).json({ message: '邮箱已被注册' });
    }
    
    // 创建新用户
    const newUser = {
      id: mockUsers.length + 1,
      username,
      password,
      name,
      email,
      phone
    };
    mockUsers.push(newUser);
    
    // 生成JWT令牌
    const token = jwt.sign({ id: newUser.id, username: newUser.username, name: newUser.name, email: newUser.email }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN,
    });
    
    res.status(201).json({ message: '注册成功', user: { id: newUser.id, username: newUser.username, name: newUser.name, email: newUser.email, phone: newUser.phone }, token });
  } catch (error) {
    res.status(500).json({ message: '注册失败', error: error.message });
  }
});

// 登录
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // 查找用户
    const user = mockUsers.find(user => user.username === username);
    if (!user) {
      return res.status(401).json({ message: '用户名或密码错误' });
    }
    
    // 验证密码
    if (user.password !== password) {
      return res.status(401).json({ message: '用户名或密码错误' });
    }
    
    // 生成JWT令牌
    const token = jwt.sign({ id: user.id, username: user.username, name: user.name, email: user.email }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN,
    });
    
    res.status(200).json({ message: '登录成功', user: { id: user.id, username: user.username, name: user.name, email: user.email, phone: user.phone }, token });
  } catch (error) {
    res.status(500).json({ message: '登录失败', error: error.message });
  }
});

// 获取用户信息
router.get('/profile', auth, async (req, res) => {
  try {
    res.status(200).json({ user: req.user });
  } catch (error) {
    res.status(500).json({ message: '获取用户信息失败', error: error.message });
  }
});

// 更新用户信息
router.put('/profile', auth, async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    
    // 模拟更新用户信息
    const updatedUser = {
      ...req.user,
      name: name || req.user.name,
      email: email || req.user.email,
      phone: phone || req.user.phone
    };
    
    res.status(200).json({ message: '更新成功', user: updatedUser });
  } catch (error) {
    res.status(500).json({ message: '更新失败', error: error.message });
  }
});

module.exports = router;