// import express from "express"
// import {productControllers} from "../controllers/productController.js";
// import { servicesControllers } from "../controllers/servicesController.js";
// const app = express();
// export const apiRouter=express.Router();
// apiRouter.get('/product',productControllers);
// apiRouter.get("/services", servicesControllers);

import express from 'express'
import { getAllData } from '../controllers/getAllData.js'
import { getDataByPathParams } from '../controllers/getDataByPathParams.js'

export const apiRouter = express.Router()

apiRouter.get('/', getAllData)

apiRouter.get('/:field/:term', getDataByPathParams )