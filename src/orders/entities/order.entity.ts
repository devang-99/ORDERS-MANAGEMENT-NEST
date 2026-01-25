/* eslint-disable prettier/prettier */
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { orderStatus } from "../enums/order-status.enum"
import { Users } from "src/users/entities/user.entity";

@Entity('orders')
export class Order {

    @PrimaryGeneratedColumn()
    id : number;

    @Column({
        type:'enum',
        enum:orderStatus,
        default:orderStatus.AWAITING_PAYMENT 
    })
    status : orderStatus;

    @CreateDateColumn()
    dateOfOrder : number;

    @ManyToOne(()=>Users,(user)=>user.orders,{nullable:false })
    user:Users
}
