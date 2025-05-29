# Sensoridata-sovellus

## 📌 Projektikuvaus

Tämä Node.js-sovellus vastaanottaa sensoridataa MQTT:n kautta ja tallentaa sen MongoDB Atlas -pilvitietokantaan. Sovellus toimii Herokussa taustaprosessina (worker-dyno), ja sitä voi ohjata Node-RED dashboardilta MQTT-viesteillä.

---

## 🔧 Käytetyt teknologiat

- Node.js
- MQTT (Mosquitto broker)
- MongoDB Atlas
- Heroku (julkaisu)
- Node-RED (dashboard ja ohjaus)
- Git + GitHub (versionhallinta, dokumentaatio)
- CI/CD: Heroku + GitHub deploy-integraatio

---

## 🚀 Asennus ja ajo paikallisesti

1. Asenna riippuvuudet:
   ```bash
   npm install
   ```

2. Käynnistä sovellus:
   ```bash
   node mqtt_mongo.js
   ```

3. Muokkaa MongoDB URI `mqtt_mongo.js`-tiedostossa tai käytä ympäristömuuttujaa.

---

## 🛰 MQTT-topicit

- **Sensoridata:** julkaise JSON-viestit topicilla `automaatio/#`, esim:
```json
{
  "Time": "2025-05-29T13:45:00",
  "T": 24.3,
  "H": 48.6,
  "DP": 12.1,
  "CO2": 800,
  "pCount": 12
}
```

- **Ohjaus:** topic `control/enable`
  - Payload: `true` tai `false`
  - Ohjaa datan tallennuksen päälle/pois

---

## 📦 Tiedostot

- `mqtt_mongo.js` – pääsovellus (MQTT + MongoDB)
- `Procfile` – Heroku-dynon määrittely (`worker: node mqtt_mongo.js`)
- `package.json` – riippuvuudet
- `README.md` – dokumentaatio

---

## 🔁 CI/CD

Heroku on yhdistetty GitHub-repoon:
- Käytössä automaattinen deploy (Enable Automatic Deploys)
- Jokainen `git push` GitHubiin päivittää Heroku-sovelluksen

---

## ✅ Palautus

Tehtävät **T4 ja T5** on toteutettu:
- Datan vastaanotto, ohjaus ja tallennus
- Julkaisu Herokuun
- Node-RED dashboard -integraatio
- Dokumentaatio ja ylläpito GitHubissa
