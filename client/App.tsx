import { useEffect, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import serviceApiService from './services/service.api.service'
import {Task} from './types/taskTypes'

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
    const [newTaskImportance, setnewTaskImportance] = useState(1);
    const inputRef = useRef<HTMLInputElement>(null);
    const importancetRef = useRef<HTMLInputElement>(null);
    const [openIds, setOpenIds] = useState([]);
    const totalCols = taskItems.length + 1; // +1 for toggle column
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
    const toggle=(id)=>{
      setOpenIds(prev => {
            const open = prev.includes(id);
            if (allowMultiple) return open ? prev.filter(x => x !== id) : [...prev, id];
            return open ? [] : [id];
      });
    }

function MyTaskRender({ tasks }: MyTaskRenderProps) {
  return (
    <div>
    <table style={{ border: '2px inset #cecfd1', borderCollapse: 'collapse' }}>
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
          <td   className='td-class'>Task title: <input className='input-first-new-task' type="text"   id="name"   value={newTaskTitle}     ref={inputRef}  onChange={handleNewTaskTitle} /> </td>
          <td className='border-class td-class'   colSpan={3} > <span>Importance: </span> <input className='input-second-new-task' type="number" value={newTaskImportance}  ref={importancetRef}   onChange={handleNewTaskImportance}  /></td>
          <td className='title-class border-class th-class ' ><button type='submit'  className={'blue-class'}   onClick={()=>onCreateNewTask()}  >save</button>
          </td>
          </tr>)}
        {tasks.map((task) => (
          <tr key={task._id} id={`task_${task._id}`} style={{ border: '2px inset #cecfd1',color:'black',fontWeight:'600 ' }}>
            <td  className='title-class border-class'>
                <button  onClick={() => toggle(task._id)}>{task.title}</button>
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
               {open && (
                        <tr className="border-b">
                          <td colSpan={totalCols} className="px-4 pb-4">
                            xxxxxxxxxxxxx
                            <div id={panelId} role="region" aria-labelledby={btnId}
                                  className="mt-1 rounded-2xl border bg-white p-4 shadow-sm transition-all duration-200">
                                  yyyyyyyyyyyyyy
                          
                            </div>
                          </td>
                        </tr>
                      )}
        ))}
      </tbody>
    </table>

    </div>
  );
}

function changeStatus(status: string, task_id: string) {
  setTaskItems(prev =>  prev.map(t => String(t._id) === String(task_id) ? { ...t, status } : t )
  );
}

// function changeStatus(status:string,task_id: string){
//   setTaskItems((prevTasks) => {
//     if (!prevTasks) return null;
//     return prevTasks.map((task) => {
//       if (task._id === task_id) {
//         return { ...task, status: status };
//       } 
//       return task;
//     });
//   });
// }


function activateTask(task_id: string,status: string) {
  console.log('status=====================================>',status);
  
  if(status=='new'||status=='failed'){
      setIsActivateTask(true)
  hideButton(task_id);
  changeStatus('running',task_id)
  console.log('task_id:',task_id);
    fetch('http://localhost:3001/api/task/1234/start/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({task_id}),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then((updatedTask: Task) => {
        console.log('updatedTaskTask created:', updatedTask);
        handleTaskUpdate (updatedTask)  // to render the new Task
        showButton(updatedTask._id!)
      })
      .catch((error) => {
        console.error('Error creating task:', error);
      });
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
          // console.log('response=== response.json();=============>',response.json())
            // response.acknowledged?   setTaskItems(prevTasks => {
            //     return prevTasks.filter(task=>{
            //         return task._id !== task_id
            //     }

            // })

      //             return prevTasks.map((t) => {
      // return t._id === updatedTask._id ? updatedTask : t;
    //});
           // handleTaskUpdate (updatedTask) 
       //     if (!response.ok) {
       //       throw new Error(`HTTP error! Status: ${response.status}`);
       //     }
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
         //   handleTaskUpdate (updatedTask)  // to data the new Task
        //    showButton(updatedTask._id!)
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


// function createTask(task: Task) {
//   console.log('the renderTask:', task);
//   return (
//   <>
//       <td style={{ border: '1px solid black', padding: '8px' }}>
//         {task.title}
//       </td>
//       <td style={{ border: '1px solid black', padding: '8px' }}>
//         {task.importance}
//       </td>
//       <td style={{ border: '1px solid black', padding: '8px' }}>
//         <span id={`status_${task._id}`}>{task.status}</span>
//       </td>
//       <td style={{ border: '1px solid black', padding: '8px' }}>
//         <span id={`tries_${task._id}`}>{task.triesCount}</span>
//       </td>
//       <td style={{ border: '1px solid black', padding: '3px' }}>
//       <button id={`btn_${task._id}`} onClick={() => activateTask(task._id)}>
//         {task.triesCount ? "retry " : "start "}task
//       </button>
//       </td>
//   </>
//   )
// }


function renderTaskList() {
  // If `taskItems` is null or empty, return a message
  if (!taskItems || taskItems.length === 0) {
    return <div>No tasks available.</div>;
  }
  // Otherwise, render the MyTaskRender component
  return <MyTaskRender tasks={taskItems}  />;
}

async function onCreateNewTask(){
  console.log('onCreateNewTask:',newTaskTitle, newTaskImportance);
  const newTask:Task = {
    title: newTaskTitle,
    status: 'new',
    description: 'New task',
    importance: newTaskImportance,
    createdAt: Date.now(),
    lastTriedAt:null,
    triesCount: 0,
    doneAt:null,
    errors: []
  }
  const ans = await serviceApiService.createTask(newTask)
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
          <div style={{display:'flex',color:'black'}}>
            Fillers: Importance | Fillers by text | Status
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
