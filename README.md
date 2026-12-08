# Simulação educativa de phishing / interface inspirada no Facebook

Laboratório local de conscientização elaborado como **adaptação** do desafio de phishing da DIO. A interface demonstra como uma aparência familiar pode influenciar a confiança do usuário, sem coletar credenciais.

> Esta é uma maquete didática independente, sem vínculo com o Facebook ou a Meta. Não implementa captura de senhas e não utiliza SEToolkit. Portanto, não reproduz integralmente o procedimento do enunciado original. A aceitação desta adaptação depende da avaliação do curso.

## Objetivos

- Compreender a diferença entre aparência visual e autenticidade.
- Explicar conceitualmente o risco de formulários fraudulentos.
- Documentar decisões técnicas e limitações.
- Versionar código e documentação no GitHub.

## Escopo e decisões técnicas

A página utiliza HTML, CSS e JavaScript sem bibliotecas externas. O nome Facebook é usado como referência didática; o aviso de simulação permanece visível e a composição não pretende ser uma réplica exata.

Os dois campos estão desabilitados e apresentam valores fictícios. O domínio `example.invalid` não representa uma conta real. Não existe elemento de formulário, endpoint de recebimento, autenticação, backend, registro de entradas ou armazenamento no navegador. O JavaScript somente mostra uma mensagem educativa; não consulta os valores dos campos.

Uma política CSP restringe recursos aos arquivos locais, bloqueia conexões de scripts e submissões de formulários. A página não usa fontes, imagens ou scripts de terceiros. Os próprios arquivos locais permanecem no disco; a afirmação de ausência de armazenamento refere-se a dados de entrada e resultados da simulação.

## Como executar no Kali Linux ou em outro sistema

1. Baixe este repositório e extraia os arquivos, se necessário.
2. Abra `dist/index.html` em um navegador atualizado, diretamente pelo gerenciador de arquivos.
3. Leia o aviso de simulação e observe os campos bloqueados.
4. Clique em **Simular entrada** para revelar a explicação.

Não é necessário instalar ferramentas, executar SEToolkit ou iniciar um servidor. O laboratório funciona offline.

## Roteiro de observação

| Ação | Resultado esperado |
| --- | --- |
| Abrir a página | Aviso de simulação e campos fictícios visíveis |
| Tentar editar os campos | Digitação bloqueada |
| Clicar em Simular entrada | Mensagem educativa, sem navegação |
| Recarregar a página | Estado inicial restaurado |
| Abrir em tela estreita | Conteúdo disposto em uma coluna |
| Inspecionar a aba Rede e clicar no botão | Nenhuma requisição disparada pelo botão |

Este roteiro descreve verificações para o aluno executar. Não constitui evidência de testes realizados no Kali Linux.

## Raciocínio técnico

Uma página fraudulenta pode copiar elementos visuais de um serviço conhecido e apresentar um formulário que encaminha informações a terceiros. Este laboratório interrompe essa cadeia: não aceita entradas e não possui destino de envio. O clique serve exclusivamente para explicar o risco.

As decisões de usar campos bloqueados, arquivos locais e avisos explícitos permitem demonstrar o conceito sem produzir registros de credenciais. Como consequência, o projeto não comprova o funcionamento de um capturador nem a configuração do SEToolkit.

## Medidas de prevenção

- Conferir o domínio completo antes de inserir informações.
- Acessar serviços pelo aplicativo ou por favoritos conhecidos.
- Não tratar HTTPS ou um cadeado como prova suficiente de legitimidade.
- Usar senhas exclusivas e autenticação adicional.
- Desconfiar de solicitações inesperadas e mensagens de urgência.

## Estrutura

```text
.
├── README.md
├── ENTREGA.md
├── .gitignore
├── dist/
│   ├── index.html
│   ├── style.css
│   └── app.js
└── images/
    └── README.md
```

## Evidências e limitações

As capturas de tela são opcionais e devem ser feitas durante a sua execução, seguindo `images/README.md`. Não foram incluídas evidências fictícias. A conclusão das videoaulas, a execução no Kali, a publicação do repositório e a entrega na plataforma devem ser feitas e confirmadas pelo aluno. Consulte `ENTREGA.md`.

## Enunciado de referência

Referência fornecida no desafio: https://github.com/cassiano-dio/cibersecurity-desafio-phishing

Este material é uma adaptação segura do escopo descrito pelo aluno, sem alegação de validação ou aprovação pela DIO.
