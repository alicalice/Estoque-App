import { Injectable, Module } from "@nestjs/common";
import { PassportModule, PassportStrategy } from "@nestjs/passport";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ExtractJwt, Strategy } from "passport-jwt";
import { Usuario } from "./usuario.entity";
import { JwtModule } from "@nestjs/jwt";
import { AuthService } from "./auth.service";
import { AuthController } from "./auth.controller";


@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy){

    constructor(){

        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration:false,
            secretOrKey:'estoque_secret'
        })
        
}

    async validate(payload:{sub:number,email:string}){

        return{
            usuarioId:payload.sub,
            email:payload.email}
    }

}