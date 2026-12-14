from flask import Flask, render_template

app = Flask(__name__)

# liste de dictionnaires PERSONS
PERSONS = [
    {"no": 1, "nom": "BAFOULOULOU", "prenom": "YOUSRA", "points": 15},
    {"no": 2, "nom": "KAB", "prenom": "LINA", "points": 9},
    {"no": 3, "nom": "BELGUIDOUM", "prenom": "MELISSA", "points": 13}
]

# route principale
@app.route('/')
def index():
    return render_template('index.html')

# route pour afficher les données de PERSONS
@app.route('/getData')
def getData():
    return render_template('data.html', persons=PERSONS)

if __name__ == '__main__':
    app.run(debug=True, port=5000)
