import { fetchDelete, fetchGet, fetchGetById, fetchPost, fetchPut } from '../../../modules/fetch.js'

// validation
document.addEventListener('DOMContentLoaded', () => {
    const localsesion = sessionStorage.getItem('id') || null;
    const localsesion_loggedin = sessionStorage.getItem('loggedin') || null;

    if (localsesion !== null && localsesion_loggedin === 'true') {
        fetchGetById(localsesion, 'users')
            .then(result => {

                if (result.rol === 'User') {
                    sessionStorage.setItem('loggedin', false);
                    window.location = '../../user/index.html'
                }
            })

    } else {
        window.location = '../../../index.html'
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
    userCard();

}

async function userCard() {
    fetchGetById(userId, 'users')
        .then(user => {

            document.querySelector('.user-card').innerHTML = `
            <div class="d-flex flex-column justify-content-center">
                        <div class="card-img d-flex justify-content-center">
                            <img class="img-fluid rounded-circle w-25" src="${user.img}" alt="">
                        </div>
                        <div class="card-text text-center">
                            <span class="fw-bold">${user.name}</span>
                        </div>
                        <div class="card-text text-center">
                            <span class="fw-light">${user.email}</span>
                        </div>
                        <div class="card-text text-center">
                            <span class="fw-light">${user.rol}</span>
                        </div>
            </div>
                    `;
        })
}
document.querySelector('.update-user').addEventListener('click',()=>{
    editprofile(userId);
})

//EDIT
async function editprofile(taskId) {
    try {
        const user = await fetchGetById(userId,'users');

        document.querySelector('.add-task-form').innerHTML = `
                                <form id="editCompanyForm">
                                        <div class="mb-3">
                                            <label class="form-label">Nombre Completo</label>
                                            <input type="text" class="form-control" id="username" value=${user.name}>
                                        </div>

                                        <div class="mb-3">
                                            <label class="form-label">Email</label>
                                            <input type="text" class="form-control" id="email" value=${user.email}>
                                        </div>
                                        <div class="mb-3">
                                            <label class="form-label">Foto URL</label>
                                            <input type="text" class="form-control" id="picture" value=${user.img}>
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
                let username = document.querySelector('#username');
                let email = document.querySelector('#email');
                let picture = document.querySelector('#picture');


                fetchPut(userId, 'users', {
                    name: username.value,
                    email: email.value,
                    password: user.password,
                    rol: user.rol,
                    img: picture.value,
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

showProfile();