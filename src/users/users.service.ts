import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './user.entity';
import { Repository } from 'typeorm';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User) private userRepository:Repository<User>
    ){}

    create(user:CreateUserDto){
        const newUser=this.userRepository.create(user);
        return this.userRepository.save(newUser);
    }

    findAll(){
        return this.userRepository.find();
    }

    findAll_id(id: number){
        return this.userRepository.findOneBy({id});
    }

    async update(id:number,user:UpdateUserDto){
        const userFound=await this.userRepository.findOneBy({id:id});

        if(!userFound){
            return new HttpException('Usuario no existe', HttpStatus.NOT_FOUND);
        }

        const updateUser = Object.assign(userFound,user);
        return this.userRepository.save(updateUser);
    }
}
