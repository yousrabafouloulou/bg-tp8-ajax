var persons = [];
var lignes = 0;
var total_points = 0;
var httpRequest;

// Appel de init()
init();

function init() {
    getPersons();
}

function actualiser() {
    // getPersons va récupérer les données du Serveur
    getPersons();
}

function getPersons() {
    // Requête AJAX get Persons
    httpRequest = new XMLHttpRequest();
    httpRequest.open('GET', '/api/persons');
    httpRequest.onreadystatechange = doAfficherPersons;
    httpRequest.send();
}

function doAfficherPersons() {
    // Récupérer l'élément tableau
    const table = document.getElementsByTagName("table")[0];
    // Récupérer les lignes (sans l'entête)
    var rows = table.getElementsByClassName("row");
    while (rows.length > 0) {
        rows[0].remove(); // Supprimer les lignes
    }

    // réinitialiser les compteurs
    lignes = 0;
    total_points = 0;

    // Etape 1: Je vérifie que ma requête est satisfaite entièrement
    if (httpRequest.readyState === XMLHttpRequest.DONE) {
        // Etape 2: Traiter la réponse
        if (httpRequest.status === 200) {
            // Etape 3: Extraire le contenu de la réponse (JSON)
            var reponse = httpRequest.responseText;
            // Etape 4: Parser JSON en Tableau JS
            persons = JSON.parse(reponse);
            // Etape 5: Parcourir le tableau et mettre à jour le DOM
            for (var person of persons) {
                doInsert(person.id, person.nom, person.prenom, person.points);
            }
        } else {
            // Données non reçues
            alert('Petit soucis');
        }
    }
}

function doInsert(id, nom, prenom, points) {
    lignes++;
    // num = lignes;
    total_points = total_points + points;
    doInsertRowTable(id, nom, prenom, points);
    update_summary();
}

function doInsertRowTable(num, nom, prenom, points) {
    const table = document.getElementsByTagName("table")[0];
    var row = document.createElement("tr");
    row.setAttribute("class", "row");

    var col1 = document.createElement("td");
    col1.setAttribute("class", "center");
    col1.innerText = num;

    var col2 = document.createElement("td");
    col2.innerText = nom;

    var col3 = document.createElement("td");
    col3.innerText = prenom;

    var col4 = document.createElement("td");
    col4.setAttribute("class", "center");
    col4.innerText = points;

    var col5 = document.createElement("td");
    col5.setAttribute("class", "center");
    var chk = document.createElement("input");
    chk.setAttribute("type", "checkbox");
    col5.appendChild(chk);

    row.appendChild(col1);
    row.appendChild(col2);
    row.appendChild(col3);
    row.appendChild(col4);
    row.appendChild(col5);

    table.appendChild(row);
}

function update_summary() {
    document.getElementById("nb_lignes").innerText = lignes + " ligne(s)";
    document.getElementById("total_points").innerText = "Total point(s)= " + total_points;
}

function doNewData() {
    var elt_nom = document.getElementById("form_nom");
    var elt_prenom = document.getElementById("form_prenom");
    var elt_points = document.getElementById("form_points");

    var nom = elt_nom.value;
    var prenom = elt_prenom.value;
    var points = parseInt(elt_points.value);

    if (nom == "" || prenom == "" || Number.isNaN(points)) {
        alert("Formulaire incomplet !");
    } else {
        httpRequest = new XMLHttpRequest();
        httpRequest.open("POST", "api/persons");
        httpRequest.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

        httpRequest.onreadystatechange = function () {
            if (httpRequest.readyState === 4 && httpRequest.status === 201) {
                var resp = JSON.parse(httpRequest.response);
                var id = resp[0]["id"];
                doInsert(id, nom, prenom, points);
                persons.push({id, nom, prenom, points});
            }
        };

        var data = "valNom=" + nom + "&valPrenom=" + prenom + "&valPoints=" + points;
        httpRequest.send(data);

        elt_nom.value = "";
        elt_prenom.value = "";
        elt_points.value = "";
    }
}
