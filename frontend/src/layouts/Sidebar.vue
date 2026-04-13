<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const props = defineProps({
  isOpen: Boolean
});

const router = useRouter();
const authStore = useAuthStore();

const logout = () => {
  authStore.logout();
  router.push({ name: 'login' });
};

const widthClass = computed(() => props.isOpen ? 'w-64' : 'w-20');
</script>

<template>
  <aside 
    :class="[widthClass]"
    class="glass-dark border-r border-white/10 transition-all duration-300 flex flex-col z-20"
  >
    <div class="p-6 flex items-center justify-center h-20">
      <div class="font-bold text-xl tracking-wider truncate" v-if="isOpen">X2D <span class="text-blue-400">TICKET</span></div>
      <div class="font-bold text-xl" v-else>X2D</div>
    </div>

    <nav class="flex-1 px-4 py-4 space-y-2">
      <router-link 
        to="/" 
        class="flex items-center p-3 rounded-xl hover:bg-white/10 transition-colors"
        active-class="bg-white/15"
      >
        <span class="w-8 flex justify-center text-lg">🏠</span>
        <span v-if="isOpen" class="ml-3 font-medium">Dashboard</span>
      </router-link>
      
      <router-link 
        to="/tickets" 
        class="flex items-center p-3 rounded-xl hover:bg-white/10 transition-colors"
        active-class="bg-white/15"
      >
        <span class="w-8 flex justify-center text-lg">🎫</span>
        <span v-if="isOpen" class="ml-3 font-medium">Tickets</span>
      </router-link>
    </nav>

    <div class="p-4 border-t border-white/10">
      <button 
        @click="logout"
        class="w-full flex items-center p-3 rounded-xl hover:bg-red-500/20 text-red-400 transition-colors"
      >
        <span class="w-8 flex justify-center text-lg">🚪</span>
        <span v-if="isOpen" class="ml-3 font-medium">Sair</span>
      </button>
    </div>
  </aside>
</template>
