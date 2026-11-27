"""Single-use, email-delivered account actions."""
import hashlib
import json
import os
import secrets
import time
from urllib.request import Request, urlopen
from urllib.error import URLError


def ready():
    return bool(os.getenv("RESEND_API_KEY") and os.getenv("ORACULO_FROM_EMAIL"))


def initialize(c):
    c.execute("CREATE TABLE IF NOT EXISTS email_actions (user_id BIGINT NOT NULL REFERENCES users(id), purpose TEXT NOT NULL, digest TEXT NOT NULL UNIQUE, expires BIGINT NOT NULL, PRIMARY KEY(user_id,purpose))")
    c.execute("CREATE TABLE IF NOT EXISTS verified_emails (user_id BIGINT PRIMARY KEY REFERENCES users(id))")


def send(c, user, purpose):
    token = secrets.token_urlsafe(32)
    digest = hashlib.sha256(token.encode()).hexdigest()
    c.execute("INSERT INTO email_actions VALUES (?,?,?,?) ON CONFLICT(user_id,purpose) DO UPDATE SET digest=excluded.digest, expires=excluded.expires", (user["id"], purpose, digest, int(time.time()) + 1800))
    title = "Redefinir senha" if purpose == "reset" else "Confirmar e-mail"
    link = f"https://oraculo-virtual.onrender.com/conta#{purpose}={token}"
    payload = {"from": os.environ["ORACULO_FROM_EMAIL"], "to": [user["email"]], "subject": f"Oráculo Virtual · {title}", "text": f"{title} no Oráculo Virtual\n\n{link}\n\nO link vale por 30 minutos. Se você não solicitou, ignore esta mensagem."}
    req = Request("https://api.resend.com/emails", data=json.dumps(payload).encode(), headers={"Content-Type": "application/json", "Authorization": "Bearer " + os.environ["RESEND_API_KEY"]})
    with urlopen(req, timeout=8) as response:
        if response.status not in (200,201,202):
            raise OSError("mail delivery failed")


def handle(app, c, path, data, hashpw, limit):
    if path == "/api/email-request":
        if not ready():
            return app.out(503, {"error":"Envio de e-mails ainda indisponível."})
        email = str(data.get("email","")).strip().lower()
        purpose = data.get("purpose")
        if purpose not in ("reset","verify") or len(email)>254:
            return app.out(400, {"error":"Dados inválidos."})
        if not limit(c, "email:"+email):
            return app.out(429, {"error":"Aguarde alguns minutos."})
        u = c.execute("SELECT id,email FROM users WHERE email=?", (email,)).fetchone()
        if u:
            try:
                send(c,u,purpose)
            except OSError:
                c.rollback()
                print("Falha na entrega do e-mail de conta",flush=True)
        return app.out(200, {"message":"Se o endereço estiver cadastrado, você receberá um link."})
    purpose = data.get("purpose")
    pw = str(data.get("password",""))
    if purpose not in ("reset","verify") or not 10<=len(pw)<=256:
        return app.out(400, {"error":"Confira os dados. A senha deve ter entre 10 e 256 caracteres."})
    digest = hashlib.sha256(str(data.get("token","")).encode()).hexdigest()
    row = c.execute("DELETE FROM email_actions WHERE digest=? AND purpose=? AND expires>? RETURNING user_id",(digest,purpose,int(time.time()))).fetchone()
    if not row:
        return app.out(400, {"error":"Link inválido, usado ou expirado."})
    uid=row["user_id"]
    if purpose in ("reset", "verify"):
        salt=secrets.token_hex(16)
        c.execute("UPDATE users SET salt=?,pw=? WHERE id=?",(salt,hashpw(pw,salt),uid))
        c.execute("DELETE FROM sessions WHERE user_id=?",(uid,))
    c.execute("INSERT INTO verified_emails VALUES (?) ON CONFLICT(user_id) DO NOTHING",(uid,))
    c.commit()
    return app.out(200, {"message":"Senha atualizada. Entre novamente." if purpose=="reset" else "E-mail confirmado."})
