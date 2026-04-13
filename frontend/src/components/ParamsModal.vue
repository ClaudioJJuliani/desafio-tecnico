<script setup>
import { ref } from 'vue';
import GlassModal from './ui/GlassModal.vue';
import GlassButton from './ui/GlassButton.vue';
import GlassInput from './ui/GlassInput.vue';

defineProps({
  show: Boolean
});

const emit = defineEmits(['close']);

const settings = ref({
  company_name: 'X2D Soluções Tecnológicas',
  support_email: 'suporte@x2d.com.br',
  sla_hours: 24,
  auto_close_days: 7
});

const isSaving = ref(false);

const handleSave = () => {
  isSaving.value = true;
  // Simula uma chamada de API
  setTimeout(() => {
    isSaving.value = false;
    alert('Configurações salvas com sucesso!');
    emit('close');
  }, 1000);
};
</script>

<template>
  <GlassModal :show="show" title="Parâmetros do Sistema" @close="emit('close')">
    <div class="space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlassInput 
          v-model="settings.company_name" 
          label="Nome da Organização" 
          placeholder="Ex: X2D Tech" 
        />
        <GlassInput 
          v-model="settings.support_email" 
          label="E-mail de Suporte" 
          type="email" 
          placeholder="suporte@empresa.com" 
        />
        <GlassInput 
          v-model="settings.sla_hours" 
          label="Prazo de SLA (Horas)" 
          type="number" 
        />
        <GlassInput 
          v-model="settings.auto_close_days" 
          label="Auto-fechamento (Dias)" 
          type="number" 
        />
      </div>

      <div class="p-4 bg-blue-500/10 border border-blue-500/20 rounded-2xl">
        <p class="text-xs text-blue-300 leading-relaxed">
          <strong>Dica:</strong> Estas configurações afetam globalmente o comportamento do sistema e as notificações enviadas aos clientes.
        </p>
      </div>
    </div>

    <template #footer>
      <GlassButton variant="secondary" @click="emit('close')">Cancelar</GlassButton>
      <GlassButton variant="primary" @click="handleSave" :loading="isSaving">
        Salvar Parâmetros
      </GlassButton>
    </template>
  </GlassModal>
</template>
