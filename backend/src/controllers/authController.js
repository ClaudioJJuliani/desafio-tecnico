import User from '../models/User.js';
import { ValidationError, AppError } from '../utils/errors.js';

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // 1. Validação básica de entrada
    if (!email || !password) {
      throw new ValidationError('E-mail e senha são obrigatórios');
    }

    // 2. Busca o usuário pelo e-mail
    const user = await User.findOne({ where: { user_email: email } });

    // 3. Match simples de senha (sem hash conforme PRD)
    if (!user || user.user_password !== password) {
      // Retornamos 401 para credenciais inválidas
      throw new AppError('E-mail ou senha inválidos', 401, 'AUTH_ERROR', 'INVALID_CREDENTIALS');
    }

    // 4. Sucesso: Retorna dados do usuário (exceto a senha)
    res.status(200).json({
      success: true,
      data: {
        id: user.id,
        user_name: user.user_name,
        user_role: user.user_role,
        user_email: user.user_email
      }
    });
  } catch (error) {
    next(error);
  }
};
