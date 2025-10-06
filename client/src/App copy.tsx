import { useEffect, useRef, useState, useCallback, Fragment  } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import apiService from './services/api.service'
import {Task} from './types/taskTypes'
import {Filters} from './types/filters'



function App() {
  const [count, setCount] = useState(0)
    
  type MyTaskRenderProps = {
    tasks: Task[];
  };
    // 1. Initialize state to hold your data
    const [data, setData] = useState(null);
    const [isActivateTask, setIsActivateTask] = useState(false);
    const [isNewTask, setIsNewTask] = useState(false);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    // const [taskItems, setTaskItems] = useState<Task[] | null>(null);
    const [taskItems, setTaskItems] = useState<Task[]>([]); // no null
    
    const [hiddenButtons, setHiddenButtons] = useState<Set<string>>(new Set());
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [newTaskDescription, setNewTaskDescription] = useState('');
    const [newTaskImportance, setnewTaskImportance] = useState(1);
    const inputRef = useRef<HTMLInputElement>(null);
    const textAreaRef = useRef<HTMLTextAreaElement>(null);
    const importancetRef = useRef<HTMLInputElement>(null);
    const [openIds, setOpenIds] =  useState<string[]>([]);
    
    //FILTER:
    const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);
    const [selectedImportances, setSelectedImportances] = useState<number[]>([]);
    const [selectedFreeText, setSelectedFreeText] = useState("");
    const [debouncedFreeText, setDebouncedFreeText] = useState("");

    //CONSTANTS:
    const totalCols = taskItems.length + 1; // +1 for toggle column
    const INITIAL: Filters = { importances: [], statuses: [], freeText: "" };
    const importances = [1,2,3,4] 

    useEffect(() => {
      const t = setTimeout(() => setDebouncedFreeText(selectedFreeText), 300);
      return () => clearTimeout(t);
    }, [selectedFreeText]);

    useEffect(() => {
      // Whenever isNewTask becomes true, focus the input
      if (newTaskDescription && textAreaRef.current) {
        textAreaRef.current.focus();
      }
    }, [newTaskDescription]);

    useEffect(() => {
      // Whenever isNewTask becomes true, focus the input
      if (newTaskTitle && inputRef.current) {
        inputRef.current.focus();
      }
    }, [newTaskTitle]);
    useEffect(() => {
      // Whenever isNewTask becomes true, focus the input
      if (newTaskImportance && importancetRef.current) {
        importancetRef.current.focus();
      }
    }, [newTaskImportance]);


    // 2. Fetch data when the component first mounts
    useEffect(() => {
      // Example: Replace with your real API endpoint
      fetch('http://localhost:3001/api/task/getTasks')
        .then(response => {
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          return response.json();
        })
        .then(jsonData => {
         // setData(jsonData);
          console.log('jsonData:=============>', jsonData);
          setLoading(false);
          setTaskItems(jsonData)
        })
        .catch(err => {
          setError(err.message);
          setLoading(false);

        });
    }, []);

    // Hide button for a specific task by ID
    function hideButton(taskId: string) {
      setHiddenButtons(prev => {
        // Create a copy of the previous Set and add the current taskId
        const updated = new Set(prev);
        updated.add(taskId);
        return updated;
      });
    }
    function showButton(taskId: string) {
      setHiddenButtons(prev => {
        // Create a copy of the previous Set and add the current taskId
        const updated = new Set(prev);
        updated.delete(taskId);
        return updated;
      });
    }

    function handleNewTaskTitle(event: any) {
      console.log('  setNewTaskTitle(event.target.value);',event.target.value);
      +
      setNewTaskTitle(event.target.value);
    }
    function handleNewTaskImportance(event: any) {
      setnewTaskImportance(event.target.value);
    }

    const isOpen = useCallback((id?: string) => !!id && openIds.includes(id), [openIds]);
    const allowMultiple = false
    const toggle = useCallback((id: string) => {
          setOpenIds((prev: string[]) => {
            const open = prev.includes(id);
            if (allowMultiple) return open ? prev.filter(x => x !== id) : [...prev, id];
            return open ? [] : [id];
          });
        }, [allowMultiple]);





    // useEffect(() => {
    //   // side-effect reacts to state changes
    //   (async () => {
    //     await apiService.filterTasks(selectedImportances);
    //   })();
    // }, [selectedImportances]);


    const toggleImportances =  (tag: number)=>{
      setSelectedImportances((prev)=>
        prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
      )
    }

    //     useEffect(() => {
    //   // side-effect reacts to state changes
    //   (async () => {
    //     await apiService.filterTasks(selectedImportances);
    //   })();
    // }, [setSelectedStatuses]);

    const toggleFreeText = (txt: string)=>{
      setSelectedFreeText(txt)
    }

    const statuses = ['New', 'Done', 'failed']  
    const toggleStatuses = (tag: string)=>{
      setSelectedStatuses((prev)=>
        prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    )}
    
    useEffect(() => {
  const ac = new AbortController();
  (async () => {
    const filters = {
      importances: selectedImportances,
      statuses: selectedStatuses,
      freeText: debouncedFreeText,
    };
    const ans = await apiService.filterTasks(filters, { signal: ac.signal });
    console.log('ans===================filterTasks================>',ans);
    setTaskItems(ans)
  })();
  return () => ac.abort();
}, [selectedImportances, selectedStatuses, debouncedFreeText]);
    
const handleNewTaskDescription = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
  setNewTaskDescription(e.target.value);
};
const handleNewTaskDescription2 = (value: string) => {
  setNewTaskDescription(value);
};
function MyTaskRender({ tasks }: MyTaskRenderProps) {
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
            {!hiddenButtons.has(task._id!) && (<button id={`btn_${task._id}`} onClick={() => activateTask(task._id!, task.status)}  className={ task.status === "done" ? "status-done":'status-failed'}>
              {task.triesCount ? (task.status==='failed'? 'Retry' :'Delete'): "Start "}
            </button>)}
            </td>
          </tr>
              { open && (
                        <tr   style={{backgroundColor: "#f2f4f7", color: 'black', textAlign:'start', padding: '2vw'}}  className="border-b">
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

function changeStatus(status: string, task_id: string) {
  setTaskItems(prev =>  prev.map(t => String(t._id) === String(task_id) ? { ...t, status } : t )
  );
}


const  activateTask = async(task_id: string,status: string)=> {
  console.log('status=====================================>',status);
  
  if(status=='new'||status=='failed'){
    setIsActivateTask(true)
    hideButton(task_id);
    changeStatus('running',task_id)
    console.log('task_id:',task_id);
    const data = {task_id}
    const updatedTask = await apiService.activateTask(data)
    console.log('updatedTaskTask created:', updatedTask);
    handleTaskUpdate (updatedTask)  // to render the new Task
    showButton(updatedTask._id!)
  }else if(status=='done'){
      console.log('status========================>Delete');
      setIsActivateTask(true)
      hideButton(task_id);
      changeStatus('running',task_id)
      console.log('task_id:',task_id);
        fetch('http://localhost:3001/api/task/deleteTask', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({task_id}),
        })
          .then((response) => {
            return response.json();
          })
          .then((data) => {
            console.log('  data  deleted================================>:', data);
            if(data.acknowledged){
              setTaskItems((prevTasks: Task[]) => {
                return prevTasks.filter((task: Task)=>{
                    return task._id !== task_id
                })
              })
            }
        })
          .catch((error) => {
            console.error('Error creating task:', error);
          });
  }
}

// render the new Task
function handleTaskUpdate(updatedTask: Task) {
  setTaskItems((prevTasks) => {
    if (!prevTasks) return [updatedTask]; 
    // If `prevTasks` is null, start a new array
    // Map over the old tasks array and replace
    // the one that has the same _id with updatedTask
    return prevTasks.map((t) => {
      return t._id === updatedTask._id ? updatedTask : t;
    });
  });
}



function renderTaskList() {
  // If `taskItems` is null or empty, return a message
  // if (!taskItems || taskItems.length === 0) {
  //   return <div>No tasks available.</div>;
  // }
  // Otherwise, render the MyTaskRender component
  return <MyTaskRender tasks={taskItems}  />;
}

async function onCreateNewTask(){
  console.log('onCreateNewTask - newTaskImportance:', +newTaskImportance);
  const newTask:Task = {
    title: newTaskTitle,
    status: 'new',
    description: newTaskDescription,
    importance: +newTaskImportance,
    createdAt: Date.now(),
    lastTriedAt:null,
    triesCount: 0,
    doneAt:null,
    errors: []
  }
  console.log('onCreateNewTask - newTask=================================>',newTask);
  
  const ans = await apiService.createTask(newTask)
  console.log('onCreateNewTask====>:',ans);
  setTaskItems(prevTasks => [ans, ...prevTasks]);
  //<================================================================================================================================
  setIsNewTask(false)
  //createNewTask()
}

  function createNewTask(){
    setIsNewTask((prevIsNewStack)=>{
      return !prevIsNewStack
    })
  }
  function cancelNewTask(){
    setIsNewTask(false)
  }
// setIsNewTask(true)

  return (
    <>
    <div className='my-bgc'>
      <h1 style={{color:'black'}}>My Tasks</h1>
      <div className="card">
        {/* <MyTaskRender tasks={taskItems!} /> */}
        <div>
          <div style={{display:'flex', justifyContent:'space-between'}}>
            <button style={{backgroundColor:'#3466d5'}}>Generate Tasks</button>
            <button style={{backgroundColor:'#c32d00'}}>Clear Tasks</button>
            {!isNewTask?<button style={{ backgroundColor: '#54b354' }} onClick={createNewTask}> Create New Task</button>:<button style={{ backgroundColor: '#54b354' }} onClick={cancelNewTask}>Cancel</button>}
            <button style={{backgroundColor:'#f9c403'}}>Stop Task Worker</button>
          </div>
          <div  className="filters-container" style={{ color:'black'}}>
            <div  className="filters">Filters: 
              <span className="filter"> Importance
                  {importances.map((tag, idx)=>(
                <label>
                  <input 
                    key ={idx}
                    style={{ colorScheme: "light" }}
                    type="checkbox"
                    checked ={selectedImportances.includes(tag)}
                    onChange={()=>toggleImportances(tag)}
                    />
                {tag}
                </label>
                  )
                )}
              </span>|
              <span className="filter">
                <label>Filter by text    </label>
                <input type="text" className="filte-free-text" style={{ colorScheme: "light" }}  onChange={(e) => toggleFreeText(e.target.value)} placeholder='search for a title'/>
              </span> | 
                <span className="filter">
                <label>Status </label>
                  {statuses.map((tag)=>(
                  <label>
                    <input 
                      style={{ colorScheme: "light" }}
                      type="checkbox"
                      checked ={selectedStatuses.includes(tag)}
                      onChange={()=>toggleStatuses(tag)}
                      />
                  {tag}
                </label>
                  )
                )}
                </span>
            </div>
          </div>
        {renderTaskList()}
        </div>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
    </div>
    </>
  )
}

export default App
