const { Router } = require('express');
const {
    getAllNews,
    getNewById,
    createNew,
    updateNew,
    deleteNew,
    getNewsByCategory,
    getNewsByState
} = require('../controllers/news.controller');
const { validateNewsData, validateId } = require('../middlewares/validation.middleware');
const { authenticateAny } = require('../middlewares/jwt');
const { validatorNewCreate, validatorNewUpdate } = require('../validators/new.validator');
const { handleValidationResult } = require('../middlewares/expressValidatorResult');

const router = Router();

// GET /api/news - Obtener todas las noticias
router.get('/', getAllNews);

// GET /api/news/:id - Obtener noticia por ID
router.get('/:id', validateId, getNewById);

// GET /api/news/category/:categoryId - Obtener noticias por categoría
router.get('/category/:categoryId', validateId, getNewsByCategory);

// GET /api/news/state/:stateId - Obtener noticias por estado
router.get('/state/:stateId', validateId, getNewsByState);

// POST /api/news - Crear nueva noticia
router.post('/', authenticateAny, validatorNewCreate, handleValidationResult, validateNewsData, createNew);

// PUT /api/news/:id - Actualizar noticia
router.put('/:id', authenticateAny, validatorNewUpdate, handleValidationResult, validateId, updateNew);

// DELETE /api/news/:id - Eliminar noticia (soft delete)
router.delete('/:id', authenticateAny, validateId, deleteNew);

module.exports = router;