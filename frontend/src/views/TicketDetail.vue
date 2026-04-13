<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '../services/api';
import GlassCard from '../components/ui/GlassCard.vue';
import GlassButton from '../components/ui/GlassButton.vue';
import GlassInput from '../components/ui/GlassInput.vue';

const route = useRoute();
const router = useRouter();

const ticket = ref(null);
const isLoading = ref(true);
const isUpdating = ref(false);
const error = ref(null);
const successMessage = ref('');

const form = ref({
  status: '',
  resolution_summary: ''
});

const fetchTicket = async () => {
  isLoading.value = true;
  error.value = null;
  try {
    const response = await api.get(`/tickets/${route.params.id}`);
    ticket.value = response.data.data;
    form.value.status = ticket.value.status;
    form.value.resolution_summary = ticket.value.resolution_summary || '';
  } catch (err) {
    error.value = err.message || 'Erro ao carregar ticket';
  } finally {
    isLoading.value = false;
  }
};

const updateStatus = async () => {
  isUpdating.value = true;
  error.value = null;
  successMessage.value = '';

  try {
    const response = await api.patch(`/tickets/${ticket.value.id}/status`, {
      status: form.value.status,
      resolution_summary: form.value.status === 'closed' ? form.value.resolution_summary : undefined
    });
    
    ticket.value = response.data.data;
    successMessage.value = 'Status atualizado com sucesso!';
    
    // Esconde a mensagem após 3 segundos
    setTimeout(() => { successMessage.value = '' }, 3000);
  } catch (err) {
    error.value = err.message || 'Erro ao atualizar status';
  } finally {
    isUpdating.value = false;
  }
};

const nextValidStatuses = computed(() => {
  if (!ticket.value) return [];
  const transitions = {
    open: ['in_progress', 'closed'],
    in_progress: ['closed'],
    closed: []
  };
  return transitions[ticket.value.status] || [];
});

const getStatusLabel = (status) => {
  const labels = {
    open: 'Aberto',
    in_progress: 'Em Progresso',
    closed: 'Fechado'
  };
  return labels[status] || status;
};

const formatDate = (dateString) => {
  if (!dateString) return '-';
  return new Date(dateString).toLocaleDateString('pt-BR', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
};

onMounted(fetchTicket);
</script>

<template>
  <div class="max-w-4xl mx-auto space-y-6">
    <!-- Breadcrumb e Ações -->
    <div class="flex items-center justify-between">
      <button @click="router.back()" class="text-white/50 hover:text-white flex items-center transition-colors">
        <span class="mr-2">←</span> Voltar para a lista
      </button>
    </div>

    <div v-if="isLoading" class="flex justify-center py-20">
      <div class="animate-spin text-4xl">🌀</div>
    </div>

    <div v-else-if="error && !ticket" class="glass-card border-red-500/30 text-center py-12">
      <p class="text-red-400 mb-4">{{ error }}</p>
      <GlassButton @click="fetchTicket">Tentar novamente</GlassButton>
    </div>

    <div v-else-if="ticket" class="space-y-6">
      <!-- Cabeçalho do Ticket -->
      <GlassCard>
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div class="flex items-center space-x-3 mb-2">
              <span class="text-xs font-bold uppercase tracking-widest text-white/40">Ticket #{{ ticket.id.split('-')[0] }}</span>
              <span 
                class="px-3 py-1 rounded-full text-[10px] font-bold uppercase border border-white/10 bg-white/5"
              >
                {{ getStatusLabel(ticket.status) }}
              </span>
            </div>
            <h1 class="text-3xl font-bold">{{ ticket.title }}</h1>
          </div>
          <div class="text-right">
            <p class="text-xs text-white/40 uppercase font-bold">Prioridade</p>
            <p 
              class="text-lg font-bold"
              :class="{
                'text-blue-400': ticket.priority === 'low',
                'text-amber-400': ticket.priority === 'medium',
                'text-red-400': ticket.priority === 'high'
              }"
            >
              {{ ticket.priority.toUpperCase() }}
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 py-6 border-y border-white/5">
          <div>
            <p class="text-xs text-white/40 uppercase font-bold mb-1">Cliente</p>
            <p class="font-medium">{{ ticket.client_name }}</p>
          </div>
          <div>
            <p class="text-xs text-white/40 uppercase font-bold mb-1">Criado em</p>
            <p class="font-medium text-white/70">{{ formatDate(ticket.created_at) }}</p>
          </div>
          <div>
            <p class="text-xs text-white/40 uppercase font-bold mb-1">Última atualização</p>
            <p class="font-medium text-white/70">{{ formatDate(ticket.updated_at) }}</p>
          </div>
        </div>

        <div class="mt-6">
          <p class="text-xs text-white/40 uppercase font-bold mb-3">Descrição do Problema</p>
          <div class="bg-white/5 rounded-xl p-4 text-white/80 leading-relaxed italic">
            "{{ ticket.description }}"
          </div>
        </div>

        <div v-if="ticket.resolution_summary" class="mt-6 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
          <p class="text-xs text-emerald-400 uppercase font-bold mb-2">Resumo da Resolução</p>
          <p class="text-emerald-50/80">{{ ticket.resolution_summary }}</p>
        </div>
      </GlassCard>

      <!-- Ações de Status -->
      <GlassCard v-if="ticket.status !== 'closed'">
        <template #header>
          <h2 class="text-lg font-bold">Atualizar Atendimento</h2>
        </template>

        <form @submit.prevent="updateStatus" class="space-y-6">
          <div v-if="error" class="p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-300 text-sm">
            {{ error }}
          </div>
          
          <div v-if="successMessage" class="p-3 bg-emerald-500/20 border border-emerald-500/30 rounded-lg text-emerald-300 text-sm">
            {{ successMessage }}
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-medium text-white/60 ml-1">Próximo Status</label>
            <div class="flex flex-wrap gap-3">
              <button 
                v-for="status in nextValidStatuses"
                :key="status"
                type="button"
                @click="form.status = status"
                class="px-6 py-2 rounded-xl border transition-all"
                :class="form.status === status ? 'bg-blue-500/40 border-blue-400' : 'border-white/10 hover:border-white/20 bg-white/5'"
              >
                {{ getStatusLabel(status) }}
              </button>
            </div>
          </div>

          <Transition
            enter-active-class="transition duration-300 ease-out"
            enter-from-class="opacity-0 -translate-y-2"
            enter-to-class="opacity-100 translate-y-0"
          >
            <div v-if="form.status === 'closed'">
              <GlassInput
                v-model="form.resolution_summary"
                label="Resumo da Resolução"
                type="textarea"
                placeholder="Descreva brevemente como o problema foi resolvido..."
                required
              />
            </div>
          </Transition>

          <div class="flex justify-end">
            <GlassButton 
              type="submit" 
              :loading="isUpdating"
              :disabled="form.status === ticket.status || (form.status === 'closed' && !form.resolution_summary)"
            >
              Salvar Alterações
            </GlassButton>
          </div>
        </form>
      </GlassCard>
    </div>
  </div>
</template>
