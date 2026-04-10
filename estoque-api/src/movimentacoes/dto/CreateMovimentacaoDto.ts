import { tipoMovimentacao } from "../movimentacoes.enum"

export class CreateMovimentacaoDto{
    tipo:tipoMovimentacao
    quantidade: number
    produtoId: number
}