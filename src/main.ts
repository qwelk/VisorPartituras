import { parseTextToSong } from './parser/parser';

const myMusicText = "[1] [6]min [4] [5]7"; // Do mayor, La menor, Fa mayor, Sol 7
const song = parseTextToSong(myMusicText);

console.log("¡Música procesada!", song);

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <h1>Visor de Partituras</h1>
  <p>Mira la consola del navegador (F12) para ver los datos.</p>
  <pre>${JSON.stringify(song, null, 2)}</pre>
`;