// MongoDB 연결 담당
// - 접속 주소는 소스코드에 쓰지 않고 환경변수(MONGODB_URI)에서 읽는다.
// - Vercel(서버리스)은 요청마다 함수가 다시 실행될 수 있으므로
//   한 번 만든 연결을 재사용(캐시)해서 연결이 계속 늘어나는 것을 막는다.
const mongoose = require('mongoose');

let cached = global._mongoose;
if (!cached) cached = global._mongoose = { conn: null, promise: null };

async function connectDB() {
  if (cached.conn) return cached.conn;

  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('환경변수 MONGODB_URI 가 설정되지 않았습니다.');

  if (!cached.promise) {
    cached.promise = mongoose.connect(uri).then((m) => m);
  }
  try {
    cached.conn = await cached.promise;
  } catch (err) {
    cached.promise = null; // 실패하면 다음 요청에서 다시 시도
    throw err;
  }
  return cached.conn;
}

module.exports = connectDB;
