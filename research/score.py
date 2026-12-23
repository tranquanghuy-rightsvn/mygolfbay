"""Score niches from Keyword Planner exports in kwp/. Usage: python3 score.py [niche]"""
import csv,statistics,glob,io,os,re,sys
VND=26000
INTENT=re.compile(r"\b(best|review|reviews|vs|top|for|kit|kits|with|under|cheap|affordable|size|sizes|cost|price|small|large|portable|outdoor|indoor|\d+)\b")
QUEST=re.compile(r"^(how|what|which|can|do|does|is|are|why)\b|\b(vs|calculator|size|cost)\b")
NOISE=re.compile(r"\b(near me|used|craigslist|rental|rent|amazon|walmart|costco|home depot|lowes|lowe s|ebay|harbor freight|ikea|target|tractor supply|repair|jobs|facebook|sam s club|aldi|menards|club|lessons|center|centre|bar|spa|gym membership|shop|store|movie|game)\b")
def num(x):
    try:return float(x.replace(",",""))
    except ValueError:return 0.0
def load(p):
    t=open(p,encoding="utf-16").read().split("\n",2)[2]
    # Close variants share identical volume, bids and monthly history: keep one per group.
    seen={}
    for r in csv.DictReader(io.StringIO(t),delimiter="\t"):
        if not r.get("Keyword"):continue
        key=tuple(v for k,v in r.items() if k and (k.startswith("Searches") or "bid" in k or k.startswith("Avg")))
        row=(r["Keyword"],num(r["Avg. monthly searches"]),num(r["Top of page bid (low range)"])/VND,num(r["Top of page bid (high range)"])/VND,r["YoY change"])
        if key not in seen or (INTENT.search(row[0]) and not INTENT.search(seen[key][0])):seen[key]=row
    return list(seen.values())
def main():
    if len(sys.argv)>1:
        rows=[r for r in load(f"kwp/{sys.argv[1]}.tsv") if 200<=r[1]<=5000 and not NOISE.search(r[0]) and INTENT.search(r[0])]
        for r in sorted(rows,key=lambda r:-r[1])[:int(sys.argv[2]) if len(sys.argv)>2 else 60]:print(f"{r[1]:>6.0f} ${r[2]:.2f}-{r[3]:.2f} {r[4]:>6} {r[0]}")
        return
    out=[]
    for p in glob.glob("kwp/*.tsv"):
        a=load(p);lt=[r for r in a if 200<=r[1]<=5000 and not NOISE.search(r[0])]
        it=[r for r in lt if INTENT.search(r[0])];s=sum(r[1] for r in it) or 1
        out.append((os.path.basename(p)[:-4],len(a),sum(r[1] for r in lt),len(it),sum(r[1] for r in it),sum(r[1] for r in it if QUEST.search(r[0])),statistics.median([r[3] for r in it if r[3]] or [0])))
    print(f"{'niche':28}{'ideas':>6}{'longtail':>10}{'#intent':>8}{'intent':>9}{'quest':>8}{'CPCmed':>7}")
    for o in sorted(out,key=lambda o:-o[4]*o[6]):print(f"{o[0]:28}{o[1]:>6}{o[2]:>10.0f}{o[3]:>8}{o[4]:>9.0f}{o[5]:>8.0f}{o[6]:>7.2f}")
main()
