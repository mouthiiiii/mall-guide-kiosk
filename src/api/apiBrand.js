import axios from "axios"

const BASE_URL = `${import.meta.env.VITE_API_BASE || '/api'}/display/brand`

const apiClient = axios.create({
    baseURL: BASE_URL,
   
})

export const postRecommendUser = (params, formData) => {
    return apiClient.post('/recommend/user', formData, { params })
}