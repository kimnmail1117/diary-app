// 일기 CRUD 라우터
//  Create : GET /diaries/new (폼)  →  POST   /diaries
//  Read   : GET /  (리스트)        ,  GET    /diaries/:id (상세)
//  Update : GET /diaries/:id/edit  →  PUT    /diaries/:id
//  Delete :                           DELETE /diaries/:id
const express = require('express');
const mongoose = require('mongoose');
const Diary = require('../models/Diary');

const router = express.Router();

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// [R] 일기 리스트 - 최신 날짜순
router.get('/', async (req, res, next) => {
  try {
    const diaries = await Diary.find().sort({ date: -1, createdAt: -1 });
    res.render('index', { diaries });
  } catch (err) { next(err); }
});

// [C] 쓰기 폼
router.get('/diaries/new', (req, res) => {
  res.render('form', { diary: null, action: '/diaries', method: 'POST' });
});

// [C] 쓰기 처리
router.post('/diaries', async (req, res, next) => {
  try {
    const { title, content, mood, date } = req.body;
    await Diary.create({ title, content, mood, date: date || Date.now() });
    res.redirect('/');
  } catch (err) { next(err); }
});

// [R] 상세 보기
router.get('/diaries/:id', async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return res.status(404).render('error', { message: '일기를 찾을 수 없습니다.' });
    const diary = await Diary.findById(req.params.id);
    if (!diary) return res.status(404).render('error', { message: '일기를 찾을 수 없습니다.' });
    res.render('detail', { diary });
  } catch (err) { next(err); }
});

// [U] 수정 폼
router.get('/diaries/:id/edit', async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return res.status(404).render('error', { message: '일기를 찾을 수 없습니다.' });
    const diary = await Diary.findById(req.params.id);
    if (!diary) return res.status(404).render('error', { message: '일기를 찾을 수 없습니다.' });
    res.render('form', { diary, action: `/diaries/${diary._id}?_method=PUT`, method: 'POST' });
  } catch (err) { next(err); }
});

// [U] 수정 처리
router.put('/diaries/:id', async (req, res, next) => {
  try {
    const { title, content, mood, date } = req.body;
    await Diary.findByIdAndUpdate(
      req.params.id,
      { title, content, mood, date },
      { runValidators: true }
    );
    res.redirect(`/diaries/${req.params.id}`);
  } catch (err) { next(err); }
});

// [D] 삭제 처리
router.delete('/diaries/:id', async (req, res, next) => {
  try {
    await Diary.findByIdAndDelete(req.params.id);
    res.redirect('/');
  } catch (err) { next(err); }
});

module.exports = router;
