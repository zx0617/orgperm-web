export interface LoginReq {
  username: string
  password: string
}

export interface LoginResp {
  token: string
  userId: number
  username: string
  realName: string
  institutionId: number
  deptId: number
  roleCode: string
}

export interface UserDetailResp {
  id: number
  username: string
  realName: string
  institutionId: number
  institutionName: string
  deptId: number
  deptName: string
  status: number
  lastLoginAt: string
  createdAt: string
  roleCode: string
  permissionScope: string[]
}
