const path = require('path');
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const publicPath = path.join(__dirname, '..');
const dbPath = path.join(__dirname, 'shoptrendly.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Failed to open database:', err);
    process.exit(1);
  }
});

function serializeQuery(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      db.all(sql, params, (err, rows) => {
        if (err) return reject(err);
        resolve(rows);
      });
    });
  });
}

function runQuery(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) return reject(err);
      resolve(this);
    });
  });
}

async function initializeDatabase() {
  await runQuery(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    price TEXT,
    oldPrice TEXT,
    link TEXT,
    shareLink TEXT,
    category TEXT,
    style TEXT,
    isHidden INTEGER DEFAULT 0,
    image TEXT,
    gallery TEXT,
    isOffer INTEGER DEFAULT 0,
    isTrending INTEGER DEFAULT 0,
    clicks INTEGER DEFAULT 0
  )`);

  await runQuery(`CREATE TABLE IF NOT EXISTS settings (
    id INTEGER PRIMARY KEY CHECK(id = 1),
    currency TEXT,
    announcement TEXT,
    announcementColor TEXT
  )`);

  await runQuery(`INSERT OR IGNORE INTO settings (id, currency, announcement, announcementColor)
    VALUES (1, '$', 'Limited time — curated picks on sale!', '#fdfd96')`);
}

app.get('/api/products', async (req, res) => {
  try {
    const rows = await serializeQuery('SELECT * FROM products ORDER BY id DESC');
    const products = rows.map((row) => ({
      ...row,
      isHidden: Boolean(row.isHidden),
      isOffer: Boolean(row.isOffer),
      isTrending: Boolean(row.isTrending),
      gallery: row.gallery ? JSON.parse(row.gallery) : []
    }));
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const product = req.body;
    const gallery = JSON.stringify(product.gallery || []);
    const result = await runQuery(`INSERT INTO products (name, price, oldPrice, link, shareLink, category, style, isHidden, image, gallery, isOffer, isTrending, clicks)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      product.name,
      product.price,
      product.oldPrice,
      product.link,
      product.shareLink || '',
      product.category,
      product.style,
      product.isHidden ? 1 : 0,
      product.image,
      gallery,
      product.isOffer ? 1 : 0,
      product.isTrending ? 1 : 0,
      product.clicks || 0
    ]);
    const created = await serializeQuery('SELECT * FROM products WHERE id = ?', [result.lastID]);
    res.json({ ...created[0], gallery: JSON.parse(created[0].gallery || '[]') });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/products/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const product = req.body;
    const gallery = JSON.stringify(product.gallery || []);
    await runQuery(`UPDATE products SET
      name = ?, price = ?, oldPrice = ?, link = ?, shareLink = ?, category = ?, style = ?, isHidden = ?, image = ?, gallery = ?, isOffer = ?, isTrending = ?, clicks = ?
      WHERE id = ?
    `, [
      product.name,
      product.price,
      product.oldPrice,
      product.link,
      product.shareLink || '',
      product.category,
      product.style,
      product.isHidden ? 1 : 0,
      product.image,
      gallery,
      product.isOffer ? 1 : 0,
      product.isTrending ? 1 : 0,
      product.clicks || 0,
      id
    ]);
    const updated = await serializeQuery('SELECT * FROM products WHERE id = ?', [id]);
    if (!updated.length) return res.status(404).json({ error: 'Product not found' });
    const row = updated[0];
    res.json({
      ...row,
      isHidden: Boolean(row.isHidden),
      isOffer: Boolean(row.isOffer),
      isTrending: Boolean(row.isTrending),
      gallery: row.gallery ? JSON.parse(row.gallery) : []
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    await runQuery('DELETE FROM products WHERE id = ?', [id]);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/products/:id/click', async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    await runQuery('UPDATE products SET clicks = clicks + 1 WHERE id = ?', [id]);
    const updated = await serializeQuery('SELECT clicks FROM products WHERE id = ?', [id]);
    res.json({ clicks: updated[0] ? updated[0].clicks : 0 });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/settings', async (req, res) => {
  try {
    const rows = await serializeQuery('SELECT currency, announcement, announcementColor FROM settings WHERE id = 1');
    res.json(rows[0] || { currency: '$', announcement: 'Limited time — curated picks on sale!', announcementColor: '#fdfd96' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/settings', async (req, res) => {
  try {
    const settings = req.body;
    await runQuery(`UPDATE settings SET currency = ?, announcement = ?, announcementColor = ? WHERE id = 1`, [
      settings.currency || '$',
      settings.announcement || '',
      settings.announcementColor || '#fdfd96'
    ]);
    const rows = await serializeQuery('SELECT currency, announcement, announcementColor FROM settings WHERE id = 1');
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.use(express.static(publicPath));

const PORT = process.env.PORT || 3000;
initializeDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`Shop Trendly backend running on http://localhost:${PORT}`);
  });
}).catch((err) => {
  console.error('Database initialization failed:', err);
  process.exit(1);
});
