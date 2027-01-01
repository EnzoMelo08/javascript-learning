
const taskInput = document.getElementById('taskInput')
const addTaskButton = document.getElementById('addTaskButton')

const taskList = document.getElementById('taskList')
const emptyMessage = document.getElementById('emptyMessage')

const totalTasks = document.getElementById('totalTasks')
const completedTasks = document.getElementById('completedTasks')
const pendingTasks = document.getElementById('pendingTasks')
const taskCount = document.getElementById('taskCount')

const allTasks = document.getElementById('allTasks')
const pendingFilter = document.getElementById('pendingFilter')
const completedFilter = document.getElementById('completedFilter')

let nextTaskId = 1
let tasks = []
let currentFilter = 'all'

function addTask() {
    const taskText = taskInput.value.trim()

    if (taskText === '') {
        return alert('Digite uma nova tarefa')
    }

    const newTask = {
        id: nextTaskId,
        text: taskText,
        completed: false
    }

    tasks.push(newTask)
    nextTaskId++

    taskInput.value = ''

    filterTasks()
}

addTaskButton.addEventListener('click', addTask)

function deleteTask(id) {
    tasks = tasks.filter((task) => {
        return task.id !== id
    })

    filterTasks()
}

function updateActiveFilter(activeButton) {
    allTasks.classList.remove('active')
    pendingFilter.classList.remove('active')
    completedFilter.classList.remove('active')

    activeButton.classList.add('active')
}

function filterTasks() {
    const filteredTasks = tasks.filter((task) => {

        if (currentFilter === 'completed') {
            return task.completed === true
        }

        if (currentFilter === 'pending') {
            return task.completed === false
        }

        return true
    })

    renderTasks(filteredTasks)
}

function updateCounters() {
    const completed = tasks.filter((task) => task.completed).length
    const pending = tasks.filter((task) => !task.completed).length

    totalTasks.textContent = tasks.length
    completedTasks.textContent = completed
    pendingTasks.textContent = pending
    taskCount.textContent = tasks.length
}

function renderTasks(tasksToRender = tasks) {
    taskList.innerHTML = ''

    emptyMessage.style.display = tasksToRender.length === 0 ? 'block' : 'none'

    tasksToRender.forEach((task) => {

        const li = document.createElement('li')
        li.classList.add('task-item')

        const checkbox = document.createElement('input')
        checkbox.type = 'checkbox'
        checkbox.classList.add('task-checkbox')
        checkbox.checked = task.completed

        const taskText = document.createElement('span')
        taskText.classList.add('task-text')
        taskText.textContent = task.text

        const deleteButton = document.createElement('button')
        deleteButton.classList.add('delete-button')
        deleteButton.type = 'button'
        deleteButton.textContent = '×'

        if (task.completed) {
            taskText.classList.add('completed')
        }

        checkbox.addEventListener('change', () => {
            task.completed = checkbox.checked
            filterTasks()
        })

        deleteButton.addEventListener('click', () => {
            deleteTask(task.id)
        })

        li.appendChild(checkbox)
        li.appendChild(taskText)
        li.appendChild(deleteButton)

        taskList.appendChild(li)
    })

    updateCounters()
}

allTasks.addEventListener('click', () => {
    currentFilter = 'all'
    updateActiveFilter(allTasks)
    filterTasks()
})

pendingFilter.addEventListener('click', () => {
    currentFilter = 'pending'
    updateActiveFilter(pendingFilter)
    filterTasks()
})

completedFilter.addEventListener('click', () => {
    currentFilter = 'completed'
    updateActiveFilter(completedFilter)
    filterTasks()
})

renderTasks()
