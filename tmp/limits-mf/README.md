# Limits via Module Federation

Изолированная проверка с исходниками `@semcore/limits` из локальной рабочей копии Intergalactic.
Remote использует штатный трансформер Semcore. Для сборки нужны установленные зависимости рабочей копии.
Запускайте команды из `tmp/limits-mf` внутри рабочей копии.

```sh
npm ci
npm run build
```

В двух терминалах из этой папки запустите `npm run remote` и `npm run host`.
Откройте http://127.0.0.1:4173/. Под кнопкой появится `LimitsNotice`.
Кнопка **Open limits modal** загружает и открывает `LimitsModal`.

Remote отдаёт локальный MF-манифест по адресу http://127.0.0.1:3456/mf-manifest.json.
Vite-host использует enhanced runtime и локальный аналог `getComponent`.
В `component-provider-config.mjs` указаны пути для регистрации обоих модулей
в semrush2. Оба модуля экспортируют `mount(element, props)` с методом `unmount()`.
