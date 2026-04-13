import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const User = sequelize.define('User', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  user_name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  user_role: {
    type: DataTypes.ENUM('admin', 'attendant'),
    allowNull: false,
    defaultValue: 'attendant'
  },
  user_email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true
    }
  },
  user_password: {
    type: DataTypes.STRING,
    allowNull: false
    // Nota: De acordo com o PRD, no MVP a senha será salva sem hash para match simples.
  }
}, {
  tableName: 'users',
  underscored: true
});

export default User;
