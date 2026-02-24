const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let dueDate=document.getElementById("due-date");

const saveToLocalStorage = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
}

const renderTodos = () => {
    todoList.innerHTML = "";
    todos.forEach((todo) => {
        const li = document.createElement("li");
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.innerHTML =
            `<span>${todo.text}</span>
             <p>${todo.dueDate}</p>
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
        dueDate: dueDate.value,
        completed: false
    }
    todos.push(newTodo);
    console.log(todos);
    saveToLocalStorage();
    renderTodos();
})

renderTodos();