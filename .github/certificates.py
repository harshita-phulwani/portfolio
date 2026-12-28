"""Lists the certificates in a folder: writes index.json (used by the website) and README.md.

Microsoft and AWS certificates are read from the PDF. For others, the name and issuer come from
the file name. Details corrected by hand in index.json are kept until that file changes.
"""
import hashlib
import json
import re
import subprocess
import sys
from datetime import datetime
from pathlib import Path

TYPES = {'.pdf', '.png', '.jpg', '.jpeg', '.webp'}
AWS = 'Amazon Web Services'
ISSUERS = {
    'microsoft': 'Microsoft', 'azure': 'Microsoft', 'aws': AWS, 'amazon': AWS, 'ibm': 'IBM', 'google': 'Google',
    'gcp': 'Google Cloud', 'coursera': 'Coursera', 'udemy': 'Udemy', 'oracle': 'Oracle', 'github': 'GitHub',
    'deeplearning': 'DeepLearning.AI', 'nvidia': 'NVIDIA', 'linkedin': 'LinkedIn Learning', 'hackerrank': 'HackerRank',
    'meta': 'Meta', 'databricks': 'Databricks', 'cisco': 'Cisco', 'nptel': 'NPTEL', 'infosys': 'Infosys',
}
CAPITALS = {'ai', 'ml', 'aws', 'ibm', 'sql', 'api', 'nlp', 'llm', 'gcp', 'ci', 'cd', 'ui', 'ux', 'iot'}
SMALL = {'with', 'and', 'for', 'of', 'the', 'in', 'to', 'on', 'a', 'an'}
SPECIAL = {'devops': 'DevOps', 'genai': 'GenAI', 'mlops': 'MLOps', 'javascript': 'JavaScript', 'github': 'GitHub'}
DATE = r'(?:January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, \d{4}'


def read_text(path):
    if path.suffix.lower() != '.pdf':
        return ''
    try:
        result = subprocess.run(['pdftotext', '-layout', '-l', '2', str(path), '-'], capture_output=True, timeout=30)
        return result.stdout.decode('utf-8', 'ignore')
    except subprocess.TimeoutExpired:
        return ''


def iso(date):
    return datetime.strptime(date, '%B %d, %Y').strftime('%Y-%m-%d') if date else ''


def first(pattern, text):
    found = re.search(pattern, text)
    return re.sub(r'\s+', ' ', found.group(1)).strip() if found else ''


def title(words):
    def one(i, w):
        low = w.lower()
        if low in SPECIAL:
            return SPECIAL[low]
        if low in CAPITALS:
            return w.upper()
        if low in SMALL and i:
            return low
        return w if re.search('[A-Z]', w) else w.capitalize()
    return ' '.join(one(i, w) for i, w in enumerate(words))


def from_name(stem):
    """'coursera-deep-learning' -> Coursera, Deep Learning. Unknown issuers stay empty, never guessed."""
    words = [w for w in re.split(r'[\s_-]+', stem) if w]
    issuer = ISSUERS.get(words[0].lower(), '') if words else ''
    if issuer and len(words) > 1 and words[0].lower() != 'azure':
        words = words[1:]
    return title(words) or stem, issuer


def describe(path):
    text = read_text(path)
    dates = re.findall(DATE, text)
    name = first(r'Microsoft Certified: *([^\n]+)', text)
    if name:
        return {
            'name': name, 'issuer': 'Microsoft',
            'earned': iso(first(rf'Earned on: *({DATE})', text)), 'expires': iso(first(rf'Expires on: *({DATE})', text)),
            'verify': first(r'(https://learn\.microsoft\.com/[^\s?]+)', text),
        }
    name = first(r'(AWS Certified (?:[^\n]*- *\r?\n\s*)?[^\n]+)', text)  # long names wrap after a dash
    if name:
        return {
            'name': name, 'issuer': AWS,
            'earned': iso(dates[0]) if dates else '', 'expires': iso(dates[1]) if len(dates) > 1 else '',
            'verify': 'https://aws.amazon.com/verification',
        }
    name, issuer = from_name(path.stem)
    return {'name': name, 'issuer': issuer, 'earned': '', 'expires': '', 'verify': ''}


def readme(items):
    def cell(value):
        return value.replace('|', '\\|') or '-'

    def day(value):
        return f"{int(value[8:])} {datetime.strptime(value, '%Y-%m-%d'):%b %Y}" if value else '-'

    lines = ['# Certificates', '', '| Certificate | Issuer | Earned | Expires | Check it |', '| --- | --- | --- | --- | --- |']
    for c in items:
        check = f"[Verify]({c['verify']})" if c['verify'] else '-'
        lines.append(f"| [{cell(c['name'])}](<{c['file']}>) | {cell(c['issuer'])} | {day(c['earned'])} | {day(c['expires'])} | {check} |")
    return '\n'.join([*lines, '', HELP])


HELP = """AWS certificates are checked with the validation number printed on each PDF.

## Adding a new certificate

1. Open this folder on GitHub and choose **Add file**, then **Upload files**.
2. Drop in the PDF and commit to `main`. Everything here is public.

That's all. Within about 10 minutes it is in the table above and on the website.

- Microsoft and AWS certificates are read from the PDF, so any file name works.
- Name others `issuer-certificate-name.pdf`, such as `coursera-deep-learning.pdf`.
- To correct a name, issuer or date, edit `index.json`. This page is written from it.
- To remove one, delete its file here, and also delete it in the website's admin if it is listed there.
"""


def main(folder):
    index = folder / 'index.json'
    known = json.loads(index.read_text('utf-8')) if index.exists() else []
    by_sha = {c['sha']: c for c in known}
    items = []
    for path in sorted(p for p in folder.iterdir() if p.suffix.lower() in TYPES):
        sha = hashlib.sha256(path.read_bytes()).hexdigest()[:16]
        details = by_sha.get(sha) or describe(path)
        items.append({**details, 'file': path.name, 'sha': sha})
    items.sort(key=lambda c: c['name'])
    items.sort(key=lambda c: c['earned'], reverse=True)  # newest first
    index.write_text(json.dumps(items, indent=2, ensure_ascii=False) + '\n', 'utf-8', newline='\n')
    (folder / 'README.md').write_text(readme(items), 'utf-8', newline='\n')
    for c in items:
        print(f"{c['file']}: {c['name']} | {c['issuer'] or 'issuer unknown'} | {c['earned']} | {c['expires']}")


if __name__ == '__main__':
    sys.stdout.reconfigure(errors='replace')
    main(Path(sys.argv[1]))
