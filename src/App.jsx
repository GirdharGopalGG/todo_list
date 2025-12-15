import { useState } from "react"
import Cards from "./components/card"

function App(){

  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  
  const [tasks,setTask] = useState(()=>
    JSON.parse(localStorage.getItem('TASKS')||'[]')
  )
    
  const submitHandler = (e)=>{
    e.preventDefault()

    setTask((prev)=>{
    const newTasks = [...prev,{title,desc}]
    localStorage.setItem('TASKS',JSON.stringify(newTasks))
    return newTasks
    })
    // const copyTask = [...task]
    // copyTask.push({title,desc})
    // setTask(copyTask)

    setTitle('')
    setDesc('')
  }

  const deleteNote = (index)=>{
    setTask(prev=>{
      const newTasks = prev.filter((_, i) => i !== index)
      localStorage.setItem('TASKS', JSON.stringify(newTasks))
      return newTasks
    })
  }
  
  
  return (
    <>
    <div className="bg-black text-white h-screen overflow-auto md:overflow-hidden px-20 py-10">
      <div className="flex flex-col md:flex-row gap-10">
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} >
        <div className="flex flex-col gap-4">
          <div className="text-4xl mb-4">
            Add Notes
          </div>
          <div>
            <input type="text"
            placeholder="Enter Title"
            value={title}
            onChange={(e)=>setTitle(e.target.value)}
            className="border p-4 text-2xl w-full"
            />
          </div>
          <div>
            <textarea placeholder="Enter Description"
            value={desc}
            onChange={(e)=>setDesc(e.target.value)}

            className="size-52 border text-xl w-full p-4"
            ></textarea>
          </div>
          <div className=" justify-center flex items-center">
            <button className="bg-white text-black rounded-2xl px-4 py-2 hover:bg-slate-50 duration-100 hover:text-slate-900 cursor-pointer active:scale-90">Add Note</button>
          </div>
        </div>
        </form>
        <div className="flex-1  text-4xl mb-4 md:border-l-3 px-4 ">
          <div className=" ">
            Recent Notes
          </div>
          <div className="py-8 flex flex-wrap gap-4 overflow-auto md:max-h-[90vh]  ">
            {tasks.map((task,idx)=>(
              <Cards key={idx} title = {task.title} desc = {task.desc}
              onDelete={()=>deleteNote(idx)}
              />
            ))}
          </div>
        </div>
        </div>
    </div>
    </>
  )
}

export default App