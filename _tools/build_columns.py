#!/usr/bin/env python3
"""コラム記事(_columns/*.md)から column/ 以下のHTMLとsitemap.xmlを作る。

記事ファイルの形式:
---
slug: instagram-only
title: 記事タイトル
description: 検索結果に出る説明(120字前後)
date: 2026-12-03
---
本文(## 見出し / ### 小見出し / - 箇条書き / 空行で段落)

使い方: python3 _tools/build_columns.py
"""
import html
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "_columns"
OUT = ROOT / "column"
BASE = "https://kabumarufuku-cpu.github.io"
GA = "G-219ZP9QQNQ"
LINE = "https://line.me/R/ti/p/@201iginr"

HEAD = """<!doctype html>
<html lang="ja">
<head>
<script async src="https://www.googletagmanager.com/gtag/js?id={ga}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments);}}gtag('js',new Date());gtag('config','{ga}');</script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{url}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#fffaf2">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta property="og:type" content="{ogtype}"><meta property="og:locale" content="ja_JP"><meta property="og:site_name" content="アップメンテナンス">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}"><meta property="og:image" content="{base}/ogp.png">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="{base}/ogp.png">
<script type="application/ld+json">{ld}</script>
<link rel="manifest" href="/manifest.webmanifest">
<script type="speculationrules">{{"prefetch":[{{"where":{{"href_matches":"/*"}},"eagerness":"moderate"}}]}}</script>
<script>document.addEventListener('click',function(e){{var a=e.target.closest&&e.target.closest('a[href]');if(!a||typeof gtag!=='function')return;var h=a.href;if(/line\\.me/.test(h))gtag('event','generate_lead',{{method:'line',link_url:h}});else if(/coconala\\.com/.test(h))gtag('event','generate_lead',{{method:'coconala',link_url:h}});}});</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700;900&amp;display=swap" rel="stylesheet">
<style>
@view-transition{{navigation:auto}}
.share{{margin-top:28px;padding:10px 18px;border-radius:999px;border:1px solid #1b2a4130;background:#fff;font:inherit;font-weight:700;cursor:pointer}}
body{{margin:0;background:#fffaf2;color:#1b2a41;font-family:'Noto Sans JP',sans-serif;line-height:1.9}}
a{{color:#0a7fc4}}
header,footer{{padding:16px max(5vw,16px);display:flex;gap:16px;align-items:center;flex-wrap:wrap}}
header{{border-bottom:1px solid #1b2a4114;background:#fff}}
header a{{text-decoration:none;color:#1b2a41;font-weight:700}}
header nav{{margin-left:auto;display:flex;gap:18px;font-size:14px}}
main{{max-width:760px;margin:auto;padding:40px 20px 64px}}
.crumb{{font-size:13px;color:#51627a}}
h1{{font-size:clamp(26px,4.4vw,36px);line-height:1.4;margin:12px 0 8px}}
h2{{font-size:22px;margin:44px 0 10px;padding-left:12px;border-left:5px solid #0a7fc4;line-height:1.5}}
h3{{font-size:18px;margin:28px 0 6px}}
.date{{color:#51627a;font-size:14px}}
.lead{{background:#fff;border:1px solid #1b2a4114;border-radius:14px;padding:18px 22px}}
ul{{padding-left:1.3em}}
.cta{{margin-top:48px;background:#1b2a41;color:#fff;border-radius:18px;padding:28px}}
.cta h2{{border:0;padding:0;margin:0 0 8px;color:#fff}}
.cta a.btn{{display:inline-block;margin:10px 10px 0 0;padding:12px 22px;border-radius:999px;background:#ff6a3d;color:#14090a;font-weight:900;text-decoration:none}}
.cta a.sub{{background:#fff;color:#1b2a41}}
.cards{{display:grid;gap:16px;margin-top:24px}}
.card{{display:block;background:#fff;border:1px solid #1b2a4114;border-radius:14px;padding:18px 22px;text-decoration:none;color:#1b2a41}}
.card b{{display:block;font-size:18px;line-height:1.5}}
.card span{{font-size:14px;color:#51627a}}
.related{{margin-top:40px}}
footer{{border-top:1px solid #1b2a4114;font-size:13px;color:#51627a}}
</style>
</head>
<body>
<header><a href="/">アップメンテナンス</a><nav><a href="/#sample">見本</a><a href="/hp/">HP制作</a><a href="/lp/">LP制作</a><a href="/#price">料金</a><a href="/column/">お店のWebコラム</a><a href="/#contact">相談する</a></nav></header>
"""

FOOT = """<footer><span>© アップメンテナンス(丸福)</span><a href="/">トップ</a><a href="/column/">コラム一覧</a><a href="{line}">公式LINE @201iginr</a></footer>
</body>
</html>
"""

CTA = """<section class="cta">
<h2>お店のホームページ、見本を無料でお作りします</h2>
<p>アップメンテナンスは、小さなお店のホームページ・LPを作っています。作る前に、お店に合わせた見本ページを無料でお見せします。見てから決めていただければ大丈夫です。</p>
<a class="btn" href="{line}">公式LINEで相談する</a><a class="btn sub" href="/#price">料金の目安を見る</a><a class="btn sub" href="/works/ikiteru-hp/">見本を触ってみる</a>
</section>
"""


SHARE = """<button class="share" type="button" onclick="(function(b){var d={title:document.title,url:location.href};if(navigator.share){navigator.share(d).catch(function(){});}else if(navigator.clipboard){navigator.clipboard.writeText(location.href);b.textContent='URLをコピーしました';}if(typeof gtag==='function')gtag('event','share',{method:navigator.share?'web_share':'copy'});})(this)">この記事をシェアする</button>
"""


def parse(path):
    text = path.read_text(encoding="utf-8")
    m = re.match(r"---\n(.*?)\n---\n(.*)", text, re.S)
    meta = dict(line.split(": ", 1) for line in m.group(1).splitlines() if ": " in line)
    meta["body"] = m.group(2).strip()
    return meta


def inline(s):
    s = html.escape(s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"\[(.+?)\]\((/[^)]*|https?://[^)]*)\)", r'<a href="\2">\1</a>', s)
    return s


def md(body):
    out, para, items = [], [], []

    def flush():
        if para:
            out.append("<p>" + inline("".join(para)) + "</p>")
            para.clear()
        if items:
            out.append("<ul>" + "".join("<li>" + inline(i) + "</li>" for i in items) + "</ul>")
            items.clear()

    for line in body.splitlines():
        s = line.rstrip()
        if not s:
            flush()
        elif s.startswith("### "):
            flush(); out.append("<h3>" + inline(s[4:]) + "</h3>")
        elif s.startswith("## "):
            flush(); out.append("<h2>" + inline(s[3:]) + "</h2>")
        elif s.startswith("- "):
            if para:
                out.append("<p>" + inline("".join(para)) + "</p>"); para.clear()
            items.append(s[2:])
        else:
            if items:
                flush()
            para.append(s)
    flush()
    return "\n".join(out)


def page(title, desc, url, ld, ogtype, inner):
    return (HEAD.format(ga=GA, title=html.escape(title), desc=html.escape(desc), url=url,
                        base=BASE, ld=json.dumps(ld, ensure_ascii=False), ogtype=ogtype)
            + "<main>\n" + inner + "\n</main>\n" + FOOT.format(line=LINE))


def main():
    posts = sorted((parse(p) for p in SRC.glob("*.md")), key=lambda p: p["date"], reverse=True)
    for p in posts:
        url = f"{BASE}/column/{p['slug']}/"
        others = [o for o in posts if o["slug"] != p["slug"]][:3]
        related = "".join(
            f'<a class="card" href="/column/{o["slug"]}/"><b>{html.escape(o["title"])}</b><span>{html.escape(o["description"])}</span></a>'
            for o in others)
        ld = {"@context": "https://schema.org", "@graph": [
            {"@type": "Article", "headline": p["title"], "description": p["description"],
             "datePublished": p["date"], "dateModified": p["date"], "mainEntityOfPage": url,
             "image": f"{BASE}/ogp.png",
             "author": {"@type": "Organization", "name": "アップメンテナンス", "url": BASE + "/"},
             "publisher": {"@id": BASE + "/#org"}},
            {"@type": "BreadcrumbList", "itemListElement": [
                {"@type": "ListItem", "position": 1, "name": "トップ", "item": BASE + "/"},
                {"@type": "ListItem", "position": 2, "name": "お店のWebコラム", "item": BASE + "/column/"},
                {"@type": "ListItem", "position": 3, "name": p["title"], "item": url}]}]}
        inner = (f'<div class="crumb"><a href="/">トップ</a> › <a href="/column/">お店のWebコラム</a></div>'
                 f'<h1>{html.escape(p["title"])}</h1><div class="date">{p["date"]} ・ アップメンテナンス</div>'
                 + md(p["body"]) + SHARE + CTA.format(line=LINE)
                 + (f'<section class="related"><h2>ほかのコラム</h2><div class="cards">{related}</div></section>' if related else ""))
        d = OUT / p["slug"]
        d.mkdir(parents=True, exist_ok=True)
        (d / "index.html").write_text(page(p["title"] + "｜アップメンテナンス", p["description"], url, ld, "article", inner), encoding="utf-8")

    cards = "".join(
        f'<a class="card" href="/column/{p["slug"]}/"><b>{html.escape(p["title"])}</b><span>{p["date"]} ・ {html.escape(p["description"])}</span></a>'
        for p in posts)
    idx_url = BASE + "/column/"
    ld = {"@context": "https://schema.org", "@type": "CollectionPage", "name": "お店のWebコラム", "url": idx_url}
    inner = ('<div class="crumb"><a href="/">トップ</a></div><h1>お店のWebコラム</h1>'
             '<p class="lead">飲食店・美容室・小売店など、小さなお店のホームページ、Googleマップ、SNS集客について、すぐに使える話をまとめています。</p>'
             f'<div class="cards">{cards}</div>' + CTA.format(line=LINE))
    OUT.mkdir(exist_ok=True)
    (OUT / "index.html").write_text(page("お店のWebコラム｜小さなお店のホームページ・集客の話｜アップメンテナンス",
                                         "飲食店・美容室・小売店など小さなお店向けに、ホームページ、Googleマップ、SNS集客のコツをまとめたコラムです。",
                                         idx_url, ld, "website", inner), encoding="utf-8")

    newest = posts[0]["date"] if posts else ""
    urls = [(BASE + "/", newest), (BASE + "/hp/", "2026-12-11"), (BASE + "/lp/", "2026-12-11"), (BASE + "/support/", "2026-12-11"), (BASE + "/ai/", "2026-12-11"), (BASE + "/works/ikiteru-hp/", "2026-12-03"), (idx_url, newest)]
    urls += [(f"{BASE}/column/{p['slug']}/", p["date"]) for p in posts]
    sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    sm += [f"<url><loc>{u}</loc><lastmod>{d}</lastmod></url>" for u, d in urls]
    sm.append("</urlset>")
    (ROOT / "sitemap.xml").write_text("\n".join(sm) + "\n", encoding="utf-8")
    print(f"built {len(posts)} posts")


if __name__ == "__main__":
    main()
