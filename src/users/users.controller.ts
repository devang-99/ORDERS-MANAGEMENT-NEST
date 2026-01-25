/* eslint-disable prettier/prettier */
import { Controller, Post, Body, Get, Param, Patch, Delete, Query } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PaginatedDto } from './dto/paginated.dto';
// import { idDto } from './dto/validatedId.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  createUser(@Body() createUserDto: CreateUserDto) {
    return this.usersService.createUser(createUserDto);
  }

  @Get()
  getAllUsers(){
    return this.usersService.getAllusers();
  }

  @Get("/query")
  getPaginatedusers(@Query() paginatedDto:PaginatedDto){ // here , query decorator will take the values that are defined in paginated dto and then the skip and take in our service funciton will get assigned with some value
      return this.usersService.getPaginatedUsers(paginatedDto)
  }
  

  //we can simply write id:string or number ...but we can use validated id using dto for defining the type of id ///but in entity we have wrote id  serialid as number .. so we will not use it
  @Get(":id")
  getById(@Param("id") id:number){
    return this.usersService.getById(id);
  }

  @Patch(":id")
  updateById(@Param("id") id:number , @Body() updateUserDto:UpdateUserDto){
    return this.usersService.updateById(id , updateUserDto)
  }

  @Delete(":id")
  removeById(@Param("id") id:number){
    return this.usersService.removeById(id)
  }

}
