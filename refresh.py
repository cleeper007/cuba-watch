import json, urllib.request, email.utils, datetime, xml.etree.ElementTree as ET
from pathlib import Path
p=Path('docs/news.js')
prefix='window.feed = '
old=json.loads(p.read_text()[len(prefix):])
today=datetime.datetime.now(datetime.timezone.utc)
items=[]
for q in ['Cuba','SOUTHCOM+OR+%22Southern+Command%22']:
    url='https://news.google.com/rss/search?q='+q+'+when:7d&hl=en-US&gl=US&ceid=US:en'
    root=ET.fromstring(urllib.request.urlopen(url,timeout=30).read())
    for i in root.findall('.//item'):
        source=i.findtext('source','')
        if source not in ['Reuters','AP News','BBC','BBC News','CNN','ABC News','NBC News','CBS News','NPR','The Guardian','Al Jazeera','U.S. Southern Command','Miami Herald','France 24','PBS']:continue
        link=i.findtext('link','')
        date=email.utils.parsedate_to_datetime(i.findtext('pubDate'))
        title=i.findtext('title','').removesuffix(' - '+source)
        if link.startswith('https://news.google.com/') and date<=today and title:
            items.append([date.date().isoformat(),source,title,link])
if not items: raise SystemExit('No eligible results; snapshot retained')
seen=set()
rows=[]
for row in sorted(items+old['items'],key=lambda r:r[0],reverse=True):
    key=row[2].lower()
    if key not in seen:rows.append(row)
    seen.add(key)
p.write_text(prefix+json.dumps(dict(updated=today.isoformat(timespec='minutes'),items=rows[:20]),indent=2)+'\n')
