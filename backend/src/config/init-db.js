import sequelize from './db.js';
import User from '../models/User.js';
import Ticket from '../models/Ticket.js'; // Importar para garantir a criação da tabela

const initDb = async () => {
  try {
    console.log('⏳ Conectando e sincronizando o banco de dados...');
    
    // Sincroniza os modelos com o banco de dados
    // alter: true ajusta as tabelas se houver mudanças sem apagar os dados
    await sequelize.sync({ alter: true });
    console.log('✅ Tabelas criadas/sincronizadas com sucesso.');

    // Verifica se já existe um administrador
    const adminExists = await User.findOne({ where: { user_role: 'admin' } });

    if (!adminExists) {
      console.log('👤 Criando usuário administrador inicial...');
      await User.create({
        user_name: 'Administrador X2D',
        user_email: 'admin@x2d.com',
        user_password: 'admin123',
        user_role: 'admin'
      });
      console.log('🚀 Usuário admin criado com sucesso!');
      console.log('👉 E-mail: admin@x2d.com');
      console.log('👉 Senha: admin123');
    } else {
      console.log('ℹ️ O sistema já possui usuários administradores.');
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Erro ao inicializar o banco:', error);
    process.exit(1);
  }
};

initDb();
