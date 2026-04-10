import { ConflictException, Injectable, UnauthorizedException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Usuario } from "./usuario.entity";
import { JwtService } from "@nestjs/jwt";
import { CreateUsuarioDto } from "./dto/CreateUsuario.dto";
import { Repository } from "typeorm";
import * as bcrypt from 'bcrypt';
import { access } from "fs";


@Injectable()
export class AuthService{
    constructor(
        @InjectRepository(Usuario)
        private usuarioRepository: Repository<Usuario>,
        private jwtService: JwtService
    ){}

    async register(dto:CreateUsuarioDto){
        const existe = await this.usuarioRepository.findOneBy({email:dto.email});

        if(existe) throw new ConflictException("Email já cadastrado!");

        const hash = await bcrypt.hash(dto.senha, 10);
        const usuario = this.usuarioRepository.create({email:dto.email,senha:hash});
        await this.usuarioRepository.save(usuario);
        return{message: 'Usuário criado com sucesso!'};
    }

    async login(email: string, senha: string){
        //Buscar email do usuario
        const usuario =  await this.usuarioRepository.findOneBy({email});
        if(!usuario) throw new UnauthorizedException("Credenciais inválidas!");

        const senhaValida = await bcrypt.compare(senha,usuario.senha);
        if(!senhaValida) throw new UnauthorizedException("Credenciaus inválidas!");


        const payload = {sub:usuario.id,email: usuario.email};
        return{access_token: this.jwtService.sign(payload)};
    }
}