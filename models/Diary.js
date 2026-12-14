// 일기 데이터 구조(스키마) 정의 → MongoDB의 diaries 컬렉션에 저장됨
const mongoose = require('mongoose');

const diarySchema = new mongoose.Schema(
  {
    title:   { type: String, required: true, trim: true },
    content: { type: String, required: true },
    mood:    { type: String, default: '🙂' },
    date:    { type: Date, default: Date.now }
  },
  { timestamps: true } // createdAt, updatedAt 자동 기록
);

module.exports = mongoose.models.Diary || mongoose.model('Diary', diarySchema);
