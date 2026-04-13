import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import GlassButton from '../GlassButton.vue';

describe('GlassButton.vue', () => {
  it('deve renderizar o conteúdo do slot corretamente', () => {
    const wrapper = mount(GlassButton, {
      slots: {
        default: 'Clique Aqui'
      }
    });
    expect(wrapper.text()).toContain('Clique Aqui');
  });

  it('deve aplicar a classe de variante primária por padrão', () => {
    const wrapper = mount(GlassButton);
    expect(wrapper.classes()).toContain('bg-blue-500/20');
  });

  it('deve desabilitar o botão e mostrar ícone de loading quando props.loading for true', () => {
    const wrapper = mount(GlassButton, {
      props: {
        loading: true
      }
    });
    expect(wrapper.attributes('disabled')).toBeDefined();
    expect(wrapper.text()).toContain('🌀');
  });
});
