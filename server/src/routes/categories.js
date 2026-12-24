import { Router } from "express";
import { pool } from "../db.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth);

router.get("/", async (req, res, next) => {
  try {
    const { rows } = await pool.query("SELECT id, name, type FROM categories WHERE user_id=$1 ORDER BY type, name", [req.user.id]);
    res.json(rows);
  } catch (error) { next(error); }
});

export default router;
