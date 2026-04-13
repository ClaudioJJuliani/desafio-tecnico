import Ticket from '../models/Ticket.js';
import { ValidationError, BusinessRuleError, NotFoundError } from '../utils/errors.js';
import { Op } from 'sequelize';
import sequelize from '../config/db.js';

// Definição da Máquina de Estados (PRD Item 4 & 5)
const VALID_TRANSITIONS = {
  open: ['in_progress', 'closed'],
  in_progress: ['closed'],
  closed: []
};

/**
 * Cria um novo ticket
 * POST /api/tickets
 */
export const createTicket = async (req, res, next) => {
  try {
    const { client_name, title, description, priority } = req.body;

    // 1. Validação de campos obrigatórios
    if (!client_name || !title || !description) {
      throw new ValidationError('Nome do cliente, título e descrição são obrigatórios');
    }

    // 2. Criação do Ticket
    // Forçamos o status 'open' e ignoramos IDs/Datas enviados pelo cliente
    const ticket = await Ticket.create({
      client_name,
      title,
      description,
      priority: priority || 'medium',
      status: 'open'
    });

    res.status(201).json({
      success: true,
      data: ticket
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Atualiza o status de um ticket (Máquina de Estados)
 * PATCH /api/tickets/:id/status
 */
export const updateTicketStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, resolution_summary } = req.body;

    // 1. Busca o ticket
    const ticket = await Ticket.findByPk(id);
    if (!ticket) {
      throw new NotFoundError('Ticket não encontrado');
    }

    // 2. Valida a transição de status
    const currentStatus = ticket.status;
    if (!VALID_TRANSITIONS[currentStatus]?.includes(status)) {
      throw new BusinessRuleError(
        'Transição de status inválida',
        'INVALID_STATUS_TRANSITION',
        [`Não é permitido transicionar de "${currentStatus}" para "${status}".`]
      );
    }

    // 3. Validação de fechamento obrigatório
    if (status === 'closed' && !resolution_summary) {
      throw new BusinessRuleError(
        'Resumo da resolução obrigatório',
        'RESOLUTION_REQUIRED',
        ['Para fechar um ticket, é necessário informar o resumo da resolução.']
      );
    }

    // 4. Atualização
    ticket.status = status;
    if (resolution_summary) {
      ticket.resolution_summary = resolution_summary;
    }

    await ticket.save();

    res.status(200).json({
      success: true,
      data: ticket
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Atualiza dados gerais de um ticket
 * PUT /api/tickets/:id
 */
export const updateTicket = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { client_name, title, description, priority } = req.body;

    const ticket = await Ticket.findByPk(id);
    if (!ticket) {
      throw new NotFoundError('Ticket não encontrado');
    }

    // Atualiza apenas os campos permitidos (não altera status por aqui)
    ticket.client_name = client_name || ticket.client_name;
    ticket.title = title || ticket.title;
    ticket.description = description || ticket.description;
    ticket.priority = priority || ticket.priority;

    await ticket.save();

    res.status(200).json({
      success: true,
      data: ticket
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Remove um ticket
 * DELETE /api/tickets/:id
 */
export const deleteTicket = async (req, res, next) => {
  try {
    const { id } = req.params;
    const ticket = await Ticket.findByPk(id);

    if (!ticket) {
      throw new NotFoundError('Ticket não encontrado');
    }

    await ticket.destroy();

    res.status(200).json({
      success: true,
      message: 'Ticket removido com sucesso'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Lista tickets com paginação e filtros
 * GET /api/tickets?page=1&limit=10&status=open&client_name=Joao
 */
export const listTickets = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status, client_name } = req.query;
    
    const offset = (page - 1) * limit;
    const where = {};
    
    if (status) {
      where.status = status;
    }

    if (client_name) {
      where.client_name = { [Op.like]: `%${client_name}%` };
    }

    const { count, rows } = await Ticket.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['created_at', 'DESC']]
    });

    const totalPages = Math.ceil(count / limit);

    res.status(200).json({
      success: true,
      data: rows,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: count,
        totalPages
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Estatísticas para o Dashboard
 * GET /api/tickets/stats
 */
export const getTicketStats = async (req, res, next) => {
  try {
    const stats = await Ticket.findAll({
      attributes: [
        'status',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count']
      ],
      group: ['status']
    });

    const priorityStats = await Ticket.findAll({
      attributes: [
        'priority',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count']
      ],
      group: ['priority']
    });

    // Formata os dados para o frontend
    const data = {
      status: {
        open: 0,
        in_progress: 0,
        closed: 0,
        total: 0
      },
      priority: {
        low: 0,
        medium: 0,
        high: 0
      }
    };

    stats.forEach(s => {
      const val = parseInt(s.get('count'));
      data.status[s.status] = val;
      data.status.total += val;
    });

    priorityStats.forEach(p => {
      data.priority[p.priority] = parseInt(p.get('count'));
    });

    res.status(200).json({
      success: true,
      data
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Busca detalhes de um ticket específico
 * GET /api/tickets/:id
 */
export const getTicketById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const ticket = await Ticket.findByPk(id);

    if (!ticket) {
      throw new NotFoundError('Ticket não encontrado');
    }

    res.status(200).json({
      success: true,
      data: ticket
    });
  } catch (error) {
    next(error);
  }
};
