import html
import json
import os
import secrets
import hmac
import time

ORIGIN = "https://oraculo-virtual.onrender.com"


def initialize(db):
    db.execute("CREATE TABLE IF NOT EXISTS google_accounts (subject TEXT PRIMARY KEY, user_id BIGINT UNIQUE NOT NULL REFERENCES users(id))")


def decorate(page):
    client_id = os.environ.get("GOOGLE_CLIENT_ID")
    if not client_id:
        return page
    button = '<div id="google-access"></div>'
    script = """<script>
    window.startGoogle = function () {
      google.accounts.id.initialize({client_id: document.getElementById('google-client').dataset.client, callback: async ({credential}) => {
        const error = document.querySelector('#authError');
        try {
          const existingPassword = document.querySelector('#authForm [name=password]').value;
          const response = await fetch('/api/google', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({credential,password:existingPassword})});
          const result = await response.json();
          if (!response.ok) { error.textContent=result.error; return; }
          location.reload();
        } catch { error.textContent='Falha na conexão. Tente novamente.'; }
      }});
      google.accounts.id.renderButton(document.getElementById('google-access'), {theme:'outline',size:'large',text:'continue_with'});
    };
    </script>"""
    loader = '<script id="google-client" data-client="'+html.escape(client_id,quote=True)+'" src="https://accounts.google.com/gsi/client" onload="startGoogle()" defer></script>'
    return page.replace('<label id="nameLabel"', button+'<label id="nameLabel"').replace('</body>',script+loader+'</body>')


def login(app, db, data, hashpw, digest, limit):
    client = os.getenv("GOOGLE_CLIENT_ID")
    if not client:
        return app.out(503, {"error":"Login Google aguarda configuração."})
    if app.headers.get("Origin") != ORIGIN or app.headers.get_content_type() != "application/json":
        return app.out(403, {"error":"Origem inválida."})
    from google.oauth2 import id_token
    from google.auth.transport.requests import Request
    from google.auth.exceptions import GoogleAuthError
    try:
        claims = id_token.verify_oauth2_token(str(data.get("credential","")), Request(), client)
    except (ValueError, GoogleAuthError):
        return app.out(401, {"error":"O Google não confirmou o acesso. Tente novamente."})
    subject = claims.get("sub")
    email = str(claims.get("email","")).lower()
    if not subject or not email or claims.get("email_verified") is not True:
        return app.out(403, {"error":"Use uma conta com e-mail verificado pelo Google."})
    user = db.execute("SELECT users.* FROM users JOIN google_accounts g ON g.user_id=users.id WHERE g.subject=?", (subject,)).fetchone()
    if not user:
        user = db.execute("SELECT * FROM users WHERE email=?", (email,)).fetchone()
        if user:
            password = str(data.get("password",""))
            if not password:
                return app.out(409, {"error":"Para vincular sua conta existente, preencha a senha do Oráculo e clique novamente em Continuar com Google."})
            if not limit(db,email) or len(password)>256 or not hmac.compare_digest(hashpw(password,user["salt"]),user["pw"]):
                return app.out(403, {"error":"Confira a senha da conta do Oráculo."})
        else:
            if not (email.endswith("@gmail.com") or claims.get("hd")):
                return app.out(403, {"error":"Para esse endereço, crie sua conta com senha antes de vincular o Google."})
            salt = secrets.token_hex(16)
            user = db.execute("INSERT INTO users(email,name,salt,pw) VALUES(?,?,?,?) ON CONFLICT(email) DO NOTHING RETURNING id", (email,str(claims.get("name") or email)[:80],salt,hashpw(secrets.token_urlsafe(48),salt))).fetchone()
            if not user:
                return app.out(409, {"error":"Tente o acesso novamente."})
        linked = db.execute("INSERT INTO google_accounts VALUES(?,?) ON CONFLICT DO NOTHING RETURNING user_id",(subject,user["id"])).fetchone()
        if not linked:
            db.rollback()
            return app.out(409, {"error":"Confira a conta Google selecionada e tente novamente."})
        if email.endswith("@gmail.com") or claims.get("hd"):
            db.execute("INSERT INTO verified_emails VALUES(?) ON CONFLICT DO NOTHING",(user["id"],))
    token = secrets.token_urlsafe(32)
    db.execute("INSERT INTO sessions VALUES(?,?,?)",(digest(token),user["id"],int(time.time())+604800))
    db.commit()
    return app.out(200, {"ok":True}, cookie=app.cookie(token,604800))
