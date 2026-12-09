import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from './Store/Store'
import type { User } from './Store/Redux'
import { getdata, addData, deleteData, editData } from './Store/Redux'

const Home = () => {
  const { Data } = useSelector((store: RootState) => store.counter)
  const dispatch = useDispatch<AppDispatch>()

  const [openAddModal, setOpenAddModal] = useState(false)
  const [openEditModal, setOpenEditModal] = useState(false)
  const [idx, setIdx] = useState(0)

  const [nameinp, setnameinp] = useState('')
  const [ageinp, setageinp] = useState('')
  const [statusinp, setstatusinp] = useState(true)

  useEffect(() => {
   dispatch(getdata())
  }, [dispatch])

  const handleEdit = (user) => {
    setnameinp(user.name)
    setageinp(user.age)
    setstatusinp(user.status)
    setIdx(user.id)
    setOpenEditModal(true)
  }

  const handleAdd = (e: any) => {
    e.preventDefault()

    const newUser = {
      name: e.target.name.value,
      age: e.target.age.value,
      status: e.target.status.value === 'true'
    }

    dispatch(addData(newUser))
    setOpenAddModal(false)
  }

  const handleSave = (e: any) => {
    e.preventDefault()

    const newUser: User = {
      id: idx,
      name: e.target.name.value,
      age: e.target.age.value,
      status: e.target.status.value === 'true'
    }

    dispatch(editData(newUser))
    setOpenEditModal(false)
  }

  return (
   <div className="p-6">
  <button onClick={() => setOpenAddModal(true)} className="mb-5 rounded bg-green-600 px-5 py-2 text-white">
    Add User
  </button>

  <div className="overflow-x-auto">

   <table className="w-full border border-gray-400 text-left">
  <thead className="bg-gray-200">
    <tr>
   <th className="border p-3">Name</th>
   <th className="border p-3">Age</th>
   <th className="border p-3">Status</th>
   <th className="border p-3">Actions</th>
    </tr>
  </thead>

  <tbody>
    {Data.map((e) => (
   <tr key={e.id}>
  <td className="border p-3">{e.name}</td>
  <td className="border p-3">{e.age}</td>
  <td className="border p-3">{e.status ? 'Active' : 'Inactive'}</td>
  <td className="border p-3">
    <div className="flex gap-2">
   <button onClick={() => handleEdit(e)} className="rounded bg-blue-500 px-3 py-1 text-white">
  Edit
   </button>
   <button onClick={() => dispatch(deleteData(e.id))}  className="rounded bg-red-500 px-3 py-1 text-white">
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
   <form onSubmit={handleAdd} className="w-full max-w-md rounded bg-white p-5">
  <h2 className="mb-4 text-xl font-bold">Add User</h2>

  <div className="flex flex-col gap-3">
    <input name="name" placeholder="Name" required className="rounded border p-2" />
    <input name="age" type="text" placeholder="Age" required className="rounded border p-2" />
    <select name="status" className="rounded border p-2">
   <option value="true">Active</option>
   <option value="false">Inactive</option>
    </select>
  </div>

  <div className="mt-4 flex gap-2">
    <button type="submit" className="rounded bg-green-600 px-4 py-2 text-white">Add</button>
    <button type="button" onClick={() => setOpenAddModal(false)} className="rounded bg-gray-400 px-4 py-2 text-white">Cancel</button>
  </div>
   </form>
    </div>
  )}

  {openEditModal && (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
   <form onSubmit={handleSave} className="w-full max-w-md rounded bg-white p-5">
  <h2 className="mb-4 text-xl font-bold">Edit User</h2>

  <div className="flex flex-col gap-3">
    <input defaultValue={nameinp} name="name" placeholder="Name" required className="rounded border p-2" />
    <input defaultValue={ageinp} name="age" type="text" placeholder="Age" required className="rounded border p-2" />
    <select defaultValue={statusinp} name="status" className="rounded border p-2">
   <option value="true">Active</option>
   <option value="false">Inactive</option>
    </select>
  </div>

  <div className="mt-4 flex gap-2">
    <button type="submit" className="rounded bg-blue-500 px-4 py-2 text-white">Save</button>
    <button type="button" onClick={() => setOpenEditModal(false)} className="rounded bg-gray-400 px-4 py-2 text-white">Cancel</button>
  </div>
   </form>
    </div>
  )}
   </div>
  )
}

export default Home