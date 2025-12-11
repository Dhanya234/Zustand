'use client'
import { useTaskStore } from './store'

export default function TaskList() {
  const { tasks, toggleTask, deleteTask } = useTaskStore()

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(id)
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Your Tasks
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Manage and track your tasks efficiently
        </p>
      </div>
      
      {tasks.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 dark:bg-slate-700 rounded-full flex items-center justify-center">
            <span className="text-4xl">📋</span>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            No tasks yet
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Create your first task to get started with organizing your work
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {tasks.map((task, index) => (
            <div 
              key={task.id} 
              className={`card ${
                task.completed ? 'opacity-75 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' : ''
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-3 mb-2">
                    <button
                      onClick={() => toggleTask(task.id)}
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        task.completed 
                          ? 'bg-green-500 border-green-500 text-white' 
                          : 'border-gray-300 hover:border-green-400'
                      }`}
                    >
                      {task.completed && <span className="text-xs">✓</span>}
                    </button>
                    <h3 className={`text-lg font-semibold ${
                      task.completed 
                        ? 'line-through text-gray-500 dark:text-gray-400' 
                        : 'text-gray-900 dark:text-white'
                    }`}>
                      {task.title}
                    </h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      task.completed 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                        : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                    }`}>
                      {task.completed ? 'Completed' : 'Pending'}
                    </span>
                  </div>
                  {task.description && (
                    <p className={`text-gray-600 dark:text-gray-400 ml-8 ${
                      task.completed ? 'line-through opacity-75' : ''
                    }`}>
                      {task.description}
                    </p>
                  )}
                </div>
                
                <div className="flex items-center space-x-2 ml-4">
                  <button
                    onClick={() => toggleTask(task.id)}
                    className={`btn text-sm ${
                      task.completed ? 'btn-primary' : 'btn-success'
                    }`}
                  >
                    {task.completed ? '↺ Undo' : '✓ Complete'}
                  </button>
                  <button
                    onClick={() => handleDelete(task.id)}
                    className="btn btn-danger text-sm"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {tasks.length > 0 && (
        <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <div className="flex items-center justify-between text-sm">
            <span className="text-blue-800 dark:text-blue-400">
              Total: {tasks.length} tasks
            </span>
            <span className="text-green-800 dark:text-green-400">
              Completed: {tasks.filter(t => t.completed).length}
            </span>
            <span className="text-yellow-800 dark:text-yellow-400">
              Pending: {tasks.filter(t => !t.completed).length}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}