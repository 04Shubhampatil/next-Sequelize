import { Sequelize, DataTypes } from 'sequelize';
import { createRequire } from 'module';
import dotenv from 'dotenv';
import { defineUser } from './user.js';

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST || '127.0.0.1',
    dialect: 'mysql',
    logging: false,
  }
);

const db = {};
db.User = defineUser(sequelize, DataTypes);
db.sequelize = sequelize;
db.Sequelize = Sequelize;

export default db;
