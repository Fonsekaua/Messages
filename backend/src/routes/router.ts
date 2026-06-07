import { Router } from "express";
import { PingController } from "../controllers/controller";

const app = Router();

app.get('/ping', PingController)

export default app;