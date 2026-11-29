"""Собирает каталог для Mini App.

1. Скачивает Google Таблицу (CSV) по ссылке.
2. Берёт товары со статусом «В наличии» и «Бронь» и количеством больше 0.
3. Скачивает их фото из Google Drive, переводит HEIC в JPG, уменьшает.
4. Пишет data/catalog.json и складывает фото в img/.
Фото, которые уже скачаны, повторно не качаются.
"""
import csv, io, json, os, re, sys, time
import requests
from PIL import Image, ImageOps
from pillow_heif import register_heif_opener

register_heif_opener()

SHEET_ID = os.environ.get("SHEET_ID", "1IHYfRi7ukzufmVgczM-GabGjGpaTrOt1YKiS5nLXWBM")
CSV_URL = f"https://docs.google.com/spreadsheets/d/{SHEET_ID}/export?format=csv"
VISIBLE = {"в наличии", "бронь"}
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, "img")
SIZES = {"t": 400, "f": 1200}  # превью и крупное фото, px
# WebP основной формат (легче), JPEG запасной для старых браузеров и закешированных версий страницы
FORMATS = {"webp": ("WEBP", {"quality": 70, "method": 6}), "jpg": ("JPEG", {"quality": 78, "optimize": True, "progressive": True})}
ID_RE = re.compile(r"(?:/d/|[?&]id=)([\w-]{20,})")


def col(head, *names):
    for i, h in enumerate(head):
        if any(h.strip().lower().startswith(n) for n in names):
            return i
    return -1


def fetch(url, **kw):
    for attempt in range(3):
        try:
            r = requests.get(url, timeout=60, **kw)
            if r.ok:
                return r
            print(f"  HTTP {r.status_code} {url}", file=sys.stderr)
        except requests.RequestException as e:
            print(f"  {e} {url}", file=sys.stderr)
        time.sleep(2 * (attempt + 1))
    return None


def download_photo(fid):
    """Возвращает байты файла из Drive или None."""
    for url in (
        f"https://drive.usercontent.google.com/download?id={fid}&export=download&confirm=t",
        f"https://drive.google.com/uc?export=download&id={fid}",
    ):
        r = fetch(url)
        if r is not None and not r.headers.get("content-type", "").startswith("text/html"):
            return r.content
    return None


def save_photo(fid):
    paths = {(k, ext): os.path.join(IMG, f"{fid}_{k}.{ext}") for k in SIZES for ext in FORMATS}
    if all(os.path.exists(p) for p in paths.values()):
        return True
    data = download_photo(fid)
    if not data:
        print(f"  не скачалось фото {fid}", file=sys.stderr)
        return False
    try:
        im = ImageOps.exif_transpose(Image.open(io.BytesIO(data))).convert("RGB")
    except Exception as e:
        print(f"  не открылось фото {fid}: {e}", file=sys.stderr)
        return False
    for k, size in SIZES.items():
        c = im.copy()
        c.thumbnail((size, size), Image.LANCZOS)
        for ext, (fmt, opts) in FORMATS.items():
            c.save(paths[(k, ext)], fmt, **opts)
    print(f"  фото {fid} готово")
    return True


def main():
    r = fetch(CSV_URL)
    if r is None:
        sys.exit("Не удалось скачать таблицу. Проверьте, что доступ к ней открыт по ссылке.")
    rows = [row for row in csv.reader(io.StringIO(r.content.decode("utf-8")))]
    head = rows[0]
    c = {
        "id": col(head, "id", "№", "номер"), "cat": col(head, "категор"),
        "name": col(head, "назван"), "size": col(head, "размер"),
        "qty": col(head, "кол"), "status": col(head, "статус"),
        "price": col(head, "мин"), "photo": col(head, "фото"),
    }
    get = lambda row, k: row[c[k]].strip() if 0 <= c[k] < len(row) else ""
    os.makedirs(IMG, exist_ok=True)
    items, used = [], set()
    for row in rows[1:]:
        name, status, qty = get(row, "name"), get(row, "status"), get(row, "qty")
        if not name or status.lower() not in VISIBLE or qty == "0":
            continue
        ids = ID_RE.findall(get(row, "photo"))
        photos = [fid for fid in ids if save_photo(fid)]
        used.update(photos)
        items.append({
            "id": get(row, "id").lstrip("'"), "cat": get(row, "cat") or "Без категории",
            "name": name, "size": get(row, "size"), "price": get(row, "price"),
            "status": status, "photos": photos,
        })
    # убрать фото товаров, которых больше нет в каталоге, и файлы старого формата
    keep = {f"{fid}_{k}.{ext}" for fid in used for k in SIZES for ext in FORMATS}
    for f in os.listdir(IMG):
        if f not in keep:
            os.remove(os.path.join(IMG, f))
    os.makedirs(os.path.join(ROOT, "data"), exist_ok=True)
    with open(os.path.join(ROOT, "data", "catalog.json"), "w", encoding="utf-8") as fh:
        json.dump({"items": items}, fh, ensure_ascii=False, indent=1)
    print(f"Готово: {len(items)} товаров, {len(used)} фото")


if __name__ == "__main__":
    main()
