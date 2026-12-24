import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pool } from "../db.js";

const router = Router();
function makeToken(user) {
  return jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "7d" });
}

router.post("/register", async (req, res, next) => {
  const client = await pool.connect();
  try {
    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    if (!name || !/^\\S+@\\S+\\.\\S+$/.test(email) || password.length < 8) {
      return res.status(400).json({ message: "Enter a name, valid email and password of at least 8 characters." });
    }
    const passwordHash = await bcrypt.hash(password, 12);
    await client.query("BEGIN");
    const result = await client.query(
      "INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email",
      [name, email, passwordHash]
    );
    const user = result.rows[0];
    await client.query(
      `INSERT INTO categories (user_id, name, type) VALUES
       ($1, 'Salary', 'income'), ($1, 'Other income', 'income'),
       ($1, 'Food', 'expense'), ($1, 'Transport', 'expense'),
       ($1, 'Bills', 'expense'), ($1, 'Shopping', 'expense'),
       ($1, 'Health', 'expense'), ($1, 'Education', 'expense'),
       ($1, 'Entertainment', 'expense'), ($1, 'Other expense', 'expense')`,
      [user.id]
    );
    await client.query("COMMIT");
    res.status(201).json({ token: makeToken(user), user });
  } catch (error) {
    await client.query("ROLLBACK");
    if (error.code === "23505") return res.status(409).json({ message: "An account with this email already exists." });
    next(error);
  } finally { client.release(); }
});

router.post("/login", async (req, res, next) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    const result = await pool.query("SELECT id, name, email, password_hash FROM users WHERE email = $1", [email]);
    const user = result.rows[0];
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ message: "Incorrect email or password." });
    }
    res.json({ token: makeToken(user), user: { id: user.id, name: user.name, email: user.email } });
  } catch (error) { next(error); }
});
export default router;
