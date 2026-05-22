import request from './request'
import type { Result } from '@/types/common'

export function getUserPermissions(userId: number): Promise<Result> {
  return request.get(`/permissions/user/${userId}`)
}

export function assignPermission(data: any): Promise<Result> {
  return request.post('/permissions', data)
}

export function updatePermission(id: number, data: any): Promise<Result> {
  return request.put(`/permissions/${id}`, data)
}
