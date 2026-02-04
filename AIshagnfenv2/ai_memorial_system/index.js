const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// 加载环境变量
dotenv.config();

// 初始化Express应用
const app = express();

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('./uploads'));

// 路由
const userRoutes = require('./routes/userRoutes');
const memorialRoutes = require('./routes/memorialRoutes');
const familyRoutes = require('./routes/familyRoutes');
const mailboxRoutes = require('./routes/mailboxRoutes');
const aiRoutes = require('./routes/aiRoutes');

app.use('/api/users', userRoutes);
app.use('/api/memorials', memorialRoutes);
app.use('/api/family', familyRoutes);
app.use('/api/mailbox', mailboxRoutes);
app.use('/api/ai', aiRoutes);

// 启动服务器
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`服务器运行在端口 ${PORT}`);
});