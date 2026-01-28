// dom

const addBtn = document.getElementById("add-task-btn") as HTMLButtonElement
const modal = document.getElementById("modal-overlay") as HTMLElement
const closeBtn = document.getElementById("close-modal-btn") as HTMLButtonElement
const cancelBtn = document.getElementById("cancel-btn") as HTMLButtonElement
const form = document.getElementById("task-form") as HTMLFormElement

const titleInput = document.getElementById("task-title") as HTMLInputElement
const descInput = document.getElementById("task-description") as HTMLInputElement
const priorityInput = document.getElementById("task-priority") as HTMLSelectElement
const dateInput = document.getElementById("task-due-date") as HTMLInputElement

addBtn.onclick=()=>modal.classList.remove("hidden")

closeBtn.onclick = closeModal ;
cancelBtn.onclick = closeModal ;


function closeModal(){
    modal.classList.add("hidden")

    form.reset();
}

//ts

type colum = "todo" | "in-progress" | "completed";

interface Task{
    id:number;
    title:string;
    description:string;
    priority:string;
    date:string;
}

interface Tasks {
    todo:Task[];
    "in-progress":Task[];
    completed:Task[];
}

let tasks:Tasks = 
JSON.parse(localStorage.getItem("tasks") || "null") || {
    todo:[],
    "in-progress":[],
    completed:[],
} 


form.addEventListener("submit" , (e:Event)=>{
    e.preventDefault();
    addTask();
})



function addTask(){
    const task:Task={
        id: Date.now(),
        title: titleInput.value,
        description: descInput.value,
        priority: priorityInput.value,
        date: dateInput.value,
    }
    tasks.todo.push(task);
    save();
    closeModal();
}

function render():void{
    
    ["todo","in-progress","completed"].forEach(col=>{
        const container = document.getElementById(`tasks ${col}`) as HTMLElement;
        container.innerHTML = "";

        const countEl = document.querySelector(`[data-status='${col}'] p`);

        if(countEl)countEl.textContent=`${tasks[col as colum].length} Tasks`;
        tasks[col as colum].forEach(task =>{
            container.innerHTML+=`

            <div
                class="group bg-white rounded-xl p-4 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all duration-200 ring-2 ring-red-100 border-red-200"
                data-task-id="task-${task.id}"
              >
                <!-- Top Bar -->
                <div class="flex items-center justify-between mb-3">
                  <div class="flex items-center gap-2">
                    <span class="w-2 h-2 rounded-full bg-slate-300"></span>
                    <span
                      class="text-[10px] font-medium text-slate-400 uppercase tracking-wider"
                      >#${task.id}</span
                    >
                  </div>
                  <div
                    class="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <button
                      class="edit-btn text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors"
                      data-task-id="task-1768976206449-fupvo25"
                      title="Edit task"
                    >
                      <i
                        class="fa-solid fa-pen text-xs pointer-events-none"
                      ></i>
                    </button>
                    <button onclick="deleteTask('${col}',${task.id})"
                      class="delete-btn text-slate-400 hover:text-red-500 hover:bg-red-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors"
                      data-task-id="task-1768976206449-fupvo25"
                      title="Delete task"
                    >
                      <i
                        class="fa-solid fa-trash-can text-xs pointer-events-none"
                      ></i>
                    </button>
                  </div>
                </div>

                <!-- Title -->
                <h3 class="font-semibold text-slate-800 mb-2 leading-snug">
                  ${task.title}
                </h3>

                <!-- Description -->

                <p
                  class="text-slate-500 text-sm mb-4 leading-relaxed line-clamp-2"
                >
                  ${task.description}
                </p>

                <!-- Tags Row -->
                <div class="flex flex-wrap items-center gap-2 mb-4">
                  <!-- Priority Badge -->
                  <span
                    class="bg-blue-50 text-blue-600 text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1.5 uppercase tracking-wide"
                  >
                    <span class="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    ${task.priority}
                  </span>

                  <span
                    class="bg-red-100 text-red-600 text-[10px] font-semibold px-2 py-1 rounded-full uppercase tracking-wide flex items-center gap-1"
                  >
                    <i class="fa-solid fa-triangle-exclamation"></i>
                    Overdue
                  </span>
                </div>

                <!-- Meta Info -->
                <div
                  class="flex items-center gap-3 text-xs text-slate-400 pb-3 mb-3 border-b border-slate-100"
                >
                  <div class="flex items-center gap-1.5 text-red-500">
                    <i class="fa-regular fa-calendar"></i>
                    <span>Jan 21</span>
                  </div>

                  <div
                    class="flex items-center gap-1.5"
                    title="Created 1/21/2026, 8:16:46 AM"
                  >
                    <i class="fa-regular fa-clock"></i>
                    <span>1m ago</span>
                  </div>
                </div>

                <!-- Action Buttons -->
                <div class="flex flex-wrap gap-2">
                  
                  ${col !== "todo" ? `<button
                    class="status-btn text-[11px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-amber-100 text-amber-700 hover:bg-amber-200" onclick="moveTask ('${col}' , 'todo' , ${task.id})"
                    data-task-id="task-1768976206449-fupvo25"
                    data-status="todo"
                  >
                    <i class="fa-solid fa-book pointer-events-none"></i>
                    <span class="pointer-events-none">To Do</span>
                  </button>`: ""}
                  
                  ${col !== "todo" ? ` <button
                    class="status-btn text-[11px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-amber-100 text-amber-700 hover:bg-amber-200" onclick="moveTask ('${col}' , 'in-progress' , ${task.id})"
                    data-task-id="task-1768976206449-fupvo25"
                    data-status="in-progress"
                  >
                    <i class="fa-solid fa-play pointer-events-none"></i>
                    <span class="pointer-events-none">Start</span>
                  </button>`: ""}

                  ${col !== "todo" ? `<button
                    class="status-btn text-[11px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-emerald-100 text-emerald-700 hover:bg-emerald-200" onclick="moveTask ('${col}' , 'completed' , ${task.id})"
                    data-task-id="task-1768976206449-fupvo25"
                    data-status="completed"
                  >
                    <i class="fa-solid fa-check pointer-events-none"></i>
                    <span class="pointer-events-none">Complete</span>
                  </button>`: ""}
                </div>
              </div>
            
            `
        })
    })
}




function moveTask(from:colum , to:colum , id:number):void{

    const task=tasks[from].find(t=>t.id===id);

    if(!task)return;

    tasks[from]=tasks[from].filter(t=>t.id!==id);
    tasks[to].push(task);
    save();
    render();
}

function deleteTask(colum:colum , id:number):void{
    const taskIndex = tasks[colum].findIndex(i=>i.id===id);
    if(taskIndex===-1)return;

    tasks[colum].slice(taskIndex,1);
    save();
    render();
}




function save():void{
    localStorage.setItem("tasks", JSON.stringify(tasks));

}
