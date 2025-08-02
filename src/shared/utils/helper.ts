import { toast } from "react-toastify";
import { CONSTANT } from "./constant";

export const showError = (message = '') => {
    if (!toast.isActive(message))
        toast.error(message, {
            toastId: message,
            position: 'top-right',
            autoClose: 4000,
            hideProgressBar: true,
            style: { zIndex: 999999 },
        });
}

export const showSuccess = (message = '') => {
    if (!toast.isActive(message))
        toast.success(message, {
            toastId: message,
            position: 'top-right',
            autoClose: 4000,
            hideProgressBar: true,
            style: { zIndex: 999999 },
        });
}

export const setLocalStorageItem = (key: string, value: string) => localStorage.setItem(key, value);

export const getLocalStorageItem = (key: string) => localStorage.getItem(key);

export const getLocalUser = () => {
    const token: any = getLocalStorageItem(CONSTANT.ACCESS_TOKEN);
    let userData: any = getLocalStorageItem(CONSTANT.USER_DATA);
    userData = window.atob(userData || "")
    try {
        userData = JSON.parse(userData)
    } catch (e) {
        userData = {}
    }
    return {
        user: userData, token
    };
}