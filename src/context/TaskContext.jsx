import { createContext, useContext, useState } from 'react'

// Create the Context
const TaskContext = createContext()

// Provider component
export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([])

  return (
    <TaskContext.Provider value={{ tasks, setTasks }}>
      {children}
    </TaskContext.Provider>
  )
}

// Custom hook to access context
export const useTaskContext = () => {
  const context = useContext(TaskContext)
  if (!context) {
    throw new Error('useTaskContext must be used inside a TaskProvider')
  }
  return context
}
