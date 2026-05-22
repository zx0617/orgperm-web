import request from './request'
import type { UserDetailResp } from '@/types/user'
import type { Result, PageResult } from '@/types/common'

export function getUserList(params: any): Promise<Result<PageResult<UserDetailResp>>> {
  return request.get('/users', { params })
}

export function createUser(data: any): Promise<Result> {
  return request.post('/users', data)
}

export function updateUser(id: number, data: any): Promise<Result> {
  return request.put(`/users/${id}`, data)
}

export function getUserDetail(id: number): Promise<Result<UserDetailResp>> {
  return request.get(`/users/${id}`)
}

export function updateUserStatus(id: number, status: number): Promise<Result> {
  return request.put(`/users/${id}/status`, null, { params: { status } })
}
