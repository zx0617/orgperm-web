import request from './request'
import type { InstitutionTreeResp } from '@/types/institution'
import type { Result } from '@/types/common'

export function getInstitutionTree(): Promise<Result<InstitutionTreeResp[]>> {
  return request.get('/institutions/tree')
}

export function createInstitution(data: any): Promise<Result> {
  return request.post('/institutions', data)
}

export function updateInstitution(id: number, data: any): Promise<Result> {
  return request.put(`/institutions/${id}`, data)
}

export function deleteInstitution(id: number): Promise<Result> {
  return request.delete(`/institutions/${id}`)
}
