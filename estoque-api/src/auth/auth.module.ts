import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Usuario } from "./usuario.entity";
import { PassportModule } from "@nestjs/passport";
import { JwtModule } from "@nestjs/jwt";
import { AuthService } from "./auth.service";
import { AuthController } from "./auth.controller";
import { JwtStrategy } from "./jwt.strategy";


@Module({
    imports:[
        TypeOrmModule.forFeature([Usuario]),
        PassportModule,
        JwtModule.register({
            secret:"estoque_secret",
            signOptions:{expiresIn:'8h'}
        })
    ],
    providers: [AuthService, JwtStrategy],
    controllers:[AuthController]
})


export class AuthModule{

}
