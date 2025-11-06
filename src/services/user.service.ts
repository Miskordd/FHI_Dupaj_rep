
import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';

let users: any[] = [];

export const getAllUsers = (req: Request, res: Response) => {
    res.json(users);
};

export const getUserById = (req: Request, res: Response) => {
    const user = users.find(u => u.id === req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
};

export const createUser = (req: Request, res: Response) => {
    const { name, email } = req.body;
    if (!name || !email) return res.status(400).json({ error: 'Missing fields' });

    const user = { id: uuidv4(), name, email };
    users.push(user);
    res.status(201).json(user);
};

export const updateUserById = (req: Request, res: Response) => {
    const user = users.find(u => u.id === req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });

    user.name = req.body.name ?? user.name;
    user.email = req.body.email ?? user.email;
    res.json(user);
};

export const deleteUserById = (req: Request, res: Response) => {
    users = users.filter(u => u.id !== req.params.id);
    res.json({ message: 'User deleted' });
};
