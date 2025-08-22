export const getStorageData = () => {
    return JSON.parse(localStorage.getItem("employees")) || [];
}

export const setStorageData = (data) => {
    localStorage.setItem("employees", JSON.stringify(data));
}