import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { DeleteResult, ILike, Repository } from "typeorm";
import { Categoria } from "../entities/categoria.entity";
import { InjectRepository } from "@nestjs/typeorm";


@Injectable()
export class CategoriaService{
    constructor(
        @InjectRepository(Categoria)
        private categoriaRepository: Repository<Categoria>
    ){}

async findAll(): Promise<Categoria[]>{
    return await this.categoriaRepository.find({
        relations: {
            produto: true
        }
    })
}

async findById(id: number): Promise<Categoria>{
    let busca = await this.categoriaRepository.findOne({
        where: {
            id
        },
        relations: {
            produto: true
        }
    })

    if(!busca){
        throw new HttpException('Categoria não encontrada', HttpStatus.NOT_FOUND)
    }
    return busca
}

async findByDescricao(descricao: string): Promise<Categoria[]>{
    let busca = await this.categoriaRepository.find({
        where: {
            descricao: ILike(`%${descricao}%`)
        },
        relations: {
            produto: true
        }
    })
    if(!busca){
        throw new HttpException('Categoria não encontrada', HttpStatus.NOT_FOUND)
    }
    return busca
}

async create(categoria: Categoria): Promise<Categoria>{
        return await this.categoriaRepository.save(categoria)
    }

async update(categoria: Categoria): Promise<Categoria>{
    let buscarCategoria = await this.findById(categoria.id)

    if(!buscarCategoria || !categoria.id){
        throw new HttpException('Categoria não encontrada', HttpStatus.NOT_FOUND)
    }
    return await this.categoriaRepository.save(categoria)
}

async delete(id: number): Promise<DeleteResult>{
    let buscarCategoria = await this.findById(id)

    if(!buscarCategoria){
        throw new HttpException('Categoria não encontrada', HttpStatus.NOT_FOUND)
    }
    return await this.categoriaRepository.delete(id)
}

}