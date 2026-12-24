import { Router } from "express";
import { pool } from "../db.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth);

router.get("/", async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT t.id, t.type, t.amount, t.description, t.transaction_date AS date,
              t.payment_method AS "paymentMethod", c.name AS category
       FROM transactions t JOIN categories c ON c.id = t.category_id
       WHERE t.user_id = $1 ORDER BY t.transaction_date DESC, t.created_at DESC LIMIT 500`,
      [req.user.id]
    );
    res.json(rows);
  } catch (error) { next(error); }
});

router.post("/", async (req, res, next) => {
  try {
    const { type, amount, description = "", date, categoryId, paymentMethod = "Other" } = req.body;
    const numericAmount = Number(amount);
    if (!["income", "expense"].includes(type) || !Number.isFinite(numericAmount) || numericAmount <= 0 ||
        !date || !categoryId) {
      return res.status(400).json({ message: "Provide a valid type, positive amount, date and category." });
    }
    const category = await pool.query("SELECT id FROM categories WHERE id = $1 AND user_id = $2 AND type = $3", [categoryId, req.user.id, type]);
    if (!category.rowCount) return res.status(400).json({ message: "Choose a category belonging to your account and transaction type." });
    const result = await pool.query(
      "INSERT INTO transactions (user_id, category_id, type, amount, description, transaction_date, payment_method) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id",
      [req.user.id, categoryId, type, numericAmount, String(description).slice(0, 250), date, String(paymentMethod).slice(0, 50)]
    );
    res.status(201).json({ id: result.rows[0].id, message: "Transaction added." });
  } catch (error) { next(error); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const result = await pool.query("DELETE FROM transactions WHERE id = $1 AND user_id = $2", [req.params.id, req.user.id]);
    if (!result.rowCount) return res.status(404).json({ message: "Transaction not found." });
    res.json({ message: "Transaction deleted." });
  } catch (error) { next(error); }
});

export default router;
