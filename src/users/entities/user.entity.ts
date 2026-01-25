/* eslint-disable prettier/prettier */

import { Order } from 'src/orders/entities/order.entity';
import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity("users")
export class Users {
  @PrimaryGeneratedColumn()
  serialid: number;

  @CreateDateColumn()
  userid:number;

  @Column({ type: 'varchar', length: 30 })
  name: string;

//   @Column({ type: 'varchar', length: 15 })
//   username: string;

  @Column({ type: 'varchar', length: 40 })
  email: string;

//   @Column({ type: 'int' })
//   age: number;

  @Column({ type: 'varchar' })
  password: string;

//   @Column({ type: 'enum', enum: ['m', 'f', 'u'] })
//   /**
//    * m - male
//    * f - female
//    * u - unspecified
//    */
//   gender: string;

    @Column({length:10 })
    phone:string

   
//as on user can have multiple orders
@OneToMany(()=>Order , orders => orders.user)
orders:Order[]
    
}

