/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { ValidationModule } from './validation/validation.module';
import { TypeOrmModule } from '@nestjs/typeorm';
// import { User } from './users/entities/user.entity';
import { OrdersModule } from './orders/orders.module';

@Module({
  imports: [ TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      password: 'postgres',
      username: 'postgres',
      // entities: [],
      autoLoadEntities:true,
      database: 'conrod',
      synchronize: true,
      logging: true,
    }),
    UsersModule,
    ValidationModule,
    OrdersModule
  ],
})
export class AppModule {}
