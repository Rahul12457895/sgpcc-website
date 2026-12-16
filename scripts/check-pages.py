"""Check the generated HTML and sitemap without network requests."""
from pathlib import Path
from urllib.parse import urlsplit
from html.parser import HTMLParser
from collections import Counter
import re
class Page(HTMLParser):
 def __init__(self):
  super().__init__()
  self.meta={}
  self.links=[]
  self.h1=0
  self.title=''
  self.in_title=False
 def handle_starttag(self,t,attrs):
  d=dict(attrs)
  if t=='title':self.in_title=True
  if t=='h1':self.h1+=1
  if t=='meta':self.meta[d.get('name')]=d.get('content')
  if t=='link' and d.get('rel')=='canonical':self.meta['canonical']=d['href']
  if t=='a' and d.get('href','').startswith('/'):self.links.append(urlsplit(d['href']).path)
 def handle_data(self,s):
  if self.in_title:self.title+=s
 def handle_endtag(self,t):
  if t=='title':self.in_title=False
root=Path('.next/server/app')
origin='https://www.sgpcc.in'
urls=re.findall('<loc>(.*?)</loc>',(root/'sitemap.xml.body').read_text())
paths={urlsplit(url).path for url in urls}
issues=[]
titles=Counter()
descs=Counter()
for route in sorted(paths):
 p=Page()
 file=root/((route.lstrip('/') or 'index')+'.html')
 if not file.exists():issues.append((route,'no HTML'));continue
 p.feed(file.read_text())
 titles[p.title]+=1
 descs[p.meta.get('description')]+=1
 if p.h1!=1 or not p.title or not p.meta.get('description') or 'noindex' in p.meta.get('robots','') or p.meta.get('canonical') not in [origin+route,origin if route=='/' else '-']:issues.append((route,p.h1,p.meta.get('canonical')))
 for link in set(p.links)-paths-{'/search','/projects'}:
  if not (Path('public')/link.lstrip('/')).exists():issues.append((route,link))
for field,c in [('title',titles),('description',descs)]:
 issues.extend((field,v) for v,n in c.items() if n>1)
print(len(urls),'sitemap URLs',len(paths),'unique paths',len(issues),'issues',issues[:6])
if issues or len(paths)!=len(urls):raise SystemExit(1)
