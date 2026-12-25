---
title: "Perguntas sobre segurança e uso do macleanup"
description: "Respostas simples sobre o macleanup: se é seguro, o que ele pode quebrar, por que é um só arquivo Bash, se coleta dados e o que ele não faz."
topics: [faq, questions, safety, licence, privacy]
sidebar_position: 5
sidebar_label: "Perguntas frequentes"
keywords: [is macleanup safe, does macleanup collect data, macleanup license, macleanup vs cleanmymac]
---

# Perguntas frequentes

## Segurança {#safety}

### Isto vai inutilizar o meu Mac? {#will-this-brick-my-mac}

Nenhuma ferramenta de limpeza pode garantir que não. A seção **14** (`/private/var/folders`) pede cuidado especial: exige reiniciar depois, fica atrás de um `yes` digitado, nunca faz parte de `--all` e precisa de `--i-understand-deep` para rodar sem supervisão. Tenha um backup atual antes de executá-la.

Outro risco é **excluir algo que você queria manter**. Leia [O que é excluído](/before-you-run/what-gets-deleted) e veja a prévia com [`--dry-run`](/before-you-run/dry-run) antes de escolher uma seção.

### Dá para desfazer uma limpeza? {#can-i-undo-a-cleanup}

Não. Não existe `macleanup --undo`, nem ponto de restauração, nem registro de transações.

Três exceções parciais: as seções 12, 21 e 24 movem itens para o **Lixo**, então dá para recuperá-los até você esvaziá-lo. A exclusão direta precisa de um backup. Uma captura local pode ajudar se o Time Machine estiver configurado, mas não é um backup separado:

```bash
tmutil snapshot
```

### É seguro rodar `--all --yes` sem supervisão? {#is-it-safe-to-run---all---yes-unattended}

O lote seguro exclui as seções profundas, mas nenhuma exclusão automática é livre de risco. Veja a prévia do comando exato com `--dry-run` e mantenha um backup atual. `--all` seleciona as seções `0, 3, 5, 7, 8, 9, 15, 18, 22, 26` — e **nunca** executa as seções profundas, nem com `--yes`.

Tenha mais cuidado com `--profile … --yes`. Os perfis `dev` e `deep` incluem seções que podem excluir de forma permanente. `minimal` deixa o Lixo em paz. Veja [Perfis](/reference/profiles).

### Ele vai excluir meus documentos ou fotos? {#will-it-delete-my-documents-or-photos}

Não é a intenção, e nenhuma lista fixa de caminhos aponta para documentos. Estas seções podem alcançar dados pessoais:

- **A seção 24** marca arquivos com o tamanho do seu limite ou mais, cujos atime e mtime passam do seu limite de idade. Os padrões são 1 GB e 100 dias, e o que ela encontra vai para o **Lixo**, não direto para a exclusão.
- **A seção 23** exclui pastas de compilação dentro das suas pastas de análise. Se você tem uma pasta chamada literalmente `dist` ou `vendor` cheia de documentos, proteja-a com `--exclude-path`.
- **A seção 12** pode identificar os dados de suporte de um app como resto. Confira a lista antes de mover algo para o Lixo.
- **A seção 21** move um app e os dados associados conhecidos para o Lixo. Exporte antes os documentos guardados no contêiner do app.
- **A seção 4** pode limpar volumes do Docker que contêm bancos de dados, mas só depois de um `yes` digitado à parte no modo interativo.

As outras seções trabalham com os caminhos e as perguntas documentados; veja o [inventário completo](/before-you-run/what-gets-deleted).

### Ele exclui as senhas ou o histórico do meu navegador? {#does-it-delete-my-browser-passwords-or-history}

Não. A seção 19 limpa **só subpastas de cache** — `Cache`, `Code Cache`, `GPUCache` e os caches de service workers. Dados do perfil, histórico, logins salvos, favoritos e extensões ficam intactos. Os caches de gerenciadores de senhas (1Password, Bitwarden, KeePassXC) estão na lista de preservação da seção 5.

Espere uma primeira abertura de páginas mais lenta e, talvez, ter de entrar de novo em alguns sites, porque dados de sessão podem estar nos caches.

### O que é a regra das duas condições? {#what-is-the-two-condition-rule}

Nas seções 12, 21, 23 e 24, um item só entra quando **as duas** são verdadeiras: as verificações da seção não encontram uso atual **e** ele atinge o limite de idade daquela seção. As seções 12 e 23 usam `--idle-days`; a 21 usa `--threshold`; a 24 usa `--large-file-days`. O padrão de todas é 100 dias. As seções 12, 23 e 24 conferem as datas de acesso e de modificação; a 21 usa sinais de último uso do app.

Como a data de acesso conta, um `node_modules` que o seu editor lê para o autocompletar sobrevive, e uma distribuição do Gradle que você usa todo mês também. Detalhes: [Modelo de segurança](/before-you-run/safety-model#the-two-condition-rule).

## Comportamento {#behaviour}

### Por que uma seção não encontrou nada? {#why-did-a-section-find-nothing}

Em geral, é o filtro de idade fazendo o trabalho dele — o `atime` conta, então um arquivo que você só abriu há pouco não entra. Veja em [Solução de problemas](/troubleshooting#a-section-finds-nothing) as três causas comuns e as soluções.

### Por que `--all` pula tanta coisa? {#why-does---all-skip-so-much}

Porque “all” quer dizer “todas as seguras”. O lote são caches, registros, arquivos temporários e relatórios. As seções que esvaziam o Lixo, excluem capturas, desinstalam apps ou limpam `/private/var/folders` ficam de fora de propósito, para que um `--all --yes` por hábito nunca vire um incidente.

### Por que `brew autoremove` vem desligado? {#why-is-brew-autoremove-off-by-default}

Ele pode desinstalar fórmulas que foram instaladas como dependências e agora são consideradas sem uso — na prática, `node`, `python` ou `openssl` — e quebrar em silêncio toda ferramenta global construída sobre elas. É opcional, com `--brew-autoremove`, desde a 4.3.1. Veja [Recuperação](/recovery).

### Posso acrescentar minha própria seção? {#can-i-add-my-own-section}

Sim. A licença MIT permite copiar o projeto, editar e redistribuir suas mudanças. Para um recurso que você gostaria de ver na versão principal, abra uma issue ou um pull request descrevendo o caso de uso.

### Funciona no Linux ou no Windows? {#does-it-work-on-linux-or-windows}

Não, e não há planos para isso. O script lê caminhos específicos do macOS e chama `tmutil`, `xcrun`, `dscacheutil`, `mDNSResponder`, `launchctl` e `osascript`. Ele se recusa a iniciar em uma plataforma que não seja Darwin, em vez de fazer algo imprevisível.

## Privacidade e confiança {#privacy-and-trust}

### Vocês coletam alguma telemetria? {#do-you-collect-any-telemetry}

Nenhuma. O script **não faz chamadas de rede por padrão**. O iniciador em Node só abre o bash — sem análise de uso, sem relatório de falhas, sem contato com a origem. Registros e relatórios ficam na sua máquina, em `~/.macleanup/`.

A única exceção é opcional: `--check-update` faz um só `GET` sem autenticação para `https://registry.npmjs.org/macleanup/latest` para comparar os números de versão. Não envia caminhos nem relatórios da limpeza; o npm ainda vê os dados comuns de uma requisição, como o seu endereço IP.

`--feedback` e `--report-issue` abrem seu programa de e-mail ou uma issue pré-preenchida no GitHub para **você** revisar e enviar. Nada é enviado automaticamente.

### O que `npx macleanup` executa de fato? {#what-does-npx-macleanup-actually-run}

O npm baixa o pacote publicado para o cache dele e executa `bin/macleanup.js`, um pequeno iniciador em Node que abre pelo `bash` o `macleanup.sh` incluído. Depois, o npm recupera o cache.

Seus registros e relatórios são gravados em `~/.macleanup/` e **nunca ficam dentro do cache**, então continuam lá.

### Posso ler o código antes de executar? {#can-i-read-the-source-before-running-it}

Sim, e deveria. A ferramenta toda são dois arquivos: `macleanup.sh` (bash puro) e `bin/macleanup.js` (um pequeno iniciador em Node). Sem etapa de compilação, sem minificação, sem binário embutido.

```bash
git clone https://github.com/aoneahsan/macleanup.git
cd macleanup && less macleanup.sh
```

### Por que um só arquivo em vez de `brew install`? {#why-one-file-instead-of-brew-install}

Um só arquivo quer dizer nada de passar curl direto para o bash, nenhuma chave de assinatura para confiar, nenhum tap do Homebrew para confiar, e você pode ler cada linha antes de executar. Coloque-o em `~/bin/` e pronto.

### O código é aberto? {#is-it-open-source}

Sim — **licença MIT**. Você pode usar, copiar, modificar, mesclar, publicar, distribuir, sublicenciar e vender, desde que o aviso de direitos autorais e de licença seja mantido. É oferecido **como está, sem garantia**, e o autor **não é responsável** por perda de dados decorrente do uso.

### Onde relato um problema de segurança? {#where-do-i-report-a-security-issue}

Em particular, para **aoneahsan@gmail.com** — não em uma issue pública. Acesso a caminhos indevidos, um `rm -rf` não intencional ou uma situação de vazamento de dados se enquadram.

## Na prática {#practical}

### Quanto espaço ele vai liberar? {#how-much-space-will-it-free}

Não dá para saber antes, e qualquer número específico aqui seria inventado. Descubra na sua máquina:

```bash
macleanup --dry-run --all          # estima o espaço que seria liberado
macleanup --profile audit          # informa para onde o espaço foi de verdade
```

Máquinas com anos de DerivedData do Xcode ou dezenas de `node_modules` antigos costumam recuperar mais; uma máquina nova pode quase não ver diferença.

### Com que frequência devo executar? {#how-often-should-i-run-it}

A ferramenta não precisa de um calendário. Um ritmo que funciona:

| Frequência | Comando |
|---|---|
| Toda semana | `macleanup --profile minimal --yes` |
| Todo mês | `macleanup --profile dev --dry-run`, e depois execute o que parecer certo |
| Com pouco espaço | `macleanup --profile audit`, leia os relatórios e então decida |

Executar com mais frequência faz os 100 dias padrão quase nunca encontrarem algo. Reduza-os em `~/.macleanuprc` — veja [Configuração](/reference/configuration).

### Posso executar pelo cron ou launchd? {#can-i-run-it-from-cron-or-launchd}

Sim. Valide antes o comando com `--dry-run` e depois automatize a forma verificada:

```bash
macleanup --all --yes --quiet --notify
```

`--json` dá um resumo legível por máquina para CI. Veja [Receitas](/recipes).

### Como removo o macleanup por completo? {#how-do-i-remove-macleanup-completely}

```bash
macleanup --uninstall-data      # remove ~/.macleanup (pergunta antes)
npm uninstall -g macleanup        # remover o comando
```

A ordem importa — desinstalar o pacote primeiro deixa a pasta de dados para trás, e você teria de excluí-la à mão.

### Que nome de comando devo usar? {#which-command-name-should-i-use}

`macleanup`. O pacote do npm instala um comando, `macleanup`, e `npx macleanup` e `./macleanup.sh` executam o mesmo script com as mesmas opções. Antes da 5.0.0, o pacote também instalava um segundo nome de comando; a 5.0.0 o removeu. Veja [Atualização para a 5.0](./getting-started/upgrading-to-5.md).

### Como sei que estou na versão mais recente? {#how-do-i-know-i-am-on-the-latest-version}

```bash
macleanup --version
macleanup --check-update
```

## A seguir {#next}

- [O que é excluído](/before-you-run/what-gets-deleted) — o inventário completo.
- [Solução de problemas](/troubleshooting) — do sintoma à solução.
- [Referência da CLI](/reference/cli) — todas as opções.
