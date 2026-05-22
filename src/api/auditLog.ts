import request from './request'
import type { Result, PageResult } from '@/types/common'
import type { AuditLogResp } from '@/types/bizData'

export function getAuditLogList(params: any): Promise<Result<PageResult<AuditLogResp>>> {
  return request.get('/audit-logs', { params })
}

export function getAuditLogDetail(id: number): Promise<Result<AuditLogResp>> {
  return request.get(`/audit-logs/${id}`)
}
