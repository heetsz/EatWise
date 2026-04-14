const express = require('express');
const router = express.Router();
const multer = require('multer');
const { analyzeFoodImage } = require('../utils/gemini');

const upload = multer(); // Memory storage

router.post('/analyze', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No image uploaded' });
    
    // Check if key is present
    if (process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
       return res.json({
          mock: true,
          food_name: "Gourmet Avocado Bagel",
          calories: 420,
          protein_g: 12,
          carbs_g: 58,
          fat_g: 18,
          portion_size: "1 bagel"
       });
    }

    const data = await analyzeFoodImage(req.file.buffer, req.file.mimetype);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'AI Analysis Failed' });
  }
});

module.exports = router;
