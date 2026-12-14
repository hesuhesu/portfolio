/**
 * v2: 삭제 파일은 Write/StrReplace 전체 순서 재생, tracked는 skip-on-fail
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

function parseTranscript() {
  const events = [];
  const lines = fs.readFileSync(TRANSCRIPT, 'utf8').split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    try {
      const obj = JSON.parse(lines[i]);
      const blocks = obj?.message?.content ?? obj?.content ?? [];
      if (!Array.isArray(blocks)) continue;
      for (const block of blocks) {
        if (!block || !['Write', 'StrReplace'].includes(block.name)) continue;
        const inp = block.input ?? {};
        const np = normPath(inp.path);
        if (!np.startsWith('material_')) continue;
        events.push({
          line: i + 1,
          tool: block.name,
          path: np,
          contents: inp.contents ?? '',
          old: inp.old_string ?? '',
          new: inp.new_string ?? '',
          replaceAll: !!inp.replace_all,
        });
      }
    } catch {}
  }
  return events.sort((a, b) => a.line - b.line);
}

function applyStrReplace(content, oldStr, newStr, replaceAll) {
  if (!oldStr) return { ok: false, content };
  if (replaceAll) {
    if (!content.includes(oldStr)) return { ok: false, content };
    return { ok: true, content: content.split(oldStr).join(newStr) };
  }
  const idx = content.indexOf(oldStr);
  if (idx < 0) return { ok: false, content };
  return {
    ok: true,
    content: content.slice(0, idx) + newStr + content.slice(idx + oldStr.length),
  };
}

function replayEvents(fileEvents, initialContent = null) {
  let content = initialContent;
  let applied = 0;
  let failed = [];
  for (const e of fileEvents) {
    if (e.tool === 'Write') {
      content = e.contents;
      applied++;
    } else if (content != null) {
      const r = applyStrReplace(content, e.old, e.new, e.replaceAll);
      if (r.ok) {
        content = r.content;
        applied++;
      } else {
        failed.push({ line: e.line, tool: 'StrReplace' });
      }
    } else {
      failed.push({ line: e.line, tool: 'StrReplace', reason: 'no base content' });
    }
  }
  return { content, applied, failed };
}

function writeFile(relPath, content) {
  const abs = path.join(REPO, relPath.replace(/\//g, path.sep));
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, content, 'utf8');
}

const events = parseTranscript();
const report = { deleted: [], tracked: [] };

// Phase 1: deleted files — full replay
for (const rel of DELETED_FILES) {
  const fileEvents = events.filter((e) => e.path === rel);
  const { content, applied, failed } = replayEvents(fileEvents);
  if (content == null) {
    report.deleted.push({ path: rel, status: 'fail', reason: 'no Write' });
    continue;
  }
  writeFile(rel, content);
  report.deleted.push({
    path: rel,
    status: failed.length ? 'partial' : 'ok',
    events: fileEvents.length,
    applied,
    failed: failed.length,
  });
}

// Phase 2: tracked — StrReplace만 순서대로 (실패 skip)
for (const rel of [...new Set(events.filter((e) => isTrackedTarget(e.path)).map((e) => e.path))]) {
  const abs = path.join(REPO, rel.replace(/\//g, path.sep));
  if (!fs.existsSync(abs)) {
    report.tracked.push({ path: rel, status: 'missing' });
    continue;
  }
  const fileEvents = events.filter((e) => e.path === rel && e.tool === 'StrReplace');
  let content = fs.readFileSync(abs, 'utf8');
  let applied = 0;
  const failed = [];
  for (const e of fileEvents) {
    const r = applyStrReplace(content, e.old, e.new, e.replaceAll);
    if (r.ok) {
      content = r.content;
      applied++;
    } else {
      failed.push({ line: e.line });
    }
  }
  if (applied > 0) fs.writeFileSync(abs, content, 'utf8');
  report.tracked.push({
    path: rel,
    status: failed.length ? 'partial' : applied > 0 ? 'ok' : 'noop',
    total: fileEvents.length,
    applied,
    failed: failed.length,
    failLines: failed.slice(0, 5).map((f) => f.line),
  });
}

fs.writeFileSync(path.join(REPO, 'scripts', 'restore-report-v2.json'), JSON.stringify(report, null, 2));
const delOk = report.deleted.filter((d) => d.status === 'ok').length;
const delPartial = report.deleted.filter((d) => d.status === 'partial').length;
console.log(`deleted ok=${delOk} partial=${delPartial} fail=${report.deleted.filter((d) => d.status === 'fail').length}`);
console.log(`tracked ok=${report.tracked.filter((t) => t.status === 'ok').length} partial=${report.tracked.filter((t) => t.status === 'partial').length}`);
