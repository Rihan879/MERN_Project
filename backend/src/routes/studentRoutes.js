const express = require('express');
const {
  getStudents,
  getStudentStats,
  exportStudentsCsv,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} = require('../controllers/studentController');

const router = express.Router();

router.get('/stats', getStudentStats);
router.get('/export/csv', exportStudentsCsv);
router.get('/', getStudents);
router.get('/:id', getStudentById);
router.post('/', createStudent);
router.put('/:id', updateStudent);
router.delete('/:id', deleteStudent);

module.exports = router;
