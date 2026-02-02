import editIcon from '../svgs/edit.svg'
import deleteIcon from '../svgs/delete.svg'

const Task = (props) => {
    return (
        <div className='mx-5 flex justify-between items-center hover:bg-gray-50 rounded-xl cursor-pointer'>
            <div className='flex flex-1 justify-center items-center w-full'>
                <input type="checkbox" checked={props.isCompleted} onChange={() => props.onToggle(props.id)} className="w-5 h-5 ml-5 accent-blue-500 cursor-pointer" id={props.id} />
                {/*
                    🧠 Key React Rules to Remember
                        ❌ Never mutate props
                        ✅ State lives in the highest common parent
                        ✅ Child components emit events, parents update state
                        ✅ Checkboxes use checked, not value
                */}
                <label className={`p-5 flex-1 cursor-pointer ${props.isCompleted?'line-through':''}`} htmlFor={props.id}>{props.task}</label>
            </div>

            <div className='flex justify-center items-center gap-2'>
                <img onClick={() => props.onEdit(props)} className='size-5 cursor-pointer' src={editIcon} alt="" />
                <img onClick={() => props.onDelete(props.id)} className='size-7 cursor-pointer' src={deleteIcon} alt="" />
            </div>
        </div>
    )
}

export default Task