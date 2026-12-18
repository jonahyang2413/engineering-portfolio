lines = [
    ("Jonah", 22),
    ("Engineering portfolio resume (placeholder)", 12),
    ("", 12),
    ("This file is a placeholder. Replace it with your real resume.", 12),
    ("", 12),
    ("Email: you@example.com", 12),
    ("Focus: engineering, computer science, mathematics,", 12),
    ("robotics, and music.", 12),
    ("", 12),
    ("Experience, projects, and credentials on the website", 12),
    ("are samples for layout only. They are not real", 12),
    ("accomplishments, scores, or certifications.", 12),
]

def esc(text):
    return text.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")

ops = ["BT", "/F1 22 Tf", "72 720 Td", "(%s) Tj" % esc(lines[0][0]), "/F1 12 Tf"]
for text, _size in lines[1:]:
    ops.append("0 -22 Td")
    ops.append("(%s) Tj" % esc(text))
ops.append("ET")
stream = ("\n".join(ops)).encode("latin-1")

objects = [
    b"<< /Type /Catalog /Pages 2 0 R >>",
    b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
    b"<< /Length %d >>\nstream\n" % len(stream) + stream + b"\nendstream",
    b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
]

out = bytearray(b"%PDF-1.4\n")
offsets = [0]
for index, obj in enumerate(objects, start=1):
    offsets.append(len(out))
    out += ("%d 0 obj\n" % index).encode("ascii") + obj + b"\nendobj\n"
xref = len(out)
out += ("xref\n0 %d\n" % (len(objects) + 1)).encode("ascii")
out += b"0000000000 65535 f \n"
for offset in offsets[1:]:
    out += ("%010d 00000 n \n" % offset).encode("ascii")
out += (
    "trailer\n<< /Size %d /Root 1 0 R >>\nstartxref\n%d\n%%%%EOF\n"
    % (len(objects) + 1, xref)
).encode("ascii")

with open("resume-placeholder.pdf", "wb") as handle:
    handle.write(out)
print(len(out))
