
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState2, AppDispatch2 } from './Store/Store2'
import type { Todo } from './Store/Redux2'
import { getdata, addData, editData, deleteData } from './Store/Redux2'

const About = () => {
  const { Data } = useSelector((store: RootState2) => store.todos)
  const dispatch = useDispatch<AppDispatch2>()

  const [openAddModal, setOpenAddModal] = useState(false)
  const [openEditModal, setOpenEditModal] = useState(false)
  const [idx, setIdx] = useState(0)

  const [nameinp, setnameinp] = useState('')
  const [descriptioninp, setdescriptioninp] = useState('')
  const [statusinp, setstatusinp] = useState(false)

  useEffect(() => {
    dispatch(getdata())
  }, [dispatch])

  const handleEdit = (todo: Todo) => {
    setnameinp(todo.name)
    setdescriptioninp(todo.description)
    setstatusinp(todo.isCompleted)
    setIdx(todo.id)
    setOpenEditModal(true)
  }

  const handleAdd = (e: any) => {
    e.preventDefault()

    const formdata = new FormData()
    formdata.append('Name', e.target.name.value)
    formdata.append('Description', e.target.description.value)
    formdata.append('IsCompleted', e.target.status.value)
    formdata.append('UserId', e.target.userId.value)
    formdata.append('Images', e.target.image.files[0])


    dispatch(addData(formdata))
    setOpenAddModal(false)
    e.target.reset()
  }

  const handleSave = (e: any) => {
    e.preventDefault()

    const newTodo: Todo = {
      id: idx,
      name: e.target.name.value,
      description: e.target.description.value,
      isCompleted: e.target.status.value === 'true',
    }

    dispatch(editData(newTodo))
    setOpenEditModal(false)
  }

  return (
   <div className="min-h-screen bg-gray-100 p-4 md:p-8">
     <div className="mx-auto max-w-6xl">
   <div className="mb-6 flex justify-between">
     <button onClick={() => setOpenAddModal(true)} className="rounded-lg bg-green-600 px-5 py-3 text-white">
   + Add Todo
     </button>
   </div>

     <div className="w-full overflow-x-auto rounded-xl shadow-md">
   <table className="w-full border-collapse bg-white text-left">
     <thead className="bg-gray-100">
   <tr>
     <th className="p-4">Image</th>
     <th className="p-4">Name</th>
     <th className="p-4">Description</th>
     <th className="p-4">Status</th>
     <th className="p-4">Actions</th>
   </tr>
     </thead>

     <tbody>
   {Data.map((el) => (
     <tr key={el.id} className="border-t">
   <td className="p-4">
     {el.images?.[0]?.url && (
   <img src={el.images[0].url} className="h-14 w-14 rounded-lg object-cover" />
     )}
   </td>
   <td className="p-4 font-semibold">{el.name}</td>
   <td className="p-4 text-sm">{el.description}</td>
   <td className="p-4">
     <p className={el.isCompleted ? 'font-semibold text-green-600' : 'font-semibold text-red-600'}>
   {el.isCompleted ? 'Completed' : 'Not Completed'}
     </p>
   </td>
   <td className="p-4">
     <div className="flex gap-2">
   <button onClick={() => handleEdit(el)} className="rounded-lg bg-green-600 px-3 py-2 text-white">
     Edit
   </button>
     <button onClick={() => dispatch(deleteData(el.id))} className="rounded-lg bg-red-600 px-3 py-2 text-white">
  Delete
</button>
     </div>
   </td>
     </tr>
   ))}
     </tbody>
   </table>
     </div>

   {openAddModal && (
     <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
   <form onSubmit={handleAdd} className="grid w-full max-w-md gap-4 rounded-xl bg-white p-6">
     <h2 className="text-xl font-bold">Add Todo</h2>
     <input name="name" placeholder="Name" required className="rounded-lg border p-3" />
     <input name="description" placeholder="Description" required className="rounded-lg border p-3" />
     <select name="status" className="rounded-lg border p-3">
   <option value="false">Not Completed</option>
   <option value="true">Completed</option>
     </select>
     <input name="image" type="file" accept="image/*" className="rounded-lg border p-3" />
     <div className="flex gap-3">
   <button type="submit" className="flex-1 rounded-lg bg-green-600 py-3 text-white">Add</button>
   <button type="button" onClick={() => setOpenAddModal(false)} className="flex-1 rounded-lg bg-gray-200 py-3">Cancel</button>
     </div>
   </form>
     </div>
   )}

   {openEditModal && (
     <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
   <form onSubmit={handleSave} className="grid w-full max-w-md gap-4 rounded-xl bg-white p-6">
     <h2 className="text-xl font-bold">Edit Todo</h2>
     <input name="name" defaultValue={nameinp} placeholder="Name" required className="rounded-lg border p-3" />
     <input name="description" defaultValue={descriptioninp} placeholder="Description" required className="rounded-lg border p-3" />
     <select name="status" defaultValue={String(statusinp)} className="rounded-lg border p-3">
   <option value="false">Not Completed</option>
   <option value="true">Completed</option>
     </select>
     <div className="flex gap-3">
   <button type="submit" className="flex-1 rounded-lg bg-green-600 py-3 text-white">Save</button>
   <button type="button" onClick={() => setOpenEditModal(false)} className="flex-1 rounded-lg bg-gray-200 py-3">Cancel</button>
     </div>
   </form>
     </div>
   )}
     </div>
   </div>
  )
}

export default About
