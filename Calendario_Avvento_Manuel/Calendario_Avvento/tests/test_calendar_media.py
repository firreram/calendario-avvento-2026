import re
import unittest
from pathlib import Path


APP = Path(__file__).resolve().parents[1]
SCRIPT = (APP / "script.js").read_text(encoding="utf-8")


class CalendarMediaTests(unittest.TestCase):
    def test_every_day_has_one_existing_media_file(self):
        match = re.search(r"const mediaFiles = \[(.*?)\];", SCRIPT, re.DOTALL)
        self.assertIsNotNone(match, "script.js must define the calendar media list")
        media_files = re.findall(r'"([^"]+)"', match.group(1))

        self.assertEqual(len(media_files), 24)
        self.assertEqual(len(set(media_files)), 24)
        for media_file in media_files:
            with self.subTest(media_file=media_file):
                self.assertTrue((APP / "assets" / "images" / media_file).is_file())

    def test_media_list_excludes_the_calendar_background(self):
        match = re.search(r"const mediaFiles = \[(.*?)\];", SCRIPT, re.DOTALL)
        self.assertIsNotNone(match, "script.js must define the calendar media list")
        self.assertNotIn("background.png", match.group(1))

    def test_calendar_media_fit_github_pages_file_limit(self):
        match = re.search(r"const mediaFiles = \[(.*?)\];", SCRIPT, re.DOTALL)
        self.assertIsNotNone(match, "script.js must define the calendar media list")
        media_files = re.findall(r'"([^"]+)"', match.group(1))

        for media_file in media_files:
            path = APP / "assets" / "images" / media_file
            with self.subTest(media_file=media_file):
                self.assertLess(path.stat().st_size, 100_000_000)

    def test_repository_root_links_to_the_published_calendar(self):
        repository_root = APP.parents[1]
        index = (repository_root / "index.html").read_text(encoding="utf-8")
        self.assertIn("Calendario_Avvento_Manuel/Calendario_Avvento/", index)

    def test_door_titles_are_hidden_until_the_game_is_won(self):
        match = re.search(r"const messages = \[(.*?)\];", SCRIPT, re.DOTALL)
        self.assertIsNotNone(match, "script.js must define the calendar titles")
        messages = re.findall(r'^\s*"([^"]*)",?$', match.group(1), re.MULTILINE)

        for day, title in enumerate(messages, start=1):
            page = (APP / "doors" / f"{day}.html").read_text(encoding="utf-8")
            with self.subTest(day=day):
                self.assertIn(f"<title>Casella {day} · Calendario dell'Avvento 2026</title>", page)
                self.assertIn(f'<h1 id="door-title">Casella {day}</h1>', page)
                self.assertNotIn(title, page)

        self.assertLess(SCRIPT.index("function showMedia()"), SCRIPT.index("heading.textContent = message;"))

    def test_game_test_mode_opens_days_without_skipping_games(self):
        self.assertIn('params.has("testGames")', SCRIPT)
        self.assertIn('"?testGames=1"', SCRIPT)
        self.assertNotIn("unlockedDays.has(day)", SCRIPT)
        self.assertNotIn("window.localStorage.getItem", SCRIPT)
        self.assertNotIn("SKIP_GAMES", SCRIPT)

    def test_calendar_keeps_date_lock_but_door_pages_do_not(self):
        self.assertIn("if (!DEBUG && !TEST_GAMES)", SCRIPT)
        self.assertNotIn(
            "Questa casella è ancora chiusa. Torna a trovarla a dicembre!",
            SCRIPT,
        )


if __name__ == "__main__":
    unittest.main()
