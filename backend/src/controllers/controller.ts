import { RequestHandler } from "express";

export const PingController:RequestHandler = async(req,res) => {
    res.json({
        pong:true
    })
}