
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

addTaskBtn.addEventListener('click', function() {
    const taskValue = taskInput.value;

    if (taskValue.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement('li');
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    li.innerText = taskValue;

    const deleteImg = document.createElement("img");
        deleteImg.src = "image/delete.png";
        deleteImg.width =20;
        deleteImg.style.cursor = "pointer";
        
        deleteImg.addEventListener('click', function(e) {
            e.stopPropagation();
            li.remove();
    });
    li.appendChild(deleteImg);

    li.addEventListener('click', function() {
        li.classList.toggle('completed');
    });

    taskList.appendChild(li);

    taskInput.value = "";
});