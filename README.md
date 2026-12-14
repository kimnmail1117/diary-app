# 📔 나의 일기장 (Express + MongoDB + Vercel)

일기 **리스트 / 쓰기 / 수정 / 삭제**(CRUD)를 지원하는 웹 일기장입니다.

## 기술 스택
- Framework: Express (Node.js), 템플릿 엔진 EJS
- DB: MongoDB Atlas (Mongoose ODM)
- Deploy: Vercel / Repository: GitHub

## 폴더 구조
```
diary-app/
├── app.js            # 앱 시작점: 미들웨어, 라우터, 에러 처리, app export
├── db.js             # MongoDB 연결 (환경변수 MONGODB_URI 사용, 연결 캐시)
├── models/Diary.js   # 일기 스키마 (title, content, mood, date)
├── routes/diaries.js # CRUD 라우트
├── views/            # EJS 화면 (index, form, detail, error, partials)
├── vercel.json       # Vercel 배포 설정
├── .env.example      # 환경변수 예시 (실제 .env 는 Git에 올리지 않음)
└── .gitignore        # node_modules, .env 제외
```

## CRUD 라우트
| 기능 | Method | URL |
|---|---|---|
| 목록(Read) | GET | `/` |
| 쓰기 폼 | GET | `/diaries/new` |
| 쓰기(Create) | POST | `/diaries` |
| 상세(Read) | GET | `/diaries/:id` |
| 수정 폼 | GET | `/diaries/:id/edit` |
| 수정(Update) | PUT | `/diaries/:id` |
| 삭제(Delete) | DELETE | `/diaries/:id` |

## 로컬 실행
```bash
npm install
cp .env.example .env   # .env 에 MONGODB_URI 입력
npm start              # http://localhost:3000
```

## 보안
DB 접속 주소는 소스코드에 넣지 않고 `.env`(로컬) / Vercel 환경변수(배포)로만 관리합니다.
