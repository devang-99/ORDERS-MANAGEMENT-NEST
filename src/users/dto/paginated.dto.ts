/* eslint-disable prettier/prettier */
import { IsInt, IsOptional, IsPositive } from "class-validator";
export class PaginatedDto{
    
    @IsOptional()
    @IsInt()
    @IsPositive()
    readonly limit : number;

    @IsOptional()
    @IsInt()
    @IsPositive()
    readonly offset : number;
    
}