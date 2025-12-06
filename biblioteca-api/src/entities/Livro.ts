import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('livros')
export class Livro {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({
        type: 'varchar',
        length: 200,
        nullable: false
    })
    titulo: string;

    @Column({
        type: 'varchar',
        length: 100,
        nullable: false
    })
    autor: string;

    @Column({
        type: 'varchar',
        length: 13,
        unique: true,
        nullable: false
    })
    isbn: string;

    @Column({
        name: 'ano_publicacao',
        type: 'int',
        nullable: false
    })
    anoPublicacao: number;

    @Column({
        type: 'boolean',
        default: true
    })
    disponivel: boolean;
}