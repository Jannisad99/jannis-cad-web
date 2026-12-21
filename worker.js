/* Parses STEP / IGES / BREP files with OpenCascade (occt-import-js) off the UI thread. */
importScripts('occt-import-js.js');

let occtPromise = null;
function getOcct() {
  if (!occtPromise) {
    occtPromise = occtimportjs({ locateFile: (p) => p });
  }
  return occtPromise;
}

onmessage = async (ev) => {
  const { id, format, buffer, quality } = ev.data;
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
  } catch (e) {
    postMessage({ id, error: String((e && e.message) || e) });
  }
};
