# O Telégrafo Binário

Conversor de texto para binário e de binário para texto, em uma página só, com estética vitoriana.

## O que faz

- **Texto para binário:** digita uma mensagem e converte cada caractere para um grupo de 8 bits, separados por espaço. Funciona com acentos, porque usa UTF-8.
- **Binário para texto:** cola um código binário e decifra a mensagem. Só aceita grupos de 8 dígitos (`0` ou `1`), separados por espaços. Se o formato estiver errado, mostra a mensagem de erro.
- **Contador:** mostra quantos caracteres foram digitados e quantos dígitos binários foram inseridos.
- **Copiar e limpar:** cada resultado tem botão para copiar, e cada campo tem botão para limpar.
- **Atalho:** `Ctrl + Enter` (ou `Cmd + Enter`) converte sem clicar no botão.

## Como usar

Não precisa instalar nada. É só abrir o arquivo `index.html` no navegador, ou servir a pasta com um servidor simples:

```bash
python -m http.server
```

Depois abre `http://localhost:8000` no navegador.

## Exemplo

Texto:

```
Olá
```

Binário:

```
01001111 01101100 11100011 10100001
```

## Arquivos

- `index.html` — estrutura da página
- `styles.css` — visual vitoriano (fontes, cores e layout)
- `script.js` — conversão, validação, contador, copiar e limpar

## Tecnologias

HTML, CSS e JavaScript puro, sem bibliotecas.
