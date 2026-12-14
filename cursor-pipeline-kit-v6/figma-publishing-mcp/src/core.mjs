export function target(input, nodeId) {
  let key=input;
  if (/^https?:/.test(input)) {
    const u=new URL(input);
    if (!['figma.com','www.figma.com'].includes(u.hostname)) throw Error('Figma URL만 입력하세요');
    const m=u.pathname.match(/^\/(?:design|file|proto)\/([A-Za-z0-9_-]+)/);
    if (!m) throw Error('지원하지 않는 Figma URL');
    key=m[1]; nodeId=nodeId || u.searchParams.get('node-id');
  }
  if (!/^[A-Za-z0-9_-]+$/.test(key)) throw Error('잘못된 file key');
  if(nodeId) nodeId=nodeId.replace(/-/g,':');
  if(nodeId && !/^\d+:\d+$/.test(nodeId)) throw Error('node-id는 123:456 형식이어야 합니다');
  return {key,nodeId};
}
export function spec(node,meta={},depth=0) {
  if(depth>80) throw Error('노드 깊이 제한 초과');
  const fills=(node.fills||[]).filter(f=>f.visible!==false);
  const names={BUTTON:'Button',INPUT:'Input',TABLE:'Table',MODAL:'Modal',SELECT:'Select'};
  const match=Object.keys(names).find(k=>new RegExp(k,'i').test(node.name||''));
  return {id:node.id,name:node.name,type:node.type,visible:node.visible!==false,
    semanticCandidate:match?{type:names[match],confidence:'low',reason:'layer-name heuristic; Agent 확인 필요'}:null,
    componentId:node.componentId,componentProperties:node.componentProperties,
    bounds:node.absoluteBoundingBox,layout:{direction:node.layoutMode,gap:node.itemSpacing,
      padding:[node.paddingTop,node.paddingRight,node.paddingBottom,node.paddingLeft],
      sizingHorizontal:node.layoutSizingHorizontal,sizingVertical:node.layoutSizingVertical,
      align:node.primaryAxisAlignItems,crossAlign:node.counterAxisAlignItems,wrap:node.layoutWrap,
      positioning:node.layoutPositioning,constraints:node.constraints},
    appearance:{fills,strokes:node.strokes,strokeWeight:node.strokeWeight,cornerRadius:node.cornerRadius,
      rectangleCornerRadii:node.rectangleCornerRadii,effects:node.effects,opacity:node.opacity,clipsContent:node.clipsContent},
    text:node.characters,typography:node.style,textStyleOverrides:node.characterStyleOverrides,
    textOverrideTable:node.styleOverrideTable,styleRefs:node.styles,boundVariables:node.boundVariables,
    children:(node.children||[]).filter(n=>n.visible!==false).map(n=>spec(n,meta,depth+1))};
}
export function analyze(root) {
 const tokens={colors:[],typography:[],spacing:[]},components=[],assets=[];
 const walk=n=>{for(const f of n.fills||[]) {if(f.type==='SOLID')tokens.colors.push(f.color);if(f.imageRef)assets.push({nodeId:n.id,imageRef:f.imageRef});}
 if(n.style)tokens.typography.push(n.style);
 for(const k of ['itemSpacing','paddingTop','paddingRight','paddingBottom','paddingLeft']) if(n[k]!=null)tokens.spacing.push(n[k]);
 if(['COMPONENT','COMPONENT_SET','INSTANCE'].includes(n.type))components.push({id:n.id,name:n.name,type:n.type,componentId:n.componentId,properties:n.componentProperties});
 for(const c of n.children||[])if(c.visible!==false)walk(c);};walk(root);
 for(const k of Object.keys(tokens))tokens[k]=[...new Map(tokens[k].map(v=>[JSON.stringify(v),v])).values()];
 return {tokens,components,assets,responsive:{status:'inferred-only',note:'Auto Layout/constraints는 단서이며, breakpoint와 모바일 배치는 별도 프레임 또는 요구사항으로 검증해야 함'}};
}
export async function api(path,params={},fetcher=fetch) {
 const token=process.env.FIGMA_TOKEN;
 if(!token || token.includes('${'))throw Error('FIGMA_TOKEN 환경변수를 설정하고 Cursor를 다시 시작하세요');
 const u=new URL('https://api.figma.com/v1/'+path);
 for(const [k,v]of Object.entries(params))if(v!==undefined)u.searchParams.set(k,String(v));
 const r=await fetcher(u,{headers:{'X-Figma-Token':token},signal:AbortSignal.timeout(30000)});
 if(!r.ok)throw Error(`Figma HTTP ${r.status}${r.status===429?' rate limit; Retry-After='+r.headers.get('retry-after'):''}`);
 return r.json();
}
