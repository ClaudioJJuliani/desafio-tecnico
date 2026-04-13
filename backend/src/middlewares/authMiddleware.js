import { AppError } from '../utils/errors.js';

/**
 * Middleware para restringir acesso apenas a administradores
 */
export const isAdmin = (req, res, next) => {
  // Nota: Como não temos JWT, em um cenário real este dado viria do token decodificado.
  // Para este MVP, o frontend deve enviar o user-role no header ou simularemos via query para teste.
  // Em uma implementação real sem JWT, usaríamos sessões de servidor.
  const userRole = req.headers['x-user-role'];

  if (userRole !== 'admin') {
    return next(new AppError('Acesso negado. Recurso restrito a administradores.', 403, 'AUTH_ERROR', 'FORBIDDEN'));
  }

  next();
};
