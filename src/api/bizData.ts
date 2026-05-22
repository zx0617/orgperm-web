import request from './request'
import type { Result, PageResult } from '@/types/common'
import type { BizDataRecordResp } from '@/types/bizData'

export function getBizDataList(params: any): Promise<Result<PageResult<BizDataRecordResp>>> {
  return request.get('/biz-data', { params })
}

export function createBizData(data: any): Promise<Result> {
  return request.post('/biz-data', data)
}

export function updateBizData(id: number, data: any): Promise<Result> {
  return request.put(`/biz-data/${id}`, data)
}

export function getBizDataDetail(id: number): Promise<Result<BizDataRecordResp>> {
  return request.get(`/biz-data/${id}`)
}

export function submitApproval(id: number): Promise<Result> {
  return request.post(`/biz-data/${id}/submit`)
}
