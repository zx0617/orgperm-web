import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getUserPermissions } from '@/api/permission'
import type { PermissionResp } from '@/types/permission'

export const usePermissionStore = defineStore('permission', () => {
  const permissions = ref<PermissionResp[]>([])

  async function fetchPermissions(userId: number) {
    const res = await getUserPermissions(userId)
    permissions.value = res.data
  }

  function hasPermission(scope: string): boolean {
    return permissions.value.some(p => p.permissionScope?.includes(scope))
  }

  return { permissions, fetchPermissions, hasPermission }
})
