// charger la liste des personnes au démarrage de la page
window.onload = function () {
    chargerPersonnes();
};

// appel AJAX GET /persons pour afficher le tableau
function chargerPersonnes() {
    fetch('/persons')
        .then(response => response.json())
        .then(data => {
            let tbody = document.getElementById('table_body');
            tbody.innerHTML = '';
            let total = 0;

            for (let i = 0; i < data.length; i++) {
                let p = data[i];
                total += Number(p.points);

                tbody.innerHTML += `
                    <tr>
                        <td class="center">${p.id}</td>
                        <td>${p.nom}</td>
                        <td>${p.prenom}</td>
                        <td class="center">${p.points}</td>
                        <td class="center">
                            <button onclick="supprimerPersonne(${p.id})" class="btn btn-delete">Supprimer</button>
                        </td>
                    </tr>
                `;
            }

            document.getElementById('nb_lignes').innerText = data.length + ' ligne(s)';
            document.getElementById('total_points').innerText = 'Total point(s)= ' + total;
        });
}

// appel AJAX POST /persons pour ajouter une personne
function ajouterPersonne() {
    let nom = document.getElementById('person_nom').value;
    let prenom = document.getElementById('person_prenom').value;
    let points = document.getElementById('person_points').value;

    fetch('/persons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nom: nom, prenom: prenom, points: points })
    })
    .then(response => response.json())
    .then(() => {
        chargerPersonnes();
    });
}

// appel AJAX PUT /persons/<id> pour modifier une personne
function modifierPersonne() {
    let id = document.getElementById('person_id').value;
    let nom = document.getElementById('person_nom').value;
    let prenom = document.getElementById('person_prenom').value;
    let points = document.getElementById('person_points').value;

    fetch('/persons/' + id, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nom: nom, prenom: prenom, points: points })
    })
    .then(response => response.json())
    .then(() => {
        chargerPersonnes();
    });
}

// appel AJAX DELETE /persons/<id> pour supprimer une personne
function supprimerPersonne(id) {
    fetch('/persons/' + id, {
        method: 'DELETE'
    })
    .then(response => response.json())
    .then(() => {
        chargerPersonnes();
    });
}

// afficher les données JSON dans la page et dans la console
function afficherJson() {
    fetch('/persons')
        .then(response => response.json())
        .then(data => {
            console.log(data);
            let pre = document.getElementById('json_output');
            pre.style.display = 'block';
            pre.innerText = JSON.stringify(data, null, 4);
        });
}
