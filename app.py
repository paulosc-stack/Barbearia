import os
from flask import Flask, render_template, request, redirect, url_for, session

app = Flask(__name__)
app.secret_key = 'barberaupp123'  # Necessário para usar sessions

@app.route('/login', methods=['GET', 'POST'])
def login():

    if request.method == 'POST':
        usuario = request.form.get("usuario")
        senha = request.form.get("senha")

        if usuario == "admin" and senha == "1234":
            session["logado"] = True
            return redirect('/admin')

    return render_template("login.html")

dados = {
    "nome": "BARBERAUPP",
    "frase": "Estilo, precisão e atitude em cada corte",

    "segunda_feira": "13:00 às 20:00",
    "terça_a_sexta": "09:00 às 20:00",
    "sábado": "08:00 às 20:00",
    "domingo": "Fechado",

    "endereco": "Rua General Osório, 2837 - Blumenau",

    "img1": "corte1.jpg",
    "img2": "corte2.jpg",
    "img3": "corte3.jpg"
}

@app.route('/')
def home():
    return render_template("index.html", dados=dados)

@app.route('/admin', methods=['GET', 'POST'])
def admin():

    if not session.get("logado"):
        return redirect("/login")
    
    global dados

    if request.method == 'POST':
        dados["nome"] = request.form.get("nome")
        dados["frase"] = request.form.get("frase")

        dados["segunda_feira"] = request.form.get("segunda_feira")
        dados["terça_a_sexta"] = request.form.get("terça_a_sexta")
        dados["sábado"] = request.form.get("sábado")
        dados["domingo"] = request.form.get("domingo")

        dados["endereco"] = request.form.get("endereco")

        dados["img1"] = request.form.get("img1")
        dados["img2"] = request.form.get("img2")
        dados["img3"] = request.form.get("img3")

    return render_template("admin.html", dados=dados)

if __name__ == '__main__':
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)))