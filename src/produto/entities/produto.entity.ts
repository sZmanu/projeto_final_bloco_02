import { IsNotEmpty } from "class-validator";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Categoria } from "../../categoria/entities/categoria.entity";
import { ApiProperty } from "@nestjs/swagger";

@Entity({name: 'tb_produtos'})
export class Produto{

    @PrimaryGeneratedColumn()
    @ApiProperty()
    id: number

    @IsNotEmpty()
    @Column({ length: 50, nullable: false})
    @ApiProperty()
    nome: string

    @IsNotEmpty()
    @Column({nullable: false})
    @ApiProperty()
    preco: number

    @IsNotEmpty()
    @Column({nullable: false})
    @ApiProperty()
    quantidade: number

    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    @ApiProperty()
    laboratorio: string

    @IsNotEmpty()
    @Column({nullable: false})
    @ApiProperty()
    validade: Date

    @ApiProperty({ type: () => Categoria})
    @ManyToOne(() => Categoria, (categoria) => categoria.produto, {
        onDelete: "CASCADE"
    })
    categoria: Categoria
}