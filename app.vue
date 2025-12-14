<template>
  <div class="counter">
    <p class="count">カウント：{{ counter }}</p>
    <div class="buttons">
      <button @click="counterStore.countUp">+</button>
      <button @click="counterStore.countDown">-</button>
      <button @click="counterStore.Reset">Reset</button>
    </div>
  </div>
</template>
<script setup>
const counterStore = useCounterState();
const { counter } = counterStore;
</script>
