<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import request from '@/api/request'

const configs = ref<any[]>([])
const dialogVisible = ref(false)
const form = ref({ institutionId: 0, deptId: 0, nodeOrder: 1, nodeName: '', roleCode: 'APPROVER' })
const loading = ref(false)

async function fetchConfigs() {
  const res = await request.get('/approval-configs', { params: { institutionId: 1, deptId: 1 } })
  configs.value = res.data || []
}

async function handleSubmit() {
  loading.value = true
  try {
    await request.post('/approval-configs', form.value)
    ElMessage.success('配置成功')
    dialogVisible.value = false
    fetchConfigs()
  } finally {
    loading.value = false
  }
}

async function handleDelete(id: number) {
  await request.delete(`/approval-configs/${id}`)
  ElMessage.success('删除成功')
  fetchConfigs()
}

onMounted(fetchConfigs)
</script>

<template>
  <div class="page-container">
    <h2 class="page-header">审批流程配置</h2>
    <div class="table-container">
      <el-button type="primary" @click="dialogVisible = true" style="margin-bottom: 16px">新增审批节点</el-button>
      <el-table :data="configs" border>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="nodeOrder" label="节点顺序" width="100" />
        <el-table-column prop="nodeName" label="节点名称" width="200" />
        <el-table-column prop="roleCode" label="审批角色" width="150" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'danger'">{{ row.status === 1 ? '启用' : '停用' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作">
          <template #default="{ row }">
            <el-button size="small" type="danger" @click="handleDelete(row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog title="新增审批节点" v-model="dialogVisible" width="500px">
      <el-form>
        <el-form-item label="机构ID" required><el-input-number v-model="form.institutionId" :min="1" /></el-form-item>
        <el-form-item label="部门ID" required><el-input-number v-model="form.deptId" :min="1" /></el-form-item>
        <el-form-item label="节点顺序" required><el-input-number v-model="form.nodeOrder" :min="1" :max="3" /></el-form-item>
        <el-form-item label="节点名称" required><el-input v-model="form.nodeName" /></el-form-item>
        <el-form-item label="审批角色" required>
          <el-select v-model="form.roleCode">
            <el-option label="审批人" value="APPROVER" />
            <el-option label="管理员" value="ADMIN" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="loading" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>
