
import express, { Request, Response } from 'express';
import {
    getAllUsers,
    getUserById,
    createUser,
    updateUserById,
    deleteUserById
} from './services/user.service';

import {
    getAllAccounts,
    getAccountById,
    createAccount,
    updateAccountById,
    deleteAccountById,
    transferMoney
} from './services/account.service';

const app = express();
const port = 3000;

app.use(express.json());

app.get('/', (req: Request, res: Response) => {
    res.send('Internet Banking API is running 🚀');
});

// User routes
app.get('/users', getAllUsers);
app.get('/users/:id', getUserById);
app.post('/users', createUser);
app.put('/users/:id', updateUserById);
app.delete('/users/:id', deleteUserById);

// Account routes
app.get('/accounts', getAllAccounts);
app.get('/accounts/:id', getAccountById);
app.post('/accounts', createAccount);
app.put('/accounts/:id', updateAccountById);
app.delete('/accounts/:id', deleteAccountById);

// Transfer endpoint
app.post('/transfer', transferMoney);

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
