<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getSnapshotList } from '@/api/snapshot'
import type { SnapshotResp } from '@/types/bizData'

const list = ref<SnapshotResp[]>([])

async function fetchData() {
  const res = await getSnapshotList()
  list.value = res.data
}

onMounted(fetchData)
</script>

<template>
  <div class="page-container">
    <h2 class="page-header">数据快照管理</h2>
    <div class="table-container">
      <el-table :data="list" border>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="businessDataId" label="业务数据ID" width="120" />
        <el-table-column prop="snapshotVersion" label="快照版本" width="120" />
        <el-table-column prop="approverName" label="终审人" width="120" />
        <el-table-column prop="approvedAt" label="终审时间" width="170" />
        <el-table-column prop="createdAt" label="创建时间" width="170" />
        <el-table-column label="操作">
          <template #default="{ row }">
            <el-button size="small" @click="() => {}">查看详情</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>
