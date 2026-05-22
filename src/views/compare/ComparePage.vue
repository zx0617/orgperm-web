<script setup lang="ts">
import { ref } from 'vue'
import { triggerCompare } from '@/api/compare'
import { submitReport } from '@/api/report'
import type { CompareResultResp } from '@/types/bizData'
import { ElMessage } from 'element-plus'

const bizDataId = ref(0)
const snapshotId = ref(0)
const result = ref<CompareResultResp | null>(null)
const loading = ref(false)

async function handleCompare() {
  if (!bizDataId.value || !snapshotId.value) {
    ElMessage.warning('请输入业务数据ID和快照ID')
    return
  }
  loading.value = true
  try {
    const res = await triggerCompare(bizDataId.value, snapshotId.value)
    result.value = res.data
  } finally {
    loading.value = false
  }
}

async function handleReport() {
  if (!result.value?.consistent) return
  try {
    await submitReport({ bizDataId: bizDataId.value, snapshotId: snapshotId.value, reportTarget: '外部监管系统' })
    ElMessage.success('上报成功')
    result.value = null
  } catch { /* handled */ }
}
</script>

<template>
  <div class="page-container">
    <h2 class="page-header">上报前比对校验</h2>
    <div class="table-container">
      <div class="search-bar">
        <el-input-number v-model="bizDataId" placeholder="业务数据ID" :min="1" />
        <el-input-number v-model="snapshotId" placeholder="快照ID" :min="1" />
        <el-button type="primary" :loading="loading" @click="handleCompare">开始比对</el-button>
      </div>

      <div v-if="result" style="margin-top: 20px">
        <el-alert
          :title="result.consistent ? '数据一致，可提交上报' : '数据不一致，上报被拦截！'"
          :type="result.consistent ? 'success' : 'error'"
          :closable="false"
          show-icon
        />
        <div style="margin-top: 12px">
          <span>总字段数: {{ result.totalFields }} | 差异字段数: {{ result.diffCount }}</span>
        </div>
        <el-table v-if="result.diffFields.length > 0" :data="result.diffFields" border style="margin-top: 12px">
          <el-table-column prop="fieldName" label="字段名" />
          <el-table-column prop="snapshotValue" label="快照值" />
          <el-table-column prop="currentValue" label="当前值" />
        </el-table>
        <el-button v-if="result.consistent" type="success" style="margin-top: 16px" @click="handleReport">
          确认提交上报
        </el-button>
      </div>
    </div>
  </div>
</template>
