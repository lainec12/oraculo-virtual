const majors = [
['O Louco','♧','Liberdade • começo • espontaneidade','Um novo caminho convida a experimentar sem exigir certeza absoluta.','Impulsividade, imprudência ou medo de começar.','Dê um passo pequeno e consciente.','Viajante, precipício, cão','Ar'],
['O Mago','☿','Iniciativa • habilidade • recursos','Transformar intenção em ação usando recursos disponíveis.','Dispersão, manipulação ou potencial não utilizado.','Escolha uma meta e organize seus instrumentos.','Mesa, quatro naipes, infinito','Mercúrio'],
['A Sacerdotisa','☽','Intuição • silêncio • mistério','Observe o que ainda não está evidente e acolha o conhecimento interior.','Segredos, isolamento ou confusão entre intuição e medo.','Reserve tempo para observar antes de decidir.','Véu, pilares, lua','Lua'],
['A Imperatriz','♀','Criação • cuidado • abundância','Cultivar projetos, vínculos e o prazer de criar.','Dependência, excesso de cuidado ou bloqueio criativo.','Nutra aquilo que deseja desenvolver.','Trigo, natureza, trono','Vênus'],
['O Imperador','♈','Estrutura • autoridade • limites','Organizar responsabilidades e construir estabilidade.','Rigidez, controle ou ausência de limites.','Estabeleça regras claras e flexíveis.','Trono, carneiros, armadura','Áries'],
['O Hierofante','♉','Tradição • aprendizado • valores','Aprender com uma tradição, professor ou comunidade.','Dogmatismo ou conflito com crenças herdadas.','Examine quais valores fazem sentido para você.','Chaves, pilares, discípulos','Touro'],
['Os Enamorados','♊','Escolha • vínculo • valores','Escolhas e relacionamentos pedem coerência com valores pessoais.','Indecisão, desalinhamento ou dependência.','Nomeie o que realmente importa antes de escolher.','Casal, anjo, árvores','Gêmeos'],
['O Carro','♋','Direção • vontade • avanço','Conduzir forças diferentes em direção a um objetivo.','Pressa, perda de direção ou excesso de controle.','Defina o destino antes de acelerar.','Esfinges, carruagem, armadura','Câncer'],
['A Força','♌','Coragem • gentileza • domínio','A firmeza pode coexistir com paciência e compaixão.','Autocrítica, impulsos ou insegurança.','Pratique firmeza sem agressividade.','Leão, infinito, flores','Leão'],
['O Eremita','♍','Reflexão • sabedoria • recolhimento','A pausa favorece discernimento e busca de sentido.','Isolamento ou dificuldade de pedir ajuda.','Crie espaço para pensar e mantenha vínculos.','Lanterna, cajado, montanha','Virgem'],
['A Roda da Fortuna','♃','Ciclos • mudança • adaptação','Reconhecer mudanças e ajustar a própria resposta.','Resistência, instabilidade ou dependência da sorte.','Identifique o que está sob seu controle.','Roda, esfinge, criaturas','Júpiter'],
['A Justiça','♎','Equilíbrio • responsabilidade • verdade','Avaliar fatos, consequências e responsabilidades com clareza.','Parcialidade ou evasão de responsabilidade.','Considere evidências e diferentes perspectivas.','Balança, espada, trono','Libra'],
['O Enforcado','♆','Pausa • perspectiva • entrega','Uma mudança de perspectiva pode abrir possibilidades.','Estagnação ou sacrifício sem propósito.','Reavalie o problema por outro ângulo.','Árvore, halo, suspensão','Água'],
['A Morte','♏','Encerramento • mudança • renovação','Encerrar uma etapa e dar lugar a outra; não prevê morte literal.','Apego ao passado ou medo de transição.','Identifique o que já cumpriu seu papel.','Cavaleiro, rosa, amanhecer','Escorpião'],
['A Temperança','♐','Moderação • integração • equilíbrio','Combinar diferenças e encontrar um ritmo sustentável.','Excesso, impaciência ou falta de equilíbrio.','Faça ajustes graduais.','Anjo, vasos, caminho','Sagitário'],
['O Diabo','♑','Apego • desejo • padrões','Observar hábitos, dependências e relações de poder.','Vergonha, compulsão ou dificuldade de romper padrões.','Reconheça suas escolhas e procure apoio se necessário.','Correntes, figura alada, pedestal','Capricórnio'],
['A Torre','♂','Ruptura • revelação • reconstrução','Questionar estruturas que não se sustentam.','Resistência a mudanças ou instabilidade.','Priorize segurança e reconstrução realista.','Raio, torre, coroa','Marte'],
['A Estrela','✦','Esperança • Cura • Inspiração • Renovação','Renovação da confiança, inspiração e abertura a novas perspectivas depois de um período difícil.','Desânimo, idealização ou perda de confiança no próprio caminho.','Reconecte-se com o que inspira você e transforme esperança em pequenos passos.','A mulher, a água, as estrelas e a natureza representam equilíbrio, fluidez e renovação.','Aquário'],
['A Lua','☾','Imaginação • incerteza • inconsciente','Explorar emoções e ambiguidades sem confundir sensação com fato.','Medo, ilusões ou ansiedade diante do desconhecido.','Verifique informações antes de concluir.','Lua, cão, lobo, crustáceo','Peixes'],
['O Sol','☉','Clareza • alegria • vitalidade','Reconhecer conquistas e agir com transparência.','Excesso de confiança ou dificuldade de desfrutar.','Celebre avanços e mantenha os pés no chão.','Sol, criança, girassóis','Sol'],
['O Julgamento','♇','Reavaliação • chamado • consciência','Revisitar decisões e reconhecer aprendizados.','Culpa, autocrítica ou resistência a rever escolhas.','Avalie o passado sem se aprisionar nele.','Trombeta, anjo, figuras','Fogo'],
['O Mundo','♄','Conclusão • integração • realização','Integrar aprendizados e reconhecer o fim de um ciclo.','Pendências ou dificuldade de concluir.','Finalize o que falta e reconheça o percurso.','Guirlanda, dançarina, quatro figuras','Saturno']
];
const suits=[['Paus','♨','Fogo','ação, criatividade e iniciativa', [['Início criativo','Falta de impulso'],['Planejamento e escolhas','Medo de sair do conhecido'],['Expansão e visão','Expectativas frustradas'],['Celebração e estabilidade','Instabilidade no grupo'],['Competição e divergências','Conflitos improdutivos'],['Reconhecimento','Dependência de aprovação'],['Defesa de posição','Esgotamento'],['Movimento e mensagens','Atrasos ou pressa'],['Persistência e limites','Defensividade'],['Responsabilidades acumuladas','Sobrecarga'],['Curiosidade e entusiasmo','Dispersão'],['Aventura e ação','Impulsividade'],['Confiança e criatividade','Insegurança ou ciúme'],['Liderança e visão','Autoritarismo']]],['Copas','♜','Água','emoções, afetos e vínculos',[['Abertura emocional','Emoções reprimidas'],['Parceria e reciprocidade','Desequilíbrio no vínculo'],['Amizade e celebração','Exclusão ou excessos'],['Contemplação e tédio','Apatia'],['Luto e decepção','Dificuldade de superar perdas'],['Memórias e gentileza','Idealização do passado'],['Possibilidades e fantasia','Confusão nas escolhas'],['Busca de sentido','Medo de partir'],['Satisfação','Complacência'],['Harmonia e pertencimento','Expectativas familiares rígidas'],['Sensibilidade e mensagem','Imaturidade emocional'],['Romance e idealismo','Promessas sem ação'],['Empatia e acolhimento','Absorção das emoções alheias'],['Maturidade emocional','Controle emocional excessivo']]],['Espadas','⚔','Ar','pensamento, comunicação e discernimento',[['Clareza e decisão','Confusão mental'],['Impasse e ponderação','Evitação de escolhas'],['Dor e desilusão','Feridas não elaboradas'],['Descanso e recuperação','Inquietação'],['Conflito e custo da vitória','Hostilidade'],['Transição e distanciamento','Resistência à mudança'],['Estratégia e discrição','Engano ou evasão'],['Restrições percebidas','Autolimitação'],['Preocupação e ruminação','Angústia persistente'],['Fim de uma situação difícil','Apego ao sofrimento'],['Observação e curiosidade','Comunicação precipitada'],['Ação intelectual','Agressividade verbal'],['Discernimento e independência','Frieza'],['Racionalidade e justiça','Rigidez mental']]],['Ouros','✧','Terra','recursos, trabalho e vida material',[['Oportunidade concreta','Planejamento insuficiente'],['Adaptação e equilíbrio','Desorganização'],['Colaboração e habilidade','Falta de alinhamento'],['Conservação e segurança','Apego ou avareza'],['Carência e busca de apoio','Isolamento diante das dificuldades'],['Generosidade e troca','Desequilíbrio na ajuda'],['Paciência e avaliação','Impaciência com resultados'],['Prática e dedicação','Perfeccionismo'],['Autonomia e conforto','Dependência de status'],['Legado e estabilidade','Conflitos sobre recursos'],['Aprendizado prático','Procrastinação'],['Constância e responsabilidade','Estagnação'],['Cuidado e praticidade','Negligência das próprias necessidades'],['Gestão e estabilidade','Materialismo']]]];
const ranks=['Ás','Dois','Três','Quatro','Cinco','Seis','Sete','Oito','Nove','Dez','Pajem','Cavaleiro','Rainha','Rei'];
const cards=majors.map((v,i)=>({id:'m'+i,num:i===0?'0':roman(i),name:v[0],glyph:v[1],keys:v[2],meaning:v[3],shadow:v[4],advice:v[5],symbols:v[6],astro:v[7],group:'major'}));
function roman(n){return ['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI'][n]}
for(const [s,g,e,theme,entries] of suits) entries.forEach((v,i)=>cards.push({id:s+i,num:ranks[i],name:ranks[i]+' de '+s,glyph:g,keys:v[0],meaning:v[0]+'. Na leitura, observe '+theme+' e como isso se manifesta na situação.',shadow:v[1]+'.',advice:'Observe '+v[0].toLowerCase()+' e escolha uma ação concreta que respeite seus limites.',symbols:'Naipe de '+s+'; '+ranks[i]+'. Consulte a imagem tradicional para estudar a cena.',astro:e,group:s}));
const signs=['Áries','Touro','Gêmeos','Câncer','Leão','Virgem','Libra','Escorpião','Sagitário','Capricórnio','Aquário','Peixes']; const glyphs=['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];
const signThemes=['Iniciativa e autonomia','Estabilidade e recursos','Comunicação e curiosidade','Pertencimento e cuidado','Criatividade e expressão','Rotina e discernimento','Relações e equilíbrio','Intensidade e transformação','Exploração e sentido','Estrutura e responsabilidade','Coletividade e inovação','Imaginação e sensibilidade'];
const rulers=['Marte','Vênus','Mercúrio','Lua','Sol','Mercúrio','Vênus','Marte / Plutão','Júpiter','Saturno','Saturno / Urano','Júpiter / Netuno'];

// Leitura ampliada autoral: interpreta a cena, os contrastes e as escolhas da carta.
const expandedMajor=[
'O viajante avança para o desconhecido carregando apenas o essencial. A proximidade do precipício lembra que liberdade não é ausência de consequências: experimente, mas reconheça os riscos e mantenha espaço para aprender.',
'O Mago reúne os quatro naipes sobre a mesa, indicando que sentimentos, ideias, ações e recursos podem cooperar. O gesto de unir céu e terra sugere transformar uma intenção em algo verificável, evitando depender apenas de talento ou promessas.',
'Entre dois pilares, a Sacerdotisa guarda um saber que ainda não se manifesta por completo. O véu pede tempo e discrição; diferencie a percepção intuitiva de suposições e observe padrões antes de lhes atribuir significado.',
'A natureza fértil ao redor da Imperatriz sugere que criação exige cuidado contínuo. Reflita sobre quais vínculos ou projetos recebem alimento suficiente e quais precisam de limites para que o cuidado não se torne autossacrifício.',
'O trono de pedra e a armadura expressam estabilidade, proteção e responsabilidade. Estruturas úteis dão segurança e clareza, mas precisam ser revistas quando se tornam rígidas a ponto de sufocar a iniciativa.',
'O Hierofante transmite ensinamentos em um contexto coletivo. A cena propõe discernir entre tradição que oferece pertencimento e convenções seguidas automaticamente; procure aprender sem abrir mão do próprio julgamento.',
'As duas figuras e o anjo remetem à união e à consciência das escolhas. Mais que romance, a carta examina a compatibilidade entre desejo, compromisso, liberdade e valores: vínculos saudáveis preservam a autonomia.',
'O condutor reúne duas forças de direções diferentes. O desafio não é eliminar tensões, mas dar-lhes um rumo comum; determine prioridades e não confunda movimento frenético com progresso.',
'A figura que se aproxima do leão representa coragem conduzida por gentileza. O impulso pode ser acolhido sem governar a decisão; a confiança se constrói pela prática de limites, paciência e respeito.',
'A lanterna ilumina apenas uma parte da paisagem. O Eremita sugere retirar-se temporariamente para separar o essencial do ruído, sem transformar introspecção em abandono dos vínculos que oferecem apoio.',
'A roda recorda que circunstâncias mudam mesmo quando nossos planos permanecem. Observe quais ciclos estão se repetindo, quais elementos escapam ao controle e onde uma resposta flexível pode fazer diferença.',
'A espada e a balança combinam clareza com ponderação. A Justiça convida a examinar fatos, responsabilidades e consequências, especialmente quando a narrativa mais conveniente não é a mais completa.',
'O personagem suspenso vê o cenário sob outra perspectiva. Uma pausa voluntária pode revelar alternativas ignoradas; investigue se o esforço atual é fecundo ou apenas prolonga uma situação que pede revisão.',
'O cavaleiro e o amanhecer simbolizam encerramento e transformação, nunca uma previsão de morte física. Reconhecer o que não tem continuidade libera recursos para uma etapa nova, mesmo que a despedida exija tempo.',
'O fluxo entre os vasos mostra que equilíbrio é um processo, não um estado fixo. A Temperança propõe ajustar ritmos, combinar recursos e integrar diferenças sem exigir resultados imediatos.',
'Correntes e pedestal sugerem a força de hábitos, apegos e relações assimétricas. Observe quais escolhas parecem impossíveis de mudar e identifique pequenos espaços de autonomia, sem transformar a reflexão em culpa.',
'O raio rompe uma estrutura que parecia sólida. A Torre convida a reconhecer sinais de instabilidade e priorizar reparação; uma mudança inesperada não exige decisões precipitadas nem significa que tudo esteja perdido.',
'A mulher distribui água entre terra e lago sob as estrelas. A cena relaciona esperança à recuperação gradual, conectando inspiração interior a cuidados concretos, sem transformar fé em garantia de resultado.',
'O caminho entre torres, animais e água atravessa uma paisagem incerta. A Lua chama atenção para projeções, receios e interpretações ambíguas; investigue o que é observável e o que ainda pertence à imaginação.',
'A criança, os girassóis e a luz aberta representam vitalidade e transparência. O Sol sugere acolher a alegria e reconhecer avanços, lembrando que entusiasmo não torna desnecessários os limites ou a escuta.',
'A trombeta convoca figuras a responder a um chamado simbólico. O Julgamento convida a rever experiências sem se definir por erros anteriores, reconhecendo o que pode ser reparado e o que já pode ser encerrado.',
'A figura central dança dentro de uma guirlanda, cercada pelos quatro seres. A integração de experiências permite reconhecer uma conclusão; celebrar o percurso não impede que um novo objetivo comece.'
];
const expandedMinor={
Paus:[
'Uma mão oferece um bastão brotando: a oportunidade é uma semente, não um resultado pronto. Descubra como canalizar a energia inicial em um primeiro passo viável.',
'O personagem observa o horizonte com um globo na mão. Há espaço para planejar a expansão sem abandonar precipitadamente a segurança do momento.',
'À margem do precipício, o observador acompanha embarcações distantes. A cena fala de acompanhar resultados, cooperar e ajustar expectativas em vez de apenas aguardar.',
'Os quatro bastões e as flores delimitam um espaço de celebração. Reconheça as bases e alianças que sustentam seu progresso e convide outras pessoas a compartilhar conquistas.',
'Cinco figuras movimentam bastões em direções diferentes. Divergências podem estimular criatividade quando existem regras claras; escolha quais conflitos merecem sua energia.',
'O cavaleiro laureado recebe reconhecimento público. A satisfação é legítima, mas procure não condicionar seu valor pessoal à aprovação ou aos aplausos.',
'O personagem em terreno elevado defende sua posição. Avalie a legitimidade das suas prioridades e se a defesa contínua ainda é necessária.',
'Oito bastões atravessam rapidamente o céu. Notícias e acontecimentos podem acelerar um processo; prepare respostas claras e evite agir por pressa.',
'A figura ferida mantém vigilância diante de um conjunto de bastões. A experiência fortalece a prudência, mas persistência sem descanso pode gerar uma defesa permanente.',
'O personagem sustenta um feixe pesado. A dedicação chegou a um ponto em que delegar, reorganizar ou abandonar tarefas pode ser mais útil que suportar tudo sozinho.',
'O Pajem observa um bastão em uma paisagem ainda pouco explorada. Curiosidade é uma força de aprendizagem quando acompanhada de experimentação e retorno.',
'O cavaleiro avança em uma postura dinâmica, cercado de fogo simbólico. A disposição para arriscar precisa encontrar direção, ritmo e consideração pelas consequências.',
'A Rainha reúne bastão, girassol e gato, associando criatividade, autonomia e sensibilidade. Liderar pelo exemplo inclui respeitar o espaço de outras pessoas.',
'O Rei contempla seu domínio com o bastão em mãos. A visão inspira quando se traduz em orientação concreta e responsabilidade compartilhada.'
],
Copas:[
'A taça transbordante representa disponibilidade afetiva e renovação. Acolher sentimentos não exige agir sobre todos eles: identifique o que precisa de cuidado e reciprocidade.',
'Duas figuras trocam taças em igualdade. Examine se o vínculo permite escuta, negociação e reciprocidade, em vez de exigir que uma pessoa sustente toda a relação.',
'Três figuras erguem taças em conjunto. A conexão oferece celebração e pertencimento quando acolhe diferenças e não depende de comparação ou exclusão.',
'A figura contempla três taças enquanto outra lhe é oferecida. O recolhimento pode ser necessário, mas observe se o conforto da rotina está ocultando uma alternativa relevante.',
'O personagem olha para taças derramadas sem perceber as que permanecem em pé. A tristeza merece acolhimento, e reconhecer o que ainda existe pode abrir caminhos sem negar a perda.',
'As figuras e os vasos floridos remetem a lembranças e cuidado. O passado pode inspirar atitudes presentes sem se tornar uma medida impossível para comparar tudo.',
'As taças nas nuvens apresentam objetos e possibilidades diversas. Distinga desejos, fantasias e escolhas realmente disponíveis antes de assumir um compromisso.',
'A figura deixa taças para trás e caminha rumo às montanhas. Abandonar algo conhecido pode expressar mudança de prioridades, não necessariamente fracasso ou rejeição.',
'A figura sentada diante das taças representa satisfação pessoal. Aprecie o que conquistou enquanto verifica se seus desejos continuam coerentes com os valores que escolheu.',
'O arco de taças e as figuras em celebração representam pertencimento. A harmonia saudável é construída por diferenças acolhidas, não por uma obrigação de parecer sempre feliz.',
'O peixe emerge da taça do Pajem, sugerindo surpresa e imaginação. Ouça o que o sentimento comunica, mas deixe de exigir que uma primeira impressão defina a situação.',
'O cavaleiro oferece a taça com atenção e delicadeza. Ideais e gestos afetivos ganham significado quando acompanhados por atitudes consistentes.',
'A Rainha contempla uma taça ornamentada junto à água. Sensibilidade pode orientar a compreensão, desde que os sentimentos de outras pessoas não sejam assumidos como sua responsabilidade.',
'O Rei permanece em seu trono cercado por água agitada. Maturidade emocional implica reconhecer o movimento dos sentimentos sem reprimi-los nem deixá-los comandar todas as decisões.'
],
Espadas:[
'A espada erguida rompe as nuvens e indica clareza. Uma nova percepção pode orientar uma decisão se for submetida à verificação e comunicada com cuidado.',
'A figura vendada sustenta duas espadas. A vontade de evitar uma escolha pode proteger temporariamente, mas prolongar o impasse; identifique quais informações ainda faltam.',
'As espadas atravessam um coração sob a chuva. A carta simboliza dor e desilusão, convidando a nomear o sofrimento, respeitar o tempo de recuperação e buscar apoio.',
'A figura repousa em silêncio sob as espadas. A pausa permite reorganizar pensamentos e recuperar recursos; não confunda descanso com desistência.',
'Uma figura recolhe espadas enquanto outras se afastam. Examine se vencer uma discussão justifica seus custos e se uma reparação ou mudança de abordagem é possível.',
'A embarcação atravessa a água transportando espadas. A transição pode levar problemas antigos consigo, mas uma distância adequada favorece uma perspectiva nova.',
'A figura carrega espadas de forma discreta. Estratégia e autonomia podem ser úteis, mas segredo, evasão ou falta de transparência merecem exame.',
'A personagem vendada permanece cercada de espadas, com espaço ao redor. A cena sugere investigar limites percebidos e reais, sem minimizar obstáculos concretos.',
'As espadas sobre a cama representam pensamentos que invadem o repouso. Nomear preocupações específicas e conversar com alguém de confiança pode ajudar a organizar o que parece ameaçador.',
'Uma figura jaz após um encerramento dramático, enquanto o horizonte clareia. Reconheça a gravidade de uma experiência sem transformar o fim de uma etapa em uma sentença para o futuro.',
'O Pajem observa atentamente com a espada erguida. Curiosidade intelectual pede verificação das informações, abertura a correções e cuidado antes de falar.',
'O cavaleiro lança-se adiante em meio ao vento. Convicção pode agilizar uma resposta, mas a pressa aumenta o risco de interpretar desacordo como ataque.',
'A Rainha mantém uma espada e estende a mão. A combinação de clareza e receptividade favorece limites precisos sem renunciar à empatia.',
'O Rei sustenta a espada em seu trono. Raciocínio e autoridade são mais confiáveis quando se baseiam em evidências, critérios transparentes e escuta.'
],
Ouros:[
'A moeda oferecida representa uma possibilidade concreta: um recurso, aprendizado ou oportunidade. Examine as condições necessárias para que possa ser cultivada.',
'A figura movimenta duas moedas entre ondas. Administrar prioridades exige adaptação e escolhas conscientes; nem tudo precisa receber atenção simultânea.',
'As figuras trabalham juntas diante de uma construção. Experiência técnica, planejamento e colaboração se complementam quando responsabilidades e expectativas são claras.',
'O personagem protege suas moedas de modo rígido. Segurança é valiosa, mas observe se a necessidade de controle impede trocas ou decisões que poderiam ampliar a estabilidade.',
'Duas figuras passam por uma janela iluminada em condições difíceis. Reconheça necessidades materiais ou emocionais e considere formas reais de apoio, sem interpretar dificuldade como falha pessoal.',
'A balança e a distribuição das moedas convidam a avaliar a reciprocidade. Oferecer ou receber ajuda de modo saudável implica respeitar limites, autonomia e justiça.',
'O agricultor observa o resultado de seu trabalho. A espera produtiva inclui avaliação de progresso, ajustes e critérios para decidir se vale continuar investindo.',
'O artesão repete seu trabalho com atenção. Constância e prática desenvolvem competência, mas o aperfeiçoamento não precisa impedir descanso ou experimentação.',
'A figura desfruta um jardim cultivado, simbolizando autonomia e frutos de dedicação. Reconheça conquistas e avalie quais recursos tornam essa liberdade sustentável.',
'A cena reúne gerações, animais e abundância em um espaço compartilhado. Estabilidade e legado dependem de acordos claros, cuidado coletivo e continuidade.',
'O Pajem contempla a moeda que segura. O aprendizado ganha solidez quando uma curiosidade se transforma em estudo, prática e uma meta alcançável.',
'O cavaleiro permanece firme, observando a moeda. Compromisso e regularidade oferecem segurança quando combinados com a disposição de mudar uma estratégia que deixou de funcionar.',
'A Rainha observa a moeda cercada pela natureza. Cuidar dos recursos, do corpo e dos vínculos exige incluir as próprias necessidades nas prioridades.',
'O Rei está cercado pelos símbolos de sua prosperidade. Gestão responsável não é acumular por si só: envolve proteger recursos, planejar e repartir benefícios com critério.'
]
};
cards.forEach(c=>{
 const index=Number(c.id.replace(/^\D+/, ''));
 c.analysis=c.group==='major'?expandedMajor[index]:expandedMinor[c.group][index];
 c.conclusion=c.advice;
});
