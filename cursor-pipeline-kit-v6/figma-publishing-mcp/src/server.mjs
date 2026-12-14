import readline from 'node:readline';
import {target,spec,analyze,api} from './core.mjs';
const definitions=[
 ['figma_get_pages','파일의 페이지/최상위 프레임 목록. depth=2로 범위를 좁힌다.',false],
 ['figma_get_frame','프레임 원본 subtree와 컴포넌트/스타일 메타데이터.',true],
 ['publishing_generate_spec','UI 명세, 디자인 토큰, 컴포넌트/이미지 후보. 의미/반응형은 추론임.',true],
 ['figma_render_nodes','지정 노드의 PNG/SVG export URL. 영구 URL이 아니므로 즉시 다운로드.',true],
 ['figma_get_image_fills','imageRef -> 원본 이미지 URL 매핑.',false],
 ['figma_get_variables','로컬 변수 API. 플랜/권한/스코프 제한은 오류로 반환.',false]
];
const tools=definitions.map(([name,description,requiresNode])=>({name,description,inputSchema:{type:'object',properties:{file:{type:'string',description:'Figma URL 또는 file key'},nodeId:{type:'string'},format:{type:'string',enum:['png','svg']},scale:{type:'number',minimum:0.1,maximum:4}},required:requiresNode?['file']:['file'],additionalProperties:false},annotations:{readOnlyHint:true,destructiveHint:false,openWorldHint:true}}));
async function call(name,a){
 if(!definitions.some(d=>d[0]===name))throw Error('Unknown tool');
 if(!a || typeof a.file!=='string')throw Error('file은 필수 문자열');
 const {key,nodeId}=target(a.file,a.nodeId);
 const requireNode=definitions.find(d=>d[0]===name)[2];if(requireNode&&!nodeId)throw Error('프레임 nodeId 또는 node-id 포함 URL 필요');
 if(name==='figma_get_pages'){const d=await api(`files/${key}`,{depth:2});return {name:d.name,pages:d.document.children,version:d.version};}
 if(name==='figma_get_image_fills')return api(`files/${key}/images`);
 if(name==='figma_get_variables')return api(`files/${key}/variables/local`);
 if(name==='figma_render_nodes'){
 const format=a.format||'png',scale=a.scale??1;
 if(!['png','svg'].includes(format)||typeof scale!=='number'||scale<0.1||scale>4)throw Error('format/scale 범위 오류');
 return api(`images/${key}`,{ids:nodeId,format,scale});}
 const d=await api(`files/${key}/nodes`,{ids:nodeId});
 const n=d.nodes?.[nodeId];if(!n?.document)throw Error('프레임을 찾지 못했습니다');
 if(name==='figma_get_frame')return {version:d.version,...n};
 return {schemaVersion:1,source:{fileKey:key,nodeId,version:d.version},ui:spec(n.document),...analyze(n.document),styles:n.styles,componentMetadata:n.components,warnings:['semanticCandidate는 이름 기반 추론이며 HTML 역할을 확정하지 않음','변수 실제 값은 figma_get_variables 권한이 있어야 해석 가능','이미지/폰트는 다운로드 및 사용 권한 확인 필요']};
}
const versions=['2025-11-25','2025-06-18','2025-03-26','2024-11-05'];
let initialized=false;
async function handle(m){
 if(m.id===undefined)return;
 if(m.jsonrpc!=='2.0'||typeof m.method!=='string')return {error:{code:-32600,message:'Invalid Request'}};
 if(m.method==='initialize'){initialized=true;return {result:{protocolVersion:versions.includes(m.params?.protocolVersion)?m.params.protocolVersion:versions[0],capabilities:{tools:{}},serverInfo:{name:'figma-publishing-mcp',version:'0.1.0'}}};}
 if(m.method==='ping')return {result:{}};
 if(!initialized)return {error:{code:-32002,message:'Initialize first'}};
 if(m.method==='tools/list')return {result:{tools}};
 if(m.method==='tools/call'){try{const data=await call(m.params?.name,m.params?.arguments);return {result:{content:[{type:'text',text:JSON.stringify(data)}]}};}catch(e){return {result:{isError:true,content:[{type:'text',text:e.message}]}};}}
 return {error:{code:-32601,message:'Method not found'}};
}
const lines=readline.createInterface({input:process.stdin,crlfDelay:Infinity});
for await(const line of lines){try{const m=JSON.parse(line);const out=await handle(m);if(out)process.stdout.write(JSON.stringify({jsonrpc:'2.0',id:m.id,...out})+'\n');}catch{process.stdout.write(JSON.stringify({jsonrpc:'2.0',id:null,error:{code:-32700,message:'Parse error'}})+'\n');}}
