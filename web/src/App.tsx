import { useEffect, useState } from 'react'
import axios from 'axios'
import { Trash2, CheckCircle, Circle } from 'lucide-react'

interface Task {
  id: string
  title: string
  completed: boolean
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [newTaskTitle, setNewTaskTitle] = useState('')

  async function loadTasks() {
    try {
      const response = await axios.get('http://localhost:3333/tasks')
      setTasks(response.data)
    } catch (error) {
      console.error("Erro ao buscar tarefas")
    }
  }

  async function handleAddTask(e: React.FormEvent) {
    e.preventDefault()
    if (!newTaskTitle.trim()) return

    try {
      const response = await axios.post('http://localhost:3333/tasks', {
        title: newTaskTitle
      })
      setTasks([...tasks, response.data])
      setNewTaskTitle('')
    } catch (error) {
      alert("Erro ao adicionar tarefa")
    }
  }

  async function handleDeleteTask(id: string) {
    try {
      await axios.delete(`http://localhost:3333/tasks/${id}`)
      setTasks(tasks.filter(task => task.id !== id))
    } catch (error) {
      alert("Erro ao deletar")
    }
  }

  async function handleToggleTask(id: string, currentStatus: boolean) {
    try {
      await axios.patch(`http://localhost:3333/tasks/${id}`, {
        completed: !currentStatus
      })
      setTasks(tasks.map(t => t.id === id ? { ...t, completed: !currentStatus } : t))
    } catch (error) {
      alert("Erro ao atualizar")
    }
  }

  useEffect(() => {
    loadTasks()
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-600 text-center mb-8">Tempo Optimizer</h1>
        
        <form onSubmit={handleAddTask} className="flex gap-2 mb-8">
          <input 
            className="flex-1 p-3 rounded-lg border-2 border-gray-200 outline-none focus:border-blue-500"
            placeholder="Nova tarefa..."
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
          />
          <button className="bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors">
            Adicionar
          </button>
        </form>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          {tasks.length === 0 ? (
            <p className="p-8 text-center text-gray-500">Nenhuma tarefa por aqui...</p>
          ) : (
            <ul className="divide-y divide-gray-100">
              {tasks.map(task => (
                <li key={task.id} className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <button onClick={() => handleToggleTask(task.id, task.completed)} className="text-blue-500">
                      {task.completed ? <CheckCircle size={24} /> : <Circle size={24} />}
                    </button>
                    <span className={`text-lg ${task.completed ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                      {task.title}
                    </span>
                  </div>
                  <button onClick={() => handleDeleteTask(task.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                    <Trash2 size={20} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}