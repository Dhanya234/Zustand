'use client'
import { useState } from 'react'
import { useTaskStore } from './store'

export default function TaskSummary() {
  const tasks = useTaskStore(state => state.tasks)
  const [filter, setFilter] = useState('all')

  const completedTasks = tasks.filter(t => t.completed)
  const pendingTasks = tasks.filter(t => !t.completed)
  const completionRate = tasks.length > 0 ? Math.round((completedTasks.length / tasks.length) * 100) : 0

  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.completed
    if (filter === 'pending') return !task.completed
    return true
  })

  const stats = [
    { label: 'Total Tasks', value: tasks.length, color: 'blue' },
    { label: 'Completed', value: completedTasks.length, color: 'green' },
    { label: 'Pending', value: pendingTasks.length, color: 'yellow' },
    { label: 'Completion Rate', value: `${completionRate}%`, color: 'purple' }
  ]

  const filterButtons = [
    { id: 'all', label: 'All Tasks', count: tasks.length, color: 'blue' },
    { id: 'completed', label: 'Completed', count: completedTasks.length, color: 'green' },
    { id: 'pending', label: 'Pending', count: pendingTasks.length, color: 'yellow' }
  ]

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Task Summary
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Overview of your task progress and statistics
        </p>
      </div>
      
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={stat.label} className="card text-center">
            <div className={`w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center text-xl ${
              stat.color === 'blue' ? 'bg-blue-100 dark:bg-blue-900/30' :
              stat.color === 'green' ? 'bg-green-100 dark:bg-green-900/30' :
              stat.color === 'yellow' ? 'bg-yellow-100 dark:bg-yellow-900/30' :
              'bg-purple-100 dark:bg-purple-900/30'
            }`}>
              {stat.icon}
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {stat.value}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
      
      {/* Progress Bar */}
      {tasks.length > 0 && (
        <div className="card mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Overall Progress
            </span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {completionRate}%
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full"
              style={{ width: `${completionRate}%` }}
            ></div>
          </div>
        </div>
      )}
      
      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-3 mb-6">
        {filterButtons.map(button => (
          <button
            key={button.id}
            onClick={() => setFilter(button.id)}
            className={`btn ${
              filter === button.id
                ? button.color === 'blue' ? 'bg-blue-500 text-white' :
                  button.color === 'green' ? 'bg-green-500 text-white' :
                  'bg-yellow-500 text-white'
                : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
            }`}
          >
            {button.label} ({button.count})
          </button>
        ))}
      </div>
      
      {/* Task List */}
      {filteredTasks.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 dark:bg-slate-700 rounded-full flex items-center justify-center">
            <span className="text-4xl">🔍</span>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            No {filter === 'all' ? '' : filter} tasks found
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {filter === 'all' 
              ? 'Create your first task to get started'
              : `No ${filter} tasks at the moment`
            }
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredTasks.map((task, index) => (
            <div 
              key={task.id} 
              className={`card ${
                task.completed ? 'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/10' : ''
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className={`w-3 h-3 rounded-full ${
                      task.completed ? 'bg-green-500' : 'bg-yellow-500'
                    }`}></div>
                    <h4 className={`font-semibold ${
                      task.completed 
                        ? 'line-through text-gray-500 dark:text-gray-400' 
                        : 'text-gray-900 dark:text-white'
                    }`}>
                      {task.title}
                    </h4>
                  </div>
                  {task.description && (
                    <p className={`text-gray-600 dark:text-gray-400 ml-6 ${
                      task.completed ? 'line-through opacity-75' : ''
                    }`}>
                      {task.description}
                    </p>
                  )}
                </div>
                <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                  task.completed 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                    : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                }`}>
                  {task.completed ? 'Completed' : 'Pending'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}