import { PrismaClient } from '../prisma/generated/mongodb/index.js';

const mongo = new PrismaClient();

export default mongo;