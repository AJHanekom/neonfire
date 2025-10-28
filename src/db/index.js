import knex from "knex";
import { development, production } from "./knexfile.js";

const environment = process.env.NODE_ENV;
const config = environment === "production" ? production : development;

export default knex(config);
