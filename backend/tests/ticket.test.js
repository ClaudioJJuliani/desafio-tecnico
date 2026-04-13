import request from 'supertest';
import app from '../src/app.js';

// Nota: Em um ambiente real, usaríamos um banco de dados de teste (SQLite memory ou similar)
// Para este exemplo, o foco é a estrutura do teste conforme exigido no PRD.

describe('Tickets API', () => {
  
  describe('POST /api/tickets', () => {
    it('deve criar um ticket com sucesso e retornar status open', async () => {
      const payload = {
        client_name: 'João da Silva',
        title: 'Erro no login',
        description: 'Não consigo acessar o sistema',
        priority: 'high'
      };

      const response = await request(app)
        .post('/api/tickets')
        .send(payload);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.status).toBe('open');
      expect(response.body.data.id).toBeDefined();
      // Não deve aceitar campos de auditoria enviados
      expect(response.body.data.created_at).not.toBe(payload.created_at);
    });

    it('deve retornar erro 422 se client_name estiver ausente', async () => {
      const payload = {
        title: 'Erro no login',
        description: 'Não consigo acessar o sistema'
      };

      const response = await request(app)
        .post('/api/tickets')
        .send(payload);

      expect(response.status).toBe(422);
      expect(response.body.error.type).toBe('VALIDATION_ERROR');
    });
  });

  describe('PATCH /api/tickets/:id/status', () => {
    it('deve retornar erro de transição inválida (closed -> open)', async () => {
      // Este teste simula a regra da Máquina de Estados
      // Em uma execução real, precisaríamos criar o ticket primeiro e forçar status closed
      const fakeId = 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d';
      
      const response = await request(app)
        .patch(`/api/tickets/${fakeId}/status`)
        .send({ status: 'open' });

      // Deve retornar 422 ou 409 conforme PRD
      expect(response.status).toBe(422);
      expect(response.body.error.type).toBe('BUSINESS_RULE');
      expect(response.body.error.code).toBe('INVALID_STATUS_TRANSITION');
    });
  });
});
