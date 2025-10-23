import { Personel } from "./Personel.js";
import readlineSync from "readline-sync";

interface LoginData {
  email: string;
  password: string;
}

export class AuthManager {
  private credentials: LoginData[] = [];  // Uložené prihlasovacie údaje

  // Pridanie hesla k existujúcemu zamestnancovi
  public registerPassword(personelList: Personel[]): void {
    console.log("=== PRIDELENIE HESLA ZAMESTNANCOVI ===");

    const email = readlineSync.question("Zadaj email zamestnanca: ");

    const personel = personelList.find(p => p.getEmail() === email);
    if (!personel) {
      console.log("Tento zamestnanec neexistuje.");
      return;
    }

    if (this.credentials.find(c => c.email === email)) {
      console.log(" Tento zamestnanec už má vytvorené heslo.");
      return;
    }

    const password = readlineSync.question("Zadaj nove heslo: ", { hideEchoBack: true }); //hideechoBack skryje zadávané heslo
    this.credentials.push({ email, password });

    console.log(` Heslo pre ${personel.getName()} bolo úspešne pridané.`);
  }

  // Prihlásenie zamestnanca
  public login(personelList: Personel[]): void {
    console.log("=== PRIHLÁSENIE ZAMESTNANCA ===");

    const email = readlineSync.question("Email: ");
    const password = readlineSync.question("Heslo: ", { hideEchoBack: true });

    const cred = this.credentials.find(c => c.email === email && c.password === password); // Nájde zhodu emailu a hesla
    const personel = personelList.find(p => p.getEmail() === email); // Nájde zamestnanca podľa emailu

    if (cred && personel) {
      console.log(`Vitaj späť, ${personel.getName()} (${personel.getPosition()})`);
    } else {
      console.log("Nesprávny email alebo heslo.");
    }
  }

  // Len pre kontrolu – ukáže všetky účty
  public debugShowAll(): void {
    console.log("=== Uložené prihlasovacie údaje ===");
    console.log(this.credentials);
  }
}
