import { Router } from 'express';
import { LivroController } from '../controllers/LivroController';

const router = Router();
const livroController = new LivroController();

router.post('/livros', (req, res) => livroController.create(req, res));
router.get('/livros', (req, res) => livroController.findAll(req, res));
router.get('/livros/:id', (req, res) => livroController.findById(req, res));
router.put('/livros/:id', (req, res) => livroController.update(req, res));
router.delete('/livros/:id', (req, res) => livroController.delete(req, res));

router.get('/livros/autor/:autor', (req, res) => livroController.findByAutor(req, res));
router.get('/livros/disponiveis', (req, res) => livroController.findDisponiveis(req, res));

export default router;