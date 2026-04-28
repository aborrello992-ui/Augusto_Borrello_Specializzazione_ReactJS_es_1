import { student } from "./student.js";
import { aggiungiContatti, stampaContatti } from "./contacts.js";

const studentConContatti = aggiungiContatti(student, [
  "Luca",
  "Giulia",
  "Anna",
]);

const elencoContatti = stampaContatti(studentConContatti);

console.log(studentConContatti);
console.log(elencoContatti);
