import { fetchGet, fetchGetById, fetchPost, fetchDelete, fetchPut } from '../../modules/fetch.js'

// validation
document.addEventListener('DOMContentLoaded', () => {
    const localsesion = sessionStorage.getItem('id') || null;
    const localsesion_loggedin = sessionStorage.getItem('loggedin') || null;

    if (localsesion !== null && localsesion_loggedin === 'true') {
        fetchGetById(localsesion, 'users')
            .then(result => {

                if (result.rol === 'User') {
                    sessionStorage.setItem('loggedin', false);
                    window.location = '../user/index.html'
                }
            })

    } else {
        window.location = '../../index.html'
    }
})

//logout button
document.querySelector('.logout-btn')
    .addEventListener('click', () => {
        sessionStorage.clear()
        window.location.reload(true);
    })


const userId = sessionStorage.getItem('id');


// show profile
async function showProfile() {
    fetchGetById(userId, 'users')
        .then(result => {
            document.querySelector('.admin-profile').innerHTML = `
        <div class="card-img d-flex flex-row justify-content-center align-items-center">
                                        <div class="w-50 m-0 d-flex flex-row align-items-center">
                                            <img class="img-fluid rounded-circle w-25"
                                                src="${result.img}"
                                                alt="">
                                            <div class="w-50 d-flex flex-column justify-content-start">
                                                <span class="fw-bold" style="font-size: 9px">
                                                    ${result.email}
                                                </span>
                                                <span style="font-size: 10px">
                                                    ${result.name}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
        `
        })

}

async function queryById(id, section) {
    try {
        const user = await fetchGetById(id, section);
        return user.name;

    } catch (error) {
        console.error(error);
        return '';

    }
}

function statusColor(status) {
    switch (status) {
        case '1' || '1':
            return 'bg-danger';
        case '2' || '2':
            return 'bg-warning';
        case '3' || '3':
            return 'bg-success';
        default:
            return 'bg-secondary';
    }
}

async function showTable() {
    try {
        const tbody = document.querySelector('tbody');
        tbody.innerHTML = '';

        const tasks = await fetchGet('tasks');

        const taksHTML = await Promise.all(
            tasks.map(buildJobCard)
        );

        tbody.innerHTML = taksHTML.join('');
        dashboard();

        tbody.addEventListener('click', handleActions);

    } catch (error) {
        console.error(error);
    }
}

async function buildJobCard(task) {
    const username = await queryById(task.user_id, 'users');
    const statusName = await queryById(task.status_id, 'status');
    const prioriryName = await queryById(task.priority_id, 'priorities');
    showProfile();

    if (task.status_id === '3') {
        return `
                <tr>
                    <td>${task.name}</td>
                    <td class="user_id">${username}</td>
                    <td class="status_id ${statusColor(task.status_id)}">${statusName}</td>
                    <td class="priority_id ${statusColor(task.priority_id)}">${prioriryName}</td>
                    <td>${task.due_data}</td>
                    <td class="d-flex flex-row justify-content-center gap-2 button-zone">
                        <button class="btn btn-sm btn-info show" data-id="${task.id}">
                            <i class="bi bi-eye"></i>
                        </button>

                    </td>
                </tr>
            `;
    } else {
        return `
                    <tr>
                        <td>${task.name}</td>
                        <td class="user_id">${username}</td>
                        <td class="status_id ${statusColor(task.status_id)}">${statusName}</td>
                        <td class="priority_id ${statusColor(task.priority_id)}">${prioriryName}</td>
                        <td>${task.due_data}</td>
                        <td class="d-flex flex-row justify-content-center gap-2 button-zone">
                            <button class="btn btn-sm btn-warning edit" data-id="${task.id}">
                                <i class="bi bi-pencil"></i>
                            </button>
                            <button class="btn btn-sm btn-danger delete" data-id="${task.id}">
                                <i class="bi bi-trash"></i>
                            </button>
    
                        </td>
                    </tr>
                `;

    }


}

// HANDLING BUTTONS
function handleActions(event) {
    const button = event.target.closest('button');
    if (!button) return;

    const taksId = button.dataset.id;

    if (button.classList.contains('edit')) {
        editTask(taksId)
    }

    if (button.classList.contains('delete')) {
        deleteTask(taksId);
    }
    if (button.classList.contains('show')) {
        // console.log('show:', taksId);
        showTask(taksId);
    }
}
async function showTask(taskId) {
    const task = await fetchGetById(taskId, 'tasks')

    const username = await queryById(task.user_id, 'users');
    const statusName = await queryById(task.status_id, 'status');
    const prioriryName = await queryById(task.priority_id, 'priorities');
    Swal.fire({
        html:`
            <div class="d-flex flex-column justify-content-center">
                <h4>Task Name: ${task.name}</h4>
                <h4>Assigned to: ${username}</h4>
                <h3>STATUS</h3>
                <h4 class="rounded-pill ${statusColor(task.status_id)} text-white">${statusName}</h4>
                <h3>PRIORITY</h3>
                <h4 class="rounded-pill ${statusColor(task.priority_id)} text-white">${prioriryName}</h4>
                <h4>${task.due_data}</h4>
            
            </div>
                
                
            
                `
    });


    

}

document.querySelector('.add-task')
    .addEventListener('click', newTask);
// CRUD FUNCTIONS
async function newTask() {
    const users = await fetchGet('users');
    let users_ = users.filter(user => user.rol !== 'Admin')

    const status = await fetchGet('status');
    const priorities = await fetchGet('priorities');

    document.querySelector('.add-task-form').innerHTML = `
        <form id="updateProfileForm">
                                    <div class="row mb-2">
                                        <div class="col-md-6">
                                            <label class="form-label">TASK NAME</label>
                                            <input type="text" id="taskName" class="form-control">
                                        </div>
                                        <div class="col-md-6">
                                            <label class="form-label">USER ASSIGNEE</label>
                                            <select class="form-select" name="" id="user_id">
                                                <option value="">---</option>
                                                ${users_.map(user => `
                                                    <option value="${user.id}">${user.name}</option>
                                                    `).join('')}
                                            </select>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <label class="form-label">STATUS</label>
                                        <select class="form-select" name="" id="status_id">
                                            <option value="">---</option>
                                            ${status.map(statu => `
                                                    <option value="${statu.id}">${statu.name}</option>
                                                    `).join('')}
                                        </select>
                                    </div>
                                    <div class="col-md-6">
                                        <label class="form-label">PRIORITY</label>
                                        <select class="form-select" name="" id="prio_id">
                                            <option value="">---</option>
                                            ${priorities.map(statu => `
                                                    <option value="${statu.id}">${statu.name}</option>
                                                    `).join('')}
                                        </select>
                                    </div>
                                    <div class="d-flex flex-row justify-content-center gap-3">
              <button type="button" class="btn btn-primary mt-3 save-task">Guardar</button>
              <button type="button" class="btn btn-secondary mt-3 cancelar">Cancelar</button>
            </div>

                                </form>

    `;
    // 3. Cancelar
    document.querySelector('.cancelar')
        .addEventListener('click', () => {
            document.querySelector('.add-task-form').innerHTML = '';
        });

    // 4. POST del formulario
    document.querySelector('.save-task')
        .addEventListener('click', () => {
            let user_id = document.querySelector('#user_id');
            let status_id = document.querySelector('#status_id');
            let taskName = document.querySelector('#taskName');
            let prio_id = document.querySelector('#prio_id');
            const currectDate = new Date();

            const DateFormat = {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            };

            const fechaFormateada = new Intl.DateTimeFormat('es-ES', DateFormat).format(currectDate);



            fetchPost('tasks', {
                name: taskName.value,
                user_id: user_id.value,
                status_id: status_id.value,
                priority_id: prio_id.value,
                due_data: fechaFormateada
            })

                .then(response => {
                    // console.log('Guardado:', response);
                    document.querySelector('.add-task-form').innerHTML = '';
                    window.location.reload(true);
                })
                .catch(err => console.error(err));
        });

}

//EDIT
async function editTask(taskId) {
    try {
        const task = await fetchGetById(taskId, 'tasks');
        const users = await fetchGet('users');
        let users_ = users.filter(user => user.rol !== 'Admin')

        const status = await fetchGet('status');
        const priorities = await fetchGet('priorities');

        document.querySelector('.add-task-form').innerHTML = `
        <form id="updateProfileForm">
                                    <div class="row mb-2">
                                        <div class="col-md-6">
                                            <label class="form-label">TASK NAME</label>
                                            <input type="text" id="taskName" class="form-control" value="${task.name}">
                                        </div>
                                        <div class="col-md-6">
                                            <label class="form-label">USER ASSIGNEE</label>
                                            <select class="form-select" name="" id="user_id">
                                                <option value="">---</option>
                                                ${users_.map(user => `
                                                    <option value="${user.id}">${user.name}</option>
                                                    `).join('')}
                                            </select>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <label class="form-label">STATUS</label>
                                        <select class="form-select" name="" id="status_id">
                                            <option value="">---</option>
                                            ${status.map(statu => `
                                                    <option value="${statu.id}">${statu.name}</option>
                                                    `).join('')}
                                        </select>
                                    </div>
                                    <div class="col-md-6">
                                        <label class="form-label">PRIORITY</label>
                                        <select class="form-select" name="" id="prio_id">
                                            <option value="">---</option>
                                            ${priorities.map(statu => `
                                                    <option value="${statu.id}">${statu.name}</option>
                                                    `).join('')}
                                        </select>
                                    </div>
                                    <div class="d-flex flex-row justify-content-center gap-3">
              <button type="button" class="btn btn-primary mt-3 save-task">Guardar</button>
              <button type="button" class="btn btn-secondary mt-3 cancelar">Cancelar</button>
            </div>

                                </form>

    `;
        // 3. Cancelar
        document.querySelector('.cancelar')
            .addEventListener('click', () => {
                document.querySelector('.add-task-form').innerHTML = '';
            });

        // 4. POST del formulario
        document.querySelector('.save-task')
            .addEventListener('click', () => {
                let user_id = document.querySelector('#user_id');
                let status_id = document.querySelector('#status_id');
                let taskName = document.querySelector('#taskName');
                let prio_id = document.querySelector('#prio_id');
                const currectDate = new Date();

                const DateFormat = {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                };

                const fechaFormateada = new Intl.DateTimeFormat('es-ES', DateFormat).format(currectDate);



                fetchPut(taskId, 'tasks', {
                    name: taskName.value,
                    user_id: user_id.value,
                    status_id: status_id.value,
                    priority_id: prio_id.value,
                    due_data: fechaFormateada
                })

                    .then(response => {
                        // console.log('Guardado:', response);
                        document.querySelector('.add-task-form').innerHTML = '';
                        window.location.reload(true);
                    })
                    .catch(err => console.error(err));
            });

    } catch (error) {

    }

}



//DELETE TASK
function deleteTask(taskId) {
    if (!confirm('¿Eliminar esta tarea?')) return;

    fetchDelete(taskId, `tasks`)
        .then(() => showTable());
}


// DASHBOARD
async function dashboard() {
    fetchGet('tasks')
        .then(result => {
            document.querySelector('.dashboard').innerHTML = '';

            document.querySelector('.dashboard').innerHTML = `
        <div class="col col-lg-2">
                                    <div class="card">
                                        <div class="card-body">
                                            <div class="d-flex flex-row justify-content-between mb-3">
                                                <span>Total Tasks</span>
                                                <div class="bg-primary rounded-2 w-25 d-flex justify-content-center">
                                                    <i class="bi bi-card-checklist text-white"></i>
                                                </div>
                                            </div>
                                            <div class="w-100 d-flex justify-content-center">
                                                <h2 class="fw-bold">${result.length}</h2>
                                            </div>
                                        </div>
                                    </div>

                                </div>
        `
        })

    const tasks = await fetchGet('tasks');

    const taskFiltered = tasks.filter(t => t.status_id === '3');
    document.querySelector('.dashboard').innerHTML += ` <div class="col col-lg-2">
                                    <div class="card">
                                        <div class="card-body">
                                            <div class="d-flex flex-row justify-content-between mb-3">
                                                <span>completed</span>
                                                <div class="bg-success rounded-2 w-25 d-flex justify-content-center">
                                                    <i class="bi bi-check-circle text-white"></i>
                                                </div>
                                            </div>
                                            <div class="w-100 d-flex justify-content-center">
                                                <h2 class="fw-bold">${taskFiltered.length}</h2>
                                            </div>
                                        </div>
                                    </div>

                                </div>
    `;

    const pendings = await fetchGet('tasks');

    const pendingsFiltered = tasks.filter(t => t.status_id === '1');
    document.querySelector('.dashboard').innerHTML += ` <div class="col col-lg-2">
                                    <div class="card">
                                        <div class="card-body">
                                            <div class="d-flex flex-row justify-content-between mb-3">
                                                <span>pending</span>
                                                <div class="bg-warning rounded-2 w-25 d-flex justify-content-center">
                                                    <i class="bi bi-clock-history text-white"></i>
                                                </div>
                                            </div>
                                            <div class="w-100 d-flex justify-content-center">
                                                <h2 class="fw-bold">${pendingsFiltered.length}</h2>
                                            </div>
                                        </div>
                                    </div>

                                </div>
    `;

    const users = await fetchGet('users');

    const usersFiltered = users.filter(u => u.rol === 'User');
    document.querySelector('.dashboard').innerHTML += ` <div class="col col-lg-2">
                                    <div class="card">
                                        <div class="card-body">
                                            <div class="d-flex flex-row justify-content-between mb-3">
                                                <span>Users</span>
                                                <div class="bg-info rounded-2 w-25 d-flex justify-content-center">
                                                    <i class="bi bi-people text-white"></i>
                                                </div>
                                            </div>
                                            <div class="w-100 d-flex justify-content-center">
                                                <h2 class="fw-bold">${usersFiltered.length}</h2>
                                            </div>
                                        </div>
                                    </div>

                                </div>
    `;


}

showTable()