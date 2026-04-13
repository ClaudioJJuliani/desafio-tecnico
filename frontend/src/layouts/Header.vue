<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import UsersModal from '../components/UsersModal.vue';
import ParamsModal from '../components/ParamsModal.vue';

defineEmits(['toggle-sidebar']);

const router = useRouter();
const authStore = useAuthStore();
const isAdminMenuOpen = ref(false);
const isUsersModalOpen = ref(false);
const isParamsModalOpen = ref(false);

const toggleAdminMenu = () => {
  isAdminMenuOpen.value = !isAdminMenuOpen.value;
};

const handleLogout = () => {
  authStore.logout();
  router.push({ name: 'login' });
};
</script>

<template>
  <header class="h-20 glass border-b border-white/10 px-8 flex items-center justify-between z-10">
    <button @click="$emit('toggle-sidebar')" class="p-2 hover:bg-white/10 rounded-lg transition-colors">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>

    <div class="relative">
      <button 
        @click.stop="toggleAdminMenu"
        class="flex items-center space-x-3 glass-button py-1.5 px-3"
      >
        <div class="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-sm font-bold shadow-lg shadow-blue-500/20">
          {{ authStore.userName.charAt(0) }}
        </div>
        <div class="text-left hidden md:block">
          <p class="text-sm font-semibold leading-tight">{{ authStore.userName }}</p>
          <p class="text-[10px] text-white/50 leading-tight uppercase font-bold tracking-tighter">{{ authStore.user?.user_role }}</p>
        </div>
      </button>

      <!-- User Menu Card -->
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="transform opacity-0 scale-95"
        enter-to-class="transform opacity-100 scale-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="transform opacity-100 scale-100"
        leave-to-class="transform opacity-0 scale-95"
      >
        <div 
          v-if="isAdminMenuOpen" 
          v-click-outside="() => isAdminMenuOpen = false"
          class="absolute right-0 mt-3 w-56 glass-dark rounded-2xl p-2 shadow-2xl border border-white/20 z-30"
        >
          <!-- Seção Admin -->
          <div v-if="authStore.isAdmin">
            <div class="p-3 text-[10px] text-white/40 uppercase font-bold tracking-widest border-b border-white/5 mb-1">Administração</div>
            <button 
              @click="isParamsModalOpen = true; isAdminMenuOpen = false"
              class="w-full text-left p-3 hover:bg-white/10 rounded-xl transition-colors flex items-center text-sm"
            >
              <span class="mr-3">⚙️</span> Parâmetros
            </button>
            <button 
              @click="isUsersModalOpen = true; isAdminMenuOpen = false"
              class="w-full text-left p-3 hover:bg-white/10 rounded-xl transition-colors flex items-center text-sm"
            >
              <span class="mr-3">👥</span> Usuários
            </button>
            <div class="h-[1px] bg-white/5 my-2 mx-3"></div>
          </div>

          <!-- Seção Perfil -->
          <div class="p-3 text-[10px] text-white/40 uppercase font-bold tracking-widest">Minha Conta</div>
          <button 
            @click="handleLogout"
            class="w-full text-left p-3 hover:bg-red-500/10 text-red-300 rounded-xl transition-colors flex items-center text-sm"
          >
            <span class="mr-3">🚪</span> Sair do Sistema
          </button>
        </div>
      </Transition>
    </div>

    <!-- Modais Administrativos -->
    <UsersModal :show="isUsersModalOpen" @close="isUsersModalOpen = false" />
    <ParamsModal :show="isParamsModalOpen" @close="isParamsModalOpen = false" />
  </header>
</template>

<script>
// Diretiva simples para fechar o menu ao clicar fora
export default {
  directives: {
    'click-outside': {
      mounted(el, binding) {
        el.clickOutsideEvent = (event) => {
          if (!(el === event.target || el.contains(event.target))) {
            binding.value(event);
          }
        };
        document.body.addEventListener('click', el.clickOutsideEvent);
      },
      unmounted(el) {
        document.body.removeEventListener('click', el.clickOutsideEvent);
      }
    }
  }
}
</script>
