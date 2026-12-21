/* Parses STEP / IGES / BREP files with OpenCascade (occt-import-js) off the UI thread. */
importScripts('occt-import-js.js');
try { importScripts('normals.js'); } catch (e) { /* shading stays as read */ }

let occtPromise = null;
function getOcct() {
  if (!occtPromise) {
    occtPromise = occtimportjs({ locateFile: (p) => p });
  }
  return occtPromise;
}

function meshOf(m) {
  return { position: new Float32Array(m.attributes.position.array), normal: m.attributes.normal ? new Float32Array(m.attributes.normal.array) : null, index: new Uint32Array(m.index.array), faces: m.brep_faces || [] };
}

onmessage = async (ev) => {
  const { id, format, buffer, quality, refine } = ev.data;
  let coarse = null;
  try {
    const occt = await getOcct();
    const params = {
      linearUnit: 'millimeter',
      linearDeflectionType: 'bounding_box_ratio',
      linearDeflection: quality === 'fine' ? 0.0005 : quality === 'coarse' ? 0.004 : 0.0015,
      angularDeflection: quality === 'fine' ? 0.2 : 0.5,
    };
    const result = occt.ReadFile(format, new Uint8Array(buffer), params);
    if (!result || !result.success) {
      postMessage({ id, error: 'Datei konnte nicht gelesen werden.' });
      return;
    }
    if (refine && self.refineNormals) coarse = result.meshes.map(meshOf);
    // Convert to typed arrays so the transfer back is cheap.
    const transfer = [];
    for (const m of result.meshes) {
      const pos = new Float32Array(m.attributes.position.array);
      m.attributes.position.array = pos;
      transfer.push(pos.buffer);
      if (m.attributes.normal) {
        const n = new Float32Array(m.attributes.normal.array);
        m.attributes.normal.array = n;
        transfer.push(n.buffer);
      }
      const idx = new Uint32Array(m.index.array);
      m.index.array = idx;
      transfer.push(idx.buffer);
    }
    postMessage({ id, result }, transfer);
    if (!coarse) return;
    // the model is on screen; now the exact shading normals from a finer reading
    try {
      const fine = occt.ReadFile(format, new Uint8Array(buffer), { ...params, angularDeflection: self.FINE_ANGLE });
      const normals = fine && fine.success ? self.refineNormals(coarse, fine.meshes.map(meshOf)) : null;
      postMessage({ id, normals }, (normals || []).filter(Boolean).map((n) => n.buffer));
    } catch (e) { postMessage({ id, normals: null }); }
  } catch (e) {
    postMessage({ id, error: String((e && e.message) || e) });
  }
};
