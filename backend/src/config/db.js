import { Sequelize } from 'sequelize';
import 'dotenv/config';

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT || 'mysql',
    logging: false, // Desativar logs de query no console para manter o ambiente limpo
    define: {
      underscored: true, // Tabelas e colunas em snake_case conforme 00_rules.md
      timestamps: true,  // created_at e updated_at automáticos
    },
  }
);

export default sequelize;
