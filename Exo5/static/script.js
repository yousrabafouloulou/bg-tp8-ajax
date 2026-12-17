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
    var col2 = document.createElement("td");
    var col3 = document.createElement("td");
    var col4 = document.createElement("td");
    var col5 = document.createElement("td");
    var col6 = document.createElement("td");

    col1.innerText = num;
    col2.innerText = nom;
    col3.innerText = prenom;
    col4.innerText = points;

    var chk = document.createElement("input");
    chk.setAttribute("type", "checkbox");
    col5.appendChild(chk);

    // Créer le bouton Edit
    var btnEdit = document.createElement("button");
    btnEdit.innerText = "Edit";
    btnEdit.onclick = function () {
        editRow(btnEdit);
    };
    col6.appendChild(btnEdit);

    col1.setAttribute("class", "col_number");
    col2.setAttribute("class", "col_text");
    col3.setAttribute("class", "col_text");
    col4.setAttribute("class", "col_number");
    col5.setAttribute("class", "col_chkbox");
    col6.setAttribute("class", "col_edit");

    row.appendChild(col1);
    row.appendChild(col2);
    row.appendChild(col3);
    row.appendChild(col4);
    row.appendChild(col5);
    row.appendChild(col6);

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

function consoleTableau() {
    console.log(persons);
}

function deleteRow() {
    if (confirm('Voulez-vous vraiment supprimer les lignes ?')) {
        var table = document.getElementsByTagName("table")[0];
        var rows = table.getElementsByClassName("row");
        let i = 0;
        while (i < rows.length) {
            if (rows[i].lastChild.previousSibling.firstChild.checked) {
                total_points = total_points - parseInt(rows[i].childNodes[3].innerText);

                // Récupérer la valeur de la première colonne (id)
                var id = parseInt(rows[i].firstChild.innerText);
                deletePerson(id);

                rows[i].remove();
                persons.splice(i, 1);
                i--;
                lignes--;
            }
            i++;
        }
        alert("Ligne(s) supprimée(s) avec succès !");
        update_summary();
    }
}

function deletePerson(id) {
    // Requête AJAX delete Person
    httpRequest = new XMLHttpRequest();
    httpRequest.open('DELETE', '/api/persons/' + id);
    httpRequest.send();
}

function editRow(btnEdit) {
    // Afficher le formulaire d'édition
    document.getElementById("form_edit_container").hidden = false;
    // Masquer le formulaire d'ajout
    document.getElementById("form_container").hidden = true;

    // Récupérer la ligne tr
    var tr = btnEdit.parentNode.parentNode;

    // Récupérer les valeurs des colonnes
    var td_id = tr.childNodes[0];
    var td_nom = tr.childNodes[1];
    var td_prenom = tr.childNodes[2];
    var td_points = tr.childNodes[3];

    // Récupérer les champs du formulaire d'édition
    var elt_id = document.getElementById("form_edit_id");
    var elt_nom = document.getElementById("form_edit_nom");
    var elt_prenom = document.getElementById("form_edit_prenom");
    var elt_points = document.getElementById("form_edit_points");

    // Remplir le formulaire d'édition
    elt_id.value = td_id.innerText;
    elt_nom.value = td_nom.innerText;
    elt_prenom.value = td_prenom.innerText;
    elt_points.value = td_points.innerText;
}

function annulerEdit() {
    document.getElementById("form_edit_container").hidden = true;
    document.getElementById("form_container").hidden = false;
}

function doEditData() {
    var elt_id = document.getElementById("form_edit_id");
    var elt_nom = document.getElementById("form_edit_nom");
    var elt_prenom = document.getElementById("form_edit_prenom");
    var elt_points = document.getElementById("form_edit_points");

    var id = elt_id.value;
    var nom = elt_nom.value;
    var prenom = elt_prenom.value;
    var points = parseInt(elt_points.value);

    if (nom == "" || prenom == "" || Number.isNaN(points)) {
        alert("Formulaire incomplet !");
    } else {
        httpRequest = new XMLHttpRequest();
        httpRequest.open("PUT", "api/persons/" + id);
        httpRequest.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

        httpRequest.onreadystatechange = actualiser;

        var data = "valNom=" + nom + "&valPrenom=" + prenom + "&valPoints=" + points;
        httpRequest.send(data);

        elt_nom.value = "";
        elt_prenom.value = "";
        elt_points.value = "";

        document.getElementById("form_edit_container").hidden = true;
        document.getElementById("form_container").hidden = false;
    }
}
