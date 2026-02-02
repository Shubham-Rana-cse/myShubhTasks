import Task from './Task'
import {useState, useEffect} from 'react'
import { v4 as uuidv4 } from 'uuid';

const Panel = () => {
    /* const [todos, setTodos] = useState([]) */    //DUE TO STRICT MODE LOCAL STORAGE IS NOT IMPLEMENTED PROPERLY WE REMOVE Load On Mount AS COMMENTED BELOW
    
    //Initialize state directly from localStorage
    const [todos, setTodos] = useState(() => {
        return JSON.parse(localStorage.getItem('todos')) || []
    })

    const [newTask, setNewTask] = useState('')
    const [editId, setEditId] = useState(null)

    const [showFinished, setshowFinished] = useState(true)

    /*
    ✅ What is localStorage

        -> localStorage is a browser storage that lets you save data permanently.
        -> Stores key–value pairs
        -> Data stays even after refresh / tab close / browser restart
        -> Stores strings only
        -> Size ~ 5–10 MB
        -> Belongs to the user’s browser (not a database)

        Example:

        localStorage.setItem('name', 'Alex')
        localStorage.getItem('name') // "Alex" 
    */

    /* 
    useEffect(() => {   //load todos on mount from localstorage
        let savedTodos = JSON.parse(localStorage.getItem('todos'))      //JSON.parse(...) ==> Converts string to JS array
        if(savedTodos)
            setTodos(savedTodos);
    }, [])
    */

    useEffect(() => { 
        localStorage.setItem('todos', JSON.stringify(todos))    // JSON.stringify(...) ==> Converts JS array to string
    }, [todos])     //Save todos whenever they change


    /* 
    Reason it feels like localStorage isn’t working:

    🔴 Root cause (very common)

        You’re running the app in React StrictMode (default in dev).

        ➡️ useEffect(() => {}, []) runs TWICE in development
        So:

        load runs

        then save runs immediately with []

        overwrites localStorage with empty array


        EITHER WE CAN REMOVE <Strictmode> OR WE CAN DO CHANGES IN OUR LOGIC IN Panel.jsx TO MAKE THINGS SOOTHER IN DEV. ALSO
    */

    

    const handleAdd = ()=>{
        if (!newTask.trim()) return     //avoids inserting unecessary white spaces

        if(editId){     //if there is something to edit
            setTodos(prev => prev.map(task =>
                task.id === editId ? {...task,task: newTask} : task
            ))
            setEditId(null)
        }

        else{   //nothing to edit
            setTodos([...todos, {id: uuidv4(), task: newTask, isCompleted: false}])
        }

        setNewTask('')
        /* console.log(todos) */
    }

    const handleChange = (e)=>{
        setNewTask(e.target.value)
        /* console.log(e.target.value) */
        /* console.log(todos) */
    }

    const toggleTask = (id)=>{
        setTodos(
            prev => prev.map(task =>
            task.id === id
            ? {...task,isCompleted: !task.isCompleted}
            :task
            )
        )
        /* OR
        let index = todos.findIndex(item => {
            return item.id === id;
        })

        let newTodos = todos;
        newTodos[index].isCompleted = !newTodos[index].isCompleted;
        setTodos(newTodos) */
        /* console.log("done") */
    }

    const deleteTask = (id)=>{
        setTodos(prev => prev.filter(task => task.id !== id))   //filter returns a new array which elements passing the defined test conditions
        /* 
        prev => ... is an arrow function

        IN FULL FORM

        (prev) => {
            return ...
        }

        means prev => prev.filter(task => task.id !== id) is a single arrow function and return a new array eventually caught by setTodos and hence changing the state
        */
    }

    const startEdit = (task) => {
        setNewTask(task.task)   //put oldtext in input
        setEditId(task.id)  //remember which task while handling add
    }

    const toggleFinished = () =>{
        setshowFinished(!showFinished)
        console.log(showFinished)
    }

    return (
        <main className='m-5 rounded-xl bg-white min-h-[40vh] lg:m-10'>
            <header className='font-bold text-2xl p-5'>
                To-Do List
            </header>

            <div className='bg-[#edeef0] mx-4 mb-4 rounded-3xl flex justify-between'>
                <input className='bg-transparent p-3 flex-1 rounded-3xl outline-none' placeholder='Add your tasks here...' value={newTask} type="search" name="newTask" onChange={handleChange}/>
                <button onClick={handleAdd} className='bg-orange-600 p-3 rounded-3xl w-[10vw] min-w-20'>Add</button>
            </div>

            <div className='m-5 flex gap-5 items-center text-red-400'>
                    <input onChange={toggleFinished} type="checkbox" checked={showFinished} className="w-5 h-5 ml-5 accent-blue-500 cursor-pointer" id='showCompleted'/>
                    <label htmlFor='showCompleted' className='cursor-pointer'>Show Completed Tasks</label>
            </div>

            <section>
                {
                    todos.length === 0 && <div className='flex justify-center mt-6 text-lg text-gray-500'> No Task Scheduled Yet</div>
                }

                {
                    todos.map(item => {
                        return (showFinished || !item.isCompleted) && <Task key={item.id} id={item.id} task={item.task} isCompleted={item.isCompleted} onToggle={toggleTask} onEdit={startEdit} onDelete={deleteTask}/>
                    })
                    /*
                        🧠 Key React Rules to Remember
                            ❌ Never mutate props
                            ✅ State lives in the highest common parent
                            ✅ Child components emit events, parents update state
                            ✅ Checkboxes use checked, not value
                    */
                }
            </section>
        </main>
    )
}

export default Panel