"""python voice.py <videoDir> <workDir>: voice lines -> workDir/voice.wav and workDir/tl.json. KOKORO_DIR holds the model files."""
import sys,os,json,hashlib,numpy as np,soundfile as sf
vd,wd=sys.argv[1:3];os.makedirs(wd+'/cache',exist_ok=True)
V=json.load(open(vd+'/video.json'));M=os.environ['KOKORO_DIR'];K=None;SR=24000
VOICE={'narrator':'am_liam','sam':'am_puck'}
t=0.0;out=[];lines=[]
for L in V['lines']:
    SAY=L.get('say',L['text'])  # optional spoken form, e.g. "seven eighty-seven"
    key=hashlib.sha1(json.dumps([SAY,VOICE[L['who']],V['speed']]).encode()).hexdigest()[:16];f=f'{wd}/cache/{key}.wav'
    if not os.path.exists(f):
        if K is None:
            from kokoro_onnx import Kokoro;K=Kokoro(M+'/kokoro-v1.0.onnx',M+'/voices-v1.0.bin')
        a,_=K.create(SAY,voice=VOICE[L['who']],speed=V['speed'],lang='en-us');i=np.where(np.abs(a)>.01)[0];sf.write(f,a[max(0,i[0]-240):i[-1]+1200],SR)
    a,_=sf.read(f,dtype='float32');d=len(a)/SR;ws=L['text'].split()
    n=[len(w)+(4 if w[-1] in '.!?,' else 1) for w in ws];T=sum(n);q=t;W=[]
    for w,k in zip(ws,n):W.append({'w':w,'a':round(q,3),'b':round(q+d*k/T,3)});q+=d*k/T
    G=[];s=0
    for i,w in enumerate(ws):
        if i-s==2 or w[-1] in '.!?,' or i==len(ws)-1 or len(' '.join(ws[s:i+2]))>17:G.append([s,i]);s=i+1
    lines.append({'who':L['who'],'text':L['text'],'t0':round(t,3),'t1':round(t+d,3),'words':W,'groups':G})
    out+=[a,np.zeros(int(SR*L['pause']),'float32')];t+=d+int(SR*L['pause'])/SR
sf.write(wd+'/voice.wav',np.concatenate(out),SR)
json.dump({'fps':30,'dur':round(t,3),'lines':lines},open(wd+'/tl.json','w'),indent=1);print('length',round(t,2));[print(l['t0'],l['t1'],l['text']) for l in lines]
