const express = require('express');
const {
  getBranches,
  createBranch,
  getSubjects,
  createSubject,
  getExamScores,
  createExamScore,
  deleteExamScore,
  getAttendance,
  createAttendance,
  getNotices,
  createNotice,
  seedDemoData,
} = require('../controllers/academicController');

const router = express.Router();

router.post('/seed-demo', seedDemoData);
router.get('/attendance', getAttendance);
router.post('/attendance', createAttendance);
router.get('/notices', getNotices);
router.post('/notices', createNotice);
router.get('/branches', getBranches);
router.post('/branches', createBranch);

router.get('/subjects', getSubjects);
router.post('/subjects', createSubject);

router.get('/scores', getExamScores);
router.post('/scores', createExamScore);
router.delete('/scores/:id', deleteExamScore);

module.exports = router;
