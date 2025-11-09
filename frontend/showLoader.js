const loader = document.querySelector('.js-loader');
const buttonActiveDiv = document.querySelector('.js-button-active');
const updateButton = document.querySelector('.js-update')
export const showLoading = (button, buttonType) => {
    loader.classList.add('loader-active');
    buttonActiveDiv.classList.add('button-disabled');
    button.classList.add(`${buttonType}-button-loading`);
}

export const stopLoading = () => {
    loader.classList.remove('loader-active');
    window.location.href = './login.html'
}

export const resetLoading = (button, buttonType) => {
    loader.classList.remove('loader-active');
    buttonActiveDiv.classList.remove('button-disabled');
    button.classList.remove(`${buttonType}-button-loading`);
}