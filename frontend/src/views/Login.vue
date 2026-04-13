<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import GlassCard from '../components/ui/GlassCard.vue';
import GlassInput from '../components/ui/GlassInput.vue';
import GlassButton from '../components/ui/GlassButton.vue';

const router = useRouter();
const authStore = useAuthStore();

const email = ref('');
const password = ref('');
const errorMessage = ref('');
const isLoading = ref(false);

const handleLogin = async () => {
  if (!email.value || !password.value) {
    errorMessage.value = 'Preencha todos os campos';
    return;
  }

  isLoading.value = true;
  errorMessage.value = '';

  try {
    await authStore.login(email.value, password.value);
    router.push({ name: 'home' });
  } catch (err) {
    errorMessage.value = err.message || 'Falha ao realizar login. Verifique suas credenciais.';
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 p-6">
    <!-- Círculos decorativos para enfatizar o efeito Glass -->
    <div class="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
    <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse"></div>

    <GlassCard class="w-full max-w-md relative z-10 shadow-2xl border-white/20">
      <template #header>
        <div class="text-center py-4">
          <h1 class="text-3xl font-bold tracking-tight mb-2">X2D <span class="text-blue-400">TICKET</span></h1>
          <p class="text-white/50 text-sm">Entre com suas credenciais para acessar o sistema</p>
        </div>
      </template>

      <form @submit.prevent="handleLogin" class="space-y-6 py-4">
        <div v-if="errorMessage" class="p-4 bg-red-500/20 border border-red-500/30 rounded-xl text-red-300 text-sm text-center animate-shake">
          {{ errorMessage }}
        </div>

        <GlassInput
          v-model="email"
          label="E-mail"
          type="email"
          placeholder="seu@email.com"
          required
        />

        <GlassInput
          v-model="password"
          label="Senha"
          type="password"
          placeholder="••••••••"
          required
        />

        <div class="pt-2">
          <GlassButton
            type="submit"
            class="w-full py-3 text-lg font-semibold"
            :loading="isLoading"
          >
            Entrar no Sistema
          </GlassButton>
        </div>
      </form>

      <template #footer>
        <div class="text-center text-xs text-white/30">
          © 2026 X2D Ticket App • Sistema Interno de Suporte
        </div>
      </template>
    </GlassCard>
  </div>
</template>

<style scoped>
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
}
.animate-shake {
  animation: shake 0.2s ease-in-out 0s 2;
}
</style>
