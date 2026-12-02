"""Read-only Project 100 publication guard. Never changes identity or credentials."""
from pathlib import Path
import subprocess, sys, json, os, re
ROOT=Path('/Users/davidnkairu/Developer/Project100')
OWNER='davidkairu1999'; NAME='David Kairu'; EMAIL='362967615+davidkairu1999@users.noreply.github.com'
def run(*args):
 r=subprocess.run(args,cwd=project,capture_output=True,text=True)
 if r.returncode: raise RuntimeError('Read-only verification failed: '+args[0]+' '+args[1])
 return r.stdout.strip()
def optional(*args):
 r=subprocess.run(args,cwd=project,capture_output=True,text=True)
 if r.returncode not in (0,1):raise RuntimeError('Configuration inspection failed')
 return r.stdout.strip()
project=Path(sys.argv[1]).resolve(strict=True)
expected=sys.argv[2]
assert project.parent==ROOT and re.fullmatch(r'(0[23][0-9]-[a-z-]+|000-professional-portfolio|project100-index)',project.name)
assert expected==('davidkairu1999.github.io' if project.name=='000-professional-portfolio' else project.name)
assert run('pwd','-P')==str(project)
assert run('gh','api','user','--jq','.login')==OWNER
assert Path(run('git','rev-parse','--show-toplevel')).resolve()==project
assert Path(run('git','rev-parse','--absolute-git-dir')).resolve()==project/'.git'
assert run('git','config','user.name')==NAME and run('git','config','user.email')==EMAIL
for kind in ('AUTHOR','COMMITTER'):
 ident=run('git','var','GIT_'+kind+'_IDENT');assert ident.startswith(NAME+' <'+EMAIL+'> ')
for k in ('GIT_DIR','GIT_WORK_TREE','GIT_COMMON_DIR','GIT_INDEX_FILE','GIT_OBJECT_DIRECTORY','GIT_ALTERNATE_OBJECT_DIRECTORIES'):
 assert not os.environ.get(k),'Git redirection override exists: '+k
assert not optional('git','config','--get-regexp',r'^url\..*\.(insteadof|pushinsteadof)$'),'URL rewrite needs inspection'
remotes=run('git','remote').splitlines()
# Inspect the full remote listing without displaying potentially credential-bearing URLs.
run('git','remote','-v')
allowed={'https://github.com/'+OWNER+'/'+expected+'.git','https://github.com/'+OWNER+'/'+expected,'git@github.com:'+OWNER+'/'+expected+'.git'}
for remote in remotes:
 for mode in ('fetch','push'):
  args=['git','remote','get-url']+(['--push'] if mode=='push' else [])+['--all',remote]
  urls=run(*args).splitlines();assert urls and all(u in allowed for u in urls),'Unexpected remote destination; withheld for credential safety'
branch=run('git','branch','--show-current');assert branch=='main'
for key in ['remote.pushDefault','branch.'+branch+'.pushRemote','branch.'+branch+'.remote']:
 val=optional('git','config','--get',key);assert not val or val in remotes,'Unexpected effective push remote'
if remotes:
 info=json.loads(run('gh','api','repos/'+OWNER+'/'+expected))
 assert info['owner']['login']==OWNER and info['name']==expected
 print('API owner:',OWNER,'visibility:',info['visibility'])
else:
 print('Remote absent as expected before creation. Explicit intended owner/destination:',OWNER+'/'+expected)
print('PASS account, physical root and metadata, effective author and committer, URL rewrites and effective fetch/push destinations:',project.name)
print('Identity:',NAME,'<'+EMAIL+'>; branch:',branch,'remotes:',','.join(remotes) or 'none')
