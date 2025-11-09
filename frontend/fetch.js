import { notification } from "./notification.js";
import { resetLoading } from "./showLoader.js";
export const fetchUser = async(url, data, method, button, buttonType) => {
    try{
        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
        return await response.json();
    }catch(err){
        console.log(err, err.message);
        const message = `${err.message}, try again`
        notification('failed', message, '', resetLoading, button, buttonType)
    }
}