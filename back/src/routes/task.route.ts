import express, { Request, Response } from "express";
import db from "@/lib/db";

const router: express.Router = express.Router();

// ========== GET /task - Récupérer TOUTES les tasks ========== //
router.get("/", async (req : Request, res : Response) => {
    try{
        const data = await db.task.findMany();
        res.status(200).json(data)
    } catch (error) {
        res.status(500).json({message : "Error server", error});
    }
});

// ========== GET /task/date/:date - Récupérer les tasks par date ========== //
router.get("/date/:date", async (req : Request, res : Response) => {
    try {
        const date = req.params.date as string;
        const startOfDay = new Date(date);
        startOfDay.setHours(0, 0, 0, 0);

        const endOfDay = new Date(date);
        endOfDay.setHours(23, 59, 59, 999);

        if(isNaN(startOfDay.getTime())){
            return res.status(400).json({message : "Format de date invalide"});
        }

        const data = await db.task.findMany({
            where : {
                createdAt : {
                    gte : startOfDay,
                    lte : endOfDay,
                }
            }
        })

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({message : "Error server", error});
    }
});

// ========== GET /task/:id - Récupérer UNE task par son identifiant ========== //
router.get("/:id", async (req : Request, res : Response) => {
    try {
        const {id} = req.params

        const data = await db.task.findUnique({
            where : {id: Number(id)},
        })

        if(!data){
            return res.status(404).json({message : "Task not found"});
        }
        res.json(data);
    } catch (error) {
        res.status(500).json({message : "Error server", error});
    }
})

// ========== POST /task - Créer une nouvelle task ========== //
router.post("/", async (req : Request, res : Response) => {
    try {
        const {title, description, createdAt} = req.body;

        if(!title || !description || !createdAt){
            return res.status(400).json({
                message : "Les champs title, description et createdAt sont obligatoires"
            });
        }

        const newTask = await db.task.create({
            data : {
                title,
                description,
                createdAt: new Date(createdAt),
            }
        })

        res.status(201).json(newTask);
    } catch (error) {
        res.status(500).json({message : "Error server", error});
    }
});

// ========== PUT /task/:id - Remplacer entièrement une task ========== //
router.put("/:id", async (req : Request, res : Response) => {
    try {
        const {id} = req.params;
        const {title, description, completed} = req.body;

        if(!title || !description){
            return res.status(400).json({
                message : "Les champs title et description sont obligatoires"
            });
        }

        const data = await db.task.update({
            where : {id : Number(id)},
            data : {
                title,
                description,
                completed : completed ?? false,
            }
        });
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({message : "Error server", error});
    }
});

// ========== PATCH /task/:id - Modifier partiellement une task ========== //
router.patch("/:id", async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { title, description, completed } = req.body;

        const data : {
            title? : string;
            description? : string;
            completed? : boolean;
        } = {};

        if (title !== undefined){
            data.title = title
        }

        if (description !== undefined){
            data.description = description
        }

        if (completed !== undefined){
            data.completed = completed
        }

        if (Object.keys(data).length === 0){
            return res.status(400).json({
                message : "Aucun champ à modifier"
            })
        }

        const task = await db.task.update({
            where : {id : Number(id)},
            data
        });
        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur", error });
    }
});

// ========== DELETE /task/:id - Supprimer une task ========== //
router.delete("/:id", async (req : Request, res : Response) => {
    try{
        const {id} = req.params;

        await db.task.delete({
            where : {id : Number(id)}
        })
        res.status(204).send();
    } catch(error){
        res.status(500).json({message : "Error server", error});
    }
})

export default router
