import base64
import json
import os
import time
from playwright.sync_api import sync_playwright

BASE_DIR = "/Users/kalyan/Downloads/2027/NESFIC2026/D-24-Obstetric-Ultrasound-Screening"
PROMPTS_FILE = os.path.join(BASE_DIR, "scripts", "image_prompts.json")
OUT_DIR = os.path.join(BASE_DIR, "proposal", "infographics")
os.makedirs(OUT_DIR, exist_ok=True)

with open(PROMPTS_FILE, "r", encoding="utf-8") as f:
    prompts = json.load(f)


def main():
    with sync_playwright() as p:
        print("Connecting to Chrome CDP on http://127.0.0.1:9222 ...")
        browser = p.chromium.connect_over_cdp("http://127.0.0.1:9222")
        context = browser.contexts[0] if browser.contexts else browser.new_context()
        pages = context.pages
        gemini_page = next((pg for pg in pages if "gemini.google.com" in pg.url), None)
        if not gemini_page:
            gemini_page = context.new_page()
            gemini_page.goto("https://gemini.google.com/app", wait_until="domcontentloaded")
            time.sleep(3)

        success = 0
        for idx, item in enumerate(prompts):
            out_path = os.path.join(OUT_DIR, item["filename"])
            print(f"[{idx + 1}/{len(prompts)}] Generating {item['filename']} ...")

            gemini_page.goto("https://gemini.google.com/app", wait_until="domcontentloaded")
            time.sleep(3)
            try:
                gemini_page.wait_for_selector(
                    'rich-textarea, div[contenteditable="true"], textarea', timeout=20000
                )
            except Exception:
                pass

            existing_urls = gemini_page.evaluate(
                "() => Array.from(document.querySelectorAll('img')).map(i => i.src).filter(Boolean)"
            )

            full_prompt = f"Generate a high-quality 16:9 widescreen infographic image: {item['prompt']}"
            gemini_page.evaluate(
                """(text) => {
                    const input = document.querySelector('rich-textarea p, rich-textarea div[contenteditable="true"], div[contenteditable="true"] p, div[contenteditable="true"], textarea');
                    if (input) {
                        input.focus();
                        input.innerText = text;
                        input.dispatchEvent(new Event('input', { bubbles: true }));
                    }
                }""",
                full_prompt,
            )
            time.sleep(1)

            clicked = gemini_page.evaluate(
                """() => {
                    const btn = document.querySelector('button[aria-label="Send message"], button.send-button, mat-icon[data-mat-icon-name="send"]')?.closest('button');
                    if (btn && !btn.disabled) { btn.click(); return true; }
                    return false;
                }"""
            )
            if not clicked:
                gemini_page.keyboard.press("Enter")

            img_bytes = None
            for _ in range(35):
                time.sleep(3)
                candidate = gemini_page.evaluate(
                    """(existing) => {
                        const imgs = Array.from(document.querySelectorAll('img'));
                        const hits = imgs.filter(img =>
                            img.src &&
                            !existing.includes(img.src) &&
                            (img.src.includes('googleusercontent.com') || img.src.startsWith('blob:') || img.src.startsWith('data:image')) &&
                            img.naturalWidth > 350
                        );
                        if (!hits.length) return null;
                        const latest = hits[hits.length - 1];
                        return { src: latest.src, w: latest.naturalWidth, h: latest.naturalHeight };
                    }""",
                    existing_urls,
                )
                if candidate:
                    b64 = gemini_page.evaluate(
                        """(src) => {
                            const img = Array.from(document.querySelectorAll('img')).find(i => i.src === src);
                            if (!img || !img.complete || img.naturalWidth === 0) return null;
                            try {
                                const c = document.createElement('canvas');
                                c.width = img.naturalWidth;
                                c.height = img.naturalHeight;
                                const ctx = c.getContext('2d');
                                ctx.drawImage(img, 0, 0);
                                return c.toDataURL('image/jpeg', 0.95).split(',')[1];
                            } catch (e) {
                                return null;
                            }
                        }""",
                        candidate["src"],
                    )
                    if b64:
                        img_bytes = base64.b64decode(b64)
                        break

            if img_bytes:
                with open(out_path, "wb") as f:
                    f.write(img_bytes)
                print(f"  Saved {out_path} ({len(img_bytes) / 1024:.1f} KB)")
                success += 1
            else:
                print(f"  WARNING: Timed out waiting for {item['filename']}")

            if idx < len(prompts) - 1:
                time.sleep(5)

        print(f"Done: {success}/{len(prompts)} images generated.")


if __name__ == "__main__":
    main()
