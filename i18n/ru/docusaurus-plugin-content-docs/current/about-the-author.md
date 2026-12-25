---
title: "О macleanup и как с нами связаться"
description: "Как связаться с теми, кто делает macleanup: сообщить о проблеме на GitHub, предложить изменение, прислать код или лично сообщить о проблеме безопасности."
topics: [about, contact, contributing, security]
sidebar_position: 1
sidebar_label: "О проекте и контакты"
keywords: [macleanup contact, macleanup support, macleanup security, macleanup contributing]
---

# О проекте и контакты

macleanup создаёт и поддерживает **команда macleanup**. Командная строка — открытый код по лицензии MIT; приложение запускает тот же скрипт. Кто и зачем начал проект, со всеми датами, рассказано на странице [О разработчике](/about-developer/).

<div className="ml-author-card">

**Команда macleanup**

- Почта — [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com)
- Обращения — [github.com/aoneahsan/macleanup/issues](https://github.com/aoneahsan/macleanup/issues)
- Сайт — [macleanup.aoneahsan.com](https://macleanup.aoneahsan.com)
- Другие работы команды — [aoneahsan.com](https://aoneahsan.com)

</div>

## Связаться прямо из терминала {#getting-in-touch-from-the-terminal}

Три параметра, и все сначала работают локально. Автоматически ничего не отправляется: каждую заготовку вы проверяете перед отправкой.

```bash
macleanup --contact         # контакты автора
macleanup --feedback        # открывает почтовую программу с заготовкой письма
macleanup --report-issue    # открывает заполненное обращение на GitHub
macleanup --stats           # история ваших запусков из ~/.macleanup
```

`--report-issue` собирает версию, версию macOS и чип, память, версии bash и Node и путь к последнему журналу — **только на вашем компьютере**. Если доступен `pbcopy`, последние 50 строк журнала попадают в буфер обмена, чтобы вы вставили их в обращение. До GitHub ничего не доходит, пока вы не нажмёте Submit.

Если запуск завершается ошибкой, скрипт печатает подсказку о `--report-issue`, так что помнить параметр не нужно.

## Как сообщить об ошибке {#reporting-a-bug}

Создайте обращение на [github.com/aoneahsan/macleanup/issues](https://github.com/aoneahsan/macleanup/issues), лучше всего через `macleanup --report-issue`, чтобы в нём сразу были данные о среде.

В хорошем сообщении указаны версия, точная команда, чего вы ожидали, что произошло и нужные строки журнала из `~/.macleanup/logs/`.

## Как сообщить о проблеме безопасности {#reporting-a-security-issue}

**Лично, письмом на [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com)**, а не в публичном обращении. Подходит и обход пути, и непредусмотренный `rm -rf`, и возможная утечка данных. См. [SECURITY.md](https://github.com/aoneahsan/macleanup/blob/main/SECURITY.md).

Этот проект удаляет файлы, поэтому сообщение о безопасности здесь может быть сообщением о потере данных. Мы рады и тем и другим и относимся к ним серьёзно.

## Как помочь проекту {#contributing}

macleanup — открытый код по лицензии MIT. Обращения и pull request приветствуются, а принимать ли их, решают сопровождающие. См. [CONTRIBUTING.md](https://github.com/aoneahsan/macleanup/blob/main/CONTRIBUTING.md) и [Кодекс поведения](https://github.com/aoneahsan/macleanup/blob/main/CODE_OF_CONDUCT.md).

Весь инструмент — два читаемых файла: `macleanup.sh` на обычном bash и короткий загрузчик на Node. Чтобы внести первое изменение, изучать систему сборки не нужно.

## Об этом сайте документации {#about-this-documentation-site}

Код этого сайта тоже открыт. Если страница неверна, непонятна или на ней нет нужного, внизу каждой страницы есть ссылка **Отредактировать эту страницу**; можно и создать обращение на [github.com/aoneahsan/macleanup-docs](https://github.com/aoneahsan/macleanup-docs/issues).

У документации инструмента, который удаляет файлы, есть одна задача важнее всех: сообщить, что будет удалено, *до* запуска. Страница, которая с этим не справляется, — это ошибка, о которой стоит сообщить.

## Лицензия {#licence}

**MIT.** Используйте, копируйте, изменяйте, объединяйте, публикуйте, распространяйте, сублицензируйте и продавайте macleanup при условии, что уведомление об авторских правах и лицензии сохранено во всех копиях. Программа предоставляется **«как есть», без гарантий**, и команда macleanup **не несёт ответственности** за любую потерю данных или ущерб, возникшие из-за её использования. Полный текст: [LICENSE.md](https://github.com/aoneahsan/macleanup/blob/main/LICENSE.md).

## Поддержать проект {#support-the-project}

Если macleanup сэкономил вам время, лучшая благодарность — звезда [репозиторию на GitHub](https://github.com/aoneahsan/macleanup) и пара слов о нём другому разработчику на Mac.
