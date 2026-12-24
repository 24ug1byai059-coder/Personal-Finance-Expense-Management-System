import { Router } from "express";
import { pool } from "../db.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth);

router.get("/", async (req, res, next) => {
  try {
    const month = /^\d{4}-\d{2}$/.test(req.query.month || "") ? req.query.month : new Date().toISOString().slice(0, 7);
    const { rows } = await pool.query(
      `SELECT b.id, b.month, b.limit_amount AS "limitAmount", c.id AS "categoryId", c.name AS category,
              COALESCE(SUM(t.amount) FILTER (WHERE t.type = 'expense'), 0) AS spent
       FROM budgets b JOIN categories c ON c.id = b.category_id
       LEFT JOIN transactions t ON t.user_id = b.user_id AND t.category_id = b.category_id
         AND to_char(t.transaction_date, 'YYYY-MM') = b.month
       WHERE b.user_id = $1 AND b.month = $2
       GROUP BY b.id, c.id, c.name ORDER BY c.name`,
      [req.user.id, month]
    );
    res.json(rows);
  } catch (error) { next(error); }
});

router.post("/", async (req, res, next) => {
  try {
    const { categoryId, month, limitAmount } = req.body;
    const amount = Number(limitAmount);
    if (!categoryId || !/^\d{4}-\d{2}$/.test(month || "") || !Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({ message: "Provide a category, valid month and positive budget amount." });
    }
    const category = await pool.query("SELECT id FROM categories WHERE id=$1 AND user_id=$2 AND type='expense'", [categoryId, req.user.id]);
    if (!category.rowCount) return res.status(400).json({ message: "Choose one of your expense categories." });
    const result = await pool.query(
      `INSERT INTO budgets (user_id, category_id, month, limit_amount) VALUES ($1,$2,$3,$4)
       ON CONFLICT (user_id, category_id, month) DO UPDATE SET limit_amount=EXCLUDED.limit_amount
       RETURNING id`,
      [req.user.id, categoryId, month, amount]
    );
    res.status(201).json({ id: result.rows[0].id, message: "Budget saved." });
  } catch (error) { next(error); }
});

export default router;
