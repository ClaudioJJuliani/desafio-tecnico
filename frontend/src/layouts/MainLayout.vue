<script setup>
import { ref } from "vue";
import { RouterView } from "vue-router";
import Sidebar from "./Sidebar.vue";
import Header from "./Header.vue";

const isSidebarOpen = ref(true);

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value;
};
</script>

<template>
  <div class="flex min-h-screen bg-slate-900 text-white overflow-hidden">
    <!-- Sidebar -->
    <Sidebar :is-open="isSidebarOpen" />

    <!-- Main Content Area -->
    <div class="flex-1 flex flex-col relative overflow-hidden">
      <!-- Header -->
      <Header @toggle-sidebar="toggleSidebar" />

      <!-- Page Content -->
      <!-- <main class="flex-1 overflow-y-auto p-8 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed">
      -->
      <main
        class="flex-1 overflow-y-auto p-8 bg-[url('../assets/img/bg.png')] bg-fixed"
      >
        <RouterView />
      </main>
    </div>
  </div>
</template>

<style scoped>
/* Glassmorphism scrollbar */
main::-webkit-scrollbar {
  width: 6px;
}
main::-webkit-scrollbar-track {
  background: transparent;
}
main::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
}
main::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.2);
}
</style>
