import request from './request'
import type { Result } from '@/types/common'
import type { CompareResultResp } from '@/types/bizData'

export function triggerCompare(bizDataId: number, snapshotId: number): Promise<Result<CompareResultResp>> {
  return request.post('/compare', { bizDataId, snapshotId })
}

export function getCompareResult(taskId: string): Promise<Result<CompareResultResp>> {
  return request.get(`/compare/result/${taskId}`)
}
