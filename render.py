import sys,json,subprocess,pathlib,concurrent.futures
points=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {plan,stops} from './route.mjs';console.log(JSON.stringify(plan(stops.length-1,0).items))"]))
pathlib.Path('audio').mkdir(exist_ok=True)
def render(p):
    if '--missing' in sys.argv and pathlib.Path(p['audio']).exists():return
    text=(p['title']+'. ' if p['s']!=points[0]['s'] else '')+p['text']
    for _ in range(3):
        if subprocess.run(['edge-tts','--voice','de-DE-KatjaNeural','--text',text,'--write-media',p['audio']],stderr=subprocess.DEVNULL).returncode==0:break
    subprocess.run(['ffmpeg','-v','error','-i',p['audio'],'-f','null','-'],check=True)
with concurrent.futures.ThreadPoolExecutor(5) as pool:list(pool.map(render,points))
