const express = require("express");
const ordersController = require("../controllers/orders.controller");


router = express.Router();

router.get("/",ordersController.getOrders);

router.post("/",ordersController.addOrder);

router.get("/success",ordersController.getSuccess);

router.get("/cancel",ordersController.getFailure);

module.exports=router;