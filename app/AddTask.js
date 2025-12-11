'use client'
import { useState } from 'react'
import { useTaskStore } from './store'

export default function AddTask() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const addTask = useTaskStore(state => state.addTask)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (title.trim()) {
      addTask({ title, description })
      setTitle('')
      setDescription('')
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Create New Task
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Add a new task to your list and stay organized
        </p>
      </div>
      
      <div className="card">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Task Title *
            </label>
            <input
              id="title"
              type="text"
              placeholder="Enter your task title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="input"
              required
            />
          </div>
          
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Description
            </label>
            <textarea
              id="description"
              placeholder="Add more details about your task..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="input resize-none"
            />
          </div>
          
          <button 
            type="submit" 
            disabled={!title.trim()}
            className="btn btn-primary w-full py-3 text-lg font-semibold"
          >
            <div className="flex items-center justify-center space-x-2">
            
              <span>Add Task</span>
            </div>
          </button>
        </form>
      </div>
    </div>
  )
}