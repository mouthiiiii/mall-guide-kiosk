import axios from "axios"

const BASE_URL = `${import.meta.env.VITE_API_BASE || '/api'}/display`
const apiClient = axios.create({
    baseURL: BASE_URL,
})

export const getBanner = () => {
    return apiClient.get('/banner')
}