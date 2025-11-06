
import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';

let accounts: any[] = [];

const round2 = (n: number) => Math.round(n * 100) / 100;

export const getAllAccounts = (req: Request, res: Response) => {
    res.json(accounts);
};

export const getAccountById = (req: Request, res: Response) => {
    const acc = accounts.find(a => a.id === req.params.id);
    if (!acc) return res.status(404).json({ error: 'Account not found' });
    res.json(acc);
};

export const createAccount = (req: Request, res: Response) => {
    const { userId, initialBalance } = req.body;
    if (!userId) return res.status(400).json({ error: 'Missing userId' });

    // IBAN generátor – realistickejší formát
    const iban =
        'SK' +
        (Math.floor(1000 + Math.random() * 9000)).toString() + // prefix
        (Math.floor(1000000000000000 + Math.random() * 9000000000000000)).toString();

    const account = {
        id: uuidv4(),
        userId,
        iban, // 💡 namiesto "number"
        balance: round2(initialBalance ?? 0)
    };

    accounts.push(account);
    res.status(201).json(account);
};


export const updateAccountById = (req: Request, res: Response) => {
    const acc = accounts.find(a => a.id === req.params.id);
    if (!acc) return res.status(404).json({ error: 'Account not found' });

    if (req.body.balance !== undefined)
        acc.balance = round2(req.body.balance);

    res.json(acc);
};

export const deleteAccountById = (req: Request, res: Response) => {
    accounts = accounts.filter(a => a.id !== req.params.id);
    res.json({ message: 'Account deleted' });
};

export const transferMoney = (req: Request, res: Response) => {
    const { fromIban, toIban, amount } = req.body;
    const amt = Number(amount);

    if (!fromIban || !toIban || isNaN(amt) || amt <= 0)
        return res.status(400).json({ error: 'Invalid data' });

    const from = accounts.find(a => a.iban === fromIban);
    const to = accounts.find(a => a.iban === toIban);

    if (!from || !to)
        return res.status(404).json({ error: 'Account not found' });

    if (from.balance < amt)
        return res.status(400).json({ error: 'Insufficient funds' });

    from.balance = round2(from.balance - amt);
    to.balance = round2(to.balance + amt);

    res.json({
        message: 'Transfer successful',
        from,
        to
    });
};