export function aggiungiContatti(oggetto, listaNomi) {
  return {
    ...oggetto,
    contatti: listaNomi,
  };
}

export function stampaContatti({ contatti }) {
  return contatti.join(", ");
}
