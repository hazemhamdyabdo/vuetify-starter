<script lang="ts" setup>
import SvgIcon from '../app/SvgIcon.vue'

interface UploadedFile {
  id: string
  name: string
  size: number
  status: 'uploading' | 'uploaded' | 'error'
  progress: number
  file: File
}

interface Props {
  sensorType: string
  accept?: string
  multiple?: boolean
}

withDefaults(defineProps<Props>(), {
  accept: '*',
  multiple: true,
})

const emit = defineEmits<{
  filesUploaded: [files: UploadedFile[]]
}>()

const isDragOver = ref(false)
const fileInput = ref<HTMLInputElement>()
const uploadedFiles = ref<UploadedFile[]>([])
const isUploading = ref(false)

function formatFileSize(bytes: number): string {
  if (bytes === 0)
    return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${Number.parseFloat((bytes / k ** i).toFixed(2))} ${sizes[i]}`
}

function generateFileId(): string {
  return Math.random().toString(36).substr(2, 9)
}

function handleFiles(files: FileList | File[]) {
  const fileArray = Array.from(files)

  fileArray.forEach((file) => {
    const uploadedFile: UploadedFile = {
      id: generateFileId(),
      name: file.name,
      size: file.size,
      status: 'uploading',
      progress: 0,
      file,
    }

    uploadedFiles.value.push(uploadedFile)
    simulateUpload(uploadedFile)
  })
}

function simulateUpload(file: UploadedFile) {
  isUploading.value = true

  // Simulate upload progress
  const interval = setInterval(() => {
    file.progress += Math.random() * 30

    if (file.progress >= 100) {
      file.progress = 100
      file.status = 'uploaded'
      clearInterval(interval)

      // Check if all uploads are complete
      const stillUploading = uploadedFiles.value.some(f => f.status === 'uploading')
      if (!stillUploading) {
        isUploading.value = false
        emit('filesUploaded', uploadedFiles.value)
      }
    }
  }, 200)
}

function onFileInputChange(event: Event) {
  const target = event.target as HTMLInputElement
  if (target.files && target.files.length > 0) {
    handleFiles(target.files)
  }
}

function onDrop(event: DragEvent) {
  event.preventDefault()
  isDragOver.value = false

  if (event.dataTransfer?.files) {
    handleFiles(event.dataTransfer.files)
  }
}

function onDragOver(event: DragEvent) {
  event.preventDefault()
  isDragOver.value = true
}

function onDragLeave() {
  isDragOver.value = false
}

function browseFiles() {
  fileInput.value?.click()
}

function removeFile(fileId: string) {
  const index = uploadedFiles.value.findIndex(f => f.id === fileId)
  if (index > -1) {
    uploadedFiles.value.splice(index, 1)
  }
}

function getFileIcon(fileName: string): string {
  const extension = fileName.split('.').pop()?.toLowerCase()

  switch (extension) {
    case 'pdf':
      return 'mdi-file-pdf-box'
    case 'doc':
    case 'docx':
      return 'mdi-file-word-box'
    case 'xls':
    case 'xlsx':
      return 'mdi-file-excel-box'
    case 'jpg':
    case 'jpeg':
    case 'png':
    case 'gif':
      return 'mdi-file-jpg-box'
    case 'zip':
    case 'rar':
      return 'mdi-file-zip-box'
    default:
      return 'mdi-file-document-box'
  }
}
</script>

<template>
  <div class="file-upload-container">
    <!-- Upload Area -->
    <div
      v-if="uploadedFiles.length === 0"
      class="upload-area"
      :class="{ 'drag-over': isDragOver }"
      @drop="onDrop"
      @dragover="onDragOver"
      @dragleave="onDragLeave"
      @click="browseFiles"
    >
      <SvgIcon name="Icon container" />
      <div>
        <p class="text-neutral-600 text-14 font-600 ">
          Upload {{ sensorType }} Files
        </p>
        <p class="text-neutral-400 text-12 ">
          JPEG, PNG and PDG, up to 50MB
        </p>
      </div>
      <VSpacer />
      <VBtn
        color="neutral-100"
        variant="outlined"
        rounded="xl"
        @click.stop="browseFiles"
      >
        <span class="text-neutral-600 text-12 font-600 text-capitalize">
          Browse File
        </span>
      </VBtn>
    </div>

    <!-- File List -->
    <div v-if="uploadedFiles.length > 0" class="uploaded-files">
      <div
        v-for="file in uploadedFiles"
        :key="file.id"
        class="file-item"
      >
        <div class="file-info">
          <VIcon :icon="getFileIcon(file.name)" color="error-500" size="24" class="me-3" />
          <div class="file-details">
            <p class="text-neutral-700 text-14 font-600">
              {{ file.name }}
            </p>
            <div class="file-meta">
              <span class="text-neutral-400 text-12">{{ formatFileSize(file.size) }}</span>
              <span
                v-if="file.status === 'uploaded'"
                class="text-success-600 font-600 text-12 ms-2"
              >
                <!-- refresh-circle -->
                <VIcon icon="mdi-check-circle" size="16" color="success-600" class="pb-1" />
                Uploaded
              </span>
              <span
                v-else-if="file.status === 'uploading'"
                class="text-warning text-12 ms-2"
              >
                ● Uploading...
              </span>
            </div>
            <!-- Progress Bar -->
            <VProgressLinear
              v-if="file.status === 'uploading'"
              :model-value="file.progress"
              color="brand-400"
              height="4"
              class="mt-2"
            />
          </div>
        </div>
        <div class="file-actions">
          <VBtn
            icon
            variant="text"
            size="small"
            color="neutral-400"
            @click="removeFile(file.id)"
          >
            <VIcon icon="mdi-close" size="16" />
          </VBtn>
        </div>
      </div>

      <!-- Add More Files Button -->
      <div class="add-more-section mt-4">
        <p class="text-neutral-400 text-14 mb-2">
          Choose a file or drag & drop it here
        </p>
        <VBtn
          color="neutral-200"
          variant="outlined"
          rounded="xl"
          @click="browseFiles"
        >
          <p class="text-neutral-600 text-12 font-600 text-capitalize">
            Browse File
          </p>
        </VBtn>
      </div>
    </div>

    <!-- Hidden File Input -->
    <input
      ref="fileInput"
      type="file"
      :accept="accept"
      :multiple="multiple"
      style="display: none"
      @change="onFileInputChange"
    >
  </div>
</template>

<style scoped>
.file-upload-container {
  width: 100%;
}

.upload-area {
  border-radius: 16px;
  border: 1px dashed #e2e8f0;
  padding: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  justify-content: space-between;
}

.upload-area:hover,
.upload-area.drag-over {
  border-color: #1976d2;
  background-color: #f3f8ff;
}

.uploaded-files {
  border-radius: 16px;
  border: 1px solid #e2e8f0;
  padding: 16px;
}

.file-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  margin-bottom: 8px;
  background-color: white;
}

.file-info {
  display: flex;
  align-items: center;
  flex: 1;
}

.file-details {
  flex: 1;
}

.file-meta {
  display: flex;
  align-items: center;
  margin-top: 4px;
}

.file-actions {
  display: flex;
  align-items: center;
}

.add-more-section {
  text-align: center;
}
</style>
