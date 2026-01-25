/* eslint-disable prettier/prettier */
import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1769256018338 implements MigrationInterface {
    name = 'Migration1769256018338'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `CREATE TABLE "user" 
            ("serialid" SERIAL NOT NULL, 
            "userid" integer NOT NULL, 
            "name" character varying(30) NOT NULL,
            "email" character varying(40) NOT NULL,
             "password" character varying NOT NULL,
              "phone" character varying(10) NOT NULL,
               "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "UQ_065d4d8f3b5adb4a08841eae3c8" UNIQUE ("name"),
                 CONSTRAINT "UQ_e12875dfb3b1d92d7d7c5377e22" UNIQUE ("email"),
                  CONSTRAINT "PK_ee0da839983699d6d46a6bd0fc5" PRIMARY KEY ("serialid"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "user"`);
    }

}
