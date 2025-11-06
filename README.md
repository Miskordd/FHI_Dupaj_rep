
# 🏦 Simple Internet Banking API (Express + TypeScript)

Jednoduché REST API pre simuláciu internetového bankovníctva.

## 🚀 Spustenie
```bash
npm install
npm start
```

Server beží na `http://localhost:3000`

## 📚 Endpoints
### 👤 Users
- `GET /users` – všetci používatelia  
- `POST /users` – vytvorenie používateľa `{ name, email }`  
- `GET /users/:id` – detail používateľa  
- `PUT /users/:id` – úprava používateľa  
- `DELETE /users/:id` – zmazanie používateľa  

### 💳 Accounts
- `GET /accounts` – všetky účty  
- `POST /accounts` – vytvorenie účtu `{ userId, initialBalance }`  
- `GET /accounts/:id` – detail účtu  
- `PUT /accounts/:id` – úprava účtu  
- `DELETE /accounts/:id` – zmazanie účtu  

### 🔁 Transfer
- `POST /transfer` – prevod `{ fromId, toId, amount }`
