import request from './request'
import type { Result, PageResult } from '@/types/common'
import type { ReportRecordResp } from '@/types/bizData'

export function submitReport(data: any): Promise<Result<ReportRecordResp>> {
  return request.post('/reports', data)
}

export function getReportList(params: any): Promise<Result<PageResult<ReportRecordResp>>> {
  return request.get('/reports', { params })
}

export function getReportDetail(id: number): Promise<Result<ReportRecordResp>> {
  return request.get(`/reports/${id}`)
}
