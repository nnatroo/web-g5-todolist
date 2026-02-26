const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

const saveToLocalStorage = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
}
let input = document.getElementById("input");
let addBtn = document.getElementById("addBtn");
let list = document.getElementById("list");


let dateInput = document.createElement("input");
dateInput.type = "date";


document.body.appendChild(dateInput);

addBtn.addEventListener("click", function () {

    let li = document.createElement("li");


    let title = document.createElement("h3");
    title.innerText = input.value;


    let dateText = document.createElement("p");
    dateText.innerText = "Due: " + dateInput.value;


    let doneBtn = document.createElement("button");
    doneBtn.innerText = "Done";

    doneBtn.addEventListener("click", function () {
        li.style.textDecoration = "line-through";
    });


    let removeBtn = document.createElement("button");
    removeBtn.innerText = "Remove";

    removeBtn.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(title);
    li.appendChild(dateText);
    li.appendChild(doneBtn);
    li.appendChild(removeBtn);

    list.appendChild(li);

    input.value = "";
    dateInput.value = "";
});
const renderTodos = () => {
    todoList.innerHTML = "";
    todos.forEach((todo) => {
        const li = document.createElement("li");
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.innerHTML = `<span>${todo.text}</span>
        <div class="actions">
            <button class="btn-check" onclick="doneBtnClickHandler(${todo.id})">done</button>
            <button class="btn-delete" onclick="deleteBtnClickHandler(${todo.id})">remove</button>
        </div>
`;
        todoList.appendChild(li);
    });
}

const deleteBtnClickHandler = (id) => {
    todos = todos.filter((todo) => todo.id !== id)
    saveToLocalStorage();
    renderTodos();
}

const doneBtnClickHandler = (id) => {
    todos = todos.map((todo)=>{
        if (todo.id === id){
            return{...todo,completed:!todo.completed};
        }
        return todo
    })

    saveToLocalStorage();
    renderTodos();
}

todoForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const inputValue = todoInput.value.trim();
    if (inputValue === "") return;
    console.log(inputValue);

    const newTodo = {
        id: Date.now(),
        text: inputValue,
        completed: false
    }
    todos.push(newTodo);
    console.log(todos);
    saveToLocalStorage();
    renderTodos();
})

renderTodos();