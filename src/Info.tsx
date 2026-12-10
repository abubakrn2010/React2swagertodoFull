
import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import axios from 'axios'

const Info = () => {
  const { id } = useParams()
  const [data, setData] = useState<any>(null)

  const api = 'https://to-dos-api.softclub.tj/api/todos'

  async function getInfo() {
    try {
      const { data } = await axios.get(api + '/' + id)
      setData(data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getInfo()
  }, [id])

  if (!data) {
    return <h1>Loading...</h1>
  }

  return (
    <div className="p-10">
      <h1 className="mb-5 text-3xl font-bold">Todo Information</h1>

      <div className="rounded-xl border p-5">
        <h2><b>ID:</b> {data.id}</h2>
        <h2><b>Name:</b> {data.name}</h2>
        <h2><b>Description:</b> {data.description}</h2>
        <h2><b>Status:</b> {data.isCompleted ? 'Completed' : 'Not completed'}</h2>
        <h2><b>Priority:</b> {data.priority}</h2>
        <h2><b>Due Date:</b> {data.dueDate || 'No date'}</h2>

        <h2 className="text-xl font-bold">Owner Information</h2>
        <h2><b>User ID:</b> {data.owner?.id}</h2>
        <h2><b>User Name:</b> {data.owner?.name}</h2>

        <h2 className="mb-3 text-xl font-bold">Images</h2>

        <div className="flex flex-wrap gap-3">
          {data.images?.map((el: any) => (
            <img
              key={el.id}
              src={el.url}
              alt="Todo"
              className="h-32 w-32 rounded-lg object-cover"
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Info
