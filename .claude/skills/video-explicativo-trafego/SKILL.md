---
name: video-explicativo-trafego
description: Vídeo explicativo animado da Print House (série "Print House Explica"), com personagens em desenho, narração, legenda palavra por palavra e cartões com preço, no formato 9:16 para Reels, story e tráfego pago. Usar quando Eliz pedir um vídeo "naquele estilo explicativo", "com narrador", "estilo Beto Explica", um novo episódio do Print House Explica ou um vídeo para anúncio com personagem.
---

# Print House Explica: vídeo explicativo para tráfego

Estilo inspirado nos explicativos animados que viralizam no TikTok (ex.: "Beto Explica"):
copiar o **formato**, nunca os personagens, nomes ou a marca de outro canal.

## O formato
- 1080×1920, 30 fps, 40 a 55 segundos.
- Série com episódio: cabeçalho **"PRINT HOUSE EXPLICA · EP. N"** com a **logo no meio, centralizada**, num selo claro (#F7F4EF) com borda escura. A logo nunca é redesenhada nem recolorida.
- Personagens planos (`modelo/chars.js`): a **cliente persona** (ex.: Carla, dona de salão) e o **designer da Print House** (camiseta preta com faixa CMYK). Poses com `pose(id, {aL, fL, aR, fR, mouth, tilt, brow, blink, bob})`.
- Fundos: cenário do dia a dia da persona (salão, loja…) no começo, e **fundo de raios roxo com brilhos** a partir da virada "na Print House".
- Etiqueta sobre a cabeça ("CARLA · DONA DE SALÃO"), selos coloridos com borda grossa ("NÃO TEM A ARTE?", "E O PREÇO?") e cartões brancos com borda escura e sombra dura.
- **Legenda dinâmica**: Poppins 900, maiúscula, branca com contorno preto, até 3 palavras por vez, com a palavra falada em **amarelo**.
- Área segura para anúncio: textos importantes entre y 260 e y 1300. Embaixo fica o botão do anúncio.
- Sem botões falsos ("seguir", "curtir") nem marca d'água de outro app, por causa das regras de anúncio do Meta.

## Estrutura do roteiro (10 falas, uma por linha)
1. Gancho local, pedido por Eliz: "Você é de Colombo e região e tá procurando uma gráfica rápida?" (busca digitando no celular e selo "📍 COLOMBO E REGIÃO")
2. Persona: "Essa é a Carla, dona de um salão, e ela tava procurando também."
3. e 4. Produtos que ela precisa (calendários de brinde, cartão de visita…)
5. Virada: "Aqui na Print House ela encontra tudo isso!"
6. Diferencial: arte criada pelos designers, sem custo*
7. Objeção: "Fez a arte com IA? A gente revisa", mostrando erros de digitação circulados e o selo "✓ REVISADO"
8. Preço-âncora (dois produtos, com valor)
9. Loja em Colombo para retirada e horário do atendimento online
10. Chamada: WhatsApp (41) 99528-2807

## Regras de conteúdo
- Preços **sempre conferidos em `js/produtos.js`** antes de usar, terminando em ,90.
- Arte grátis sempre com asterisco: *em pedidos acima de R$ 35; não inclui logotipo nem roupas* (ver `regulamento-arte.html`).
- Usar "brindes", nunca "lembrancinhas". Humor rindo com o cliente, nunca dele.
- Em story: sem endereço de site e sem o slogan "sua gráfica online".
- Horário confirmado por Eliz (dez/2026): atendimento online das 8h às 21h, de segunda a sábado. No fim de ano vale o horário especial.

## Narração (sem ElevenLabs)
- **CapCut** (grátis): Texto → cole a fala → Texto para fala → voz em português, animada. Se não der pra baixar só o áudio, exportar o vídeo.
- **Google AI Studio** (aistudio.google.com, grátis): gerar fala, escolher a voz e baixar.
- **Clipchamp** (grátis): texto para fala com vozes em português.
- Usar `modelo/roteiro-narracao.txt`: números por extenso, uma frase por linha e uma pausa entre as frases.

## Como produzir
1. Copiar `modelo/` para uma pasta de trabalho e trocar `LINES` em `video.html` (legenda, com números) e `roteiro-narracao.txt` (fala, por extenso), sempre com o mesmo número de linhas.
2. Ajustar as cenas no `seek(t)`: cada elemento aparece pela fala (`ST(i)`/`EN(i)`) ou pela palavra (`W(i, 'palavra')`).
3. Prévia sem voz: `node render.js preview 3,12,25,40` (quadros) ou `DUR=50 node render.js video previa.mp4`.
4. Com a narração: `python3 sync.py narracao.mp3 [--musica fundo.mp3]`. O script acha as frases pelas pausas, gera `times.js`, renderiza e junta a voz. Música só se for livre de direitos para anúncio.
5. A pontuação da legenda (`LINES`) precisa bater com a do roteiro falado: cada vírgula ou ponto vira um trecho, e o vídeo encaixa cada trecho no pedaço de fala certo. Números da legenda têm a pronúncia no mapa `FALA` do `video.html`.
6. Ep. 1 foi narrado no ElevenLabs (voz "Spuds Oxley - Grandpa"). Para a série ficar com a mesma cara, usar a mesma voz.

## Tráfego
Postar como Reels e turbinar com o objetivo **Mais mensagens (WhatsApp)**, público num raio de 20 km de Colombo e orçamento a partir de R$ 15 por dia. Deixar uma resposta rápida pronta no WhatsApp para quem chegar pelo anúncio.
