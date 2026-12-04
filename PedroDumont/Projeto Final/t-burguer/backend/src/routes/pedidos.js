const express = require("express");
const Pedido = require("../models/Pedido");

const router = express.Router();

router.get("/", async (req, res) => {
  const pedidos = await Pedido.find().sort({ createdAt: -1 }).lean();
  res.json(pedidos);
});

router.post("/", async (req, res) => {
  const pedido = await Pedido.create(req.body);
  res.status(201).json(pedido);
});

module.exports = router;
