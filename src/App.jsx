import React, { useState } from 'react'
import TodoInputs from './components/TodoInputs'
import TodoList from './components/TodoList'

const App = () => {
  const [todos, setTodos] = useState([])
  const [inputValue, setInputValue] = useState('')

  return (
    <div className='flex justify-center items-center gap-8 flex-col min-h-screen bg-gray-100'>
      <TodoInputs setInputValue={setInputValue} todos={todos} inputValue={inputValue} setTodos={setTodos} />
      <TodoList todos={todos} setTodos={setTodos} />
    </div>
  )
}   

export default App
