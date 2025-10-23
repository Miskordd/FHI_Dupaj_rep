export class User {
    // Private properties
    private id: number;
    private name: string;
    private RC: string;
    private email: string;

    // Constructor
    constructor(id: number, name: string, email: string, RC: string) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.RC = RC;
    }

    public getRC(): string {
        return this.RC;
    }
    public setetRC(rodne_cislo: string): void {
        this.RC = rodne_cislo;
    }
    public getId(): number {
        return this.id;
    }
    public getName(): string {
        return this.name;
    }
    public getEmail(): string {
        return this.email;
    }
    public setName(name: string): void {
        this.name = name;
    }
    public setEmail(email: string): void {
        this.email = email;
    }
    public printInfo(): void {
        console.log(`
        USER #${this.getId()}
        ---------------------
        Meno: ${this.getName()}
        Email: ${this.getEmail()}
        RC: ${this.getRC()}
`);
    }




}