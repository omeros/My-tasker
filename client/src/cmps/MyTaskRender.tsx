import { Fragment  } from 'react'
import {Task} from '../types/taskTypes'


export function MyTaskRender(  {
    tasks,
    isNewTask,
    newTaskTitle,
    newTaskDescription,
    inputRef,
    textAreaRef,
    importancetRef,
    newTaskImportance,
    handleNewTaskTitle,
    handleNewTaskDescription,
    handleNewTaskImportance,
    onCreateNewTask,
    hiddenButtons,
    isOpen,
    toggle,
    totalCols,
    onActivateTask
}: {
    tasks: Task[];
    isNewTask: boolean;
    newTaskTitle: string;
    newTaskDescription: string;
    inputRef: React.RefObject<HTMLInputElement>;
    textAreaRef: React.RefObject<HTMLTextAreaElement>;
    importancetRef: React.RefObject<HTMLInputElement>;
    newTaskImportance: number;
    handleNewTaskTitle: (e: React.ChangeEvent<HTMLInputElement>) => void;
    handleNewTaskDescription: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    handleNewTaskImportance: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onCreateNewTask: () => void;
    hiddenButtons: Set<string>;
    isOpen: (id?: string) => boolean;
    toggle: (id: string) => void;
    totalCols: number;
    onActivateTask: (taskId: string, status: string) => void; 
})  {
    
  return (
    <div>
    <table style={{ border: '1px solid #cecfd1', borderCollapse: 'collapse' }}>
        <thead>
            <tr style={{backgroundColor:'#5C8190'}}>
            <th style={{ border: '1px solid black', padding: '1vw', width:'35vw',textAlign:'start'}}>Title </th>
            <th className={'th-class'} >Importance</th>
            <th className={'th-class'} >Status</th>
            <th className={'th-class'} >Tries Count</th>
            <th className={'th-class'} >Actions</th>
        </tr>
        </thead>
    <tbody>
        {isNewTask&&(<tr className={'border-class new-task-row'} >
        <td   className='td-class'>
            <div>
                Task title:
                <input className='input-first-new-task' type="text"   id="name"   value={newTaskTitle}     ref={inputRef}  onChange={handleNewTaskTitle} />     
            </div> 
            <div>
                Description:  <textarea   dir="ltr"  style={{ direction: 'ltr', textAlign: 'left' }}   id="name"  className="input-first-new-task"  value={newTaskDescription}   onChange={handleNewTaskDescription}  ref={textAreaRef} />
            </div>
            </td>
            <td className='border-class td-class'   colSpan={3} > <span>Importance: </span> <input className='input-second-new-task' type="number" value={newTaskImportance}  ref={importancetRef}   onChange={handleNewTaskImportance}  /></td>
            <td className='title-class border-class th-class ' ><button type='submit'  className={'blue-class'}   onClick={()=>onCreateNewTask()}  >save</button>
            </td>
            </tr>)}
        {tasks.map((task: Task, idx: number) => {
        const open = isOpen(task._id)
        return  (
        <Fragment  key={task._id}>
            <tr id={`task_${task._id}`} className={ idx % 2 === 1 ? 'double-row' : undefined} style={{ border: '2px solid #cecfd1',color:'black',fontWeight:'600 ' }}>
            <td  className='title-class border-class'>
                <button style={{ color: 'black'}}  onClick={() => {if (!task._id) return;toggle( task._id)}}>{task.title}</button>
            </td>
            <td  className={'border-class'} >
                {task.importance}
            </td>
            <td  className={'border-class'}>
                <span id={`status_${task._id}`}  className={ task.status === "running" ? "running-status": task.status === "done" ? "running-done" : task.status === "failed" ? "running-failed": ""} >{task.status}</span>
            </td>
            <td  className={'border-class'}>
                <span id={`tries_${task._id}`}>{task.triesCount}</span>
            </td>
            <td className={'border-class'} style={{ height:'4.5vh' }}>
            {!hiddenButtons.has(task._id!) && (<button id={`btn_${task._id}`} onClick={() => onActivateTask(task._id!, task.status)}  className={ task.status === "done" ? "status-done":'status-failed'}>
                {task.triesCount ? (task.status==='failed'? 'Retry' :'Delete'): "Start "}
            </button>)}
            </td>
            </tr>
                { open && (
                        <tr style={{backgroundColor: "#f2f4f7", color: 'black', textAlign:'start', padding: '2vw'}}  className="border-b">
                            <td colSpan={totalCols} className="open-row">                 
                                <div  role="region" className=""  style={{padding: '2vw', backgroundColor: "#e3e4e6ff"}}>
                                    <div>Description:</div>
                                    <div>{task.description}</div>
                                    <div>Errors:</div>
                                    {task.errors?.length ?(
                                    <ul>
                                        {task.errors.map((error,i)=>(
                                            <li key={i}>{error}</li>
                                        ))}
                                    </ul>
                                        ): null }
                                        <div className="description">
                                        <span> Created At: {task.createdAt? new Date(task.createdAt).toLocaleString(): ''}</span>|
                                        <span>LastTried At: {task.lastTriedAt ? new Date(task.lastTriedAt).toLocaleString(): ''}</span>|
                                        <span>Done At: {task.doneAt? new Date(task.doneAt).toLocaleString(): ''}</span>
                                        </div>
                                </div>
                            </td>
                        </tr>
                )}
        </Fragment>
        )
    }      
    )
        }
        </tbody>
    </table>

    </div>
  );
}