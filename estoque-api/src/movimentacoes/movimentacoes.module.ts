import { Module } from '@nestjs/common';
import { MovimentacoesController } from './movimentacoes.controller';
import { MovimentacoesService } from './movimentacoes.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Movimentacao } from './movimentacoes.entity';
import { Produto } from 'src/produtos/produtos.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Movimentacao,Produto])],
  controllers: [MovimentacoesController],
  providers: [MovimentacoesService]
})
export class MovimentacoesModule {

}
