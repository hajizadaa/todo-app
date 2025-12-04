let headerInput = document.getElementById("task-header"); 
let bodyInput = document.getElementById("task-body"); 
let addBtn = document.getElementById("input-btn");
let taskList = document.getElementById("task-list");


addBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if(headerInput.value.length == 0 || bodyInput.value.length == 0)
        alert("Bos Melumat Daxil Edile Bilmez");
    else
    {
        function Delete(){
            container.remove();
        }

        function Check(){
            taskHeader.style.color = "green";
            taskHeader.style.textDecoration = "line-through";
        }

        let taskHeader = document.createElement("li");
        let nestedList = document.createElement("ul");
        let taskBody = document.createElement("li");
        let buttons = document.createElement("span");
        let deleteBtn = document.createElement("button");
        let editBtn = document.createElement("button");
        let checkBtn = document.createElement("button");

        taskHeader.style.fontSize = "20px";
        taskHeader.style.color = "grey";
        nestedList.style.listStyleType = "none";
        nestedList.style.fontSize = "15px";

        buttons.style.display = "flex";
        buttons.style.gap = "10px";

        deleteBtn.style.border = "none";
        deleteBtn.innerText = "Delete";
        editBtn.style.border = "none";
        editBtn.innerText = "Edit";
        checkBtn.style.border = "none";
        checkBtn.innerText = "Check";

        taskHeader.innerText = headerInput.value;
        taskBody.innerText = bodyInput.value;
        
        nestedList.append(taskBody);
        taskHeader.append(nestedList);

        let container = document.createElement("div");
        deleteBtn.addEventListener("click", Delete);
        checkBtn.addEventListener("click", Check);
        buttons.append(checkBtn, editBtn, deleteBtn);
        container.append(taskHeader, buttons);
        taskList.append(container);

        headerInput.value = "";
        bodyInput.value = "";

    }
})