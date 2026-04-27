export interface Chord {
  rootInterval: number; // Semitonos desde la tónica (0=I, 5=IV, 7=V...)
  label: string;        // Lo que el usuario escribió (ej: "[1]")
  quality: string;      // "maj", "min", "7"...
  voicing: number[];    // Notas reales relativas a la raíz [0, 4, 7]
}

export interface Song {
  title: string;
  key: string;          // C, G, Eb...
  chords: Chord[];
}