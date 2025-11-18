import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import TaskList from './components/TaskList'
import TaskItem from './components/TaskItem'
import AddTask from './components/AddTaskModal'
import MatrixBackground from './components/MatrixBackground'

function App() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-between bg-matrixBg text-matrixGreen font-code overflow-x-hidden relative">

      {/* Matrix rain behind everything */}
      <MatrixBackground />
      
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 w-full z-10">
        <Header />
      </header>

      {/* Scrollable Main Content */}
      <main className="flex flex-col items-center justify-start w-full max-w-3xl text-center p-6 pt-[100px] pb-[100px]">
        <Routes>
          <Route path="/" element={<TaskList />} />
          <Route path="/task/:id" element={<TaskItem />} />
        </Routes>
      </main>

      {/* Fixed Footer */}
      <footer className="fixed bottom-0 left-0 w-full z-10">
        <Footer />
      </footer>
    </div>
  )
}

export default App
