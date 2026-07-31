const inputBox=document.getElementById("input")
const addtask=document.getElementById("button")
const list=document.getElementById("list")

let todos=[]

addtask.addEventListener("click",()=>{
    const task=inputBox.value.trim()
    if(task==""){
        alert("Please Enter some task!!");
        return;
    }
    todos.push(task)
    renderTodo()
    inputBox.value=""
})
function renderTodo(){
    list.innerText="";
    todos.forEach((item,index)=>{
       const li=creatTodo(item,item)
       list.appendChild(li)
    })
}
function creatTodo(item,index){

    const li = document.createElement("li")
    li.innerText=item;
    const deletebtn=document.createElement("button");
    deletebtn.innerText="delete";
    deletebtn.addEventListener("click",()=>{
        deletelist(index)
    })
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";

    editBtn.addEventListener("click", () => {
    editTask(index);
});
    li.appendChild(editBtn);
    li.appendChild(deletebtn);
    return li
}
function deletelist(index){
    todos.splice(index,1);
    renderTodo()
}
function editBtn(index){
    const newTask=prompt("Enter new Task",todos[index])
      if (newTask !== null && newTask.trim() !== "") {
        todos[index] = newTask.trim();
        renderTodo();
    }
}