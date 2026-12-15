import fs from "node:fs";
//okej to robimy tak na poczatku robimy zeby wpisywalo to do tego pliku pozniej sie pobawie jak zrevertowac zmiany
//C:\Windows\System32\drivers\etc\hosts
const adres = process.argv[2];
const blokeadresu = `127.0.0.1 ${adres} \n`;
const sciezka = (`C:\\Windows\\System32\\drivers\\etc\\hosts`);
fs.appendFileSync(sciezka, `${blokeadresu}\n` );
console.log(`Zablokowano ${adres}`);

