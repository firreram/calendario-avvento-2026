const params = new URLSearchParams(window.location.search);
const DEBUG = params.has("debug");
const TEST_GAMES = params.has("testGames");
const mediaFiles = [
  "20260227_223512.jpg",
  "20260228_200825.mp4",
  "20260613_125732.jpg",
  "20260613_175700.jpg",
  "20260613_210923.jpg",
  "20260614_164622.jpg",
  "20260614_184518.jpg",
  "20260725_112134.jpg",
  "20260727_202517.jpg",
  "20260730_092449.jpg",
  "20260730_142733.jpg",
  "20260731_130905.jpg",
  "20260802_144445.jpg",
  "20260807_190550.jpg",
  "20260816_173414.jpg",
  "20260821_092221.jpg",
  "20260821_140006.jpg",
  "20260821_175757.jpg",
  "20260822_140024.jpg",
  "20260823_023132.jpg",
  "20260823_133458.jpg",
  "20260911_215803.jpg",
  "20261004_131848.jpg",
  "20261004_173146.jpg"
];

document.addEventListener("DOMContentLoaded", () => {
  const calendar = document.getElementById("calendar");
  const doorPage = document.getElementById("door-page");
  const today = new Date();
  const currentDay = today.getDate();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();

  if (DEBUG) {
    document.body.classList.add("debug-mode");
  }

  const messages = [
    "Prima linguetta di Fra a Copenhagen",
    "No, ma sicuramente ero messa storta",
    "Sorrisino del pesciolino",
    "Bomba sexy a Primrose Hill",
    "Chiama il Telefono Azzurro",
    "Ti amo Pesciolino <3",
    "Una bellissima foto al Durdle Door!",
    "Sognando i cannoli!",
    "Piedi 😋",
    "Sulla nostra barchetta per le isole <3",
    "Fra che ammucca tutto...",
    "Molto vicina al collasso (finito male)",
    "Spoiler: non era un sogno.",
    "I freschi di zona",
    "Sognando ancora...",
    "Indicando qualcosa a Manu che non sapeva una mazza :)",
    "Pesciolino con occhialino",
    "Quel sorriso, quel maledetto sorriso",
    "Occhialino pt. 2",
    "Basta mangiare tuttooooo",
    "E se non si mangia, si beve chiaramente",
    "Mangiando piemontese con la mia Madamin!",
    "Pesciolini carini",
    "Buon Natale Pesciolino! Mi hai sopportato per tutto l'anno <3"
  ];

  if (calendar) {
    const days = Array.from({ length: 24 }, (_, i) => i + 1);
    const shuffledDays = [...days];
    const seed = currentYear;

    for (let i = shuffledDays.length - 1; i > 0; i -= 1) {
      const randomIndex = (seed + i * 17) % (i + 1);
      [shuffledDays[i], shuffledDays[randomIndex]] =
        [shuffledDays[randomIndex], shuffledDays[i]];
    }

    shuffledDays.forEach(day => {
      const link = document.createElement("a");
      link.className = "door";
      link.href = `doors/${day}.html${TEST_GAMES ? "?testGames=1" : DEBUG ? "?debug" : ""}`;
      link.textContent = day;
      link.setAttribute("aria-label", `Casella ${day}`);

      if (!DEBUG && !TEST_GAMES) {
        const isDecember = currentMonth === 11;
        const isOpen = isDecember && day <= currentDay;

        if (!isOpen) {
          link.classList.add("locked");
          link.setAttribute("aria-disabled", "true");
          link.addEventListener("click", event => {
            event.preventDefault();
            window.alert("Questa casella è ancora chiusa.");
          });
        }
      }

      calendar.appendChild(link);
    });
  }

  if (doorPage) {
    const day = Number(document.body.dataset.day);
    const message = messages[day - 1];
    const heading = document.getElementById("door-title");
    const text = document.getElementById("door-message");

    heading.textContent = `Casella ${day}`;
    text.textContent = `Casella ${day}`;
    document.title = `Casella ${day} · Calendario dell'Avvento 2026`;

    const main = doorPage.querySelector("main");
    const backLink = main.querySelector(".back-link").parentElement;
    const game = document.createElement("section");
    game.className = "mini-game";
    game.setAttribute("aria-labelledby", "game-title");
    const gameMode = day % 3;

    const gameTitle = document.createElement("h2");
    gameTitle.id = "game-title";
    gameTitle.textContent = gameMode === 1
      ? "Gioco delle coppie"
      : gameMode === 2 ? "Trova l'intruso" : "Conticino lampo";
    game.appendChild(gameTitle);

    const instructions = document.createElement("p");
    instructions.textContent = gameMode === 1
      ? "Trova le tre coppie per sbloccare la sorpresa!"
      : gameMode === 2
        ? "Otto icone sono uguali. Trova quella birichina!"
        : "Risolvi il conto per sbloccare la sorpresa!";
    game.appendChild(instructions);

    const board = document.createElement("div");
    board.className = "game-board";
    game.appendChild(board);

    const status = document.createElement("p");
    status.className = "game-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    status.textContent = gameMode === 1 ? "Coppie trovate: 0 di 3" : "Forza, ce la puoi fare!";
    game.appendChild(status);
    main.insertBefore(game, backLink);

    const reveal = document.createElement("section");
    reveal.className = "media-reveal";
    reveal.setAttribute("aria-live", "polite");
    main.insertBefore(reveal, backLink);

    function showMedia() {
      game.hidden = true;
      heading.textContent = message;
      document.title = `${message} · Calendario dell'Avvento 2026`;
      const notice = document.createElement("p");
      notice.className = "game-status";
      notice.textContent = "Bravissima! Hai sbloccato la sorpresa 🎉";
      reveal.appendChild(notice);
      const mediaFile = mediaFiles[day - 1];

      if (mediaFile.endsWith(".mp4")) {
        const video = document.createElement("video");
        video.className = "door-video";
        video.controls = true;
        video.preload = "metadata";
        video.src = `../assets/images/${mediaFile}`;
        video.setAttribute("aria-label", `Ricordo video della casella ${day}`);
        reveal.appendChild(video);
        return;
      }

      const image = document.createElement("img");
      image.className = "door-image";
      image.src = `../assets/images/${mediaFile}`;
      image.alt = `Un ricordo di Manuel e Francesca, casella ${day}`;
      reveal.appendChild(image);
    }

    const symbols = ["🎄", "🍕", "☕"];
    const cards = [...symbols, ...symbols].sort(() => Math.random() - 0.5);
    const selectedCards = [];
    let matchedPairs = 0;
    let waitingForFlip = false;

    function finishGame() {
      status.textContent = "Missione compiuta! La sorpresa è tua 🎉";
      showMedia();
    }

    function createGameButton(label, content, onClick) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "game-card";
      button.setAttribute("aria-label", label);
      button.textContent = content;
      button.addEventListener("click", onClick);
      board.appendChild(button);
      return button;
    }

    if (gameMode === 1) {
      const symbols = ["🎄", "🍕", "☕"];
      const cards = [...symbols, ...symbols].sort(() => Math.random() - 0.5);
      const selectedCards = [];
      let matchedPairs = 0;
      let waitingForFlip = false;

      cards.forEach(symbol => {
        let card;
        card = createGameButton("Carta coperta", "🎁", () => {
          if (waitingForFlip || card.disabled || selectedCards.includes(card)) {
            return;
          }

          card.textContent = symbol;
          card.setAttribute("aria-label", `Carta ${symbol}`);
          card.setAttribute("aria-pressed", "true");
          selectedCards.push(card);

          if (selectedCards.length < 2) {
            return;
          }

          const [first, second] = selectedCards;
          if (first.textContent === second.textContent) {
            first.disabled = true;
            second.disabled = true;
            selectedCards.length = 0;
            matchedPairs += 1;
            status.textContent = `Coppie trovate: ${matchedPairs} di 3`;

            if (matchedPairs === 3) {
              finishGame();
            }
            return;
          }

          waitingForFlip = true;
          window.setTimeout(() => {
            for (const selected of selectedCards) {
              selected.textContent = "🎁";
              selected.setAttribute("aria-label", "Carta coperta");
              selected.setAttribute("aria-pressed", "false");
            }
            selectedCards.length = 0;
            waitingForFlip = false;
          }, 700);
        });
        card.setAttribute("aria-pressed", "false");
      });
    } else if (gameMode === 2) {
      const oddIndex = (day * 7) % 9;
      for (let index = 0; index < 9; index += 1) {
        const isOdd = index === oddIndex;
        const symbol = isOdd ? "🦌" : "🎄";
        createGameButton(`Icona ${symbol}`, symbol, () => {
          if (isOdd) {
            finishGame();
          } else {
            status.textContent = "Quasi! Quella era un albero, non l'intruso.";
          }
        });
      }
    } else {
      const left = (day % 5) + 1;
      const right = ((day * 2) % 5) + 1;
      const answer = left + right;
      instructions.textContent = `Quanto fa ${left} + ${right}?`;
      const answers = [answer, answer + 1, Math.max(0, answer - 1)]
        .sort(() => Math.random() - 0.5);

      answers.forEach(option => {
        createGameButton(`Risposta ${option}`, String(option), () => {
          if (option === answer) {
            finishGame();
          } else {
            status.textContent = "Non ancora! Riprova con calma.";
          }
        });
      });
    }
  }
});
