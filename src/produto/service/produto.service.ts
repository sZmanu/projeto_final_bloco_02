import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { DeleteResult, ILike, Repository } from "typeorm";
import { Produto } from "../entities/produto.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { CategoriaService } from "../../categoria/service/categoria.service";

@Injectable()
export class ProdutoService{
    constructor(
        @InjectRepository(Produto)
        private produtoRepository: Repository<Produto>,
        private categoriaService: CategoriaService
    ){}

    async findAll(): Promise<Produto[]>{
        return await this.produtoRepository.find({
            relations: {
                categoria: true
            }
        })
    }
    async findById(id: number): Promise<Produto>{
        let busca = await this.produtoRepository.findOne({
            where: {
                id
            },
            relations: {
                categoria: true
            }
        })
        if(!busca){
            throw new HttpException('Produto não encontrado', HttpStatus.NOT_FOUND)
        }
        return busca
    }
    async findByNome(nome: string): Promise<Produto[]>{
        let busca = await this.produtoRepository.find({
            where: {
                nome: ILike(`%${nome}%`)
            },
            relations: {
                categoria: true
            }
        })
        if(!busca){
            throw new HttpException('Produto não encontrado', HttpStatus.NOT_FOUND)
        }
        return busca
    }

    async create(produto: Produto): Promise<Produto>{

        if(produto.categoria){
            let buscaCategoria = await this.categoriaService.findById(produto.categoria.id)

            if(!buscaCategoria){
                throw new HttpException('Categoria não encontrada', HttpStatus.NOT_FOUND)
            }
        }
        return await this.produtoRepository.save(produto)
    }

    async update(produto: Produto): Promise<Produto>{
        let buscaProduto = await this.findById(produto.id)

        if(!buscaProduto || !produto){
            throw new HttpException('Produto não encontrado', HttpStatus.NOT_FOUND)
        }

        if(produto.categoria){
            let buscaCategoria = await this.categoriaService.findById(produto.categoria.id)

            if(!buscaCategoria){
                throw new HttpException('Categoria não encontrada', HttpStatus.NOT_FOUND)
            }
        }
        return await this.produtoRepository.save(produto)
    }
    async delete(id: number): Promise<DeleteResult>{
        let buscaProduto = await this.findById(id)

        if(!buscaProduto){
             throw new HttpException('Produto não encontrado', HttpStatus.NOT_FOUND)
        }

        return await this.produtoRepository.delete(id)
    }
}