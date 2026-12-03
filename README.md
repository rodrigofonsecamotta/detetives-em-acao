# Detetives em Ação

Protótipo do jogo educativo de investigação para ensinar lógica de programação (SE, SENÃO, E, OU). Público: 8 a 10 anos. Seis casos, um conceito por fase:

| Fase | Caso | Conceito |
|---|---|---|
| 01 | O apito do professor Rui | SE |
| 02 | O bolo mordido | SE / SENÃO |
| 03 | O atlas dos dinossauros | E |
| 04 | A tinta azul no corredor | OU |
| 05 | A fuga do hamster Pipoca | SENÃO SE |
| 06 | O troféu desaparecido | Combinação |

Cada fase é liberada ao resolver a anterior. Na central, o link "Liberar todas as fases" abre tudo (para professores). O progresso fica salvo no navegador.

Visual baseado no modelo de celular feito no Canva ("Mockup de app mobile Detetives em Ação").

## Como editar

- Casos: `src/casos.js`. Telas e estilo: `src/template.html`.
- Depois de editar, gere o `index.html` com `python3 src/build.py`.
- Imagens ficam em `img/`. Retratos que ainda não têm imagem são desenhados em código. Para trocar por uma imagem, salve `img/<nome>.png` (ex.: `img/lara.png`) e acrescente o nome em `HAS_IMG` no `src/template.html`.

Site estático: basta abrir `index.html`.

No ar em https://detetives-em-acao.vercel.app
