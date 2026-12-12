# **Документация: первый запуск и вход**

Раздел «Первый запуск и вход», ноябрь 2026

## **О разделе**

Сценарий ведёт пользователя от первого открытия приложения до профиля: знакомство с продуктом, вход или регистрация, ввод имени. Регистрация и вход — один и тот же путь: пользователь не выбирает, новый он или нет, система определяет это сама после подтверждения почты.  
**Точки входа**

> * Первый запуск после установки — начинается с онбординга.  
> * Запуск после выхода из аккаунта или после истечения сессии — начинается сразу с экрана «Вход», онбординг не показывается.  
> * Если пользователь уже авторизован, сценарий не запускается: приложение открывается на профиле.

**Финальные экраны**

> * Новый пользователь — пустой профиль. Цель достигнута: аккаунт создан, данные будут сохраняться.  
> * Существующий пользователь — его профиль с сохранёнными данными (пустой, если данных у него ещё нет).

![Схема пути от запуска до профиля][image1]  
Регистрация и вход не разделены: аккаунт система находит по почте сама, а экран имени появляется, только если имя ещё неизвестно.

## **Онбординг**

Онбординг показывается один раз — при первом запуске приложения на устройстве. Его задача — объяснить ценность продукта до того, как мы просим создать аккаунт.  
**Содержание.** Три слайда, порядок фиксированный:

> 1. «Весь опыт — в одном месте» — опыт записывается один раз, резюме собирается из него.  
> 2. «Разные вакансии. Разные акценты.» — под каждую вакансию выбирается нужный опыт.  
> 3. «Новый проект — не новое резюме.» — новый опыт добавляется в базу и используется дальше.

**Поведение**

> * Слайды листаются свайпом влево и вправо. Индикатор из трёх точек показывает текущий слайд.  
> * Кнопка «Войти» есть на каждом слайде. Отдельной кнопки «Пропустить» нет: нажать «Войти» на любом слайде и есть пропуск онбординга.  
> * «Войти» ведёт на экран «Вход».

**Условия показа**

> * После нажатия «Войти» устройство запоминает, что онбординг пройден. При следующих запусках он не показывается.  
> * После выхода из аккаунта онбординг не показывается: пользователь уже знаком с продуктом.  
> * После переустановки приложения онбординг показывается снова: устройство его «не помнит».  
> * Если приложение закрыли посреди онбординга, при следующем запуске он начинается с первого слайда.  
> * Онбординг работает без интернета: его содержимое хранится в приложении.

## **Экран «Вход»**

На экране три способа войти: через Apple, через Google и по почте. Пароля в cfvjпродукте нет ни в одном из способов.  
**Согласие с условиями.** Под кнопками — текст «Продолжая, вы принимаете Условия использования и Политику конфиденциальности». Отдельной галочки нет: согласием считается нажатие любой кнопки входа. Вместе с аккаунтом сохраняется дата и версия принятых документов. «Условия использования» и «Политика конфиденциальности» — ссылки, документ открывается поверх экрана во встроенном браузере, закрытие возвращает на «Вход».  
**Вход через Apple и Google**  
Окно подтверждения (Face ID, выбор аккаунта Google) — системное, его поведение описано в гайдлайнах платформ. От продукта зависит следующее:

> * Из сервиса берутся почта и имя, если пользователь разрешил их передать.  
> * Дальше работает та же логика, что и при входе по почте (раздел «Новый и существующий пользователь»): аккаунт ищется по почте.  
> * Если сервис передал имя, экран «Как вас зовут?» пропускается. Если имени нет — экран показывается.  
> * Если пользователь скрыл почту в Apple, сервис отдаёт подменный адрес. Аккаунт создаётся на него, и он не связывается с аккаунтом на настоящую почту.  
> * Если пользователь закрыл системное окно, не завершив вход, он остаётся на экране «Вход». Ошибка не показывается: это его решение, а не сбой.  
> * Если сервис вернул ошибку, внизу появляется уведомление «Не получилось войти через Apple (Google). Попробуйте ещё раз или войдите по почте».

**Вход по почте** ведёт на экран «Ввод почты».  
**Назад.** На экране «Вход» кнопки «назад» нет: это стартовая точка. Системный жест «назад» сворачивает приложение.

## **Ввод почты**

Кнопка «Продолжить» становится активной только когда почта введена в правильном формате. Отдельных экранов-ошибок на пустое поле нет.  
**Поведение**

> * При открытии экрана курсор сразу стоит в поле, открыта клавиатура с символом @.  
> * Пробелы в начале и в конце убираются автоматически. Регистр не важен: Anna@Mail.ru и anna@mail.ru — один и тот же адрес.  
> * Система предлагает подставить почту из автозаполнения iOS, если она там сохранена.

**Правила проверки формата**

> * В адресе ровно один символ @.  
> * До @ есть хотя бы один символ.  
> * После @ есть домен с точкой, после последней точки — минимум 2 буквы (mail.ru, gmail.com).  
> * Нет пробелов внутри адреса.  
> * Длина — не больше 254 символов. Дальше ввод не принимается.

**Когда показывается ошибка.** Пока пользователь печатает, ошибок нет — только неактивная кнопка. Подсказка под полем появляется, когда он закончил ввод (убрал фокус с поля или нажал «Готово» на клавиатуре), а формат неверный. Текст объясняет, что именно не так:

| Что не так | Текст подсказки   |
| :---- | :---- |
| Нет @ | В адресе не хватает @ |
| Нет домена или точки после @ | Проверьте часть после @, например mail.ru |
| Пробел внутри адреса | Уберите пробелы из адреса |

Подсказка исчезает, как только пользователь начинает исправлять поле.  
**Нажатие «Продолжить».** Кнопка переходит в состояние загрузки, повторное нажатие не срабатывает. На почту отправляется код, открывается экран «Ввод кода». При ошибке отправки — см. «Негативные сценарии».  
**Назад.** Возвращает на «Вход». Введённая почта не сохраняется.

## **Ввод кода**

Код из письма состоит из 6 цифр и действует 10 минут. Проверяется автоматически, как только введена последняя цифра — кнопки «Подтвердить» нет.  
**Поведение**

> * В подзаголовке — почта, на которую ушёл код: «Отправили код на anna.smirnova@mail.ru».  
> * Открыта цифровая клавиатура. Принимаются только цифры.  
> * Код можно вставить из буфера целиком или выбрать из подсказки iOS над клавиатурой: он сам распределяется по ячейкам.  
> * Во время проверки поле заблокировано и показывает загрузку.  
> * Код верный — переход по логике «Новый и существующий пользователь».

**Повторная отправка**

> * Первые 60 секунд вместо ссылки показан таймер: «Отправить код ещё раз через 0:42».  
> * После таймера появляется ссылка «Отправить код ещё раз». Нажатие отправляет новый код и снова запускает таймер.  
> * Новый код отменяет предыдущий: старый больше не подходит.  
> * Отправить код на одну почту можно не больше 5 раз за час. Дальше ссылка неактивна, под ней — «Слишком много запросов. Попробуйте через час».

**Неверный код**

> * Ячейки подсвечиваются красным, под полем — «Неверный код». Поле очищается, курсор в первой ячейке.  
> * Подсветка и текст исчезают, когда пользователь начинает вводить заново.  
> * После 5 неверных попыток подряд код перестаёт действовать. Текст: «Слишком много попыток. Отправьте новый код». Ссылка повторной отправки становится доступна сразу, без таймера.

**Код истёк.** Если с отправки прошло больше 10 минут, при вводе показывается «Срок действия кода истёк. Отправьте новый код», ссылка повторной отправки доступна сразу.  
**Письмо не пришло.** Под таймером — подсказка: «Не пришло письмо? Проверьте папку «Спам» или измените почту».  
**Назад и «Изменить почту».** Возвращают на «Ввод почты», введённый адрес остаётся в поле. Таймер и лимит попыток привязаны к адресу, поэтому возврат назад их не обнуляет.

## **Новый и существующий пользователь**

После подтверждения почты (кодом или через Apple/Google) система ищет аккаунт с этим адресом. От результата зависит, куда попадёт пользователь.

| Ситуация | Что происходит | Куда ведёт   |
| :---- | :---- | :---- |
| Аккаунта с этой почтой нет | Создаётся новый аккаунт | «Как вас зовут?» (или сразу профиль, если имя пришло из Apple/Google) |
| Аккаунт есть, имя заполнено | Вход в аккаунт | Профиль с данными пользователя |
| Аккаунт есть, имени нет (в прошлый раз закрыл приложение на шаге имени) | Вход в аккаунт | «Как вас зовут?», затем профиль |

**Когда аккаунт считается созданным.** Сразу после подтверждения почты. Имя — часть заполнения, а не условие создания. Поэтому если пользователь закрыл приложение на экране имени, аккаунт не теряется, а при следующем входе его просто попросят назвать имя.  
**Один аккаунт на одну почту.** Если человек сначала вошёл по почте anna@mail.ru, а потом через Google с тем же адресом, он попадает в тот же аккаунт. Исключение — скрытая почта Apple (см. «Экран «Вход»»).  
**Сессия.** После входа пользователь остаётся авторизованным, пока сам не выйдет из аккаунта. Сценарий входа повторно не показывается.

## **Ввод имени**

Экран «Как вас зовут?» показывается только новому пользователю, если имя не пришло из Apple или Google. Поле одно: имя и фамилия в профиле хранятся вместе, а для входа фамилия не нужна.  
**Правила**

> * Длина — от 1 до 50 символов. Пробелы в начале и в конце не считаются и убираются при сохранении.  
> * Допустимы буквы любого алфавита, пробел, дефис и апостроф (Анна-Мария, O’Connor).  
> * Цифры, эмодзи и другие символы не принимаются. Если пользователь их ввёл, под полем появляется «Имя может содержать только буквы, пробел, дефис и апостроф», кнопка неактивна.  
> * Первая буква автоматически пишется с заглавной: клавиатура открывается в этом режиме.

**Кнопка «Продолжить»** неактивна, пока в поле нет хотя бы одной буквы или есть недопустимые символы. Нажатие сохраняет имя и ведёт в профиль.  
**Подсказка «Имя можно изменить в профиле»** снимает с пользователя страх ошибиться: имя не окончательное.  
**Назад.** На этом экране кнопки «назад» нет: почта уже подтверждена, аккаунт создан, возвращаться к коду бессмысленно. Если пользователь закрыл приложение, при следующем запуске он вернётся на этот же экран (см. «Новый и существующий пользователь»).

## **Финал сценария**

Сценарий заканчивается на профиле. Какой профиль увидит пользователь, зависит не от того, новый он или нет, а от того, есть ли у него данные.

> * **Пустой профиль** — если в профиле нет ни одной записи. Так видит его каждый новый пользователь и тот, кто зарегистрировался раньше, но ничего не заполнил. Дальнейшее поведение пустого профиля описано в разделе «Профиль».  
> * **Заполненный профиль** — если есть хотя бы одна запись в любом разделе.

**Сигнал, что аккаунт сохранён.** При первом попадании в профиль после регистрации сверху появляется уведомление «Аккаунт создан. Данные профиля и резюме будут сохраняться». Оно исчезает само через 4 секунды или по свайпу вверх. При обычном входе существующего пользователя уведомление не показывается.  
**Назад из профиля** в сценарий входа не ведёт: профиль — корневой экран с таб-баром.

## **Негативные сценарии**

Ошибки ввода (почта, код, имя) описаны в разделах экранов. Здесь — сбои, которые не зависят от пользователя. Общее правило для всех: введённые данные не стираются, а «Повторить» повторяет именно то действие, которое не прошло.  
**Нет соединения**  
Сценарий требует интернета на четырёх шагах: вход через Apple/Google, отправка кода, проверка кода, сохранение имени. Онбординг и ввод данных в поля работают без сети.

> * Если сети нет в момент действия, открывается экран «Ошибка соединения»: иконка, заголовок «Нет соединения», текст «Проверьте интернет и попробуйте ещё раз», кнопка «Повторить».  
> * «Повторить» отправляет тот же запрос заново. Если сеть есть — пользователь попадает туда, куда шёл. Если нет — остаётся на экране ошибки.  
> * Кнопка «назад» возвращает на экран, где произошла ошибка. Почта, код или имя остаются в поле.  
> * Если ответ от сервера не пришёл за 15 секунд, это тоже считается потерей соединения.  
> * Таймер повторной отправки кода продолжает идти, пока пользователь на экране ошибки.

**Технические работы**

> * Если сервер сообщает, что идут технические работы, открывается экран «Технические работы»: заголовок, текст «Мы обновляем сервис. Попробуйте зайти позже» и, если команда указала время окончания, «Работы закончатся примерно в 14:00».  
> * Кнопка «Обновить» проверяет, закончились ли работы. Если да — пользователь возвращается на шаг, где его остановили.  
> * Онбординг и экран «Вход» показываются как обычно: экран работ появляется только при первом обращении к серверу.

**Непредвиденная ошибка сервера.** Если сервер вернул ошибку, которая не подходит ни под один случай выше, внизу экрана появляется уведомление «Что-то пошло не так. Попробуйте ещё раз». Пользователь остаётся на текущем экране, кнопка снова становится активной.

## **Состояния кнопок и полей**

У всех кнопок действия в сценарии три состояния: неактивна, активна, загрузка. В состоянии загрузки повторное нажатие не срабатывает.

| Экран | Элемент | Неактивна | Активна | Загрузка   |
| :---- | :---- | :---- | :---- | :---- |
| Онбординг | «Войти» | — | Всегда | — |
| Вход | Apple, Google, «Войти по почте» | — | Всегда | Пока открыто системное окно |
| Ввод почты | «Продолжить» | Поле пустое или формат неверный | Формат верный | Отправка кода |
| Ввод кода | Поле кода | После 5 неверных попыток или истечения кода | Ввод доступен | Проверка кода |
| Ввод кода | «Отправить код ещё раз» | Идёт таймер или исчерпан лимит 5 в час | Таймер закончился | Отправка кода |
| Ввод имени | «Продолжить» | Нет ни одной буквы или есть недопустимые символы | Имя корректное | Сохранение имени |

Поля ввода (почта, код, имя) имеют состояния: пустое, в фокусе, заполненное, ошибка. Ошибка появляется по правилам своего экрана и исчезает, как только пользователь начинает исправлять ввод.

## **Уведомления, администрирование, адаптивность**

**Уведомления.** Пуш-уведомлений в этом сценарии нет, разрешение на них здесь не запрашивается. Единственное сообщение вне приложения — письмо с кодом:

> * Тема: «Код для входа — 123456», чтобы код был виден прямо в списке писем.  
> * Внутри: код крупно, срок действия (10 минут) и фраза «Если вы не запрашивали код, просто проигнорируйте это письмо».  
> * Ссылок для входа в письме нет: вход только по коду в приложении.

**Действия администратора**

> * Включение режима технических работ: команда включает режим и при желании указывает время окончания. Все пользователи видят экран «Технические работы». Выключение режима сразу возвращает обычную работу.  
> * Обновление условий использования и политики: команда загружает новую версию. Пользователи принимают её при следующем входе.  
> * Блокировка частых запросов кода (5 в час) работает автоматически, участие администратора не нужно.

Как именно администратор управляет этими настройками, решается вместе с разработчиком.  
**Адаптивность.** Экраны сценария нарисованы для ширины 375 и 440 pt. На экранах шириной от 430 pt используется увеличенная шкала типографики (режим Large в переменных): заголовки и основной текст на 1–2 ступени крупнее. Отступы и расположение элементов одинаковы.

[image1]: <data:image/png;base64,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>