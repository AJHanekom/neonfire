/* 
  exports a knex database ready for use by the application
*/

import knex from "knex";
import environment from "../environment.ts";
import { development, production } from "./knexfile.ts";

const config = setEnvironment();

export default knex(config);

function setEnvironment() {
  switch (environment.type) {
    case "production":
      return production;
    case "development":
      return development;
    default:
      return development;
  }
}
