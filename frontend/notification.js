const updateMessage = document.querySelector('.js-notification');
const progressBar = document.querySelector('.js-progress-bar');
const messageText = document.querySelector('.js-message');
export const notification = (status, message, stopLoading, resetLoading, button, buttonType) => {
    if(status === 'success'){
        progressBar.classList.add('success-bar')
        updateMessage.classList.add('notification-visible');
        messageText.innerHTML = message;
        setTimeout(() => {
            stopLoading()
            updateMessage.classList.remove('notification-visible');
            progressBar.classList.remove('success-bar')
        }, 5000)   
    }else if(status === 'failed'){
        progressBar.classList.add('failed-bar') 
        updateMessage.classList.add('notification-visible');
        messageText.innerHTML = message;
        setTimeout(() => {
            resetLoading(button, buttonType)
            updateMessage.classList.remove('notification-visible');
            progressBar.classList.remove('failed-bar')
        }, 5000)      
    }
}