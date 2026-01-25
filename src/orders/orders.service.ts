/* eslint-disable prettier/prettier */
import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { PaginatedDto } from 'src/users/dto/paginated.dto';

@Injectable()
export class OrdersService {

  constructor(
    @InjectRepository(Order) 
    private readonly ordersRepository:Repository<Order>){}

  create(createOrderDto: CreateOrderDto) {
    const order = this.ordersRepository.create(createOrderDto);
    return this.ordersRepository.save(order)
  }

  findAll() {
    return this.ordersRepository.find();
  }

  getPaginatedOrders(paginatedDto:PaginatedDto){
      return this.ordersRepository.find(
        {
          skip : paginatedDto.offset,
          take : paginatedDto.limit
        }
      )
  }

  async findOne(id: number) {
    const order = await  this.ordersRepository.findOneBy({id:id});
    if(!order){
      throw new NotFoundException("Order not found")
    }
    return order;
  }


  async  update(id: number, updateOrderDto: UpdateOrderDto) {

    const order = await this.ordersRepository.preload({
      id:id, 
      ...updateOrderDto
    })

    if(!order){
      throw new NotFoundException("Order not found")
    }

    return this.ordersRepository.save(order);
  }

  async remove(id: number) {
       const order = await  this.ordersRepository.findOneBy({id:id});
    if(!order){
      throw new NotFoundException("Order not found")
    }

    return this.ordersRepository.remove(order)
  }
}
