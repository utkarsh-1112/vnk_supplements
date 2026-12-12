import { productApi } from '../api/api'
export const getProducts = productApi.list
export const getProductById = productApi.detail