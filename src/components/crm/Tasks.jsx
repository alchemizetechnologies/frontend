import { useState } from "react";
import "./Tasks.css";

export default function Tasks({accountNumber, initialCreate = false}) {
  const key = "tasks:" + accountNumber + ":" + localStorage.getItem("currentAccountId");
  const [tasks, setTasks] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) || []; }
    catch { return []; }
  });
  const [creating, setCreating] = useState(initialCreate);
  const [error, setError] = useState("");
  function save(next, closeForm = false) {
    try {
      localStorage.setItem(key,JSON.stringify(next));
      setTasks(next);
      setError("");
      if (closeForm) setCreating(false);
    } catch {
      setError("Unable to save tasks in this browser.");
    }
  }
  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const title = data.get("title").trim();
    if (!title) return setError("Enter a task title.");
    save([{title, due:data.get("due"), id:crypto.randomUUID(), done:false}, ...tasks], true);
  }
  return <section className="crm-tasks">
    <h1>Tasks</h1>
    {creating ? <form onSubmit={submit}>
      <h2>Create task</h2>
      <label>Task title<input autoFocus required maxLength={180} name="title"/></label>
      <label>Due date<input name="due" type="date"/></label>
      <button>Create task</button>
      <button type="button" onClick={() => {setCreating(false);setError("");}}>Cancel</button>
    </form> : <button onClick={() => setCreating(true)}>Create task</button>}
    {error && <p role="alert">{error}</p>}
    {tasks.map(task => <label key={task.id} className="crm-task-row">
      <input type="checkbox" checked={task.done} onChange={() => save(tasks.map(t => t.id === task.id ? {...t,done:!t.done} : t))}/>
      {task.done ? <s>{task.title}</s> : task.title}
      <time>{task.due}</time>
    </label>)}
    <p>Tasks are saved in this browser for this workspace.</p>
  </section>;
}
