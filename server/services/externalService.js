//const {taskService} = require('./taskService')


var isWorkerOn = false;

function execute(task) {
  console.log("execute is running!");
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.5) {
        resolve(parseInt(Math.random() * 100));
      } else {
        if (Math.random() <= 0.5) {
          reject("High Temperature");
        } else if (Math.random() < 0.3) {
          reject("Device is offline");
        } else if (Math.random() < 0.2) {
          reject("Device is not connected");
        } else if (Math.random() < 0.1) {
          reject("Engine is off");
        }
      }
      // TODO: Add more random errors if desired
    }, 5000);
  });
}


// async function runWorker() { 
//   // The isWorkerOn is toggled by the button: "Start/Stop Task Worker" 
//   if (!isWorkerOn) return
//     var delay = 5000
//     try {
//       const task = await taskService.getNextTask() 
//       if (task) { 
//         try {
//           await taskService.performTask(task) } 
//           catch (err) {
//             console.log(`Failed Task`, err) }
//             finally { delay = 1 } 
//           } else {
//             console.log('Snoozing... no tasks to perform') } 
//       } catch(err) {
//             console.log(`Failed getting next task to execute`, err) 
//       }
//       finally {
//             setTimeout(runWorker, delay) 
//       } 
// }

        

module.exports = { execute };
