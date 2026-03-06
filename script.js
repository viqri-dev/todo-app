const input = document.querySelector("#taskInput")
const button = document.querySelector("#addTask")
const list = document.querySelector("#taskList")

let tasks = JSON.parse(localStorage.getItem("tasks")) || []

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks))
}

function renderTasks(){

    list.innerHTML = ""

    tasks.forEach((task, index) => {

        const li = document.createElement("li")
        li.textContent = task.text

        if(task.done){
            li.classList.add("done")
        }

        li.onclick = function(){
            tasks[index].done = !tasks[index].done
            saveTasks()
            renderTasks()
        }

        const deleteBtn = document.createElement("span")
        deleteBtn.textContent = " ❌"
        deleteBtn.classList.add("delete-btn")

        deleteBtn.onclick = function(e){
            e.stopPropagation()
            tasks.splice(index,1)
            saveTasks()
            renderTasks()
        }

        li.appendChild(deleteBtn)
        list.appendChild(li)

    })

}

function addTask(){

    const text = input.value

    if(text === "") return

    tasks.push({
        text:text,
        done:false
    })

    input.value=""

    saveTasks()
    renderTasks()

}

button.onclick = addTask

input.addEventListener("keypress",function(e){
    if(e.key === "Enter"){
        addTask()
    }
})

renderTasks()