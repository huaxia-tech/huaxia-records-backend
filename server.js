import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// 内存数据库（你之后可以换成 MongoDB / PostgreSQL）
const records = [];

// 接收访问记录
app.post('/api/records/create', (req, res) => {
  const record = {
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    ip: req.body.ip || '',
    country: req.body.country || '',
    region: req.body.region || '',
    city: req.body.city || '',
    url: req.body.url || '/',
    referrer: req.body.referrer || '未知',
    pageTitle: req.body.pageTitle || '',
    geoEnriched: true
  };

  records.push(record);
  console.log('📥 收到访问记录:', record);

  res.json({ success: true });
});

// 返回简化记录
app.get('/api/records/simple', (req, res) => {
  res.json({
    success: true,
    total: records.length,
    enrichedCount: records.filter(r => r.geoEnriched).length,
    records
  });
});

// 健康检查
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Custom Visit Tracker API',
    endpoints: ['/api/records/create', '/api/records/simple']
  });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 访问记录后端已启动，端口 ${PORT}`);
});
