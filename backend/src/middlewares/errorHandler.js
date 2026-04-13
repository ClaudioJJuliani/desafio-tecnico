import { AppError } from '../utils/errors.js';

/**
 * Middleware de tratamento de erros centralizado
 * Converte erros para o formato JSON padronizado definido no PRD
 */
const errorHandler = (err, req, res, next) => {
  let { statusCode, message, type, code, details } = err;

  // Se não for um erro conhecido (AppError), trata como 500
  if (!(err instanceof AppError)) {
    statusCode = 500;
    message = 'Erro interno do servidor';
    type = 'INTERNAL_ERROR';
    code = 'INTERNAL_SERVER_ERROR';
    details = process.env.NODE_ENV === 'development' ? [err.stack] : [];
    
    // Log técnico no console conforme solicitado no 02_architecture.md
    console.error(`[SERVER_ERROR]: ${err.stack || err.message}`);
  }

  res.status(statusCode).json({
    error: {
      code,
      message,
      type,
      details
    }
  });
};

export default errorHandler;
