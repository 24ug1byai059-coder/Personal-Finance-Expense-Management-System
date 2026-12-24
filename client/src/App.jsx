import { useEffect, useMemo, useState } from "react";
import { Wallet, TrendingUp, TrendingDown, PiggyBank, Plus, Trash2, LogOut, Download, Printer, LayoutDashboard, ReceiptText, Target, Menu, X } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import api from "./api.js";

const money = (value) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(Number(value || 0));
const today = () => new Date().toISOString().slice(0, 10);
const monthNow = () => today().slice(0, 7);

export default function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("pfems_user") || "null"));
  const [token, setToken] = useState(() => localStorage.getItem("pfems_token"));
  const [authMode, setAuthMode] = useState("login");
  const [auth, setAuth] = useState({ name: "", email: "", password: "" });
  const [page, setPage] = useState("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [txForm, setTxForm] = useState({ type: "expense", amount: "", description: "", date: today(), categoryId: "", paymentMethod: "UPI" });
  const [budgetForm, setBudgetForm] = useState({ categoryId: "", limitAmount: "", month: monthNow() });

  async function loadData() {
    const [tx, cats, bgs] = await Promise.all([
      api.get("/transactions"), api.get("/categories"), api.get("/budgets")
    ]);
    setTransactions(tx.data); setCategories(cats.data); setBudgets(bgs.data);
  }

  useEffect(() => {
    if (token) loadData().catch((e) => setError(e.response?.data?.message || "Could not load account data."));
  }, [token]);

  const totals = useMemo(() => transactions.reduce((a, t) => {
    if (t.date?.slice(0, 7) === monthNow()) a[t.type] += Number(t.amount);
    return a;
  }, { income: 0, expense: 0 }), [transactions]);
  const balance = totals.income - totals.expense;
  const expenseCategories = categories.filter((c) => c.type === "expense");
  const incomeCategories = categories.filter((c) => c.type === "income");
  const visibleCategories = categories.filter((c) => c.type === txForm.type);

  async function authenticate(event) {
    event.preventDefault(); setError(""); setBusy(true);
    try {
      const endpoint = authMode === "login" ? "/auth/login" : "/auth/register";
      const response = await api.post(endpoint, auth);
      localStorage.setItem("pfems_token", response.data.token);
      localStorage.setItem("pfems_user", JSON.stringify(response.data.user));
      setToken(response.data.token); setUser(response.data.user);
    } catch (e) { setError(e.response?.data?.message || "Unable to sign in. Check the API and database."); }
    finally { setBusy(false); }
  }

  function logout() {
    localStorage.removeItem("pfems_token"); localStorage.removeItem("pfems_user");
    setToken(null); setUser(null); setTransactions([]); setCategories([]); setBudgets([]);
  }

  async function addTransaction(event) {
    event.preventDefault(); setError(""); setNotice("");
    try {
      await api.post("/transactions", { ...txForm, amount: Number(txForm.amount), categoryId: Number(txForm.categoryId) });
      setTxForm({ ...txForm, amount: "", description: "" });
      await loadData(); setNotice("Transaction added successfully.");
    } catch (e) { setError(e.response?.data?.message || "Could not save transaction."); }
  }

  async function deleteTransaction(id) {
    if (!window.confirm("Delete this transaction?")) return;
    try { await api.delete(`/transactions/${id}`); await loadData(); }
    catch (e) { setError(e.response?.data?.message || "Could not delete transaction."); }
  }

  async function saveBudget(event) {
    event.preventDefault(); setError(""); setNotice("");
    try {
      await api.post("/budgets", { ...budgetForm, categoryId: Number(budgetForm.categoryId), limitAmount: Number(budgetForm.limitAmount) });
      setBudgetForm({ ...budgetForm, limitAmount: "" }); await loadData(); setNotice("Budget saved.");
    } catch (e) { setError(e.response?.data?.message || "Could not save budget."); }
  }

  function exportCsv() {
    const header = ["Date", "Type", "Category", "Description", "Payment method", "Amount"];
    const rows = transactions.map(t => [t.date, t.type, t.category, t.description, t.paymentMethod, t.amount]);
    const csv = [header, ...rows].map(row => row.map(v => `"${String(v ?? "").replaceAll('"', '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a"); a.href = url; a.download = "pfems-transactions.csv"; a.click(); URL.revokeObjectURL(url);
  }

  if (!token || !user) return <div className="auth-shell"><div className="auth-card">
    <div className="brand-mark"><Wallet size={25} /></div><p className="eyebrow">PERSONAL FINANCE</p><h1>Take control of<br/><span>your money.</span></h1>
    <p className="muted">Track income, expenses and monthly budgets in one place.</p>
    {error && <div className="alert error">{error}</div>}
    <form onSubmit={authenticate} className="form-stack">
      {authMode === "register" && <label>Full name<input required value={auth.name} onChange={e=>setAuth({...auth,name:e.target.value})} placeholder="Your name"/></label>}
      <label>Email address<input required type="email" value={auth.email} onChange={e=>setAuth({...auth,email:e.target.value})} placeholder="you@example.com"/></label>
      <label>Password<input required minLength="8" type="password" value={auth.password} onChange={e=>setAuth({...auth,password:e.target.value})} placeholder="At least 8 characters"/></label>
      <button className="primary full" disabled={busy}>{busy ? "Please wait…" : authMode === "login" ? "Sign in" : "Create account"}</button>
    </form>
    <p className="switch-auth">{authMode === "login" ? "New to PFEMS?" : "Already have an account?"} <button className="text-button" onClick={()=>{setAuthMode(authMode==="login"?"register":"login");setError("");}}>{authMode==="login"?"Create an account":"Sign in"}</button></p>
  </div><p className="auth-foot">Your financial data is private to your account.</p></div>;

  const nav = [{ id: "dashboard", label: "Overview", icon: LayoutDashboard }, { id: "transactions", label: "Transactions", icon: ReceiptText }, { id: "budgets", label: "Budgets", icon: Target }];
  const pieData = expenseCategories.map(c => ({ name: c.name, value: transactions.filter(t => t.type === "expense" && t.category === c.name && t.date?.slice(0,7) === monthNow()).reduce((s,t)=>s+Number(t.amount),0) })).filter(x=>x.value>0);
  const setPageAndClose = (id) => { setPage(id); setMobileOpen(false); };

  return <div className="app-shell">
    {mobileOpen && <button className="scrim" aria-label="Close menu" onClick={()=>setMobileOpen(false)} />}
    <aside className={mobileOpen ? "sidebar open" : "sidebar"}>
      <div className="side-brand"><div className="brand-mark small"><Wallet size={20}/></div><div><b>PFEMS</b><small>Finance workspace</small></div><button className="icon-btn close-menu" onClick={()=>setMobileOpen(false)}><X/></button></div>
      <p className="nav-label">WORKSPACE</p>
      {nav.map(item => <button key={item.id} className={page===item.id?"nav-item active":"nav-item"} onClick={()=>setPageAndClose(item.id)}><item.icon size={18}/>{item.label}</button>)}
      <div className="sidebar-bottom"><div className="user-chip"><div className="avatar">{user.name?.slice(0,1).toUpperCase()}</div><div className="user-details"><b>{user.name}</b><small>{user.email}</small></div></div><button className="nav-item logout" onClick={logout}><LogOut size={18}/>Sign out</button></div>
    </aside>
    <main className="main-area">
      <header className="topbar"><button className="icon-btn menu-btn" onClick={()=>setMobileOpen(true)}><Menu/></button><div><span className="crumb">Workspace / </span><b>{nav.find(n=>n.id===page)?.label}</b></div><div className="top-user">Welcome, {user.name?.split(" ")[0]}</div></header>
      <div className="content">
        {error && <div className="alert error">{error}<button onClick={()=>setError("")}>Dismiss</button></div>}
        {notice && <div className="alert success">{notice}<button onClick={()=>setNotice("")}>Dismiss</button></div>}
        {page==="dashboard" && <>
          <div className="page-heading"><div><p className="eyebrow">YOUR FINANCIAL SNAPSHOT</p><h1>Good day, {user.name?.split(" ")[0]}.</h1><p className="muted">Here is your money overview for {new Date().toLocaleString("en-IN",{month:"long",year:"numeric"})}.</p></div><button className="secondary" onClick={()=>window.print()}><Printer size={16}/> Print report</button></div>
          <section className="stats-grid">
            <Stat icon={Wallet} label="Net this month" value={money(balance)} tone="purple"/>
            <Stat icon={TrendingUp} label="Income this month" value={money(totals.income)} tone="green"/>
            <Stat icon={TrendingDown} label="Expenses this month" value={money(totals.expense)} tone="orange"/>
            <Stat icon={PiggyBank} label="Active budgets" value={budgets.length} tone="blue"/>
          </section>
          <div className="dashboard-grid">
            <section className="panel"><div className="panel-heading"><div><h2>Recent transactions</h2><p className="muted">Your latest financial activity</p></div><button className="text-button" onClick={()=>setPage("transactions")}>View all</button></div><TransactionTable rows={transactions.slice(0,6)} onDelete={deleteTransaction}/></section>
            <section className="panel"><div className="panel-heading"><div><h2>Spending breakdown</h2><p className="muted">By category this month</p></div></div>{pieData.length ? <><div className="chart-wrap"><ResponsiveContainer width="100%" height={190}><PieChart><Pie data={pieData} dataKey="value" nameKey="name" innerRadius={54} outerRadius={78} paddingAngle={3}>{pieData.map((_,i)=><Cell key={i} fill={["#7764e8","#25a887","#e99b46","#4b9dd7","#df6b86","#9c78bd"][i%6]}/>)}</Pie><Tooltip formatter={v=>money(v)}/></PieChart></ResponsiveContainer></div><div className="legend">{pieData.map((x,i)=><div key={x.name}><span className="dot" style={{background:["#7764e8","#25a887","#e99b46","#4b9dd7","#df6b86","#9c78bd"][i%6]}}/>{x.name}<b>{money(x.value)}</b></div>)}</div></> : <Empty text="Add expenses to see your spending breakdown."/>}</section>
          </div>
          <section className="panel budget-panel"><div className="panel-heading"><div><h2>Budget progress</h2><p className="muted">Keep an eye on category limits</p></div><button className="text-button" onClick={()=>setPage("budgets")}>Manage budgets</button></div><BudgetList budgets={budgets}/></section>
        </>}
        {page==="transactions" && <><div className="page-heading"><div><p className="eyebrow">MONEY IN, MONEY OUT</p><h1>Transactions</h1><p className="muted">Record and review your income and expenses.</p></div><button className="secondary" onClick={exportCsv}><Download size={16}/> Export CSV</button></div>
          <div className="two-column"><section className="panel"><h2>Add transaction</h2><form className="form-stack" onSubmit={addTransaction}>
            <label>Type<select value={txForm.type} onChange={e=>setTxForm({...txForm,type:e.target.value,categoryId:""})}><option value="expense">Expense</option><option value="income">Income</option></select></label>
            <label>Amount (₹)<input required type="number" min="0.01" step="0.01" value={txForm.amount} onChange={e=>setTxForm({...txForm,amount:e.target.value})} placeholder="0.00"/></label>
            <label>Category<select required value={txForm.categoryId} onChange={e=>setTxForm({...txForm,categoryId:e.target.value})}><option value="">Select category</option>{visibleCategories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
            <label>Date<input required type="date" value={txForm.date} onChange={e=>setTxForm({...txForm,date:e.target.value})}/></label>
            <label>Payment method<select value={txForm.paymentMethod} onChange={e=>setTxForm({...txForm,paymentMethod:e.target.value})}><option>UPI</option><option>Cash</option><option>Card</option><option>Bank transfer</option><option>Other</option></select></label>
            <label>Description<input maxLength="250" value={txForm.description} onChange={e=>setTxForm({...txForm,description:e.target.value})} placeholder="Optional note"/></label>
            <button className="primary"><Plus size={16}/> Save transaction</button>
          </form></section><section className="panel"><div className="panel-heading"><div><h2>All transactions</h2><p className="muted">{transactions.length} records</p></div></div><TransactionTable rows={transactions} onDelete={deleteTransaction}/></section></div>
        </>}
        {page==="budgets" && <><div className="page-heading"><div><p className="eyebrow">PLAN YOUR SPENDING</p><h1>Monthly budgets</h1><p className="muted">Set limits and see how much of each budget you have used.</p></div></div>
          <div className="two-column"><section className="panel"><h2>Create or update budget</h2><form className="form-stack" onSubmit={saveBudget}>
            <label>Expense category<select required value={budgetForm.categoryId} onChange={e=>setBudgetForm({...budgetForm,categoryId:e.target.value})}><option value="">Select category</option>{expenseCategories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
            <label>Month<input required type="month" value={budgetForm.month} onChange={e=>setBudgetForm({...budgetForm,month:e.target.value})}/></label>
            <label>Budget limit (₹)<input required type="number" min="0.01" step="0.01" value={budgetForm.limitAmount} onChange={e=>setBudgetForm({...budgetForm,limitAmount:e.target.value})} placeholder="e.g. 5000"/></label>
            <button className="primary"><Plus size={16}/> Save budget</button>
          </form><p className="hint">Saving the same category and month updates its existing limit.</p></section><section className="panel"><div className="panel-heading"><div><h2>Budget status</h2><p className="muted">Current month</p></div></div><BudgetList budgets={budgets}/></section></div>
        </>}
        <footer className="footer">PFEMS · Personal Finance & Expense Management System</footer>
      </div>
    </main>
  </div>;
}

function Stat({icon:Icon,label,value,tone}) { return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={19}/></div><p>{label}</p><strong>{value}</strong></div>; }
function Empty({text}) { return <div className="empty">{text}</div>; }
function TransactionTable({rows,onDelete}) {
  if (!rows.length) return <Empty text="No transactions yet. Add your first transaction to get started."/>;
  return <div className="table-scroll"><table><thead><tr><th>Transaction</th><th>Date</th><th>Amount</th><th></th></tr></thead><tbody>{rows.map(t=><tr key={t.id}><td><div className="tx-name">{t.description || t.category}</div><small>{t.category} · {t.paymentMethod}</small></td><td>{new Date(t.date).toLocaleDateString("en-IN")}</td><td className={t.type==="income"?"positive":"negative"}>{t.type==="income"?"+":"−"}{money(t.amount)}</td><td><button className="icon-btn delete-btn" title="Delete transaction" onClick={()=>onDelete(t.id)}><Trash2 size={15}/></button></td></tr>)}</tbody></table></div>;
}
function BudgetList({budgets}) {
  if (!budgets.length) return <Empty text="No budgets set for this month yet."/>;
  return <div className="budget-list">{budgets.map(b=>{const spent=Number(b.spent),limit=Number(b.limitAmount),pct=limit?spent/limit*100:0;const status=pct>=100?"over":pct>=80?"warning":"good";return <div className="budget-row" key={b.id}><div className="budget-meta"><b>{b.category}</b><span>{money(spent)} / {money(limit)}</span></div><div className="progress"><span className={status} style={{width:`${Math.min(pct,100)}%`}}/></div><small className={status}>{pct>=100?"Budget limit reached":pct>=80?"80% budget alert":`${Math.round(pct)}% used`}</small></div>;})}</div>;
}
