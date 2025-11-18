import { useEffect, useState, useCallback } from 'react'
import {
  collection,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from '../lib/firebase'
import { useTaskContext } from '../context/TaskContext'

export const useTasks = () => {
  const { tasks, setTasks } = useTaskContext()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // 🔁 Real-time Firestore sync
  useEffect(() => {
    const q = query(collection(db, 'tasks'), orderBy('createdAt', 'desc'))

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const taskList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
        setTasks(taskList)
        setLoading(false)
      },
      (err) => {
        console.error('Error fetching tasks:', err)
        setError('Failed to fetch tasks')
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [setTasks])

  // ➕ Add task
  const addTask = useCallback(async (title, description = '', priority = 'low') => {
    try {
      await addDoc(collection(db, 'tasks'), {
        title,
        description,
        priority,
        completed: false,
        createdAt: serverTimestamp(),
      })
    } catch (err) {
      console.error('Error adding task:', err)
      setError('Failed to add task')
    }
  }, [])

  // ✅ Toggle complete
  const toggleComplete = useCallback(async (id, completed) => {
    try {
      const ref = doc(db, 'tasks', id)
      await updateDoc(ref, { completed })
    } catch (err) {
      console.error('Error updating task:', err)
      setError('Failed to update task')
    }
  }, [])

  // ✏️ Edit task
  const editTask = useCallback(async (id, updates) => {
    try {
      const ref = doc(db, 'tasks', id)
      await updateDoc(ref, updates)
    } catch (err) {
      console.error('Error editing task:', err)
      setError('Failed to edit task')
    }
  }, [])

  // 🗑 Delete task
  const deleteTask = useCallback(async (id) => {
    try {
      await deleteDoc(doc(db, 'tasks', id))
    } catch (err) {
      console.error('Error deleting task:', err)
      setError('Failed to delete task')
    }
  }, [])

  return {
    tasks,
    loading,
    error,
    addTask,
    toggleComplete,
    editTask,
    deleteTask,
  }
}
