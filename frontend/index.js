import { showLoading, stopLoading, resetLoading } from "./showLoader.js";
import {fetchUser} from "./fetch.js";
import { notification } from "./notification.js";
const eyeIcon = document.querySelector('.js-eye');
const password = document.querySelector('.js-password-input');
const login = document.querySelector('.js-login');
const register = document.querySelector('.js-register');
const update = document.querySelector('.js-update');
const email = document.querySelector('.js-email');
const username = document.querySelector('.js-username');


eyeIcon.addEventListener('click', () => {
    if(eyeIcon.classList.contains('fa-eye')){
        eyeIcon.classList.replace('fa-eye', 'fa-eye-slash');
        password.type = 'text'
    }else if(eyeIcon.classList.contains('fa-eye-slash')){
        eyeIcon.classList.replace('fa-eye-slash', 'fa-eye');
        password.type = 'password'
    }
})

password.addEventListener('input', () => {
    if(password.value){
        eyeIcon.classList.add('eye-visible')
    }else{
        eyeIcon.classList.remove('eye-visible')
    }
})

const loginUser = async() => {
    if(email.value && password.value){
        const user = await fetchUser('http://localhost:8000/api/login', {email: email.value, password: password.value}, 'POST', login, 'login')
        const message = user?.status === 'success' ? 'Login successful!' : 'Login failed, try again'
        notification(user?.status, message, stopLoading, resetLoading, login, 'login')
        email.value = '';
        password.value = '';
        eyeIcon.classList.remove('eye-visible');
    }else{
        resetLoading(login, 'login')
        return
    }

}

const registerUser = async() => {
    if(email.value && username.value && password.value){
        const user = await fetchUser('http://localhost:8000/api/register', {username: username.value, email: email.value, password: password.value}, 'POST', register, 'register')
        const message = user?.status === 'success' ? 'Registration successful!' : 'Registration failed, try again'
        notification(user?.status, message, stopLoading, resetLoading, register, 'register')
        email.value = '';
        password.value = '';
        username.value = '';
        eyeIcon.classList.remove('eye-visible')
    }else{
        resetLoading(register, 'register')
        return
    }

}

const updateUserPassword = async() => {
    if (email.value && password.value){
        const user = await fetchUser('http://localhost:8000/api/update-password', {email: email.value, password: password.value}, 'PUT', update, 'update')
        const message = user?.status === 'success' ? 'Password updated successfully' : 'Password update failed. Try again.'
        notification(user?.status, message, stopLoading, resetLoading, update, 'update')
        email.value = '';
        password.value = '';
        eyeIcon.classList.remove('eye-visible')
    }else{
        resetLoading(update, 'update')
        return
    }
}


login?.addEventListener('click', (e) => {
    e.preventDefault();
    showLoading(login, 'login');
    loginUser();
})

register?.addEventListener('click', (e) => {
    e.preventDefault();
    showLoading(register, 'register');
    registerUser();
})

update?.addEventListener('click', (e) => {
    e.preventDefault();
    showLoading(update, 'update');
    updateUserPassword();
})
