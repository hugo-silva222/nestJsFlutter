import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { RolesModule } from './roles/roles.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'dmidesarrollo25',
      database: 'vhcs',
      entities: [__dirname + '/**/*.entity{.ts,.js}'], //aqui agregamos las entidades
      synchronize: true,
    }),
    UsersModule,
    AuthModule,
    RolesModule, //Agregamos el modulo de usuario
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
