import { fetchGet, fetchPost } from '../../modules/fetch.js'

// REGISTER
document.querySelector('.signup-btn')
    .addEventListener('click', () => {
        let username = document.getElementById('name');
        let email = document.getElementById('email');
        let password = document.getElementById('password');
        let confirmPassword = document.getElementById('confirmPassword');

        if (
            username.value.trim() === '' ||
            email.value.trim() === '' ||
            password.value.trim() === '' ||
            confirmPassword.value.trim() === ''
        ) {
            Swal.fire({
                icon: "error",
                title: "HAY CAMPOS VACÍOS",
                showConfirmButton: false,
                timer: 2500
            });

        } else {
            if (password.value === confirmPassword.value) {
                fetchPost('users', {
                    name: username.value,
                    email: email.value,
                    password: password.value,
                    rol: 'User',
                    img: 'https://e7.pngegg.com/pngimages/479/449/png-clipart-computer-icons-user-change-miscellaneous-computer-program.png'
    
                })
                    .then(result => {
                        if (result[1]) {
                            window.location = '../../index.html'
                        }
                    })
                    .catch(e => console.log(e))
            }else{
                Swal.fire({
                icon: "error",
                title: "LAS CONSTRASEÑAS NO COINCIDEN",
                showConfirmButton: false,
                timer: 2500
            });

            }

        }


    })