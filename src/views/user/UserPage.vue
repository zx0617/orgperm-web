<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getUserList, createUser, updateUser, updateUserStatus } from '@/api/user'
import { getInstitutionTree } from '@/api/institution'
import { assignPermission } from '@/api/permission'
import type { UserDetailResp } from '@/types/user'
import type { InstitutionTreeResp } from '@/types/institution'
import { ElMessage } from 'element-plus'

const list = ref<UserDetailResp[]>([])
const total = ref(0)
const pageNum = ref(1)
const pageSize = ref(20)
const dialogVisible = ref(false)
const permDialogVisible = ref(false)
const isEdit = ref(false)
const form = ref({ id: 0, username: '', password: '', realName: '', institutionId: 0, deptId: 0 })
const permForm = ref({ userId: 0, roleCode: 'OPERATOR', institutionId: 0, deptId: 0, permissionScope: [] as string[] })
const loading = ref(false)
const treeData = ref<InstitutionTreeResp[]>([])

async function fetchData() {
  const res = await getUserList({ pageNum: pageNum.value, pageSize: pageSize.value })
  list.value = res.data.records
  total.value = res.data.total
}

async function fetchTree() {
  const res = await getInstitutionTree()
  treeData.value = res.data
}

function handleAdd() {
  isEdit.value = false
  form.value = { id: 0, username: '', password: '', realName: '', institutionId: 0, deptId: 0 }
  dialogVisible.value = true
}

function handleEdit(row: UserDetailResp) {
  isEdit.value = true
  form.value = { id: row.id, username: row.username, password: '', realName: row.realName, institutionId: row.institutionId, deptId: row.deptId }
  dialogVisible.value = true
}

function handleAssignPerm(row: UserDetailResp) {
  permForm.value = { userId: row.id, roleCode: row.roleCode || 'OPERATOR', institutionId: row.institutionId, deptId: row.deptId, permissionScope: [] }
  permDialogVisible.value = true
}

async function handleSubmit() {
  loading.value = true
  try {
    if (isEdit.value) {
      await updateUser(form.value.id, { realName: form.value.realName, institutionId: form.value.institutionId, deptId: form.value.deptId })
    } else {
      await createUser(form.value)
    }
    ElMessage.success(isEdit.value ? '更新成功' : '创建成功')
    dialogVisible.value = false
    fetchData()
  } finally {
    loading.value = false
  }
}

async function handlePermSubmit() {
  await assignPermission(permForm.value)
  ElMessage.success('权限分配成功')
  permDialogVisible.value = false
}

async function handleToggleStatus(row: UserDetailResp) {
  const newStatus = row.status === 1 ? 0 : 1
  await updateUserStatus(row.id, newStatus)
  ElMessage.success('状态已更新')
  fetchData()
}

onMounted(() => { fetchData(); fetchTree() })
</script>

<template>
  <div class="page-container">
    <h2 class="page-header">用户权限管理</h2>
    <div class="table-container">
      <el-button type="primary" @click="handleAdd" style="margin-bottom: 16px">新增用户</el-button>
      <el-table :data="list" border>
        <el-table-column prop="username" label="用户名" width="120" />
        <el-table-column prop="realName" label="姓名" width="100" />
        <el-table-column prop="institutionName" label="所属机构" width="150" />
        <el-table-column prop="deptName" label="所属部门" width="150" />
        <el-table-column prop="roleCode" label="角色" width="100" />
        <el-table-column prop="status" label="状态" width="80">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'danger'">{{ row.status === 1 ? '启用' : '停用' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="260">
          <template #default="{ row }">
            <el-button size="small" @click="handleEdit(row)">编辑</el-button>
            <el-button size="small" @click="handleAssignPerm(row)">分配权限</el-button>
            <el-button size="small" :type="row.status === 1 ? 'warning' : 'success'" @click="handleToggleStatus(row)">
              {{ row.status === 1 ? '停用' : '启用' }}
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        v-model:current-page="pageNum" v-model:page-size="pageSize" :total="total"
        layout="total, sizes, prev, pager, next" @change="fetchData" style="margin-top: 16px"
      />
    </div>

    <el-dialog :title="isEdit ? '编辑用户' : '新增用户'" v-model="dialogVisible" width="500px">
      <el-form>
        <el-form-item label="用户名" required><el-input v-model="form.username" :disabled="isEdit" /></el-form-item>
        <el-form-item v-if="!isEdit" label="密码" required><el-input v-model="form.password" type="password" /></el-form-item>
        <el-form-item label="姓名" required><el-input v-model="form.realName" /></el-form-item>
        <el-form-item label="所属机构" required>
          <el-input-number v-model="form.institutionId" :min="1" />
        </el-form-item>
        <el-form-item label="所属部门" required>
          <el-input-number v-model="form.deptId" :min="1" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="loading" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog title="分配权限" v-model="permDialogVisible" width="500px">
      <el-form>
        <el-form-item label="角色">
          <el-select v-model="permForm.roleCode">
            <el-option label="管理员" value="ADMIN" />
            <el-option label="操作员" value="OPERATOR" />
            <el-option label="审批人" value="APPROVER" />
            <el-option label="稽核员" value="AUDITOR" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="permDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handlePermSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>
