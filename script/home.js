let tasks = JSON.parse(localStorage.getItem("tasks")) || [] ;

let taskInp = document.querySelector("#addTaskInput") ;
let taskBtn = document.querySelector("#addTaskButton") ; // add event listener - for adding tasks
let taskList = document.querySelector("#taskList") ; // add event listener - for checkboxs and buttons

let navBtns = document.querySelector("#navLinks-container") ; //add event listener - for displaying categorized tasks


taskBtn.addEventListener('click' , function(e) {
    addTask() ;
})

taskList.addEventListener('click' , function(e) {    
    if(e.target.name == "isCompleted") {
        updateIsCompleted(e) ;
    }
    if(e.target.name == "isImportant") {
        updateIsImportant(e) ;
    }
    if(e.target.name == "editTaskBtn") {
        updateTask(e) ;
    }
    if(e.target.name == "deleteTaskBtn") {
        deleteTask(e) ;
    }
})

navBtns.addEventListener('click' , function(e) {
    console.log(e.target.getAttribute("name")) ;
    let name = e.target.getAttribute("name") ;
    if(name == "All Tasks") displayTasks(tasks) ;
    if(name == "Completed Tasks") displayCompletedTasks(tasks) ;
    if(name == "Important Tasks") displayImportantTasks(tasks) ;
})

window.addEventListener('DOMContentLoaded' , function(e) {
    displayTasks(tasks) ;
})

function addTask() {
    if(!taskInp.value) return ;

    let newTask = {
        id : crypto.randomUUID() ,
        task : taskInp.value ,
        isCompleted : false ,
        isImportant : false 
    } 

    tasks.push(newTask) ;

    saveTasks() ;
    displayTasks(tasks) ;

    taskInp.value = "" ;
}

function displayTasks(tasksToDisplay) {
    taskList.innerHTML = "";
    let table = document.createElement("table");
    
    tasksToDisplay.forEach(t => {
        let tr = document.createElement("tr");
        tr.setAttribute("id", t.id);
        
        // Inline styles based on state
        const textStyle = t.isCompleted ? 'text-decoration: line-through;' : '';
        const weightStyle = t.isImportant ? 'font-weight: bold;' : '';

        // One clean block of HTML
        tr.innerHTML = `
            <td style="${textStyle} ${weightStyle}">${t.task}</td>
            <td><input type="checkbox" name="isCompleted" ${t.isCompleted ? 'checked' : ''}></td>
            <td><input type="checkbox" name="isImportant" ${t.isImportant ? 'checked' : ''}></td>
            <td><button name="editTaskBtn">Edit</button></td>
            <td><button name="deleteTaskBtn">Delete</button></td>
        `;
        
        table.appendChild(tr);
    });

    taskList.appendChild(table);
}

function updateIsCompleted(e) {
    let tr = e.target.closest("tr");

    //find that object in tasks and update its state
    let id = tr.getAttribute("id") ;
    for(t of tasks) {
        if(t.id == id) {
            t.isCompleted = e.target.checked ; 
        }
    }
    saveTasks() ;

    if(e.target.checked) {
        tr.style.textDecoration = "line-through"
    } else {
        tr.style.textDecoration = "none"
    }
} 


function updateIsImportant(e) {
    let tr = e.target.parentElement.parentElement ;

    //find that object in tasks and update its state
    let id = tr.getAttribute("id") ;
    for(t of tasks) {
        if(t.id == id) {
            t.isImportant = e.target.checked ; 
        }
    }
    saveTasks() ;

    if(e.target.checked) {
        tr.style.fontWeight = "bold"
    } else {
        tr.style.fontWeight = "normal"
    }
} 

function deleteTask(e) { 
    let flag = confirm("are you sure you want to delete?") ;
    if(!flag) return ;
    
    let id = e.target.parentElement.parentElement.getAttribute("id") ;
    let deletedTask = null;
    let updatedTasks = tasks.filter((t , idx)=>{ 
        if(t.id != id) {
            return t ;
        } else {
            deletedTask = t ;
        }
    }) ;
    tasks = updatedTasks ;
    saveTasks() ;
    displayTasks(updatedTasks) ;

    return deletedTask ;
} 

function updateTask(e) {
    let flag = confirm("are you sure you want to edit?") ;
    if(!flag) return ;

    let updatedTask = prompt("give your updated task") ;
    if(!updatedTask) return ;

    let tr = e.target.parentElement.parentElement ;
    let id = tr.getAttribute("id") ;
    for(t of tasks) {
        if(t.id == id) {
            t.task = updatedTask ; 
        }
    }  

    saveTasks() ;
    displayTasks(tasks) ;
} 

function displayCompletedTasks() {

    let completedTasks = tasks.filter((t) => {if(t.isCompleted) return t ;})
    displayTasks(completedTasks) ;
}

function displayImportantTasks() {

    let importantTasks = tasks.filter((t) => {if(t.isImportant) return t ;})
    displayTasks(importantTasks) ;
}

function saveTasks() {
    localStorage.setItem("tasks" , JSON.stringify(tasks)) ;
}

