// Design Library(v2.0) 컴포넌트 인벤토리 추출 — Figma MCP `use_figma`로 실행 (읽기 전용)
// fileKey: QdSoU2FW4XqAOUNUerpOLv  ·  page: 🛠️Component (463:4306)
// 결과 JSON을 design-system/figma/components.json 으로 저장한 뒤
//   python3 scripts/sync_components.py
// 를 실행하면 design-system/components/*.md 의 자동 생성 구역과 index.md 가 갱신된다.
const page = await figma.getNodeByIdAsync('463:4306');
await page.loadAsync();
const all = page.findAll(n => n.type === 'COMPONENT_SET' || (n.type === 'COMPONENT' && n.parent.type !== 'COMPONENT_SET'));
const comps = [], icons = [];
for (const s of all) {
  const nm = s.name.replace(/[\u0008]/g, '').trim();
  if (nm.startsWith('Icon')) { icons.push([nm, s.id]); continue; }
  const props = [];
  try {
    for (const [k, v] of Object.entries(s.componentPropertyDefinitions)) {
      const key = k.replace(/#[\d:]+$/, '').replace(/[\u0008]/g, '').trim();
      if (v.type === 'VARIANT') props.push(key + '=' + v.variantOptions.join('|'));
      else if (v.type === 'BOOLEAN') props.push(key + ':bool');
      else if (v.type === 'TEXT') props.push(key + ':text');
      else if (v.type === 'INSTANCE_SWAP') props.push(key + ':swap');
    }
  } catch (e) { props.push('ERR'); }
  let sec = s.parent;
  while (sec && sec.type !== 'SECTION' && sec.type !== 'PAGE' && !(sec.type === 'FRAME' && sec.parent.type === 'PAGE')) sec = sec.parent;
  comps.push({
    name: nm, id: s.id, key: s.key,
    variants: s.type === 'COMPONENT_SET' ? s.children.length : 1,
    props,
    description: (s.description || '').replace(/\s+/g, ' ').trim(),
    section: sec && sec.type !== 'PAGE' ? sec.name.trim() : ''
  });
}
return JSON.stringify({ file: 'QdSoU2FW4XqAOUNUerpOLv', page: '463:4306', extracted: new Date().toISOString().slice(0, 10), comps, icons });
