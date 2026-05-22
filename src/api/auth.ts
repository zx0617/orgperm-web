import request from './request'
import type { LoginReq, LoginResp } from '@/types/user'
import type { Result } from '@/types/common'

export function login(data: LoginReq): Promise<Result<LoginResp>> {
  return request.post('/auth/login', data)
}

export function logout(): Promise<Result> {
  return request.post('/auth/logout')
}
