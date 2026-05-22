import request from './request'
import type { Result } from '@/types/common'
import type { SnapshotResp } from '@/types/bizData'

export function getSnapshotList(params?: any): Promise<Result<SnapshotResp[]>> {
  return request.get('/snapshots', { params })
}

export function getSnapshotDetail(id: number): Promise<Result<SnapshotResp>> {
  return request.get(`/snapshots/${id}`)
}

export function getSnapshotsByBizData(bizDataId: number): Promise<Result<SnapshotResp[]>> {
  return request.get(`/snapshots/biz/${bizDataId}`)
}
