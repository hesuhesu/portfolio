/**
 * @file 트랜스크립트에서 Write/StrReplace 추출 후 복구
 */
import fs from 'fs';
import path from 'path';

const REPO = 'D:\\gitlab_repository\\construction_site_material_ordering_system';
const TRANSCRIPT =
  'C:\\Users\\zndwk\\.cursor\\projects\\d-gitlab-repository-anatomy\\agent-transcripts\\cfd44683-e772-4c90-9d41-a359c4649d6f\\cfd44683-e772-4c90-9d41-a359c4649d6f.jsonl';

const DELETED_FILES = new Set([
  'material_frontend/src/common/experience/useExperienceRocketSearchCategoryCascade.ts',
  'material_frontend/src/common/hooks/useRocketSearchItemChangeCascade.ts',
  'material_frontend/src/common/hooks/useRocketSearchRawVariantModalFlow.tsx',
  'material_frontend/src/common/hooks/useRocketSearchRegisterCategoryCascade.ts',
  'material_frontend/src/common/hooks/useRocketSearchRegisterEditRestore.ts',
  'material_frontend/src/common/hooks/useRocketSearchRegisterMaterialSelect.ts',
  'material_frontend/src/common/hooks/useSitePermissions.ts',
  'material_frontend/src/common/utils/categoryNormUtil.ts',
  'material_frontend/src/common/utils/formatExposureValue.ts',
  'material_frontend/src/common/utils/formatRequestCategoryDisplay.tsx',
  'material_frontend/src/common/components/material/RocketSearchCategoryRawHint.tsx',
  'material_frontend/src/common/components/material/RocketSearchRawVariantPickModal.tsx',
  'material_frontend/src/common/components/material/rocket-search-raw-variant-pick-modal.scss',
  'material_frontend/src/common/components/member/MemberExposurePermissionFields.tsx',
  'material_backend/sql/V20260901_site_exposure_permissions.sql',
  'material_backend/sql/V20260902_merge_price_permission.sql',
  'material_backend/sql/V20260903_request_category_snapshot.sql',
  'material_backend/src/main/java/com/material/common/permission/SitePermissionService.java',
  'material_backend/src/main/java/com/material/common/permission/SitePermissionsRes.java',
  'material_backend/src/main/java/com/material/common/permission/SitePermissionUtil.java',
  'material_backend/src/main/java/com/material/member/dto/MemberExposurePermissionsDto.java',
]);

const TRACKED_PATTERNS = [
  /^material_backend\/src\/main\/java\/com\/material\/member\//,
  /^material_backend\/src\/main\/java\/com\/material\/mypage\//,
  /^material_backend\/src\/main\/java\/com\/material\/site\/mapper\//,
  /^material_backend\/src\/main\/java\/com\/material\/team\/mapper\//,
  /^material_backend\/src\/main\/resources\/mapper\//,
  /^material_backend\/src\/main\/java\/com\/material\/material\//,
  /^material_backend\/src\/main\/java\/com\/material\/purchase\//,
  /^material_frontend\/src\/interface\/member\.ts$/,
  /^material_frontend\/src\/interface\/mypage\.ts$/,
  /^material_frontend\/src\/page\/.*\/worksite-management\/member\/mod\/MemberModifyModal\.tsx$/,
  /^material_frontend\/src\/page\/.*\/experience-worksite-management\/member\/mod\/MemberModifyModal\.tsx$/,
  /^material_frontend\/src\/common\/experience\/prepareExperienceDemoSession\.ts$/,
  /^material_frontend\/src\/common\/experience\/materialSearchExperienceHooks\.ts$/,
  /^material_frontend\/src\/common\/experience\/experienceCategorySelect\.ts$/,
  /^material_frontend\/src\/page\/.*\/experience-material-request\//,
  /^material_frontend\/src\/page\/.*\/experience-purchase-request\//,
  /^material_frontend\/src\/page\/.*\/experience-material-register\//,
];

function normPath(p) {
  if (!p) return '';
  p = p.replace(/\\/g, '/');
  const idx = p.indexOf('construction_site_material_ordering_system/');
  if (idx >= 0) return p.slice(idx + 'construction_site_material_ordering_system/'.length);
  return p;
}

function isTrackedTarget(np) {
  if (DELETED_FILES.has(np)) return false;
  return TRACKED_PATTERNS.some((re) => re.test(np));
}

/** @returns {{line:number,tool:string,path:string,contents?:string,old?:string,new?:string,replaceAll?:boolean}[]} */
function parseTranscript() {
  const events = [];
  const lines = fs.readFileSync(TRANSCRIPT, 'utf8').split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const lineNum = i + 1;
    let obj;
    try {
      obj = JSON.parse(lines[i]);
    } catch {
      continue;
    }
    const blocks = obj?.message?.content ?? obj?.content ?? [];
    if (!Array.isArray(blocks)) continue;
    for (const block of blocks) {
      if (!block || !['Write', 'StrReplace'].includes(block.name)) continue;
      const inp = block.input ?? {};
      const np = normPath(inp.path);
      if (!np.startsWith('material_')) continue;
      if (block.name === 'Write') {
        events.push({
          line: lineNum,
          tool: 'Write',
          path: np,
          contents: inp.contents ?? '',
        });
      } else {
        events.push({
          line: lineNum,
          tool: 'StrReplace',
          path: np,
          old: inp.old_string ?? '',
          new: inp.new_string ?? '',
          replaceAll: !!inp.replace_all,
        });
      }
    }
  }
  return events.sort((a, b) => a.line - b.line || (a.tool === 'Write' ? -1 : 1));
}

function applyStrReplace(content, oldStr, newStr, replaceAll, filePath, line) {
  if (!oldStr) {
    throw new Error(`empty old_string at L${line} for ${filePath}`);
  }
  if (replaceAll) {
    if (!content.includes(oldStr)) {
      throw new Error(`old_string not found (replace_all) at L${line} for ${filePath}`);
    }
    return content.split(oldStr).join(newStr);
  }
  const idx = content.indexOf(oldStr);
  if (idx < 0) {
    throw new Error(`old_string not found at L${line} for ${filePath}`);
  }
  if (content.indexOf(oldStr, idx + 1) >= 0) {
    // ambiguous — use first only (matches StrReplace tool behavior)
  }
  return content.slice(0, idx) + newStr + content.slice(idx + oldStr.length);
}

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function writeFile(relPath, content) {
  const abs = path.join(REPO, relPath.replace(/\//g, path.sep));
  ensureDir(abs);
  fs.writeFileSync(abs, content, 'utf8');
}

const events = parseTranscript();
const restored = [];
const failed = [];

// --- Phase 1: Deleted untracked files ---
for (const rel of DELETED_FILES) {
  const fileEvents = events.filter((e) => e.path === rel);
  const writes = fileEvents.filter((e) => e.tool === 'Write');
  if (writes.length === 0) {
    failed.push({ path: rel, reason: 'no Write in transcript' });
    continue;
  }
  const lastWrite = writes[writes.length - 1];
  let content = lastWrite.contents;
  const patches = fileEvents.filter(
    (e) => e.tool === 'StrReplace' && e.line > lastWrite.line,
  );
  try {
    for (const p of patches) {
      content = applyStrReplace(content, p.old, p.new, p.replaceAll, rel, p.line);
    }
    writeFile(rel, content);
    restored.push({ path: rel, type: 'deleted', writes: writes.length, patches: patches.length });
  } catch (e) {
    failed.push({ path: rel, reason: String(e.message) });
  }
}

// --- Phase 2: Tracked files StrReplace ---
const trackedEvents = events.filter((e) => e.tool === 'StrReplace' && isTrackedTarget(e.path));
const byPath = new Map();
for (const e of trackedEvents) {
  if (!byPath.has(e.path)) byPath.set(e.path, []);
  byPath.get(e.path).push(e);
}

for (const [rel, patches] of byPath) {
  const abs = path.join(REPO, rel.replace(/\//g, path.sep));
  if (!fs.existsSync(abs)) {
    failed.push({ path: rel, reason: 'tracked file not found on disk' });
    continue;
  }
  let content = fs.readFileSync(abs, 'utf8');
  let applied = 0;
  const patchFails = [];
  for (const p of patches) {
    try {
      content = applyStrReplace(content, p.old, p.new, p.replaceAll, rel, p.line);
      applied++;
    } catch (e) {
      patchFails.push({ line: p.line, error: e.message });
    }
  }
  if (applied > 0) {
    fs.writeFileSync(abs, content, 'utf8');
    restored.push({ path: rel, type: 'tracked', applied, total: patches.length });
  }
  if (patchFails.length) {
    failed.push({ path: rel, reason: `${patchFails.length}/${patches.length} patches failed`, details: patchFails });
  }
}

const report = { restored, failed, summary: { restoredCount: restored.length, failedCount: failed.length } };
fs.writeFileSync(path.join(REPO, 'scripts', 'restore-report.json'), JSON.stringify(report, null, 2), 'utf8');
console.log(JSON.stringify(report.summary));
console.log('--- FAILED ---');
for (const f of failed) {
  console.log(`${f.path}: ${f.reason}`);
  if (f.details) {
    for (const d of f.details.slice(0, 3)) {
      console.log(`  L${d.line}: ${d.error}`);
    }
  }
}
