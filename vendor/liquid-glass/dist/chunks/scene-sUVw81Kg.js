import { $ as e, A as t, C as n, D as r, E as i, F as a, G as o, K as s, M as c, O as l, P as u, Q as d, S as f, T as p, U as m, V as h, W as g, Y as _, Z as v, at as y, b, et as x, h as S, j as C, k as w, m as T, nt as E, ot as D, st as O, tt as k, ut as A, v as j, w as M, x as N, y as P, z as F } from "./styles-BGiUMYwg.js";
// \0rolldown/runtime.js
var ee = Object.defineProperty, te = (e, t) => {
	let n = {};
	for (var r in e) ee(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t || ee(n, Symbol.toStringTag, { value: "Module" }), n;
}, I = [
	0,
	0,
	0,
	0
], ne = /* @__PURE__ */ new Map(), re = 4096, ie = /^rgba?\(\s*([-+\d.e]+%?)[\s,]+([-+\d.e]+%?)[\s,]+([-+\d.e]+%?)(?:\s*[,/]\s*([-+\d.e]+%?))?\s*\)$/i, ae = /^#([\da-f]{3,8})$/i, oe = /^color\(srgb\s+([-+\d.e]+%?)\s+([-+\d.e]+%?)\s+([-+\d.e]+%?)(?:\s*\/\s*([-+\d.e]+%?))?\s*\)$/i, se = (e) => e <= 0 ? 0 : e >= 1 ? 1 : e, ce = (e) => e.endsWith("%") ? Number.parseFloat(e) / 100 : Number.parseFloat(e) / 255, L = (e) => e === void 0 ? 1 : e.endsWith("%") ? Number.parseFloat(e) / 100 : Number.parseFloat(e);
function R(e) {
	if (e.length !== 3 && e.length !== 4 && e.length !== 6 && e.length !== 8) return null;
	let t = e.length <= 4 ? [...e].map((e) => e + e).join("") : e, n = (e) => Number.parseInt(t.slice(e * 2, e * 2 + 2), 16) / 255;
	return [
		n(0),
		n(1),
		n(2),
		t.length === 8 ? n(3) : 1
	];
}
function z(e) {
	return e.every(Number.isFinite) ? [
		se(e[0]),
		se(e[1]),
		se(e[2]),
		se(e[3])
	] : null;
}
function B(e) {
	if (e === "transparent" || e === "rgba(0, 0, 0, 0)") return I;
	let t = ie.exec(e);
	if (t) return z([
		ce(t[1] ?? ""),
		ce(t[2] ?? ""),
		ce(t[3] ?? ""),
		L(t[4])
	]);
	let n = ae.exec(e);
	if (n) return R(n[1] ?? "");
	let r = oe.exec(e);
	if (r) return z([
		L(r[1]),
		L(r[2]),
		L(r[3]),
		L(r[4])
	]);
}
var V;
function le() {
	if (V !== void 0) return V;
	if (typeof OffscreenCanvas < "u") V = new OffscreenCanvas(1, 1).getContext("2d", { willReadFrequently: !0 });
	else if (typeof document < "u") {
		let e = document.createElement("canvas");
		e.width = 1, e.height = 1, V = e.getContext("2d", { willReadFrequently: !0 });
	} else V = null;
	return V;
}
function ue(e) {
	let t = le();
	if (!t) return null;
	t.fillStyle = "#000", t.fillStyle = e;
	let n = t.fillStyle;
	if (t.fillStyle = "#fff", t.fillStyle = e, t.fillStyle !== n) return null;
	let r = typeof n == "string" ? B(n) : void 0;
	if (r !== void 0) return r;
	t.clearRect(0, 0, 1, 1), t.fillRect(0, 0, 1, 1);
	let [i = 0, a = 0, o = 0, s = 0] = t.getImageData(0, 0, 1, 1).data;
	return s === 0 ? I : [
		i / 255,
		a / 255,
		o / 255,
		s / 255
	];
}
function de(e) {
	let t = e.trim(), n = ne.get(t);
	if (n !== void 0) return n;
	let r = B(t), i = r === void 0 ? ue(t) : r;
	return ne.size >= re && ne.clear(), ne.set(t, i), i;
}
function fe(e) {
	let t = (e) => Math.round(se(e) * 255);
	return `rgba(${t(e[0])}, ${t(e[1])}, ${t(e[2])}, ${se(e[3])})`;
}
function pe(e, t, n) {
	if (!e.includes("var(")) return e;
	let r = n ?? getComputedStyle(t), i = "", a = 0;
	for (; a < e.length;) {
		let n = e.indexOf("var(", a);
		if (n < 0) {
			i += e.slice(a);
			break;
		}
		i += e.slice(a, n);
		let o = 0, s = n + 3;
		for (; s < e.length; s += 1) if (e[s] === "(") o += 1;
		else if (e[s] === ")" && --o === 0) break;
		let c = e.slice(n + 4, s), l = c.indexOf(","), u = (l < 0 ? c : c.slice(0, l)).trim(), d = r.getPropertyValue(u).trim();
		i += d || (l < 0 ? "" : pe(c.slice(l + 1).trim(), t, r)), a = s + 1;
	}
	return i;
}
function me(e, t, n) {
	return de(pe(e, t, n));
}
// src/core/adapt.ts
var H = [
	"luma",
	"contrast",
	"bright",
	"detail"
];
function he(e) {
	if (!e || e[3] < .45) return null;
	let t = .2126 * e[0] + .7152 * e[1] + .0722 * e[2];
	return t < .52 ? "dark" : t > .78 ? "light" : null;
}
var ge = {
	light: [.34, .48],
	dark: [.46, .63]
}, _e = .35, U = .25, ve = 1.5, ye = .5, be = .29, xe = .55, Se = .06, Ce = 1, we = 88;
function Te(e) {
	return {
		target: null,
		heard: null,
		shown: null,
		tone: e,
		mix: +(e === "dark"),
		labels: +(e === "dark"),
		pending: null,
		pendingFor: 0
	};
}
function Ee(e, t, n) {
	return !n && Math.min(e, t) <= we;
}
function De(e) {
	return {
		luma: e.luma,
		contrast: e.contrast,
		bright: e.bright,
		detail: e.detail
	};
}
function Oe(e, t, n) {
	if (e.tintTone) return e.tintTone;
	if (!t) return e.kind === "clear" ? ke(e.appearance, null) : e.appearance;
	if (e.kind === "clear") return ke(n, t);
	if (!e.flips) return e.appearance;
	let [r, i] = ge[e.appearance];
	return t.luma > i ? "light" : t.luma < r ? "dark" : n;
}
function ke(e, t) {
	if (!t) return e;
	let n = t.luma > .7 && t.contrast < .22, r = t.luma < .6 || t.contrast > .32;
	return e === "light" ? r ? "dark" : "light" : n ? "light" : "dark";
}
function Ae(e, t, n, r) {
	if (!n || Oe(e, r, t) !== Oe(e, n, t)) return !0;
	if (e.kind === "clear") {
		let e = G(n), t = G(r);
		return Math.abs(t.dim - e.dim) >= Se || Math.abs(t.frost - e.frost) >= Ce;
	}
	return H.some((e) => Math.abs(r[e] - n[e]) > je);
}
var je = .03, Me = .45;
function Ne(e, t, n) {
	let r = t.kind === "clear" ? Me : 1;
	if (!e.heard || r >= 1) return {
		...e,
		heard: n
	};
	let i = e.heard, a = { ...i };
	for (let e of H) a[e] = i[e] + (n[e] - i[e]) * r;
	return {
		...e,
		heard: a
	};
}
function Pe(e, t, n) {
	return Ae(t, e.tone, e.target, n) ? {
		state: {
			...e,
			target: n
		},
		changed: !0
	} : {
		state: e,
		changed: !1
	};
}
function Fe(e) {
	let t = 0, n = {
		luma: 0,
		contrast: 0,
		bright: 0,
		detail: 0
	};
	for (let { levels: r, weight: i } of e) if (i > 0) {
		t += i;
		for (let e of H) n[e] += r[e] * i;
	}
	if (t <= 0) return null;
	for (let e of H) n[e] /= t;
	return n;
}
var W = (e) => Ve(.1, .4, e.detail);
function G(e) {
	let t = W(e);
	return {
		dim: _e * Ve(.3, .75, Math.max(e.luma, 2 * e.bright)) + U * t * Ve(.03, .2, e.bright),
		frost: 3 * t
	};
}
function Ie(e, t, n, r) {
	let i = Math.max(0, Math.min(n, .1)), a = e.target, o = e.shown, s = !1;
	if (a) {
		if (!o || r) o = a;
		else {
			let e = 1 - Math.exp(-i / (t.kind === "clear" ? xe : be)), n = o, r = { ...n };
			for (let t of H) r[t] = n[t] + (a[t] - n[t]) * e;
			H.some((e) => Math.abs(r[e] - a[e]) > .004) ? (o = r, s = !0) : o = a;
		}
	}
	let c = Oe(t, a ?? o, e.tone), l = e.tone, u = null, d = 0;
	c !== e.tone && (d = (e.pending === c ? e.pendingFor : 0) + i, !e.shown || t.tintTone || d >= .35 ? (l = c, d = 0) : (u = c, s = !0));
	let f = +((t.kind === "clear" || !t.flips ? t.appearance : l) === "dark"), p = i / A, m = (e, t) => t > e ? Math.min(t, e + p) : Math.max(t, e - p), h = e.mix;
	r || !t.flips || !e.shown ? h = f : h !== f && (h = m(h, f), h !== f && (s = !0));
	let g = +(l === "dark"), _ = e.labels;
	return r || !e.shown ? _ = g : _ !== g && (_ = m(_, g), _ !== g && (s = !0)), o === e.shown && l === e.tone && h === e.mix && _ === e.labels && u === e.pending && d === e.pendingFor ? {
		state: e,
		moving: s
	} : {
		state: {
			...e,
			target: a,
			shown: o,
			tone: l,
			mix: h,
			labels: _,
			pending: u,
			pendingFor: d
		},
		moving: s
	};
}
function Le(e, t, n) {
	if (n <= 0) return e;
	if (n >= 1) return t;
	let r = n * n * (3 - 2 * n), i = (e, t) => e + (t - e) * r, a = e.shadow && t.shadow ? {
		x: i(e.shadow.x, t.shadow.x),
		y: i(e.shadow.y, t.shadow.y),
		blur: i(e.shadow.blur, t.shadow.blur),
		spread: i(e.shadow.spread, t.shadow.spread),
		color: [
			0,
			0,
			0,
			i(e.shadow.color[3], t.shadow.color[3])
		]
	} : r < .5 ? e.shadow : t.shadow;
	return {
		...r < .5 ? e : t,
		frost: i(e.frost, t.frost),
		bezel: i(e.bezel, t.bezel),
		pull: i(e.pull, t.pull),
		falloff: i(e.falloff, t.falloff),
		sharp: i(e.sharp, t.sharp),
		rimSharp: i(e.rimSharp, t.rimSharp),
		lift: i(e.lift, t.lift),
		gain: i(e.gain, t.gain),
		curve: i(e.curve, t.curve),
		saturation: i(e.saturation, t.saturation),
		shine: i(e.shine, t.shine),
		sheen: i(e.sheen, t.sheen),
		hairline: i(e.hairline, t.hairline),
		hairlineCap: i(e.hairlineCap, t.hairlineCap),
		dim: i(e.dim, t.dim),
		shadow: a
	};
}
function Re(e, t, n, r = +(n === "dark")) {
	if (!t) return e;
	let i = W(t);
	if (e.kind === "clear") {
		let n = G(t), i = Math.max(e.frost, Be(n.frost)), a = r * r * (3 - 2 * r);
		return ze({
			...e,
			frost: i,
			dim: n.dim * a
		});
	}
	let a = Math.round(i * 12) / 64, o = a === 0 ? e : {
		...e,
		lift: e.lift * (1 - a) + (1 - r) * a,
		gain: e.gain * (1 - a),
		curve: e.curve * (1 - a),
		saturation: e.saturation * (1 - a)
	}, s = o.shadow;
	if (!s) return ze(o);
	let c = t.luma * (1 - i) * (1 - Ve(.1, .4, t.contrast)), l = (1 + ve * i) * (1 - ye * Ve(.6, .95, c));
	return ze({
		...o,
		shadow: {
			...s,
			color: [
				0,
				0,
				0,
				Math.min(1, s.color[3] * l)
			]
		}
	});
}
function ze(e) {
	let t = (e, t) => Math.round(e / t) * t, n = e.shadow;
	return {
		...e,
		dim: t(e.dim, 1 / 128),
		shadow: n ? {
			...n,
			color: [
				0,
				0,
				0,
				t(n.color[3], 1 / 128)
			]
		} : null
	};
}
function Be(e) {
	return Math.round(e / 1.5) * 1.5;
}
function Ve(e, t, n) {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}
// src/core/material.ts
var He = (e) => Math.min(1, Math.max(0, e)), K = (e, t, n) => e + (t - e) * n;
function Ue(e) {
	return e === "clear" ? 0 : e === "tinted" ? 1 : e === void 0 || e === "default" || !Number.isFinite(e) ? .5 : He(e);
}
function We(e) {
	return He((e - 64) / 96);
}
function Ge(e, t) {
	return {
		bezel: Math.min(20, e * (t ? .36 : .25)),
		pull: Math.min(t ? 1.3 : 1, 120 / e),
		falloff: 0,
		dispersion: t ? .22 : 0
	};
}
var Ke = {
	light: {
		sharp: 0,
		rimSharp: 0
	},
	dark: {
		sharp: 0,
		rimSharp: 0
	}
}, qe = {
	light: {
		shine: .165,
		sheen: .099,
		hairline: .34,
		hairlineCap: .3
	},
	dark: {
		shine: .22,
		sheen: .0825,
		hairline: .34,
		hairlineCap: 0
	}
}, Je = {
	light: {
		frost: 10,
		lift: 128 / 255,
		gain: .55,
		curve: .06,
		saturation: 1.2
	},
	dark: {
		frost: 10,
		lift: 20 / 255,
		gain: .86,
		curve: .42,
		saturation: 1.3
	}
};
function Ye(e) {
	let { kind: t, appearance: n, tint: r } = e, i = n === "dark", a = Math.max(1, Math.min(e.width, e.height)), o = e.floating ? 1 : We(a), s = qe[n], c = He(e.shadowLift ?? 0), l = e.floating ? q(i) : c > 0 ? Ze(Xe(o), q(i), c) : Xe(o);
	if (t === "clear") return {
		kind: t,
		appearance: n,
		frost: e.floating ? 3 : 0,
		...Ge(a, !0),
		sharp: 0,
		rimSharp: 0,
		lift: 0,
		gain: 1,
		curve: 0,
		saturation: 1,
		...s,
		tint: r,
		dim: 0,
		shadow: l
	};
	let u = Ue(e.tintAmount), d = Je[n], f = u - .5, p = 1 - (i ? .3 : .5) * f;
	return {
		kind: t,
		appearance: n,
		frost: d.frost * (1 + .8 * f),
		...Ge(a, !1),
		...Ke[n],
		lift: i ? d.lift : He(d.lift * (1 + .5 * f)),
		gain: d.gain * p,
		curve: d.curve * p,
		saturation: d.saturation * (1 - .4 * f),
		...s,
		shine: i ? .275 : .198,
		hairline: i ? .46 : .38,
		tint: r,
		dim: 0,
		shadow: l
	};
}
function Xe(e) {
	let t = K(2.2, 12, e);
	return {
		x: 0,
		y: K(7, 8, e),
		blur: t * 2,
		spread: 0,
		color: [
			0,
			0,
			0,
			K(.012, .06, e)
		]
	};
}
function Ze(e, t, n) {
	return {
		x: K(e.x, t.x, n),
		y: K(e.y, t.y, n),
		blur: K(e.blur, t.blur, n),
		spread: K(e.spread, t.spread, n),
		color: [
			0,
			0,
			0,
			K(e.color[3], t.color[3], n)
		]
	};
}
function q(e) {
	return {
		x: 0,
		y: 8,
		blur: 48,
		spread: 0,
		color: [
			0,
			0,
			0,
			e ? .18 : .12
		]
	};
}
function Qe(e, t = 0) {
	let n = 2, r = e.shadow;
	if (r && r.color[3] > 0) {
		let e = r.blur / 2;
		n = Math.max(n, 2.5 * e + Math.max(Math.abs(r.x), Math.abs(r.y)) + Math.max(0, r.spread));
	}
	if (t > 0) {
		let e = Math.min(1.5, Math.max(.25, t / 2 / 42));
		n = Math.max(n, 22.5 * e + 6 * e);
	}
	return Math.ceil(n);
}
var J = (e) => !("animationName" in e || "transitionProperty" in e) && e.id !== "lg-glide" && e.id !== "lg-panel";
function $e(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), i = [], a = /* @__PURE__ */ new WeakMap(), o = new AbortController(), s = {
		capture: !0,
		passive: !0,
		signal: o.signal
	}, c = -Infinity, l = -Infinity, u = !1, d = 0, f = (e) => !e.closest("[data-lg-ignore]") && (e.hasAttribute("data-lg-surface") || e.querySelector("[data-lg-surface]") !== null), p = (e, r) => {
		if (!(e instanceof Element) || !f(e)) return;
		let i = n.get(e);
		i || (i = /* @__PURE__ */ new Set(), n.set(e, i)), i.add(r), t();
	}, m = (e, r) => {
		if (!(e instanceof Element)) return;
		let i = n.get(e);
		i && (i.delete(r), i.size === 0 && n.delete(e), t());
	}, h = (e) => {
		r.delete(e) && t();
	}, g = () => {
		if (n.size > 0) for (let e of n.keys()) e.isConnected || n.delete(e);
		if (r.size > 0) for (let e of r) {
			let t = e.effect instanceof KeyframeEffect ? e.effect.target : null;
			e.playState === "running" && t?.isConnected || r.delete(e);
		}
		return n.size > 0 || r.size > 0;
	}, _ = () => {
		if (c = performance.now(), u = !1, i = [], typeof e.getAnimations != "function") return r.clear(), !1;
		let t = !1;
		for (let n of e.getAnimations()) {
			if (n.playState !== "running" || n.id === "lg-panel" || (J(n) && i.push(n), r.has(n))) continue;
			let e = a.get(n);
			if (e === void 0) {
				let t = n.effect instanceof KeyframeEffect ? n.effect.target : null;
				if (e = t !== null && f(t), a.set(n, e), e) {
					let e = () => h(n);
					n.addEventListener("finish", e, { signal: o.signal }), n.addEventListener("cancel", e, { signal: o.signal }), n.addEventListener("remove", e, { signal: o.signal });
				}
			}
			e && (r.add(n), t = !0);
		}
		for (let e of r) {
			let t = e.effect instanceof KeyframeEffect ? e.effect.target : null;
			e.playState === "running" && t?.isConnected || r.delete(e);
		}
		return t;
	}, v = (e) => {
		let t = e && !u ? 250 : 16;
		return (u || performance.now() - c >= t) && _(), g();
	};
	e.addEventListener("transitionrun", (e) => p(e.target, `t:${e.propertyName}`), s), e.addEventListener("transitionend", (e) => m(e.target, `t:${e.propertyName}`), s), e.addEventListener("transitioncancel", (e) => m(e.target, `t:${e.propertyName}`), s), e.addEventListener("animationstart", (e) => p(e.target, `a:${e.animationName}`), s), e.addEventListener("animationend", (e) => m(e.target, `a:${e.animationName}`), s), e.addEventListener("animationcancel", (e) => m(e.target, `a:${e.animationName}`), s);
	let y = () => {
		u = !0, l = performance.now(), d ||= requestAnimationFrame(() => {
			d = 0, (u || c <= l) && _() && t();
		});
	};
	for (let t of [
		"pointerdown",
		"pointerup",
		"click",
		"keydown"
	]) e.addEventListener(t, y, s);
	return {
		get active() {
			return v(!1);
		},
		peek() {
			return g();
		},
		check: v,
		hint() {
			u = !0;
		},
		scriptedAnimations() {
			if (u || performance.now() - c >= 16) _();
			else if (i.length > 0) {
				let e = 0;
				for (let t = 0; t < i.length; t += 1) {
					let n = i[t];
					n.playState === "running" && (e !== t && (i[e] = n), e += 1);
				}
				i.length = e;
			}
			return i;
		},
		destroy() {
			o.abort(), cancelAnimationFrame(d), d = 0, n.clear(), r.clear(), i = [];
		}
	};
}
// src/scene/ios/boost.ts
function et(e = document.body) {
	let t = document.createElement("div");
	t.className = M, t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), e.append(t);
	let n = document.createElement("span");
	return n.className = p, {
		start() {
			n.isConnected || t.append(n);
		},
		rest() {
			n.remove();
		},
		remove() {
			t.remove();
		}
	};
}
// src/scene/ios/detect.ts
var tt = () => typeof window < "u" && "GestureEvent" in window && nt();
function nt() {
	return typeof navigator > "u" ? !1 : /\b(iPhone|iPad|iPod)\b/.test(navigator.userAgent) ? !0 : navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}
// src/scene/telemetry.ts
var rt = {
	frame: "page.frame",
	measure: "page.measure",
	capture: "page.capture",
	captureItems: "page.capture.items",
	gap: "page.gap",
	inFlight: "page.inflight",
	inputSample: "input.sample",
	inputUnique: "input.unique",
	workerPresent: "worker.present",
	workerUnderlay: "worker.underlay",
	workerFrost: "worker.frost",
	workerGlass: "worker.glass",
	workerCopy: "worker.copy"
}, it = "liquid-glass", at = "worker.", ot = /* @__PURE__ */ new Set();
function st(e) {
	let t = e.reportEveryMs ?? 1e3, n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map(), s = e.enabled, c, l = 0, u = () => s || i.size > 0, d = (e) => {
		let t = u();
		e();
		let n = u();
		if (n !== t) for (let e of a) e(n);
	}, f = (e, t, n) => {
		let r = o.get(e);
		r ? (r.count += t, r.ms += n) : o.set(e, {
			count: t,
			ms: n
		});
	}, p = () => {
		let e = performance.now(), t = {};
		for (let [e, n] of o) t[e] = n;
		o = /* @__PURE__ */ new Map();
		let r = {
			at: e,
			intervalMs: e - l,
			counters: t
		};
		l = e;
		for (let e of n) e(r);
	}, m = () => {
		let e = s && n.size > 0;
		e && c === void 0 ? (o = /* @__PURE__ */ new Map(), l = performance.now(), c = setInterval(p, t)) : !e && c !== void 0 && (clearInterval(c), c = void 0);
	};
	return {
		get enabled() {
			return s;
		},
		tick(e, t = 0) {
			s && f(e, 1, t);
		},
		time(e, t) {
			if (!s) return t();
			let n = performance.now();
			try {
				return t();
			} finally {
				f(e, 1, performance.now() - n);
			}
		},
		mark(e) {
			if (!ot.has(e)) {
				ot.add(e);
				try {
					performance.mark(e, { detail: { source: it } });
				} catch {
					performance.mark(e);
				}
			}
		},
		merge(e) {
			for (let t of i) t(e);
			if (s) for (let t in e) {
				let n = e[t];
				n && f(t.startsWith(at) ? t : at + t, n.count, n.ms);
			}
		},
		subscribeWorker(e) {
			return d(() => i.add(e)), () => d(() => i.delete(e));
		},
		get workerWanted() {
			return u();
		},
		watchWorkerWanted(e) {
			return a.add(e), () => a.delete(e);
		},
		subscribeFrames(e) {
			return r.add(e), () => {
				r.delete(e);
			};
		},
		get tracing() {
			return r.size > 0;
		},
		frame(e, t) {
			for (let n of r) n(e, t);
		},
		subscribe(e) {
			return n.add(e), m(), () => {
				n.delete(e), m();
			};
		},
		setEnabled(e) {
			e !== s && (d(() => s = e), o = /* @__PURE__ */ new Map(), m());
		}
	};
}
// src/scene/ios/drag-pad.ts
var ct = {
	extent: 4e5,
	period: 120,
	idleMs: 150,
	haltFrames: 1
};
function lt(e, t) {
	let n = e.scrollLeft, r = e.scrollTop;
	e.style.overflow = "hidden", e.scrollLeft = n, e.scrollTop = r;
	let i = (t) => requestAnimationFrame(() => {
		t > 1 ? i(t - 1) : e.style.overflow = "";
	});
	i(t);
}
function ut(e, n, r) {
	let i = document.createElement("div");
	i.className = w, i.setAttribute("aria-hidden", "true"), i.setAttribute("data-lg-ignore", "");
	let a = document.createElement("div");
	a.className = t, a.dir = "ltr";
	let o = document.createElement("div");
	o.style.width = `${ct.extent}px`, o.style.height = `${ct.extent}px`, a.append(o), i.append(a), e.append(i);
	let s = ct.extent / 2 - ct.extent / 2 % ct.period, c = new AbortController(), l = {
		passive: !0,
		signal: c.signal
	}, u = 1, d = 0, f = 0, p = null, m = !1, h = 0, g = 0, _ = {
		left: 0,
		top: 0
	}, v = null, y = !1, b = () => a.scrollLeft + d, x = () => a.scrollTop + f, S = () => p ? {
		x: p.x - (b() - p.left) / u,
		y: p.y - (x() - p.top) / u
	} : null, C = () => {
		u = Math.max(1, window.devicePixelRatio || 1), a.style.width = `${e.clientWidth * u}px`, a.style.height = `${e.clientHeight * u}px`, a.style.transform = `scale(${1 / u})`;
	}, T = (e = !1) => {
		if (!e && (h > 0 || p || m)) return;
		let t = (e) => {
			let t = e - s;
			return t - t % ct.period;
		}, n = t(a.scrollLeft), r = t(a.scrollTop);
		if (n === 0 && r === 0) return;
		let i = {
			left: a.scrollLeft,
			top: a.scrollTop
		};
		a.scrollLeft = i.left - n, a.scrollTop = i.top - r, d += i.left - a.scrollLeft, f += i.top - a.scrollTop;
	}, E = () => {
		window.clearTimeout(g), g = window.setTimeout(() => {
			m && (m = !1, v?.(), v = null, p = null, n.rest?.()), T();
		}, ct.idleMs);
	}, D = () => {
		let e = S();
		if (r.telemetry.tick(rt.inputSample), !e) return;
		let t = {
			left: b(),
			top: x()
		};
		(t.left !== _.left || t.top !== _.top) && (_ = t, r.telemetry.tick(rt.inputUnique), m ? n.coast?.(e) : n.move(e));
	}, O = (e) => {
		window.clearTimeout(g), m = !1, p || T(!0), p = {
			x: e.x,
			y: e.y,
			left: b(),
			top: x()
		}, _ = {
			left: p.left,
			top: p.top
		}, v ??= r.addSampler(D), r.wake();
	}, k = (e) => {
		y && (y = !1, e && D(), n.up(e), e && n.coast ? (m = !0, E()) : (p = null, v?.(), v = null, lt(a, ct.haltFrames), E()));
	}, A = (t) => {
		let n = e.getBoundingClientRect(), r = e.offsetWidth / (n.width || 1), i = e.offsetHeight / (n.height || 1);
		return {
			x: (t.clientX - n.left) * r,
			y: (t.clientY - n.top) * i
		};
	};
	a.addEventListener("pointerdown", (e) => {
		if (e.pointerType !== "touch" || y) return;
		let t = A(e);
		n.down(t) && (y = !0, O(t));
	}, { signal: c.signal });
	let j = (e) => {
		h = e.targetTouches.length, h === 0 && (k(e.type === "touchend"), E());
	};
	a.addEventListener("touchstart", (e) => {
		h = e.targetTouches.length, r.wake();
	}, l), a.addEventListener("touchend", j, l), a.addEventListener("touchcancel", j, l), a.addEventListener("scroll", () => {
		E(), r.wake();
	}, l), a.addEventListener("contextmenu", (e) => e.preventDefault(), { signal: c.signal });
	let M = typeof ResizeObserver < "u" ? new ResizeObserver(C) : null;
	M?.observe(e);
	let N = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, P = () => {
		N?.removeEventListener?.("change", P), N = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, N?.addEventListener?.("change", P), C();
	};
	return N?.addEventListener?.("change", P), C(), T(!0), {
		element: i,
		get active() {
			return y;
		},
		destroy() {
			c.abort(), M?.disconnect(), N?.removeEventListener?.("change", P), window.clearTimeout(g), v?.(), i.remove();
		}
	};
}
// src/scene/tripwire.ts
var dt = 4, ft = [.05, .95];
function pt(e) {
	if (typeof IntersectionObserver > "u" || document.scrollingElement !== document.documentElement) return null;
	let t = document.createElement("div");
	t.className = C, t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), document.body.append(t);
	let n = !1, r = new IntersectionObserver((t) => {
		n && t.some((e) => e.intersectionRatio <= (ft[0] ?? 0) || e.intersectionRatio >= (ft[1] ?? 1)) && (n = !1, e());
	}, { threshold: ft });
	return r.observe(t), {
		arm() {
			let e = dt / (window.devicePixelRatio || 1), r = parseFloat(t.style.top) || 0, i = t.getBoundingClientRect().top;
			t.style.top = `${r - i - e}px`, t.style.height = `${e * 2}px`, n = !0;
		},
		destroy() {
			r.disconnect(), t.remove();
		}
	};
}
// src/scene/pacer.ts
var Y = {
	displayHz: 120,
	samplesPerFrame: 2,
	afterVsyncMs: -1,
	showAfterMs: 3,
	slackMs: 1.5,
	holdMs: 1e3,
	parkAfterMs: 400,
	framesInFlight: 2,
	stepCapFrames: 12
}, mt = 1e3 / Y.displayHz - 1e3 / Y.displayHz / Y.samplesPerFrame / 2, X = 1e3 / Y.displayHz, ht = X / Y.samplesPerFrame;
function gt() {
	let e = 0, t = 0, n = () => Math.atan2(t, e) / (2 * Math.PI) * X + Y.afterVsyncMs;
	return {
		see(n) {
			let r = 2 * Math.PI * (n % X) / X;
			e = e * .9 + Math.cos(r), t = t * .9 + Math.sin(r);
		},
		frameAt(e) {
			let t = n();
			return t + Math.floor((e - t + Y.slackMs) / X) * X;
		},
		sampleAfter(e) {
			let t = n();
			return t + Math.ceil((e - t) / ht) * ht;
		},
		sampleBefore(e) {
			let t = n();
			return t + Math.floor((e - t) / ht) * ht;
		}
	};
}
function _t(e) {
	let { gesture: t, boost: n, telemetry: r } = e, i = t ? new MessageChannel() : null, a = !1, o = !1, s = 0, c = 0, l = () => {
		c &&= (window.clearTimeout(c), 0);
	}, u = -Infinity, d = !1, f = 0, p = -Infinity, m = performance.now(), h = -Infinity, g = !1, _ = !1, v = {
		active: !1,
		pinned: !1,
		frame: 0,
		hold: 0
	}, y = gt(), b = (e) => {
		v.active && !a && (y.see(e), v.frame = requestAnimationFrame(b));
	}, x = () => {
		window.clearTimeout(v.hold), cancelAnimationFrame(v.frame), n?.rest(), v.active = !1;
	}, S = () => {
		t && !a && (window.clearTimeout(v.hold), v.active || (v.active = !0, n?.start(), v.frame = requestAnimationFrame(b)));
	}, C = () => {
		v.active && !v.pinned && (window.clearTimeout(v.hold), v.hold = window.setTimeout(x, Y.holdMs));
	}, w = () => {
		s && cancelAnimationFrame(s), s = 0, l(), o = !1, e.park(), D?.arm(), C();
	}, T = (n, i = !1) => {
		if (s = 0, a || !o) return;
		let c = n ?? (t ? y.frameAt(performance.now()) : performance.now());
		if (e.sample(c), !i) {
			if (g && c - p < mt && c - m < mt) {
				E();
				return;
			}
			if (!g && !_ && c - h < mt && c - f <= Y.parkAfterMs) {
				m = Math.max(m, c), E();
				return;
			}
		}
		_ = !1, h = c;
		let { draw: l, awake: u } = e.wants(c), d = Math.min(Math.max(0, c - m) / 1e3, Y.stepCapFrames / Y.displayHz);
		if (l && (i || c - p >= mt) && e.inFlight() < Y.framesInFlight) {
			m = Math.max(m, c);
			let t = p;
			p = c, e.draw(c, d) && (r.tick(rt.frame), g && c - t >= 20 && Number.isFinite(t) && r.tick(rt.gap, c - t)), f = c;
		} else l && c - m >= mt ? (m = c, e.step(c, d), f = c) : !l && !u && (m = Math.max(m, c));
		g = l, !l && !u && c - f > Y.parkAfterMs ? w() : E();
	}, E = () => {
		a || (i ? d || (d = !0, i.port2.postMessage(0)) : s = requestAnimationFrame(T));
	};
	i && (i.port1.addEventListener("message", () => {
		if (d = !1, a || !o) return;
		let e = performance.now(), t = y.sampleAfter(u + ht / 2);
		l(), t <= e ? (u = y.sampleBefore(e), T()) : (u = t, c = window.setTimeout(() => {
			c = 0, T();
		}, Math.max(0, u - e)));
	}), i.port1.start());
	let D = pt(() => k.wake()), O = () => {
		document.visibilityState === "visible" ? k.wake() : o && (s && cancelAnimationFrame(s), s = 0, l(), o = !1, x());
	};
	document.addEventListener("visibilitychange", O);
	let k = {
		get running() {
			return o;
		},
		drawNow() {
			a || document.visibilityState === "hidden" || (s && cancelAnimationFrame(s), s = 0, l(), f = performance.now(), u = f, _ = !0, S(), o = !0, T(void 0, !0));
		},
		wake() {
			a || document.visibilityState === "hidden" || (f = performance.now(), _ = !0, S(), o || (m = performance.now(), u = -Infinity, g = !1, o = !0, E()));
		},
		pin(e) {
			v.pinned = e, e ? S() : o || C();
		},
		destroy() {
			a = !0, o = !1, s && cancelAnimationFrame(s), s = 0, l(), x(), i?.port1.close(), i?.port2.close(), D?.destroy(), document.removeEventListener("visibilitychange", O);
		}
	};
	return k;
}
// src/scene/stacking.ts
var vt = (e, t) => e.position !== "static" || t !== null && /^(inline-)?(flex|grid)$/.test(t.display);
function yt(e, t, n) {
	return !!(e === e.ownerDocument.documentElement || t.position === "fixed" || t.position === "sticky" || t.zIndex !== "auto" && vt(t, n) || parseFloat(t.opacity) < 1 || t.transform !== "none" || t.translate !== "none" || t.rotate !== "none" || t.scale !== "none" || t.filter !== "none" || (t.backdropFilter ?? "none") !== "none" || t.clipPath !== "none" || (t.maskImage ?? "none") !== "none" || t.mixBlendMode !== "normal" || t.isolation === "isolate" || /\b(transform|opacity|filter|translate|rotate|scale)\b/.test(t.willChange) || /\b(layout|paint|strict|content)\b/.test(t.contain) || t.containerType === "size" || t.containerType === "inline-size");
}
function bt(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = (e) => {
		let t = n.get(e);
		return t || (t = getComputedStyle(e), n.set(e, t)), t;
	}, i = (e) => {
		let n = t.get(e);
		if (!n) {
			let i = r(e), a = e.parentElement ? r(e.parentElement) : null, o = i.zIndex !== "auto" && vt(i, a) && parseInt(i.zIndex, 10) || 0;
			n = {
				context: yt(e, i, a),
				z: o
			}, t.set(e, n);
		}
		return n;
	}, a = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = [t];
		for (let n = t.parentElement; n; n = n.parentElement) i(n).context && e.push(n);
		a.set(t, e);
	}
	let o = (e, t) => {
		if (e === t) return 0;
		if (e.contains(t)) return -1;
		if (t.contains(e)) return 1;
		let n = a.get(e) ?? [e], r = a.get(t) ?? [t], o = n.length - 1, s = r.length - 1;
		for (; o > 0 && s > 0 && n[o] === r[s];) --o, --s;
		let c = n[o] ?? e, l = r[s] ?? t, u = i(c).z, d = i(l).z;
		return u === d ? c.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1 : u - d;
	}, s = [...e].sort(o);
	return new Map(s.map((e, t) => [e, t + 1]));
}
var xt = [
	"transform",
	"translate",
	"rotate",
	"scale"
], St = (e) => xt.includes(e);
function Ct(e, t) {
	let n = 0, r = 0;
	for (let i = t; i < e.length; i += 1) {
		let t = e.charCodeAt(i);
		if (t === 92) i += 1;
		else if (r) t === r && (r = 0);
		else if (t === 34 || t === 39) r = t;
		else if (t === 40) n += 1;
		else if (t === 41) n = Math.max(0, n - 1);
		else if (t === 59 && n === 0) return i;
	}
	return e.length;
}
function wt(e) {
	let t = {
		rest: [],
		transforms: {}
	};
	for (let n = 0;;) {
		let r = Ct(e, n), i = e.slice(n, r), a = i.indexOf(":"), o = (a < 0 ? "" : i.slice(0, a)).trim().toLowerCase();
		if (St(o) ? t.transforms[o] = i.slice(a + 1).trim() : i.trim() && t.rest.push(i.trim()), r >= e.length) return t;
		n = r + 1;
	}
}
var Z = (e) => e >= 9 && e <= 13 || e === 32 || e === 160 || e === 5760 || e >= 8192 && e <= 8202 || e === 8232 || e === 8233 || e === 8239 || e === 8287 || e === 12288 || e === 65279;
function Tt(e, t, n, r) {
	if (n - t !== r.length) return !1;
	for (let n = 0; n < r.length; n += 1) {
		let i = e.charCodeAt(t + n);
		if ((i >= 65 && i <= 90 ? i + 32 : i) !== r.charCodeAt(n)) return !1;
	}
	return !0;
}
function Et(e, t, n) {
	let r = e.indexOf("/*", t);
	if (r >= 0 && r + 2 <= n) return !0;
	for (let r = e.indexOf("(", t + 3); r >= 0 && r < n;) {
		if (Tt(e, r - 3, r, "var")) return !0;
		r = e.indexOf("(", r + 1);
	}
	return !1;
}
var Dt = [
	"none",
	"initial",
	"inherit",
	"unset",
	"revert",
	"revert-layer"
];
function Ot(e, t, n) {
	for (; t < n && Z(e.charCodeAt(t));) t += 1;
	for (; n > t && Z(e.charCodeAt(n - 1));) --n;
	if (n - t >= 9 && Tt(e, n - 9, n, "important")) {
		let r = n - 9;
		for (; r > t && Z(e.charCodeAt(r - 1));) --r;
		if (r > t && e.charCodeAt(r - 1) === 33) for (n = r - 1; n > t && Z(e.charCodeAt(n - 1));) --n;
	}
	if (t === n) return !1;
	for (let r of Dt) if (Tt(e, t, n, r)) return !1;
	return !Et(e, t, n);
}
function Q(e, t, n) {
	let r = e.indexOf(":", t);
	if (r < 0 || r >= n) return -1;
	for (; t < r && Z(e.charCodeAt(t));) t += 1;
	for (; r > t && Z(e.charCodeAt(r - 1));) --r;
	for (let n = 0; n < xt.length; n += 1) if (Tt(e, t, r, xt[n])) return n;
	return -1;
}
function kt(e, t, n, r, i, a) {
	for (; t < n && Z(e.charCodeAt(t));) t += 1;
	for (; n > t && Z(e.charCodeAt(n - 1));) --n;
	for (; i < a && Z(r.charCodeAt(i));) i += 1;
	for (; a > i && Z(r.charCodeAt(a - 1));) --a;
	if (n - t !== a - i) return !1;
	for (let a = 0; t + a < n; a += 1) if (e.charCodeAt(t + a) !== r.charCodeAt(i + a)) return !1;
	return !0;
}
function At(e, t) {
	let n = Math.min(e.length, t.length), r = 0;
	for (; r < n && e.charCodeAt(r) === t.charCodeAt(r);) r += 1;
	let i = 0;
	for (; i < n - r && e.charCodeAt(e.length - 1 - i) === t.charCodeAt(t.length - 1 - i);) i += 1;
	let a = -1, o = -1, s = 0, c = 0, l = -1;
	for (let t = 0;;) {
		let n = Ct(e, t), i = Q(e, t, n);
		if (i >= 0 && (s & 1 << i && (c |= 1 << i), s |= 1 << i), a < 0 && n >= r && (a = t, o = n, l = i), n >= e.length) break;
		t = n + 1;
	}
	let u = e.length - i;
	if (o < u) return;
	let d = Ct(t, a);
	if (d - (t.length - i) !== o - u) return;
	let f = Q(t, a, d);
	if (l < 0 && f < 0) return kt(e, a, o, t, a, d);
	if (l !== f || c & 1 << l) return;
	let p = e.indexOf(":", a) + 1, m = t.indexOf(":", a) + 1;
	return kt(e, p, o, t, m, d) || Ot(e, p, o) && Ot(t, m, d);
}
function jt(e, t) {
	if (e === t) return !0;
	if (e !== null && t !== null) {
		let n = At(e, t);
		if (n !== void 0) return n;
	}
	let n = wt(e ?? ""), r = wt(t ?? "");
	if (n.rest.length !== r.rest.length) return !1;
	for (let e = 0; e < n.rest.length; e += 1) if (n.rest[e] !== r.rest[e]) return !1;
	for (let e of xt) {
		let t = n.transforms[e], i = r.transforms[e];
		if (t !== i && !(t !== void 0 && i !== void 0 && Ot(t, 0, t.length) && Ot(i, 0, i.length))) return !1;
	}
	return !0;
}
function Mt(e) {
	let t = e.rect, n = Math.max(e.magnify, .05), r = n < 1 ? (1 / n - 1) * Math.max(t.width, t.height) * .5 : 0, i = Math.min(t.width, t.height), a = e.expansion ?? e.lift, o = 0;
	return e.role === "body" && (o = Math.max(60, .25 * i)), e.role === "thumb" && (o = Math.abs(50 - 41 * a) * e.lift), e.role === "lens" && (o = e.selectionLens ? (9 * Math.abs(a) + i / 19) * e.lift : .101 * i * e.lift), 4 + r + o;
}
// src/scene/surface.ts
function Nt(e, t, n) {
	let r = e.trim().split(/\s+/), i = (e, t) => {
		if (!e) return 0;
		let n = parseFloat(e);
		return Number.isFinite(n) ? e.endsWith("%") ? n / 100 * t : n : 0;
	}, a = i(r[0], t), o = r.length > 1 ? i(r[1], n) : r[0]?.endsWith("%") ? i(r[0], n) : a;
	return Math.min(a, o);
}
function Pt(e, t, n) {
	return x([
		Nt(e.borderTopLeftRadius, t, n),
		Nt(e.borderTopRightRadius, t, n),
		Nt(e.borderBottomRightRadius, t, n),
		Nt(e.borderBottomLeftRadius, t, n)
	], {
		width: t,
		height: n
	});
}
function Ft(e, t) {
	return !(t.visibility !== "visible" || t.contentVisibility === "hidden" || typeof e.checkVisibility == "function" && !e.checkVisibility({
		visibilityProperty: !0,
		contentVisibilityAuto: !0
	}));
}
var It = /* @__PURE__ */ new WeakMap();
function Lt(e) {
	let t = It.get(e);
	return t || (t = getComputedStyle(e), It.set(e, t)), t;
}
var Rt = (e) => {
	let t = parseFloat(e.opacity);
	return Number.isFinite(t) ? t : 1;
};
function zt(e, t, n) {
	let r = t.get(e);
	if (r !== void 0) return r;
	let i = e.parentElement, a = i ? t.get(i) : 1;
	if (a !== void 0) {
		let r = a * Rt(n ?? Lt(e));
		return t.set(e, r), r;
	}
	let o = [], s = 1;
	for (let n = e; n; n = n.parentElement) {
		let e = t.get(n);
		if (e !== void 0) {
			s = e;
			break;
		}
		o.push(n);
	}
	for (let e = o.length - 1; e >= 0; --e) {
		let r = o[e];
		s *= Rt(e === 0 && n ? n : Lt(r)), t.set(r, s);
	}
	return s;
}
function Bt(e) {
	let t = e.ownerDocument.createElement("canvas");
	return t.width = t.height = 1, t.setAttribute("data-lg-canvas", ""), t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), t.tabIndex = -1, e.prepend(t), t;
}
function Vt(e, t, n, r, i, a) {
	let o = (t.width > 0 ? e.width / t.width : 1) || 1, s = (t.height > 0 ? e.height / t.height : 1) || 1, [c, l, u, d] = n, f = -d, p = -c, m = t.width + l, h = t.height + u, g = i >= .5 ? i + .5 : 0, _ = g > 0 ? 2.5 * g + Math.max(4, g) + 2 : 0;
	for (let e of r) {
		let t = e.rect, n = Mt(e) + _;
		f = Math.min(f, t.x - n), p = Math.min(p, t.y - n), m = Math.max(m, t.x + t.width + n), h = Math.max(h, t.y + t.height + n);
	}
	return e.x + f * o - 1 < a.width && e.x + m * o + 1 > 0 && e.y + p * s - 1 < a.height && e.y + h * s + 1 > 0;
}
function Ht(e) {
	return e.overflowX !== "visible" || e.overflowY !== "visible";
}
function Ut(e, t, n) {
	n === "child" ? (e.parentNode !== t || t.firstChild !== e) && t.prepend(e) : e.nextSibling !== t && t.before(e);
}
var Wt = [
	"position",
	"zIndex",
	"transform",
	"transformOrigin",
	"opacity",
	"visibility"
];
function Gt(e) {
	for (let t of Wt) e.style[t] = "";
}
function Kt(e, t, n, r, i) {
	let [a, o, s, c] = n, l = r === "child" ? -t.left : i.left, u = r === "child" ? -t.top : i.top;
	return {
		left: l - c,
		top: u - a,
		width: e.width + c + o,
		height: e.height + a + s
	};
}
function qt(e, t, n, r) {
	let i = (t, n) => Math.abs(e.width - t) <= 1 && Math.abs(e.height - n) <= 1, a = t.findLastIndex(({ pixels: e }) => i(e.width, e.height)), { width: o, height: s } = e.style;
	return a >= 0 || i(parseFloat(o) * r, parseFloat(s) * r) ? a : t.findLastIndex(({ frame: e }) => e <= n);
}
function Jt(e, t, n) {
	let r = [], i = e.translate;
	if (i && i !== "none") {
		let [e = "0px", n = "0px", a = "0px"] = i.split(/\s+/), o = (e, t) => e.endsWith("%") ? `${parseFloat(e) / 100 * t}px` : e;
		r.push(`translate3d(${o(e, t.width)}, ${o(n, t.height)}, ${a})`);
	}
	let a = e.rotate;
	if (a && a !== "none") {
		let e = a.split(/\s+/), t = {
			x: "1, 0, 0",
			y: "0, 1, 0",
			z: "0, 0, 1"
		}[e[0] ?? ""];
		e.length === 1 ? r.push(`rotate(${e[0]})`) : t ? r.push(`rotate3d(${t}, ${e[1]})`) : r.push(`rotate3d(${e.join(", ")})`);
	}
	let o = e.scale;
	o && o !== "none" && r.push(`scale3d(${[
		...o.split(/\s+/),
		"1",
		"1"
	].slice(0, 3).join(", ")})`), e.transform && e.transform !== "none" && r.push(e.transform);
	let [s = "0px", c = "0px", l = "0px"] = e.transformOrigin.split(/\s+/), [u, , , d] = n;
	return {
		position: e.position === "fixed" ? "fixed" : "absolute",
		zIndex: e.zIndex,
		transform: r.join(" "),
		transformOrigin: `${parseFloat(s) + d}px ${parseFloat(c) + u}px ${l}`,
		opacity: e.opacity,
		visibility: e.visibility
	};
}
// src/scene/light.ts
var Yt = /* @__PURE__ */ new WeakMap();
function Xt(e, t) {
	let n = Yt.get(e);
	if (!n) {
		let t = {}, r = /* @__PURE__ */ new Set(), i = () => r.forEach((e) => e()), a = (e) => {
			(e.pointerType !== "touch" || e.type !== "pointermove" || e.buttons) && (t.pointer = {
				x: e.clientX,
				y: e.clientY
			}, i());
		}, o = () => {
			t.pointer = void 0, i();
		}, s = (e) => {
			e.pointerType === "touch" && o();
		}, c = (e) => {
			e.relatedTarget || o();
		}, l, u = (e) => {
			e.beta !== null && e.gamma !== null && (l ??= {
				beta: e.beta,
				gamma: e.gamma
			}, l.beta += (e.beta - l.beta) * .02, l.gamma += (e.gamma - l.gamma) * .02, t.tilt = {
				x: e.gamma - l.gamma,
				y: e.beta - l.beta
			}, i());
		}, d = {
			capture: !0,
			passive: !0
		};
		e.addEventListener("pointermove", a, d), e.addEventListener("pointerdown", a, d), e.addEventListener("pointerup", s, d), e.addEventListener("pointercancel", s, d), e.document.addEventListener("mouseout", c, d), e.addEventListener("blur", o);
		let f = typeof e.DeviceOrientationEvent?.requestPermission != "function" && "DeviceOrientationEvent" in e;
		f && e.addEventListener("deviceorientation", u, { passive: !0 }), n = {
			light: t,
			wakes: r,
			dispose() {
				e.removeEventListener("pointermove", a, d), e.removeEventListener("pointerdown", a, d), e.removeEventListener("pointerup", s, d), e.removeEventListener("pointercancel", s, d), e.document.removeEventListener("mouseout", c, d), e.removeEventListener("blur", o), f && e.removeEventListener("deviceorientation", u);
			}
		}, Yt.set(e, n);
	}
	let r = n;
	return r.wakes.add(t), {
		light: r.light,
		release() {
			r.wakes.delete(t), r.wakes.size === 0 && (r.dispose(), Yt.delete(e));
		}
	};
}
var Zt = -3 * Math.PI / 4;
function Qt(e, t, n) {
	if (e.pointer) {
		let r = e.pointer.x - t, i = e.pointer.y - n;
		if (Math.hypot(r, i) > 1) return Math.atan2(i, r);
	}
	if (e.tilt) {
		let t = -Math.SQRT1_2 + e.tilt.x / 40, n = -Math.SQRT1_2 + e.tilt.y / 40;
		if (Math.hypot(t, n) > .05) return Math.atan2(n, t);
	}
	return Zt;
}
function $t(e, t, n, r = .09) {
	let i = (t - e) % Math.PI;
	return i > Math.PI / 2 && (i -= Math.PI), i < -Math.PI / 2 && (i += Math.PI), Math.abs(i) < .002 ? {
		angle: e + i,
		moving: !1
	} : {
		angle: e + i * (1 - Math.exp(-Math.max(0, n) / r)),
		moving: !0
	};
}
// src/scene/scene.ts
var en = (e) => e === void 0 || !Number.isFinite(e) ? 1 : Math.min(1, Math.max(0, e)), tn = (e, t) => e === t || e !== null && t !== null && e[0] === t[0] && e[1] === t[1] && e[2] === t[2] && e[3] === t[3], nn = (e, t) => e === t || e !== null && t !== null && e.position === t.position && e.zIndex === t.zIndex && e.transform === t.transform && e.transformOrigin === t.transformOrigin && e.opacity === t.opacity && e.visibility === t.visibility, rn = (e, t) => {
	e.style.left = `${t.left}px`, e.style.top = `${t.top}px`, e.style.width = `${t.width}px`, e.style.height = `${t.height}px`;
}, an = {
	x: 0,
	y: 0,
	width: 0,
	height: 0
}, on = {}, sn = 300, cn = 7, ln = 24, un = 120, dn = (e) => !e || e[3] === 0, fn = /var\(|currentcolor|light-dark\(|color-mix\(/i, pn = "[data-lg-menu-popup],[data-lg-popover],[data-lg-dialog-popup]", mn = 3, hn = (e, t) => t && !e.matches(pn), gn = { matches: !1 }, _n = (e) => typeof matchMedia == "function" ? matchMedia(e) ?? gn : gn, vn = (e, t, n) => e ? he(me(e, t, n ?? void 0)) : null, yn = null;
function bn(e, t) {
	yn = {
		createRenderClient: e,
		createCapture: t
	};
}
function xn(e = {}) {
	let t = e.root ?? document.body, n = t.ownerDocument;
	r(n);
	let o = tt(), d = st({ enabled: e.telemetry ?? !1 });
	d.mark("liquid-glass:scene");
	let f = _n("(prefers-color-scheme: dark)"), p = _n("(prefers-reduced-motion: reduce)"), m = _n("(pointer: coarse)"), h = e.appearance ?? "auto", g = e.material ?? "regular", b = e.tintAmount, x = e.backdrop, S = e.adaptive ?? !0, C = e.specular ?? !1, w = (e) => e.options.specular ?? C, T = () => h === "auto" ? f.matches ? "dark" : "light" : h, D = (e) => e.options.appearance ?? T(), O = (e) => e.options.adaptive ?? S, k = (e) => (e.options.material ?? g) === "regular" && e.options.appearance === null && e.options.tint === null && e.options.body && Ee(e.size.width, e.size.height, e.options.floating), A = 0, j = (e) => {
		let t = e.options.tint, n = e.tintCache;
		if (!t) return n.raw !== null && (n.raw = null, n.dynamic = !1, n.rgba = null, n.tone = null), n;
		if (n.raw === t && (!n.dynamic || n.frame === A)) return n;
		let r = fn.test(t), i = me(t, e.element, e.computedStyle ?? void 0);
		return n.raw = t, n.dynamic = r, n.rgba = i, n.tone = he(i), n.frame = A, n;
	}, M = (e) => ({
		kind: e.options.material ?? g,
		appearance: D(e),
		flips: k(e),
		tintTone: j(e).tone
	}), N = null, P = (e = !1) => {
		if (z || R || !G || !ze) return;
		let n = te();
		N && n.every((e, t) => e === N?.[t]) && !e || (N = n, G.destroy(), G = ze(t, Ue, { backdrop: n }));
	}, F = [], ee = null, te = () => {
		let e = null;
		if (x && ee?.option === x ? e = ee.color : x && (e = me(x, t), fn.test(x) || (ee = {
			option: x,
			color: e
		})), e) return e;
		let n = 0;
		for (let e = t; e; e = e.parentElement, n += 1) {
			let t = F[n];
			t?.node !== e && (F.length = n, t = {
				node: e,
				style: getComputedStyle(e),
				text: "",
				color: null
			}, F.push(t));
			let r = t.style.backgroundColor;
			r !== t.text && (t.text = r, t.color = de(r));
			let i = t.color;
			if (i && !dn(i)) return i;
		}
		return T() === "dark" ? [
			0,
			0,
			0,
			1
		] : [
			1,
			1,
			1,
			1
		];
	}, I = /* @__PURE__ */ new Map(), ne = /* @__PURE__ */ new Map(), re = [], ie = [], ae = (e) => {
		let t = re;
		t.length = 0;
		for (let n of I.values()) {
			let { body: r, floating: i } = n.options;
			n.visible && r && !i && O(n) && !e(n) && (n.screen.width <= 0 || n.screen.height <= 0 || t.push(n));
		}
		if (ne.clear(), t.length < 2) {
			t.length = 0;
			return;
		}
		t.sort((e, t) => e.screen.x - t.screen.x);
		let n = ne, r = ie, i = (e, t) => Math.max(e.x - (t.x + t.width), t.x - (e.x + e.width)) <= ln && Math.max(e.y - (t.y + t.height), t.y - (e.y + e.height)) <= ln, a = (e, t) => (e.options.material ?? g) === (t.options.material ?? g) && D(e) === D(t);
		for (let e = 0; e < t.length; e += 1) {
			let o = t[e];
			for (let s = e + 1; s < t.length; s += 1) {
				let e = t[s];
				if (e.screen.x - (o.screen.x + o.screen.width) > ln) break;
				if (!a(o, e) || !i(o.screen, e.screen)) continue;
				let c = n.get(o), l = n.get(e);
				if (c && l) {
					if (c === l) continue;
					for (let e of l) c.push(e), n.set(e, c);
					l.length = 0;
				} else if (c) c.push(e), n.set(e, c);
				else if (l) l.push(o), n.set(o, l);
				else {
					let t = [o, e];
					r.push(t), n.set(o, t), n.set(e, t);
				}
			}
		}
		let o = (e) => e.screen.width * e.screen.height;
		for (let e of r) e.sort((e, t) => o(t) - o(e) || e.id - t.id);
		r.length = 0, t.length = 0;
	}, oe = /* @__PURE__ */ new Map(), se = /* @__PURE__ */ new Set(), ce = 1, L = 0, R = !1, z = null, B = !0, V = !0, le = !0, ue = !0, fe = !0, pe = "", H = !1, ge = !1, _e = !1, U = 0, ve = window.innerWidth, ye = window.innerHeight, be = !1, xe = -Infinity, Se = -Infinity, Ce = /* @__PURE__ */ new Float32Array(), we = !1, Oe = [], ke = 0, Ae = 0, je = -Infinity, Me = () => {
		ke = 0, !R && !z && d.mark("liquid-glass:drawn");
		let e = Oe.splice(0);
		e.length && requestAnimationFrame(() => e.forEach((e) => e()));
	}, W = null, G = null, ze = null, Be = /* @__PURE__ */ new Set(), Ve = null, He = null, K = /* @__PURE__ */ new Map(), Ue = {
		surfaceOf(e) {
			let t = e instanceof HTMLElement ? I.get(e) : void 0;
			return t ? {
				id: t.id,
				labelsInGlass: t.options.labelsInGlass,
				body: t.options.body,
				rank: t.rank || void 0
			} : null;
		},
		surfaces: () => I.keys(),
		surfaceRect(e) {
			if (!_e) return null;
			let t = e instanceof HTMLElement ? I.get(e) : void 0;
			return t ? t.visible ? t.measured ? t.screen : null : an : null;
		},
		scriptedAnimations: () => t.getRootNode() === n ? q.scriptedAnimations() : null,
		onScrolled() {
			xe = performance.now(), V = !0, $.requestFrame();
		},
		send(e, t) {
			if (W) W.display(e, t);
			else for (let t of e.bitmaps) t.image.close();
		},
		requestFrame() {
			$.requestFrame();
		},
		busy: () => H || ge || q.active,
		telemetry: d
	}, We = (e, n) => {
		if (!(R || z)) {
			d.mark("liquid-glass:engine"), ze = n, W = e({
				desynchronized: nt(),
				telemetry: d,
				onError: (e) => queueMicrotask(() => En(e)),
				onLost: () => {
					at(), ke = 0;
					for (let e of I.values()) e.enterFrom = 0, e.enterPolls = 0, e.labelsFrom = 0, e.labelsShown = !1, e.placed = null, e.pendingGeometry = null, e.canvas.style.display = "none", e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.element.toggleAttribute("data-lg-fallback", hn(e.element, e.options.body));
				},
				onReady: () => {
					R || z || (B = !0, J.drawNow());
				}
			}), Ve = W.onPresented(ft), He = W.onBackdrop((e) => {
				d.mark("liquid-glass:first-reading"), A += 1;
				let t = !1, n = /* @__PURE__ */ new Set();
				for (let t of e) {
					let e = K.get(t.id);
					e && (e.adapt = Ne(e.adapt, M(e), De(t)), n.add(e));
				}
				let r = /* @__PURE__ */ new Set();
				for (let e of n) {
					let n = ne.get(e) ?? [e], i = n.length === 1 ? e.adapt.heard : Fe(n.flatMap((e) => e.adapt.heard ? [{
						levels: e.adapt.heard,
						weight: e.screen.width * e.screen.height
					}] : []));
					if (i) for (let e of n) {
						if (r.has(e)) continue;
						r.add(e);
						let n = Pe(e.adapt, M(e), i);
						e.adapt = n.state, n.changed && (t = !0);
					}
				}
				t && $.requestFrame();
			});
			for (let e of I.values()) W.attach(e.id, e.canvas);
			N = te(), G = ze(t, Ue, { backdrop: N });
			for (let e of Be) e.stop = G.addSource(e.element);
			B = !0, V = !0, le = !0, fe = !0, pe = "", W.inFlight() < 2 && J.drawNow();
		}
	}, Ge = !1, Ke = () => {
		Ge || R || z || (Ge = !0, queueMicrotask(() => {
			Ge = !1, !R && !z && B && W && G && W.inFlight() < 2 && J.drawNow();
		}));
	}, qe = o ? et(n.body) : null, Je = o && n.defaultView ? s(n.defaultView, (e) => {
		R || z || e.closest("[data-lg-ignore]") || (V = !0, $.invalidate(e));
	}) : _, Xe = NaN, Ze = o ? n.createElement("div") : null;
	Ze && (Ze.className = i, Ze.setAttribute("aria-hidden", "true"), Ze.setAttribute("data-lg-ignore", ""), n.body.append(Ze));
	let q = $e(n, () => {
		V = !0, $.requestFrame();
	}), J = _t({
		gesture: o,
		boost: qe,
		telemetry: d,
		sample() {
			for (let e of se) e();
		},
		wants(e) {
			if (z) return {
				draw: B || H,
				awake: be
			};
			let t = q.peek();
			(B || H || t) && (V || ge || t) ? we = !0 : o || be || e - Se >= 80 ? (Se = e, we = !1, G?.scrolledFrom(Ce) && (B = !0, V = !0, xe = e)) : we = !0;
			let n = B || H || t || q.check(!0);
			return {
				draw: n,
				awake: n || be || e - xe < un
			};
		},
		inFlight: () => W?.inFlight() ?? 0,
		draw: (e, t) => xn(e, t),
		step(e, t) {
			Rt(e, t), B = !0;
		},
		park() {
			H = !1, ge = !1;
		}
	}), it = 0, at = () => {
		it &&= (cancelAnimationFrame(it), 0);
	}, ot = () => {
		if (it = 0, R || z) return;
		let e = !1, t = m.matches ? 40 : 12;
		for (let n of I.values()) {
			n.enterFrom > 0 && Ae >= n.enterFrom ? (n.enterPolls += 1, !dt(n) && n.enterPolls < 12 && (e = !0)) : lt(n) && (n.labelsPolls += 1, dt(n) || (e = !0));
			let r = n.pendingGeometry;
			if (!r) continue;
			r.polls += 1;
			let i = n.canvas, { boxes: a } = r, o = r.polls > t ? a.length - 1 : qt(i, a, Ae, window.devicePixelRatio || 1);
			o >= 0 && (rn(i, a[o]), a.splice(0, o + 1), r.polls = 0), a.length ? e = !0 : n.pendingGeometry = null;
		}
		e ? it = requestAnimationFrame(ot) : ke !== 0 && Ae >= ke && Me();
	}, ct = () => {
		if (!W || !G || H || q.active || !G.settled()) return !1;
		for (let e of I.values()) if (e.pendingGeometry || o && u.has(e.element)) return !1;
		for (let e of I.values()) if (e.visible && !e.culled && O(e) && e.adapt.shown === null) return !1;
		return !0;
	}, lt = (e) => e.options.steady && e.options.labelsInGlass && !e.labelsShown && e.labelsFrom > 0 && Ae >= e.labelsFrom && e.labelsPolls < cn && m.matches;
	function dt(e) {
		if (e.enterFrom > 0 && Ae >= e.enterFrom) {
			if (e.canvas.width === 1 && e.canvas.height === 1) return !1;
			e.enterFrom = -1, e.element.removeAttribute("data-lg-fallback"), e.element.setAttribute("data-lg-entered", ""), e.options.labelsInGlass && G?.invalidate(e.element);
		}
		return !lt(e) && (e.labelsShown !== e.options.labelsInGlass && e.labelsFrom > 0 && Ae >= e.labelsFrom && (e.labelsShown = e.options.labelsInGlass, e.element.toggleAttribute("data-lg-labels", e.labelsShown), e.element.removeAttribute("data-lg-ink")), !0);
	}
	function ft(e) {
		d.mark("liquid-glass:first-present"), Ae = e;
		for (let e of I.values()) !dt(e) && (e.enterPolls < 12 || lt(e)) && !it && (it = requestAnimationFrame(ot));
		ke !== 0 && e >= ke && !it && Me();
	}
	let pt = (e) => e instanceof Element && (e.hasAttribute("data-lg-canvas") || e.closest("[data-lg-ignore]") !== null), mt = new MutationObserver((e) => {
		let t = !1, n = !1;
		for (let r of e) {
			if (pt(r.target) || c(r)) continue;
			if (r.attributeName === "data-lg-press" && r.target instanceof HTMLElement) {
				let e = I.get(r.target);
				e && (le = !0, e.styleDirty = !0, t = !0);
				continue;
			}
			if (r.type === "attributes" && (r.attributeName?.startsWith("data-lg-") ?? !1) || o && r.attributeName === "style" && r.target instanceof HTMLElement && (r.target.hasAttribute("data-lg-slider-fill") || r.target.hasAttribute("data-lg-slider-track")) && jt(r.oldValue, r.target.getAttribute("style"))) continue;
			t = !0;
			let e = r.target;
			if (r.type === "childList") U += 1, le = !0, n = !0;
			else if (e instanceof HTMLElement) {
				if (r.attributeName === "style" && jt(r.oldValue, e.getAttribute("style"))) continue;
				U += 1;
				let t = I.get(e);
				t ? (t.cssRadii = null, t.styleDirty = !0) : !n && e.querySelector("[data-lg-surface]") && (le = !0, n = !0);
			} else U += 1;
		}
		if (t) {
			if (q.hint(), n) for (let e of I.values()) e.styleDirty = !0;
			V = !0, $.requestFrame();
		}
	});
	mt.observe(t, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		attributeOldValue: !0
	});
	let X = typeof ResizeObserver < "u" ? new ResizeObserver((e) => {
		U += 1;
		for (let t of e) {
			let e = t.target instanceof HTMLElement ? I.get(t.target) : void 0;
			e && (e.cssRadii = null, e.styleDirty = !0, Et(e, (e) => e()));
		}
		V = !0, $.requestFrame();
	}) : null;
	X?.observe(t);
	let ht = t.getBoundingClientRect().width, gt = new MutationObserver(() => {
		let { width: e } = t.getBoundingClientRect();
		e !== ht && G?.invalidate(), ht = e, U += 1, V = !0, $.requestFrame();
	});
	for (let e = t.parentElement; e; e = e.parentElement) gt.observe(e, { attributes: !0 });
	let vt = new AbortController(), yt = {
		passive: !0,
		capture: !0,
		signal: vt.signal
	}, xt = (e) => {
		l(e) || (U += 1, xe = performance.now(), V = !0, $.requestFrame());
	};
	window.addEventListener("scroll", xt, yt);
	let St = () => {
		U += 1;
	};
	for (let e of [
		"contentvisibilityautostatechange",
		"change",
		"focusin",
		"focusout",
		"hashchange",
		"toggle",
		"transitionend",
		"transitioncancel",
		"animationend",
		"animationcancel"
	]) window.addEventListener(e, St, yt);
	window.addEventListener("resize", xt, yt), window.visualViewport?.addEventListener("resize", xt, yt), window.visualViewport?.addEventListener("scroll", xt, yt), window.addEventListener("touchstart", () => {
		be = !0, J.pin(!0), J.wake();
	}, yt);
	let Ct = (e) => {
		e.touches.length > 0 || (be = !1, J.pin(!1), J.wake());
	};
	window.addEventListener("touchend", Ct, yt), window.addEventListener("touchcancel", Ct, yt);
	let wt = () => {
		if (h === "auto") {
			for (let e of I.values()) e.element.setAttribute("data-lg-appearance", D(e));
			ue = !0, $.requestFrame();
		}
	};
	f.addEventListener?.("change", wt);
	let Z = (e, t) => {
		let { size: n } = e;
		return e.options.radius === null ? (e.cssRadii ??= Pt(t ?? getComputedStyle(e.element), n.width, n.height), e.cssRadii) : y(e.options.radius, n);
	}, Tt = (e, t) => {
		let { element: n } = e, r = n.offsetWidth, i = n.offsetHeight;
		if (!n.isConnected || r <= 0 || i <= 0) {
			n.isConnected || (e.computedStyle = null), e.visible = !1, e.styleDirty = !0;
			return;
		}
		let s = e.computedStyle ??= getComputedStyle(n), c = !e.visible || e.styleDirty || e.visibilityChecked !== U;
		if (c && (e.visibilityChecked = U), !Ft(c ? n : on, s)) {
			e.visible = !1, e.styleDirty = !0;
			return;
		}
		let l = e.measured;
		e.visible = !0;
		let d = r !== e.size.width || i !== e.size.height;
		if (d) {
			if (e.options.steady && e.placed) {
				let [t, n, a, o] = e.room ?? e.placedBleed;
				e.room = [
					t,
					n + e.size.width - r,
					a + e.size.height - i,
					o
				];
			}
			e.size = {
				width: r,
				height: i
			}, e.cssRadii = null, e.styleDirty = !0;
		}
		let f = e.border;
		(f.left !== n.clientLeft || f.top !== n.clientTop) && (e.border = {
			left: n.clientLeft,
			top: n.clientTop
		});
		let p = o ? u.get(n) : void 0, h = e.surfaceParent?.element, g = o && h ? u.get(h) : void 0;
		e.screen = p ?? (g && h ? a(n.getBoundingClientRect(), h.getBoundingClientRect(), g) : E(n.getBoundingClientRect())), (e.styleDirty || e.host === "sibling") && (e.styleDirty = !1, e.host = Ht(s) && s.position !== "sticky" ? "sibling" : "child", e.style = e.host === "sibling" ? s : null, !m.matches && !e.options.steady && (e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		})), (m.matches || e.options.steady) && (d && Et(e, (e) => Q.push(e)), e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		});
		let _ = e.screen, v = sn + e.reach;
		if (e.opacity = _.x + _.width < -v || _.y + _.height < -v || _.x > ve + v || _.y > ye + v ? NaN : p ? 1 : zt(n, t, s), d || !l || e.options.radius === null) {
			let t = Z(e, s);
			(d || t.some((t, n) => t !== e.radii[n])) && (e.radii = t, e.shapes = null);
		}
		e.measured = !0;
	}, Et = (e, t) => {
		let { canvas: n, element: r, offset: i } = e;
		if (!m.matches && !e.options.steady || e.host !== "child" || !e.placed) return;
		let a = r.offsetLeft - i.left, o = r.offsetTop - i.top;
		if (a || o) {
			if (e.offset = {
				left: i.left + a,
				top: i.top + o
			}, e.options.steady) {
				let [t, n, r, i] = e.room ?? e.placedBleed;
				e.room = [
					t + o,
					n - a,
					r - o,
					i + a
				];
			}
			e.placed = {
				...e.placed,
				left: NaN
			}, t(() => {
				for (let t of e.pendingGeometry?.boxes ?? []) t.left -= a, t.top -= o;
				n.style.left = `${parseFloat(n.style.left) - a}px`, n.style.top = `${parseFloat(n.style.top) - o}px`;
			});
		}
	}, Dt = (e) => {
		let t = e.options.material ?? g, n = D(e), r = Math.round(e.size.width), i = Math.round(e.size.height), a = j(e).rgba, { floating: o, overhang: s, lensHeight: c, shadowLift: l } = e.options, u = o && e.element.hasAttribute("inert") && e.element.matches(pn), d = O(e), { mix: f, shown: p, tone: m, labels: h } = e.adapt, _ = d ? p : null, v = d && k(e.adaptParent ?? e), y = e.materialInputs, x = y.kind === t && y.tintAmount === b && y.look === n && y.width === r && y.height === i && tn(y.tint, a) && y.floating === o && y.exiting === u && y.flipping === v && y.mix === f && (y.levels === _ || y.levels !== null && _ !== null && y.levels.luma === _.luma && y.levels.contrast === _.contrast && y.levels.bright === _.bright && y.levels.detail === _.detail) && y.tone === m && y.adapts === d && y.labels === h && y.shadowLift === l;
		if (e.material && x) return e.material;
		y.kind = t, y.tintAmount = b, y.look = n, y.width = r, y.height = i, y.tint = a, y.floating = o, y.exiting = u, y.flipping = v, y.mix = f, y.levels = _, y.tone = m, y.adapts = d, y.labels = h, y.shadowLift = l;
		let S = _ ? `${_.luma.toFixed(3)},${_.contrast.toFixed(3)},${_.bright.toFixed(3)},${_.detail.toFixed(3)}` : "", C = `${t}|${String(b)}|${n}|${r}|${i}|${a?.join(",") ?? ""}|${o}|${u}|${v ? f.toFixed(3) : ""}|${S}|${m}|${d ? h.toFixed(3) : ""}|${l.toFixed(3)}`;
		if (!e.material || C !== e.materialKey) {
			let p = (e) => Ye({
				kind: t,
				appearance: e,
				width: r,
				height: i,
				tint: a,
				floating: o,
				tintAmount: b,
				shadowLift: l
			}), g = v ? Le(p("light"), p("dark"), f) : p(n), y = Re(g, _, m, d ? h : void 0);
			e.material = u ? {
				...y,
				shadow: null
			} : y, e.materialKey = C, e.options.shadowLift > 0 && (e.lifted = !0);
			let x = e.lifted ? Ye({
				kind: t,
				appearance: n,
				width: r,
				height: i,
				tint: a,
				floating: !0,
				tintAmount: b
			}) : g, S = d ? Re(x, {
				luma: 0,
				contrast: 1,
				bright: 0,
				detail: 1
			}, m) : x;
			e.reach = e.options.bleed ?? Qe(S, c) + Math.ceil(s);
		}
		return e.material;
	}, Ot = (e) => {
		if (e.shapes) return e.shapes;
		let t = [];
		for (let n of e.layers.values()) t.push(...n);
		let n = t.some((e) => e.role === "body"), r = e.options.smoothing;
		return e.shapes = [...e.options.body && !n ? [{
			role: "body",
			rect: {
				x: 0,
				y: 0,
				width: e.size.width,
				height: e.size.height
			},
			radii: e.radii,
			smoothing: r,
			lift: 0,
			magnify: 1,
			alpha: 1,
			merge: 0,
			tint: null,
			light: 0
		}] : [], ...t.map((e) => e.smoothing === void 0 ? {
			...e,
			smoothing: r
		} : e)], e.shapes;
	}, Q = [], kt = 0, At = 0, Mt = null, Nt = !1, It = 1 / 60, Lt = () => {
		let e = !1;
		for (let t of I.values()) if (w(t)) {
			e = !0;
			break;
		}
		e && !Mt ? Mt = Xt(window, () => $.requestFrame()) : !e && Mt && (Mt.release(), Mt = null);
	}, Rt = (e, t) => {
		let n = !1, r = !1;
		Xe = e;
		for (let i of [!0, !1]) for (let [a, o] of oe) if (o === i) try {
			a(e, t) && (n = !0, o && (r = !0, ge = !0));
		} catch (e) {
			console.error(e);
		}
		return Xe = NaN, H = n, ge = r, {
			moving: n,
			layoutMoving: r
		};
	}, Wt = /* @__PURE__ */ new Map(), Yt = /* @__PURE__ */ new Set(), gn = [
		0,
		0,
		0,
		0
	], xn = (e, t) => {
		It = t, A += 1, Nt = !1;
		let r = !1;
		for (let e of I.values()) if (!e.measured) {
			r = !0;
			break;
		}
		if (r) {
			Wt.clear();
			for (let e of I.values()) e.measured || Tt(e, Wt);
			Wt.clear();
		}
		let i = ge, a = Rt(e, t);
		if (B = !1, z || R || !W || !G) return !1;
		if (le) {
			le = !1, ue = !0;
			let e = bt([...I.keys()].filter((e) => e.isConnected));
			for (let t of I.values()) {
				t.rank = e.get(t.element) ?? 0;
				let n = t.element.parentElement?.closest("[data-lg-surface]");
				t.surfaceParent = (n instanceof HTMLElement ? I.get(n) : void 0) ?? null;
			}
		}
		if (fe) {
			fe = !1;
			let e = Cn(I.values()), t = e.join();
			t !== pe && (pe = t, W.prepare(e));
		}
		let s = q.peek() || !(V || i || a.layoutMoving) && q.active;
		s && (U += 1);
		let c = V || i || a.layoutMoving || s;
		V = !1;
		let l = Wt;
		l.clear();
		let u = !1;
		d.time(rt.measure, () => {
			for (let e of I.values()) (c || !e.measured) && (Tt(e, l), u = !0);
		});
		let f = (e) => {
			let t = e.surfaceParent;
			return t?.visible && O(t) ? t : null;
		};
		(u || ue) && (ue = !1, ae(f));
		let m = Yt;
		m.clear();
		let h = (e) => {
			if (m.has(e)) return;
			m.add(e);
			let n = ne.get(e)?.[0];
			e.adaptParent = f(e) ?? (n && n !== e ? n : null), e.adaptParent && h(e.adaptParent);
			let r = M(e), i = r.tintTone ?? r.appearance;
			if (!O(e)) (e.adapt.tone !== i || e.adapt.shown) && (e.adapt = {
				...Te(r.appearance),
				tone: i,
				labels: +(i === "dark")
			});
			else {
				let n = Ie(e.adapt, r, t, p.matches), i = e.adaptParent?.adapt, a = n.state;
				e.adapt = i && (a.tone !== i.tone || a.mix !== i.mix || a.labels !== i.labels || a.pending !== i.pending || a.pendingFor !== i.pendingFor) ? {
					...a,
					tone: i.tone,
					mix: i.mix,
					labels: i.labels,
					pending: i.pending,
					pendingFor: i.pendingFor
				} : a, n.moving && (H = !0);
			}
			let a = O(e) ? e.adapt.tone : i, o = O(e) && e.adapt.labels !== +(a === "dark");
			o !== e.fading && (e.fading = o, Q.push(() => {
				o ? e.element.setAttribute("data-lg-fading", "") : (e.element.removeAttribute("data-lg-fading"), G?.invalidate(e.element));
			})), a !== e.tone && (e.tone = a, Q.push(() => {
				e.element.setAttribute("data-lg-tone", a), G?.invalidate(e.element);
				for (let t of e.toneListeners) t(a);
			}));
		};
		for (let e of I.values()) e.visible && h(e);
		P(), _e = !0;
		try {
			G.flush();
		} catch (e) {
			return Q.length = 0, En(`Could not capture the glass backdrop: ${e instanceof Error ? e.message : String(e)}`), !1;
		} finally {
			_e = !1;
		}
		d.mark("liquid-glass:first-capture");
		let g = G.scrollDeltas();
		Se = e, we && !wn(g, Ce) && (xe = e, c || (V = !0, $.requestFrame())), we = !1, Ce = g;
		let _ = [], v = [], y = {
			width: window.innerWidth,
			height: window.innerHeight,
			dpr: window.devicePixelRatio || 1
		};
		if (y.width !== ve) for (let e of I.values()) e.room = null;
		ve = y.width, ye = y.height;
		let b = n.documentElement, x = b.scrollWidth - b.clientWidth <= kt + 1, S = b.scrollHeight - b.clientHeight <= At + 1, C = 0, T = 0;
		for (let e of I.values()) {
			let t = e.element.hasAttribute("data-lg-hidden");
			if (!e.visible || t) {
				(t || e.host === "sibling") && e.canvas.style.display !== "none" && (Q.push(() => e.canvas.style.display = "none"), e.placed = null);
				continue;
			}
			let n = e.surfaceParent, r = o && !!n && n.element.hasAttribute("data-lg-revealing");
			if (r && e.enterFrom === 0) {
				let e = L + 1 - Math.max(je, n.enterFrom);
				if (n.enterFrom === 0 || e < mn) continue;
				je = L + 1;
			}
			if (r && e.placed && !e.pendingGeometry && e.sentShapes === e.shapes && !e.culled && (e.enterFrom === -1 || e.enterFrom > 0 && e.enterPolls < 2)) {
				v.push({
					id: e.id,
					screen: e.screen,
					size: e.size
				});
				continue;
			}
			let i = Dt(e);
			if (w(e)) {
				let t = e.screen, n = $t(e.lightAngle, Qt(Mt?.light ?? {}, t.x + t.width / 2, t.y + t.height / 2), It);
				e.lightAngle = n.angle, n.moving && (Nt = !0);
				let r = Math.round(n.angle * 1e3) / 1e3, a = e.specular;
				a && a.base === i && a.material.lightAngle === r || (a = e.specular = {
					base: i,
					material: {
						...i,
						lightAngle: r
					}
				}), i = a.material;
			}
			let a = e.reach, s = e.size.width > 0 ? e.screen.width / e.size.width : 1, c = e.size.height > 0 ? e.screen.height / e.size.height : 1, u = a, d = a;
			if (e.style?.position !== "fixed") {
				let t = (b.clientWidth - (e.screen.x + e.screen.width)) / (s || 1);
				x && (u = Math.min(a, Math.max(0, Math.floor(t)))), C = Math.max(C, (a - Math.max(0, t)) * s);
				let n = (b.clientHeight - (e.screen.y + e.screen.height)) / (c || 1);
				S && (d = Math.min(a, Math.max(0, Math.floor(n)))), T = Math.max(T, (a - Math.max(0, n)) * c);
			}
			let f = [
				a,
				u,
				d,
				a
			];
			e.room && (e.room.every((e, t) => e >= f[t] - 1) ? f = e.room : e.room = null);
			let p = e.bleed;
			f.some((e, t) => e !== p[t]) && (e.bleed = f);
			let m = e.placedBleed;
			if (gn[0] = Math.max(e.bleed[0], m[0]), gn[1] = Math.max(e.bleed[1], m[1]), gn[2] = Math.max(e.bleed[2], m[2]), gn[3] = Math.max(e.bleed[3], m[3]), e.culled = e.pendingGeometry === null && !Vt(e.screen, e.size, gn, Ot(e), i.frost, y), e.culled) {
				e.host === "sibling" && e.canvas.style.display !== "none" && (Q.push(() => e.canvas.style.display = "none"), e.placed = null), v.push({
					id: e.id,
					screen: e.screen,
					size: e.size
				});
				continue;
			}
			e.enterFrom === 0 && (e.enterFrom = L + 1);
			let h = e.options.labelsInGlass && (!e.options.steady || e.labelsFrom > 0 || G.settled(e.id));
			h !== e.labelsShown && !e.labelsFrom && (e.labelsFrom = L + 1, e.labelsPolls = 0), Number.isNaN(e.opacity) && (e.opacity = zt(e.element, l)), e.placedBleed = e.bleed;
			let g = {
				id: e.id,
				rank: e.rank,
				screen: e.screen,
				size: e.size,
				opacity: e.opacity,
				bleed: e.bleed,
				labelsInGlass: h
			}, E = Ot(e);
			E !== e.sentShapes && (g.shapes = e.sentShapes = E), i !== e.sentMaterial && (g.material = e.sentMaterial = i), _.push(g);
			let { canvas: D, element: O, host: k } = e, A = Kt(e.size, e.border, e.bleed, k, e.offset), j = e.style ? Jt(e.style, e.size, e.bleed) : null, M = e.placed, N = M === null || M.left !== A.left || M.top !== A.top || M.width !== A.width || M.height !== A.height, P = k === "child" ? D.parentNode !== O || O.firstChild !== D : D.nextSibling !== O;
			if (N || M.host !== k || !nn(M.mirrored, j) || P) {
				let t = M !== null && !P && D.style.display !== "none";
				e.placed = {
					host: k,
					...A,
					mirrored: j
				}, Q.push(() => {
					if (P && (Ut(D, O, k), k === "child" && Gt(D)), j && Object.assign(D.style, j), D.style.display = "", t && N) {
						let t = window.devicePixelRatio || 1, n = e.pendingGeometry ??= {
							boxes: [],
							polls: 0
						};
						n.boxes.length >= 12 && n.boxes.shift(), n.boxes.push({
							...A,
							frame: L,
							pixels: {
								width: Math.min(8192, Math.max(1, Math.ceil(A.width * t))),
								height: Math.min(8192, Math.max(1, Math.ceil(A.height * t)))
							}
						}), it ||= requestAnimationFrame(ot);
					} else e.pendingGeometry = null, rn(D, A);
				});
			}
		}
		kt = C, At = T, L += 1, W.frame({
			sequence: L,
			time: e,
			...o && { due: performance.timeOrigin + e + Y.showAfterMs },
			viewport: y,
			scroll: g,
			surfaces: _,
			offscreen: v
		});
		for (let e of Q.splice(0)) e();
		return l.clear(), m.clear(), Nt && (H = !0), Oe.length && ct() && (ke = L), !0;
	}, Tn = (e) => {
		e.canvas.remove(), e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.options.body && e.element.setAttribute("data-lg-fallback", "");
	};
	function En(e) {
		if (!(z || R)) {
			z = e, console.warn(`Liquid Glass is unavailable, surfaces fall back to a translucent background: ${e}`), at(), G?.destroy(), G = null, Ve?.(), He?.(), W?.dispose(), W = null;
			for (let e of I.values()) Tn(e);
			$.requestFrame(), Me();
		}
	}
	let $ = {
		root: t,
		telemetry: d,
		get material() {
			return g;
		},
		get appearance() {
			return T();
		},
		get reducedMotion() {
			return p.matches;
		},
		controllers: o,
		get error() {
			return z;
		},
		addSurface: (e, t = {}) => {
			let n = I.get(e);
			if (n) return n.handle.update(t), n.handle;
			let r = ce++, i = !Sn.has(e.style.position) && getComputedStyle(e).position === "static", a = e.style.isolation, o = Bt(e);
			i && (e.style.position = "relative"), a || (e.style.isolation = "isolate"), e.setAttribute("data-lg-surface", ""), e.setAttribute("data-lg-appearance", t.appearance ?? T());
			let s = vn(t.tint ?? null, e) ?? t.appearance ?? T();
			e.setAttribute("data-lg-tone", s);
			let c = {
				id: r,
				element: e,
				get size() {
					return l.size;
				},
				get radii() {
					return l.radii;
				},
				get smoothing() {
					return l.options.smoothing;
				},
				get tone() {
					return l.tone;
				},
				onTone(e) {
					return l.toneListeners.add(e), () => {
						l.toneListeners.delete(e);
					};
				},
				setShapes(e, t = "") {
					e.length === 0 ? l.layers.delete(t) : l.layers.set(t, e), l.shapes = null, $.requestFrame();
				},
				update(t) {
					let n = l.options;
					"radius" in t && (n.radius = t.radius ?? null, l.cssRadii = null, l.styleDirty = !0, l.measured = !1), "smoothing" in t && (n.smoothing = en(t.smoothing)), "material" in t && (n.material = t.material ?? null), "tint" in t && (n.tint = t.tint ?? null), "bleed" in t && (n.bleed = t.bleed ?? null), "overhang" in t && (n.overhang = t.overhang ?? 0), "lensHeight" in t && (n.lensHeight = t.lensHeight ?? 0, fe = !0), "floating" in t && (n.floating = t.floating ?? !1), "appearance" in t && (n.appearance = t.appearance ?? null, e.setAttribute("data-lg-appearance", D(l))), "body" in t && (t.body ?? !0) !== n.body && (n.body = t.body ?? !0, fe = !0, e.toggleAttribute("data-lg-fallback", n.body && (!!z || l.enterFrom !== -1 && hn(e, !0))), G?.invalidate(e)), "adaptive" in t && (n.adaptive = t.adaptive ?? null), "shadowLift" in t && (n.shadowLift = t.shadowLift ?? 0), "steady" in t && (n.steady = t.steady ?? !1), "specular" in t && (n.specular = t.specular ?? null, Lt()), "labelsInGlass" in t && (t.labelsInGlass ?? !1) !== n.labelsInGlass && (n.labelsInGlass = t.labelsInGlass ?? !1, l.labelsFrom = 0, (!n.steady || n.labelsInGlass) && (l.labelsShown = !1, e.removeAttribute("data-lg-labels")), e.toggleAttribute("data-lg-ink", n.labelsInGlass && (m.matches || n.steady)), G?.invalidate(e)), l.material = null, l.shapes = null, ue = !0, $.requestFrame();
				},
				remove() {
					if (I.has(e)) {
						I.delete(e), fe = !0, Lt(), K.delete(r), l.toneListeners.clear(), l.computedStyle = null, X?.unobserve(e), !z && !R && W?.detach(r), o.remove(), a || (e.style.isolation = ""), i && (e.style.position = "");
						for (let t of [
							"data-lg-surface",
							"data-lg-labels",
							"data-lg-ink",
							"data-lg-entered",
							"data-lg-fallback",
							"data-lg-appearance",
							"data-lg-tone",
							"data-lg-fading"
						]) e.removeAttribute(t);
						le = !0, R || G?.invalidate(e), $.requestFrame();
					}
				}
			}, l = {
				id: r,
				element: e,
				canvas: o,
				options: {
					radius: t.radius ?? null,
					smoothing: en(t.smoothing),
					material: t.material ?? null,
					tint: t.tint ?? null,
					labelsInGlass: t.labelsInGlass ?? !1,
					bleed: t.bleed ?? null,
					overhang: t.overhang ?? 0,
					lensHeight: t.lensHeight ?? 0,
					floating: t.floating ?? !1,
					appearance: t.appearance ?? null,
					body: t.body ?? !0,
					adaptive: t.adaptive ?? null,
					shadowLift: t.shadowLift ?? 0,
					steady: t.steady ?? !1,
					specular: t.specular ?? null
				},
				lightAngle: Zt,
				specular: null,
				sentMaterial: null,
				sentShapes: null,
				lifted: t.liftable ?? !1,
				adapt: {
					...Te(t.appearance ?? T()),
					tone: s,
					labels: +(s === "dark")
				},
				tone: s,
				adaptParent: null,
				fading: !1,
				toneListeners: /* @__PURE__ */ new Set(),
				layers: /* @__PURE__ */ new Map(),
				shapes: null,
				cssRadii: null,
				styleDirty: !0,
				surfaceParent: null,
				radii: v({
					width: 0,
					height: 0
				}),
				size: {
					width: 0,
					height: 0
				},
				border: {
					left: 0,
					top: 0
				},
				screen: {
					x: 0,
					y: 0,
					width: 0,
					height: 0
				},
				opacity: 1,
				visible: !1,
				culled: !1,
				measured: !1,
				material: null,
				materialKey: "",
				materialInputs: {
					kind: null,
					tintAmount: void 0,
					look: null,
					width: NaN,
					height: NaN,
					tint: null,
					floating: !1,
					exiting: !1,
					flipping: !1,
					mix: NaN,
					levels: null,
					tone: null,
					adapts: !1,
					labels: NaN,
					shadowLift: NaN
				},
				tintCache: {
					raw: null,
					dynamic: !1,
					rgba: null,
					tone: null,
					frame: -1
				},
				reach: 0,
				bleed: [
					0,
					0,
					0,
					0
				],
				placedBleed: [
					0,
					0,
					0,
					0
				],
				room: null,
				host: "child",
				offset: {
					left: 0,
					top: 0
				},
				style: null,
				computedStyle: null,
				visibilityChecked: -1,
				placed: null,
				pendingGeometry: null,
				enterFrom: 0,
				enterPolls: 0,
				labelsShown: !1,
				labelsFrom: 0,
				labelsPolls: 0,
				rank: 0,
				handle: c
			};
			return I.set(e, l), Lt(), K.set(r, l), X?.observe(e, { box: "border-box" }), le = !0, fe = !0, z ? Tn(l) : (hn(e, l.options.body) && e.setAttribute("data-lg-fallback", ""), W?.attach(r, o), G?.invalidate(e)), $.requestFrame(), W && G && Ke(), c;
		},
		surfaceOf(e) {
			return e instanceof HTMLElement ? I.get(e)?.handle ?? null : null;
		},
		animate(e, t) {
			return oe.set(e, t?.movesLayout ?? !0), $.requestFrame(), () => {
				oe.delete(e);
			};
		},
		addSource(e) {
			if (G) return G.addSource(e);
			if (R || z) return () => {};
			let t = {
				element: e,
				stop: null
			};
			return Be.add(t), () => {
				Be.delete(t), t.stop?.();
			};
		},
		invalidate(e) {
			o && e instanceof HTMLElement && I.has(e) && (V = !0), G?.invalidate(e), $.requestFrame();
		},
		requestFrame() {
			R || (B = !0, J.wake());
		},
		get layoutChanged() {
			return V || ge || q.peek();
		},
		frameOf(e) {
			let t = I.get(e)?.pendingGeometry;
			return {
				next: L + 1,
				shown: t ? -1 : Ae
			};
		},
		glide(e, t, n) {
			p.matches && Je !== _ ? (Je.set(e, null, 0), _.set(e, t, 0)) : Je.set(e, t, Number.isNaN(Xe) ? performance.now() : Xe, n);
		},
		drawn() {
			return R || z ? Promise.resolve() : new Promise((e) => {
				Oe.push(e), L > 0 && Ae >= L && ct() ? Me() : $.requestFrame();
			});
		},
		configure(e) {
			e.material !== void 0 && (g = e.material), "tintAmount" in e && (b = e.tintAmount), e.appearance !== void 0 && (h = e.appearance), e.telemetry !== void 0 && d.setEnabled(e.telemetry), e.adaptive !== void 0 && (S = e.adaptive), e.specular !== void 0 && (C = e.specular, Lt());
			for (let e of I.values()) e.material = null, e.element.setAttribute("data-lg-appearance", D(e));
			ue = !0, e.backdrop !== x && "backdrop" in e && (x = e.backdrop, P(!0)), $.requestFrame();
		},
		createDragPad(e, t) {
			return o ? ut(e, t, {
				addSampler(e) {
					return se.add(e), () => se.delete(e);
				},
				wake: () => J.wake(),
				telemetry: d
			}) : null;
		},
		destroy() {
			if (!R) {
				R = !0, at(), Me();
				for (let e of I.values()) e.handle.remove();
				J.destroy(), z || G?.destroy(), Ve?.(), He?.(), W?.dispose(), mt.disconnect(), gt.disconnect(), X?.disconnect(), q.destroy(), vt.abort(), f.removeEventListener?.("change", wt), qe?.remove(), Ze?.remove(), Je.destroy(), oe.clear(), se.clear(), Be.clear(), F.length = 0, ne.clear(), Q.length = 0, Wt.clear(), Yt.clear(), K.clear();
			}
		}
	};
	return J.wake(), yn ? We(yn.createRenderClient, yn.createCapture) : Promise.all([import("./client-BoWMiuvD.js"), import("./capture-C_InwA1c.js")]).then(([e, t]) => {
		bn(e.createRenderClient, t.createCapture), We(e.createRenderClient, t.createCapture);
	}, (e) => En(`The glass engine failed to load: ${e instanceof Error ? e.message : String(e)}`)), $;
}
var Sn = /* @__PURE__ */ new Set([
	"relative",
	"absolute",
	"fixed",
	"sticky"
]);
function Cn(e) {
	let t = !1, n = !1;
	for (let { options: r } of e) r.lensHeight > 0 && (r.body ? n = !0 : t = !0);
	let r = [];
	return t && r.push("thumb"), n && r.push("lens"), r;
}
function wn(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n += 1) if (e[n] !== t[n]) return !1;
	return !0;
}
// src/motion/shape.ts
var Tn = (e, t, n, r = {}) => ({
	role: e,
	rect: t,
	radii: n,
	lift: r.lift ?? 0,
	...r.expansion === void 0 ? {} : { expansion: r.expansion },
	magnify: r.magnify ?? 1,
	alpha: r.alpha ?? 1,
	merge: r.merge ?? 0,
	tint: r.tint ?? null,
	light: r.light ?? 0,
	...r.stretchLabels && { stretchLabels: !0 },
	...r.selectionColor && { selectionColor: r.selectionColor },
	...r.selectionLens && { selectionLens: r.selectionLens },
	...r.smoothing === void 0 ? {} : { smoothing: r.smoothing }
});
function En(e, t, n = .001) {
	if (e.length !== t.length) return !1;
	for (let r = 0; r < e.length; r += 1) {
		let i = e[r], a = t[r];
		if (!i || !a || i.role !== a.role || i.tint !== a.tint || i.selectionColor !== a.selectionColor || i.selectionLens !== a.selectionLens || i.stretchLabels !== a.stretchLabels || i.taperMerge !== a.taperMerge || i.smoothing !== a.smoothing || Math.abs(i.rect.x - a.rect.x) > n || Math.abs(i.rect.y - a.rect.y) > n || Math.abs(i.rect.width - a.rect.width) > n || Math.abs(i.rect.height - a.rect.height) > n || Math.abs(i.radii[0] - a.radii[0]) > n || Math.abs(i.radii[1] - a.radii[1]) > n || Math.abs(i.radii[2] - a.radii[2]) > n || Math.abs(i.radii[3] - a.radii[3]) > n || Math.abs(i.lift - a.lift) > n || Math.abs((i.expansion ?? i.lift) - (a.expansion ?? a.lift)) > n || Math.abs(i.magnify - a.magnify) > n || Math.abs(i.alpha - a.alpha) > n || Math.abs(i.merge - a.merge) > n || Math.abs(i.light - a.light) > n) return !1;
	}
	return !0;
}
// src/motion/press.ts
function $(e, t) {
	let n = Math.max(e, t), r = n < 120, i = r ? 0 : d((Math.min(e, t) - 44) / 116, 0, 1), a = r ? 0 : d((n - 44) / 116, 0, 1);
	return {
		scale: n > 0 ? 1 + (16 - 12 * i) / n : 1,
		threshold: r ? 2e3 : 6e3 + 18e3 * i,
		tracking: {
			response: .262 + .052 * a,
			dampingRatio: .625
		},
		release: {
			response: .4 - .04 * a,
			dampingRatio: .375 + .225 * a
		}
	};
}
function Dn(e, t = 0) {
	return $(e, t).scale;
}
function On(e = {}) {
	let t = 0, n = 0, r = $(t, n), i = !1, a = !1, s = {
		x: 0,
		y: 0
	}, c = 0, l = F(1), u = F(), f = F(), p = F(), _ = F(), v = [
		l,
		u,
		f,
		p,
		_
	], y = e.pullLimit ?? N.pullLimit, b = () => e.reducedMotion?.() ?? !1;
	function x(i, a = s) {
		let o = i ? r.tracking : r.release;
		function c(e, t, n) {
			let i = e - t, a = d(e, 0, n) - d(t, 0, n);
			return Math.sign(i) * Math.min(y / Math.max(1, n), (Math.abs(i) - .75 * Math.abs(a)) / r.threshold);
		}
		let m = c(a.x, s.x, t), h = c(a.y, s.y, n);
		g(l, i ? e.scale ?? r.scale : 1, o), g(u, m * t, o), g(f, h * n, o), g(p, Math.abs(m) - Math.abs(h), o), g(_, Number(i), {
			response: i ? .1 : .5,
			dampingRatio: 1
		});
	}
	return {
		get pressed() {
			return i;
		},
		get revision() {
			return c;
		},
		save() {
			let e = h(v), t = a;
			return () => {
				e(), a = t;
			};
		},
		size(e, a) {
			(t !== e || n !== a) && (c += 1, t = e, n = a, r = $(e, a), i && x(!0));
		},
		press(e) {
			c += 1, s = e ?? {
				x: t / 2,
				y: n / 2
			}, a = !1, i = !0, x(!0);
		},
		move(e) {
			i && !b() && (c += 1, x(!0, e));
		},
		release() {
			i && (c += 1, i = !1, (a || b()) && x(!1));
		},
		advance(e) {
			if (b()) for (let e of v) m(e, e === l ? 1 : e === _ ? Number(i) : 0);
			else {
				for (let t of v) o(t, e);
				!a && e > 0 && (a = !0, !i && _.target && x(!1));
			}
			if (!i && a) {
				let e = Math.max(t, n);
				for (let t of [
					u,
					f,
					l,
					p
				]) {
					let n = t === u || t === f ? 1 : e;
					Math.abs(t.value - t.target) * n < .01 && Math.abs(t.velocity) * n < .2 && m(t, t.target);
				}
			}
			let r = l.value, s = Math.max(.01, r + p.value), c = Math.max(.01, r - p.value), d = k({
				x: t / 2 + u.value * s,
				y: n / 2 + f.value * c,
				width: t * s,
				height: n * c
			}), h = Math.min(t, n);
			return {
				body: d,
				scale: r,
				radiusScale: h > 0 ? Math.min(d.width, d.height) / h : 1,
				light: _.value,
				moving: v.some((e) => e.active)
			};
		}
	};
}
var kn = (e, t) => [Tn("body", e.body, x(D(t, e.radiusScale ?? e.scale), e.body), {
	light: e.light,
	stretchLabels: !0
})];
// src/motion/deform.ts
function An(e, t, n) {
	let r = d(e, t, n), i = (n - t) / 3;
	return i > 0 ? r + i * Math.tanh(.55 * (e - r) / i) : r;
}
function jn() {
	let e = F(1), t = F(1), n = F(), r = [
		e,
		t,
		n
	], i = null, a = 0, s = 0, c = !1, l = 0;
	function u() {
		i = null, c = !1, a = s = l = 0, m(e, 1), m(t, 1), m(n, 0);
	}
	function f(f, p, m, h) {
		if (m <= 0 || h <= 0) return u();
		l += f;
		let _ = p + n.value * e.value;
		if (i === null || l > .05 + 1e-9) c = !1, i = _, a = s = l = 0;
		else if (l >= .4 / 120) {
			let e = i + .3 * (_ - i), t = c ? .3 : 1, n = a + t * ((e - i) / l - a), r = (Math.abs(n) - Math.abs(a)) / l;
			s += t * (r - s), a = n, i = e, c = !0, l = 0;
		}
		for (let e of r) o(e, f);
		let v = d((Math.min(m, h) - 37) / 33, 0, 1), y = 10 + 90 * v, b = .9 - .15 * v, x = 1.1 + .05 * v, S = Math.abs(s) < .001 ? 0 : s / (2e3 + 500 * v), C = Math.min(x, 1 + y / m), w = Math.max(b, 1 - y / h), T = An(1 + S * (C - 1), Math.max(b, 1 - y / m), C), E = An(1 + S * (w - 1), w, Math.min(x, 1 + y / h)), D = (1 - T) * m / 2 * (a < -.001 ? -1 : 1), O = {
			response: .444 + .056 * v,
			dampingRatio: .56 + .34 * v
		};
		for (let [r, i] of [
			[e, T],
			[t, E],
			[n, D]
		]) (r.target !== i || r.active) && g(r, i, O);
	}
	return {
		advance: f,
		reset: u,
		save() {
			let e = h(r), t = {
				position: i,
				velocity: a,
				acceleration: s,
				sampled: c,
				elapsed: l
			};
			return () => {
				e(), {position: i, velocity: a, acceleration: s, sampled: c, elapsed: l} = t;
			};
		},
		get sx() {
			return e.value;
		},
		get sy() {
			return t.value;
		},
		get offset() {
			return n.value * e.value;
		},
		get moving() {
			return r.some((e) => e.active);
		}
	};
}
// src/motion/selection.ts
function Mn(e, t, n) {
	let r = (e) => n >= e.x && n < e.x + e.width, i = e[t];
	return i && r(i) ? t : e.findIndex(r);
}
// src/motion/lens.ts
function Nn(e, t, n = {}) {
	let r = e, i = () => n.reducedMotion?.() ?? !1, a = n.profile === "segmented", s = T(!1), c = jn(), l = On(n);
	l.size(r.bar.width, r.bar.height);
	let u = a ? 24 : 16, f = (e) => {
		let t = r.segments[d(e, 0, Math.max(0, r.segments.length - 1))];
		return t ? t.x + t.width / 2 : r.bar.x + r.bar.width / 2;
	}, p = () => f(0) > f(r.segments.length - 1), h = () => f(p() ? r.segments.length - 1 : 0), _ = () => f(p() ? 0 : r.segments.length - 1), v = (e) => {
		let t = r.segments, n = {
			width: r.bar.height,
			height: r.bar.height,
			y: r.bar.y + r.bar.height / 2
		};
		if (t.length === 0) return n;
		let i = p(), a = (e) => {
			let n = t[i ? t.length - 1 - e : e] ?? t[0];
			return {
				c: n.x + n.width / 2,
				width: n.width,
				height: n.height,
				y: n.y + n.height / 2
			};
		}, o = a(0);
		if (e <= o.c || t.length === 1) return o;
		for (let n = 1; n < t.length; n += 1) {
			let t = a(n);
			if (e <= t.c) {
				let n = t.c > o.c ? (e - o.c) / (t.c - o.c) : 0;
				return {
					width: o.width + (t.width - o.width) * n,
					height: o.height + (t.height - o.height) * n,
					y: o.y + (t.y - o.y) * n
				};
			}
			o = t;
		}
		return o;
	}, y = F(f(t)), x = F(v(y.value).width), C = {
		index: null,
		alpha: F(),
		x: F(y.value)
	}, w = null, E = !1;
	function D(e, t, n, a = !0) {
		let o = r.segments[e]?.width ?? x.value;
		!a || i() ? (m(y, t), m(x, o)) : ((y.target !== t || y.active) && g(y, t, n), x.target !== o && g(x, o, P.size));
	}
	function O(e) {
		if (!a) return Mn(r.segments, t, e);
		let n = t, i = Infinity;
		return r.segments.forEach((t, r) => {
			let a = Math.max(t.x - e, e - t.x - t.width);
			a < i && (n = r, i = a);
		}), n;
	}
	let A = () => {
		let e = C.index;
		return !a || e === null || w || s.progress > .001 || e === t || e < 0 || e >= r.segments.length || r.disabled?.[e] ? null : e;
	}, j = (e) => {
		let { alpha: t, x: n } = C, r = A();
		if (r !== null) {
			let e = f(r);
			i() || t.value <= .001 ? m(n, e) : n.target !== e && g(n, e, b.slide);
		}
		let a = r === null ? 0 : 1;
		i() ? m(t, a) : t.target !== a && g(t, a, b.fade), o(t, e), o(n, e);
	};
	return {
		get selected() {
			return t;
		},
		get touching() {
			return !!w;
		},
		get dragging() {
			return w?.dragged ?? !1;
		},
		layout(e) {
			r = e, l.size(e.bar.width, e.bar.height), t = d(t, 0, Math.max(0, e.segments.length - 1)), w && !e.segments[w.index] && (w = null, l.release(), s.reset(!1), c.reset()), w || D(t, f(t), P.settle, y.active || x.active);
		},
		hover(e) {
			C.index = e;
		},
		press(e, n, o = performance.now()) {
			!r.disabled?.[e] && r.segments[e] && (E = !1, w = {
				index: e,
				origin: n.x,
				highlighted: e,
				dragged: !1
			}, m(C.alpha, 0), !a && !i() && l.press({
				x: n.x - r.bar.x,
				y: n.y - r.bar.y
			}), (!a || t === e || i()) && (D(e, f(e), P.settle), i() || s.press(o)));
		},
		move(e) {
			if (!w) return;
			let { bar: n } = r, o = e.x - w.origin, s = O(e.x);
			if (a && w.index !== t && (e.x < n.x - 70 || e.x >= n.x + n.width + 70 || e.y < n.y - 70 || e.y >= n.y + n.height + 70)) {
				w.highlighted = -1;
				return;
			}
			if (s >= 0 && (w.highlighted = s), a && w.index !== t && !i() || (!a && !i() && l.move({
				x: e.x - n.x,
				y: e.y - n.y
			}), o === 0 && !w.dragged)) return;
			w.dragged = !0;
			let c = f(w.index) + o, u = d(c, h(), _()), p = x.target / 2, m = a ? u + (h() === _() || i() ? 0 : S(c - u, 12)) : d(c, n.x + p, Math.max(n.x + p, n.x + n.width - p));
			D(w.highlighted, m, P.follow);
		},
		release(e, n = performance.now()) {
			if (!w) return t;
			let { highlighted: o } = w;
			return w = null, a || l.release(), e && !r.disabled?.[o] && r.segments[o] && (a && t !== o && !s.raised && !i() && s.press(n), t = o), D(t, f(t), P.settle), E = !a && s.raised && Math.abs(y.value - y.target) >= P.releaseDistance, E || s.release(n), t;
		},
		select(e, n = !0) {
			w || (t = e, D(e, f(e), P.settle, n), (!n || i()) && (E = !1, s.reset(!1), c.reset()));
		},
		advance(e, n) {
			i() && (E = !1, s.reset(!1), m(y, y.target), m(x, x.target)), o(y, e), o(x, e), E && Math.abs(y.value - y.target) < P.releaseDistance && (E = !1, s.release(n)), s.advance(n), j(e);
			let f = r.bar, p = a ? null : l.advance(e), h = p ? {
				...p.body,
				x: f.x + p.body.x,
				y: f.y + p.body.y
			} : f, g = f.width ? h.width / f.width : 1, _ = f.height ? h.height / f.height : 1, b = v(y.value), S = +!!s.raised;
			s.raised || s.moving ? c.advance(e, h.x + (y.value - f.x) * g, x.target + u * S, b.height + 16 * S) : c.reset();
			let w = k({
				x: h.x + (y.value - f.x + c.offset) * g,
				y: h.y + (b.y - f.y) * _,
				width: (x.value + u * s.expansion) * c.sx * g,
				height: (b.height + 16 * s.expansion) * c.sy * _
			}), T = {
				...v(C.x.value),
				x: C.x.value
			}, D = s.progress, O = d(C.alpha.value, 0, 1);
			return {
				bar: h,
				barLight: p?.light ?? 0,
				pill: w,
				lens: w,
				pillAlpha: 1 - D < 1 / 512 ? 0 : 1 - D,
				lensAlpha: D < 1 / 512 ? 0 : Math.min(1, 4 * D),
				lift: D,
				expansion: s.expansion,
				magnify: 1 + (a ? .19 : .16) * s.expansion,
				hoverPill: O > .001 ? k(T) : null,
				hoverAlpha: O,
				selected: t,
				moving: !!p?.moving || y.active || x.active || s.moving || c.moving || E || C.alpha.active || C.x.active
			};
		}
	};
}
function Pn(e, t) {
	let n = t.bar === "capsule" ? y("capsule", e.bar) : x(D(y(t.bar, t.restBar), Math.min(e.bar.width, e.bar.height) / Math.max(1, Math.min(t.restBar.width, t.restBar.height))), e.bar), r = [Tn("body", e.bar, n, {
		light: t.tabBar ? 0 : e.barLight,
		selectionColor: t.selectionColor
	})];
	return e.hoverPill && e.hoverAlpha > .001 && r.push(Tn("pill", e.hoverPill, Fn(e.bar, e.hoverPill, n, t.segment), { alpha: e.hoverAlpha * b.ink })), e.pillAlpha > .001 && r.push(Tn("pill", e.pill, Fn(e.bar, e.pill, n, t.segment), { alpha: e.pillAlpha })), e.lensAlpha > .001 && r.push(Tn("lens", e.lens, y("capsule", e.lens), {
		alpha: e.lensAlpha,
		lift: e.lift,
		expansion: e.expansion,
		magnify: e.magnify,
		selectionLens: t.tabBar ? "tab" : "segment"
	})), r;
}
function Fn(e, t, n, r) {
	if (r !== null) return y(r, t);
	let i = Math.max(0, Math.min(t.y - e.y, e.y + e.height - t.y - t.height)), a = Math.min(t.width, t.height) / 2;
	return [
		Math.min(a, Math.max(0, n[0] - i)),
		Math.min(a, Math.max(0, n[1] - i)),
		Math.min(a, Math.max(0, n[2] - i)),
		Math.min(a, Math.max(0, n[3] - i))
	];
}
function In(e, t) {
	let n = Math.max(0, ...e.segments.map((e) => e.height)), r = e.bar, i = t === "tabBar", a = n + 16, o = Math.max(0, ...e.segments.map((e) => e.width)) + (i ? 16 : 24), s = Math.max((a * 1.4 - r.height) / 2, o * .26 + 12);
	return {
		lensHeight: Math.ceil(a),
		overhang: Math.ceil(s + (i ? 66 : 12))
	};
}
// src/motion/highlight.ts
function Ln(e = {}) {
	let t = F(), n = F(), r = F(), i = F(), a = F(0), s = [
		t,
		n,
		r,
		i
	], c, l = !1, u = (e, t) => {
		let n = [
			e.x,
			e.y,
			e.width,
			e.height
		];
		s.forEach((e, r) => {
			let i = n[r] ?? 0;
			t ? g(e, i, j.slide) : m(e, i);
		});
	};
	return {
		target(o, s) {
			if (!o) {
				l && g(a, 0, j.fade), l = !1, c = void 0;
				return;
			}
			let d = e.reducedMotion?.() ?? !1;
			if (a.value < .01 && !l) u(o, !1);
			else if (s !== void 0 && s === c) {
				let e = o.x - t.target, a = o.y - n.target;
				(e !== 0 || a !== 0 || o.width !== r.target || o.height !== i.target) && (t.value += e, n.value += a, t.target = o.x, n.target = o.y, t.active || m(t, o.x), n.active || m(n, o.y), g(r, o.width, j.slide), g(i, o.height, j.slide), d && u(o, !1));
			} else u(o, !d);
			c = s, l || g(a, 1, j.fade), l = !0;
		},
		advance(e) {
			let c = !1;
			for (let t of s) c = o(t, e) || c;
			c = o(a, e) || c;
			let l = (e, t) => {
				let n = e.target - e.value;
				return e.velocity * n <= 0 ? 0 : Math.sign(n) * Math.min(Math.abs(n), Math.abs(e.velocity) * j.leadSeconds, t * j.maxLead);
			}, u = l(t, r.value), d = l(n, i.value);
			return {
				rect: {
					x: t.value + Math.min(u, 0),
					y: n.value + Math.min(d, 0),
					width: r.value + Math.abs(u),
					height: i.value + Math.abs(d)
				},
				alpha: Math.max(0, Math.min(1, a.value)),
				moving: c
			};
		}
	};
}
var Rn = (t, n, r = null, i = null) => {
	if (t.alpha <= .001) return [];
	let a = y(n, t.rect), o = i ? e(t.rect, i.size, i.radii, a) : a;
	return [Tn("pill", t.rect, o, {
		alpha: t.alpha,
		tint: r
	})];
}, zn = {
	width: 37,
	height: 24
};
function Bn(e = {}) {
	let t = T(!0), n = jn(), r = !1;
	return {
		get pressed() {
			return r;
		},
		save() {
			let e = [t.save(), n.save()];
			return () => {
				for (let t of e) t();
			};
		},
		press(e) {
			r || (r = !0, t.press(e));
		},
		release(e) {
			r && (r = !1, t.release(e));
		},
		advance(i, a, o, s = zn) {
			let c = e.reducedMotion?.() ?? !1;
			if (c ? t.reset(r) : t.advance(a), c || !t.raised && !t.moving) n.reset();
			else {
				let r = e.kind === "slider";
				n.advance(i, o, s.width * (t.raised ? r ? 1.55 : 58 / 37 : 1), s.height * (t.raised ? r ? 1.55 : 115 / 72 : 1));
			}
			return {
				progress: t.progress,
				stretch: n.sx - 1,
				...t.expansion !== t.progress && { expansion: t.expansion },
				...(n.sy !== 1 || n.sx !== 1) && { crossScale: n.sy },
				...n.offset !== 0 && { lensOffset: n.offset },
				moving: t.moving || n.moving
			};
		}
	};
}
function Vn(e, t, n = !1, r = "switch") {
	let i = n ? e.height : e.width, a = n ? e.width : e.height, o = t.lensOffset ?? 0, s = t.expansion ?? t.progress, c = (r === "slider" ? .275 : 10.5 / 37) * i * s, l = (r === "slider" ? .275 : 43 / 144) * a * s, u = n ? {
		x: -l,
		y: o - c,
		width: e.width + l * 2,
		height: e.height + c * 2
	} : {
		x: o - c,
		y: -l,
		width: e.width + c * 2,
		height: e.height + l * 2
	}, d = 1 + t.stretch, f = t.crossScale ?? 1 / d;
	return n ? O(u, f, d) : O(u, d, f);
}
function Hn(e, t, n = !1, r = "switch") {
	if (t.progress <= .001) return [];
	let i = Vn(e, t, n, r);
	return [Tn(r === "slider" ? "slider" : "thumb", i, y("capsule", i), {
		alpha: Math.min(1, t.progress),
		lift: t.progress,
		expansion: r === "switch" ? t.expansion : void 0
	})];
}
// src/motion/switch.ts
function Un(e, t = {}) {
	let r = {
		width: 0,
		travel: 0,
		rtl: !1
	}, i = e, a = F(+!!e), s = Bn(t), c = F(Number(e)), l = null, u = () => t.reducedMotion?.() ?? !1, f = 0;
	function p(e) {
		a.target !== e && (f += 1), u() ? m(a, e) : a.target !== e && g(a, e, n.travel);
	}
	function _(e) {
		c.target !== Number(e) && g(c, Number(e), e ? n.wellOn : n.wellOff, 0);
	}
	return {
		get pressed() {
			return s.pressed;
		},
		get revision() {
			return f;
		},
		save() {
			let e = [h([a, c]), s.save()];
			return () => {
				for (let t of e) t();
			};
		},
		layout(e) {
			f += 1, r = e;
		},
		setChecked(e, t = !0) {
			i = e, l || (t ? (p(Number(e)), _(e)) : (f += 1, m(a, Number(e)), m(c, Number(e))));
		},
		press(e, t) {
			l || (f += 1, l = {
				x: e,
				anchor: e,
				start: i,
				moved: !1,
				landing: i
			}, s.press(t));
		},
		drag(e) {
			if (!l || r.travel <= 0) return;
			let t = r.rtl ? -1 : 1, i = (e - l.x) * t;
			l.moved ||= Math.abs(i) > n.tapSlop, (e - l.anchor) * t * (l.landing ? -1 : 1) > n.dragCommit && (l.landing = !l.landing, l.anchor = e, _(l.landing));
			let a = Number(l.start) * r.travel + i, o = d(a, 0, r.travel);
			p((o + (u() ? 0 : S(a - o, n.pullLimit))) / r.travel);
		},
		release(e, t) {
			if (!l) return null;
			let n = e ? l.moved ? l.landing : !i : i;
			return f += 1, l = null, s.release(t), p(Number(n)), _(n), e ? n : null;
		},
		advance(e, t) {
			u() && (m(a, a.target), m(c, c.target)), o(a, e), o(c, e), Math.abs(c.value - c.target) < .001 && Math.abs(c.velocity) < .01 && m(c, c.target);
			let n = a.value * r.travel * (r.rtl ? -1 : 1), d = s.advance(e, t, n, r.thumbSize);
			return {
				...d,
				position: a.value,
				offset: n,
				well: c.value,
				on: l?.landing ?? i,
				moving: a.active || c.active || d.moving
			};
		}
	};
}
// src/motion/slider.ts
function Wn(e = {}) {
	let t = Bn({
		...e,
		kind: "slider"
	}), n = F(), r = 1, i = !1, a = f.follow, s = !1, c = Infinity, l = !1, u = !1, p = null, _ = 0;
	return {
		get pressed() {
			return t.pressed;
		},
		get revision() {
			return _;
		},
		save() {
			let e = [h([n]), t.save()], r = {
				initialized: s,
				upperLimit: c,
				returning: l,
				seeking: u,
				seekTarget: p
			};
			return () => {
				for (let t of e) t();
				({initialized: s, upperLimit: c, returning: l, seeking: u, seekTarget: p} = r);
			};
		},
		press(e, n = !1, o = !1, s, c = !1) {
			if (t.pressed) return;
			_ += 1;
			let m = s !== void 0 && Number.isFinite(s) ? d(s, 0, 2) : +!o;
			i = m === 0, a = {
				...f.follow,
				response: Math.max(.001, f.follow.response * m)
			}, r = n ? -1 : 1, l = !1, u = c, p = null, t.press(e);
		},
		project(t, a, o) {
			let c = f.projection * t * r;
			return !s || i || e.reducedMotion?.() || a <= 0 || o <= 0 || Math.abs(c) < f.minimumProjection ? null : d(n.value / a + c / o, 0, 1);
		},
		release(e) {
			_ += 1, l = !0, t.release(e);
		},
		advance(h, _, v, y = 0, b, x = Infinity) {
			let C = e.reducedMotion?.() ?? !1, w = !i && Number.isFinite(x) && x > 0 && b ? (x + b.width) / x : 1, T = v + (t.pressed && !C ? y / w : 0);
			if (u && (p ??= T, T !== p && (u = !1)), !s || C || i || !t.pressed && !n.active && !l && !u) m(n, T);
			else if (T !== n.target) {
				let e = u ? f.seek : a;
				g(n, T, e);
			}
			s = !0, t.pressed || (l = !1, u = !1), o(n, h), Number.isFinite(x) ? c = x : y > 0 ? c = v : v > c && (c = Infinity);
			let E = d(n.value, 0, c), D = S((n.value - E) * w, f.pullLimit), O = t.advance(h, _, (E + D * (f.drift + f.stretch / 2)) * r, b);
			return {
				...O,
				position: E,
				pull: D,
				lensOffset: O.lensOffset ?? 0,
				moving: n.active || O.moving
			};
		}
	};
}
// src/react/engine.ts
var Gn = /* @__PURE__ */ te({
	computedRadii: () => Pt,
	createGlassScene: () => xn,
	createHighlightMachine: () => Ln,
	createLensMachine: () => Nn,
	createPressMachine: () => On,
	createSliderMachine: () => Wn,
	createSwitchMachine: () => Un,
	highlightShapes: () => Rn,
	lensRoom: () => In,
	lensShapes: () => Pn,
	press: () => N,
	pressShapes: () => kn,
	primeEngineModules: () => bn,
	resolveColor: () => me,
	resolveRadii: () => y,
	sameShapes: () => En,
	slider: () => f,
	thumb: () => n,
	thumbShapes: () => Hn
});
export { I as C, J as S, de as T, Tn as _, Vn as a, rt as b, Rn as c, Pn as d, Mn as f, En as g, kn as h, Bn as i, Nn as l, Dn as m, Wn as n, Hn as o, On as p, Un as r, Ln as s, Gn as t, In as u, xn as v, fe as w, nt as x, jt as y };
