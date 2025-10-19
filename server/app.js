import 'dotenv/config'; 
import express from 'express';
import cors from 'cors';
const app = express();
app.use(cors());
import userRoutes from './routes/users.js';

app.use(express.json());
app.use('/api/users', userRoutes);
const PORT = process.env.PORT || 3000;
console.log(process.env.PORT);
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

