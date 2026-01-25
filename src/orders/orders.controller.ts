/* eslint-disable prettier/prettier */
import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { idDto } from 'src/users/dto/validatedId.dto';
import { PaginatedDto } from 'src/users/dto/paginated.dto';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  create(@Body() createOrderDto: CreateOrderDto) {
    return this.ordersService.create(createOrderDto);
  }

  @Get()
  findAll() {
    return this.ordersService.findAll();
  }

  @Get()
  getPaginatedOrders(@Query() paginatedDto:PaginatedDto){
    return this.ordersService.getPaginatedOrders(paginatedDto)
  }

  @Get(':id')
  findOne(@Param('id') {id}: idDto) {
    return this.ordersService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') {id}:idDto, @Body() updateOrderDto: UpdateOrderDto) {
    return this.ordersService.update(id, updateOrderDto);
  }

  @Delete(':id')
  remove(@Param('id') {id}:idDto) {
    return this.ordersService.remove(id);
  }
}
