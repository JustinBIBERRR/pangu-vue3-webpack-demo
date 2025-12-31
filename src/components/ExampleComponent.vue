<template>
  <div class="example-component">
    <h2>示例组件</h2>
    <p>计数器: {{ count }}</p>
    <button @click="increment">增加</button>
    <button @click="decrement">减少</button>
    <p v-if="count > 5" class="warning">计数器已超过 5！</p>
    <p>消息: {{ message }}</p>
    <input v-model="message" placeholder="输入消息" />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// 响应式数据
const count = ref(0)
const message = ref('欢迎使用 Vue3！')

// 方法
const increment = () => {
  count.value++
}

const decrement = () => {
  count.value--
}

// 生命周期钩子
onMounted(() => {
  console.log('组件已挂载')
})

onUnmounted(() => {
  console.log('组件已卸载')
})
</script>

<style scoped>
.example-component {
  margin-top: 20px;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  max-width: 400px;
  margin-left: auto;
  margin-right: auto;
}

h2 {
  color: #2c3e50;
  margin-bottom: 15px;
}

button {
  margin: 5px;
  padding: 8px 16px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

button:hover {
  background-color: #35a372;
}

input {
  margin-top: 10px;
  padding: 8px;
  width: 100%;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-sizing: border-box;
}

.warning {
  color: #e74c3c;
  font-weight: bold;
  margin-top: 10px;
}
</style>

