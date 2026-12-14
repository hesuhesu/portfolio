import {readdir,readFile} from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
export function version(v){if(!/^\d+(?:\.\d+)*$/.test(v))throw Error('버전은 숫자와 점만 허용');return v.split('.').map(BigInt);}
export function compare(a,b){const x=version(a),y=version(b);for(let i=0;i<Math.max(x.length,y.length);i++){const u=x[i]??0n,v=y[i]??0n;if(u!==v)return u>v?1:-1;}return 0;}
export async function select({root=process.cwd(),project,requestedVersion}={}){
 const dir=path.resolve(root,'docs/rfp');
 const entries=await readdir(dir,{withFileTypes:true});const candidates=[];
 for(const e of entries){if(!e.isFile()||e.name.startsWith('~$'))continue;const m=e.name.match(/^(.+)_rfp_v(\d+(?:\.\d+)*)\.xlsx$/i);if(m)candidates.push({project:m[1],version:m[2],filename:e.name});}
 const projects=[...new Set(candidates.map(c=>c.project))];if(!project){if(projects.length!==1)throw Error('프로젝트명 지정 필요: '+projects.join(', '));project=projects[0];}
 let matches=candidates.filter(c=>c.project===project);
 if(requestedVersion){version(requestedVersion);matches=matches.filter(c=>compare(c.version,requestedVersion)===0);}
 if(!matches.length)throw Error('일치하는 RFP 없음');
 matches.sort((a,b)=>compare(b.version,a.version));const highest=matches.filter(c=>compare(c.version,matches[0].version)===0);
 if(highest.length!==1)throw Error('동일 최고 버전 충돌: '+highest.map(c=>c.filename).join(', '));
 const chosen=highest[0],absolute=path.join(dir,chosen.filename),bytes=await readFile(absolute);
 return {...chosen,path:path.relative(root,absolute).split(path.sep).join('/'),sha256:createHash('sha256').update(bytes).digest('hex'),selection:requestedVersion?'explicit':'latest'};
}
if(process.argv[1] && import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){
 try{const options={};for(let i=2;i<process.argv.length;i+=2){const k=process.argv[i],v=process.argv[i+1];if(!['--root','--project','--version'].includes(k)||!v)throw Error('사용법: node scripts/select-rfp.mjs [--root 경로] [--project 프로젝트] [--version 1.0]');options[k==='--version'?'requestedVersion':k.slice(2)]=v;}console.log(JSON.stringify(await select(options),null,2));}catch(e){console.error(e.message);process.exitCode=1;}
}
