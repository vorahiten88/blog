var express = require('express');
var router = express.Router();
const blog = require("../controller/blog")

const mw = require("../middleware/auth")

/* GET users listing. */
router.get('/', mw.authCheck,blog.pageview) 
router.post('/createdata',mw.authCheck,blog.createdata)
router.delete('/:deleteid',mw.authCheck,blog.deletedata)
router.patch('/:updateid',mw.authCheck,blog.updatedata)

 


module.exports = router;