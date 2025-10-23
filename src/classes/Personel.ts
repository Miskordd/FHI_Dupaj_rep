import { User } from "./User";

export class Personel extends User {
  private position: string;
  private salary: number;

  constructor(
    id: number,
    name: string,
    email: string,
    position: string,
    salary: number
  ) {
    // 🔽 zavoláme konštruktor rodiča (User)
    super(id, name, email, "N/A"); // Personel nepotrebuje RC, môžeš dať placeholder
    this.position = position;
    this.salary = salary;
  }

  // Gettery
  public getPosition(): string {
    return this.position;
  }

  public getSalary(): number {
    return this.salary;
  }

  // Settery
  public setPosition(position: string): void {
    this.position = position;
  }

  public setSalary(salary: number): void {
    this.salary = salary;
  }

  // Polymorfizmus: prepíšeme printInfo() z User
  public override printInfo(): void {
    console.log(`
====================================
👔 ZAMESTNANEC #${this.getId()}
------------------------------------
Meno: ${this.getName()}
Email: ${this.getEmail()}
Pozícia: ${this.position}
Plat: ${this.salary} €
====================================
`);
  }
}
