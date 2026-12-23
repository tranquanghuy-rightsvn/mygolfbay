#!/bin/zsh
# Copy pending Keyword Planner downloads into kwp/, named by the first keyword (the seed).
cd "${0:A:h}/kwp"
for f in ~/Downloads/.com.google.Chrome.*(N) ~/Downloads/Keyword\ Stats*(N); do
  t=$(iconv -f UTF-16 -t UTF-8 "$f" 2>/dev/null) || continue
  [[ "$t" == Keyword\ Stats* ]] || continue
  s=$(print -r -- "$t" | sed -n 4p | cut -f1 | tr ' ' '_' | tr -cd 'a-z0-9_-')
  [[ -n "$s" ]] && cp "$f" "$s.tsv"
done
wc -c *.tsv
