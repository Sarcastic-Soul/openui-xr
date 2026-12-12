import { ACTION_STEPS as e, BuiltinActionType as t, action as n, createLibrary as r, defineComponent as i, isElementNode as a, markReactive as o, mergeStatements as s, parseStructuredRules as c, resolveStateField as l } from "@openuidev/lang-core";
import { createFieldValidator as u, createRendererRuntime as d, rendersSame as f } from "@openuidev/lang-core/runtime";
import { Component as p, Container as m, Content as h, Image as g, Input as _, Svg as v, Text as y, Textarea as b } from "@pmndrs/uikit";
import { BoxGeometry as x, CatmullRomCurve3 as S, Color as C, CurvePath as w, ExtrudeGeometry as T, Group as ee, LineCurve3 as E, Mesh as D, MeshBasicMaterial as te, MeshStandardMaterial as ne, Shape as re, SphereGeometry as ie, TubeGeometry as ae, Vector2 as oe, Vector3 as O } from "three";
import { z as k } from "zod/v4";
// src/fonts/index.ts
var se, ce = (e) => () => (se ??= import("./inter.js").then((e) => e.interFull)).then((t) => t[e]), le = {
	medium: ce("medium"),
	"semi-bold": ce("semi-bold"),
	bold: ce("bold")
};
// src/reconcile.ts
function ue(e) {
	return e.statementId ? `s:${e.statementId}` : e.componentId ? `c:${e.componentId}` : `t:${e.typeName}`;
}
var de = (e, t) => {
	let n = Object.keys(e);
	return n.length === Object.keys(t).length && n.every((n) => e[n] === t[n]);
};
function fe(e, t = []) {
	if (e == null || e === !1) return t;
	if (Array.isArray(e)) {
		for (let n of e) fe(n, t);
		return t;
	}
	return (a(e) || typeof e == "string" || typeof e == "number" || e === !0) && t.push(e), t;
}
var pe = class {
	core;
	parent;
	parentScope;
	items = [];
	constructor(e, t, n) {
		this.core = e, this.parent = t, this.parentScope = n;
	}
	get size() {
		return this.items.length;
	}
	set(e, t) {
		let n = t ? {
			...this.parentScope(),
			...t
		} : this.parentScope(), r = fe(e), i = /* @__PURE__ */ new Map();
		for (let e of this.items) i.set(e.key, e);
		let o = /* @__PURE__ */ new Map(), s = [], c = r.length !== this.items.length;
		for (let e of r) {
			let t = a(e) ? ue(e) : "text", r = o.get(t) ?? 0;
			o.set(t, r + 1);
			let l = `${t}#${r}`, u = i.get(l);
			if (a(e)) {
				if (u instanceof he && u.typeName === e.typeName) {
					i.delete(l), u.sync(e, n), s.push(u);
					continue;
				}
				s.push(new he(this.core, e, n, l)), c = !0;
				continue;
			}
			let d = String(e);
			u instanceof me ? (i.delete(l), u.set(d), s.push(u)) : (s.push(new me(this.core, d, l)), c = !0);
		}
		for (let e of i.values()) e.dispose(), c = !0;
		c ||= s.some((e, t) => e !== this.items[t]), this.items = s, c && this.order();
	}
	order() {
		let e = this.items.map((e) => e.object).filter((e) => !!e), t = this.parent.children.filter((t) => e.includes(t));
		if (!(t.length === e.length && t.every((t, n) => t === e[n]))) {
			for (let t of e) t.parent === this.parent && this.parent.remove(t);
			for (let t of e) this.parent.add(t);
		}
	}
	clear() {
		for (let e of this.items) e.dispose();
		this.items = [];
	}
}, me = class {
	key;
	object;
	text;
	constructor(e, t, n = "") {
		this.key = n, this.text = t, this.object = new y({
			text: t,
			color: e.theme.color.text,
			fontSize: e.theme.font.m,
			wordBreak: "break-word"
		});
	}
	set(e) {
		e !== this.text && this.object.setProperties({ text: this.text = e });
	}
	dispose() {
		A(this.object);
	}
}, he = class {
	core;
	key;
	typeName;
	object;
	instance;
	node;
	good = null;
	scope;
	seenEpoch = -1;
	seenStreaming;
	ctx;
	disposed = !1;
	pending = !1;
	constructor(e, t, n, r = "") {
		this.core = e, this.key = r, this.typeName = t.typeName, this.node = t, this.scope = n, this.ctx = this.makeContext();
		let i = e.components(t.typeName);
		if (i) {
			try {
				this.instance = i(this.ctx), this.object = this.instance.object;
			} catch (e) {
				this.report(e);
				return;
			}
			this.run(t);
		}
	}
	sync(e, t) {
		if (this.disposed) return;
		let n = f(this.node, e) && this.node.partial === e.partial && de(this.scope, t) && this.seenEpoch === this.core.epoch && this.seenStreaming === this.core.isStreaming;
		this.scope = t, f(this.node, e) && this.node.partial === e.partial || (this.node = e), n || this.run(this.node);
	}
	run(e) {
		if (this.object && (this.object.userData.statementId = e.statementId), this.instance) {
			this.seenEpoch = this.core.epoch, this.seenStreaming = this.core.isStreaming;
			try {
				this.instance.update(e.props), this.good = e, this.core.runtime.setRenderError(this, null);
			} catch (t) {
				if (this.report(t), this.good && this.good !== e) try {
					this.instance.update(this.good.props);
				} catch {}
			}
		}
	}
	report(e) {
		this.core.runtime.setRenderError(this, {
			component: this.typeName,
			error: e
		});
	}
	makeContext() {
		let e = this, t = this.core;
		return {
			get theme() {
				return t.theme;
			},
			get view() {
				return t.view;
			},
			get isStreaming() {
				return t.isStreaming;
			},
			get partial() {
				return e.node.partial === !0;
			},
			get scope() {
				return e.scope;
			},
			get statementId() {
				return e.node.statementId;
			},
			slot: (n) => new pe(t, n, () => e.scope),
			stateField: (n, r) => l(n, r, t.view.store, t.view.evaluationContext, (n) => t.view.getFieldValue(e.scope.formName, n), (n, r) => t.view.setFieldValue(e.scope.formName, void 0, n, r, !0)),
			triggerAction: (n, r) => {
				t.view.triggerAction(n, e.scope.formName, r);
			},
			applyDefault: (n, r, i, a) => t.view.applyDefault({
				formName: e.scope.formName,
				componentType: a ?? e.typeName,
				name: n,
				existingValue: r,
				defaultValue: i
			}),
			invalidate: () => {
				e.pending || e.disposed || (e.pending = !0, queueMicrotask(() => {
					e.pending = !1, e.disposed || e.run(e.node);
				}));
			},
			refresh: () => {
				t.epoch++, t.requestRender();
			},
			portal: (e) => (e.setProperties({
				positionType: "absolute",
				inset: 0
			}), t.root.add(e), () => e.removeFromParent()),
			onFrame: (n) => {
				t.frames.add((t) => !e.disposed && n(t));
			}
		};
	}
	dispose() {
		if (!this.disposed) {
			this.disposed = !0, this.core.runtime.setRenderError(this, null);
			try {
				this.instance?.dispose?.();
			} finally {
				this.object && A(this.object);
			}
		}
	}
};
function A(e) {
	e.removeFromParent();
	let t = [];
	e.traverse((e) => {
		e instanceof p && t.push(e);
	});
	for (let e of t.reverse()) e.dispose();
}
// src/theme.ts
var ge = {
	color: {
		page: "#f4f1ea",
		surface: "#fffdf8",
		sunk: "#ebe6db",
		text: "#1d1a1b",
		muted: "#6c6466",
		border: "#d8d1c3",
		accent: "#e4572e",
		accentText: "#fffdf8",
		info: "#2f6f8f",
		success: "#2e7d4f",
		warning: "#b7791f",
		danger: "#c2362b",
		neutral: "#5f5a55"
	},
	series: [
		"#e4572e",
		"#2f6f8f",
		"#e0a82e",
		"#2e7d4f",
		"#8c5a9c",
		"#5f5a55",
		"#d9667b",
		"#4fa3a5"
	],
	space: {
		none: 0,
		xs: 4,
		s: 8,
		m: 12,
		l: 16,
		xl: 24,
		"2xl": 32
	},
	radius: {
		s: 6,
		m: 10,
		l: 16,
		full: 999
	},
	font: {
		xs: 12,
		s: 14,
		m: 16,
		l: 20,
		xl: 26,
		xxl: 34
	},
	lift: {
		card: 6,
		control: 3,
		popover: 24
	}
}, _e = (e, t, n = "m") => e.space[t ?? n] ?? e.space[n], ve = {
	start: "flex-start",
	center: "center",
	end: "flex-end",
	stretch: "stretch",
	baseline: "baseline"
}, ye = {
	start: "flex-start",
	center: "center",
	end: "flex-end",
	between: "space-between",
	around: "space-around",
	evenly: "space-evenly"
};
function be(e, t, n = {}) {
	let r = _e(e, t.gap);
	return {
		flexDirection: t.direction || n.direction || "column",
		flexWrap: t.wrap ? "wrap" : "no-wrap",
		gapRow: r,
		gapColumn: r,
		alignItems: ve[t.align || n.align || "stretch"] ?? "stretch",
		justifyContent: ye[t.justify || "start"] ?? "flex-start"
	};
}
// src/renderer.ts
function xe(e) {
	let t = e.theme ?? ge, n = e.toolProvider ?? null, r = d({
		library: e.library,
		initialState: () => e.initialState,
		toolProvider: () => n,
		callbacks: () => ({
			onAction: e.onAction,
			onStateUpdate: e.onStateUpdate,
			onError: e.onError,
			onParseResult: e.onParseResult
		})
	}), i = new m({
		width: e.width ?? 720,
		pixelSize: e.pixelSize ?? .0015,
		anchorY: "top",
		flexDirection: "column",
		padding: t.space.xl,
		gap: t.space.l,
		backgroundColor: t.color.page,
		borderRadius: t.radius.l,
		borderWidth: 1,
		borderColor: t.color.border,
		fontFamilies: { "inter-full": le },
		fontFamily: "inter-full",
		letterSpacing: .0013,
		...e.maxHeight ? {
			maxHeight: e.maxHeight,
			overflow: "scroll",
			scrollbarColor: t.color.border
		} : {}
	}), a = null, o = !1, c = null, l = null, u = !1, f = !1, p = !1, h = () => {}, g = r.render(null, !1), _ = {
		runtime: r,
		theme: t,
		components: (t) => e.library.components[t]?.component ?? void 0,
		view: g.view,
		isStreaming: g.view.isStreaming,
		epoch: 0,
		requestRender: () => S(),
		frames: /* @__PURE__ */ new Set(),
		root: i
	}, v = new m({
		flexDirection: "column",
		gap: t.space.l,
		flexShrink: 0,
		width: "100%"
	});
	i.add(v);
	let y = new ee();
	y.add(i);
	let b = new pe(_, v, () => ({}));
	function x() {
		if (f) return;
		let { view: e, tree: t } = r.render(a, o);
		l = t, _.view = e, _.isStreaming = e.isStreaming, b.set(t.root), u || (u = !0, h = r.subscribe(() => {
			_.epoch++, S();
		}), r.mount()), r.commit();
	}
	function S() {
		p || f || (p = !0, queueMicrotask(() => {
			p = !1, x();
		}));
	}
	return {
		object: y,
		panel: i,
		edit(e, t) {
			c === null && (c = a ?? "");
			let n = t ? e.slice(0, e.lastIndexOf("\n") + 1) : e, r = n.trim() ? s(c, n) : c;
			return t || (c = null), a = r, o = t, x(), r;
		},
		program: () => a,
		tree: () => l,
		update(e, t) {
			c = null, a = e, o = t, x();
		},
		view: () => _.view,
		setToolProvider(e) {
			n = e, S();
		},
		tick(e) {
			for (let t of _.frames) t(e) === !1 && _.frames.delete(t);
			i.update(e);
		},
		retry() {
			r.retry();
		},
		dispose() {
			f || (f = !0, h(), _.frames.clear(), r.unmount(), b.clear(), A(i), y.removeFromParent());
		}
	};
}
// src/types.ts
function j(e) {
	return e;
}
// src/components/kit.ts
function M(e, t) {
	let n = {
		color: e.color.text,
		wordBreak: "break-word",
		lineHeight: "140%"
	};
	switch (t) {
		case "small": return {
			...n,
			fontSize: e.font.s,
			color: e.color.muted
		};
		case "small-heavy": return {
			...n,
			fontSize: e.font.s,
			fontWeight: "semi-bold"
		};
		case "large": return {
			...n,
			fontSize: e.font.l
		};
		case "large-heavy": return {
			...n,
			fontSize: e.font.xl,
			fontWeight: "bold",
			lineHeight: "120%"
		};
		case "title": return {
			...n,
			fontSize: e.font.l,
			fontWeight: "bold",
			lineHeight: "125%"
		};
		case "subtitle": return {
			...n,
			fontSize: e.font.s,
			color: e.color.muted
		};
		case "label": return {
			...n,
			fontSize: e.font.s,
			fontWeight: "medium"
		};
		case "mono": return {
			...n,
			fontSize: e.font.s,
			color: e.color.text
		};
		default: return {
			...n,
			fontSize: e.font.m
		};
	}
}
function Se(e, t, n = "", r = {}) {
	return new y({
		...M(e, t),
		text: n,
		...r
	});
}
var N = class {
	theme;
	object;
	value;
	role;
	constructor(e, t, n = "", r = {}) {
		this.theme = e, this.role = t, this.value = n, this.object = Se(e, t, n, r);
	}
	set(e, t = this.role) {
		let n = e == null ? "" : String(e);
		t !== this.role && (this.role = t, this.object.setProperties(M(this.theme, t))), n !== this.value && this.object.setProperties({ text: this.value = n }), this.object.setProperties({ display: n ? "flex" : "none" });
	}
};
function Ce(e, t = "card", n = {}) {
	return new m({
		...we(e, t),
		...n
	});
}
function we(e, t) {
	return t === "clear" ? {
		backgroundColor: void 0,
		borderWidth: 0,
		padding: 0,
		transformTranslateZ: 0,
		borderRadius: 0
	} : t === "sunk" ? {
		backgroundColor: e.color.sunk,
		borderWidth: 0,
		padding: e.space.l,
		borderRadius: e.radius.m,
		transformTranslateZ: 0
	} : {
		backgroundColor: e.color.surface,
		borderWidth: 1,
		borderColor: e.color.border,
		padding: e.space.l,
		borderRadius: e.radius.m,
		transformTranslateZ: e.lift.card
	};
}
var Te = {
	"extra-small": {
		height: 26,
		paddingX: 8,
		font: "xs"
	},
	small: {
		height: 32,
		paddingX: 12,
		font: "s"
	},
	medium: {
		height: 40,
		paddingX: 16,
		font: "m"
	},
	large: {
		height: 48,
		paddingX: 22,
		font: "l"
	}
};
function P(e, t, n = !1, r = "medium", i = !1) {
	let a = Te[r] ?? Te.medium, o = n ? e.color.danger : e.color.accent, s = {
		height: a.height,
		paddingX: a.paddingX,
		borderRadius: e.radius.s,
		alignItems: "center",
		justifyContent: "center",
		flexDirection: "row",
		gap: 6,
		cursor: i ? "default" : "pointer",
		opacity: i ? .5 : 1,
		transformTranslateZ: e.lift.control,
		fontSize: e.font[a.font],
		fontWeight: "semi-bold",
		borderWidth: 1
	};
	return t === "primary" ? {
		...s,
		backgroundColor: o,
		borderColor: o,
		color: e.color.accentText,
		hover: i ? {} : { opacity: .88 },
		active: i ? {} : { transformTranslateZ: 0 }
	} : t === "secondary" ? {
		...s,
		backgroundColor: e.color.surface,
		borderColor: e.color.border,
		color: n ? e.color.danger : e.color.text,
		hover: i ? {} : { backgroundColor: e.color.sunk },
		active: i ? {} : { transformTranslateZ: 0 }
	} : {
		...s,
		backgroundColor: void 0,
		borderWidth: 0,
		color: n ? e.color.danger : e.color.accent,
		hover: i ? {} : { backgroundColor: e.color.sunk }
	};
}
function Ee(e, t) {
	return (n) => {
		n?.stopPropagation?.(), e() && t();
	};
}
function F(e, t) {
	if (!(e.partial || typeof t != "string")) return /^(https?:|data:|blob:|\/|\.\.?\/)/.test(t) ? t : void 0;
}
// src/components/fallback.ts
function De(e) {
	return j((t) => {
		let n = new m({
			flexDirection: "column",
			gap: t.theme.space.s,
			padding: t.theme.space.m,
			borderWidth: 1,
			borderColor: t.theme.color.border,
			borderRadius: t.theme.radius.s
		}), r = new N(t.theme, "small", e), i = new N(t.theme, "body"), o = new m({
			flexDirection: "column",
			gap: t.theme.space.s
		});
		n.add(r.object, i.object, o);
		let s = t.slot(o);
		return {
			object: n,
			update(e) {
				let t = [], n = [];
				for (let r of Object.values(e)) typeof r == "string" || typeof r == "number" ? t.push(String(r)) : (a(r) || Array.isArray(r) && r.some((e) => a(e) || Array.isArray(e))) && n.push(r);
				i.set(t.join(" · ")), s.set(n);
			}
		};
	});
}
// src/library/generated/_shared/icons/categoryFallbacks.ts
var Oe = {
	accessibility: "accessibility",
	account: "user",
	animals: "cat",
	arrows: "arrow-right",
	brands: "box",
	buildings: "building",
	charts: "chart-line",
	communication: "message-square",
	connectivity: "wifi",
	cursors: "mouse-pointer",
	design: "palette",
	development: "code",
	devices: "smartphone",
	emoji: "smile",
	files: "file",
	finance: "dollar-sign",
	"food-beverage": "cooking-pot",
	gaming: "gamepad",
	home: "house",
	layout: "layout",
	mail: "mail",
	math: "calculator",
	medical: "heart-pulse",
	multimedia: "music",
	nature: "tree-pine",
	navigation: "map-pin",
	notifications: "bell",
	people: "users",
	photography: "camera",
	science: "microscope",
	seasons: "sun",
	security: "shield",
	shapes: "circle",
	shopping: "shopping-cart",
	social: "share-2",
	sports: "trophy",
	sustainability: "leaf",
	text: "type",
	time: "clock",
	tools: "wrench",
	transportation: "car",
	travel: "plane",
	weather: "cloud"
}, ke = {
	accessibility: "person-arms-spread",
	"activity-square": "pulse",
	activity: "pulse",
	"air-vent": "wind",
	"alarm-check": "alarm",
	"alarm-clock-check": "alarm",
	"alarm-clock-minus": "alarm",
	"alarm-clock-off": "alarm",
	"alarm-clock-plus": "alarm",
	"alarm-clock": "alarm",
	"alarm-minus": "alarm",
	"alarm-plus": "alarm",
	"alarm-smoke": "alarm",
	album: "camera-plus",
	"alert-circle": "warning-circle",
	"alert-octagon": "warning-octagon",
	"alert-triangle": "warning",
	"align-center": "text-align-center",
	"align-end-horizontal": "arrows-in-line-horizontal",
	"align-end-vertical": "arrows-in-line-horizontal",
	"align-horizontal-distribute-center": "arrows-in-line-horizontal",
	"align-horizontal-distribute-end": "arrows-in-line-horizontal",
	"align-horizontal-distribute-start": "arrows-in-line-horizontal",
	"align-horizontal-justify-center": "arrows-in-line-horizontal",
	"align-horizontal-justify-end": "arrows-in-line-horizontal",
	"align-horizontal-justify-start": "arrows-in-line-horizontal",
	"align-horizontal-space-around": "arrows-in-line-horizontal",
	"align-horizontal-space-between": "arrows-in-line-horizontal",
	"align-justify": "arrows-in-line-horizontal",
	"align-left": "text-align-left",
	"align-right": "text-align-right",
	"align-start-horizontal": "arrows-in-line-horizontal",
	"align-start-vertical": "arrows-in-line-horizontal",
	"align-vertical-distribute-center": "arrows-in-line-horizontal",
	"align-vertical-distribute-end": "arrows-in-line-horizontal",
	"align-vertical-distribute-start": "arrows-in-line-horizontal",
	"align-vertical-justify-center": "arrows-in-line-horizontal",
	"align-vertical-justify-end": "arrows-in-line-horizontal",
	"align-vertical-justify-start": "arrows-in-line-horizontal",
	"align-vertical-space-around": "arrows-in-line-horizontal",
	"align-vertical-space-between": "arrows-in-line-horizontal",
	"app-window-mac-minus": "app-window",
	"app-window-mac-plus": "app-window",
	"app-window-mac-x": "app-window",
	"app-window-mac": "app-window",
	"app-window-minus": "app-window",
	"app-window-plus": "app-window",
	"app-window-x": "app-window",
	apple: "orange-slice",
	"archive-arrow-down": "archive",
	"archive-arrow-up": "archive",
	"archive-restore": "archive",
	"archive-x": "archive",
	"area-chart": "chart-line-up",
	"arrow-big-down-dash": "arrow-down",
	"arrow-big-down": "arrow-down",
	"arrow-big-left-dash": "arrow-left",
	"arrow-big-left": "arrow-left",
	"arrow-big-right-dash": "arrow-right",
	"arrow-big-right": "arrow-right",
	"arrow-big-up-dash": "arrow-up",
	"arrow-big-up": "arrow-up",
	"arrow-down-0-1": "arrow-down",
	"arrow-down-01": "arrow-down",
	"arrow-down-1-0": "arrow-down",
	"arrow-down-10": "arrow-down",
	"arrow-down-a-z": "arrow-down",
	"arrow-down-az": "arrow-down",
	"arrow-down-circle": "arrow-circle-down",
	"arrow-down-from-line": "arrow-down",
	"arrow-down-left-from-circle": "arrow-down-left",
	"arrow-down-left-from-square": "arrow-down-left",
	"arrow-down-left-square": "arrow-square-down-left",
	"arrow-down-narrow-wide": "arrow-down",
	"arrow-down-right-from-circle": "arrow-down-right",
	"arrow-down-right-from-square": "arrow-down-right",
	"arrow-down-right-square": "arrow-square-down-right",
	"arrow-down-square": "arrow-square-down",
	"arrow-down-to-dot": "arrow-down",
	"arrow-down-to-line": "arrow-down",
	"arrow-down-up": "arrow-down",
	"arrow-down-wide-narrow": "arrow-down",
	"arrow-down-z-a": "arrow-down",
	"arrow-down-za": "arrow-down",
	"arrow-left-circle": "arrow-circle-left",
	"arrow-left-from-line": "arrow-left",
	"arrow-left-right": "arrow-left",
	"arrow-left-square": "arrow-square-left",
	"arrow-left-to-line": "arrow-left",
	"arrow-right-circle": "arrow-circle-right",
	"arrow-right-from-line": "arrow-right",
	"arrow-right-left": "arrow-right",
	"arrow-right-square": "arrow-square-right",
	"arrow-right-to-line": "arrow-right",
	"arrow-up-0-1": "arrow-up",
	"arrow-up-01": "arrow-up",
	"arrow-up-1-0": "arrow-up",
	"arrow-up-10": "arrow-up",
	"arrow-up-a-z": "arrow-up",
	"arrow-up-az": "arrow-up",
	"arrow-up-circle": "arrow-circle-up",
	"arrow-up-down": "arrow-up",
	"arrow-up-from-dot": "arrow-up",
	"arrow-up-from-line": "arrow-up",
	"arrow-up-left-from-circle": "arrow-up-left",
	"arrow-up-left-from-square": "arrow-up-left",
	"arrow-up-left-square": "arrow-square-up-left",
	"arrow-up-narrow-wide": "arrow-up",
	"arrow-up-right-from-circle": "arrow-up-right",
	"arrow-up-right-from-square": "arrow-up-right",
	"arrow-up-right-square": "arrow-square-up-right",
	"arrow-up-square": "arrow-square-up",
	"arrow-up-to-line": "arrow-up",
	"arrow-up-wide-narrow": "arrow-up",
	"arrow-up-z-a": "arrow-up",
	"arrow-up-za": "arrow-up",
	"arrows-from-axis-dashed-horizontal": "export",
	"arrows-from-axis-dashed-vertical": "export",
	"arrows-from-axis-horizontal": "export",
	"arrows-from-axis-vertical": "export",
	"arrows-to-axis-dashed-horizontal": "export",
	"arrows-to-axis-dashed-vertical": "export",
	"arrows-to-axis-horizontal": "export",
	"arrows-to-axis-vertical": "export",
	"arrows-up-from-line": "export",
	"asterisk-square": "asterisk",
	"at-sign": "at",
	"audio-lines-off": "cassette-tape",
	"audio-lines-x": "cassette-tape",
	"audio-lines": "cassette-tape",
	"audio-waveform": "cassette-tape",
	award: "medal-military",
	"badge-alert": "seal",
	"badge-cent": "seal",
	"badge-check": "seal-check",
	"badge-dollar-sign": "currency-circle-dollar",
	"badge-euro": "seal",
	"badge-exclamation-point": "seal",
	"badge-help": "question",
	"badge-indian-rupee": "seal",
	"badge-info": "seal",
	"badge-japanese-yen": "seal",
	"badge-minus": "seal",
	"badge-percent": "seal-percent",
	"badge-plus": "seal",
	"badge-pound-sterling": "seal",
	"badge-question-mark": "seal",
	"badge-russian-ruble": "seal",
	"badge-swiss-franc": "seal",
	"badge-turkish-lira": "seal",
	"badge-x": "seal",
	badge: "seal",
	"baggage-claim": "bag",
	"ball-wave": "cricket",
	ban: "prohibit",
	"banknote-arrow-down": "money",
	"banknote-arrow-up": "money",
	"banknote-check": "money",
	"banknote-x": "money",
	banknote: "money",
	"bar-chart-2": "chart-bar",
	"bar-chart-3": "chart-bar",
	"bar-chart-4": "chart-bar",
	"bar-chart-big": "chart-bar",
	"bar-chart-horizontal-big": "chart-bar-horizontal",
	"bar-chart-horizontal": "chart-bar-horizontal",
	"bar-chart": "chart-bar",
	bath: "bathtub",
	"battery-exclamation-point": "battery-full",
	battery: "battery-full",
	beaker: "flask",
	"bed-double": "bed",
	"bed-single": "bed",
	"beef-off": "hamburger",
	beef: "hamburger",
	"beer-off": "beer-stein",
	beer: "beer-stein",
	"bell-check": "bell",
	"bell-dot": "bell",
	"bell-electric": "bell",
	"bell-minus": "bell",
	"bell-off": "bell-slash",
	"bell-plus": "bell",
	"bell-ring": "bell-ringing",
	"big-wave": "hand-waving",
	bike: "bicycle",
	bitcoin: "currency-btc",
	blocks: "cube",
	"bluetooth-off": "bluetooth",
	"bluetooth-searching": "bluetooth",
	bold: "text-b",
	"bone-fracture": "bone",
	"book-a": "book",
	"book-alert": "book",
	"book-audio": "book",
	"book-check": "book",
	"book-copy": "book",
	"book-dashed": "book",
	"book-down": "book",
	"book-exclamation-point": "book",
	"book-headphones": "book",
	"book-heart": "book",
	"book-image": "book",
	"book-key": "book",
	"book-lock": "book",
	"book-marked": "book",
	"book-minus": "book",
	"book-open-check": "book-open",
	"book-plus": "book",
	"book-search": "book",
	"book-template": "book",
	"book-text": "book",
	"book-type": "book",
	"book-up-2": "book",
	"book-up": "book",
	"book-user": "book",
	"book-x": "book",
	"bookmark-check": "bookmark",
	"bookmark-minus": "bookmark",
	"bookmark-off": "bookmark",
	"bookmark-plus": "bookmark",
	"bookmark-x": "bookmark",
	"bot-check": "robot",
	"bot-message-square": "robot",
	"bot-minus": "robot",
	"bot-off": "robot",
	"bot-plus": "robot",
	"bot-x": "robot",
	bot: "robot",
	"bottle-wine": "hand-soap",
	"box-dashed": "cube",
	"box-select": "cube",
	box: "cube",
	"boxes-linked": "cube",
	boxes: "cube",
	"braces-sigma": "brackets-curly",
	braces: "brackets-curly",
	brackets: "brackets-square",
	"brain-circuit": "brain",
	"brain-cog": "brain",
	"brain-off": "brain",
	"briefcase-business": "briefcase",
	"briefcase-conveyor-belt": "briefcase",
	"briefcase-medical": "briefcase",
	"briefcase-plus": "briefcase",
	"broom-sparkles": "broom",
	"bug-off": "bug",
	"bug-play": "bug",
	"bug-stop": "bug",
	"bug-x": "bug",
	"building-2": "buildings",
	"building-complex-plus": "building",
	"building-complex": "building",
	"bus-front": "bus",
	"cake-slice": "cake",
	"calendar-1": "calendar-blank",
	"calendar-arrow-down": "calendar-blank",
	"calendar-arrow-left": "calendar-blank",
	"calendar-arrow-right": "calendar-blank",
	"calendar-arrow-up": "calendar-blank",
	"calendar-check-2": "calendar-check",
	"calendar-chevrons-left": "calendar-blank",
	"calendar-chevrons-right": "calendar-blank",
	"calendar-clock": "calendar-blank",
	"calendar-cog": "calendar-blank",
	"calendar-days": "calendar",
	"calendar-fold": "calendar-blank",
	"calendar-minus-2": "calendar-minus",
	"calendar-off": "calendar-blank",
	"calendar-plus-2": "calendar-plus",
	"calendar-range": "calendar-blank",
	"calendar-rss": "calendar-blank",
	"calendar-search": "calendar-blank",
	"calendar-sync": "calendar-blank",
	"calendar-x-2": "calendar-x",
	calendar: "calendar-blank",
	"camera-off": "camera",
	"car-front": "car",
	"car-taxi-front": "taxi",
	"card-sim": "sim-card",
	"cctv-off": "security-camera",
	cctv: "security-camera",
	"chart-area": "chart-line-up",
	"chart-bar-big": "chart-bar-horizontal",
	"chart-bar-decreasing": "chart-bar-horizontal",
	"chart-bar-increasing": "chart-bar-horizontal",
	"chart-bar-stacked": "chart-bar-horizontal",
	"chart-bar": "chart-bar-horizontal",
	"chart-column-big": "chart-bar",
	"chart-column-decreasing": "chart-bar",
	"chart-column-increasing": "chart-bar",
	"chart-column-stacked": "chart-bar",
	"chart-column": "chart-bar",
	"check-check": "check",
	"check-circle-2": "check-circle",
	"check-line": "check",
	"check-square-2": "check-square",
	cherry: "cherries",
	"chess-bishop": "castle-turret",
	"chess-king": "castle-turret",
	"chess-knight": "castle-turret",
	"chess-pawn": "castle-turret",
	"chess-queen": "castle-turret",
	"chess-rook": "castle-turret",
	"chevron-down-circle": "caret-circle-down",
	"chevron-down-square": "caret-down",
	"chevron-down": "caret-down",
	"chevron-first": "caret-circle-double-down",
	"chevron-last": "caret-circle-double-down",
	"chevron-left-circle": "caret-circle-left",
	"chevron-left-square": "caret-left",
	"chevron-left": "caret-left",
	"chevron-right-circle": "caret-circle-right",
	"chevron-right-square": "caret-right",
	"chevron-right": "caret-right",
	"chevron-up-circle": "caret-circle-up",
	"chevron-up-square": "caret-up",
	"chevron-up": "caret-up",
	"chevrons-down-up-offset": "caret-double-down",
	"chevrons-down-up": "caret-double-down",
	"chevrons-down": "caret-double-down",
	"chevrons-left-right-ellipsis": "caret-double-left",
	"chevrons-left-right": "caret-double-left",
	"chevrons-left": "caret-double-left",
	"chevrons-right-left-offset": "caret-double-right",
	"chevrons-right-left": "caret-double-right",
	"chevrons-right": "caret-double-right",
	"chevrons-up-down": "caret-double-up",
	"chevrons-up": "caret-double-up",
	"cigarette-off": "cigarette",
	"circle-alert": "warning-circle",
	"circle-arrow-down-left-exit": "circle",
	"circle-arrow-down-right-exit": "circle",
	"circle-arrow-down": "arrow-circle-down",
	"circle-arrow-left": "arrow-circle-left",
	"circle-arrow-out-down-left": "circle",
	"circle-arrow-out-down-right": "circle",
	"circle-arrow-out-up-left": "circle",
	"circle-arrow-out-up-right": "circle",
	"circle-arrow-right": "arrow-circle-right",
	"circle-arrow-up-left-exit": "circle",
	"circle-arrow-up-right-exit": "circle",
	"circle-arrow-up": "arrow-circle-up",
	"circle-bounce": "circle",
	"circle-check-big": "check-circle",
	"circle-check": "check-circle",
	"circle-chevron-down": "caret-circle-down",
	"circle-chevron-left": "caret-circle-left",
	"circle-chevron-right": "caret-circle-right",
	"circle-chevron-up": "caret-circle-up",
	"circle-chevrons-down": "caret-circle-double-down",
	"circle-chevrons-left": "caret-circle-double-left",
	"circle-chevrons-right": "caret-circle-double-right",
	"circle-chevrons-up": "caret-circle-double-up",
	"circle-dashed-check": "circle-dashed",
	"circle-divide": "circle",
	"circle-dollar-sign": "currency-circle-dollar",
	"circle-dot-dashed": "record",
	"circle-dot": "record",
	"circle-ellipsis": "circle",
	"circle-equal": "circle",
	"circle-euro": "circle",
	"circle-exclamation-point": "circle",
	"circle-fading-arrow-up": "circle",
	"circle-fading-check": "circle",
	"circle-fading-play": "circle",
	"circle-fading-plus": "circle",
	"circle-gauge": "circle",
	"circle-help": "question",
	"circle-letter-a": "circle",
	"circle-letter-b": "circle",
	"circle-letter-c": "circle",
	"circle-letter-d": "circle",
	"circle-letter-e": "circle",
	"circle-letter-f": "circle",
	"circle-letter-g": "circle",
	"circle-letter-h": "letter-circle-h",
	"circle-letter-i": "circle",
	"circle-letter-j": "circle",
	"circle-letter-k": "circle",
	"circle-letter-l": "circle",
	"circle-letter-m": "circle",
	"circle-letter-n": "circle",
	"circle-letter-o": "circle",
	"circle-letter-p-off": "circle",
	"circle-letter-p": "letter-circle-p",
	"circle-letter-q": "circle",
	"circle-letter-r": "circle",
	"circle-letter-s": "circle",
	"circle-letter-t": "circle",
	"circle-letter-u": "circle",
	"circle-letter-v": "letter-circle-v",
	"circle-letter-w": "circle",
	"circle-letter-x": "circle",
	"circle-letter-y": "circle",
	"circle-letter-z": "circle",
	"circle-list": "circle",
	"circle-minus": "minus-circle",
	"circle-off": "circle",
	"circle-parking-off": "circle",
	"circle-parking": "circle",
	"circle-pause": "pause-circle",
	"circle-percent": "circle",
	"circle-person-arms-spread": "circle",
	"circle-pile": "circle",
	"circle-play": "play-circle",
	"circle-plus": "plus-circle",
	"circle-pound-sterling": "circle",
	"circle-power": "circle",
	"circle-question-mark": "circle",
	"circle-slash-2": "prohibit",
	"circle-slash": "prohibit",
	"circle-slashed": "circle",
	"circle-small": "circle",
	"circle-speed-lines": "circle",
	"circle-star": "circle",
	"circle-stop": "stop-circle",
	"circle-user-round": "user-circle",
	"circle-user": "user-circle",
	"circle-x": "x-circle",
	"circuit-board": "circuitry",
	citrus: "orange",
	clapperboard: "film-slate",
	"clipboard-check": "clipboard-text",
	"clipboard-clock": "clipboard",
	"clipboard-copy": "clipboard",
	"clipboard-edit": "clipboard",
	"clipboard-list": "clipboard-text",
	"clipboard-minus": "clipboard",
	"clipboard-paste": "clipboard",
	"clipboard-pen-line": "clipboard",
	"clipboard-pen": "clipboard",
	"clipboard-plus": "clipboard",
	"clipboard-signature": "clipboard",
	"clipboard-type": "clipboard",
	"clipboard-x": "clipboard",
	"clock-1": "clock",
	"clock-10": "clock",
	"clock-11": "clock",
	"clock-12": "clock",
	"clock-2": "clock",
	"clock-3": "clock",
	"clock-4": "clock",
	"clock-5": "clock",
	"clock-6": "clock",
	"clock-7": "clock",
	"clock-8": "clock",
	"clock-9": "clock",
	"clock-alert": "clock",
	"clock-arrow-down": "clock",
	"clock-arrow-left": "clock",
	"clock-arrow-right": "clock",
	"clock-arrow-up": "clock",
	"clock-check": "clock",
	"clock-exclamation-point": "clock",
	"clock-fading": "clock",
	"clock-plus": "clock",
	"closed-caption": "calendar-x",
	"cloud-alert": "cloud-warning",
	"cloud-backup": "cloud",
	"cloud-cog": "cloud",
	"cloud-download": "cloud-arrow-down",
	"cloud-drizzle": "cloud",
	"cloud-exclamation-point": "cloud",
	"cloud-hail": "cloud",
	"cloud-moon-rain": "cloud-moon",
	"cloud-off": "cloud-slash",
	"cloud-rain-wind": "cloud-rain",
	"cloud-sun-rain": "cloud-sun",
	"cloud-sync": "cloud",
	"cloud-upload": "cloud-arrow-up",
	cloudy: "cloud",
	"code-2": "code",
	"code-square": "code",
	"code-xml": "code",
	cog: "gear",
	"columns-2-plus-left": "columns-plus-left",
	"columns-2-plus-right": "columns-plus-right",
	"columns-2": "columns",
	"columns-3-cog": "columns",
	"columns-3": "columns",
	"columns-4": "columns",
	"columns-settings": "columns",
	combine: "arrows-merge",
	component: "diamonds-four",
	computer: "circuitry",
	"concierge-bell": "call-bell",
	cone: "ice-cream",
	construction: "axe",
	"contact-2": "address-book",
	"contact-round": "address-book",
	contact: "address-book",
	contrast: "circle-half",
	"copy-check": "copy",
	"copy-minus": "copy",
	"copy-plus": "copy",
	"copy-slash": "copy",
	"copy-x": "copy",
	"corner-down-right": "arrow-elbow-down-right",
	"cpu-ai": "cpu",
	"credit-card-check": "credit-card",
	"credit-card-minus": "credit-card",
	"credit-card-plus": "credit-card",
	"credit-card-reader": "credit-card",
	"credit-card-x": "credit-card",
	croissant: "bread",
	"cup-soda": "beer-bottle",
	"curly-braces": "brackets-curly",
	currency: "coin",
	"database-arrow-down": "database",
	"database-arrow-up": "database",
	"database-backup": "database",
	"database-check": "database",
	"database-cog": "database",
	"database-minus": "database",
	"database-plus": "database",
	"database-search": "database",
	"database-x": "database",
	"database-zap": "database",
	delete: "backspace",
	dessert: "cake",
	"diamond-minus": "diamond",
	"diamond-percent": "diamond",
	"diamond-plus": "diamond",
	"dice-5": "dice-five",
	dices: "dice-five",
	"disc-2": "disc",
	"disc-3": "disc",
	"disc-album": "disc",
	"divide-circle": "divide",
	"divide-square": "divide",
	"dna-off": "dna",
	"dollar-sign": "currency-dollar",
	"door-closed-cog": "door",
	"door-closed-locked": "door",
	"door-closed-package": "door",
	"door-closed": "door",
	"door-stairwell": "door",
	"dot-square": "dot",
	"download-cloud": "download-simple",
	download: "download-simple",
	"drafting-compass": "pencil-ruler",
	drill: "screwdriver",
	"droplet-off": "drop",
	droplet: "drop",
	droplets: "drop",
	dumbbell: "barbell",
	"ear-off": "ear",
	"earth-lock": "globe-hemisphere-west",
	earth: "globe-hemisphere-west",
	"edit-2": "pencil-simple",
	"edit-3": "pencil-simple-line",
	edit: "pencil-simple",
	"egg-fried": "egg",
	"egg-off": "egg",
	"ellipsis-vertical": "dots-three-vertical",
	ellipsis: "dots-three",
	"ethernet-port": "network",
	euro: "currency-eur",
	"ev-charger": "charging-station",
	expand: "arrows-out-simple",
	"external-link": "arrow-square-out",
	"eye-dashed": "eye",
	"eye-off": "eye-slash",
	"face-angry": "lego-smiley",
	"face-expressionless": "lego-smiley",
	"face-grinning": "lego-smiley",
	"face-neutral": "lego-smiley",
	"face-slightly-frowning": "lego-smiley",
	"face-slightly-smiling-plus": "lego-smiley",
	"face-slightly-smiling": "lego-smiley",
	faucet: "bathtub",
	"file-audio-2": "file-audio",
	"file-axis-3-d": "file",
	"file-axis-3d": "file",
	"file-badge-2": "file",
	"file-badge": "file",
	"file-bar-chart-2": "file",
	"file-bar-chart": "file",
	"file-box": "file",
	"file-braces-corner": "file",
	"file-braces": "file",
	"file-chart-column-increasing": "file",
	"file-chart-column": "file",
	"file-chart-line": "file",
	"file-chart-pie": "file",
	"file-check-2": "file",
	"file-check-corner": "file",
	"file-check": "file",
	"file-clock": "file",
	"file-code-2": "file-code",
	"file-code-corner": "file-code",
	"file-cog-2": "file",
	"file-cog": "file",
	"file-database": "file",
	"file-diff": "file",
	"file-digit": "file",
	"file-down": "file",
	"file-edit": "file",
	"file-exclamation-point": "file",
	"file-headphone": "file",
	"file-heart": "file",
	"file-input": "file",
	"file-json-2": "file",
	"file-json": "file",
	"file-key-2": "file",
	"file-key": "file",
	"file-line-chart": "file",
	"file-lock-2": "file-lock",
	"file-minus-2": "file-minus",
	"file-minus-corner": "file-minus",
	"file-music": "file",
	"file-output": "file",
	"file-pen-line": "file",
	"file-pen": "file",
	"file-pie-chart": "file",
	"file-play": "file",
	"file-plus-2": "file-plus",
	"file-plus-corner": "file-plus",
	"file-question-mark": "file",
	"file-question": "file",
	"file-scan": "file",
	"file-search-2": "file-magnifying-glass",
	"file-search-corner": "file-magnifying-glass",
	"file-search": "file-magnifying-glass",
	"file-signal": "file",
	"file-signature": "file",
	"file-sliders": "file",
	"file-spreadsheet": "file-xls",
	"file-stack": "file",
	"file-symlink": "file",
	"file-terminal": "file",
	"file-text-sparkles": "file-text",
	"file-type-2": "file",
	"file-type-corner": "file",
	"file-type": "file",
	"file-up": "file",
	"file-user": "file",
	"file-video-2": "file-video",
	"file-video-camera": "file-video",
	"file-volume-2": "file",
	"file-volume": "file",
	"file-warning": "file",
	"file-x-2": "file-x",
	"file-x-corner": "file-x",
	film: "film-strip",
	"filter-x": "funnel",
	filter: "funnel",
	"fingerprint-pattern": "fingerprint",
	"fish-off": "fish",
	"fish-symbol": "fish",
	"flag-off": "flag",
	"flag-triangle-left": "flag",
	"flag-triangle-right": "flag-pennant",
	"flame-kindling": "fire",
	flame: "fire",
	"flashlight-off": "flashlight",
	"flask-conical-off": "flask",
	"flask-conical": "flask",
	"flask-round": "flask",
	"flip-horizontal-2": "flip-horizontal",
	"flip-vertical-2": "flip-vertical",
	"flower-2": "flower-tulip",
	"folder-archive": "folder",
	"folder-bookmark": "folder",
	"folder-check": "folder",
	"folder-clock": "folder",
	"folder-closed": "folder",
	"folder-code": "folder",
	"folder-cog-2": "folder",
	"folder-cog": "folder",
	"folder-dot": "folder",
	"folder-down": "folder",
	"folder-edit": "folder",
	"folder-git-2": "folder",
	"folder-git": "folder",
	"folder-heart": "folder",
	"folder-input": "folder",
	"folder-kanban": "folder",
	"folder-key": "folder",
	"folder-network": "folder",
	"folder-open-dot": "folder-open",
	"folder-output": "folder",
	"folder-pen": "folder",
	"folder-plus-corner": "folder-plus",
	"folder-root": "folder",
	"folder-search-2": "folder",
	"folder-search": "folder",
	"folder-symlink": "folder",
	"folder-sync": "folder",
	"folder-tree": "folder",
	"folder-up": "folder",
	"folder-users": "folder",
	"folder-x": "folder",
	"fork-knife-crossed": "fork-knife",
	"form-input": "table",
	form: "table",
	forward: "arrow-bend-up-right",
	frown: "smiley-sad",
	fuel: "gas-pump",
	fullscreen: "arrows-out",
	"function-square": "function",
	"funnel-plus": "funnel",
	"gallery-horizontal-end": "images",
	"gallery-horizontal": "images",
	"gallery-thumbnails": "image",
	"gallery-vertical-end": "image",
	"gallery-vertical": "image",
	"gamepad-2": "game-controller",
	"gamepad-directional": "game-controller",
	gamepad: "game-controller",
	"gauge-circle": "gauge",
	"git-branch-minus": "git-branch",
	"git-branch-plus": "git-branch",
	"git-commit-horizontal": "git-commit",
	"git-commit-vertical": "git-commit",
	"git-merge-conflict": "git-merge",
	"git-pull-request-arrow": "git-pull-request",
	"git-pull-request-closed": "git-pull-request",
	"git-pull-request-create-arrow": "git-pull-request",
	"git-pull-request-create": "git-pull-request",
	"git-pull-request-draft": "git-pull-request",
	"glass-water": "champagne",
	glasses: "binoculars",
	"globe-2": "globe-hemisphere-west",
	"globe-ban": "globe",
	"globe-check": "globe",
	"globe-clock": "globe",
	"globe-code": "globe",
	"globe-lock": "globe",
	"globe-off": "globe",
	"globe-plus": "globe",
	goal: "soccer-ball",
	"golf-ball": "golf",
	"graph-hub": "graph",
	"graph-path": "graph",
	"graph-ring": "graph",
	"graph-star": "graph",
	"grid-2-x-2-check": "grid-four",
	"grid-2-x-2-plus": "grid-four",
	"grid-2-x-2-x": "grid-four",
	"grid-2-x-2": "grid-four",
	"grid-2x2-check": "grid-four",
	"grid-2x2-plus": "grid-four",
	"grid-2x2-x": "grid-four",
	"grid-2x2": "grid-four",
	"grid-3-x-2": "grid-four",
	"grid-3-x-3-off": "grid-four",
	"grid-3-x-3": "grid-four",
	"grid-3x2": "grid-four",
	"grid-3x3-off": "grid-four",
	"grid-3x3": "grid-four",
	"grid-lines-horizontal": "grid-four",
	"grid-lines-vertical": "grid-four",
	"grid-lines": "grid-four",
	grid: "grid-four",
	groceries: "acorn",
	group: "users",
	"guitar-electric": "guitar",
	"hand-grab": "hand",
	"hand-helping": "hand",
	"hand-metal": "hand",
	"hand-platter": "hand",
	"hand-truck": "hand",
	"hard-drive-download": "hard-drive",
	"hard-drive-upload": "hard-drive",
	"hat-glasses": "baseball-cap",
	haze: "cloud-fog",
	hd: "high-definition",
	"heading-1": "text-h",
	"heading-2": "text-h",
	"heading-3": "text-h",
	"heading-4": "text-h",
	"heading-5": "text-h",
	"heading-6": "text-h",
	heading: "text-h",
	"heart-crack": "heart",
	"heart-handshake": "handshake",
	"heart-minus": "heart",
	"heart-off": "heart",
	"heart-plus": "heart",
	"heart-pulse": "heartbeat",
	"heart-x": "heart",
	"help-circle": "question",
	"hiking-stick": "boot",
	history: "clock-counter-clockwise",
	"hockey-stick": "hockey",
	home: "house",
	"hot-air-balloon": "smiley-melting",
	hotel: "building-office",
	"hourglass-cog": "hourglass",
	"house-arrow-left": "house",
	"house-arrow-right": "house",
	"house-cog": "house",
	"house-crack-ground": "house",
	"house-heart": "house",
	"house-plug": "house",
	"house-plus-center": "house-line",
	"house-plus": "house-line",
	"house-wifi": "house",
	"ice-cream-2": "ice-cream",
	"ice-cream-bowl": "ice-cream",
	"ice-cream-cone": "ice-cream",
	"image-down": "image",
	"image-exclamation-point": "image",
	"image-minus": "image",
	"image-off": "image",
	"image-play": "image",
	"image-plus": "image",
	"image-sparkles": "image",
	"image-up": "image",
	"image-upscale": "image",
	import: "arrow-square-in",
	inbox: "tray",
	"indian-rupee": "currency-inr",
	inspect: "list-magnifying-glass",
	italic: "text-italic",
	"japanese-yen": "currency-jpy",
	"kanban-square-dashed": "kanban",
	"kanban-square": "kanban",
	"key-round": "key",
	"key-square": "key",
	"keyboard-music": "keyboard",
	"keyboard-off": "keyboard",
	"lamp-ceiling": "lamp",
	"lamp-desk": "lamp",
	"lamp-floor": "lamp",
	"lamp-wall-down": "lamp",
	"lamp-wall-up": "lamp",
	landmark: "bank",
	languages: "translate",
	"laptop-2": "laptop",
	"laptop-minimal-check": "laptop",
	"laptop-minimal": "laptop",
	"lasso-select": "lasso",
	laugh: "smiley-wink",
	"layers-2": "stack",
	"layers-3": "stack",
	"layers-arrow-down": "stack",
	"layers-arrow-up": "stack",
	"layers-minus": "stack",
	"layers-plus": "stack",
	layers: "stack",
	"layout-arrow-down": "layout",
	"layout-arrow-right": "layout",
	"layout-dashboard": "squares-four",
	"layout-freeform": "layout",
	"layout-grid-circles": "grid-four",
	"layout-grid-plus": "grid-four",
	"layout-grid": "grid-four",
	"layout-list": "layout",
	"layout-panel-left": "layout",
	"layout-panel-top": "layout",
	"layout-template": "layout",
	"lens-concave": "aperture",
	"lens-convex": "aperture",
	lens: "aperture",
	"letter-a": "envelope",
	"letter-b": "envelope",
	"letter-c": "envelope",
	"letter-d": "envelope",
	"letter-e": "envelope",
	"letter-f": "envelope",
	"letter-g": "envelope",
	"letter-h": "envelope",
	"letter-i": "envelope",
	"letter-j": "envelope",
	"letter-k": "envelope",
	"letter-l": "envelope",
	"letter-m": "envelope",
	"letter-n": "envelope",
	"letter-o": "envelope",
	"letter-p": "envelope",
	"letter-q": "envelope",
	"letter-r": "envelope",
	"letter-s": "envelope",
	"letter-spacing": "envelope",
	"letter-t": "envelope",
	"letter-text": "envelope",
	"letter-u": "envelope",
	"letter-v": "envelope",
	"letter-w": "envelope",
	"letter-x": "envelope",
	"letter-y": "envelope",
	"letter-z": "envelope",
	letters: "mailbox",
	"library-big": "books",
	"library-square": "books",
	library: "books",
	"life-buoy": "lifebuoy",
	"lightbulb-off": "lightbulb-filament",
	"line-chart": "chart-line",
	"line-dot-bottom-vertical": "minus",
	"line-dot-left-horizontal": "minus",
	"line-dot-right-horizontal": "minus",
	"line-dot-top-vertical": "minus",
	"line-height": "minus",
	"line-squiggle": "minus",
	"line-style": "minus",
	"link-2-off": "link",
	"link-2": "link-simple",
	"link-broken": "link",
	"link-horizontal-broken": "link",
	"link-horizontal-off": "link",
	"link-horizontal": "link",
	"link-interlocked": "link",
	"link-off": "link",
	"list-check": "list-bullets",
	"list-chevrons-down-up": "list-bullets",
	"list-chevrons-up-down": "list-bullets",
	"list-clock": "list-bullets",
	"list-collapse": "list-bullets",
	"list-end": "list-bullets",
	"list-filter-plus": "list-bullets",
	"list-filter": "list-bullets",
	"list-indent-decrease": "list-bullets",
	"list-indent-increase": "list-bullets",
	"list-minus": "list-bullets",
	"list-music": "list-bullets",
	"list-ordered": "list-numbers",
	"list-restart": "list-bullets",
	"list-sort-ascending": "list-bullets",
	"list-sort-descending": "list-bullets",
	"list-start": "list-bullets",
	"list-todo": "list-bullets",
	"list-tree": "list-bullets",
	"list-video": "list-bullets",
	"list-x-corner": "list-bullets",
	"list-x": "list-bullets",
	list: "list-bullets",
	"loader-2": "spinner-gap",
	"loader-circle": "spinner-gap",
	"loader-pinwheel": "spinner",
	loader: "spinner",
	"locate-fixed": "crosshair",
	"locate-off": "crosshair",
	locate: "crosshair",
	"location-edit": "gps",
	"lock-keyhole-open": "lock-key",
	"lock-keyhole": "lock-key",
	"log-in": "sign-in",
	"log-out": "sign-out",
	logs: "notebook",
	luggage: "suitcase-rolling",
	"mail-alert": "envelope",
	"mail-badge": "envelope",
	"mail-check": "envelope",
	"mail-clock": "envelope",
	"mail-dot": "envelope",
	"mail-exclamation-point": "envelope",
	"mail-minus": "envelope",
	"mail-open": "envelope-open",
	"mail-pen": "envelope",
	"mail-plus": "envelope",
	"mail-question-mark": "envelope",
	"mail-question": "envelope",
	"mail-search": "envelope",
	"mail-send": "envelope",
	"mail-warning": "envelope",
	"mail-x": "envelope",
	mail: "envelope",
	"map-minus": "map-trifold",
	"map-pin-check-inside": "map-pin",
	"map-pin-check": "map-pin",
	"map-pin-house": "map-pin",
	"map-pin-minus-inside": "map-pin",
	"map-pin-minus": "map-pin",
	"map-pin-off": "map-pin",
	"map-pin-pen": "map-pin",
	"map-pin-plus-inside": "map-pin-plus",
	"map-pin-search": "map-pin",
	"map-pin-x-inside": "map-pin",
	"map-pin-x": "map-pin",
	"map-pinned": "map-trifold",
	"map-plus": "map-trifold",
	map: "map-trifold",
	"mars-stroke": "gender-male",
	mars: "gender-male",
	"maximize-2": "arrows-out",
	maximize: "corners-out",
	"megaphone-off": "megaphone",
	meh: "smiley-meh",
	"memory-stick": "memory",
	"menu-square": "list",
	menu: "list",
	merge: "intersect",
	"message-circle-alert": "chat-circle",
	"message-circle-check": "chat-circle",
	"message-circle-code": "chat-circle",
	"message-circle-dashed-check": "chat-circle",
	"message-circle-dashed": "chat-circle",
	"message-circle-exclamation-point": "chat-circle",
	"message-circle-heart": "chat-circle",
	"message-circle-more": "chat-circle",
	"message-circle-off": "chat-circle",
	"message-circle-plus": "chat-circle",
	"message-circle-question-mark": "chat-circle",
	"message-circle-question": "chat-circle",
	"message-circle-reply": "chat-circle",
	"message-circle-text": "chat-circle-text",
	"message-circle-warning": "chat-circle",
	"message-circle-x": "chat-circle",
	"message-circle": "chat-circle",
	"message-square-alert": "chat",
	"message-square-check": "chat",
	"message-square-code": "chat",
	"message-square-dashed": "chat",
	"message-square-diff": "chat",
	"message-square-dot": "chat",
	"message-square-exclamation-point": "chat",
	"message-square-heart": "chat",
	"message-square-lock": "chat",
	"message-square-more": "chat-dots",
	"message-square-off": "chat",
	"message-square-plus": "chat",
	"message-square-quote": "chat",
	"message-square-reply": "chat",
	"message-square-share": "chat",
	"message-square-text": "chat-text",
	"message-square-warning": "chat",
	"message-square-x": "chat",
	"message-square": "chat",
	"messages-circle": "chats-circle",
	"messages-square": "chats",
	"mic-2": "microphone",
	"mic-audio-lines": "microphone",
	"mic-off": "microphone-slash",
	"mic-signal": "microphone",
	"mic-vocal": "microphone",
	mic: "microphone",
	microchip: "circuitry",
	"milk-off": "pint-glass",
	milk: "pint-glass",
	"minimize-2": "arrows-in",
	minimize: "corners-in",
	"mirror-rectangular": "flip-horizontal",
	"mirror-round": "flip-horizontal",
	"monitor-activity": "monitor",
	"monitor-check": "monitor",
	"monitor-cloud": "monitor",
	"monitor-cog": "monitor",
	"monitor-dot": "monitor",
	"monitor-down": "monitor",
	"monitor-off": "monitor",
	"monitor-pause": "monitor",
	"monitor-pc": "monitor",
	"monitor-smartphone": "devices",
	"monitor-speaker": "monitor",
	"monitor-stop": "monitor",
	"monitor-up": "monitor",
	"monitor-x": "monitor",
	"moon-star": "moon-stars",
	"more-horizontal": "dots-three",
	"more-vertical": "dots-three-vertical",
	motorbike: "motorcycle",
	"mountain-snow": "mountains",
	mountain: "mountains",
	"mouse-left": "mouse",
	"mouse-off": "mouse",
	"mouse-pointer-2-off": "cursor",
	"mouse-pointer-2": "cursor",
	"mouse-pointer-ban": "cursor",
	"mouse-pointer-click": "cursor-click",
	"mouse-pointer-square-dashed": "cursor",
	"mouse-pointer": "cursor",
	"mouse-right": "mouse",
	"move-3-d": "arrows-out-cardinal",
	"move-3d": "arrows-out-cardinal",
	"move-diagonal-2": "arrows-out-cardinal",
	"move-diagonal": "arrows-out-cardinal",
	"move-down-left": "arrows-out-cardinal",
	"move-down-right": "arrows-out-cardinal",
	"move-down": "arrows-out-cardinal",
	"move-horizontal": "arrows-out-cardinal",
	"move-left": "arrows-out-cardinal",
	"move-right": "arrow-right",
	"move-up-left": "arrows-out-cardinal",
	"move-up-right": "arrows-out-cardinal",
	"move-up": "arrows-out-cardinal",
	"move-vertical": "arrows-out-cardinal",
	move: "arrows-out-cardinal",
	"music-2": "music-notes",
	"music-3": "music-note",
	"music-4": "music-note",
	music: "music-note",
	"navigation-2-off": "navigation-arrow",
	"navigation-2": "navigation-arrow",
	"navigation-off": "navigation-arrow",
	"navigation-vertical-off": "navigation-arrow",
	"navigation-vertical": "navigation-arrow",
	navigation: "navigation-arrow",
	nfc: "contactless-payment",
	"non-binary": "gender-intersex",
	"notebook-dot": "notebook",
	"notebook-pen": "notebook",
	"notebook-tabs": "notebook",
	"notebook-text": "notebook",
	"notepad-text-dashed": "notepad",
	"notepad-text": "notepad",
	numbers: "number-circle-eight",
	"nut-off": "nut",
	"octagon-alert": "warning-octagon",
	"octagon-exclamation-point": "octagon",
	"octagon-minus": "octagon",
	"octagon-pause": "octagon",
	"octagon-x": "octagon",
	opacity: "gradient",
	"package-2": "package",
	"package-arrow-bend-up-left": "package",
	"package-check": "package",
	"package-minus": "package",
	"package-open": "package",
	"package-pen": "package",
	"package-plus": "package",
	"package-question-mark": "package",
	"package-search": "package",
	"package-x": "package",
	"paint-gun": "palette",
	"paintbrush-2": "paint-brush",
	"paintbrush-vertical": "paint-brush",
	paintbrush: "paint-brush",
	palmtree: "tree-palm",
	"panels-top-left": "layout",
	"paper-bag": "exam",
	parentheses: "brackets-round",
	"parking-circle-off": "letter-circle-p",
	"parking-circle": "letter-circle-p",
	"party-popper": "balloon",
	"pause-octagon": "pause",
	"pc-case": "computer-tower",
	"pen-box": "pen",
	"pen-line": "pencil-line",
	"pen-off": "pen",
	"pen-square": "pen",
	"pen-tool": "pen-nib",
	"pencil-off": "pencil-simple",
	"pencil-sparkles": "pencil-simple",
	pencil: "pencil-simple",
	"percent-circle": "percent",
	"percent-diamond": "percent",
	"percent-square": "percent",
	"person-cycling": "person",
	"person-ellipse": "person",
	"person-height": "person",
	"person-running": "person",
	"person-sitting": "person",
	"person-standing": "person",
	"person-swimming": "person",
	"person-walking-cane": "person",
	"person-walking-stick": "person",
	"person-walking": "person",
	"person-wheelchair-mobility": "person",
	"person-wheelchair": "person",
	"phone-forwarded": "phone",
	"phone-log": "phone",
	"phone-missed": "phone",
	"phone-off": "phone",
	"pi-square": "pi",
	"picture-in-picture-2": "picture-in-picture",
	"pie-chart": "chart-pie",
	"pilcrow-left": "paragraph",
	"pilcrow-right": "paragraph",
	"pilcrow-square": "paragraph",
	pilcrow: "paragraph",
	"pill-bottle": "pill",
	"plane-landing": "airplane-landing",
	"plane-off": "airplane",
	"plane-takeoff": "airplane-takeoff",
	plane: "airplane",
	"plant-pot": "plant",
	"play-off": "play",
	"play-square": "play",
	"plug-2": "plug",
	"plug-zap-2": "plug",
	"plug-zap": "plug",
	"pocket-knife": "knife",
	podcast: "microphone-stage",
	podium: "lectern",
	"pointer-off": "arrow-arc-left",
	pointer: "arrow-arc-left",
	"pound-sterling": "currency-gbp",
	"power-circle": "power",
	"power-off": "power",
	"power-square": "power",
	"printer-3-d": "printer",
	"printer-3d": "printer",
	"printer-check": "printer",
	"printer-x": "printer",
	puzzle: "puzzle-piece",
	radar: "target",
	radiation: "fallout-shelter",
	"radio-off": "radio",
	"radio-receiver": "radio",
	"radio-tower": "radio",
	ratio: "percent",
	"receipt-cent": "receipt",
	"receipt-euro": "receipt",
	"receipt-indian-rupee": "receipt",
	"receipt-japanese-yen": "receipt",
	"receipt-pound-sterling": "receipt",
	"receipt-russian-ruble": "receipt",
	"receipt-swiss-franc": "receipt",
	"receipt-text": "receipt",
	"receipt-turkish-lira": "receipt",
	"rectangle-circle": "rectangle",
	"rectangle-ellipsis": "rectangle",
	"rectangle-goggles": "rectangle",
	"rectangle-horizontal-play": "rectangle",
	"rectangle-horizontal-plus": "rectangle",
	"rectangle-horizontal": "rectangle",
	"rectangle-landscape-play": "rectangle",
	"rectangle-vertical-arrow-down": "rectangle",
	"rectangle-vertical": "rectangle",
	"redo-2": "arrow-u-up-right",
	"redo-dot": "arrow-clockwise",
	redo: "arrow-clockwise",
	"refresh-ccw-dot": "arrows-counter-clockwise",
	"refresh-ccw": "arrows-counter-clockwise",
	"refresh-cw-off": "arrows-clockwise",
	"refresh-cw": "arrows-clockwise",
	"remove-formatting": "backspace",
	"repeat-1": "repeat",
	"repeat-2": "repeat",
	"repeat-off": "repeat",
	"replace-all": "swap",
	replace: "swap",
	"reply-all": "arrow-bend-double-up-left",
	reply: "arrow-bend-up-left",
	ribbon: "flag-banner",
	road: "road-horizon",
	"robot-arm": "robot",
	"robot-vacuum": "robot",
	"rotate-3-d": "arrow-clockwise",
	"rotate-3d": "arrow-clockwise",
	"rotate-ccw-clock": "arrow-counter-clockwise",
	"rotate-ccw-key": "arrow-counter-clockwise",
	"rotate-ccw-square": "arrow-counter-clockwise",
	"rotate-ccw": "arrow-counter-clockwise",
	"rotate-cw-clock": "arrow-clockwise",
	"rotate-cw-fading-clock": "arrow-clockwise",
	"rotate-cw-square": "arrow-clockwise",
	"rotate-cw": "arrow-clockwise",
	"route-arrow-right": "path",
	"route-off": "path",
	route: "path",
	"rows-2-plus-bottom": "rows-plus-bottom",
	"rows-2-plus-top": "rows-plus-top",
	"rows-2": "rows",
	"rows-3": "rows",
	"rows-4": "rows",
	"ruler-dimension-line": "ruler",
	salad: "bowl-food",
	sandwich: "hamburger",
	"save-all": "floppy-disk",
	"save-check": "floppy-disk",
	"save-off": "floppy-disk",
	"save-pen": "floppy-disk",
	"save-plus": "floppy-disk",
	save: "floppy-disk",
	"scale-3-d": "ruler",
	"scale-3d": "ruler",
	scale: "ruler",
	"scan-barcode": "scan",
	"scan-box": "scan",
	"scan-eye": "scan",
	"scan-face": "scan",
	"scan-heart": "scan",
	"scan-line": "scan",
	"scan-qr-code": "scan",
	"scan-search": "scan",
	"scan-square": "scan",
	"scan-text": "scan",
	"scatter-chart": "chart-scatter",
	"school-2": "student",
	school: "student",
	"scissors-line-dashed": "scissors",
	"scissors-square-dashed-bottom": "scissors",
	"scissors-square": "scissors",
	"screen-share-off": "screencast",
	"screen-share": "screencast",
	"scroll-text": "scroll",
	"search-alert": "magnifying-glass",
	"search-check": "magnifying-glass",
	"search-code": "magnifying-glass",
	"search-exclamation-point": "magnifying-glass",
	"search-slash": "magnifying-glass",
	"search-sparkles": "magnifying-glass",
	"search-x": "magnifying-glass",
	search: "magnifying-glass",
	"send-horizonal": "paper-plane-tilt",
	"send-horizontal": "paper-plane-tilt",
	"send-to-back": "export",
	send: "paper-plane-tilt",
	"server-cog": "hard-drives",
	"server-crash": "hard-drives",
	"server-nas": "hard-drives",
	"server-off": "hard-drives",
	"server-plus": "hard-drives",
	server: "hard-drives",
	"settings-2": "gear-six",
	settings: "gear",
	"share-2": "share-network",
	share: "share-network",
	sheet: "table",
	shell: "terminal",
	"shield-alert": "shield-warning",
	"shield-ban": "shield-slash",
	"shield-close": "shield",
	"shield-cog-corner": "shield",
	"shield-cog": "shield",
	"shield-ellipsis": "shield",
	"shield-exclamation-point": "shield",
	"shield-half": "shield",
	"shield-house": "shield",
	"shield-keyhole": "shield",
	"shield-lock": "shield",
	"shield-minus": "shield",
	"shield-off": "shield",
	"shield-question-mark": "shield",
	"shield-question": "shield",
	"shield-user": "shield",
	"shield-x": "shield",
	"ship-cargo": "boat",
	"ship-wheel": "boat",
	ship: "boat",
	"shopping-basket": "basket",
	"shopping-cart-minus": "shopping-cart",
	"shopping-cart-plus": "shopping-cart",
	"shower-head": "shower",
	"shrimp-off": "shrimp",
	shrink: "arrows-in",
	"sidebar-close": "sidebar",
	"sidebar-open": "sidebar",
	"sigma-square": "sigma",
	"signpost-big": "signpost",
	"siren-off": "siren",
	slice: "bread",
	"sliders-vertical": "sliders",
	"smartphone-charging": "device-mobile",
	"smartphone-nfc": "device-mobile",
	"smartphone-user-round": "device-mobile",
	smartphone: "device-mobile",
	"smile-plus": "smiley",
	smile: "smiley",
	sofa: "couch",
	soup: "bowl-steam",
	space: "alien",
	sparkles: "sparkle",
	speech: "lectern",
	"spell-check-2": "scroll",
	"spell-check": "scroll",
	"split-square-horizontal": "square-split-horizontal",
	"split-square-vertical": "square-split-vertical",
	split: "arrows-out-line-horizontal",
	sprout: "plant",
	"square-activity": "square",
	"square-arrow-down-enter": "square",
	"square-arrow-down-exit": "square",
	"square-arrow-down-left-enter": "square",
	"square-arrow-down-left-exit": "square",
	"square-arrow-down-left": "arrow-square-down-left",
	"square-arrow-down-right-enter": "square",
	"square-arrow-down-right-exit": "square",
	"square-arrow-down-right": "arrow-square-down-right",
	"square-arrow-down": "arrow-square-down",
	"square-arrow-left-enter": "square",
	"square-arrow-left-exit": "square",
	"square-arrow-left": "arrow-square-left",
	"square-arrow-out-down-left": "square",
	"square-arrow-out-down-right": "square",
	"square-arrow-out-up-left": "square",
	"square-arrow-out-up-right": "square",
	"square-arrow-right-enter": "square",
	"square-arrow-right-exit": "square",
	"square-arrow-right": "arrow-square-right",
	"square-arrow-up-enter": "square",
	"square-arrow-up-exit": "square",
	"square-arrow-up-left-enter": "square",
	"square-arrow-up-left-exit": "square",
	"square-arrow-up-left": "arrow-square-up-left",
	"square-arrow-up-right-enter": "square",
	"square-arrow-up-right-exit": "square",
	"square-arrow-up-right": "arrow-square-up-right",
	"square-arrow-up": "arrow-square-up",
	"square-asterisk": "square",
	"square-axis-dashed-horizontal": "square",
	"square-axis-dashed-vertical": "square",
	"square-axis-horizontal": "square",
	"square-axis-vertical": "square",
	"square-bookmark": "square",
	"square-bottom-dashed-scissors": "square",
	"square-centerline-dashed-horizontal": "square",
	"square-centerline-dashed-vertical": "square",
	"square-chart-gantt": "square",
	"square-check-big": "check-square",
	"square-check": "check-square",
	"square-chevron-down": "square",
	"square-chevron-left": "square",
	"square-chevron-right": "square",
	"square-chevron-up": "square",
	"square-chevrons-down": "square",
	"square-chevrons-left": "square",
	"square-chevrons-right": "square",
	"square-chevrons-up": "square",
	"square-code": "square",
	"square-dashed-bottom-code": "selection",
	"square-dashed-bottom": "selection",
	"square-dashed-kanban": "selection",
	"square-dashed-mouse-pointer": "selection",
	"square-dashed-plus": "selection",
	"square-dashed-search": "selection",
	"square-dashed-text": "selection",
	"square-dashed-top-solid": "selection",
	"square-dashed-x-corner": "selection",
	"square-dashed-x": "selection",
	"square-dashed": "selection",
	"square-dimensions": "square",
	"square-divide": "square",
	"square-dot": "square",
	"square-equal": "square",
	"square-exclamation-point": "square",
	"square-function": "square",
	"square-gantt-chart": "square",
	"square-kanban-plus": "square",
	"square-kanban": "square",
	"square-letter-a": "square",
	"square-letter-b": "square",
	"square-letter-c": "square",
	"square-letter-d": "square",
	"square-letter-e": "square",
	"square-letter-f": "square",
	"square-letter-g": "square",
	"square-letter-h": "square",
	"square-letter-i": "square",
	"square-letter-j": "square",
	"square-letter-k": "square",
	"square-letter-l": "square",
	"square-letter-m": "square",
	"square-letter-n": "square",
	"square-letter-o": "square",
	"square-letter-p-off": "square",
	"square-letter-p": "square",
	"square-letter-q": "square",
	"square-letter-r": "square",
	"square-letter-s": "square",
	"square-letter-t": "square",
	"square-letter-u": "square",
	"square-letter-v": "square",
	"square-letter-w": "square",
	"square-letter-x": "square",
	"square-letter-y": "square",
	"square-letter-z": "square",
	"square-library": "square",
	"square-list": "square",
	"square-m": "square",
	"square-menu": "square",
	"square-minus": "minus-square",
	"square-mouse-pointer": "square",
	"square-off": "square",
	"square-padding-bottom": "square",
	"square-padding-horizontal": "square",
	"square-padding-left": "square",
	"square-padding-right": "square",
	"square-padding-top": "square",
	"square-padding-vertical": "square",
	"square-padding": "square",
	"square-parking-off": "square",
	"square-parking": "square",
	"square-pause": "square",
	"square-pen": "note-pencil",
	"square-percent": "square",
	"square-pi": "square",
	"square-pilcrow": "square",
	"square-play": "square",
	"square-plus-corner": "square",
	"square-plus": "plus-square",
	"square-power": "square",
	"square-radical": "square",
	"square-round-corner": "square",
	"square-scissors": "square",
	"square-sigma": "square",
	"square-slash": "square",
	"square-sparkles": "square",
	"square-square": "square",
	"square-stack": "square",
	"square-star": "square",
	"square-stop": "square",
	"square-terminal": "terminal-window",
	"square-text-align-bottom-center": "square",
	"square-text-align-bottom-left": "square",
	"square-text-align-bottom-right": "square",
	"square-text-align-middle-center": "square",
	"square-text-align-middle-left": "square",
	"square-text-align-middle-right": "square",
	"square-text-align-top-center": "square",
	"square-text-align-top-left": "square",
	"square-text-align-top-right": "square",
	"square-text": "square",
	"square-user-round": "user-square",
	"square-user": "user-square",
	"square-x": "x-square",
	"squares-exclude": "grid-four",
	"squares-intersect": "grid-four",
	"squares-subtract": "grid-four",
	"squares-unite": "grid-four",
	"stairs-arrow-down-left": "stairs",
	"stairs-arrow-up-right": "stairs",
	"star-check": "star",
	"star-minus": "star",
	"star-off": "star",
	"star-plus": "star",
	"star-x": "star",
	"sticky-note-check": "note",
	"sticky-note-minus": "note",
	"sticky-note-off": "note",
	"sticky-note-plus": "note",
	"sticky-note-x": "note",
	"sticky-note": "note",
	store: "storefront",
	"stretch-horizontal": "person-arms-spread",
	"stretch-vertical": "person-arms-spread",
	"sun-medium": "sun",
	"sun-moon": "sun-horizon",
	"sun-snow": "sun",
	sunrise: "sun-horizon",
	sunset: "sun-horizon",
	"switch-camera": "power",
	swords: "sword",
	"table-2": "table",
	"table-cells-merge": "table",
	"table-cells-split": "table",
	"table-columns-split": "table",
	"table-config": "table",
	"table-of-contents": "table",
	"table-properties": "table",
	"table-rows-split": "table",
	"table-tennis": "table",
	"tablet-smartphone": "device-tablet",
	tablet: "device-tablet",
	"tag-plus": "tag",
	"tag-x": "tag",
	tags: "tag",
	telescope: "binoculars",
	"tent-tree": "tent",
	"terminal-square": "terminal-window",
	terminal: "terminal-window",
	"test-tube-2": "test-tube",
	"test-tube-diagonal": "test-tube",
	"text-align-end": "article",
	"text-align-justify-center": "text-align-justify",
	"text-align-justify-end": "text-align-justify",
	"text-align-justify-start": "text-align-justify",
	"text-align-start": "article",
	"text-cursor-input": "article",
	"text-cursor": "cursor-text",
	"text-initial": "article",
	"text-pen": "article",
	"text-quote": "article",
	"text-search": "article",
	"text-select": "article",
	"text-selection": "article",
	"text-wrap": "article",
	text: "article",
	theater: "mask-happy",
	"thermometer-snowflake": "thermometer",
	"thermometer-sun": "thermometer",
	"tic-tac-toe": "hash",
	"ticket-check": "ticket",
	"ticket-minus": "ticket",
	"ticket-percent": "ticket",
	"ticket-plus": "ticket",
	"ticket-slash": "ticket",
	"ticket-x": "ticket",
	"timer-off": "timer",
	"timer-reset": "timer",
	"towel-rack": "towel",
	"tower-control": "desktop",
	"train-front-tunnel": "train",
	"train-front": "train",
	"train-high-speed": "train",
	"train-track": "train",
	"tram-front": "tram",
	transgender: "gender-intersex",
	"trash-2": "trash",
	"trash-leaf": "trash",
	"trash-off": "trash",
	"tree-deciduous": "tree",
	"tree-pine": "tree-evergreen",
	trees: "tree",
	"trending-down": "trend-down",
	"trending-up-down": "trend-up",
	"trending-up": "trend-up",
	"triangle-alert": "warning",
	"triangle-exclamation-point": "triangle",
	"triangle-right": "triangle",
	"truck-electric": "truck",
	"tube-lotion": "cylinder",
	"tv-2": "television-simple",
	"tv-minimal-play": "television",
	"tv-minimal": "television",
	tv: "television",
	"type-outline": "text-t",
	type: "text-t",
	"umbrella-off": "umbrella",
	"undo-2": "arrow-u-up-left",
	"undo-dot": "arrow-counter-clockwise",
	undo: "arrow-counter-clockwise",
	university: "chalkboard",
	"unlock-keyhole": "lock-open",
	unlock: "lock-open",
	"upload-cloud": "upload-simple",
	upload: "upload-simple",
	"usb-c-port": "usb",
	"user-2": "user",
	"user-check-2": "user-check",
	"user-circle-2": "user-circle",
	"user-cog-2": "user",
	"user-cog": "user",
	"user-exclamation-point": "user",
	"user-group": "user",
	"user-key": "user",
	"user-lock": "user",
	"user-minus-2": "user-minus",
	"user-pen": "user",
	"user-plus-2": "user-plus",
	"user-round-arrow-left": "user",
	"user-round-check": "user-check",
	"user-round-clock": "clock-user",
	"user-round-cog": "user",
	"user-round-exclamation-point": "user",
	"user-round-group": "user",
	"user-round-key": "user",
	"user-round-minus": "user-minus",
	"user-round-pen": "user",
	"user-round-plus": "user-plus",
	"user-round-search": "user",
	"user-round-shield": "user",
	"user-round-star": "user",
	"user-round-stethoscope": "user",
	"user-round-x": "user",
	"user-round": "user",
	"user-search": "user",
	"user-shield": "user",
	"user-square-2": "user-square",
	"user-star": "user",
	"user-x-2": "user",
	"user-x": "user",
	"users-2": "users",
	"users-collaboration": "users",
	"users-round-collaboration": "users",
	"users-round": "users",
	"utensils-crossed": "fork-knife",
	utensils: "fork-knife",
	"vector-polygon": "bezier-curve",
	"vector-square": "bezier-curve",
	vegan: "letter-circle-v",
	"venus-and-mars": "gender-female",
	venus: "gender-female",
	verified: "seal",
	"vibrate-off": "vibrate",
	"video-off": "video-camera-slash",
	video: "video-camera",
	view: "eye",
	"virus-off": "virus",
	"volume-1": "speaker-low",
	"volume-2": "speaker-high",
	"volume-off": "speaker-low",
	"volume-x": "speaker-x",
	volume: "speaker-low",
	"wallet-2": "wallet",
	"wallet-cards": "wallet",
	"wallet-minimal": "wallet",
	"wand-2": "magic-wand",
	"wand-sparkles": "magic-wand",
	wand: "magic-wand",
	"warehouse-waves": "warehouse",
	"waves-arrow-down": "waves",
	"waves-arrow-up": "waves",
	"waves-horizontal": "waves",
	"waves-ladder": "waves",
	"waves-vertical": "waves",
	"webcam-off": "webcam",
	"wheat-off": "grains",
	wheat: "grains",
	"wifi-cog": "wifi-high",
	"wifi-lock": "wifi-high",
	"wifi-off": "wifi-slash",
	"wifi-pen": "wifi-high",
	"wifi-sync": "wifi-high",
	"wifi-zero": "wifi-high",
	wifi: "wifi-high",
	"wind-arrow-down": "wind",
	"wind-arrow-up": "wind",
	"wine-off": "wine",
	"wrench-off": "wrench",
	"x-line-top": "x",
	"x-octagon": "x",
	"zap-off": "lightning",
	zap: "lightning",
	"zoom-in": "magnifying-glass-plus",
	"zoom-out": "magnifying-glass-minus"
}, Ae = /* @__PURE__ */ new Set(/* @__PURE__ */ "acorn.address-book.address-book-tabs.air-traffic-control.airplane.airplane-in-flight.airplane-landing.airplane-takeoff.airplane-taxiing.airplane-tilt.airplay.alarm.alien.align-bottom.align-bottom-simple.align-center-horizontal.align-center-horizontal-simple.align-center-vertical.align-center-vertical-simple.align-left.align-left-simple.align-right.align-right-simple.align-top.align-top-simple.amazon-logo.ambulance.anchor.anchor-simple.android-logo.angle.angular-logo.aperture.app-store-logo.app-window.apple-logo.apple-podcasts-logo.approximate-equals.archive.armchair.arrow-arc-left.arrow-arc-right.arrow-bend-double-up-left.arrow-bend-double-up-right.arrow-bend-down-left.arrow-bend-down-right.arrow-bend-left-down.arrow-bend-left-up.arrow-bend-right-down.arrow-bend-right-up.arrow-bend-up-left.arrow-bend-up-right.arrow-circle-down.arrow-circle-down-left.arrow-circle-down-right.arrow-circle-left.arrow-circle-right.arrow-circle-up.arrow-circle-up-left.arrow-circle-up-right.arrow-clockwise.arrow-counter-clockwise.arrow-down.arrow-down-left.arrow-down-right.arrow-elbow-down-left.arrow-elbow-down-right.arrow-elbow-left.arrow-elbow-left-down.arrow-elbow-left-up.arrow-elbow-right.arrow-elbow-right-down.arrow-elbow-right-up.arrow-elbow-up-left.arrow-elbow-up-right.arrow-fat-down.arrow-fat-left.arrow-fat-line-down.arrow-fat-line-left.arrow-fat-line-right.arrow-fat-line-up.arrow-fat-lines-down.arrow-fat-lines-left.arrow-fat-lines-right.arrow-fat-lines-up.arrow-fat-right.arrow-fat-up.arrow-left.arrow-line-down.arrow-line-down-left.arrow-line-down-right.arrow-line-left.arrow-line-right.arrow-line-up.arrow-line-up-left.arrow-line-up-right.arrow-right.arrow-square-down.arrow-square-down-left.arrow-square-down-right.arrow-square-in.arrow-square-left.arrow-square-out.arrow-square-right.arrow-square-up.arrow-square-up-left.arrow-square-up-right.arrow-u-down-left.arrow-u-down-right.arrow-u-left-down.arrow-u-left-up.arrow-u-right-down.arrow-u-right-up.arrow-u-up-left.arrow-u-up-right.arrow-up.arrow-up-left.arrow-up-right.arrows-clockwise.arrows-counter-clockwise.arrows-down-up.arrows-horizontal.arrows-in.arrows-in-cardinal.arrows-in-line-horizontal.arrows-in-line-vertical.arrows-in-simple.arrows-left-right.arrows-merge.arrows-out.arrows-out-cardinal.arrows-out-line-horizontal.arrows-out-line-vertical.arrows-out-simple.arrows-split.arrows-vertical.article.article-medium.article-ny-times.asclepius.asterisk.asterisk-simple.at.atom.avocado.axe.baby.baby-carriage.backpack.backspace.bag.bag-simple.balloon.bandaids.bank.barbell.barcode.barn.barricade.baseball.baseball-cap.baseball-helmet.basket.basketball.bathtub.battery-charging.battery-charging-vertical.battery-empty.battery-full.battery-high.battery-low.battery-medium.battery-plus.battery-plus-vertical.battery-vertical-empty.battery-vertical-full.battery-vertical-high.battery-vertical-low.battery-vertical-medium.battery-warning.battery-warning-vertical.beach-ball.beanie.bed.beer-bottle.beer-stein.behance-logo.bell.bell-ringing.bell-simple.bell-simple-ringing.bell-simple-slash.bell-simple-z.bell-slash.bell-z.belt.bezier-curve.bicycle.binary.binoculars.biohazard.bird.blueprint.bluetooth.bluetooth-connected.bluetooth-slash.bluetooth-x.boat.bomb.bone.book.book-bookmark.book-open.book-open-text.book-open-user.bookmark.bookmark-simple.bookmarks.bookmarks-simple.books.boot.boules.bounding-box.bowl-food.bowl-steam.bowling-ball.box-arrow-down.box-arrow-up.boxing-glove.brackets-angle.brackets-curly.brackets-round.brackets-square.brain.brandy.bread.bridge.briefcase.briefcase-metal.broadcast.broom.browser.browsers.bug.bug-beetle.bug-droid.building.building-apartment.building-office.buildings.bulldozer.bus.butterfly.cable-car.cactus.cake.calculator.calendar.calendar-blank.calendar-check.calendar-dot.calendar-dots.calendar-heart.calendar-minus.calendar-plus.calendar-slash.calendar-star.calendar-x.call-bell.camera.camera-plus.camera-rotate.camera-slash.campfire.car.car-battery.car-profile.car-simple.cardholder.cards.cards-three.caret-circle-double-down.caret-circle-double-left.caret-circle-double-right.caret-circle-double-up.caret-circle-down.caret-circle-left.caret-circle-right.caret-circle-up.caret-circle-up-down.caret-double-down.caret-double-left.caret-double-right.caret-double-up.caret-down.caret-left.caret-line-down.caret-line-left.caret-line-right.caret-line-up.caret-right.caret-up.caret-up-down.carrot.cash-register.cassette-tape.castle-turret.cat.cell-signal-full.cell-signal-high.cell-signal-low.cell-signal-medium.cell-signal-none.cell-signal-slash.cell-signal-x.cell-tower.certificate.chair.chalkboard.chalkboard-simple.chalkboard-teacher.champagne.charging-station.chart-bar.chart-bar-horizontal.chart-donut.chart-line.chart-line-down.chart-line-up.chart-pie.chart-pie-slice.chart-polar.chart-scatter.chat.chat-centered.chat-centered-dots.chat-centered-slash.chat-centered-text.chat-circle.chat-circle-dots.chat-circle-slash.chat-circle-text.chat-dots.chat-slash.chat-teardrop.chat-teardrop-dots.chat-teardrop-slash.chat-teardrop-text.chat-text.chats.chats-circle.chats-teardrop.check.check-circle.check-fat.check-square.check-square-offset.checkerboard.checks.cheers.cheese.chef-hat.cherries.church.cigarette.cigarette-slash.circle.circle-dashed.circle-half.circle-half-tilt.circle-notch.circles-four.circles-three.circles-three-plus.circuitry.city.clipboard.clipboard-text.clock.clock-afternoon.clock-clockwise.clock-countdown.clock-counter-clockwise.clock-user.closed-captioning.cloud.cloud-arrow-down.cloud-arrow-up.cloud-check.cloud-fog.cloud-lightning.cloud-moon.cloud-rain.cloud-slash.cloud-snow.cloud-sun.cloud-warning.cloud-x.clover.club.coat-hanger.coda-logo.code.code-block.code-simple.codepen-logo.codesandbox-logo.coffee.coffee-bean.coin.coin-vertical.coins.columns.columns-plus-left.columns-plus-right.command.compass.compass-rose.compass-tool.computer-tower.confetti.contactless-payment.control.cookie.cooking-pot.copy.copy-simple.copyleft.copyright.corners-in.corners-out.couch.court-basketball.cow.cowboy-hat.cpu.crane.crane-tower.credit-card.cricket.crop.cross.crosshair.crosshair-simple.crown.crown-cross.crown-simple.cube.cube-focus.cube-transparent.currency-btc.currency-circle-dollar.currency-cny.currency-dollar.currency-dollar-simple.currency-eth.currency-eur.currency-gbp.currency-inr.currency-jpy.currency-krw.currency-kzt.currency-ngn.currency-rub.cursor.cursor-click.cursor-text.cylinder.database.desk.desktop.desktop-tower.detective.dev-to-logo.device-mobile.device-mobile-camera.device-mobile-slash.device-mobile-speaker.device-rotate.device-tablet.device-tablet-camera.device-tablet-speaker.devices.diamond.diamonds-four.dice-five.dice-four.dice-one.dice-six.dice-three.dice-two.disc.disco-ball.discord-logo.divide.dna.dog.door.door-open.dot.dot-outline.dots-nine.dots-six.dots-six-vertical.dots-three.dots-three-circle.dots-three-circle-vertical.dots-three-outline.dots-three-outline-vertical.dots-three-vertical.download.download-simple.dress.dresser.dribbble-logo.drone.drop.drop-half.drop-half-bottom.drop-simple.drop-slash.dropbox-logo.ear.ear-slash.egg.egg-crack.eject.eject-simple.elevator.empty.engine.envelope.envelope-open.envelope-simple.envelope-simple-open.equalizer.equals.eraser.escalator-down.escalator-up.exam.exclamation-mark.exclude.exclude-square.export.eye.eye-closed.eye-slash.eyedropper.eyedropper-sample.eyeglasses.eyes.face-mask.facebook-logo.factory.faders.faders-horizontal.fallout-shelter.fan.farm.fast-forward.fast-forward-circle.feather.fediverse-logo.figma-logo.file.file-archive.file-arrow-down.file-arrow-up.file-audio.file-c.file-c-sharp.file-cloud.file-code.file-cpp.file-css.file-csv.file-dashed.file-doc.file-html.file-image.file-ini.file-jpg.file-js.file-jsx.file-lock.file-magnifying-glass.file-md.file-minus.file-pdf.file-plus.file-png.file-ppt.file-py.file-rs.file-sql.file-svg.file-text.file-ts.file-tsx.file-txt.file-video.file-vue.file-x.file-xls.file-zip.files.film-reel.film-script.film-slate.film-strip.fingerprint.fingerprint-simple.finn-the-human.fire.fire-extinguisher.fire-simple.fire-truck.first-aid.first-aid-kit.fish.fish-simple.flag.flag-banner.flag-banner-fold.flag-checkered.flag-pennant.flame.flashlight.flask.flip-horizontal.flip-vertical.floppy-disk.floppy-disk-back.flow-arrow.flower.flower-lotus.flower-tulip.flying-saucer.folder.folder-dashed.folder-lock.folder-minus.folder-open.folder-plus.folder-simple.folder-simple-dashed.folder-simple-lock.folder-simple-minus.folder-simple-plus.folder-simple-star.folder-simple-user.folder-star.folder-user.folders.football.football-helmet.footprints.fork-knife.four-k.frame-corners.framer-logo.function.funnel.funnel-simple.funnel-simple-x.funnel-x.game-controller.garage.gas-can.gas-pump.gauge.gavel.gear.gear-fine.gear-six.gender-female.gender-intersex.gender-male.gender-neuter.gender-nonbinary.gender-transgender.ghost.gif.gift.git-branch.git-commit.git-diff.git-fork.git-merge.git-pull-request.github-logo.gitlab-logo.gitlab-logo-simple.globe.globe-hemisphere-east.globe-hemisphere-west.globe-simple.globe-simple-x.globe-stand.globe-x.goggles.golf.goodreads-logo.google-cardboard-logo.google-chrome-logo.google-drive-logo.google-logo.google-photos-logo.google-play-logo.google-podcasts-logo.gps.gps-fix.gps-slash.gradient.graduation-cap.grains.grains-slash.graph.graphics-card.greater-than.greater-than-or-equal.grid-four.grid-nine.guitar.hair-dryer.hamburger.hammer.hand.hand-arrow-down.hand-arrow-up.hand-coins.hand-deposit.hand-eye.hand-fist.hand-grabbing.hand-heart.hand-palm.hand-peace.hand-pointing.hand-soap.hand-swipe-left.hand-swipe-right.hand-tap.hand-waving.hand-withdraw.handbag.handbag-simple.hands-clapping.hands-praying.handshake.hard-drive.hard-drives.hard-hat.hash.hash-straight.head-circuit.headlights.headphones.headset.heart.heart-break.heart-half.heart-straight.heart-straight-break.heartbeat.hexagon.high-definition.high-heel.highlighter.highlighter-circle.hockey.hoodie.horse.hospital.hourglass.hourglass-high.hourglass-low.hourglass-medium.hourglass-simple.hourglass-simple-high.hourglass-simple-low.hourglass-simple-medium.house.house-line.house-simple.hurricane.ice-cream.identification-badge.identification-card.image.image-broken.image-square.images.images-square.infinity.info.instagram-logo.intersect.intersect-square.intersect-three.intersection.invoice.island.jar.jar-label.jeep.joystick.kanban.key.key-return.keyboard.keyhole.knife.ladder.ladder-simple.lamp.lamp-pendant.laptop.lasso.lastfm-logo.layout.leaf.lectern.lego.lego-smiley.less-than.less-than-or-equal.letter-circle-h.letter-circle-p.letter-circle-v.lifebuoy.lightbulb.lightbulb-filament.lighthouse.lightning.lightning-a.lightning-slash.line-segment.line-segments.line-vertical.link.link-break.link-simple.link-simple-break.link-simple-horizontal.link-simple-horizontal-break.linkedin-logo.linktree-logo.linux-logo.list.list-bullets.list-checks.list-dashes.list-heart.list-magnifying-glass.list-numbers.list-plus.list-star.lock.lock-key.lock-key-open.lock-laminated.lock-laminated-open.lock-open.lock-simple.lock-simple-open.lockers.log.magic-wand.magnet.magnet-straight.magnifying-glass.magnifying-glass-minus.magnifying-glass-plus.mailbox.map-pin.map-pin-area.map-pin-line.map-pin-plus.map-pin-simple.map-pin-simple-area.map-pin-simple-line.map-trifold.markdown-logo.marker-circle.martini.mask-happy.mask-sad.mastodon-logo.math-operations.matrix-logo.medal.medal-military.medium-logo.megaphone.megaphone-simple.member-of.memory.messenger-logo.meta-logo.meteor.metronome.microphone.microphone-slash.microphone-stage.microscope.microsoft-excel-logo.microsoft-outlook-logo.microsoft-powerpoint-logo.microsoft-teams-logo.microsoft-word-logo.minus.minus-circle.minus-square.money.money-wavy.monitor.monitor-arrow-up.monitor-play.moon.moon-stars.moped.moped-front.mosque.motorcycle.mountains.mouse.mouse-left-click.mouse-middle-click.mouse-right-click.mouse-scroll.mouse-simple.music-note.music-note-simple.music-notes.music-notes-minus.music-notes-plus.music-notes-simple.navigation-arrow.needle.network.network-slash.network-x.newspaper.newspaper-clipping.not-equals.not-member-of.not-subset-of.not-superset-of.notches.note.note-blank.note-pencil.notebook.notepad.notification.notion-logo.nuclear-plant.number-circle-eight.number-circle-five.number-circle-four.number-circle-nine.number-circle-one.number-circle-seven.number-circle-six.number-circle-three.number-circle-two.number-circle-zero.number-eight.number-five.number-four.number-nine.number-one.number-seven.number-six.number-square-eight.number-square-five.number-square-four.number-square-nine.number-square-one.number-square-seven.number-square-six.number-square-three.number-square-two.number-square-zero.number-three.number-two.number-zero.numpad.nut.ny-times-logo.octagon.office-chair.onigiri.open-ai-logo.option.orange.orange-slice.oven.package.paint-brush.paint-brush-broad.paint-brush-household.paint-bucket.paint-roller.palette.panorama.pants.paper-plane.paper-plane-right.paper-plane-tilt.paperclip.paperclip-horizontal.parachute.paragraph.parallelogram.park.password.path.patreon-logo.pause.pause-circle.paw-print.paypal-logo.peace.pen.pen-nib.pen-nib-straight.pencil.pencil-circle.pencil-line.pencil-ruler.pencil-simple.pencil-simple-line.pencil-simple-slash.pencil-slash.pentagon.pentagram.pepper.percent.person.person-arms-spread.person-simple.person-simple-bike.person-simple-circle.person-simple-hike.person-simple-run.person-simple-ski.person-simple-snowboard.person-simple-swim.person-simple-tai-chi.person-simple-throw.person-simple-walk.perspective.phone.phone-call.phone-disconnect.phone-incoming.phone-list.phone-outgoing.phone-pause.phone-plus.phone-slash.phone-transfer.phone-x.phosphor-logo.pi.piano-keys.picnic-table.picture-in-picture.piggy-bank.pill.ping-pong.pint-glass.pinterest-logo.pinwheel.pipe.pipe-wrench.pix-logo.pizza.placeholder.planet.plant.play.play-circle.play-pause.playlist.plug.plug-charging.plugs.plugs-connected.plus.plus-circle.plus-minus.plus-square.poker-chip.police-car.polygon.popcorn.popsicle.potted-plant.power.prescription.presentation.presentation-chart.printer.prohibit.prohibit-inset.projector-screen.projector-screen-chart.pulse.push-pin.push-pin-simple.push-pin-simple-slash.push-pin-slash.puzzle-piece.qr-code.question.question-mark.queue.quotes.rabbit.racquet.radical.radio.radio-button.radioactive.rainbow.rainbow-cloud.ranking.read-cv-logo.receipt.receipt-x.record.rectangle.rectangle-dashed.recycle.reddit-logo.repeat.repeat-once.replit-logo.resize.rewind.rewind-circle.road-horizon.robot.rocket.rocket-launch.rows.rows-plus-bottom.rows-plus-top.rss.rss-simple.rug.ruler.sailboat.scales.scan.scan-smiley.scissors.scooter.screencast.screwdriver.scribble.scribble-loop.scroll.seal.seal-check.seal-percent.seal-question.seal-warning.seat.seatbelt.security-camera.selection.selection-all.selection-background.selection-foreground.selection-inverse.selection-plus.selection-slash.shapes.share.share-fat.share-network.shield.shield-check.shield-checkered.shield-chevron.shield-plus.shield-slash.shield-star.shield-warning.shipping-container.shirt-folded.shooting-star.shopping-bag.shopping-bag-open.shopping-cart.shopping-cart-simple.shovel.shower.shrimp.shuffle.shuffle-angular.shuffle-simple.sidebar.sidebar-simple.sigma.sign-in.sign-out.signature.signpost.sim-card.siren.sketch-logo.skip-back.skip-back-circle.skip-forward.skip-forward-circle.skull.skype-logo.slack-logo.sliders.sliders-horizontal.slideshow.smiley.smiley-angry.smiley-blank.smiley-meh.smiley-melting.smiley-nervous.smiley-sad.smiley-sticker.smiley-wink.smiley-x-eyes.snapchat-logo.sneaker.sneaker-move.snowflake.soccer-ball.sock.solar-panel.solar-roof.sort-ascending.sort-descending.soundcloud-logo.spade.sparkle.speaker-hifi.speaker-high.speaker-low.speaker-none.speaker-simple-high.speaker-simple-low.speaker-simple-none.speaker-simple-slash.speaker-simple-x.speaker-slash.speaker-x.speedometer.sphere.spinner.spinner-ball.spinner-gap.spiral.split-horizontal.split-vertical.spotify-logo.spray-bottle.square.square-half.square-half-bottom.square-logo.square-split-horizontal.square-split-vertical.squares-four.stack.stack-minus.stack-overflow-logo.stack-plus.stack-simple.stairs.stamp.standard-definition.star.star-and-crescent.star-four.star-half.star-of-david.steam-logo.steering-wheel.steps.stethoscope.sticker.stool.stop.stop-circle.storefront.strategy.stripe-logo.student.subset-of.subset-proper-of.subtitles.subtitles-slash.subtract.subtract-square.subway.suitcase.suitcase-rolling.suitcase-simple.sun.sun-dim.sun-horizon.sunglasses.superset-of.superset-proper-of.swap.swatches.swimming-pool.sword.synagogue.syringe.t-shirt.table.tabs.tag.tag-chevron.tag-simple.target.taxi.tea-bag.telegram-logo.television.television-simple.tennis-ball.tent.terminal.terminal-window.test-tube.text-a-underline.text-aa.text-align-center.text-align-justify.text-align-left.text-align-right.text-b.text-columns.text-h.text-h-five.text-h-four.text-h-one.text-h-six.text-h-three.text-h-two.text-indent.text-italic.text-outdent.text-strikethrough.text-subscript.text-superscript.text-t.text-t-slash.text-underline.textbox.thermometer.thermometer-cold.thermometer-hot.thermometer-simple.threads-logo.three-d.thumbs-down.thumbs-up.ticket.tidal-logo.tiktok-logo.tilde.timer.tip-jar.tipi.tire.toggle-left.toggle-right.toilet.toilet-paper.toolbox.tooth.tornado.tote.tote-simple.towel.tractor.trademark.trademark-registered.traffic-cone.traffic-sign.traffic-signal.train.train-regional.train-simple.tram.translate.trash.trash-simple.tray.tray-arrow-down.tray-arrow-up.treasure-chest.tree.tree-evergreen.tree-palm.tree-structure.tree-view.trend-down.trend-up.triangle.triangle-dashed.trolley.trolley-suitcase.trophy.truck.truck-trailer.tumblr-logo.twitch-logo.twitter-logo.umbrella.umbrella-simple.union.unite.unite-square.upload.upload-simple.usb.user.user-check.user-circle.user-circle-check.user-circle-dashed.user-circle-gear.user-circle-minus.user-circle-plus.user-focus.user-gear.user-list.user-minus.user-plus.user-rectangle.user-sound.user-square.user-switch.users.users-four.users-three.van.vault.vector-three.vector-two.vibrate.video.video-camera.video-camera-slash.video-conference.vignette.vinyl-record.virtual-reality.virus.visor.voicemail.volleyball.wall.wallet.warehouse.warning.warning-circle.warning-diamond.warning-octagon.washing-machine.watch.wave-sawtooth.wave-sine.wave-square.wave-triangle.waveform.waveform-slash.waves.webcam.webcam-slash.webhooks-logo.wechat-logo.whatsapp-logo.wheelchair.wheelchair-motion.wifi-high.wifi-low.wifi-medium.wifi-none.wifi-slash.wifi-x.wind.windmill.windows-logo.wine.wrench.x.x-circle.x-logo.x-square.yarn.yin-yang.youtube-logo".split(".")), je = "record";
function Me(e) {
	let t = e.trim(), n = t.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/([A-Za-z])(\d)/g, "$1-$2").replace(/[\s_]+/g, "-").toLowerCase(), r = t.replace(/[\s_]+/g, "-").toLowerCase();
	return [.../* @__PURE__ */ new Set([
		r,
		n,
		n.replace(/-(\d)/g, "$1")
	])];
}
function Ne(e) {
	for (let t of Me(e)) {
		let e = ke[t] ?? t;
		if (Ae.has(e)) return e;
	}
}
function Pe(e, t) {
	if (typeof e == "string" && e) {
		let t = Ne(e);
		if (t) return t;
	}
	let n = Oe[String(t ?? "").trim().toLowerCase()];
	return n && Ne(n) || je;
}
var Fe, Ie = /* @__PURE__ */ new Map();
async function Le(e) {
	let t = Ie.get(e);
	if (t) return t;
	Fe ??= import("./phosphor-paths.js").then((e) => e.phosphorPaths);
	let n = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="#000">${(await Fe)[e] ?? (await Fe)[je]}</svg>`;
	return Ie.set(e, n), n;
}
var Re = (e) => Ie.get(e), I = class {
	object;
	current = "";
	constructor(e = 18, t) {
		this.object = new v({
			width: e,
			height: e,
			flexShrink: 0,
			color: t,
			keepAspectRatio: !0
		});
	}
	set(e, t) {
		let n = Pe(e, t);
		if (n === this.current) return;
		this.current = n;
		let r = Re(n);
		r ? this.object.setProperties({ content: r }) : Le(n).then((e) => {
			this.current === n && this.object.setProperties({ content: e });
		});
	}
	style(e, t) {
		this.object.setProperties({
			width: e,
			height: e,
			color: t
		});
	}
};
function ze(e) {
	if (a(e) && e.typeName === "Icon") return e.props;
	if (typeof e == "string") return { name: e };
}
var Be = j((e) => {
	let t = new I(20, e.theme.color.text);
	return {
		object: t.object,
		update(e) {
			t.set(e.name, e.category);
		}
	};
}), Ve = {
	"extra-small": 14,
	small: 16,
	medium: 18,
	large: 22
}, He = j((e) => {
	let t = { name: "" }, n = new I(), r = new m({});
	return r.add(n.object), r.setProperties({ onClick: Ee(() => !e.isStreaming, () => e.triggerAction(t.name, t.action)) }), {
		object: r,
		update(i) {
			t = i;
			let a = i.size ?? "medium", o = P(e.theme, i.variant ?? "secondary", !1, a, e.isStreaming), s = o.height;
			r.setProperties({
				...o,
				width: s,
				paddingX: 0,
				borderRadius: i.shape === "circle" ? s / 2 : e.theme.radius.s
			});
			let c = ze(i.icon);
			n.set(c?.name ?? i.name, c?.category), n.style(Ve[a] ?? 18, o.color);
		}
	};
});
function Ue(e, t) {
	let n = e.color;
	switch (t) {
		case "info": return {
			fg: n.info,
			bg: "#e3eef3"
		};
		case "success": return {
			fg: n.success,
			bg: "#e2f0e7"
		};
		case "warning": return {
			fg: n.warning,
			bg: "#f7ecd8"
		};
		case "danger":
		case "error": return {
			fg: n.danger,
			bg: "#f6e1de"
		};
		case "inverted":
		case "filled": return {
			fg: n.accentText,
			bg: n.text
		};
		case "soft": return {
			fg: n.accent,
			bg: "#f8e2d9"
		};
		default: return {
			fg: n.text,
			bg: n.sunk
		};
	}
}
// src/components/markdown.ts
function We(e) {
	return e.replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/(\*\*|__)(.+?)\1/g, "$2").replace(/(^|[^*\w])[*_]([^*_\s][^*_]*?)[*_](?=[^*\w]|$)/g, "$1$2").replace(/`([^`]+)`/g, "$1").replace(/~~(.+?)~~/g, "$1").replace(/\*\*$|`$/g, "");
}
function Ge(e) {
	let t = [], n = e.replace(/\r/g, "").split("\n"), r = [], i = () => {
		if (!r.length) return;
		let e = r.join(" ").trim(), n = /^(\*\*|__)[^*_]+\1:?$/.test(e);
		t.push({
			kind: "para",
			text: We(e),
			bold: n
		}), r = [];
	};
	for (let e = 0; e < n.length; e++) {
		let a = n[e];
		if (/^\s*```/.test(a)) {
			i();
			let r = [];
			for (e++; e < n.length && !/^\s*```/.test(n[e]); e++) r.push(n[e]);
			t.push({
				kind: "code",
				text: r.join("\n")
			});
			continue;
		}
		let o;
		if (!a.trim()) i();
		else if (o = a.match(/^\s*(#{1,6})\s+(.*)$/)) i(), t.push({
			kind: "heading",
			level: o[1].length,
			text: We(o[2])
		});
		else if (/^\s*([-*_])\s*\1\s*\1[\s\-*_]*$/.test(a)) i(), t.push({ kind: "rule" });
		else if (o = a.match(/^(\s*)([-*+]|\d+[.)])\s+(.*)$/)) {
			i();
			let e = /\d/.test(o[2]) ? o[2].replace(")", ".") : "•";
			t.push({
				kind: "item",
				marker: e,
				depth: Math.min(3, Math.floor(o[1].length / 2)),
				text: We(o[3])
			});
		} else if (o = a.match(/^\s*>\s?(.*)$/)) i(), t.push({
			kind: "quote",
			text: We(o[1])
		});
		else if (/^\s*\|.*\|\s*$/.test(a)) {
			if (i(), /^\s*\|[\s:|-]+\|\s*$/.test(a)) continue;
			let e = a.trim().slice(1, -1).split("|").map((e) => We(e.trim()));
			t.push({
				kind: "para",
				text: e.join("   ·   "),
				bold: !1
			});
		} else r.push(a.trim());
	}
	return i(), t;
}
function Ke(e, t, n) {
	switch (t.kind) {
		case "heading": {
			let t = new y({});
			return {
				kind: "heading",
				object: t,
				set(n) {
					let r = n.level;
					t.setProperties({
						...M(e, r <= 1 ? "large-heavy" : r === 2 ? "title" : "small-heavy"),
						marginTop: 4,
						text: n.text
					});
				}
			};
		}
		case "item": {
			let t = new m({
				flexDirection: "row",
				gap: 8
			}), r = new y({
				...M(e, n),
				color: e.color.accent,
				flexShrink: 0
			}), i = new y({
				...M(e, n),
				flexGrow: 1,
				flexShrink: 1,
				minWidth: 0
			});
			return t.add(r, i), {
				kind: "item",
				object: t,
				set(e) {
					let n = e;
					t.setProperties({ paddingLeft: n.depth * 18 }), r.setProperties({ text: n.marker }), i.setProperties({ text: n.text });
				}
			};
		}
		case "quote": {
			let t = new m({
				borderLeftWidth: 3,
				borderColor: e.color.accent,
				paddingLeft: 12
			}), r = new y({
				...M(e, n),
				color: e.color.muted
			});
			return t.add(r), {
				kind: "quote",
				object: t,
				set: (e) => r.setProperties({ text: e.text })
			};
		}
		case "code": {
			let t = new m({
				backgroundColor: "#24211f",
				borderRadius: e.radius.s,
				padding: 12
			}), n = new y({
				fontSize: e.font.s,
				color: "#efe9df",
				whiteSpace: "pre",
				lineHeight: "150%"
			});
			return t.add(n), {
				kind: "code",
				object: t,
				set: (e) => n.setProperties({ text: e.text || " " })
			};
		}
		case "rule": return {
			kind: "rule",
			object: new m({
				height: 1,
				width: "100%",
				backgroundColor: e.color.border,
				marginY: 4
			}),
			set() {}
		};
		default: {
			let t = new y({ ...M(e, n) });
			return {
				kind: "para",
				object: t,
				set(r) {
					let i = r;
					t.setProperties({
						text: i.text,
						fontWeight: i.bold ? "bold" : M(e, n).fontWeight ?? "normal"
					});
				}
			};
		}
	}
}
var qe = class {
	theme;
	object = new m({
		flexDirection: "column",
		gap: 8,
		minWidth: 0
	});
	views = [];
	source = "";
	role;
	constructor(e, t = "body") {
		this.theme = e, this.role = t;
	}
	set(e, t = this.role) {
		let n = e == null ? "" : String(e);
		if (n === this.source && t === this.role) return;
		t !== this.role && this.clear(), this.source = n, this.role = t;
		let r = Ge(n);
		r.forEach((e, t) => {
			let n = this.views[t];
			if (!n || n.kind !== e.kind) {
				let r = Ke(this.theme, e, this.role);
				n && (this.object.remove(n.object), A(n.object)), this.views[t] = n = r, this.reorder();
			}
			n.set(e);
		});
		for (let e of this.views.splice(r.length)) A(e.object);
	}
	reorder() {
		for (let e of this.views) e.object.parent === this.object && this.object.remove(e.object);
		for (let e of this.views) this.object.add(e.object);
	}
	clear() {
		for (let e of this.views.splice(0)) A(e.object);
		this.source = "";
	}
}, Je = {
	xs: 12,
	sm: 14,
	md: 16,
	lg: 22
};
function Ye(e, t, n) {
	return t !== "metric" || !n ? e.theme.color.muted : n.startsWith("+") ? e.theme.color.success : n.startsWith("-") ? e.theme.color.danger : e.theme.color.muted;
}
function Xe(e) {
	return j((t) => {
		let n = new m({
			flexDirection: "column",
			gap: 2,
			minWidth: 0
		}), r = new N(t.theme, "body"), i = new N(t.theme, "small");
		return n.add(r.object, i.object), {
			object: n,
			update(n) {
				let a = Je[n.size ?? "md"] ?? 16;
				r.set(n.value), r.object.setProperties({
					fontSize: a,
					fontWeight: e ? "bold" : "normal",
					color: t.theme.color.text
				}), i.set(n.subtext), i.object.setProperties({
					color: Ye(t, n.subtextVariant, n.subtext),
					fontSize: Math.max(12, a - 3)
				});
			}
		};
	});
}
var Ze = Xe(!1), Qe = Xe(!0), $e = {
	xs: 20,
	s: 26,
	sm: 26,
	m: 34,
	md: 34,
	l: 42,
	lg: 42,
	xl: 52
}, et = j((e) => {
	let t = new m({
		gap: 10,
		minWidth: 0
	}), n = new m({
		alignItems: "center",
		justifyContent: "center",
		borderRadius: e.theme.radius.s,
		flexShrink: 0
	}), r = new I(18);
	n.add(r.object);
	let i = new m({
		flexDirection: "column",
		gap: 2,
		minWidth: 0,
		flexShrink: 1
	}), a = new N(e.theme, "small-heavy"), o = new N(e.theme, "small");
	return i.add(a.object, o.object), t.add(n, i), {
		object: t,
		update(i) {
			let s = i.layout === "vertical";
			t.setProperties({
				flexDirection: s ? "column" : "row",
				alignItems: s ? "flex-start" : "center"
			});
			let c = $e[i.iconSize ?? "m"] ?? 34, l = Ue(e.theme, i.iconVariant ?? "soft");
			n.setProperties({
				width: c,
				height: c,
				backgroundColor: l.bg
			});
			let u = ze(i.icon);
			r.set(u?.name, u?.category), r.style(Math.round(c * .55), l.fg), a.set(i.title), a.object.setProperties({ fontWeight: i.bold === !1 ? "medium" : "semi-bold" }), o.set(i.subtitle);
		}
	};
}), tt = j((e) => {
	let t = new m({
		gap: 10,
		minWidth: 0
	}), n = new g({
		objectFit: "cover",
		borderRadius: e.theme.radius.s,
		flexShrink: 0,
		backgroundColor: e.theme.color.sunk
	}), r = new m({
		flexDirection: "column",
		gap: 2,
		minWidth: 0,
		flexShrink: 1
	}), i = new N(e.theme, "small-heavy"), a = new N(e.theme, "small");
	return r.add(i.object, a.object), t.add(n, r), {
		object: t,
		update(r) {
			let o = r.layout === "vertical";
			t.setProperties({
				flexDirection: o ? "column" : "row",
				alignItems: o ? "flex-start" : "center"
			});
			let s = Math.max(16, Math.min(160, Number(r.imageSize) || 40));
			n.setProperties({
				width: s,
				height: s,
				src: F(e, r.src)
			}), i.set(r.title), i.object.setProperties({ fontWeight: r.bold === !1 ? "medium" : "semi-bold" }), a.set(r.subtitle);
		}
	};
}), nt = j((e) => {
	let t = new m({
		flexDirection: "column",
		gap: 8,
		width: "100%"
	}), n = new g({
		width: "100%",
		height: 150,
		objectFit: "cover",
		borderRadius: e.theme.radius.m,
		backgroundColor: e.theme.color.sunk
	}), r = new N(e.theme, "title"), i = new N(e.theme, "small");
	return t.add(n, r.object, i.object), {
		object: t,
		update(t) {
			n.setProperties({ src: F(e, t.src) }), r.set(t.title), r.object.setProperties({ fontWeight: t.bold === !1 ? "medium" : "bold" }), i.set(t.subtitle);
		}
	};
}), rt = class {
	ctx;
	object = new m({
		flexDirection: "row",
		alignItems: "center",
		gap: 2,
		paddingX: 6,
		paddingY: 2,
		borderRadius: 999
	});
	icon = new I(12);
	text = new y({
		text: "",
		fontSize: 12,
		fontWeight: "semi-bold"
	});
	constructor(e) {
		this.ctx = e, this.object.add(this.icon.object, this.text);
	}
	set(e) {
		let t = !!e && typeof e.value == "number";
		if (this.object.setProperties({ display: t ? "flex" : "none" }), !t) return;
		let n = e.direction !== "down", r = Ue(this.ctx.theme, n ? "success" : "danger");
		this.object.setProperties({ backgroundColor: r.bg }), this.icon.set(n ? "trending-up" : "trending-down"), this.icon.style(12, r.fg), this.text.setProperties({
			text: `${n ? "+" : "-"}${Math.abs(e.value)}%`,
			color: r.fg
		});
	}
}, it = j((e) => {
	let t = new m({
		flexDirection: "row",
		alignItems: "center",
		gap: 8,
		flexWrap: "wrap"
	}), n = new N(e.theme, "large-heavy"), r = new rt(e), i = new N(e.theme, "small");
	return t.add(n.object, r.object, i.object), {
		object: t,
		update(e) {
			n.set(e.value), r.set(e.trend), i.set(e.subtext);
		}
	};
}), at = j((e) => {
	let t = new m({
		flexDirection: "column",
		gap: 4
	}), n = new m({
		flexDirection: "row",
		alignItems: "center",
		gap: 8,
		flexWrap: "wrap"
	}), r = new N(e.theme, "large-heavy"), i = new m({ flexDirection: "row" }), a = new y({
		text: "",
		fontSize: e.theme.font.m,
		color: e.theme.color.muted
	}), o = new m({
		positionType: "absolute",
		positionLeft: 0,
		positionRight: 0,
		positionTop: "52%",
		height: 1.5,
		backgroundColor: e.theme.color.muted
	});
	i.add(a, o);
	let s = new rt(e);
	n.add(r.object, i, s.object);
	let c = new N(e.theme, "small");
	return t.add(n, c.object), {
		object: t,
		update(e) {
			r.set(e.value), a.setProperties({ text: e.previousValue ?? "" }), i.setProperties({ display: e.previousValue ? "flex" : "none" }), s.set(e.trend), c.set(e.subtext);
		}
	};
}), ot = (e) => new m({
	flexDirection: "column",
	gap: 10,
	padding: 14,
	borderRadius: e.theme.radius.m,
	backgroundColor: e.theme.color.surface,
	borderWidth: 1,
	borderColor: e.theme.color.border,
	width: "100%",
	flexGrow: 1
}), st = j((e) => {
	let t = ot(e);
	t.setProperties({
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		gap: 12
	});
	let n = new m({
		flexShrink: 1,
		minWidth: 0
	}), r = new m({
		flexShrink: 0,
		alignItems: "flex-end"
	});
	t.add(n, r);
	let i = e.slot(n), a = e.slot(r);
	return {
		object: t,
		update(e) {
			i.set(e.lhs), a.set(e.rhs);
		}
	};
}), ct = j((e) => {
	let t = ot(e);
	t.setProperties({
		justifyContent: "space-between",
		gap: 14
	});
	let n = new m({ flexDirection: "column" }), r = new m({ flexDirection: "column" });
	t.add(n, r);
	let i = e.slot(n), a = e.slot(r);
	return {
		object: t,
		update(e) {
			i.set(e.top), a.set(e.bottom);
		}
	};
}), lt = j((e) => {
	let t = ot(e), n = new g({
		positionType: "absolute",
		inset: 0,
		objectFit: "cover",
		borderRadius: e.theme.radius.m,
		opacity: .25
	}), r = new m({ flexDirection: "row" }), i = new N(e.theme, "small");
	r.add(i.object);
	let o = e.slot(r), s = new qe(e.theme, "small-heavy");
	return t.add(n, r, s.object), {
		object: t,
		update(r) {
			t.setProperties({
				backgroundColor: r.bgColor === "gray" ? e.theme.color.sunk : "#fbefe8",
				borderWidth: 0
			}), n.setProperties({
				src: F(e, r.bgImageSrc),
				display: r.bgImageSrc ? "flex" : "none"
			}), a(r.title) ? (i.set(""), o.set(r.title)) : (o.set(null), i.set(typeof r.title == "string" ? r.title : "")), s.set(r.body ?? "");
		}
	};
}), ut = j((e) => {
	let t = ot(e);
	t.setProperties({ gap: 12 });
	let n = new m({ flexDirection: "column" }), r = new m({
		flexDirection: "column",
		gap: 10,
		flexGrow: 1
	}), i = new m({
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		gap: 10,
		paddingTop: 10,
		borderTopWidth: 1,
		borderColor: e.theme.color.border
	}), a = new m({ flexDirection: "column" }), o = new m({ flexDirection: "row" });
	i.add(a, o), t.add(n, r, i);
	let s = e.slot(n), c = e.slot(r), l = e.slot(a), u = e.slot(o);
	return {
		object: t,
		update(e) {
			s.set(e.header), c.set(e.body), l.set(e.footer?.price), u.set(e.footer?.button), i.setProperties({ display: e.footer?.price || e.footer?.button ? "flex" : "none" });
		}
	};
}), dt = j((e) => {
	let t = new m({
		flexDirection: "column",
		justifyContent: "space-between",
		height: 240,
		width: "100%",
		padding: 12,
		borderRadius: e.theme.radius.l,
		backgroundColor: "#3a3532",
		overflow: "hidden"
	}), n = new g({
		positionType: "absolute",
		inset: 0,
		objectFit: "cover"
	}), r = new m({
		flexDirection: "row",
		transformTranslateZ: 4
	}), i = new m({
		flexDirection: "column",
		padding: 12,
		borderRadius: e.theme.radius.m,
		backgroundColor: e.theme.color.surface,
		transformTranslateZ: 8
	});
	t.add(n, r, i);
	let a = e.slot(r), o = e.slot(i);
	return {
		object: t,
		update(t) {
			n.setProperties({ src: F(e, t.bgImageSrc) }), a.set(t.tag), o.set(t.body);
		}
	};
}), L = (e, t) => {
	let n = a(e) ? e.props[t] : void 0;
	return typeof n == "string" ? n : void 0;
};
function ft(n, r) {
	let i = Object.fromEntries(Object.entries(r).filter(([, e]) => e !== void 0));
	if (n == null) return {
		type: t.ContinueConversation,
		params: i
	};
	let a = n;
	if (Array.isArray(a.steps)) {
		if (!Object.keys(i).length) return n;
		let t = `Selected item: ${JSON.stringify(i)}`;
		return {
			...a,
			steps: a.steps.map((n) => {
				if (n.type !== e.ToAssistant) return n;
				let r = n;
				if (r.context == null) return {
					...n,
					context: t
				};
				let i = typeof r.context == "string" ? r.context : JSON.stringify(r.context);
				return {
					...n,
					context: `${i}\n${t}`
				};
			})
		};
	}
	let o = n;
	return {
		type: o.type ?? t.ContinueConversation,
		params: {
			...o.params ?? {},
			...o.url === void 0 ? {} : { url: o.url },
			...o.context ? { context: o.context } : {},
			...i
		}
	};
}
function pt(e) {
	return j((t) => {
		let n = new m({
			flexDirection: "row",
			width: "100%"
		}), r = [], i;
		return {
			object: n,
			update(o) {
				i = o.action;
				let s = o.layout === "carousel", c = typeof o.gap == "number" ? o.gap : 12;
				n.setProperties({
					flexWrap: s ? "no-wrap" : "wrap",
					overflow: s ? "scroll" : "visible",
					gap: c,
					paddingBottom: s ? 8 : 0
				});
				let l = (o.items ?? []).filter(a), u = `${(100 - (e.perRow - 1) * 2.4) / e.perRow}%`;
				l.forEach((a, o) => {
					let c = r[o];
					if (!c) {
						let e = new m({
							flexDirection: "column",
							flexShrink: 0,
							transformTranslateZ: t.theme.lift.control
						});
						n.add(e), r[o] = c = {
							root: e,
							slot: t.slot(e)
						};
					}
					let l = !!i && !t.isStreaming;
					c.root.setProperties({
						width: s ? e.carouselWidth : u,
						cursor: l ? "pointer" : "default",
						hover: l ? { transformTranslateZ: t.theme.lift.card + 6 } : {},
						onClick: () => {
							if (!i || t.isStreaming) return;
							let n = e.click(a, o);
							t.triggerAction(n.label, ft(i, n.context));
						}
					}), c.slot.set(a);
				});
				for (let e of r.splice(l.length)) e.slot.clear(), A(e.root);
			}
		};
	});
}
var mt = (e) => e.props, ht = pt({
	perRow: 2,
	carouselWidth: 260,
	click: (e, t) => {
		let { id: n, lhs: r, rhs: i } = mt(e);
		return {
			label: L(r, "title") ?? n ?? `Snippet card ${t + 1}`,
			context: {
				itemIndex: t,
				itemId: n,
				itemTitle: L(r, "title"),
				itemSubtitle: L(r, "subtitle"),
				itemValue: L(i, "value")
			}
		};
	}
}), gt = pt({
	perRow: 3,
	carouselWidth: 200,
	click: (e, t) => {
		let { id: n, top: r, bottom: i } = mt(e), a = L(r, "title") ?? L(r, "value");
		return {
			label: a ?? n ?? `Overview card ${t + 1}`,
			context: {
				itemIndex: t,
				itemId: n,
				itemTitle: a,
				itemValue: L(i, "value")
			}
		};
	}
}), _t = pt({
	perRow: 2,
	carouselWidth: 260,
	click: (e, t) => {
		let { id: n, title: r, body: i } = mt(e), a = typeof r == "string" ? r : L(r, "text");
		return {
			label: a ?? n ?? `Context card ${t + 1}`,
			context: {
				itemIndex: t,
				itemId: n,
				itemTitle: a,
				itemBody: i
			}
		};
	}
}), vt = pt({
	perRow: 2,
	carouselWidth: 300,
	click: (e, t) => {
		let { id: n, header: r } = mt(e), i = L(r, "title") ?? L(r, "value"), a = L(r, "alt");
		return {
			label: i || a || n || `Composite card ${t + 1}`,
			context: {
				itemIndex: t,
				itemId: n,
				itemHeaderTitle: i
			}
		};
	}
}), yt = pt({
	perRow: 2,
	carouselWidth: 260,
	click: (e, t) => {
		let { id: n, body: r, tag: i } = mt(e), a = L(r, "value");
		return {
			label: a ?? n ?? `Visual card ${t + 1}`,
			context: {
				itemIndex: t,
				itemId: n,
				itemTitle: a,
				itemTag: L(i, "text")
			}
		};
	}
});
// src/components/charts/plot.ts
function bt(e) {
	if (!(e > 0)) return 1;
	let t = 10 ** Math.floor(Math.log10(e));
	for (let n of [
		1,
		1.2,
		1.5,
		2,
		2.5,
		3,
		4,
		5,
		6,
		8,
		10
	]) if (n * t >= e - 1e-9) return n * t;
	return 10 * t;
}
var xt = [
	1,
	1.5,
	2,
	2.5,
	3,
	4,
	5,
	6,
	8,
	10
];
function St(e, t, n = !0) {
	n && (e = Math.min(e, 0), t = Math.max(t, 0)), t > e || (t = e + 1);
	let r = 10 ** Math.floor(Math.log10((t - e) / 4));
	for (let n = 0; n < 40; n++) {
		for (let n of xt) {
			let i = n * r, a = Math.floor(e / i + 1e-9) * i;
			if (a + 4 * i >= t - 1e-9) return {
				min: Object.is(a, -0) ? 0 : a,
				max: a + 4 * i
			};
		}
		r *= 10;
	}
	return {
		min: e,
		max: t
	};
}
function R(e) {
	if (!Number.isFinite(e)) return "";
	let t = Math.abs(e), n = (e) => String(Number(e.toFixed(t >= 100 ? 0 : 1)));
	return t >= 1e9 ? `${n(e / 1e9)}B` : t >= 1e6 ? `${n(e / 1e6)}M` : t >= 1e4 ? `${n(e / 1e3)}k` : String(Number(e.toFixed(t < 10 ? 2 : +(t < 100))));
}
var z = (e) => typeof e == "number" && Number.isFinite(e) ? e : typeof e == "string" && e.trim() && !isNaN(Number(e)) ? Number(e) : null, B = (e) => Array.isArray(e) ? e.map((e) => e == null ? "" : String(e)) : [];
function Ct(e) {
	return (Array.isArray(e) ? e : []).map((e) => e?.props).filter((e) => !!e).map((e) => ({
		name: String(e.category ?? ""),
		values: (Array.isArray(e.values) ? e.values : []).map(z)
	}));
}
var wt = new x(1, 1, 1).translate(.5, .5, .5), Tt = new ie(1, 20, 14), Et = .09, Dt = .03;
function V(e, t, n = 1, r = !0) {
	let i = new ne({
		color: t,
		roughness: .55,
		metalness: .02,
		emissive: t,
		emissiveIntensity: .22,
		transparent: n < 1,
		opacity: n
	}), a = new D(e, i), o = new C(t);
	return a.onBeforeRender = () => {
		i.color.copy(o), i.opacity = n, i.depthWrite = r;
	}, a.userData.setColor = (e) => {
		o.set(e), i.emissive.set(e);
	}, a;
}
function H(e, t, n) {
	e.addEventListener(t, n);
}
var U = (e, t, n, r = 140) => {
	let i = e + (t - e) * (1 - Math.exp(-n / r));
	return Math.abs(t - i) < 1e-4 ? t : i;
}, W = class {
	content;
	group = new ee();
	frame;
	aspect;
	constructor(e, t) {
		this.aspect = e, this.content = new h({
			keepAspectRatio: !1,
			depthAlign: "back",
			...t
		}), this.frame = new D(new x(1, 1, Et).translate(.5, .5, Et / 2), new te({ visible: !1 })), this.frame.raycast = () => {}, this.frame.scale.x = e, this.content.add(this.frame, this.group);
	}
	measured() {
		let e = this.content.size?.peek();
		return e && e[0] > 0 && e[1] > 0 ? e[0] / e[1] : void 0;
	}
	setAspect(e) {
		this.aspect = e, this.frame.scale.x = e, this.refit();
	}
	refit() {
		this.content.debounceNotifyAncestorsChanged?.();
	}
	add(e) {
		this.group.add(e), this.refit();
	}
	remove(e) {
		this.group.remove(e), e.material.dispose(), e.geometry !== wt && e.geometry !== Tt && e.geometry.dispose();
	}
}, Ot = class {
	theme;
	plot;
	object;
	plotRow;
	readout;
	yAxis;
	xAxis;
	legend;
	caption;
	yLabels = [];
	xLabels = [];
	legendItems = [];
	constructor(e, t, n = {}) {
		this.theme = e, this.plot = t, this.object = new m({
			flexDirection: "column",
			gap: 6,
			width: "100%"
		}), this.readout = new y({
			...M(e, "small"),
			text: " ",
			color: e.color.muted
		}), this.plotRow = new m({
			flexDirection: "row",
			width: "100%",
			gap: 8
		}), this.yAxis = new m({
			flexDirection: "column",
			justifyContent: "space-between",
			alignItems: "flex-end",
			width: n.yAxisWidth ?? 44,
			flexShrink: 0
		}), this.plotRow.add(this.yAxis, t.content), this.xAxis = new m({
			flexDirection: "row",
			width: "100%",
			paddingLeft: (n.yAxisWidth ?? 44) + 8
		}), this.caption = new y({
			...M(e, "small"),
			text: "",
			textAlign: "center",
			width: "100%"
		}), this.legend = new m({
			flexDirection: "row",
			flexWrap: "wrap",
			gap: 14,
			justifyContent: "center",
			width: "100%"
		}), this.object.add(this.readout, this.plotRow, this.xAxis, this.caption, this.legend);
	}
	setY(e) {
		e.forEach((e, t) => {
			this.yLabels[t] || this.yAxis.add(this.yLabels[t] = new y({
				fontSize: 11,
				color: this.theme.color.muted,
				text: ""
			})), this.yLabels[t].setProperties({ text: e });
		});
		for (let t of this.yLabels.splice(e.length)) t.removeFromParent();
	}
	setX(e, t = "center") {
		let n = Math.ceil(e.length / 12);
		e.forEach((r, i) => {
			this.xLabels[i] || this.xAxis.add(this.xLabels[i] = new y({
				fontSize: 11,
				color: this.theme.color.muted,
				text: "",
				flexGrow: 1,
				flexBasis: 0,
				minWidth: 0,
				wordBreak: "break-word"
			})), this.xLabels[i].setProperties({
				text: i % n === 0 ? r : "",
				textAlign: t === "spread" ? i === 0 ? "left" : i === e.length - 1 ? "right" : "center" : "center"
			});
		});
		for (let t of this.xLabels.splice(e.length)) t.removeFromParent();
	}
	setLegend(e) {
		e.forEach((e, t) => {
			let n = this.legendItems[t];
			if (!n) {
				let e = new m({
					flexDirection: "row",
					alignItems: "center",
					gap: 6,
					flexShrink: 0
				}), r = new m({
					width: 10,
					height: 10,
					borderRadius: 3
				}), i = new y({
					fontSize: 12,
					color: this.theme.color.text,
					text: "",
					wordBreak: "keep-all",
					flexShrink: 0
				});
				e.add(r, i), this.legend.add(e), this.legendItems[t] = n = {
					root: e,
					dot: r,
					label: i
				};
			}
			n.dot.setProperties({ backgroundColor: e.color }), n.label.setProperties({ text: e.label });
		});
		for (let t of this.legendItems.splice(e.length)) t.root.removeFromParent();
		this.legend.setProperties({ display: e.length ? "flex" : "none" });
	}
	setCaption(e) {
		this.caption.setProperties({
			text: e,
			display: e ? "flex" : "none"
		});
	}
	say(e) {
		this.readout.setProperties({ text: e || " " });
	}
}, kt = class {
	mesh;
	cur = {
		x: 0,
		y: 0,
		w: 0,
		h: 0,
		z: 0
	};
	to = {
		x: 0,
		y: 0,
		w: 0,
		h: 0,
		z: 0
	};
	depth = Dt;
	constructor(e, t = 1) {
		this.mesh = V(wt, e, t);
	}
	start(e, t, n, r, i = !1) {
		this.cur = i ? {
			x: e,
			y: t,
			w: 0,
			h: r,
			z: 0
		} : {
			x: e,
			y: t,
			w: n,
			h: 0,
			z: 0
		}, this.apply();
	}
	step(e) {
		for (let t of [
			"x",
			"y",
			"w",
			"h",
			"z"
		]) this.cur[t] = U(this.cur[t], this.to[t], e);
		this.apply();
	}
	apply() {
		this.mesh.position.set(this.cur.x, this.cur.y, this.cur.z), this.mesh.scale.set(Math.max(1e-4, this.cur.w), Math.max(1e-4, this.cur.h), this.depth);
	}
};
function At(e, t, n, r) {
	for (; r.length < n;) {
		let n = V(wt, t.color.border);
		n.raycast = () => {}, r.push(n), e.add(n);
	}
	r.forEach((t, r) => {
		t.visible = r < n;
		let i = n > 1 ? r / (n - 1) : 0;
		t.position.set(0, i - .002, 0), t.scale.set(e.aspect, .004, .001);
	});
}
function jt(e, t, n, r) {
	e.onFrame((e) => {
		let i = t.measured();
		i && Math.abs(i - t.aspect) / t.aspect > .03 && (t.setAspect(i), n()), r?.(e);
	});
}
function Mt(e, t) {
	if (e.length < 2) return new E(e[0] ?? new O(), (e[0] ?? new O()).clone().add(new O(.001, 0, 0)));
	if (t === "natural") return new S(e, !1, "centripetal");
	let n = new w();
	for (let r = 1; r < e.length; r++) {
		let i = e[r - 1], a = e[r];
		if (t === "step") {
			let e = new O(a.x, i.y, i.z);
			n.add(new E(i, e)), n.add(new E(e, a));
		} else n.add(new E(i, a));
	}
	return n;
}
function Nt(e, t, n) {
	let r = 0, i = 0;
	for (let a = 0; a < t; a++) {
		let t = 0, o = 0;
		for (let s of e) {
			let e = s.values[a];
			e != null && (n ? e >= 0 ? t += e : o += e : (i = Math.max(i, e), r = Math.min(r, e)));
		}
		n && (i = Math.max(i, t), r = Math.min(r, o));
	}
	let { min: a, max: o } = St(r, i || 1);
	return {
		min: a,
		max: o,
		y: (e) => (e - a) / (o - a)
	};
}
function Pt(e, t, n = 4) {
	let r = [];
	for (let i = n; i >= 0; i--) r.push(R(e + (t - e) * i / n));
	return r;
}
// src/components/charts/bars.ts
var Ft = j((e) => Lt(e, !1)), It = j((e) => Lt(e, !0));
function Lt(e, t) {
	let n = e.theme, r = new W(2.4, {
		flexGrow: 1,
		flexShrink: 1,
		minWidth: 0,
		height: 240
	}), i = new Ot(n, r, { yAxisWidth: t ? 96 : 44 }), a = /* @__PURE__ */ new Map(), o = [], s = {}, c = () => {
		let e = B(s.labels), c = Ct(s.series), l = Math.max(e.length, ...c.map((e) => e.values.length), 0), u = s.variant === "stacked", d = Nt(c, l, u);
		t ? (r.content.setProperties({ height: Math.max(120, Math.min(440, l * (u ? 30 : 18 + 12 * c.length))) }), i.setY(e.slice(0, l)), i.yAxis.setProperties({ justifyContent: "space-around" }), i.setX(Pt(d.min, d.max).reverse(), "spread")) : (r.content.setProperties({ height: s.height && s.height > 80 ? Math.min(s.height, 520) : 240 }), i.setY(Pt(d.min, d.max)), i.setX(e.slice(0, l))), t ? o.forEach((e) => e.visible = !1) : At(r, n, 5, o);
		let f = r.aspect, p = t ? 1 : f, m = t ? f : 1, h = l ? p / l : p, g = /* @__PURE__ */ new Set(), _ = d.y(0);
		for (let o = 0; o < l; o++) {
			let l = 0, f = 0;
			c.forEach((p, v) => {
				let y = p.values[o];
				if (y == null) return;
				let b = `${v}:${o}`;
				g.add(b);
				let x = a.get(b), S = n.series[v % n.series.length], C, w;
				u ? (C = y >= 0 ? l : f, w = C + y, y >= 0 ? l = w : f = w) : (C = 0, w = y);
				let T = d.y(Math.min(C, w)) * m, ee = Math.abs(d.y(w) - d.y(C)) * m, E = u ? h * .56 : h * .76, D = u ? E : E / Math.max(1, c.length), te = h * (u ? .22 : .12) + (u ? 0 : v * D), ne = t ? 1 - (o + 1) * h + te : o * h + te;
				if (!x) {
					x = new kt(S), a.set(b, x), r.add(x.mesh), t ? x.start(_ * m, ne, 0, D * .92, !0) : x.start(ne, _ * m, D * .92, 0);
					let n = e[o] ?? `#${o + 1}`;
					H(x.mesh, "pointerenter", () => {
						let e = a.get(b);
						e && (e.to.z = .02);
						let t = Ct(s.series)[v]?.values[o];
						i.say(`${B(s.labels)[o] ?? n} · ${p.name || "Value"}: ${t == null ? "" : R(t)}`);
					}), H(x.mesh, "pointerleave", () => {
						let e = a.get(b);
						e && (e.to.z = 0), i.say("");
					});
				}
				x.mesh.userData.setColor(S), t ? x.to = {
					x: T,
					y: ne,
					w: ee,
					h: D * .92,
					z: x.to.z
				} : x.to = {
					x: ne,
					y: T,
					w: D * .92,
					h: ee,
					z: x.to.z
				};
			});
		}
		for (let [e, t] of a) g.has(e) || (r.remove(t.mesh), a.delete(e));
		i.setLegend(c.length > 1 || c[0]?.name ? c.map((e, t) => ({
			label: e.name,
			color: n.series[t % n.series.length]
		})) : []), i.setCaption([s.xLabel, s.yLabel].filter(Boolean).join(" / "));
	};
	return jt(e, r, c, (e) => {
		for (let t of a.values()) t.step(e);
	}), {
		object: i.object,
		update(e) {
			s = e, c();
		}
	};
}
// src/components/charts/lines.ts
var Rt = j((e) => Bt(e, !1)), zt = j((e) => Bt(e, !0));
function Bt(e, t) {
	let n = e.theme, r = new W(2.4, {
		flexGrow: 1,
		flexShrink: 1,
		minWidth: 0,
		height: 240
	}), i = new Ot(n, r), a = [], o = [], s = {}, c = () => {
		let e = B(s.labels), c = Ct(s.series), l = Math.max(e.length, ...c.map((e) => e.values.length), 0), u = Nt(c, l, !1);
		r.content.setProperties({ height: s.height && s.height > 80 ? Math.min(s.height, 520) : 240 }), i.setY(Pt(u.min, u.max)), i.setX(e.slice(0, l), "spread"), At(r, n, 5, a);
		let d = r.aspect, f = (e) => l > 1 ? e / (l - 1) * d : d / 2;
		c.forEach((e, a) => {
			let l = n.series[a % n.series.length], p = t ? .004 + (c.length - 1 - a) * .012 : .012, m = t ? .012 + c.length * .012 : p, h = e.values.map((e, t) => e == null ? null : new O(f(t), u.y(e), m)).filter((e) => !!e), g = JSON.stringify([
				h.map((e) => [e.x.toFixed(4), e.y.toFixed(4)]),
				s.variant,
				d.toFixed(3)
			]), _ = o[a];
			if (_ || (o[a] = _ = {
				key: "",
				dots: [],
				reveal: 0,
				count: 0
			}), _.key === g) return;
			_.key = g;
			let v = h.length > _.count, y = _.count && h.length ? Math.min(1, _.count / h.length) : 0;
			if (_.count = h.length, _.tube && r.remove(_.tube), _.fill && r.remove(_.fill), _.tube = _.fill = void 0, h.length === 0) return;
			let b = Mt(h, s.variant), x = Math.max(24, h.length * (s.variant === "natural" ? 16 : 6));
			if (_.tube = V(new ae(b, x, t ? .007 : .011, 8, !1), l), _.tube.raycast = () => {}, r.add(_.tube), t) {
				let e = u.y(Math.max(u.min, 0)), t = b.getPoints(x), n = new re([
					new oe(t[0].x, e),
					...t.map((e) => new oe(e.x, e.y)),
					new oe(t[t.length - 1].x, e)
				]), i = new T(n, {
					depth: .01,
					bevelEnabled: !1,
					curveSegments: 1
				});
				i.translate(0, -e, p - .005), _.fill = V(i, l, .5, !1), _.fill.position.y = e, _.fill.scale.y = _.reveal ? 1 : .001, r.add(_.fill);
			}
			_.reveal = v ? y : 1, h.forEach((t, n) => {
				let o = _.dots[n];
				if (!o) {
					o = V(Tt, l), o.scale.setScalar(1e-4), _.dots[n] = o, r.add(o);
					let t = n;
					H(o, "pointerenter", () => {
						let n = Ct(s.series)[a]?.values.filter((e) => e != null)[t];
						i.say(`${B(s.labels)[t] ?? ""} · ${e.name || "Value"}: ${n == null ? "" : R(n)}`);
					}), H(o, "pointerleave", () => i.say(""));
				}
				o.position.copy(t), o.userData.setColor(l);
			});
			for (let e of _.dots.splice(h.length)) r.remove(e);
		});
		for (let e of o.splice(c.length)) {
			e.tube && r.remove(e.tube), e.fill && r.remove(e.fill);
			for (let t of e.dots) r.remove(t);
		}
		i.setLegend(c.length > 1 || c[0]?.name ? c.map((e, t) => ({
			label: e.name,
			color: n.series[t % n.series.length]
		})) : []), i.setCaption([s.xLabel, s.yLabel].filter(Boolean).join(" / "));
	};
	return jt(e, r, c, (e) => {
		for (let t of o) {
			if (t.reveal = U(t.reveal, 1, e, 260), t.tube) {
				let e = t.tube.geometry.index?.count ?? 0, n = Math.floor(e * t.reveal / 6) * 6;
				t.tube.geometry.setDrawRange(0, n);
			}
			t.fill && (t.fill.scale.y = U(t.fill.scale.y, 1, e, 220)), t.dots.forEach((n, r) => {
				let i = t.count <= 1 || r / (t.count - 1) <= t.reveal + .001, a = U(n.scale.x, i ? .022 : 1e-4, e, 90);
				n.scale.set(a, a, a);
			});
		}
	}), {
		object: i.object,
		update(e) {
			s = e, c();
		}
	};
}
// src/components/charts/radar.ts
var Vt = j((e) => {
	let t = e.theme, n = new W(1, {
		width: 320,
		height: 320
	}), r = new m({
		flexDirection: "column",
		gap: 6,
		width: "100%",
		alignItems: "center"
	}), i = new y({
		...M(t, "small"),
		text: " "
	}), a = new m({
		width: 460,
		height: 320,
		alignItems: "center",
		justifyContent: "center"
	});
	a.add(n.content);
	let o = new m({
		flexDirection: "row",
		flexWrap: "wrap",
		gap: 14,
		justifyContent: "center"
	});
	r.add(i, a, o);
	let s = [], c = [], l = [], u = [], d = new O(.5, .5, 0), f = .42;
	e.onFrame((e) => {
		for (let t of c) t.grow = U(t.grow, 1, e, 200), t.mesh?.scale.setScalar(Math.max(.001, t.grow));
	});
	let p = (e, t, n) => {
		let r = Math.PI / 2 - e / t * Math.PI * 2;
		return new O(d.x + Math.cos(r) * n, d.y + Math.sin(r) * n, 0);
	};
	return {
		object: r,
		update(e) {
			let r = B(e.labels), h = Ct(e.series), g = Math.max(3, r.length), _ = bt(Math.max(1, ...h.flatMap((e) => e.values.map((e) => e ?? 0)))), v = `${g}`;
			if (s[0]?.userData.key !== v) {
				for (let e of s.splice(0)) n.remove(e);
				for (let e = 1; e <= 4; e++) {
					let r = Array.from({ length: g + 1 }, (t, n) => p(n % g, g, f * e / 4)), i = V(new ae(Mt(r, "linear"), g * 4, .0025, 4, !0), t.color.border);
					i.raycast = () => {}, i.userData.key = v, s.push(i), n.add(i);
				}
				for (let e = 0; e < g; e++) {
					let r = V(new ae(new E(d, p(e, g, f)), 2, .0022, 4), t.color.border);
					r.raycast = () => {}, r.userData.key = v, s.push(r), n.add(r);
				}
			}
			h.forEach((e, a) => {
				let o = t.series[a % t.series.length], s = Array.from({ length: g }, (t, n) => p(n, g, f * Math.max(0, e.values[n] ?? 0) / _).sub(d)), l = JSON.stringify(s.map((e) => [e.x.toFixed(4), e.y.toFixed(4)])), u = c[a];
				if (u || (c[a] = u = {
					key: "",
					grow: 0
				}), u.key === l) return;
				u.key = l, u.mesh && n.remove(u.mesh);
				let m = new T(new re(s.map((e) => new oe(e.x, e.y))), {
					depth: .006,
					bevelEnabled: !1
				});
				u.mesh = V(m, o, .45, !1), u.mesh.position.set(d.x, d.y, .006 + a * .01), u.mesh.scale.setScalar(Math.max(.001, u.grow)), H(u.mesh, "pointerenter", () => i.setProperties({ text: `${e.name}: ${e.values.map((e, t) => `${r[t] ?? t + 1} ${e ?? "–"}`).join(", ")}` })), H(u.mesh, "pointerleave", () => i.setProperties({ text: " " })), n.add(u.mesh);
			});
			for (let e of c.splice(h.length)) e.mesh && n.remove(e.mesh);
			r.forEach((e, n) => {
				l[n] || a.add(l[n] = new y({
					fontSize: 12,
					color: t.color.text,
					positionType: "absolute",
					text: "",
					width: 120,
					textAlign: "center"
				}));
				let r = p(n, g, .5);
				l[n].setProperties({
					text: e,
					positionLeft: 70 + r.x * 320 - 60,
					positionTop: (1 - r.y) * 320 - 8
				});
			});
			for (let e of l.splice(r.length)) e.removeFromParent();
			h.forEach((e, n) => {
				if (!u[n]) {
					let e = new m({
						flexDirection: "row",
						alignItems: "center",
						gap: 6
					});
					e.add(new m({
						width: 10,
						height: 10,
						borderRadius: 3
					}), new y({
						fontSize: 12,
						color: t.color.text,
						text: ""
					})), o.add(u[n] = e);
				}
				let [r, i] = u[n].children;
				r.setProperties({ backgroundColor: t.series[n % t.series.length] }), i.setProperties({ text: e.name });
			});
			for (let e of u.splice(h.length)) e.removeFromParent();
		}
	};
});
// src/components/charts/slices.ts
function Ht(e) {
	let t = Array.isArray(e.values) ? e.values : [], n = B(e.labels);
	return t.length && t.every((e) => e?.props) ? t.map((e) => e.props).map((e) => ({
		label: String(e.category ?? ""),
		value: Math.max(0, z(e.value) ?? 0)
	})) : t.map((e, t) => ({
		label: n[t] ?? `#${t + 1}`,
		value: Math.max(0, z(e) ?? 0)
	}));
}
function Ut(e, t, n, r, i, a) {
	let o = new re();
	return o.moveTo(e + Math.cos(i) * r, t + Math.sin(i) * r), o.absarc(e, t, r, i, a, !1), n > 0 ? (o.lineTo(e + Math.cos(a) * n, t + Math.sin(a) * n), o.absarc(e, t, n, a, i, !0)) : o.lineTo(e, t), o.closePath(), o;
}
function Wt(e) {
	let t = new m({
		flexDirection: "column",
		gap: 8,
		flexGrow: 1,
		flexShrink: 1,
		minWidth: 0,
		justifyContent: "center"
	}), n = [];
	return {
		object: t,
		set(r, i) {
			r.forEach((r, a) => {
				let o = n[a];
				if (!o) {
					let r = new m({
						flexDirection: "row",
						alignItems: "flex-start",
						gap: 8
					}), i = new m({
						width: 10,
						height: 10,
						borderRadius: 3,
						flexShrink: 0,
						marginTop: 4
					}), s = new m({
						flexDirection: "column",
						flexShrink: 1,
						minWidth: 0
					}), c = new y({
						fontSize: 13,
						color: e.color.text,
						text: "",
						wordBreak: "break-word"
					}), l = new y({
						fontSize: 12,
						color: e.color.muted,
						text: ""
					});
					s.add(c, l), r.add(i, s), t.add(r), n[a] = o = {
						root: r,
						dot: i,
						label: c,
						value: l
					};
				}
				o.dot.setProperties({ backgroundColor: r.color }), o.label.setProperties({ text: r.label }), o.value.setProperties({ text: `${R(r.value)}${i > 0 ? ` (${Math.round(r.value / i * 100)}%)` : ""}` });
			});
			for (let e of n.splice(r.length)) e.root.removeFromParent();
		}
	};
}
var Gt = j((e) => {
	let t = e.theme, n = new W(1, {
		width: 260,
		height: 260
	}), r = new y({
		...M(t, "small"),
		text: " "
	}), i = new m({
		flexDirection: "row",
		gap: 24,
		alignItems: "center",
		width: "100%"
	}), a = Wt(t);
	i.add(n.content, a.object);
	let o = new m({
		flexDirection: "column",
		gap: 6,
		width: "100%"
	});
	o.add(r, i);
	let s = [], c = {
		semi: !1,
		donut: !1
	}, l = (e) => {
		e.mesh && e.mesh.geometry.dispose();
		let t = c.semi, r = t ? 1 : .5, i = t ? .04 : .5, a = t ? .94 : .46, o = c.donut ? a * .56 : 0, s = new T(Ut(0, 0, o, a, e.a0, Math.max(e.a0 + 1e-4, e.a1)), {
			depth: .024,
			bevelEnabled: !0,
			bevelThickness: .004,
			bevelSize: .004,
			bevelSegments: 2,
			curveSegments: 48
		});
		e.mesh ? e.mesh.geometry = s : (e.mesh = V(s, e.color), n.add(e.mesh));
		let l = (e.a0 + e.a1) / 2;
		e.mesh.position.set(r + Math.cos(l) * e.lift, i + Math.sin(l) * e.lift, e.lift * .6);
	};
	return e.onFrame((e) => {
		for (let t of s) {
			let n = U(t.a0, t.to0, e, 160), r = U(t.a1, t.to1, e, 160), i = U(t.lift, t.liftTo, e, 90);
			n === t.a0 && r === t.a1 && i === t.lift && t.mesh || (t.a0 = n, t.a1 = r, t.lift = i, l(t));
		}
	}), {
		object: o,
		update(e) {
			let i = Ht(e), o = i.reduce((e, t) => e + t.value, 0), u = e.appearance === "semiCircular", d = e.variant === "donut";
			if (u !== c.semi || d !== c.donut) {
				c = {
					semi: u,
					donut: d
				}, n.setAspect(u ? 2 : 1), n.content.setProperties(u ? {
					width: 320,
					height: 160
				} : {
					width: 260,
					height: 260
				});
				for (let e of s) l(e);
			}
			let f = u ? Math.PI : Math.PI * 2, p = u ? Math.PI : Math.PI / 2, m = 0;
			i.forEach((n, i) => {
				let a = t.series[i % t.series.length], c = p - (o ? m / o * f : 0);
				m += n.value;
				let u = p - (o ? m / o * f : 0), d = s[i];
				if (!d) {
					d = s[i] = {
						a0: c,
						a1: c,
						to0: c,
						to1: c,
						lift: 0,
						liftTo: 0,
						color: a
					}, l(d);
					let t = i;
					H(d.mesh, "pointerenter", () => {
						s[t].liftTo = .035;
						let n = Ht(e), i = n.reduce((e, t) => e + t.value, 0);
						r.setProperties({ text: `${n[t]?.label}: ${R(n[t]?.value ?? 0)}${i ? ` (${Math.round((n[t]?.value ?? 0) / i * 100)}%)` : ""}` });
					}), H(d.mesh, "pointerleave", () => {
						s[t].liftTo = 0, r.setProperties({ text: " " });
					});
				}
				d.to0 = u, d.to1 = c, d.color = a, d.mesh?.userData.setColor(a);
			});
			for (let e of s.splice(i.length)) e.mesh && n.remove(e.mesh);
			a.set(i.map((e, n) => ({
				...e,
				color: t.series[n % t.series.length]
			})), o);
		}
	};
}), Kt = j((e) => {
	let t = e.theme, n = new W(1, {
		width: 260,
		height: 260
	}), r = new m({
		flexDirection: "row",
		gap: 24,
		alignItems: "center",
		width: "100%"
	}), i = Wt(t);
	r.add(n.content, i.object);
	let a = [], o = Math.PI * 1.5, s = (e, t) => {
		let n = Math.min(.06, .34 / Math.max(1, e.rings)), r = .47 - e.ring * (n + .012), i = Math.PI / 2;
		return new T(Ut(.5, .5, r - n, r, i - Math.max(1e-4, t) * o, i), {
			depth: .022,
			bevelEnabled: !1,
			curveSegments: 64
		});
	};
	return e.onFrame((e) => {
		for (let t of a) {
			let n = U(t.frac, t.to, e, 200);
			n !== t.frac && t.mesh && (t.frac = n, t.mesh.geometry.dispose(), t.mesh.geometry = s(t, n));
		}
	}), {
		object: r,
		update(e) {
			let r = Ht(e), o = Math.max(1e-9, ...r.map((e) => e.value));
			r.forEach((e, i) => {
				let c = t.series[i % t.series.length], l = a[i], u = !l || l.rings !== r.length;
				l ||= a[i] = {
					frac: 0,
					to: 0,
					ring: i,
					rings: r.length
				}, l.ring = i, l.rings = r.length, l.to = e.value / o, u && (l.track && n.remove(l.track), l.track = V(s(l, 1), t.color.sunk), l.track.position.z = -.012, l.track.raycast = () => {}, n.add(l.track), l.mesh && (l.mesh.geometry.dispose(), l.mesh.geometry = s(l, l.frac))), l.mesh || (l.mesh = V(s(l, l.frac), c), n.add(l.mesh)), l.mesh.userData.setColor(c);
			});
			for (let e of a.splice(r.length)) e.mesh && n.remove(e.mesh), e.track && n.remove(e.track);
			i.set(r.map((e, n) => ({
				...e,
				color: t.series[n % t.series.length]
			})), r.reduce((e, t) => e + t.value, 0));
		}
	};
}), qt = j((e) => {
	let t = e.theme, n = new W(14, {
		width: "100%",
		height: 44
	}), r = new Ot(t, n, { yAxisWidth: 0 });
	r.yAxis.setProperties({ display: "none" }), r.xAxis.setProperties({ display: "none" });
	let i = [], a = {}, o = () => {
		let e = Ht(a), o = e.reduce((e, t) => e + t.value, 0), s = n.aspect, c = 0;
		e.forEach((e, l) => {
			let u = t.series[l % t.series.length], d = i[l], f = o ? c / o * s : 0, p = o ? e.value / o * s : 0;
			if (c += e.value, !d) {
				d = i[l] = new kt(u), d.depth = .024, d.start(f, 0, 0, 1, !0), n.add(d.mesh);
				let e = l;
				H(d.mesh, "pointerenter", () => {
					let t = Ht(a), n = t.reduce((e, t) => e + t.value, 0);
					r.say(`${t[e]?.label}: ${R(t[e]?.value ?? 0)}${n ? ` (${Math.round((t[e]?.value ?? 0) / n * 100)}%)` : ""}`), i[e].to.z = .015;
				}), H(d.mesh, "pointerleave", () => {
					r.say(""), i[e].to.z = 0;
				});
			}
			d.mesh.userData.setColor(u), d.to = {
				x: f + .004,
				y: 0,
				w: Math.max(0, p - .008),
				h: 1,
				z: d.to.z
			};
		});
		for (let t of i.splice(e.length)) n.remove(t.mesh);
		r.setLegend(e.map((e, n) => ({
			label: `${e.label} ${o ? Math.round(e.value / o * 100) : 0}%`,
			color: t.series[n % t.series.length]
		})));
	};
	return jt(e, n, o, (e) => {
		for (let t of i) t.step(e);
	}), {
		object: r.object,
		update(e) {
			a = e, o();
		}
	};
}), Jt = j((e) => {
	let t = e.theme, n = new W(2.4, {
		flexGrow: 1,
		flexShrink: 1,
		minWidth: 0,
		height: 260
	}), r = new Ot(t, n), i = [], a = /* @__PURE__ */ new Map(), o = {}, s = () => {
		let e = (Array.isArray(o.datasets) ? o.datasets : []).map((e) => e?.props).filter((e) => !!e).map((e) => ({
			name: String(e.name ?? ""),
			points: (Array.isArray(e.points) ? e.points : []).map((e) => e?.props).filter(Boolean).map((e) => ({
				x: z(e.x),
				y: z(e.y),
				z: z(e.z)
			})).filter((e) => e.x != null && e.y != null)
		})), s = e.flatMap((e) => e.points), c = (e) => e.length ? St(Math.min(...e), Math.max(...e), !1) : {
			min: 0,
			max: 1
		}, l = c(s.map((e) => e.x)), u = c(s.map((e) => e.y)), d = s.map((e) => e.z).filter((e) => e != null), f = d.length ? Math.max(...d.map(Math.abs), 1e-9) : 0;
		r.setY(Pt(u.min, u.max)), r.setX(Pt(l.min, l.max).reverse(), "spread"), At(n, t, 5, i);
		let p = n.aspect, m = /* @__PURE__ */ new Set();
		e.forEach((e, i) => {
			let o = t.series[i % t.series.length];
			e.points.forEach((t, s) => {
				let c = `${i}:${s}`;
				m.add(c);
				let h = t.z != null && f ? .012 + Math.abs(t.z) / f * .07 : .014, g = new O((t.x - l.min) / (l.max - l.min) * p, (t.y - u.min) / (u.max - u.min), h), _ = a.get(c);
				_ || (_ = {
					mesh: V(Tt, o, .92),
					to: g,
					s: 0
				}, _.mesh.scale.setScalar(1e-4), _.mesh.position.copy(g), a.set(c, _), n.add(_.mesh), H(_.mesh, "pointerenter", () => r.say(`${e.name}: x ${R(t.x)}, y ${R(t.y)}${t.z == null ? "" : `, z ${R(t.z)}`}`)), H(_.mesh, "pointerleave", () => r.say(""))), _.to = g, _.mesh.userData.setColor(o), d.length ? _.stem || (_.stem = V(wt, o, .35), _.stem.raycast = () => {}, n.add(_.stem)) : _.stem && (n.remove(_.stem), _.stem = void 0);
			});
		});
		for (let [e, t] of a) m.has(e) || (n.remove(t.mesh), t.stem && n.remove(t.stem), a.delete(e));
		r.setLegend(e.length > 1 || e[0]?.name ? e.map((e, n) => ({
			label: e.name,
			color: t.series[n % t.series.length]
		})) : []), r.setCaption([o.xLabel, o.yLabel].filter(Boolean).join(" / "));
	};
	return jt(e, n, s, (e) => {
		for (let t of a.values()) t.s = U(t.s, .024, e, 120), t.mesh.position.lerp(t.to, 1 - Math.exp(-e / 140)), t.mesh.scale.setScalar(Math.max(1e-4, t.s)), t.stem && (t.stem.position.set(t.mesh.position.x - .002, t.mesh.position.y - .002, 0), t.stem.scale.set(.004, .004, Math.max(1e-4, t.mesh.position.z)));
	}), {
		object: r.object,
		update(e) {
			o = e, s();
		}
	};
}), Yt = j((e) => {
	let t = new m({
		flexDirection: "column",
		width: "100%"
	}), n = new qe(e.theme);
	return t.add(n.object), {
		object: t,
		update(r) {
			t.setProperties(we(e.theme, r.variant ?? "clear")), n.set(r.textMarkdown);
		}
	};
}), Xt = {
	info: "info",
	success: "circle-check",
	warning: "triangle-alert",
	error: "circle-alert",
	danger: "circle-alert",
	neutral: "message-square"
};
function Zt(e) {
	let t = new m({
		flexDirection: "row",
		gap: 12,
		padding: 14,
		borderRadius: e.theme.radius.m,
		borderLeftWidth: 4,
		width: "100%",
		transformTranslateZ: 2
	}), n = new I(20), r = new m({
		flexDirection: "column",
		gap: 4,
		flexGrow: 1,
		flexShrink: 1,
		minWidth: 0
	}), i = new N(e.theme, "small-heavy"), a = new qe(e.theme, "small");
	return r.add(i.object, a.object), t.add(n.object, r), {
		object: t,
		set(r, o, s) {
			let c = Ue(e.theme, r === "neutral" ? void 0 : r);
			t.setProperties({
				backgroundColor: c.bg,
				borderColor: c.fg
			}), n.set(Xt[r] ?? "info"), n.style(20, c.fg), i.set(o), a.set(s ?? "");
		}
	};
}
var Qt = j((e) => {
	let t = Zt(e), n;
	return {
		object: t.object,
		update(r) {
			let i = e.stateField("visible", r.visible), a = !i.isReactive || i.value === !0 || i.value === "true";
			t.object.setProperties({ display: a ? "flex" : "none" }), i.isReactive && a && !n && (n = setTimeout(() => {
				n = void 0, i.setValue(!1);
			}, 3e3)), !a && n && (clearTimeout(n), n = void 0), t.set(r.variant ?? "info", r.title, r.description);
		},
		dispose() {
			n && clearTimeout(n);
		}
	};
}), $t = j((e) => {
	let t = Zt(e);
	return {
		object: t.object,
		update(e) {
			t.set(e.variant ?? "neutral", e.title, e.description);
		}
	};
});
function en(e, t) {
	let n = new m({
		width: "100%",
		height: t,
		borderRadius: e.theme.radius.m,
		backgroundColor: e.theme.color.sunk,
		overflow: "hidden",
		alignItems: "center",
		justifyContent: "center"
	}), r = new y({
		...M(e.theme, "small"),
		positionType: "absolute",
		textAlign: "center",
		padding: 12
	}), i = new g({
		width: "100%",
		height: "100%",
		objectFit: "cover"
	});
	n.add(r, i);
	let a = "";
	return {
		object: n,
		set(t, n) {
			let o = F(e, t) ?? "";
			r.setProperties({
				text: String(n ?? "") || "Image",
				display: o ? "none" : "flex"
			}), o !== a && (a = o, i.setProperties({
				src: o || void 0,
				display: o ? "flex" : "none"
			}));
		}
	};
}
var tn = j((e) => {
	let t = en(e, 220);
	return {
		object: t.object,
		update: (e) => t.set(e.src, e.alt)
	};
}), nn = j((e) => {
	let t = en(e, 260);
	return {
		object: t.object,
		update: (e) => t.set(e.src, e.alt)
	};
}), rn = j((e) => {
	let t = new m({
		flexDirection: "row",
		flexWrap: "wrap",
		gap: 10,
		width: "100%"
	}), n = [], r = -1, i = en(e, 360), a = new m({
		width: "100%",
		flexDirection: "column",
		gap: 6,
		display: "none"
	}), o = new N(e.theme, "small");
	a.add(i.object, o.object);
	let s = new m({
		flexDirection: "column",
		gap: 10,
		width: "100%"
	});
	s.add(a, t);
	let c = [], l = () => {
		let e = c[r];
		a.setProperties({ display: e ? "flex" : "none" }), e && (i.set(e.src, e.alt), o.set(e.details ?? e.alt ?? ""));
	};
	return {
		object: s,
		update(i) {
			c = (i.images ?? []).filter((e) => e && typeof e == "object"), c.forEach((i, a) => {
				let o = n[a];
				if (!o) {
					let i = new m({
						flexDirection: "column",
						gap: 4,
						width: "31.5%",
						cursor: "pointer"
					}), s = en(e, 130), c = new N(e.theme, "small");
					i.add(s.object, c.object), i.setProperties({ onClick: () => {
						r = r === a ? -1 : a, l();
					} }), t.add(i), n[a] = o = {
						root: i,
						view: s,
						caption: c
					};
				}
				o.view.set(i.src, i.alt), o.caption.set(i.details ?? "");
			});
			for (let e of n.splice(c.length)) e.root.removeFromParent();
			l();
		}
	};
}), an = j((e) => {
	let t = new m({
		flexDirection: "column",
		width: "100%",
		backgroundColor: "#24211f",
		borderRadius: e.theme.radius.m,
		overflow: "hidden",
		transformTranslateZ: 2
	}), n = new m({
		paddingX: 14,
		paddingY: 8,
		backgroundColor: "#302c29",
		flexDirection: "row"
	}), r = new y({
		fontSize: e.theme.font.xs,
		color: "#b9b1a6",
		text: ""
	});
	n.add(r);
	let i = new y({
		fontSize: e.theme.font.s,
		color: "#efe9df",
		whiteSpace: "pre",
		lineHeight: "155%",
		padding: 14
	});
	return t.add(n, i), {
		object: t,
		update(e) {
			r.setProperties({ text: e.language || "code" }), i.setProperties({ text: e.codeString || " " });
		}
	};
}), on = j((e) => {
	let t = new m({
		flexDirection: "column",
		gap: 2
	}), n = new N(e.theme, "small-heavy"), r = new N(e.theme, "small");
	return t.add(n.object, r.object), {
		object: t,
		update(e) {
			n.set(e.heading), r.set(e.description);
		}
	};
}), sn = j((e) => {
	let t = new N(e.theme, "label");
	return {
		object: t.object,
		update: (e) => t.set(e.text)
	};
}), cn = j((e) => {
	let t = new m({
		flexDirection: "column",
		gap: 0,
		width: "100%"
	}), n = [];
	return {
		object: t,
		update(r) {
			let i = (r.items ?? []).map((e) => e?.props ?? {});
			i.forEach((r, a) => {
				let o = n[a];
				if (!o) {
					let r = new m({
						flexDirection: "row",
						gap: 14
					}), i = new m({
						flexDirection: "column",
						alignItems: "center",
						flexShrink: 0
					}), s = new m({
						width: 28,
						height: 28,
						borderRadius: 14,
						backgroundColor: e.theme.color.accent,
						alignItems: "center",
						justifyContent: "center",
						transformTranslateZ: 3
					}), c = new y({
						fontSize: e.theme.font.s,
						fontWeight: "bold",
						color: e.theme.color.accentText,
						text: ""
					});
					s.add(c);
					let l = new m({
						width: 2,
						flexGrow: 1,
						minHeight: 12,
						backgroundColor: e.theme.color.border
					});
					i.add(s, l);
					let u = new m({
						flexDirection: "column",
						gap: 4,
						paddingBottom: 16,
						flexGrow: 1,
						flexShrink: 1,
						minWidth: 0,
						paddingTop: 3
					}), d = new N(e.theme, "small-heavy"), f = new qe(e.theme, "small");
					u.add(d.object, f.object), r.add(i, u), t.add(r), n[a] = o = {
						root: r,
						num: c,
						title: d,
						details: f,
						line: l
					};
				}
				o.num.setProperties({ text: String(a + 1) }), o.title.set(r.title), o.details.set(r.details ?? ""), o.line.setProperties({ display: a === i.length - 1 ? "none" : "flex" });
			});
			for (let e of n.splice(i.length)) e.root.removeFromParent();
			n.length && n[n.length - 1].line.setProperties({ display: "none" });
		}
	};
}), ln = {
	sm: {
		font: 12,
		py: 2,
		px: 8,
		icon: 12
	},
	md: {
		font: 13,
		py: 4,
		px: 10,
		icon: 14
	},
	lg: {
		font: 15,
		py: 6,
		px: 12,
		icon: 16
	}
}, un = class {
	theme;
	object;
	icon = new I(14);
	label;
	constructor(e) {
		this.theme = e, this.object = new m({
			flexDirection: "row",
			alignItems: "center",
			gap: 5,
			borderRadius: 999,
			flexShrink: 0
		}), this.label = new y({
			text: "",
			fontWeight: "medium"
		}), this.object.add(this.icon.object, this.label);
	}
	set(e, t = {}) {
		let n = ln[t.size ?? "md"] ?? ln.md, r = Ue(this.theme, t.variant);
		this.object.setProperties({
			paddingX: n.px,
			paddingY: n.py,
			backgroundColor: r.bg
		}), this.label.setProperties({
			text: String(e ?? ""),
			fontSize: n.font,
			color: r.fg
		});
		let i = ze(t.icon);
		this.icon.object.setProperties({ display: i ? "flex" : "none" }), i && (this.icon.set(i.name, i.category), this.icon.style(n.icon, r.fg));
	}
}, dn = j((e) => {
	let t = new un(e.theme);
	return {
		object: t.object,
		update: (e) => t.set(e.text, e)
	};
}), fn = j((e) => {
	let t = new m({
		flexDirection: "row",
		flexWrap: "wrap",
		gap: 6
	}), n = [];
	return {
		object: t,
		update(r) {
			let i = (r.tags ?? []).filter((e) => e != null);
			i.forEach((i, a) => {
				n[a] || (n[a] = new un(e.theme), t.add(n[a].object)), n[a].set(i, { size: r.size });
			});
			for (let e of n.splice(i.length)) A(e.object);
		}
	};
}), pn = j((e) => {
	let t = new m({
		flexDirection: "column",
		width: "100%"
	}), n = [];
	return {
		object: t,
		update(r) {
			let i = r.size === "small", a = [
				...r.header && !i ? [{
					...r.header,
					kind: "header"
				}] : [],
				...(r.rows ?? []).filter(Boolean).map((e) => ({
					...e,
					kind: "row"
				})),
				...r.footer && !i ? [{
					...r.footer,
					kind: "footer"
				}] : []
			];
			a.forEach((r, o) => {
				let s = n[o];
				if (!s) {
					let e = new m({
						flexDirection: "row",
						justifyContent: "space-between",
						gap: 16,
						width: "100%"
					}), r = new y({
						text: "",
						flexShrink: 1,
						minWidth: 0
					}), i = new y({
						text: "",
						textAlign: "right",
						flexShrink: 0
					});
					e.add(r, i), t.add(e), n[o] = s = {
						root: e,
						left: r,
						right: i
					};
				}
				let c = r.kind !== "row", l = i ? e.theme.font.s : e.theme.font.m;
				s.root.setProperties({
					paddingY: i ? 6 : 10,
					borderTopWidth: +(r.kind === "footer"),
					borderBottomWidth: +(r.kind === "header" || r.kind === "row" && a[o + 1]?.kind === "row"),
					borderColor: e.theme.color.border
				}), s.left.setProperties({
					text: r.left ?? "",
					fontSize: l,
					color: c ? e.theme.color.text : e.theme.color.muted,
					fontWeight: c ? "bold" : "normal"
				}), s.right.setProperties({
					text: r.right ?? "",
					fontSize: l,
					color: e.theme.color.text,
					fontWeight: c || r.rightVariant === "number" ? "semi-bold" : "normal"
				});
			});
			for (let e of n.splice(a.length)) A(e.root);
		}
	};
}), mn = class {
	ctx;
	object;
	badge;
	num;
	img;
	title;
	subtitle;
	cta;
	props = { title: "" };
	constructor(e) {
		this.ctx = e;
		let t = e.theme;
		this.object = new m({
			flexDirection: "row",
			alignItems: "center",
			gap: 12,
			paddingY: 10,
			paddingX: 8,
			borderRadius: t.radius.s,
			width: "100%"
		}), this.badge = new m({
			width: 32,
			height: 32,
			borderRadius: t.radius.s,
			backgroundColor: t.color.sunk,
			alignItems: "center",
			justifyContent: "center",
			flexShrink: 0,
			overflow: "hidden"
		}), this.num = new y({
			text: "",
			fontSize: t.font.s,
			fontWeight: "bold",
			color: t.color.accent
		}), this.img = new g({
			width: "100%",
			height: "100%",
			objectFit: "cover"
		}), this.badge.add(this.num, this.img);
		let n = new m({
			flexDirection: "column",
			gap: 2,
			flexGrow: 1,
			flexShrink: 1,
			minWidth: 0
		});
		this.title = new N(t, "small-heavy"), this.subtitle = new N(t, "small"), n.add(this.title.object, this.subtitle.object), this.cta = new N(t, "small", "", {
			color: t.color.accent,
			fontWeight: "semi-bold",
			flexShrink: 0
		}), this.object.add(this.badge, n, this.cta.object), this.object.setProperties({ onClick: Ee(() => !e.isStreaming && !!this.props.action, () => e.triggerAction(this.props.title, this.props.action)) });
	}
	set(e, t, n = "number", r = !1) {
		this.props = e;
		let i = n === "image" && e.image?.src;
		this.badge.setProperties({
			width: r ? 24 : 32,
			height: r ? 24 : 32
		}), this.num.setProperties({
			text: String(t + 1),
			display: i ? "none" : "flex"
		}), this.img.setProperties({
			src: F(this.ctx, i),
			display: i ? "flex" : "none"
		}), this.title.set(e.title), this.subtitle.set(r ? "" : e.subtitle);
		let a = !!e.action;
		this.cta.set(a ? e.actionLabel ?? "Open" : ""), this.object.setProperties({
			paddingY: r ? 6 : 10,
			cursor: a ? "pointer" : "default",
			hover: a ? { backgroundColor: this.ctx.theme.color.sunk } : {}
		});
	}
}, hn = j((e) => {
	let t = new m({
		flexDirection: "column",
		width: "100%"
	}), n = [];
	return {
		object: t,
		update(r) {
			let i = (r.items ?? []).map((e) => e?.props).filter((e) => !!e);
			i.forEach((i, a) => {
				n[a] || (n[a] = new mn(e), t.add(n[a].object)), n[a].set(i, a, r.variant, r.size === "small");
			});
			for (let e of n.splice(i.length)) A(e.object);
		}
	};
}), gn = j((e) => {
	let t = new mn(e);
	return {
		object: t.object,
		update: (e) => t.set(e, 0, e.image ? "image" : "number")
	};
}), G = class {
	ctx;
	rules = [];
	key = "";
	registered;
	constructor(e) {
		this.ctx = e;
	}
	sync(e, t, n) {
		let r = JSON.stringify(t ?? null);
		r !== this.key && (this.key = r, this.rules = c(t));
		let i = this.ctx.scope.validator, a = !this.ctx.isStreaming && this.rules.length > 0 && !!i;
		this.registered && (!a || this.registered !== e) && this.release(), a && (i.registerField(e, this.rules, n), this.registered = e);
	}
	get has() {
		return this.rules.length > 0;
	}
	validate(e, t) {
		this.has && this.ctx.scope.validator?.validateField(e, t, this.rules);
	}
	clear(e) {
		this.has && this.ctx.scope.validator?.clearFieldError(e);
	}
	release() {
		this.registered && this.ctx.scope.validator?.unregisterField(this.registered), this.registered = void 0;
	}
};
function _n(e) {
	if (!a(e)) return;
	let t = e.props.name;
	return t && typeof t == "object" && typeof t.name == "string" ? t.name : typeof t == "string" ? t : void 0;
}
var vn = () => typeof document < "u", yn = class {
	object;
	input;
	fallback;
	value = "";
	onChange = () => {};
	onFocus = () => {};
	onBlur = () => {};
	theme;
	constructor(e, t = !1) {
		let n = e.theme;
		this.theme = n, this.object = new m({
			width: "100%",
			paddingX: 12,
			paddingY: 9,
			borderRadius: n.radius.s,
			borderWidth: 1,
			borderColor: n.color.border,
			backgroundColor: n.color.surface,
			cursor: "text"
		}), this.object.userData.textBox = this;
		let r = {
			...M(n, "body"),
			width: "100%"
		};
		if (vn()) {
			let e = {
				...r,
				placeholder: "",
				placeholderStyle: { color: n.color.muted },
				onValueChange: (e) => {
					this.value = e, this.onChange(e);
				},
				onFocusChange: (e) => {
					this.object.setProperties({ borderColor: e ? n.color.accent : n.color.border }), e ? this.onFocus() : this.onBlur(this.value);
				}
			};
			this.input = t ? new b(e) : new _(e), this.object.add(this.input), this.object.setProperties({ onClick: () => this.input?.focus() });
		} else this.fallback = new y({
			...r,
			text: ""
		}), this.object.add(this.fallback);
	}
	type(e) {
		this.disabled || (this.onFocus(), this.value = e, this.input?.setProperties({ value: e }), this.fallback?.setProperties({
			text: e,
			color: this.theme.color.text
		}), this.onChange(e), this.onBlur(e));
	}
	disabled = !1;
	set(e, t) {
		this.disabled = !!t.disabled, this.value = e == null ? "" : String(e);
		let n = t.type === "password" ? "password" : t.type === "number" ? "number" : "text";
		this.input?.setProperties({
			value: this.value,
			placeholder: t.placeholder ?? "",
			disabled: !!t.disabled,
			type: n
		}), this.fallback?.setProperties({
			text: this.value || t.placeholder || "",
			color: this.value ? this.theme.color.text : this.theme.color.muted
		}), this.object.setProperties({
			opacity: t.disabled ? .6 : 1,
			minHeight: t.rows ? t.rows * 22 + 18 : void 0
		});
	}
}, bn = j((e) => {
	let t = new m({
		flexDirection: "column",
		gap: 16,
		width: "100%"
	}), n = new m({
		flexDirection: "column",
		gap: 16,
		width: "100%"
	}), r = new m({
		flexDirection: "column",
		width: "100%"
	});
	t.add(n, r);
	let i = {}, a = u({
		get: () => i,
		update: (t) => {
			let n = typeof t == "function" ? t(i) : t;
			n !== i && (i = n, e.refresh());
		}
	}), o = e.slot(n), s = e.slot(r);
	return {
		object: t,
		update(e) {
			let t = {
				formName: e.name,
				validator: a
			};
			o.set(e.fields, t), s.set(e.buttons, t);
		}
	};
}), xn = j((e) => {
	let t = new m({
		flexDirection: "column",
		gap: 6,
		width: "100%"
	}), n = new N(e.theme, "label"), r = new m({
		flexDirection: "column",
		width: "100%"
	}), i = new m({
		flexDirection: "row",
		gap: 5,
		alignItems: "center"
	}), o = new I(14, e.theme.color.danger);
	o.set("circle-alert");
	let s = new N(e.theme, "small");
	i.add(o.object, s.object), t.add(n.object, r, i);
	let c = e.slot(r);
	return {
		object: t,
		update(t) {
			let r = _n(t.input), l = r ? e.scope.validator?.getFieldError(r) : void 0, u = a(t.input) && t.input.props.rules?.required === !0;
			n.set(t.label ? `${t.label}${u ? " *" : ""}` : ""), c.set(t.input), o.object.setProperties({ display: l ? "flex" : "none" }), s.set(l ?? t.hint ?? ""), s.object.setProperties({ color: l ? e.theme.color.danger : e.theme.color.muted }), i.setProperties({ display: l || t.hint ? "flex" : "none" });
		}
	};
});
function Sn(e) {
	return j((t) => {
		let n = new yn(t, e), r = new G(t), i = t.stateField("", void 0);
		return n.onChange = (e) => {
			i.setValue(e), r.clear(i.name);
		}, n.onFocus = () => r.clear(i.name), n.onBlur = (e) => r.validate(i.name, e), {
			object: n.object,
			update(a) {
				i = t.stateField(a.name, a.value), r.sync(i.name, a.rules, () => t.stateField(a.name, a.value).value), n.set(i.value ?? "", {
					placeholder: a.placeholder,
					disabled: t.isStreaming,
					type: a.type,
					rows: e ? a.rows || 3 : void 0
				});
			},
			dispose: () => r.release()
		};
	});
}
var Cn = Sn(!1), wn = Sn(!0), Tn = (e) => (Array.isArray(e) ? e : []).map((e) => e?.props).filter((e) => !!e && e.value != null), En = j((e) => {
	let t = e.theme, n = new m({
		flexDirection: "column",
		width: "100%"
	}), r = new m({
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		paddingX: 12,
		borderRadius: t.radius.s,
		borderWidth: 1,
		borderColor: t.color.border,
		backgroundColor: t.color.surface,
		cursor: "pointer"
	}), i = new N(t, "body"), a = new I(16, t.color.muted);
	a.set("chevron-down"), r.add(i.object, a.object);
	let o = new m({
		flexDirection: "column",
		marginTop: 4,
		padding: 4,
		borderRadius: t.radius.s,
		borderWidth: 1,
		borderColor: t.color.border,
		backgroundColor: t.color.surface,
		transformTranslateZ: t.lift.popover,
		display: "none"
	});
	n.add(r, o);
	let s = [], c = new G(e), l = !1;
	return r.setProperties({ onClick: () => {
		e.isStreaming || (l = !l, e.invalidate());
	} }), {
		object: n,
		update(n) {
			let u = e.stateField(n.name, n.value);
			c.sync(u.name, n.rules, () => e.stateField(n.name, n.value).value);
			let d = Tn(n.items), f = d.find((e) => e.value === u.value);
			i.set(f?.label ?? n.placeholder ?? "Select…"), i.object.setProperties({ color: f ? t.color.text : t.color.muted }), r.setProperties({
				height: n.size === "small" ? 32 : n.size === "large" ? 48 : 40,
				opacity: e.isStreaming ? .6 : 1
			}), o.setProperties({ display: l && !e.isStreaming ? "flex" : "none" }), a.set(l ? "chevron-up" : "chevron-down"), d.forEach((n, r) => {
				let i = s[r];
				if (!i) {
					let e = new m({
						paddingX: 10,
						paddingY: 8,
						borderRadius: t.radius.s,
						cursor: "pointer",
						hover: { backgroundColor: t.color.sunk }
					}), n = new y({
						...M(t, "body"),
						text: ""
					});
					e.add(n), o.add(e), s[r] = i = {
						root: e,
						label: n
					};
				}
				i.label.setProperties({
					text: n.label,
					fontWeight: n.value === u.value ? "semi-bold" : "normal",
					color: n.value === u.value ? t.color.accent : t.color.text
				}), i.root.setProperties({ onClick: () => {
					u.setValue(n.value), c.validate(u.name, n.value), l = !1, e.invalidate();
				} });
			});
			for (let e of s.splice(d.length)) A(e.root);
		},
		dispose: () => c.release()
	};
}), Dn = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December"
], On = (e) => String(e).padStart(2, "0"), kn = (e) => `${e.getFullYear()}-${On(e.getMonth() + 1)}-${On(e.getDate())}`, An = (e) => {
	if (e instanceof Date) return isNaN(e.getTime()) ? void 0 : e;
	let t = typeof e == "string" ? e.match(/^(\d{4})-(\d{2})-(\d{2})$/) : null;
	if (t) return new Date(Number(t[1]), Number(t[2]) - 1, Number(t[3]));
	if (typeof e == "string" || typeof e == "number") {
		let t = new Date(e);
		return isNaN(t.getTime()) ? void 0 : t;
	}
}, jn = (e, t) => !!e && !!t && e.toDateString() === t.toDateString(), Mn = (e) => e ? e.toLocaleDateString("en-US", {
	month: "short",
	day: "numeric",
	year: "numeric"
}) : "", Nn = j((e) => {
	let t = e.theme, n = new m({
		flexDirection: "column",
		gap: 8,
		padding: 12,
		borderRadius: t.radius.m,
		borderWidth: 1,
		borderColor: t.color.border,
		backgroundColor: t.color.surface,
		width: 300
	}), r = new m({
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between"
	}), i = new m({
		padding: 4,
		borderRadius: 6,
		cursor: "pointer",
		hover: { backgroundColor: t.color.sunk }
	}), a = new m({
		padding: 4,
		borderRadius: 6,
		cursor: "pointer",
		hover: { backgroundColor: t.color.sunk }
	}), o = new I(16, t.color.text), s = new I(16, t.color.text);
	o.set("chevron-left"), s.set("chevron-right"), i.add(o.object), a.add(s.object);
	let c = new N(t, "small-heavy", "", {
		wordBreak: "keep-all",
		flexShrink: 0
	});
	r.add(i, c.object, a);
	let l = new m({
		flexDirection: "row",
		flexWrap: "wrap",
		width: "100%"
	}), u = new N(t, "small");
	n.add(r, l, u.object);
	let d = [];
	for (let e = 0; e < 49; e++) {
		let e = new m({
			width: "14.28%",
			height: 32,
			alignItems: "center",
			justifyContent: "center",
			borderRadius: 6
		}), n = new y({
			text: "",
			fontSize: t.font.s
		});
		e.add(n), l.add(e), d.push({
			root: e,
			label: n
		});
	}
	[
		"Su",
		"Mo",
		"Tu",
		"We",
		"Th",
		"Fr",
		"Sa"
	].forEach((e, n) => d[n].label.setProperties({
		text: e,
		color: t.color.muted,
		fontSize: t.font.xs
	}));
	let f = new G(e), p = /* @__PURE__ */ new Date();
	p = new Date(p.getFullYear(), p.getMonth(), 1);
	let h = !1;
	return i.setProperties({ onClick: () => (p = new Date(p.getFullYear(), p.getMonth() - 1, 1), e.invalidate()) }), a.setProperties({ onClick: () => (p = new Date(p.getFullYear(), p.getMonth() + 1, 1), e.invalidate()) }), {
		object: n,
		update(n) {
			let r = e.stateField(n.name, n.value);
			f.sync(r.name, n.rules, () => e.stateField(n.name, n.value).value);
			let i = n.mode === "range", a = r.value, o = An(i ? a?.from : r.value), s = i ? An(a?.to) : void 0;
			o && !h && (p = new Date(o.getFullYear(), o.getMonth(), 1), h = !0), c.set(`${Dn[p.getMonth()]} ${p.getFullYear()}`);
			let l = p.getDay(), m = new Date(p.getFullYear(), p.getMonth() + 1, 0).getDate();
			for (let n = 0; n < 42; n++) {
				let a = d[7 + n], c = n - l + 1, u = c >= 1 && c <= m, h = new Date(p.getFullYear(), p.getMonth(), c), g = u && (jn(h, o) || jn(h, s)), _ = u && i && o && s && h > o && h < s;
				a.root.setProperties({
					display: n >= 35 && l + m <= 35 ? "none" : "flex",
					backgroundColor: g ? t.color.accent : _ ? "#f8e2d9" : void 0,
					cursor: u && !e.isStreaming ? "pointer" : "default",
					hover: u && !g ? { backgroundColor: t.color.sunk } : {},
					transformTranslateZ: g ? t.lift.control : 0,
					onClick: () => {
						if (!u || e.isStreaming) return;
						let t = kn(h);
						i && (t = !o || o && s || h < o ? { from: kn(h) } : {
							from: kn(o),
							to: kn(h)
						}), r.setValue(t), f.validate(r.name, t);
					}
				}), a.label.setProperties({
					text: u ? String(c) : "",
					color: g ? t.color.accentText : t.color.text,
					fontWeight: g ? "bold" : "normal"
				});
			}
			u.set(i ? o ? `${Mn(o)} – ${s ? Mn(s) : "…"}` : "Pick a start and end date" : o ? Mn(o) : "Pick a date");
		},
		dispose: () => f.release()
	};
}), Pn = j((e) => {
	let t = e.theme, n = new m({
		flexDirection: "column",
		gap: 8,
		width: "100%"
	}), r = new m({
		flexDirection: "row",
		justifyContent: "space-between"
	}), i = new N(t, "label"), a = new N(t, "small-heavy", "", { color: t.color.accent });
	r.add(i.object, a.object);
	let o = new m({
		flexDirection: "row",
		height: 28,
		width: "100%",
		alignItems: "center"
	}), s = new m({
		positionType: "absolute",
		positionLeft: 0,
		positionRight: 0,
		height: 6,
		borderRadius: 3,
		backgroundColor: t.color.sunk
	}), c = new m({
		height: 6,
		borderRadius: 3,
		backgroundColor: t.color.accent
	});
	s.add(c);
	let l = new m({
		positionType: "absolute",
		width: 20,
		height: 20,
		borderRadius: 10,
		backgroundColor: t.color.surface,
		borderWidth: 3,
		borderColor: t.color.accent,
		transformTranslateZ: t.lift.control + 2
	});
	o.add(s, l);
	let u = new m({
		flexDirection: "row",
		justifyContent: "space-between"
	}), d = new N(t, "small"), f = new N(t, "small");
	u.add(d.object, f.object), n.add(r, o, u);
	let p = [], h = new G(e), g = !1;
	return {
		object: n,
		update(t) {
			let n = e.stateField(t.name, t.value);
			h.sync(n.name, t.rules, () => e.stateField(t.name, t.value).value);
			let r = Number(t.min) || 0, s = Number(t.max) > r ? Number(t.max) : r + 100, u = t.step && t.step > 0 ? t.step : t.variant === "discrete" ? 1 : (s - r) / 100, _ = Math.max(1, Math.min(100, Math.round((s - r) / u))), v = n.value ?? t.defaultValue, y = Array.isArray(v) ? Number(v[0]) : typeof v == "number" ? v : r, b = Math.max(0, Math.min(1, (y - r) / (s - r)));
			i.set(t.label ?? "");
			let x = u < 1 ? Math.min(3, String(u).split(".")[1]?.length ?? 2) : 0;
			a.set(Number.isFinite(y) ? y.toFixed(x) : ""), d.set(String(r)), f.set(String(s)), c.setProperties({ width: `${b * 100}%` }), l.setProperties({
				positionLeft: `${b * 100}%`,
				marginLeft: -10,
				opacity: e.isStreaming ? .6 : 1
			});
			let S = (t) => {
				if (e.isStreaming) return;
				let i = Math.round((r + t / _ * (s - r)) / u) * u, a = [Number(i.toFixed(6))];
				n.setValue(a), h.validate(n.name, a[0]);
			};
			for (; p.length < _ + 1;) {
				let e = new m({
					flexGrow: 1,
					height: "100%",
					cursor: "pointer"
				});
				o.add(e), p.push(e);
			}
			p.forEach((e, t) => {
				e.setProperties({
					display: t <= _ ? "flex" : "none",
					onPointerDown: () => (g = !0, S(t)),
					onPointerUp: () => g = !1,
					onPointerLeave: () => void 0,
					onPointerEnter: () => g && S(t)
				});
			}), o.setProperties({ onPointerLeave: () => g = !1 });
		},
		dispose: () => h.release()
	};
}), Fn = (e) => (Array.isArray(e) ? e : []).map((e) => e?.props).filter((e) => !!e), In = class {
	ctx;
	kind;
	object;
	control;
	mark;
	check;
	title;
	description;
	constructor(e, t) {
		this.ctx = e, this.kind = t;
		let n = e.theme;
		this.object = new m({
			flexDirection: "row",
			gap: 10,
			alignItems: "flex-start",
			paddingY: 4,
			cursor: "pointer"
		});
		let r = t === "switch";
		this.control = new m({
			width: r ? 38 : 20,
			height: r ? 22 : 20,
			borderRadius: t === "box" ? 5 : 11,
			borderWidth: 1.5,
			borderColor: n.color.border,
			alignItems: "center",
			justifyContent: r ? "flex-start" : "center",
			padding: r ? 2 : 0,
			flexShrink: 0,
			marginTop: 1
		}), this.mark = new m({
			width: r ? 16 : 10,
			height: r ? 16 : 10,
			borderRadius: 8,
			backgroundColor: n.color.accentText
		}), this.check = new I(14, n.color.accentText), this.check.set("check"), t === "box" ? this.control.add(this.check.object) : this.control.add(this.mark);
		let i = new m({
			flexDirection: "column",
			gap: 2,
			flexShrink: 1,
			minWidth: 0
		});
		this.title = new N(n, "label"), this.description = new N(n, "small"), i.add(this.title.object, this.description.object), this.object.add(this.control, i);
	}
	set(e, t, n) {
		let r = this.ctx.theme, i = this.ctx.isStreaming;
		this.title.set(e.label), this.description.set(e.description), this.control.setProperties({
			backgroundColor: t ? r.color.accent : this.kind === "switch" ? r.color.sunk : r.color.surface,
			borderColor: t ? r.color.accent : r.color.border,
			justifyContent: this.kind === "switch" ? t ? "flex-end" : "flex-start" : "center",
			transformTranslateZ: t ? r.lift.control : 0
		}), this.mark.setProperties({
			display: this.kind === "switch" || t ? "flex" : "none",
			backgroundColor: this.kind === "switch" ? r.color.surface : r.color.accentText
		}), this.check.object.setProperties({ display: t ? "flex" : "none" }), this.object.setProperties({
			opacity: i ? .6 : 1,
			onClick: () => !i && n()
		});
	}
};
function Ln(e) {
	return j((t) => {
		let n = new m({
			flexDirection: "column",
			gap: 6,
			width: "100%"
		}), r = [], i = new G(t);
		return {
			object: n,
			update(a) {
				let o = t.stateField(a.name, a.value), s = Fn(a.items).filter((e) => e.name != null), c = () => {
					let e = t.stateField(a.name, a.value).value, n = {};
					for (let t of s) n[t.name] = e?.[t.name] ?? t.defaultChecked ?? !1;
					return n;
				};
				if (e === "box" && i.sync(o.name, a.rules, () => t.stateField(a.name, a.value).value), e === "switch") {
					let e = a.variant ?? "clear";
					n.setProperties(e === "clear" ? {
						padding: 0,
						backgroundColor: void 0,
						borderWidth: 0
					} : {
						padding: 12,
						borderRadius: t.theme.radius.m,
						backgroundColor: e === "sunk" ? t.theme.color.sunk : t.theme.color.surface,
						borderWidth: +(e === "card"),
						borderColor: t.theme.color.border
					});
				}
				let l = c();
				s.forEach((a, s) => {
					r[s] || (r[s] = new In(t, e), n.add(r[s].object)), r[s].set(a, l[a.name], () => {
						let t = {
							...c(),
							[a.name]: !c()[a.name]
						};
						o.setValue(t), e === "box" && i.validate(o.name, t);
					});
				});
				for (let e of r.splice(s.length)) A(e.object);
			},
			dispose: () => i.release()
		};
	});
}
var Rn = Ln("box"), zn = Ln("switch"), Bn = j((e) => {
	let t = new m({
		flexDirection: "column",
		gap: 6,
		width: "100%"
	}), n = [], r = new G(e);
	return {
		object: t,
		update(i) {
			let a = e.stateField(i.name, i.value);
			r.sync(a.name, i.rules, () => e.stateField(i.name, i.value).value);
			let o = a.value ?? i.defaultValue, s = Fn(i.items).filter((e) => e.value != null);
			s.forEach((i, s) => {
				n[s] || (n[s] = new In(e, "radio"), t.add(n[s].object)), n[s].set(i, i.value === o, () => {
					a.setValue(i.value), r.validate(a.name, i.value);
				});
			});
			for (let e of n.splice(s.length)) A(e.object);
		},
		dispose: () => r.release()
	};
}), Vn = (e) => e.filter((e) => typeof e == "string");
function Hn(e, t, n) {
	if (e === "single") {
		for (let e of [t, n]) {
			if (typeof e == "string") return e ? [e] : [];
			if (Array.isArray(e) && typeof e[0] == "string") return e[0] ? [e[0]] : [];
		}
		return [];
	}
	return Array.isArray(t) ? Vn(t) : typeof t == "string" ? t ? [t] : [] : Array.isArray(n) ? Vn(n) : typeof n == "string" && n ? [n] : [];
}
function Un(e, t) {
	if (e === "single") return typeof t == "string" ? t || void 0 : Array.isArray(t) && typeof t[0] == "string" && t[0] || void 0;
	if (Array.isArray(t)) return Vn(t);
	if (typeof t == "string") return t ? [t] : [];
}
function Wn(e) {
	let t = new G(e);
	return {
		rules: t,
		sync(n) {
			let r = n.type === "multiple" ? "multiple" : "single", i = n.name, a = e.view.getFieldValue(e.scope.formName, i), o = Hn(r, a, n.defaultValue);
			return e.isStreaming || e.applyDefault(i, a, Un(r, n.defaultValue)), t.sync(i, n.rules, () => {
				let t = Hn(r, e.view.getFieldValue(e.scope.formName, i), n.defaultValue);
				return r === "single" ? t[0] : t;
			}), {
				selection: o,
				toggle: (n, a) => {
					if (e.isStreaming) return;
					let s = r === "single" ? o[0] === n ? [] : [n] : o.includes(n) ? o.filter((e) => e !== n) : [...o, n], c = r === "single" ? s[0] ?? void 0 : s;
					e.view.setFieldValue(e.scope.formName, a, i, c, !0), t.validate(i, r === "single" ? s[0] ?? "" : s);
				}
			};
		}
	};
}
var Gn = j((e) => {
	let t = e.theme, n = new m({
		flexDirection: "row",
		flexWrap: "wrap",
		gap: 8,
		width: "100%"
	}), r = [], i = Wn(e);
	return {
		object: n,
		update(a) {
			let { selection: o, toggle: s } = i.sync(a), c = (a.items ?? []).map((e) => e?.props).filter((e) => !!e && e.value != null);
			c.forEach((i, a) => {
				let c = r[a];
				if (!c) {
					let e = new m({
						flexDirection: "row",
						alignItems: "center",
						gap: 6,
						paddingX: 12,
						paddingY: 6,
						borderRadius: 999,
						borderWidth: 1,
						cursor: "pointer"
					}), i = new I(14), o = new y({
						text: "",
						fontSize: t.font.s,
						fontWeight: "medium"
					});
					e.add(i.object, o), n.add(e), r[a] = c = {
						root: e,
						icon: i,
						label: o
					};
				}
				let l = o.includes(i.value), u = i.disabled || e.isStreaming, d = ze(i.icon);
				c.icon.object.setProperties({ display: d ? "flex" : "none" }), d && c.icon.set(d.name, d.category), c.icon.style(14, l ? t.color.accentText : t.color.text), c.label.setProperties({
					text: i.label ?? i.value,
					color: l ? t.color.accentText : t.color.text
				}), c.root.setProperties({
					backgroundColor: l ? t.color.accent : t.color.surface,
					borderColor: l ? t.color.accent : t.color.border,
					opacity: u ? .5 : 1,
					transformTranslateZ: l ? t.lift.control : 0,
					hover: u || l ? {} : { backgroundColor: t.color.sunk },
					onClick: () => !u && s(i.value, "Chips")
				});
			});
			for (let e of r.splice(c.length)) A(e.root);
		},
		dispose: () => i.rules.release()
	};
}), Kn = j((e) => {
	let t = e.theme, n = new m({
		flexDirection: "row",
		flexWrap: "wrap",
		gap: 10,
		width: "100%"
	}), r = [], i = Wn(e);
	return {
		object: n,
		update(o) {
			let { selection: s, toggle: c } = i.sync(o), l = (o.items ?? []).map((e) => e?.props).filter((e) => !!e && e.value != null);
			l.forEach((i, o) => {
				let l = r[o];
				if (!l) {
					let e = new m({
						flexDirection: "column",
						gap: 6,
						padding: 14,
						width: "31.5%",
						borderRadius: t.radius.m,
						borderWidth: 1.5,
						cursor: "pointer"
					}), i = new m({
						flexDirection: "row",
						justifyContent: "space-between",
						alignItems: "flex-start"
					}), a = new I(22), s = new g({
						width: 56,
						height: 40,
						objectFit: "cover",
						borderRadius: 6
					}), c = new I(18, t.color.accent);
					c.set("circle-check"), i.add(a.object, s, c.object);
					let u = new N(t, "small-heavy"), d = new N(t, "small");
					e.add(i, u.object, d.object), n.add(e), r[o] = l = {
						root: e,
						icon: a,
						img: s,
						title: u,
						subtitle: d,
						tick: c
					};
				}
				let u = s.includes(i.value), d = i.disabled || e.isStreaming, f = i.topContent, p = ze(f), h = a(f) && f.typeName === "Image" ? f.props.src : void 0;
				l.icon.object.setProperties({ display: p ? "flex" : "none" }), p && l.icon.set(p.name, p.category), l.icon.style(22, u ? t.color.accent : t.color.text), l.img.setProperties({
					display: h ? "flex" : "none",
					src: F(e, h)
				}), l.tick.object.setProperties({ visibility: u ? "visible" : "hidden" }), l.title.set(i.title), l.subtitle.set(i.subtitle), l.root.setProperties({
					backgroundColor: u ? "#fbefe8" : t.color.surface,
					borderColor: u ? t.color.accent : t.color.border,
					opacity: d ? .5 : 1,
					transformTranslateZ: u ? t.lift.card : t.lift.control,
					hover: d || u ? {} : { borderColor: t.color.muted },
					onClick: () => !d && c(i.value, "OptionCards")
				});
			});
			for (let e of r.splice(l.length)) A(e.root);
		},
		dispose: () => i.rules.release()
	};
});
// src/components/actions.ts
function qn(t) {
	let n = t;
	return !n?.steps || n.steps.some((t) => t.type === e.ToAssistant || t.type === "custom_action" || t.type === e.Run && t.refType === "mutation");
}
// src/components/layout.ts
var Jn = j((e) => {
	let t = new m({ flexDirection: "column" }), n = e.slot(t);
	return {
		object: t,
		update(r) {
			let i = r.wrap && r.justify === "between" ? "start" : r.justify;
			t.setProperties(be(e.theme, {
				...r,
				justify: i
			})), n.set(r.children);
		}
	};
}), Yn = j((e) => {
	let t = Ce(e.theme, "card", {
		flexGrow: 1,
		flexShrink: 1,
		flexBasis: 0,
		minWidth: 0
	}), n = e.slot(t);
	return {
		object: t,
		update(r) {
			t.setProperties({
				...we(e.theme, r.variant ?? "card"),
				...be(e.theme, r)
			}), n.set(r.children);
		}
	};
}), Xn = j((e) => {
	let t = new m({
		flexDirection: "column",
		gap: 4
	}), n = new N(e.theme, "title"), r = new N(e.theme, "subtitle");
	return t.add(n.object, r.object), {
		object: t,
		update(e) {
			n.set(e.title), r.set(e.subtitle);
		}
	};
}), Zn = {
	small: "small",
	default: "body",
	large: "large",
	"small-heavy": "small-heavy",
	"large-heavy": "large-heavy"
}, Qn = j((e) => {
	let t = new qe(e.theme, "body");
	return {
		object: t.object,
		update(e) {
			t.set(e.text, Zn[e.size ?? "default"] ?? "body");
		}
	};
}), $n = j((e) => {
	let t = { label: "" }, n = new N(e.theme, "label", "", {
		color: void 0,
		fontSize: void 0,
		fontWeight: void 0
	}), r = new m({});
	return r.add(n.object), r.setProperties({ onClick: Ee(() => !e.isStreaming, () => {
		let n = t.variant ?? "primary";
		e.scope.validator && n === "primary" && qn(t.action) && !e.scope.validator.validateForm() || e.triggerAction(t.label, t.action);
	}) }), {
		object: r,
		update(i) {
			t = i, r.setProperties(P(e.theme, i.variant ?? "primary", i.type === "destructive", i.size ?? "medium", e.isStreaming)), n.set(i.label);
		}
	};
}), er = j((e) => {
	let t = new m({
		flexWrap: "wrap",
		gap: e.theme.space.s
	}), n = e.slot(t);
	return {
		object: t,
		update(e) {
			let r = e.direction === "column";
			t.setProperties({
				flexDirection: r ? "column" : "row",
				alignItems: r ? "stretch" : "center"
			}), n.set(e.buttons);
		}
	};
}), tr = j((e) => {
	let t = new m({
		backgroundColor: e.theme.color.border,
		flexShrink: 0
	});
	return {
		object: t,
		update(e) {
			let n = e.orientation === "vertical";
			t.setProperties(n ? {
				width: 1,
				height: "100%",
				alignSelf: "stretch"
			} : {
				height: 1,
				width: "100%"
			});
		}
	};
}), nr = (e) => (Array.isArray(e) ? e : []).map((e) => e?.props).filter((e) => !!e && e.value != null), rr = j((e) => {
	let t = new m({
		flexDirection: "column",
		gap: 12,
		width: "100%"
	}), n = new m({
		flexDirection: "row",
		gap: 4,
		padding: 4,
		borderRadius: e.theme.radius.m,
		backgroundColor: e.theme.color.sunk,
		alignSelf: "flex-start",
		flexWrap: "wrap"
	}), r = new m({
		flexDirection: "column",
		width: "100%"
	});
	t.add(n, r);
	let i = [], a = [], o = "", s = "", c = !1, l = 0, u = 0, d = 0, f, p = (t) => {
		let n = f?.size.peek()?.[1] ?? 0;
		if (e.isStreaming && n < l) return !0;
		d += t;
		let i = Math.min(1, d / 350);
		l = n + (u - n) * (1 - i) ** 3;
		let a = i >= 1 || l - n < 1;
		return a && (l = 0), r.setProperties({ minHeight: l }), !a;
	}, h = null;
	return {
		object: t,
		update(t) {
			let g = nr(t.items);
			if (g.length && !g.some((e) => e.value === o) && (o = g[0].value), !c) {
				let t = {}, n = null;
				for (let e of g) {
					let r = JSON.stringify(e.content ?? null).length;
					t[e.value] = r, r > (h?.[e.value] ?? 0) && (n = e.value);
				}
				h && e.isStreaming && n && (o = n), h = t;
			}
			g.forEach((t, h) => {
				let g = i[h];
				if (!g) {
					let t = new m({
						paddingX: 14,
						paddingY: 7,
						borderRadius: e.theme.radius.s,
						cursor: "pointer",
						flexShrink: 0
					}), o = new y({
						...M(e.theme, "label"),
						text: ""
					});
					t.add(o), n.add(t), i[h] = g = {
						root: t,
						label: o
					};
					let s = new m({
						flexDirection: "column",
						gap: 12,
						width: "100%"
					});
					r.add(s), a[h] = {
						root: s,
						slot: e.slot(s)
					};
				}
				let _ = t.value === o;
				if (g.label.setProperties({
					text: t.trigger ?? t.value ?? "",
					color: _ ? e.theme.color.text : e.theme.color.muted
				}), g.root.setProperties({
					backgroundColor: _ ? e.theme.color.surface : void 0,
					transformTranslateZ: _ ? e.theme.lift.control : 0,
					hover: _ ? {} : { backgroundColor: e.theme.color.surface },
					onClick: () => {
						c = !0, o = t.value, e.invalidate();
					}
				}), _ && s !== o) {
					let t = s ? r.size.peek()?.[1] ?? 0 : 0;
					if (s = o, f = a[h].root, t > l) {
						let n = l > 0;
						l = u = t, d = 0, r.setProperties({ minHeight: l }), n || e.onFrame(p);
					}
				}
				a[h].root.setProperties({ display: _ ? "flex" : "none" }), a[h].slot.set(t.content);
			});
			for (let e of i.splice(g.length)) A(e.root);
			for (let e of a.splice(g.length)) e.slot.clear(), A(e.root);
		}
	};
}), ir = j((e) => {
	let t = new m({
		flexDirection: "column",
		width: "100%",
		borderWidth: 1,
		borderColor: e.theme.color.border,
		borderRadius: e.theme.radius.m,
		overflow: "hidden"
	}), n = [], r = "";
	return {
		object: t,
		update(i) {
			let a = nr(i.items);
			a.forEach((i, a) => {
				let o = n[a];
				if (!o) {
					let r = new m({
						flexDirection: "column",
						width: "100%"
					}), i = new m({
						flexDirection: "row",
						alignItems: "center",
						justifyContent: "space-between",
						paddingX: 16,
						paddingY: 12,
						cursor: "pointer",
						hover: { backgroundColor: e.theme.color.sunk }
					}), s = new N(e.theme, "small-heavy"), c = new I(16, e.theme.color.muted);
					i.add(s.object, c.object);
					let l = new m({
						flexDirection: "column",
						gap: 10,
						paddingX: 16,
						paddingBottom: 14,
						width: "100%"
					});
					r.add(i, l), t.add(r), n[a] = o = {
						root: r,
						head: i,
						title: s,
						caret: c,
						body: l,
						slot: e.slot(l)
					};
				}
				let s = i.value === r;
				o.title.set(i.trigger ?? i.value), o.caret.set(s ? "chevron-up" : "chevron-down"), o.root.setProperties({
					borderTopWidth: +!!a,
					borderColor: e.theme.color.border
				}), o.head.setProperties({ onClick: () => {
					r = r === i.value ? "" : i.value, e.invalidate();
				} }), o.body.setProperties({ display: s ? "flex" : "none" }), o.slot.set(i.content);
			});
			for (let e of n.splice(a.length)) e.slot.clear(), A(e.root);
		}
	};
}), ar = j((e) => {
	let t = new m({
		flexDirection: "column",
		gap: 8,
		width: "100%"
	}), n = new m({
		flexDirection: "row",
		gap: 12,
		width: "100%",
		overflow: "scroll",
		paddingBottom: 10,
		scrollbarWidth: 6
	}), r = new y({
		...M(e.theme, "small"),
		text: ""
	});
	t.add(n, r);
	let i = [];
	return {
		object: t,
		update(t) {
			let a = Array.isArray(t.children) ? t.children : [];
			a.forEach((r, a) => {
				let o = i[a];
				if (!o) {
					let t = new m({
						flexDirection: "column",
						gap: 10,
						width: 280,
						flexShrink: 0
					});
					n.add(t), i[a] = o = {
						root: t,
						slot: e.slot(t)
					};
				}
				o.root.setProperties({
					...we(e.theme, t.variant ?? "card"),
					transformTranslateZ: e.theme.lift.control
				}), o.slot.set(r);
			});
			for (let e of i.splice(a.length)) e.slot.clear(), A(e.root);
			r.setProperties({
				text: a.length > 2 ? `${a.length} items · drag to scroll` : "",
				display: a.length > 2 ? "flex" : "none"
			});
		}
	};
}), or = {
	sm: 420,
	md: 560,
	lg: 700
}, sr = j((e) => {
	let t = new m({ display: "none" }), n = new m({
		alignItems: "center",
		justifyContent: "flex-start",
		paddingTop: 40,
		zIndexOffset: 10
	}), r = new m({
		positionType: "absolute",
		inset: 0,
		backgroundColor: "#1d1a1b",
		opacity: .35,
		borderRadius: e.theme.radius.l
	}), i = new m({
		flexDirection: "column",
		gap: 14,
		padding: 20,
		backgroundColor: e.theme.color.surface,
		borderRadius: e.theme.radius.l,
		borderWidth: 1,
		borderColor: e.theme.color.border,
		transformTranslateZ: e.theme.lift.popover * 3,
		maxWidth: "92%"
	}), a = new m({
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		gap: 12
	}), o = new N(e.theme, "title"), s = new m({
		width: 32,
		height: 32,
		borderRadius: 16,
		alignItems: "center",
		justifyContent: "center",
		cursor: "pointer",
		hover: { backgroundColor: e.theme.color.sunk }
	}), c = new I(18, e.theme.color.muted);
	c.set("x"), s.add(c.object), a.add(o.object, s);
	let l = new m({
		flexDirection: "column",
		gap: 12
	});
	i.add(a, l), n.add(r, i);
	let u = e.slot(l), d, f = () => {};
	return r.setProperties({ onClick: () => f(!1) }), s.setProperties({ onClick: () => f(!1) }), {
		object: t,
		update(t) {
			let r = e.stateField("open", t.open), a = r.value === !0 || r.value === "true";
			f = (e) => r.setValue(e), o.set(t.title), i.setProperties({ width: or[t.size ?? "md"] ?? 560 }), u.set(t.children), a && !d && (d = e.portal(n)), !a && d && (d(), d = void 0);
		},
		dispose() {
			d?.(), u.clear(), A(n);
		}
	};
}), K = j(() => ({
	object: new m({ display: "none" }),
	update() {}
})), cr = 10;
function lr(e, t = !1) {
	let n = new m({
		flexGrow: 1,
		flexShrink: 1,
		flexBasis: 0,
		minWidth: 0,
		paddingX: 12,
		paddingY: t ? 9 : 10,
		alignItems: "center",
		flexDirection: "row"
	}), r = new y({
		...M(e.theme, t ? "small-heavy" : "small"),
		color: t ? e.theme.color.muted : e.theme.color.text,
		text: ""
	});
	return n.add(r), {
		root: n,
		text: r,
		slot: e.slot(n)
	};
}
var ur = (e) => typeof e == "number" ? e.toLocaleString("en-US") : e == null ? "" : String(e), dr = {
	Stack: Jn,
	Tabs: rr,
	TabItem: K,
	Accordion: ir,
	AccordionItem: K,
	Steps: cn,
	StepsItem: K,
	Carousel: ar,
	Separator: tr,
	Modal: sr,
	Card: Yn,
	CardHeader: Xn,
	TextContent: Qn,
	MarkDownRenderer: Yt,
	Callout: Qt,
	TextCallout: $t,
	Image: tn,
	ImageBlock: nn,
	ImageGallery: rn,
	CodeBlock: an,
	InlineHeader: on,
	Table: j((e) => {
		let t = e.theme, n = new m({
			flexDirection: "column",
			width: "100%",
			gap: 8
		}), r = new m({
			flexDirection: "column",
			width: "100%",
			borderRadius: t.radius.m,
			borderWidth: 1,
			borderColor: t.color.border,
			overflow: "hidden",
			backgroundColor: t.color.surface
		}), i = new m({
			flexDirection: "row",
			width: "100%",
			backgroundColor: t.color.sunk
		});
		r.add(i);
		let o = new m({
			flexDirection: "row",
			justifyContent: "flex-end",
			alignItems: "center",
			gap: 8
		}), s = new m(P(t, "secondary", !1, "small")), c = new m(P(t, "secondary", !1, "small")), l = new I(14, t.color.text), u = new I(14, t.color.text);
		l.set("chevron-left"), u.set("chevron-right"), s.add(l.object), c.add(u.object);
		let d = new N(t, "small");
		o.add(s, d.object, c), n.add(r, o);
		let f = [], p = [], h = 0;
		return s.setProperties({ onClick: () => (h = Math.max(0, h - 1), e.invalidate()) }), c.setProperties({ onClick: () => (h += 1, e.invalidate()) }), {
			object: n,
			update(n) {
				let s = (n.columns ?? []).filter(a).map((e) => e.props).map((e) => ({
					label: e.label ?? "",
					data: Array.isArray(e.data) ? e.data : e.data == null ? [] : [e.data],
					type: e.type
				})), c = s.length ? Math.max(0, ...s.map((e) => e.data.length)) : 0, l = Math.max(1, Math.ceil(c / cr));
				h = Math.min(h, l - 1);
				let u = h * cr, g = Math.max(0, Math.min(cr, c - u));
				s.forEach((t, n) => {
					f[n] || i.add((f[n] = lr(e, !0)).root), f[n].text.setProperties({ text: t.label }), f[n].root.setProperties({ justifyContent: t.type === "number" ? "flex-end" : "flex-start" });
				});
				for (let e of f.splice(s.length)) A(e.root);
				for (let n = 0; n < g; n++) {
					let i = p[n];
					if (!i) {
						let e = new m({
							flexDirection: "row",
							width: "100%",
							borderTopWidth: 1,
							borderColor: t.color.border,
							hover: { backgroundColor: "#faf7f1" }
						});
						r.add(e), p[n] = i = {
							root: e,
							cells: []
						};
					}
					s.forEach((t, r) => {
						i.cells[r] || i.root.add((i.cells[r] = lr(e)).root);
						let a = i.cells[r], o = t.data[u + n], s = typeof o == "object" && !!o;
						a.text.setProperties({
							text: s ? "" : ur(o),
							display: s ? "none" : "flex",
							fontWeight: t.type === "number" ? "medium" : "normal"
						}), a.slot.set(s ? o : null), a.root.setProperties({ justifyContent: t.type === "number" ? "flex-end" : "flex-start" });
					});
					for (let e of i.cells.splice(s.length)) e.slot.clear(), A(e.root);
				}
				for (let e of p.splice(g)) {
					for (let t of e.cells) t.slot.clear();
					A(e.root);
				}
				o.setProperties({ display: l > 1 ? "flex" : "none" }), d.set(`${h + 1} / ${l}`);
			}
		};
	}),
	Col: K,
	EditableTable: j((e) => {
		let t = e.theme, n = new m({
			flexDirection: "column",
			width: "100%",
			gap: 10
		}), r = new m({
			flexDirection: "column",
			width: "100%",
			borderRadius: t.radius.m,
			borderWidth: 1,
			borderColor: t.color.border,
			overflow: "hidden",
			backgroundColor: t.color.surface
		}), i = new m({
			flexDirection: "row",
			width: "100%",
			backgroundColor: t.color.sunk
		});
		r.add(i);
		let a = new m({
			flexDirection: "row",
			alignItems: "center",
			justifyContent: "space-between",
			gap: 10,
			paddingX: 12,
			paddingY: 8,
			borderRadius: t.radius.m,
			backgroundColor: "#fbefe8"
		}), o = new N(t, "small-heavy"), s = new m({
			flexDirection: "row",
			gap: 8
		}), c = new m(P(t, "secondary", !1, "small")), l = new m(P(t, "primary", !1, "small"));
		c.add(new y({ text: "Reset" })), l.add(new y({ text: "Save changes" })), s.add(c, l), a.add(o.object, s), n.add(r, a);
		let u = [], d = [], f = [], p, h = "", g = {}, _ = () => g.name || "editable_table", v = () => {
			if (!p) return 0;
			let e = 0;
			for (let t of f) {
				let n = p.get(t.id);
				n && t.values.forEach((t, r) => e += t === n.values[r] ? 0 : 1);
			}
			return e;
		};
		return c.setProperties({ onClick: () => {
			p && (f = [...p.values()].map((e) => ({
				...e,
				values: [...e.values]
			}))), e.invalidate();
		} }), l.setProperties({ onClick: () => {
			if (e.isStreaming) return;
			let t = _();
			e.view.setFieldValue(t, "EditableTable", t, f.map((e) => ({
				id: e.id,
				values: [...e.values]
			}))), e.view.triggerAction("Save Changes", t), p = new Map(f.map((e) => [e.id, {
				...e,
				values: [...e.values]
			}])), e.invalidate();
		} }), {
			object: n,
			update(n) {
				g = n;
				let s = (n.columns ?? []).filter(Boolean), c = e.view.getFieldValue(_(), _()) ?? (n.data ?? []).filter((e) => e && e.id != null), l = JSON.stringify(c);
				l !== h && (h = l, f = c.map((e) => ({
					id: String(e.id),
					values: [...e.values ?? []]
				}))), !e.isStreaming && !p && (p = new Map(f.map((e) => [e.id, {
					...e,
					values: [...e.values]
				}]))), s.forEach((t, n) => {
					u[n] || i.add((u[n] = lr(e, !0)).root), u[n].text.setProperties({ text: t.header ?? t.key ?? "" });
				});
				for (let e of u.splice(s.length)) A(e.root);
				f.forEach((n, i) => {
					let c = d[i];
					if (!c) {
						let e = new m({
							flexDirection: "row",
							width: "100%",
							borderTopWidth: 1,
							borderColor: t.color.border
						});
						r.add(e), d[i] = c = {
							root: e,
							boxes: [],
							cells: []
						};
					}
					s.forEach((r, i) => {
						if (!c.cells[i]) {
							let n = new m({
								flexGrow: 1,
								flexShrink: 1,
								flexBasis: 0,
								minWidth: 0,
								padding: 4
							}), r = new yn(e);
							r.object.setProperties({
								borderWidth: 0,
								paddingY: 6,
								paddingX: 8,
								backgroundColor: void 0,
								hover: { backgroundColor: t.color.sunk }
							}), n.add(r.object), c.root.add(n), c.cells[i] = n, c.boxes[i] = r;
						}
						let s = c.boxes[i], l = n.values[i];
						if (r.type === "select" && r.options?.length) {
							let t = r.options, a = t.find((e) => e.value === l)?.label ?? String(l ?? "");
							s.set(a, { disabled: !0 }), s.object.setProperties({
								opacity: 1,
								cursor: "pointer",
								onClick: () => {
									if (e.isStreaming) return;
									let r = t.findIndex((e) => e.value === n.values[i]);
									n.values[i] = t[(r + 1) % t.length].value, e.invalidate();
								}
							});
						} else s.set(l ?? "", {
							disabled: e.isStreaming,
							type: r.type === "number" ? "number" : "text"
						}), s.onChange = (e) => {
							n.values[i] = r.type === "number" && e !== "" && !isNaN(Number(e)) ? Number(e) : e;
							let t = v();
							o.set(t ? `${t} change${t === 1 ? "" : "s"}` : ""), a.setProperties({ display: t ? "flex" : "none" });
						};
					});
					for (let e of c.cells.splice(s.length)) A(e);
					c.boxes.splice(s.length);
				});
				for (let e of d.splice(f.length)) A(e.root);
				let y = v();
				o.set(y ? `${y} change${y === 1 ? "" : "s"}` : ""), a.setProperties({ display: y ? "flex" : "none" });
			}
		};
	}),
	BarChart: Ft,
	LineChart: Rt,
	AreaChart: zt,
	RadarChart: Vt,
	HorizontalBarChart: It,
	Series: K,
	PieChart: Gt,
	RadialChart: Kt,
	SingleStackedBarChart: qt,
	Slice: K,
	ScatterChart: Jt,
	ScatterSeries: K,
	Point: K,
	Form: bn,
	FormControl: xn,
	Label: sn,
	Input: Cn,
	TextArea: wn,
	Select: En,
	SelectItem: K,
	DatePicker: Nn,
	Slider: Pn,
	CheckBoxGroup: Rn,
	CheckBoxItem: K,
	RadioGroup: Bn,
	RadioItem: K,
	SwitchGroup: zn,
	SwitchItem: K,
	Chips: Gn,
	ChipItem: K,
	OptionCards: Kn,
	OptionCard: K,
	Button: $n,
	Buttons: er,
	IconButton: He,
	TagBlock: fn,
	Tag: dn,
	Icon: Be,
	EntityList: pn,
	ListBlock: hn,
	ListItem: gn,
	SnippetCardBlock: ht,
	SnippetCardItem: st,
	OverviewCardBlock: gt,
	OverviewCardItem: ct,
	ContextCardBlock: _t,
	ContextCardItem: lt,
	CompositeCardBlock: vt,
	CompositeCardItem: ut,
	VisualCardBlock: yt,
	VisualCardItem: dt,
	Text: Ze,
	BoldText: Qe,
	IconText: et,
	ImageText: tt,
	ImageTextLarge: nt,
	MetricIndicatorInline: it,
	MetricIndicatorWithStrikethrough: at
};
new Set(Object.entries(dr).filter(([, e]) => e === K).map(([e]) => e));
// src/library/generated/BoldText/schema.ts
var fr = k.object({
	variant: k.enum(["text", "number"]).default("text"),
	value: k.string(),
	subtext: k.string().optional(),
	subtextVariant: k.enum([
		"text",
		"number",
		"metric"
	]).default("text"),
	size: k.enum([
		"xs",
		"sm",
		"md",
		"lg"
	]).default("sm")
}), pr = i({
	name: "BoldText",
	props: fr,
	description: "Emphasized (bold) text line with optional subtext. variant 'number' uses tabular number styling; subtextVariant 'metric' colors a leading +/- subtext green/red.",
	component: null
}), mr = k.object({
	left: k.string(),
	right: k.string(),
	rightVariant: k.enum(["text", "number"]).default("text")
}), hr = k.object({
	rows: k.array(mr).default([]),
	size: k.enum(["small", "default"]).default("default"),
	header: mr.optional(),
	footer: mr.optional()
}).refine(({ size: e, header: t, footer: n }) => e === "default" || !t && !n, {
	message: "EntityList size=\"small\" does not support header or footer.",
	path: ["size"]
}), gr = i({
	name: "EntityList",
	props: hr,
	description: "Two-column key/value rows (left label, right value). size 'default' supports optional header and footer rows; rightVariant 'number' uses tabular numbers.",
	component: null
}), q = n(), _r = k.object({
	name: k.string().describe("lucide-react icon name in kebab-case (e.g. 'circle-check', 'rocket')."),
	category: k.string().optional().describe("Optional icon category (e.g. 'finance', 'charts', 'security', 'travel', 'people', 'time') used to pick a topical fallback icon when `name` doesn't resolve.")
}), J = i({
	name: "Icon",
	props: _r,
	description: "A lucide icon by kebab-case name (e.g. 'circle-check'). Optional category picks a topical fallback when the name doesn't resolve.",
	component: null
}), vr = k.object({
	name: k.string(),
	icon: J.ref,
	action: q.optional(),
	variant: k.enum([
		"primary",
		"secondary",
		"tertiary"
	]).optional(),
	size: k.enum([
		"extra-small",
		"small",
		"medium",
		"large"
	]).optional(),
	shape: k.enum(["square", "circle"]).optional()
}), yr = i({
	name: "IconButton",
	props: vr,
	description: "Icon-only button. name is the accessible label and the action label; icon is an Icon; action fires on click.",
	component: null
}), br = k.object({
	icon: J.ref,
	iconVariant: k.enum([
		"neutral",
		"info",
		"success",
		"warning",
		"danger",
		"inverted",
		"filled",
		"soft"
	]).default("neutral"),
	iconSize: k.enum([
		"xs",
		"s",
		"m",
		"l",
		"xl",
		"sm",
		"md",
		"lg"
	]).default("m"),
	title: k.string(),
	subtitle: k.string().optional(),
	bold: k.boolean().default(!1),
	layout: k.enum(["horizontal", "vertical"]).default("horizontal")
}), xr = i({
	name: "IconText",
	props: br,
	description: "An icon badge with a title and optional subtitle, laid out horizontally or vertically. iconVariant sets the badge color.",
	component: null
}), Sr = k.object({
	src: k.string(),
	alt: k.string().optional(),
	title: k.string(),
	subtitle: k.string().optional(),
	bold: k.boolean().default(!1),
	layout: k.enum(["horizontal", "vertical"]).default("horizontal"),
	imageSize: k.number().optional()
}), Cr = i({
	name: "ImageText",
	props: Sr,
	description: "A small square image (thumbnail/avatar) with a title and optional subtitle. src must be a real image URL.",
	component: null
}), wr = k.object({
	src: k.string(),
	alt: k.string().optional(),
	title: k.string(),
	subtitle: k.string().optional(),
	bold: k.boolean().default(!1)
}), Tr = i({
	name: "ImageTextLarge",
	props: wr,
	description: "A full-width banner image above a bold title and optional subtitle. src must be a real image URL.",
	component: null
}), Er = k.object({
	heading: k.string(),
	description: k.string().optional()
}), Dr = i({
	name: "InlineHeader",
	props: Er,
	description: "Compact section heading with an optional one-line description, for use inside cards.",
	component: null
}), Or = i({
	name: "ListItem",
	props: k.object({
		title: k.string(),
		subtitle: k.string().optional(),
		image: k.object({
			src: k.string(),
			alt: k.string()
		}).optional(),
		actionLabel: k.string().optional(),
		action: q.optional()
	}),
	description: "Item in a ListBlock — displays a title with an optional subtitle and image. When action is provided, the item becomes clickable.",
	component: null
}), kr = i({
	name: "ListBlock",
	props: k.object({
		items: k.array(Or.ref),
		variant: k.enum(["number", "image"]).optional(),
		size: k.enum(["default", "small"]).optional()
	}),
	description: "A list of items with number or image indicators. Each item can optionally have an action. size small renders a compact list.",
	component: null
}), Ar = k.object({
	direction: k.enum(["up", "down"]),
	value: k.number()
}), jr = k.object({
	value: k.string(),
	subtext: k.string().optional(),
	previousValue: k.string().optional(),
	trend: Ar.optional()
}), Mr = k.object({
	value: k.string(),
	subtext: k.string().optional(),
	trend: Ar.optional()
}), Nr = i({
	name: "MetricIndicatorWithStrikethrough",
	props: jr,
	description: "Headline metric value with an optional struck-through previousValue, a +/- percentage trend, and subtext below.",
	component: null
}), Pr = i({
	name: "MetricIndicatorInline",
	props: Mr,
	description: "Headline metric value with an optional +/- percentage trend and subtext, all on one line.",
	component: null
}), Fr = k.object({
	variant: k.enum(["text", "number"]).default("text"),
	value: k.string(),
	subtext: k.string().optional(),
	subtextVariant: k.enum([
		"text",
		"number",
		"metric"
	]).default("text"),
	size: k.enum([
		"xs",
		"sm",
		"md",
		"lg"
	]).default("sm")
}), Ir = i({
	name: "Text",
	props: Fr,
	description: "Plain text line with optional subtext. variant 'number' uses tabular number styling; subtextVariant 'metric' colors a leading +/- subtext green/red.",
	component: null
}), Lr = k.object({
	name: k.string().default(""),
	columns: k.array(k.object({
		type: k.enum([
			"text",
			"number",
			"date-single",
			"select",
			"url"
		]),
		key: k.string().default("default"),
		header: k.string().default(""),
		width: k.number().optional(),
		options: k.array(k.object({
			value: k.string(),
			label: k.string()
		})).optional()
	})).default([]),
	data: k.array(k.object({
		id: k.string(),
		values: k.array(k.union([k.string(), k.number()]))
	})).default([])
}), Rr = i({
	name: "EditableTable",
	props: Lr,
	description: "Spreadsheet-like table whose cells the user can edit inline (text, number, url, date, select columns); edits are saved back as a form field",
	component: null
}), Y = k.object({
	required: k.boolean().optional(),
	email: k.boolean().optional(),
	url: k.boolean().optional(),
	numeric: k.boolean().optional(),
	min: k.number().optional(),
	max: k.number().optional(),
	minLength: k.number().optional(),
	maxLength: k.number().optional(),
	pattern: k.string().optional()
}).optional(), zr = k.object({
	value: k.string(),
	label: k.string(),
	icon: k.optional(J.ref),
	disabled: k.boolean().optional()
}), Br = i({
	name: "ChipItem",
	props: zr,
	description: "A single selectable chip inside a Chips group, with a value, label and optional icon.",
	component: null
}), Vr = k.object({
	name: k.string(),
	type: k.enum(["single", "multiple"]).default("multiple"),
	items: k.array(Br.ref).default([]),
	rules: Y,
	defaultValue: k.union([k.string(), k.array(k.string())]).optional()
}), Hr = i({
	name: "Chips",
	props: Vr,
	description: "A form field of compact selectable chips for choosing one or many short options; the selection is stored under `name`.",
	component: null
}), Ur = k.object({
	alt: k.string(),
	src: k.string().optional()
}), X = i({
	name: "Image",
	props: Ur,
	description: "Image with alt text and optional URL",
	component: null
}), Wr = k.object({
	value: k.string(),
	title: k.string(),
	subtitle: k.string().optional(),
	topContent: k.union([J.ref, X.ref]).optional(),
	disabled: k.boolean().optional()
}), Gr = i({
	name: "OptionCard",
	props: Wr,
	description: "A single selectable card inside an OptionCards group, with a value, title, optional subtitle and an optional Icon or Image on top.",
	component: null
}), Kr = k.object({
	name: k.string(),
	type: k.enum(["single", "multiple"]).default("single"),
	items: k.array(Gr.ref).default([]),
	rules: Y,
	defaultValue: k.union([k.string(), k.array(k.string())]).optional()
}), qr = i({
	name: "OptionCards",
	props: Kr,
	description: "A form field of selectable cards (title, optional subtitle, optional icon or image) laid out in a responsive grid for choosing one or many options; the selection is stored under `name`.",
	component: null
}), Jr = k.object({
	label: k.string(),
	action: q.optional(),
	variant: k.enum([
		"primary",
		"secondary",
		"tertiary"
	]).optional(),
	type: k.enum(["normal", "destructive"]).optional(),
	size: k.enum([
		"extra-small",
		"small",
		"medium",
		"large"
	]).optional()
}), Yr = i({
	name: "Button",
	props: Jr,
	description: "Clickable button",
	component: null
}), Xr = k.object({
	x: k.number(),
	y: k.number(),
	z: k.number().optional()
}), Zr = i({
	name: "Point",
	props: Xr,
	description: "Data point with numeric coordinates",
	component: null
}), Qr = k.object({
	name: k.string(),
	points: k.array(Xr)
}), $r = i({
	name: "ScatterSeries",
	props: Qr,
	description: "Named dataset",
	component: null
}), Z = k.object({
	category: k.string(),
	values: k.array(k.number().nullable())
}), ei = i({
	name: "Series",
	props: Z,
	description: "One data series; use null for a missing value",
	component: null
}), ti = k.object({
	category: k.string(),
	value: k.number()
}), ni = i({
	name: "Slice",
	props: ti,
	description: "One slice with label and numeric value",
	component: null
}), ri = k.object({
	labels: k.array(k.string()),
	series: k.array(Z),
	variant: k.enum(["grouped", "stacked"]).optional(),
	xLabel: k.string().optional(),
	yLabel: k.string().optional()
}), ii = i({
	name: "HorizontalBarChart",
	props: ri,
	description: "Horizontal bars; prefer when category labels are long or for ranked lists",
	component: null
}), ai = k.object({
	labels: k.array(k.string()),
	series: k.array(Z)
}), oi = i({
	name: "RadarChart",
	props: ai,
	description: "Spider/web chart; use for comparing multiple variables across one or more entities",
	component: null
}), si = k.object({
	labels: k.array(k.string()),
	values: k.array(k.number()),
	variant: k.enum(["pie", "donut"]).optional(),
	appearance: k.enum(["circular", "semiCircular"]).optional()
}), ci = i({
	name: "PieChart",
	props: si,
	description: "Circular slices; use plucked arrays: PieChart(data.categories, data.values)",
	component: null
}), li = k.object({
	labels: k.array(k.string()),
	values: k.array(k.number())
}), ui = i({
	name: "RadialChart",
	props: li,
	description: "Radial bars; use plucked arrays: RadialChart(data.categories, data.values)",
	component: null
}), di = k.object({
	labels: k.array(k.string()),
	values: k.array(k.number())
}), fi = i({
	name: "SingleStackedBarChart",
	props: di,
	description: "Single horizontal stacked bar; use plucked arrays: SingleStackedBarChart(data.categories, data.values)",
	component: null
}), pi = k.object({
	datasets: k.array(Qr),
	xLabel: k.string().optional(),
	yLabel: k.string().optional()
}), mi = i({
	name: "ScatterChart",
	props: pi,
	description: "X/Y scatter plot; use for correlations, distributions, and clustering",
	component: null
}), hi = k.object({
	labels: k.array(k.string()),
	series: k.array(Z),
	variant: k.enum([
		"linear",
		"natural",
		"step"
	]).optional(),
	xLabel: k.string().optional(),
	yLabel: k.string().optional(),
	height: k.number().optional()
}), gi = i({
	name: "AreaChart",
	props: hi,
	description: "Filled area under lines; use for cumulative totals or volume trends over time",
	component: null
}), _i = k.object({
	labels: k.array(k.string()),
	series: k.array(Z),
	variant: k.enum(["grouped", "stacked"]).optional(),
	xLabel: k.string().optional(),
	yLabel: k.string().optional(),
	height: k.number().optional()
}), vi = i({
	name: "BarChart",
	props: _i,
	description: "Vertical bars; use for comparing values across categories with one or more series",
	component: null
}), yi = k.object({
	labels: k.array(k.string()),
	series: k.array(Z),
	variant: k.enum([
		"linear",
		"natural",
		"step"
	]).optional(),
	xLabel: k.string().optional(),
	yLabel: k.string().optional(),
	height: k.number().optional()
}), bi = i({
	name: "LineChart",
	props: yi,
	description: "Lines over categories; use for trends and continuous data over time",
	component: null
}), xi = k.object({
	tags: k.array(k.string()),
	size: k.enum([
		"sm",
		"md",
		"lg"
	]).optional()
}), Si = i({
	name: "TagBlock",
	props: xi,
	description: "tags is an array of strings; optional size sm | md | lg",
	component: null
}), Ci = k.union([
	Ir.ref,
	pr.ref,
	Pr.ref,
	xr.ref,
	X.ref,
	gi.ref,
	vi.ref,
	bi.ref,
	kr.ref,
	Si.ref,
	gr.ref
]), wi = k.object({
	price: k.union([pr.ref, Nr.ref]).optional(),
	button: k.optional(Yr.ref)
}), Ti = k.object({
	id: k.string().optional(),
	header: k.union([
		xr.ref,
		Cr.ref,
		Tr.ref,
		Ir.ref,
		X.ref
	]).optional(),
	body: k.array(Ci).default([]),
	footer: wi.optional()
}), Ei = i({
	name: "CompositeCardItem",
	props: Ti,
	description: "A single card inside a CompositeCardBlock: an optional header (icon/image/text), a stack of body elements (text, metrics, charts, lists, tags), and an optional price/button footer.",
	component: null
}), Di = k.object({
	items: k.array(Ei.ref).min(2),
	layout: k.enum(["grid", "carousel"]).default("grid"),
	responsive: k.boolean().default(!0),
	action: q.optional(),
	gap: k.union([k.number(), k.string()]).optional()
}), Oi = i({
	name: "CompositeCardBlock",
	props: Di,
	description: "A two-per-row grid or carousel of rich cards, each with an optional header, stacked body content (text, metrics, charts, lists, tags) and a price/button footer; an optional action makes every card clickable.",
	component: null
}), ki = k.object({
	text: k.string(),
	icon: k.optional(J.ref),
	size: k.enum([
		"sm",
		"md",
		"lg"
	]).optional(),
	variant: k.enum([
		"neutral",
		"info",
		"success",
		"warning",
		"danger"
	]).optional()
}), Ai = i({
	name: "Tag",
	props: ki,
	description: "Styled tag/badge with optional Icon and variant",
	component: null
}), ji = k.enum(["gray"]), Mi = k.object({
	id: k.string().optional(),
	title: k.union([k.string(), Ai.ref]),
	body: k.string().optional(),
	bgColor: ji.optional(),
	bgImageSrc: k.string().optional(),
	bgImageAlt: k.string().optional()
}), Ni = i({
	name: "ContextCardItem",
	props: Mi,
	description: "A single card inside a ContextCardBlock: a title (plain string or Tag), an optional markdown body, and an optional gray tint or background image.",
	component: null
}), Pi = k.object({
	items: k.array(Ni.ref).min(2),
	layout: k.enum(["grid", "carousel"]).default("grid"),
	responsive: k.boolean().default(!0),
	action: q.optional(),
	gap: k.union([k.number(), k.string()]).optional()
}), Fi = i({
	name: "ContextCardBlock",
	props: Pi,
	description: "A grid or carousel of compact tinted context cards (title or tag plus a short bold body); an optional action makes every card clickable.",
	component: null
}), Ii = k.object({
	id: k.string().optional(),
	top: k.union([
		xr.ref,
		Cr.ref,
		Ir.ref
	]),
	bottom: k.optional(Pr.ref)
}), Li = i({
	name: "OverviewCardItem",
	props: Ii,
	description: "One overview card: a heading slot at the top (IconText, ImageText or Text) and an optional MetricIndicatorInline at the bottom.",
	component: null
}), Ri = k.object({
	items: k.array(Li.ref).min(2),
	layout: k.enum(["grid", "carousel"]).default("grid"),
	responsive: k.boolean().default(!0),
	action: q.optional(),
	gap: k.union([k.number(), k.string()]).optional()
}), zi = i({
	name: "OverviewCardBlock",
	props: Ri,
	description: "A grid or horizontal carousel of compact overview cards, each with a heading (icon/image/text) on top and an inline metric below; optionally clickable with a shared action.",
	component: null
}), Bi = k.object({
	id: k.string().optional(),
	lhs: k.union([xr.ref, Cr.ref]),
	rhs: k.union([Ir.ref, pr.ref]).optional()
}), Vi = i({
	name: "SnippetCardItem",
	props: Bi,
	description: "One row-style snippet card: a label on the left (IconText or ImageText) and an optional value on the right (Text or BoldText).",
	component: null
}), Hi = k.object({
	items: k.array(Vi.ref).min(2),
	layout: k.enum(["grid"]).default("grid"),
	responsive: k.boolean().default(!0),
	action: q.optional(),
	gap: k.union([k.number(), k.string()]).optional()
}), Ui = i({
	name: "SnippetCardBlock",
	props: Hi,
	description: "A responsive grid of compact label/value cards (2 per row) for showing several short facts side by side; optionally clickable with a shared action.",
	component: null
}), Wi = k.object({
	body: pr.ref,
	id: k.string().optional(),
	bgImageSrc: k.string().optional(),
	tag: k.optional(Ai.ref),
	bgImageAlt: k.string().optional()
}), Gi = i({
	name: "VisualCardItem",
	props: Wi,
	description: "A single photo-first card inside a VisualCardBlock: a BoldText body panel, an optional Tag, and a background image (bgImageSrc must be a real URL; bgImageAlt is its alt text).",
	component: null
}), Ki = k.object({
	items: k.array(Gi.ref).min(2),
	layout: k.enum(["grid", "carousel"]).default("grid"),
	responsive: k.boolean().default(!0),
	action: q.optional(),
	gap: k.union([k.number(), k.string()]).optional()
}), qi = i({
	name: "VisualCardBlock",
	props: Ki,
	description: "A grid or carousel of photo-first cards: a full-bleed background image with a tag on top and a bold text panel at the bottom; an optional action makes every card clickable.",
	component: null
});
// src/library/generated/_shared/reactive.ts
function Q(e) {
	return o(e), e;
}
// src/library/generated/Callout/schema.ts
var Ji = k.object({
	variant: k.enum([
		"info",
		"warning",
		"error",
		"success",
		"neutral"
	]),
	title: k.string(),
	description: k.string(),
	visible: Q(k.boolean().optional())
}), Yi = i({
	name: "Callout",
	props: Ji,
	description: "Callout banner. Optional visible is a reactive $boolean — auto-dismisses after 3s by setting $visible to false.",
	component: null
}), Xi = k.object({
	title: k.string().optional(),
	subtitle: k.string().optional()
}), Zi = i({
	name: "CardHeader",
	props: Xi,
	description: "Header with optional title and subtitle",
	component: null
}), Qi = k.object({
	language: k.string(),
	codeString: k.string()
}), $i = i({
	name: "CodeBlock",
	props: Qi,
	description: "Syntax-highlighted code block",
	component: null
}), ea = k.object({
	src: k.string(),
	alt: k.string().optional()
}), ta = i({
	name: "ImageBlock",
	props: ea,
	description: "Image block with loading state",
	component: null
}), na = k.object({
	src: k.string(),
	alt: k.string().optional(),
	details: k.string().optional()
}), ra = k.object({ images: k.array(na) }), ia = i({
	name: "ImageGallery",
	props: ra,
	description: "Gallery grid of images with modal preview",
	component: null
}), aa = k.object({
	textMarkdown: k.string(),
	variant: k.enum([
		"clear",
		"card",
		"sunk"
	]).optional()
}), oa = i({
	name: "MarkDownRenderer",
	props: aa,
	description: "Renders markdown text with optional container variant",
	component: null
}), sa = k.object({
	orientation: k.enum(["horizontal", "vertical"]).optional(),
	decorative: k.boolean().optional()
}), ca = i({
	name: "Separator",
	props: sa,
	description: "Visual divider between content sections",
	component: null
}), la = k.object({
	variant: k.enum([
		"neutral",
		"info",
		"warning",
		"success",
		"danger"
	]).optional(),
	title: k.string().optional(),
	description: k.string().optional()
}), ua = i({
	name: "TextCallout",
	props: la,
	description: "Text callout with variant, title, and description",
	component: null
}), da = k.object({
	text: k.string(),
	size: k.enum([
		"small",
		"default",
		"large",
		"small-heavy",
		"large-heavy"
	]).optional()
}), fa = i({
	name: "TextContent",
	props: da,
	description: "Text block. Supports markdown. Optional size: \"small\" | \"default\" | \"large\" | \"small-heavy\" | \"large-heavy\".",
	component: null
}), pa = k.object({
	label: k.string(),
	data: k.any(),
	type: k.enum([
		"string",
		"number",
		"action"
	]).optional()
}), ma = i({
	name: "Col",
	props: pa,
	description: "Column definition — holds label + data array",
	component: null
}), ha = i({
	name: "Table",
	props: k.object({ columns: k.array(ma.ref) }),
	description: "Data table — column-oriented. Each Col holds its own data array.",
	component: null
}), ga = k.object({
	buttons: k.array(Yr.ref),
	direction: k.enum(["row", "column"]).optional()
}), _a = i({
	name: "Buttons",
	props: ga,
	description: "Group of Button components. direction: \"row\" (default) | \"column\".",
	component: null
}), va = k.object({
	label: k.string(),
	description: k.string(),
	name: k.string(),
	defaultChecked: k.boolean().optional()
});
function ya(e) {
	return k.object({
		name: k.string(),
		items: k.array(e.ref),
		rules: Y,
		value: Q(k.record(k.string(), k.boolean()).optional())
	});
}
// src/library/generated/CheckBoxGroup/index.ts
var ba = i({
	name: "CheckBoxItem",
	props: va,
	description: "",
	component: null
}), xa = i({
	name: "CheckBoxGroup",
	props: ya(ba),
	description: "",
	component: null
}), Sa = k.object({
	name: k.string(),
	mode: k.enum(["single", "range"]).optional(),
	rules: Y,
	value: Q(k.unknown().optional())
}), Ca = i({
	name: "DatePicker",
	props: Sa,
	description: "",
	component: null
}), wa = k.object({
	name: k.string(),
	placeholder: k.string().optional(),
	type: k.enum([
		"text",
		"email",
		"password",
		"number",
		"url"
	]).optional(),
	rules: Y,
	value: Q(k.string().optional())
}), Ta = i({
	name: "Input",
	props: wa,
	description: "",
	component: null
}), Ea = k.object({
	label: k.string(),
	description: k.string(),
	value: k.string()
}), Da = i({
	name: "RadioItem",
	props: Ea,
	description: "",
	component: null
}), Oa = i({
	name: "RadioGroup",
	props: k.object({
		name: k.string(),
		items: k.array(Da.ref),
		defaultValue: k.string().optional(),
		rules: Y,
		value: Q(k.string().optional())
	}),
	description: "",
	component: null
}), ka = k.object({
	value: k.string(),
	label: k.string()
});
function Aa(e) {
	return k.object({
		name: k.string(),
		items: k.array(e.ref),
		placeholder: k.string().optional(),
		rules: Y,
		value: Q(k.string().optional()),
		size: k.enum([
			"small",
			"medium",
			"large"
		]).optional()
	});
}
// src/library/generated/Select/index.ts
var ja = i({
	name: "SelectItem",
	props: ka,
	description: "Option for Select",
	component: null
}), Ma = i({
	name: "Select",
	props: Aa(ja),
	description: "",
	component: null
}), Na = k.object({
	name: k.string(),
	variant: k.enum(["continuous", "discrete"]),
	min: k.number(),
	max: k.number(),
	step: k.number().optional(),
	defaultValue: k.array(k.number()).optional(),
	label: k.string().optional(),
	rules: Y,
	value: Q(k.array(k.number()).optional())
}), Pa = i({
	name: "Slider",
	props: Na,
	description: "Numeric slider input; supports continuous and discrete (stepped) variants",
	component: null
}), Fa = k.object({
	name: k.string(),
	placeholder: k.string().optional(),
	rows: k.number().optional(),
	rules: Y,
	value: Q(k.string().optional())
}), Ia = i({
	name: "TextArea",
	props: Fa,
	description: "",
	component: null
}), La = k.object({
	label: k.string(),
	input: k.union([
		Ta.ref,
		Ia.ref,
		Ma.ref,
		Ca.ref,
		Pa.ref,
		xa.ref,
		Oa.ref,
		Hr.ref,
		qr.ref
	]),
	hint: k.string().optional()
}), Ra = i({
	name: "FormControl",
	props: La,
	description: "Field with label, input component, and optional hint text",
	component: null
}), za = k.object({
	name: k.string(),
	buttons: _a.ref,
	fields: k.array(Ra.ref).default([])
}), Ba = i({
	name: "Form",
	props: za,
	description: "Form container with fields and explicit action buttons",
	component: null
}), Va = k.object({
	title: k.string(),
	details: k.string()
}), Ha = i({
	name: "StepsItem",
	props: Va,
	description: "title and details text for one step",
	component: null
}), Ua = i({
	name: "Steps",
	props: k.object({ items: k.array(Ha.ref) }),
	description: "Step-by-step guide",
	component: null
}), Wa = i({
	name: "FollowUpItem",
	props: k.object({ text: k.string() }),
	description: "Clickable follow-up suggestion — when clicked, sends text as user message",
	component: null
}), Ga = i({
	name: "FollowUpBlock",
	props: k.object({ items: k.array(Wa.ref) }),
	description: "List of clickable follow-up suggestions placed at the end of a response",
	component: null
}), Ka = k.union([
	fa.ref,
	oa.ref,
	Zi.ref,
	Yi.ref,
	ua.ref,
	$i.ref,
	X.ref,
	ta.ref,
	ia.ref,
	ca.ref,
	ii.ref,
	oi.ref,
	ci.ref,
	ui.ref,
	fi.ref,
	mi.ref,
	gi.ref,
	vi.ref,
	bi.ref,
	ha.ref,
	Si.ref,
	Ba.ref,
	_a.ref,
	Ua.ref,
	kr.ref,
	Ga.ref
]), qa = i({
	name: "SectionItem",
	props: k.object({
		value: k.string(),
		trigger: k.string(),
		content: k.array(Ka)
	}),
	description: "Section with a label and collapsible content — used inside SectionBlock",
	component: null
}), Ja = i({
	name: "SectionBlock",
	props: k.object({
		sections: k.array(qa.ref),
		isFoldable: k.boolean().optional()
	}),
	description: "Collapsible accordion sections. Auto-opens sections as they stream in. Use SectionItem for each section.",
	component: null
}), $ = k.union([
	fa.ref,
	oa.ref,
	Zi.ref,
	Yi.ref,
	ua.ref,
	$i.ref,
	X.ref,
	ta.ref,
	ia.ref,
	ca.ref,
	ii.ref,
	oi.ref,
	ci.ref,
	ui.ref,
	fi.ref,
	mi.ref,
	gi.ref,
	vi.ref,
	bi.ref,
	ha.ref,
	Si.ref,
	Ba.ref,
	_a.ref,
	yr.ref,
	Ua.ref,
	Dr.ref,
	gr.ref,
	Rr.ref,
	Ui.ref,
	zi.ref,
	Fi.ref,
	Oi.ref,
	qi.ref
]);
k.union([
	...$.options,
	kr.ref,
	Ga.ref,
	Ja.ref
]);
// src/library/generated/Carousel/index.ts
var Ya = i({
	name: "Carousel",
	props: k.object({
		children: k.array(k.array($)),
		variant: k.enum(["card", "sunk"]).optional()
	}),
	description: "Horizontal scrollable carousel",
	component: null
}), Xa = k.object({
	direction: k.enum(["row", "column"]).optional(),
	gap: k.enum([
		"none",
		"xs",
		"s",
		"m",
		"l",
		"xl",
		"2xl"
	]).optional(),
	align: k.enum([
		"start",
		"center",
		"end",
		"stretch",
		"baseline"
	]).optional(),
	justify: k.enum([
		"start",
		"center",
		"end",
		"between",
		"around",
		"evenly"
	]).optional(),
	wrap: k.boolean().optional()
}), Za = k.object({ children: k.array(k.any()) }).merge(Xa), Qa = i({
	name: "Stack",
	props: Za,
	description: "Flex container. direction: \"row\"|\"column\" (default \"column\"). gap: \"none\"|\"xs\"|\"s\"|\"m\"|\"l\"|\"xl\"|\"2xl\" (default \"m\"). align: \"start\"|\"center\"|\"end\"|\"stretch\"|\"baseline\". justify: \"start\"|\"center\"|\"end\"|\"between\"|\"around\"|\"evenly\".",
	component: null
}), $a = k.object({
	value: k.string(),
	trigger: k.string(),
	content: k.array($)
}), eo = i({
	name: "TabItem",
	props: $a,
	description: "value is unique id, trigger is tab label, content is array of components",
	component: null
}), to = i({
	name: "Tabs",
	props: k.object({ items: k.array(eo.ref) }),
	description: "Tabbed container",
	component: null
}), no = k.union([
	...$.options,
	to.ref,
	Ya.ref,
	Qa.ref
]), ro = k.object({
	children: k.array(no),
	variant: k.enum([
		"card",
		"sunk",
		"clear"
	]).optional()
}).merge(Xa), io = i({
	name: "Card",
	props: ro,
	description: "Styled container. variant: \"card\" (default, elevated) | \"sunk\" (recessed) | \"clear\" (transparent). Always full width. Accepts all Stack flex params (default: direction \"column\"). Cards flex to share space in row/wrap layouts.",
	component: null
}), ao = k.object({ text: k.string() }), oo = i({
	name: "Label",
	props: ao,
	description: "Text label",
	component: null
}), so = k.object({
	label: k.string().optional(),
	description: k.string().optional(),
	name: k.string(),
	defaultChecked: k.boolean().optional()
});
function co(e) {
	return k.object({
		name: k.string(),
		items: k.array(e.ref),
		variant: k.enum([
			"clear",
			"card",
			"sunk"
		]).optional(),
		value: Q(k.record(k.string(), k.boolean()).optional())
	});
}
// src/library/generated/SwitchGroup/index.ts
var lo = i({
	name: "SwitchItem",
	props: so,
	description: "Individual switch toggle",
	component: null
}), uo = i({
	name: "SwitchGroup",
	props: co(lo),
	description: "Group of switch toggles",
	component: null
}), fo = k.object({
	value: k.string(),
	trigger: k.string(),
	content: k.array($)
}), po = i({
	name: "AccordionItem",
	props: fo,
	description: "value is unique id, trigger is section title",
	component: null
}), mo = i({
	name: "Accordion",
	props: k.object({ items: k.array(po.ref) }),
	description: "Collapsible sections",
	component: null
}), ho = k.object({
	title: k.string(),
	open: Q(k.boolean().optional()),
	children: k.array($),
	size: k.enum([
		"sm",
		"md",
		"lg"
	]).optional()
}), go = i({
	name: "Modal",
	props: ho,
	description: "Modal dialog. open is a reactive $boolean binding — set to true to open, X/Escape/backdrop auto-closes. Put Form with buttons inside children.",
	component: null
}), _o = [
	"Example 1 — Table (column-oriented):\n\nroot = Stack([title, tbl])\ntitle = TextContent(\"Top Languages\", \"large-heavy\")\ntbl = Table([Col(\"Language\", langs), Col(\"Users (M)\", users), Col(\"Year\", years)])\nlangs = [\"Python\", \"JavaScript\", \"Java\", \"TypeScript\", \"Go\"]\nusers = [15.7, 14.2, 12.1, 8.5, 5.2]\nyears = [1991, 1995, 1995, 2012, 2009]",
	"Example 2 — Bar chart:\n\nroot = Stack([title, chart])\ntitle = TextContent(\"Q4 Revenue\", \"large-heavy\")\nchart = BarChart(labels, [s1, s2], \"grouped\")\nlabels = [\"Oct\", \"Nov\", \"Dec\"]\ns1 = Series(\"Product A\", [120, 150, 180])\ns2 = Series(\"Product B\", [90, 110, 140])",
	"Example 3 — Form with validation:\n\nroot = Stack([title, form])\ntitle = TextContent(\"Contact Us\", \"large-heavy\")\nform = Form(\"contact\", btns, [nameField, emailField, countryField, msgField])\nnameField = FormControl(\"Name\", Input(\"name\", \"Your name\", \"text\", { required: true, minLength: 2 }))\nemailField = FormControl(\"Email\", Input(\"email\", \"you@example.com\", \"email\", { required: true, email: true }))\ncountryField = FormControl(\"Country\", Select(\"country\", countryOpts, \"Select...\", { required: true }))\nmsgField = FormControl(\"Message\", TextArea(\"message\", \"Tell us more...\", 4, { required: true, minLength: 10 }))\ncountryOpts = [SelectItem(\"us\", \"United States\"), SelectItem(\"uk\", \"United Kingdom\"), SelectItem(\"de\", \"Germany\")]\nbtns = Buttons([Button(\"Submit\", @ToAssistant(\"Submit\"), \"primary\"), Button(\"Cancel\", @ToAssistant(\"Cancel\"), \"secondary\")])",
	"Example 4 — Tabs with mixed content:\n\nroot = Stack([title, tabs])\ntitle = TextContent(\"React vs Vue\", \"large-heavy\")\ntabs = Tabs([tabReact, tabVue])\ntabReact = TabItem(\"react\", \"React\", reactContent)\ntabVue = TabItem(\"vue\", \"Vue\", vueContent)\nreactContent = [TextContent(\"React is a library by Meta for building UIs.\"), Callout(\"info\", \"Note\", \"React uses JSX syntax.\")]\nvueContent = [TextContent(\"Vue is a progressive framework by Evan You.\"), Callout(\"success\", \"Tip\", \"Vue has a gentle learning curve.\")]",
	"Example 5 — KPI and product cards:\n\nroot = Stack([kpiHeader, kpiBlock, productsHeader, productCards])\nkpiHeader = InlineHeader(\"This Month\", \"Key account metrics\")\nkpiBlock = SnippetCardBlock([kpi1, kpi2, kpi3])\nkpi1 = SnippetCardItem(\"revenue\", kpi1lhs, kpi1rhs)\nkpi1lhs = IconText(kpi1icon, \"neutral\", \"m\", \"Revenue\", \"Month to date\", false, \"horizontal\")\nkpi1icon = Icon(\"circle-dollar-sign\", \"finance\")\nkpi1rhs = BoldText(\"number\", \"$48,200\", \"+8.1%\", \"metric\")\nkpi2 = SnippetCardItem(\"active-users\", kpi2lhs, kpi2rhs)\nkpi2lhs = IconText(kpi2icon, \"neutral\", \"m\", \"Active Users\", \"This month\", false, \"horizontal\")\nkpi2icon = Icon(\"users\", \"people\")\nkpi2rhs = BoldText(\"number\", \"1,204\", \"+3.4%\", \"metric\")\nkpi3 = SnippetCardItem(\"churn\", kpi3lhs, kpi3rhs)\nkpi3lhs = IconText(kpi3icon, \"neutral\", \"m\", \"Churn\", \"This month\", false, \"horizontal\")\nkpi3icon = Icon(\"user-minus\", \"people\")\nkpi3rhs = BoldText(\"number\", \"1.8%\", \"-0.3%\", \"metric\")\nproductsHeader = InlineHeader(\"Top Products\", \"By units sold\")\nproductCards = CompositeCardBlock([p1, p2])\np1 = CompositeCardItem(\"widget-pro\", p1header, [p1body], p1footer)\np1header = IconText(p1icon, \"neutral\", \"m\", \"Widget Pro\", \"Best seller\", true, \"horizontal\")\np1icon = Icon(\"package\", \"shopping\")\np1body = MetricIndicatorInline(\"2,410 units\", \"Sold this month\", { direction: \"up\", value: 12 })\np1footer = { price: BoldText(\"text\", \"$29.00\"), button: p1btn }\np1btn = Button(\"View Details\", @ToAssistant(\"Show details for Widget Pro\"), \"secondary\")\np2 = CompositeCardItem(\"widget-mini\", p2header, [p2body], p2footer)\np2header = IconText(p2icon, \"neutral\", \"m\", \"Widget Mini\", \"New arrival\", true, \"horizontal\")\np2icon = Icon(\"box\", \"shopping\")\np2body = MetricIndicatorInline(\"980 units\", \"Sold this month\", { direction: \"up\", value: 4 })\np2footer = { price: BoldText(\"text\", \"$14.00\"), button: p2btn }\np2btn = Button(\"View Details\", @ToAssistant(\"Show details for Widget Mini\"), \"secondary\")",
	"Example 6 — Editable table and a selection form:\n\nroot = Stack([tableHeader, editTable, formHeader, prefsForm])\ntableHeader = InlineHeader(\"Team Roster\", \"Click a cell to edit\")\neditTable = EditableTable(\"roster\", [colName, colRole, colStart], [row1, row2])\ncolName = { type: \"text\", key: \"name\", header: \"Name\" }\ncolRole = { type: \"select\", key: \"role\", header: \"Role\", options: [roleEng, roleDesign] }\nroleEng = { value: \"eng\", label: \"Engineering\" }\nroleDesign = { value: \"design\", label: \"Design\" }\ncolStart = { type: \"date-single\", key: \"start\", header: \"Start Date\" }\nrow1 = { id: \"1\", values: [\"Alex Kim\", \"eng\", \"2024-01-15\"] }\nrow2 = { id: \"2\", values: [\"Jamie Lee\", \"design\", \"2024-03-02\"] }\nformHeader = InlineHeader(\"Preferences\", \"Tell us how you like to work\")\nprefsForm = Form(\"prefs\", formButtons, [fc1, fc2])\nfc1 = FormControl(\"Working Style\", styleCards, \"Pick the one that fits best\")\nstyleCards = OptionCards(\"style\", \"single\", [style1, style2])\nstyle1 = OptionCard(\"focused\", \"Deep Focus\", \"Long uninterrupted blocks\", style1icon)\nstyle1icon = Icon(\"target\", \"tools\")\nstyle2 = OptionCard(\"collab\", \"Collaborative\", \"Frequent pairing and syncs\", style2icon)\nstyle2icon = Icon(\"users\", \"people\")\nfc2 = FormControl(\"Tools\", toolChips, \"Select all that apply\")\ntoolChips = Chips(\"tools\", \"multiple\", [tool1, tool2, tool3])\ntool1 = ChipItem(\"figma\", \"Figma\", tool1icon)\ntool1icon = Icon(\"figma\", \"design\")\ntool2 = ChipItem(\"slack\", \"Slack\", tool2icon)\ntool2icon = Icon(\"message-square\", \"communication\")\ntool3 = ChipItem(\"notion\", \"Notion\", tool3icon)\ntool3icon = Icon(\"notebook\", \"text\")\nformButtons = Buttons([Button(\"Save\", @ToAssistant(\"Save preferences\"), \"primary\")])"
], vo = [
	"When asked about data, generate realistic/plausible data",
	"For grid-like layouts, use Stack with direction \"row\" and wrap=true. Avoid justify=\"between\" unless you specifically want large gutters.",
	"For forms, define one FormControl reference per field so controls can stream progressively.",
	"For forms, always provide the second Form argument with Buttons(...) actions: Form(name, buttons, fields).",
	"Never nest Form inside Form.",
	"Use @Reset($var1, $var2) after form submit to restore defaults — not @Set($var, \"\")",
	"Multi-query refresh: Action([@Run(mutation), @Run(query1), @Run(query2), @Reset(...)])",
	"$variables are reactive: changing via Select or @Set re-evaluates all Queries and expressions referencing them",
	"Use existing components (Tabs, Accordion, Modal) before inventing ternary show/hide patterns",
	"Card blocks (SnippetCardBlock, OverviewCardBlock, ContextCardBlock, CompositeCardBlock, VisualCardBlock) need at least 2 items; every item in a block must have the same structure.",
	"Text / BoldText / IconText / ImageText / ImageTextLarge / MetricIndicatorInline / MetricIndicatorWithStrikethrough are inline building blocks used INSIDE card items — do not place them directly in a Stack or Card.",
	"EntityList size='small' (no header/footer) is only for use inside a CompositeCardItem body; use size='default' everywhere else.",
	"Image URLs must be real (from a tool result or the user) — never invent or template an image URL.",
	"Always pass a category to Icon — it enables a topical fallback when the exact icon name is unavailable.",
	"EditableTable requires the consuming app to persist edits — use it only when the user or app explicitly asks for an editable table; default to Table for read-only data."
], yo = {
	examples: _o,
	additionalRules: vo
}, bo = [
	{
		name: "Layout",
		components: [
			"Stack",
			"Tabs",
			"TabItem",
			"Accordion",
			"AccordionItem",
			"Steps",
			"StepsItem",
			"Carousel",
			"Separator",
			"Modal"
		],
		notes: [
			"- For grid-like layouts, use Stack with direction \"row\" and wrap set to true.",
			"- Prefer justify \"start\" (or omit justify) with wrap=true for stable columns instead of uneven gutters.",
			"- Use nested Stacks when you need explicit rows/sections.",
			"- Show/hide sections: $editId != \"\" ? Card([editForm]) : null",
			"- Modal: Modal(\"Title\", $showModal, [content]) — $showModal is boolean, X/Escape auto-closes. Put Form with its own buttons inside children.",
			"- Use Tabs for alternative views (chart types, data sections) — no $variable needed",
			"- Shared filter across Tabs: same $days binding in Query args works across all TabItems"
		]
	},
	{
		name: "Content",
		components: [
			"Card",
			"CardHeader",
			"TextContent",
			"MarkDownRenderer",
			"Callout",
			"TextCallout",
			"Image",
			"ImageBlock",
			"ImageGallery",
			"CodeBlock",
			"InlineHeader"
		],
		notes: [
			"- InlineHeader is a compact heading + description pair for labelling a block (lighter than CardHeader).",
			"- Use Cards to group related KPIs or sections. Stack with direction \"row\" for side-by-side layouts.",
			"- Success toast: Callout(\"success\", \"Saved\", \"Done.\", $showSuccess) — use @Set($showSuccess, true) in save action, auto-dismisses after 3s. For errors: result.status == \"error\" ? Callout(\"error\", \"Failed\", result.error) : null",
			"- KPI card: Card([TextContent(\"Label\", \"small\"), TextContent(\"\" + @Count(@Filter(data.rows, \"field\", \"==\", \"value\")), \"large-heavy\")])"
		]
	},
	{
		name: "Tables",
		components: [
			"Table",
			"Col",
			"EditableTable"
		],
		notes: [
			"- EditableTable lets the user edit cells inline. Give it a unique name, columns of { type, key, header } with type one of text | number | date-single | select | url (select also needs options: [{ value, label }]).",
			"- data is an array of { id, values } rows where values are ordered positionally to match columns. Edited data is submitted when the user clicks Save Changes.",
			"- Table is COLUMN-oriented: Table([Col(\"Label\", dataArray), Col(\"Count\", countArray, \"number\")]). Use array pluck for data: data.rows.fieldName",
			"- Col data can be component arrays for styled cells: Col(\"Status\", @Each(data.rows, \"item\", Tag(item.status, null, \"sm\", item.status == \"open\" ? \"success\" : \"danger\")))",
			"- Row actions: Col(\"Actions\", @Each(data.rows, \"t\", Button(\"Edit\", Action([@Set($showEdit, true), @Set($editId, t.id)]))))",
			"- Sortable: sorted = @Sort(data.rows, $sortField, \"desc\"). Bind $sortField to Select. Use sorted.fieldName for Col data",
			"- Searchable: filtered = @Filter(data.rows, \"title\", \"contains\", $search). Bind $search to Input",
			"- Chain sort + filter: filtered = @Filter(...) then sorted = @Sort(filtered, ...) — use sorted for both Table and Charts",
			"- Empty state: @Count(data.rows) > 0 ? Table([...]) : TextContent(\"No data yet\")"
		]
	},
	{
		name: "Charts (2D)",
		components: [
			"BarChart",
			"LineChart",
			"AreaChart",
			"RadarChart",
			"HorizontalBarChart",
			"Series"
		],
		notes: [
			"- Charts accept column arrays: LineChart(labels, [Series(\"Name\", values)]). Use array pluck: LineChart(data.rows.day, [Series(\"Views\", data.rows.views)])",
			"- Use Cards to wrap charts with CardHeader for titled sections",
			"- Chart + Table from same source: use @Sort or @Filter result for both LineChart and Table Col data",
			"- Multiple chart views: use Tabs — Tabs([TabItem(\"line\", \"Line\", [LineChart(...)]), TabItem(\"bar\", \"Bar\", [BarChart(...)])])"
		]
	},
	{
		name: "Charts (1D)",
		components: [
			"PieChart",
			"RadialChart",
			"SingleStackedBarChart",
			"Slice"
		],
		notes: [
			"- PieChart and BarChart need NUMBERS, not objects. For list data, use @Count(@Filter(...)) to aggregate:",
			"- PieChart from list: `PieChart([\"Low\", \"Med\", \"High\"], [@Count(@Filter(data.rows, \"priority\", \"==\", \"low\")), @Count(@Filter(data.rows, \"priority\", \"==\", \"medium\")), @Count(@Filter(data.rows, \"priority\", \"==\", \"high\"))], \"donut\")`",
			"- KPI from count: `TextContent(\"\" + @Count(@Filter(data.rows, \"status\", \"==\", \"open\")), \"large-heavy\")`"
		]
	},
	{
		name: "Charts (Scatter)",
		components: [
			"ScatterChart",
			"ScatterSeries",
			"Point"
		]
	},
	{
		name: "Forms",
		components: [
			"Form",
			"FormControl",
			"Label",
			"Input",
			"TextArea",
			"Select",
			"SelectItem",
			"DatePicker",
			"Slider",
			"CheckBoxGroup",
			"CheckBoxItem",
			"RadioGroup",
			"RadioItem",
			"SwitchGroup",
			"SwitchItem",
			"Chips",
			"ChipItem",
			"OptionCards",
			"OptionCard"
		],
		notes: [
			"- Chips: compact single/multiple selection pills. Use ChipItem references for each option.",
			"- OptionCards: larger selectable cards with title, subtitle and an optional Icon or Image on top. Use OptionCard references for each option.",
			"- For Form fields, define EACH FormControl as its own reference — do NOT inline all controls in one array. This allows progressive field-by-field streaming.",
			"- NEVER nest Form inside Form — each Form should be a standalone container.",
			"- Form requires explicit buttons. Always pass a Buttons(...) reference as the third Form argument.",
			"- rules is an optional object: {required: true, email: true, minLength: 8, maxLength: 100}",
			"- Available rules: required, email, min, max, minLength, maxLength, pattern, url, numeric",
			"- The renderer shows error messages automatically — do NOT generate error text in the UI",
			"- Conditional fields: $country == \"US\" ? stateField : $country == \"UK\" ? postcodeField : addressField",
			"- Edit form in Modal: Modal(\"Edit\", $showEdit, [Form(\"edit\", Buttons([saveBtn, cancelBtn]), [fields...])]). Save button should include @Set($showEdit, false) to close modal."
		]
	},
	{
		name: "Buttons",
		components: [
			"Button",
			"Buttons",
			"IconButton"
		],
		notes: ["- Icon renders a lucide icon by kebab-case name; it is also used as the icon of IconButton, IconText and OptionCard.", "- Toggle in @Each: @Each(rows, \"t\", Button(t.status == \"open\" ? \"Close\" : \"Reopen\", Action([...])))"]
	},
	{
		name: "Data Display",
		components: [
			"TagBlock",
			"Tag",
			"Icon",
			"EntityList",
			"ListBlock",
			"ListItem"
		],
		notes: [
			"- Color-mapped Tag: Tag(value, null, \"sm\", value == \"high\" ? \"danger\" : value == \"medium\" ? \"warning\" : \"neutral\")",
			"- EntityList is a compact two-column list of { left, right } rows (e.g. name / value). size='default' also supports a header and footer row; size='small' does not.",
			"- ListBlock is a numbered or image list of ListItem references. An action on ListItem is optional."
		]
	},
	{
		name: "Cards",
		components: [
			"SnippetCardBlock",
			"SnippetCardItem",
			"OverviewCardBlock",
			"OverviewCardItem",
			"ContextCardBlock",
			"ContextCardItem",
			"CompositeCardBlock",
			"CompositeCardItem",
			"VisualCardBlock",
			"VisualCardItem",
			"Text",
			"BoldText",
			"IconText",
			"ImageText",
			"ImageTextLarge",
			"MetricIndicatorInline",
			"MetricIndicatorWithStrikethrough"
		],
		notes: [
			"- Card blocks lay out 2+ items in a responsive grid (or carousel where supported). Every item in a block must have the same structure.",
			"- SnippetCardItem: small card with lhs (IconText | ImageText) and optional rhs (Text | BoldText) — good for key/value facts.",
			"- OverviewCardItem: small card with top (IconText | ImageText | Text) and optional bottom MetricIndicatorInline — good for KPIs.",
			"- ContextCardItem: medium card with a title (string or Tag), body text and optional background image — good for summaries.",
			"- CompositeCardItem: rich card with header, body array (Text, BoldText, MetricIndicatorInline, IconText, Image, charts, ListBlock, TagBlock, EntityList) and footer (price + Button) — good for products/offers.",
			"- VisualCardItem: image-first card with a BoldText body and optional Tag.",
			"- Text / BoldText / IconText / ImageText / ImageTextLarge / MetricIndicator* are the inline building blocks used INSIDE card items; do not place them directly in the root Card."
		]
	}
], xo = r({
	root: "Stack",
	componentGroups: bo,
	components: [
		io,
		Zi,
		fa,
		oa,
		Yi,
		ua,
		X,
		ta,
		ia,
		$i,
		Dr,
		ha,
		ma,
		Rr,
		vi,
		bi,
		gi,
		oi,
		ii,
		ei,
		ci,
		ui,
		fi,
		ni,
		mi,
		$r,
		Zr,
		Ba,
		Ra,
		oo,
		Ta,
		Ia,
		Ma,
		ja,
		Ca,
		Pa,
		xa,
		ba,
		Oa,
		Da,
		uo,
		lo,
		Br,
		Hr,
		Gr,
		qr,
		Yr,
		_a,
		yr,
		Qa,
		to,
		eo,
		mo,
		po,
		Ua,
		Ha,
		Ya,
		ca,
		Si,
		Ai,
		J,
		gr,
		kr,
		Or,
		Ir,
		pr,
		xr,
		Cr,
		Tr,
		Pr,
		Nr,
		Vi,
		Ui,
		Li,
		zi,
		Ni,
		Fi,
		Ei,
		Oi,
		Gi,
		qi,
		go
	]
});
// src/library/create.ts
function So(e = {}) {
	let t = Object.values(xo.components).map((t) => i({
		name: t.name,
		props: t.props,
		description: t.description,
		component: e[t.name] ?? dr[t.name] ?? De(t.name)
	}));
	return r({
		root: xo.root,
		componentGroups: bo,
		components: t
	});
}
var Co = () => Object.keys(xo.components).filter((e) => e in dr);
export { So as createXRLibrary, xe as createXRRenderer, ge as defaultTheme, j as defineXRComponent, Co as implementedComponents, vo as openuiAdditionalRules, _o as openuiExamples, dr as standardComponents, yo as xrPromptOptions, xo as xrSchemaLibrary };
