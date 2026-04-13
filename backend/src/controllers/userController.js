import User from '../models/User.js';
import { ValidationError, NotFoundError } from '../utils/errors.js';

export const listUsers = async (req, res, next) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['user_password'] },
      order: [['user_name', 'ASC']]
    });
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    next(error);
  }
};

export const createUser = async (req, res, next) => {
  try {
    const { user_name, user_role, user_email, user_password } = req.body;

    if (!user_name || !user_email || !user_password) {
      throw new ValidationError('Nome, e-mail e senha são obrigatórios');
    }

    const user = await User.create({
      user_name,
      user_role: user_role || 'attendant',
      user_email,
      user_password
    });

    const userResponse = user.toJSON();
    delete userResponse.user_password;

    res.status(201).json({ success: true, data: userResponse });
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return next(new ValidationError('Este e-mail já está em uso'));
    }
    next(error);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { user_name, user_role, user_email, user_password } = req.body;

    const user = await User.findByPk(id);
    if (!user) {
      throw new NotFoundError('Usuário não encontrado');
    }

    user.user_name = user_name || user.user_name;
    user.user_role = user_role || user.user_role;
    user.user_email = user_email || user.user_email;
    
    // Atualiza a senha apenas se enviada
    if (user_password) {
      user.user_password = user_password;
    }

    await user.save();

    const userResponse = user.toJSON();
    delete userResponse.user_password;

    res.status(200).json({ success: true, data: userResponse });
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return next(new ValidationError('Este e-mail já está em uso'));
    }
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id);

    if (!user) {
      throw new NotFoundError('Usuário não encontrado');
    }

    await user.destroy();
    res.status(200).json({ success: true, message: 'Usuário removido com sucesso' });
  } catch (error) {
    next(error);
  }
};
