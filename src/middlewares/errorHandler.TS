import express from "express";

const errorHandler = (err: Error, req: express.Request, res: express.Response,next: express.NextFunction) => {
    console.error(err.stack);
    res.status(500).json({ message: "Internal Server Error" , error: err.message });
}
export default errorHandler;