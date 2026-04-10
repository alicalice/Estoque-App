import { Produto } from "src/produtos/produtos.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { tipoMovimentacao } from "./movimentacoes.enum";


@Entity()
export class Movimentacao{
    @PrimaryGeneratedColumn()
    id:number

    @Column({type:'enum', enum: tipoMovimentacao})
    tipo:tipoMovimentacao

    @Column()
    quantidade:number
    
    @Column()
    data:Date

    @ManyToOne(()=>Produto,(produto)=>produto.movimentacoes)
    produto:Produto
}