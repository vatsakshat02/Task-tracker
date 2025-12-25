
const lists = document.querySelector('.tasks');
loadtasks();
UpdateCounter();
//local storage
function savetask()
{
      const  tasks = [];

      document.querySelectorAll('.tasks li').forEach(li => {
        const text = li.querySelector('.task').textContent;
        const completed = li.querySelector('.check').checked;

        tasks.push({
            id: li.dataset.id,
            text: text,
            completed: completed
        });
      });

      localStorage.setItem('tasks',JSON.stringify(tasks));
}

function loadtasks(){
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.dataset.id = task.id;
        const span = document.createElement('span');
        const check = document.createElement('input');
        check.type = 'checkbox';
        const deletebutt = document.createElement('span');
        
        //adding value and applying styling by adding them to the class
        span.textContent = task.text;
        span.classList.add('task');

        check.classList.add('check')
        check.checked = task.completed

        if(task.completed){
            span.style.textDecoration = 'line-through';
        }
        else{
            span.style.textDecoration = 'none';
        }

    deletebutt.textContent = 'delete';
    deletebutt.classList.add('delete')

    li.append(span,check,deletebutt);
    lists.appendChild(li);
    })
}
UpdateCounter();
//line-through
lists.addEventListener('change',function(e){
    if(e.target.classList.contains('check')){
        const t = e.target.previousElementSibling;
        if(e.target.checked){
            t.style.textDecoration = 'line-through';
            UpdateCounter();
        }
        else{
            t.style.textDecoration = 'none';
            UpdateCounter();
        }
    }
    savetask();
})

//delete
lists.addEventListener('click',function(e){
    if(e.target.classList.contains('delete')){
        e.target.parentElement.remove();
        UpdateCounter();
    }
    savetask();
})

//add tasks
const addform = document.querySelector('.add-task form');
addform.addEventListener('submit',function(e){
    e.preventDefault();
        const value = addform.querySelector('input[type="text"]').value;

        //creating elements
        const li = document.createElement('li');
        li.dataset.id = Date.now();
        const tasks = document.createElement('span');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        const deletbtn = document.createElement('span');
        

        //adding value
        tasks.textContent = value;
        deletbtn.textContent = 'delete';

        //adding classes
        tasks.classList.add('task');
        checkbox.classList.add('check');
        deletbtn.classList.add('delete');

        //appending them
        li.appendChild(tasks);
        li.appendChild(checkbox);
        li.appendChild(deletbtn);
        lists.appendChild(li);
        UpdateCounter();
        savetask();

})
//remove completed tasks
const butt = document.querySelector('.cmtask');
    butt.addEventListener('click',function(e){
    e.preventDefault();
    const dellist = document.querySelectorAll('.tasks .check:checked');
    dellist.forEach(del =>{
        del.parentElement.remove();
    })
    UpdateCounter();
    savetask();

})

//counter working
function UpdateCounter(){
    const totalTasks = document.querySelectorAll('.tasks li').length;
    const CompletedTask = document.querySelectorAll('.tasks .check:checked').length;
    const counter = document.querySelector('#countlabel')
    counter.textContent = `Total Tasks ${totalTasks} | CompletedTasks ${CompletedTask}`; 
}