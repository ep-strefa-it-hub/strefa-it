const lekcje = [
    // Technologie internetowe i HTML5
    "01-technologie-internetowe",
    "02-standard-html5",
    "03-skladnia-html",
    "04-tekst-html",
    "05-elementy-blokowe-liniowe",
    "06-listy-html",
    "07-odnosniki",
    "08-obrazy-html",
    "09-organizacja-plikow",
    "10-tabele-html",
    "11-rozbudowane-tabele",
    "12-formularze-html",
    "13-kontrolki-formularzy",
    "14-formularze-wybor",
    "15-semantyczna-struktura-html5",
    "16-multimedia-html5",

    // CSS3
    "17-wprowadzenie-css",
    "18-selektory-css",
    "19-selektory-zlozone",
    "20-selektory-atrybutow-pseudoklasy-pseudoelementy",
    "21-kolory-css",
    "22-formatowanie-tekstu-css",
    "23-jednostki-css",
    "24-formatowanie-tla-css",
    "25-obramowania-cienie-efekty",
    "26-model-pudelkowy-css",
    "27-display-elementy-blokowe-liniowe",
    "28-pozycjonowanie-elementow-css",
    "29-listy-odnosniki-menu-css",
    "30-formatowanie-tabel-formularzy-css",
    "31-flexbox",

    // HTML5 + CSS3
    "32-uklad-witryny-inf03",
    "33-responsywne-projektowanie-stron",
    "34-responsywny-uklad-witryny",
    "35-zasady-projektowania-witryn",
    "36-dostepnosc-stron-wcag",

    // Grafika na potrzeby stron WWW
    "45-grafika-rastrowa-wektorowa",
    "46-obraz-cyfrowy",
    "47-przygotowanie-grafiki-rastrowej",
    "48-edycja-grafiki-inf03",
    "49-przygotowanie-plikow-graficznych-inf03",

    // Systemy CMS
    "37-systemy-cms-wordpress-joomla",
    "38-zarzadzanie-cms",

    // Testowanie, optymalizacja i publikacja
    "39-testowanie-witryn-walidacja",
    "40-optymalizacja-witryny-seo",
    "41-hosting-domeny-ftp-publikacja",

    // Ćwiczenia praktyczne INF.03
    "42-cw-struktura-html-inf03",
    "43-cw-formatowanie-css-inf03",
    "44-cw-kompletna-witryna-inf03"
];

// Ustalenie folderu aktualnej lekcji
// Ustalenie folderu aktualnej lekcji
const sciezka = window.location.pathname.split("/").filter(Boolean);
const pozycjaPSI = sciezka.lastIndexOf("psi");
const aktualnyFolder = sciezka[pozycjaPSI + 1];

const numerLekcji = lekcje.indexOf(aktualnyFolder);
const nav = document.querySelector("body > nav");

if (nav && numerLekcji !== -1) {

    // Utworzenie jednolitego menu
    nav.innerHTML = '<div class="nav-container"></div>';

    const menu = nav.querySelector(".nav-container");

    function dodajLink(adres, tekst) {
        const link = document.createElement("a");
        link.href = adres;
        link.textContent = tekst;
        menu.appendChild(link);
    }

    // Podstawowe odnośniki
    dodajLink("../index.html", "← Powrót do PSI");
    dodajLink("../../index.html", "⌂ Strona główna");

    // Poprzednia lekcja
    if (numerLekcji > 0) {
        dodajLink(
            "../" + lekcje[numerLekcji - 1] + "/index.html",
            "← Poprzednia"
        );
    }

    // Następna lekcja
    if (numerLekcji < lekcje.length - 1) {
        dodajLink(
            "../" + lekcje[numerLekcji + 1] + "/index.html",
            "Następna →"
        );
    }

    // Przejście do zadań lub ćwiczeń
    let zadania = document.getElementById("zadania") ||
                 document.getElementById("cwiczenia");

    if (zadania) {
        dodajLink("#" + zadania.id, "Zadania ↓");
    }
}
