const express = require('express')
const router = express.Router()
const {reviewOrder} = require('../controllers/orders/reviewController')

router.post('./order',reviewOrder)

module.exports = router