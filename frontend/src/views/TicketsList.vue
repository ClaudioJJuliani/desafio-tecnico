<script setup>
import { ref, onMounted, watch } from 'vue';
import { useRouter } from 'vue-router';
import api from '../services/api';
import { useAuthStore } from '../stores/auth';
import GlassCard from '../components/ui/GlassCard.vue';
import GlassButton from '../components/ui/GlassButton.vue';
import GlassModal from '../components/ui/GlassModal.vue';
import GlassInput from '../components/ui/GlassInput.vue';

const router = useRouter();
const authStore = useAuthStore();

const tickets = ref([]);
const pagination = ref({
  page: 1,
  limit: 4,
  total: 0,
  totalPages: 1
});

const filters = ref({
  status: '',
  client_name: ''
});

const isLoading = ref(false);
const isCreateModalOpen = ref(false);
const isCreating = ref(false);
const createError = ref(null);

const isEditModalOpen = ref(false);
const isUpdating = ref(false);
const isStatusUpdating = ref(false);
const updateError = ref(null);
const editingTicket = ref({});
const resolutionSummary = ref('');
const targetStatus = ref('');

const newTicket = ref({
  client_name: '',
  title: '',
  description: '',
  priority: 'medium'
});

const fetchTickets = async (page = 1) => {
  isLoading.value = true;
  try {
    const params = {
      page,
      limit: pagination.value.limit,
      status: filters.value.status || undefined,
      client_name: filters.value.client_name || undefined
    };

    const response = await api.get('/tickets', { params });
    tickets.value = response.data.data;
    pagination.value = response.data.pagination;
  } catch (err) {
    console.error('Erro ao buscar tickets:', err);
  } finally {
    isLoading.value = false;
  }
};

const handleCreateTicket = async () => {
  isCreating.value = true;
  createError.value = null;
  try {
    await api.post('/tickets', newTicket.value);
    isCreateModalOpen.value = false;
    // Reset form
    newTicket.value = {
      client_name: '',
      title: '',
      description: '',
      priority: 'medium'
    };
    fetchTickets(1);
  } catch (err) {
    createError.value = err.message || 'Erro ao criar ticket';
  } finally {
    isCreating.value = false;
  }
};

const openEditModal = (ticket) => {
  editingTicket.value = { ...ticket };
  resolutionSummary.value = ticket.resolution_summary || '';
  targetStatus.value = '';
  updateError.value = null;
  isEditModalOpen.value = true;
};

const handleUpdateTicket = async () => {
  isUpdating.value = true;
  updateError.value = null;
  try {
    await api.put(`/tickets/${editingTicket.value.id}`, {
      client_name: editingTicket.value.client_name,
      title: editingTicket.value.title,
      description: editingTicket.value.description,
      priority: editingTicket.value.priority
    });
    isEditModalOpen.value = false;
    fetchTickets(pagination.value.page);
  } catch (err) {
    updateError.value = err.message || 'Erro ao atualizar ticket';
  } finally {
    isUpdating.value = false;
  }
};

const handleUpdateStatus = async (status) => {
  if (status === 'closed' && !resolutionSummary.value) {
    updateError.value = 'O resumo da resolução é obrigatório para fechar o ticket.';
    targetStatus.value = 'closed';
    return;
  }

  isStatusUpdating.value = true;
  updateError.value = null;
  try {
    await api.patch(`/tickets/${editingTicket.value.id}/status`, {
      status,
      resolution_summary: status === 'closed' ? resolutionSummary.value : undefined
    });
    isEditModalOpen.value = false;
    fetchTickets(pagination.value.page);
  } catch (err) {
    updateError.value = err.message || 'Erro ao atualizar status';
  } finally {
    isStatusUpdating.value = false;
  }
};

const handleDeleteTicket = async (id) => {
  if (!confirm('Tem certeza que deseja excluir este ticket permanentemente?')) return;

  try {
    await api.delete(`/tickets/${id}`);
    fetchTickets(pagination.value.page);
  } catch (err) {
    alert(err.message || 'Erro ao excluir ticket');
  }
};

const goToDetail = (id) => {
  router.push({ name: 'ticket-detail', params: { id } });
};

const getStatusLabel = (status) => {
  const labels = {
    open: 'Aberto',
    in_progress: 'Em Progresso',
    closed: 'Fechado'
  };
  return labels[status] || status;
};

const getStatusClass = (status) => {
  const classes = {
    open: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    in_progress: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    closed: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
  };
  return classes[status] || 'bg-white/10 text-white/70';
};

const getPriorityLabel = (priority) => {
  const labels = {
    low: 'Baixa',
    medium: 'Média',
    high: 'Alta'
  };
  return labels[priority] || priority;
};

const formatDate = (dateString) => {
  if (!dateString) return 'Data não disponível';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return 'Data inválida';
  
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

watch(() => filters.value.status, () => {
  fetchTickets(1);
});

watch(() => filters.value.client_name, () => {
  // Debounce simples para não sobrecarregar a API
  const timeoutId = setTimeout(() => fetchTickets(1), 300);
  return () => clearTimeout(timeoutId);
});

onMounted(() => {
  fetchTickets();
});
</script>

<template>
  <div class="space-y-8">
    <!-- Header da View -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-3xl font-bold tracking-tight">Fila de Atendimento</h1>
        <p class="text-white/50">Gerencie e acompanhe o status de todos os tickets.</p>
      </div>
      
      <div class="flex items-center gap-4">
        <!-- Campo de Busca -->
        <div class="relative min-w-[300px]">
          <span class="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 text-lg">🔍</span>
          <input 
            v-model="filters.client_name"
            type="text"
            placeholder="Buscar por nome do cliente..."
            class="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all placeholder:text-white/20"
          >
        </div>
        
        <GlassButton @click="isCreateModalOpen = true" variant="primary" class="h-11 px-6">
          <span class="text-lg mr-2">+</span> Novo
        </GlassButton>
      </div>
    </div>

    <!-- Filtros -->
    <div class="flex flex-wrap gap-3">
      <button 
        @click="filters.status = ''"
        class="px-5 py-1.5 rounded-full border text-xs font-medium transition-all"
        :class="filters.status === '' ? 'glass border-white/40' : 'border-white/10 hover:border-white/20 text-white/50'"
      >
        Todos
      </button>
      <button 
        v-for="status in ['open', 'in_progress', 'closed']"
        :key="status"
        @click="filters.status = status"
        class="px-5 py-1.5 rounded-full border text-xs font-medium transition-all capitalize"
        :class="filters.status === status ? 'glass border-white/40' : 'border-white/10 hover:border-white/20 text-white/50'"
      >
        {{ getStatusLabel(status) }}
      </button>
    </div>

    <!-- Lista de Tickets -->
    <div v-if="isLoading" class="flex justify-center py-20">
      <div class="animate-spin text-4xl">🌀</div>
    </div>

    <div v-else-if="tickets.length === 0" class="py-20 text-center glass-card border-dashed">
      <p class="text-white/40 italic">Nenhum ticket encontrado para os filtros selecionados.</p>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div 
        v-for="ticket in tickets" 
        :key="ticket.id" 
        class="glass-card group"
      >
        <div class="flex justify-between items-start mb-4">
          <span 
            class="px-3 py-1 rounded-full text-[10px] font-bold uppercase border tracking-wider"
            :class="getStatusClass(ticket.status)"
          >
            {{ getStatusLabel(ticket.status) }}
          </span>
          <div class="flex items-center space-x-2">
            <div v-if="authStore.isAdmin" class="flex items-center space-x-2 mr-2">
              <button 
                @click="openEditModal(ticket)" 
                class="p-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300 hover:bg-blue-500/20 transition-all"
                title="Editar"
              >
                ✏️
              </button>
              <button 
                @click="handleDeleteTicket(ticket.id)" 
                class="p-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-300 hover:bg-red-500/20 transition-all"
                title="Excluir"
              >
                🗑️
              </button>
            </div>
            <span class="text-xs text-white/30">{{ formatDate(ticket.created_at || ticket.createdAt) }}</span>
          </div>
        </div>

        <h3 class="text-xl font-bold mb-2 group-hover:text-blue-300 transition-colors">{{ ticket.title }}</h3>
        <p class="text-white/60 text-sm line-clamp-2 mb-6">{{ ticket.description }}</p>

        <div class="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
          <div class="flex items-center space-x-2">
            <div class="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-xs">👤</div>
            <span class="text-xs font-medium text-white/70">{{ ticket.client_name }}</span>
          </div>
          <div class="flex items-center space-x-1">
            <span class="text-[10px] text-white/30 uppercase font-bold">Prioridade:</span>
            <span 
              class="text-xs font-bold"
              :class="{
                'text-blue-400': ticket.priority === 'low',
                'text-amber-400': ticket.priority === 'medium',
                'text-red-400': ticket.priority === 'high'
              }"
            >
              {{ getPriorityLabel(ticket.priority) }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Paginação -->
    <div v-if="pagination.totalPages > 1" class="flex justify-center items-center space-x-4 pt-8">
      <GlassButton 
        variant="secondary" 
        :disabled="pagination.page === 1"
        @click="fetchTickets(pagination.page - 1)"
      >
        Anterior
      </GlassButton>
      
      <span class="text-sm font-medium text-white/50">
        Página {{ pagination.page }} de {{ pagination.totalPages }}
      </span>

      <GlassButton 
        variant="secondary" 
        :disabled="pagination.page === pagination.totalPages"
        @click="fetchTickets(pagination.page + 1)"
      >
        Próxima
      </GlassButton>
    </div>

    <!-- Modal de Criação -->
    <GlassModal 
      :show="isCreateModalOpen" 
      title="Abrir Novo Ticket" 
      @close="isCreateModalOpen = false"
    >
      <form @submit.prevent="handleCreateTicket" class="space-y-6">
        <div v-if="createError" class="p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-300 text-sm">
          {{ createError }}
        </div>

        <GlassInput
          v-model="newTicket.client_name"
          label="Nome do Cliente"
          placeholder="Ex: João da Silva"
          required
        />

        <GlassInput
          v-model="newTicket.title"
          label="Título do Problema"
          placeholder="Ex: Erro no acesso ao portal"
          required
        />

        <div class="space-y-1">
          <label class="block text-sm font-medium text-white/60 ml-1">Prioridade</label>
          <div class="flex gap-3">
            <button 
              v-for="p in ['low', 'medium', 'high']"
              :key="p"
              type="button"
              @click="newTicket.priority = p"
              class="flex-1 py-2 rounded-xl border transition-all text-xs font-bold uppercase"
              :class="newTicket.priority === p ? 'bg-blue-500/40 border-blue-400' : 'border-white/10 bg-white/5'"
            >
              {{ p === 'low' ? 'Baixa' : p === 'medium' ? 'Média' : 'Alta' }}
            </button>
          </div>
        </div>

        <GlassInput
          v-model="newTicket.description"
          label="Descrição Detalhada"
          type="textarea"
          placeholder="Descreva o problema relatado pelo cliente..."
          required
        />
      </form>

      <template #footer>
        <GlassButton variant="secondary" @click="isCreateModalOpen = false">Cancelar</GlassButton>
        <GlassButton 
          variant="primary" 
          @click="handleCreateTicket" 
          :loading="isCreating"
        >
          Criar Ticket
        </GlassButton>
      </template>
    </GlassModal>

    <!-- Modal de Edição -->
    <GlassModal 
      :show="isEditModalOpen" 
      title="Editar Ticket" 
      @close="isEditModalOpen = false"
    >
      <form @submit.prevent="handleUpdateTicket" class="space-y-6">
        <div v-if="updateError" class="p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-300 text-sm">
          {{ updateError }}
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div class="space-y-1">
            <label class="block text-xs font-medium text-white/40 ml-1 uppercase tracking-wider">Criado em</label>
            <div class="glass-input opacity-60 text-white/70 py-2.5">
              {{ formatDate(editingTicket.created_at || editingTicket.createdAt) }}
            </div>
          </div>
          <div class="space-y-1">
            <label class="block text-xs font-medium text-white/40 ml-1 uppercase tracking-wider">Última Atualização</label>
            <div class="glass-input opacity-60 text-white/70 py-2.5">
              {{ formatDate(editingTicket.updated_at || editingTicket.updatedAt) }}
            </div>
          </div>
        </div>

        <GlassInput
          v-model="editingTicket.client_name"
          label="Nome do Cliente"
          placeholder="Ex: João da Silva"
          :disabled="editingTicket.status === 'closed'"
          required
        />

        <GlassInput
          v-model="editingTicket.title"
          label="Título do Problema"
          placeholder="Ex: Erro no acesso ao portal"
          :disabled="editingTicket.status === 'closed'"
          required
        />

        <div class="space-y-1">
          <label class="block text-sm font-medium text-white/60 ml-1">Prioridade</label>
          <div class="flex gap-3">
            <button 
              v-for="p in ['low', 'medium', 'high']"
              :key="p"
              type="button"
              @click="editingTicket.status !== 'closed' && (editingTicket.priority = p)"
              class="flex-1 py-2 rounded-xl border transition-all text-xs font-bold uppercase"
              :class="[
                editingTicket.priority === p ? 'bg-blue-500/40 border-blue-400' : 'border-white/10 bg-white/5',
                editingTicket.status === 'closed' ? 'opacity-50 cursor-not-allowed' : ''
              ]"
            >
              {{ p === 'low' ? 'Baixa' : p === 'medium' ? 'Média' : 'Alta' }}
            </button>
          </div>
        </div>

        <GlassInput
          v-model="editingTicket.description"
          label="Descrição Detalhada"
          type="textarea"
          placeholder="Descreva o problema relatado pelo cliente..."
          :disabled="editingTicket.status === 'closed'"
          required
        />

        <!-- Ações de Atendimento -->
        <div v-if="editingTicket.status !== 'closed'" class="pt-6 border-t border-white/10 space-y-4">
          <div class="flex items-center justify-between">
            <h4 class="text-sm font-bold uppercase tracking-widest text-white/40">Ações de Atendimento</h4>
            <span class="text-xs px-2 py-1 rounded bg-white/5 border border-white/10 text-white/50">
              Status Atual: {{ getStatusLabel(editingTicket.status) }}
            </span>
          </div>

          <div class="flex gap-4">
            <!-- Botão Iniciar Atendimento (se aberto) -->
            <GlassButton 
              v-if="editingTicket.status === 'open'"
              @click="handleUpdateStatus('in_progress')"
              variant="primary"
              class="flex-1 py-3"
              :loading="isStatusUpdating && targetStatus === 'in_progress'"
            >
              🚀 Iniciar Atendimento
            </GlassButton>

            <!-- Botão Fechar Ticket -->
            <GlassButton 
              @click="targetStatus = 'closed'"
              :variant="targetStatus === 'closed' ? 'danger' : 'secondary'"
              class="flex-1 py-3"
              :class="{ 'border-red-500/50': targetStatus === 'closed' }"
            >
              ✅ Concluir Ticket
            </GlassButton>
          </div>

          <!-- Campo Resumo da Resolução (aparece ao clicar em fechar) -->
          <div v-if="targetStatus === 'closed'" class="animate-in fade-in slide-in-from-top-2 duration-300">
            <GlassInput
              v-model="resolutionSummary"
              label="Resumo da Resolução"
              type="textarea"
              placeholder="Descreva como o problema foi resolvido..."
              required
            />
            <div class="mt-4 flex justify-end">
              <GlassButton 
                @click="handleUpdateStatus('closed')"
                variant="danger"
                class="px-8"
                :loading="isStatusUpdating && targetStatus === 'closed'"
              >
                Confirmar Fechamento
              </GlassButton>
            </div>
          </div>
        </div>

        <!-- Exibição do Resumo se já estiver fechado -->
        <div v-else-if="editingTicket.resolution_summary" class="pt-6 border-t border-white/10 space-y-2">
          <h4 class="text-sm font-bold uppercase tracking-widest text-white/40">Resumo da Resolução</h4>
          <div class="glass-card bg-emerald-500/5 border-emerald-500/20 text-emerald-100/70 text-sm italic">
            {{ editingTicket.resolution_summary }}
          </div>
        </div>
      </form>

      <template #footer>
        <GlassButton variant="secondary" @click="isEditModalOpen = false">
          {{ editingTicket.status === 'closed' ? 'Fechar Visualização' : 'Cancelar' }}
        </GlassButton>
        <GlassButton 
          v-if="editingTicket.status !== 'closed'"
          variant="primary" 
          @click="handleUpdateTicket" 
          :loading="isUpdating"
        >
          Salvar Alterações
        </GlassButton>
      </template>
    </GlassModal>
  </div>
</template>
