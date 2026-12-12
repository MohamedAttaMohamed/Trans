import json
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


class LaunchSmokeTests(unittest.TestCase):
    def test_required_app_files_exist(self):
        required = [
            "index.html",
            "manifest.json",
            "sw.js",
            "app.js",
            "styles.css",
            "icons/misrnav.svg",
            "data/egypt_tiles.wasm",
            "data/egypt_roads.wasm",
            "data/egypt_glyphs.wasm",
        ]
        missing = [path for path in required if not (ROOT / path).is_file()]
        self.assertEqual(missing, [], f"Missing launch files: {missing}")

    def test_manifest_is_valid_and_linked(self):
        manifest = json.loads((ROOT / "manifest.json").read_text())
        self.assertEqual(manifest["start_url"], "./")
        self.assertEqual(manifest["display"], "standalone")
        html = (ROOT / "index.html").read_text()
        self.assertIn('href="manifest.json"', html)
        self.assertIn('navigator.serviceWorker.register', (ROOT / "app.js").read_text())

    def test_service_worker_caches_app_shell(self):
        worker = (ROOT / "sw.js").read_text()
        for asset in ("./index.html", "./app.js", "./data/egypt_tiles.wasm", "./data/egypt_roads.wasm"):
            self.assertIn(asset, worker)

    def test_audio_engine_has_natural_voice_preferences(self):
        ux = (ROOT / "ux_features.js").read_text()
        self.assertIn("ar-EG", ux)
        self.assertIn("speechQueue", ux)
        self.assertIn("naturalizeSpeech", ux)
        self.assertIn("chooseVoice", ux)

    def test_police_academy_is_searchable_in_both_languages(self):
        pois = json.loads((ROOT / "data" / "egypt_poi.json").read_text())
        matches = [poi for poi in pois if poi.get("n") == "Police Academy"]
        self.assertGreaterEqual(len(matches), 2)
        for poi in matches:
            aliases = poi.get("al", "")
            self.assertIn("police academy", aliases.lower())
            self.assertIn("اكاديمية الشرطة", aliases)

    def test_geolocation_timeout_does_not_surface_gps_unavailable_error(self):
        app = (ROOT / "app.js").read_text()
        self.assertIn("else if (error.code === 2)", app)
        self.assertNotIn("showGpsAlert('GPS Unavailable'", app)

    def test_home_work_quick_commute_and_store_fixes_exist(self):
        app = (ROOT / "app.js").read_text()
        self.assertIn("for (const slot of ['home', 'work'])", app)
        personal_store = (ROOT / "personal_store.js").read_text()
        self.assertIn("validLocation(payload.home)", personal_store)
        store = (ROOT / "store" / "index.html").read_text()
        self.assertIn("Open MisrNav", store)
        self.assertNotIn("com.harkhuf.map-v1.0.0.apk", store)

    def test_pwa_icons_and_cache_version_are_present(self):
        manifest = json.loads((ROOT / "manifest.json").read_text())
        sizes = {icon["sizes"] for icon in manifest["icons"]}
        self.assertIn("192x192", sizes)
        self.assertIn("512x512", sizes)
        self.assertTrue((ROOT / "icons" / "misrnav-192.png").is_file())
        self.assertTrue((ROOT / "icons" / "misrnav-512.png").is_file())
        worker = (ROOT / "sw.js").read_text()
        self.assertIn("misrnav-v11", worker)


if __name__ == "__main__":
    unittest.main()
