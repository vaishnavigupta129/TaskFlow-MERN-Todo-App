import { useEffect, useState } from 'react'

function App() {
  const [todos, setTodos] = useState([])
  const [title, setTitle] = useState('')

  const load = async () => {
    const res = await fetch('http://localhost:5000/todos')
    const data = await res.json()
    setTodos(data)
  }

  useEffect(() => { load() }, [])

  const add = async () => {
    await fetch('http://localhost:5000/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    })
    setTitle('')
    load()
  }

  const del = async (id) => {
    await fetch(`http://localhost:5000/todos/${id}`, { method: 'DELETE' })
    load()
  }

  return (
    <div style={{ padding: 30, fontFamily: 'sans-serif' }}>
      <h1>TaskFlow Todo App</h1>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="ADD TASKS" />
      <button onClick={add}>Add</button>
      <ul>
        {todos.map(t => (
          <li key={t._id}>{t.title} <button onClick={() => del(t._id)}>Delete</button></li>
        ))}
      </ul>
    </div>
  )
}
export default App