import { Body, Controller, Get, ParseIntPipe, Post, Param, Put  } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(private UserService:UsersService){}

  @Post()
  create (@Body() user:CreateUserDto){
    return this.UserService.create(user);
  }

  @Get()
  findAll(){
    return this.UserService.findAll();
  }

  @Get(':id')
  findAll_id(@Param('id', ParseIntPipe) id:number){
    return this.UserService.findAll_id(id);
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id:number, @Body() user:UpdateUserDto){
    return this.UserService.update(id,user);
  }
}
