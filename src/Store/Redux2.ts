
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

export interface Todo {
  id: number
  name: string
  description: string
  isCompleted: boolean
  images: {
    id: number 
    url: string 
  }[]
}

export interface TodoState {
  Data: Todo[]
  isLoading: boolean
  isDeleting: boolean
}

const api = 'https://to-dos-api.softclub.tj/api/todos'

const initialState: TodoState = {
  Data: [],
  isLoading: false,
  isDeleting: false
}

export const getdata = createAsyncThunk('todos/getdata', async () => {
  try {
    const { data } = await axios.get(api)
    return data
  } catch (error) {
    console.log(error)
    
  }
})

export const addData = createAsyncThunk('todos/addData', async (newTodo: FormData, { dispatch }) => {
  try {
    await axios.post(api, newTodo)
    dispatch(getdata())
  } catch (error) {
    console.log(error)
    
  }
})

export const editData = createAsyncThunk('todos/editData', async (todo: Todo, { dispatch }) => {
  try {
    await axios.put(api + '/' + todo.id, todo)
    dispatch(getdata())
  } catch (error) {
    console.log(error)
    
  }
})

export const deleteData = createAsyncThunk('todos/deleteData', async (id: number, { dispatch }) => {
  try {
    await axios.delete(api + '/' + id)
    dispatch(getdata())
  } catch (error) {
    console.log(error)
    
  }
})

export const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getdata.pending, (state) => {
        state.isLoading = true
      })
      .addCase(getdata.fulfilled, (state, action) => {
        state.isLoading = false
        state.Data = action.payload.data
      })
      .addCase(getdata.rejected, (state) => {
        state.isLoading = false
      })
      .addCase(deleteData.pending, (state) => {
        state.isDeleting = true
      })
      .addCase(deleteData.fulfilled, (state) => {
        state.isDeleting = false
      })
      .addCase(deleteData.rejected, (state) => {
        state.isDeleting = false
      })
  }
})

export default todoSlice.reducer
