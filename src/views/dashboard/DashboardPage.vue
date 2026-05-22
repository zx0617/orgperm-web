<script setup lang="ts">
</script>

<template>
  <div class="page-container">
    <h2 class="page-header">系统首页</h2>
    <el-row :gutter="20">
      <el-col :span="6" v-for="card in cards" :key="card.title">
        <el-card shadow="hover">
          <div class="card-content">
            <div class="card-title">{{ card.title }}</div>
            <div class="card-value">{{ card.value }}</div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script lang="ts">
const cards = [
  { title: '机构总数', value: '--' },
  { title: '部门总数', value: '--' },
  { title: '待审批任务', value: '--' },
  { title: '本月上报数', value: '--' },
]
</script>

<style scoped>
.card-content { text-align: center; padding: 20px; }
.card-title { font-size: 14px; color: #909399; margin-bottom: 8px; }
.card-value { font-size: 28px; font-weight: bold; color: #303133; }
</style>
