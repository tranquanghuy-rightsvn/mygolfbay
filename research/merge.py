"""Merge several niche exports, dedupe, keep on-topic home golf simulator keywords and total them."""
import re,sys,collections
src=open("score.py").read().rsplit("main()",1)[0];ns={};exec(src,ns)
FILES=[f for f in ("golf_simulator","golf_launch_monitor","golf_hitting_mat","golf_impact_screen","golf_simulator_projector")]
GROUPS=[("launch monitor",r"launch monitor|rapsodo|mlm2|skytrak|r10|r50|bushnell|uneekor|flightscope|mevo|garmin approach|square golf|foresight|gc3|gcquad|trackman|eye xo|swing caddie|voice caddie|full swing kit"),
("simulator",r"simulator|golf sim|gspro|optishot|e6 connect"),("mat",r"golf.*\bmat|hitting mat|\bmats?\b.*golf"),("net",r"golf.*\bnet|\bnet.*golf"),("screen/enclosure",r"impact screen|enclosure|golf screen"),("projector",r"projector")]
BAD=re.compile(r"\b(near|indoor golf (club|shop|center|links|range|lessons)|lounge|topgolf|bar|rental|rent|event|putt(ing)?|video game|xbox|ps5|ps4|pc game|nintendo|switch|wii|android|iphone|apk|mini golf|disc golf|club repair|franchise|jobs|sim 2|iron|driver set)\b")
rows={}
for f in FILES:
    try:
        for r in ns["load"](f"kwp/{f}.tsv"):rows[r[0]]=r
    except FileNotFoundError:print("missing",f)
sig={}
for r in rows.values():sig.setdefault((r[1],round(r[2],4),round(r[3],4),r[4]),r)
g=collections.defaultdict(list)
for r in sig.values():
    if BAD.search(r[0]) or ns["NOISE"].search(r[0]):continue
    for name,p in GROUPS:
        if re.search(p,r[0]):g[name].append(r);break
tot=0
for name,_ in GROUPS:
    rs=g[name];lt=[r for r in rs if 50<=r[1]<=5000];s=sum(r[1] for r in lt);tot+=s
    print(f"\n## {name}: {len(lt)} cum tu dai, {s:.0f}/thang; tu lon: "+", ".join(f"{r[0]} {r[1]:.0f}" for r in sorted(rs,key=lambda r:-r[1])[:3]))
    for r in sorted(lt,key=lambda r:-r[1])[:22]:print(f"{r[1]:>6.0f} ${r[3]:.2f} {r[4]:>6} {r[0]}")
print("\nTONG tu khoa dai:",tot)
