#!/usr/bin/env python3
"""phrases-seed-raw.txt → stt-phrase-boost.txt (중복 제거, Google PhraseSet 상한 1200)."""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RAW = ROOT / "scripts/phrases-seed-raw.txt"
OUT = ROOT / "src/main/resources/stt/stt-phrase-boost.txt"

MAX_PHRASES = 1200

HEADER = f"""# Google STT Phrase Boost — 하나히어링 상담·도메인 phrase
# 형식: phrase  또는  phrase|boost(0~20, 미지정 시 yml default-boost)
# 수정 후 백엔드 재기동. 상한: google.cloud.stt-phrase-boost.max-phrases ({MAX_PHRASES})

"""

SKIP = {"이걸로해줘"}


def main() -> None:
    if not RAW.exists():
        raise SystemExit(f"missing: {RAW}")

    seen: set[str] = set()
    all_lines: list[str] = []
    for raw_line in RAW.read_text(encoding="utf-8").splitlines():
        phrase = raw_line.strip()
        if not phrase or phrase.startswith("#") or phrase in SKIP:
            continue
        if phrase in seen:
            continue
        seen.add(phrase)
        all_lines.append(phrase)

    lines = all_lines[:MAX_PHRASES]
    truncated = len(all_lines) - len(lines)

    OUT.write_text(HEADER + "\n".join(lines) + "\n", encoding="utf-8")
    msg = f"wrote {len(lines)} phrases -> {OUT}"
    if truncated > 0:
        msg += f" (truncated {truncated} over max {MAX_PHRASES})"
    print(msg)


if __name__ == "__main__":
    main()
