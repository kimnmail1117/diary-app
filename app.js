// 앱 시작점
require('dotenv').config(); // 로컬에서는 .env 파일, Vercel에서는 환경변수 설정값 사용
const path = require('path');
const express = require('express');
const methodOverride = require('method-override');
const connectDB = require('./db');
const diaryRouter = require('./routes/diaries');

const app = express();

// 템플릿 엔진(EJS) 설정
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// 폼 데이터 읽기 + HTML 폼에서 PUT/DELETE 쓰기 (?_method=PUT)
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

// 모든 요청 전에 DB 연결 확인
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    next(err);
  }
});

// 라우터 연결
app.use('/', diaryRouter);

// 에러 처리
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('error', { message: '서버 오류가 발생했습니다.' });
});

// 로컬에서 직접 실행할 때만 서버를 띄움 (Vercel은 아래 export한 app을 사용)
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`http://localhost:${PORT} 에서 실행 중`));
}

module.exports = app;
