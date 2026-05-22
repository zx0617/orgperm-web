export interface BizDataRecordResp {
  id: number
  institutionId: number
  institutionName: string
  deptId: number
  deptName: string
  period: string
  lockStatus: number
  dataStatus: string
  bizFields: Record<string, any>
  createdBy: number
  creatorName: string
  createdAt: string
  updatedAt: string
}

export interface SnapshotResp {
  id: number
  businessDataId: number
  approvalFlowId: number
  snapshotVersion: string
  snapshotData: Record<string, any>
  approvedBy: number
  approverName: string
  approvedAt: string
  createdAt: string
}

export interface CompareResultResp {
  taskId: string
  consistent: boolean
  totalFields: number
  diffCount: number
  diffFields: { fieldName: string; snapshotValue: any; currentValue: any }[]
}

export interface ReportRecordResp {
  id: number
  businessDataId: number
  snapshotId: number
  snapshotVersion: string
  reportStatus: string
  reportTarget: string
  errorReason: string
  reporterName: string
  reportedAt: string
}

export interface AuditLogResp {
  id: number
  operatorId: number
  operatorName: string
  operationType: string
  targetType: string
  targetId: number
  beforeValue: string
  afterValue: string
  clientIp: string
  createdAt: string
}
