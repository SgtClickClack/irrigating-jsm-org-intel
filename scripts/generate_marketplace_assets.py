from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
STORE_DIR = ROOT / "store-assets"
STORE_DIR.mkdir(parents=True, exist_ok=True)

BG = (2, 6, 23)
SURFACE = (11, 19, 38)
PANEL = (15, 23, 42)
TEAL = (45, 212, 191)
EMERALD = (52, 211, 153)
AMBER = (251, 191, 36)
WHITE = (248, 250, 252)
MUTED = (148, 163, 184)


def load_font(size: int, bold: bool = False):
    paths = (
        ["C:/Windows/Fonts/segoeuib.ttf", "C:/Windows/Fonts/arialbd.ttf"]
        if bold
        else ["C:/Windows/Fonts/segoeui.ttf", "C:/Windows/Fonts/arial.ttf"]
    )
    for p in paths:
        if Path(p).exists():
            try:
                return ImageFont.truetype(p, size)
            except OSError:
                pass
    return ImageFont.load_default()


def make_logo():
    size = 144
    img = Image.new("RGB", (size, size), BG)
    draw = ImageDraw.Draw(img)
    draw.rounded_rectangle([8, 8, size - 8, size - 8], radius=28, fill=SURFACE, outline=EMERALD, width=4)
    f = load_font(42, bold=True)
    text = "JSM"
    bb = draw.textbbox((0, 0), text, font=f)
    tw, th = bb[2] - bb[0], bb[3] - bb[1]
    draw.text(((size - tw) // 2 - bb[0], (size - th) // 2 - bb[1] - 12), text, font=f, fill=EMERALD)
    sf = load_font(15, bold=True)
    sub = "INTEL"
    sb = draw.textbbox((0, 0), sub, font=sf)
    draw.text(((size - (sb[2] - sb[0])) // 2 - sb[0], 96), sub, font=sf, fill=WHITE)
    img.save(STORE_DIR / "jsm-org-intel-logo-144x144.png", format="PNG")


def make_banner():
    w, h = 1120, 548
    img = Image.new("RGB", (w, h), BG)
    draw = ImageDraw.Draw(img)
    draw.rounded_rectangle([24, 24, w - 24, h - 24], radius=24, fill=SURFACE, outline=EMERALD, width=3)
    draw.rounded_rectangle([64, 58, 410, 96], radius=19, fill=EMERALD)
    draw.text((84, 67), "PURE ATLASSIAN FORGE | UI KIT 2", font=load_font(18, bold=True), fill=BG)
    draw.text((64, 126), "JSM Organization & Requester Intel", font=load_font(48, bold=True), fill=WHITE)
    draw.text((64, 192), "Auto-enrich tickets with MX/DMARC security, tech stack & AU KYB", font=load_font(25), fill=TEAL)

    cards = [
        ("EMAIL & DOMAIN", ["Google Workspace / M365 MX", "SPF & DMARC policy posture", "Disposable check + RDAP age"]),
        ("COMPANY PROFILE", ["50+ detected web technologies", "Auto-synced JSM Org Property", "Skips personal consumer email"]),
        ("AU KYB READY", ["11-digit ABN live ABR lookup", "GST registration status check", "ASIC company REGD / DRGD check"]),
    ]
    cw = 310
    gap = 28
    sx = 64
    ty = 266
    for i, (title, rows) in enumerate(cards):
        x = sx + i * (cw + gap)
        draw.rounded_rectangle([x, ty, x + cw, 492], radius=16, fill=PANEL, outline=(51, 65, 85), width=2)
        draw.text((x + 20, ty + 18), title, font=load_font(18, bold=True), fill=EMERALD)
        ry = ty + 62
        for line in rows:
            draw.text((x + 20, ry), "- " + line, font=load_font(17), fill=WHITE)
            ry += 48
    img.save(STORE_DIR / "jsm-org-intel-banner-1120x548.png", format="PNG")


def make_highlight(filename: str, badge: str, title: str, subtitle: str, columns: list[tuple[str, list[str]]]):
    w, h = 1840, 900
    img = Image.new("RGB", (w, h), BG)
    draw = ImageDraw.Draw(img)
    draw.rounded_rectangle([36, 36, w - 36, h - 36], radius=28, fill=SURFACE, outline=(51, 65, 85), width=2)
    draw.rectangle([36, 36, w - 36, 124], fill=PANEL)
    draw.text((76, 62), title, font=load_font(34, bold=True), fill=WHITE)
    bf = load_font(22, bold=True)
    bb = draw.textbbox((0, 0), badge, font=bf)
    bw = bb[2] - bb[0]
    draw.rounded_rectangle([w - bw - 130, 56, w - 76, 104], radius=22, fill=EMERALD)
    draw.text((w - bw - 103, 66), badge, font=bf, fill=BG)
    draw.text((76, 152), subtitle, font=load_font(26), fill=TEAL)

    cw = 536
    gap = 36
    sx = 76
    ty = 224
    ch = 600
    for idx, (col_title, items) in enumerate(columns[:3]):
        x = sx + idx * (cw + gap)
        draw.rounded_rectangle([x, ty, x + cw, ty + ch], radius=20, fill=PANEL, outline=(45, 212, 191), width=2)
        draw.text((x + 28, ty + 28), col_title, font=load_font(26, bold=True), fill=WHITE)
        ry = ty + 94
        for item in items:
            draw.rounded_rectangle([x + 24, ry, x + cw - 24, ry + 68], radius=12, fill=(30, 41, 59))
            draw.text((x + 42, ry + 21), item, font=load_font(21), fill=WHITE)
            ry += 88
    img.save(STORE_DIR / filename, format="PNG")


def main():
    make_logo()
    make_banner()
    make_highlight(
        "jsm-org-intel-highlight-1-1840x900.png",
        "JSM ISSUE PANEL",
        "Requester Domain & Email Security Inside Every Ticket",
        "Inspects corporate requester domains automatically while ignoring personal webmail",
        [
            ("Ticket Context", ["Issue: JSM-418 Onboarding", "Reporter: ap@acme.com.au", "Org: Acme Logistics Pty Ltd"]),
            ("Domain Security", ["MX: Google Workspace", "SPF: PASS | DMARC: reject", "Disposable: False (Business)"]),
            ("RDAP & Identity", ["Domain Age: 3,420 days", "Official JSM OAuth Scopes", "Zero User API Tokens"]),
        ],
    )
    make_highlight(
        "jsm-org-intel-highlight-2-1840x900.png",
        "ORG PROPERTY SYNC",
        "Company Tech Stack & Automatic Organization Enrichment",
        "Persists enriched domain intelligence cleanly to JSM Organization Properties",
        [
            ("Tech Fingerprint", ["Frontend: Next.js + Tailwind", "Payments: Stripe Billing", "CDN: Cloudflare Enterprise"]),
            ("Jira Property JSON", ["Key: irrigating_org_intel", "Auto-trigger: issue:created", "Cached for agent speed"]),
            ("Zero PII Leakage", ["Skips gmail / outlook.com", "Ignores ticket attachments", "Forge egress: irrigating only"]),
        ],
    )
    make_highlight(
        "jsm-org-intel-highlight-3-1840x900.png",
        "AU B2B KYB CHECK",
        "Optional Australian ABN, GST & ASIC Entity Verification",
        "Extracts 11-digit ABNs from B2B onboarding tickets and verifies live ABR + ASIC records",
        [
            ("ABN Lookup Result", ["ABN: 51 824 753 556", "Status: Active (ATO Mod-89)", "State: QLD 4567"]),
            ("GST & ASIC Check", ["GST: Registered (01 Jul 2000)", "ASIC Status: REGD", "Entity Type: Pty Ltd"]),
            ("Agent Controls", ["Manual Domain Override Input", "Manual 11-digit ABN Check", "One-Click Refresh Intel"]),
        ],
    )
    print("FORGE_MARKETPLACE_ASSETS_OK")


if __name__ == "__main__":
    main()
