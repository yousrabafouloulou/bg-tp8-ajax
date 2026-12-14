import json
from flask import Flask, render_template

app = Flask(__name__)

# liste de dictionnaires persons
persons = [
    {"id": 1, "nom": "BAFOULOULOU", "prenom": "YOUSRA", "points": 15},
    {"id": 2, "nom": "KAB", "prenom": "LINA", "points": 9},
    {"id": 3, "nom": "BELGUIDOUM", "prenom": "MELISSA", "points": 13}
]

# route principale
@app.route('/')
def index():
    return render_template('index.html')

# route qui retourne les données en JSON
@app.route('/getData')
def doGetData():
    # transformer le tableau de dictionnaires en JSON
    persons_JSON = json.dumps(persons)
    return persons_JSON

if __name__ == '__main__':
    app.run(debug=True, port=5000)
