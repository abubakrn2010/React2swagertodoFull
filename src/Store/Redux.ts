// import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
// import axios from 'axios'

// export interface User {
//   id: number
//   name: string
//   age: number 
//   status: boolean
// }

// export interface UserForm {
//   name: string
//   age: number 
//   status: boolean
// }

// interface CounterState {
//   Data: User[]
//   isLoading: boolean
//   isDeleting: boolean
//   searchInp: string
// }

// export const api = 'https://to-dos-api.softclub.tj/api/users'

// const initialState: CounterState = {
//   Data: [],
//   isLoading: false,
//   isDeleting: false,
//   searchInp: ''
// }

// export const getdata = createAsyncThunk('counter/getdata', async () => {
//   try {
//     const { data } = await axios.get(api)
//     return data
//   } catch (error) {
//     console.error(error)
   
//   }
// })

// export const deleteData = createAsyncThunk('counter/deleteData', async (id: number, { dispatch }) => {
//   try {
//     await axios.delete(api + '/' + id)
//     dispatch(getdata())
//   } catch (error) {
//     console.error(error)
   
//   }
// })

// export const addData = createAsyncThunk('counter/addData', async (user: UserForm, { dispatch }) => {
//   try {
//     await axios.post(api, user)
//     dispatch(getdata())
//   } catch (error) {
//     console.error(error)
   
//   }
// })

// export const editData = createAsyncThunk('counter/editData', async (user: User, { dispatch }) => {
//   try {
//     await axios.put(api + '/' + user.id, user)
//     dispatch(getdata())
//   } catch (error) {
//     console.error(error)
   
//   }
// })

// export const counterSlice = createSlice({
//   name: 'counter',
//   initialState,

//   reducers: {
//     setSearch: (state, action) => {
//       state.searchInp = action.payload
//     }
//   },

//   extraReducers: (builder) => {
//     builder
//       .addCase(getdata.pending, (state) => {
//         state.isLoading = true
//       })
//       .addCase(getdata.fulfilled, (state, action) => {
//         state.isLoading = false
//         state.Data = action.payload.data
//       })
//       .addCase(getdata.rejected, (state) => {
//         state.isLoading = false
//       })
//       .addCase(deleteData.pending, (state) => {
//         state.isDeleting = true
//       })
//       .addCase(deleteData.fulfilled, (state) => {
//         state.isDeleting = false
//       })
//       .addCase(deleteData.rejected, (state) => {
//         state.isDeleting = false
//       })
//   }
// })

// export const { setSearch } = counterSlice.actions

// export default counterSlice.reducer