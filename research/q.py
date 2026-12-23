"""List informational/tool-like keywords in given niches: python3 q.py niche..."""
import re,sys,importlib.util
sys_argv=sys.argv[1:];sys.argv=["x"]
src=open("score.py").read().rsplit("main()",1)[0];ns={};exec(src,ns)
P=re.compile(r"\b(how|what|size|sizing|dimensions|height|space|room|calculator|cost|vs|requirements|electrical|installation|install|much|difference|plans|diy|person|bedroom|gpm|grain|sq)\b")
for n in sys_argv:
    print("##",n)
    for r in sorted([r for r in ns["load"](f"kwp/{n}.tsv") if r[1]>=70 and P.search(r[0]) and not ns["NOISE"].search(r[0])],key=lambda r:-r[1])[:45]:print(f"{r[1]:>6.0f} ${r[3]:.2f} {r[4]:>6} {r[0]}")
