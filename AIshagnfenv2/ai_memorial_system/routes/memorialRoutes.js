const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const multer = require('multer');
const path = require('path');

// 配置文件上传
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './uploads');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// 模拟灵堂数据
const mockMemorials = [
  {
    id: 1,
    userId: 1,
    name: '张公讳德',
    birthDate: '1945-05-15',
    deathDate: '2023-03-20',
    relationship: '父亲',
    backgroundImage: 'https://p26-doubao-search-sign.byteimg.com/labis/eb720d255a97590441e9810585422888~tplv-be4g95zd3a-image.jpeg',
    description: '慈父张公，一生勤劳善良，为人忠厚，养育子女成人，深受亲友爱戴。',
    photos: [
      {
        id: 1,
        memorialId: 1,
        photoPath: 'https://p26-doubao-search-sign.byteimg.com/labis/86739c6833dd710d4bc149de55a64d3b~tplv-be4g95zd3a-image.jpeg',
        description: '纪念照片1'
      },
      {
        id: 2,
        memorialId: 1,
        photoPath: 'https://p26-doubao-search-sign.byteimg.com/labis/image/be169fd44fc2817c50dc31bd95a22c6d~tplv-be4g95zd3a-image.jpeg',
        description: '纪念照片2'
      }
    ]
  },
  {
    id: 2,
    userId: 1,
    name: '李母讳秀兰',
    birthDate: '1950-08-10',
    deathDate: '2022-11-05',
    relationship: '母亲',
    backgroundImage: 'https://p26-doubao-search-sign.byteimg.com/labis/86739c6833dd710d4bc149de55a64d3b~tplv-be4g95zd3a-image.jpeg',
    description: '慈母李氏，贤良淑德，持家有道，教育子女有方，邻里称颂。',
    photos: [
      {
        id: 3,
        memorialId: 2,
        photoPath: 'https://p26-doubao-search-sign.byteimg.com/labis/image/be169fd44fc2817c50dc31bd95a22c6d~tplv-be4g95zd3a-image.jpeg',
        description: '纪念照片1'
      }
    ]
  }
];

// 创建灵堂
router.post('/', auth, async (req, res) => {
  try {
    const { name, birthDate, deathDate, relationship, backgroundImage, description } = req.body;
    
    const newMemorial = {
      id: mockMemorials.length + 1,
      userId: req.user.id,
      name,
      birthDate,
      deathDate,
      relationship,
      backgroundImage,
      description,
      photos: []
    };
    
    mockMemorials.push(newMemorial);
    
    res.status(201).json({ message: '创建灵堂成功', memorial: newMemorial });
  } catch (error) {
    res.status(500).json({ message: '创建灵堂失败', error: error.message });
  }
});

// 获取用户的灵堂列表
router.get('/', auth, async (req, res) => {
  try {
    const memorials = mockMemorials.filter(memorial => memorial.userId === req.user.id);
    res.status(200).json({ memorials });
  } catch (error) {
    res.status(500).json({ message: '获取灵堂列表失败', error: error.message });
  }
});

// 获取灵堂详情
router.get('/:id', auth, async (req, res) => {
  try {
    const memorial = mockMemorials.find(m => m.id === parseInt(req.params.id));
    
    if (!memorial) {
      return res.status(404).json({ message: '灵堂不存在' });
    }
    
    if (memorial.userId !== req.user.id) {
      return res.status(403).json({ message: '无权访问此灵堂' });
    }
    
    res.status(200).json({ memorial });
  } catch (error) {
    res.status(500).json({ message: '获取灵堂详情失败', error: error.message });
  }
});

// 更新灵堂信息
router.put('/:id', auth, async (req, res) => {
  try {
    const { name, birthDate, deathDate, relationship, backgroundImage, description } = req.body;
    const memorial = mockMemorials.find(m => m.id === parseInt(req.params.id));
    
    if (!memorial) {
      return res.status(404).json({ message: '灵堂不存在' });
    }
    
    if (memorial.userId !== req.user.id) {
      return res.status(403).json({ message: '无权修改此灵堂' });
    }
    
    // 更新灵堂信息
    if (name) memorial.name = name;
    if (birthDate) memorial.birthDate = birthDate;
    if (deathDate) memorial.deathDate = deathDate;
    if (relationship) memorial.relationship = relationship;
    if (backgroundImage) memorial.backgroundImage = backgroundImage;
    if (description) memorial.description = description;
    
    res.status(200).json({ message: '更新灵堂成功', memorial });
  } catch (error) {
    res.status(500).json({ message: '更新灵堂失败', error: error.message });
  }
});

// 删除灵堂
router.delete('/:id', auth, async (req, res) => {
  try {
    const memorialIndex = mockMemorials.findIndex(m => m.id === parseInt(req.params.id));
    
    if (memorialIndex === -1) {
      return res.status(404).json({ message: '灵堂不存在' });
    }
    
    if (mockMemorials[memorialIndex].userId !== req.user.id) {
      return res.status(403).json({ message: '无权删除此灵堂' });
    }
    
    mockMemorials.splice(memorialIndex, 1);
    
    res.status(200).json({ message: '删除灵堂成功' });
  } catch (error) {
    res.status(500).json({ message: '删除灵堂失败', error: error.message });
  }
});

// 上传纪念照片
router.post('/:id/photos', auth, upload.single('photo'), async (req, res) => {
  try {
    const memorial = mockMemorials.find(m => m.id === parseInt(req.params.id));
    
    if (!memorial) {
      return res.status(404).json({ message: '灵堂不存在' });
    }
    
    if (memorial.userId !== req.user.id) {
      return res.status(403).json({ message: '无权访问此灵堂' });
    }
    
    if (!req.file) {
      return res.status(400).json({ message: '请选择要上传的照片' });
    }
    
    const newPhoto = {
      id: memorial.photos.length + 1,
      memorialId: parseInt(req.params.id),
      photoPath: `/uploads/${req.file.filename}`,
      description: req.body.description,
    };
    
    memorial.photos.push(newPhoto);
    
    res.status(201).json({ message: '上传照片成功', photo: newPhoto });
  } catch (error) {
    res.status(500).json({ message: '上传照片失败', error: error.message });
  }
});

// 删除纪念照片
router.delete('/photos/:id', auth, async (req, res) => {
  try {
    let photoFound = false;
    let memorial;
    
    // 查找照片所属的灵堂
    for (const m of mockMemorials) {
      const photoIndex = m.photos.findIndex(p => p.id === parseInt(req.params.id));
      if (photoIndex !== -1) {
        photoFound = true;
        memorial = m;
        
        // 检查权限
        if (memorial.userId !== req.user.id) {
          return res.status(403).json({ message: '无权删除此照片' });
        }
        
        // 删除照片
        memorial.photos.splice(photoIndex, 1);
        break;
      }
    }
    
    if (!photoFound) {
      return res.status(404).json({ message: '照片不存在' });
    }
    
    res.status(200).json({ message: '删除照片成功' });
  } catch (error) {
    res.status(500).json({ message: '删除照片失败', error: error.message });
  }
});

module.exports = router;