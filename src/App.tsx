import { useState } from "react";

type Task = {
  id: number;
  title: string;
  done: boolean;
};

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState("");
  const [sort, setSort] = useState("");
  const [search, setSearch] = useState("");

  function toggleTask(id: number) {
    setTasks(tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  }

  function addTask() {
    if (newTask.trim() === "") {
      return;
    }
    
    setTasks([
      ...tasks,
      {
        id: Date.now(),
        title: newTask.trim(),
        done: false,
      },
    ]);

    setNewTask("");
  }

  function deleteTask(id: number) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function deleteCompleted() {
    setTasks(tasks.filter((task) => !task.done));
  }

  let filteredTasks = tasks.filter((task) => {
    if (filter === "done") return task.done;
    if (filter === "undone") return !task.done;
    return true;
  });

  filteredTasks = filteredTasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  if (sort === "alphabetical") {
    filteredTasks.sort((a, b) => a.title.localeCompare(b.title, "pl"));
  }

  if (sort === "status") {
    filteredTasks.sort((a, b) => Number(a.done) - Number(b.done));
  }

  const unfinishedCount = tasks.filter((task) => !task.done).length;
  return (
    <div>
      <h1>Task List</h1>
      <p>Unfinished Tasks: {unfinishedCount}</p>

      <input type="text" placeholder="New Task" value={newTask} onChange={(event) => setNewTask(event.target.value)}/>

      <button onClick={addTask}>Add Task</button><hr/>

      <label>Filter: </label>
      <select value={filter} onChange={(event) => setFilter(event.target.value)}>
        <option value="all">All</option>
        <option value="done">Done</option>
        <option value="undone">Undone</option>
      </select><br/>

      <label>Sort: </label>
      <select value={sort} onChange={(event) => setSort(event.target.value)}>
        <option value="normal">Normal</option>
        <option value="alphabetical">Alphabetical</option>
        <option value="status">By status</option>
      </select><br/>

      <input type="text" placeholder="Search" value={search} onChange={(event) => setSearch(event.target.value)}/><hr/>

      {filteredTasks.length === 0 && (
        <p>No tasks found.</p>
      )}

      <ul>
        {filteredTasks.map((task) => (
          <li key={task.id}>
            <input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)}/>

            {task.title} - {task.done ? "Done" : "Undone"}

            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>

      <button onClick={deleteCompleted}>Delete Done</button>
    </div>
  );
}

export default App;
