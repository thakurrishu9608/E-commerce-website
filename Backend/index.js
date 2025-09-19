import express from 'express'; 
import dotenv from 'dotenv';
import connectDb from './config/db.js';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import productRoutes from './routes/productRoutes.js';

dotenv.config();
let port = process.env.PORT || 5000;
const app = express();



app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: ['http://localhost:5173' ,'http://localhost:5174'],
    credentials: true, 
}));

app.use("/api/auth",authRoutes);
app.use("/api/user",userRoutes);
app.use("/api/product",productRoutes);





app.get('/', (req, res) => {
    res.send('Hello, World!');
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    connectDb(); 

});
