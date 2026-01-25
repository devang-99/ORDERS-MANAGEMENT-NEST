/* eslint-disable prettier/prettier */
import { DataSource } from "typeorm";

export default new DataSource({
     type: 'postgres',
      host: 'localhost',
      port: 5432,
      password: 'postgres',
      username: 'postgres',
      database:'conrod',
      entities:['dist/**/*.entity.js'],
      migrations:['dist/database/migrations/*.js']
})