<script setup lang="ts">
import TheWelcome from '../components/TheWelcome.vue'
import list from '../components/list.vue'
import info from '../components/title.vue'
import listDevice from '../components/listDevice.vue'
</script>

<template>
  <main>
    <div class="item" style="width: 100%; padding:40px; background-color: #fbffff;">
    <info/>
    <list /></div>
    <div style="height: 50px;"/>
    <div class="item" style="width: 100%; padding:40px; background-color: #fbffff;"><listDevice/></div>
  </main>
</template>
