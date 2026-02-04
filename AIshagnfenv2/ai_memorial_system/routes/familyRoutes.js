const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// 模拟家族成员数据
const mockFamilyMembers = [
  {
    id: 1,
    userId: 1,
    name: '张公讳德',
    birthDate: '1945-05-15',
    deathDate: '2023-03-20',
    relationship: '父亲',
    fatherId: 3,
    motherId: 4,
    description: '慈父张公，一生勤劳善良，为人忠厚，养育子女成人，深受亲友爱戴。'
  },
  {
    id: 2,
    userId: 1,
    name: '李母讳秀兰',
    birthDate: '1950-08-10',
    deathDate: '2022-11-05',
    relationship: '母亲',
    fatherId: null,
    motherId: null,
    description: '慈母李氏，贤良淑德，持家有道，教育子女有方，邻里称颂。'
  },
  {
    id: 3,
    userId: 1,
    name: '张公讳建国',
    birthDate: '1920-03-25',
    deathDate: '1998-12-10',
    relationship: '祖父',
    fatherId: null,
    motherId: null,
    description: '祖父张公，投身革命，为国家独立和民族解放事业贡献力量。'
  },
  {
    id: 4,
    userId: 1,
    name: '王母讳桂英',
    birthDate: '1922-06-18',
    deathDate: '2005-09-03',
    relationship: '祖母',
    fatherId: null,
    motherId: null,
    description: '祖母王母，贤妻良母，相夫教子，持家有道。'
  }
];

// 添加家族成员
router.post('/', auth, async (req, res) => {
  try {
    const { name, birthDate, deathDate, relationship, fatherId, motherId, description } = req.body;
    
    const newMember = {
      id: mockFamilyMembers.length + 1,
      userId: req.user.id,
      name,
      birthDate,
      deathDate,
      relationship,
      fatherId,
      motherId,
      description,
    };
    
    mockFamilyMembers.push(newMember);
    
    res.status(201).json({ message: '添加家族成员成功', member: newMember });
  } catch (error) {
    res.status(500).json({ message: '添加家族成员失败', error: error.message });
  }
});

// 获取家族成员列表
router.get('/', auth, async (req, res) => {
  try {
    const members = mockFamilyMembers.filter(member => member.userId === req.user.id);
    res.status(200).json({ members });
  } catch (error) {
    res.status(500).json({ message: '获取家族成员列表失败', error: error.message });
  }
});

// 获取家族成员详情
router.get('/:id', auth, async (req, res) => {
  try {
    const member = mockFamilyMembers.find(m => m.id === parseInt(req.params.id));
    
    if (!member) {
      return res.status(404).json({ message: '家族成员不存在' });
    }
    
    if (member.userId !== req.user.id) {
      return res.status(403).json({ message: '无权访问此家族成员' });
    }
    
    // 查找父亲和母亲信息
    let father = null;
    let mother = null;
    if (member.fatherId) {
      father = mockFamilyMembers.find(m => m.id === member.fatherId);
    }
    if (member.motherId) {
      mother = mockFamilyMembers.find(m => m.id === member.motherId);
    }
    
    res.status(200).json({ member: { ...member, Father: father, Mother: mother } });
  } catch (error) {
    res.status(500).json({ message: '获取家族成员详情失败', error: error.message });
  }
});

// 更新家族成员信息
router.put('/:id', auth, async (req, res) => {
  try {
    const { name, birthDate, deathDate, relationship, fatherId, motherId, description } = req.body;
    const member = mockFamilyMembers.find(m => m.id === parseInt(req.params.id));
    
    if (!member) {
      return res.status(404).json({ message: '家族成员不存在' });
    }
    
    if (member.userId !== req.user.id) {
      return res.status(403).json({ message: '无权修改此家族成员' });
    }
    
    // 更新家族成员信息
    if (name) member.name = name;
    if (birthDate) member.birthDate = birthDate;
    if (deathDate) member.deathDate = deathDate;
    if (relationship) member.relationship = relationship;
    if (fatherId !== undefined) member.fatherId = fatherId;
    if (motherId !== undefined) member.motherId = motherId;
    if (description) member.description = description;
    
    res.status(200).json({ message: '更新家族成员成功', member });
  } catch (error) {
    res.status(500).json({ message: '更新家族成员失败', error: error.message });
  }
});

// 删除家族成员
router.delete('/:id', auth, async (req, res) => {
  try {
    const memberIndex = mockFamilyMembers.findIndex(m => m.id === parseInt(req.params.id));
    
    if (memberIndex === -1) {
      return res.status(404).json({ message: '家族成员不存在' });
    }
    
    if (mockFamilyMembers[memberIndex].userId !== req.user.id) {
      return res.status(403).json({ message: '无权删除此家族成员' });
    }
    
    mockFamilyMembers.splice(memberIndex, 1);
    
    res.status(200).json({ message: '删除家族成员成功' });
  } catch (error) {
    res.status(500).json({ message: '删除家族成员失败', error: error.message });
  }
});

// 获取家族树数据
router.get('/tree/data', auth, async (req, res) => {
  try {
    const members = mockFamilyMembers.filter(member => member.userId === req.user.id);
    
    // 构建家族树结构
    const treeData = {
      nodes: members.map(member => ({
        id: member.id,
        name: member.name,
        birthDate: member.birthDate,
        deathDate: member.deathDate,
        relationship: member.relationship,
      })),
      links: members
        .filter(member => member.fatherId || member.motherId)
        .flatMap(member => {
          const links = [];
          if (member.fatherId) {
            links.push({ source: member.fatherId, target: member.id, type: 'father' });
          }
          if (member.motherId) {
            links.push({ source: member.motherId, target: member.id, type: 'mother' });
          }
          return links;
        }),
    };
    
    res.status(200).json({ treeData });
  } catch (error) {
    res.status(500).json({ message: '获取家族树数据失败', error: error.message });
  }
});

module.exports = router;