<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getPendingTasks, getCompletedTasks, approveFlow, rejectApproval, getApprovalDetail } from '@/api/approval'
import type { ApprovalTaskResp, ApprovalFlowResp } from '@/types/approval'
import { ElMessage } from 'element-plus'

const pendingList = ref<ApprovalTaskResp[]>([])
const completedList = ref<ApprovalTaskResp[]>([])
const activeTab = ref('pending')
const detailDrawer = ref(false)
const detail = ref<ApprovalFlowResp | null>(null)
const opinion = ref('')

async function fetchPending() {
  const res = await getPendingTasks({ pageNum: 1, pageSize: 50 })
  pendingList.value = res.data.records
}

async function fetchCompleted() {
  const res = await getCompletedTasks({ pageNum: 1, pageSize: 50 })
  completedList.value = res.data.records
}

async function viewDetail(id: number) {
  const res = await getApprovalDetail(id)
  detail.value = res.data
  detailDrawer.value = true
}

async function handleApprove(id: number) {
  try {
    await approveFlow(id, { comment: opinion.value || '同意' })
    ElMessage.success('审批通过')
    detailDrawer.value = false
    opinion.value = ''
    fetchPending()
  } catch { /* handled */ }
}

async function handleReject(id: number) {
  const comment = opinion.value || '不同意'
  try {
    await rejectApproval(id, { comment })
    ElMessage.success('已退回')
    detailDrawer.value = false
    opinion.value = ''
    fetchPending()
  } catch { /* handled */ }
}

function getStatusText(status: string) {
  const map: Record<string, string> = { DRAFT: '草稿', FIRST_REVIEW: '初审中', SECOND_REVIEW: '复核中', FINAL_REVIEW: '终审中', PASSED: '已通过', REJECTED: '已退回' }
  return map[status] || status
}

onMounted(() => { fetchPending(); fetchCompleted() })
</script>

<template>
  <div class="page-container">
    <h2 class="page-header">分级审批工作台</h2>
    <div class="table-container">
      <el-tabs v-model="activeTab" @tab-change="activeTab === 'pending' ? fetchPending() : fetchCompleted()">
        <el-tab-pane label="待审批" name="pending">
          <el-table :data="pendingList" border>
            <el-table-column prop="id" label="审批ID" width="80" />
            <el-table-column prop="institutionName" label="机构" width="150" />
            <el-table-column prop="deptName" label="部门" width="150" />
            <el-table-column prop="period" label="报表期次" width="120" />
            <el-table-column prop="submitterName" label="提交人" width="100" />
            <el-table-column label="状态" width="100">
              <template #default="{ row }"><el-tag>{{ getStatusText(row.flowStatus) }}</el-tag></template>
            </el-table-column>
            <el-table-column label="操作">
              <template #default="{ row }">
                <el-button size="small" @click="viewDetail(row.id)">查看详情</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="已审批" name="completed">
          <el-table :data="completedList" border>
            <el-table-column prop="id" label="审批ID" width="80" />
            <el-table-column prop="institutionName" label="机构" width="150" />
            <el-table-column prop="deptName" label="部门" width="150" />
            <el-table-column prop="period" label="报表期次" width="120" />
            <el-table-column label="状态" width="100">
              <template #default="{ row }"><el-tag :type="row.flowStatus === 'PASSED' ? 'success' : 'danger'">{{ getStatusText(row.flowStatus) }}</el-tag></template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </div>

    <el-drawer v-model="detailDrawer" title="审批详情" size="500px">
      <div v-if="detail">
        <el-descriptions :column="1" border>
          <el-descriptions-item label="审批ID">{{ detail.id }}</el-descriptions-item>
          <el-descriptions-item label="提交人">{{ detail.submitterName }}</el-descriptions-item>
          <el-descriptions-item label="状态">{{ getStatusText(detail.flowStatus) }}</el-descriptions-item>
          <el-descriptions-item label="当前节点">{{ detail.currentNode }}</el-descriptions-item>
        </el-descriptions>
        <div style="margin-top: 20px">
          <el-input v-model="opinion" type="textarea" placeholder="请输入审批意见" :rows="3" />
        </div>
        <div style="margin-top: 20px; display: flex; gap: 12px; justify-content: flex-end">
          <el-button type="danger" @click="handleReject(detail!.id)">退回</el-button>
          <el-button type="primary" @click="handleApprove(detail!.id)">通过</el-button>
        </div>
      </div>
    </el-drawer>
  </div>
</template>
