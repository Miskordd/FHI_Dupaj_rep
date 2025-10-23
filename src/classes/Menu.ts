
import { User } from './User';
import { Personel } from './Personel';
import { AuthManager } from "./AuthManager";
import readlineSync from "readline-sync";

export class Menu {

    showMenu(): void {
        let running = true;
        const auth = new AuthManager();
        const personelList: Personel[] = [];
        while (running) {
            console.clear();
            console.log("================================");
            console.log("           BANKOVÉ MENU         ");
            console.log("================================");
            console.log("1. New client registration");
            console.log("2. client login");
            console.log("3. Show Users");
            console.log("4. Personel login");
            console.log("5. Personel registration");
            console.log("0. Terminate program");
            console.log("--------------------------------");

            const choice = readlineSync.question("Select option: ");

            switch (choice) {
                case "1":
                    console.log("Showing Registration");
                    const userName = readlineSync.question("Enter your name: ");
                    const userEmail = readlineSync.question("Enter your email: ");
                    const userRC = readlineSync.question("Enter your RC: ");
                    const osoba = new User(1, userName, userEmail, userRC);
                    console.log("===============================");
                    console.log(`new user: \nID:${osoba.getId()} \nname:${osoba.getName()} \nemail: ${osoba.getEmail()} \nRC: ${osoba.getRC()}`);
                    console.log("===============================");
                    break;
                case "2":
                    console.log("Showing Login");
                    break;
                case "3":

                    // Temporary user to access user instances
                    break;
                case "4":
                    auth.login(personelList);
                    // Temporary user to access user instances
                    break;
                case "5":
                    console.log("||| NEW PERSONEL REGISTRATION |||");

                    const employeeName = readlineSync.question("Enter name: ");
                    const employeeEmail = readlineSync.question("Enter email: ");
                    const employeePosition = readlineSync.question("Enter position: ");
                    const employeeSalary = Number(readlineSync.question("Enter salary : "));

                    const personel = new Personel(
                        personelList.length + 1,
                        employeeName,
                        employeeEmail,
                        employeePosition,
                        employeeSalary
                    );

                    personelList.push(personel);
                    console.log("====================================");
                    personel.printInfo();
                    console.log("====================================");

                    // Hneď po registrácii vytvor heslo
                    auth.registerPassword(personelList);
                    break;

                case "0":
                    console.log("Program terminated.");
                    running = false;
                    break;
                default:
                    console.log("Invalid option, please try again.");
            }

            if (running) {
                readlineSync.question("\nPress Enter to continue...");
            }
        }
    }
}
