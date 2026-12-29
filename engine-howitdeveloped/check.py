"""python check.py <videoDir> <workDir>: stops the build when a script breaks the channel's rules (29 Dec 2026)."""
import sys,json
V=json.load(open(sys.argv[1]+'/video.json'));T=json.load(open(sys.argv[2]+'/tl.json'))
if V.get('before_rules'):print('check: made before these rules, skipped');sys.exit()
bad=[];words=sum(len(l['text'].split()) for l in V['lines']);first=next((w for w in T['lines'][0]['words'] if w['w'][-1] in '.!?'),T['lines'][0]['words'][-1])
if not 28<=T['dur']<=32:bad.append(f"length {T['dur']:.1f} s, want 28-32 (change speed or pauses)")
if not 65<=words<=80:bad.append(f'{words} words, want 65-80')
if first['b']>2.2:bad.append(f"first sentence ends at {first['b']:.1f} s, want 2 s")
if not V['lines'][-1]['text'].strip().endswith('?'):bad.append('last line is not a question')
if not any(q in V['title'] for q in '?!'):bad.append('title is not a question or a surprise')
print('check:','; '.join(bad) or f"ok, {T['dur']:.1f} s, {words} words");sys.exit(1 if bad else 0)
