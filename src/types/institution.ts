export interface InstitutionTreeResp {
  id: number
  parentId: number | null
  institutionCode: string
  institutionName: string
  level: number
  status: number
  createdAt: string
  children: InstitutionTreeResp[]
}
