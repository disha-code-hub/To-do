const addTask = document.querySelector("#add-button");
const taskList=document.querySelector(".task-list")

addTask.addEventListener("click", () => {
  const task = document.querySelector("#add-task").value;
  const addTaskList = document.createElement("div");
  addTaskList.className = "specific-task";
  addTaskList.innerHTML = `   <div class="list">
            <input type="checkbox" class="done" />
            <label for="done" class="task-label">${task}</label>
          </div>
          <button class="del">⨯</button>`;
   
  taskList.appendChild(addTaskList);
  document.querySelector("#add-task").value="";
});
const taskListComp=document.querySelector(".task-list");
taskListComp.addEventListener('click',(e)=>{
  if(e.target.classList.contains("done")){
    const task = e.target.closest(".specific-task");
    const label = task.querySelector(".task-label")
    label.classList.toggle("completed")
  }
}) 
taskListComp.addEventListener('click',(e)=>{
  if(e.target.classList.contains("del")){
    const task=e.target.closest(".specific-task");
    task.remove();
  }
})

// const checkedbox=document.querySelector("#done");
// const label=document.querySelector("#task-label");

// checkedbox.addEventListener('click',()=>{
//   const text=label.innerText;
//   label.innerHTML=`<del>${text}</del>`
// })
// label.addEventListener('click',()=>{
//   const text=label.innerText;
//   label.innerHTML=`<del>${text}</del>`
// })
// const delTask=document.querySelector(".del");
// const taskListComp=document.querySelector(".task-list");
// console.log(delTask.parentElement);
// delTask.addEventListener('click',()=>{
//        taskListComp.removeChild(delTask.parentElement);
// })



