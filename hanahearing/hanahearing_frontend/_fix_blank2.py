from pathlib import Path
p = Path(r"src/common/component/Drawer/call/utils/callEventProcessing.ts")
text = p.read_text(encoding="utf-8")
marker = "/**\n * list"
idx = text.find(marker)
print("idx", idx)
print(repr(text[idx-15:idx+20]))
