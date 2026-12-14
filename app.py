from flask import Flask, render_template, request, jsonify
from flaskext.mysql import MySQL

app = Flask(__name__)

# configuration de la base de données MySQL
mysql = MySQL()
app.config['MYSQL_DATABASE_HOST'] = 'localhost'
app.config['MYSQL_DATABASE_PORT'] = 3306
app.config['MYSQL_DATABASE_USER'] = 'root'
app.config['MYSQL_DATABASE_PASSWORD'] = 'pass_root'
app.config['MYSQL_DATABASE_DB'] = 'db_persons'
mysql.init_app(app)

# page d'accueil (SPA)
@app.route('/')
def index():
    return render_template('index.html')

# GET : récupérer toutes les personnes en JSON
@app.route('/persons', methods=['GET'])
def get_persons():
    conn = mysql.connect()
    cursor = conn.cursor()
    cursor.execute("SELECT id, nom, prenom, points FROM person")
    rows = cursor.fetchall()
    cursor.close()

    liste = []
    for row in rows:
        liste.append({"id": row[0], "nom": row[1], "prenom": row[2], "points": row[3]})
    return jsonify(liste)

# POST : ajouter une personne
@app.route('/persons', methods=['POST'])
def add_person():
    data = request.get_json()
    nom = data['nom']
    prenom = data['prenom']
    points = data['points']

    conn = mysql.connect()
    cursor = conn.cursor()

    cursor.execute("SELECT MAX(id) FROM person")
    max_id = cursor.fetchall()[0][0]
    if max_id is None:
        max_id = 0
    new_id = max_id + 1

    cursor.execute("INSERT INTO person VALUES (%s, %s, %s, %s)", (new_id, nom, prenom, points))
    conn.commit()
    cursor.close()

    return jsonify({"id": new_id, "nom": nom, "prenom": prenom, "points": points})

# PUT : modifier une personne
@app.route('/persons/<int:id>', methods=['PUT'])
def update_person(id):
    data = request.get_json()
    nom = data['nom']
    prenom = data['prenom']
    points = data['points']

    conn = mysql.connect()
    cursor = conn.cursor()
    cursor.execute("UPDATE person SET nom=%s, prenom=%s, points=%s WHERE id=%s", (nom, prenom, points, id))
    conn.commit()
    cursor.close()

    return jsonify({"status": "updated"})

# DELETE : supprimer une personne
@app.route('/persons/<int:id>', methods=['DELETE'])
def delete_person(id):
    conn = mysql.connect()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM person WHERE id=%s", (id,))
    conn.commit()
    cursor.close()

    return jsonify({"status": "deleted"})

if __name__ == '__main__':
    app.run(debug=True, port=5000)
