<script setup>
import { ref, onMounted } from 'vue';
import api from '../services/api';
import GlassModal from './ui/GlassModal.vue';
import GlassButton from './ui/GlassButton.vue';
import GlassInput from './ui/GlassInput.vue';

defineProps({
  show: Boolean
});

const emit = defineEmits(['close']);

const users = ref([]);
const isLoading = ref(false);
const isCreating = ref(false);
const isEditing = ref(false);
const error = ref(null);
const selectedUserId = ref(null);

const newUser = ref({
  user_name: '',
  user_email: '',
  user_password: '',
  user_role: 'attendant'
});

const resetForm = () => {
  newUser.value = { user_name: '', user_email: '', user_password: '', user_role: 'attendant' };
  isEditing.value = false;
  selectedUserId.value = null;
  error.value = null;
};

const fetchUsers = async () => {
  isLoading.value = true;
  try {
    const response = await api.get('/users');
    users.value = response.data.data;
  } catch (err) {
    error.value = err.message || 'Erro ao carregar usuários';
  } finally {
    isLoading.value = false;
  }
};

const handleCreateUser = async () => {
  isCreating.value = true;
  error.value = null;
  try {
    await api.post('/users', newUser.value);
    resetForm();
    fetchUsers();
  } catch (err) {
    error.value = err.message || 'Erro ao criar usuário';
  } finally {
    isCreating.value = false;
  }
};

const startEditUser = (user) => {
  isEditing.value = true;
  selectedUserId.value = user.id;
  newUser.value = {
    user_name: user.user_name,
    user_email: user.user_email,
    user_password: '', // Senha fica em branco para edição opcional
    user_role: user.user_role
  };
  error.value = null;
  // Scroll para o topo do modal para ver o formulário
  document.querySelector('.glass-modal-content')?.scrollTo({ top: 0, behavior: 'smooth' });
};

const handleUpdateUser = async () => {
  isCreating.value = true;
  error.value = null;
  try {
    // Só envia a senha se ela for preenchida
    const payload = { ...newUser.value };
    if (!payload.user_password) delete payload.user_password;

    await api.put(`/users/${selectedUserId.value}`, payload);
    resetForm();
    fetchUsers();
  } catch (err) {
    error.value = err.message || 'Erro ao atualizar usuário';
  } finally {
    isCreating.value = false;
  }
};

const deleteUser = async (id) => {
  if (!confirm('Tem certeza que deseja remover este usuário?')) return;
  
  try {
    await api.delete(`/users/${id}`);
    fetchUsers();
  } catch (err) {
    error.value = err.message || 'Erro ao deletar usuário';
  }
};

onMounted(fetchUsers);
</script>

<template>
  <GlassModal :show="show" title="Gestão de Usuários" @close="emit('close')">
    <div class="space-y-8">
      <!-- Mensagem de Erro -->
      <div v-if="error" class="p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-300 text-sm">
        {{ error }}
      </div>

      <!-- Formulário de Novo/Edição de Usuário -->
      <div class="glass-card bg-white/5 border-white/10 p-4 rounded-2xl relative overflow-hidden">
        <div v-if="isEditing" class="absolute top-0 right-0 p-2">
          <button @click="resetForm" class="text-[10px] text-white/30 hover:text-white/60 underline">Cancelar Edição</button>
        </div>
        <h4 class="text-sm font-bold uppercase tracking-wider text-white/40 mb-4">
          {{ isEditing ? 'Editar Usuário' : 'Adicionar Novo Usuário' }}
        </h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <GlassInput v-model="newUser.user_name" label="Nome Completo" placeholder="Ex: Ana Silva" required />
          <GlassInput v-model="newUser.user_email" label="E-mail" type="email" placeholder="ana@x2d.com" required />
          <GlassInput 
            v-model="newUser.user_password" 
            label="Senha" 
            type="password" 
            :placeholder="isEditing ? 'Deixe em branco para manter' : '••••••••'" 
            :required="!isEditing" 
          />
          <div class="space-y-1">
            <label class="block text-sm font-medium text-white/60 ml-1">Perfil</label>
            <select v-model="newUser.user_role" class="glass-input w-full bg-slate-800 focus:bg-slate-900 transition-colors">
              <option value="attendant">Atendente</option>
              <option value="admin">Administrador</option>
            </select>
          </div>
        </div>
        <div class="mt-4 flex justify-end gap-3">
          <GlassButton 
            v-if="isEditing" 
            @click="resetForm" 
            variant="secondary" 
            class="text-xs px-6"
          >
            Cancelar
          </GlassButton>
          <GlassButton 
            @click="isEditing ? handleUpdateUser() : handleCreateUser()" 
            :loading="isCreating" 
            :variant="isEditing ? 'primary' : 'success'" 
            class="text-xs px-6"
          >
            {{ isEditing ? 'Salvar Alterações' : 'Cadastrar Usuário' }}
          </GlassButton>
        </div>
      </div>

      <!-- Listagem de Usuários -->
      <div class="space-y-4">
        <h4 class="text-sm font-bold uppercase tracking-wider text-white/40">Usuários Cadastrados</h4>
        <div v-if="isLoading" class="flex justify-center py-4">🌀</div>
        <div v-else class="space-y-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
          <div 
            v-for="user in users" 
            :key="user.id" 
            @click="startEditUser(user)"
            class="flex items-center justify-between p-3 glass border-white/5 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group"
          >
            <div class="flex items-center space-x-3">
              <div class="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-xs font-bold text-blue-300 group-hover:bg-blue-500/40 transition-colors">
                {{ user.user_name.charAt(0) }}
              </div>
              <div>
                <p class="text-sm font-bold group-hover:text-blue-300 transition-colors">{{ user.user_name }}</p>
                <p class="text-[10px] text-white/40">{{ user.user_email }} • <span class="uppercase text-[9px] px-1.5 py-0.5 rounded bg-white/5">{{ user.user_role }}</span></p>
              </div>
            </div>
            <button @click.stop="deleteUser(user.id)" class="p-2 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors opacity-0 group-hover:opacity-100 transition-opacity">
              🗑️
            </button>
          </div>
        </div>
      </div>
    </div>
  </GlassModal>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 4px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }
</style>
