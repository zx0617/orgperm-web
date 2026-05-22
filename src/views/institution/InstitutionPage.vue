<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getInstitutionTree, createInstitution, updateInstitution, deleteInstitution } from '@/api/institution'
import type { InstitutionTreeResp } from '@/types/institution'
import { ElMessage, ElMessageBox } from 'element-plus'

const treeData = ref<InstitutionTreeResp[]>([])
const dialogVisible = ref(false)
const isEdit = ref(false)
const form = ref({ id: 0, parentId: null as number | null, institutionCode: '', institutionName: '' })
const loading = ref(false)

async function fetchTree() {
  const res = await getInstitutionTree()
  treeData.value = res.data
}

function handleAdd(parentId?: number) {
  isEdit.value = false
  form.value = { id: 0, parentId: parentId || null, institutionCode: '', institutionName: '' }
  dialogVisible.value = true
}

function handleEdit(node: InstitutionTreeResp) {
  isEdit.value = true
  form.value = { id: node.id, parentId: node.parentId, institutionCode: node.institutionCode, institutionName: node.institutionName }
  dialogVisible.value = true
}

async function handleDelete(node: InstitutionTreeResp) {
  try {
    await ElMessageBox.confirm(`确定删除机构「${node.institutionName}」吗？`, '确认删除', { type: 'warning' })
    await deleteInstitution(node.id)
    ElMessage.success('删除成功')
    fetchTree()
  } catch { /* cancelled */ }
}

async function handleSubmit() {
  if (!form.value.institutionCode || !form.value.institutionName) {
    ElMessage.warning('请填写完整信息')
    return
  }
  loading.value = true
  try {
    if (isEdit.value) {
      await updateInstitution(form.value.id, { institutionName: form.value.institutionName })
      ElMessage.success('更新成功')
    } else {
      await createInstitution(form.value)
      ElMessage.success('创建成功')
    }
    dialogVisible.value = false
    fetchTree()
  } finally {
    loading.value = false
  }
}

onMounted(fetchTree)
</script>

<template>
  <div class="page-container">
    <h2 class="page-header">组织架构管理</h2>
    <div class="table-container">
      <el-button type="primary" @click="handleAdd()" style="margin-bottom: 16px">新增顶层机构</el-button>
      <el-table :data="treeData" row-key="id" border default-expand-all>
        <el-table-column prop="institutionCode" label="机构编码" width="150" />
        <el-table-column prop="institutionName" label="机构名称" min-width="200" />
        <el-table-column prop="level" label="层级" width="80" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'danger'">{{ row.status === 1 ? '启用' : '停用' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="260">
          <template #default="{ row }">
            <el-button size="small" @click="handleAdd(row.id)">添加子机构</el-button>
            <el-button size="small" @click="handleEdit(row)">编辑</el-button>
            <el-button size="small" type="danger" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog :title="isEdit ? '编辑机构' : '新增机构'" v-model="dialogVisible" width="500px">
      <el-form>
        <el-form-item label="机构编码" required>
          <el-input v-model="form.institutionCode" :disabled="isEdit" />
        </el-form-item>
        <el-form-item label="机构名称" required>
          <el-input v-model="form.institutionName" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="loading" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>
