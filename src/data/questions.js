const questions = [
  {
    id: 1,
    category: "JavaScript",
    question: "Mi a különbség a '==' és '===' között JavaScriptben?",
    options: [
      "Nincs különbség",
      "A '===' típust is ellenőriz",
      "A '==' típust is ellenőriz",
      "A '===' csak számoknál működik"
    ],
    correct: 1
  },
  {
    id: 2,
    category: "JavaScript",
    question: "Mi az output? console.log(typeof null)",
    options: ["null", "undefined", "object", "string"],
    correct: 2
  },
  {
    id: 3,
    category: "JavaScript",
    question: "Mi a 'closure' JavaScriptben?",
    options: [
      "Egy lezárt HTML tag",
      "Egy függvény ami hozzáfér a külső scope változóihoz",
      "Egy try-catch blokk",
      "Egy async függvény"
    ],
    correct: 1
  },
  {
    id: 4,
    category: "React",
    question: "Mire való a useEffect hook?",
    options: [
      "State kezelésre",
      "Mellékhatások kezelésére (API hívás, feliratkozás)",
      "Context létrehozásra",
      "Props validálásra"
    ],
    correct: 1
  },
  {
    id: 5,
    category: "React",
    question: "Mi a Virtual DOM?",
    options: [
      "Egy külön böngésző plugin",
      "A valódi DOM másolata memóriában, amit React használ optimalizáláshoz",
      "CSS-ben használt fogalom",
      "Egy JavaScript adatbázis"
    ],
    correct: 1
  },
  {
    id: 6,
    category: "React",
    question: "Mit csinál a useState hook?",
    options: [
      "Lekéri a komponens URL-jét",
      "Lokális state-et hoz létre a komponensben",
      "Globális state-et kezel",
      "A DOM-ot manipulálja"
    ],
    correct: 1
  },
  {
    id: 7,
    category: "Python",
    question: "Mi a Python list comprehension szintaxisa?",
    options: [
      "[x for x in lista if feltétel]",
      "{x | x <- lista}",
      "map(lista, x => x)",
      "lista.filter(x)"
    ],
    correct: 0
  },
  {
    id: 8,
    category: "Python",
    question: "Mi a különbség a list és a tuple között Pythonban?",
    options: [
      "Nincs különbség",
      "A tuple csak számokat tárolhat",
      "A list módosítható, a tuple nem",
      "A list nem indexelhető"
    ],
    correct: 2
  },
  {
    id: 9,
    category: "Általános",
    question: "Mi a REST API?",
    options: [
      "Egy programozási nyelv",
      "Egy adatbázis típus",
      "Egy architekturális stílus HTTP alapú API-khoz",
      "Egy React könyvtár"
    ],
    correct: 2
  },
  {
    id: 10,
    category: "Általános",
    question: "Mi a Git 'merge' parancs célja?",
    options: [
      "Törli a branchet",
      "Egy branch változásait beleolvasztja egy másikba",
      "Új commitot hoz létre",
      "Visszaállítja az utolsó commitot"
    ],
    correct: 1
  },
  {
    id: 11,
    category: "CSS",
    question: "Mi a CSS Flexbox fő tengelye alapértelmezés szerint?",
    options: ["Függőleges (column)", "Átlós", "Vízszintes (row)", "Nincs alapértelmezett"],
    correct: 2
  },
  {
    id: 12,
    category: "CSS",
    question: "Mit csinál a 'position: absolute'?",
    options: [
      "A képernyőhöz képest pozicionál",
      "A legközelebbi 'positioned' szülőhöz képest pozicionál",
      "Kivonja az elemet a dokumentumból teljesen",
      "Azonos a 'position: fixed'-del"
    ],
    correct: 1
  }
];

export default questions;
