import request from './request'
import type { Result, PageResult } from '@/types/common'
import type { ApprovalTaskResp } from '@/types/approval'

export function getPendingTasks(params: any): Promise<Result<PageResult<ApprovalTaskResp>>> {
  return request.get('/approvals/pending', { params })
}

export function getCompletedTasks(params: any): Promise<Result<PageResult<ApprovalTaskResp>>> {
  return request.get('/approvals/completed', { params })
}

export function getApprovalDetail(id: number): Promise<Result> {
  return request.get(`/approvals/${id}`)
}

export function approveFlow(id: number, data: any): Promise<Result> {
  return request.post(`/approvals/${id}/approve`, data)
}

export function rejectApproval(id: number, data: any): Promise<Result> {
  return request.post(`/approvals/${id}/reject`, data)
}
