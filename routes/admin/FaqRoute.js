const express = require('express');
const router = express.Router();
let { createFaqController, viewFaqController, deleteFaqController, updateFaqController, multiDeleteController, singleFaqController, changeStatus } = require('../../controller/faqController');






router.post("/create", createFaqController);
router.get('/view', viewFaqController);
router.delete('/delete/:id', deleteFaqController);
router.put('/update/:id', updateFaqController);
router.post("/multi-delete", multiDeleteController);
router.get('/single-data/:id', singleFaqController);
router.post('/change-status', changeStatus)

module.exports = router;