import React, { useState } from 'react'
import { LuNotepadText } from "react-icons/lu";
import { BsPencil } from "react-icons/bs";
import { FaPlus } from "react-icons/fa6";
import Usestate from '../Usestate';
import { RiDeleteBin6Line } from "react-icons/ri";
const Todolist = () => {
    const[task,settask]=useState('');
    const[tasks,settasks]=useState([]);
    const[error,seterror]=useState('');
    const[success,setsuccess]=useState('')
    const [isEditing, setIsEditing] = useState(false);
    const [editIndex, setEditIndex] = useState(null);


    const handletask=()=>{
        if(task.trim()=='')
        {
            seterror('Please enter a task before adding!')

            
            setTimeout(()=>seterror(''),3000);
            return;
        }
        settasks([...tasks,task]);
        settask('');
        seterror('');
        setsuccess('Your task was added succesfully');
        setTimeout(()=>setsuccess(''),3000);
    };
    const handleEdit = (index) => {
        setIsEditing(true);
        setEditIndex(index);
        settask(tasks[index]);
    };

const handleDelete = (index) => {
  const updatedTasks = tasks.filter((task, taskIndex) => taskIndex !== index);
  settasks(updatedTasks);
  setsuccess('Task deleted!');
  setTimeout(() => setsuccess(''), 3000);
};

  return (
    <div className='shadow-xl bg-blue-300 min-h-screen flex flex-col items-center justify-center'>
         <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">
        <h1 className=' text-xl flex gap-4 ml-[120px] font-bold '>ToDo List<LuNotepadText className='text-4xl'/><BsPencil className='text-xl ml-[-30px] mt-[8px] bg-white'/></h1>
       <div className='relative w-full max-w-md mt-10'>
        <input type='text' placeholder='Add your task' value={task} onChange={(event)=>settask(event.target.value)} className='w-full px-4 py-2 pr-12 rounded-full bg-gray-100 text-gray-700 placeholder-gray-500 focus:outline-none '></input>
        <div className="absolute right-1 top-0 flex items-center h-full" onClick={handletask}>
       <div className=" bg-green-500 hover:bg-green-600 text-black rounded-full p-2 cursor-pointer"><FaPlus  className='font-bold text-xl'/>
       </div>
</div>

       </div>
       {error && (
        <p className="text-red-500 mt-2 text-sm font-medium">{error}</p>
        )}
        {success && (
         <p className="text-green-600 mt-2 text-sm font-medium">{success}</p>
        )}

        <ul className="mt-4 space-y-2 w-full max-w-md">
  {tasks.map((item, index) => (
    <li
      key={index}
      className="bg-gray-100 px-4 py-2 rounded-lg text-gray-800 flex justify-between items-center shadow-sm">
      <span className="font-medium">{item}</span>
      <div className="flex gap-3">
        <BsPencil
          className="text-gray-600 hover:text-blue-500 cursor-pointer"
          onClick={() => handleEdit(index)}
        />
        <RiDeleteBin6Line
          className="text-gray-600 hover:text-red-500 cursor-pointer"
          onClick={() => handleDelete(index)}
        />
      </div>
    </li>
  ))}
</ul>

    </div>
    </div>
  )
}

export default Todolist