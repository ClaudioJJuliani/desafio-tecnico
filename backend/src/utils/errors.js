/**
 * Classes de erro customizadas para o X2D Ticket App
 * Padronizadas de acordo com o PRD
 */

export class AppError extends Error {
  constructor(message, statusCode = 500, type = 'INTERNAL_ERROR', code = 'INTERNAL_SERVER_ERROR', details = []) {
    super(message);
    this.statusCode = statusCode;
    this.type = type;
    this.code = code;
    this.details = details;
  }
}

export class ValidationError extends AppError {
  constructor(message, details = []) {
    super(message, 422, 'VALIDATION_ERROR', 'VALIDATION_FAILED', details);
  }
}

export class BusinessRuleError extends AppError {
  constructor(message, code = 'BUSINESS_RULE_VIOLATION', details = []) {
    super(message, 422, 'BUSINESS_RULE', code, details);
  }
}

export class NotFoundError extends AppError {
  constructor(message = 'Recurso não encontrado') {
    super(message, 404, 'NOT_FOUND', 'RESOURCE_NOT_FOUND');
  }
}
