import { Body, Controller, Post, Get, UseGuards} from '@nestjs/common';
import { MovimentacoesService } from './movimentacoes.service';
import { CreateMovimentacaoDto } from './dto/CreateMovimentacaoDto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';


@UseGuards(JwtAuthGuard)
@Controller('movimentacoes')
export class MovimentacoesController {
    constructor(private readonly movimentacaoService: MovimentacoesService){}


    
    @Post()
    criar(@Body() dto: CreateMovimentacaoDto){
        return this.movimentacaoService.registrar(dto)
    }
    @Get()
    listar(){
        this.movimentacaoService.listar()
    }
}
