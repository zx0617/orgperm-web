import { defineStore } from 'pinia'
import { ref } from 'vue'
import { login as loginApi, logout as logoutApi } from '@/api/auth'
import type { LoginReq, LoginResp } from '@/types/user'

export const useUserStore = defineStore('user', () => {
  const token = ref(localStorage.getItem('token') || '')
  const userInfo = ref<LoginResp | null>(null)

  async function login(req: LoginReq) {
    const res = await loginApi(req)
    token.value = res.data.token
    userInfo.value = res.data
    localStorage.setItem('token', res.data.token)
  }

  async function logout() {
    await logoutApi()
    token.value = ''
    userInfo.value = null
    localStorage.removeItem('token')
  }

  return { token, userInfo, login, logout }
})
