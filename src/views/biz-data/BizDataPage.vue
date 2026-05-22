<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getBizDataList, createBizData, updateBizData, submitApproval } from '@/api/bizData'
import type { BizDataRecordResp } from '@/types/bizData'
import { ElMessage } from 'element-plus'

const list = ref<BizDataRecordResp[]>([])
const total = ref(0)
const pageNum = ref(1)
const pageSize = ref(20)
const dialogVisible = ref(false)
const isEdit = ref(false)
const form = ref({ id: 0, institutionId: 0, deptId: 0, period: '', bizFields: {} as Record<string, any> })
const loading = ref(false)

async function fetchData() {
  const res = await getBizDataList({ pageNum: pageNum.value, pageSize: pageSize.value })
  list.value = res.data.records
  total.value = res.data.total
}

function handleAdd() {
  isEdit.value = false
  form.value = { id: 0, institutionId: 0, deptId: 0, period: '', bizFields: {} }
  dialogVisible.value = true
}

function handleEdit(row: BizDataRecordResp) {
  isEdit.value = true
  form.value = { id: row.id, institutionId: row.institutionId, deptId: row.deptId, period: row.period, bizFields: row.bizFields || {} }
  dialogVisible.value = true
}

async function handleSubmit() {
  loading.value = true
  try {
    if (isEdit.value) {
      await updateBizData(form.value.id, { period: form.value.period, bizFields: form.value.bizFields })
    } else {
      await createBizData(form.value)
    }
    ElMessage.success(isEdit.value ? '更新成功' : '创建成功')
    dialogVisible.value = false
    fetchData()
  } finally {
    loading.value = false
  }
}

async function handleSubmitApproval(id: number) {
  try {
    await submitApproval(id)
    ElMessage.success('已提交审批')
    fetchData()
  } catch { /* handled */ }
}

function getStatusType(status: string) {
  const map: Record<string, string> = { DRAFT: 'info', APPROVING: 'warning', LOCKED: 'success', REPORTED: '' }
  return map[status] || 'info'
}

function getStatusText(status: string) {
  const map: Record<string, string> = { DRAFT: '草稿', APPROVING: '审批中', LOCKED: '已锁定', REPORTED: '已上报' }
  return map[status] || status
}

onMounted(fetchData)
</script>

<template>
  <div class="page-container">
    <h2 class="page-header">报表数据管理</h2>
    <div class="table-container">
      <el-button type="primary" @click="handleAdd" style="margin-bottom: 16px">新增报表数据</el-button>
      <el-table :data="list" border>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="institutionName" label="机构" width="150" />
        <el-table-column prop="deptName" label="部门" width="150" />
        <el-table-column prop="period" label="报表期次" width="120" />
        <el-table-column prop="dataStatus" label="数据状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.dataStatus)">{{ getStatusText(row.dataStatus) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="creatorName" label="创建人" width="100" />
        <el-table-column prop="createdAt" label="创建时间" width="170" />
        <el-table-column label="操作" width="220">
          <template #default="{ row }">
            <el-button size="small" @click="handleEdit(row)" :disabled="row.lockStatus === 1">编辑</el-button>
            <el-button size="small" type="primary" @click="handleSubmitApproval(row.id)"
              :disabled="row.dataStatus !== 'DRAFT'">提交审批</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        v-model:current-page="pageNum" v-model:page-size="pageSize" :total="total"
        layout="total, sizes, prev, pager, next" @change="fetchData" style="margin-top: 16px"
      />
    </div>

    <el-dialog :title="isEdit ? '编辑报表数据' : '新增报表数据'" v-model="dialogVisible" width="500px">
      <el-form>
        <el-form-item label="机构ID" required><el-input-number v-model="form.institutionId" :min="1" :disabled="isEdit" /></el-form-item>
        <el-form-item label="部门ID" required><el-input-number v-model="form.deptId" :min="1" :disabled="isEdit" /></el-form-item>
        <el-form-item label="报表期次" required><el-input v-model="form.period" /></el-form-item>
        <el-form-item label="业务字段(JSON)">
          <el-input v-model="form.bizFields" type="textarea" :rows="4" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="loading" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>
