/* Exact shading normals. Classic script: loaded by worker.js and, without a worker, by the page.
   occt-import-js averages facet normals inside each B-rep face. At the rim of a face that average is
   off by up to half a facet (14° at 0.5 rad), so tangent faces show streaks and false creases.
   Mesh points lie exactly on the CAD surface. A second, finer reading of the same file gives enough
   of them to recover the surface of each face (cylinder, cone, sphere, torus, extrusion); the normal
   then comes from that surface. Free-form faces take the finer average, corrected by a local fit.
   Real creases of the model stay visible. Positions and triangles are not touched. */
/* global self */
self.FINE_ANGLE = 0.1; // rad, second reading

self.refineNormals = function (coarse, fine) {
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const unit = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const at = (A, i) => [A[i * 3], A[i * 3 + 1], A[i * 3 + 2]];
  const stats = { plane: 0, cylinder: 0, cone: 0, sphere: 0, torus: 0, extrusion: 0, free: 0 };

  const out = coarse.map((m, mi) => {
    const f = fine[mi], N0 = m.normal;
    if (!f || !N0 || !m.faces.length || f.faces.length !== m.faces.length) return null;
    const N = new Float32Array(N0);
    // exact directions of this part (flat faces): an extrusion runs along one of them nearly always
    const dirs = [];
    f.faces.forEach((face) => {
      const v = vertsOf(f.index, face).map((i) => at(f.normal, i)).filter((n) => dot(n, n) > 0.5);
      if (v.length > 2 && v.every((n) => dot(n, v[0]) > 0.9999995) && !dirs.some((d) => Math.abs(dot(d, v[0])) > 0.9999995)) dirs.push(unit(v[0]));
    });
    m.faces.forEach((face, fi) => {
      const mine = vertsOf(m.index, face), ids = vertsOf(f.index, f.faces[fi]);
      const pts = ids.map((i) => at(f.position, i)), nrm = ids.map((i) => at(f.normal, i));
      if (nrm.every((n) => dot(n, nrm[0]) > 0.9999995)) { stats.plane++; return; }
      const surf = pts.length >= 6 ? recognise(pts, nrm, dirs) : null;
      stats[surf ? surf.kind : 'free']++;
      for (const v of mine) {
        const p = at(m.position, v);
        let bd = Infinity, b = 0;
        for (let i = 0; i < pts.length; i++) { const q = pts[i], d = (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2 + (q[2] - p[2]) ** 2; if (d < bd) { bd = d; b = i; } }
        const avg = nrm[b];
        if (!(dot(avg, avg) > 0.5)) continue;
        let n = surf ? surf.normal(p) : localFit(p, avg, pts, nrm);
        if (n && dot(n, avg) < 0) n = [-n[0], -n[1], -n[2]];
        // the finer average is off by half a fine facet at most: anything further away is a bad fit
        if (!n || !(dot(n, avg) > Math.cos(!surf ? 0.07 : surf.kind === 'extrusion' ? 0.1 : 0.2))) n = avg;
        N[v * 3] = n[0]; N[v * 3 + 1] = n[1]; N[v * 3 + 2] = n[2];
      }
    });
    return N;
  });
  self.refineStats = stats;
  return out;

  function vertsOf(index, face) {
    const s = new Set(); for (let i = face.first * 3; i < face.last * 3 + 3; i++) s.add(index[i]);
    return [...s];
  }

  // ---- surface recognition
  function recognise(all, allN, dirs) {
    const st = Math.max(1, Math.floor(all.length / 240)), P = [], M = [];
    for (let i = 0; i < all.length; i += st) if (dot(allN[i], allN[i]) > 0.5) { P.push(all[i]); M.push(allN[i]); }
    const o = [0, 1, 2].map((k) => P.reduce((s, p) => s + p[k], 0) / P.length);
    const L = Math.max(1e-6, ...P.map((p) => Math.hypot(p[0] - o[0], p[1] - o[1], p[2] - o[2])));
    const X = P.map((p) => [(p[0] - o[0]) / L, (p[1] - o[1]) / L, (p[2] - o[2]) / L]); // centred, size 1
    const tol = Math.max(3e-4 / L, 1e-5);
    // accept only when all points lie on the surface and the normals agree with the averages
    const ok = (s) => {
      if (!s) return false;
      let bad = 0;
      for (let i = 0; i < X.length; i++) { if (!(Math.abs(s.dist(X[i])) < tol)) return false; if (Math.abs(dot(s.grad(X[i]), M[i])) < 0.985) bad++; }
      return bad <= X.length * 0.05;
    };
    const wrap = (kind, s) => ({ kind, normal: (p) => s.grad([(p[0] - o[0]) / L, (p[1] - o[1]) / L, (p[2] - o[2]) / L]) });
    // direction all normals are ⟂ to → cylinder or extrusion
    const e = robust(M, 3);
    const a0 = unit(e.vec[0]);
    if (e.val[0] < 2e-3 * M.length) {
      const c = circle(X, a0);
      if (c) { const s = refine(cylinder, [...c.q, ...a0, c.r]); if (ok(s)) return wrap('cylinder', s); }
    }
    // axis all normal lines meet: a·(p×n) + m·n = 0 → cone, torus
    const E = robust(X.map((p, i) => [...cross(p, M[i]), ...M[i]]), 6);
    for (const v of E.vec) {
      const d = v.slice(0, 3), mm = v.slice(3), l = Math.hypot(d[0], d[1], d[2]);
      if (l < 1e-3) continue;
      const a = unit(d), q = cross(a, mm).map((x) => x / l);
      const rz = X.map((p) => { const w = [p[0] - q[0], p[1] - q[1], p[2] - q[2]], z = dot(w, a); return [Math.hypot(w[0] - z * a[0], w[1] - z * a[1], w[2] - z * a[2]), z]; });
      const ln = line(rz);
      if (ln) { const s = refine(cone, [...q, ...a, ln[0], ln[1]]); if (ok(s)) return wrap('cone', s); }
      const c2 = circle2(rz);
      if (c2 && c2.x > 1e-3) { const s = refine(torus, [q[0] + a[0] * c2.y, q[1] + a[1] * c2.y, q[2] + a[2] * c2.y, ...a, c2.x, c2.r]); if (ok(s)) return wrap('torus', s); }
    }
    const sp = solve(X.map((p) => [2 * p[0], 2 * p[1], 2 * p[2], 1]), X.map((p) => dot(p, p)));
    if (sp) { const r2 = sp[3] + sp[0] ** 2 + sp[1] ** 2 + sp[2] ** 2; if (r2 > 0) { const s = sphere([sp[0], sp[1], sp[2], Math.sqrt(r2)]); if (ok(s)) return wrap('sphere', s); } }
    if (e.val[0] < 2e-3 * M.length) for (const a of [a0, ...dirs.filter((d) => Math.abs(dot(d, a0)) > 0.999)]) { const x = extrusion(X, M, a, 3 * tol); if (x) return wrap('extrusion', x); }
    return null;

    // Gauss–Newton on the distances of the points (which lie exactly on the surface)
    function refine(make, p0) {
      let p = p0.slice(), s = make(p), r = X.map(s.dist), err = Math.max(...r.map(Math.abs));
      for (let it = 0; it < 12 && err > 1e-8; it++) {
        const J = p.map((x, k) => { const h = 1e-6, a = p.slice(), b = p.slice(); a[k] += h; b[k] -= h; const sa = make(a), sb = make(b); return X.map((y) => (sa.dist(y) - sb.dist(y)) / (2 * h)); });
        const d = solve(X.map((_, i) => J.map((c) => c[i])), r, 1e-10); if (!d) break;
        const q = p.map((x, k) => x - d[k]), s2 = make(q), r2 = X.map(s2.dist), e2 = Math.max(...r2.map(Math.abs));
        if (!(e2 < err)) break;
        p = q; s = s2; r = r2; err = e2;
      }
      return isFinite(err) ? s : null;
    }
  }
  function polar(p, q, a) { const w = [p[0] - q[0], p[1] - q[1], p[2] - q[2]], z = dot(w, a), v = [w[0] - z * a[0], w[1] - z * a[1], w[2] - z * a[2]], r = Math.hypot(v[0], v[1], v[2]); return { z, r, e: r ? [v[0] / r, v[1] / r, v[2] / r] : [0, 0, 0] }; }
  function cylinder(k) { const q = k.slice(0, 3), a = unit(k.slice(3, 6)); return { dist: (p) => polar(p, q, a).r - k[6], grad: (p) => polar(p, q, a).e }; }
  function cone(k) { // r = r0 + s·z
    const q = k.slice(0, 3), a = unit(k.slice(3, 6)), c = 1 / Math.hypot(1, k[7]);
    return { dist: (p) => { const o = polar(p, q, a); return (o.r - k[6] - k[7] * o.z) * c; }, grad: (p) => { const o = polar(p, q, a); return [0, 1, 2].map((i) => (o.e[i] - k[7] * a[i]) * c); } };
  }
  function torus(k) {
    const q = k.slice(0, 3), a = unit(k.slice(3, 6));
    return { dist: (p) => { const o = polar(p, q, a); return Math.hypot(o.r - k[6], o.z) - k[7]; }, grad: (p) => { const o = polar(p, q, a); return unit([0, 1, 2].map((i) => o.e[i] * (o.r - k[6]) + a[i] * o.z)); } };
  }
  function sphere(k) { return { dist: (p) => Math.hypot(p[0] - k[0], p[1] - k[1], p[2] - k[2]) - k[3], grad: (p) => unit([p[0] - k[0], p[1] - k[1], p[2] - k[2]]) }; }
  function frame(a) { const u = unit(cross(a, Math.abs(a[0]) < 0.6 ? [1, 0, 0] : [0, 1, 0])); return [u, cross(a, u)]; }
  function circle(X, a) {
    const [u, w] = frame(a), c = circle2(X.map((p) => [dot(p, u), dot(p, w)]));
    return c && { q: [0, 1, 2].map((i) => u[i] * c.x + w[i] * c.y), r: c.r };
  }
  function circle2(l) { const s = solve(l.map((p) => [2 * p[0], 2 * p[1], 1]), l.map((p) => p[0] ** 2 + p[1] ** 2)); if (!s) return null; const r2 = s[2] + s[0] ** 2 + s[1] ** 2; return r2 > 0 ? { x: s[0], y: s[1], r: Math.sqrt(r2) } : null; }
  function line(rz) { return solve(rz.map((p) => [1, p[1]]), rz.map((p) => p[0])); }
  /* extrusion: a profile curve moved along a. Normal = ⟂ to the circle through nearby profile points. */
  function extrusion(X, M, a, tol) {
    const [u, w] = frame(a), prof = [];
    X.forEach((p, i) => { const x = dot(p, u), y = dot(p, w); if (!prof.some((q) => Math.hypot(q[0] - x, q[1] - y) < 1e-4)) prof.push([x, y, dot(M[i], u), dot(M[i], w)]); });
    if (prof.length < 4) return null;
    // all points must lie on one curve in this view, not scatter over an area
    let off = 0;
    for (const q of prof) { const f = fit(q[0], q[1], 6); if (!f || f.res > tol) off++; }
    if (off > prof.length * 0.1) return null;
    return { grad: (p) => { const f = fit(dot(p, u), dot(p, w), 4); return f && unit([0, 1, 2].map((i) => u[i] * f.g[0] + w[i] * f.g[1])); } };
    function fit(x, y, k) {
      const near = prof.map((q) => [Math.hypot(q[0] - x, q[1] - y), q]).sort((s, t) => s[0] - t[0]), n = near[0][1];
      const l = near.filter((q) => q[1][2] * n[2] + q[1][3] * n[3] > 0.8).slice(0, k).map((q) => q[1]);
      if (l.length < 3) return null;
      // h = b·t + c·t² over the tangent at the nearest profile point
      const s = solve(l.map((q) => { const t = -(q[0] - x) * n[3] + (q[1] - y) * n[2]; return [t, t * t]; }), l.map((q) => (q[0] - x) * n[2] + (q[1] - y) * n[3]), 1e-12);
      if (!s) return null;
      const res = Math.max(...l.map((q) => { const t = -(q[0] - x) * n[3] + (q[1] - y) * n[2]; return Math.abs((q[0] - x) * n[2] + (q[1] - y) * n[3] - s[0] * t - s[1] * t * t); }));
      return { g: [n[2] + s[0] * n[3], n[3] - s[0] * n[2]], res };
    }
  }
  /* free-form: height over the tangent plane h = a·x + b·y + c·x² + d·xy + e·y² over the nearest points */
  function localFit(p, n, pts, nrm) {
    const [u, w] = frame(n), S = [];
    pts.forEach((q, i) => { if (dot(nrm[i], n) < 0.9) return; const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]]; S.push([dot(d, u), dot(d, w), dot(d, n), dot(d, d)]); });
    if (S.length < 9) return null;
    S.sort((a, b) => a[3] - b[3]); S.length = Math.min(S.length, 30);
    const r = Math.sqrt(S[S.length - 1][3]) || 1;
    const s = solve(S.map(([x, y]) => [x / r, y / r, x * x / r / r, x * y / r / r, y * y / r / r]), S.map((q) => q[2] / r), 1e-7);
    return s && unit([0, 1, 2].map((i) => n[i] - s[0] * u[i] - s[1] * w[i]));
  }

  // ---- small linear algebra
  function solve(R, b, ridge = 0) { // least squares by normal equations, columns scaled
    const n = R[0].length, sc = Array.from({ length: n }, (_, j) => Math.sqrt(R.reduce((s, r) => s + r[j] * r[j], 0)) || 1);
    const A = Array.from({ length: n }, () => new Float64Array(n + 1));
    R.forEach((r, k) => { for (let i = 0; i < n; i++) { const x = r[i] / sc[i]; for (let j = 0; j < n; j++) A[i][j] += x * r[j] / sc[j]; A[i][n] += x * b[k]; } });
    for (let i = 0; i < n; i++) A[i][i] += ridge;
    for (let i = 0; i < n; i++) {
      let p = i; for (let j = i + 1; j < n; j++) if (Math.abs(A[j][i]) > Math.abs(A[p][i])) p = j;
      if (!(Math.abs(A[p][i]) > 1e-14)) return null;
      const t = A[i]; A[i] = A[p]; A[p] = t;
      for (let j = 0; j < n; j++) if (j !== i) { const q = A[j][i] / A[i][i]; for (let c = i; c <= n; c++) A[j][c] -= q * A[i][c]; }
    }
    return A.map((r, i) => r[n] / r[i] / sc[i]);
  }
  /* eig, then again with less weight for rows that do not fit: averages at a rim are off, inner ones good */
  function robust(rows, n) {
    const e0 = eig(rows, n); let e = e0;
    for (let it = 0; it < 6; it++) {
      const v = e.vec[0];
      e = eig(rows.map((r) => { const d = r.reduce((s, x, i) => s + x * v[i], 0), w = 1 / Math.sqrt(Math.abs(d) + 1e-5); return r.map((x) => x * w); }), n);
    }
    return { val: e0.val, vec: [e.vec[0], e0.vec[0], e0.vec[1]] };
  }
  function eig(rows, n) { // eigenvectors of Σ r·rᵀ, smallest first (Jacobi)
    const A = Array.from({ length: n }, () => new Array(n).fill(0)), V = A.map((_, i) => A.map((__, j) => +(i === j)));
    for (const r of rows) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) A[i][j] += r[i] * r[j];
    for (let sw = 0; sw < 40; sw++) {
      let off = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += A[i][j] ** 2;
      if (off < 1e-24) break;
      for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
        if (Math.abs(A[p][q]) < 1e-300) continue;
        const th = (A[q][q] - A[p][p]) / (2 * A[p][q]), t = (th >= 0 ? 1 : -1) / (Math.abs(th) + Math.hypot(th, 1)), c = 1 / Math.hypot(t, 1), s = t * c;
        for (let k = 0; k < n; k++) { const x = A[k][p], y = A[k][q]; A[k][p] = c * x - s * y; A[k][q] = s * x + c * y; }
        for (let k = 0; k < n; k++) { const x = A[p][k], y = A[q][k]; A[p][k] = c * x - s * y; A[q][k] = s * x + c * y; }
        for (let k = 0; k < n; k++) { const x = V[k][p], y = V[k][q]; V[k][p] = c * x - s * y; V[k][q] = s * x + c * y; }
      }
    }
    const ord = A.map((r, i) => [r[i], i]).sort((a, b) => a[0] - b[0]);
    return { val: ord.map((o) => o[0]), vec: ord.map((o) => V.map((r) => r[o[1]])) };
  }
};
