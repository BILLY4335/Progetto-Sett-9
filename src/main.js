const form = document.getElementById("form-citta")
const input = document.getElementById("citta")
const risultato = document.getElementById("risultato")

async function cercaCitta(nome) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(nome)}&count=1&language=it`
  const risposta = await fetch(url)
  const dati = await risposta.json()
  const citta = dati.results[0]
  return { nome: citta.name, lat: citta.latitude, long: citta.longitude }
}


async function cercaTemperatura(lat, long) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current_weather=true`
  const risposta = await fetch(url)
  const dati = await risposta.json()
  return dati.current_weather.temperature
}

form.addEventListener("submit", async (evento) => {
  evento.preventDefault()

  const citta = await cercaCitta(input.value.trim())
  console.log("Coordinate trovate: \n" + `${citta.nome}: LAT ${citta.lat}, LONG ${citta.long}`)
  const temp = await cercaTemperatura(citta.lat, citta.long)
  console.log("Temperatura: \n" + temp)
  risultato.textContent = `a ${citta.nome}: LAT ${citta.lat}, LONG ${citta.long}, ci sono: ${temp}°`

})


