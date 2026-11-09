<script setup lang="ts">
import ContentPanel from '@/components/ContentPanel.vue'
import { onMounted, ref } from 'vue'
import { ref as dbref, onValue, set } from 'firebase/database'
import { database } from '@/firebase'

const textInput = ref('')
const errorMessage = ref('')

async function syncText() {
  const textRef = dbref(database, 'sharedText')
  try {
    await set(textRef, textInput.value)
    errorMessage.value = 'Pushed'
  } catch (error) {
    errorMessage.value = '[ERROR] ' + error
    console.error(error)
  }
}

onMounted(() => {
  const textRef = dbref(database, 'sharedText')
  onValue(textRef, (snapshot) => {
    const value = snapshot.val()
    if (value !== null) {
      textInput.value = value
      errorMessage.value = 'Received message'
    }
  })
})

async function quickCopy() {
  try {
    await navigator.clipboard.writeText(textInput.value)
    errorMessage.value = 'Copied to clipboard'
  } catch (error: unknown) {
    if (error instanceof Error) {
      errorMessage.value = error.message
    } else {
      errorMessage.value = 'Unknown Error writing to Clipboard'
    }
  }
}

async function quickPaste() {
  if (!navigator?.clipboard) {
    errorMessage.value = "Browser doesn't support setting clipboard"
  }

  try {
    const text = await navigator.clipboard.readText()
    textInput.value = text
    await syncText()
  } catch (error) {
    if (error instanceof Error) {
      errorMessage.value = `Failed to read clipboard data: ${error.message}`
    } else {
      errorMessage.value = 'Unknown Error reading from Clipboard'
    }
  }
}
</script>

<template>
  <ContentPanel>
    <div class="content gn-section-box">
      <div class="gn-section-head">
        <div class="gn-head-left">
        </div>
        <span class="gn-head-badge">{{ errorMessage || 'READY' }}</span>
      </div>

      <textarea class="gn-input editor" v-model="textInput" placeholder="Enter text here to sync..." />

      <div class="toolbar">
        <button class="gn-btn" @click="quickCopy">
          <span class="btn-title-row"><span>QUICK COPY</span></span>
          <span class="btn-subtag">CLIPBOARD</span>
        </button>
        <button class="gn-btn" @click="quickPaste">
          <span class="btn-title-row"><span>QUICK PASTE</span></span>
          <span class="btn-subtag">CLIPBOARD</span>
        </button>
        <button class="gn-btn active" @click="syncText">
          <span class="btn-title-row"><span>SUBMIT</span></span>
          <span class="btn-subtag">SYNC CHANGES</span>
        </button>
      </div>
    </div>
  </ContentPanel>
</template>

<style scoped>
.content {
  width: 100%;
  margin-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

button {
  width: 10rem;
}

.editor {
  height: calc(100vh - 18rem);
  font-family: var(--font-mono);
  font-size: 0.9rem;
  line-height: 1.5;
}

.toolbar {
  display: flex;
  flex-direction: row;
  justify-content: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}
</style>
