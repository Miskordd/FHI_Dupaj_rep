
import {User} from './User';
import readlineSync from "readline-sync";

export class Menu {
    
  showMenu(): void {
    let running = true;

    while (running) {
      console.clear();
      console.log("================================");
      console.log("        🏦 BANKOVÉ MENU         ");
      console.log("================================");
      console.log("1. New client registration");
      console.log("2. client login");
      console.log("3. Show Users");
      console.log("4. Personel login");
      console.log("0. Terminate program");
      console.log("--------------------------------");

      const choice = readlineSync.question("Select option: ");

      switch (choice) {
        case "1":
          console.log("Showing Registration");
          const userName = readlineSync.question("Enter your name: ");
          const userEmail = readlineSync.question("Enter your email: ");
          const osoba = new User(1,userName, userEmail);
          console.log(`new user: \nID:${osoba.getId()} \nname:${osoba.getName()} \nemail: ${osoba.getEmail()}`);
          break;
        case "2":
          console.log("Showing Login");
          break;
        case "3":
          
            // Temporary user to access user instances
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
