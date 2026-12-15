const form = document.getElementById("form-citta")
const input = document.getElementById("citta")
const risultato = document.getElementById("risultato")

form.addEventListener("submit", async (evento) => {
  evento.preventDefault()
  const nome = input.value.trim()

  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(nome)}&count=1&language=it`
  const risposta = await fetch(url)
  const dati = await risposta.json()
  console.log("Città cercata: " + nome + "." + "\n" + "Sei proprio un Baka! (>.<), non puoi cliccarmi cosi!!! Ecco i tuoi dati (O.O):")
  const citta = dati.results[0]
  risultato.textContent = `${citta.name}: LAT ${citta.latitude}, LONG ${citta.longitude}`
  console.log("Coordinate trovate: \n" + `${citta.name}: LAT ${citta.latitude}, LONG ${citta.longitude}`)

})
