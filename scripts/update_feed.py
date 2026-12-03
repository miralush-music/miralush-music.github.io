#!/usr/bin/env python3
"""미라러쉬 홈페이지(/home/) 피드 갱신 스크립트.

유튜브 채널의 업로드 피드(긴 영상 / 쇼츠)에서 최신 3개씩 읽어
home/feeds.json 에 저장한다. 표준 라이브러리만 사용한다.

사용법:
    python3 scripts/update_feed.py
"""

import json
import os
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone

CHANNEL_ID = "UCgnHQRI9vj3aeHMTiwuh2kw"
VIDEOS_FEED = "https://www.youtube.com/feeds/videos.xml?playlist_id=UULFgnHQRI9vj3aeHMTiwuh2kw"
SHORTS_FEED = "https://www.youtube.com/feeds/videos.xml?playlist_id=UUSHgnHQRI9vj3aeHMTiwuh2kw"

LIMIT = 3
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_PATH = os.path.join(ROOT, "home", "feeds.json")

NS = {
    "atom": "http://www.w3.org/2005/Atom",
    "yt": "http://www.youtube.com/xml/schemas/2015",
    "media": "http://search.yahoo.com/mrss/",
}

UA = "Mozilla/5.0 (compatible; MiraLushFeedBot/1.0)"


def fetch(url, retries=3):
    last_error = None
    for attempt in range(retries):
        request = urllib.request.Request(url, headers={"User-Agent": UA})
        try:
            with urllib.request.urlopen(request, timeout=30) as response:
                return response.read()
        except (urllib.error.URLError, urllib.error.HTTPError, TimeoutError, OSError) as error:
            last_error = error
            print("fetch failed (%d/%d): %s (%s)" % (attempt + 1, retries, url, error),
                  file=sys.stderr)
    raise SystemExit("could not fetch feed: %s (%s)" % (url, last_error))


def thumb_exists(video_id, name):
    url = "https://i.ytimg.com/vi/%s/%s.jpg" % (video_id, name)
    request = urllib.request.Request(url, method="HEAD", headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(request, timeout=15) as response:
            return response.status == 200 and int(response.headers.get("Content-Length") or 0) > 5000
    except Exception:
        return False


def pick_thumb(video_id, is_short):
    """쇼츠는 세로 원본(oar2)을 우선 쓰고, 없으면 hq720 → hqdefault 순으로 떨어진다."""
    candidates = ["oar2", "hq720", "hqdefault"] if is_short else ["hq720", "maxresdefault", "hqdefault"]
    for name in candidates:
        if thumb_exists(video_id, name):
            return "https://i.ytimg.com/vi/%s/%s.jpg" % (video_id, name)
    return "https://i.ytimg.com/vi/%s/hqdefault.jpg" % video_id


def parse_feed(xml_bytes, is_short):
    root = ET.fromstring(xml_bytes)
    items = []
    for entry in root.findall("atom:entry", NS):
        video_id = entry.findtext("yt:videoId", default="", namespaces=NS).strip()
        if not video_id:
            continue
        title = (entry.findtext("atom:title", default="", namespaces=NS) or "").strip()
        title = " ".join(title.split())
        published = (entry.findtext("atom:published", default="", namespaces=NS) or "").strip()
        link = "https://www.youtube.com/shorts/%s" % video_id if is_short \
            else "https://www.youtube.com/watch?v=%s" % video_id
        items.append({
            "id": video_id,
            "title": title,
            "url": link,
            "published": published,
        })
    # 최신순 정렬 후 상위 3개
    items.sort(key=lambda item: item["published"], reverse=True)
    items = items[:LIMIT]
    for item in items:
        item["thumb"] = pick_thumb(item["id"], is_short)
    return items


def load_existing():
    try:
        with open(OUT_PATH, encoding="utf-8") as handle:
            return json.load(handle)
    except (OSError, ValueError):
        return None


def main():
    videos = parse_feed(fetch(VIDEOS_FEED), is_short=False)
    shorts = parse_feed(fetch(SHORTS_FEED), is_short=True)

    if not videos or not shorts:
        raise SystemExit("feed returned no entries (videos=%d, shorts=%d)" % (len(videos), len(shorts)))

    previous = load_existing()
    updated_at = datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")
    # 내용이 그대로면 updatedAt을 그대로 둔다 → 매시간 의미 없는 커밋이 생기지 않는다.
    if isinstance(previous, dict) \
            and previous.get("videos") == videos \
            and previous.get("shorts") == shorts \
            and previous.get("updatedAt"):
        updated_at = previous["updatedAt"]

    data = {
        "videos": videos,
        "shorts": shorts,
        "updatedAt": updated_at,
    }

    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    with open(OUT_PATH, "w", encoding="utf-8") as handle:
        json.dump(data, handle, ensure_ascii=False, indent=2)
        handle.write("\n")

    print("wrote %s" % OUT_PATH)
    print("videos: %d, shorts: %d" % (len(videos), len(shorts)))
    for item in videos:
        print("  [영상] %s | %s" % (item["id"], item["title"]))
    for item in shorts:
        print("  [쇼츠] %s | %s" % (item["id"], item["title"]))


if __name__ == "__main__":
    main()
