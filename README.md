# Oráculo Virtual — versão de desenvolvimento

Execute `python -m pip install -r requirements.txt` e `python server.py`. Abra http://localhost:8000. A biblioteca inicial contém 78 cartas Rider-Waite em textos autorais resumidos, com as 78 ilustrações clássicas de Pamela Colman Smith (1909, domínio público), armazenadas localmente; veja static/cards/CRÉDITOS.txt. O modo Oráculo Negro é apenas leitura autoral de sombra, não reprodução de um baralho comercial; a edição deve ser identificada para elaborar a biblioteca específica. Os cálculos astronômicos usam Swiss Ephemeris em modo Moshier. As associações são simbólicas, não previsões comprovadas.

O servidor tem cadastro por e-mail e senha, hash scrypt, sessão por cookie HttpOnly e armazenamento SQLite por usuário. Antes de publicar, configure HTTPS, SECURE_COOKIE=1, DB_PATH em armazenamento persistente, controle de tentativas de login, recuperação/verificação de e-mail, backups e política de privacidade. O servidor HTTP padrão é para desenvolvimento; use infraestrutura apropriada em produção. Não contém dados de usuários ou chaves privadas. A licença da biblioteca Swiss Ephemeris deve ser observada antes de distribuição pública/comercial.

## Perfil astrológico (v2)
Escolha uma cidade da lista de capitais brasileiras (inclui Goiânia, Anápolis e Aparecida), ou informe coordenadas e fuso na seção avançada. Preencha data/hora local e clique em calcular e salvar. O fuso IANA considera as regras históricas disponíveis no navegador; horários ambíguos exigem deslocamento UTC explícito. O perfil é restaurado após login. A prévia HTML calcula o ascendente tropical aproximadamente, sem efemérides completas; os dados são salvos somente no navegador (não é uma conta privada). No servidor o mapa usa Swiss Ephemeris. A interpretação é simbólica. A roda da prévia não representa posições planetárias reais.

## Publicação separada (Render + PostgreSQL externo)

O pacote contém um Blueprint para um serviço web de teste gratuito, com banco PostgreSQL externo obrigatório (`DATABASE_URL`, configurado somente no painel Render; use conexão TLS). Não cria banco temporário automaticamente. Sem essa variável, o serviço falha ao iniciar em vez de gravar dados num disco efêmero. Para execução local sem a variável, mantém SQLite. O servidor inclui limite de tentativas por e-mail e rota de saúde. As sete referências e os arquivos de interface foram preservados. Nenhum recurso dos outros projetos é necessário.

1. Crie o repositório exclusivo `oraculo-virtual` no GitHub, de preferência privado. Envie os arquivos desta pasta na raiz.
2. Provisione um PostgreSQL persistente exclusivo; confirme os limites e custos do provedor antes de criar. Não use Render Postgres gratuito para armazenamento definitivo (expiração). Não compartilhe a URL do banco no chat ou GitHub.
3. No Render, crie um Blueprint apontado ao novo repositório. Preencha DATABASE_URL e confira se o plano selecionado é gratuito antes de aplicar. O HTTPS é fornecido pela hospedagem.
4. Após o deploy, teste cadastro, login, isolamento entre contas, logout, recuperação de dados após redeploy e cálculo astrológico. O PostgreSQL e o deploy remoto ainda não foram testados nesta versão. Antes de abrir cadastro ao público, revise segurança (servidor de produção, limitação por IP, verificação/recuperação de e-mail, exclusão de conta, backups, política de privacidade, licença Swiss Ephemeris). Não use a prévia para dados sensíveis.

## Lenormand da Primavera
Coleção independente de 36 símbolos tradicionais, ilustrações florais originais geradas para o projeto (não são reproduções do baralho comercial Primavera Rosa). Biblioteca, combinação de pares, tiragens de 1/3/5/9/36 cartas (Mesa Real 4 × 9), interpretações temáticas e histórico integrado. As interpretações são autorais e simbólicas. Referência de ordem e símbolos: https://petitlenormand.com/eng/cartomancy/.
