# SalvaJá - Sistema de Certificados

Este é o repositório da Versão 1.0 (Front-end) do SalvaJá, um sistema desenvolvido para automatizar a geração de certificados para palestras e eventos acadêmicos.

## Sobre o Projeto
O sistema divide os usuários entre Organizadores e Participantes. O Organizador cadastra o evento e disponibiliza o material, enquanto o Participante se inscreve e responde a um questionário de validação para conseguir baixar o certificado.

## Como resolvi o armazenamento de dados (Sem Back-end)
Nesta versão acadêmica inicial, o projeto foi feito exclusivamente com HTML, CSS e JavaScript Vanilla. 
Para manter o sistema funcional e simular um banco de dados, toda a persistência de usuários, sessões de login e controle de inscrições foi feita utilizando o `localStorage` do navegador.

## Minhas Contribuições
Este projeto foi o resultado de um trabalho em equipe (4 pessoas). Minha atuação foi focada 100% no desenvolvimento:
* Estruturação do HTML e responsividade com CSS (usando CSS Variables e modo escuro).
* Lógica de programação em JS (CRUD no localStorage, divisão de telas e manipulação do DOM).
* Integração de gráficos usando a biblioteca Chart.js.

*(Meus colegas ficaram responsáveis pelo levantamento de requisitos, gestão no Trello e documentação no Overleaf).*

## Próximos Passos (Roadmap)
Como estou evoluindo meus estudos, pretendo aplicar os seguintes conhecimentos neste projeto no futuro:
- Criar uma API real para tirar a lógica de negócios do Front-end.
- Substituir o `localStorage` por um Banco de Dados Relacional (PostgreSQL/MySQL).
- Integrar uma biblioteca de geração de PDF real.

## Como rodar o projeto
1. Clone o repositório: `git clone https://github.com/BrenoxAlvs/gerador-certificados-salvaja.git`
2. Abra o arquivo `trabalho.html` no seu navegador.
