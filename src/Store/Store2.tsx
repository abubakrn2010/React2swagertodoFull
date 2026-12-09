
import { configureStore } from '@reduxjs/toolkit'
import todoReducer from './Redux2'

export const Store2 = configureStore({
  reducer: {
    todos: todoReducer
  }
})

export type RootState2 = ReturnType<typeof Store2.getState>
export type AppDispatch2 = typeof Store2.dispatch
