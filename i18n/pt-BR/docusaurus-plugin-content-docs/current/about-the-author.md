---
title: "Sobre o macleanup e como falar conosco"
description: "Como falar com quem faz o macleanup: relate um problema no GitHub, sugira uma mudança, contribua com código ou relate em particular um problema de segurança."
topics: [about, contact, contributing, security]
sidebar_position: 1
sidebar_label: "Sobre e contato"
keywords: [macleanup contact, macleanup support, macleanup security, macleanup contributing]
---

# Sobre e contato

O macleanup é feito e mantido pela **equipe do macleanup**. A linha de comando tem código aberto sob a licença MIT; o app de desktop executa esse mesmo script. Quem começou e por quê, com cada marco datado, está em [Sobre o desenvolvedor](/about-developer/).

<div className="ml-author-card">

**A equipe do macleanup**

- E-mail — [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com)
- Issues — [github.com/aoneahsan/macleanup/issues](https://github.com/aoneahsan/macleanup/issues)
- Site — [macleanup.aoneahsan.com](https://macleanup.aoneahsan.com)
- Mais da equipe — [aoneahsan.com](https://aoneahsan.com)

</div>

## Falar conosco pelo terminal {#getting-in-touch-from-the-terminal}

Três opções, todas locais primeiro. Nada é enviado automaticamente — você revisa cada mensagem pré-preenchida antes de enviá-la.

```bash
macleanup --contact         # o cartão de contato
macleanup --feedback        # abre seu programa de e-mail, com a mensagem pronta
macleanup --report-issue    # abre uma issue pré-preenchida no GitHub
macleanup --stats           # seu histórico de execuções em ~/.macleanup
```

`--report-issue` reúne a versão, a versão do macOS e o chip, a RAM, as versões do bash e do Node e o caminho do registro mais recente — **inteiramente na sua máquina**. Quando `pbcopy` está disponível, as últimas 50 linhas do registro vão para a área de transferência, para você colá-las na issue. Nada chega ao GitHub até você clicar em Submit.

Se uma execução termina com erro, o script mostra uma dica que aponta para `--report-issue`, então você não precisa decorar a opção.

## Relatar um bug {#reporting-a-bug}

Abra uma issue em [github.com/aoneahsan/macleanup/issues](https://github.com/aoneahsan/macleanup/issues), de preferência com `macleanup --report-issue`, para que os detalhes do ambiente venham junto.

Um bom relato traz a versão, o comando exato, o que você esperava, o que aconteceu e as linhas relevantes do registro em `~/.macleanup/logs/`.

## Relatar um problema de segurança {#reporting-a-security-issue}

**Em particular, por e-mail para [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com)** — não em uma issue pública. Acesso a caminhos indevidos, um `rm -rf` não intencional ou uma situação de vazamento de dados se enquadram. Veja [SECURITY.md](https://github.com/aoneahsan/macleanup/blob/main/SECURITY.md).

Este projeto exclui arquivos, então um relato de segurança aqui pode ser um relato de perda de dados. Os dois são bem-vindos, e os dois são levados a sério.

## Contribuir {#contributing}

O macleanup tem código aberto sob a licença MIT. Issues e pull requests são bem-vindos, embora a aceitação fique a critério de quem mantém o projeto. Veja [CONTRIBUTING.md](https://github.com/aoneahsan/macleanup/blob/main/CONTRIBUTING.md) e o [Código de Conduta](https://github.com/aoneahsan/macleanup/blob/main/CODE_OF_CONDUCT.md).

A ferramenta toda são dois arquivos legíveis — `macleanup.sh`, em bash puro, e um pequeno iniciador em Node —, então uma primeira contribuição não exige aprender um sistema de compilação.

## Sobre este site de documentação {#about-this-documentation-site}

Este site também tem código aberto. Se uma página está errada, confusa ou sem algo de que você precisava, cada página tem um link **Editar esta página** no fim, ou você pode abrir uma issue em [github.com/aoneahsan/macleanup-docs](https://github.com/aoneahsan/macleanup-docs/issues).

A documentação de uma ferramenta que exclui arquivos tem um trabalho acima de todos os outros: mostrar o que será removido *antes* de você executar. Uma página que falha nisso é um bug que vale a pena relatar.

## Licença {#licence}

**MIT.** Use, copie, modifique, mescle, publique, distribua, sublicencie e venda o macleanup, desde que o aviso de direitos autorais e de licença seja mantido em todas as cópias. O software é oferecido **como está, sem garantia**, e a equipe do macleanup **não é responsável** por qualquer perda de dados ou dano decorrente do uso. Texto completo: [LICENSE.md](https://github.com/aoneahsan/macleanup/blob/main/LICENSE.md).

## Apoiar o projeto {#support-the-project}

Se o macleanup poupou o seu tempo, uma estrela no [repositório do GitHub](https://github.com/aoneahsan/macleanup) e uma indicação a outra pessoa que desenvolve no Mac são o melhor agradecimento.
