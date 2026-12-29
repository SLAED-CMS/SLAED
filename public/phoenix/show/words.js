(function () {
    'use strict';
    const words = {
        ru: {
            call: 'Раздуйте уголёк', hint: 'Показ со звуком, 83 секунды', skip: 'Пропустить', shut: 'Закрыть', again: 'Показать ещё раз', mute: 'Звук', share: 'Поделиться',
            copied: 'Ссылка скопирована', play: 'Продолжить', open: 'Идёт показ «Феникс». Escape возвращает страницу.', done: 'Показ окончен, страница на месте.',
            release: 'Релиз SLAED CMS 8', line: 'Строка за строкой', ahead: 'мы идём вперёд', spark: 'Из искры рождается новый полёт', hard: 'Сложным задачам —',
            easy: 'ответ простой', make: 'Снова создаём', guard: 'Снова в строй', move: 'Снова в движении', born: 'Время рождения', hear: 'Ты это слышишь?', ash: 'Из пепла —',
            high: 'выше!', lead: 'Ведите феникса за собой', world: 'Снова весь мир нас слышит', motto: 'Всё великое просто,', twist: 'но не примитивно!', simple: 'Простота',
            build: 'Функциональность', speed: 'Эффективность', safe: 'Безопасность'
        },
        en: {
            call: 'Fan the ember', hint: 'An 83-second show with sound', skip: 'Skip', shut: 'Close', again: 'Watch again', mute: 'Sound', share: 'Share', copied: 'Link copied',
            play: 'Continue', open: 'The Phoenix show is running. Escape brings the page back.', done: 'The show is over, the page is back.', release: 'SLAED CMS 8 release',
            line: 'Line by line', ahead: 'we move ahead', spark: 'From a spark a new flight is born', hard: 'Complex tasks —', easy: 'a simple answer', make: 'Creating again',
            guard: 'Back in the ranks', move: 'In motion again', born: 'Time to be born', hear: 'Do you hear it?', ash: 'From the ashes —', high: 'higher!',
            lead: 'Lead the phoenix', world: 'The whole world hears us again', motto: 'Everything great is simple,', twist: 'but not primitive!', simple: 'Simplicity',
            build: 'Functionality', speed: 'Efficiency', safe: 'Security'
        },
        de: {
            call: 'Entfachen Sie die Glut', hint: 'Eine Show mit Ton, 83 Sekunden', skip: 'Überspringen', shut: 'Schließen', again: 'Noch einmal ansehen', mute: 'Ton',
            share: 'Teilen', copied: 'Link kopiert', play: 'Fortsetzen', open: 'Die Phoenix-Show läuft. Escape bringt die Seite zurück.',
            done: 'Die Show ist zu Ende, die Seite ist zurück.', release: 'Release SLAED CMS 8', line: 'Zeile für Zeile', ahead: 'gehen wir voran',
            spark: 'Aus einem Funken wächst ein neuer Flug', hard: 'Schwierige Aufgaben —', easy: 'einfache Antwort', make: 'Wieder schaffen wir', guard: 'Wieder zur Stelle',
            move: 'Wieder in Bewegung', born: 'Zeit der Geburt', hear: 'Hörst du das?', ash: 'Aus der Asche —', high: 'höher!', lead: 'Führen Sie den Phönix',
            world: 'Die ganze Welt hört uns wieder', motto: 'Alles Große ist einfach,', twist: 'aber nicht primitiv!', simple: 'Einfachheit', build: 'Funktionalität',
            speed: 'Effizienz', safe: 'Sicherheit'
        },
        fr: {
            call: 'Ravivez la braise', hint: 'Un spectacle sonore de 83 secondes', skip: 'Passer', shut: 'Fermer', again: 'Revoir', mute: 'Son', share: 'Partager',
            copied: 'Lien copié', play: 'Reprendre', open: 'Le spectacle Phoenix est en cours. Échap ramène la page.', done: 'Le spectacle est terminé, la page est revenue.',
            release: 'Sortie de SLAED CMS 8', line: 'Ligne après ligne', ahead: 'nous avançons', spark: 'D’une étincelle naît un nouvel envol', hard: 'Tâches complexes —',
            easy: 'réponse simple', make: 'Nous créons encore', guard: 'De nouveau en poste', move: 'De nouveau en mouvement', born: 'L’heure de la naissance',
            hear: 'Tu entends ?', ash: 'Des cendres —', high: 'plus haut !', lead: 'Guidez le phénix', world: 'Le monde entier nous entend à nouveau',
            motto: 'Tout ce qui est grand est simple,', twist: 'mais pas primitif !', simple: 'Simplicité', build: 'Fonctionnalité', speed: 'Efficacité', safe: 'Sécurité'
        },
        pl: {
            call: 'Rozdmuchaj żar', hint: 'Pokaz z dźwiękiem, 83 sekundy', skip: 'Pomiń', shut: 'Zamknij', again: 'Zobacz jeszcze raz', mute: 'Dźwięk', share: 'Udostępnij',
            copied: 'Link skopiowany', play: 'Wznów', open: 'Trwa pokaz Phoenix. Escape przywraca stronę.', done: 'Pokaz się skończył, strona wróciła.',
            release: 'Wydanie SLAED CMS 8', line: 'Linia za linią', ahead: 'idziemy naprzód', spark: 'Z iskry rodzi się nowy lot', hard: 'Trudne zadania —',
            easy: 'prosta odpowiedź', make: 'Znowu tworzymy', guard: 'Znowu w szyku', move: 'Znowu w ruchu', born: 'Czas narodzin', hear: 'Słyszysz to?', ash: 'Z popiołów —',
            high: 'wyżej!', lead: 'Prowadź feniksa', world: 'Znowu słyszy nas cały świat', motto: 'Wszystko, co wielkie, jest proste,', twist: 'ale nie prymitywne!',
            simple: 'Prostota', build: 'Funkcjonalność', speed: 'Efektywność', safe: 'Bezpieczeństwo'
        },
        uk: {
            call: 'Роздмухайте жаринку', hint: 'Показ зі звуком, 83 секунди', skip: 'Пропустити', shut: 'Закрити', again: 'Показати ще раз', mute: 'Звук', share: 'Поділитися',
            copied: 'Посилання скопійовано', play: 'Продовжити', open: 'Триває показ «Фенікс». Escape повертає сторінку.', done: 'Показ завершено, сторінка на місці.',
            release: 'Реліз SLAED CMS 8', line: 'Рядок за рядком', ahead: 'ми йдемо вперед', spark: 'З іскри народжується новий політ', hard: 'Складним завданням —',
            easy: 'проста відповідь', make: 'Знову створюємо', guard: 'Знову в строю', move: 'Знову в русі', born: 'Час народження', hear: 'Ти це чуєш?', ash: 'З попелу —',
            high: 'вище!', lead: 'Ведіть фенікса за собою', world: 'Знову весь світ нас чує', motto: 'Усе велике просте,', twist: 'але не примітивне!', simple: 'Простота',
            build: 'Функціональність', speed: 'Ефективність', safe: 'Безпека'
        }
    };

    /* Answer in the language the page is written in, and in English for any other */
    function getWords() {
        return words[document.documentElement.lang.slice(0, 2).toLowerCase()] || words.en;
    }

    window.PhoenixWords = Object.freeze({getWords});
})();
