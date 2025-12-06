import { EntityRepository, Repository } from 'typeorm';
import { Livro } from '../entities/Livro';

@EntityRepository(Livro)
export class LivroRepository extends Repository<Livro> {
  async findByAutor(autor: string): Promise<Livro[]> {
    return this.find({ where: { autor } });
  }

  async findByISBN(isbn: string): Promise<Livro | undefined> {
    return this.findOne({ where: { isbn } });
  }

  async findDisponiveis(): Promise<Livro[]> {
    return this.find({ where: { disponivel: true } });
  }
}
