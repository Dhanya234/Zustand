'use client'
import { useState } from 'react'
import AddTask from './AddTask'
import TaskList from './TaskList'
import TaskSummary from './TaskSummary'

export default function Home() {
  const [currentPage, setCurrentPage] = useState('add')

  const renderPage = () => {
    switch(currentPage) {
      case 'add': return <AddTask />
      case 'list': return <TaskList />
      case 'summary': return <TaskSummary />
      default: return <AddTask />
    }
  }

  const navItems = [
    { id: 'add', label: 'Add Task'  },
    { id: 'list', label: 'Task List' },
    { id: 'summary', label: 'Summary' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800">
      <nav className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-700 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">T</span>
              </div>
              <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                Task Manager
              </h1>
            </div>
            <div className="flex space-x-1 bg-gray-100 dark:bg-slate-700 rounded-lg p-1">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    currentPage === item.id
                      ? 'bg-white dark:bg-slate-600 text-blue-600 dark:text-blue-400 shadow-sm'
                      : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderPage()}
      </main>
    </div>
  )
}