"use client";
import { B as e, D as t, G as n, I as r, L as i, O as a, U as o, W as s, X as c, a as l, c as u, d, f, h as p, i as m, l as h, n as g, o as _, p as v, q as y, r as b, s as x, t as S, u as C, z as w } from "./chunks/styles-BGiUMYwg.js";
import { f as T } from "./chunks/scene-sUVw81Kg.js";
import { Children as E, cloneElement as D, createContext as O, createElement as k, isValidElement as A, useCallback as j, useContext as M, useEffect as N, useId as P, useInsertionEffect as F, useLayoutEffect as ee, useMemo as I, useRef as L, useState as R } from "react";
import { Fragment as z, jsx as B, jsxs as V } from "react/jsx-runtime";
import { createPortal as H } from "react-dom";
// src/react/hooks.ts
var U = O(null), te = O(null), ne = O(null), W = O(null), G = /* @__PURE__ */ new WeakMap(), K = /* @__PURE__ */ new WeakMap(), q = typeof window < "u" ? ee : N;
function re(e, t) {
	try {
		e.setPointerCapture?.(t);
	} catch {}
}
var ie = 500;
function ae() {
	let e = L(-Infinity);
	return I(() => ({
		mark() {
			e.current = performance.now();
		},
		consume() {
			let t = performance.now() - e.current < ie;
			return e.current = -Infinity, t;
		}
	}), []);
}
var J, oe = () => typeof matchMedia == "function" && (J === void 0 && (J = matchMedia("(prefers-reduced-motion: reduce)") ?? null), J?.matches ?? !1), Y = () => M(U) !== null, se = () => M(U)?.scene ?? null, ce = () => M(U)?.engine ?? null, le = () => M(ne);
function X() {
	let e = se(), [t, n] = R(null);
	return N(() => e?.telemetry.subscribe(n), [e]), t;
}
function ue(e) {
	let t = M(U), n = t?.scene ?? null, r = t?.fallback ?? null, i = M(W), [a, o] = R(null), [s, c] = R(null), l = L(e);
	q(() => {
		l.current = e;
	});
	let u = L(null);
	q(() => {
		if (!a || !i && !n) return;
		let e = i ? i.join(a, l.current) : n.addSurface(a, l.current);
		return u.current = i ? null : {
			handle: e,
			options: l.current
		}, c(e), () => {
			e.remove(), c(null);
		};
	}, [
		n,
		a,
		i
	]);
	let { radius: d, smoothing: f, material: p, tint: m, labelsInGlass: h, bleed: g, body: _, overhang: v, lensHeight: y, floating: b, shadowLift: x, appearance: S, adaptive: C, specular: w, steady: T } = e;
	return q(() => {
		if (r && a && _ !== !1) return a.setAttribute("data-lg-fallback", ""), a.setAttribute("data-lg-appearance", S ?? r), () => {
			a.removeAttribute("data-lg-fallback"), a.removeAttribute("data-lg-appearance");
		};
	}, [
		r,
		a,
		S,
		_
	]), q(() => {
		if (!s) return;
		let e = u.current;
		u.current = null, e?.handle === s && pe(e.options, l.current) || s.update(l.current);
	}, [
		s,
		de(d),
		f,
		p,
		m,
		h,
		g,
		_,
		v,
		y,
		b,
		x,
		S,
		C,
		w,
		T
	]), {
		ref: j((e) => o(e), []),
		element: a,
		surface: s
	};
}
var de = (e) => Array.isArray(e) ? e.join(",") : e, fe = [
	"smoothing",
	"material",
	"tint",
	"labelsInGlass",
	"bleed",
	"body",
	"overhang",
	"lensHeight",
	"floating",
	"shadowLift",
	"appearance",
	"adaptive",
	"specular",
	"steady"
];
function pe(e, t) {
	if (de(e.radius) !== de(t.radius)) return !1;
	for (let n of fe) if (!Object.is(e[n], t[n])) return !1;
	return !0;
}
function me(e) {
	let t = M(ne), n = e === void 0 ? t : e, [r, i] = R(n?.tone ?? null);
	return N(() => (i(n?.tone ?? null), n?.onTone(i)), [n]), r;
}
function he(...e) {
	return j(ge(...e), e);
}
function ge(...e) {
	return (t) => {
		let n = [];
		for (let r of e) if (typeof r == "function") {
			let e = r(t);
			n.push(typeof e == "function" ? e : () => r(null));
		} else r && (r.current = t, n.push(() => {
			r.current = null;
		}));
		return () => {
			for (let e of n) e();
		};
	};
}
function _e(e, t, n) {
	let [r, i] = R(t), a = e !== void 0, o = a ? e : r, s = L(o), c = L(n);
	return q(() => {
		s.current = o, c.current = n;
	}), [o, j((e) => {
		Object.is(e, s.current) || (s.current = e, a || i(e), c.current?.(e));
	}, [a])];
}
function ve(e, t, n, r, i) {
	let a = [], o = !1, s = null, c = null, l = null;
	return {
		frame(u, d) {
			let f = n();
			if (o) {
				if (f === s && e.size === c && e.radii === l && !i?.(u)) return !1;
				o = !1;
			}
			let p = f(u, d, e);
			return r(p.shapes, a) || (a = p.shapes, e.setShapes(p.shapes, t)), i && !p.moving && (o = !0, s = f, c = e.size, l = e.radii), p.moving;
		},
		wake() {
			o = !1;
		}
	};
}
function ye(e, t, n, r, i) {
	let a = M(U), o = a?.scene ?? null, s = a?.engine ?? null, c = i?.movesLayout ?? !1, l = i?.anchor, u = L(n);
	q(() => {
		u.current = n;
	});
	let d = L(null);
	return q(() => {
		if (!o || !s || !e) return;
		let n = e.element.ownerDocument, i, a = r === "layout" ? (e) => {
			let t = l ? G.get(l) : void 0, r = i !== t;
			return i = t, r || o.layoutChanged || Ce(e, n);
		} : r === "still" ? () => !1 : null, f = ve(e, t, () => u.current, s.sameShapes, a);
		d.current = f;
		let p = o.animate(f.frame, { movesLayout: c });
		return () => {
			p(), d.current = null, e.setShapes([], t);
		};
	}, [
		o,
		s,
		e,
		t,
		r,
		c,
		l
	]), j(() => {
		d.current?.wake(), o?.requestFrame();
	}, [o]);
}
var be = null, xe = NaN, Se = !1;
function Ce(e, t) {
	return (e !== xe || t !== be) && (xe = e, be = t, Se = typeof t.getAnimations == "function" && t.getAnimations().some((e) => e.playState === "running" && e.id !== "lg-panel")), Se;
}
var Z = /* @__PURE__ */ new Map(), we = () => {
	for (let [e, t] of Z) e.style.inset !== t && (e.style.inset = t);
	Z.clear();
};
function Te(e, t, n) {
	if (!e) return;
	let r = n[0]?.rect, i = r ? `${r.y}px ${t.width - r.x - r.width}px ${t.height - r.y - r.height}px ${r.x}px` : "0px";
	Z.size === 0 && queueMicrotask(we), Z.set(e, i);
}
function Ee(e, t) {
	let n = e.getBoundingClientRect(), r = t.getBoundingClientRect(), i = t.offsetWidth / (r.width || 1), a = t.offsetHeight / (r.height || 1);
	return {
		x: (n.left - r.left) * i,
		y: (n.top - r.top) * a,
		width: n.width * i,
		height: n.height * a
	};
}
function De(e, t) {
	let n = t.getBoundingClientRect(), r = t.offsetWidth / (n.width || 1), i = t.offsetHeight / (n.height || 1);
	return {
		x: (e.clientX - n.left) * r,
		y: (e.clientY - n.top) * i
	};
}
function Q(e, t) {
	return (n) => {
		t?.(n), e(n);
	};
}
function Oe(e, t, n, r = !0) {
	let i = L(n);
	q(() => {
		i.current = n;
	});
	let [a, o] = R(!1);
	return q(() => {
		if (!e || !t || !r) return;
		let n = e.createDragPad(t, {
			down: (e) => i.current.down(e),
			move: (e) => i.current.move(e),
			up: (e) => i.current.up(e)
		});
		if (n) return t.setAttribute("data-lg-padded", ""), o(!0), () => {
			n.destroy(), t.removeAttribute("data-lg-padded"), o(!1);
		};
	}, [
		e,
		t,
		r
	]), a;
}
function $(e, t, n, r) {
	e ? e.glide(t, n, r) : n && c(t, n);
}
function ke(e, t, n = !1) {
	if (e && !e.error) {
		let r = e.animate((e) => {
			let n = t(e);
			return n || r(), n;
		}, { movesLayout: n });
		return r;
	}
	let r = requestAnimationFrame(i);
	function i(e) {
		t(e) && (r = requestAnimationFrame(i));
	}
	return () => cancelAnimationFrame(r);
}
// src/react/scene.tsx
var Ae = null, je = null, Me = () => Ae ??= Promise.all([
	import("./chunks/scene-sUVw81Kg.js").then((e) => e.t),
	import("./chunks/client-BoWMiuvD.js").then((e) => (e.warmRenderWorker(), e)),
	import("./chunks/capture-C_InwA1c.js")
]).then(([e, t, n]) => (e.primeEngineModules(t.createRenderClient, n.createCapture), je = e), (e) => {
	throw Ae = null, e;
}), Ne = () => {
	typeof window < "u" && (je ? import("./chunks/client-BoWMiuvD.js").then((e) => e.warmRenderWorker()) : Me()).catch(() => {});
};
function Pe(e, t) {
	return Object.is(e.material, t.material) && Object.is(e.appearance, t.appearance) && Object.is(e.tintAmount, t.tintAmount) && Object.is(e.backdrop, t.backdrop) && Object.is(e.telemetry, t.telemetry) && Object.is(e.adaptive, t.adaptive) && Object.is(e.specular, t.specular);
}
function Fe({ captureRoot: e, captureClosest: n, material: r = "regular", appearance: i = "auto", tintAmount: a = "default", backdrop: o, telemetry: s = !1, adaptive: c = !0, specular: l = !1, children: u, ref: d, ...f }) {
	let [p, m] = R(null), [h, g] = R(null), _ = he(m, d), v = {
		material: r,
		appearance: i,
		tintAmount: a,
		backdrop: o,
		telemetry: s,
		adaptive: c,
		specular: l
	}, y = L(v);
	q(() => {
		y.current = v;
	});
	let b = L(null);
	F(() => t(), []), q(() => {
		if (!p) return;
		let t = null, r = !0, i = (r) => {
			let i = n ? p.closest(n) : null, a = y.current;
			t = r.createGlassScene({
				root: e ?? i ?? p,
				...a
			}), b.current = {
				scene: t,
				options: a
			}, g({
				scene: t,
				engine: r
			});
		};
		return je ? i(je) : Me().then((e) => {
			r && i(e);
		}, (e) => {
			r && console.error("liquid-glass: the engine failed to load", e);
		}), () => {
			r = !1, t?.destroy(), g(null);
		};
	}, [
		p,
		e,
		n
	]);
	let x = h?.scene ?? null;
	q(() => {
		if (!x) return;
		let e = b.current;
		b.current = null;
		let t = {
			material: r,
			appearance: i,
			tintAmount: a,
			backdrop: o,
			telemetry: s,
			adaptive: c,
			specular: l
		};
		e?.scene === x && Pe(e.options, t) || x.configure(t);
	}, [
		x,
		r,
		i,
		a,
		o,
		s,
		c,
		l
	]);
	let S = x ? null : i === "auto" ? typeof matchMedia == "function" && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" : i, C = I(() => ({
		scene: x,
		engine: h?.engine ?? null,
		fallback: S,
		root: p
	}), [
		x,
		h,
		S,
		p
	]);
	return /* @__PURE__ */ B("div", {
		...f,
		ref: _,
		"data-lg-scene": "",
		children: /* @__PURE__ */ B(U, {
			value: C,
			children: u
		})
	});
}
// src/react/button.tsx
function Ie(e, t, n) {
	if (!t || !n) return "";
	let r = e.x + (e.width - t) / 2, i = e.y + (e.height - n) / 2;
	return !r && !i && t === e.width && n === e.height ? "" : `translate3d(${r}px,${i}px,0) scale(${e.width / t},${e.height / n})`;
}
function Le({ width: e, height: t }, n) {
	if (e <= 0 || t <= 0) return "";
	let r = (e) => n.map((t) => `${t / e * 100}%`).join(" ");
	return `${r(e)} / ${r(t)}`;
}
function Re({ specular: e, material: t, tint: n, radius: r, labelsInGlass: i, bleed: a, appearance: o, adaptive: s, pressScale: c, ref: l, type: d = "button", children: f, onPointerDown: p, onPointerMove: m, onPointerUp: h, onPointerCancel: g, onLostPointerCapture: _, onKeyDown: v, onKeyUp: y, onBlur: b, ...x }) {
	let S = ce(), w = se(), T = M(W), { ref: E, surface: D, element: O } = ue({
		specular: e,
		radius: r,
		material: t,
		tint: n,
		labelsInGlass: i,
		bleed: a,
		appearance: o,
		adaptive: s,
		overhang: S ? 11 + S.press.pullLimit * 1.8 : void 0,
		body: !0,
		floating: void 0,
		lensHeight: void 0
	}), k = he(E, l), A = I(() => S?.createPressMachine({
		scale: c,
		reducedMotion: oe
	}), [S, c]), N = L(null), P = L(null), F = L(null), ee = "data-lg-select-trigger" in x, R = ye(D, "press", (e, t, n) => {
		if (!A || !S) return {
			shapes: [],
			moving: !1
		};
		A.size(n.size.width, n.size.height);
		let r = A.advance(t), a = !r.moving && !A.pressed && r.light === 0 && r.scale === 1, o = a ? [] : S.pressShapes(r, n.radii), { width: s, height: c } = n.size, l = Ie(r.body, s, c), d = w?.controllers && r.moving ? C(A.revision, () => u(A, (e) => A.advance(e))) : void 0;
		l ? G.set(n.element, r.body) : G.delete(n.element), d ? K.set(n.element, d) : K.delete(n.element);
		let f = d?.plan((e) => ({ transform: Ie(e.body, s, c) })), p = i && !T;
		return P.current && $(w, P.current, { transform: p ? "" : l }, p ? void 0 : f), F.current && (ee || F.current.style.borderRadius || F.current.style.transform || n.element === n.element.ownerDocument.activeElement) && (F.current.style.borderRadius = l && o[0] ? Le(r.body, o[0].radii) : "", $(w, F.current, { transform: l }, f)), a && n.element.removeAttribute("data-lg-press"), {
			shapes: o,
			moving: r.moving
		};
	}, "still");
	q(() => () => {
		N.current = null, O?.removeAttribute("data-lg-press"), O && (G.delete(O), K.delete(O));
	}, [O, A]);
	let z = (e) => {
		!x.disabled && A && (O?.setAttribute("data-lg-press", "held"), A.press(e), R());
	}, H = j(() => {
		N.current = null, A?.pressed && (O?.setAttribute("data-lg-press", "return"), A.release(), R());
	}, [
		O,
		A,
		R
	]);
	return q(() => {
		x.disabled && H();
	}, [x.disabled, H]), q(() => {
		if (!w?.controllers || !O || !A) return;
		let e = (e) => {
			let t = e.targetTouches[0];
			t && e.targetTouches.length === 1 && N.current !== null && (A.move(De(t, O)), R());
		};
		return O.addEventListener("touchmove", e, { passive: !0 }), () => O.removeEventListener("touchmove", e);
	}, [
		w,
		O,
		A,
		R
	]), /* @__PURE__ */ B("button", {
		...x,
		type: d,
		ref: k,
		"data-lg-button": "",
		onPointerDown: Q((e) => {
			e.defaultPrevented || e.button !== 0 || N.current !== null || (N.current = e.pointerId, re(e.currentTarget, e.pointerId), z(De(e, e.currentTarget)));
		}, p),
		onPointerMove: Q((e) => {
			e.pointerId === N.current && O && A && (A.move(De(e, O)), R());
		}, m),
		onPointerUp: Q((e) => {
			e.pointerId === N.current && H();
		}, h),
		onPointerCancel: Q((e) => {
			e.pointerId === N.current && H();
		}, g),
		onLostPointerCapture: Q((e) => {
			e.pointerId === N.current && H();
		}, _),
		onKeyDown: Q((e) => {
			e.repeat || e.key !== " " && e.key !== "Enter" || z();
		}, v),
		onKeyUp: Q((e) => {
			(e.key === " " || e.key === "Enter") && H();
		}, y),
		onBlur: Q(() => {
			A?.pressed && H();
		}, b),
		children: /* @__PURE__ */ V(ne, {
			value: D,
			children: [/* @__PURE__ */ B("span", {
				ref: P,
				"data-lg-button-face": "",
				children: f
			}), /* @__PURE__ */ B("span", {
				ref: F,
				"data-lg-button-ring": "",
				"data-lg-select-ring": ee ? "" : void 0,
				"data-lg-ignore": "",
				"aria-hidden": "true"
			})]
		})
	});
}
function ze({ onPointerDown: e, disabled: t, ...n }) {
	let r = Be(t);
	return /* @__PURE__ */ B("button", {
		...n,
		disabled: t,
		onPointerDown: (t) => {
			e?.(t), r(t);
		}
	});
}
function Be(e = !1, t = "action") {
	let n = se(), r = ce(), i = L(null), a = L(null), o = L(null);
	return q(() => () => {
		o.current?.(), a.current?.(), i.current = null;
	}, [
		n,
		r,
		t
	]), q(() => {
		e && o.current?.();
	}, [e]), (s) => {
		if (s.defaultPrevented || s.button !== 0 || e || o.current || !n || !r || oe()) return;
		let { currentTarget: c, pointerId: l } = s;
		if (c.matches(":disabled,[aria-disabled=true]")) return;
		if (t === "surface" && s.target instanceof Element) {
			let e = s.target.closest("button,a,input,select,textarea,[role=button],[data-lg-segmented],[data-lg-slider]");
			if (e && e !== c && c.contains(e)) return;
		}
		let d = i.current ??= r.createPressMachine({
			scale: t === "surface" ? void 0 : t === "row" ? .98 : .945,
			pullLimit: t === "surface" ? r.press.pullLimit : r.press.actionLimit,
			reducedMotion: oe
		}), f = c.ownerDocument.defaultView;
		if (!f) return;
		a.current?.();
		let p = c.getBoundingClientRect(), m = c.offsetWidth, h = c.offsetHeight;
		if (!p.width || !p.height) return;
		let g = (e) => {
			d.move({
				x: (e.clientX - p.left) * m / p.width,
				y: (e.clientY - p.top) * h / p.height
			}), n.requestFrame();
		}, _ = (e) => {
			e.pointerId === l && g(e);
		}, v = (e) => {
			e.targetTouches.length === 1 && e.targetTouches[0] && g(e.targetTouches[0]);
		}, y = (e) => {
			e.pointerId === l && b();
		}, b = () => {
			f.removeEventListener("pointermove", _, !0), c.removeEventListener("touchmove", v), f.removeEventListener("pointerup", y, !0), f.removeEventListener("pointercancel", y, !0), f.removeEventListener("blur", b), o.current = null, d.release(), n.requestFrame();
		};
		o.current = b, f.addEventListener("pointermove", _, !0), n.controllers && s.pointerType === "touch" && c.addEventListener("touchmove", v, { passive: !0 }), f.addEventListener("pointerup", y, !0), f.addEventListener("pointercancel", y, !0), f.addEventListener("blur", b), d.size(m, h), d.press(De(s, c));
		let x = n.controllers && !c.style.transform && !c.closest("[data-lg-menu-submenu],[data-lg-menu-subpanel]"), S = n.animate((e, t) => {
			let r = d.advance(t), i = Ie(r.body, m, h);
			return x ? n.glide(c, { transform: i }, r.moving ? C(d.revision, () => u(d, (e) => d.advance(e))).plan((e) => ({ transform: Ie(e.body, m, h) })) : void 0) : i && c.style.getPropertyValue("--_lg-action-transform") !== i ? c.style.setProperty("--_lg-action-transform", i) : i || c.style.removeProperty("--_lg-action-transform"), !d.pressed && !r.moving && a.current?.(), r.moving;
		}, { movesLayout: t === "surface" || c.hasAttribute("data-lg-toolbar-item") });
		a.current = () => {
			S(), x && (n.glide(c, null), c.style.transform = ""), c.style.removeProperty("--_lg-action-transform"), a.current = null;
		};
	};
}
// src/react/surface.tsx
function Ve(e, t) {
	let n = { ...e };
	for (let r of Object.keys(t)) {
		let i = e[r], a = t[r];
		a !== void 0 && (n[r] = a, r === "className" && typeof i == "string" && typeof a == "string" ? n[r] = `${i} ${a}` : r === "style" && i && a ? n[r] = {
			...i,
			...a
		} : /^on[A-Z]/.test(r) && typeof i == "function" && typeof a == "function" && (n[r] = (...e) => {
			Reflect.apply(i, void 0, e), Reflect.apply(a, void 0, e);
		}));
	}
	return n;
}
function He(e) {
	let t = M(W), { enter: n, material: r, tint: i, radius: a, smoothing: o, labelsInGlass: s, bleed: c, floating: l, appearance: u, adaptive: d, specular: f, render: p, as: m, children: h, ref: g, ..._ } = e, { ref: v, surface: y } = ue({
		radius: a,
		smoothing: o,
		material: r,
		tint: i,
		labelsInGlass: s,
		bleed: c,
		floating: l,
		appearance: u,
		adaptive: d,
		specular: f,
		body: !0,
		overhang: void 0,
		lensHeight: void 0
	}), b = p && A(p) ? p : null, x = b?.type ?? m, S = x === "button" || x === "a" || _.role === "button" || b?.props.role === "button" || !!_.onClick || !!b?.props.onClick, C = Be(!S || !!b?.props.disabled || !!_.disabled, "surface");
	if (S) {
		let e = _.onPointerDown;
		_.onPointerDown = (t) => {
			e?.(t), C(t);
		}, _["data-lg-flex"] = "";
	}
	n && !t && (_["data-lg-enter"] = "");
	let w = he(v, g, b?.props.ref), T = /* @__PURE__ */ B(ne, {
		value: y,
		children: h
	});
	return b ? D(b, {
		...Ve(b.props, _),
		ref: w
	}, T) : k(m ?? "div", {
		..._,
		ref: w
	}, T);
}
// src/react/group.tsx
var Ue = 24 / 7.33, We = /* @__PURE__ */ new WeakMap(), Ge = /* @__PURE__ */ new WeakMap();
function Ke(e, t) {
	let n = e.closest("[data-lg-piece]"), r = n && Ge.get(n);
	if (!n || !r || n.parentElement !== t) return Ee(e, t);
	let { x: i, y: a, scale: o } = r, s = e.offsetParent === n ? {
		x: e.offsetLeft,
		y: e.offsetTop,
		width: e.offsetWidth,
		height: e.offsetHeight
	} : Ee(e, n);
	return {
		x: n.offsetLeft + i + n.offsetWidth * (1 - o) / 2 + s.x * o,
		y: n.offsetTop + a + n.offsetHeight * (1 - o) / 2 + s.y * o,
		width: s.width * o,
		height: s.height * o
	};
}
function qe(e) {
	let t = e.element.offsetWidth, n = e.element.offsetHeight;
	return (t !== e.size.width || n !== e.size.height) && (e.size = {
		width: t,
		height: n
	}, e.radii = null), e.size;
}
var Je = 0;
function Ye({ material: e, tint: t, appearance: n, floating: r, spacing: i = 7.33, labelsInGlass: a = !1, liftable: o, adaptive: s, ref: c, children: l, ...u }) {
	let d = M(U)?.engine ?? null, f = L(/* @__PURE__ */ new Map()), p = L({
		surface: null,
		element: null
	}), m = L(0), h = () => {
		let e = 0, t = 0;
		for (let n of f.current.values()) e = Math.max(e, n.options.overhang ?? 0), t = Math.max(t, n.options.lensHeight ?? 0);
		return {
			overhang: Math.max(e + 2, m.current),
			lensHeight: t
		};
	}, g = () => {
		let r = (e) => {
			for (let t of f.current.values()) if (t.options[e] !== void 0 && t.options[e] !== null) return t.options[e];
		};
		return {
			material: e ?? r("material"),
			tint: t ?? r("tint") ?? null,
			appearance: n ?? r("appearance"),
			specular: r("specular")
		};
	}, { ref: _, surface: v, element: y } = ue({
		body: !1,
		...g(),
		floating: r,
		liftable: o,
		adaptive: s,
		labelsInGlass: a,
		...h(),
		radius: void 0,
		smoothing: void 0,
		bleed: void 0
	});
	p.current = {
		surface: v,
		element: y
	};
	let b = he(_, c), x = j((e) => {
		let t = qe(e);
		if (!d) return [
			0,
			0,
			0,
			0
		];
		if (e.options.radius !== void 0 && e.options.radius !== null) return e.radii ??= d.resolveRadii(e.options.radius, t), e.radii;
		let n = e.style ??= getComputedStyle(e.element), r = `${n.borderTopLeftRadius}|${n.borderTopRightRadius}|${n.borderBottomRightRadius}|${n.borderBottomLeftRadius}`;
		return e.radii && e.radiiKey === r || (e.radiiKey = r, e.radii = d.computedRadii(n, t.width, t.height)), e.radii;
	}, [d]), S = j(() => {
		let e = p.current.element;
		if (!e) return [];
		let t = Math.max(0, i) * Ue * (We.get(e) ?? 1), n = [], r = e.hasAttribute("data-lg-morph");
		for (let i of f.current.values()) {
			if (!i.element.isConnected || i.element.hasAttribute("data-lg-hidden")) continue;
			let a = r ? Ke(i.element, e) : Ee(i.element, e), o = r ? a.width / (i.element.offsetWidth || 1) : 1;
			if (o <= .001) continue;
			let s = [...i.layers.values()].flat(), c = !i.element.hasAttribute("data-lg-group-shaped");
			(i.options.body ?? !0) && c && !s.some((e) => e.role === "body") && s.unshift({
				role: "body",
				rect: {
					x: 0,
					y: 0,
					width: a.width / o,
					height: a.height / o
				},
				radii: x(i),
				lift: 0,
				magnify: 1,
				alpha: 1,
				merge: 0,
				tint: null,
				light: 0
			});
			for (let e of s) n.push({
				...e,
				stretchLabels: !1,
				taperMerge: r && c && e.role === "body",
				rect: {
					x: e.rect.x * o + a.x,
					y: e.rect.y * o + a.y,
					width: e.rect.width * o,
					height: e.rect.height * o
				},
				radii: o === 1 ? e.radii : [
					e.radii[0] * o,
					e.radii[1] * o,
					e.radii[2] * o,
					e.radii[3] * o
				],
				merge: e.role === "body" && c ? t : e.merge
			});
		}
		let a = 0, o = e.offsetWidth, s = e.offsetHeight;
		for (let t of f.current.values()) {
			if (!t.element.hasAttribute("data-lg-group-shaped")) continue;
			let n = Ee(t.element, e), r = Math.max(n.width, n.height) / 3;
			a = Math.max(a, -n.x + r, -n.y + r, n.x + n.width - o + r, n.y + n.height - s + r);
		}
		for (let e of n) a = Math.max(a, -e.rect.x, -e.rect.y, e.rect.x + e.rect.width - o, e.rect.y + e.rect.height - s);
		let c = Math.ceil((a + 4) / 32) * 32;
		return c > m.current && (m.current = c, p.current.surface?.update(h())), n;
	}, [x, i]), C = ye(v, "members", () => ({
		shapes: S(),
		moving: !1
	}), "layout"), w = j(() => {
		p.current.surface?.setShapes(S(), "members"), C();
	}, [S, C]), T = I(() => ({ join(e, t) {
		let n = {
			id: Je += 1,
			element: e,
			options: t,
			layers: /* @__PURE__ */ new Map(),
			size: {
				width: 0,
				height: 0
			},
			style: null,
			radiiKey: "",
			radii: null
		};
		return f.current.set(n.id, n), {
			id: -n.id,
			element: e,
			get size() {
				return qe(n);
			},
			get radii() {
				return x(n);
			},
			get smoothing() {
				return p.current.surface?.smoothing ?? 1;
			},
			get tone() {
				return p.current.surface?.tone ?? t.appearance ?? "light";
			},
			onTone(e) {
				return p.current.surface?.onTone(e) ?? (() => {});
			},
			setShapes(e, t = "default") {
				n.layers.set(t, e), w();
			},
			update(e) {
				n.options = {
					...n.options,
					...e
				}, n.radii = null, p.current.surface?.update({
					...h(),
					...g()
				}), w();
			},
			remove() {
				f.current.delete(n.id), w();
			}
		};
	} }), [w, x]);
	return /* @__PURE__ */ B("div", {
		"data-lg-group": "",
		...u,
		ref: b,
		children: /* @__PURE__ */ B(ne, {
			value: v,
			children: /* @__PURE__ */ B(W, {
				value: T,
				children: l
			})
		})
	});
}
// src/react/transition.ts
function Xe(e, t, r, { enabled: i = !0, onRest: a, openResponse: c = .38, openDamping: l = .82, closeResponse: u = .28, movesLayout: d = !0 } = {}) {
	let f = se(), p = L(w(Number(t))), m = L(r), g = L(a);
	return q(() => {
		m.current = r, g.current = a;
	}), q(() => {
		let t = p.current, r = Number(e);
		if (!i) {
			o(t, r);
			return;
		}
		if (oe() || !t.active && t.value === r) {
			o(t, r), m.current(r), g.current?.();
			return;
		}
		s(t, r, {
			dampingRatio: e ? l : .94,
			response: e ? c : u
		});
		let a = performance.now(), _ = a, v = () => f?.controllers ? C(a, () => h([t], () => t.value).map((e) => e.value)) : void 0;
		return m.current(t.value, v()), ke(f, (e) => {
			let r = n(t, Math.max(0, e - _) / 1e3);
			return _ = Math.max(_, e), m.current(t.value, r ? v() : void 0), r || g.current?.(), r;
		}, d);
	}, [
		i,
		e,
		f,
		c,
		l,
		u,
		d
	]), p;
}
// src/react/morph.tsx
function Ze(e) {
	let t = 1 - Math.min(1, Math.max(0, e));
	return 1 - t * t;
}
function Qe({ expanded: e, gap: t = 16, orientation: n = "horizontal", spacing: r = 12, style: i, children: a, ref: o, ...s }) {
	let c = L(null), l = he(c, o), u = se(), d = L([]), f = (e, t) => {
		let n = c.current;
		if (n) {
			We.set(n, Ze(e));
			for (let [n, { piece: r, x: i, y: a }] of d.current.entries()) {
				let o = (e) => ({
					x: i * (1 - e),
					y: a * (1 - e),
					scale: n === 0 ? 1 : Ze(e)
				}), s = (e) => {
					let t = o(e), r = Math.max(0, Math.min(1, (e - .25) * 2));
					return {
						transform: `translate(${t.x}px,${t.y}px) scale(${t.scale})`,
						opacity: n === 0 ? "1" : String(r * r * (3 - 2 * r))
					};
				};
				u?.controllers ? Ge.set(r, o(e)) : Ge.delete(r), $(u, r, s(e), t?.plan(s));
			}
		}
	}, p = Xe(e, e, f, {
		openResponse: .46,
		openDamping: .91,
		closeResponse: .42
	});
	return q(() => {
		let e = c.current;
		if (!e) return;
		let t = e.querySelectorAll(":scope > [data-lg-piece]"), n = () => {
			let n = e.clientWidth / 2, r = e.clientHeight / 2;
			d.current = Array.from(t, (e) => ({
				piece: e,
				x: n - e.offsetLeft - e.offsetWidth / 2,
				y: r - e.offsetTop - e.offsetHeight / 2
			})), f(p.current.value), u?.requestFrame();
		};
		if (n(), typeof ResizeObserver > "u") return;
		let r = new ResizeObserver(n);
		r.observe(e);
		for (let e of t) r.observe(e);
		return () => r.disconnect();
	}, [
		a,
		t,
		n,
		u,
		p
	]), /* @__PURE__ */ B(Ye, {
		...s,
		ref: l,
		spacing: r,
		"data-lg-morph": "",
		"data-expanded": e,
		style: {
			gap: t,
			flexDirection: n === "horizontal" ? "row" : "column",
			...i
		},
		children: E.toArray(a).map((t, n) => /* @__PURE__ */ B("div", {
			"data-lg-piece": "",
			inert: !e && n > 0,
			children: t
		}, typeof t == "object" && "key" in t ? t.key : n))
	});
}
// src/react/page-control.tsx
var $e = (e) => Number.isFinite(e) ? Math.trunc(e) : 0;
function et({ count: e, value: t, defaultValue: n = 0, onValueChange: r, maxVisible: i = 10, hidesForSinglePage: a = !1, disabled: o = !1, onPointerDown: s, onPointerMove: c, onPointerUp: l, onPointerCancel: u, onLostPointerCapture: d, onKeyDown: f, ref: p, ...m }) {
	let [h, g] = _e(t, n, r), _ = se(), [v, y] = R(null), b = he(p, y), x = L(null), S = L(null), C = Math.max(0, $e(e)), w = Math.min(C, Math.max(3, $e(i))), T = (e) => Math.max(0, Math.min(C - 1, $e(e))), E = T(h), D = Math.min(C - w, Math.max(0, E - Math.floor(w / 2))), O = (e, t, n = !1) => {
		let r = S.current;
		if (!r || o || t !== r.id) return;
		if (r.touch) {
			if (!r.active) return;
			let t = performance.now();
			for (r.samples.push({
				x: e,
				time: t
			}); r.samples.length > 20 || t - r.samples[0].time > 120;) r.samples.shift();
			if (!r.moved && Math.abs(e - r.origin) <= 16) return;
			r.moved = !0;
		}
		let i = (e - (r.touch ? r.origin : r.start)) * (r.rtl ? -1 : 1), a = Math.round(i / r.pitch), s = n ? Math.min(w - 1, Math.max(0, a)) : a;
		g(T(r.first + s));
	}, k = (e, t, n = !1) => {
		let r = v?.querySelector("[data-lg-dots]");
		if (!v || !r || o || S.current || !w) return !1;
		let i = t === null ? Ee(r, v) : r.getBoundingClientRect(), a = getComputedStyle(v).direction === "rtl", s = i.width / w || 15.5, c = i.x + (a ? i.width - s / 2 : s / 2);
		return S.current = {
			id: t,
			touch: n,
			origin: e,
			page: E,
			active: !n,
			moved: !1,
			samples: [],
			start: n ? c + (a ? -1 : 1) * (E - D) * s : c,
			first: n ? E : D,
			pitch: s,
			rtl: a,
			timer: n ? window.setTimeout(() => {
				let n = S.current;
				n && n.id === t && (n.active = !0, x.current = null, n.samples.push({
					x: e,
					time: performance.now()
				}), v.setAttribute("data-lg-scrubbing", ""));
			}, 150) : null
		}, n || O(e, t, !0), !0;
	}, A = (e) => {
		let t = S.current;
		if (!t || (t.timer !== null && window.clearTimeout(t.timer), v?.removeAttribute("data-lg-scrubbing"), S.current = null, !e || !t.touch || o)) return;
		let n = t.rtl ? -1 : 1, r = performance.now();
		if (t.active) {
			let e = t.samples[0], i = t.samples.at(-1);
			if (e && i && i.time > e.time && r - i.time < 120) {
				let t = n * (i.x - e.x) * 1e3 / (i.time - e.time);
				Math.abs(t) > 800 && g(t > 0 ? C - 1 : 0);
			}
			return;
		}
		if (C === 2) {
			g(1 - t.page);
			return;
		}
		let i = x.current, a = i && r - i.time < 750 && Math.abs(t.origin - i.x) <= 8 ? i.direction : Math.abs(t.origin - t.start) <= 3.75 ? 0 : Math.sign(t.origin - t.start) * n;
		x.current = {
			x: t.origin,
			time: r,
			direction: a
		}, a && g(T(t.page + a));
	}, j = Oe(_, v, {
		down: ({ x: e }) => k(e, null, !0),
		move: ({ x: e }) => O(e, null),
		up: A
	}, !o);
	if (q(() => () => {
		let e = S.current;
		e?.timer != null && window.clearTimeout(e.timer), v?.removeAttribute("data-lg-scrubbing"), S.current = null;
	}, [v, o]), !C || C === 1 && a) return null;
	let M = (e, t = !1) => {
		S.current?.id === e.pointerId && A(t);
	};
	return /* @__PURE__ */ B(He, {
		...m,
		ref: b,
		radius: "capsule",
		floating: !0,
		role: "slider",
		"aria-label": m["aria-label"] ?? "Page",
		"aria-valuemin": 1,
		"aria-valuemax": C,
		"aria-valuenow": E + 1,
		"aria-valuetext": m["aria-valuetext"] ?? `${E + 1} of ${C}`,
		"aria-disabled": o || void 0,
		tabIndex: o ? -1 : m.tabIndex ?? 0,
		"data-lg-pages": "",
		onPointerDown: (e) => {
			s?.(e), o || e.defaultPrevented || e.button !== 0 || S.current || j && e.pointerType === "touch" || k(e.clientX, e.pointerId, e.pointerType === "touch") && re(e.currentTarget, e.pointerId);
		},
		onPointerMove: (e) => {
			c?.(e), e.defaultPrevented || O(e.clientX, e.pointerId);
		},
		onPointerUp: (e) => {
			l?.(e), M(e, !0);
		},
		onPointerCancel: (e) => {
			u?.(e), M(e);
		},
		onLostPointerCapture: (e) => {
			d?.(e), M(e);
		},
		onKeyDown: Q((e) => {
			if (o || e.defaultPrevented) return;
			let t = getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1, n = {
				ArrowLeft: E - t,
				ArrowRight: E + t,
				ArrowUp: E + 1,
				ArrowDown: E - 1,
				Home: 0,
				End: C - 1,
				PageUp: E + w,
				PageDown: E - w
			};
			Object.hasOwn(n, e.key) && (e.preventDefault(), g(T(n[e.key])));
		}, f),
		children: /* @__PURE__ */ B("span", {
			"data-lg-dots": "",
			"aria-hidden": "true",
			children: Array.from({ length: w }, (e, t) => {
				let n = D + t, r = t === 0 && D > 0 || t === w - 1 && D + w < C;
				return /* @__PURE__ */ B("span", {
					"data-lg-dot": "",
					"data-edge": r || void 0,
					"data-selected": E === n || void 0
				}, n);
			})
		})
	});
}
// src/react/panel-morph.ts
var tt = [
	1,
	59 / 255,
	48 / 255,
	.1
];
function nt(e, t, n, r = 1, i = null) {
	let a = Math.min(t, e.width / 2, e.height / 2);
	return {
		role: "body",
		rect: e,
		radii: [
			a,
			a,
			a,
			a
		],
		lift: 0,
		magnify: 1,
		alpha: r,
		merge: n,
		tint: i,
		light: 0
	};
}
function rt(e) {
	e.removeAttribute("data-lg-hidden"), e.style.removeProperty("--lg-menu-icon"), e.style.removeProperty("--lg-menu-icon-transform");
}
function it(e, t, n) {
	if (!e) return;
	let r = getComputedStyle(n);
	e.style.left = `${t.x}px`, e.style.top = `${t.y}px`, e.style.minWidth = e.style.minHeight = "0", e.style.width = `${t.width}px`, e.style.height = `${t.height}px`, e.style.padding = r.padding, e.style.borderRadius = r.borderRadius, e.style.color = r.color, e.style.font = r.font, e.style.letterSpacing = r.letterSpacing, e.style.justifyContent = r.justifyContent, e.style.gap = r.gap, e.style.textAlign = r.textAlign;
	for (let t of [
		"data-lg-select-trigger",
		"data-placeholder",
		"data-invalid"
	]) n.hasAttribute(t) ? e.setAttribute(t, "") : e.removeAttribute(t);
	let i = n.getAttribute("data-size");
	i === null ? e.removeAttribute("data-size") : e.setAttribute("data-size", i);
}
var at = (e) => Math.abs(e.open.value - 1) < 15e-5 && Math.abs(e.open.velocity) < .004 && Math.abs(e.scale.value - 1) < 5e-4 && Math.abs(e.scale.velocity) < .01 && Math.abs(e.kick.value) < 3e-4 && Math.abs(e.round.value) < .001, ot = (e) => Math.abs(e.contentScale - 1) < 5e-4 && Math.abs(e.shift.x) < .05 && Math.abs(e.shift.y) < .05, st = (e) => `translate3d(${e.tx}px,${e.ty}px,0) scale(${Math.max(.01, e.buttonScale)},${Math.max(.01, e.buttonScaleY)})`;
function ct() {
	let e = [], t = !1;
	return {
		get visible() {
			return t;
		},
		push(n, r, i) {
			let { next: a, shown: o } = n.frameOf(r.element);
			e.at(-1)?.frame === a && e.pop(), e.push({
				frame: a,
				value: i
			});
			let s;
			for (; e[0] && e[0].frame <= o;) s = e.shift().value;
			return t ||= s !== void 0, s;
		}
	};
}
var lt = /* @__PURE__ */ new WeakMap();
function ut(e, t) {
	if (!e?.controllers) return () => {};
	lt.set(t, (lt.get(t) ?? 0) + 1), t.setAttribute("data-lg-revealing", "");
	let n = !0;
	return () => {
		if (!n) return;
		n = !1;
		let r = lt.get(t) - 1;
		lt.set(t, r), r || (t.removeAttribute("data-lg-revealing"), e.invalidate(t));
	};
}
var dt = /* @__PURE__ */ new WeakMap();
function ft({ state: e, opening: t, geometry: n, trigger: r, mask: i, inner: a, proxy: o, scene: s, surface: c, radius: d, replace: f, popupTint: p, immediate: h = !1, onClosed: g }) {
	if (t && s?.controllers && !s.error && !c) return;
	let v = h || oe() || !!s?.error;
	m(e, t, v);
	let y = f && r.hasAttribute("data-lg-button"), w = n.current;
	if (!w) return;
	if (c && y) {
		let e = w.button, n = w.panel, i = G.get(r), a = i ? Math.max(-i.x, -i.y, i.x + i.width - e.width, i.y + i.height - e.height) : 0, o = Math.ceil(Math.max(0, -e.x, -e.y, e.x + e.width - n.width, e.y + e.height - n.height) + 20 + Math.max(8, a));
		(t || o > (dt.get(c) ?? 0)) && (dt.set(c, o), c.update({ overhang: o })), r.setAttribute("data-lg-hidden", "");
	}
	y && it(o.current, w.button, r);
	let T = s?.controllers, E = i.hasAttribute("data-lg-popover-clip"), D = E && c && !v ? ut(s, c.element) : () => {}, O = !1, k = performance.now(), A = E || !!T, j = ct(), M = !1, N = (t, n) => b(e, {
		...t,
		pressed: n,
		seedless: !y,
		popover: E,
		still: A,
		radius: d
	}), P = (e) => {
		let t = e.contentAlpha >= .999 ? "" : String(e.contentAlpha);
		return A ? { opacity: t } : {
			transform: ot(e) ? "" : `translate3d(${e.shift.x}px,${e.shift.y}px,0) scale(${e.contentScale})`,
			opacity: t
		};
	}, F = (e) => e.buttonScale > .01 ? {
		opacity: e.iconAlpha < .01 ? "0" : String(e.iconAlpha),
		transform: e.buttonScale === 1 && e.buttonScaleY === 1 && !e.tx && !e.ty ? "" : st(e)
	} : {
		opacity: "0",
		transform: st(e)
	}, ee = (n) => {
		let i = y ? K.get(r) : void 0, { panel: a, button: o } = n, s = [
			a.width,
			a.height,
			o.x,
			o.y,
			o.width,
			o.height
		].join();
		return C(`${k}:${s}:${i?.key}`, () => {
			let a = i?.frames(), o = y ? G.get(r) : void 0, s = 0;
			return u({ save: () => l(e) }, (r) => ({
				moving: x(e, r) && !(t && at(e)),
				view: N(n, a ? (a[s++] ?? a.at(-1))?.body : o)
			})).map((e) => e.view);
		});
	}, I = (l = !1) => {
		let u = n.current;
		if (!u) return;
		let d = N(u, y ? G.get(r) : void 0), m = !p?.current && r.hasAttribute("data-invalid") ? tt : null, h = [nt(d.panel, d.corner, d.merge, y ? 1 : Math.min(1, d.grown / .35))];
		y && d.buttonScale > .01 && h.push(nt(d.button, Infinity, d.merge, 1, m)), c?.setShapes(h, "morph");
		let g = T && s && c && !v && !l, b = d;
		if (g) {
			if (t) b = j.push(s, c, d);
			else if (!M) return;
			if (t && !j.visible) {
				if (e.open.value !== 0) return;
				b = d;
			}
		}
		let x = g && !E && y && (!t || j.visible) ? ee(u) : void 0;
		if (b) {
			let e = b.panel, { width: n, height: r } = u.panel;
			i.style.clipPath = b.grown >= .998 && t ? "" : `inset(${e.y}px ${n - e.x - e.width}px ${r - e.y - e.height}px ${e.x}px round ${b.corner}px)`;
		}
		if (A ? b && $(s, E ? i : a, P(b)) : (a.style.transformOrigin = ot(d) ? "" : d.anchorRest, _(a, t ? S(d.blur, d.contentAlpha) : ""), $(s, a, P(d))), !f) return;
		let C = y && d.buttonScale > .01 ? st(d) : "", w = d.iconAlpha < .01 ? "0" : String(d.iconAlpha), D = o.current;
		if (D && y) {
			if (T && O && d.buttonScale <= .01 && r.hasAttribute("data-lg-face-proxied")) return;
			if (O = d.buttonScale <= .01, $(s, D, F(d), x?.plan(F)), D.hasAttribute("data-invalid")) {
				let e = Math.max(0, Math.min(1, 1 - d.grown / .14));
				D.style.setProperty("--_lg-ring", e < .01 ? "0" : String(e));
			}
			if (r.hasAttribute("data-lg-face-proxied")) return;
		}
		C && r.style.setProperty("--lg-menu-icon-transform", C), r.style.setProperty("--lg-menu-icon", w);
	}, L = () => {
		D(), t ? c?.setShapes([], "morph") : (rt(r), g());
	};
	if (I(), v) {
		L();
		return;
	}
	let R = performance.now(), z = ke(s, (n) => {
		let r = Math.max(0, (n - R) / 1e3);
		R = Math.max(n, R), M = !0;
		let i = x(e, r), a = T && t && at(e);
		return a && m(e, !0, !0), I(!i || !!a), !i || a || !t && e.open.value <= .006 && (!y || Math.abs(1 - e.trigger.value) < .012) ? (L(), !1) : !0;
	}, !E && !i.hasAttribute("data-lg-ignore"));
	return () => {
		z(), D();
	};
}
// src/react/callout.tsx
var pt = 10;
function mt(e, t, n) {
	let r = n.x + n.width / 2, i = n.y + n.height / 2, a = [
		-i,
		r - e.width,
		i - e.height,
		-r
	], o = Math.max(...a);
	if (o <= 0) return null;
	let s = a.indexOf(o), c = s % 2 == 0 ? e.width : e.height, l = Math.min(Math.max(s % 2 == 0 ? r : i, t), c - t) - pt / 2;
	return s === 0 ? {
		x: l,
		y: -11,
		width: pt,
		height: 12
	} : s === 2 ? {
		x: l,
		y: e.height - 1,
		width: pt,
		height: 12
	} : s === 1 ? {
		x: e.width - 1,
		y: l,
		width: 12,
		height: pt
	} : {
		x: -11,
		y: l,
		width: 12,
		height: pt
	};
}
function ht(e, t, n) {
	let r = {
		role: "body",
		rect: {
			x: 0,
			y: 0,
			width: e.width,
			height: e.height
		},
		radii: t,
		lift: 0,
		magnify: 1,
		alpha: 1,
		merge: 18,
		tint: null,
		light: 0
	};
	return n ? [r, {
		...r,
		rect: n,
		radii: [
			5,
			5,
			5,
			5
		]
	}] : [r];
}
function gt({ pointAt: e, radius: t = 22, material: n, tint: r, appearance: i, adaptive: a, ref: o, children: s, ...c }) {
	let { merged: l, surface: u } = _t({
		pointAt: e,
		radius: t,
		material: n,
		tint: r,
		appearance: i,
		adaptive: a,
		ref: o
	});
	return /* @__PURE__ */ B("div", {
		...c,
		ref: l,
		children: /* @__PURE__ */ B(ne, {
			value: u,
			children: s
		})
	});
}
function _t({ pointAt: e, radius: t = 22, material: n, tint: r, appearance: i, adaptive: a, ref: o, held: s }) {
	let { ref: c, element: l, surface: u } = ue({
		radius: t,
		floating: !0,
		appearance: i,
		material: n,
		tint: r,
		adaptive: a,
		overhang: 14
	}), d = he(c, o), f = se();
	return q(() => f?.requestFrame(), [f, e]), ye(e ? u : null, "callout", (n, r, i) => {
		if (s?.current) return {
			shapes: s.current,
			moving: !0
		};
		if (!e?.isConnected || !l) return {
			shapes: ht(i.size, i.radii, null),
			moving: !1
		};
		let a = Ee(e, l), o = G.get(e), c = mt(i.size, t, o ? {
			...o,
			x: a.x + o.x,
			y: a.y + o.y
		} : a);
		return {
			shapes: ht(i.size, i.radii, c),
			moving: !1
		};
	}, "layout", { anchor: e }), {
		merged: d,
		surface: u
	};
}
// src/react/dialog.tsx
var vt = .404, yt = {
	dampingRatio: 1,
	response: 2 * Math.PI * vt / 9.233413476
}, bt = {
	dampingRatio: .82,
	response: .32
}, xt = {
	dampingRatio: .96,
	response: .19
}, St = {
	dampingRatio: 1,
	response: .16
}, Ct = {
	dampingRatio: 1,
	response: .135
}, wt = {
	dampingRatio: 1,
	response: .22
}, Tt = {
	dampingRatio: 1,
	response: .15
};
function Et(e = 0) {
	return {
		scale: w(e ? 1 : 1.2),
		shift: w(e),
		alpha: w(0),
		scrim: w(0)
	};
}
function Dt(e, t, n, r = 0) {
	let i = r !== 0;
	s(e.scale, 1, yt), s(e.shift, t ? 0 : r, t ? bt : xt), s(e.alpha, Number(t), i ? t ? St : Ct : yt), s(e.scrim, Number(t), i ? t ? wt : Tt : yt), n && (o(e.scale, e.scale.target), o(e.shift, e.shift.target), o(e.alpha, e.alpha.target), o(e.scrim, e.scrim.target));
}
function Ot(e, t) {
	let r = n(e.scale, t);
	return r = n(e.shift, t) || r, r = n(e.alpha, t) || r, r = n(e.scrim, t) || r, r;
}
function kt(e, t) {
	let n = {
		scale: { ...e.scale },
		shift: { ...e.shift },
		alpha: { ...e.alpha },
		scrim: { ...e.scrim }
	}, r = () => ({
		transform: `translate3d(0,${n.shift.value}px,0)`,
		opacity: At(n.alpha.value),
		backdrop: At(n.scrim.value)
	}), i = [r()];
	for (let e = 0; e < 60; e++) {
		if (Ot(n, 1 / 60), (t ? Math.abs(n.shift.value) < .05 && Math.abs(n.shift.velocity) < 1 && n.scrim.value >= .998 && n.alpha.value >= .998 : n.alpha.value <= .008 && n.scrim.value <= .008) || e === 59) {
			for (let e of Object.values(n)) o(e, e.target);
			i.push(r());
			break;
		}
		i.push(r());
	}
	return i;
}
var At = (e) => Math.min(1, Math.max(0, e));
function jt(e, t, n) {
	let r = Math.min(t, e.width / 2, e.height / 2);
	return {
		role: "body",
		rect: e,
		radii: [
			r,
			r,
			r,
			r
		],
		lift: 0,
		magnify: 1,
		alpha: n,
		merge: 0,
		tint: null,
		light: 0
	};
}
var Mt = "button:not(:disabled),[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex=\"-1\"])";
function Nt(e) {
	return [...e.querySelectorAll(Mt)].filter((e) => !e.hasAttribute("inert") && e.getAttribute("aria-hidden") !== "true");
}
var Pt = (e) => e.props, Ft = (e) => e && A(e) ? Pt(e).ref : void 0, It = (e) => e, Lt = O(null), Rt = (e) => {
	let t = M(Lt);
	if (!t) throw Error(`${e} must be inside a GlassDialog.`);
	return t;
};
function zt({ open: e, defaultOpen: t = !1, onOpenChange: n, role: r = "dialog", dismissible: i = !0, children: a }) {
	let [o, s] = _e(e, t, n), c = P(), l = L(null), [u, d] = R(null), [f, p] = R(0), [m, h] = R(0), g = j(() => (p((e) => e + 1), () => p((e) => Math.max(0, e - 1))), []), _ = j(() => (h((e) => e + 1), () => h((e) => Math.max(0, e - 1))), []), v = I(() => ({
		open: o,
		setOpen: s,
		role: r,
		dismissible: i,
		popupId: `${c}-dialog`,
		titleId: `${c}-title`,
		descriptionId: `${c}-desc`,
		hasTitle: f > 0,
		hasDescription: m > 0,
		registerTitle: g,
		registerDescription: _,
		trigger: l,
		faceHost: u,
		setFaceHost: d
	}), [
		o,
		s,
		r,
		i,
		c,
		f,
		m,
		g,
		_,
		u
	]);
	return /* @__PURE__ */ B(Lt, {
		value: v,
		children: a
	});
}
function Bt({ render: e, ref: t, onClick: n, ...r }) {
	let i = Rt("GlassDialogTrigger"), a = he(i.trigger, t, Ft(e)), o = {
		"aria-haspopup": "dialog",
		"aria-expanded": i.open,
		"aria-controls": i.open ? i.popupId : void 0,
		onClick: Q((e) => {
			e.defaultPrevented || i.setOpen(!i.open);
		}, n)
	};
	if (e && A(e)) {
		let { children: t, ...n } = r;
		return D(It(e), {
			...Ve(Pt(e), {
				...n,
				...o
			}),
			ref: a
		}, t ?? Pt(e).children);
	}
	return /* @__PURE__ */ V(Re, {
		...r,
		...o,
		ref: a,
		specular: !1,
		"data-lg-face-proxied": i.faceHost ? "" : void 0,
		children: [r.children, i.faceHost && H(r.children, i.faceHost)]
	});
}
function Vt({ container: e, ...t }) {
	let n = M(U), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? H(/* @__PURE__ */ B(W, {
		value: null,
		children: /* @__PURE__ */ B(Ht, { ...t })
	}), r) : null;
}
function Ht({ material: e, tint: t, appearance: n, adaptive: i, radius: a = 34, placement: s = "center", width: c, backdrop: l = !0, contained: u = !1, autoFocus: d = !0, style: f, children: p, onKeyDown: m, ref: h, ...g }) {
	let v = Rt("GlassDialogPopup"), y = se(), [b, x] = R(v.open), C = L(null), w = L(null), T = L(null), E = L(null), D = L(null), O = L(!1);
	v.open && !b && x(!0);
	let { ref: k, surface: A } = ue({
		body: !0,
		floating: !0,
		shadowLift: 1,
		specular: !1,
		material: e,
		tint: t,
		appearance: n,
		adaptive: i,
		radius: a,
		overhang: 28,
		labelsInGlass: !1
	}), j = he(C, k, h);
	if (q(() => {
		if (!b) return;
		let e = C.current, t = w.current;
		if (!e || !t) return;
		let n = v.open;
		if (n && y?.controllers && !y.error && !A) return;
		let i = s === "bottom", c = i ? e.offsetHeight + 40 : void 0, l = E.current ??= Et(c), u = oe(), d = !!(A && y && !y.error);
		Dt(l, n, u, c);
		let f = d && !i && !u && !!y?.controllers, p = f ? ut(y, e) : () => {}, m = () => {
			let r = i ? 1 : Math.max(.01, l.scale.value), o = l.shift.value, s = At(l.alpha.value), c = At(l.scrim.value), u = i && n ? 3.2 * (1 - s) : 0;
			T.current && $(y, T.current, { opacity: String(c) });
			let p = n && Math.abs(r - 1) < 5e-4 && Math.abs(o) < .05 && s >= .998;
			if (d && !i) {
				if (p) A?.setShapes([], "dialog");
				else {
					let t = A?.size.width || e.offsetWidth, n = A?.size.height || e.offsetHeight, i = t * r, c = n * r, l = (t - i) / 2, u = (n - c) / 2 + o;
					A?.setShapes([jt({
						x: l,
						y: u,
						width: i,
						height: c
					}, a * r, s)], "dialog");
				}
				$(y, e, null), e.style.transform && (e.style.transform = ""), e.style.opacity && (e.style.opacity = ""), $(y, t, {
					transform: p || f ? "" : `translate3d(0,${o.toFixed(2)}px,0) scale(${r.toFixed(4)})`,
					opacity: s >= .998 ? "" : String(s)
				}), _(t, S(u, s));
			} else $(y, e, {
				transform: p ? "" : `translate3d(0,${o.toFixed(2)}px,0) scale(${r.toFixed(4)})`,
				opacity: s >= .998 ? "" : String(s)
			}), $(y, t, null), t.style.transform && (t.style.transform = ""), t.style.opacity && (t.style.opacity = ""), _(t, S(u, s));
		}, h = () => {
			p(), n ? (d && A?.setShapes([], "dialog"), $(y, e, null), T.current && $(y, T.current, null), e.style.transform && (e.style.transform = ""), e.style.opacity && (e.style.opacity = ""), $(y, t, null), t.style.transform && (t.style.transform = ""), t.style.opacity && (t.style.opacity = ""), t.style.filter && (t.style.filter = ""), T.current && (T.current.style.opacity = "1")) : (E.current = null, x(!1));
		};
		if (i && !u && y?.controllers && !y.error && T.current) {
			let t = kt(l, n), i = r(y, [{
				element: e,
				frame: ({ transform: e, opacity: t }) => ({
					transform: e,
					opacity: t
				})
			}, {
				element: T.current,
				frame: (e) => ({ opacity: e.backdrop })
			}], t, {
				releaseOnFinish: n,
				interrupt: (e) => Ot(l, e),
				done: () => {
					for (let e of Object.values(l)) o(e, e.target);
					h();
				}
			});
			if (i) return i.stop;
		}
		if (m(), u) {
			h();
			return;
		}
		let g = performance.now(), D = g, O = ke(y, (e) => {
			let t = Math.max(0, (e - D) / 1e3);
			D = Math.max(e, D);
			let r = Ot(l, t);
			if (!i && (e - g) / 1e3 >= vt) {
				for (let e of Object.values(l)) o(e, e.target);
				return m(), h(), !1;
			}
			return m(), !r || i && !n && l.alpha.value <= .008 && l.scrim.value <= .008 ? (h(), !1) : !0;
		}, i);
		return () => {
			O(), p();
		};
	}, [
		v.open,
		b,
		y,
		A,
		a,
		s
	]), N(() => {
		if (v.open && !O.current) {
			O.current = !0;
			let e = document.activeElement;
			if (D.current = e instanceof HTMLElement ? e : null, d && C.current) {
				let e = C.current;
				(e.querySelector("[autofocus]") ?? Nt(e)[0] ?? e).focus({ preventScroll: !0 });
			}
		} else if (!v.open && O.current) {
			O.current = !1;
			let e = C.current, t = document.activeElement, n = !e || t instanceof Node && e.contains(t), r = t === document.body || t === null;
			(n || r) && ((v.trigger.current?.isConnected ? v.trigger.current : null) ?? (D.current?.isConnected ? D.current : null))?.focus({ preventScroll: !0 }), D.current = null;
		}
	}, [
		v.open,
		v.trigger,
		d
	]), N(() => {
		if (!v.open || !v.dismissible) return;
		let e = (e) => {
			e.defaultPrevented || e.key !== "Escape" || (e.preventDefault(), v.setOpen(!1));
		};
		return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e);
	}, [v]), !b) return null;
	let M = (e) => {
		let t = C.current;
		if (!e.defaultPrevented && t && e.key === "Tab") {
			let n = Nt(t);
			if (n.length === 0) {
				e.preventDefault(), t.focus({ preventScroll: !0 });
				return;
			}
			let r = n[0], i = n[n.length - 1];
			e.shiftKey ? document.activeElement !== r && t.contains(document.activeElement) || (e.preventDefault(), i.focus({ preventScroll: !0 })) : document.activeElement !== i && t.contains(document.activeElement) || (e.preventDefault(), r.focus({ preventScroll: !0 }));
		}
	};
	return /* @__PURE__ */ V("div", {
		"data-lg-dialog-overlay": "",
		"data-placement": s,
		"data-contained": u ? "" : void 0,
		style: { pointerEvents: v.open ? void 0 : "none" },
		children: [/* @__PURE__ */ B("div", {
			ref: T,
			"data-lg-dialog-backdrop": "",
			"data-dim": l ? "" : void 0,
			"data-lg-ignore": "",
			"aria-hidden": "true",
			onClick: (e) => {
				v.open && v.dismissible && e.target === e.currentTarget && v.setOpen(!1);
			}
		}), /* @__PURE__ */ B("div", {
			...g,
			ref: j,
			id: v.popupId,
			role: v.role,
			"aria-modal": "true",
			"aria-labelledby": g["aria-label"] ? void 0 : g["aria-labelledby"] ?? (v.hasTitle ? v.titleId : void 0),
			"aria-describedby": g["aria-describedby"] ?? (v.hasDescription ? v.descriptionId : void 0),
			inert: !v.open,
			tabIndex: -1,
			"data-lg-dialog-popup": "",
			style: {
				width: c,
				borderRadius: a,
				"--lg-dialog-radius": `${a}px`,
				...f
			},
			onKeyDown: Q(M, m),
			children: /* @__PURE__ */ B(ne, {
				value: A,
				children: /* @__PURE__ */ B("div", {
					ref: w,
					"data-lg-dialog-content": "",
					"data-lg-ignore": "",
					children: p
				})
			})
		})]
	});
}
function Ut({ id: e, children: t, ...n }) {
	let r = Rt("GlassDialogTitle"), i = r.registerTitle;
	return q(() => i(), [i]), /* @__PURE__ */ B("h2", {
		...n,
		id: e ?? r.titleId,
		"data-lg-dialog-title": "",
		children: t
	});
}
function Wt({ id: e, ...t }) {
	let n = Rt("GlassDialogDescription"), r = n.registerDescription;
	return q(() => r(), [r]), /* @__PURE__ */ B("p", {
		...t,
		id: e ?? n.descriptionId,
		"data-lg-dialog-description": ""
	});
}
function Gt({ direction: e = "horizontal", ...t }) {
	return /* @__PURE__ */ B("div", {
		...t,
		"data-lg-dialog-actions": "",
		"data-direction": e
	});
}
function Kt({ variant: e = "secondary", closeOnClick: t = !0, tint: n, type: r = "button", onClick: i, style: a, ...o }) {
	let s = Rt("GlassDialogAction");
	return /* @__PURE__ */ B(ze, {
		...o,
		type: r,
		"data-lg-dialog-action": e,
		style: n ? {
			"--lg-dialog-action-bg": n,
			...a
		} : a,
		onClick: (e) => {
			i?.(e), t && !e.defaultPrevented && s.setOpen(!1);
		}
	});
}
function qt({ variant: e = "secondary", closeOnClick: t = !0, ...n }) {
	return /* @__PURE__ */ B(Kt, {
		...n,
		variant: e,
		closeOnClick: t
	});
}
// src/react/fixed-frame.ts
var Jt = (e) => !!e && e !== "none";
function Yt(e) {
	return Jt(e.transform) || Jt(e.translate) || Jt(e.rotate) || Jt(e.scale) || Jt(e.perspective) || Jt(e.filter) || Jt(e.getPropertyValue("backdrop-filter")) || /transform|translate|rotate|scale|perspective|filter/.test(e.willChange ?? "") || /paint|layout|strict|content/.test(e.contain ?? "");
}
function Xt(e) {
	for (let t = e.parentElement; t && t !== document.documentElement; t = t.parentElement) if (Yt(getComputedStyle(t))) return t;
	return null;
}
function Zt(e) {
	if (!e) {
		let { clientWidth: e, clientHeight: t } = document.documentElement;
		return {
			x: 0,
			y: 0,
			scale: 1,
			width: e || window.innerWidth,
			height: t || window.innerHeight
		};
	}
	let t = e.getBoundingClientRect(), n = t.width / (e.offsetWidth || 1) || 1;
	return {
		x: t.left + e.clientLeft * n,
		y: t.top + e.clientTop * n,
		scale: n,
		width: e.clientWidth,
		height: e.clientHeight
	};
}
function Qt(e, t) {
	return {
		x: (t.left - e.x) / e.scale,
		y: (t.top - e.y) / e.scale,
		width: t.width / e.scale,
		height: t.height / e.scale
	};
}
// src/react/submenu-motion.ts
var $t = .4, en = .03125, tn = (e) => Math.min(1, Math.max(0, e)), nn = (e) => {
	let t = tn(e);
	return t * t * (3 - 2 * t);
};
function rn(e, { panel: t, side: n }, r, i) {
	let { width: a, height: o } = t;
	if (r) {
		let t = Math.min(64, o), n = (1 - e) * 6;
		return {
			box: {
				x: n,
				y: 0,
				width: a - 2 * n,
				height: t + (o - t) * e
			},
			corner: i,
			alpha: tn(e * 2.5),
			rows: tn(e * 4)
		};
	}
	let s = $t + .6 * e, c = {
		y: 0,
		width: a * s,
		height: o * s
	};
	return {
		box: {
			x: n === "left" ? a - c.width : 0,
			...c
		},
		corner: i * s,
		alpha: tn(e * 2.2),
		rows: nn((e - .55) / .4)
	};
}
function an(e, t, n) {
	e && (e.style.scale = String(1 - en * n)), t && (t.style.opacity = String(1 - .5 * n));
}
function on({ state: t, opening: r, dismissing: i, stacked: a, geometry: s, scene: c, surface: l, mask: u, parent: d, labels: f, row: p, radius: m, onClosed: h }) {
	d?.setAttribute("data-lg-receding", "");
	let g = p?.style.opacity ?? "", _ = !1, v = () => {
		_ || (_ = !0, f && (f.style.opacity = ""), p && (p.style.opacity = g), d && (d.style.scale = "", d.removeAttribute("data-lg-receding"), c.invalidate(d)));
	}, y = ct(), b = (e) => {
		let t = s.current;
		if (!t) return;
		l.setShapes([nt(e.box, e.corner, 0, e.alpha)], "stack");
		let n = e;
		if (r && (n = y.push(c, l, e), y.visible || (n = e)), !n) return;
		let { x: i, y: a, width: o, height: d } = n.box, { panel: f } = t;
		u.style.opacity = String(n.rows), p && (p.style.opacity = String(tn(1 - 2 * n.rows))), u.style.clipPath = `inset(${a}px ${f.width - i - o}px ${f.height - a - d}px ${i}px round ${n.corner}px)`;
	}, x = (e) => s.current && rn(e, s.current, a, m), S = () => {
		v(), r ? (l.setShapes([], "stack"), u.style.clipPath = u.style.opacity = "") : h();
	}, C = performance.now(), w;
	if (i) {
		let n = C, r = tn(t.value), i = x(r);
		w = (a) => {
			let c = tn((a - n) / 84), l = e([
				.22,
				.62,
				.34,
				1
			], c), u = 1 - .16 * l;
			if (i && s.current) {
				let { width: e, height: t } = s.current.panel, { box: n } = i;
				b({
					box: {
						x: e * .5 + (n.x - e * .5) * u,
						y: t * .3 + (n.y - t * .3) * u - 10 * l,
						width: n.width * u,
						height: n.height * u
					},
					corner: i.corner * u,
					alpha: i.alpha * (1 - l),
					rows: i.rows * (1 - l)
				});
			}
			return d && (d.style.scale = String(1 - r * en * (1 - c))), f && (f.style.opacity = String((1 - r * .5) * (1 - c))), c < 1 || (o(t, 0), S(), !1);
		}, w(n);
	} else {
		let e = () => {
			an(d, f, t.value);
			let e = x(t.value);
			e && b(e);
		};
		w = (r) => {
			let i = n(t, Math.max(0, (r - C) / 1e3));
			return C = Math.max(C, r), e(), i || S(), i;
		}, e();
	}
	let T = ke(c, w);
	return () => {
		T(), v();
	};
}
// src/react/menu.tsx
var sn = {
	dampingRatio: .75,
	response: .35
}, cn = {
	dampingRatio: .8,
	response: .49
}, ln = O(null), un = O(null), dn = (e) => {
	let t = M(ln);
	if (!t) throw Error(`${e} must be inside a GlassMenu or a GlassContextMenu.`);
	return t;
};
function fn({ open: e, defaultOpen: t = !1, onOpenChange: n, children: r }) {
	let [i, a] = _e(e, t, n), o = L(null), [s, c] = R(null), [l, u] = R(null), d = L(null), f = P(), p = j((e, t, n) => {
		e ? (d.current = t === "trigger" ? null : t ?? "panel", c(n ? {
			x: n.x,
			y: n.y
		} : null)) : t === "trigger" && o.current?.focus({ preventScroll: !0 }), a(e);
	}, [a]), m = I(() => ({
		open: i,
		setOpen: p,
		closeAll: () => p(!1, "trigger"),
		sub: !1,
		rootId: f,
		instant: !1,
		triggerId: `${f}-trigger`,
		popupId: `${f}-popup`,
		trigger: o,
		point: s,
		focusOnOpen: d,
		faceHost: l,
		setFaceHost: u
	}), [
		i,
		p,
		f,
		s,
		l
	]);
	return /* @__PURE__ */ B(ln, {
		value: m,
		children: r
	});
}
var pn = fn;
function mn({ ref: e, onClick: t, onKeyDown: n, render: r, ...i }) {
	let a = dn("GlassMenuTrigger"), o = he(a.trigger, e, bn(r)), s = {
		id: a.triggerId,
		"aria-haspopup": "menu",
		"aria-expanded": a.open,
		"aria-controls": a.open ? a.popupId : void 0,
		"data-lg-menu-open": a.open ? "" : void 0,
		onClick: Q((e) => {
			e.defaultPrevented || a.setOpen(!a.open, e.detail === 0 ? "first" : "panel");
		}, t),
		onKeyDown: Q((e) => {
			(e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), a.setOpen(!0, e.key === "ArrowDown" ? "first" : "last"));
		}, n)
	};
	if (r && A(r)) {
		let { children: e, ...t } = i;
		return D(xn(r), {
			...Ve(yn(r), {
				...t,
				...s
			}),
			ref: o
		}, e ?? yn(r).children);
	}
	let c = /* @__PURE__ */ B("span", {
		"data-lg-menu-face": "",
		children: i.children
	});
	return /* @__PURE__ */ V(Re, {
		...i,
		...s,
		ref: o,
		specular: !1,
		"data-lg-face-proxied": a.faceHost ? "" : void 0,
		children: [c, a.faceHost && H(c, a.faceHost)]
	});
}
var hn = 725, gn = 400, _n = 150;
function vn({ render: e, disabled: t = !1, ignore: n, ref: r, children: i, onContextMenu: a, onKeyDown: o, onPointerDown: s, onPointerMove: c, onPointerUp: l, onPointerCancel: u, ...d }) {
	let f = dn("GlassContextMenuTrigger"), p = he(f.trigger, r, bn(e)), m = L(null), h = () => {
		m.current && window.clearTimeout(m.current.timer), m.current = null;
	};
	N(() => () => {
		m.current && window.clearTimeout(m.current.timer);
	}, []);
	let g = (e, t, n) => f.setOpen(!0, n, {
		x: e,
		y: t
	}), _ = (e) => {
		let r = e.target instanceof Element ? e.target : null;
		return !t && !e.defaultPrevented && !!r && e.currentTarget.contains(r) && !(n && r.closest(n)?.closest("[data-lg-context-trigger]") === e.currentTarget);
	}, v = {
		id: f.triggerId,
		tabIndex: d.tabIndex ?? (t ? void 0 : 0),
		"aria-haspopup": t ? void 0 : "menu",
		"aria-controls": f.open ? f.popupId : void 0,
		"data-lg-context-trigger": "",
		"data-lg-menu-open": f.open ? "" : void 0,
		onContextMenu: Q((e) => {
			_(e) && (e.preventDefault(), h(), g(e.clientX, e.clientY, "panel"));
		}, a),
		onKeyDown: Q((e) => {
			if (!t && (e.key === "ContextMenu" || e.key === "F10" && e.shiftKey)) {
				e.preventDefault();
				let t = e.target.getBoundingClientRect();
				g(t.left + Math.min(16, t.width / 2), t.top + Math.min(16, t.height / 2), "first");
			}
		}, o),
		onPointerDown: Q((e) => {
			if (e.pointerType !== "touch" || !_(e)) return;
			h();
			let { clientX: t, clientY: n } = e;
			m.current = {
				x: t,
				y: n,
				id: e.pointerId,
				start: performance.now(),
				timer: window.setTimeout(() => {
					m.current = null, g(t, n, "panel");
				}, hn)
			};
		}, s),
		onPointerMove: Q((e) => {
			let t = m.current;
			if (!t || e.pointerId !== t.id) return;
			let n = performance.now() - t.start >= _n ? 20 : 10;
			Math.max(Math.abs(e.clientX - t.x), Math.abs(e.clientY - t.y)) > n && h();
		}, c),
		onPointerUp: Q((e) => {
			let t = m.current;
			t && t.id === e.pointerId && (h(), performance.now() - t.start >= gn && g(t.x, t.y, "panel"));
		}, l),
		onPointerCancel: Q(h, u)
	};
	return e && A(e) ? D(xn(e), {
		...Ve(yn(e), {
			...d,
			...v
		}),
		ref: p
	}, i ?? yn(e).children) : /* @__PURE__ */ B("div", {
		...d,
		...v,
		ref: p,
		children: i
	});
}
var yn = (e) => e.props, bn = (e) => e && A(e) ? yn(e).ref : void 0, xn = (e) => e, Sn = "[data-lg-menu-item]:not([aria-disabled=true])", Cn = 150, wn = 600, Tn = 8;
function En(e, t, n) {
	let r = n.left >= e.x - 4 ? n.left : n.right <= e.x + 4 ? n.right : null;
	if (r === null || (r > e.x ? t.x - e.x : e.x - t.x) <= 0) return !1;
	let i = {
		x: r,
		y: n.top - 8
	}, a = {
		x: r,
		y: n.bottom + 8
	}, o = (e, t, n) => (t.x - e.x) * (n.y - e.y) - (t.y - e.y) * (n.x - e.x), s = o(e, i, t), c = o(i, a, t), l = o(a, e, t);
	return !((s < 0 || c < 0 || l < 0) && (s > 0 || c > 0 || l > 0));
}
function Dn(e, t) {
	let n = 0, r = e;
	for (; r instanceof HTMLElement && r !== t;) n += r.offsetTop, r = r.offsetParent, r instanceof HTMLElement && (n += r.clientTop);
	if (r !== t) return null;
	for (let r = e.parentElement; r && r !== t; r = r.parentElement) n -= r.scrollTop;
	return n;
}
var On = 6;
function kn(e, t, n, r, i, a, o, s = Zt(null)) {
	let { width: c, height: l } = s, u = Tn, d = n === "top" || n === "bottom", f = d ? e.y : e.x, p = d ? e.height : e.width, m = d ? l : c, h = d ? t.height : t.width, g = o === "over" ? f + i : f + p + i, _ = o === "over" ? f + p - i : f - i, v = m - u - g, y = _ - u, b = n === "bottom" || n === "right", x = b;
	b && h > v && y > v && (x = !1), !b && h > y && v > y && (x = !0);
	let S = Math.max(0, Math.min(h, m - 16)), C = x ? g : _ - S;
	C = Math.min(Math.max(C, u), m - u - S);
	let w = d ? e.x : e.y, T = d ? e.width : e.height, E = d ? c : l, D = d ? t.width : Math.min(t.height, E - 16), O = r === "start" ? w + a : r === "end" ? w + T - D - a : w + (T - D) / 2;
	O = Math.min(Math.max(O, u), E - u - D);
	let k = d ? x ? "bottom" : "top" : x ? "right" : "left";
	return d ? {
		left: O,
		top: C,
		side: k,
		maxHeight: S
	} : {
		left: C,
		top: O,
		side: k,
		maxHeight: D
	};
}
function An(e) {
	return /* @__PURE__ */ B(Mn, { ...e });
}
var jn = O(null);
function Mn(e) {
	let t = dn("GlassMenuPopup"), n = M(U), r = M(jn), { container: i, ...a } = e, o = i ?? (t.sub ? r : null) ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return o ? H(/* @__PURE__ */ B(W, {
		value: null,
		children: /* @__PURE__ */ B(jn, {
			value: o,
			children: /* @__PURE__ */ B(Nn, { ...a })
		})
	}), o) : null;
}
function Nn({ side: t = "bottom", align: r = "start", offset: i = 0, alignOffset: c = 0, material: l, tint: u, appearance: d, radius: f = 32, maxHeight: p = 532, width: m, style: h, children: _, onKeyDown: v, onPointerMove: y, onPointerLeave: b, ref: x, role: S = "menu", alignItem: C = !1, keepTrigger: T = !1, ...E }) {
	let D = dn("GlassMenuPopup"), O = se(), k = L(null), [A, P] = R(D.open), [F, ee] = R(null), H = L(D.open);
	q(() => {
		H.current = D.open;
	}, [D.open]);
	let U = L(null), W = L(null), G = L(void 0), K = L({
		text: "",
		at: 0
	});
	N(() => () => clearTimeout(G.current), []);
	let [re, ie] = R({
		open: null,
		swapped: !1,
		stacked: !1
	}), ae = re.open, J = j((e, t = !1) => ie((n) => n.open === e ? n : {
		open: e,
		swapped: n.open !== null && e !== null,
		stacked: t
	}), []), Y = I(() => ({
		openSub: D.open ? ae : null,
		swapped: re.swapped,
		closing: !D.open,
		setOpenSub: J
	}), [
		ae,
		re.swapped,
		J,
		D.open
	]), ce = (e) => [...e.querySelectorAll(Sn)].filter((t) => t.closest("[data-lg-menu-popup]") === e), le = L(w());
	D.open && !A && P(!0);
	let X = L(null), de = L(null), fe = L(null), [pe, me] = R({
		up: !1,
		down: !1
	}), ge = j(() => {
		let e = X.current;
		if (!e) return;
		let t = e.scrollTop > 2, n = e.scrollTop + e.clientHeight < e.scrollHeight - 2;
		me((e) => e.up === t && e.down === n ? e : {
			up: t,
			down: n
		});
	}, []), _e = D.setFaceHost, ve = j((e) => {
		fe.current = e, _e(e);
	}, [_e]), ye = L(null), be = L(null), xe = L(null), Se = L(!1), { ref: Ce, surface: Z } = ue({
		body: !0,
		floating: !0,
		liftable: !D.sub,
		shadowLift: 1,
		material: l,
		tint: u,
		appearance: d,
		specular: !1,
		radius: f,
		smoothing: void 0,
		labelsInGlass: !1,
		bleed: void 0,
		overhang: void 0,
		lensHeight: void 0
	}), we = he(k, Ce, x), Te = L(void 0), Ee = j(() => {
		let e = k.current, n = X.current;
		if (!e || !n) return;
		let a = D.trigger.current, o = D.sub ? null : D.point;
		Te.current === void 0 && (Te.current = Xt(e));
		let s = Zt(Te.current), l = null;
		if (o ? l = Qt(s, {
			left: o.x,
			top: o.y,
			width: 0,
			height: 0
		}) : a && (l = Qt(s, a.getBoundingClientRect())), !l) return;
		let u = D.stacked ? a?.closest("[data-lg-menu-popup]") : null;
		if (u && a) {
			let t = a.closest("[data-lg-menu-content]"), n = t && a.offsetParent === t ? u.offsetTop + a.offsetTop - t.scrollTop : l.y;
			l = {
				...l,
				x: u.offsetLeft,
				width: u.offsetWidth,
				y: n - 10
			}, e.style.width = `${l.width}px`;
		} else if (D.sub && a) {
			let e = a.closest("[data-lg-menu-popup]");
			if (e) {
				let t = Qt(s, e.getBoundingClientRect()), n = Dn(a, e);
				l = {
					x: t.x,
					width: t.width,
					y: n === null ? l.y : t.y + n,
					height: a.offsetHeight
				};
			}
		}
		e.style.setProperty("--lg-anchor-width", `${l.width}px`);
		let d = {
			width: e.offsetWidth,
			height: Math.min(p, n.scrollHeight)
		}, f = getComputedStyle(e).direction === "rtl" && (t === "bottom" || t === "top") && r !== "center" ? r === "start" ? "end" : "start" : r, m = kn(l, d, u ? "bottom" : t, o || u ? "start" : f, o || u ? 0 : i, u ? 0 : D.sub ? c - On : c, D.sub && !u || T ? "beside" : "over", s);
		D.sub && (e.style.transformOrigin = u ? "50% 0%" : m.side === "left" ? "100% 0%" : "0% 0%");
		let h = Math.round(m.left), g = m.top;
		if (u) g = Math.min(Math.max(Tn, l.y), s.height - Tn - m.maxHeight);
		else if (C && !D.sub && !o && !T) {
			let e = n.querySelector("[role=\"option\"][aria-selected=\"true\"]") ?? n.querySelector("[role=\"option\"]:not([aria-disabled=\"true\"])");
			if (e) {
				!Se.current && n.scrollHeight > m.maxHeight && (Se.current = !0, n.scrollTop = Math.max(0, Math.min(n.scrollHeight - m.maxHeight, e.offsetTop + e.offsetHeight / 2 - m.maxHeight / 2)));
				let t = e.offsetTop + e.offsetHeight / 2 - n.scrollTop, r = l.y + l.height / 2 - t;
				g = Math.min(Math.max(Tn, r), s.height - Tn - m.maxHeight);
			}
		}
		let _ = Math.round(g);
		e.style.left = `${h}px`, e.style.top = `${_}px`, e.style.maxHeight = `${Math.floor(m.maxHeight)}px`, e.dataset.side = m.side;
		let v = {
			x: 0,
			y: 0,
			width: d.width,
			height: Math.floor(m.maxHeight)
		}, y = {
			...l,
			x: l.x - h,
			y: l.y - _
		};
		if (T) {
			let e = Math.min(v.width, Math.max(0, y.x + y.width / 2)), t = Math.min(v.height, Math.max(0, y.y + y.height / 2));
			y = m.side === "bottom" ? {
				x: e,
				y: 0,
				width: 0,
				height: 0
			} : m.side === "top" ? {
				x: e,
				y: v.height,
				width: 0,
				height: 0
			} : m.side === "right" ? {
				x: 0,
				y: t,
				width: 0,
				height: 0
			} : {
				x: v.width,
				y: t,
				width: 0,
				height: 0
			};
		}
		ye.current = {
			panel: v,
			button: y,
			side: m.side
		}, !D.sub && !o && !T && a && it(fe.current, ye.current.button, a), ge();
	}, [
		D.sub,
		D.stacked,
		D.trigger,
		D.point,
		t,
		r,
		i,
		c,
		p,
		C,
		T,
		ge
	]), De = M(te);
	q(() => {
		let e = k.current;
		if (A && De && e && !D.point) return De.add(e), () => {
			De.delete(e);
		};
	}, [
		A,
		De,
		D.point
	]), q(() => {
		if (!A) return;
		Te.current = void 0, Ee();
		let e = 0, t = (t) => {
			e || t?.target === X.current || t && a(t) || (e = requestAnimationFrame(() => {
				e = 0, Ee();
			}));
		};
		window.addEventListener("resize", t), window.addEventListener("scroll", t, {
			capture: !0,
			passive: !0
		});
		let n = typeof ResizeObserver < "u" ? new ResizeObserver(() => t()) : null;
		return n && (X.current && n.observe(X.current), D.trigger.current && n.observe(D.trigger.current)), () => {
			cancelAnimationFrame(e), window.removeEventListener("resize", t), window.removeEventListener("scroll", t, { capture: !0 }), n?.disconnect();
		};
	}, [
		A,
		Ee,
		D.trigger
	]);
	let Oe = L(u);
	q(() => {
		Oe.current = u;
	}, [u]), q(() => {
		if (D.sub || !A) return;
		let e = k.current, t = de.current, n = X.current, r = D.trigger.current;
		if (!e || !r || !t || !n) return;
		let i = D.open, a = D.point;
		return i && a !== xe.current && (be.current = null, ee(null), J(null)), xe.current = a, ft({
			state: be.current ??= g(),
			opening: i,
			geometry: ye,
			trigger: r,
			mask: t,
			inner: n,
			proxy: fe,
			scene: O,
			surface: Z,
			radius: f,
			replace: !a && !T,
			popupTint: Oe,
			onClosed() {
				be.current = null, P(!1);
			}
		});
	}, [
		D.open,
		D.sub,
		D.trigger,
		D.point,
		A,
		O,
		f,
		Z,
		Ee,
		S,
		J,
		T
	]), q(() => {
		if (D.sub) return;
		let e = D.trigger.current;
		return () => {
			e && rt(e);
		};
	}, [
		D.sub,
		D.trigger,
		A
	]), q(() => {
		let e = D.trigger.current;
		if (A && D.stacked && e && O?.controllers) return e.setAttribute("data-lg-stack-source", ""), () => e.removeAttribute("data-lg-stack-source");
	}, [
		D.stacked,
		D.trigger,
		A,
		O
	]), q(() => {
		if (!D.sub || !A || D.open && O?.controllers && !O.error && !Z) return;
		let t = k.current;
		if (!t) return;
		let r = +!!D.open, i = D.stacked ? {
			dampingRatio: .86,
			response: D.open ? .4 : .25
		} : D.open ? sn : cn, a = le.current, c = D.stacked && D.trigger.current?.closest("[data-lg-menu-popup]") || null, l = c?.querySelector(":scope > [data-lg-menu-clip]") ?? null, u = () => {
			c && (c.style.scale = ""), l && (l.style.opacity = "");
		};
		if (O?.controllers && !O.error && Z && de.current) {
			let e = !!D.dismissing && !D.open;
			if (!oe() && (e || !D.instant)) return e || s(a, r, i), on({
				state: a,
				opening: D.open,
				dismissing: e,
				stacked: !!D.stacked,
				geometry: ye,
				scene: O,
				surface: Z,
				mask: de.current,
				parent: c,
				labels: l,
				row: D.stacked ? D.trigger.current : null,
				radius: f,
				onClosed: () => P(!1)
			});
		}
		let d = performance.now();
		if (D.dismissing && c && l && !oe() && !O?.error) {
			let n = d, r = Math.max(0, Math.min(1, a.value)), i = t.style.transformOrigin;
			t.style.transformOrigin = "50% 30%";
			let s = (n) => {
				let i = e([
					.22,
					.62,
					.34,
					1
				], n);
				t.style.opacity = String(Math.min(1, r * 4) * (1 - i)), t.style.transform = `translateY(${-10 * i}px) scale(${1 - .16 * i})`, l.style.opacity = String((1 - r * .5) * (1 - n)), c.style.scale = String(1 - r * .03125 * (1 - n));
			};
			s(0);
			let f = ke(O, (e) => {
				let t = Math.max(0, Math.min(1, (e - n) / 84));
				return s(t), t < 1 || (o(a, 0), P(!1), !1);
			});
			return () => {
				f(), t.style.transform = "", t.style.transformOrigin = i, u();
			};
		}
		let p = () => {
			let e = a.value, n = ye.current;
			if (D.stacked && n && de.current) {
				an(c, l, e);
				let { box: r, alpha: i } = rn(e, n, !0, f);
				Z?.setShapes([nt(r, f, 0, i)], "stack"), de.current.style.clipPath = e >= 1 ? "" : `inset(0 ${r.x}px ${n.panel.height - r.height}px round ${f}px)`, t.style.opacity = String(Math.min(1, Math.max(0, e * 4)));
				return;
			}
			let r = $t + (1 - $t) * e;
			t.style.scale = Math.abs(r - 1) < .001 ? "" : String(r), t.style.opacity = e >= 1 ? "" : String(Math.max(0, Math.min(1, e * 2.2))), de.current && (de.current.style.opacity = String(Math.min(1, Math.max(0, (e - .45) / .45))));
		};
		if (oe() || D.instant || O?.error) {
			o(a, r), p(), u(), D.open && (Z?.setShapes([], "stack"), de.current && (de.current.style.clipPath = "")), D.open || P(!1);
			return;
		}
		s(a, r, i);
		let m = (e) => {
			let t = n(a, Math.max(0, (e - d) / 1e3));
			return d = Math.max(d, e), p(), t ? !0 : (u(), D.open && D.stacked && Z?.setShapes([], "stack"), D.open || P(!1), !1);
		};
		p();
		let h = ke(O, m, !0);
		return () => {
			h(), u();
		};
	}, [
		D.open,
		D.instant,
		D.dismissing,
		D.sub,
		D.stacked,
		D.trigger,
		A,
		O,
		Z,
		f
	]);
	let $ = D.open && re.stacked, Ae = j((e) => {
		if (!e) return;
		k.current?.removeAttribute("data-lg-pointer"), e.focus({ preventScroll: !0 });
		let t = X.current;
		if (t) {
			let n = e.offsetTop - On, r = e.offsetTop + e.offsetHeight + On;
			n < t.scrollTop ? t.scrollTop = n : r > t.scrollTop + t.clientHeight && (t.scrollTop = r - t.clientHeight);
		}
		ee(e);
	}, []);
	if (N(() => {
		if (!D.open) return;
		let e = k.current;
		if (!e) return;
		let t = () => ce(e), n = D.focusOnOpen.current;
		if (D.focusOnOpen.current = null, n === "first" || n === "last" || n === "selected") {
			let r = t().filter((e) => !e.hasAttribute("data-lg-menu-back")), i = n === "selected" && r.find((e) => e.getAttribute("aria-selected") === "true") || r.at(n === "last" ? -1 : 0);
			i ? Ae(i) : e.focus({ preventScroll: !0 });
		} else n !== "none" && e.focus({ preventScroll: !0 });
	}, [
		D.open,
		D.focusOnOpen,
		Ae
	]), N(() => {
		if (!D.open || D.sub && !D.stacked) return;
		let e = k.current;
		if (!e) return;
		let t = (t) => {
			let n = t.target;
			if (!(n instanceof Element) || e.contains(n)) return;
			let r = n.closest("[data-lg-menu-popup]");
			r?.dataset.lgMenuTree === D.rootId ? D.stacked && r.contains(D.trigger.current) && D.setOpen(!1, "trigger") : D.sub || D.point === null && D.trigger.current?.contains(n) || D.setOpen(!1);
		}, n = () => {
			!D.sub && !document.hasFocus() && D.setOpen(!1);
		};
		return document.addEventListener("pointerdown", t, !0), window.addEventListener("blur", n), () => {
			document.removeEventListener("pointerdown", t, !0), window.removeEventListener("blur", n);
		};
	}, [D]), N(() => {
		D.open || (Se.current = !1, clearTimeout(G.current), G.current = void 0, U.current = null, W.current = null, K.current = {
			text: "",
			at: 0
		}, ee(null), J(null));
	}, [D.open, J]), !A) return null;
	let je = (e) => {
		let t = k.current;
		if (e.defaultPrevented || !t || e.target.closest?.("[data-lg-menu-popup]") !== t) return;
		let n = ce(t), r = n.findIndex((e) => e === document.activeElement), i = null, a = getComputedStyle(t).direction === "rtl", o = n[r]?.closest("[data-lg-menu-actions]");
		if (o && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
			e.preventDefault();
			let t = n.filter((e) => o.contains(e)), i = e.key === "ArrowRight" === a ? -1 : 1;
			Ae(t[(t.indexOf(n[r]) + i + t.length) % t.length]);
		} else {
			switch (e.key) {
				case "ArrowDown":
					i = r < 0 ? 0 : r + 1;
					break;
				case "ArrowUp":
					i = r < 0 ? n.length - 1 : r - 1;
					break;
				case "Home":
					i = 0;
					break;
				case "End":
					i = n.length - 1;
					break;
				case "Escape":
					e.preventDefault(), e.stopPropagation(), D.setOpen(!1, "trigger");
					return;
				case "ArrowLeft":
				case "ArrowRight":
					if (!D.sub || e.key === "ArrowRight" !== a) return;
					e.preventDefault(), D.setOpen(!1, "trigger");
					return;
				case "Tab":
					D.closeAll();
					return;
				default: {
					if (e.key.length !== 1 || e.metaKey || e.ctrlKey || e.altKey) return;
					let t = performance.now(), i = K.current, a = e.key.toLocaleLowerCase();
					if (i.text = t - i.at > wn || i.text === a ? a : i.text + a, i.at = t, i.text === " ") return;
					let o = (e) => (e.dataset.lgLabel ?? e.textContent ?? "").trim().toLowerCase(), s = r, c = [...n.slice(s + +(i.text.length === 1)), ...n].find((e) => o(e).startsWith(i.text));
					c && (e.preventDefault(), Ae(c));
					return;
				}
			}
			e.preventDefault(), Ae(n[(i + n.length) % n.length]);
		}
	};
	return /* @__PURE__ */ B("div", {
		...E,
		ref: we,
		id: D.popupId,
		role: S,
		"aria-labelledby": E["aria-label"] ? void 0 : E["aria-labelledby"] ?? D.triggerId,
		inert: !D.open,
		"data-lg-menu-tree": D.rootId,
		"data-lg-menu-subpanel": D.sub ? "" : void 0,
		"data-lg-menu-covered": $ ? "" : void 0,
		"data-lg-menu-stacked": D.stacked ? "" : void 0,
		tabIndex: -1,
		"data-lg-menu-popup": "",
		"data-side": t,
		style: {
			position: "fixed",
			left: 0,
			top: 0,
			zIndex: 50,
			pointerEvents: D.open ? void 0 : "none",
			transformOrigin: D.sub ? void 0 : r === "end" ? "100% 0%" : r === "center" ? "50% 0%" : "0% 0%",
			width: m,
			borderRadius: f,
			"--lg-menu-radius": `${f}px`,
			...h
		},
		onKeyDown: Q(je, v),
		onPointerMove: Q((e) => {
			if (!D.open || $ || e.pointerType === "touch") return;
			let t = {
				x: e.clientX,
				y: e.clientY
			}, n = W.current;
			W.current = t;
			let r = e.target instanceof Element ? e.target : null;
			if (r && r.closest("[data-lg-menu-popup]") !== k.current) {
				clearTimeout(G.current), G.current = void 0, U.current = null;
				return;
			}
			let i = r?.closest(Sn) ?? null;
			if (!i && !ae && ee(null), !i || i === F) {
				i === F && (clearTimeout(G.current), G.current = void 0, U.current = null);
				return;
			}
			if (U.current === i) return;
			let a = () => {
				if (G.current = void 0, U.current = null, !H.current) return;
				k.current?.setAttribute("data-lg-pointer", ""), ee(i), i.focus({ preventScroll: !0 });
				let e = i.hasAttribute("data-lg-menu-stack") ? null : i.dataset.lgSubmenu ?? null;
				e !== ae && J(e);
			};
			clearTimeout(G.current), G.current = void 0, U.current = null;
			let o = k.current?.getRootNode(), s = ae !== null && i.dataset.lgSubmenu !== ae && (o instanceof Document || o instanceof ShadowRoot) ? o.getElementById(`${ae}-popup`) : null;
			s && n && En(n, t, s.getBoundingClientRect()) ? (U.current = i, G.current = window.setTimeout(a, Cn)) : a();
		}, y),
		onPointerLeave: Q(() => {
			clearTimeout(G.current), G.current = void 0, U.current = null, ae === null && D.open && k.current?.matches(":focus-within") !== !1 && (ee(null), k.current?.focus({ preventScroll: !0 }));
		}, b),
		children: /* @__PURE__ */ B(ne, {
			value: Z,
			children: /* @__PURE__ */ V(un, {
				value: Y,
				children: [!D.sub && !D.point && !T && !(!O || O.error) && /* @__PURE__ */ B("div", {
					ref: ve,
					"data-lg-menu-face-proxy": "",
					"data-lg-ignore": "",
					"aria-hidden": "true"
				}), /* @__PURE__ */ V("div", {
					ref: de,
					inert: $,
					"data-lg-menu-clip": "",
					"data-lg-ignore": "",
					children: [
						pe.up && /* @__PURE__ */ B("div", {
							"data-lg-scroll-cue": "up",
							"aria-hidden": "true",
							onClick: () => X.current?.scrollBy({
								top: -140,
								behavior: "smooth"
							}),
							children: /* @__PURE__ */ B("svg", {
								viewBox: "0 0 16 16",
								children: /* @__PURE__ */ B("path", { d: "M4.5 9.75 8 6.25l3.5 3.5" })
							})
						}),
						/* @__PURE__ */ V("div", {
							ref: X,
							"data-lg-menu-content": "",
							"data-scroll-top": pe.up ? "" : void 0,
							"data-scroll-bottom": pe.down ? "" : void 0,
							onScroll: ge,
							children: [
								/* @__PURE__ */ B(Pn, { target: $ || !D.open ? null : F }),
								D.stacked && /* @__PURE__ */ V(z, { children: [/* @__PURE__ */ V("div", {
									"data-lg-menu-back": "",
									"data-lg-menu-item": "",
									role: "menuitem",
									tabIndex: -1,
									onClick: () => D.setOpen(!1, "trigger"),
									onKeyDown: (e) => {
										(e.key === "Enter" || e.key === " ") && (e.preventDefault(), D.setOpen(!1, "trigger"));
									},
									children: [D.back, /* @__PURE__ */ B("svg", {
										"data-lg-menu-chevron": "",
										viewBox: "0 0 24 24",
										"aria-hidden": "true",
										children: /* @__PURE__ */ B("path", { d: "M5 9L12 16L19 9" })
									})]
								}), /* @__PURE__ */ B(Rn, {})] }),
								_
							]
						}),
						pe.down && /* @__PURE__ */ B("div", {
							"data-lg-scroll-cue": "down",
							"aria-hidden": "true",
							onClick: () => X.current?.scrollBy({
								top: 140,
								behavior: "smooth"
							}),
							children: /* @__PURE__ */ B("svg", {
								viewBox: "0 0 16 16",
								children: /* @__PURE__ */ B("path", { d: "M4.5 6.25 8 9.75l3.5-3.5" })
							})
						})
					]
				})]
			})
		})
	});
}
function Pn({ target: e }) {
	return q(() => {
		if (e) return e.setAttribute("data-lg-menu-active", ""), e.dataset.lgTint && e.style.setProperty("--lg-row-tint", e.dataset.lgTint), () => {
			e.removeAttribute("data-lg-menu-active"), e.style.removeProperty("--lg-row-tint");
		};
	}, [e]), null;
}
function Fn({ onSelect: e, closeOnSelect: t = !0, disabled: n = !1, icon: r, subtitle: i, destructive: a, detail: o, role: s = "menuitem", checked: c, current: l, tint: u, label: d, render: f, children: p, onClick: m, onKeyDown: h, ref: g, ..._ }) {
	let v = dn("GlassMenuItem"), y = Be(n, "row"), b = L(null), x = he(b, g, bn(f)), S = () => {
		if (n) return;
		let r = new Event("select", { cancelable: !0 });
		e?.(r), t && !r.defaultPrevented && v.closeAll();
	}, C = {
		role: s,
		tabIndex: -1,
		"aria-checked": s === "menuitem" ? void 0 : c ?? !1,
		"aria-disabled": n || void 0,
		"aria-current": l ? "page" : void 0,
		"data-lg-menu-item": "",
		onPointerDown: (e) => {
			_.onPointerDown?.(e), y(e);
		},
		"data-lg-menu-destructive": a ? "" : void 0,
		"data-lg-menu-current": l ? "" : void 0,
		"data-lg-tint": u ?? void 0,
		"data-lg-label": d ?? (typeof p == "string" ? p : void 0),
		onClick: Q((e) => {
			n ? e.preventDefault() : e.defaultPrevented || S();
		}, n ? void 0 : m),
		onKeyDown: Q((e) => {
			e.defaultPrevented || e.key !== "Enter" && e.key !== " " || (e.preventDefault(), b.current?.click());
		}, n ? void 0 : h)
	}, w = /* @__PURE__ */ V(z, { children: [
		r !== void 0 && /* @__PURE__ */ B("span", {
			"data-lg-menu-icon": "",
			"aria-hidden": "true",
			children: r
		}),
		/* @__PURE__ */ V("span", {
			"data-lg-menu-label": "",
			children: [p, i != null && /* @__PURE__ */ B("span", {
				"data-lg-menu-subtitle": "",
				children: i
			})]
		}),
		o !== void 0 && /* @__PURE__ */ B("span", {
			"data-lg-menu-detail": "",
			children: o
		}),
		s !== "menuitem" && /* @__PURE__ */ B("svg", {
			"data-lg-menu-check": "",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: c && /* @__PURE__ */ B("path", { d: "M5 14L8.5 17.5L19 6.5" })
		})
	] });
	if (f && A(f)) {
		let e = Ve(yn(f), {
			..._,
			...C
		});
		return n && (e.onClick = C.onClick, e.onKeyDown = C.onKeyDown), D(xn(f), {
			...e,
			ref: x
		}, w);
	}
	return /* @__PURE__ */ B("div", {
		..._,
		...C,
		ref: x,
		children: w
	});
}
function In(e) {
	return /* @__PURE__ */ B("div", {
		role: "group",
		"data-lg-menu-actions": "",
		...e
	});
}
function Ln(e) {
	return /* @__PURE__ */ B("div", {
		role: "presentation",
		"data-lg-menu-heading": "",
		...e
	});
}
function Rn(e) {
	return /* @__PURE__ */ B("div", {
		role: "separator",
		"data-lg-menu-separator": "",
		...e
	});
}
function zn({ onOpenChange: e, presentation: t = "stack", children: n, ...r }) {
	let i = dn("GlassMenuSubmenu"), a = M(un), o = P(), s = L(e);
	q(() => {
		s.current = e;
	}, [e]);
	let c = L(null), l = L(null), u = a?.openSub === o, d = t === "stack", f = E.toArray(n).find((e) => A(e) && e.type === Bn)?.props, p = L(!1);
	q(() => {
		!u && p.current && (p.current = !1, c.current?.focus({ preventScroll: !0 }));
	}, [u]);
	let m = L(u);
	N(() => {
		m.current !== u && (m.current = u, s.current?.(u));
	}, [u]);
	let h = j((e, t) => {
		e && (l.current = t === "trigger" ? null : t ?? "none"), p.current = !e && t === "trigger", a?.setOpenSub(e ? o : null, e && d);
	}, [
		a,
		o,
		d
	]), g = I(() => ({
		open: u,
		setOpen: h,
		closeAll: i.closeAll,
		sub: !0,
		rootId: i.rootId,
		stacked: d,
		dismissing: a?.closing,
		back: /* @__PURE__ */ V(z, { children: [f?.icon && /* @__PURE__ */ B("span", {
			"data-lg-menu-icon": "",
			"aria-hidden": "true",
			children: f.icon
		}), /* @__PURE__ */ B("span", {
			"data-lg-menu-label": "",
			children: f?.children ?? "Back"
		})] }),
		instant: (a?.swapped ?? !1) || (a?.closing ?? !1),
		triggerId: `${o}-trigger`,
		popupId: `${o}-popup`,
		trigger: c,
		point: null,
		focusOnOpen: l,
		faceHost: null,
		setFaceHost: () => {}
	}), [
		u,
		h,
		i.rootId,
		i.closeAll,
		a?.swapped,
		a?.closing,
		o,
		f,
		d
	]);
	return /* @__PURE__ */ B("div", {
		"data-lg-menu-submenu": "",
		...r,
		children: /* @__PURE__ */ B(ln, {
			value: g,
			children: n
		})
	});
}
function Bn({ icon: e, subtitle: t, destructive: n, detail: r, disabled: i = !1, tint: a, label: o, current: s, children: c, ref: l, onClick: u, onKeyDown: d, ...f }) {
	let p = dn("GlassMenuSubmenuTrigger"), m = Be(i, "row"), h = he(p.trigger, l), g = p.popupId.slice(0, -6);
	return /* @__PURE__ */ V("div", {
		role: "menuitem",
		tabIndex: -1,
		"aria-haspopup": "menu",
		"aria-expanded": p.open,
		"aria-controls": p.open ? p.popupId : void 0,
		"aria-disabled": i || void 0,
		id: p.triggerId,
		"data-lg-menu-item": "",
		"data-lg-menu-subtrigger": "",
		"data-lg-menu-destructive": n ? "" : void 0,
		"data-lg-menu-stack": p.stacked ? "" : void 0,
		"data-lg-submenu": g,
		"data-lg-menu-open": p.open ? "" : void 0,
		"data-lg-menu-current": s ? "" : void 0,
		"data-lg-tint": a ?? void 0,
		"data-lg-label": o,
		...f,
		ref: h,
		onPointerDown: (e) => {
			f.onPointerDown?.(e), m(e);
		},
		onClick: Q((e) => {
			!i && !e.defaultPrevented && p.setOpen(!p.open, p.stacked ? "panel" : "none");
		}, i ? void 0 : u),
		onKeyDown: Q((e) => {
			if (i || e.defaultPrevented) return;
			let t = getComputedStyle(e.currentTarget).direction === "rtl" ? "ArrowLeft" : "ArrowRight";
			(e.key === t || e.key === "Enter" || e.key === " ") && (e.preventDefault(), p.setOpen(!0, "first"));
		}, i ? void 0 : d),
		children: [
			e !== void 0 && /* @__PURE__ */ B("span", {
				"data-lg-menu-icon": "",
				"aria-hidden": "true",
				children: e
			}),
			/* @__PURE__ */ V("span", {
				"data-lg-menu-label": "",
				children: [c, t != null && /* @__PURE__ */ B("span", {
					"data-lg-menu-subtitle": "",
					children: t
				})]
			}),
			r !== void 0 && /* @__PURE__ */ B("span", {
				"data-lg-menu-detail": "",
				children: r
			}),
			/* @__PURE__ */ B("svg", {
				"data-lg-menu-chevron": "",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: /* @__PURE__ */ B("path", { d: "M9 6L15 12L9 18" })
			})
		]
	});
}
function Vn({ side: e = "right", offset: t = -8, ...n }) {
	return /* @__PURE__ */ B(An, {
		side: e,
		align: "start",
		offset: t,
		...n
	});
}
// src/react/panel-transition.ts
var Hn = .16, Un = (e) => Math.min(1, Math.max(0, e)), Wn = (e, t) => Math.max(.01, t + (1 - t) * e), Gn = (e, t, n) => ({
	x: t.x + (e.x - t.x) * n,
	y: t.y + (e.y - t.y) * n,
	width: e.width * n,
	height: e.height * n
});
function Kn(e, { panel: t, button: n }, r, i) {
	let a = Wn(e, Hn), o = {
		x: n.x + n.width / 2,
		y: n.y + n.height / 2
	}, s = Math.min(r, t.width / 2, t.height / 2), c = i ? mt(t, r, n) : null;
	return ht(t, [
		s,
		s,
		s,
		s
	], c).map((t) => ({
		...t,
		rect: Gn(t.rect, o, a),
		radii: t.radii.map((e) => e * a),
		merge: t.merge * a,
		alpha: Un(e * 2)
	}));
}
var qn = (e) => {
	let t = Un((e - .55) / .4);
	return t * t * (3 - 2 * t);
};
function Jn({ enabled: e, open: t, panel: n, mask: r, inner: i, trigger: a, geometry: o, surface: s, held: c, radius: l, arrow: u, replace: d, onClosed: f }) {
	let p = se(), m = e && !d && !!p?.controllers && !p.error, h = L(null), g = L(null);
	q(() => {
		let t = a.current;
		if (t && e && d) return t.setAttribute("data-lg-popover-source", ""), () => {
			t.removeAttribute("data-lg-hidden"), t.removeAttribute("data-lg-popover-source"), t.style.removeProperty("--_lg-source-opacity"), p?.requestFrame();
		};
	}, [
		e,
		d,
		a,
		p
	]);
	let _ = j(() => {
		g.current = null;
		let e = o.current, t = c.current;
		c.current = null, t && s?.element.isConnected && s.setShapes(e && u ? Kn(1, e, l, !0) : [], "callout"), h.current?.(), h.current = null, r.current && (r.current.style.clipPath = r.current.style.opacity = "");
	}, [
		s,
		o,
		c,
		r,
		l,
		u
	]), v = L(_);
	q(() => {
		v.current = _;
	}), q(() => {
		if (m) return () => v.current();
	}, [m]);
	let y = (e) => {
		let n = o.current, i = r.current;
		if (!n || !i) return;
		if (t && e === 1) {
			_();
			return;
		}
		let a = e;
		if (p && s) {
			if (h.current ??= ut(p, s.element), c.current = Kn(e, n, l, u), s.setShapes(c.current, "callout"), t) {
				let t = g.current ??= ct();
				a = t.push(p, s, e), t.visible || (a = e);
			} else g.current = null;
		}
		if (a === void 0) return;
		let d = Wn(a, Hn), f = Kn(a, n, l, !1)[0].rect, { width: m, height: v } = n.panel;
		i.style.opacity = String(qn(a)), i.style.clipPath = t && a >= .998 ? "" : `inset(${f.y}px ${m - f.x - f.width}px ${v - f.y - f.height}px ${f.x}px round ${l * d}px)`;
	};
	Xe(t, !1, (e) => {
		let t = n.current;
		if (!t) return;
		if (m) {
			y(e);
			return;
		}
		let r = o.current, s = `scale(${Wn(e, Hn)})`;
		if (d && r) {
			let { button: t, panel: n } = r, i = Wn(e, t.width / (n.width || 1)), a = Wn(e, t.height / (n.height || 1));
			s = `translate(${t.x * (1 - e)}px,${t.y * (1 - e)}px) scale(${i},${a})`;
		}
		let c = Un(e * (d ? 5 : 2));
		i.current && $(p, i.current, { opacity: String(Un((e - .3) * 2)) }), $(p, t, {
			transform: e === 1 ? "" : s,
			opacity: String(c)
		});
		let l = a.current;
		d && l && (l.toggleAttribute("data-lg-hidden", c === 1), l.style.setProperty("--_lg-source-opacity", String(1 - c)));
	}, {
		enabled: e,
		movesLayout: !m,
		openResponse: d ? .36 : .38,
		openDamping: d ? .74 : .82,
		onRest: () => {
			t || f();
		}
	});
}
// src/react/popover.tsx
var Yn = zt, Xn = Bt, Zn = qt, Qn = Ut;
function $n({ container: e, ...t }) {
	let n = M(U), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? H(/* @__PURE__ */ B(W, {
		value: null,
		children: /* @__PURE__ */ B(er, { ...t })
	}), r) : null;
}
function er({ side: e = "auto", align: t = "center", offset: r, arrow: i = !0, replaceTrigger: c = !1, radius: l = 24, material: u, tint: d, appearance: f, adaptive: p, width: m = 300, maxHeight: _ = Infinity, autoFocus: v = !0, ref: y, style: b, children: x, onPointerDownCapture: S, onFocusCapture: T, onKeyDown: E, ...D }) {
	let O = Rt("GlassPopoverPopup"), k = M(U)?.scene ?? null, { open: A, trigger: j, dismissible: P, setOpen: F } = O, [ee, I] = R(A), [z, H] = R(null), W = L(null), G = L(null), K = L(null), re = c && !!k && !k.error, ie = L(null), ae = L(null), J = L(null), Y = L(null), se = he(Y, O.setFaceHost), { merged: ce, surface: le } = _t({
		pointAt: i && !c ? z : null,
		radius: l,
		material: u,
		tint: d,
		appearance: f,
		adaptive: p,
		ref: he(W, y),
		held: J
	}), [X] = R(() => /* @__PURE__ */ new Set()), [ue] = R(() => ({
		x: w(),
		y: w()
	})), de = L(/* @__PURE__ */ new WeakSet()), fe = L(!1);
	return A && !ee && I(!0), q(() => {
		if (!ee) return;
		let l = j.current, u = W.current, d = K.current, f = d?.firstElementChild;
		if (!l || !u || !d || !(f instanceof HTMLElement)) return;
		H(l), re && (l.setAttribute("data-lg-hidden", ""), l.setAttribute("data-lg-popover-source", ""));
		let { x: p, y: m } = ue, g = p.value, v = m.value, y = /* @__PURE__ */ new Map(), b = (e, t) => e || t ? `${e}px ${t}px` : "", x = (e, t, n, r, i) => {
			let a = t - r, o = n - i;
			e.style.left !== a + "px" && (e.style.left = a + "px"), e.style.top !== o + "px" && (e.style.top = o + "px"), k?.controllers && (r || i || y.has(e)) && (k.glide(e, { translate: b(r, i) }, r || i ? C(`${p.target}:${m.target}`, () => h([p, m], () => [p.value - p.target, m.value - m.target])).plan(({ value: e }) => ({ translate: b(...e) })) : void 0), r || i ? y.set(e, {
				x: r,
				y: i
			}) : y.delete(e));
		}, S = () => {
			let e = p.value - g, t = m.value - v, n = k?.controllers && p.active ? p.value - p.target : 0, r = k?.controllers && m.active ? m.value - m.target : 0;
			if (e || t || u.style.left === "" || y.has(u)) {
				g = p.value, v = m.value, x(u, p.value, m.value, n, r);
				for (let i of X) {
					let a = y.get(i);
					x(i, parseFloat(i.style.left) + (a?.x ?? 0) + e, parseFloat(i.style.top) + (a?.y ?? 0) + t, n, r);
				}
			}
		}, w = Xt(u), T = !0, E, D = (n = !1) => {
			let a = l.getBoundingClientRect();
			if (n && E && a.left === E.left && a.top === E.top && a.width === E.width && a.height === E.height) return;
			if (E = a, a.bottom < 0 || a.right < 0 || a.top > window.innerHeight || a.left > window.innerWidth) {
				u.style.visibility = "hidden";
				return;
			}
			u.style.visibility = "";
			let h = Zt(w), g = Qt(h, a), v = h.height - g.y - g.height, y = e === "auto" ? g.y > v ? "top" : "bottom" : e, b = getComputedStyle(u).direction === "rtl" && (y === "top" || y === "bottom") && t !== "center" ? t === "start" ? "end" : "start" : t, x = r ?? (c ? 0 : i ? 12 : 6), C = Math.min(_, f.offsetHeight), D = {
				width: u.offsetWidth,
				height: C
			}, O = c ? "over" : "beside", k = kn(g, D, y, b, x, 0, O, h);
			if (!c && (k.side === "left" || k.side === "right") && (k.side === "left" ? g.x : h.width - g.x - g.width) - x - 8 < D.width && (k = kn(g, D, "bottom", b, x, 0, O, h)), !c && (k.side === "top" || k.side === "bottom")) {
				let e = (k.side === "top" ? g.y : v) - x - 8;
				e < C && (k = kn(g, {
					...D,
					height: Math.max(0, e)
				}, k.side, b, x, 0, O, h));
			}
			let A = Math.round(k.left), j = Math.round(k.top), M = g.x + g.width / 2 - A, N = g.y + g.height / 2 - j;
			ie.current = {
				panel: {
					x: 0,
					y: 0,
					width: D.width,
					height: k.maxHeight
				},
				button: {
					x: g.x - A,
					y: g.y - j,
					width: g.width,
					height: g.height
				},
				side: k.side
			}, u.style.transformOrigin = c && !re ? "0px 0px" : `${M}px ${N}px`;
			let P = T && u.style.left !== "" && !oe();
			for (let [e, t] of [[p, A], [m, j]]) P ? e.target !== t && s(e, t, {
				dampingRatio: .9,
				response: .34
			}) : !T && e.active ? (e.value += t - e.target, e.target = t) : o(e, t);
			T = !1, S(), u.dataset.side !== k.side && (u.dataset.side = k.side), d.style.maxHeight = k.maxHeight + "px";
		};
		D();
		let O = performance.now(), A = p.active || m.active ? ut(k, u) : void 0, M = p.active || m.active ? ke(k, (e) => {
			let t = Math.max(0, e - O) / 1e3;
			return O = Math.max(O, e), n(p, t), n(m, t), S(), p.active || m.active ? !0 : (A?.(), !1);
		}, !0) : void 0, N = k?.animate(() => (k.layoutChanged && D(!0), !1), { movesLayout: !1 }), P = () => D(), F = typeof ResizeObserver > "u" ? null : new ResizeObserver(P);
		F?.observe(l), F?.observe(u), F?.observe(f);
		let I = (e) => {
			a(e) || e.target instanceof Node && u.contains(e.target) || D();
		};
		return window.addEventListener("scroll", I, !0), window.addEventListener("resize", P), () => {
			M?.(), A?.(), N?.();
			for (let [e, t] of y) e.style.left = parseFloat(e.style.left) + t.x + "px", e.style.top = parseFloat(e.style.top) + t.y + "px", k?.glide(e, { translate: "" });
			F?.disconnect(), window.removeEventListener("scroll", I, !0), window.removeEventListener("resize", P), re && (rt(l), l.removeAttribute("data-lg-popover-source"), l.style.removeProperty("--_lg-source-opacity"));
		};
	}, [
		k,
		ee,
		j,
		t,
		e,
		r,
		i,
		c,
		re,
		_,
		m,
		ue,
		X
	]), q(() => {
		let e = W.current, t = G.current, n = K.current, r = j.current;
		if (!ee || !e || !t || !n || !r) return;
		if (!re) {
			ae.current && (le?.setShapes([], "morph"), ae.current = null, $(k, t, null), $(k, n, null), t.style.clipPath = "", t.style.opacity = "", n.style.transform = "", n.style.transformOrigin = "", n.style.filter = "");
			return;
		}
		let i = A && fe.current && !ae.current;
		return $(k, e, null), $(k, n, null), n.style.opacity = "", e.style.transform = "", e.style.opacity = "", ft({
			state: ae.current ??= g(),
			opening: A,
			geometry: ie,
			trigger: r,
			mask: t,
			inner: n,
			proxy: Y,
			scene: k,
			surface: le,
			radius: l,
			replace: !0,
			immediate: i,
			onClosed() {
				ae.current = null, I(!1);
			}
		});
	}, [
		A,
		ee,
		j,
		re,
		k,
		le,
		l
	]), Jn({
		enabled: ee && !re,
		open: A,
		panel: W,
		mask: G,
		inner: K,
		trigger: j,
		geometry: ie,
		surface: le,
		held: J,
		radius: l,
		arrow: i,
		replace: c,
		onClosed: () => I(!1)
	}), q(() => {
		let e = W.current;
		A && !fe.current && v && e && (Nt(e)[0] ?? e).focus({ preventScroll: !0 }), !A && fe.current && (e?.contains(document.activeElement) || document.activeElement === document.body) && j.current?.focus({ preventScroll: !0 }), fe.current = A;
	}, [
		A,
		v,
		j
	]), N(() => {
		if (!A || !P) return;
		let e = (e) => {
			!(e.target instanceof Node) || de.current.has(e) || j.current?.contains(e.target) || W.current?.contains(e.target) || F(!1);
		}, t = (e) => {
			e.key !== "Escape" || e.defaultPrevented || (e.preventDefault(), F(!1));
		};
		return document.addEventListener("pointerdown", e), document.addEventListener("focusin", e), document.addEventListener("keydown", t), () => {
			document.removeEventListener("pointerdown", e), document.removeEventListener("focusin", e), document.removeEventListener("keydown", t);
		};
	}, [
		A,
		P,
		F,
		j
	]), ee ? /* @__PURE__ */ B("div", {
		...D,
		ref: ce,
		role: O.role,
		id: O.popupId,
		"aria-labelledby": D["aria-labelledby"] ?? (!D["aria-label"] && O.hasTitle ? O.titleId : void 0),
		tabIndex: -1,
		inert: !A,
		"data-lg-popover": "",
		style: {
			position: "fixed",
			zIndex: 46,
			width: m,
			borderRadius: l,
			...b
		},
		onKeyDown: (e) => {
			E?.(e), A && P && e.key === "Escape" && !e.defaultPrevented && (e.preventDefault(), e.stopPropagation(), F(!1));
		},
		onPointerDownCapture: (e) => {
			de.current.add(e.nativeEvent), S?.(e);
		},
		onFocusCapture: (e) => {
			de.current.add(e.nativeEvent), T?.(e);
		},
		children: /* @__PURE__ */ V(ne, {
			value: le,
			children: [re && /* @__PURE__ */ B("div", {
				ref: se,
				"data-lg-menu-face-proxy": "",
				"data-lg-ignore": "",
				"aria-hidden": "true"
			}), /* @__PURE__ */ B(te, {
				value: X,
				children: /* @__PURE__ */ B("div", {
					"data-lg-popover-clip": "",
					ref: G,
					children: /* @__PURE__ */ B("div", {
						"data-lg-popover-scroll": "",
						ref: K,
						children: /* @__PURE__ */ B("div", {
							"data-lg-popover-content": "",
							children: x
						})
					})
				})
			})]
		})
	}) : null;
}
// src/react/action-sheet.tsx
var tr = zt, nr = Bt, rr = Ut, ir = Wt;
function ar({ radius: e = 30, width: t = 380, ...n }) {
	return /* @__PURE__ */ B(Vt, {
		...n,
		"data-lg-action-sheet": "",
		placement: "bottom",
		radius: e,
		width: t
	});
}
function or({ variant: e = "secondary", ...t }) {
	return /* @__PURE__ */ B(Kt, {
		...t,
		"data-lg-sheet-action": e,
		variant: e === "cancel" ? "secondary" : e
	});
}
// src/react/search-ring.ts
function sr(e, t) {
	let n = Math.min(e, t) / 2;
	if (n <= 0) return "";
	let r = Math.min(.8125, e / (2 * n) - 1), i = r * Math.PI / 4, a = n * (1 + r), o = n * (1 - Math.sin(i)), s = n * (1 - Math.cos(i)), c = n * (1 - Math.tan(i / 2)), l = (a + 2 * c) / 3, u = `A${n} ${n} 0 0 1`;
	return [
		`M${a} 0 H${e - a}`,
		`C${e - l} 0 ${e - c} 0 ${e - o} ${s}`,
		`${u} ${e} ${n} V${t - n} ${u} ${e - o} ${t - s}`,
		`C${e - c} ${t} ${e - l} ${t} ${e - a} ${t}`,
		`H${a} C${l} ${t} ${c} ${t} ${o} ${t - s}`,
		`${u} 0 ${t - n} V${n} ${u} ${o} ${s}`,
		`C${c} 0 ${l} 0 ${a} 0 Z`
	].join(" ");
}
function cr(e, t, n) {
	let r = sr(t, n);
	if (e.firstElementChild?.getAttribute("d") !== r) {
		e.style.clipPath = `path(evenodd, "M-12 -12 H${t + 12} V${n + 12} H-12 Z ${r}")`;
		for (let t of e.children) t.setAttribute("d", r);
	}
}
// src/react/fields.tsx
function lr({ path: e }) {
	return /* @__PURE__ */ B("svg", {
		width: "20",
		height: "20",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ B("path", { d: e })
	});
}
var ur = "M6 6l12 12M6 18 18 6";
function dr({ open: e, ring: t }) {
	let r = se(), i = le(), a = L(null), c = L(w(Number(e))), l = ye(i, "search", (t, i, l) => {
		let u = Number(e), d = c.current;
		r?.reducedMotion ? o(d, u) : d.target !== u && s(d, u, {
			dampingRatio: .82,
			response: .32
		});
		let f = n(d, i), p = l.size.width || l.element.offsetWidth, m = l.size.height || l.element.offsetHeight;
		if (!m || !p) return {
			shapes: [],
			moving: !1
		};
		let h = m / 2, g = m + (p - m) * Math.max(0, d.value);
		return a.current && cr(a.current, g, m), e && !f ? {
			shapes: [],
			moving: !1
		} : {
			moving: f,
			shapes: [{
				role: "body",
				rect: {
					x: 0,
					y: 0,
					width: g,
					height: m
				},
				radii: [
					h,
					h,
					h,
					h
				],
				lift: 0,
				magnify: 1,
				alpha: 1,
				merge: 0,
				tint: null,
				light: 0
			}]
		};
	}, "still");
	return q(() => {
		(c.current.target !== Number(e) || t && !a.current?.style.clipPath) && l();
	}, [
		l,
		e,
		t
	]), t ? /* @__PURE__ */ V("svg", {
		ref: a,
		"data-lg-search-ring": "",
		"aria-hidden": "true",
		width: "0",
		height: "0",
		fill: "none",
		children: [
			/* @__PURE__ */ B("path", {
				strokeWidth: "8",
				opacity: ".32"
			}),
			/* @__PURE__ */ B("path", { strokeWidth: "4.4" }),
			/* @__PURE__ */ B("path", { strokeWidth: "3" })
		]
	}) : null;
}
function fr({ label: e, placeholder: t, value: n, defaultValue: r = "", onValueChange: i, disabled: a, ref: o, onSend: s, sendLabel: c = "Send", expandable: l = !1, focusRing: u = !1, ...d }) {
	let [f, p] = _e(n, r, i), m = L(null), h = he(m, o), g = L(null), [_, v] = R(!1), y = !l || _ || !!f, b = () => {
		p(""), v(!1), g.current?.focus();
	}, x = /* @__PURE__ */ B(lr, { path: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6" }), S = () => {
		p(""), m.current?.focus();
	}, C = () => {
		!a && s && f.trim() && (s(f.trim()), S());
	};
	return /* @__PURE__ */ V(He, {
		...d,
		radius: "capsule",
		"data-lg-expand": l ? String(y) : void 0,
		"data-lg-field": s ? "composer" : "search",
		children: [
			!s && (l || u) && /* @__PURE__ */ B(dr, {
				open: y,
				ring: u
			}),
			l ? /* @__PURE__ */ B(ze, {
				type: "button",
				ref: g,
				disabled: a,
				"aria-label": y ? "Close search" : e,
				"aria-expanded": y,
				onClick: () => {
					y ? b() : (v(!0), m.current?.focus());
				},
				children: x
			}) : !s && x,
			/* @__PURE__ */ B("input", {
				tabIndex: y ? void 0 : -1,
				"aria-hidden": !y || void 0,
				ref: h,
				type: s ? "text" : "search",
				enterKeyHint: s ? "send" : "search",
				"aria-label": e,
				placeholder: t ?? e,
				disabled: a,
				value: f,
				onChange: (e) => p(e.currentTarget.value),
				onKeyDown: (e) => {
					e.nativeEvent.isComposing || (s && e.key === "Enter" && (e.preventDefault(), C()), !s && (f || l) && e.key === "Escape" && (e.preventDefault(), f ? S() : b()));
				}
			}),
			s ? /* @__PURE__ */ B(ze, {
				type: "button",
				"data-lg-send": "",
				"aria-label": c,
				disabled: a || !f.trim(),
				onClick: C,
				children: /* @__PURE__ */ B(lr, { path: "M12 20V4m-7 7 7-7 7 7" })
			}) : f && /* @__PURE__ */ B(ze, {
				type: "button",
				"aria-label": "Clear search",
				disabled: a,
				onClick: S,
				children: /* @__PURE__ */ B(lr, { path: ur })
			})
		]
	});
}
function pr(e) {
	return /* @__PURE__ */ B(fr, {
		label: "Search",
		...e
	});
}
function mr(e) {
	return /* @__PURE__ */ B(fr, {
		label: "Message",
		...e
	});
}
function hr({ children: e, action: t, onDismiss: n, ...r }) {
	return /* @__PURE__ */ V(He, {
		...r,
		"data-lg-notice": "",
		radius: 22,
		children: [
			/* @__PURE__ */ B("output", { children: e }),
			t && /* @__PURE__ */ B(ze, {
				type: "button",
				onClick: t.onClick,
				children: t.label
			}),
			n && /* @__PURE__ */ B(ze, {
				type: "button",
				"aria-label": "Dismiss",
				onClick: n,
				children: /* @__PURE__ */ B(lr, { path: ur })
			})
		]
	});
}
// src/react/highlight.tsx
function gr({ target: e, radius: t, concentric: n = !0, tint: r = null }) {
	let i = ce(), a = le(), o = I(() => i?.createHighlightMachine({ reducedMotion: oe }), [i]), s = I(() => r && i && a ? i.resolveColor(r, a.element) : null, [
		r,
		i,
		a
	]), c = Array.isArray(t) ? t.join(",") : t, l = I(() => {
		if (t !== void 0) return t;
		if (!e || !i) return "capsule";
		let n = i.computedRadii(getComputedStyle(e), e.offsetWidth, e.offsetHeight);
		return n.some((e) => e > 0) ? n : "capsule";
	}, [
		c,
		e,
		i
	]), u = ye(a, `highlight${P()}`, (t, r, a) => {
		if (!o || !i) return {
			shapes: [],
			moving: !1
		};
		o.target(e && e.isConnected ? Ee(e, a.element) : null, e);
		let c = o.advance(r);
		return {
			shapes: i.highlightShapes(c, l, s, n ? a : null),
			moving: c.moving
		};
	}, "layout");
	return N(() => {
		u();
	}, [
		u,
		e,
		l,
		n,
		s
	]), null;
}
// src/react/segmented.tsx
var _r = O(null), vr = "[data-lg-segment]", yr = (e, t, n) => t >= e.x && t < e.x + e.width && n >= e.y && n < e.y + e.height;
function br({ value: e, defaultValue: t = null, onValueChange: n, kind: r = "tabs", disabled: i = !1, specular: a, material: o, tint: s, radius: c = "capsule", segmentRadius: l, labelsInGlass: u = !0, bleed: d, floating: f = !1, appearance: p, name: m, ref: h, children: g, onPointerDown: _, onPointerMove: v, onPointerLeave: y, onPointerUp: b, onPointerCancel: x, onLostPointerCapture: S, onKeyDown: C, fold: w, ...E }) {
	let D = se(), O = "data-lg-tabbar" in E, k = ce(), [A, M] = _e(e, t, (e) => {
		e !== null && n?.(e);
	}), [N, P] = R(0), [F, ee] = R(0), H = f && (o ?? D?.material) === "regular", { ref: U, surface: te, element: W } = ue({
		specular: a,
		radius: c,
		material: o,
		tint: s,
		labelsInGlass: u,
		bleed: d,
		lensHeight: N,
		overhang: F,
		body: !0,
		floating: f && !H,
		shadowLift: +!!H,
		appearance: p,
		steady: !!w
	}), G = he(U, h), K = L(void 0), ie = L(f), J = L(null), Y = L(null), le = L([]), X = L(null), de = L(null), fe = ae(), pe = L(A);
	q(() => {
		pe.current = A;
	}, [A]);
	let me = ye(te, "lens", (e, t) => {
		let n = J.current, r = Y.current?.layout;
		if (!n || !r || !k) return {
			shapes: [],
			moving: !1
		};
		let i = n.advance(t, e), a = k.lensShapes(i, {
			bar: c,
			segment: l ?? null,
			restBar: r.bar,
			tabBar: O,
			selectionColor: K.current
		}), o = w?.current?.(a, r.bar, le.current, e, t);
		return o ? {
			shapes: o.shapes,
			moving: o.moving || i.moving
		} : {
			shapes: a,
			moving: i.moving
		};
	}, "still"), ge = j(() => {
		if (!W) return null;
		let e = [...W.querySelectorAll(vr)].filter((e) => e.closest("[data-lg-segmented]") === W), t = {
			layout: {
				bar: {
					x: 0,
					y: 0,
					width: W.offsetWidth,
					height: W.offsetHeight
				},
				segments: e.map((e) => Ee(e, W)),
				disabled: e.map((e) => e.disabled),
				dpr: window.devicePixelRatio || 1
			},
			values: e.map((e) => e.dataset.value ?? "")
		};
		return Y.current = t, t;
	}, [W]), ve = j(() => {
		let e = ge();
		if (!e || !k || !W) return null;
		let t = Math.max(0, e.values.indexOf(pe.current ?? ""));
		K.current = k.resolveColor("var(--_lg-selection, #0091ff)", W) ?? void 0;
		let n = O ? {
			...e.layout,
			segments: e.layout.segments.map((e) => ({
				...e,
				x: e.x - 4,
				width: e.width + 8
			}))
		} : e.layout, r = O && le.current.length === 1 != (n.segments.length === 1);
		le.current = n.segments, !J.current || ie.current !== f ? (ie.current = f, J.current = k.createLensMachine(n, t, {
			reducedMotion: oe,
			profile: f ? "tabBar" : "segmented"
		})) : (J.current.layout(n), r ? J.current.select(t, !1) : pe.current !== null && t !== J.current.selected && J.current.select(t, !w?.current));
		let i = k.lensRoom(n, f ? "tabBar" : "segmented");
		return P(i.lensHeight), ee(i.overhang), me(), J.current;
	}, [
		W,
		ge,
		me,
		k,
		f,
		w,
		O
	]);
	q(() => {
		if (!W) return;
		ve();
		let e = typeof ResizeObserver < "u" ? new ResizeObserver(() => ve()) : null, t = () => {
			if (e) {
				e.disconnect(), e.observe(W);
				for (let t of W.querySelectorAll(vr)) e.observe(t);
			}
		};
		t();
		let n = new MutationObserver(() => {
			t(), ve();
		});
		n.observe(W, {
			childList: !0,
			subtree: !0,
			attributes: !0,
			attributeFilter: ["disabled", "data-value"]
		});
		let r = new MutationObserver(() => {
			k && (K.current = k.resolveColor("var(--_lg-selection, #0091ff)", W) ?? void 0, me());
		});
		return r.observe(W, {
			attributes: !0,
			attributeFilter: [
				"style",
				"class",
				"data-lg-tone"
			]
		}), () => {
			r.disconnect(), e?.disconnect(), n.disconnect();
		};
	}, [
		W,
		ve,
		k,
		me
	]), q(() => {
		let e = J.current, t = Y.current?.values;
		if (!e || !t) return;
		let n = t.indexOf(A ?? "");
		n >= 0 && n !== e.selected && (e.select(n), me());
	}, [A, me]);
	let be = (e) => {
		let t = Y.current?.values[e];
		t !== void 0 && M(t);
	}, xe = (e) => {
		let t = Y.current?.layout;
		return t ? t.segments.findIndex((n) => yr({
			...n,
			y: 0,
			height: t.bar.height
		}, e.x, e.y)) : -1;
	}, Se = (e) => {
		let t = Y.current?.layout;
		if (!t || t.segments.length === 0) return null;
		let n = xe(e);
		if (n < 0) {
			let r = Infinity;
			t.segments.forEach((t, i) => {
				let a = Math.abs(t.x + t.width / 2 - e.x);
				a < r && (r = a, n = i);
			});
		}
		return t.disabled?.[n] ? null : n;
	}, Ce = (e) => {
		if (i) return !1;
		let t = ve();
		if (!t) return !1;
		let n = O ? T(le.current, t.selected, e.x) : Se(e);
		return n === null || n < 0 || Y.current?.layout.disabled?.[n] ? !1 : (t.press(n, e), me(), !0);
	}, Z = (e) => {
		de.current !== e && (de.current = e, J.current?.hover(e), me());
	}, we = (e) => {
		J.current?.move(e), me();
	}, Te = (e) => {
		let t = J.current;
		if (!t) return;
		let n = t.release(e);
		e && (be(n), fe.mark()), me();
	};
	q(() => {
		let e = J.current;
		i && e?.touching && (X.current = null, e.release(!1), me());
	}, [i, me]);
	let $ = Oe(D, W, {
		down: Ce,
		move: we,
		up: Te
	}, !i), ke = j((e) => M(e), [M]), Ae = I(() => ({
		value: A,
		kind: r,
		disabled: i,
		select: ke,
		consumeClick: fe.consume
	}), [
		A,
		r,
		i,
		ke,
		fe
	]);
	q(() => {
		if (!W) return;
		let e = [...W.querySelectorAll(vr)];
		if (e.some((e) => e.tabIndex === 0)) return;
		let t = e.find((e) => !e.disabled);
		t && (t.tabIndex = 0);
	});
	let je = (e) => {
		if (e.defaultPrevented || !W) return;
		let t = [...W.querySelectorAll(vr)].filter((e) => !e.disabled && e.closest("[data-lg-segmented]") === W), n = t.findIndex((e) => e === document.activeElement);
		if (n < 0) return;
		let r = getComputedStyle(W).direction === "rtl", i;
		switch (e.key) {
			case "ArrowRight":
				i = n + (r ? -1 : 1);
				break;
			case "ArrowLeft":
				i = n + (r ? 1 : -1);
				break;
			case "ArrowDown":
				i = n + 1;
				break;
			case "ArrowUp":
				i = n - 1;
				break;
			case "Home":
				i = 0;
				break;
			case "End":
				i = t.length - 1;
				break;
			default: return;
		}
		e.preventDefault();
		let a = t[(i + t.length) % t.length];
		if (!a) return;
		a.focus();
		let o = a.dataset.value;
		o !== void 0 && M(o);
	};
	return /* @__PURE__ */ V(z, { children: [/* @__PURE__ */ B("div", {
		...E,
		ref: G,
		role: r === "radio" ? "radiogroup" : "tablist",
		"aria-orientation": "horizontal",
		"aria-disabled": i || void 0,
		"data-lg-segmented": "",
		"data-lg-native-labels": !u || void 0,
		onKeyDown: Q(je, C),
		onPointerDown: Q((e) => {
			!e.defaultPrevented && e.button === 0 && X.current === null && W && ($ && e.pointerType === "touch" || (Z(null), Ce(De(e, W)) && (X.current = e.pointerId, re(W, e.pointerId))));
		}, _),
		onPointerMove: Q((e) => {
			if (W) {
				if (e.pointerId === X.current) we(De(e, W));
				else if (!f && e.pointerType === "mouse" && X.current === null && !i) {
					let t = xe(De(e, W));
					Z(t < 0 ? null : t);
				}
			}
		}, v),
		onPointerLeave: Q(() => Z(null), y),
		onPointerUp: Q((e) => {
			e.pointerId === X.current && (X.current = null, Te(!0));
		}, b),
		onPointerCancel: Q((e) => {
			e.pointerId === X.current && (X.current = null, Te(!1));
		}, x),
		onLostPointerCapture: Q((e) => {
			e.pointerId === X.current && (X.current = null, Te(!1));
		}, S),
		children: /* @__PURE__ */ B(ne, {
			value: te,
			children: /* @__PURE__ */ B(_r, {
				value: Ae,
				children: g
			})
		})
	}), r === "radio" && m !== void 0 && /* @__PURE__ */ B("input", {
		type: "hidden",
		name: m,
		value: A ?? ""
	})] });
}
function xr({ value: e, disabled: t, onClick: n, children: r, ...i }) {
	let a = M(_r);
	if (!a) throw Error("GlassSegmentedItem must be inside a GlassSegmented.");
	let o = a.value === e, s = t || a.disabled;
	return /* @__PURE__ */ B("button", {
		...i,
		type: "button",
		role: a.kind === "radio" ? "radio" : "tab",
		"aria-selected": a.kind === "tabs" ? o : void 0,
		"aria-checked": a.kind === "radio" ? o : void 0,
		tabIndex: o ? 0 : -1,
		disabled: s,
		"data-lg-segment": "",
		"data-value": e,
		"data-selected": o || void 0,
		onClick: Q((t) => {
			a.consumeClick() || t.defaultPrevented || a.select(e);
		}, n),
		children: r
	});
}
// src/react/thumb-stage.ts
function Sr(e, t) {
	let n = !!e?.controllers, [r, i] = R(null), [a, o] = R(t);
	return q(() => {
		if (!n || !r) return;
		let e = () => {
			let e = r.offsetWidth, t = r.offsetHeight;
			e && t && o((n) => n.width === e && n.height === t ? n : {
				width: e,
				height: t
			});
		};
		if (e(), typeof ResizeObserver > "u") return;
		let t = new ResizeObserver(e);
		return t.observe(r), () => t.disconnect();
	}, [n, r]), {
		fixed: n,
		knob: r,
		setKnob: i,
		size: a,
		setSize: o
	};
}
function Cr(e, t, n) {
	let r = t[0]?.rect, i = r ? r.x + (r.width - e.width) / 2 : 0, a = r ? r.y + (r.height - e.height) / 2 : 0, o = r ? ` scale(${r.width / e.width},${r.height / e.height})` : "";
	return `translate3d(${n + i}px,${a}px,0)${o}`;
}
function wr(e, t, n, r, i, a, o) {
	return e.glide(t, { transform: Cr(n, r, a) }, o), r.map((e) => ({
		...e,
		rect: {
			...e.rect,
			x: e.rect.x + i + a
		}
	}));
}
function Tr(e, t, n) {
	let r = t * Math.min(1, n / .02, (1 - n) / .02);
	return r + n * (e + 2 * (t - r));
}
// src/react/switch.tsx
function Er({ checked: e, defaultChecked: t = !1, onCheckedChange: n, material: r = "clear", tint: i, appearance: a, specular: o, name: s, value: c = "on", disabled: l, ref: d, onClick: f, onPointerDown: p, onPointerMove: m, onPointerUp: h, onPointerCancel: g, onLostPointerCapture: _, onKeyDown: v, onKeyUp: y, onBlur: b, ...x }) {
	let S = se(), w = ce(), [T, E] = _e(e, t, n), [D, O] = R(null), k = he(O, d), { fixed: A, knob: j, setKnob: M, size: N, setSize: P } = Sr(S, {
		width: 37,
		height: 24
	}), F = L(!1), { ref: ee, surface: H, element: U } = ue({
		radius: "capsule",
		material: r,
		tint: null,
		appearance: a,
		specular: o,
		body: !1,
		lensHeight: Math.ceil(N.height * 1.7),
		overhang: Math.ceil(N.width * .62 + (A ? 12 : 0)),
		labelsInGlass: void 0,
		bleed: void 0,
		floating: void 0
	}), te = A ? j : U, ne = L(null), W = L(null), G = I(() => w?.createSwitchMachine(T, { reducedMotion: oe }) ?? null, [w]), K = L(null), ie = ae(), J = L({
		offset: NaN,
		face: NaN,
		on: T,
		well: NaN
	}), Y = ye(H, "thumb", (e, t, n) => {
		if (!G || !w || A && !te) return {
			shapes: [],
			moving: !1
		};
		let r = G.advance(t, e);
		!A && te && r.offset !== J.current.offset && (J.current.offset = r.offset, te.style.translate = `${r.offset}px 0`), ne.current && J.current.well !== r.well && (J.current.well = r.well, ne.current.style.opacity = String(r.well));
		let i = 1 - r.progress, a = A && r.moving ? C(G.revision, () => u(G, (t, n) => G.advance(t, e + n * 1e3))) : void 0;
		if (W.current && (a || i !== J.current.face) && (J.current.face = i, S ? S.glide(W.current, { opacity: String(i) }, a?.plan((e) => ({ opacity: String(1 - e.progress) }))) : W.current.style.opacity = String(i)), D && r.on !== J.current.on && (J.current.on = r.on, D.toggleAttribute("data-lg-on", r.on)), A && S && te) {
			let e = F.current ? n.size.width - N.width : 0, t = w.thumbShapes(N, r);
			return {
				shapes: wr(S, te, N, t, e, r.offset, a?.plan((e) => ({ transform: Cr(N, w.thumbShapes(N, e), e.offset) }))),
				moving: r.moving
			};
		}
		(n.size.width !== N.width || n.size.height !== N.height) && P(n.size);
		let o = w.thumbShapes(n.size, r);
		return Te(W.current, n.size, o), {
			shapes: o,
			moving: r.moving
		};
	}, "still", { movesLayout: !A }), le = () => {
		if (!D || !te) return null;
		let e = getComputedStyle(D), t = getComputedStyle(te), n = Number.parseFloat(e.width) || D.clientWidth, r = Number.parseFloat(t.insetInlineStart) || 0, i = Number.parseFloat(t.width) || te.offsetWidth;
		return {
			width: n,
			thumbSize: {
				width: i,
				height: Number.parseFloat(t.height) || te.offsetHeight || 24
			},
			travel: Math.max(0, n - i - r * 2),
			rtl: e.direction === "rtl"
		};
	}, X = () => {
		let e = le();
		e && te && (F.current = e.rtl, G?.layout(e), A && e.thumbSize.width > 0 && P((t) => t.width === e.thumbSize.width && t.height === e.thumbSize.height ? t : e.thumbSize));
	};
	q(() => {
		if (!D || !te || (X(), typeof ResizeObserver > "u")) return;
		let e = new ResizeObserver(() => {
			X(), Y();
		});
		return e.observe(D), e.observe(te), () => e.disconnect();
	}, [
		D,
		te,
		Y,
		G
	]), q(() => {
		if (!te) return;
		if (G) {
			A && (te.style.translate = "");
			return;
		}
		let e = le(), t = T && e ? e.travel * (e.rtl ? -1 : 1) : 0;
		te.style.translate = t ? `${t}px 0` : "";
	}, [
		G,
		te,
		D,
		T,
		A
	]), q(() => {
		G && (G.setChecked(T), Y());
	}, [
		T,
		G,
		Y
	]);
	let de = (e) => l || !G || G.pressed ? !1 : (X(), G.press(e, performance.now()), Y(), !0), fe = (e) => {
		G?.drag(e), Y();
	}, pe = (t) => {
		if (!G?.pressed) return;
		let n = G.release(t, performance.now());
		n !== null && (ie.mark(), E(n), e !== void 0 && G.setChecked(e)), Y();
	};
	q(() => {
		l && G?.pressed && (K.current = null, G.release(!1, performance.now()), Y());
	}, [
		l,
		G,
		Y
	]);
	let me = Oe(S, D, {
		down: (e) => de(e.x),
		move: (e) => fe(e.x),
		up: pe
	}, !l);
	return /* @__PURE__ */ V(z, { children: [/* @__PURE__ */ V("button", {
		...x,
		ref: k,
		type: "button",
		role: "switch",
		"aria-checked": T,
		disabled: l,
		style: i ? {
			...x.style,
			"--lg-switch-on": i
		} : x.style,
		"data-lg-switch": "",
		"data-lg-on": T || void 0,
		onClick: Q((e) => {
			ie.consume() || e.defaultPrevented || E(!T);
		}, f),
		onPointerDown: Q((e) => {
			!e.defaultPrevented && e.button === 0 && K.current === null && D && (me && e.pointerType === "touch" || de(De(e, D).x) && (K.current = e.pointerId, re(D, e.pointerId)));
		}, p),
		onPointerMove: Q((e) => {
			e.pointerId === K.current && D && fe(De(e, D).x);
		}, m),
		onPointerUp: Q((e) => {
			e.pointerId === K.current && (K.current = null, pe(!0));
		}, h),
		onPointerCancel: Q((e) => {
			e.pointerId === K.current && (K.current = null, pe(!1));
		}, g),
		onLostPointerCapture: Q((e) => {
			e.pointerId === K.current && (K.current = null, pe(!1));
		}, _),
		onKeyDown: Q((e) => {
			e.repeat || e.key !== " " && e.key !== "Enter" || l || !G || (X(), G.press(0, performance.now()), Y());
		}, v),
		onKeyUp: Q((e) => {
			(e.key === " " || e.key === "Enter") && G?.pressed && K.current === null && (G.release(!1, performance.now()), Y());
		}, y),
		onBlur: Q(() => {
			G?.pressed && K.current === null && (G.release(!1, performance.now()), Y());
		}, b),
		children: [
			/* @__PURE__ */ B("span", {
				"data-lg-switch-track": "off",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ B("span", {
				ref: ne,
				"data-lg-switch-track": "on",
				"aria-hidden": "true"
			}),
			A && /* @__PURE__ */ B("span", {
				ref: ee,
				"data-lg-thumb-stage": "",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ B("span", {
				ref: A ? M : ee,
				"data-lg-switch-thumb": "",
				"data-lg-ignore": A ? "" : void 0,
				children: /* @__PURE__ */ B("span", {
					ref: W,
					"data-lg-thumb-face": "",
					"data-lg-ignore": ""
				})
			})
		]
	}), s !== void 0 && T && /* @__PURE__ */ B("input", {
		type: "hidden",
		name: s,
		value: c,
		disabled: l
	})] });
}
// src/react/slider.tsx
function Dr({ value: e, defaultValue: t, onValueChange: n, onValueCommit: r, min: i = 0, max: a = 100, step: o = 1, weight: s, ticks: c = !1, disabled: l = !1, name: p, getValueText: m, material: h = "clear", tint: g, appearance: _, specular: y, ref: b, style: x, "aria-label": S, "aria-labelledby": w, "aria-describedby": T, onPointerDown: E, onPointerMove: D, onPointerUp: O, onPointerCancel: k, onLostPointerCapture: A, ...j }) {
	let M = se(), N = ce(), P = I(() => ({
		min: i,
		max: a,
		step: o
	}), [
		i,
		a,
		o
	]), [F, ee] = _e(e, d(t ?? i, P), n), z = d(F, P), H = v(z, P), [U, te] = R(null), ne = he(te, b), W = L(null), G = L(null), { fixed: K, knob: ie, setKnob: ae, size: J, setSize: Y } = Sr(M, {
		width: 37,
		height: 24
	}), le = L(1), X = L(null), de = L(null), { ref: fe, surface: pe, element: me } = ue({
		radius: "capsule",
		material: h,
		tint: null,
		appearance: _,
		specular: y,
		body: !1,
		lensHeight: Math.ceil(J.height * 1.7),
		overhang: Math.ceil(J.width * .62 + (K ? 14 : 0)),
		labelsInGlass: void 0,
		bleed: void 0,
		floating: void 0
	}), ge = K ? ie : me, ve = I(() => N?.createSliderMachine({ reducedMotion: oe }), [N]), be = L(null), xe = L(null), Se = L(0), Ce = L(z);
	q(() => {
		Ce.current = z;
	}, [Ce, z]);
	let Z = L({
		face: NaN,
		position: null,
		pull: 0
	}), we = L(0), Q = ye(pe, "thumb", (e, t, n) => {
		if (!ve || !N || K && !ge) return {
			shapes: [],
			moving: !1
		};
		let r = we.current || (K ? Math.max(0, n.size.width - J.width) : 0), i = v(Ce.current, P) * r, a = ve.advance(t, e, i, Se.current, J, r), o = r > 0 && (ve.pressed || a.moving) ? Math.max(0, Math.min(1, a.position / r)) : null;
		if (K && M && ge) {
			let t = o ?? H, n = le.current, s = J.width / 2, c = r + J.width, l = Math.abs(a.pull) * N.slider.stretch, d = (e) => {
				let t = Math.abs(e), r = 1 - t / N.slider.pullLimit * N.slider.trackSqueeze;
				return e ? `translate3d(${n * e * N.slider.drift}px,0,0) scale(${1 + t * N.slider.stretch / c},${r})` : "";
			}, f = (e, t) => n * (e * r + t * (N.slider.drift + N.slider.stretch / 2)), p = a.moving && !ve.pressed && r > 0 ? C(`${ve.revision}:${i}:${Se.current}:${r}`, () => u(ve, (t, n) => ve.advance(t, e + n * 1e3, i, Se.current, J, r))) : void 0;
			if (X.current && (p || a.pull !== Z.current.pull) && M.glide(X.current, { transform: d(a.pull) }, p?.plan((e) => ({ transform: d(e.pull) }))), de.current) {
				let e = Tr(r + l, s, t);
				de.current.style.transform = `scaleX(${e / (c + l)})`;
			}
			let m = 1 - a.progress;
			G.current && (p || m !== Z.current.face) && M.glide(G.current, { opacity: String(m) }, p?.plan((e) => ({ opacity: String(1 - e.progress) }))), Z.current = {
				position: o,
				face: m,
				pull: a.pull
			};
			let h = n === 1 ? 0 : r, g = f(t, a.pull), _ = N.thumbShapes(J, a, !1, "slider");
			return {
				shapes: wr(M, ge, J, _, h, g, p?.plan((e) => ({ transform: Cr(J, N.thumbShapes(J, e, !1, "slider"), f(Math.max(0, Math.min(1, e.position / r)), e.pull)) }))),
				moving: a.moving
			};
		}
		if (U && Z.current.position !== o && (Z.current.position = o, o === null ? U.style.removeProperty("--_lg-position") : U.style.setProperty("--_lg-position", String(o))), U && Z.current.pull !== a.pull) {
			Z.current.pull = a.pull, U.style.setProperty("--_lg-pull", `${a.pull}px`);
			let e = Math.abs(a.pull) / N.slider.pullLimit;
			U.style.setProperty("--_lg-thickness", String(1 - e * N.slider.trackSqueeze));
		}
		let s = 1 - a.progress;
		G.current && s !== Z.current.face && (Z.current.face = s, G.current.style.opacity = String(s)), (n.size.height !== J.height || n.size.width !== J.width) && Y(n.size);
		let c = N.thumbShapes(n.size, a, !1, "slider");
		return Te(G.current, n.size, c), {
			shapes: c,
			moving: a.moving
		};
	}, "still", { movesLayout: !K });
	q(() => {
		let e = W.current;
		if (!e || (K && (le.current = getComputedStyle(e).direction === "rtl" ? -1 : 1), we.current = e.offsetWidth, typeof ResizeObserver > "u")) return;
		let t = new ResizeObserver(() => {
			e.offsetWidth !== we.current && (we.current = e.offsetWidth, Q());
		});
		return t.observe(e), () => t.disconnect();
	}, [
		Q,
		K,
		j.dir
	]);
	let $ = (e) => {
		Ce.current = e, ee(e);
	}, ke = (e) => {
		if (l || !U || !W.current || !ge || xe.current) return !1;
		let t = Ee(W.current, U);
		if (t.width <= 0) return !1;
		let n = getComputedStyle(U).direction === "rtl";
		le.current = n ? -1 : 1;
		let r = Ee(G.current ?? ge, U), i = Math.abs(e - r.x - r.width / 2) <= Math.max(24, r.width / 2), a = n ? t.x + t.width - e : e - t.x, o = t.width + J.width, c = Math.min(1, Math.max(0, (a + J.width / 2) / o)), u = i ? Z.current.position ?? H : c, d = s !== void 0 && Number.isFinite(s) && s <= 0 ? t.width : o;
		return xe.current = {
			x: e,
			fraction: u,
			width: n ? -d : d,
			time: performance.now(),
			lastX: e,
			speed: null,
			velocity: 0
		}, ge.focus({
			preventScroll: !0,
			focusVisible: !1
		}), ve?.press(performance.now(), n, !1, s, !i), i || $(f(c, 1, P)), Q(), !0;
	}, Ae = (e) => {
		let t = xe.current;
		if (!t || l) return;
		let n = performance.now(), r = n - t.time;
		if (r > 0) {
			let i = r < 1 ? 0 : (e - t.lastX) * 1e3 / r;
			t.velocity = t.speed === null ? i : .2 * i + .8 * t.speed, t.speed = i, t.time = n, t.lastX = e;
		}
		let i = t.fraction + (e - t.x) / t.width;
		Se.current = (i - Math.max(0, Math.min(1, i))) * Math.abs(t.width), $(f(i, 1, P)), Q();
	}, je = (e) => {
		if (!xe.current) return;
		let t = xe.current, n = performance.now();
		if (e && ve && t.speed !== null && n - t.time < 50) {
			let e = ve.project(t.velocity, we.current, Math.abs(t.width));
			e !== null && $(f(e, 1, P));
		}
		be.current = null, xe.current = null, Se.current = 0, ve?.release(n), e && r?.(Ce.current), Q();
	};
	q(() => {
		l && je(!1);
	}, [l]);
	let Me = Oe(M, U, {
		down: (e) => ke(e.x),
		move: (e) => Ae(e.x),
		up: je
	}, !l), Ne = (e) => {
		if (l || e.defaultPrevented) return;
		let t = U ? getComputedStyle(U).direction === "rtl" : !1, n = o > 0 ? o : (a - i) / 100, s = Math.max(n, (a - i) / 10), c;
		switch (e.key) {
			case "ArrowRight":
				c = z + (t ? -n : n);
				break;
			case "ArrowLeft":
				c = z + (t ? n : -n);
				break;
			case "ArrowUp":
				c = z + n;
				break;
			case "ArrowDown":
				c = z - n;
				break;
			case "PageUp":
				c = z + s;
				break;
			case "PageDown":
				c = z - s;
				break;
			case "Home":
				c = i;
				break;
			case "End":
				c = a;
				break;
			default: return;
		}
		e.preventDefault();
		let u = d(c, P);
		$(u), r?.(u);
	};
	return /* @__PURE__ */ V("div", {
		...j,
		ref: ne,
		style: {
			...x,
			"--lg-slider-fraction": K ? void 0 : H,
			...g ? { "--lg-slider-fill": g } : {}
		},
		"data-lg-slider": "",
		"data-disabled": l || void 0,
		onPointerDown: (e) => {
			E?.(e), !e.defaultPrevented && e.button === 0 && be.current === null && U && (Me && e.pointerType === "touch" || ke(De(e, U).x) && (be.current = e.pointerId, re(U, e.pointerId), e.preventDefault()));
		},
		onPointerMove: (e) => {
			D?.(e), e.pointerId === be.current && U && Ae(De(e, U).x);
		},
		onPointerUp: (e) => {
			O?.(e), e.pointerId === be.current && je(!0);
		},
		onPointerCancel: (e) => {
			k?.(e), e.pointerId === be.current && je(!1);
		},
		onLostPointerCapture: (e) => {
			A?.(e), e.pointerId === be.current && je(!1);
		},
		children: [
			/* @__PURE__ */ B("div", {
				ref: X,
				"data-lg-slider-track": "",
				children: /* @__PURE__ */ B("div", {
					ref: de,
					"data-lg-slider-fill": ""
				})
			}),
			c && o > 0 && (a - i) / o <= 40 && /* @__PURE__ */ B("div", {
				"data-lg-slider-ticks": "",
				"aria-hidden": "true",
				children: Array.from({ length: Math.round((a - i) / o) + 1 }, (e, t) => /* @__PURE__ */ B("span", {}, t))
			}),
			/* @__PURE__ */ V("div", {
				ref: W,
				"data-lg-slider-rail": "",
				children: [K && /* @__PURE__ */ B("div", {
					ref: fe,
					"data-lg-thumb-stage": "",
					"aria-hidden": "true"
				}), /* @__PURE__ */ B("div", {
					ref: K ? ae : fe,
					"data-lg-ignore": K ? "" : void 0,
					role: "slider",
					tabIndex: l ? -1 : 0,
					"aria-valuemin": i,
					"aria-valuemax": a,
					"aria-valuenow": z,
					"aria-valuetext": m?.(z),
					"aria-orientation": "horizontal",
					"aria-disabled": l || void 0,
					"aria-label": S,
					"aria-labelledby": w,
					"aria-describedby": T,
					"data-lg-slider-thumb": "",
					onKeyDown: Ne,
					children: /* @__PURE__ */ B("span", {
						ref: G,
						"data-lg-thumb-face": "",
						"data-lg-ignore": ""
					})
				})]
			}),
			p !== void 0 && /* @__PURE__ */ B("input", {
				type: "hidden",
				name: p,
				value: z,
				disabled: l
			})
		]
	});
}
// src/react/toolbar.tsx
var Or = "[data-lg-toolbar-item]", kr = {
	shapes: [],
	moving: !1
}, Ar = "[data-lg-toolbar-item],[data-lg-toolbar-separator],[data-lg-toolbar-spacer]";
function jr(e) {
	return [...e.querySelectorAll(Ar)].filter((t) => t.closest("[data-lg-toolbar]") === e && !t.closest("[data-lg-menu-popup]"));
}
function Mr(e, t, n) {
	let r = getComputedStyle(e), i = Number.parseFloat(n ? r.paddingTop : r.paddingLeft) || 0, a = Number.parseFloat(n ? r.paddingBottom : r.paddingRight) || 0, o = [], s = [], c = () => {
		if (s.length === 0) return;
		let t = Math.min(...s.map((e) => n ? e.y : e.x)) - i, r = Math.max(...s.map((e) => n ? e.y + e.height : e.x + e.width)) + a;
		o.push(n ? {
			x: 0,
			y: t,
			width: e.offsetWidth,
			height: r - t
		} : {
			x: t,
			y: 0,
			width: r - t,
			height: e.offsetHeight
		}), s = [];
	};
	for (let n of t) n.hasAttribute("data-lg-toolbar-spacer") ? c() : s.push(Ee(n, e));
	return c(), o;
}
function Nr(e, t) {
	let n = Math.min(t.width, t.height) / 2;
	if (e === "capsule") return [
		n,
		n,
		n,
		n
	];
	if (typeof e == "number") {
		let t = Math.min(e, n);
		return [
			t,
			t,
			t,
			t
		];
	}
	return [
		Math.min(e[0], n),
		Math.min(e[1], n),
		Math.min(e[2], n),
		Math.min(e[3], n)
	];
}
function Pr({ specular: e, material: t, tint: n, radius: r = "capsule", floating: i, appearance: a, orientation: o = "horizontal", ref: s, children: c, onKeyDown: l, onPointerOver: u, onPointerLeave: d, onFocus: f, onBlur: p, ...m }) {
	let { ref: h, surface: g, element: _ } = ue({
		specular: e,
		radius: r,
		material: t,
		tint: n,
		floating: i,
		appearance: a,
		body: !0,
		labelsInGlass: void 0,
		bleed: void 0,
		overhang: void 0,
		lensHeight: void 0
	}), v = he(h, s), y = o === "vertical", b = L(null), x = ye(g, "clusters", (e, t, n) => {
		let i = b.current;
		return i ? {
			shapes: Mr(n.element, i, y).map((e) => ({
				role: "body",
				rect: e,
				radii: Nr(r, e),
				lift: 0,
				magnify: 1,
				alpha: 1,
				merge: 0,
				tint: null,
				light: 0
			})),
			moving: !1
		} : kr;
	}, "layout");
	q(() => {
		if (!_) return;
		let e = typeof ResizeObserver < "u" ? new ResizeObserver(() => x()) : null, t = () => {
			let t = jr(_);
			if (b.current = t.some((e) => e.hasAttribute("data-lg-toolbar-spacer")) ? t : null, e) {
				e.disconnect();
				for (let t of b.current ?? []) e.observe(t);
			}
		};
		t();
		let n = new MutationObserver(() => {
			t(), x();
		});
		return n.observe(_, {
			childList: !0,
			subtree: !0,
			attributes: !0,
			attributeFilter: [
				"data-lg-toolbar",
				"data-lg-toolbar-item",
				"data-lg-toolbar-separator",
				"data-lg-toolbar-spacer",
				"data-lg-menu-popup"
			]
		}), x(), () => {
			n.disconnect(), e?.disconnect(), b.current = null;
		};
	}, [_, x]);
	let [S, C] = R(null), [w, T] = R(null), E = (e) => {
		if (!(e instanceof Element) || !_) return null;
		let t = e.closest(Or);
		return t && _.contains(t) && !t.matches(":disabled") ? t : null;
	}, D = (e) => {
		if (e.defaultPrevented || !_) return;
		let t = [..._.querySelectorAll(Or)].filter((e) => !e.matches(":disabled")), n = t.findIndex((e) => e === document.activeElement);
		if (n < 0) return;
		let r = o === "horizontal" ? "ArrowRight" : "ArrowDown", i = o === "horizontal" ? "ArrowLeft" : "ArrowUp", a = o === "horizontal" && getComputedStyle(_).direction === "rtl", s;
		if (e.key === r) s = n + (a ? -1 : 1);
		else if (e.key === i) s = n + (a ? 1 : -1);
		else if (e.key === "Home") s = 0;
		else if (e.key === "End") s = t.length - 1;
		else return;
		e.preventDefault(), t[(s + t.length) % t.length]?.focus();
	};
	return /* @__PURE__ */ B("div", {
		role: "toolbar",
		"aria-orientation": o,
		"data-lg-toolbar": "",
		"data-orientation": o,
		...m,
		ref: v,
		onKeyDown: Q(D, l),
		onPointerOver: Q((e) => {
			(e.pointerType === "mouse" || e.pointerType === "pen") && C(E(e.target));
		}, u),
		onPointerLeave: Q(() => C(null), d),
		onFocus: Q((e) => {
			let t = E(e.target);
			T(t && t.matches(":focus-visible") ? t : null);
		}, f),
		onBlur: Q(() => T(null), p),
		children: /* @__PURE__ */ V(ne, {
			value: g,
			children: [/* @__PURE__ */ B(gr, { target: S ?? w }), c]
		})
	});
}
function Fr({ type: e = "button", ...t }) {
	return /* @__PURE__ */ B(ze, {
		type: e,
		"data-lg-toolbar-item": "",
		...t
	});
}
function Ir(e) {
	return /* @__PURE__ */ B("span", {
		role: "separator",
		"data-lg-toolbar-separator": "",
		...e
	});
}
function Lr({ sizing: e = "flexible", ...t }) {
	return /* @__PURE__ */ B("span", {
		"aria-hidden": "true",
		"data-lg-toolbar-spacer": "",
		"data-sizing": e,
		...t
	});
}
// src/react/tabbar-fold.ts
var Rr = {
	progress: .002,
	speed: .03
}, zr = 250, Br = 2, Vr = 1e3 / 60, Hr = (e, t, n) => e + (t - e) * n;
function Ur(e, t, n, r, i, a) {
	let o = n[r];
	if (!o || a === 0) return [...e];
	let s = Math.min(...n.map((e) => e.x)), c = Hr(0, i.x, a), l = Hr(0, t.width - i.width, a), u = i.x + i.width / 2, d = Hr(1, (i.width - 2 * s) / o.width, a);
	return e.map((e) => {
		let t = e.role === "body" ? {
			...e.rect,
			x: c + e.rect.x,
			width: e.rect.width - l
		} : {
			...e.rect,
			x: Hr(e.rect.x + e.rect.width / 2, u, a) - e.rect.width * d / 2,
			width: e.rect.width * d
		}, n = Math.min(t.width, t.height) / 2, [r, i, o, s] = e.radii, f = [
			Math.min(r, n),
			Math.min(i, n),
			Math.min(o, n),
			Math.min(s, n)
		];
		return {
			...e,
			rect: t,
			radii: f
		};
	});
}
function Wr(e, t, n) {
	let r = e.getBoundingClientRect(), i = r.width / (e.offsetWidth || 1) || 1, a = e.querySelector("[data-lg-canvas]"), o = n ? void 0 : a?.getBoundingClientRect(), s = e.style.width;
	e.style.width = t;
	let c = e.getBoundingClientRect(), l = o ?? a?.getBoundingClientRect();
	return e.style.width = s, {
		compact: {
			x: (c.left - r.left) / i,
			width: c.width / i
		},
		left: r.left / i,
		scale: i,
		canvas: {
			x: (l?.left ?? r.left) / i,
			width: (l?.width ?? 0) / i,
			pixels: a?.width ?? 0
		}
	};
}
function Gr(e, t, n, r, i) {
	let a = r * i, o = (e) => Math.round(Math.fround(e * a)) / a, s = o(e), c = o(n.x), l = o(n.x + n.width) - c, u = n.pixels && Math.abs(l * i - n.pixels) < 1.5 ? l * i / n.pixels : 1;
	return {
		start: c + (e - n.x) * u - s,
		travel: o(t) - s
	};
}
function Kr(e) {
	let t = [], n = (e) => String(Math.min(1, Math.max(0, 1 - 2 * e)));
	for (let { icon: r, label: i, start: a, travel: o, drop: s, active: c } of e) {
		let e = (e) => Hr(a, o, e);
		r && t.push({
			element: r,
			frame: (t) => {
				let r = Math.max(0, t);
				return c ? { transform: `translate(${e(t)}px,${s * r}px)` } : {
					transform: `translate(${e(t)}px,0px) scale(${1 - .3 * r})`,
					opacity: n(t)
				};
			}
		}), i && t.push({
			element: i,
			frame: (t) => ({
				transform: `translate(${e(t)}px,0px)`,
				opacity: n(t)
			})
		});
	}
	return t;
}
function qr(e, t) {
	for (let { icon: n, label: r } of t) for (let t of [n, r]) t && (e?.glide(t, null), t.style.transform = t.style.opacity = t.style.willChange = "");
}
function Jr(e, t) {
	let n = e.findIndex((e) => e.at > t);
	if (n < 0) return e.at(-1).progress;
	let r = e[n], i = e[n - 1];
	return i ? Hr(i.progress, r.progress, (t - i.at) / (r.at - i.at)) : r.progress;
}
var Yr = (e) => !!e && !e.error && !oe();
function Xr(e, t, a, c) {
	let l = se(), u = ce(), [d, f] = R(t), p = L(null), m = L(w(Number(t))), h = L([]), g = L([]), _ = d !== t && !!u && Yr(l);
	return q(() => {
		let u = e.current, v = m.current, b = Number(t);
		if (!_ || !u || !l) {
			p.current = null, g.current = [], qr(l, h.current), h.current = [], o(v, b), f(t);
			return;
		}
		f(null);
		let { compact: x, left: S, scale: C, canvas: w } = Wr(u, c, d === !0), T = window.devicePixelRatio || 1, E = [...u.querySelectorAll("[data-lg-tab]")], D = Math.max(0, E.findIndex((e) => e.dataset.value === a)), O = h.current = E.map((e, t) => {
			let n = Ee(e, u), r = e.querySelector("[data-lg-tab-icon]"), i = S - (r?.offsetWidth ?? 0) / 2, { start: a, travel: o } = Gr(i + n.x + n.width / 2, i + x.x + x.width / 2, w, C, T);
			return {
				icon: r,
				label: e.querySelector("[data-lg-tab-label]"),
				start: a,
				travel: o,
				drop: (12 + (parseFloat(getComputedStyle(e).rowGap) || 0)) / 2,
				active: t === D
			};
		});
		for (let { icon: e, label: t, start: n } of O) {
			e?.style.setProperty("--_lg-tab-start", `${n}px`);
			for (let n of [e, t]) n && (n.style.willChange = "transform,opacity");
		}
		let k = g.current;
		k.length || k.push({
			frame: 0,
			at: 0,
			progress: v.value
		});
		let A = Kr(O), j = (e) => {
			for (let { element: t, frame: n } of A) l.glide(t, n(e));
		};
		s(v, b, t ? {
			dampingRatio: .9,
			response: .38,
			clamp: !0
		} : {
			dampingRatio: .8,
			response: .42
		});
		let M = k.at(-1), N = Array.from({ length: Br }, (e, t) => Jr(k, M.at - (Br - t) * Vr)), P = l.controllers ? r(l, A, [...N, ...i(v)]) : null;
		P || j(k[0].progress);
		let F = !1, ee = !1;
		if (p.current = (e, r, i, a, s) => {
			if (P && !F) {
				F = !0;
				let e = a - s * 1e3;
				M.frame === 0 && (M.at = e), P.startAt(e - Br * Vr + y.latencyMs);
			}
			if (n(v, s), Math.abs(v.value - b) < Rr.progress && Math.abs(v.velocity) < Rr.speed && o(v, b), (P || k.at(-1).progress !== v.value) && k.push({
				frame: l.frameOf(u).next,
				at: a,
				progress: v.value
			}), P) for (; k[1] && a - k[1].at > Br * Vr;) k.shift();
			let c = v.active || !P && k.length > 1;
			return !c && !ee && (ee = !0, f(t)), {
				shapes: Ur(e, r, i, D, x, v.value),
				moving: c
			};
		}, l.requestFrame(), P) return P.stop;
		let I = requestAnimationFrame(function e(t) {
			let { shown: n } = l.frameOf(u), r = !1;
			for (; k[1] && (k[1].frame <= n || t - k[1].at > zr);) k.shift(), r = !0;
			r && j(k[0].progress), I = requestAnimationFrame(e);
		});
		return () => cancelAnimationFrame(I);
	}, [
		_,
		t,
		l,
		e,
		c
	]), {
		folding: _,
		fold: p
	};
}
// src/react/tabbar.tsx
var Zr = "calc(var(--lg-segment-height,54px) + 2 * var(--lg-segmented-padding,4px))";
function Qr({ material: e = "regular", minimized: t, defaultMinimized: n = !1, onMinimizedChange: r, minimizeOnScroll: i = !1, scrollTarget: a, value: o, defaultValue: s = null, onValueChange: c, children: l, onClick: u, ...d }) {
	let f = L(null), p = he(f, d.ref), [m, h] = _e(o, s, (e) => {
		e !== null && c?.(e);
	}), [g, _] = _e(t, n, r);
	N(() => {
		if (!i) return;
		let e = a ?? window, t = () => Math.max(0, a?.scrollTop ?? window.scrollY), n = t(), r = () => {
			let e = t();
			e > 0 && Math.abs(e - n) < 12 || (_(e > n && e > 12), n = e);
		};
		return e.addEventListener("scroll", r, { passive: !0 }), () => e.removeEventListener("scroll", r);
	}, [
		i,
		a,
		_
	]);
	let v = E.toArray(l), y = v.filter((e) => A(e)), b = y.find((e) => e.props.value === m && !e.props.disabled) ?? y.find((e) => !e.props.disabled), x = g && !!b, { folding: S, fold: C } = Xr(f, x, b?.props.value, Zr), w = x && !S, [T, D] = R(x);
	return q(() => {
		if (x) {
			D(!0);
			return;
		}
		if (!T) return;
		let e = f.current?.getAnimations?.().find((e) => "transitionProperty" in e && e.transitionProperty === "width");
		if (!e) {
			D(x);
			return;
		}
		let t = !0, n = () => {
			t && D(x);
		};
		return e.finished.then(n, n), () => {
			t = !1;
		};
	}, [x, T]), /* @__PURE__ */ B(br, {
		...d,
		ref: p,
		material: e,
		value: x ? b.props.value : m,
		onValueChange: x ? void 0 : h,
		"data-minimizable": i || t !== void 0 || n || void 0,
		"data-minimized": w || void 0,
		"data-expanding": !x && T && !S || void 0,
		onClick: (e) => {
			u?.(e), x && !d.disabled && !e.defaultPrevented && _(!1);
		},
		labelsInGlass: !x && !S && !T && (d.labelsInGlass ?? !0),
		style: {
			"--lg-tab-count": v.length,
			...d.style,
			...w ? { width: Zr } : {}
		},
		fold: C,
		kind: "tabs",
		floating: !0,
		"data-lg-tabbar": "",
		children: w ? [b] : v
	});
}
function $r({ icon: e, label: t, ...n }) {
	return /* @__PURE__ */ V(xr, {
		...n,
		"data-lg-tab": "",
		children: [/* @__PURE__ */ B("span", {
			"data-lg-tab-icon": "",
			"aria-hidden": "true",
			children: e
		}), /* @__PURE__ */ B("span", {
			"data-lg-tab-label": "",
			children: t
		})]
	});
}
// src/react/select.tsx
var ei = O(null), ti = (e) => {
	let t = M(ei);
	if (!t) throw Error(`${e} must be inside a GlassSelect.`);
	return t;
};
function ni({ value: e, defaultValue: t = null, onValueChange: n, open: r, defaultOpen: i, onOpenChange: a, placeholder: o, disabled: s = !1, invalid: c = !1, required: l = !1, name: u, autoComplete: d, form: f, children: p }) {
	let [m, h] = _e(e, t, (e) => {
		e !== null && n?.(e);
	}), g = I(() => m === null ? null : ri(p, m) ?? { label: m }, [p, m]), _ = I(() => ({
		value: m,
		choose: h,
		placeholder: o,
		disabled: s,
		invalid: c,
		required: l,
		selected: g
	}), [
		m,
		h,
		o,
		s,
		c,
		l,
		g
	]);
	return /* @__PURE__ */ B(fn, {
		open: s && r === void 0 ? !1 : r,
		defaultOpen: !s && i,
		onOpenChange: (e) => {
			s && e || a?.(e);
		},
		children: /* @__PURE__ */ V(ei, {
			value: _,
			children: [p, u !== void 0 && /* @__PURE__ */ B("input", {
				type: "hidden",
				name: u,
				value: m ?? "",
				disabled: s || void 0,
				required: l || void 0,
				autoComplete: d,
				form: f
			})]
		})
	});
}
function ri(e, t) {
	let n;
	return E.forEach(e, (e) => {
		if (n !== void 0 || !A(e)) return;
		let r = e.props;
		n = e.type === oi && r.value === t ? {
			label: r.children ?? r.textValue ?? t,
			icon: r.icon
		} : ri(r.children, t);
	}), n;
}
function ii({ placeholder: e, size: t = "default", invalid: n, icon: r, tint: i, ref: a, onClick: o, onKeyDown: s, disabled: c, children: l, ...u }) {
	let d = dn("GlassSelectTrigger"), f = ti("GlassSelectTrigger"), p = he(d.trigger, a), m = f.value === null, h = c ?? f.disabled, g = u["aria-invalid"], _ = g !== void 0 && g !== !1 && g !== "false", v = n ?? (f.invalid || _), y = m ? r : f.selected?.icon ?? r, b = m ? e ?? f.placeholder : f.selected?.label, x = /* @__PURE__ */ V("span", {
		"data-lg-menu-face": "",
		children: [/* @__PURE__ */ B("span", {
			"data-lg-select-value": "",
			children: l ?? /* @__PURE__ */ V(z, { children: [y !== void 0 && /* @__PURE__ */ B("span", {
				"data-lg-select-icon": "",
				"aria-hidden": "true",
				children: y
			}), /* @__PURE__ */ B("span", {
				"data-lg-select-text": "",
				children: b
			})] })
		}), /* @__PURE__ */ B("svg", {
			"data-lg-select-chevron": "",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: /* @__PURE__ */ B("path", { d: "M7.5 9.5L12 5L16.5 9.5M7.5 14.5L12 19L16.5 14.5" })
		})]
	});
	return /* @__PURE__ */ V(Re, {
		...u,
		ref: p,
		specular: !1,
		tint: i ?? (v ? "rgb(255 59 48 / 0.1)" : void 0),
		id: d.triggerId,
		role: "combobox",
		"aria-haspopup": "listbox",
		"aria-expanded": d.open,
		"aria-controls": d.open ? d.popupId : void 0,
		"aria-invalid": v || void 0,
		"aria-required": u["aria-required"] ?? (f.required || void 0),
		disabled: h,
		"data-lg-select-trigger": "",
		"data-size": t,
		"data-invalid": v ? "" : void 0,
		"data-disabled": h ? "" : void 0,
		"data-lg-menu-open": d.open ? "" : void 0,
		"data-lg-face-proxied": d.faceHost ? "" : void 0,
		"data-placeholder": m ? "" : void 0,
		onClick: Q((e) => {
			h || e.defaultPrevented || d.setOpen(!d.open, "selected");
		}, o),
		onKeyDown: Q((e) => {
			h || e.defaultPrevented || d.open || (e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), d.setOpen(!0, "selected"));
		}, s),
		children: [x, d.faceHost && H(x, d.faceHost)]
	});
}
function ai({ radius: e = 28, alignItemWithTrigger: t = !0, offset: n, ...r }) {
	return /* @__PURE__ */ B(Mn, {
		"data-lg-select-popup": "",
		"data-align-trigger": t ? "true" : "false",
		...r,
		offset: n ?? (t ? 0 : 6),
		radius: e,
		role: "listbox",
		alignItem: t,
		keepTrigger: !t
	});
}
function oi({ value: e, disabled: t = !1, textValue: n, icon: r, description: i, children: a, onClick: o, onKeyDown: s, ref: c, ...l }) {
	let u = dn("GlassSelectOption"), d = Be(t, "row"), f = ti("GlassSelectOption"), p = L(null), m = he(p, c), h = f.value === e;
	return /* @__PURE__ */ V("div", {
		...l,
		ref: m,
		role: "option",
		tabIndex: -1,
		"aria-selected": h,
		"aria-disabled": t || void 0,
		"data-lg-menu-item": "",
		"data-lg-select-option": "",
		onPointerDown: (e) => {
			l.onPointerDown?.(e), d(e);
		},
		"data-lg-label": n ?? (typeof a == "string" ? a : void 0),
		onClick: Q((n) => {
			t || n.defaultPrevented || (f.choose(e), u.closeAll());
		}, t ? void 0 : o),
		onKeyDown: Q((e) => {
			e.defaultPrevented || e.key !== "Enter" && e.key !== " " || (e.preventDefault(), p.current?.click());
		}, t ? void 0 : s),
		children: [
			r !== void 0 && /* @__PURE__ */ B("span", {
				"data-lg-menu-icon": "",
				"aria-hidden": "true",
				children: r
			}),
			/* @__PURE__ */ V("span", {
				"data-lg-menu-label": "",
				children: [/* @__PURE__ */ B("span", {
					"data-lg-select-option-title": "",
					children: a
				}), i != null && /* @__PURE__ */ B("span", {
					"data-lg-menu-subtitle": "",
					children: i
				})]
			}),
			/* @__PURE__ */ B("svg", {
				"data-lg-select-check": "",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: h && /* @__PURE__ */ B("path", { d: "M5 13L9.5 17.5L19 7" })
			})
		]
	});
}
var si = O(void 0);
function ci(e) {
	let t = P();
	return /* @__PURE__ */ B(si, {
		value: t,
		children: /* @__PURE__ */ B("div", {
			role: "group",
			"aria-labelledby": t,
			"data-lg-select-group": "",
			...e
		})
	});
}
function li(e) {
	let t = M(si);
	return /* @__PURE__ */ B("div", {
		id: t,
		role: "presentation",
		"data-lg-menu-heading": "",
		"data-lg-select-label": "",
		...e
	});
}
var ui = Rn, di = (e) => e * e * (3 - 2 * e), fi = (e) => .5 - Math.sin(Math.asin(1 - 2 * e) / 3), pi = (e) => Math.max(0, Math.min(1, e)), mi = (e) => (e % 360 + 360) % 360;
function hi(e, t, n) {
	let r = (r) => {
		let i = (r + e / 60) % 6;
		return n - n * t * di(Math.max(0, Math.min(i, 4 - i, 1)));
	};
	return [
		r(5),
		r(3),
		r(1)
	];
}
var gi = /^#?([\da-f]{6})$/i;
function _i(e) {
	let t = gi.exec(e);
	if (!t?.[1]) return;
	let n = Number.parseInt(t[1], 16), r = (n >> 16 & 255) / 255, i = (n >> 8 & 255) / 255, a = (n & 255) / 255, o = Math.max(r, i, a), s = o - Math.min(r, i, a), c = 0;
	s && (c = o === r ? ((i - a) / s + 6) % 6 : o === i ? (a - r) / s + 2 : (r - i) / s + 4);
	let l = Math.floor(c);
	return {
		h: (l + fi(c - l)) * 60,
		s: o ? s / o : 0,
		v: o
	};
}
function vi({ h: e, s: t, v: n }) {
	return `#${hi(e, t, n).map((e) => Math.round(e * 255).toString(16).padStart(2, "0")).join("")}`;
}
var yi = 16, bi = /* @__PURE__ */ new Map();
function xi(e) {
	let t = bi.get(e);
	if (t) return t;
	if (bi.size >= yi) {
		let e = bi.entries().next().value;
		e && (bi.delete(e[0]), e[1].then((e) => URL.revokeObjectURL(e), () => void 0));
	}
	return t = new Promise((t, n) => {
		let r = document.createElement("canvas");
		r.width = r.height = e;
		let i = r.getContext("2d");
		if (!i) return n(/* @__PURE__ */ Error("Canvas 2D is unavailable."));
		let a = i.createImageData(e, e), o = e / 2, s = 1, c = () => (s = s * 16807 % 2147483647, s / 2147483647 - .5);
		for (let t = 0; t < e; t += 1) for (let n = 0; n < e; n += 1) {
			let r = n + .5 - o, i = t + .5 - o, s = Math.hypot(r, i), l = pi(o - s + .5);
			if (!l) continue;
			let [u, d, f] = hi(mi(Math.atan2(i, r) * 180 / Math.PI), Math.min(1, s / o), 1), p = (t * e + n) * 4;
			a.data[p] = u * 255 + c(), a.data[p + 1] = d * 255 + c(), a.data[p + 2] = f * 255 + c(), a.data[p + 3] = l * 255;
		}
		i.putImageData(a, 0, 0), r.toBlob((e) => e ? t(URL.createObjectURL(e)) : n(/* @__PURE__ */ Error("Wheel encoding failed.")));
	}), t.catch(() => bi.delete(e)), bi.set(e, t), t;
}
var Si = 14, Ci = 60, wi = 12, Ti = 1.1, Ei = {
	dampingRatio: .62,
	response: .3
}, Di = {
	dampingRatio: 1,
	response: .22
};
function Oi({ value: e, defaultValue: t = "#007aff", onValueChange: r, onValueCommit: i, size: a = 240, name: c, disabled: l = !1, appearance: u, specular: d, "aria-label": f = "Color", style: m, ref: g, ..._ }) {
	let v = ce(), y = se(), [b, x] = R(() => _i(e ?? t) ?? {
		h: 211,
		s: 1,
		v: 1
	}), S = vi(b), [T, E] = R(e);
	if (e !== T) {
		E(e);
		let t = e === void 0 ? void 0 : _i(e);
		t && vi(t) !== S && x({
			h: t.s && t.v ? t.h : b.h,
			s: t.v ? t.s : b.s,
			v: t.v
		});
	}
	let D = L(b);
	q(() => {
		D.current = b;
	}, [b]);
	let [O, k] = R(null), [A, j] = R(), { ref: M, surface: P, element: F } = ue({
		body: !1,
		material: "clear",
		appearance: u,
		specular: d,
		lensHeight: Ci * Ti,
		overhang: 49,
		radius: void 0,
		smoothing: void 0,
		tint: void 0,
		labelsInGlass: void 0,
		bleed: void 0,
		floating: void 0
	});
	N(() => {
		let e = !0, t = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
		return xi(Math.round(a * t)).then((t) => e && j(t), () => void 0), () => {
			e = !1;
		};
	}, [a]);
	let ee = L(w()), z = L(w()), H = L(null), U = O === null ? 0 : O === "touch" ? Ti : 1, te = L(null), ne = L(null), W = ye(P, "lens", (e, t) => {
		let r = ee.current, i = z.current;
		oe() ? (o(r, U), o(i, 0)) : (r.target !== U && s(r, U, U ? Ei : Di), !U && i.target !== 0 && s(i, 0, Ei));
		let c = n(r, t), l = n(i, t) || c, u = Math.max(0, r.value), d = Math.min(1, u), f = D.current.h * Math.PI / 180, p = a / 2 + Math.cos(f) * D.current.s * (a / 2), m = a / 2 + Math.sin(f) * D.current.s * (a / 2), g = y?.controllers ? `translate3d(${p}px,${m}px,0)` : void 0, _ = y?.controllers && c ? C(`${U}:${g}`, () => h([r], () => Math.min(1, Math.max(0, r.value)))) : void 0, b = (e) => ({
			transform: g,
			opacity: String(1 - Math.min(1, e * 3))
		}), x = (e) => ({
			transform: g,
			opacity: String(Math.min(1, Math.max(0, e * 2 - 1)))
		});
		if (te.current && $(y, te.current, b(d), _?.plan((e) => b(e.value))), ne.current && $(y, ne.current, x(d), _?.plan((e) => x(e.value))), u < .004 || !v) return {
			shapes: [],
			moving: l
		};
		let S = Si + 46 * u, w = z.current.value * d, T = Math.cos(f) * w, E = Math.sin(f) * w, O = S + Math.abs(T), k = S + Math.abs(E), A = {
			x: p + (T - O) / 2,
			y: m + (E - k) / 2,
			width: O,
			height: k
		}, j = Math.min(O, k) / 2;
		return {
			shapes: [{
				role: "thumb",
				rect: A,
				radii: [
					j,
					j,
					j,
					j
				],
				lift: d,
				magnify: 1,
				alpha: Math.min(1, u * 4),
				merge: 0,
				tint: null,
				light: 0
			}],
			moving: l
		};
	}, "still");
	q(() => {
		l && (H.current = null, k(null));
	}, [l]), q(() => {
		W();
	}, [
		W,
		U,
		b.h,
		b.s
	]);
	let G = (e) => {
		let t = vi(D.current);
		D.current = e, x(e);
		let n = vi(e);
		n !== t && r?.(n);
	}, K = () => i?.(vi(D.current)), ie = ({ x: e, y: t }) => {
		if (l || a <= 0) return;
		let n = e - a / 2, r = t - a / 2, i = Math.max(0, Math.hypot(n, r) - a / 2);
		s(z.current, p(i, wi), Ei), W(), G({
			h: mi(Math.atan2(r, n) * 180 / Math.PI),
			s: pi(Math.hypot(n, r) / (a / 2)),
			v: 1
		});
	}, ae = (e) => {
		let t = e.currentTarget.getBoundingClientRect();
		t.width && ie({
			x: (e.clientX - t.left) * a / t.width,
			y: (e.clientY - t.top) * a / t.width
		});
	}, J = Oe(y, F, {
		down(e) {
			return l || H.current !== null || !F ? !1 : (F.focus({
				preventScroll: !0,
				focusVisible: !1
			}), k("touch"), ie(e), !0);
		},
		move: ie,
		up(e) {
			k(null), e && K();
		}
	}, !l), Y = (e) => {
		H.current === e.pointerId && (H.current = null, e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId), k(null), K());
	}, le = (e) => {
		let t = e.shiftKey ? 10 : 1, { h: n, s: r } = D.current, i = e.key === "ArrowRight" ? {
			h: mi(n + t),
			s: r,
			v: 1
		} : e.key === "ArrowLeft" ? {
			h: mi(n - t),
			s: r,
			v: 1
		} : e.key === "ArrowUp" ? {
			h: n,
			s: pi(r + t / 100),
			v: 1
		} : e.key === "ArrowDown" ? {
			h: n,
			s: pi(r - t / 100),
			v: 1
		} : void 0;
		i && (e.preventDefault(), O === null && k("key"), G(i));
	}, X = b.h * Math.PI / 180, de = y?.controllers ? {
		left: 0,
		top: 0
	} : {
		left: `${50 + Math.cos(X) * b.s * 50}%`,
		top: `${50 + Math.sin(X) * b.s * 50}%`
	}, fe = I(() => A ? {
		backgroundImage: `url("${A}")`,
		backgroundSize: "100% 100%"
	} : {}, [A]);
	return /* @__PURE__ */ V("div", {
		..._,
		ref: g,
		"data-lg-color-picker": "",
		"data-disabled": l || void 0,
		style: {
			...m,
			"--lg-color-wheel-size": `${a}px`,
			"--lg-color": S
		},
		children: [
			/* @__PURE__ */ B("div", {
				"data-lg-color-wheel-colors": "",
				"aria-hidden": "true",
				style: fe
			}),
			/* @__PURE__ */ V("div", {
				ref: M,
				"data-lg-color-wheel": "",
				role: "slider",
				tabIndex: l ? -1 : 0,
				"aria-label": f,
				"aria-roledescription": "color wheel",
				"aria-valuemin": 0,
				"aria-valuemax": 360,
				"aria-valuenow": Math.round(b.h),
				"aria-valuetext": `${S}, hue ${Math.round(b.h)} degrees, saturation ${Math.round(b.s * 100)} percent`,
				"aria-disabled": l || void 0,
				onPointerDown: (e) => {
					l || e.button !== 0 || H.current !== null || J && e.pointerType === "touch" || (H.current = e.pointerId, e.preventDefault(), e.currentTarget.focus({
						preventScroll: !0,
						focusVisible: !1
					}), re(e.currentTarget, e.pointerId), k(e.pointerType === "touch" ? "touch" : "pointer"), ae(e));
				},
				onPointerMove: (e) => {
					!l && H.current === e.pointerId && ae(e);
				},
				onPointerUp: Y,
				onPointerCancel: Y,
				onLostPointerCapture: Y,
				onKeyDown: l ? void 0 : le,
				onKeyUp: () => {
					O === "key" && (k(null), K());
				},
				onBlur: () => {
					O === "key" && k(null);
				},
				children: [/* @__PURE__ */ B("span", {
					ref: te,
					"data-lg-color-knob": "",
					style: de,
					"aria-hidden": "true"
				}), /* @__PURE__ */ B("span", {
					ref: ne,
					"data-lg-color-point": "",
					style: {
						...de,
						opacity: 0
					},
					"aria-hidden": "true"
				})]
			}),
			c !== void 0 && /* @__PURE__ */ B("input", {
				type: "hidden",
				name: c,
				value: S,
				disabled: l
			})
		]
	});
}
export { tr as GlassActionSheet, or as GlassActionSheetAction, ir as GlassActionSheetDescription, ar as GlassActionSheetPopup, rr as GlassActionSheetTitle, nr as GlassActionSheetTrigger, Re as GlassButton, gt as GlassCallout, Oi as GlassColorPicker, mr as GlassComposer, pn as GlassContextMenu, vn as GlassContextMenuTrigger, zt as GlassDialog, Kt as GlassDialogAction, Gt as GlassDialogActions, qt as GlassDialogClose, Wt as GlassDialogDescription, Vt as GlassDialogPopup, Ut as GlassDialogTitle, Bt as GlassDialogTrigger, Ye as GlassGroup, gr as GlassHighlight, fn as GlassMenu, In as GlassMenuActions, Ln as GlassMenuHeading, Fn as GlassMenuItem, An as GlassMenuPopup, Rn as GlassMenuSeparator, zn as GlassMenuSubmenu, Vn as GlassMenuSubmenuPopup, Bn as GlassMenuSubmenuTrigger, mn as GlassMenuTrigger, Qe as GlassMorph, hr as GlassNotice, et as GlassPageControl, Yn as GlassPopover, Zn as GlassPopoverClose, $n as GlassPopoverPopup, Qn as GlassPopoverTitle, Xn as GlassPopoverTrigger, Fe as GlassScene, pr as GlassSearchField, br as GlassSegmented, xr as GlassSegmentedItem, ni as GlassSelect, ci as GlassSelectGroup, li as GlassSelectLabel, oi as GlassSelectOption, ai as GlassSelectPopup, ui as GlassSelectSeparator, ii as GlassSelectTrigger, Dr as GlassSlider, He as GlassSurface, Er as GlassSwitch, $r as GlassTab, Qr as GlassTabBar, Pr as GlassToolbar, Fr as GlassToolbarButton, Ir as GlassToolbarSeparator, Lr as GlassToolbarSpacer, Ne as preloadGlassEngine, se as useGlassScene, ue as useGlassSurface, le as useGlassSurfaceContext, X as useGlassTelemetry, me as useGlassTone, Y as useHasGlassScene };
