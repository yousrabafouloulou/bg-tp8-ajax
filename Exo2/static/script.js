let httpRequest;
let table;

// fonction qui envoie la requête AJAX au serveur
function getData() {
    // Etape 1: instancier XMLHttpRequest
    httpRequest = new XMLHttpRequest();

    // Etape 2: paramétrer la requête HTTP (GET /getData)
    httpRequest.open("GET", "/getData", true);

    // Etape 3: préciser la fonction à exécuter quand la réponse arrive
    httpRequest.onreadystatechange = doAfficherData;

    // Etape 4: envoyer la requête
    httpRequest.send();
}

// fonction exécutée quand la réponse du serveur arrive
function doAfficherData() {
    if (httpRequest.readyState === XMLHttpRequest.DONE) {
        if (httpRequest.status === 200) {
            // extraire le contenu JSON de la réponse
            let reponse = httpRequest.responseText;

            // parser le JSON en tableau JS
            let persons = JSON.parse(reponse);

            // créer le tableau HTML
            table = createTable();

            // parcourir persons et insérer chaque ligne
            for (let person of persons) {
                insertRow(person, table);
            }
            document.body.append(table);
        } else {
            alert('Petit soucis');
        }
    }
}

// créer l'élément TABLE avec ses entêtes
function createTable() {
    // si le tableau existe déjà, le supprimer
    if (typeof table !== 'undefined') {
        table.remove();
    }

    table = document.createElement("table");
    table.setAttribute("border", 1);

    let row = document.createElement("tr");

    let th_id = document.createElement("th");
    let th_nom = document.createElement("th");
    let th_prenom = document.createElement("th");
    let th_points = document.createElement("th");

    th_id.innerText = "Id";
    th_nom.innerText = "Nom";
    th_prenom.innerText = "Prénom";
    th_points.innerText = "Points";

    row.append(th_id);
    row.append(th_nom);
    row.append(th_prenom);
    row.append(th_points);
    table.append(row);

    return table;
}

// insérer une ligne dans le tableau
function insertRow(person, table) {
    let row = document.createElement("tr");

    let td_id = document.createElement("td");
    let td_nom = document.createElement("td");
    let td_prenom = document.createElement("td");
    let td_points = document.createElement("td");

    td_id.innerText = person["id"];
    td_nom.innerText = person["nom"];
    td_prenom.innerText = person["prenom"];
    td_points.innerText = person["points"];

    row.append(td_id);
    row.append(td_nom);
    row.append(td_prenom);
    row.append(td_points);

    table.append(row);
}
