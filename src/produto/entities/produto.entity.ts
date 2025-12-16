import { IsNotEmpty } from "class-validator";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Categoria } from "../../categoria/entities/categoria.entity";

@Entity({name: 'tb_produtos'})
export class Produto{

    @PrimaryGeneratedColumn()
    id: number

    @IsNotEmpty()
    @Column({ length: 50, nullable: false})
    nome: string

    @IsNotEmpty()
    @Column({nullable: false})
    preco: number

    @IsNotEmpty()
    @Column({nullable: false})
    quantidade: number

    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    laboratorio: string

    @IsNotEmpty()
    @Column({nullable: false})
    validade: Date

    @ManyToOne(() => Categoria, (categoria) => categoria.produto, {
        onDelete: "CASCADE"
    })
    categoria: Categoria
}