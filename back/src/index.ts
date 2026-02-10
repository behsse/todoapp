import express, {Request, Response} from 'express';
import cors from "cors";
import db from '@/lib/db';
import taskRoutes from '@/routes/task.route';

const app = express();
const port = 3000;

app.use(cors({origin : "http://localhost:5173"}))
app.use(express.json());

app.get("/", (req : Request, res : Response) => {
    res.json({
        message : "Bienvenue sur l'API de TodoApp !"
    });
});

app.use("/task", taskRoutes);

app.listen(port, async() => {
    console.log(`Server is running on http://localhost:${port}`);
    try {
        await db.$connect();
        console.log("Connected to the database successfully!");
    } catch (error) {
        console.error("Error connecting to the database:", error);
    }
});