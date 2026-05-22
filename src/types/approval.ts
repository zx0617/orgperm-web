export interface ApprovalFlowResp {
  id: number
  institutionId: number
  deptId: number
  businessDataId: number
  flowStatus: string
  currentNode: number
  submitterId: number
  submitterName: string
  submittedAt: string
  approvedAt: string
  nodeRecords: Record<string, any>
}

export interface ApprovalTaskResp {
  id: number
  businessDataId: number
  flowStatus: string
  currentNode: number
  nodeName: string
  institutionName: string
  deptName: string
  period: string
  submitterName: string
  submittedAt: string
  createdAt: string
}

export interface ApprovalConfig {
  id: number
  institutionId: number
  deptId: number
  nodeOrder: number
  nodeName: string
  roleCode: string
  status: number
}
