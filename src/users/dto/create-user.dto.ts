/* eslint-disable prettier/prettier */
import { IsString, Length } from "class-validator";

//DTO  Consist of parameters that are used to transfer the data ...like id is generated automatically it will not a part of dto
export class CreateUserDto {
//read only is used so that it cant be altered
@Length(5,30)
@IsString({message: "Name must be a string"})
readonly name : string;

@IsString({message: "Email must be a string"})
readonly email : string;

@IsString({ message: 'Phone must be a number' })
readonly phone : string;

@IsString({message: "Password must be a string"})
readonly password : string;
    
}
