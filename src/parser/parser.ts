import type { Song, Chord } from '../types/music';

export function parseTextToSong(text: string): Song {
  const tokens = text.split(/\s+/); // Divide por uno o más espacios
  const chords: Chord[] = [];

  const degreeToSemitone: Record<string, number> = {
    '1': 0, '2': 2, '3': 4, '4': 5, '5': 7, '6': 9, '7': 11
  };

  tokens.forEach(token => {
    // Regex para capturar: [número] seguido de letras (calidad)
    // Ejemplo: [1]m7 -> grupo 1: "1", grupo 2: "m7"
    const match = token.match(/\[(\d+)\](.*)/);

    if (match) {
      const degree = match[1];
      const quality = match[2] || 'maj'; // Si no hay nada, es mayor

      // Definimos el voicing básico según la calidad
      let voicing = [0, 4, 7]; // Mayor por defecto
      if (quality === 'm' || quality === 'min') {
        voicing = [0, 3, 7]; // Menor (tercera menor a 3 semitonos)
      } else if (quality === '7') {
        voicing = [0, 4, 7, 10]; // Dominante
      }

      chords.push({
        rootInterval: degreeToSemitone[degree] ?? 0,
        label: token,
        quality: quality,
        voicing: voicing
      });
    }
  });

  return { title: "Mi canción dinámica", key: "C", chords: chords };
}