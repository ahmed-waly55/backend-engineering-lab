import express from 'express';
import Item from '../models/item';
import { promises } from 'node:dns';


const router = express.Router();

router.post("/", async (req:express.Request, res:express.Response)=>{
    const { name , quantity } = req.body;
    const item = new Item({ name, quantity });
    await item.save();
    res.status(201).json(item);
})

router.get("/", async(req:express.Request, res:express.Response)=>{
    const items = await Item.find();
    res.json(items);
})

router.get("/:id", async(req:express.Request, res:express.Response): Promise<any> =>{
    const item = await Item.findById(req.params.id);
    if(!item){
        return res.status(404).json({ message: "Item not found" });
    }
    res.json(item);
})

router.put("/:id", async(req:express.Request, res:express.Response): Promise<any> =>{
    const item = await Item.findByIdAndUpdate(req.params.id, req.body , { new: true });
    if(!item){
        return res.status(404).json({ message: "Item not found" });
    }
    res.json(item);
})


router.delete("/:id", async(req:express.Request, res:express.Response)=>{
    const item = await Item.findByIdAndDelete(req.params.id);
    if(!item){
        return res.status(404).json({ message: "Item not found" });
    }
    res.json(item);
})

export default router;