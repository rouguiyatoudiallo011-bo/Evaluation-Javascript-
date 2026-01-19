const cities = [
  { name: "Paris", lat: 48.85, lon: 2.35 },
  { name: "Lyon", lat: 45.75, lon: 4.85 },
  { name: "Marseille", lat: 43.30, lon: 5.37 },
  { name: "Bordeaux", lat: 44.84, lon: -0.57 },
  { name: "Lille", lat: 50.63, lon: 3.06 }
];

const searchInput = document.getElementById("search");
const cityList = document.getElementById("cityList");
const weatherDiv = document.getElementById("weather");

// TODO : écouter la saisie utilisateur (event input)


// je fais un écouteur d'événement sur la partie saisi de recherche
 searchInput.addEventListener("input", function () {
// je vide la liste
     cityList.innerHTML = "";
     // On crée une variable  qui va recupéré  la valeur saisie par l'utilisateur dans le champs de saisie
     let value = searchInput.value;
// on fait  une condition : s'il n'y a pas de valeur saisie il retourne le résultat
     if (value === "") {
         return;
     }
// je fais une boucle for qui va parcourir le tableaux cities
     for (let i = 0; i < cities.length; i++) {
// Verification de la condition avant d'afficher chaque i du tableaux dans la partie qui contiendra la liste
         if (cities[i].name.includes(value)) {
// Création d'un élément li pour pouvoir afficher chaque i du tableau sur la page Web
             let li = document.createElement("li");

             li.textContent = cities[i].name;

             cityList.appendChild(li);
         }
}
         let lis = document.querySelectorAll("li");



         for (let j = 0; j < lis.length; j++) {



             lis[j].addEventListener("click", function ()


             // on fait une boucle for qui va suprimer la classe active
             {    for (let r = 0; r < lis.length; r++) {
                 lis[r].classList.remove("active");
             }
                 lis[j].classList.add("active");

                 // on recupére les coordonnées de chaque ville
                 const lat = cities[j].lat;
                 const lon = cities[j].lon;

                 // on fait la requette AJAX

                   let requette = new XMLHttpRequest();
                   // on paramétre la requette AJAX
                 requette.open(
                     "GET",
                     `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
                 );

// la requtte traite la demande
                 requette.onload = function () {

                     if (requette.status === 200) {
// On Convertis la reponse de L'API en Objet javascript
                         let reponse = JSON.parse(requette.responseText);
                         divmeteo =document.getElementById("weather")
// On vide la div qui va contenir les informations de la méteo
                         divmeteo.innerHTML = "";

// On crée des variables qui vont récupérer la température et le nom de chaque ville pour pouvoir l'afficher sur la page web aprés chaque click
                         let temperature = document.createElement("p");
                         let nameVille = document.createElement("p");

                         temperature.textContent =
                             "température: " + reponse.current_weather.temperature + "°C";
                         nameVille.textContent = lis[j].textContent;

                         divmeteo .appendChild(nameVille);
                         divmeteo .appendChild(temperature);

                     }
                     // On met un code a executé si la demande à L'API n'a pas  fonctionnée
                     else {
                         divmeteo .textContent = "Erreur";
                     }
                 };

                 requette.send();
             });
         }
 });


// TODO : filtrer les villes selon la saisie
// TODO : afficher la liste des villes correspondantes
// TODO : gérer le clic sur une ville
// TODO : requête AJAX vers Open-Meteo
// TODO : affichage météo dans le DOM
// TODO : gestion de la classe CSS active