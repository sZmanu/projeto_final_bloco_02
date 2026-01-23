import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { ProdutoService } from "../service/produto.service";
import { Produto } from "../entities/produto.entity";
import { DeleteResult } from "typeorm";
import { ApiTags } from "@nestjs/swagger";

@ApiTags('Produto')
@Controller("/produtos")
export class ProdutoController{

    constructor( private readonly produtoService: ProdutoService){}

    @Get()
        @HttpCode(HttpStatus.OK)
        findAll(): Promise<Produto[]>{
            return this.produtoService.findAll()
        }
    
        @Get("/:id")
        @HttpCode(HttpStatus.OK)
        findById(@Param('id', ParseIntPipe) id: number): Promise<Produto>{
            return this.produtoService.findById(id)
        }
    
        @Get("nome/:nome")
        @HttpCode(HttpStatus.OK)
        findByName(@Param('nome') nome: string): Promise<Produto[]>{
            return this.produtoService.findByNome(nome)
        }
    
        @Post()
        @HttpCode(HttpStatus.CREATED)
        create(@Body() Produto: Produto): Promise<Produto>{
            return this.produtoService.create(Produto)
        }
    
        @Put()
        @HttpCode(HttpStatus.OK)
        update(@Body() Produto: Produto): Promise<Produto>{
            return this.produtoService.update(Produto)
        }
        @Delete("/:id")
        @HttpCode(HttpStatus.NO_CONTENT)
        delete(@Param('id', ParseIntPipe) id: number): Promise<DeleteResult>{
            return this.produtoService.delete(id)
        }

}