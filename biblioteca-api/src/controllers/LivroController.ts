import { getCustomRepository } from 'typeorm';
import { LivroRepository } from '../repositories/LivroRepository';

async findById(req: Request, res: Response) {
    const { id } = req.params;
    const livroRepository = getCustomRepository(LivroRepository);
    
    const livro = await livroRepository.findById(Number(id));
    
    if (!livro) {
        return res.status(404).json({ error: 'Livro não encontrado' });
    }
    
    return res.json(livro);
}
