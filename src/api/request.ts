import axios from 'axios'
import { ElMessage } from 'element-plus'
import NProgress from 'nprogress'

const request = axios.create({
  baseURL: '/api',
  timeout: 30000,
})

request.interceptors.request.use(
  (config) => {
    NProgress.start()
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

request.interceptors.response.use(
  (response) => {
    NProgress.done()
    const data = response.data
    if (data.code !== 200) {
      ElMessage.error(data.message || '请求失败')
      return Promise.reject(new Error(data.message))
    }
    return data
  },
  (error) => {
    NProgress.done()
    if (error.response) {
      const { status } = error.response
      switch (status) {
        case 401:
          localStorage.removeItem('token')
          window.location.href = '/login'
          break
        case 403:
          ElMessage.error('无访问权限')
          break
        case 423:
          ElMessage.warning('数据已锁定，无法修改')
          break
        default:
          ElMessage.error(error.response.data?.message || '服务器错误')
      }
    }
    return Promise.reject(error)
  }
)

export default request
