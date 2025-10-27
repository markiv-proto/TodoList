import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

function App() {

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState(() => {
    // Initialize todos from localStorage
    try {
      const savedTodos = localStorage.getItem("todos")
      return savedTodos ? JSON.parse(savedTodos) : []
    } catch (error) {
      console.error("Error loading todos:", error)
      return []
    }
  })
  const [showFinished, setshowFinished] = useState(true)

  const toggleFinished = (params) => {
    setshowFinished(!showFinished)
  }

  // Save todos to localstorage whenever todos state changes
  useEffect(() => {
    try {
      const todosString = JSON.stringify(todos)
      localStorage.setItem("todos", todosString)
    } catch (error) {
      console.error("Error saving todos:", error)
    }
  }, [todos])


  const handleAdd = () => {
    setTodos(prev => [...prev, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
  }

  const handleEdit = (e, id) => {
    e?.preventDefault?.()
    const item = todos.find(i => i.id === id)
    if (!item) return

    setTodo(item.todo)
    const confirmEdit = window.confirm("Are You Sure You Want To Edit")
    if (confirmEdit) {
      setTodos(prev => prev.filter(item => item.id !== id));
    }
  }

  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Are You Sure You Want To Delete")
    if (confirmDelete) {
      setTodos(prev => prev.filter(item => item.id !== id));
    }
  }
  const handleDelAll = () => {
    const confirmDelete = window.confirm("Are You Sure You Want To Delete")
    if (confirmDelete) {
      setTodos([]);
    }
  }

  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleCheckbox = (e) => {
    const id = e.target.name
    setTodos(prev => prev.map(item =>
      item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
    ))
  }



  return (
    <>
      <Navbar />
      <div className="container mx-auto my-5 rounded-xl p-5 bg-violet-100 min-h-[80vh] md:w-1/2">
        <h1 className='text-xl font-bold text-center'>iTask - Manage tasks in one place</h1>
        <div className=" my-5 flex flex-col gap-3">
          <h2 className="text-lg font-bold">Add a todo</h2>
          <input onChange={handleChange} value={todo} className='bg-amber-50 w-full rounded-lg p-5 py-2' type="text" />
          <button onClick={handleAdd} disabled={todo.length <= 3} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md disabled:bg-violet-300'>Save</button>
        </div>

        <div className='flex justify-between items-center gap-5'>
          <div className='flex-none'>
            <input className='my-4 mr-3 items-center' onChange={toggleFinished} type="checkbox" checked={showFinished} />Show Finished
          </div>
          <button onClick={() => {handleDelAll()}} className='bg-violet-800 hover:bg-violet-950 p-2 text-sm font-bold text-white rounded-md'>Delete All</button>
        </div>

        <h1 className='text-xl font-bold'>Your Todos</h1>
        <div className='todos p-2'>
          {todos.length === 0 && <div className='m-5 '>No Todos To Display</div>}
          {todos.map(item => {
            return (showFinished || !item.isCompleted) && <div key={item.id} className="todo my-3">
              <div className="flex justify-between items-center gap-5 ">
                <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} className='flex-none mt-1' />
                <div className={`flex-grow break-all  ${item.isCompleted ? "line-through" : ""}`}>{item.todo}</div>
                <div className="flex-none flex gap-1 ">
                  <button
                    onClick={(e) => { handleEdit(e, item.id) }}
                    className='bg-violet-800 hover:bg-violet-950 p-2 text-sm font-bold text-white rounded-md'>
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => { handleDelete(item.id) }}
                    className='bg-violet-800 hover:bg-violet-950 p-2 text-sm font-bold text-white rounded-md'>
                    <MdDelete />
                  </button>
                </div>
              </div>
            </div>
          })}
        </div>
      </div>
    </>
  )
}

export default App
