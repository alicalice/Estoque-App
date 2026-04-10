import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Movimentacao } from './movimentacoes.entity';
import { Repository } from 'typeorm';
import { Produto } from 'src/produtos/produtos.entity';
import { CreateMovimentacaoDto } from './dto/CreateMovimentacaoDto';
import { tipoMovimentacao } from './movimentacoes.enum';

@Injectable()
export class MovimentacoesService {
    constructor(
        @InjectRepository(Movimentacao)
        private movRepository: Repository<Movimentacao>,
        @InjectRepository(Produto)
        private produtoRepository: Repository<Produto>
    ){}

    async registrar(dto: CreateMovimentacaoDto) {

        const produto = await this.produtoRepository.findOneBy({
            id:dto.produtoId,
        })

        if(!produto){
            throw new NotFoundException("Produto não encontrado.")
        }
        
        if(dto.tipo === tipoMovimentacao.ENTRADA){
            produto.estoque += dto.quantidade
        }
        
        if(dto.tipo === tipoMovimentacao.SAIDA){
            
            if(dto.quantidade > produto.estoque){
                throw new BadRequestException("Estoque insuficiente.")
            }
            produto.estoque -= dto.quantidade
        }
        await this.produtoRepository.save(produto)

        const movimentacao = this.movRepository.create({
            tipo:dto.tipo,
            quantidade:dto.quantidade,
            data:new Date(),
            produto,
        })
        return this.movRepository.save(movimentacao)


    }

    listar(){
        return this.movRepository.find({
            relations:['produto']
        })
    }
}
