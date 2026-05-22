<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getAuditLogList } from '@/api/auditLog'
import type { AuditLogResp } from '@/types/bizData'

const list = ref<AuditLogResp[]>([])
const total = ref(0)
const pageNum = ref(1)
const pageSize = ref(20)
const filters = ref({ operationType: '', startTime: '', endTime: '' })

async function fetchData() {
  const res = await getAuditLogList({
    pageNum: pageNum.value,
    pageSize: pageSize.value,
    operationType: filters.value.operationType || undefined,
    startTime: filters.value.startTime || undefined,
    endTime: filters.value.endTime || undefined,
  })
  list.value = res.data.records
  total.value = res.data.total
}

const opTypeOptions = [
  'LOGIN', 'DATA_CREATE', 'DATA_UPDATE', 'APPROVAL_SUBMIT',
  'APPROVAL_PASS', 'APPROVAL_REJECT', 'SNAPSHOT_CREATE',
  'DATA_LOCK', 'DATA_REPORT',
]

function getOpTypeText(type: string) {
  const map: Record<string, string> = {
    LOGIN: '登录', DATA_CREATE: '数据创建', DATA_UPDATE: '数据更新',
    APPROVAL_SUBMIT: '提交审批', APPROVAL_PASS: '审批通过', APPROVAL_REJECT: '审批退回',
    SNAPSHOT_CREATE: '快照生成', DATA_LOCK: '数据锁定', DATA_REPORT: '数据上报',
  }
  return map[type] || type
}

onMounted(fetchData)
</script>

<template>
  <div class="page-container">
    <h2 class="page-header">审计日志中心</h2>
    <div class="table-container">
      <div class="search-bar">
        <el-select v-model="filters.operationType" placeholder="操作类型" clearable style="width: 180px">
          <el-option v-for="t in opTypeOptions" :key="t" :label="getOpTypeText(t)" :value="t" />
        </el-select>
        <el-date-picker v-model="filters.startTime" type="datetime" placeholder="开始时间" />
        <el-date-picker v-model="filters.endTime" type="datetime" placeholder="结束时间" />
        <el-button type="primary" @click="fetchData">查询</el-button>
      </div>

      <el-table :data="list" border>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column label="操作类型" width="140">
          <template #default="{ row }">{{ getOpTypeText(row.operationType) }}</template>
        </el-table-column>
        <el-table-column prop="operatorName" label="操作人" width="120" />
        <el-table-column prop="targetType" label="对象类型" width="120" />
        <el-table-column prop="targetId" label="对象ID" width="80" />
        <el-table-column prop="clientIp" label="IP地址" width="140" />
        <el-table-column prop="createdAt" label="操作时间" width="170" />
        <el-table-column label="操作">
          <template #default="{ row }">
            <el-button size="small" @click="() => {}">详情</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        v-model:current-page="pageNum" v-model:page-size="pageSize" :total="total"
        layout="total, sizes, prev, pager, next" @change="fetchData" style="margin-top: 16px"
      />
    </div>
  </div>
</template>
