/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const fi = globalThis, In = fi.ShadowRoot && (fi.ShadyCSS === void 0 || fi.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Bn = Symbol(), Qn = /* @__PURE__ */ new WeakMap();
let zs = class {
  constructor(e, t, i) {
    if (this._$cssResult$ = !0, i !== Bn) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (In && e === void 0) {
      const i = t !== void 0 && t.length === 1;
      i && (e = Qn.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && Qn.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const ca = (c) => new zs(typeof c == "string" ? c : c + "", void 0, Bn), me = (c, ...e) => {
  const t = c.length === 1 ? c[0] : e.reduce((i, n, s) => i + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + c[s + 1], c[0]);
  return new zs(t, c, Bn);
}, la = (c, e) => {
  if (In) c.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const i = document.createElement("style"), n = fi.litNonce;
    n !== void 0 && i.setAttribute("nonce", n), i.textContent = t.cssText, c.appendChild(i);
  }
}, Jn = In ? (c) => c : (c) => c instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const i of e.cssRules) t += i.cssText;
  return ca(t);
})(c) : c;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: da, defineProperty: ha, getOwnPropertyDescriptor: ma, getOwnPropertyNames: ua, getOwnPropertySymbols: pa, getPrototypeOf: _a } = Object, pt = globalThis, es = pt.trustedTypes, fa = es ? es.emptyScript : "", Wi = pt.reactiveElementPolyfillSupport, Xt = (c, e) => c, cn = { toAttribute(c, e) {
  switch (e) {
    case Boolean:
      c = c ? fa : null;
      break;
    case Object:
    case Array:
      c = c == null ? c : JSON.stringify(c);
  }
  return c;
}, fromAttribute(c, e) {
  let t = c;
  switch (e) {
    case Boolean:
      t = c !== null;
      break;
    case Number:
      t = c === null ? null : Number(c);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(c);
      } catch {
        t = null;
      }
  }
  return t;
} }, Os = (c, e) => !da(c, e), ts = { attribute: !0, type: String, converter: cn, reflect: !1, useDefault: !1, hasChanged: Os };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), pt.litPropertyMetadata ?? (pt.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let Pt = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = ts) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const i = Symbol(), n = this.getPropertyDescriptor(e, i, t);
      n !== void 0 && ha(this.prototype, e, n);
    }
  }
  static getPropertyDescriptor(e, t, i) {
    const { get: n, set: s } = ma(this.prototype, e) ?? { get() {
      return this[t];
    }, set(a) {
      this[t] = a;
    } };
    return { get: n, set(a) {
      const r = n == null ? void 0 : n.call(this);
      s == null || s.call(this, a), this.requestUpdate(e, r, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? ts;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Xt("elementProperties"))) return;
    const e = _a(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Xt("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Xt("properties"))) {
      const t = this.properties, i = [...ua(t), ...pa(t)];
      for (const n of i) this.createProperty(n, t[n]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [i, n] of t) this.elementProperties.set(i, n);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, i] of this.elementProperties) {
      const n = this._$Eu(t, i);
      n !== void 0 && this._$Eh.set(n, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const i = new Set(e.flat(1 / 0).reverse());
      for (const n of i) t.unshift(Jn(n));
    } else e !== void 0 && t.push(Jn(e));
    return t;
  }
  static _$Eu(e, t) {
    const i = t.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var e;
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (e = this.constructor.l) == null || e.forEach((t) => t(this));
  }
  addController(e) {
    var t;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(e), this.renderRoot !== void 0 && this.isConnected && ((t = e.hostConnected) == null || t.call(e));
  }
  removeController(e) {
    var t;
    (t = this._$EO) == null || t.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
    for (const i of t.keys()) this.hasOwnProperty(i) && (e.set(i, this[i]), delete this[i]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return la(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    var e;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (e = this._$EO) == null || e.forEach((t) => {
      var i;
      return (i = t.hostConnected) == null ? void 0 : i.call(t);
    });
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    var e;
    (e = this._$EO) == null || e.forEach((t) => {
      var i;
      return (i = t.hostDisconnected) == null ? void 0 : i.call(t);
    });
  }
  attributeChangedCallback(e, t, i) {
    this._$AK(e, i);
  }
  _$ET(e, t) {
    var s;
    const i = this.constructor.elementProperties.get(e), n = this.constructor._$Eu(e, i);
    if (n !== void 0 && i.reflect === !0) {
      const a = (((s = i.converter) == null ? void 0 : s.toAttribute) !== void 0 ? i.converter : cn).toAttribute(t, i.type);
      this._$Em = e, a == null ? this.removeAttribute(n) : this.setAttribute(n, a), this._$Em = null;
    }
  }
  _$AK(e, t) {
    var s, a;
    const i = this.constructor, n = i._$Eh.get(e);
    if (n !== void 0 && this._$Em !== n) {
      const r = i.getPropertyOptions(n), o = typeof r.converter == "function" ? { fromAttribute: r.converter } : ((s = r.converter) == null ? void 0 : s.fromAttribute) !== void 0 ? r.converter : cn;
      this._$Em = n;
      const l = o.fromAttribute(t, r.type);
      this[n] = l ?? ((a = this._$Ej) == null ? void 0 : a.get(n)) ?? l, this._$Em = null;
    }
  }
  requestUpdate(e, t, i, n = !1, s) {
    var a;
    if (e !== void 0) {
      const r = this.constructor;
      if (n === !1 && (s = this[e]), i ?? (i = r.getPropertyOptions(e)), !((i.hasChanged ?? Os)(s, t) || i.useDefault && i.reflect && s === ((a = this._$Ej) == null ? void 0 : a.get(e)) && !this.hasAttribute(r._$Eu(e, i)))) return;
      this.C(e, t, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: i, reflect: n, wrapped: s }, a) {
    i && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), s !== !0 || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (t = void 0), this._$AL.set(e, t)), n === !0 && this._$Em !== e && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (t) {
      Promise.reject(t);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    var i;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [s, a] of this._$Ep) this[s] = a;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [s, a] of n) {
        const { wrapped: r } = a, o = this[s];
        r !== !0 || this._$AL.has(s) || o === void 0 || this.C(s, void 0, a, o);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), (i = this._$EO) == null || i.forEach((n) => {
        var s;
        return (s = n.hostUpdate) == null ? void 0 : s.call(n);
      }), this.update(t)) : this._$EM();
    } catch (n) {
      throw e = !1, this._$EM(), n;
    }
    e && this._$AE(t);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    var t;
    (t = this._$EO) == null || t.forEach((i) => {
      var n;
      return (n = i.hostUpdated) == null ? void 0 : n.call(i);
    }), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((t) => this._$ET(t, this[t]))), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
Pt.elementStyles = [], Pt.shadowRootOptions = { mode: "open" }, Pt[Xt("elementProperties")] = /* @__PURE__ */ new Map(), Pt[Xt("finalized")] = /* @__PURE__ */ new Map(), Wi == null || Wi({ ReactiveElement: Pt }), (pt.reactiveElementVersions ?? (pt.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Yt = globalThis, is = (c) => c, bi = Yt.trustedTypes, ns = bi ? bi.createPolicy("lit-html", { createHTML: (c) => c }) : void 0, Fs = "$lit$", ut = `lit$${Math.random().toFixed(9).slice(2)}$`, Ls = "?" + ut, ga = `<${Ls}>`, xt = document, Zt = () => xt.createComment(""), Qt = (c) => c === null || typeof c != "object" && typeof c != "function", Un = Array.isArray, ba = (c) => Un(c) || typeof (c == null ? void 0 : c[Symbol.iterator]) == "function", Zi = `[ 	
\f\r]`, It = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ss = /-->/g, as = />/g, gt = RegExp(`>|${Zi}(?:([^\\s"'>=/]+)(${Zi}*=${Zi}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), os = /'/g, rs = /"/g, Is = /^(?:script|style|textarea|title)$/i, Bs = (c) => (e, ...t) => ({ _$litType$: c, strings: e, values: t }), d = Bs(1), Jt = Bs(2), Nt = Symbol.for("lit-noChange"), f = Symbol.for("lit-nothing"), cs = /* @__PURE__ */ new WeakMap(), vt = xt.createTreeWalker(xt, 129);
function Us(c, e) {
  if (!Un(c) || !c.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ns !== void 0 ? ns.createHTML(e) : e;
}
const va = (c, e) => {
  const t = c.length - 1, i = [];
  let n, s = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = It;
  for (let r = 0; r < t; r++) {
    const o = c[r];
    let l, h, m = -1, u = 0;
    for (; u < o.length && (a.lastIndex = u, h = a.exec(o), h !== null); ) u = a.lastIndex, a === It ? h[1] === "!--" ? a = ss : h[1] !== void 0 ? a = as : h[2] !== void 0 ? (Is.test(h[2]) && (n = RegExp("</" + h[2], "g")), a = gt) : h[3] !== void 0 && (a = gt) : a === gt ? h[0] === ">" ? (a = n ?? It, m = -1) : h[1] === void 0 ? m = -2 : (m = a.lastIndex - h[2].length, l = h[1], a = h[3] === void 0 ? gt : h[3] === '"' ? rs : os) : a === rs || a === os ? a = gt : a === ss || a === as ? a = It : (a = gt, n = void 0);
    const p = a === gt && c[r + 1].startsWith("/>") ? " " : "";
    s += a === It ? o + ga : m >= 0 ? (i.push(l), o.slice(0, m) + Fs + o.slice(m) + ut + p) : o + ut + (m === -2 ? r : p);
  }
  return [Us(c, s + (c[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class ei {
  constructor({ strings: e, _$litType$: t }, i) {
    let n;
    this.parts = [];
    let s = 0, a = 0;
    const r = e.length - 1, o = this.parts, [l, h] = va(e, t);
    if (this.el = ei.createElement(l, i), vt.currentNode = this.el.content, t === 2 || t === 3) {
      const m = this.el.content.firstChild;
      m.replaceWith(...m.childNodes);
    }
    for (; (n = vt.nextNode()) !== null && o.length < r; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const m of n.getAttributeNames()) if (m.endsWith(Fs)) {
          const u = h[a++], p = n.getAttribute(m).split(ut), g = /([.?@])?(.*)/.exec(u);
          o.push({ type: 1, index: s, name: g[2], strings: p, ctor: g[1] === "." ? wa : g[1] === "?" ? xa : g[1] === "@" ? $a : Ui }), n.removeAttribute(m);
        } else m.startsWith(ut) && (o.push({ type: 6, index: s }), n.removeAttribute(m));
        if (Is.test(n.tagName)) {
          const m = n.textContent.split(ut), u = m.length - 1;
          if (u > 0) {
            n.textContent = bi ? bi.emptyScript : "";
            for (let p = 0; p < u; p++) n.append(m[p], Zt()), vt.nextNode(), o.push({ type: 2, index: ++s });
            n.append(m[u], Zt());
          }
        }
      } else if (n.nodeType === 8) if (n.data === Ls) o.push({ type: 2, index: s });
      else {
        let m = -1;
        for (; (m = n.data.indexOf(ut, m + 1)) !== -1; ) o.push({ type: 7, index: s }), m += ut.length - 1;
      }
      s++;
    }
  }
  static createElement(e, t) {
    const i = xt.createElement("template");
    return i.innerHTML = e, i;
  }
}
function Dt(c, e, t = c, i) {
  var a, r;
  if (e === Nt) return e;
  let n = i !== void 0 ? (a = t._$Co) == null ? void 0 : a[i] : t._$Cl;
  const s = Qt(e) ? void 0 : e._$litDirective$;
  return (n == null ? void 0 : n.constructor) !== s && ((r = n == null ? void 0 : n._$AO) == null || r.call(n, !1), s === void 0 ? n = void 0 : (n = new s(c), n._$AT(c, t, i)), i !== void 0 ? (t._$Co ?? (t._$Co = []))[i] = n : t._$Cl = n), n !== void 0 && (e = Dt(c, n._$AS(c, e.values), n, i)), e;
}
class ya {
  constructor(e, t) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: t }, parts: i } = this._$AD, n = ((e == null ? void 0 : e.creationScope) ?? xt).importNode(t, !0);
    vt.currentNode = n;
    let s = vt.nextNode(), a = 0, r = 0, o = i[0];
    for (; o !== void 0; ) {
      if (a === o.index) {
        let l;
        o.type === 2 ? l = new ni(s, s.nextSibling, this, e) : o.type === 1 ? l = new o.ctor(s, o.name, o.strings, this, e) : o.type === 6 && (l = new ka(s, this, e)), this._$AV.push(l), o = i[++r];
      }
      a !== (o == null ? void 0 : o.index) && (s = vt.nextNode(), a++);
    }
    return vt.currentNode = xt, n;
  }
  p(e) {
    let t = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, t), t += i.strings.length - 2) : i._$AI(e[t])), t++;
  }
}
class ni {
  get _$AU() {
    var e;
    return ((e = this._$AM) == null ? void 0 : e._$AU) ?? this._$Cv;
  }
  constructor(e, t, i, n) {
    this.type = 2, this._$AH = f, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = i, this.options = n, this._$Cv = (n == null ? void 0 : n.isConnected) ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const t = this._$AM;
    return t !== void 0 && (e == null ? void 0 : e.nodeType) === 11 && (e = t.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, t = this) {
    e = Dt(this, e, t), Qt(e) ? e === f || e == null || e === "" ? (this._$AH !== f && this._$AR(), this._$AH = f) : e !== this._$AH && e !== Nt && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : ba(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== f && Qt(this._$AH) ? this._$AA.nextSibling.data = e : this.T(xt.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var s;
    const { values: t, _$litType$: i } = e, n = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = ei.createElement(Us(i.h, i.h[0]), this.options)), i);
    if (((s = this._$AH) == null ? void 0 : s._$AD) === n) this._$AH.p(t);
    else {
      const a = new ya(n, this), r = a.u(this.options);
      a.p(t), this.T(r), this._$AH = a;
    }
  }
  _$AC(e) {
    let t = cs.get(e.strings);
    return t === void 0 && cs.set(e.strings, t = new ei(e)), t;
  }
  k(e) {
    Un(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let i, n = 0;
    for (const s of e) n === t.length ? t.push(i = new ni(this.O(Zt()), this.O(Zt()), this, this.options)) : i = t[n], i._$AI(s), n++;
    n < t.length && (this._$AR(i && i._$AB.nextSibling, n), t.length = n);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, t); e !== this._$AB; ) {
      const n = is(e).nextSibling;
      is(e).remove(), e = n;
    }
  }
  setConnected(e) {
    var t;
    this._$AM === void 0 && (this._$Cv = e, (t = this._$AP) == null || t.call(this, e));
  }
}
class Ui {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, i, n, s) {
    this.type = 1, this._$AH = f, this._$AN = void 0, this.element = e, this.name = t, this._$AM = n, this.options = s, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = f;
  }
  _$AI(e, t = this, i, n) {
    const s = this.strings;
    let a = !1;
    if (s === void 0) e = Dt(this, e, t, 0), a = !Qt(e) || e !== this._$AH && e !== Nt, a && (this._$AH = e);
    else {
      const r = e;
      let o, l;
      for (e = s[0], o = 0; o < s.length - 1; o++) l = Dt(this, r[i + o], t, o), l === Nt && (l = this._$AH[o]), a || (a = !Qt(l) || l !== this._$AH[o]), l === f ? e = f : e !== f && (e += (l ?? "") + s[o + 1]), this._$AH[o] = l;
    }
    a && !n && this.j(e);
  }
  j(e) {
    e === f ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class wa extends Ui {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === f ? void 0 : e;
  }
}
class xa extends Ui {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== f);
  }
}
class $a extends Ui {
  constructor(e, t, i, n, s) {
    super(e, t, i, n, s), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = Dt(this, e, t, 0) ?? f) === Nt) return;
    const i = this._$AH, n = e === f && i !== f || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, s = e !== f && (i === f || n);
    n && this.element.removeEventListener(this.name, this, i), s && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var t;
    typeof this._$AH == "function" ? this._$AH.call(((t = this.options) == null ? void 0 : t.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class ka {
  constructor(e, t, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    Dt(this, e);
  }
}
const Qi = Yt.litHtmlPolyfillSupport;
Qi == null || Qi(ei, ni), (Yt.litHtmlVersions ?? (Yt.litHtmlVersions = [])).push("3.3.3");
const Sa = (c, e, t) => {
  const i = (t == null ? void 0 : t.renderBefore) ?? e;
  let n = i._$litPart$;
  if (n === void 0) {
    const s = (t == null ? void 0 : t.renderBefore) ?? null;
    i._$litPart$ = n = new ni(e.insertBefore(Zt(), s), s, void 0, t ?? {});
  }
  return n._$AI(c), n;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const yt = globalThis;
class ge extends Pt {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var t;
    const e = super.createRenderRoot();
    return (t = this.renderOptions).renderBefore ?? (t.renderBefore = e.firstChild), e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Sa(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), (e = this._$Do) == null || e.setConnected(!0);
  }
  disconnectedCallback() {
    var e;
    super.disconnectedCallback(), (e = this._$Do) == null || e.setConnected(!1);
  }
  render() {
    return Nt;
  }
}
var Rs;
ge._$litElement$ = !0, ge.finalized = !0, (Rs = yt.litElementHydrateSupport) == null || Rs.call(yt, { LitElement: ge });
const Ji = yt.litElementPolyfillSupport;
Ji == null || Ji({ LitElement: ge });
(yt.litElementVersions ?? (yt.litElementVersions = [])).push("4.2.2");
const Ee = me`
  :host {
    --mm-bg: var(--matte-card-bg, var(--ha-card-background, var(--card-background-color, #161920)));
    --mm-bg-inner: var(--matte-card-inner-bg, var(--secondary-background-color, color-mix(in srgb, var(--primary-text-color, #f3f4f6) 6%, var(--mm-bg))));
    --mm-border: var(--matte-border-color, var(--ha-card-border-color, var(--divider-color, color-mix(in srgb, var(--primary-text-color, #f3f4f6) 10%, transparent))));
    --mm-text: var(--matte-text-primary, var(--primary-text-color, #f3f4f6));
    --mm-muted: var(--matte-text-secondary, var(--secondary-text-color, #8e95a5));
    --mm-subtle: var(--matte-text-subtle, color-mix(in srgb, var(--primary-text-color, #f3f4f6) 50%, transparent));
    --mm-icon-bg: var(--matte-icon-bg, color-mix(in srgb, var(--primary-text-color, #f3f4f6) 8%, transparent));
    --mm-icon-color: var(--matte-icon-color, var(--secondary-text-color, color-mix(in srgb, var(--primary-text-color, #f3f4f6) 65%, transparent)));
    --mm-track: var(--matte-track-bg, color-mix(in srgb, var(--primary-text-color, #f3f4f6) 10%, transparent));
    --mm-ease: cubic-bezier(0.22, 1, 0.36, 1);
    --mm-dur-fast: 0.18s;
    --mm-dur: 0.35s;
    --mm-dur-glow: 0.45s;
    --mm-radius-card: 18px;
    --mm-radius-tile: 12px;
    --mm-radius-btn: 10px;
    --mm-radius-pill: 999px;
    --mm-title-size: 15px;
    --mm-sub-size: 13px;
    --mm-display-tracking: -0.025em;
    --mm-focus-ring: 0 0 0 2px color-mix(in srgb, var(--mm-text) 38%, transparent);
    --mm-error: #f87171;
    display: block;
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    font-family: var(--ha-font-family-body, system-ui, -apple-system, sans-serif);
    -webkit-tap-highlight-color: transparent;
  }
  ha-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    line-height: 0;
    flex-shrink: 0;
  }
  button,
  [role="button"],
  [role="tab"],
  input[type="range"] {
    -webkit-tap-highlight-color: transparent;
  }
  button:focus-visible,
  [role="button"]:focus-visible,
  [role="tab"]:focus-visible,
  input[type="range"]:focus-visible {
    outline: none;
    box-shadow: var(--mm-focus-ring);
  }
  input[type="range"] {
    touch-action: pan-y;
  }
  .card,
  .tile {
    position: relative;
  }
  .card.unavailable,
  .tile.unavailable,
  .bar.unavailable,
  .pill.unavailable,
  .cell.unavailable,
  .sw-tile.unavailable {
    opacity: 0.48;
    filter: grayscale(0.5);
  }
  .card.unavailable .slider-wrap,
  .card.unavailable .modes,
  .card.unavailable .modes-row,
  .card.unavailable .controls,
  .card.unavailable .actions,
  .card.unavailable .color-row,
  .card.unavailable .pills,
  .card.unavailable .pills-row,
  .card.unavailable .fan-row,
  .card.unavailable .sources-row,
  .card.unavailable .keypad,
  .card.unavailable .power-btn {
    pointer-events: none;
  }
  .is-pending {
    animation: mm-pulse 1s var(--mm-ease) infinite;
  }
  .is-error {
    animation: mm-shake 0.36s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
    border-color: color-mix(in srgb, var(--mm-error) 65%, transparent) !important;
    box-shadow: 0 0 16px color-mix(in srgb, var(--mm-error) 22%, transparent) !important;
  }
  @keyframes mm-pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.62; }
  }
  @keyframes mm-shake {
    0%, 100% { transform: translateX(0); }
    20% { transform: translateX(-4px); }
    40% { transform: translateX(4px); }
    60% { transform: translateX(-3px); }
    80% { transform: translateX(2px); }
  }
  .mm-missing {
    height: 100%;
    min-height: 56px;
    box-sizing: border-box;
    background: var(--mm-bg);
    border: 1px dashed color-mix(in srgb, var(--mm-border) 100%, var(--mm-subtle));
    border-radius: 18px;
    padding: 12px 16px;
    display: flex;
    align-items: center;
    gap: 12px;
    color: var(--mm-muted);
  }
  .mm-missing-icon {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    flex-shrink: 0;
    background: var(--mm-icon-bg);
    color: var(--mm-subtle);
    display: flex;
    align-items: center;
    justify-content: center;
    --mdc-icon-size: 18px;
  }
  .mm-missing-text {
    min-width: 0;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .mm-missing-title {
    font-size: 13px;
    font-weight: 600;
    color: var(--mm-text);
    line-height: 1.25;
  }
  .mm-missing-id {
    font-size: 12px;
    color: var(--mm-subtle);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  .mm-confirm {
    position: absolute;
    inset: 0;
    z-index: 20;
    border-radius: inherit;
    background: color-mix(in srgb, var(--mm-bg) 94%, transparent);
    backdrop-filter: blur(8px);
    padding: 12px 14px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    text-align: center;
    box-sizing: border-box;
    animation: mm-fade-in 0.16s var(--mm-ease);
  }
  .mm-confirm-text {
    font-size: 13px;
    font-weight: 600;
    color: var(--mm-text);
    line-height: 1.3;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .mm-confirm-actions {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .mm-confirm-btn {
    appearance: none;
    font-family: inherit;
    min-height: 36px;
    padding: 0 14px;
    border-radius: 999px;
    border: 1px solid var(--mm-border);
    background: var(--mm-bg-inner);
    color: var(--mm-text);
    font-size: 12.5px;
    font-weight: 600;
    cursor: pointer;
    transition: background var(--mm-dur-fast) var(--mm-ease), border-color var(--mm-dur-fast) var(--mm-ease), transform var(--mm-dur-fast) var(--mm-ease);
  }
  .mm-confirm-btn:active {
    transform: scale(0.96);
  }
  .mm-confirm-btn.primary {
    background: rgba(248, 113, 113, 0.2);
    border-color: rgba(248, 113, 113, 0.55);
    color: color-mix(in srgb, #f87171 82%, var(--mm-text));
  }
  .mm-inline-msg {
    font-size: 11.5px;
    font-weight: 500;
    color: var(--mm-subtle);
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .mm-inline-msg.error {
    color: var(--mm-error);
  }
  .mm-drag-bubble {
    position: absolute;
    top: -32px;
    left: var(--mm-bubble-left, 50%);
    transform: translateX(var(--mm-bubble-x, -50%));
    z-index: 6;
    padding: 3px 9px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--mm-bg) 88%, var(--mm-bg-inner));
    border: 1px solid var(--mm-bubble-border, var(--mm-border));
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.24), var(--mm-bubble-glow, none);
    font-size: 12px;
    font-weight: 700;
    line-height: 1.25;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
    pointer-events: none;
    transition:
      left var(--mm-dur) var(--mm-ease),
      color var(--mm-dur-glow) ease,
      opacity var(--mm-dur-fast) var(--mm-ease),
      transform var(--mm-dur-fast) var(--mm-ease);
  }
  .mm-drag-bubble.hidden {
    opacity: 0;
    transform: translateX(var(--mm-bubble-x, -50%)) translateY(4px) scale(0.88);
  }
  .slider-wrap.dragging .mm-drag-bubble {
    transition:
      color var(--mm-dur-fast) ease,
      opacity var(--mm-dur-fast) var(--mm-ease);
  }
  .mm-shimmer {
    position: relative;
    overflow: hidden;
    border-radius: 8px;
    background: var(--mm-track);
  }
  .mm-shimmer::after {
    content: '';
    position: absolute;
    inset: 0;
    transform: translateX(-100%);
    background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--mm-text) 10%, transparent), transparent);
    animation: mm-shimmer 1.2s ease-in-out infinite;
  }
  @keyframes mm-shimmer {
    100% { transform: translateX(100%); }
  }
  @keyframes mm-fade-in {
    from { opacity: 0; transform: scale(0.98); }
    to { opacity: 1; transform: scale(1); }
  }
  .tabular {
    font-variant-numeric: tabular-nums;
  }
  @media (prefers-reduced-motion: reduce) {
    :host {
      --mm-dur-fast: 0.01ms;
      --mm-dur: 0.01ms;
      --mm-dur-glow: 0.01ms;
    }
    .is-pending,
    .is-error,
    .mm-shimmer::after,
    .mm-confirm {
      animation: none !important;
    }
  }
`;
function je(c, e) {
  c.dispatchEvent(
    new CustomEvent("hass-more-info", {
      bubbles: !0,
      composed: !0,
      detail: { entityId: e }
    })
  );
}
function Ta(c) {
  const e = c == null ? void 0 : c.trim();
  if (!e) return;
  let t = e;
  t.startsWith("/") || (t = `/${window.location.pathname.split("/").filter(Boolean)[0] || "lovelace"}/${t}`), history.pushState(null, "", t), window.dispatchEvent(new CustomEvent("location-changed", { bubbles: !0, composed: !0 }));
}
const k = {
  amber: { hex: "#F59E0B", bg: "rgba(245, 158, 11, 0.18)", border: "rgba(245, 158, 11, 0.40)" },
  blue: { hex: "#60A5FA", bg: "rgba(96, 165, 250, 0.18)", border: "rgba(96, 165, 250, 0.45)" },
  cyan: { hex: "#38BDF8", bg: "rgba(56, 189, 248, 0.18)", border: "rgba(56, 189, 248, 0.45)" },
  green: { hex: "#34D399", bg: "rgba(52, 211, 153, 0.16)", border: "rgba(52, 211, 153, 0.40)" },
  red: { hex: "#F87171", bg: "rgba(248, 113, 113, 0.18)", border: "rgba(248, 113, 113, 0.45)" }
};
function Ge(c) {
  return Math.min(255, Math.max(0, Math.round(c)));
}
function he(c, e) {
  if (Array.isArray(c) && c.length >= 3) {
    const [t, i, n] = c.map(Number);
    if (![t, i, n].some(Number.isNaN))
      return [Ge(t), Ge(i), Ge(n)];
  }
  if (typeof c == "string") {
    const t = c.trim(), i = /^#([0-9a-f]{3})$/i.exec(t);
    if (i) {
      const [a, r, o] = i[1].split("").map((l) => parseInt(l + l, 16));
      return [a, r, o];
    }
    const n = /^#([0-9a-f]{6})$/i.exec(t);
    if (n) {
      const a = n[1];
      return [
        parseInt(a.slice(0, 2), 16),
        parseInt(a.slice(2, 4), 16),
        parseInt(a.slice(4, 6), 16)
      ];
    }
    const s = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(t);
    if (s)
      return [
        Ge(Number(s[1])),
        Ge(Number(s[2])),
        Ge(Number(s[3]))
      ];
  }
  return e;
}
function Z([c, e, t]) {
  const i = (n) => Ge(n).toString(16).padStart(2, "0");
  return `#${i(c)}${i(e)}${i(t)}`;
}
function _([c, e, t], i) {
  return `rgba(${Ge(c)}, ${Ge(e)}, ${Ge(t)}, ${i})`;
}
function wt(c, e, t) {
  const i = Math.min(1, Math.max(0, t));
  return [
    Ge(c[0] + (e[0] - c[0]) * i),
    Ge(c[1] + (e[1] - c[1]) * i),
    Ge(c[2] + (e[2] - c[2]) * i)
  ];
}
function Qe(c, e = 16) {
  const t = Math.min(100, Math.max(0, c)), n = e / 2 - e * t / 100;
  return n >= 0 ? `calc(${t.toFixed(2)}% + ${n.toFixed(2)}px)` : `calc(${t.toFixed(2)}% - ${Math.abs(n).toFixed(2)}px)`;
}
function ti(c) {
  const e = Math.min(100, Math.max(0, c));
  return `--mm-bubble-left:${e.toFixed(2)}%;--mm-bubble-x:-${e.toFixed(2)}%;`;
}
function ls(c, e) {
  const t = e || Z(c);
  return `border-color:${_(c, 0.42)};background:color-mix(in srgb, ${t} 6%, var(--mm-bg));box-shadow:0 0 18px ${_(c, 0.16)};`;
}
function I(c) {
  return `color-mix(in srgb, ${c} 82%, var(--mm-text))`;
}
function L(c, e = "light") {
  c.dispatchEvent(
    new CustomEvent("haptic", {
      bubbles: !0,
      composed: !0,
      detail: e
    })
  );
}
function ds(c) {
  if (!c) return "";
  const e = Date.parse(c);
  if (Number.isNaN(e)) return "";
  const t = Math.max(0, Math.floor((Date.now() - e) / 1e3));
  if (t < 10) return "Just now";
  if (t < 60) return `${t}s ago`;
  const i = Math.floor(t / 60);
  if (i < 60) return `${i}m ago`;
  const n = Math.floor(i / 60);
  return n < 24 ? `${n}h ago` : `${Math.floor(n / 24)}d ago`;
}
function Xe(c, e, t) {
  return e === "none" ? "" : e === "last-changed" ? ds(c == null ? void 0 : c.last_changed) || t : e === "last-updated" && ds(c == null ? void 0 : c.last_updated) || t;
}
function Ks(c, e) {
  const t = e.split(".")[0], i = c.states[e];
  if (t === "lock") {
    const n = (i == null ? void 0 : i.state) === "locked" ? "unlock" : "lock";
    return c.callService("lock", n, {}, { entity_id: e });
  }
  if (t === "cover")
    return c.callService("cover", "toggle", {}, { entity_id: e });
  if (t === "vacuum") {
    const n = (i == null ? void 0 : i.state) === "cleaning" || (i == null ? void 0 : i.state) === "returning";
    return c.callService(
      "vacuum",
      n ? "return_to_base" : "start",
      {},
      { entity_id: e }
    );
  }
  if (t === "scene" || t === "script")
    return c.callService(t, "turn_on", {}, { entity_id: e });
  if (t === "button" || t === "input_button")
    return c.callService(t, "press", {}, { entity_id: e });
  if (t === "climate" || t === "water_heater") {
    const n = !i || i.state === "off";
    return c.callService(
      t,
      n ? "turn_on" : "turn_off",
      {},
      { entity_id: e }
    );
  }
  return ["light", "switch", "fan", "input_boolean", "media_player"].includes(t) ? c.callService(t, "toggle", {}, { entity_id: e }) : c.callService("homeassistant", "toggle", {}, { entity_id: e });
}
function N(c, e, t, i, n = "light", s) {
  const a = t;
  if (!a || a.action === "none") return;
  const r = a.entity || i, o = () => {
    var l, h;
    switch (a.action) {
      case "more-info":
        r && (L(c, n), je(c, r));
        break;
      case "toggle":
        if (r) {
          L(c, n);
          try {
            const m = Ks(e, r);
            s != null && s.onServiceResult ? s.onServiceResult(m) : m && typeof m.catch == "function" && m.catch(() => L(c, "warning"));
          } catch {
            (l = s == null ? void 0 : s.onError) == null || l.call(s), L(c, "warning");
          }
        }
        break;
      case "navigate":
        a.navigation_path && (L(c, n), Ta(a.navigation_path));
        break;
      case "url":
        a.url_path && (L(c, n), window.open(a.url_path, "_blank", "noopener"));
        break;
      case "call-service":
      case "perform-action": {
        const m = a.perform_action || a.service;
        if (!m || !m.includes(".")) break;
        const [u, p] = m.split(".", 2), g = !!(a.target && Object.keys(a.target).length > 0), y = {
          ...a.service_data || {},
          ...a.data || {}
        }, b = g ? a.target : !y.entity_id && r ? { entity_id: r } : void 0;
        L(c, n);
        try {
          const $ = b !== void 0 ? e.callService(u, p, y, b) : e.callService(u, p, y);
          s != null && s.onServiceResult ? s.onServiceResult($) : $ && typeof $.catch == "function" && $.catch(() => L(c, "warning"));
        } catch {
          (h = s == null ? void 0 : s.onError) == null || h.call(s), L(c, "warning");
        }
        break;
      }
    }
  };
  if (a.confirmation) {
    const l = typeof a.confirmation == "object" && a.confirmation.text ? a.confirmation.text : "Are you sure you want to perform this action?";
    if (s != null && s.onConfirm) {
      s.onConfirm(l, o);
      return;
    }
    if (!window.confirm(l)) return;
  }
  o();
}
function w(c) {
  return !!(c && c.action && c.action !== "none");
}
class Ae {
  constructor(e) {
    this._opts = e, this._holdTimer = null, this._tapTimer = null, this._startX = 0, this._startY = 0, this._held = !1, this._ignoreNextClick = !1, this._tapCount = 0, this.onPointerDown = (t) => {
      if (t.button !== 0 && t.pointerType === "mouse") return;
      this._held = !1, this._startX = t.clientX, this._startY = t.clientY, this._holdTimer !== null && window.clearTimeout(this._holdTimer), !!(this._opts.onHold && (!this._opts.hasHold || this._opts.hasHold())) && (this._holdTimer = window.setTimeout(() => {
        var n, s;
        this._holdTimer = null, this._held = !0, this._ignoreNextClick = !0, this._tapCount = 0, this._tapTimer !== null && (window.clearTimeout(this._tapTimer), this._tapTimer = null), (s = (n = this._opts).onHold) == null || s.call(n);
      }, 500));
    }, this.onPointerMove = (t) => {
      this._holdTimer !== null && Math.hypot(t.clientX - this._startX, t.clientY - this._startY) > 10 && (window.clearTimeout(this._holdTimer), this._holdTimer = null);
    }, this.onPointerCancel = () => {
      this._holdTimer !== null && (window.clearTimeout(this._holdTimer), this._holdTimer = null);
    }, this.onPointerUp = () => {
      this._holdTimer !== null && (window.clearTimeout(this._holdTimer), this._holdTimer = null);
    }, this.onClick = (t) => {
      var s, a, r, o;
      if (this._ignoreNextClick || this._held) {
        this._ignoreNextClick = !1, this._held = !1, t.stopPropagation();
        return;
      }
      const i = this._opts.hasTap ? this._opts.hasTap() : !0, n = !!(this._opts.onDoubleTap && ((a = (s = this._opts).hasDoubleTap) != null && a.call(s)));
      if (!(!i && !n)) {
        if (!n) {
          this._opts.onTap();
          return;
        }
        this._tapCount += 1, this._tapCount === 1 ? this._tapTimer = window.setTimeout(() => {
          this._tapTimer = null, this._tapCount = 0, i && this._opts.onTap();
        }, 240) : this._tapCount >= 2 && (this._tapTimer !== null && (window.clearTimeout(this._tapTimer), this._tapTimer = null), this._tapCount = 0, (o = (r = this._opts).onDoubleTap) == null || o.call(r));
      }
    }, this.onContextMenu = (t) => {
      var n, s;
      this._opts.onHold && (!this._opts.hasHold || this._opts.hasHold()) && (t.preventDefault(), this._holdTimer !== null && (window.clearTimeout(this._holdTimer), this._holdTimer = null), (s = (n = this._opts).onHold) == null || s.call(n));
    }, this.onKeyDown = (t) => {
      (!this._opts.hasTap || this._opts.hasTap()) && (t.key === "Enter" || t.key === " ") && (t.preventDefault(), this._opts.onTap());
    };
  }
  clear() {
    this._holdTimer !== null && (window.clearTimeout(this._holdTimer), this._holdTimer = null), this._tapTimer !== null && (window.clearTimeout(this._tapTimer), this._tapTimer = null);
  }
}
function Ye(c, e = "Entity not found") {
  const t = c || "No entity configured";
  return d`
    <div class="mm-missing" role="status" aria-live="polite" title=${t}>
      <div class="mm-missing-icon">
        <ha-icon icon="mdi:help-circle-outline"></ha-icon>
      </div>
      <div class="mm-missing-text">
        <div class="mm-missing-title">${e}</div>
        <div class="mm-missing-id">${t}</div>
      </div>
    </div>
  `;
}
class Pe {
  constructor(e) {
    this._host = e, this.pending = !1, this.error = !1, this.confirmPrompt = null, this._pendingCount = 0, this._errorTimer = null, this._pendingTimer = null, this.requestConfirm = (t, i) => {
      L(this._host, "warning"), this.confirmPrompt = { text: t, onConfirm: i }, this._host.requestUpdate();
    }, this.cancelConfirm = (t) => {
      t == null || t.stopPropagation(), this.confirmPrompt = null, this._host.requestUpdate();
    }, this.acceptConfirm = (t) => {
      t == null || t.stopPropagation();
      const i = this.confirmPrompt;
      this.confirmPrompt = null, this._host.requestUpdate(), i == null || i.onConfirm();
    };
  }
  clear() {
    this._errorTimer !== null && (window.clearTimeout(this._errorTimer), this._errorTimer = null), this._pendingTimer !== null && (window.clearTimeout(this._pendingTimer), this._pendingTimer = null);
  }
  get isInFlight() {
    return this._pendingCount > 0;
  }
  get stateClass() {
    return `${this.pending ? "is-pending" : ""} ${this.error ? "is-error" : ""}`.trim();
  }
  get actionCallbacks() {
    return {
      onConfirm: this.requestConfirm,
      onServiceResult: (e) => this.track(e),
      onError: () => this.triggerError()
    };
  }
  track(e) {
    !e || typeof e.then != "function" || (this._pendingCount += 1, this._pendingTimer === null && (this._pendingTimer = window.setTimeout(() => {
      this._pendingTimer = null, this._pendingCount > 0 && (this.pending = !0, this._host.requestUpdate());
    }, 80)), e.then(
      () => this._finishPending(),
      () => {
        this._finishPending(), this.triggerError();
      }
    ));
  }
  _finishPending() {
    this._pendingCount = Math.max(0, this._pendingCount - 1), this._pendingCount === 0 && (this._pendingTimer !== null && (window.clearTimeout(this._pendingTimer), this._pendingTimer = null), this.pending && (this.pending = !1, this._host.requestUpdate()));
  }
  run(e) {
    try {
      const t = e();
      this.track(t);
    } catch {
      this.triggerError();
    }
  }
  callService(e, t, i, n, s, a) {
    s && L(this._host, s), this.run(
      () => a !== void 0 ? e.callService(t, i, n ?? {}, a) : e.callService(t, i, n)
    );
  }
  triggerError() {
    L(this._host, "warning"), this.error = !0, this._host.requestUpdate(), this._errorTimer !== null && window.clearTimeout(this._errorTimer), this._errorTimer = window.setTimeout(() => {
      this._errorTimer = null, this.error = !1, this._host.requestUpdate();
    }, 650);
  }
  renderConfirm() {
    return this.confirmPrompt ? d`
      <div
        class="mm-confirm"
        role="alertdialog"
        aria-modal="true"
        aria-label=${this.confirmPrompt.text}
        @pointerdown=${(e) => e.stopPropagation()}
        @click=${(e) => e.stopPropagation()}
      >
        <div class="mm-confirm-text">${this.confirmPrompt.text}</div>
        <div class="mm-confirm-actions">
          <button type="button" class="mm-confirm-btn" @click=${this.cancelConfirm}>
            Cancel
          </button>
          <button type="button" class="mm-confirm-btn primary" @click=${this.acceptConfirm}>
            Confirm
          </button>
        </div>
      </div>
    ` : "";
  }
}
class Ht {
  constructor(e) {
    this._host = e, this.value = null, this._entityRef = null, this._timer = null;
  }
  set(e, t, i = 1500) {
    this.value = e, this._entityRef = t, this._timer !== null && window.clearTimeout(this._timer), this._timer = window.setTimeout(() => {
      this._timer = null, this.rollback();
    }, i), this._host.requestUpdate();
  }
  reconcile(e, t = !1) {
    this.value !== null && e !== this._entityRef && (this._timer !== null && (window.clearTimeout(this._timer), this._timer = null), this.value = null, this._entityRef = null, t && this._host.requestUpdate());
  }
  rollback() {
    this._timer !== null && (window.clearTimeout(this._timer), this._timer = null), this.value !== null && (this.value = null, this._entityRef = null, this._host.requestUpdate());
  }
  clear() {
    this._timer !== null && (window.clearTimeout(this._timer), this._timer = null);
  }
  run(e, t, i, n) {
    this.set(e, t);
    try {
      const s = n();
      s && typeof s.catch == "function" && s.catch(() => {
        this.rollback();
      }), i.track(s);
    } catch {
      this.rollback(), i.triggerError();
    }
  }
  callService(e, t, i, n, s, a, r, o, l) {
    o && L(this._host, o), this.run(
      e,
      t,
      i,
      () => l !== void 0 ? n.callService(s, a, r ?? {}, l) : n.callService(s, a, r)
    );
  }
}
class Je {
  constructor(e, t = 3e4) {
    this._host = e, this._intervalMs = t, this._timer = null;
  }
  sync(e) {
    (e === !0 || e === "last-changed" || e === "last-updated") && this._host.isConnected ? this._timer === null && (this._timer = window.setInterval(
      () => this._host.requestUpdate(),
      this._intervalMs
    )) : this.clear();
  }
  clear() {
    this._timer !== null && (window.clearInterval(this._timer), this._timer = null);
  }
}
const Ki = /* @__PURE__ */ new Set([
  "moisture",
  "smoke",
  "gas",
  "safety",
  "problem",
  "tamper"
]), Kn = /* @__PURE__ */ new Set([
  "door",
  "window",
  "garage_door",
  "opening"
]), jn = /* @__PURE__ */ new Set([
  "motion",
  "occupancy",
  "presence"
]);
function ct(c) {
  return !c || c.state === "unavailable" || c.state === "unknown";
}
function ln(c) {
  return !ct(c) && c.state !== "" && !Number.isNaN(Number(c.state));
}
function js(c) {
  return c.replace(/_/g, " ").replace(/^\w/, (e) => e.toUpperCase());
}
function we(c, e) {
  customElements.get(c) || customElements.define(c, e);
}
function qs(c, e, t, i) {
  return c.callWS({
    type: "history/history_during_period",
    start_time: t.toISOString(),
    end_time: i.toISOString(),
    entity_ids: e,
    minimal_response: !0,
    no_attributes: !0,
    significant_changes_only: !1
  });
}
function Ca(c, e = 24) {
  return c.length <= e ? c : e <= 1 ? [c[c.length - 1]] : Array.from(
    { length: e },
    (t, i) => c[Math.round(i / (e - 1) * (c.length - 1))]
  );
}
class Vs {
  constructor(e) {
    this._host = e, this.points = [], this.loading = !1, this._lastFetch = 0, this._fetchSeq = 0;
  }
  reset() {
    this._lastFetch = 0, this._lastEntityId = void 0, this._fetchSeq += 1, this.points = [], this.loading = !1;
  }
  async maybeFetch(e, t, i, n) {
    if (!t) return;
    this._lastEntityId !== t && (this._lastEntityId = t, this._lastFetch = 0, this.points = []);
    const s = e.states[t];
    if (ct(s) || n != null && n.requireNumeric && !ln(s)) return;
    const a = (n == null ? void 0 : n.ttlMs) ?? 3e5;
    if (Date.now() - this._lastFetch <= a) return;
    const r = ++this._fetchSeq;
    this._lastFetch = Date.now(), this.points.length === 0 && !this.loading && (this.loading = !0, this._host.requestUpdate());
    const l = (n == null ? void 0 : n.minHours) ?? 1, h = (n == null ? void 0 : n.maxHours) ?? 72, m = Math.min(h, Math.max(l, Number(i) || 12)), u = /* @__PURE__ */ new Date(), p = new Date(u.getTime() - m * 3600 * 1e3), g = (n == null ? void 0 : n.maxPoints) ?? 24;
    try {
      const y = await qs(e, [t], p, u);
      if (r !== this._fetchSeq || this._lastEntityId !== t) return;
      const b = y == null ? void 0 : y[t];
      if (!b) {
        this.points = [];
        return;
      }
      const $ = b.map((v) => Number(v.s ?? v.state)).filter((v) => !Number.isNaN(v));
      this.points = Ca($, g);
    } catch {
    } finally {
      r === this._fetchSeq && (this.loading = !1, this._host.requestUpdate());
    }
  }
}
const ri = [52, 211, 153], At = [245, 158, 11], Bt = [248, 113, 113], hs = [96, 165, 250], dn = [56, 189, 248];
function vi(c, e = dn) {
  if (typeof c == "string") {
    const t = c.trim().toLowerCase();
    if (k[t])
      return he(k[t].hex, e);
  }
  return he(c, e);
}
function Ce(c, e) {
  return {
    rgb: c,
    hex: Z(c),
    bg: _(c, 0.18),
    border: _(c, 0.45),
    level: e
  };
}
function si(c, e, t = !0) {
  var a;
  if (!c || c.state === "unavailable" || c.state === "unknown") return null;
  const i = Number(c.state);
  if (Number.isNaN(i)) return null;
  if (Array.isArray(e) && e.length > 0) {
    const r = [...e].filter((o) => typeof o.value == "number" && !Number.isNaN(o.value)).sort((o, l) => o.value - l.value);
    if (r.length > 0) {
      let o = r[0];
      for (const u of r)
        i >= u.value && (o = u);
      const l = vi(o.color, dn), h = Z(l).toLowerCase();
      return Ce(l, h === "#f87171" || h === "#ef4444" ? "critical" : h === "#f59e0b" || h === "#fbbf24" ? "warning" : "normal");
    }
  }
  if (!t) return null;
  const n = String(((a = c.attributes) == null ? void 0 : a.device_class) || "").toLowerCase(), s = c.entity_id.toLowerCase();
  return n === "battery" || s.includes("battery") || s.includes("charge_level") ? i <= 20 ? Ce(Bt, "critical") : i <= 40 ? Ce(At, "warning") : Ce(ri, "normal") : n === "carbon_dioxide" || s.includes("co2") ? i >= 1200 ? Ce(Bt, "critical") : i >= 800 ? Ce(At, "warning") : Ce(ri, "normal") : n === "pm25" || s.includes("pm25") || s.includes("pm2_5") ? i >= 35 ? Ce(Bt, "critical") : i >= 12 ? Ce(At, "warning") : Ce(ri, "normal") : n === "volatile_organic_compounds" || n === "volatile_organic_compounds_parts" || s.includes("tvoc") ? i >= 500 ? Ce(Bt, "critical") : i >= 250 ? Ce(At, "warning") : Ce(ri, "normal") : n === "temperature" ? i <= 18 ? Ce(hs, "cool") : i <= 22 ? Ce(dn, "normal") : i <= 26 ? Ce(At, "warm") : Ce(Bt, "critical") : n === "humidity" ? i < 30 || i > 65 ? Ce(At, "warning") : Ce(hs, "normal") : null;
}
function Gs(c, e, t, i = 4) {
  if (c.length < 2) return "";
  const n = Math.min(...c), a = Math.max(...c) - n || 1, r = Math.max(1, t - i * 2), o = c.map((m, u) => ({
    x: u / (c.length - 1) * e,
    y: t - i - (m - n) / a * r
  }));
  let l = `M ${o[0].x.toFixed(1)} ${o[0].y.toFixed(1)}`;
  for (let m = 0; m < o.length - 1; m++) {
    const u = (o[m].x + o[m + 1].x) / 2, p = (o[m].y + o[m + 1].y) / 2;
    l += ` Q ${o[m].x.toFixed(1)} ${o[m].y.toFixed(1)}, ${u.toFixed(1)} ${p.toFixed(1)}`;
  }
  const h = o[o.length - 1];
  return `${l} T ${h.x.toFixed(1)} ${h.y.toFixed(1)}`;
}
const it = [
  { value: "amber", label: "Amber" },
  { value: "blue", label: "Blue" },
  { value: "cyan", label: "Cyan" },
  { value: "green", label: "Green" },
  { value: "red", label: "Red" }
], et = [
  { value: "state", label: "State" },
  { value: "last-changed", label: "Last Changed" },
  { value: "last-updated", label: "Last Updated" },
  { value: "none", label: "None" }
];
function D(...c) {
  return { type: "grid", name: "", flatten: !0, schema: c };
}
function Y(c, e, t) {
  return { type: "expandable", name: "", title: c, icon: e, flatten: !0, schema: t };
}
function He(c = []) {
  return Y("Interactions", "mdi:gesture-tap", [
    ...c,
    { name: "tap_action", selector: { ui_action: {} } },
    { name: "hold_action", selector: { ui_action: {} } },
    { name: "double_tap_action", selector: { ui_action: {} } }
  ]);
}
const Aa = {
  entity: "Entity",
  name: "Name",
  icon: "Icon",
  accent: "Accent Color",
  auto_color: "Auto Color by Thresholds",
  secondary_info: "Secondary Info",
  read_only: "Read-Only Mode",
  show_sparkline: "Show Sparkline",
  sparkline_hours: "Sparkline Hours",
  tap_action: "Tap Action",
  hold_action: "Hold Action",
  double_tap_action: "Double Tap Action"
}, Ea = {
  auto_color: "Automatically tints numeric sensors by device class (battery, CO₂, temp, humidity).",
  read_only: "Display-only mode: disables slider and buttons so they only indicate state.",
  secondary_info: "Choose what appears in the subtitle line.",
  tap_action: "Overrides the default tap behavior.",
  hold_action: "Triggered on long-press (500ms) or right-click.",
  double_tap_action: "Triggered on a quick double-tap."
};
function Me(c) {
  return (e) => (c == null ? void 0 : c[e.name]) ?? Aa[e.name] ?? e.name;
}
function Ne(c) {
  return (e) => (c == null ? void 0 : c[e.name]) ?? Ea[e.name];
}
function Xs(c, e) {
  c.dispatchEvent(
    new CustomEvent("config-changed", {
      detail: { config: e },
      bubbles: !0,
      composed: !0
    })
  );
}
function Ys(c) {
  if (typeof c == "string") {
    const e = c.trim();
    return e ? { entity: e } : null;
  }
  if (c && typeof c == "object" && typeof c.entity == "string") {
    const e = c.entity.trim();
    if (!e) return null;
    const t = typeof c.icon == "string" ? c.icon.trim() : "", i = { entity: e };
    return t && (i.icon = t), c.show_when_inactive === !0 && (i.show_when_inactive = !0), i;
  }
  return null;
}
function Pa(c) {
  var i;
  const e = c.entity.trim(), t = (i = c.icon) == null ? void 0 : i.trim();
  return t || c.show_when_inactive === !0 ? {
    entity: e,
    ...t ? { icon: t } : {},
    ...c.show_when_inactive === !0 ? { show_when_inactive: !0 } : {}
  } : e;
}
const Ma = /* @__PURE__ */ new Set([
  "light",
  "climate",
  "fan",
  "media_player",
  "lock",
  "cover",
  "water_heater",
  "vacuum",
  "alarm_control_panel"
]);
function Na(c, e) {
  var i;
  const t = c.split(".")[0];
  if (Ma.has(t)) return !0;
  if (t === "binary_sensor") {
    const n = String(((i = e.attributes) == null ? void 0 : i.device_class) || "").toLowerCase();
    return Ki.has(n) || Kn.has(n) || jn.has(n) || n === "running";
  }
  return !1;
}
function ms(c, e) {
  var i;
  const t = c.split(".")[0];
  if (t === "lock" || t === "alarm_control_panel") return 0;
  if (t === "binary_sensor") {
    const n = String(((i = e.attributes) == null ? void 0 : i.device_class) || "").toLowerCase();
    return Ki.has(n) ? 0 : 4;
  }
  return t === "climate" || t === "water_heater" ? 1 : t === "light" ? 2 : 3;
}
const Da = /* @__PURE__ */ new Set([
  "on",
  "open",
  "unlocked",
  "active",
  "heating",
  "cooling",
  "heat",
  "cool"
]);
function Ha(c, e) {
  switch (c.split(".")[0]) {
    case "light":
      return "mdi:lightbulb";
    case "climate":
      return "mdi:thermostat";
    case "lock":
      return e === "locked" ? "mdi:lock" : "mdi:lock-open-variant";
    case "binary_sensor":
      return "mdi:motion-sensor";
    case "switch":
      return "mdi:toggle-switch";
    case "fan":
      return "mdi:fan";
    case "cover":
      return "mdi:window-shutter";
    case "media_player":
      return "mdi:speaker";
    case "water_heater":
      return "mdi:water-boiler";
    case "alarm_control_panel":
      return "mdi:shield-home";
    default:
      return "mdi:circle-small";
  }
}
const wi = class wi extends ge {
  constructor() {
    super(...arguments), this._ticker = new Je(this), this._sparkline = new Vs(this), this._feedback = new Pe(this), this._gesture = new Ae({
      onTap: () => this._executeCardTap(),
      onHold: () => {
        !this.hass || !this._config || !w(this._config.hold_action) || N(
          this,
          this.hass,
          this._config.hold_action,
          this._config.status_entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || !w(this._config.double_tap_action) || N(
          this,
          this.hass,
          this._config.double_tap_action,
          this._config.status_entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => this._hasCardTap(),
      hasHold: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    });
  }
  _hasCardTap() {
    var e, t, i;
    return w((e = this._config) == null ? void 0 : e.tap_action) || !!((i = (t = this._config) == null ? void 0 : t.navigation_path) != null && i.trim());
  }
  _hasCardAction() {
    var e, t;
    return this._hasCardTap() || w((e = this._config) == null ? void 0 : e.hold_action) || w((t = this._config) == null ? void 0 : t.double_tap_action);
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), this._ticker.sync((e = this._config) == null ? void 0 : e.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._ticker.clear();
  }
  _resolveAreaData(e) {
    var p, g, y, b, $, v, x, A, E, F;
    const t = e ?? this._config, i = ((p = t == null ? void 0 : t.area_id) == null ? void 0 : p.trim()) || "", n = i && this.hass ? (g = this.hass.areas) == null ? void 0 : g[i] : void 0, s = ((y = t == null ? void 0 : t.name) == null ? void 0 : y.trim()) || (n == null ? void 0 : n.name) || i || "", a = ((b = t == null ? void 0 : t.icon) == null ? void 0 : b.trim()) || (($ = n == null ? void 0 : n.icon) == null ? void 0 : $.trim()) || "mdi:home", r = ((v = t == null ? void 0 : t.status_entity) == null ? void 0 : v.trim()) || void 0, o = ((t == null ? void 0 : t.badges) ?? []).map(Ys).filter((B) => !!B);
    let l = ((x = t == null ? void 0 : t.temperature_entity) == null ? void 0 : x.trim()) || void 0, h = ((A = t == null ? void 0 : t.humidity_entity) == null ? void 0 : A.trim()) || void 0, m = o, u = !1;
    if (i && this.hass) {
      const B = new Set(
        ((t == null ? void 0 : t.exclude_entities) ?? []).map((C) => typeof C == "string" ? C.trim() : "").filter(Boolean)
      ), R = [];
      for (const C of Object.values(this.hass.entities ?? {})) {
        if (!(C != null && C.entity_id) || B.has(C.entity_id) || C.hidden || C.disabled || C.entity_category === "diagnostic" || C.entity_category === "config" || (C.area_id || (C.device_id ? (F = (E = this.hass.devices) == null ? void 0 : E[C.device_id]) == null ? void 0 : F.area_id : null)) !== i) continue;
        const U = this.hass.states[C.entity_id];
        U && R.push({ id: C.entity_id, state: U });
      }
      const q = (C) => {
        const H = R.filter(
          (U) => {
            var Q;
            return U.id.startsWith("sensor.") && String(((Q = U.state.attributes) == null ? void 0 : Q.device_class) || "").toLowerCase() === C;
          }
        );
        if (H.length !== 0)
          return H.sort((U, Q) => {
            const P = ln(U.state) ? 0 : 1, z = ln(Q.state) ? 0 : 1;
            return P - z || U.id.localeCompare(Q.id);
          }), H[0].id;
      };
      l || (l = q("temperature")), h || (h = q("humidity")), o.length === 0 && (u = !0, m = R.filter((C) => C.id !== r && Na(C.id, C.state)).sort(
        (C, H) => ms(C.id, C.state) - ms(H.id, H.state) || C.id.localeCompare(H.id)
      ).map((C) => ({ entity: C.id })));
    }
    return {
      areaId: i,
      name: s,
      icon: a,
      temperatureEntity: l,
      humidityEntity: h,
      statusEntity: r,
      badges: m,
      autoBadges: u
    };
  }
  _resolveSparkEntityId(e, t) {
    var s, a;
    const i = e ?? this._config;
    if (!i) return;
    const n = (s = i.sparkline_entity) == null ? void 0 : s.trim();
    if (n) return n;
    if (t) return t.temperatureEntity || t.humidityEntity;
    if (i.temperature_entity || i.humidity_entity)
      return i.temperature_entity || i.humidity_entity;
    if (this.hass && ((a = i.area_id) != null && a.trim())) {
      const r = this._resolveAreaData(i);
      return r.temperatureEntity || r.humidityEntity;
    }
  }
  setConfig(e) {
    var h, m, u, p, g, y, b;
    if (!((h = e.name) != null && h.trim()) && !((m = e.area_id) != null && m.trim()))
      throw new Error("You need to define a room name or area_id");
    const t = this._resolveSparkEntityId(this._config), i = ((p = (u = this._config) == null ? void 0 : u.area_id) == null ? void 0 : p.trim()) || "", n = ((g = this._config) == null ? void 0 : g.sparkline_hours) ?? 12, s = !!((y = this._config) != null && y.show_sparkline);
    this._config = {
      layout: "vertical",
      show_sparkline: !1,
      sparkline_hours: 12,
      ...e
    };
    const a = this._resolveSparkEntityId(this._config), r = ((b = this._config.area_id) == null ? void 0 : b.trim()) || "", o = this._config.sparkline_hours ?? 12, l = !!this._config.show_sparkline;
    (t !== a || i !== r || n !== o || !s && l) && this._sparkline.reset(), this._ticker.sync(this._config.secondary_info);
  }
  updated() {
    var t;
    if (!this.hass || !((t = this._config) != null && t.show_sparkline)) return;
    const e = this._resolveSparkEntityId();
    e && this._sparkline.maybeFetch(
      this.hass,
      e,
      this._config.sparkline_hours ?? 12,
      { requireNumeric: !0, minHours: 1, maxHours: 72 }
    );
  }
  _resolveSparkColor(e, t) {
    var n, s;
    const i = (n = this._config.sparkline_color) == null ? void 0 : n.trim();
    if (i) {
      const a = i.toLowerCase();
      return a in k ? k[a].hex : Z(he(i, [245, 158, 11]));
    }
    if (e) {
      const a = si(e, void 0, !0);
      if (a) return a.hex;
      const r = String(((s = e.attributes) == null ? void 0 : s.device_class) || "").toLowerCase();
      if (r === "temperature") return k.amber.hex;
      if (r === "humidity") return k.blue.hex;
    }
    return t || k.cyan.hex;
  }
  _renderSparkBg(e, t) {
    const i = `${e} L 200 40 L 0 40 Z`;
    return d`
      <div class="spark-bg" aria-hidden="true">
        <svg viewBox="0 0 200 40" preserveAspectRatio="none">
          ${Jt`
            <defs>
              <linearGradient id="mm-room-spark-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="${t}" stop-opacity="0.24"></stop>
                <stop offset="100%" stop-color="${t}" stop-opacity="0.02"></stop>
              </linearGradient>
            </defs>
            <path d=${i} fill="url(#mm-room-spark-grad)"></path>
            <path
              d=${e}
              fill="none"
              stroke=${t}
              stroke-width="1.75"
              stroke-opacity="0.52"
              stroke-linecap="round"
              stroke-linejoin="round"
              vector-effect="non-scaling-stroke"
            ></path>
          `}
        </svg>
      </div>
    `;
  }
  getCardSize() {
    var e;
    return ((e = this._config) == null ? void 0 : e.layout) === "horizontal" ? 2 : 3;
  }
  getGridOptions() {
    var e;
    return ((e = this._config) == null ? void 0 : e.layout) === "horizontal" ? { columns: 12, rows: "auto", min_columns: 6 } : { columns: 6, rows: 3, min_columns: 6, min_rows: 2 };
  }
  static getStubConfig() {
    return {
      type: "custom:matte-room-card",
      name: "Living Room",
      icon: "mdi:sofa",
      layout: "vertical",
      navigation_path: "living-room"
    };
  }
  static getConfigElement() {
    return document.createElement("matte-room-card-editor");
  }
  _executeCardTap() {
    var t;
    if (!this.hass || !this._config) return;
    if (w(this._config.tap_action)) {
      N(
        this,
        this.hass,
        this._config.tap_action,
        this._config.status_entity,
        "light",
        this._feedback.actionCallbacks
      );
      return;
    }
    const e = (t = this._config.navigation_path) == null ? void 0 : t.trim();
    e && N(
      this,
      this.hass,
      { action: "navigate", navigation_path: e },
      this._config.status_entity,
      "light",
      this._feedback.actionCallbacks
    );
  }
  _onIconClick(e) {
    !this.hass || !this._config || !w(this._config.icon_tap_action) || (e.stopPropagation(), N(
      this,
      this.hass,
      this._config.icon_tap_action,
      this._config.status_entity,
      "light",
      this._feedback.actionCallbacks
    ));
  }
  _renderBadges(e) {
    const t = e.badges;
    if (t.length === 0) return "";
    const i = t.map((a) => {
      const r = this.hass.states[a.entity], o = (r == null ? void 0 : r.state) ?? "unavailable", l = this._describeEntityStatus(a.entity), h = !r || !l || l.unavailable, m = !h && l.active;
      return { badge: a, ent: r, s: o, visual: l, isUnavailable: h, isActive: m };
    }), s = (this._config.active_only_badges !== void 0 ? this._config.active_only_badges === !0 : e.autoBadges) ? i.filter((a) => a.isActive || a.badge.show_when_inactive === !0) : i;
    return s.length === 0 ? "" : d`
      <div class="badges-row">
        ${s.map(({ badge: a, ent: r, s: o, visual: l, isUnavailable: h, isActive: m }) => {
      const u = a.icon || (r == null ? void 0 : r.attributes.icon) || Ha(a.entity, o), p = m && (l != null && l.color) ? `background:${l.bg};color:${l.color};border-color:${l.border};box-shadow:0 0 10px ${l.bg};` : "", g = r != null && r.attributes.friendly_name ? `${r.attributes.friendly_name}: ${o}` : a.entity;
      return d`
            <span
              class="mini-badge ${h ? "unavailable" : ""}"
              style=${p}
              title=${g}
              aria-label=${g}
            >
              <ha-icon .icon=${u}></ha-icon>
            </span>
          `;
    })}
      </div>
    `;
  }
  _getStatusDeviceName(e, t) {
    var a, r;
    const i = (a = this.hass.entities) == null ? void 0 : a[e], n = i != null && i.device_id ? (r = this.hass.devices) == null ? void 0 : r[i.device_id] : void 0;
    return ((n == null ? void 0 : n.name_by_user) || (n == null ? void 0 : n.name) || (i == null ? void 0 : i.name) || t.attributes.friendly_name || "").trim();
  }
  _describeEntityStatus(e) {
    var h, m;
    const t = this.hass.states[e];
    if (!t) return null;
    const i = e.split(".")[0], n = t.state, s = this._getStatusDeviceName(e, t), a = (u) => s ? `${s}: ${u}` : u, r = (u, p = !1) => ({
      entityId: e,
      label: u,
      color: "",
      bg: "",
      border: "",
      active: !1,
      critical: !1,
      unavailable: p
    }), o = (u, p, g = !1) => ({
      entityId: e,
      label: u,
      color: p.hex,
      bg: p.bg,
      border: p.border,
      active: !0,
      critical: g,
      unavailable: !1
    });
    if (n === "unavailable" || n === "unknown")
      return r(a("Unavailable"), !0);
    const l = js(n);
    if (i === "climate") {
      if (n === "off") return r(a("Off"));
      if (n === "fan_only") return o(a("Fan"), k.cyan);
      if (n === "dry") return o(a("Drying"), k.cyan);
      const u = String(((h = t.attributes) == null ? void 0 : h.hvac_action) ?? "").toLowerCase();
      if (u === "heating") return o(a("Heating"), k.amber);
      if (u === "preheating") return o(a("Preheating"), k.amber);
      if (u === "cooling") return o(a("Cooling"), k.blue);
      if (u === "drying") return o(a("Drying"), k.cyan);
      if (u === "fan") return o(a("Fan"), k.cyan);
      if (u === "defrosting") return o(a("Defrosting"), k.cyan);
      if (u === "idle") return r(a("Idle"));
      if (u === "off") return r(a("Off"));
      const p = String(((m = t.attributes) == null ? void 0 : m.hvac_mode) ?? "").toLowerCase();
      return p === "heat" ? o(a("Heating"), k.amber) : p === "cool" ? o(a("Cooling"), k.blue) : p === "dry" ? o(a("Drying"), k.cyan) : p === "fan_only" ? o(a("Fan"), k.cyan) : p === "auto" || p === "heat_cool" ? o(a("Auto"), k.cyan) : n === "heat" ? o(a("Heating"), k.amber) : n === "cool" ? o(a("Cooling"), k.blue) : o(a(n === "heat_cool" || n === "auto" ? "Auto" : l), k.cyan);
    }
    if (i === "lock")
      return n === "locked" ? r(a("Locked")) : o(a(n === "unlocked" ? "Unlocked" : l), k.red, !0);
    if (i === "alarm_control_panel")
      return n === "disarmed" ? r(a("Disarmed")) : n === "triggered" ? o(a("Triggered"), k.red, !0) : o(a(l), k.amber);
    if (i === "light")
      return n === "on" ? o(s ? `${s}: On` : "Lights On", k.amber) : r(s ? `${s}: Off` : "Lights Off");
    if (i === "binary_sensor") {
      if (n !== "on") return r(a("Idle"));
      const u = String(t.attributes.device_class || "").toLowerCase();
      if (Ki.has(u)) {
        const p = u.replace(/_/g, " ").replace(/^\w/, (g) => g.toUpperCase());
        return o(a(p || "Alert"), k.red, !0);
      }
      return Kn.has(u) ? o(a("Open"), k.amber) : jn.has(u) ? o(a(u === "occupancy" ? "Occupied" : "Motion"), k.cyan) : o(a(u === "running" ? "Running" : "Active"), k.cyan);
    }
    if (i === "water_heater") {
      const u = t.attributes.current_temperature, g = u != null && u !== "" && !Number.isNaN(Number(u)) ? `${s || "Boiler"}: ${Math.round(Number(u))}°C` : a(n === "off" ? "Off" : l);
      return n !== "off" ? o(g, k.cyan) : r(g);
    }
    return i === "media_player" ? n === "playing" || n === "buffering" ? o(a(l), k.blue) : r(a(n === "paused" ? "Paused" : l)) : i === "fan" ? n === "on" ? o(a("On"), k.cyan) : r(a("Off")) : i === "cover" ? n === "open" || n === "opening" || n === "closing" ? o(a(l), k.blue) : r(a(n === "closed" ? "Closed" : l)) : i === "vacuum" ? n === "error" ? o(a("Error"), k.red, !0) : n === "cleaning" || n === "returning" ? o(a(l), k.cyan) : r(a(l)) : i === "switch" || i === "input_boolean" ? n === "on" ? o(a("On"), k.amber) : r(a("Off")) : Da.has(n) ? o(a(l), k.amber) : r(a(l));
  }
  _getStatusVisual(e) {
    const t = {
      entityId: void 0,
      label: "",
      color: "",
      bg: "",
      border: "",
      active: !1,
      critical: !1,
      unavailable: !1
    }, i = e.statusEntity, n = i ? this._describeEntityStatus(i) : null;
    if (this._config.include_badges_in_status === !1)
      return n ?? t;
    const s = e.badges.map((l) => l.entity).filter((l) => l !== i), a = s.map((l) => this._describeEntityStatus(l)).filter((l) => !!l);
    if (n != null && n.critical) return n;
    const r = a.find((l) => l.critical);
    if (r) return r;
    if (n != null && n.active) return n;
    const o = a.find((l) => l.active);
    if (o) return o;
    if (n) return n;
    if (s.length > 0) {
      const l = a.some((h) => !h.unavailable);
      return {
        entityId: s[0],
        label: l ? "Off" : "Unavailable",
        color: "",
        bg: "",
        border: "",
        active: !1,
        critical: !1,
        unavailable: !l
      };
    }
    return t;
  }
  _getMetricsText(e) {
    var o, l, h, m;
    const t = [], i = e.temperatureEntity, n = e.humidityEntity, s = i ? this.hass.states[i] : void 0, a = s ? Number(s.state) : NaN;
    if (!Number.isNaN(a)) {
      const u = ((o = s == null ? void 0 : s.attributes) == null ? void 0 : o.unit_of_measurement) || ((h = (l = this.hass.config) == null ? void 0 : l.unit_system) == null ? void 0 : h.temperature) || "°C";
      t.push(`${a.toFixed(1)}${u}`);
    }
    const r = n ? Number((m = this.hass.states[n]) == null ? void 0 : m.state) : NaN;
    return Number.isNaN(r) || t.push(`${Math.round(r)}%`), t.join(" · ");
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const e = this._resolveAreaData(), t = this._config.layout === "horizontal", i = this._getStatusVisual(e), n = this._getMetricsText(e), s = this._config.secondary_info, a = e.badges.map((P) => P.entity), r = i.entityId || e.statusEntity || e.temperatureEntity || e.humidityEntity || a[0], o = r ? this.hass.states[r] : void 0, l = s === "last-changed" || s === "last-updated" || s === "none", h = s === "last-changed" || s === "last-updated", m = l ? Xe(o, s, i.label) : i.label, u = s === "none" ? "" : n, p = [
      e.temperatureEntity,
      e.humidityEntity,
      e.statusEntity
    ].filter((P) => !!P), g = p.length > 0 ? p : a, y = g.length > 0 && g.every((P) => {
      const z = this.hass.states[P];
      return !z || z.state === "unavailable";
    }), b = i.bg || "var(--mm-icon-bg)", $ = i.color || "var(--mm-icon-color)", v = s === "none" ? "" : [u, m].filter(Boolean).join(" · "), x = w(this._config.icon_tap_action), A = this._hasCardAction(), E = d`
      <div
        class="icon-circle ${x ? "interactive" : ""}"
        role=${x ? "button" : f}
        tabindex=${x ? "0" : f}
        aria-label=${x ? `${e.name} icon action` : f}
        style="background:${b};color:${$};${i.color ? `box-shadow:0 0 14px ${i.bg};` : ""}"
        @pointerdown=${x ? (P) => P.stopPropagation() : f}
        @click=${this._onIconClick}
        @keydown=${x ? (P) => {
      (P.key === "Enter" || P.key === " ") && (P.preventDefault(), this._onIconClick(P));
    } : f}
      >
        <ha-icon .icon=${e.icon}></ha-icon>
      </div>
    `, F = this._renderBadges(e), B = !!this._config.show_sparkline, R = B ? this._resolveSparkEntityId(this._config, e) : void 0, q = R ? this.hass.states[R] : void 0, C = ct(q);
    let H = "";
    if (B && !C && this._sparkline.points.length >= 2) {
      const P = Math.min(...this._sparkline.points), z = Math.max(...this._sparkline.points);
      H = P === z ? "M 0 20 L 200 20" : Gs(this._sparkline.points, 200, 40, 5);
    }
    const U = this._resolveSparkColor(q, i.color), Q = B && !!R && !C && this._sparkline.loading && !H;
    return d`
      <div
        class="card ${t ? "horizontal" : ""} ${A ? "interactive" : ""} ${y ? "unavailable" : ""} ${this._feedback.stateClass}"
        role=${A ? "button" : f}
        tabindex=${A ? "0" : f}
        @pointerdown=${this._gesture.onPointerDown}
        @pointermove=${this._gesture.onPointerMove}
        @pointerup=${this._gesture.onPointerUp}
        @pointercancel=${this._gesture.onPointerCancel}
        @click=${this._gesture.onClick}
        @contextmenu=${this._gesture.onContextMenu}
        @keydown=${this._gesture.onKeyDown}
      >
        ${this._feedback.renderConfirm()}
        ${H ? this._renderSparkBg(H, U) : Q ? d`<div class="spark-bg-skeleton mm-shimmer" aria-hidden="true"></div>` : ""}
        ${t ? E : d`<div class="top-row">${E}${F}</div>`}

        <div class="meta">
          <div class="name" title=${e.name}>${e.name}</div>
          ${t ? d`${v ? d`<div class="metrics" title=${v}>${v}</div>` : ""}` : d`
                <div
                  class="metrics ${u ? "" : "empty"}"
                  aria-hidden=${u ? f : "true"}
                >
                  ${u || " "}
                </div>
                ${m ? d`
                      <span
                        class="badge ${i.color && !h ? "" : "muted"}"
                        title=${m}
                        style=${i.color && !h ? `background:color-mix(in srgb, ${i.color} 18%, var(--mm-bg));color:${I(i.color)};box-shadow:0 0 10px ${i.bg};` : ""}
                      >
                        ${m}
                      </span>
                    ` : ""}
              `}
        </div>

        ${t ? F : ""}
        ${t ? d`<div class="chevron">›</div>` : ""}
      </div>
    `;
  }
};
wi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, wi.styles = [
  Ee,
  me`
      :host {
        height: 100%;
      }
      .card {
        position: relative;
        overflow: hidden;
        height: 100%;
        box-sizing: border-box;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: 18px;
        padding: 16px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        align-items: flex-start;
        cursor: default;
        user-select: none;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) ease;
      }
      .card.interactive {
        cursor: pointer;
      }
      .card.horizontal {
        height: 100%;
        min-height: 56px;
        flex-direction: row;
        align-items: center;
        justify-content: flex-start;
        gap: 12px;
        padding: 7px 16px;
        border-radius: 18px;
      }
      .card.interactive:active {
        transform: scale(0.98);
      }
      .icon-circle {
        position: relative;
        z-index: 1;
        width: 40px;
        height: 40px;
        flex-shrink: 0;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--mm-icon-bg);
        color: var(--mm-icon-color);
        --mdc-icon-size: 20px;
        margin-bottom: 12px;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .icon-circle.interactive {
        cursor: pointer;
      }
      @media (hover: hover) {
        .icon-circle.interactive:hover {
          transform: scale(1.06);
        }
      }
      .icon-circle.interactive:active {
        transform: scale(0.93);
      }
      .top-row {
        position: relative;
        z-index: 1;
        width: 100%;
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 12px;
      }
      .top-row .icon-circle {
        margin-bottom: 0;
      }
      .badges-row {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        flex-wrap: wrap;
        gap: 6px;
        flex-shrink: 0;
      }
      .mini-badge {
        width: 26px;
        height: 26px;
        padding: 0;
        border-radius: 50%;
        border: 1px solid transparent;
        background: var(--mm-icon-bg);
        color: var(--mm-muted);
        --mdc-icon-size: 14px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      .mini-badge.unavailable {
        opacity: 0.4;
        filter: grayscale(0.5);
      }
      .card.horizontal .icon-circle {
        width: 40px;
        height: 40px;
        --mdc-icon-size: 20px;
        margin-bottom: 0;
      }
      .meta {
        position: relative;
        z-index: 1;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 3px;
        flex: 1;
        min-width: 0;
        max-width: 100%;
      }
      .name {
        font-size: 16px;
        font-weight: 600;
        color: var(--mm-text);
        line-height: 1.2;
        max-width: 100%;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .card.horizontal .name {
        font-size: 15px;
      }
      .metrics {
        font-size: 13px;
        color: var(--mm-muted);
        line-height: 1.25;
        min-height: 1.25em;
        font-variant-numeric: tabular-nums;
      }
      .metrics.empty {
        visibility: hidden;
      }
      .card.horizontal .metrics {
        max-width: 100%;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .badge {
        margin-top: 8px;
        font-size: 12px;
        font-weight: 600;
        padding: 4px 10px;
        border-radius: var(--mm-radius-btn);
        display: inline-block;
        align-self: flex-start;
        max-width: 100%;
        box-sizing: border-box;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.2;
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
        transition:
          background var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .badge.muted {
        padding: 4px 0;
        font-weight: 500;
        color: var(--mm-subtle);
        background: transparent;
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
      }
      .chevron {
        position: relative;
        z-index: 1;
        color: var(--mm-subtle);
        font-size: 20px;
        line-height: 1;
        flex-shrink: 0;
      }
      .spark-bg {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 42%;
        pointer-events: none;
        z-index: 0;
        -webkit-mask-image: linear-gradient(
          to right,
          transparent 0%,
          rgba(0, 0, 0, 0.08) 28%,
          rgba(0, 0, 0, 0.55) 62%,
          rgba(0, 0, 0, 0.92) 100%
        );
        mask-image: linear-gradient(
          to right,
          transparent 0%,
          rgba(0, 0, 0, 0.08) 28%,
          rgba(0, 0, 0, 0.55) 62%,
          rgba(0, 0, 0, 0.92) 100%
        );
      }
      .card.horizontal .spark-bg {
        height: 65%;
        -webkit-mask-image: linear-gradient(
          to right,
          transparent 0%,
          rgba(0, 0, 0, 0.12) 28%,
          rgba(0, 0, 0, 0.58) 60%,
          rgba(0, 0, 0, 0.92) 100%
        );
        mask-image: linear-gradient(
          to right,
          transparent 0%,
          rgba(0, 0, 0, 0.12) 28%,
          rgba(0, 0, 0, 0.58) 60%,
          rgba(0, 0, 0, 0.92) 100%
        );
      }
      .spark-bg svg {
        width: 100%;
        height: 100%;
        display: block;
      }
      .spark-bg-skeleton {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 3px;
        opacity: 0.5;
        pointer-events: none;
        z-index: 0;
      }
    `
];
let hn = wi;
const ci = Me({
  area_id: "Area (Auto-Discovery)",
  name: "Room Name",
  layout: "Card Layout",
  navigation_path: "Room Subview Path",
  temperature_entity: "Temperature Sensor",
  humidity_entity: "Humidity Sensor",
  status_entity: "Status Entity",
  exclude_entities: "Excluded Auto-Discovered Entities",
  include_badges_in_status: "Include Secondary Entities in Status Pill",
  active_only_badges: "Only Show Active Mini Badges",
  show_when_inactive: "Keep Visible When Inactive",
  show_sparkline: "Show Background Sparkline",
  sparkline_entity: "Sparkline Sensor",
  sparkline_color: "Sparkline Color",
  icon_tap_action: "Icon Tap Action"
}), li = Ne({
  area_id: "Auto-populates name, icon, temp/humidity sensors, sparkline, and active room badges.",
  name: "Optional when an Area is selected.",
  navigation_path: "Dashboard path opened on card tap (e.g. living-room).",
  status_entity: "Drives active highlight, icon glow, and status pill label.",
  exclude_entities: "Hides selected entities from area auto-discovery.",
  show_when_inactive: "Pins this badge even when Only Show Active Mini Badges is enabled.",
  include_badges_in_status: "Promotes active secondary entities into the main status pill.",
  active_only_badges: "Hides idle/off mini badges while keeping active alerts visible (defaults to on for area auto-discovery).",
  sparkline_entity: "Defaults to Temperature or Humidity sensor if omitted.",
  sparkline_color: "Pick an accent name or enter a custom hex color.",
  icon_tap_action: "Action triggered when tapping the room icon circle."
}), us = [
  "area_id",
  "name",
  "icon",
  "layout",
  "navigation_path",
  "status_entity"
], Ra = [
  { name: "area_id", selector: { area: {} } },
  { name: "name", selector: { text: {} } },
  D(
    { name: "icon", selector: { icon: {} } },
    {
      name: "layout",
      selector: {
        select: {
          options: [
            { value: "vertical", label: "Vertical" },
            { value: "horizontal", label: "Horizontal" }
          ],
          mode: "dropdown"
        }
      }
    }
  ),
  { name: "navigation_path", selector: { text: {} } },
  {
    name: "status_entity",
    selector: {
      entity: {
        domain: [
          "climate",
          "light",
          "lock",
          "water_heater",
          "binary_sensor",
          "alarm_control_panel",
          "fan",
          "cover",
          "media_player",
          "vacuum",
          "switch",
          "input_boolean"
        ]
      }
    }
  }
], ps = [
  D(
    { name: "entity", selector: { entity: {} } },
    { name: "icon", selector: { icon: {} } }
  ),
  { name: "show_when_inactive", selector: { boolean: {} } }
], _s = [
  "temperature_entity",
  "humidity_entity",
  "show_sparkline",
  "sparkline_entity",
  "sparkline_hours",
  "sparkline_color",
  "include_badges_in_status",
  "active_only_badges",
  "exclude_entities",
  "secondary_info",
  "icon_tap_action",
  "tap_action",
  "hold_action",
  "double_tap_action"
], za = [
  Y("Sensors & Sparkline", "mdi:chart-line", [
    D(
      {
        name: "temperature_entity",
        selector: { entity: { domain: "sensor", device_class: "temperature" } }
      },
      {
        name: "humidity_entity",
        selector: { entity: { domain: "sensor", device_class: "humidity" } }
      }
    ),
    { name: "show_sparkline", selector: { boolean: {} } },
    { name: "sparkline_entity", selector: { entity: { domain: "sensor" } } },
    D(
      { name: "sparkline_hours", selector: { number: { min: 1, max: 72, mode: "box" } } },
      {
        name: "sparkline_color",
        selector: {
          select: {
            options: it,
            custom_value: !0,
            mode: "dropdown"
          }
        }
      }
    )
  ]),
  Y("Badge Behavior & Display", "mdi:palette-outline", [
    { name: "include_badges_in_status", selector: { boolean: {} } },
    { name: "active_only_badges", selector: { boolean: {} } },
    { name: "exclude_entities", selector: { entity: { multiple: !0 } } },
    {
      name: "secondary_info",
      selector: {
        select: {
          options: et,
          mode: "dropdown"
        }
      }
    }
  ]),
  He([{ name: "icon_tap_action", selector: { ui_action: {} } }])
], xi = class xi extends ge {
  constructor() {
    super(), this._pendingRows = [], this._badgesExpanded = !1;
  }
  setConfig(e) {
    this._config = { ...e };
  }
  _emitConfig(e) {
    this._config = e, Xs(this, e);
  }
  _getSavedBadges() {
    var e;
    return (((e = this._config) == null ? void 0 : e.badges) ?? []).map(Ys).filter((t) => !!t);
  }
  _emitBadges(e) {
    const t = { ...this._config };
    e.length === 0 ? delete t.badges : t.badges = e.map(Pa), this._emitConfig(t);
  }
  _pickFormData(e) {
    var i;
    const t = {};
    for (const n of e)
      n === "include_badges_in_status" && this._config[n] === void 0 ? t[n] = !0 : n === "show_sparkline" && this._config[n] === void 0 ? t[n] = !1 : n === "active_only_badges" && this._config[n] === void 0 ? t[n] = !!((i = this._config.area_id) != null && i.trim()) : n === "sparkline_hours" && this._config[n] === void 0 ? t[n] = 12 : this._config[n] !== void 0 && (t[n] = this._config[n]);
    return t;
  }
  _handleSectionChanged(e, t) {
    var s, a;
    t.stopPropagation();
    const i = ((s = t.detail) == null ? void 0 : s.value) ?? {}, n = { ...this._config };
    for (const r of e) {
      const o = i[r];
      if (r === "name") {
        const l = typeof o == "string" ? o : "", h = !!((a = typeof i.area_id == "string" ? i.area_id : n.area_id) != null && a.trim());
        !l.trim() && h ? delete n.name : n.name = l;
      } else o == null || o === "" || Array.isArray(o) && o.length === 0 ? delete n[r] : n[r] = o;
    }
    this._emitConfig(n);
  }
  _onSavedBadgeChanged(e, t) {
    var r, o;
    t.stopPropagation();
    const i = ((r = t.detail) == null ? void 0 : r.value) ?? {}, n = typeof i.entity == "string" ? i.entity.trim() : "", s = typeof i.icon == "string" ? i.icon.trim() : "", a = this._getSavedBadges();
    if (!n)
      a.splice(e, 1);
    else {
      const l = i.show_when_inactive !== void 0 ? i.show_when_inactive === !0 : ((o = a[e]) == null ? void 0 : o.show_when_inactive) === !0, h = { entity: n };
      s && (h.icon = s), l && (h.show_when_inactive = !0), a[e] = h;
    }
    this._emitBadges(a);
  }
  _moveSavedBadge(e, t) {
    const i = this._getSavedBadges(), n = e + t;
    if (n < 0 || n >= i.length) return;
    const s = [...i];
    [s[e], s[n]] = [s[n], s[e]], this._emitBadges(s);
  }
  _removeSavedBadge(e) {
    const t = this._getSavedBadges();
    t.splice(e, 1), this._emitBadges(t);
  }
  _onPendingBadgeChanged(e, t) {
    var r;
    t.stopPropagation();
    const i = ((r = t.detail) == null ? void 0 : r.value) ?? {}, n = typeof i.entity == "string" ? i.entity.trim() : "", s = typeof i.icon == "string" ? i.icon.trim() : "", a = i.show_when_inactive === !0;
    if (n) {
      const o = this._pendingRows.filter((m, u) => u !== e);
      this._pendingRows = o;
      const l = this._getSavedBadges(), h = { entity: n };
      s && (h.icon = s), a && (h.show_when_inactive = !0), l.push(h), this._emitBadges(l);
    } else
      this._pendingRows = this._pendingRows.map(
        (o, l) => l === e ? {
          entity: "",
          ...s ? { icon: s } : {},
          ...a ? { show_when_inactive: !0 } : {}
        } : o
      );
  }
  _removePendingBadge(e) {
    this._pendingRows = this._pendingRows.filter((t, i) => i !== e);
  }
  _addPendingBadge() {
    this._pendingRows = [...this._pendingRows, { entity: "" }];
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const e = this._getSavedBadges(), t = e.length;
    return d`
      <div class="editor">
        <ha-form
          .hass=${this.hass}
          .data=${this._pickFormData(us)}
          .schema=${Ra}
          .computeLabel=${ci}
          .computeHelper=${li}
          @value-changed=${(i) => this._handleSectionChanged(us, i)}
        ></ha-form>

        <div class="accordion">
          <button
            type="button"
            class="accordion-header"
            aria-expanded=${this._badgesExpanded ? "true" : "false"}
            @click=${() => {
      this._badgesExpanded = !this._badgesExpanded;
    }}
          >
            <ha-icon icon="mdi:tag-multiple-outline"></ha-icon>
            <span class="accordion-title">
              Secondary Entities${t > 0 ? ` (${t})` : ""}
            </span>
            <ha-icon
              .icon=${this._badgesExpanded ? "mdi:chevron-up" : "mdi:chevron-down"}
            ></ha-icon>
          </button>

          ${this._badgesExpanded ? d`
                <div class="badges-section">
                  <div class="section-hint">
                    Choose an entity, optional custom icon, and visibility override for each mini badge.
                  </div>

                  ${e.map(
      (i, n) => d`
                      <div class="badge-row">
                        <ha-form
                          class="badge-form"
                          .hass=${this.hass}
                          .data=${{
        entity: i.entity,
        icon: i.icon ?? "",
        show_when_inactive: i.show_when_inactive === !0
      }}
                          .schema=${ps}
                          .computeLabel=${ci}
                          .computeHelper=${li}
                          @value-changed=${(s) => this._onSavedBadgeChanged(n, s)}
                        ></ha-form>
                        <div class="row-actions">
                          <button
                            type="button"
                            class="icon-btn"
                            title="Move up"
                            aria-label="Move badge up"
                            ?disabled=${n === 0}
                            @click=${() => this._moveSavedBadge(n, -1)}
                          >
                            <ha-icon icon="mdi:arrow-up"></ha-icon>
                          </button>
                          <button
                            type="button"
                            class="icon-btn"
                            title="Move down"
                            aria-label="Move badge down"
                            ?disabled=${n === e.length - 1}
                            @click=${() => this._moveSavedBadge(n, 1)}
                          >
                            <ha-icon icon="mdi:arrow-down"></ha-icon>
                          </button>
                          <button
                            type="button"
                            class="icon-btn danger"
                            title="Remove"
                            aria-label="Remove badge"
                            @click=${() => this._removeSavedBadge(n)}
                          >
                            <ha-icon icon="mdi:delete-outline"></ha-icon>
                          </button>
                        </div>
                      </div>
                    `
    )}

                  ${this._pendingRows.map(
      (i, n) => d`
                      <div class="badge-row">
                        <ha-form
                          class="badge-form"
                          .hass=${this.hass}
                          .data=${{
        entity: i.entity,
        icon: i.icon ?? "",
        show_when_inactive: i.show_when_inactive === !0
      }}
                          .schema=${ps}
                          .computeLabel=${ci}
                          .computeHelper=${li}
                          @value-changed=${(s) => this._onPendingBadgeChanged(n, s)}
                        ></ha-form>
                        <div class="row-actions">
                          <button
                            type="button"
                            class="icon-btn danger"
                            title="Remove"
                            aria-label="Remove pending badge"
                            @click=${() => this._removePendingBadge(n)}
                          >
                            <ha-icon icon="mdi:delete-outline"></ha-icon>
                          </button>
                        </div>
                      </div>
                    `
    )}

                  <button type="button" class="add-btn" @click=${this._addPendingBadge}>
                    <ha-icon icon="mdi:plus"></ha-icon>
                    <span>Add Secondary Entity</span>
                  </button>
                </div>
              ` : f}
        </div>

        <ha-form
          .hass=${this.hass}
          .data=${this._pickFormData(_s)}
          .schema=${za}
          .computeLabel=${ci}
          .computeHelper=${li}
          @value-changed=${(i) => this._handleSectionChanged(_s, i)}
        ></ha-form>
      </div>
    `;
  }
};
xi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _pendingRows: { state: !0 },
  _badgesExpanded: { state: !0 }
}, xi.styles = me`
    :host {
      display: block;
    }
    .editor {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .accordion {
      border-radius: 6px;
      border: 1px solid var(--outline-color, var(--divider-color, rgba(255, 255, 255, 0.14)));
      background: transparent;
      overflow: hidden;
    }
    .accordion-header {
      appearance: none;
      width: 100%;
      box-sizing: border-box;
      border: none;
      background: transparent;
      color: var(--primary-text-color, #f1f5f9);
      padding: 12px 14px;
      display: flex;
      align-items: center;
      gap: 12px;
      font-family: inherit;
      font-size: 14px;
      font-weight: 500;
      text-align: left;
      cursor: pointer;
      --mdc-icon-size: 20px;
      transition: background 120ms ease;
    }
    .accordion-header:hover {
      background: color-mix(in srgb, var(--primary-text-color, #ffffff) 4%, transparent);
    }
    .accordion-header ha-icon {
      color: var(--secondary-text-color, #94a3b8);
      flex-shrink: 0;
    }
    .accordion-title {
      flex: 1;
      min-width: 0;
    }
    .badges-section {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 4px 12px 12px;
      border-top: 1px solid var(--divider-color, rgba(255, 255, 255, 0.1));
    }
    .section-hint {
      font-size: 12px;
      color: var(--secondary-text-color, #94a3b8);
      padding-top: 6px;
    }
    .badge-row {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      padding: 10px;
      border-radius: 10px;
      border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.1));
      background: var(--ha-card-background, var(--card-background-color, transparent));
    }
    .badge-form {
      flex: 1;
      min-width: 0;
    }
    .row-actions {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
      flex-shrink: 0;
    }
    .icon-btn {
      appearance: none;
      width: 32px;
      height: 32px;
      border: none;
      border-radius: 8px;
      background: transparent;
      color: var(--secondary-text-color, #94a3b8);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      --mdc-icon-size: 18px;
      transition: background 120ms ease, color 120ms ease;
    }
    .icon-btn:hover:not(:disabled) {
      background: var(--divider-color, rgba(255, 255, 255, 0.08));
      color: var(--primary-text-color, #f1f5f9);
    }
    .icon-btn.danger:hover:not(:disabled) {
      color: var(--error-color, #f87171);
    }
    .icon-btn:disabled {
      opacity: 0.3;
      cursor: default;
    }
    .add-btn {
      appearance: none;
      font-family: inherit;
      align-self: flex-start;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 14px;
      border-radius: 8px;
      border: 1px solid var(--primary-color, #38bdf8);
      background: transparent;
      color: var(--primary-color, #38bdf8);
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      --mdc-icon-size: 16px;
      transition: background 120ms ease;
    }
    .add-btn:hover {
      background: color-mix(in srgb, var(--primary-color, #38bdf8) 12%, transparent);
    }
  `;
let mn = xi;
we("matte-room-card-editor", mn);
we("matte-room-card", hn);
const ai = me`
  .power-btn {
    appearance: none;
    font-family: inherit;
    width: var(--mm-power-btn-size, 34px);
    height: var(--mm-power-btn-size, 34px);
    border-radius: 50%;
    padding: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    background: var(--mm-bg-inner);
    border: 1px solid var(--mm-border);
    color: var(--mm-icon-color);
    --mdc-icon-size: 18px;
    cursor: pointer;
    user-select: none;
    transition:
      background var(--mm-dur-glow) var(--mm-ease),
      border-color var(--mm-dur) var(--mm-ease),
      color var(--mm-dur) var(--mm-ease),
      box-shadow var(--mm-dur-glow) var(--mm-ease),
      transform var(--mm-dur-fast) var(--mm-ease),
      opacity var(--mm-dur) var(--mm-ease);
  }
  .power-btn:not(:disabled):hover {
    color: var(--mm-text);
  }
  .power-btn:not(:disabled):active {
    transform: scale(0.92);
  }
  .power-btn:disabled {
    opacity: 0.4;
    cursor: default;
  }
`, Ws = me`
  .slider-wrap {
    position: relative;
    padding-top: 22px;
    transition: padding-top var(--mm-dur) var(--mm-ease);
  }
  .slider-wrap.collapsed {
    padding-top: 2px;
  }
  .slider-row {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .slider-main {
    position: relative;
    flex: 1;
    min-width: 0;
  }
  .stepper-btn {
    appearance: none;
    font-family: inherit;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    padding: 0;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--mm-bg-inner);
    border: 1px solid var(--mm-border);
    color: var(--mm-text);
    cursor: pointer;
    user-select: none;
    --mdc-icon-size: 16px;
    transition:
      background var(--mm-dur-fast) var(--mm-ease),
      border-color var(--mm-dur-fast) var(--mm-ease),
      color var(--mm-dur-fast) var(--mm-ease),
      transform var(--mm-dur-fast) var(--mm-ease),
      opacity var(--mm-dur) var(--mm-ease);
  }
  .stepper-btn:not(:disabled):active {
    transform: scale(0.92);
  }
  .stepper-btn:disabled {
    opacity: 0.35;
    cursor: default;
  }
  .bubble {
    position: absolute;
    top: -22px;
    transform: translateX(-50%);
    font-size: 13px;
    font-weight: 600;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
    pointer-events: none;
    transition:
      left var(--mm-dur) var(--mm-ease),
      color var(--mm-dur-glow) ease,
      opacity var(--mm-dur) var(--mm-ease),
      transform var(--mm-dur) var(--mm-ease),
      text-shadow var(--mm-dur-glow) ease;
  }
  .bubble.hidden {
    opacity: 0;
    transform: translateX(-50%) translateY(4px) scale(0.85);
  }
  .slider-track-wrap {
    position: relative;
    height: 36px;
    margin: -8px 0;
    display: flex;
    align-items: center;
  }
  .slider-track {
    position: relative;
    width: 100%;
    height: 6px;
    border-radius: 999px;
    background: var(--mm-track);
    transition: background var(--mm-dur) var(--mm-ease);
  }
  .slider-fill {
    position: absolute;
    inset: 0 auto 0 0;
    border-radius: 999px;
    pointer-events: none;
    z-index: 1;
    transition:
      width var(--mm-dur) var(--mm-ease),
      background var(--mm-dur-glow) ease,
      opacity var(--mm-dur) var(--mm-ease);
  }
  .slider-fill::before,
  .slider-fill::after {
    content: "";
    position: absolute;
    border-radius: inherit;
    background: inherit;
    pointer-events: none;
    z-index: -1;
  }
  .slider-fill::before {
    inset: -1px 0;
    filter: blur(6px);
    opacity: 0.65;
  }
  .slider-fill::after {
    inset: -2px 0;
    filter: blur(14px);
    opacity: 0.38;
  }
  .curr-marker {
    position: absolute;
    top: 50%;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    transform: translate(-50%, -50%);
    border: 2px solid var(--mm-bg);
    box-sizing: border-box;
    pointer-events: none;
    z-index: 2;
    transition:
      left var(--mm-dur) var(--mm-ease),
      background var(--mm-dur-glow) ease,
      border-color var(--mm-dur) var(--mm-ease),
      box-shadow var(--mm-dur-glow) ease,
      opacity var(--mm-dur) var(--mm-ease);
  }
  .slider-wrap.dragging .bubble,
  .slider-wrap.dragging .slider-fill {
    transition:
      color var(--mm-dur-fast) ease,
      background var(--mm-dur-fast) ease,
      box-shadow var(--mm-dur-fast) ease,
      opacity var(--mm-dur) var(--mm-ease);
  }
  input[type="range"] {
    -webkit-appearance: none;
    appearance: none;
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    background: transparent;
    outline: none;
    margin: 0;
    cursor: pointer;
    z-index: 3;
  }
  input[type="range"]:disabled {
    cursor: default;
  }
  input[type="range"]::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--thumb-color, #f59e0b);
    box-shadow:
      0 0 10px var(--thumb-color, #f59e0b),
      0 0 20px var(--thumb-glow, rgba(245, 158, 11, 0.55));
    border: none;
    transition:
      background var(--mm-dur-glow) ease,
      box-shadow var(--mm-dur-glow) ease,
      transform var(--mm-dur-fast) var(--mm-ease),
      opacity var(--mm-dur) var(--mm-ease);
  }
  input[type="range"]:not(:disabled):hover::-webkit-slider-thumb {
    transform: scale(1.12);
  }
  input[type="range"]:not(:disabled):active::-webkit-slider-thumb {
    transform: scale(1.2);
  }
  input[type="range"].hidden-thumb::-webkit-slider-thumb {
    opacity: 0;
    transform: scale(0.5);
    box-shadow: none;
  }
  input[type="range"]::-moz-range-thumb {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--thumb-color, #f59e0b);
    box-shadow:
      0 0 10px var(--thumb-color, #f59e0b),
      0 0 20px var(--thumb-glow, rgba(245, 158, 11, 0.55));
    border: none;
    transition:
      background var(--mm-dur-glow) ease,
      box-shadow var(--mm-dur-glow) ease,
      transform var(--mm-dur-fast) var(--mm-ease),
      opacity var(--mm-dur) var(--mm-ease);
  }
  input[type="range"].hidden-thumb::-moz-range-thumb {
    opacity: 0;
    transform: scale(0.5);
    box-shadow: none;
  }
  .range-labels {
    display: flex;
    justify-content: space-between;
    margin-top: 4px;
    font-size: 12px;
    color: var(--mm-muted);
    font-variant-numeric: tabular-nums;
  }
`, $t = me`
  .mm-pill-section {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 6px;
  }
  .mm-pill-label {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 11px;
    font-weight: 600;
    color: var(--mm-muted);
    white-space: nowrap;
    line-height: 1.2;
    --mdc-icon-size: 13px;
  }
  .mm-pill-list {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
    width: 100%;
  }
  .mm-pill-list > button {
    flex: 1 1 auto;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    min-width: 0;
    max-width: 100%;
  }
`, kt = me`
  .schedule-btn {
    appearance: none;
    font-family: inherit;
    min-width: var(--mm-schedule-btn-size, 34px);
    height: var(--mm-schedule-btn-size, 34px);
    padding: 0 8px;
    border: 1px solid var(--mm-border);
    border-radius: var(--mm-radius-pill);
    background: var(--mm-bg-inner);
    color: var(--mm-icon-color);
    --mdc-icon-size: 17px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    flex-shrink: 0;
    user-select: none;
    font-size: 11px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    transition:
      color var(--mm-dur) var(--mm-ease),
      background var(--mm-dur) var(--mm-ease),
      border-color var(--mm-dur) var(--mm-ease),
      box-shadow var(--mm-dur-glow) var(--mm-ease),
      transform var(--mm-dur-fast) var(--mm-ease);
  }
  .schedule-btn:not(.active) {
    width: var(--mm-schedule-btn-size, 34px);
    padding: 0;
  }
  .schedule-btn.active {
    color: var(--mm-accent, #38bdf8);
    border-color: color-mix(in srgb, var(--mm-accent, #38bdf8) 45%, transparent);
    background: color-mix(in srgb, var(--mm-accent, #38bdf8) 14%, var(--mm-bg-inner));
    box-shadow: 0 0 10px color-mix(in srgb, var(--mm-accent, #38bdf8) 25%, transparent);
  }
  .schedule-btn:not(:disabled):hover {
    color: var(--mm-text);
  }
  .schedule-btn:not(:disabled):active {
    transform: scale(0.92);
  }
  .schedule-btn:disabled {
    opacity: 0.4;
    cursor: default;
  }
  .schedule-control {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
  }
  .schedule-quick-cancel {
    appearance: none;
    font-family: inherit;
    width: 24px;
    height: 24px;
    padding: 0;
    border-radius: 50%;
    border: 1px solid rgba(239, 68, 68, 0.35);
    background: rgba(239, 68, 68, 0.12);
    color: #ef4444;
    --mdc-icon-size: 14px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition:
      background var(--mm-dur-fast) var(--mm-ease),
      border-color var(--mm-dur-fast) var(--mm-ease),
      transform var(--mm-dur-fast) var(--mm-ease);
  }
  .schedule-quick-cancel:hover:not(:disabled) {
    background: rgba(239, 68, 68, 0.22);
    border-color: rgba(239, 68, 68, 0.55);
  }
  .schedule-quick-cancel:active:not(:disabled) {
    transform: scale(0.9);
  }
  .schedule-quick-cancel:disabled {
    opacity: 0.4;
    cursor: default;
  }
  .schedule-quick-cancel:focus-visible {
    outline: none;
    box-shadow: var(--mm-focus-ring);
  }
  .schedule-btn:focus-visible {
    outline: none;
    box-shadow: var(--mm-focus-ring);
  }
  .schedule-dialog-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.55);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    padding: 16px;
    box-sizing: border-box;
  }
  .schedule-dialog {
    background: var(--mm-bg);
    border: 1px solid var(--mm-border);
    border-radius: var(--mm-radius-card);
    padding: 20px;
    width: 100%;
    max-width: 400px;
    max-height: 90vh;
    overflow-y: auto;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
    text-align: left;
  }
  .schedule-dialog-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 18px;
    padding-bottom: 12px;
    border-bottom: 1px solid var(--mm-border);
  }
  .schedule-dialog-title {
    font-size: 17px;
    font-weight: 600;
    color: var(--mm-text);
    margin: 0;
  }
  .schedule-dialog-close {
    appearance: none;
    background: transparent;
    border: none;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: var(--mm-muted);
    cursor: pointer;
    --mdc-icon-size: 18px;
    transition: background var(--mm-dur-fast) var(--mm-ease), color var(--mm-dur-fast) var(--mm-ease);
  }
  .schedule-dialog-close:hover {
    background: var(--mm-bg-inner);
    color: var(--mm-text);
  }
  .schedule-active-banner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 10px 12px;
    margin-bottom: 16px;
    border-radius: var(--mm-radius-inner, 10px);
    background: color-mix(in srgb, var(--mm-accent, #38bdf8) 12%, var(--mm-bg-inner));
    border: 1px solid color-mix(in srgb, var(--mm-accent, #38bdf8) 35%, transparent);
    color: var(--mm-text);
    font-size: 13px;
    font-variant-numeric: tabular-nums;
  }
  .schedule-cancel-link {
    appearance: none;
    background: transparent;
    border: none;
    color: #ef4444;
    font-family: inherit;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    padding: 4px 6px;
    border-radius: 6px;
  }
  .schedule-cancel-link:hover {
    background: rgba(239, 68, 68, 0.12);
  }
  .schedule-presets {
    display: flex;
    gap: 6px;
    margin-top: 8px;
    flex-wrap: wrap;
  }
  .schedule-preset-btn {
    appearance: none;
    font-family: inherit;
    font-size: 11px;
    font-weight: 600;
    padding: 5px 10px;
    border-radius: var(--mm-radius-pill);
    border: 1px solid var(--mm-border);
    background: var(--mm-bg-inner);
    color: var(--mm-muted);
    cursor: pointer;
    font-variant-numeric: tabular-nums;
    transition: all var(--mm-dur-fast) var(--mm-ease);
  }
  .schedule-preset-btn:hover {
    color: var(--mm-text);
    border-color: var(--mm-muted);
  }
  .schedule-preset-btn.active {
    color: var(--mm-accent, #38bdf8);
    border-color: color-mix(in srgb, var(--mm-accent, #38bdf8) 50%, transparent);
    background: color-mix(in srgb, var(--mm-accent, #38bdf8) 14%, var(--mm-bg-inner));
  }
  .schedule-form-group {
    margin-bottom: 16px;
  }
  .schedule-form-label {
    display: block;
    font-size: 12px;
    font-weight: 500;
    color: var(--mm-muted);
    margin-bottom: 6px;
  }
  .schedule-form-input,
  .schedule-form-select {
    width: 100%;
    box-sizing: border-box;
    padding: 10px 12px;
    border: 1px solid var(--mm-border);
    border-radius: var(--mm-radius-inner, 10px);
    font-size: 14px;
    font-family: inherit;
    background: var(--mm-bg-inner);
    color: var(--mm-text);
    transition: border-color var(--mm-dur-fast) var(--mm-ease);
  }
  .schedule-form-input:focus,
  .schedule-form-select:focus {
    outline: none;
    border-color: var(--mm-accent, var(--accent-color, #38bdf8));
  }
  .schedule-form-hint {
    font-size: 11px;
    color: var(--mm-subtle, var(--mm-muted));
    margin-top: 4px;
  }
  .action-buttons {
    display: flex;
    gap: 10px;
    margin-top: 20px;
  }
  .schedule-btn-primary {
    flex: 1;
    appearance: none;
    font-family: inherit;
    padding: 11px 16px;
    border: none;
    border-radius: var(--mm-radius-pill);
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    background: var(--mm-accent, var(--accent-color, #38bdf8));
    color: #fff;
    transition:
      opacity var(--mm-dur-fast) var(--mm-ease),
      transform var(--mm-dur-fast) var(--mm-ease);
  }
  .schedule-btn-primary:hover:not(:disabled) {
    opacity: 0.92;
  }
  .schedule-btn-primary:active:not(:disabled) {
    transform: scale(0.97);
  }
  .schedule-btn-primary:disabled {
    opacity: 0.6;
    cursor: default;
  }
  .schedule-btn-secondary {
    flex: 1;
    appearance: none;
    font-family: inherit;
    padding: 11px 16px;
    border: 1px solid var(--mm-border);
    border-radius: var(--mm-radius-pill);
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    background: var(--mm-bg-inner);
    color: var(--mm-text);
    transition: border-color var(--mm-dur-fast) var(--mm-ease);
  }
  .schedule-btn-secondary:hover:not(:disabled) {
    border-color: var(--mm-muted);
  }
  .schedule-error {
    color: #ef4444;
    font-size: 12px;
    margin-top: 10px;
  }
`, Oa = [15, 30, 60, 120];
function Be(c) {
  if (typeof c != "string") return;
  const e = c.trim();
  return e.length > 0 ? e : void 0;
}
function rt(c, e) {
  return !!(e && (c != null && c.states) && Object.prototype.hasOwnProperty.call(c.states, e) && c.states[e]);
}
function Rt(c, e) {
  const t = Be(e);
  return rt(c, t) ? t : null;
}
function qn(c) {
  const e = Number.isFinite(c) ? c : 0, t = Math.max(1, Math.round(e * 60)), i = Math.floor(t / 3600), n = Math.floor(t % 3600 / 60), s = t % 60;
  return [i, n, s].map((a) => String(a).padStart(2, "0")).join(":");
}
function Fa(c) {
  return !!(Be(c.timer_entity) || Be(c.mode_helper) || Be(c.temp_helper) || Be(c.fan_helper) || Be(c.script_entity));
}
function un(c, e, t) {
  const i = Be(c.script_entity), n = Be(c.timer_entity);
  if (i) {
    const l = { mode: "script", scriptEntity: i };
    return n && (l.timerEntity = n), l;
  }
  const s = Be(c.mode_helper), a = Be(c.temp_helper), r = Be(c.fan_helper);
  if (n || s || a || r) {
    const l = { mode: "explicit" };
    return n && (l.timerEntity = n), s && (l.modeHelper = s), a && (l.tempHelper = a), r && (l.fanHelper = r), l;
  }
  const o = Be(t);
  if (o && (e != null && e.states)) {
    const l = `timer.${o}_ac_delay`, h = `input_select.${o}_ac_queued_mode`, m = `input_number.${o}_ac_queued_temp`, u = `input_select.${o}_ac_queued_fan`, p = { mode: "legacy", legacyZone: o };
    let g = !1;
    if (rt(e, l) && (p.timerEntity = l, g = !0), rt(e, h) && (p.modeHelper = h, g = !0), rt(e, m) && (p.tempHelper = m, g = !0), rt(e, u) && (p.fanHelper = u, g = !0), g) return p;
  }
  return { mode: "none" };
}
function zt() {
  return {
    name: "timer_entity",
    selector: { entity: { domain: "timer" } }
  };
}
function La(c) {
  return c.replace(/_/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function Vn(c) {
  const e = Math.max(0, Math.ceil(c / 1e3));
  if (e < 60) return `${e}s`;
  const t = Math.ceil(e / 60);
  if (t < 60) return `${t}m`;
  const i = Math.floor(t / 60), n = t % 60;
  return n > 0 ? `${i}h${n}m` : `${i}h`;
}
function yi(c) {
  var t;
  if (!c || c.state !== "active") return null;
  const e = (t = c.attributes) == null ? void 0 : t.finishes_at;
  if (typeof e == "string" && e) {
    const i = Date.parse(e);
    if (!Number.isNaN(i)) {
      const n = i - Date.now();
      return n > 0 ? Vn(n) : "0s";
    }
  }
  return "active";
}
class St {
  constructor(e) {
    this._host = e, this.open = !1, this.minutes = 30, this.action = "turn_off", this.mode = "", this.level = 100, this.temperature = 21, this.active = null, this._timeoutId = null, this._tickId = null, this._haTimerActive = !1, this._inDialogSubmit = !1, this._dialogSubmitPromise = void 0, this.cancelActive = (t, i, n) => {
      const s = Be(i);
      if (rt(t, s)) {
        if (n)
          n.callService(t, "timer", "cancel", {}, "warning", {
            entity_id: s
          });
        else
          try {
            const a = t.callService(
              "timer",
              "cancel",
              {},
              { entity_id: s }
            );
            a && typeof a.catch == "function" && a.catch(() => this._host.requestUpdate());
          } catch {
            this._host.requestUpdate();
          }
        return;
      }
      this.clear(), this._host.requestUpdate();
    };
  }
  /** Clears local browser timeout/interval state only — never cancels HA `timer.*` entities. */
  clear() {
    this._timeoutId !== null && (window.clearTimeout(this._timeoutId), this._timeoutId = null), this._tickId !== null && (window.clearInterval(this._tickId), this._tickId = null), this._haTimerActive = !1, this.active = null;
  }
  openDialog(e) {
    e.minutes !== void 0 && (this.minutes = e.minutes), e.action !== void 0 && (this.action = e.action), e.mode !== void 0 && (this.mode = e.mode), e.level !== void 0 && (this.level = e.level), e.temperature !== void 0 && (this.temperature = e.temperature), this.open = !0, this._host.requestUpdate();
  }
  closeDialog() {
    this.open = !1, this._host.requestUpdate();
  }
  syncSelects(e) {
    if (!this.open || !e) return;
    const t = e.querySelector('select[name="schedule_action"]');
    t && t.value !== this.action && (t.value = this.action);
    const i = e.querySelector('select[name="schedule_mode"]');
    i && i.value !== this.mode && (i.value = this.mode);
  }
  /** Keeps a 1s UI tick interval running while an HA timer or local browser timer is active and the host is connected. */
  syncHaTimer(e, t) {
    const i = Be(t), n = !!(rt(e, i) && yi(e.states[i]));
    this._haTimerActive = n, (n || !!this.active) && this._host.isConnected ? this._tickId === null && (this._tickId = window.setInterval(() => {
      !this._haTimerActive && (!this.active || Date.now() >= this.active.expiresAt) && this._tickId !== null && (window.clearInterval(this._tickId), this._tickId = null), this._host.requestUpdate();
    }, 1e3)) : this._tickId !== null && (window.clearInterval(this._tickId), this._tickId = null);
  }
  /** Returns remaining countdown from the HA timer entity when it exists in `hass.states`, else from the local browser timer. */
  getRemaining(e, t) {
    const i = Be(t);
    return rt(e, i) ? yi(e.states[i]) : this.active ? Vn(this.active.expiresAt - Date.now()) : null;
  }
  /** Starts a native HA `timer.*` entity via `timer.start` with `HH:MM:SS` duration and `target: { entity_id }`. */
  startHaTimer(e, t, i, n) {
    this.clear();
    const s = Math.min(480, Math.max(1, Math.round(Number(i)) || 30)), a = qn(s), r = () => {
      const o = e.callService(
        "timer",
        "start",
        { duration: a },
        { entity_id: t }
      );
      return o && typeof o.then == "function" ? o.then(
        () => {
          this.closeDialog();
        },
        (l) => {
          throw this._host.requestUpdate(), l;
        }
      ) : (this.closeDialog(), o);
    };
    if (this._inDialogSubmit) {
      this._dialogSubmitPromise = r();
      return;
    }
    n.run(r);
  }
  scheduleDelayed(e, t, i, n) {
    this.clear();
    const a = Math.min(480, Math.max(1, Math.round(Number(e)) || 30)) * 6e4;
    this.active = {
      expiresAt: Date.now() + a,
      label: t
    }, this._timeoutId = window.setTimeout(() => {
      this.clear(), i.run(n), this._host.requestUpdate();
    }, a), this._tickId = window.setInterval(() => {
      !this._haTimerActive && (!this.active || Date.now() >= this.active.expiresAt) && this._tickId !== null && (window.clearInterval(this._tickId), this._tickId = null), this._host.requestUpdate();
    }, 1e3), this.closeDialog();
  }
  renderButton(e) {
    const t = this.getRemaining(e.hass, e.timerEntity), i = t ? `Timer active (${t} remaining)` : e.title || "Schedule action", n = d`
      <button
        type="button"
        class="schedule-btn ${t ? "active" : ""}"
        ?disabled=${!!e.disabled}
        aria-label=${i}
        title=${i}
        @pointerdown=${(s) => s.stopPropagation()}
        @pointerup=${(s) => s.stopPropagation()}
        @contextmenu=${(s) => s.stopPropagation()}
        @keydown=${(s) => s.stopPropagation()}
        @click=${(s) => {
      s.stopPropagation(), e.disabled || e.onOpen();
    }}
      >
        <ha-icon .icon=${t ? "mdi:timer" : "mdi:timer-outline"}></ha-icon>
        ${t ? d`<span>${t}</span>` : f}
      </button>
    `;
    return t ? d`
      <span class="schedule-control">
        ${n}
        <button
          type="button"
          class="schedule-quick-cancel"
          ?disabled=${!!e.disabled}
          aria-label="Cancel timer"
          title="Cancel timer"
          @pointerdown=${(s) => s.stopPropagation()}
          @pointerup=${(s) => s.stopPropagation()}
          @contextmenu=${(s) => s.stopPropagation()}
          @keydown=${(s) => s.stopPropagation()}
          @click=${(s) => {
      s.stopPropagation(), e.disabled || this.cancelActive(e.hass, e.timerEntity, e.feedback);
    }}
        >
          <ha-icon .icon=${"mdi:close"}></ha-icon>
        </button>
      </span>
    ` : n;
  }
  renderDialog(e) {
    if (!this.open) return f;
    const t = Be(e.timerEntity), i = rt(e.hass, t), n = i ? [] : e.actions || [], s = e.modes || [], a = !i && !!e.levelLabel && (!e.showLevelForActions || e.showLevelForActions.includes(this.action)), r = !i && !!e.modeLabel && s.length > 0 && (!e.showModeForActions || e.showModeForActions.includes(this.action)), o = !i && !!e.tempLabel && (!e.showTempForActions || e.showTempForActions.includes(this.action)), l = this.getRemaining(e.hass, t), h = e.title || "Schedule Action";
    return d`
      <div
        class="schedule-dialog-overlay"
        @pointerdown=${(m) => m.stopPropagation()}
        @click=${(m) => {
      m.stopPropagation(), this.closeDialog();
    }}
      >
        <div
          class="schedule-dialog"
          role="dialog"
          aria-modal="true"
          aria-label=${h}
          @click=${(m) => m.stopPropagation()}
          @keydown=${(m) => {
      m.stopPropagation(), m.key === "Escape" && this.closeDialog();
    }}
        >
          <div class="schedule-dialog-header">
            <h2 class="schedule-dialog-title">${h}</h2>
            <button
              type="button"
              class="schedule-dialog-close"
              aria-label="Close"
              @click=${() => this.closeDialog()}
            >
              <ha-icon .icon=${"mdi:close"}></ha-icon>
            </button>
          </div>

          ${l && (i || this.active) ? d`
                <div class="schedule-active-banner" role="status">
                  <span>
                    Active:
                    ${i ? t : this.active.label}
                    in ${l}
                  </span>
                  <button
                    type="button"
                    class="schedule-cancel-link"
                    @click=${() => this.cancelActive(e.hass, t, e.feedback)}
                  >
                    Cancel Timer
                  </button>
                </div>
              ` : f}

          <div class="schedule-form-group">
            <label class="schedule-form-label">Delay (minutes)</label>
            <input
              type="number"
              class="schedule-form-input"
              name="schedule_minutes"
              .value=${String(this.minutes)}
              @input=${(m) => {
      const u = parseFloat(m.target.value);
      this.minutes = Number.isNaN(u) ? 30 : u, this._host.requestUpdate();
    }}
              min="1"
              max="480"
            />
            <div class="schedule-presets">
              ${Oa.map(
      (m) => d`
                  <button
                    type="button"
                    class="schedule-preset-btn ${this.minutes === m ? "active" : ""}"
                    @click=${() => {
        this.minutes = m, this._host.requestUpdate();
      }}
                  >
                    ${m >= 60 ? `${m / 60}h` : `${m}m`}
                  </button>
                `
    )}
            </div>
          </div>

          ${n.length > 0 ? d`
                <div class="schedule-form-group">
                  <label class="schedule-form-label">Action</label>
                  <select
                    class="schedule-form-select"
                    name="schedule_action"
                    @change=${(m) => {
      this.action = m.target.value, this._host.requestUpdate();
    }}
                  >
                    ${n.map(
      (m) => d`
                        <option value=${m.value} .selected=${this.action === m.value}>
                          ${m.label}
                        </option>
                      `
    )}
                  </select>
                </div>
              ` : f}

          ${r ? d`
                <div class="schedule-form-group">
                  <label class="schedule-form-label">${e.modeLabel}</label>
                  <select
                    class="schedule-form-select"
                    name="schedule_mode"
                    @change=${(m) => {
      this.mode = m.target.value, this._host.requestUpdate();
    }}
                  >
                    ${s.map(
      (m) => d`
                        <option value=${m} .selected=${this.mode === m}>
                          ${La(m)}
                        </option>
                      `
    )}
                  </select>
                </div>
              ` : f}

          ${o ? d`
                <div class="schedule-form-group">
                  <label class="schedule-form-label">${e.tempLabel}</label>
                  <input
                    type="number"
                    class="schedule-form-input"
                    name="schedule_temperature"
                    .value=${String(this.temperature)}
                    @input=${(m) => {
      const u = parseFloat(m.target.value);
      Number.isNaN(u) || (this.temperature = u, this._host.requestUpdate());
    }}
                    min=${e.tempMin ?? 16}
                    max=${e.tempMax ?? 30}
                    step=${e.tempStep ?? 0.5}
                  />
                </div>
              ` : f}

          ${a ? d`
                <div class="schedule-form-group">
                  <label class="schedule-form-label">${e.levelLabel}</label>
                  <input
                    type="number"
                    class="schedule-form-input"
                    name="schedule_level"
                    .value=${String(this.level)}
                    @input=${(m) => {
      const u = parseFloat(m.target.value);
      Number.isNaN(u) || (this.level = u, this._host.requestUpdate());
    }}
                    min=${e.levelMin ?? 0}
                    max=${e.levelMax ?? 100}
                    step=${e.levelStep ?? 1}
                  />
                </div>
              ` : f}

          <div class="schedule-form-hint" data-timer-mode=${i ? "ha" : "browser"}>
            ${i ? `Starts ${t} for cross-device countdowns. Configure an HA automation on timer.finished to execute the action.` : "Countdown runs in this browser tab only. Configure a Timer Entity for persistent cross-device countdowns."}
          </div>

          <div class="action-buttons">
            <button
              type="button"
              class="schedule-btn-primary"
              ?disabled=${e.feedback.isInFlight}
              @click=${() => {
      if (!e.feedback.isInFlight) {
        this._inDialogSubmit = !0, this._dialogSubmitPromise = void 0;
        try {
          const m = e.onSubmit({
            minutes: Math.min(480, Math.max(1, Math.round(Number(this.minutes)) || 30)),
            action: this.action,
            mode: this.mode,
            level: this.level,
            temperature: this.temperature
          });
          e.feedback.track(this._dialogSubmitPromise ?? m);
        } catch {
          e.feedback.triggerError();
        } finally {
          this._inDialogSubmit = !1, this._dialogSubmitPromise = void 0;
        }
      }
    }}
            >
              ${i ? "Start Timer" : "Schedule Action"}
            </button>
            <button
              type="button"
              class="schedule-btn-secondary"
              @click=${() => this.closeDialog()}
            >
              Close
            </button>
          </div>

          ${e.feedback.error ? d`<div class="schedule-error" role="alert">Failed to schedule action</div>` : f}
        </div>
      </div>
    `;
  }
}
function fs(c) {
  return [
    "light",
    "switch",
    "fan",
    "climate",
    "water_heater",
    "cover",
    "media_player",
    "input_boolean",
    "lock",
    "humidifier",
    "siren",
    "valve"
  ].includes(c);
}
const Ia = /* @__PURE__ */ new Set([
  "light",
  "switch",
  "fan",
  "input_boolean",
  "lock",
  "cover",
  "scene",
  "script",
  "button",
  "input_button",
  "media_player",
  "climate",
  "water_heater",
  "vacuum"
]), Ba = /* @__PURE__ */ new Set([
  "light",
  "switch",
  "fan",
  "input_boolean",
  "lock",
  "cover",
  "media_player",
  "climate",
  "water_heater",
  "vacuum"
]), $i = class $i extends ge {
  constructor() {
    super(...arguments), this._ticker = new Je(this), this._sparkline = new Vs(this), this._feedback = new Pe(this), this._schedule = new St(this), this._optimistic = new Ht(this), this._gesture = new Ae({
      onTap: () => {
        this._executeTileAction(this._effectiveTapAction());
      },
      onHold: () => {
        var e;
        this._executeTileAction((e = this._config) == null ? void 0 : e.hold_action);
      },
      onDoubleTap: () => {
        var e;
        this._executeTileAction((e = this._config) == null ? void 0 : e.double_tap_action);
      },
      hasTap: () => w(this._effectiveTapAction()),
      hasHold: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    });
  }
  _isEntityUnavailable() {
    var e, t, i;
    return ct((i = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : i[((t = this._config) == null ? void 0 : t.entity) ?? ""]);
  }
  _effectiveTapAction() {
    if (!this._config) return;
    if (this._config.tap_action !== void 0) return this._config.tap_action;
    if (this._isEntityUnavailable()) return { action: "more-info" };
    const e = this._config.entity.split(".")[0];
    if (Ia.has(e))
      return { action: "toggle" };
  }
  _executeTileAction(e) {
    if (!this.hass || !this._config || !w(e)) return;
    const t = this._config.entity, i = t.split(".")[0], n = i === "lock" ? "medium" : "light", s = (e == null ? void 0 : e.entity) || t;
    if (!((e == null ? void 0 : e.action) === "toggle" && s === t && !this._isEntityUnavailable() && Ba.has(i))) {
      N(this, this.hass, e, t, n, this._feedback.actionCallbacks);
      return;
    }
    const r = this.hass.states[t], o = !!r && ["on", "playing", "unlocked", "open"].includes(r.state), l = !(this._optimistic.value ?? o), h = {
      onConfirm: (m, u) => {
        this._feedback.requestConfirm(m, () => {
          this._optimistic.set(l, r), u();
        });
      },
      onServiceResult: (m) => {
        m && typeof m.catch == "function" && m.catch(() => {
          this._optimistic.rollback();
        }), this._feedback.track(m);
      },
      onError: () => {
        this._optimistic.rollback(), this._feedback.triggerError();
      }
    };
    e != null && e.confirmation || this._optimistic.set(l, r), N(this, this.hass, e, t, n, h);
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), this._ticker.sync((e = this._config) == null ? void 0 : e.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._schedule.clear(), this._optimistic.clear(), this._ticker.clear();
  }
  setConfig(e) {
    if (!e.entity) throw new Error("Entity is required");
    this._config = {
      accent: "amber",
      secondary_info: "state",
      auto_color: !0,
      show_sparkline: !1,
      sparkline_layout: "background",
      sparkline_hours: 12,
      ...e
    }, this._sparkline.reset(), this._ticker.sync(this._config.secondary_info);
  }
  willUpdate(e) {
    var t, i;
    e.has("hass") && ((t = this._config) != null && t.entity) && this._optimistic.reconcile((i = this.hass) == null ? void 0 : i.states[this._config.entity]);
  }
  updated() {
    var e;
    this._schedule.syncSelects(this.shadowRoot), this._schedule.syncHaTimer(this.hass, (e = this._config) == null ? void 0 : e.timer_entity), !(!this.hass || !this._config || !this._config.show_sparkline) && this._sparkline.maybeFetch(
      this.hass,
      this._config.entity,
      this._config.sparkline_hours || 12
    );
  }
  getCardSize() {
    var e, t;
    return (e = this._config) != null && e.show_sparkline && ((t = this._config) == null ? void 0 : t.sparkline_layout) === "bottom" ? 2 : 1;
  }
  getGridOptions() {
    var e, t;
    return (e = this._config) != null && e.show_sparkline && ((t = this._config) == null ? void 0 : t.sparkline_layout) === "bottom" ? { columns: 6, rows: 2, min_columns: 6, min_rows: 2 } : { columns: 6, rows: 1, min_columns: 6, min_rows: 1 };
  }
  static getStubConfig() {
    return {
      type: "custom:matte-control-tile",
      entity: "light.main_living_room_light",
      name: "Main Light",
      secondary_info: "state"
    };
  }
  static getConfigForm() {
    return {
      schema: [
        { name: "entity", required: !0, selector: { entity: {} } },
        D(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Y("Appearance", "mdi:palette-outline", [
          D(
            {
              name: "accent",
              selector: {
                select: {
                  options: it,
                  mode: "dropdown"
                }
              }
            },
            { name: "auto_color", selector: { boolean: {} } }
          ),
          D(
            {
              name: "secondary_info",
              selector: {
                select: {
                  options: et,
                  mode: "dropdown"
                }
              }
            },
            { name: "show_schedule", selector: { boolean: {} } }
          ),
          zt()
        ]),
        Y("Sparkline", "mdi:chart-line", [
          { name: "show_sparkline", selector: { boolean: {} } },
          D(
            {
              name: "sparkline_layout",
              selector: {
                select: {
                  options: [
                    { value: "background", label: "Background (1 Row)" },
                    { value: "bottom", label: "Bottom (2 Rows)" },
                    { value: "right", label: "Right (Inline on Wide Tiles)" }
                  ],
                  mode: "dropdown"
                }
              }
            },
            {
              name: "sparkline_hours",
              selector: { number: { min: 1, max: 72, mode: "box" } }
            }
          )
        ]),
        He()
      ],
      computeLabel: Me({
        sparkline_layout: "Sparkline Layout",
        show_schedule: "Show Schedule Button",
        timer_entity: "Timer Entity (Optional)"
      }),
      computeHelper: Ne({
        show_sparkline: "Displays a subtle history curve for numeric sensors.",
        sparkline_layout: "Right automatically falls back to Background on narrow tiles.",
        sparkline_hours: "History lookback window (1–72 hours).",
        timer_entity: "Optional native HA timer.* helper (enable restore: true and use a timer.finished automation for cross-device scheduling). Leave blank for browser fallback."
      })
    };
  }
  _renderSparkSvg(e, t, i) {
    const n = i === "background", s = `${e} L 200 40 L 0 40 Z`, a = n ? "0.24" : "0.28", r = n ? "1.75" : "1.9", o = n ? "0.52" : "0.92", l = n ? "" : `filter:drop-shadow(0 0 4px color-mix(in srgb, ${t} 45%, transparent));`;
    return d`
      <svg viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true">
        ${Jt`
          <defs>
            <linearGradient id="mm-spark-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="${t}" stop-opacity="${a}"></stop>
              <stop offset="100%" stop-color="${t}" stop-opacity="0.02"></stop>
            </linearGradient>
          </defs>
          <path class="spark-area" d=${s} fill="url(#mm-spark-grad)"></path>
          <path
            class="spark-line"
            d=${e}
            fill="none"
            stroke=${t}
            stroke-width=${r}
            stroke-opacity=${o}
            stroke-linecap="round"
            stroke-linejoin="round"
            vector-effect="non-scaling-stroke"
            style=${l}
          ></path>
        `}
      </svg>
    `;
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const e = this.hass.states[this._config.entity];
    if (!e) return Ye(this._config.entity);
    const t = this._config.entity.split(".")[0], i = ct(e), n = !i && ["on", "playing", "unlocked", "open"].includes(e.state), s = i ? !1 : this._optimistic.value ?? n, a = this._optimistic.value === null ? e.state : t === "lock" ? s ? "unlocked" : "locked" : t === "cover" ? s ? "open" : "closed" : s ? "on" : "off", r = t === "lock" ? a === "locked" ? "green" : "red" : this._config.accent || "amber", o = k[r] || k.amber, l = i ? !1 : t === "lock" ? !0 : s, h = t === "sensor" && !i ? si(
      e,
      this._config.thresholds,
      this._config.auto_color !== !1
    ) : null, m = (h == null ? void 0 : h.level) === "warning" || (h == null ? void 0 : h.level) === "critical", u = s ? ls(he(o.hex, [245, 158, 11]), o.hex) : h && m ? ls(he(h.hex, [245, 158, 11]), h.hex) : "", p = h ? `background:${h.bg};color:${h.hex};${m ? `box-shadow:0 0 12px ${h.bg};` : ""}` : l ? `background:${o.bg};color:${o.hex};${s ? `box-shadow:0 0 12px ${o.bg};` : ""}` : "", g = !!this._config.show_sparkline, y = this._config.sparkline_layout || "background", b = g && y === "bottom", $ = g && y === "background", v = g && y === "right", x = g && !i && this._sparkline.points.length >= 2 ? Gs(this._sparkline.points, 200, 40, 5) : "", A = h ? h.hex : o.hex, E = g && this._sparkline.loading && !i && !x, F = e.attributes.unit_of_measurement || "", B = i ? "Unavailable" : t === "scene" ? "Activate" : F ? `${a}${F}` : a, R = this._config.secondary_info, q = Xe(e, R, B), C = R === "last-changed" || R === "last-updated", H = this._config.name || e.attributes.friendly_name || this._config.entity, U = w(this._effectiveTapAction()) || w(this._config.hold_action) || w(this._config.double_tap_action), Q = d`
      <div class="icon-circle" style=${p}>
        <ha-icon
          .icon=${this._config.icon || e.attributes.icon || "mdi:lightbulb"}
        ></ha-icon>
      </div>
      <div class="text">
        <div class="name" title=${H}>${H}</div>
        ${q ? d`<div
              class="state"
              title=${q}
              style=${`${s ? `color:${I(o.hex)};` : ""}${C ? "text-transform:none;" : ""}`}
            >
              ${q}
            </div>` : ""}
      </div>
    `;
    return d`
      <div
        class="tile ${b ? "spark-bottom" : ""} ${v ? "spark-right" : ""} ${U ? "interactive" : ""} ${i ? "unavailable" : ""} ${this._feedback.stateClass}"
        role=${U ? "button" : f}
        tabindex=${U ? "0" : f}
        aria-label=${`${H}: ${q || B}`}
        style=${u}
        @pointerdown=${this._gesture.onPointerDown}
        @pointermove=${this._gesture.onPointerMove}
        @pointerup=${this._gesture.onPointerUp}
        @pointercancel=${this._gesture.onPointerCancel}
        @click=${this._gesture.onClick}
        @contextmenu=${this._gesture.onContextMenu}
        @keydown=${this._gesture.onKeyDown}
      >
        ${this._feedback.renderConfirm()}
        ${b ? d`
              <div class="tile-header">${Q}</div>
              ${x ? d`<div class="spark-bottom-wrap">
                    ${this._renderSparkSvg(x, A, "bottom")}
                  </div>` : E ? d`<div class="spark-bottom-skeleton mm-shimmer" aria-hidden="true"></div>` : ""}
            ` : d`
              ${$ ? x ? d`<div class="spark-bg">
                      ${this._renderSparkSvg(x, A, "background")}
                    </div>` : E ? d`<div class="spark-bg-skeleton mm-shimmer" aria-hidden="true"></div>` : "" : ""}
              ${Q}
              ${v ? x ? d`<div class="spark-inline">
                      ${this._renderSparkSvg(x, A, "right")}
                    </div>` : E ? d`<div class="spark-inline-skeleton mm-shimmer" aria-hidden="true"></div>` : "" : ""}
            `}
        ${this._config.show_schedule && fs(t) ? this._schedule.renderButton({
      disabled: i,
      hass: this.hass,
      timerEntity: this._config.timer_entity,
      feedback: this._feedback,
      onOpen: () => this._schedule.openDialog({
        minutes: 30,
        action: s ? "turn_off" : "turn_on"
      })
    }) : f}
      </div>
      ${this._config.show_schedule && fs(t) ? this._schedule.renderDialog({
      hass: this.hass,
      entity: e,
      feedback: this._feedback,
      timerEntity: this._config.timer_entity,
      title: `Schedule ${H}`,
      actions: [
        { value: "turn_off", label: "Turn Off" },
        { value: "turn_on", label: "Turn On" },
        { value: "toggle", label: "Toggle" }
      ],
      onSubmit: ({ minutes: P, action: z }) => {
        const G = Rt(this.hass, this._config.timer_entity);
        if (G) {
          this._schedule.startHaTimer(this.hass, G, P, this._feedback);
          return;
        }
        const ie = z === "turn_on" ? "Turn on" : z === "toggle" ? "Toggle" : "Turn off";
        this._schedule.scheduleDelayed(
          P,
          ie,
          this._feedback,
          () => this.hass.callService(
            "homeassistant",
            z,
            {},
            { entity_id: this._config.entity }
          )
        );
      }
    }) : f}
    `;
  }
};
$i.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, $i.styles = [
  Ee,
  kt,
  me`
      :host {
        height: 100%;
        container-type: inline-size;
      }
      .tile {
        position: relative;
        overflow: hidden;
        height: 100%;
        min-height: 56px;
        box-sizing: border-box;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: 18px;
        padding: 7px 16px;
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: default;
        user-select: none;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) ease;
      }
      .tile.spark-bottom {
        flex-direction: column;
        align-items: stretch;
        justify-content: space-between;
        padding: 0;
        gap: 0;
        min-height: 112px;
      }
      .tile-header {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 16px 4px;
        min-width: 0;
        position: relative;
        z-index: 1;
      }
      .tile.interactive {
        cursor: pointer;
      }
      .tile.interactive:active {
        transform: scale(0.98);
      }
      .icon-circle {
        position: relative;
        z-index: 1;
        width: 40px;
        height: 40px;
        flex-shrink: 0;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--mm-icon-bg);
        color: var(--mm-icon-color);
        --mdc-icon-size: 20px;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .text {
        position: relative;
        z-index: 1;
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .name {
        font-size: 14px;
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.2;
      }
      .state {
        font-size: 12px;
        color: var(--mm-muted);
        text-transform: capitalize;
        line-height: 1.2;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        font-variant-numeric: tabular-nums;
        transition: color var(--mm-dur) ease;
      }
      .spark-bg {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 65%;
        pointer-events: none;
        z-index: 0;
        -webkit-mask-image: linear-gradient(
          to right,
          transparent 0%,
          rgba(0, 0, 0, 0.22) 22%,
          rgba(0, 0, 0, 0.72) 55%,
          rgba(0, 0, 0, 0.95) 100%
        );
        mask-image: linear-gradient(
          to right,
          transparent 0%,
          rgba(0, 0, 0, 0.22) 22%,
          rgba(0, 0, 0, 0.72) 55%,
          rgba(0, 0, 0, 0.95) 100%
        );
      }
      .spark-bg svg,
      .spark-bottom-wrap svg,
      .spark-inline svg {
        width: 100%;
        height: 100%;
        display: block;
      }
      .spark-bg-skeleton {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 3px;
        opacity: 0.5;
        pointer-events: none;
        z-index: 0;
      }
      .spark-bottom-wrap {
        width: 100%;
        height: 42px;
        flex-shrink: 0;
        pointer-events: none;
        display: block;
      }
      .spark-bottom-skeleton {
        height: 28px;
        margin: 4px 16px 10px;
        border-radius: 8px;
      }
      .spark-inline {
        width: 88px;
        height: 28px;
        flex-shrink: 0;
        pointer-events: none;
        position: relative;
        z-index: 1;
      }
      .spark-inline-skeleton {
        width: 88px;
        height: 18px;
        flex-shrink: 0;
        border-radius: 6px;
        position: relative;
        z-index: 1;
      }
      @container (max-width: 240px) {
        .tile.spark-right .spark-inline {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          width: auto;
          height: 65%;
          z-index: 0;
          -webkit-mask-image: linear-gradient(
            to right,
            transparent 0%,
            rgba(0, 0, 0, 0.22) 22%,
            rgba(0, 0, 0, 0.72) 55%,
            rgba(0, 0, 0, 0.95) 100%
          );
          mask-image: linear-gradient(
            to right,
            transparent 0%,
            rgba(0, 0, 0, 0.22) 22%,
            rgba(0, 0, 0, 0.72) 55%,
            rgba(0, 0, 0, 0.95) 100%
          );
        }
        .tile.spark-right .spark-inline .spark-line {
          stroke-opacity: 0.48;
          filter: none !important;
        }
        .tile.spark-right .spark-inline .spark-area {
          opacity: 0.75;
        }
        .tile.spark-right .spark-inline-skeleton {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          width: auto;
          height: 3px;
          border-radius: 0;
          opacity: 0.5;
          z-index: 0;
        }
      }
    `
];
let pn = $i;
we("matte-control-tile", pn);
const en = /* @__PURE__ */ new Set([
  "light",
  "switch",
  "fan",
  "input_boolean",
  "lock",
  "cover",
  "climate",
  "water_heater",
  "media_player",
  "vacuum",
  "valve",
  "siren",
  "humidifier"
]), gs = /* @__PURE__ */ new Set([
  "light",
  "switch",
  "fan",
  "input_boolean",
  "climate",
  "water_heater",
  "media_player",
  "siren",
  "humidifier"
]), Ua = /* @__PURE__ */ new Set([
  "on",
  "running",
  "active",
  "heating",
  "cooling",
  "open",
  "detected"
]);
function Zs(c) {
  const e = c.trim();
  if (!e) return "Unknown";
  const t = e.toLowerCase();
  if (t === "home") return "Home";
  if (t === "not_home") return "Away";
  if (t === "unknown") return "Unknown";
  const i = e.replace(/_/g, " ");
  return i.charAt(0).toUpperCase() + i.slice(1);
}
function _t(c) {
  const e = String(c.state ?? "").trim().toLowerCase();
  if (!e || e === "unavailable" || e === "unknown") return !1;
  switch (c.entity_id.split(".")[0]) {
    case "light":
    case "switch":
    case "fan":
    case "input_boolean":
    case "siren":
    case "humidifier":
    case "binary_sensor":
      return e === "on";
    case "valve":
      return e === "open" || e === "opening" || e === "on";
    case "lock":
      return e === "unlocked" || e === "unlocking" || e === "jammed";
    case "cover":
      return e === "open" || e === "opening";
    case "climate":
    case "water_heater":
      return e !== "off";
    case "media_player":
      return e === "playing" || e === "buffering";
    case "vacuum":
      return e === "cleaning" || e === "returning" || e === "error";
    case "alarm_control_panel":
      return e !== "disarmed";
    case "person":
      return e === "home";
    case "timer":
      return e === "active";
    case "sensor": {
      if (Ua.has(e)) return !0;
      const i = Number(e);
      return !Number.isNaN(i) && i > 0;
    }
    default:
      return e === "on" || e === "active" || e === "open" || e === "running";
  }
}
function Qs(c, e = k.blue.hex) {
  if (c) {
    const t = c.trim().toLowerCase();
    return t in k ? k[t].hex : Z(he(c, he(e, [96, 165, 250])));
  }
  return e;
}
function ke(c) {
  var s, a;
  const e = c.entity_id.split(".")[0], t = String(c.state ?? "").trim().toLowerCase(), i = String(((s = c.attributes) == null ? void 0 : s.device_class) ?? "").toLowerCase(), n = String(((a = c.attributes) == null ? void 0 : a.hvac_action) ?? "").toLowerCase();
  return e === "lock" && (t === "unlocked" || t === "jammed" || t === "unlocking") || e === "binary_sensor" && (Ki.has(i) || i === "battery") || e === "alarm_control_panel" && t === "triggered" || e === "vacuum" && t === "error" ? k.red.hex : e === "light" || e === "climate" && (t === "heat" || n === "heating") || e === "binary_sensor" && Kn.has(i) || e === "alarm_control_panel" ? k.amber.hex : e === "water_heater" || e === "fan" || e === "cover" || e === "vacuum" || e === "binary_sensor" && (jn.has(i) || i === "running") ? k.cyan.hex : e === "person" && t === "home" ? k.green.hex : k.blue.hex;
}
function _n(c) {
  const e = he(c, [96, 165, 250]);
  return `background:color-mix(in srgb, ${c} 16%, var(--mm-bg));border-color:${_(e, 0.48)};box-shadow:0 0 12px ${_(e, 0.22)};`;
}
function Js(c) {
  switch (c) {
    case "door":
      return "mdi:door-open";
    case "garage_door":
      return "mdi:garage-open";
    case "window":
      return "mdi:window-open-variant";
    case "opening":
      return "mdi:door-open";
    case "moisture":
      return "mdi:water-alert";
    case "smoke":
      return "mdi:smoke-detector-alert";
    case "gas":
      return "mdi:gas-cylinder";
    case "safety":
    case "tamper":
      return "mdi:shield-alert";
    case "problem":
      return "mdi:alert-circle";
    case "battery":
      return "mdi:battery-alert";
    case "motion":
      return "mdi:motion-sensor";
    case "occupancy":
    case "presence":
      return "mdi:home-account";
    case "running":
      return "mdi:play-circle-outline";
    default:
      return "mdi:circle-medium";
  }
}
function ea(c, e) {
  var r, o, l, h, m, u, p;
  const t = String(e ?? "").trim(), i = t.toLowerCase(), n = i.replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
  if (!t || i === "unknown" || i === "unavailable")
    return "mdi:map-marker-question-outline";
  if (i === "home") {
    const g = (l = (o = (r = c == null ? void 0 : c.states) == null ? void 0 : r["zone.home"]) == null ? void 0 : o.attributes) == null ? void 0 : l.icon;
    return typeof g == "string" && g.trim() ? g.trim() : "mdi:home";
  }
  if (i === "not_home")
    return "mdi:home-export-outline";
  const s = c == null ? void 0 : c.states;
  if (s) {
    const g = n ? s[`zone.${n}`] : void 0;
    if (typeof ((h = g == null ? void 0 : g.attributes) == null ? void 0 : h.icon) == "string" && g.attributes.icon.trim())
      return g.attributes.icon.trim();
    for (const y of Object.values(s)) {
      if (!((m = y == null ? void 0 : y.entity_id) != null && m.startsWith("zone."))) continue;
      const b = y.entity_id.slice(5).toLowerCase();
      if (String(((u = y.attributes) == null ? void 0 : u.friendly_name) || "").trim().toLowerCase() === i || b === i || n && b === n) {
        const v = (p = y.attributes) == null ? void 0 : p.icon;
        if (typeof v == "string" && v.trim()) return v.trim();
      }
    }
  }
  const a = c == null ? void 0 : c.areas;
  if (a) {
    const g = a[t] ?? (n ? a[n] : void 0);
    if (typeof (g == null ? void 0 : g.icon) == "string" && g.icon.trim())
      return g.icon.trim();
    for (const y of Object.values(a)) {
      if (!y) continue;
      const b = String(y.area_id || "").toLowerCase();
      if ((String(y.name || "").trim().toLowerCase() === i || b === i || n && b === n) && typeof y.icon == "string" && y.icon.trim())
        return y.icon.trim();
    }
  }
  return "mdi:map-marker";
}
const tn = {
  light: {
    label: "Lights On",
    singular: "Light",
    plural: "Lights",
    icon: "mdi:lightbulb-group",
    color: k.amber.hex,
    match: (c) => c.entity_id.startsWith("light.") && c.state === "on"
  },
  door: {
    label: "Doors Open",
    singular: "Door",
    plural: "Doors",
    icon: "mdi:door-open",
    color: k.amber.hex,
    match: (c) => {
      var e;
      return c.entity_id.startsWith("binary_sensor.") && ["door", "garage_door", "opening"].includes(
        String(((e = c.attributes) == null ? void 0 : e.device_class) || "").toLowerCase()
      ) && c.state === "on";
    }
  },
  window: {
    label: "Windows Open",
    singular: "Window",
    plural: "Windows",
    icon: "mdi:window-open-variant",
    color: k.amber.hex,
    match: (c) => {
      var e;
      return c.entity_id.startsWith("binary_sensor.") && String(((e = c.attributes) == null ? void 0 : e.device_class) || "").toLowerCase() === "window" && c.state === "on";
    }
  },
  lock: {
    label: "Locks Unlocked",
    singular: "Unlocked",
    plural: "Unlocked",
    icon: "mdi:lock-open-variant",
    color: k.red.hex,
    match: (c) => c.entity_id.startsWith("lock.") && ["unlocked", "jammed", "unlocking"].includes(String(c.state).toLowerCase())
  },
  climate: {
    label: "Climate Active",
    singular: "Climate",
    plural: "Climate",
    icon: "mdi:thermostat",
    color: k.amber.hex,
    match: (c) => c.entity_id.startsWith("climate.") && _t(c)
  },
  cover: {
    label: "Covers Open",
    singular: "Open",
    plural: "Open",
    icon: "mdi:blinds-open",
    color: k.cyan.hex,
    match: (c) => c.entity_id.startsWith("cover.") && _t(c)
  },
  media_player: {
    label: "Media Playing",
    singular: "Playing",
    plural: "Playing",
    icon: "mdi:play-circle-outline",
    color: k.blue.hex,
    match: (c) => c.entity_id.startsWith("media_player.") && _t(c)
  },
  person: {
    label: "People Home",
    singular: "Home",
    plural: "Home",
    icon: "mdi:account-group",
    color: k.green.hex,
    match: (c) => c.entity_id.startsWith("person.") && String(c.state).toLowerCase() === "home"
  }
}, ki = class ki extends ge {
  constructor() {
    super(), this._gestures = /* @__PURE__ */ new Map(), this._countMeta = /* @__PURE__ */ new Map(), this._feedback = new Pe(this), this._expandedFoundInRender = !1, this._expandedCountKey = null;
  }
  updated() {
    this._expandedCountKey !== null && !this._expandedFoundInRender && (this._expandedCountKey = null);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gestures.forEach((e) => e.clear()), this._gestures.clear(), this._countMeta.clear(), this._feedback.clear();
  }
  setConfig(e) {
    this._config = {
      ...e,
      entities: e.entities ?? [],
      active_only_entities: e.active_only_entities ?? [],
      count_domains: e.count_domains ?? [],
      count_pills: e.count_pills ?? [],
      exclude_entities: e.exclude_entities ?? [],
      layout: e.layout === "scroll" ? "scroll" : "wrap",
      align: e.align ?? "left",
      show_person_picture: e.show_person_picture ?? !1,
      hide_when_empty: e.hide_when_empty ?? !0
    }, this._expandedCountKey = null;
  }
  getCardSize() {
    return 1;
  }
  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 6 };
  }
  static getStubConfig() {
    return {
      type: "custom:matte-pill-bar",
      entities: ["sensor.living_room_temperature", "sensor.living_room_humidity"]
    };
  }
  static getConfigForm() {
    return {
      schema: [
        { name: "entities", selector: { entity: { multiple: !0 } } },
        { name: "active_only_entities", selector: { entity: { multiple: !0 } } },
        {
          name: "count_domains",
          selector: {
            select: {
              multiple: !0,
              mode: "dropdown",
              options: Object.keys(tn).map(
                (e) => ({ value: e, label: tn[e].label })
              )
            }
          }
        },
        Y("Auto-Count Filtering", "mdi:filter-outline", [
          { name: "exclude_entities", selector: { entity: { multiple: !0 } } },
          { name: "include_groups", selector: { boolean: {} } }
        ]),
        Y("Appearance", "mdi:palette-outline", [
          D(
            {
              name: "layout",
              selector: {
                select: {
                  mode: "dropdown",
                  options: [
                    { value: "wrap", label: "Wrap (Multiple Rows)" },
                    { value: "scroll", label: "Horizontal Scroll" }
                  ]
                }
              }
            },
            {
              name: "align",
              selector: {
                select: {
                  mode: "dropdown",
                  options: [
                    { value: "left", label: "Left" },
                    { value: "center", label: "Center" },
                    { value: "right", label: "Right" }
                  ]
                }
              }
            }
          ),
          { name: "show_person_picture", selector: { boolean: {} } },
          { name: "hide_when_empty", selector: { boolean: {} } },
          { name: "empty_text", selector: { text: {} } }
        ]),
        He()
      ],
      computeLabel: Me({
        entities: "Always-Visible Pills",
        active_only_entities: "Conditional Pills",
        count_domains: "Auto-Count Pills",
        exclude_entities: "Exclude from Auto-Count",
        include_groups: "Include Group Entities",
        layout: "Pill Layout",
        align: "Alignment",
        show_person_picture: "Show Person Avatars",
        hide_when_empty: "Hide Bar When Empty",
        empty_text: "Empty-State Text"
      }),
      computeHelper: Ne({
        entities: "Sensors, people, locks, and scenes shown at all times.",
        active_only_entities: "Shown only while active (domain-aware: on, open, unlocked, home, etc.).",
        count_domains: "Scans Home Assistant automatically and hides pills when the count is 0.",
        include_groups: "Off by default to prevent double-counting group entities.",
        show_person_picture: "Uses entity_picture with a status dot; falls back to the zone/area icon.",
        hide_when_empty: "Collapses the card to zero height when no pills are visible.",
        empty_text: "Shown when Hide Bar When Empty is turned off."
      })
    };
  }
  _resolvePersonLocationIcon(e) {
    return ea(this.hass, e);
  }
  _describe(e) {
    const t = e.entity_id.split(".")[0], i = String(e.attributes.device_class || "").toLowerCase(), n = e.attributes.friendly_name || e.entity_id, s = _t(e);
    if (t === "person")
      return {
        icon: this._resolvePersonLocationIcon(e.state),
        color: "var(--mm-icon-color)",
        text: n,
        sub: Zs(e.state)
      };
    if (t === "lock") {
      const a = e.state === "locked";
      return {
        icon: a ? "mdi:lock" : "mdi:lock-open-variant",
        color: a ? k.green.hex : k.red.hex,
        text: a ? "Locked" : "Unlocked"
      };
    }
    if (t === "scene")
      return {
        icon: e.attributes.icon || "mdi:palette",
        color: k.amber.hex,
        text: n
      };
    if (t === "sensor") {
      const a = Number(e.state), r = e.attributes.unit_of_measurement || "";
      return i === "temperature" ? {
        icon: "mdi:thermometer",
        color: k.amber.hex,
        text: `${Number.isNaN(a) ? e.state : a.toFixed(1)}${r}`
      } : i === "humidity" ? {
        icon: "mdi:water",
        color: k.blue.hex,
        text: `${Number.isNaN(a) ? e.state : Math.round(a)}${r}`
      } : i === "carbon_dioxide" || e.entity_id.includes("co2") ? Number.isNaN(a) ? {
        icon: "mdi:molecule-co2",
        color: "var(--mm-icon-color)",
        text: `CO₂ ${e.state}`
      } : { icon: "mdi:molecule-co2", color: a < 800 ? k.green.hex : a < 1200 ? k.amber.hex : k.red.hex, text: `CO₂ ${Math.round(a)} ppm` } : i === "volatile_organic_compounds" || i === "volatile_organic_compounds_parts" || e.entity_id.includes("tvoc") ? Number.isNaN(a) ? {
        icon: "mdi:weather-windy",
        color: "var(--mm-icon-color)",
        text: `TVOC ${e.state}`
      } : { icon: "mdi:weather-windy", color: "#2DD4BF", text: `TVOC ${Math.round(a)}` } : {
        icon: e.attributes.icon || "mdi:gauge",
        color: "var(--mm-icon-color)",
        text: `${e.state} ${r}`.trim()
      };
    }
    return t === "binary_sensor" ? {
      icon: e.attributes.icon || Js(i),
      color: s ? ke(e) : "var(--mm-icon-color)",
      text: n
    } : t === "climate" ? {
      icon: e.attributes.icon || "mdi:thermostat",
      color: s ? ke(e) : "var(--mm-icon-color)",
      text: n
    } : t === "water_heater" ? {
      icon: e.attributes.icon || "mdi:water-boiler",
      color: s ? ke(e) : "var(--mm-icon-color)",
      text: n
    } : t === "cover" ? {
      icon: e.attributes.icon || (s ? "mdi:blinds-open" : "mdi:blinds"),
      color: s ? ke(e) : "var(--mm-icon-color)",
      text: n
    } : t === "media_player" ? {
      icon: e.attributes.icon || (s ? "mdi:play-circle-outline" : "mdi:television"),
      color: s ? ke(e) : "var(--mm-icon-color)",
      text: n
    } : t === "alarm_control_panel" ? {
      icon: e.attributes.icon || (s ? "mdi:shield-alert" : "mdi:shield-check"),
      color: s ? ke(e) : k.green.hex,
      text: n
    } : t === "vacuum" ? {
      icon: e.attributes.icon || "mdi:robot-vacuum",
      color: s ? ke(e) : "var(--mm-icon-color)",
      text: n
    } : {
      icon: e.attributes.icon || "mdi:circle-medium",
      color: s ? ke(e) : "var(--mm-icon-color)",
      text: n
    };
  }
  _getAllScannableEntities() {
    const e = new Set(this._config.exclude_entities ?? []), t = this._config.include_groups === !0;
    return Object.values(this.hass.states).filter((i) => {
      var n;
      return !(!i || e.has(i.entity_id) || !t && Array.isArray((n = i.attributes) == null ? void 0 : n.entity_id));
    });
  }
  _collectCountPills() {
    var i;
    const e = [], t = this._getAllScannableEntities();
    for (const n of this._config.count_domains ?? []) {
      const s = tn[n];
      if (!s) continue;
      const a = t.filter((m) => s.match(m));
      if (a.length === 0) continue;
      const r = a.length, o = `${r} ${r === 1 ? s.singular : s.plural}`, l = a.map((m) => m.attributes.friendly_name || m.entity_id).join(", ");
      let h = s.color;
      n === "climate" && a.every(
        (m) => {
          var u;
          return String(m.state).toLowerCase() === "cool" || String(((u = m.attributes) == null ? void 0 : u.hvac_action) || "").toLowerCase() === "cooling";
        }
      ) && (h = k.blue.hex), e.push({
        key: `preset:${n}`,
        icon: s.icon,
        color: h,
        text: o,
        tooltip: `${o}: ${l}`,
        count: r,
        highlighted: !0,
        firstEntityId: (i = a[0]) == null ? void 0 : i.entity_id,
        matches: a
      });
    }
    return (this._config.count_pills ?? []).forEach((n, s) => {
      var p, g, y;
      let a;
      if (n.entities && n.entities.length > 0)
        a = n.entities.map((b) => this.hass.states[b]).filter((b) => !!b);
      else {
        const b = (p = n.domain) == null ? void 0 : p.trim().toLowerCase(), $ = (g = n.device_class) == null ? void 0 : g.trim().toLowerCase();
        a = t.filter((v) => {
          var x;
          return !(b && v.entity_id.split(".")[0] !== b || $ && String(((x = v.attributes) == null ? void 0 : x.device_class) || "").toLowerCase() !== $);
        });
      }
      const r = n.state !== void 0 ? String(n.state).trim().toLowerCase() : void 0, o = a.filter(
        (b) => r !== void 0 ? String(b.state ?? "").trim().toLowerCase() === r : _t(b)
      );
      if (o.length === 0 && n.hide_when_zero !== !1) return;
      const l = o.length, h = n.name ? `${l} ${n.name}` : `${l} Active`, m = o.map((b) => b.attributes.friendly_name || b.entity_id).join(", "), u = o.length > 0 ? ke(o[0]) : k.blue.hex;
      e.push({
        key: `custom:${s}`,
        icon: n.icon || "mdi:counter",
        color: Qs(n.color, u),
        text: h,
        tooltip: o.length > 0 ? `${h}: ${m}` : h,
        count: l,
        highlighted: l > 0,
        firstEntityId: (y = o[0]) == null ? void 0 : y.entity_id,
        tapAction: n.tap_action,
        matches: o
      });
    }), e;
  }
  _getGesture(e) {
    let t = this._gestures.get(e);
    return t || (t = new Ae({
      onTap: () => {
        var i;
        !this.hass || !this._config || (w(this._config.tap_action) ? N(
          this,
          this.hass,
          this._config.tap_action,
          e,
          "light",
          this._feedback.actionCallbacks
        ) : ((i = this.hass.states[e]) == null ? void 0 : i.state) === "unavailable" && N(this, this.hass, { action: "more-info" }, e, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || !w(this._config.hold_action) || N(
          this,
          this.hass,
          this._config.hold_action,
          e,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || !w(this._config.double_tap_action) || N(
          this,
          this.hass,
          this._config.double_tap_action,
          e,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => {
        var i, n, s;
        return w((i = this._config) == null ? void 0 : i.tap_action) || ((s = (n = this.hass) == null ? void 0 : n.states[e]) == null ? void 0 : s.state) === "unavailable";
      },
      hasHold: () => {
        var i;
        return w((i = this._config) == null ? void 0 : i.hold_action);
      },
      hasDoubleTap: () => {
        var i;
        return w((i = this._config) == null ? void 0 : i.double_tap_action);
      }
    }), this._gestures.set(e, t)), t;
  }
  _getCountGesture(e) {
    const t = `count:${e.key}`;
    this._countMeta.set(t, {
      key: e.key,
      tapAction: e.tapAction,
      entityId: e.firstEntityId,
      matchCount: e.matches.length
    });
    let i = this._gestures.get(t);
    return i || (i = new Ae({
      onTap: () => {
        if (!this.hass || !this._config) return;
        const n = this._countMeta.get(t), s = (n == null ? void 0 : n.tapAction) ?? this._config.tap_action;
        w(s) ? N(
          this,
          this.hass,
          s,
          n == null ? void 0 : n.entityId,
          "light",
          this._feedback.actionCallbacks
        ) : (s == null ? void 0 : s.action) !== "none" && n && n.matchCount > 0 && (L(this, "selection"), this._expandedCountKey = this._expandedCountKey === n.key ? null : n.key);
      },
      onHold: () => {
        if (!this.hass || !this._config || !w(this._config.hold_action)) return;
        const n = this._countMeta.get(t);
        N(
          this,
          this.hass,
          this._config.hold_action,
          n == null ? void 0 : n.entityId,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        if (!this.hass || !this._config || !w(this._config.double_tap_action)) return;
        const n = this._countMeta.get(t);
        N(
          this,
          this.hass,
          this._config.double_tap_action,
          n == null ? void 0 : n.entityId,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => {
        var a;
        const n = this._countMeta.get(t), s = (n == null ? void 0 : n.tapAction) ?? ((a = this._config) == null ? void 0 : a.tap_action);
        return w(s) || !!((s == null ? void 0 : s.action) !== "none" && n && n.matchCount > 0);
      },
      hasHold: () => {
        var n;
        return w((n = this._config) == null ? void 0 : n.hold_action);
      },
      hasDoubleTap: () => {
        var n;
        return w((n = this._config) == null ? void 0 : n.double_tap_action);
      }
    }), this._gestures.set(t, i)), i;
  }
  _handleDrawerEntityTap(e) {
    const t = e.entity_id.split(".")[0];
    en.has(t) ? (L(this, "light"), this._feedback.run(() => Ks(this.hass, e.entity_id))) : (L(this, "light"), je(this, e.entity_id));
  }
  _getBulkAction(e) {
    const t = e.filter(
      (s) => en.has(s.entity_id.split(".")[0])
    );
    if (t.length < 2) return null;
    const i = new Set(t.map((s) => s.entity_id.split(".")[0]));
    if (i.size === 1) {
      const s = [...i][0];
      if (s === "lock") {
        const a = t.filter((o) => o.state !== "locked");
        if (a.length < 2) return null;
        const r = a.map((o) => o.entity_id);
        return {
          label: "Lock all",
          icon: "mdi:lock",
          run: () => this._feedback.callService(this.hass, "lock", "lock", {}, void 0, {
            entity_id: r
          })
        };
      }
      if (s === "cover") {
        const a = t.filter((o) => o.state !== "closed");
        if (a.length < 2) return null;
        const r = a.map((o) => o.entity_id);
        return {
          label: "Close all",
          icon: "mdi:blinds",
          run: () => this._feedback.callService(this.hass, "cover", "close_cover", {}, void 0, {
            entity_id: r
          })
        };
      }
      if (s === "valve") {
        const a = t.filter((o) => o.state !== "closed");
        if (a.length < 2) return null;
        const r = a.map((o) => o.entity_id);
        return {
          label: "Close all",
          icon: "mdi:valve-closed",
          run: () => this._feedback.callService(this.hass, "valve", "close_valve", {}, void 0, {
            entity_id: r
          })
        };
      }
      if (s === "vacuum") {
        const a = t.filter((o) => o.state !== "docked");
        if (a.length < 2) return null;
        const r = a.map((o) => o.entity_id);
        return {
          label: "Dock all",
          icon: "mdi:home",
          run: () => this._feedback.callService(this.hass, "vacuum", "return_to_base", {}, void 0, {
            entity_id: r
          })
        };
      }
      if (gs.has(s)) {
        const a = t.filter((o) => o.state !== "off" && o.state !== "idle" && o.state !== "standby");
        if (a.length < 2) return null;
        const r = a.map((o) => o.entity_id);
        return {
          label: "Turn all off",
          icon: s === "light" ? "mdi:lightbulb-off-outline" : "mdi:power",
          run: () => this._feedback.callService(this.hass, s, "turn_off", {}, void 0, {
            entity_id: r
          })
        };
      }
    }
    const n = t.filter(
      (s) => gs.has(s.entity_id.split(".")[0]) && s.state !== "off" && s.state !== "idle" && s.state !== "standby"
    );
    if (n.length >= 2) {
      const s = n.map((a) => a.entity_id);
      return {
        label: "Turn all off",
        icon: "mdi:power",
        run: () => this._feedback.callService(this.hass, "homeassistant", "turn_off", {}, void 0, {
          entity_id: s
        })
      };
    }
    return null;
  }
  _renderCountDrawer(e) {
    const t = this._getBulkAction(e.matches), i = he(e.color, [96, 165, 250]), n = `background:${_(i, 0.16)};border-color:${_(i, 0.45)};color:${I(e.color)};`;
    return d`
      <div class="drawer" role="region" aria-label=${`${e.text} entities`}>
        ${e.matches.map((s) => {
      const a = this._describe(s), r = s.entity_id.split(".")[0], o = en.has(r), l = s.attributes.friendly_name || s.entity_id;
      return d`
            <button
              type="button"
              class="drawer-chip"
              title=${o ? `Toggle ${l} (right-click for details)` : `View ${l}`}
              @click=${() => this._handleDrawerEntityTap(s)}
              @contextmenu=${(h) => {
        h.preventDefault(), L(this, "light"), je(this, s.entity_id);
      }}
            >
              <ha-icon
                .icon=${a.icon}
                style="color:${I(ke(s))};"
              ></ha-icon>
              <span>${l}</span>
            </button>
          `;
    })}
        ${t ? d`
              <button
                type="button"
                class="drawer-chip bulk"
                style=${n}
                @click=${() => {
      L(this, "medium"), t.run();
    }}
              >
                <ha-icon .icon=${t.icon}></ha-icon>
                <span>${t.label}</span>
              </button>
            ` : f}
      </div>
    `;
  }
  _renderPersonLeading(e, t, i) {
    const n = this._config.show_person_picture && e.entity_id.startsWith("person.") && typeof e.attributes.entity_picture == "string" && e.attributes.entity_picture.trim() ? e.attributes.entity_picture.trim() : null;
    if (!n)
      return d`<ha-icon .icon=${t} style="color:${i};"></ha-icon>`;
    const s = String(e.state ?? "").trim().toLowerCase(), a = s === "home" ? k.green.hex : s === "not_home" || s === "unknown" || s === "unavailable" || !s ? "var(--mm-subtle)" : k.blue.hex, r = e.attributes.friendly_name || e.entity_id;
    return d`
      <span class="avatar-wrap">
        <img class="person-avatar" src=${n} alt=${r} />
        <span class="avatar-dot" style="background:${a};"></span>
      </span>
    `;
  }
  _renderPill(e, t, i, n, s, a, r) {
    const o = this._getGesture(e.entity_id), l = e.state === "unavailable", h = w(this._config.tap_action) || w(this._config.hold_action) || w(this._config.double_tap_action) || l, m = e.attributes.friendly_name || e.entity_id, u = a ? `${m}: ${a}` : s === m ? m : `${m}: ${s}`;
    return d`
      <div
        class="${t} ${h ? "interactive" : ""}"
        style=${r ?? f}
        role=${h ? "button" : f}
        tabindex=${h ? "0" : f}
        aria-label=${u}
        title=${u}
        @pointerdown=${o.onPointerDown}
        @pointermove=${o.onPointerMove}
        @pointercancel=${o.onPointerCancel}
        @pointerup=${o.onPointerUp}
        @click=${o.onClick}
        @contextmenu=${o.onContextMenu}
        @keydown=${o.onKeyDown}
      >
        ${this._renderPersonLeading(e, i, n)}
        <span class="pill-text">${s}${a ? d`<span class="pill-sub"> · ${a}</span>` : f}</span>
      </div>
    `;
  }
  _renderCountPill(e) {
    const t = this._getCountGesture(e), i = e.tapAction ?? this._config.tap_action, n = (i == null ? void 0 : i.action) !== "none" && !w(i) && e.matches.length > 0, s = n && this._expandedCountKey === e.key, a = w(i) || n || w(this._config.hold_action) || w(this._config.double_tap_action), r = e.highlighted ? _n(e.color) : f, o = e.highlighted ? I(e.color) : "var(--mm-icon-color)";
    return d`
      <div
        class="pill ${e.highlighted ? "highlight" : ""} ${a ? "interactive" : ""}"
        style=${r}
        role=${a ? "button" : f}
        tabindex=${a ? "0" : f}
        aria-expanded=${n ? s ? "true" : "false" : f}
        aria-label=${e.tooltip}
        title=${e.tooltip}
        @pointerdown=${t.onPointerDown}
        @pointermove=${t.onPointerMove}
        @pointercancel=${t.onPointerCancel}
        @pointerup=${t.onPointerUp}
        @click=${t.onClick}
        @contextmenu=${t.onContextMenu}
        @keydown=${t.onKeyDown}
      >
        <ha-icon .icon=${e.icon} style="color:${o};"></ha-icon>
        <span class="pill-text">${e.text}</span>
        ${n ? d`<ha-icon
              class="pill-chevron ${s ? "open" : ""}"
              icon="mdi:chevron-down"
            ></ha-icon>` : f}
      </div>
    `;
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const e = (this._config.entities || []).map((r) => this.hass.states[r]).filter((r) => !!r), t = this._collectCountPills(), i = (this._config.active_only_entities || []).map((r) => this.hass.states[r]).filter((r) => !!(r && _t(r))), n = e.length + t.length + i.length, s = [
      "row",
      this._config.layout === "scroll" ? "scroll" : "",
      this._config.align === "center" ? "align-center" : this._config.align === "right" ? "align-right" : "",
      this._feedback.stateClass
    ].filter(Boolean).join(" ");
    if (this._expandedFoundInRender = !1, n === 0) {
      if (this._config.hide_when_empty !== !1)
        return this.toggleAttribute("hidden", !0), d``;
      this.toggleAttribute("hidden", !1);
      const r = this._config.empty_text || "All clear";
      return d`
        <div class=${s}>
          <div class="pill" aria-label=${r} title=${r}>
            <ha-icon icon="mdi:check-circle-outline" style="color:${k.green.hex};"></ha-icon>
            <span class="pill-text">${r}</span>
          </div>
        </div>
      `;
    }
    this.toggleAttribute("hidden", !1);
    const a = this._expandedCountKey ? t.find((r) => {
      const o = r.tapAction ?? this._config.tap_action;
      return r.key === this._expandedCountKey && (o == null ? void 0 : o.action) !== "none" && !w(o) && r.matches.length > 0;
    }) : void 0;
    return this._expandedFoundInRender = !!a, d`
      <div style="position:relative;">
        ${this._feedback.renderConfirm()}
        <div class=${s}>
          ${e.map((r) => {
      const o = r.state === "unavailable", l = o ? {
        icon: r.attributes.icon || "mdi:alert-circle-outline",
        color: "var(--mm-subtle)",
        text: r.attributes.friendly_name || r.entity_id
      } : this._describe(r);
      return this._renderPill(
        r,
        `pill ${o ? "unavailable" : ""}`,
        l.icon,
        l.color,
        l.text,
        l.sub
      );
    })}
          ${t.map((r) => this._renderCountPill(r))}
          ${i.map((r) => {
      const o = this._describe(r), l = ke(r);
      return this._renderPill(
        r,
        "pill highlight",
        o.icon,
        I(l),
        o.text,
        o.sub,
        _n(l)
      );
    })}
        </div>
        ${a ? this._renderCountDrawer(a) : f}
      </div>
    `;
  }
};
ki.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _expandedCountKey: { state: !0 }
}, ki.styles = [
  Ee,
  me`
      :host {
        height: auto;
      }
      :host([hidden]) {
        display: none !important;
      }
      .row {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
        padding: 2px 0;
      }
      .row.scroll {
        flex-wrap: nowrap;
        overflow-x: auto;
        scrollbar-width: none;
        -webkit-overflow-scrolling: touch;
        padding: 4px 2px;
      }
      .row.scroll::-webkit-scrollbar {
        display: none;
      }
      .row.align-center {
        justify-content: center;
        justify-content: safe center;
      }
      .row.align-right {
        justify-content: flex-end;
        justify-content: safe flex-end;
      }
      .pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 36px;
        max-width: 100%;
        box-sizing: border-box;
        padding: 0 13px;
        border-radius: var(--mm-radius-pill);
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        color: var(--mm-text);
        font-size: 13px;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        flex-shrink: 0;
        cursor: default;
        user-select: none;
        --mdc-icon-size: 16px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .pill.interactive {
        cursor: pointer;
      }
      .pill.interactive:active {
        transform: scale(0.96);
      }
      .pill:focus-visible {
        outline: none;
        box-shadow: var(--mm-focus-ring);
      }
      .pill ha-icon {
        flex-shrink: 0;
        transition:
          color var(--mm-dur) var(--mm-ease),
          filter var(--mm-dur-glow) var(--mm-ease);
      }
      .pill-text {
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .pill-sub {
        color: var(--mm-muted);
        font-weight: 400;
      }
      .pill-chevron {
        --mdc-icon-size: 14px;
        opacity: 0.72;
        margin-right: -3px;
        transition: transform var(--mm-dur-fast) var(--mm-ease);
      }
      .pill-chevron.open {
        transform: rotate(180deg);
      }
      .pill.highlight {
        background: color-mix(in srgb, #60a5fa 16%, var(--mm-bg));
        border-color: rgba(96, 165, 250, 0.48);
        color: var(--mm-text);
        box-shadow: 0 0 12px rgba(96, 165, 250, 0.22);
      }
      .avatar-wrap {
        position: relative;
        width: 22px;
        height: 22px;
        flex-shrink: 0;
        margin-left: -4px;
      }
      .person-avatar {
        width: 22px;
        height: 22px;
        border-radius: 50%;
        object-fit: cover;
        display: block;
        border: 1px solid var(--mm-border);
        box-sizing: border-box;
      }
      .avatar-dot {
        position: absolute;
        right: -1px;
        bottom: -1px;
        width: 7px;
        height: 7px;
        border-radius: 50%;
        border: 1.5px solid var(--mm-bg);
        box-sizing: border-box;
      }
      .drawer {
        margin-top: 8px;
        padding: 8px;
        border-radius: 14px;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        animation: mm-fade-in 0.16s var(--mm-ease);
      }
      .drawer-chip {
        appearance: none;
        font-family: inherit;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        height: 30px;
        max-width: 100%;
        padding: 0 10px;
        border-radius: var(--mm-radius-pill);
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-text);
        font-size: 12px;
        font-weight: 500;
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
        --mdc-icon-size: 14px;
        transition:
          background var(--mm-dur-fast) var(--mm-ease),
          border-color var(--mm-dur-fast) var(--mm-ease),
          color var(--mm-dur-fast) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .drawer-chip:active {
        transform: scale(0.95);
      }
      .drawer-chip span {
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .drawer-chip.bulk {
        font-weight: 600;
      }
    `
];
let fn = ki;
we("matte-pill-bar", fn);
const Si = class Si extends ge {
  constructor() {
    super(...arguments), this._feedback = new Pe(this), this._gesture = new Ae({
      onTap: () => {
        const e = this._effectiveTapAction();
        !this.hass || !this._config || !w(e) || N(
          this,
          this.hass,
          e,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onHold: () => {
        !this.hass || !this._config || !w(this._config.hold_action) || N(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || !w(this._config.double_tap_action) || N(
          this,
          this.hass,
          this._config.double_tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => w(this._effectiveTapAction()),
      hasHold: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    });
  }
  _effectiveTapAction() {
    if (this._config)
      return this._config.tap_action !== void 0 ? this._config.tap_action : { action: "more-info" };
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear();
  }
  setConfig(e) {
    if (!e.entity) throw new Error("Entity is required");
    this._config = {
      highlight_when_active: !1,
      show_entity_picture: !1,
      ...e
    };
  }
  static getStubConfig() {
    return {
      type: "custom:matte-pill-badge",
      entity: "sensor.living_room_temperature"
    };
  }
  static getConfigForm() {
    return {
      schema: [
        { name: "entity", required: !0, selector: { entity: {} } },
        D(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Y("Appearance", "mdi:palette-outline", [
          {
            name: "color",
            selector: {
              select: {
                options: it,
                custom_value: !0,
                mode: "dropdown"
              }
            }
          },
          D(
            { name: "highlight_when_active", selector: { boolean: {} } },
            { name: "show_entity_picture", selector: { boolean: {} } }
          )
        ]),
        He()
      ],
      computeLabel: Me({
        color: "Icon / Highlight Color",
        highlight_when_active: "Highlight When Active",
        show_entity_picture: "Show Entity Picture"
      }),
      computeHelper: Ne({
        color: "Pick an accent name or enter a custom hex color.",
        highlight_when_active: "Adds a tinted border and glow while the entity is active.",
        show_entity_picture: "Displays circular entity_picture avatar on person entities.",
        tap_action: "Defaults to More Info if not set."
      })
    };
  }
  _describe(e) {
    var r, o;
    const t = e.entity_id.split(".")[0], i = String(((r = e.attributes) == null ? void 0 : r.device_class) || "").toLowerCase(), n = (o = this._config.name) == null ? void 0 : o.trim(), s = n || e.attributes.friendly_name || e.entity_id, a = _t(e);
    if (t === "person")
      return {
        icon: ea(this.hass, e.state),
        color: "var(--mm-icon-color)",
        text: s,
        sub: Zs(e.state)
      };
    if (t === "lock") {
      const l = e.state === "locked";
      return {
        icon: l ? "mdi:lock" : "mdi:lock-open-variant",
        color: l ? k.green.hex : k.red.hex,
        text: n || (l ? "Locked" : "Unlocked"),
        sub: n ? l ? "Locked" : "Unlocked" : void 0
      };
    }
    if (t === "scene")
      return {
        icon: e.attributes.icon || "mdi:palette",
        color: k.amber.hex,
        text: s
      };
    if (t === "sensor") {
      const l = Number(e.state), h = e.attributes.unit_of_measurement || "";
      let m = e.attributes.icon || "mdi:gauge", u = "var(--mm-icon-color)", p = `${e.state} ${h}`.trim();
      return i === "temperature" ? (m = "mdi:thermometer", u = k.amber.hex, p = `${Number.isNaN(l) ? e.state : l.toFixed(1)}${h}`) : i === "humidity" ? (m = "mdi:water", u = k.blue.hex, p = `${Number.isNaN(l) ? e.state : Math.round(l)}${h}`) : i === "carbon_dioxide" || e.entity_id.includes("co2") ? (m = "mdi:molecule-co2", u = Number.isNaN(l) ? "var(--mm-icon-color)" : l < 800 ? k.green.hex : l < 1200 ? k.amber.hex : k.red.hex, p = Number.isNaN(l) ? `CO₂ ${e.state}` : `CO₂ ${Math.round(l)} ppm`) : (i === "volatile_organic_compounds" || i === "volatile_organic_compounds_parts" || e.entity_id.includes("tvoc")) && (m = "mdi:weather-windy", u = "#2DD4BF", p = Number.isNaN(l) ? `TVOC ${e.state}` : `TVOC ${Math.round(l)}`), n ? { icon: m, color: u, text: n, sub: p } : { icon: m, color: u, text: p };
    }
    return t === "binary_sensor" ? {
      icon: e.attributes.icon || Js(i),
      color: a ? ke(e) : "var(--mm-icon-color)",
      text: s
    } : t === "climate" ? {
      icon: e.attributes.icon || "mdi:thermostat",
      color: a ? ke(e) : "var(--mm-icon-color)",
      text: s
    } : t === "water_heater" ? {
      icon: e.attributes.icon || "mdi:water-boiler",
      color: a ? ke(e) : "var(--mm-icon-color)",
      text: s
    } : t === "cover" ? {
      icon: e.attributes.icon || (a ? "mdi:blinds-open" : "mdi:blinds"),
      color: a ? ke(e) : "var(--mm-icon-color)",
      text: s
    } : t === "media_player" ? {
      icon: e.attributes.icon || (a ? "mdi:play-circle-outline" : "mdi:television"),
      color: a ? ke(e) : "var(--mm-icon-color)",
      text: s
    } : t === "alarm_control_panel" ? {
      icon: e.attributes.icon || (a ? "mdi:shield-alert" : "mdi:shield-check"),
      color: a ? ke(e) : k.green.hex,
      text: s
    } : t === "vacuum" ? {
      icon: e.attributes.icon || "mdi:robot-vacuum",
      color: a ? ke(e) : "var(--mm-icon-color)",
      text: s
    } : {
      icon: e.attributes.icon || "mdi:circle-medium",
      color: a ? ke(e) : "var(--mm-icon-color)",
      text: s
    };
  }
  render() {
    var $, v, x, A, E;
    if (!this.hass || !this._config) return d``;
    const e = this.hass.states[this._config.entity];
    if (!e)
      return d`
        <div class="pill missing" title=${`Entity not found: ${this._config.entity}`}>
          <ha-icon .icon=${"mdi:alert-circle-outline"} style="color:var(--mm-subtle);"></ha-icon>
          <span class="pill-text">${this._config.entity}</span>
        </div>
      `;
    const t = e.state === "unavailable" || e.state === "unknown", i = t ? {
      icon: e.attributes.icon || "mdi:alert-circle-outline",
      color: "var(--mm-subtle)",
      text: (($ = this._config.name) == null ? void 0 : $.trim()) || e.attributes.friendly_name || e.entity_id,
      sub: void 0
    } : this._describe(e), n = ((v = this._config.icon) == null ? void 0 : v.trim()) || i.icon, s = !t && _t(e), a = (x = this._config.color) != null && x.trim() ? Qs(this._config.color, k.blue.hex) : void 0, r = !!this._config.highlight_when_active && s, o = a || ke(e), l = t ? "var(--mm-subtle)" : r ? I(o) : a || i.color, h = r ? _n(o) : f, m = e.entity_id.split(".")[0], u = this._config.show_entity_picture && m === "person" && !t && typeof ((A = e.attributes) == null ? void 0 : A.entity_picture) == "string" && e.attributes.entity_picture.trim() ? e.attributes.entity_picture.trim() : void 0, p = String(e.state).toLowerCase() === "home" ? k.green.hex : String(e.state).toLowerCase() === "not_home" ? "var(--mm-subtle)" : k.blue.hex, g = w(this._effectiveTapAction()) || w(this._config.hold_action) || w(this._config.double_tap_action), y = ((E = this._config.name) == null ? void 0 : E.trim()) || e.attributes.friendly_name || e.entity_id, b = i.sub ? `${y}: ${i.sub}` : i.text === y ? y : `${y}: ${i.text}`;
    return d`
      <div
        class="pill ${t ? "unavailable" : ""} ${u ? "has-avatar" : ""} ${g ? "interactive" : ""} ${this._feedback.stateClass}"
        style=${h}
        role=${g ? "button" : f}
        tabindex=${g ? "0" : f}
        aria-label=${b}
        title=${b}
        @pointerdown=${this._gesture.onPointerDown}
        @pointermove=${this._gesture.onPointerMove}
        @pointercancel=${this._gesture.onPointerCancel}
        @pointerup=${this._gesture.onPointerUp}
        @click=${this._gesture.onClick}
        @contextmenu=${this._gesture.onContextMenu}
        @keydown=${this._gesture.onKeyDown}
      >
        ${this._feedback.renderConfirm()}
        ${u ? d`
              <span class="pill-avatar-wrap">
                <img class="pill-avatar" src=${u} alt="" />
                <span class="pill-avatar-dot" style="background:${p};"></span>
              </span>
            ` : d`<ha-icon .icon=${n} style="color:${l};"></ha-icon>`}
        <span class="pill-text"
          >${i.text}${i.sub ? d`<span class="pill-sub"> · ${i.sub}</span>` : f}</span
        >
      </div>
    `;
  }
};
Si.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, Si.styles = [
  Ee,
  me`
      :host {
        display: inline-block;
        width: auto;
        height: auto;
        max-width: 100%;
      }
      .pill {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 36px;
        max-width: 100%;
        box-sizing: border-box;
        padding: 0 13px;
        border-radius: var(--mm-radius-pill);
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        color: var(--mm-text);
        font-size: 13px;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        cursor: default;
        user-select: none;
        --mdc-icon-size: 16px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .pill.interactive {
        cursor: pointer;
      }
      .pill.interactive:active {
        transform: scale(0.96);
      }
      .pill:focus-visible {
        outline: none;
        box-shadow: var(--mm-focus-ring);
      }
      .pill.missing {
        border-style: dashed;
        color: var(--mm-muted);
      }
      .pill.has-avatar {
        padding-left: 7px;
      }
      .pill ha-icon {
        flex-shrink: 0;
        transition:
          color var(--mm-dur) var(--mm-ease),
          filter var(--mm-dur-glow) var(--mm-ease);
      }
      .pill-avatar-wrap {
        position: relative;
        width: 22px;
        height: 22px;
        flex-shrink: 0;
      }
      .pill-avatar {
        width: 22px;
        height: 22px;
        border-radius: 50%;
        object-fit: cover;
        display: block;
        border: 1px solid var(--mm-border);
      }
      .pill-avatar-dot {
        position: absolute;
        right: -1px;
        bottom: -1px;
        width: 7px;
        height: 7px;
        border-radius: 50%;
        border: 1.5px solid var(--mm-bg);
        box-sizing: border-box;
      }
      .pill-text {
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .pill-sub {
        color: var(--mm-muted);
        font-weight: 400;
      }
    `
];
let gn = Si;
we("matte-pill-badge", gn);
const Ti = class Ti extends ge {
  constructor() {
    super(...arguments), this._gestures = /* @__PURE__ */ new Map(), this._feedback = new Pe(this);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gestures.forEach((e) => e.clear()), this._gestures.clear(), this._feedback.clear();
  }
  setConfig(e) {
    this._config = {
      auto_color: !0,
      ...e,
      entities: e.entities ?? []
    };
  }
  getCardSize() {
    return 1;
  }
  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 12 };
  }
  static getStubConfig() {
    return {
      type: "custom:matte-summary-bar",
      entities: [
        "sensor.living_room_temperature",
        "sensor.living_room_humidity",
        "sensor.living_room_airq_co2",
        "sensor.ups_battery"
      ]
    };
  }
  static getConfigForm() {
    return {
      schema: [
        {
          name: "entities",
          required: !0,
          selector: { entity: { multiple: !0 } }
        },
        Y("Appearance", "mdi:palette-outline", [
          { name: "auto_color", selector: { boolean: {} } }
        ]),
        He()
      ],
      computeLabel: Me({
        entities: "Summary Metrics"
      }),
      computeHelper: Ne({
        entities: "Pick 2–4 sensors for equal hairline-divided columns."
      })
    };
  }
  _getGesture(e) {
    let t = this._gestures.get(e);
    return t || (t = new Ae({
      onTap: () => {
        var i;
        !this.hass || !this._config || (w(this._config.tap_action) ? N(
          this,
          this.hass,
          this._config.tap_action,
          e,
          "light",
          this._feedback.actionCallbacks
        ) : ((i = this.hass.states[e]) == null ? void 0 : i.state) === "unavailable" && N(this, this.hass, { action: "more-info" }, e, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || !w(this._config.hold_action) || N(
          this,
          this.hass,
          this._config.hold_action,
          e,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || !w(this._config.double_tap_action) || N(
          this,
          this.hass,
          this._config.double_tap_action,
          e,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => {
        var i, n, s;
        return w((i = this._config) == null ? void 0 : i.tap_action) || ((s = (n = this.hass) == null ? void 0 : n.states[e]) == null ? void 0 : s.state) === "unavailable";
      },
      hasHold: () => {
        var i;
        return w((i = this._config) == null ? void 0 : i.hold_action);
      },
      hasDoubleTap: () => {
        var i;
        return w((i = this._config) == null ? void 0 : i.double_tap_action);
      }
    }), this._gestures.set(e, t)), t;
  }
  _renderCell(e) {
    var p;
    const t = e.attributes.device_class, i = e.state === "unavailable", n = Number(e.state), s = e.attributes.unit_of_measurement || "";
    let a = d`<ha-icon
      .icon=${e.attributes.icon || "mdi:gauge"}
    ></ha-icon>`, r = i ? "Unavailable" : `${e.state}${s}`;
    if (t === "temperature")
      a = d`<ha-icon icon="mdi:thermometer"></ha-icon>`, r = i ? "Unavailable" : `${Number.isNaN(n) ? e.state : n.toFixed(1)}${s || "°C"}`;
    else if (t === "humidity")
      a = d`<ha-icon icon="mdi:water"></ha-icon>`, r = i ? "Unavailable" : `${Number.isNaN(n) ? e.state : Math.round(n)}%`;
    else if (t === "carbon_dioxide" || e.entity_id.includes("co2"))
      a = d`CO₂`, r = i ? "Unavailable" : `${Number.isNaN(n) ? e.state : Math.round(n)}`;
    else if (t === "battery" || e.entity_id.includes("charge_level")) {
      const g = Number.isNaN(n) ? 0 : Math.min(100, Math.max(0, Math.round(n))), y = Math.round(g / 10) * 10, b = i || Number.isNaN(n) ? "mdi:battery-outline" : y >= 100 ? "mdi:battery" : y <= 0 ? "mdi:battery-outline" : `mdi:battery-${y}`;
      a = d`<ha-icon .icon=${e.attributes.icon || b}></ha-icon>`, r = i ? "Unavailable" : `${Number.isNaN(n) ? e.state : Math.round(n)}%`;
    }
    const o = i ? null : si(
      e,
      (p = this._config.thresholds) == null ? void 0 : p[e.entity_id],
      this._config.auto_color !== !1
    ), l = (o == null ? void 0 : o.level) === "warning" || (o == null ? void 0 : o.level) === "critical", h = w(this._config.tap_action) || w(this._config.hold_action) || w(this._config.double_tap_action) || i, m = this._getGesture(e.entity_id), u = `${e.attributes.friendly_name || e.entity_id}: ${r}`;
    return d`
      <div
        class="cell ${h ? "interactive" : ""} ${i ? "unavailable" : ""}"
        role=${h ? "button" : f}
        tabindex=${h ? "0" : f}
        aria-label=${u}
        title=${u}
        @pointerdown=${m.onPointerDown}
        @pointermove=${m.onPointerMove}
        @pointercancel=${m.onPointerCancel}
        @pointerup=${m.onPointerUp}
        @click=${m.onClick}
        @contextmenu=${m.onContextMenu}
        @keydown=${m.onKeyDown}
      >
        <div
          class="top"
          style=${o ? `color:${I(o.hex)};` : ""}
        >
          ${a}
        </div>
        <div
          class="val"
          style=${o && l ? `color:${I(o.hex)};text-shadow:0 0 10px color-mix(in srgb, ${o.hex} 35%, transparent);` : ""}
        >
          ${r}
        </div>
      </div>
    `;
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const e = (this._config.entities || []).map((i) => this.hass.states[i]).filter((i) => !!i);
    if (!e.length) return d``;
    const t = e.every((i) => i.state === "unavailable");
    return d`
      <div
        class="bar ${t ? "unavailable" : ""} ${this._feedback.stateClass}"
        style="position:relative;grid-template-columns: repeat(${e.length}, minmax(0, 1fr));"
      >
        ${this._feedback.renderConfirm()}
        ${e.map((i) => this._renderCell(i))}
      </div>
    `;
  }
};
Ti.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, Ti.styles = [
  Ee,
  me`
      .bar {
        height: 100%;
        align-items: center;
        display: grid;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: 18px;
        padding: 14px 8px;
        box-sizing: border-box;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .cell {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        cursor: default;
        user-select: none;
        outline: none;
        border-right: 1px solid var(--mm-border);
        padding: 2px 6px;
        --mdc-icon-size: 18px;
        transition:
          background var(--mm-dur-fast) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .cell.interactive {
        cursor: pointer;
      }
      .cell.interactive:focus-visible {
        border-radius: 10px;
        box-shadow: inset 0 0 0 2px var(--mm-border);
      }
      .cell.interactive:active {
        transform: scale(0.97);
      }
      .cell:last-child {
        border-right: none;
      }
      .top {
        color: var(--mm-icon-color);
        font-size: 12px;
        font-weight: 500;
        height: 18px;
        display: flex;
        align-items: center;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .val {
        color: var(--mm-text);
        font-size: 16px;
        font-weight: 600;
        line-height: 1.2;
        letter-spacing: var(--mm-display-tracking);
        max-width: 100%;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        font-variant-numeric: tabular-nums;
        transition: color var(--mm-dur) var(--mm-ease);
      }
    `
];
let bn = Ti;
we("matte-summary-bar", bn);
const Ka = ["off", "heat", "cool", "dry", "fan_only", "auto"], ja = ["auto", "low", "medium", "high"];
function di(c) {
  const e = c.trim();
  return e ? e.includes(".") ? e.split(".").pop() || "" : e : "";
}
const Ci = class Ci extends ge {
  constructor() {
    super(), this._feedback = new Pe(this), this._tickId = null, this._openedInLegacyMode = !1, this._dialogOpen = !1, this._minutes = 30, this._hvacMode = "off", this._temperature = 21, this._fanMode = "auto", this._zone = "", this._scheduleError = null;
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._feedback.clear(), this._tickId !== null && (window.clearInterval(this._tickId), this._tickId = null);
  }
  _resolveHelpers() {
    var t;
    const e = di(this._zone) || di(((t = this._config) == null ? void 0 : t.entity) || "");
    return un(this._config || {}, this.hass, e);
  }
  _getClimateEntity() {
    var t, i, n;
    const e = (i = (t = this._config) == null ? void 0 : t.entity) == null ? void 0 : i.trim();
    if (!(!e || !((n = this.hass) != null && n.states)))
      return this.hass.states[e];
  }
  _getHvacModes(e) {
    var n, s, a, r;
    const t = this._getClimateEntity();
    if (Array.isArray((n = t == null ? void 0 : t.attributes) == null ? void 0 : n.hvac_modes) && t.attributes.hvac_modes.length > 0)
      return t.attributes.hvac_modes;
    const i = e.modeHelper ? (a = (s = this.hass) == null ? void 0 : s.states) == null ? void 0 : a[e.modeHelper] : void 0;
    return Array.isArray((r = i == null ? void 0 : i.attributes) == null ? void 0 : r.options) && i.attributes.options.length > 0 ? i.attributes.options : Ka;
  }
  _getFanModes(e) {
    var n, s, a, r;
    const t = this._getClimateEntity();
    if (Array.isArray((n = t == null ? void 0 : t.attributes) == null ? void 0 : n.fan_modes) && t.attributes.fan_modes.length > 0)
      return t.attributes.fan_modes;
    const i = e.fanHelper ? (a = (s = this.hass) == null ? void 0 : s.states) == null ? void 0 : a[e.fanHelper] : void 0;
    return Array.isArray((r = i == null ? void 0 : i.attributes) == null ? void 0 : r.options) && i.attributes.options.length > 0 ? i.attributes.options : ja;
  }
  _getTimerRemaining() {
    if (!this.hass || !this._config) return null;
    const e = this._resolveHelpers();
    return e.timerEntity ? yi(this.hass.states[e.timerEntity]) : null;
  }
  _syncTicker() {
    const e = !!this._getTimerRemaining();
    e && this.isConnected && this._tickId === null ? this._tickId = window.setInterval(() => this.requestUpdate(), 1e3) : !e && this._tickId !== null && (window.clearInterval(this._tickId), this._tickId = null);
  }
  updated() {
    var i, n;
    if (this._syncTicker(), !this._dialogOpen) return;
    const e = (i = this.shadowRoot) == null ? void 0 : i.querySelector('select[name="hvac_mode"]');
    e && e.value !== this._hvacMode && (e.value = this._hvacMode);
    const t = (n = this.shadowRoot) == null ? void 0 : n.querySelector('select[name="fan_mode"]');
    t && t.value !== this._fanMode && (t.value = this._fanMode);
  }
  setConfig(e) {
    const t = typeof e.entity == "string" && e.entity.trim().length > 0, i = typeof e.timer_entity == "string" && e.timer_entity.trim().length > 0, n = typeof e.script_entity == "string" && e.script_entity.trim().length > 0;
    if (!t && !i && !n)
      throw new Error("Entity is required unless timer_entity or script_entity is set");
    this._config = { ...e }, this._zone = t ? di(e.entity) : "";
  }
  getCardSize() {
    return 2;
  }
  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 6 };
  }
  static getStubConfig() {
    return {
      type: "custom:matte-timer-card",
      entity: "climate.living_room",
      name: "Timer Settings"
    };
  }
  static getConfigForm() {
    return {
      schema: [
        { name: "entity", selector: { entity: { domain: "climate" } } },
        D(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Y("Schedule Helpers", "mdi:timer-cog-outline", [
          { name: "timer_entity", selector: { entity: { domain: "timer" } } },
          { name: "mode_helper", selector: { entity: { domain: "input_select" } } },
          { name: "temp_helper", selector: { entity: { domain: "input_number" } } },
          { name: "fan_helper", selector: { entity: { domain: "input_select" } } },
          { name: "script_entity", selector: { entity: { domain: "script" } } }
        ])
      ],
      computeLabel: Me({
        entity: "Climate Entity",
        name: "Title",
        icon: "Icon",
        timer_entity: "Timer Entity",
        mode_helper: "Queued Mode Helper",
        temp_helper: "Queued Temperature Helper",
        fan_helper: "Queued Fan Helper",
        script_entity: "Schedule Script Entity"
      }),
      computeHelper: Ne({
        entity: "Optional climate entity providing live modes and defaults (optional when Timer Entity or Script Entity is set).",
        timer_entity: "HA timer.* helper used for cross-device countdowns and cancellation (enable Restore in HA).",
        mode_helper: "Optional input_select helper storing the queued HVAC mode.",
        temp_helper: "Optional input_number helper storing the queued target temperature.",
        fan_helper: "Optional input_select helper storing the queued fan mode.",
        script_entity: "Optional script.* called with delay/mode/temp/fan variables; supersedes individual queued helpers. Leave all Schedule Helpers blank to fall back only if legacy <zone>_ac_* entities exist."
      })
    };
  }
  _formatOptionLabel(e) {
    return e.replace(/_/g, " ").replace(/\b\w/g, (t) => t.toUpperCase());
  }
  _openDialog() {
    var o, l, h, m, u, p, g, y;
    if (!this._config) return;
    this._scheduleError = null;
    const e = di(this._config.entity || "");
    this._zone = e, this._openedInLegacyMode = un(this._config, this.hass, e).mode === "legacy", this._dialogOpen = !0;
    const t = this._resolveHelpers(), i = this._getClimateEntity(), n = t.tempHelper ? (l = (o = this.hass) == null ? void 0 : o.states) == null ? void 0 : l[t.tempHelper] : void 0, s = t.fanHelper ? (m = (h = this.hass) == null ? void 0 : h.states) == null ? void 0 : m[t.fanHelper] : void 0, a = t.modeHelper ? (p = (u = this.hass) == null ? void 0 : u.states) == null ? void 0 : p[t.modeHelper] : void 0, r = n != null && n.state ? parseFloat(n.state) : NaN;
    Number.isNaN(r) ? typeof ((g = i == null ? void 0 : i.attributes) == null ? void 0 : g.temperature) == "number" && (this._temperature = i.attributes.temperature) : this._temperature = r, s != null && s.state && s.state !== "unavailable" && s.state !== "unknown" ? this._fanMode = s.state : typeof ((y = i == null ? void 0 : i.attributes) == null ? void 0 : y.fan_mode) == "string" && (this._fanMode = i.attributes.fan_mode), a != null && a.state && a.state !== "unavailable" && a.state !== "unknown" ? this._hvacMode = a.state : i != null && i.state && i.state !== "unavailable" && i.state !== "unknown" && (this._hvacMode = i.state);
  }
  _closeDialog() {
    this._scheduleError = null, this._openedInLegacyMode = !1, this._dialogOpen = !1;
  }
  _executeTimer() {
    if (this._feedback.isInFlight || !this.hass || !this._config) return;
    const e = this._resolveHelpers(), t = Math.min(480, Math.max(1, Math.round(Number(this._minutes)) || 30)), i = qn(t), n = this._hvacMode, s = this._temperature, a = this._fanMode;
    if (this._scheduleError = null, e.mode === "none") {
      this._scheduleError = "Configure a Timer Entity, helper entities, or Script Entity in the card editor.";
      return;
    }
    if (e.mode === "script" && e.scriptEntity) {
      const o = e.scriptEntity;
      this._feedback.run(async () => {
        await this.hass.callService(
          "script",
          "turn_on",
          {
            variables: {
              entity_id: this._config.entity,
              minutes: t,
              duration: i,
              hvac_mode: n,
              temperature: s,
              fan_mode: a
            }
          },
          { entity_id: o }
        ), this._closeDialog();
      });
      return;
    }
    const r = [];
    if (e.modeHelper && r.push({
      domain: "input_select",
      service: "select_option",
      data: { option: n },
      target: { entity_id: e.modeHelper }
    }), e.tempHelper && n !== "off" && !Number.isNaN(s) && r.push({
      domain: "input_number",
      service: "set_value",
      data: { value: s },
      target: { entity_id: e.tempHelper }
    }), e.fanHelper && n !== "off" && a && r.push({
      domain: "input_select",
      service: "select_option",
      data: { option: a },
      target: { entity_id: e.fanHelper }
    }), e.timerEntity && r.push({
      domain: "timer",
      service: "start",
      data: { duration: i },
      target: { entity_id: e.timerEntity }
    }), r.length === 0) {
      this._scheduleError = "No configured schedule helpers apply to this action. Configure a Timer Entity, Mode Helper, or Script Entity.";
      return;
    }
    this._feedback.run(async () => {
      for (const o of r)
        await this.hass.callService(o.domain, o.service, o.data, o.target);
      this._closeDialog();
    });
  }
  _cancelTimer(e) {
    if (e == null || e.stopPropagation(), !this.hass || !this._config) return;
    const t = this._resolveHelpers();
    t.timerEntity && this._feedback.callService(
      this.hass,
      "timer",
      "cancel",
      {},
      "warning",
      { entity_id: t.timerEntity }
    );
  }
  render() {
    var n;
    if (!this.hass || !this._config) return d``;
    const e = ((n = this._config.icon) == null ? void 0 : n.trim()) || "mdi:timer-outline", t = this._config.name || "Timer Settings", i = this._getTimerRemaining();
    return d`
      <div
        class="card ${this._feedback.stateClass}"
        role="button"
        tabindex="0"
        aria-label=${t}
        @click=${this._openDialog}
        @keydown=${(s) => {
      (s.key === "Enter" || s.key === " ") && (s.preventDefault(), this._openDialog());
    }}
      >
        <div class="card-header">
          <div>
            <h2 class="card-title">${t}</h2>
            <p class="card-subtitle">
              ${i ? `Active · ${i} remaining` : "Schedule HVAC action"}
            </p>
          </div>
          <div class="header-actions">
            ${i ? d`
                  <button
                    type="button"
                    class="cancel-timer-btn"
                    aria-label="Cancel timer"
                    @click=${this._cancelTimer}
                    @keydown=${(s) => s.stopPropagation()}
                  >
                    Cancel Timer
                  </button>
                ` : f}
            <div class="timer-icon ${i ? "active" : ""}">
              <ha-icon .icon=${i ? "mdi:timer" : e}></ha-icon>
            </div>
          </div>
        </div>
      </div>

      ${this._dialogOpen ? this._renderDialog() : f}
    `;
  }
  _renderDialog() {
    var u, p, g, y, b, $;
    const e = this._resolveHelpers(), t = this._getClimateEntity(), i = ((g = (p = (u = this.hass) == null ? void 0 : u.config) == null ? void 0 : p.unit_system) == null ? void 0 : g.temperature) || "°C", n = i === "°F", s = ((y = t == null ? void 0 : t.attributes) == null ? void 0 : y.min_temp) ?? (n ? 60 : 16), a = ((b = t == null ? void 0 : t.attributes) == null ? void 0 : b.max_temp) ?? (n ? 86 : 30), r = (($ = t == null ? void 0 : t.attributes) == null ? void 0 : $.target_temp_step) ?? 0.5, o = this._getHvacModes(e), l = this._getFanModes(e), h = this._getTimerRemaining(), m = e.mode === "none";
    return d`
      <div class="dialog-container" @click=${this._closeDialog}>
        <div
          class="dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Schedule HVAC Action"
          @click=${(v) => v.stopPropagation()}
        >
          <div class="dialog-header">
            <h2 class="dialog-title">Schedule HVAC Action</h2>
            <button
              type="button"
              class="close-btn"
              aria-label="Close"
              @click=${this._closeDialog}
            >
              <ha-icon .icon=${"mdi:close"}></ha-icon>
            </button>
          </div>

          ${h ? d`
                <div class="active-banner" role="status">
                  <span>Timer active · ${h} remaining</span>
                  <button
                    type="button"
                    class="cancel-timer-btn"
                    @click=${this._cancelTimer}
                  >
                    Cancel Timer
                  </button>
                </div>
              ` : f}

          ${m ? d`
                <div class="error" role="status">
                  Configure a Timer Entity, helper entities, or Script Entity in the card editor.
                </div>
              ` : f}

          ${this._openedInLegacyMode && !Fa(this._config || {}) ? d`
                <div class="form-group">
                  <label class="form-label">Zone</label>
                  <input
                    type="text"
                    class="form-input"
                    .value=${this._zone}
                    @input=${(v) => {
      this._zone = v.target.value;
    }}
                    placeholder="e.g., living_room"
                  />
                  <div class="form-hint">Enter zone slug matching your helper names</div>
                </div>
              ` : f}

          <div class="form-group">
            <label class="form-label">Delay (minutes)</label>
            <input
              type="number"
              class="form-input"
              .value=${String(this._minutes)}
              @input=${(v) => {
      const x = parseFloat(v.target.value);
      this._minutes = Number.isNaN(x) ? 0 : x;
    }}
              min="1"
              max="480"
            />
            <div class="form-hint">Delay before action executes (1-480 minutes)</div>
          </div>

          <div class="form-group">
            <label class="form-label">HVAC Mode</label>
            <select
              class="form-select"
              name="hvac_mode"
              @change=${(v) => {
      this._hvacMode = v.target.value;
    }}
            >
              ${o.map(
      (v) => d`
                  <option value=${v} .selected=${this._hvacMode === v}>
                    ${this._formatOptionLabel(v)}
                  </option>
                `
    )}
            </select>
            <div class="form-hint">Target HVAC mode</div>
          </div>

          <div class="form-group">
            <label class="form-label">Temperature (${i})</label>
            <input
              type="number"
              class="form-input"
              .value=${String(this._temperature)}
              @input=${(v) => {
      const x = parseFloat(v.target.value);
      this._temperature = Number.isNaN(x) ? 21 : x;
    }}
              min=${s}
              max=${a}
              step=${r}
            />
            <div class="form-hint">Target temperature (ignored when mode is off)</div>
          </div>

          <div class="form-group">
            <label class="form-label">Fan Mode</label>
            <select
              class="form-select"
              name="fan_mode"
              @change=${(v) => {
      this._fanMode = v.target.value;
    }}
            >
              ${l.map(
      (v) => d`
                  <option value=${v} .selected=${this._fanMode === v}>
                    ${this._formatOptionLabel(v)}
                  </option>
                `
    )}
            </select>
            <div class="form-hint">Optional fan mode (ignored when mode is off)</div>
          </div>

          <div class="action-buttons">
            <button
              type="button"
              class="btn btn-primary ${this._feedback.pending ? "loading" : ""}"
              ?disabled=${this._feedback.isInFlight || m}
              @click=${this._executeTimer}
            >
              Schedule Action
            </button>
            <button type="button" class="btn btn-secondary" @click=${this._closeDialog}>
              Cancel
            </button>
          </div>

          ${this._scheduleError ? d`<div class="error" role="alert">${this._scheduleError}</div>` : this._feedback.error ? d`<div class="error" role="alert">Failed to schedule action</div>` : f}
        </div>
      </div>
    `;
  }
};
Ci.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _dialogOpen: { state: !0 },
  _minutes: { state: !0 },
  _hvacMode: { state: !0 },
  _temperature: { state: !0 },
  _fanMode: { state: !0 },
  _zone: { state: !0 },
  _scheduleError: { state: !0 }
}, Ci.styles = [
  Ee,
  me`
      :host {
        display: block;
      }

      .card {
        padding: 16px;
        border-radius: var(--mm-radius-card);
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        cursor: pointer;
        transition:
          border-color var(--mm-dur) var(--mm-ease),
          background var(--mm-dur) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }

      .card:hover {
        border-color: var(--mm-border-hover, var(--mm-border));
      }

      .card:active {
        transform: scale(0.99);
      }

      .card:focus-visible {
        outline: none;
        box-shadow: var(--mm-focus-ring);
      }

      .card-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }

      .card-title {
        font-size: 16px;
        font-weight: 600;
        color: var(--mm-text);
        margin: 0;
      }

      .card-subtitle {
        font-size: 13px;
        color: var(--mm-muted);
        margin: 4px 0 0;
      }

      .timer-icon {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--mm-icon-color);
        flex-shrink: 0;
        --mdc-icon-size: 20px;
      }

      .dialog-container {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.55);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        padding: 16px;
        box-sizing: border-box;
      }

      .dialog {
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-card);
        padding: 20px;
        width: 100%;
        max-width: 400px;
        max-height: 90vh;
        overflow-y: auto;
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
      }

      .dialog-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 18px;
        padding-bottom: 12px;
        border-bottom: 1px solid var(--mm-border);
      }

      .dialog-title {
        font-size: 17px;
        font-weight: 600;
        color: var(--mm-text);
        margin: 0;
      }

      .close-btn {
        appearance: none;
        background: transparent;
        border: none;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: var(--mm-muted);
        cursor: pointer;
        --mdc-icon-size: 18px;
        transition: background var(--mm-dur-fast) var(--mm-ease), color var(--mm-dur-fast) var(--mm-ease);
      }

      .close-btn:hover {
        background: var(--mm-bg-inner);
        color: var(--mm-text);
      }

      .form-group {
        margin-bottom: 16px;
      }

      .form-label {
        display: block;
        font-size: 12px;
        font-weight: 500;
        color: var(--mm-muted);
        margin-bottom: 6px;
      }

      .form-input,
      .form-select {
        width: 100%;
        box-sizing: border-box;
        padding: 10px 12px;
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-inner, 10px);
        font-size: 14px;
        font-family: inherit;
        background: var(--mm-bg-inner);
        color: var(--mm-text);
        transition: border-color var(--mm-dur-fast) var(--mm-ease);
      }

      .form-input:focus,
      .form-select:focus {
        outline: none;
        border-color: var(--mm-accent, var(--accent-color));
      }

      .form-hint {
        font-size: 11px;
        color: var(--mm-subtle, var(--mm-muted));
        margin-top: 4px;
      }

      .action-buttons {
        display: flex;
        gap: 10px;
        margin-top: 20px;
      }

      .btn {
        flex: 1;
        appearance: none;
        font-family: inherit;
        padding: 11px 16px;
        border: none;
        border-radius: var(--mm-radius-pill);
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
        transition:
          opacity var(--mm-dur-fast) var(--mm-ease),
          background var(--mm-dur-fast) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }

      .btn:active:not(:disabled) {
        transform: scale(0.97);
      }

      .btn:disabled {
        opacity: 0.6;
        cursor: default;
      }

      .btn-primary {
        background: var(--mm-accent, var(--accent-color, #38bdf8));
        color: #fff;
      }

      .btn-primary:hover:not(:disabled) {
        opacity: 0.92;
      }

      .btn-primary.loading {
        opacity: 0.6;
        pointer-events: none;
      }

      .btn-secondary {
        background: var(--mm-bg-inner);
        color: var(--mm-text);
        border: 1px solid var(--mm-border);
      }

      .btn-secondary:hover:not(:disabled) {
        border-color: var(--mm-muted);
      }

      .error {
        color: #ef4444;
        font-size: 12px;
        margin-top: 10px;
      }

      .timer-icon.active {
        color: var(--mm-accent, #38bdf8);
        border-color: color-mix(in srgb, var(--mm-accent, #38bdf8) 45%, transparent);
        background: color-mix(in srgb, var(--mm-accent, #38bdf8) 14%, var(--mm-bg-inner));
        box-shadow: 0 0 12px color-mix(in srgb, var(--mm-accent, #38bdf8) 28%, transparent);
      }

      .header-actions {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        flex-shrink: 0;
      }

      .cancel-timer-btn {
        appearance: none;
        font-family: inherit;
        padding: 6px 12px;
        border-radius: var(--mm-radius-pill);
        border: 1px solid rgba(239, 68, 68, 0.35);
        background: rgba(239, 68, 68, 0.12);
        color: #ef4444;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: background var(--mm-dur-fast) var(--mm-ease), border-color var(--mm-dur-fast) var(--mm-ease);
      }

      .cancel-timer-btn:hover:not(:disabled) {
        background: rgba(239, 68, 68, 0.22);
        border-color: rgba(239, 68, 68, 0.55);
      }

      .active-banner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 10px 12px;
        margin-bottom: 16px;
        border-radius: var(--mm-radius-inner, 10px);
        background: color-mix(in srgb, var(--mm-accent, #38bdf8) 12%, var(--mm-bg-inner));
        border: 1px solid color-mix(in srgb, var(--mm-accent, #38bdf8) 35%, transparent);
        color: var(--mm-text);
        font-size: 13px;
        font-variant-numeric: tabular-nums;
      }
    `
];
let vn = Ci;
we("matte-timer-card", vn);
const qa = [56, 189, 248], Va = [245, 158, 11], st = [52, 211, 153], Ve = [96, 165, 250], bt = [56, 189, 248], Ga = 4, bs = 128, vs = 256, ys = ["heat", "cool", "heat_cool", "auto", "dry", "fan_only", "off"], Ai = class Ai extends ge {
  constructor() {
    super(), this._ticker = new Je(this), this._feedback = new Pe(this), this._browserTimer = new St(this), this._optimistic = new Ht(this), this._lastEntityRef = null, this._lastHumEntityRef = null, this._clearDraftTimer = null, this._clearHumDraftTimer = null, this._scheduleTickId = null, this._isDragging = !1, this._isDraggingHumidity = !1, this._gesture = new Ae({
      onTap: () => {
        !this.hass || !this._config || (w(this._config.tap_action) ? N(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isEntityUnavailable() && N(this, this.hass, { action: "more-info" }, this._config.entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || N(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || N(
          this,
          this.hass,
          this._config.double_tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    }), this._draftTemp = null, this._draftHumidity = null, this._scheduleDialogOpen = !1, this._scheduleMinutes = 30, this._scheduleHvacMode = "off", this._scheduleTemperature = 21, this._scheduleFanMode = "auto", this._scheduleError = null;
  }
  _isEntityUnavailable() {
    var e, t;
    return ct((t = this.hass) == null ? void 0 : t.states[((e = this._config) == null ? void 0 : e.entity) ?? ""]);
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), this._ticker.sync((e = this._config) == null ? void 0 : e.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._browserTimer.clear(), this._optimistic.clear(), this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null), this._clearHumDraftTimer !== null && (window.clearTimeout(this._clearHumDraftTimer), this._clearHumDraftTimer = null), this._scheduleTickId !== null && (window.clearInterval(this._scheduleTickId), this._scheduleTickId = null), this._ticker.clear();
  }
  willUpdate(e) {
    var t, i;
    e.has("hass") && ((t = this._config) != null && t.entity) && this._optimistic.reconcile((i = this.hass) == null ? void 0 : i.states[this._config.entity]);
  }
  _resolveScheduleHelpers() {
    var t;
    if (!((t = this._config) != null && t.entity))
      return { mode: "none" };
    const e = this._config.entity.split(".").pop() || "climate";
    return un(this._config, this.hass, e);
  }
  _getDelayTimerRemaining() {
    var t;
    if (!((t = this._config) != null && t.entity) || !this.hass) return null;
    const e = this._resolveScheduleHelpers();
    return e.timerEntity ? yi(this.hass.states[e.timerEntity]) : this._browserTimer.active ? Vn(this._browserTimer.active.expiresAt - Date.now()) : null;
  }
  _syncScheduleTicker() {
    var t;
    const e = !!((t = this._config) != null && t.show_schedule && this._getDelayTimerRemaining());
    e && this.isConnected && this._scheduleTickId === null ? this._scheduleTickId = window.setInterval(() => this.requestUpdate(), 1e3) : !e && this._scheduleTickId !== null && (window.clearInterval(this._scheduleTickId), this._scheduleTickId = null);
  }
  updated(e) {
    var t, i, n, s;
    if (e.has("hass")) {
      const a = (i = this.hass) == null ? void 0 : i.states[((t = this._config) == null ? void 0 : t.entity) ?? ""];
      this._draftTemp !== null && !this._isDragging && a && a !== this._lastEntityRef && (this._draftTemp = null, this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null)), this._draftHumidity !== null && !this._isDraggingHumidity && a && a !== this._lastHumEntityRef && (this._draftHumidity = null, this._clearHumDraftTimer !== null && (window.clearTimeout(this._clearHumDraftTimer), this._clearHumDraftTimer = null));
    }
    if (this._syncScheduleTicker(), this._scheduleDialogOpen) {
      const a = (n = this.shadowRoot) == null ? void 0 : n.querySelector('select[name="hvac_mode"]');
      a && a.value !== this._scheduleHvacMode && (a.value = this._scheduleHvacMode);
      const r = (s = this.shadowRoot) == null ? void 0 : s.querySelector('select[name="fan_mode"]');
      r && r.value !== this._scheduleFanMode && (r.value = this._scheduleFanMode);
    }
  }
  setConfig(e) {
    if (!e.entity)
      throw new Error("Climate entity is required");
    this._config = { ...e }, this._ticker.sync(this._config.secondary_info);
  }
  getCardSize() {
    return 5;
  }
  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 12 };
  }
  static getStubConfig() {
    return {
      type: "custom:matte-climate-card",
      entity: "climate.living_room",
      name: "Living Room AC"
    };
  }
  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          required: !0,
          selector: { entity: { domain: "climate" } }
        },
        D(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Y("Controls & Modes", "mdi:tune-variant", [
          {
            name: "hvac_modes",
            selector: {
              select: {
                multiple: !0,
                mode: "dropdown",
                options: [
                  { value: "heat", label: "Heat" },
                  { value: "cool", label: "Cool" },
                  { value: "heat_cool", label: "Heat / Cool" },
                  { value: "auto", label: "Auto" },
                  { value: "dry", label: "Dry" },
                  { value: "fan_only", label: "Fan" },
                  { value: "off", label: "Off" }
                ]
              }
            }
          },
          D(
            { name: "show_steppers", selector: { boolean: {} } },
            { name: "show_swing_modes", selector: { boolean: {} } }
          ),
          {
            name: "humidity_entity",
            selector: { entity: { domain: "sensor", device_class: "humidity" } }
          },
          D(
            { name: "show_power", selector: { boolean: {} } },
            { name: "show_schedule", selector: { boolean: {} } }
          ),
          D(
            { name: "show_target_humidity", selector: { boolean: {} } },
            { name: "read_only", selector: { boolean: {} } }
          )
        ]),
        Y("Schedule Helpers", "mdi:timer-cog-outline", [
          { name: "timer_entity", selector: { entity: { domain: "timer" } } },
          { name: "mode_helper", selector: { entity: { domain: "input_select" } } },
          { name: "temp_helper", selector: { entity: { domain: "input_number" } } },
          { name: "fan_helper", selector: { entity: { domain: "input_select" } } },
          { name: "script_entity", selector: { entity: { domain: "script" } } }
        ]),
        Y("Temperature Range & Colors", "mdi:thermometer-lines", [
          D(
            {
              name: "min_temp",
              selector: { number: { min: 0, max: 100, step: 0.5, mode: "box" } }
            },
            {
              name: "max_temp",
              selector: { number: { min: 10, max: 120, step: 0.5, mode: "box" } }
            }
          ),
          {
            name: "step",
            selector: { number: { min: 0.5, max: 5, step: 0.5, mode: "box" } }
          },
          D(
            { name: "cold_color", selector: { color_rgb: {} } },
            { name: "hot_color", selector: { color_rgb: {} } }
          )
        ]),
        Y("Appearance", "mdi:palette-outline", [
          {
            name: "secondary_info",
            selector: {
              select: {
                options: et,
                mode: "dropdown"
              }
            }
          }
        ]),
        He()
      ],
      computeLabel: Me({
        entity: "Climate Entity",
        humidity_entity: "Humidity Sensor",
        hvac_modes: "HVAC Modes Override",
        show_steppers: "Show − / + Steppers",
        show_swing_modes: "Show Swing Modes",
        show_target_humidity: "Show Target Humidity",
        show_power: "Show Header Power Toggle",
        show_schedule: "Show Schedule Button",
        timer_entity: "Timer Entity",
        mode_helper: "Queued Mode Helper",
        temp_helper: "Queued Temperature Helper",
        fan_helper: "Queued Fan Helper",
        script_entity: "Schedule Script Entity",
        min_temp: "Minimum Temperature",
        max_temp: "Maximum Temperature",
        step: "Temperature Step",
        cold_color: "Cold Color",
        hot_color: "Hot Color"
      }),
      computeHelper: Ne({
        hvac_modes: "Leave empty to auto-detect supported modes from the entity.",
        humidity_entity: "Optional override if the thermostat lacks current_humidity.",
        show_target_humidity: "Shown automatically when the climate entity supports target humidity.",
        show_schedule: "Displays a timer button to queue delayed HVAC actions using configured Schedule Helpers.",
        timer_entity: "HA timer.* helper used for cross-device countdowns and cancellation (enable Restore in HA).",
        mode_helper: "Optional input_select helper storing the queued HVAC mode.",
        temp_helper: "Optional input_number helper storing the queued target temperature.",
        fan_helper: "Optional input_select helper storing the queued fan mode.",
        script_entity: "Optional script.* called with delay/mode/temp/fan variables; supersedes individual queued helpers. Leave all Schedule Helpers blank to fall back only if legacy <zone>_ac_* entities exist.",
        min_temp: "Leave blank to use the entity's default minimum.",
        max_temp: "Leave blank to use the entity's default maximum."
      })
    };
  }
  _onInput(e) {
    var t;
    (t = this._config) != null && t.read_only || (this._isDragging = !0, this._draftTemp = Number(e.target.value));
  }
  _commitTemp(e, t = "light") {
    var n;
    this._isDragging = !1, this._draftTemp = e, this._lastEntityRef = ((n = this.hass) == null ? void 0 : n.states[this._config.entity]) ?? null, this._clearDraftTimer !== null && window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = window.setTimeout(() => {
      this._draftTemp = null, this._clearDraftTimer = null;
    }, 1500), L(this, t);
    const i = this.hass.callService(
      "climate",
      "set_temperature",
      { temperature: e },
      { entity_id: this._config.entity }
    );
    i && typeof i.catch == "function" && i.catch(() => {
      this._draftTemp = null;
    }), this._feedback.track(i);
  }
  _onChange(e) {
    var i;
    if ((i = this._config) != null && i.read_only) return;
    const t = Number(e.target.value);
    this._commitTemp(t, "light");
  }
  _stepTemp(e, t, i, n, s) {
    var l;
    if ((l = this._config) != null && l.read_only) return;
    const a = Math.min(n, Math.max(i, e + t)), r = Number((i + Math.round((a - i) / s) * s).toFixed(2)), o = Math.min(n, Math.max(i, r));
    o !== e && this._commitTemp(o, "selection");
  }
  _onHumidityInput(e) {
    var t;
    (t = this._config) != null && t.read_only || (this._isDraggingHumidity = !0, this._draftHumidity = Number(e.target.value));
  }
  _commitHumidity(e, t, i, n, s = "light") {
    var m;
    const a = n > 0 ? n : 1, r = Math.min(i, Math.max(t, e)), o = Number((t + Math.round((r - t) / a) * a).toFixed(2)), l = Math.min(i, Math.max(t, o));
    this._isDraggingHumidity = !1, this._draftHumidity = l, this._lastHumEntityRef = ((m = this.hass) == null ? void 0 : m.states[this._config.entity]) ?? null, this._clearHumDraftTimer !== null && window.clearTimeout(this._clearHumDraftTimer), this._clearHumDraftTimer = window.setTimeout(() => {
      this._draftHumidity = null, this._clearHumDraftTimer = null;
    }, 1500), L(this, s);
    const h = this.hass.callService(
      "climate",
      "set_humidity",
      { humidity: l },
      { entity_id: this._config.entity }
    );
    h && typeof h.catch == "function" && h.catch(() => {
      this._draftHumidity = null;
    }), this._feedback.track(h);
  }
  _onHumidityChange(e, t, i, n) {
    var a;
    if ((a = this._config) != null && a.read_only) return;
    const s = Number(e.target.value);
    Number.isFinite(s) && this._commitHumidity(s, t, i, n, "light");
  }
  _stepHumidity(e, t, i, n, s) {
    var h;
    if ((h = this._config) != null && h.read_only) return;
    const a = s > 0 ? s : 1, r = Math.min(n, Math.max(i, e + t)), o = Number((i + Math.round((r - i) / a) * a).toFixed(2)), l = Math.min(n, Math.max(i, o));
    l !== e && this._commitHumidity(l, i, n, a, "selection");
  }
  _setSwingMode(e) {
    var t;
    (t = this._config) != null && t.read_only || this._feedback.callService(
      this.hass,
      "climate",
      "set_swing_mode",
      { swing_mode: e },
      "selection",
      { entity_id: this._config.entity }
    );
  }
  _setSwingHorizontalMode(e) {
    var t;
    (t = this._config) != null && t.read_only || this._feedback.callService(
      this.hass,
      "climate",
      "set_swing_horizontal_mode",
      { swing_horizontal_mode: e },
      "selection",
      { entity_id: this._config.entity }
    );
  }
  _setMode(e) {
    var t;
    (t = this._config) != null && t.read_only || this._feedback.callService(
      this.hass,
      "climate",
      "set_hvac_mode",
      { hvac_mode: e },
      "selection",
      { entity_id: this._config.entity }
    );
  }
  _setFanMode(e) {
    var t;
    (t = this._config) != null && t.read_only || this._feedback.callService(
      this.hass,
      "climate",
      "set_fan_mode",
      { fan_mode: e },
      "selection",
      { entity_id: this._config.entity }
    );
  }
  _setPresetMode(e) {
    var t;
    (t = this._config) != null && t.read_only || this._feedback.callService(
      this.hass,
      "climate",
      "set_preset_mode",
      { preset_mode: e },
      "selection",
      { entity_id: this._config.entity }
    );
  }
  _togglePower(e, t, i, n, s) {
    var r, o;
    if ((r = this._config) != null && r.read_only) return;
    L(this, "medium");
    const a = (o = this.hass) == null ? void 0 : o.states[this._config.entity];
    this._optimistic.run(e, a, this._feedback, () => e ? !i || (t & vs) !== 0 ? this.hass.callService("climate", "turn_on", {}, { entity_id: this._config.entity }) : s ? this.hass.callService(
      "climate",
      "set_hvac_mode",
      { hvac_mode: s },
      { entity_id: this._config.entity }
    ) : this.hass.callService("climate", "turn_on", {}, { entity_id: this._config.entity }) : !i || (t & bs) !== 0 ? this.hass.callService("climate", "turn_off", {}, { entity_id: this._config.entity }) : n.includes("off") ? this.hass.callService(
      "climate",
      "set_hvac_mode",
      { hvac_mode: "off" },
      { entity_id: this._config.entity }
    ) : this.hass.callService("climate", "turn_off", {}, { entity_id: this._config.entity }));
  }
  _formatOptionLabel(e) {
    return e.replace(/_/g, " ").replace(/\b\w/g, (t) => t.toUpperCase());
  }
  _openScheduleDialog() {
    var h, m, u, p, g, y, b;
    const e = (h = this.hass) == null ? void 0 : h.states[this._config.entity], t = this._resolveScheduleHelpers(), i = t.modeHelper ? (m = this.hass) == null ? void 0 : m.states[t.modeHelper] : void 0, n = t.tempHelper ? (u = this.hass) == null ? void 0 : u.states[t.tempHelper] : void 0, s = t.fanHelper ? (p = this.hass) == null ? void 0 : p.states[t.fanHelper] : void 0, a = e != null && e.state && e.state !== "unavailable" && e.state !== "unknown" ? e.state : "off", r = typeof ((g = e == null ? void 0 : e.attributes) == null ? void 0 : g.temperature) == "number" ? e.attributes.temperature : 21, o = typeof ((y = e == null ? void 0 : e.attributes) == null ? void 0 : y.fan_mode) == "string" ? e.attributes.fan_mode : Array.isArray((b = e == null ? void 0 : e.attributes) == null ? void 0 : b.fan_modes) && e.attributes.fan_modes.length > 0 ? e.attributes.fan_modes[0] : "auto";
    this._scheduleError = null, this._scheduleMinutes = 30, this._scheduleHvacMode = i != null && i.state && i.state !== "unavailable" && i.state !== "unknown" ? i.state : a;
    const l = n != null && n.state ? parseFloat(n.state) : NaN;
    this._scheduleTemperature = Number.isNaN(l) ? r : l, this._scheduleFanMode = s != null && s.state && s.state !== "unavailable" && s.state !== "unknown" ? s.state : o, this._scheduleDialogOpen = !0;
  }
  _closeScheduleDialog() {
    this._scheduleError = null, this._scheduleDialogOpen = !1;
  }
  _cancelScheduledTimer() {
    var t;
    if (!this.hass || !((t = this._config) != null && t.entity)) return;
    const e = this._resolveScheduleHelpers();
    if (e.timerEntity) {
      this._feedback.callService(
        this.hass,
        "timer",
        "cancel",
        {},
        "warning",
        { entity_id: e.timerEntity }
      );
      return;
    }
    this._browserTimer.active && this._browserTimer.cancelActive();
  }
  _executeScheduledAction(e, t, i, n) {
    var h;
    if (this._feedback.isInFlight) return;
    const s = (h = this.hass) == null ? void 0 : h.states[this._config.entity];
    if (!s) return;
    const a = this._resolveScheduleHelpers(), r = Math.min(480, Math.max(1, Math.round(Number(e)) || 30)), o = qn(r);
    if (this._scheduleError = null, a.mode === "none") {
      const m = this._config.entity, u = t === "off" ? "Turn off" : this._formatOptionLabel(t), p = Array.isArray(s.attributes.fan_modes) && s.attributes.fan_modes.length > 0;
      this._browserTimer.scheduleDelayed(r, u, this._feedback, async () => {
        await this.hass.callService(
          "climate",
          "set_hvac_mode",
          { hvac_mode: t },
          { entity_id: m }
        ), t !== "off" && i !== void 0 && !Number.isNaN(i) && await this.hass.callService(
          "climate",
          "set_temperature",
          { temperature: i },
          { entity_id: m }
        ), t !== "off" && n && p && await this.hass.callService(
          "climate",
          "set_fan_mode",
          { fan_mode: n },
          { entity_id: m }
        );
      }), this._closeScheduleDialog();
      return;
    }
    if (a.mode === "script" && a.scriptEntity) {
      const m = a.scriptEntity;
      this._feedback.run(async () => {
        await this.hass.callService(
          "script",
          "turn_on",
          {
            variables: {
              entity_id: this._config.entity,
              minutes: r,
              duration: o,
              hvac_mode: t,
              temperature: i,
              fan_mode: n
            }
          },
          { entity_id: m }
        ), this._closeScheduleDialog();
      });
      return;
    }
    const l = [];
    if (a.modeHelper && l.push({
      domain: "input_select",
      service: "select_option",
      data: { option: t },
      target: { entity_id: a.modeHelper }
    }), a.tempHelper && t !== "off" && i !== void 0 && !Number.isNaN(i) && l.push({
      domain: "input_number",
      service: "set_value",
      data: { value: i },
      target: { entity_id: a.tempHelper }
    }), a.fanHelper && t !== "off" && n && l.push({
      domain: "input_select",
      service: "select_option",
      data: { option: n },
      target: { entity_id: a.fanHelper }
    }), a.timerEntity && l.push({
      domain: "timer",
      service: "start",
      data: { duration: o },
      target: { entity_id: a.timerEntity }
    }), l.length === 0) {
      this._scheduleError = "No configured schedule helpers apply to this action. Configure a Timer Entity, Mode Helper, or Script Entity.";
      return;
    }
    this._feedback.run(async () => {
      for (const m of l)
        await this.hass.callService(m.domain, m.service, m.data, m.target);
      this._closeScheduleDialog();
    });
  }
  render() {
    var Yn, Wn, Zn;
    if (!this.hass || !this._config) return d``;
    const e = this.hass.states[this._config.entity];
    if (!e) return Ye(this._config.entity);
    const t = (O) => {
      if (O == null || O === "") return null;
      const de = Number(O);
      return Number.isFinite(de) ? de : null;
    }, i = (Zn = (Wn = (Yn = this.hass) == null ? void 0 : Yn.config) == null ? void 0 : Wn.unit_system) == null ? void 0 : Zn.temperature, n = t(e.attributes.min_temp), s = t(e.attributes.max_temp), a = t(e.attributes.target_temp_step), r = i === "°F" || !i && (s !== null && s > 45 || this._config.max_temp !== void 0 && this._config.max_temp > 45), o = i || (r ? "°F" : "°C"), l = this._config.min_temp ?? (n !== null ? n : r ? 60 : 16), h = this._config.max_temp ?? (s !== null ? s : r ? 86 : 30), m = this._config.step ?? (a !== null && a > 0 ? a : r ? 1 : 0.5), u = h - l > 0 ? h - l : 1, p = e.attributes.temperature, g = p != null && p !== "" && !Number.isNaN(Number(p)), y = e.state === "cool", b = e.state === "dry", $ = e.state === "fan_only", v = e.state === "auto" || e.state === "heat_cool", x = e.state === "unavailable" || e.state === "unknown", A = e.state === "off" || x, E = x ? !0 : this._optimistic.value !== null ? !this._optimistic.value : A, F = !E && (this._draftTemp !== null || g), B = this._draftTemp ?? (g ? Number(p) : l), R = Math.min(h, Math.max(l, B)), q = (R - l) / u * 100, C = e.attributes.current_temperature, U = C != null && C !== "" && !Number.isNaN(Number(C)) ? Number(C) : null, Q = U !== null ? Math.min(h, Math.max(l, U)) : null, P = Q !== null ? (Q - l) / u * 100 : null, z = this._config.humidity_entity ? this.hass.states[this._config.humidity_entity] : void 0, G = z && z.state !== "unavailable" && z.state !== "unknown" && z.state !== "" ? z.state : e.attributes.current_humidity, oe = G != null && G !== "" && !Number.isNaN(Number(G)) ? Math.round(Number(G)) : null, W = he(this._config.cold_color, qa), j = he(this._config.hot_color, Va), re = Z(W), be = Z(j), ue = Z(st), pe = Z(Ve), M = Z(bt), K = wt(W, j, q / 100), ae = Z(K), te = P !== null ? wt(W, j, P / 100) : W, ce = Z(te), le = E ? "var(--mm-icon-color)" : y ? re : b ? M : $ ? pe : v ? ue : be, Re = E ? "var(--mm-icon-bg)" : _(y ? W : b ? bt : $ ? Ve : v ? st : j, 0.18), _e = E ? "none" : y ? `0 0 14px ${_(W, 0.35)}` : b ? `0 0 14px ${_(bt, 0.35)}` : $ ? `0 0 14px ${_(Ve, 0.35)}` : v ? `0 0 14px ${_(st, 0.35)}` : `0 0 14px ${_(j, 0.35)}`, ve = E ? "mdi:thermostat" : y ? "mdi:snowflake" : b ? "mdi:water-percent" : $ ? "mdi:fan" : v ? "mdi:autorenew" : "mdi:fire", ze = F ? `width:${Qe(q)};opacity:1;background:linear-gradient(to right, ${re} 0%, ${ae} 100%);` : "width:0%;opacity:0;", Oe = js(
      e.attributes.hvac_action || e.state || "off"
    ), Ue = {
      heat: {
        id: "heat",
        label: "Heat",
        icon: "mdi:fire",
        col: `color-mix(in srgb, ${be} 85%, var(--mm-text))`,
        bg: _(j, 0.18),
        bdr: _(j, 0.45),
        glow: _(j, 0.28)
      },
      cool: {
        id: "cool",
        label: "Cool",
        icon: "mdi:snowflake",
        col: `color-mix(in srgb, ${re} 85%, var(--mm-text))`,
        bg: _(W, 0.18),
        bdr: _(W, 0.45),
        glow: _(W, 0.28)
      },
      heat_cool: {
        id: "heat_cool",
        label: "Auto",
        icon: "mdi:autorenew",
        col: `color-mix(in srgb, ${ue} 85%, var(--mm-text))`,
        bg: _(st, 0.18),
        bdr: _(st, 0.45),
        glow: _(st, 0.28)
      },
      auto: {
        id: "auto",
        label: "Auto",
        icon: "mdi:autorenew",
        col: `color-mix(in srgb, ${ue} 85%, var(--mm-text))`,
        bg: _(st, 0.18),
        bdr: _(st, 0.45),
        glow: _(st, 0.28)
      },
      dry: {
        id: "dry",
        label: "Dry",
        icon: "mdi:water-percent",
        col: `color-mix(in srgb, ${M} 85%, var(--mm-text))`,
        bg: _(bt, 0.18),
        bdr: _(bt, 0.45),
        glow: _(bt, 0.28)
      },
      fan_only: {
        id: "fan_only",
        label: "Fan",
        icon: "mdi:fan",
        col: `color-mix(in srgb, ${pe} 85%, var(--mm-text))`,
        bg: _(Ve, 0.18),
        bdr: _(Ve, 0.45),
        glow: _(Ve, 0.28)
      },
      off: {
        id: "off",
        label: "Off",
        icon: "mdi:power",
        col: "var(--mm-text)",
        bg: "color-mix(in srgb, var(--mm-text) 12%, var(--mm-bg-inner))",
        bdr: "color-mix(in srgb, var(--mm-text) 28%, transparent)",
        glow: "color-mix(in srgb, var(--mm-text) 14%, transparent)"
      }
    }, xe = Array.isArray(this._config.hvac_modes) && this._config.hvac_modes.length > 0 ? this._config.hvac_modes : null, Fe = Array.isArray(e.attributes.hvac_modes) ? e.attributes.hvac_modes : [];
    let J;
    if (xe)
      J = xe;
    else if (Fe.length > 0) {
      const O = ys.filter((Ct) => Fe.includes(Ct)), de = Fe.filter((Ct) => !ys.includes(Ct));
      J = [...O, ...de];
    } else
      J = ["heat", "cool", "auto", "fan_only", "off"];
    const De = J.map((O) => Ue[O] ? Ue[O] : {
      id: O,
      label: this._formatOptionLabel(O),
      icon: "mdi:thermostat",
      col: `color-mix(in srgb, ${pe} 85%, var(--mm-text))`,
      bg: _(Ve, 0.18),
      bdr: _(Ve, 0.45),
      glow: _(Ve, 0.28)
    }), Le = Array.isArray(e.attributes.fan_modes) ? e.attributes.fan_modes : [], Se = e.attributes.fan_mode, ne = Le.length > 0 && !E, ye = Array.isArray(e.attributes.swing_modes) ? e.attributes.swing_modes : [], V = e.attributes.swing_mode, S = this._config.show_swing_modes !== !1 && ye.length > 0 && !E, ee = Array.isArray(e.attributes.swing_horizontal_modes) ? e.attributes.swing_horizontal_modes : [], $e = e.attributes.swing_horizontal_mode, Ie = this._config.show_swing_modes !== !1 && ee.length > 0 && !E, qe = Array.isArray(e.attributes.preset_modes) ? e.attributes.preset_modes : [], T = e.attributes.preset_mode, fe = qe.length > 0 && !E, se = y ? W : b ? bt : $ ? Ve : v ? st : j, Ke = Z(se), We = e.attributes.supported_features, nt = We != null && We !== "" && !Number.isNaN(Number(We)), lt = nt ? Number(We) : 0, ji = !nt || (lt & (bs | vs)) !== 0 || Fe.includes("off"), oi = this._config.show_power === !0 || this._config.show_power !== !1 && ji, Ot = J.find((O) => O !== "off") ?? Fe.find((O) => O !== "off"), Ft = this._optimistic.value === !1 && !A ? "Off" : this._optimistic.value === !0 && A ? Ot ? this._formatOptionLabel(Ot) : "On" : Oe, Lt = !!this._config.show_steppers && F, Tt = t(e.attributes.humidity), dt = nt && (lt & Ga) !== 0 || Tt !== null, qi = this._config.show_target_humidity !== !1 && dt && !E, Ze = t(e.attributes.min_humidity) ?? 30, ht = t(e.attributes.max_humidity) ?? 99, Vi = t(e.attributes.target_humidity_step), ft = Vi !== null && Vi > 0 ? Vi : 1, sa = ht - Ze > 0 ? ht - Ze : 1, aa = this._draftHumidity ?? (Tt !== null ? Tt : Ze), mt = Math.min(ht, Math.max(Ze, aa)), oa = (mt - Ze) / sa * 100, Gn = ft < 1 ? mt.toFixed(1) : String(Math.round(mt)), Gi = this._config.secondary_info, Xn = Ft, Xi = Xe(e, Gi, Xn), ra = (Gi === "last-changed" || Gi === "last-updated") && Xi !== Xn, X = !!this._config.read_only, Yi = w(this._config.tap_action) || w(this._config.hold_action) || w(this._config.double_tap_action) || x;
    return d`
      <div class="card ${x ? "unavailable" : ""} ${X ? "read-only" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${Yi ? "interactive" : ""}"
          role=${Yi ? "button" : f}
          tabindex=${Yi ? "0" : f}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointercancel=${this._gesture.onPointerCancel}
          @pointerup=${this._gesture.onPointerUp}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div
            class="icon-circle"
            style="background:${Re};color:${le};box-shadow:${_e};"
          >
            <ha-icon .icon=${this._config.icon || ve}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">
              ${this._config.name || e.attributes.friendly_name || this._config.entity}
            </div>
            ${Xi ? ra ? d`<div class="sub">${Xi}</div>` : d`
                    <div class="sub">
                      <span
                        style="color:${E ? "var(--mm-subtle)" : I(le)};font-weight:600;"
                        >${Ft}</span
                      >
                    </div>
                  ` : ""}
          </div>
          ${U !== null || oe !== null || oi || this._config.show_schedule ? d`
                <div class="header-right">
                  ${U !== null || oe !== null ? d`
                        <div class="big-metrics">
                          ${U !== null ? d`<div class="big-temp">${U.toFixed(1)}${o}</div>` : ""}
                          ${oe !== null ? d`
                                <div class="big-humidity" title=${`Humidity: ${oe}%`}>
                                  <ha-icon icon="mdi:water"></ha-icon>
                                  <span>${oe}%</span>
                                </div>
                              ` : ""}
                        </div>
                      ` : ""}
                  ${oi ? d`
                        <button
                          type="button"
                          class="power-btn"
                          ?disabled=${X || x}
                          tabindex=${X ? "-1" : f}
                          aria-label=${E ? "Turn on" : "Turn off"}
                          aria-pressed=${E ? "false" : "true"}
                          style=${E ? "" : `background:${_(se, 0.18)};border-color:${_(se, 0.45)};color:${I(Ke)};box-shadow:0 0 10px ${_(se, 0.25)};`}
                          @pointerdown=${(O) => O.stopPropagation()}
                          @pointerup=${(O) => O.stopPropagation()}
                          @contextmenu=${(O) => O.stopPropagation()}
                          @keydown=${(O) => O.stopPropagation()}
                          @click=${(O) => {
      O.stopPropagation(), !X && !x && this._togglePower(E, lt, nt, Fe, Ot);
    }}
                        >
                          <ha-icon .icon=${"mdi:power"}></ha-icon>
                        </button>
                      ` : f}
                  ${this._config.show_schedule ? (() => {
      const O = this._getDelayTimerRemaining(), de = O ? `Timer active (${O} remaining)` : "Schedule action", Ct = d`
                          <button
                            type="button"
                            class="schedule-btn ${O ? "active" : ""}"
                            ?disabled=${X || x}
                            tabindex=${X ? "-1" : f}
                            aria-label=${de}
                            title=${de}
                            @pointerdown=${(Te) => Te.stopPropagation()}
                            @pointerup=${(Te) => Te.stopPropagation()}
                            @contextmenu=${(Te) => Te.stopPropagation()}
                            @keydown=${(Te) => Te.stopPropagation()}
                            @click=${(Te) => {
        Te.stopPropagation(), !X && !x && this._openScheduleDialog();
      }}
                          >
                            <ha-icon .icon=${O ? "mdi:timer" : "mdi:timer-outline"}></ha-icon>
                            ${O ? d`<span>${O}</span>` : f}
                          </button>
                        `;
      return O ? d`
                          <span class="schedule-control">
                            ${Ct}
                            <button
                              type="button"
                              class="schedule-quick-cancel"
                              ?disabled=${X || x}
                              aria-label="Cancel timer"
                              title="Cancel timer"
                              @pointerdown=${(Te) => Te.stopPropagation()}
                              @pointerup=${(Te) => Te.stopPropagation()}
                              @contextmenu=${(Te) => Te.stopPropagation()}
                              @keydown=${(Te) => Te.stopPropagation()}
                              @click=${(Te) => {
        Te.stopPropagation(), !X && !x && this._cancelScheduledTimer();
      }}
                            >
                              <ha-icon .icon=${"mdi:close"}></ha-icon>
                            </button>
                          </span>
                        ` : Ct;
    })() : f}
                </div>
              ` : ""}
        </div>

        <div class="slider-wrap ${this._isDragging ? "dragging" : ""} ${F ? "" : "collapsed"}">
          <div class="slider-row">
            ${Lt ? d`
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Decrease temperature"
                    ?disabled=${X || x || R <= l}
                    tabindex=${X ? "-1" : f}
                    @click=${X ? f : () => this._stepTemp(R, -m, l, h, m)}
                  >
                    <ha-icon icon="mdi:minus"></ha-icon>
                  </button>
                ` : f}
            <div class="slider-main">
              <div
                class="bubble ${F ? "" : "hidden"}"
                style="left:${Qe(q)};color:${I(ae)};text-shadow:0 0 10px ${_(K, 0.45)};"
              >
                ${F ? `${m < 1 ? B.toFixed(1) : Math.round(B)}${o}` : ""}
              </div>
              <div class="slider-track-wrap">
                <div class="slider-track">
                  <div class="slider-fill" style=${ze}></div>
                  ${P !== null ? d`
                        <div
                          class="curr-marker"
                          title=${`Current: ${U.toFixed(1)}${o}`}
                          style="left:${Qe(P)};background:${ce};box-shadow:0 0 0 1px ${_(te, 0.55)}, 0 0 10px ${_(te, 0.75)};"
                        ></div>
                      ` : ""}
                </div>
                <input
                  type="range"
                  class=${F ? "" : "hidden-thumb"}
                  ?disabled=${!F || X}
                  tabindex=${X ? "-1" : f}
                  min=${l}
                  max=${h}
                  step=${m}
                  .value=${String(R)}
                  aria-label="Target temperature"
                  aria-valuetext=${`${m < 1 ? B.toFixed(1) : Math.round(B)}${o}`}
                  style="--thumb-color:${ae};--thumb-glow:${_(K, 0.55)};"
                  @input=${this._onInput}
                  @change=${this._onChange}
                />
              </div>
            </div>
            ${Lt ? d`
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Increase temperature"
                    ?disabled=${X || x || R >= h}
                    tabindex=${X ? "-1" : f}
                    @click=${X ? f : () => this._stepTemp(R, m, l, h, m)}
                  >
                    <ha-icon icon="mdi:plus"></ha-icon>
                  </button>
                ` : f}
          </div>
          <div class="range-labels">
            <span>${l}${o}</span>
            <span>${h}${o}</span>
          </div>
        </div>

        ${De.length > 0 ? d`
              <div
                class="modes"
                role="group"
                aria-label="HVAC mode"
                style="grid-template-columns: repeat(${Math.min(De.length, 6)}, minmax(0, 1fr));"
              >
                ${De.map((O) => {
      const de = O.id === "auto" && !J.includes("heat_cool") ? v : e.state === O.id;
      return d`
                    <button
                      type="button"
                      class="mode-btn"
                      ?disabled=${X || x}
                      aria-disabled=${X || x ? "true" : f}
                      aria-pressed=${de ? "true" : "false"}
                      style=${de ? `background:${O.bg};border-color:${O.bdr};color:${O.col};box-shadow:0 0 14px ${O.glow};` : ""}
                      @click=${X ? f : () => this._setMode(O.id)}
                    >
                      <ha-icon .icon=${O.icon}></ha-icon>
                      <span>${O.label}</span>
                    </button>
                  `;
    })}
              </div>
            ` : ""}

        ${ne ? d`
              <div class="fan-row mm-pill-section" role="group" aria-label="Fan mode">
                <span class="fan-label mm-pill-label">
                  <ha-icon icon="mdi:fan"></ha-icon>
                  <span>Fan</span>
                </span>
                <div class="fan-pills mm-pill-list">
                  ${Le.map((O) => {
      const de = Se === O;
      return d`
                      <button
                        type="button"
                        class="fan-pill ${de ? "active" : ""}"
                        ?disabled=${X || x}
                        aria-disabled=${X || x ? "true" : f}
                        aria-pressed=${de ? "true" : "false"}
                        style=${de ? `background:${_(Ve, 0.18)};border-color:${_(Ve, 0.45)};color:color-mix(in srgb, ${pe} 85%, var(--mm-text));box-shadow:0 0 10px ${_(Ve, 0.25)};` : ""}
                        @click=${X ? f : () => this._setFanMode(O)}
                      >
                        ${this._formatOptionLabel(O)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${S ? d`
              <div class="fan-row mm-pill-section" role="group" aria-label="Swing mode">
                <span class="fan-label mm-pill-label">
                  <ha-icon icon="mdi:arrow-oscillating"></ha-icon>
                  <span>Swing</span>
                </span>
                <div class="fan-pills mm-pill-list">
                  ${ye.map((O) => {
      const de = V === O;
      return d`
                      <button
                        type="button"
                        class="fan-pill ${de ? "active" : ""}"
                        ?disabled=${X || x}
                        aria-disabled=${X || x ? "true" : f}
                        aria-pressed=${de ? "true" : "false"}
                        style=${de ? `background:${_(se, 0.18)};border-color:${_(se, 0.45)};color:color-mix(in srgb, ${Ke} 85%, var(--mm-text));box-shadow:0 0 10px ${_(se, 0.25)};` : ""}
                        @click=${X ? f : () => this._setSwingMode(O)}
                      >
                        ${this._formatOptionLabel(O)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${Ie ? d`
              <div class="fan-row mm-pill-section" role="group" aria-label="Horizontal swing mode">
                <span class="fan-label mm-pill-label">
                  <ha-icon .icon=${"mdi:arrow-left-right"}></ha-icon>
                  <span>H-Swing</span>
                </span>
                <div class="fan-pills mm-pill-list">
                  ${ee.map((O) => {
      const de = $e === O;
      return d`
                      <button
                        type="button"
                        class="fan-pill ${de ? "active" : ""}"
                        ?disabled=${X || x}
                        aria-disabled=${X || x ? "true" : f}
                        aria-pressed=${de ? "true" : "false"}
                        style=${de ? `background:${_(se, 0.18)};border-color:${_(se, 0.45)};color:color-mix(in srgb, ${Ke} 85%, var(--mm-text));box-shadow:0 0 10px ${_(se, 0.25)};` : ""}
                        @click=${X ? f : () => this._setSwingHorizontalMode(O)}
                      >
                        ${this._formatOptionLabel(O)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${fe ? d`
              <div class="fan-row mm-pill-section" role="group" aria-label="Preset mode">
                <span class="fan-label mm-pill-label">
                  <ha-icon icon="mdi:tune-variant"></ha-icon>
                  <span>Preset</span>
                </span>
                <div class="fan-pills mm-pill-list">
                  ${qe.map((O) => {
      const de = T === O;
      return d`
                      <button
                        type="button"
                        class="fan-pill ${de ? "active" : ""}"
                        ?disabled=${X || x}
                        aria-disabled=${X || x ? "true" : f}
                        aria-pressed=${de ? "true" : "false"}
                        style=${de ? `background:${_(se, 0.18)};border-color:${_(se, 0.45)};color:color-mix(in srgb, ${Ke} 85%, var(--mm-text));box-shadow:0 0 10px ${_(se, 0.25)};` : ""}
                        @click=${X ? f : () => this._setPresetMode(O)}
                      >
                        ${this._formatOptionLabel(O)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${qi ? d`
              <div class="humidity-control" role="group" aria-label="Target humidity">
                <div class="humidity-header">
                  <span class="fan-label mm-pill-label">
                    <ha-icon icon="mdi:water-percent"></ha-icon>
                    <span>Humidity</span>
                  </span>
                  <span class="humidity-value">${Gn}%</span>
                </div>
                <div class="humidity-slider-row">
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Decrease humidity"
                    ?disabled=${X || x || mt <= Ze}
                    tabindex=${X ? "-1" : f}
                    @click=${X ? f : () => this._stepHumidity(mt, -ft, Ze, ht, ft)}
                  >
                    <ha-icon icon="mdi:minus"></ha-icon>
                  </button>
                  <div class="slider-track-wrap">
                    <div class="slider-track">
                      <div
                        class="slider-fill"
                        style="width:${Qe(oa)};opacity:1;background:${re};"
                      ></div>
                    </div>
                    <input
                      type="range"
                      ?disabled=${X || x}
                      tabindex=${X ? "-1" : f}
                      min=${Ze}
                      max=${ht}
                      step=${ft}
                      .value=${String(mt)}
                      aria-label="Target humidity"
                      aria-valuetext=${`${Gn}%`}
                      style="--thumb-color:${re};--thumb-glow:${_(W, 0.55)};"
                      @input=${this._onHumidityInput}
                      @change=${(O) => this._onHumidityChange(O, Ze, ht, ft)}
                    />
                  </div>
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Increase humidity"
                    ?disabled=${X || x || mt >= ht}
                    tabindex=${X ? "-1" : f}
                    @click=${X ? f : () => this._stepHumidity(mt, ft, Ze, ht, ft)}
                  >
                    <ha-icon icon="mdi:plus"></ha-icon>
                  </button>
                </div>
              </div>
            ` : f}
      </div>

      ${this._scheduleDialogOpen ? this._renderScheduleDialog() : f}
    `;
  }
  _renderScheduleDialog() {
    var u, p, g, y;
    const e = (u = this.hass) == null ? void 0 : u.states[this._config.entity];
    if (!e) return f;
    const t = this._resolveScheduleHelpers(), i = ((y = (g = (p = this.hass) == null ? void 0 : p.config) == null ? void 0 : g.unit_system) == null ? void 0 : y.temperature) || "°C", n = i === "°F", s = this._config.min_temp ?? e.attributes.min_temp ?? (n ? 60 : 16), a = this._config.max_temp ?? e.attributes.max_temp ?? (n ? 86 : 30), r = this._config.step ?? e.attributes.target_temp_step ?? 0.5, o = Array.isArray(e.attributes.hvac_modes) && e.attributes.hvac_modes.length > 0 ? e.attributes.hvac_modes : ["off", "heat", "cool", "dry", "fan_only", "auto"], l = Array.isArray(e.attributes.fan_modes) && e.attributes.fan_modes.length > 0 ? e.attributes.fan_modes : ["auto", "low", "medium", "high"], h = this._getDelayTimerRemaining(), m = t.mode === "none";
    return d`
      <div class="schedule-dialog-overlay" @click=${this._closeScheduleDialog}>
        <div
          class="schedule-dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Schedule HVAC Action"
          @click=${(b) => b.stopPropagation()}
        >
          <div class="schedule-dialog-header">
            <h2 class="schedule-dialog-title">Schedule HVAC Action</h2>
            <button
              type="button"
              class="schedule-dialog-close"
              aria-label="Close"
              @click=${this._closeScheduleDialog}
            >
              <ha-icon .icon=${"mdi:close"}></ha-icon>
            </button>
          </div>

          <div class="schedule-dialog-content">
            ${h ? d`
                  <div class="schedule-active-banner" role="status">
                    <span>Timer active · ${h} remaining</span>
                    <button
                      type="button"
                      class="schedule-cancel-link"
                      @click=${() => this._cancelScheduledTimer()}
                    >
                      Cancel Timer
                    </button>
                  </div>
                ` : f}
            ${m ? d`
                  <div class="schedule-form-hint" role="status">
                    Countdown runs in this browser tab only. Configure a Timer Entity or Script Entity for persistent cross-device scheduling.
                  </div>
                ` : f}
            <div class="schedule-form-group">
              <label class="schedule-form-label">Delay (minutes)</label>
              <input
                type="number"
                class="schedule-form-input"
                .value=${String(this._scheduleMinutes)}
                @input=${(b) => {
      const $ = parseFloat(b.target.value);
      this._scheduleMinutes = Number.isNaN($) ? 30 : $;
    }}
                min="1"
                max="480"
              />
              <div class="schedule-form-hint">Delay before action executes (1-480 minutes)</div>
            </div>

            <div class="schedule-form-group">
              <label class="schedule-form-label">HVAC Mode</label>
              <select
                class="schedule-form-select"
                name="hvac_mode"
                @change=${(b) => {
      this._scheduleHvacMode = b.target.value;
    }}
              >
                ${o.map(
      (b) => d`
                    <option value=${b} .selected=${this._scheduleHvacMode === b}>
                      ${this._formatOptionLabel(b)}
                    </option>
                  `
    )}
              </select>
              <div class="schedule-form-hint">Target HVAC mode</div>
            </div>

            <div class="schedule-form-group">
              <label class="schedule-form-label">Temperature (${i})</label>
              <input
                type="number"
                class="schedule-form-input"
                .value=${String(this._scheduleTemperature)}
                @input=${(b) => {
      const $ = parseFloat(b.target.value);
      this._scheduleTemperature = Number.isNaN($) ? 21 : $;
    }}
                min=${s}
                max=${a}
                step=${r}
              />
              <div class="schedule-form-hint">Target temperature (ignored when mode is off)</div>
            </div>

            <div class="schedule-form-group">
              <label class="schedule-form-label">Fan Mode</label>
              <select
                class="schedule-form-select"
                name="fan_mode"
                @change=${(b) => {
      this._scheduleFanMode = b.target.value;
    }}
              >
                ${l.map(
      (b) => d`
                    <option value=${b} .selected=${this._scheduleFanMode === b}>
                      ${this._formatOptionLabel(b)}
                    </option>
                  `
    )}
              </select>
              <div class="schedule-form-hint">Target fan mode (ignored when mode is off)</div>
            </div>

            <div class="action-buttons">
              <button
                type="button"
                class="schedule-btn-primary"
                ?disabled=${this._feedback.isInFlight}
                @click=${() => this._executeScheduledAction(
      this._scheduleMinutes,
      this._scheduleHvacMode,
      this._scheduleTemperature,
      this._scheduleFanMode
    )}
              >
                Schedule Action
              </button>
              <button
                type="button"
                class="schedule-btn-secondary"
                @click=${this._closeScheduleDialog}
              >
                Cancel
              </button>
            </div>

            ${this._scheduleError ? d`<div class="schedule-error" role="alert">${this._scheduleError}</div>` : this._feedback.error ? d`<div class="schedule-error" role="alert">Failed to schedule action</div>` : f}
          </div>
        </div>
      </div>
    `;
  }
};
Ai.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftTemp: { state: !0 },
  _draftHumidity: { state: !0 },
  _scheduleDialogOpen: { state: !0 },
  _scheduleMinutes: { state: !0 },
  _scheduleHvacMode: { state: !0 },
  _scheduleTemperature: { state: !0 },
  _scheduleFanMode: { state: !0 },
  _scheduleError: { state: !0 }
}, Ai.styles = [
  Ee,
  ai,
  Ws,
  $t,
  kt,
  me`
      .card {
        height: 100%;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: 18px;
        padding: 16px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 14px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .header {
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: default;
        user-select: none;
        outline: none;
      }
      .header.interactive {
        cursor: pointer;
      }
      .header.interactive:active .icon-circle {
        transform: scale(0.94);
      }
      .icon-circle {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        --mdc-icon-size: 20px;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .title-wrap {
        flex: 1;
        min-width: 0;
      }
      .title {
        font-size: 15px;
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .sub {
        font-size: 13px;
        color: var(--mm-muted);
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .header-right {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-shrink: 0;
      }
      .big-metrics {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 3px;
        flex-shrink: 0;
      }
      .range-labels {
        align-items: center;
        gap: 8px;
      }
      .big-temp {
        font-size: 24px;
        font-weight: 700;
        color: var(--mm-text);
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
        letter-spacing: var(--mm-display-tracking);
        line-height: 1;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .big-humidity {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        font-size: 12px;
        font-weight: 600;
        color: var(--mm-muted);
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
        line-height: 1;
        --mdc-icon-size: 13px;
      }
      .modes {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(54px, 1fr));
        gap: 6px;
      }
      .mode-btn {
        appearance: none;
        font-family: inherit;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
        min-width: 0;
        min-height: 36px;
        padding: 8px 4px;
        border-radius: 10px;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-icon-color);
        font-size: 11.5px;
        font-weight: 600;
        line-height: 1;
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
        --mdc-icon-size: 15px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      @media (hover: hover) {
        .mode-btn:hover {
          color: var(--mm-text);
        }
        .fan-pill:hover {
          color: var(--mm-text);
        }
      }
      .mode-btn:active {
        transform: scale(0.96);
      }
      .fan-pill {
        appearance: none;
        font-family: inherit;
        min-height: 32px;
        padding: 6px 12px;
        border-radius: 999px;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-muted);
        font-size: 11.5px;
        font-weight: 600;
        line-height: 1.2;
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .fan-pill:active {
        transform: scale(0.95);
      }
      .humidity-control {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding-top: 2px;
      }
      .humidity-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .humidity-value {
        font-size: 12.5px;
        font-weight: 700;
        color: var(--mm-text);
        font-variant-numeric: tabular-nums;
      }
      .humidity-slider-row {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .humidity-slider-row .slider-track-wrap {
        flex: 1;
        min-width: 0;
      }
      .humidity-slider-row .stepper-btn {
        width: 28px;
        height: 28px;
        --mdc-icon-size: 16px;
      }
      .card.read-only input[type="range"],
      .card.read-only .mode-btn,
      .card.read-only .fan-pill,
      .card.read-only .stepper-btn,
      .card.read-only .power-btn,
      .card.read-only .schedule-btn {
        cursor: default;
        pointer-events: none;
      }
      .card.read-only .mode-btn:disabled,
      .card.read-only .fan-pill:disabled,
      .card.read-only .stepper-btn:disabled,
      .card.read-only .power-btn:disabled,
      .card.read-only .schedule-btn:disabled {
        opacity: 1;
      }
    `
];
let yn = Ai;
we("matte-climate-card", yn);
const Xa = [56, 189, 248], Ya = [245, 158, 11], Wa = 8;
function nn(c) {
  return c.replace(/_/g, " ").replace(/^\w/, (e) => e.toUpperCase());
}
const Ei = class Ei extends ge {
  constructor() {
    super(), this._ticker = new Je(this), this._feedback = new Pe(this), this._schedule = new St(this), this._optimistic = new Ht(this), this._lastEntityRef = null, this._clearDraftTimer = null, this._isDragging = !1, this._gesture = new Ae({
      onTap: () => {
        !this.hass || !this._config || (w(this._config.tap_action) ? N(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isEntityUnavailable() && N(this, this.hass, { action: "more-info" }, this._config.entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || N(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || N(
          this,
          this.hass,
          this._config.double_tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    }), this._draftTemp = null;
  }
  _isEntityUnavailable() {
    var e, t;
    return ct((t = this.hass) == null ? void 0 : t.states[((e = this._config) == null ? void 0 : e.entity) ?? ""]);
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), this._ticker.sync((e = this._config) == null ? void 0 : e.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._schedule.clear(), this._optimistic.clear(), this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null), this._ticker.clear();
  }
  willUpdate(e) {
    var t, i;
    e.has("hass") && ((t = this._config) != null && t.entity) && this._optimistic.reconcile((i = this.hass) == null ? void 0 : i.states[this._config.entity]);
  }
  updated(e) {
    var t, i, n;
    if (e.has("hass") && this._draftTemp !== null && !this._isDragging) {
      const s = (i = this.hass) == null ? void 0 : i.states[((t = this._config) == null ? void 0 : t.entity) ?? ""];
      s && s !== this._lastEntityRef && (this._draftTemp = null, this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null));
    }
    this._schedule.syncSelects(this.shadowRoot), this._schedule.syncHaTimer(this.hass, (n = this._config) == null ? void 0 : n.timer_entity);
  }
  setConfig(e) {
    if (!e.entity)
      throw new Error("Water heater entity is required");
    this._config = { ...e }, this._ticker.sync(this._config.secondary_info);
  }
  getCardSize() {
    return 4;
  }
  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 12 };
  }
  static getStubConfig() {
    return {
      type: "custom:matte-water-heater-card",
      entity: "water_heater.electric_water_heater",
      name: "Water Heater"
    };
  }
  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          required: !0,
          selector: { entity: { domain: "water_heater" } }
        },
        D(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Y("Controls & Switches", "mdi:tune-variant", [
          D(
            { name: "show_power", selector: { boolean: {} } },
            { name: "show_schedule", selector: { boolean: {} } }
          ),
          zt(),
          D(
            { name: "show_modes", selector: { boolean: {} } },
            { name: "show_steppers", selector: { boolean: {} } }
          ),
          { name: "read_only", selector: { boolean: {} } },
          {
            name: "power_entity",
            selector: { entity: { domain: "sensor", device_class: "power" } }
          },
          {
            name: "switches",
            selector: { entity: { domain: "switch", multiple: !0 } }
          }
        ]),
        Y("Temperature Range & Colors", "mdi:thermometer-lines", [
          D(
            {
              name: "min_temp",
              selector: { number: { min: 10, max: 160, step: 0.5, mode: "box" } }
            },
            {
              name: "max_temp",
              selector: { number: { min: 30, max: 200, step: 0.5, mode: "box" } }
            }
          ),
          {
            name: "step",
            selector: { number: { min: 0.5, max: 5, step: 0.5, mode: "box" } }
          },
          D(
            { name: "cold_color", selector: { color_rgb: {} } },
            { name: "hot_color", selector: { color_rgb: {} } }
          )
        ]),
        Y("Appearance", "mdi:palette-outline", [
          {
            name: "secondary_info",
            selector: {
              select: {
                options: et,
                mode: "dropdown"
              }
            }
          }
        ]),
        He()
      ],
      computeLabel: Me({
        entity: "Water Heater Entity",
        min_temp: "Minimum Temperature",
        max_temp: "Maximum Temperature",
        step: "Temperature Step",
        show_modes: "Show Operation Modes",
        show_power: "Show Header Power Toggle",
        show_schedule: "Show Schedule Button",
        timer_entity: "Timer Entity (Optional)",
        show_steppers: "Show − / + Steppers",
        power_entity: "Power Sensor",
        switches: "Nested Switches",
        cold_color: "Cold Color",
        hot_color: "Hot Color"
      }),
      computeHelper: Ne({
        switches: "Displayed in a 2×2 switch grid below the slider.",
        power_entity: "Optional live wattage readout shown in the header.",
        min_temp: "Leave blank to use the entity's default minimum.",
        max_temp: "Leave blank to use the entity's default maximum.",
        timer_entity: "Optional native HA timer.* helper (enable restore: true and use a timer.finished automation for cross-device scheduling). Leave blank for browser fallback."
      })
    };
  }
  _onInput(e) {
    var t;
    (t = this._config) != null && t.read_only || (this._isDragging = !0, this._draftTemp = Number(e.target.value));
  }
  _commitTemp(e, t = "light") {
    var n;
    this._isDragging = !1, this._draftTemp = e, this._lastEntityRef = ((n = this.hass) == null ? void 0 : n.states[this._config.entity]) ?? null, this._clearDraftTimer !== null && window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = window.setTimeout(() => {
      this._draftTemp = null, this._clearDraftTimer = null;
    }, 1500), L(this, t);
    const i = this.hass.callService(
      "water_heater",
      "set_temperature",
      { temperature: e },
      { entity_id: this._config.entity }
    );
    i && typeof i.catch == "function" && i.catch(() => {
      this._draftTemp = null;
    }), this._feedback.track(i);
  }
  _onChange(e) {
    var i;
    if ((i = this._config) != null && i.read_only) return;
    const t = Number(e.target.value);
    this._commitTemp(t, "light");
  }
  _stepTemp(e, t, i, n, s) {
    var l;
    if ((l = this._config) != null && l.read_only) return;
    const a = Math.min(n, Math.max(i, e + t)), r = Number((i + Math.round((a - i) / s) * s).toFixed(2)), o = Math.min(n, Math.max(i, r));
    o !== e && this._commitTemp(o, "selection");
  }
  _setOperationMode(e) {
    var t;
    (t = this._config) != null && t.read_only || this._feedback.callService(
      this.hass,
      "water_heater",
      "set_operation_mode",
      { operation_mode: e },
      "selection",
      { entity_id: this._config.entity }
    );
  }
  _togglePower(e) {
    var i, n;
    if ((i = this._config) != null && i.read_only) return;
    const t = (n = this.hass) == null ? void 0 : n.states[this._config.entity];
    this._optimistic.callService(
      e,
      t,
      this._feedback,
      this.hass,
      "water_heater",
      e ? "turn_on" : "turn_off",
      {},
      "medium",
      { entity_id: this._config.entity }
    );
  }
  render() {
    var Le, Se, ne, ye;
    if (!this.hass || !this._config) return d``;
    const e = this.hass.states[this._config.entity];
    if (!e) return Ye(this._config.entity);
    const t = (V) => {
      if (V == null || V === "") return null;
      const S = Number(V);
      return Number.isFinite(S) ? S : null;
    }, i = (ne = (Se = (Le = this.hass) == null ? void 0 : Le.config) == null ? void 0 : Se.unit_system) == null ? void 0 : ne.temperature, n = t(e.attributes.min_temp), s = t(e.attributes.max_temp), a = t(e.attributes.target_temp_step), r = i === "°F" || !i && (s !== null && s > 100 || this._config.max_temp !== void 0 && this._config.max_temp > 100), o = i || (r ? "°F" : "°C"), l = this._config.min_temp ?? (n !== null ? n : r ? 100 : 40), h = this._config.max_temp ?? (s !== null ? s : r ? 165 : 75), m = this._config.step ?? (a !== null && a > 0 ? a : 1), u = e.attributes.temperature, p = u != null && u !== "" && !Number.isNaN(Number(u)), g = e.state === "unavailable" || e.state === "unknown", y = e.state === "off" || g, b = g ? !0 : this._optimistic.value !== null ? !this._optimistic.value : y, $ = !b && (this._draftTemp !== null || p), v = this._draftTemp ?? (p ? Number(u) : l), x = Math.min(h, Math.max(l, v)), A = h - l || 1, E = (x - l) / A * 100, F = e.attributes.current_temperature, R = F != null && F !== "" && !Number.isNaN(Number(F)) ? Number(F) : null, q = R !== null ? Math.min(h, Math.max(l, R)) : null, C = q !== null ? (q - l) / A * 100 : null, H = he(this._config.cold_color, Xa), U = he(this._config.hot_color, Ya), Q = Z(H);
    Z(U);
    const P = wt(H, U, E / 100), z = Z(P), G = C !== null ? wt(H, U, C / 100) : null, ie = G !== null ? Z(G) : "", oe = b ? "background:var(--mm-icon-bg);color:var(--mm-icon-color);box-shadow:none;" : `background:linear-gradient(135deg, ${_(H, 0.22)}, ${_(U, 0.22)});color:${z};box-shadow:0 0 14px ${_(P, 0.32)};`, W = $ ? `width:${Qe(E)};opacity:1;background:linear-gradient(to right, ${Q} 0%, ${z} 100%);` : "width:0%;opacity:0;", j = this._config.power_entity ? this.hass.states[this._config.power_entity] : void 0, re = j && j.state !== "unavailable" && j.state !== "unknown" && j.state !== "" ? Number(j.state) : NaN, be = Number.isFinite(re), ue = be ? re : 0, pe = b ? e.state === "off" ? "Off" : nn(e.state) : "On", M = Math.round(ue), K = be ? ue > 10 ? `Heating · ${M} W` : `${M} W standby` : !b && e.state !== "on" ? nn(e.state) : "", ae = e.attributes.supported_features, te = ae != null && ae !== "" && !Number.isNaN(Number(ae)), ce = te ? Number(ae) : 0, le = this._config.show_power === !0 || this._config.show_power !== !1 && (!te || (ce & Wa) !== 0), Re = Array.isArray(e.attributes.operation_list) ? e.attributes.operation_list : [], _e = e.attributes.operation_mode ?? e.state, ve = this._config.show_modes !== !1 && Re.length > 0, ze = !!this._config.show_steppers && $, Oe = this._config.secondary_info, Ue = K ? `${pe} · ${K}` : pe, xe = Xe(e, Oe, Ue), Fe = (Oe === "last-changed" || Oe === "last-updated") && xe !== Ue, J = !!this._config.read_only, De = w(this._config.tap_action) || w(this._config.hold_action) || w(this._config.double_tap_action) || g;
    return d`
      <div class="card ${g ? "unavailable" : ""} ${J ? "read-only" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${De ? "interactive" : ""}"
          role=${De ? "button" : f}
          tabindex=${De ? "0" : f}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointercancel=${this._gesture.onPointerCancel}
          @pointerup=${this._gesture.onPointerUp}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div class="icon-circle" style=${oe}>
            <ha-icon
              .icon=${this._config.icon || e.attributes.icon || "mdi:water-boiler"}
            ></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">
              ${this._config.name || e.attributes.friendly_name || this._config.entity}
            </div>
            ${xe ? Fe ? d`<div class="sub">${xe}</div>` : d`
                    <div class="sub">
                      <span
                        style="color:${b ? "var(--mm-subtle)" : I(k.green.hex)};font-weight:600;"
                        >${pe}</span
                      >${K ? ` · ${K}` : ""}
                    </div>
                  ` : ""}
          </div>
          ${R !== null || le || this._config.show_schedule ? d`
                <div class="header-right">
                  ${R !== null ? d`<div class="big-temp">${R.toFixed(1)}${o}</div>` : ""}
                  ${le ? d`
                        <button
                          type="button"
                          class="power-btn"
                          ?disabled=${J || g}
                          tabindex=${J ? "-1" : f}
                          aria-label=${b ? "Turn on" : "Turn off"}
                          aria-pressed=${b ? "false" : "true"}
                          style=${b ? "" : `background:${_(P, 0.18)};border-color:${_(P, 0.45)};color:${I(z)};box-shadow:0 0 10px ${_(P, 0.25)};`}
                          @pointerdown=${(V) => V.stopPropagation()}
                          @pointerup=${(V) => V.stopPropagation()}
                          @contextmenu=${(V) => V.stopPropagation()}
                          @keydown=${(V) => V.stopPropagation()}
                          @click=${(V) => {
      V.stopPropagation(), !J && !g && this._togglePower(b);
    }}
                        >
                          <ha-icon icon="mdi:power"></ha-icon>
                        </button>
                      ` : f}
                  ${this._config.show_schedule ? this._schedule.renderButton({
      disabled: J || g,
      hass: this.hass,
      timerEntity: this._config.timer_entity,
      feedback: this._feedback,
      onOpen: () => {
        const V = Array.isArray(e.attributes.operation_list) ? e.attributes.operation_list : [];
        this._schedule.openDialog({
          minutes: 30,
          action: b ? "turn_on" : "turn_off",
          mode: String(e.attributes.operation_mode || V[0] || ""),
          temperature: p ? Number(u) : x
        });
      }
    }) : f}
                </div>
              ` : ""}
        </div>

        <div class="slider-wrap ${this._isDragging ? "dragging" : ""} ${$ ? "" : "collapsed"}">
          <div class="slider-row">
            ${ze ? d`
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Decrease temperature"
                    ?disabled=${J || g || x <= l}
                    tabindex=${J ? "-1" : f}
                    @click=${J ? f : () => this._stepTemp(x, -m, l, h, m)}
                  >
                    <ha-icon icon="mdi:minus"></ha-icon>
                  </button>
                ` : f}
            <div class="slider-main">
              <div
                class="bubble ${$ ? "" : "hidden"}"
                style="left:${Qe(E)};color:${I(z)};text-shadow:0 0 10px ${_(P, 0.45)};"
              >
                ${$ ? `${m < 1 ? v.toFixed(1) : Math.round(v)}${o}` : ""}
              </div>
              <div class="slider-track-wrap">
                <div class="slider-track">
                  <div class="slider-fill" style=${W}></div>
                  ${C !== null && G !== null ? d`
                        <div
                          class="curr-marker"
                          title=${`Current: ${R.toFixed(1)}${o}`}
                          style="left:${Qe(C)};background:${ie};box-shadow:0 0 8px ${_(G, 0.75)};"
                        ></div>
                      ` : ""}
                </div>
                <input
                  type="range"
                  class=${$ ? "" : "hidden-thumb"}
                  ?disabled=${!$ || J}
                  tabindex=${J ? "-1" : f}
                  min=${l}
                  max=${h}
                  step=${m}
                  .value=${String(x)}
                  aria-label="Target temperature"
                  aria-valuetext=${`${m < 1 ? v.toFixed(1) : Math.round(v)}${o}`}
                  style="--thumb-color:${z};--thumb-glow:${_(P, 0.55)};"
                  @input=${this._onInput}
                  @change=${this._onChange}
                />
              </div>
            </div>
            ${ze ? d`
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Increase temperature"
                    ?disabled=${J || g || x >= h}
                    tabindex=${J ? "-1" : f}
                    @click=${J ? f : () => this._stepTemp(x, m, l, h, m)}
                  >
                    <ha-icon icon="mdi:plus"></ha-icon>
                  </button>
                ` : f}
          </div>
          <div class="range-labels">
            <span>${l}${o}</span>
            <span>${h}${o}</span>
          </div>
        </div>

        ${ve ? d`
              <div class="modes-row mm-pill-section" role="group" aria-label="Operation mode">
                <span class="modes-label mm-pill-label">
                  <ha-icon icon="mdi:tune-variant"></ha-icon>
                  <span>Mode</span>
                </span>
                <div class="mode-pills mm-pill-list">
                  ${Re.map((V) => {
      const S = _e === V, $e = V.toLowerCase() === "off" ? "background:color-mix(in srgb, var(--mm-text) 12%, var(--mm-bg-inner));border-color:color-mix(in srgb, var(--mm-text) 28%, transparent);color:var(--mm-text);" : `background:${_(P, 0.18)};border-color:${_(P, 0.45)};color:${I(z)};box-shadow:0 0 10px ${_(P, 0.25)};`;
      return d`
                      <button
                        type="button"
                        class="mode-pill ${S ? "active" : ""}"
                        ?disabled=${J || g}
                        aria-disabled=${J ? "true" : f}
                        aria-pressed=${S ? "true" : "false"}
                        style=${S ? $e : ""}
                        @click=${J ? f : () => this._setOperationMode(V)}
                      >
                        ${nn(V)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${(ye = this._config.switches) != null && ye.length ? d`
              <div class="switches">
                ${this._config.switches.map((V) => {
      const S = this.hass.states[V];
      if (!S) return "";
      const ee = S.state === "unavailable", $e = !ee && S.state === "on", Ie = (S.attributes.friendly_name || V).replace(/^(?:Electric\s+)?Water Heater\s+/i, ""), qe = () => {
        var T;
        (T = this._config) != null && T.read_only || (ee ? (L(this, "light"), je(this, V)) : (L(this, "selection"), this._feedback.run(
          () => this.hass.callService("switch", "toggle", {}, {
            entity_id: V
          })
        )));
      };
      return d`
                    <div
                      class="sw-tile ${$e ? "on" : ""} ${ee ? "unavailable" : ""}"
                      role=${J ? f : "button"}
                      tabindex=${J ? f : "0"}
                      aria-pressed=${$e ? "true" : "false"}
                      aria-label=${`${Ie}: ${S.state}`}
                      @click=${J ? f : qe}
                      @keydown=${J ? f : (T) => {
        (T.key === "Enter" || T.key === " ") && (T.preventDefault(), qe());
      }}
                      @contextmenu=${J ? f : (T) => {
        var fe;
        (fe = this._config) != null && fe.read_only || (T.preventDefault(), L(this, "light"), je(this, V));
      }}
                    >
                      <div class="sw-icon">
                        <ha-icon
                          .icon=${S.attributes.icon || "mdi:toggle-switch"}
                        ></ha-icon>
                      </div>
                      <div class="sw-info">
                        <div class="sw-name">${Ie}</div>
                        <div class="sw-state">${S.state}</div>
                      </div>
                    </div>
                  `;
    })}
              </div>
            ` : ""}
      </div>
      ${this._config.show_schedule ? this._schedule.renderDialog({
      hass: this.hass,
      entity: e,
      feedback: this._feedback,
      timerEntity: this._config.timer_entity,
      title: `Schedule ${name}`,
      actions: [
        { value: "turn_off", label: "Turn Off" },
        { value: "turn_on", label: "Turn On" },
        { value: "set_mode", label: "Set Mode / Temperature" }
      ],
      modeLabel: "Operation Mode",
      modes: Array.isArray(e.attributes.operation_list) ? e.attributes.operation_list : [],
      showModeForActions: ["turn_on", "set_mode"],
      tempLabel: `Temperature (${o})`,
      tempMin: l,
      tempMax: h,
      tempStep: m,
      showTempForActions: ["turn_on", "set_mode"],
      onSubmit: ({ minutes: V, action: S, mode: ee, temperature: $e }) => {
        const Ie = Rt(this.hass, this._config.timer_entity);
        if (Ie) {
          this._schedule.startHaTimer(this.hass, Ie, V, this._feedback);
          return;
        }
        const qe = S === "turn_off" ? "Turn off" : S === "set_mode" ? `${ee || "Set"} ${$e}${o}` : `Turn on ${$e}${o}`;
        this._schedule.scheduleDelayed(V, qe, this._feedback, async () => {
          if (S === "turn_off") {
            await this.hass.callService(
              "water_heater",
              "turn_off",
              {},
              { entity_id: this._config.entity }
            );
            return;
          }
          S === "turn_on" && await this.hass.callService(
            "water_heater",
            "turn_on",
            {},
            { entity_id: this._config.entity }
          ), ee && await this.hass.callService(
            "water_heater",
            "set_operation_mode",
            { operation_mode: ee },
            { entity_id: this._config.entity }
          ), Number.isNaN($e) || await this.hass.callService(
            "water_heater",
            "set_temperature",
            { temperature: $e },
            { entity_id: this._config.entity }
          );
        });
      }
    }) : f}
    `;
  }
};
Ei.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftTemp: { state: !0 }
}, Ei.styles = [
  Ee,
  ai,
  Ws,
  $t,
  kt,
  me`
      .card {
        height: 100%;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: 18px;
        padding: 16px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 14px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .header {
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: default;
        user-select: none;
        outline: none;
      }
      .header.interactive {
        cursor: pointer;
      }
      .header.interactive:active .icon-circle {
        transform: scale(0.94);
      }
      .icon-circle {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: var(--mm-icon-bg);
        color: var(--mm-icon-color);
        --mdc-icon-size: 20px;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .title-wrap {
        flex: 1;
        min-width: 0;
      }
      .title {
        font-size: 15px;
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .sub {
        font-size: 13px;
        color: var(--mm-muted);
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .header-right {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-shrink: 0;
      }
      .big-temp {
        font-size: 24px;
        font-weight: 700;
        color: var(--mm-text);
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
        letter-spacing: var(--mm-display-tracking);
        line-height: 1;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .switches {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
      }
      .sw-tile {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px;
        border-radius: var(--mm-radius-tile);
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        cursor: pointer;
        user-select: none;
        min-width: 0;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .sw-tile:active {
        transform: scale(0.97);
      }
      .sw-tile.on {
        border-color: rgba(56, 189, 248, 0.45);
        background: color-mix(in srgb, #38bdf8 10%, var(--mm-bg-inner));
        box-shadow: 0 0 14px rgba(56, 189, 248, 0.18);
      }
      .sw-icon {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        flex-shrink: 0;
        background: var(--mm-icon-bg);
        color: var(--mm-icon-color);
        display: flex;
        align-items: center;
        justify-content: center;
        --mdc-icon-size: 16px;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .sw-tile.on .sw-icon {
        background: rgba(56, 189, 248, 0.2);
        color: #38bdf8;
        box-shadow: 0 0 10px rgba(56, 189, 248, 0.35);
      }
      .sw-info {
        min-width: 0;
        flex: 1;
      }
      .sw-name {
        font-size: 13px;
        font-weight: 600;
        color: var(--mm-text);
        line-height: 1.2;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .sw-state {
        font-size: 11px;
        color: var(--mm-muted);
        text-transform: capitalize;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .sw-tile.on .sw-state {
        color: color-mix(in srgb, #38bdf8 82%, var(--mm-text));
      }
      .mode-pill {
        appearance: none;
        font-family: inherit;
        min-height: 32px;
        padding: 6px 12px;
        border-radius: 999px;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-muted);
        font-size: 11.5px;
        font-weight: 600;
        line-height: 1.2;
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      @media (hover: hover) {
        .mode-pill:hover {
          color: var(--mm-text);
        }
      }
      .mode-pill:active {
        transform: scale(0.95);
      }
      .card.read-only input[type="range"],
      .card.read-only .sw-tile,
      .card.read-only .mode-pill,
      .card.read-only .power-btn,
      .card.read-only .stepper-btn {
        cursor: default;
        pointer-events: none;
      }
      .card.read-only .mode-pill:disabled,
      .card.read-only .power-btn:disabled,
      .card.read-only .stepper-btn:disabled {
        opacity: 1;
      }
    `
];
let wn = Ei;
we("matte-water-heater-card", wn);
function Wt(c) {
  if (!Array.isArray(c)) return [];
  const e = /* @__PURE__ */ new Set(), t = [];
  for (const i of c) {
    if (typeof i != "string") continue;
    const n = i.trim();
    !n || e.has(n) || (e.add(n), t.push(n));
  }
  return t;
}
function ta(c) {
  if (typeof c == "string") {
    const t = c.trim();
    return t ? { entity: t } : null;
  }
  if (!c || typeof c != "object") return null;
  const e = {};
  return typeof c.entity == "string" && c.entity.trim() && (e.entity = c.entity.trim()), typeof c.name == "string" && c.name.trim() && (e.name = c.name.trim()), typeof c.icon == "string" && c.icon.trim() && (e.icon = c.icon.trim()), c.rgb_color !== void 0 && (e.rgb_color = c.rgb_color), c.color_temp_kelvin !== void 0 && c.color_temp_kelvin !== null && Number.isFinite(Number(c.color_temp_kelvin)) && (e.color_temp_kelvin = Math.round(Number(c.color_temp_kelvin))), c.brightness_pct !== void 0 && c.brightness_pct !== null && Number.isFinite(Number(c.brightness_pct)) && (e.brightness_pct = Math.min(100, Math.max(1, Math.round(Number(c.brightness_pct))))), typeof c.effect == "string" && c.effect.trim() && (e.effect = c.effect.trim()), !e.entity && !e.name && e.rgb_color === void 0 && e.color_temp_kelvin === void 0 && e.brightness_pct === void 0 && !e.effect ? null : e;
}
function Za(c) {
  var s, a, r;
  const e = (s = c.entity) == null ? void 0 : s.trim(), t = (a = c.name) == null ? void 0 : a.trim(), i = (r = c.icon) == null ? void 0 : r.trim();
  if (e && !t && !i && c.rgb_color === void 0 && c.color_temp_kelvin === void 0 && c.brightness_pct === void 0 && !c.effect)
    return e;
  const n = {};
  return e && (n.entity = e), t && (n.name = t), i && (n.icon = i), c.rgb_color !== void 0 && (n.rgb_color = c.rgb_color), c.color_temp_kelvin !== void 0 && (n.color_temp_kelvin = c.color_temp_kelvin), c.brightness_pct !== void 0 && (n.brightness_pct = c.brightness_pct), c.effect && (n.effect = c.effect), n;
}
const Qa = [2700, 4e3, 5500], Ja = /* @__PURE__ */ new Set(["hs", "xy", "rgb", "rgbw", "rgbww"]), eo = [
  { label: "Warm", rgb: [255, 196, 120] },
  { label: "Amber", rgb: [245, 158, 11] },
  { label: "Coral", rgb: [248, 113, 113] },
  { label: "Rose", rgb: [244, 114, 182] },
  { label: "Violet", rgb: [167, 139, 250] },
  { label: "Blue", rgb: [96, 165, 250] },
  { label: "Cyan", rgb: [56, 189, 248] },
  { label: "Mint", rgb: [52, 211, 153] }
], Mt = [245, 158, 11], sn = [255, 179, 71], an = [207, 232, 255];
function ws(c, e) {
  return Math.abs(c[0] - e[0]) <= 10 && Math.abs(c[1] - e[1]) <= 10 && Math.abs(c[2] - e[2]) <= 10;
}
const Pi = class Pi extends ge {
  constructor() {
    super(), this._isDragging = !1, this._isDraggingKelvin = !1, this._lastEntityRef = null, this._lastRgbEntityRef = null, this._lastKelvinEntityRef = null, this._lastSceneRef = null, this._clearDraftTimer = null, this._clearRgbDraftTimer = null, this._clearKelvinDraftTimer = null, this._clearSceneTimer = null, this._ticker = new Je(this), this._feedback = new Pe(this), this._schedule = new St(this), this._optimistic = new Ht(this), this._gesture = new Ae({
      onTap: () => {
        const e = this._effectiveTapAction();
        !this.hass || !this._config || !w(e) || N(
          this,
          this.hass,
          e,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onHold: () => {
        !this.hass || !this._config || !w(this._config.hold_action) || N(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || !w(this._config.double_tap_action) || N(
          this,
          this.hass,
          this._config.double_tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => w(this._effectiveTapAction()),
      hasHold: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    }), this._draftPct = null, this._draftRgb = null, this._draftKelvin = null, this._draftScene = null, this._modeTab = null;
  }
  _isEntityUnavailable() {
    var t, i, n, s;
    const e = (s = (n = (t = this.hass) == null ? void 0 : t.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : s.state;
    return e === "unavailable" || e === "unknown";
  }
  _effectiveTapAction() {
    if (this._config) {
      if (this._config.tap_action !== void 0) return this._config.tap_action;
      if (this._isEntityUnavailable()) return { action: "more-info" };
    }
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), this._ticker.sync((e = this._config) == null ? void 0 : e.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._schedule.clear(), this._optimistic.clear(), this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null), this._clearRgbDraftTimer !== null && (window.clearTimeout(this._clearRgbDraftTimer), this._clearRgbDraftTimer = null), this._clearKelvinDraftTimer !== null && (window.clearTimeout(this._clearKelvinDraftTimer), this._clearKelvinDraftTimer = null), this._clearSceneTimer !== null && (window.clearTimeout(this._clearSceneTimer), this._clearSceneTimer = null), this._ticker.clear();
  }
  willUpdate(e) {
    var t, i, n, s;
    if (e.has("hass") && ((t = this._config) != null && t.entity)) {
      const a = (i = this.hass) == null ? void 0 : i.states[this._config.entity];
      this._optimistic.reconcile(a), !this._isDragging && this._draftPct !== null && a !== this._lastEntityRef && (this._draftPct = null), this._draftRgb !== null && a !== this._lastRgbEntityRef && (this._draftRgb = null), !this._isDraggingKelvin && this._draftKelvin !== null && a !== this._lastKelvinEntityRef && (this._draftKelvin = null);
    }
    e.has("hass") && this._draftScene !== null && ((n = this._config) != null && n.scene_entity) && ((s = this.hass) == null ? void 0 : s.states[this._config.scene_entity]) !== this._lastSceneRef && (this._draftScene = null), this._schedule.syncSelects(this.shadowRoot);
  }
  updated() {
    var e;
    this._schedule.syncHaTimer(this.hass, (e = this._config) == null ? void 0 : e.timer_entity);
  }
  setConfig(e) {
    if (!e.entity) throw new Error("Light entity is required");
    this._config = {
      ...e,
      secondary_info: e.secondary_info || "state",
      accent: e.accent || "amber"
    }, this._ticker.sync(this._config.secondary_info);
  }
  getCardSize() {
    var i, n, s, a, r, o, l;
    const e = !!((i = this._config) != null && i.scene_entity) && Wt((n = this._config) == null ? void 0 : n.pinned_scenes).length > 0 || Array.isArray((s = this._config) == null ? void 0 : s.presets) && this._config.presets.length > 0;
    return ((a = this._config) == null ? void 0 : a.dimmable) === !1 && ((r = this._config) == null ? void 0 : r.color_support) === !1 && ((o = this._config) == null ? void 0 : o.color_temp) === !1 && !e && !((l = this._config) != null && l.show_effects) ? 1 : 3;
  }
  getGridOptions() {
    var i, n, s, a, r, o, l;
    const e = !!((i = this._config) != null && i.scene_entity) && Wt((n = this._config) == null ? void 0 : n.pinned_scenes).length > 0 || Array.isArray((s = this._config) == null ? void 0 : s.presets) && this._config.presets.length > 0;
    return ((a = this._config) == null ? void 0 : a.dimmable) === !1 && ((r = this._config) == null ? void 0 : r.color_support) === !1 && ((o = this._config) == null ? void 0 : o.color_temp) === !1 && !e && !((l = this._config) != null && l.show_effects) ? { columns: 6, rows: 1, min_columns: 6, min_rows: 1 } : { columns: 12, rows: "auto", min_columns: 6 };
  }
  static getStubConfig() {
    return {
      type: "custom:matte-light-card",
      entity: "light.living_room",
      name: "Living Room Light",
      icon: "mdi:lightbulb",
      secondary_info: "state",
      accent: "amber"
    };
  }
  static getConfigElement() {
    return document.createElement("matte-light-card-editor");
  }
  _togglePower(e) {
    var i;
    const t = (i = this.hass) == null ? void 0 : i.states[this._config.entity];
    this._optimistic.callService(
      !e,
      t,
      this._feedback,
      this.hass,
      "light",
      "toggle",
      {},
      "light",
      { entity_id: this._config.entity }
    );
  }
  _selectSceneOption(e, t) {
    var n;
    this._draftScene = t, this._lastSceneRef = ((n = this.hass) == null ? void 0 : n.states[e]) ?? null, this._clearSceneTimer !== null && window.clearTimeout(this._clearSceneTimer), this._clearSceneTimer = window.setTimeout(() => {
      this._draftScene = null, this._clearSceneTimer = null;
    }, 1500), L(this, "selection");
    const i = this.hass.callService(
      "select",
      "select_option",
      { option: t },
      { entity_id: e }
    );
    i && typeof i.catch == "function" && i.catch(() => {
      this._draftScene = null;
    }), this._feedback.track(i);
  }
  _activatePreset(e) {
    var r;
    if (L(this, "selection"), e.entity) {
      const o = e.entity.includes(".") ? e.entity.split(".")[0] : "scene";
      this._feedback.run(
        () => this.hass.callService(o, "turn_on", {}, { entity_id: e.entity })
      );
      return;
    }
    const t = (r = this.hass) == null ? void 0 : r.states[this._config.entity], i = {};
    let n = !1, s = !1, a = !1;
    if (e.rgb_color !== void 0) {
      const o = he(e.rgb_color, Mt);
      i.rgb_color = o, this._draftRgb = o, this._lastRgbEntityRef = t ?? null, n = !0, this._clearRgbDraftTimer !== null && window.clearTimeout(this._clearRgbDraftTimer), this._clearRgbDraftTimer = window.setTimeout(() => {
        this._draftRgb = null, this._clearRgbDraftTimer = null;
      }, 1500);
    } else if (e.color_temp_kelvin !== void 0) {
      const o = Math.round(Number(e.color_temp_kelvin));
      i.color_temp_kelvin = o, this._draftKelvin = o, this._lastKelvinEntityRef = t ?? null, s = !0, this._clearKelvinDraftTimer !== null && window.clearTimeout(this._clearKelvinDraftTimer), this._clearKelvinDraftTimer = window.setTimeout(() => {
        this._draftKelvin = null, this._clearKelvinDraftTimer = null;
      }, 1500);
    }
    if (e.brightness_pct !== void 0) {
      const o = Math.min(100, Math.max(1, Math.round(Number(e.brightness_pct))));
      i.brightness_pct = o, this._draftPct = o, this._lastEntityRef = t ?? null, a = !0, this._clearDraftTimer !== null && window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = window.setTimeout(() => {
        this._draftPct = null, this._clearDraftTimer = null;
      }, 1500);
    }
    e.effect && (i.effect = e.effect), this._optimistic.run(!0, t, this._feedback, () => {
      const o = this.hass.callService("light", "turn_on", i, {
        entity_id: this._config.entity
      });
      return o && typeof o.catch == "function" && o.catch(() => {
        n && (this._draftRgb = null), s && (this._draftKelvin = null), a && (this._draftPct = null);
      }), o;
    });
  }
  _onBrightnessInput(e) {
    this._isDragging = !0, this._draftPct = Number(e.target.value);
  }
  _onBrightnessChange(e) {
    var n;
    const t = Math.min(100, Math.max(0, Math.round(Number(e.target.value))));
    this._isDragging = !1, this._draftPct = t, this._lastEntityRef = ((n = this.hass) == null ? void 0 : n.states[this._config.entity]) ?? null, this._clearDraftTimer !== null && window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = window.setTimeout(() => {
      this._draftPct = null, this._clearDraftTimer = null;
    }, 1500), L(this, "light");
    const i = t === 0 ? this.hass.callService("light", "turn_off", {}, { entity_id: this._config.entity }) : this.hass.callService(
      "light",
      "turn_on",
      { brightness_pct: t },
      { entity_id: this._config.entity }
    );
    i && typeof i.catch == "function" && i.catch(() => {
      this._draftPct = null;
    }), this._feedback.track(i);
  }
  _setKelvin(e, t = "selection") {
    var n;
    this._isDraggingKelvin = !1, this._draftKelvin = e, this._lastKelvinEntityRef = ((n = this.hass) == null ? void 0 : n.states[this._config.entity]) ?? null, this._clearKelvinDraftTimer !== null && window.clearTimeout(this._clearKelvinDraftTimer), this._clearKelvinDraftTimer = window.setTimeout(() => {
      this._draftKelvin = null, this._clearKelvinDraftTimer = null;
    }, 1500), L(this, t);
    const i = this.hass.callService(
      "light",
      "turn_on",
      { color_temp_kelvin: e },
      { entity_id: this._config.entity }
    );
    i && typeof i.catch == "function" && i.catch(() => {
      this._draftKelvin = null;
    }), this._feedback.track(i);
  }
  _setEffect(e) {
    this._feedback.callService(
      this.hass,
      "light",
      "turn_on",
      { effect: e },
      "selection",
      { entity_id: this._config.entity }
    );
  }
  _onKelvinInput(e) {
    this._isDraggingKelvin = !0, this._draftKelvin = Number(e.target.value);
  }
  _onKelvinChange(e, t, i) {
    const n = Math.min(
      i,
      Math.max(t, Math.round(Number(e.target.value)))
    );
    this._setKelvin(n, "light");
  }
  _setModeTab(e) {
    this._modeTab = e, L(this, "selection");
  }
  _setRgbColor(e) {
    this._draftRgb = null, this._feedback.callService(
      this.hass,
      "light",
      "turn_on",
      { rgb_color: e },
      "selection",
      { entity_id: this._config.entity }
    );
  }
  _onColorInput(e, t) {
    const i = e.target.value;
    this._draftRgb = he(i, t);
  }
  _onColorChange(e, t) {
    const i = e.target.value, n = he(i, t);
    this._setRgbColor(n);
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const e = this.hass.states[this._config.entity];
    if (!e) return Ye(this._config.entity);
    const t = e.state === "on", i = e.state === "unavailable" || e.state === "unknown", n = i ? !1 : this._optimistic.value ?? t, s = this._config.show_power !== !1, a = Array.isArray(e.attributes.supported_color_modes) ? e.attributes.supported_color_modes.map((T) => String(T).toLowerCase()) : [], r = a.length > 0, o = this._config.dimmable !== void 0 ? !!this._config.dimmable : r ? a.some((T) => T !== "onoff" && T !== "unknown") : !0, l = this._config.color_support !== void 0 ? !!this._config.color_support : r ? a.some((T) => Ja.has(T)) : !1, h = this._config.color_temp !== void 0 ? !!this._config.color_temp : r ? a.includes("color_temp") : !1, m = l && h, u = m ? this._modeTab ?? (e.attributes.color_mode === "color_temp" ? "white" : "color") : h ? "white" : "color", p = k[this._config.accent || "amber"] || k.amber, g = he(p.hex, Mt), y = e.attributes.rgb_color, $ = n && Array.isArray(y) && y.length >= 3 && !y.slice(0, 3).some((T) => Number.isNaN(Number(T))) ? he(y, g) : null, v = this._draftRgb ?? $ ?? g, x = Z(v), A = e.attributes.brightness, E = A != null && A !== "" && !Number.isNaN(Number(A)), F = E ? Math.min(100, Math.max(0, Math.round(Number(A) / 255 * 100))) : n ? 100 : 0, B = Math.min(100, Math.max(0, this._draftPct ?? F)), R = Number(e.attributes.min_color_temp_kelvin ?? 2e3), q = Number(e.attributes.max_color_temp_kelvin ?? 6500), C = !Number.isNaN(R) && R > 0 ? R : 2e3, H = !Number.isNaN(q) && q > C ? q : Math.max(C + 500, 6500), U = e.attributes.color_temp_kelvin, Q = U != null && U !== "" && !Number.isNaN(Number(U)), P = Q ? Math.min(H, Math.max(C, Math.round(Number(U)))) : Math.round((C + H) / 2), z = Math.min(H, Math.max(C, Math.round(this._draftKelvin ?? P))), G = H > C ? Math.min(100, Math.max(0, (z - C) / (H - C) * 100)) : 0, ie = wt(sn, an, G / 100), oe = Z(ie), W = !i && (n || this._draftPct !== null), j = !i && (n || this._draftKelvin !== null), re = n || this._draftRgb !== null, be = re ? `background:${_(v, 0.18)};color:${x};box-shadow:0 0 14px ${_(v, 0.34)};` : "", ue = W ? `width:${Qe(B)};opacity:1;background:linear-gradient(to right, ${_(v, 0.65)} 0%, ${x} 100%);box-shadow:0 0 12px ${_(v, 0.55)}, 0 0 24px ${_(v, 0.28)};` : "width:0%;opacity:0;box-shadow:none;", pe = j ? `width:${Qe(G)};opacity:1;background:linear-gradient(to right, #FFB347 0%, ${oe} 100%);box-shadow:0 0 12px ${_(ie, 0.55)}, 0 0 24px ${_(ie, 0.28)};` : "width:0%;opacity:0;box-shadow:none;", M = j ? "background:linear-gradient(to right, rgba(255, 179, 71, 0.22), rgba(207, 232, 255, 0.22));" : "", K = this._config.name || e.attributes.friendly_name || this._config.entity, ae = this._config.icon || e.attributes.icon || "mdi:lightbulb", te = i ? e.state : n ? o && E ? `On · ${B}%` : "On" : "Off", ce = this._config.secondary_info, le = Xe(e, ce, te), Re = ce === "last-changed" || ce === "last-updated", _e = this._config.show_effects && Array.isArray(e.attributes.effect_list) ? e.attributes.effect_list.filter((T) => typeof T == "string" && T.trim() !== "") : [], ve = e.attributes.effect, ze = Qa.filter((T) => T >= C && T <= H), Oe = typeof this._config.scene_entity == "string" && this._config.scene_entity.trim() ? this._config.scene_entity.trim() : "", Ue = Oe ? Wt(this._config.pinned_scenes) : [], xe = Oe ? this.hass.states[Oe] : void 0, Fe = !xe || xe.state === "unavailable" || xe.state === "unknown", J = this._draftScene ?? (xe == null ? void 0 : xe.state) ?? "", De = Array.isArray(this._config.presets) ? this._config.presets.map(ta).filter((T) => !!T) : [], Le = Ue.length > 0 || De.length > 0, Se = !!this._config.collapse_when_off && !n && this._draftPct === null && this._draftRgb === null && this._draftKelvin === null, ne = Se || !o && !l && !h && !Le && _e.length === 0, ye = !Se && o, V = !Se && m, S = !Se && l && (!m || u === "color"), ee = !Se && h && (!m || u === "white"), $e = !Se && Le, Ie = !Se && _e.length > 0, qe = w(this._effectiveTapAction()) || w(this._config.hold_action) || w(this._config.double_tap_action);
    return d`
      <div
        class="card ${ne ? "compact" : ""} ${i ? "unavailable" : ""} ${this._feedback.stateClass}"
      >
        ${this._feedback.renderConfirm()}
        <div
          class="header ${qe ? "interactive" : ""}"
          role=${qe ? "button" : f}
          tabindex=${qe ? "0" : f}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointerup=${this._gesture.onPointerUp}
          @pointercancel=${this._gesture.onPointerCancel}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div class="icon-circle" style=${be}>
            <ha-icon .icon=${ae}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${K}</div>
            ${le ? d`<div
                  class="sub"
                  style=${`${n ? `color:${I(x)};` : ""}${Re ? "text-transform:none;" : ""}`}
                >
                  ${le}
                </div>` : ""}
          </div>
          ${o && W || s || this._config.show_schedule ? d`
                <div class="header-right">
                  ${o && W ? d`<div class="right-pct" style="color:${I(x)};">
                        ${B}%
                      </div>` : f}
                  ${s ? d`
                        <button
                          type="button"
                          class="power-btn"
                          ?disabled=${i}
                          aria-label=${n ? "Turn off" : "Turn on"}
                          aria-pressed=${n ? "true" : "false"}
                          style=${n ? `background:${_(v, 0.18)};border-color:${_(v, 0.45)};color:${I(x)};box-shadow:0 0 10px ${_(v, 0.25)};` : ""}
                          @pointerdown=${(T) => T.stopPropagation()}
                          @pointerup=${(T) => T.stopPropagation()}
                          @contextmenu=${(T) => T.stopPropagation()}
                          @keydown=${(T) => T.stopPropagation()}
                          @click=${(T) => {
      T.stopPropagation(), i || this._togglePower(n);
    }}
                        >
                          <ha-icon .icon=${"mdi:power"}></ha-icon>
                        </button>
                      ` : f}
                  ${this._config.show_schedule ? this._schedule.renderButton({
      disabled: i,
      hass: this.hass,
      timerEntity: this._config.timer_entity,
      feedback: this._feedback,
      onOpen: () => this._schedule.openDialog({
        minutes: 30,
        action: n ? "turn_off" : "turn_on",
        level: B > 0 ? B : 100
      })
    }) : f}
                </div>
              ` : f}
        </div>

        ${ye ? d`
              <div class="slider-wrap ${this._isDragging ? "dragging" : ""}">
                <div
                  class="mm-drag-bubble ${this._isDragging && W ? "" : "hidden"}"
                  style="${ti(B)}color:${I(x)};--mm-bubble-border:${_(v, 0.48)};--mm-bubble-glow:0 0 12px ${_(v, 0.22)};"
                >
                  ${this._isDragging && W ? `${B}%` : ""}
                </div>
                <div class="slider-track-wrap">
                  <div class="slider-track">
                    <div class="slider-fill" style=${ue}></div>
                  </div>
                  <input
                    type="range"
                    class=${W ? "" : "hidden-thumb"}
                    ?disabled=${i}
                    min="0"
                    max="100"
                    step="1"
                    .value=${String(B)}
                    aria-label="Brightness"
                    aria-valuetext=${`${B}%`}
                    style="--thumb-color:${x};--thumb-glow:${_(v, 0.55)};"
                    @input=${this._onBrightnessInput}
                    @change=${this._onBrightnessChange}
                  />
                </div>
              </div>
            ` : ""}
        ${V ? d`
              <div class="mode-toggle" role="tablist" aria-label="Light mode">
                <button
                  type="button"
                  role="tab"
                  ?disabled=${i}
                  tabindex=${i ? "-1" : f}
                  aria-selected=${u === "color" ? "true" : "false"}
                  class="mode-btn ${u === "color" ? "active" : ""}"
                  @click=${() => this._setModeTab("color")}
                >
                  Color
                </button>
                <button
                  type="button"
                  role="tab"
                  ?disabled=${i}
                  tabindex=${i ? "-1" : f}
                  aria-selected=${u === "white" ? "true" : "false"}
                  class="mode-btn ${u === "white" ? "active" : ""}"
                  @click=${() => this._setModeTab("white")}
                >
                  White
                </button>
              </div>
            ` : ""}
        ${S ? d`
              <div class="color-row">
                <div class="swatches">
                  ${eo.map((T) => {
      const fe = Z(T.rgb), Ke = n && $ !== null && ws($, T.rgb) ? `background:${fe};border-color:${fe};transform:scale(1.1);box-shadow:0 0 0 2px var(--mm-bg), 0 0 0 3.5px ${fe}, 0 0 12px ${_(T.rgb, 0.45)};` : `background:${fe};`;
      return d`
                      <button
                        type="button"
                        class="swatch"
                        ?disabled=${i}
                        tabindex=${i ? "-1" : f}
                        style=${Ke}
                        title=${T.label}
                        aria-label=${T.label}
                        @click=${() => this._setRgbColor(T.rgb)}
                      ></button>
                    `;
    })}
                </div>
                <label
                  class="color-picker-wrap"
                  title="Custom color"
                  style=${re && $ ? `border-color:${_(v, 0.6)};box-shadow:0 0 10px ${_(v, 0.3)};color:${x};` : ""}
                >
                  <ha-icon icon="mdi:palette"></ha-icon>
                  <input
                    type="color"
                    ?disabled=${i}
                    tabindex=${i ? "-1" : f}
                    aria-label="Custom color"
                    .value=${x}
                    @input=${(T) => this._onColorInput(T, v)}
                    @change=${(T) => this._onColorChange(T, v)}
                  />
                </label>
              </div>
            ` : ""}
        ${ee ? d`
              <div class="kelvin-panel">
                <div class="slider-wrap ${this._isDraggingKelvin ? "dragging" : ""}">
                  <div
                    class="mm-drag-bubble ${this._isDraggingKelvin && j ? "" : "hidden"}"
                    style="${ti(G)}color:${I(oe)};--mm-bubble-border:${_(ie, 0.48)};--mm-bubble-glow:0 0 12px ${_(ie, 0.22)};"
                  >
                    ${this._isDraggingKelvin && j ? `${z}K` : ""}
                  </div>
                  <div class="slider-track-wrap">
                    <div class="slider-track" style=${M}>
                      <div class="slider-fill" style=${pe}></div>
                    </div>
                    <input
                      type="range"
                      class=${j ? "" : "hidden-thumb"}
                      ?disabled=${i}
                      min=${String(C)}
                      max=${String(H)}
                      step="1"
                      .value=${String(z)}
                      aria-label="Color temperature"
                      aria-valuetext=${`${z}K`}
                      style="--thumb-color:${oe};--thumb-glow:${_(ie, 0.55)};"
                      @input=${this._onKelvinInput}
                      @change=${(T) => this._onKelvinChange(T, C, H)}
                    />
                  </div>
                </div>
                ${ze.length > 0 ? d`
                      <div class="kelvin-presets" role="group" aria-label="Kelvin presets">
                        ${ze.map((T) => {
      const fe = H > C ? (T - C) / (H - C) : 0, se = wt(sn, an, fe), Ke = Z(se), We = (n || this._draftKelvin !== null) && (Q || this._draftKelvin !== null) && Math.abs(z - T) <= 100 && (!l || e.attributes.color_mode === "color_temp" || this._draftKelvin !== null);
      return d`
                            <button
                              type="button"
                              class="chip-btn"
                              ?disabled=${i}
                              tabindex=${i ? "-1" : f}
                              aria-pressed=${We ? "true" : "false"}
                              style=${We ? `background:${_(se, 0.18)};border-color:${_(se, 0.48)};color:${I(Ke)};box-shadow:0 0 10px ${_(se, 0.25)};` : ""}
                              @click=${() => this._setKelvin(T)}
                            >
                              ${T}K
                            </button>
                          `;
    })}
                      </div>
                    ` : f}
              </div>
            ` : ""}
        ${$e ? d`
              <div class="presets-row mm-pill-section" role="group" aria-label="Presets and scenes">
                <span class="presets-label mm-pill-label">
                  <ha-icon .icon=${"mdi:palette-outline"}></ha-icon>
                  <span>Presets</span>
                </span>
                <div class="presets-pills mm-pill-list">
                  ${Ue.map((T) => {
      const fe = n && J === T;
      return d`
                      <button
                        type="button"
                        class="chip-btn preset-pill"
                        ?disabled=${i || Fe}
                        tabindex=${i || Fe ? "-1" : f}
                        aria-pressed=${fe ? "true" : "false"}
                        style=${fe ? `background:${_(v, 0.18)};border-color:${_(v, 0.48)};color:${I(x)};box-shadow:0 0 10px ${_(v, 0.25)};` : ""}
                        @click=${() => this._selectSceneOption(Oe, T)}
                      >
                        <span>${T}</span>
                      </button>
                    `;
    })}
                  ${De.map((T) => {
      var Lt, Tt;
      if (T.entity) {
        const dt = this.hass.states[T.entity], qi = T.name || ((Lt = dt == null ? void 0 : dt.attributes) == null ? void 0 : Lt.friendly_name) || T.entity, Ze = T.icon || ((Tt = dt == null ? void 0 : dt.attributes) == null ? void 0 : Tt.icon) || "mdi:palette-outline";
        return d`
                        <button
                          type="button"
                          class="chip-btn preset-pill"
                          ?disabled=${i}
                          tabindex=${i ? "-1" : f}
                          @click=${() => this._activatePreset(T)}
                        >
                          <ha-icon .icon=${Ze}></ha-icon>
                          <span>${qi}</span>
                        </button>
                      `;
      }
      const fe = T.rgb_color !== void 0, se = fe ? he(T.rgb_color, Mt) : T.color_temp_kelvin !== void 0 ? wt(
        sn,
        an,
        H > C ? Math.min(1, Math.max(0, (T.color_temp_kelvin - C) / (H - C))) : 0.5
      ) : v, Ke = Z(se), We = T.name || (T.color_temp_kelvin !== void 0 ? `${T.color_temp_kelvin}K` : T.brightness_pct !== void 0 ? `${T.brightness_pct}%` : "Preset"), nt = fe || T.color_temp_kelvin !== void 0 || T.brightness_pct !== void 0 || !!T.effect, lt = !fe || $ !== null && ws(this._draftRgb ?? $, se), ji = T.color_temp_kelvin === void 0 || (Q || this._draftKelvin !== null) && Math.abs(z - T.color_temp_kelvin) <= 100 && (!l || e.attributes.color_mode === "color_temp" || this._draftKelvin !== null), oi = T.brightness_pct === void 0 || (E || this._draftPct !== null) && Math.abs(B - T.brightness_pct) <= 3, Ot = !T.effect || ve === T.effect, Ft = n && nt && lt && ji && oi && Ot;
      return d`
                      <button
                        type="button"
                        class="chip-btn preset-pill"
                        ?disabled=${i}
                        tabindex=${i ? "-1" : f}
                        aria-pressed=${Ft ? "true" : "false"}
                        style=${Ft ? `background:${_(se, 0.18)};border-color:${_(se, 0.48)};color:${I(Ke)};box-shadow:0 0 10px ${_(se, 0.25)};` : ""}
                        @click=${() => this._activatePreset(T)}
                      >
                        ${T.icon ? d`<ha-icon .icon=${T.icon}></ha-icon>` : fe || T.color_temp_kelvin !== void 0 ? d`<span
                                class="preset-dot"
                                style="background:${Ke};box-shadow:0 0 6px ${_(se, 0.5)};"
                              ></span>` : f}
                        <span>${We}</span>
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : f}
        ${Ie ? d`
              <div class="effects-row mm-pill-section" role="group" aria-label="Light effects">
                <span class="effects-label mm-pill-label">
                  <ha-icon icon="mdi:auto-fix"></ha-icon>
                  <span>Effect</span>
                </span>
                <div class="effects-pills mm-pill-list">
                  ${_e.map((T) => {
      const fe = n && ve === T;
      return d`
                      <button
                        type="button"
                        class="chip-btn"
                        ?disabled=${i}
                        tabindex=${i ? "-1" : f}
                        aria-pressed=${fe ? "true" : "false"}
                        style=${fe ? `background:${_(v, 0.18)};border-color:${_(v, 0.48)};color:${I(x)};box-shadow:0 0 10px ${_(v, 0.25)};` : ""}
                        @click=${() => this._setEffect(T)}
                      >
                        ${T}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}
      </div>
      ${this._config.show_schedule ? this._schedule.renderDialog({
      hass: this.hass,
      entity: e,
      feedback: this._feedback,
      timerEntity: this._config.timer_entity,
      title: `Schedule ${K}`,
      actions: [
        { value: "turn_off", label: "Turn Off" },
        { value: "turn_on", label: "Turn On" }
      ],
      levelLabel: o ? "Brightness (%)" : void 0,
      levelMin: 1,
      levelMax: 100,
      levelStep: 1,
      showLevelForActions: ["turn_on"],
      onSubmit: ({ minutes: T, action: fe, level: se }) => {
        const Ke = Rt(this.hass, this._config.timer_entity);
        if (Ke) {
          this._schedule.startHaTimer(this.hass, Ke, T, this._feedback);
          return;
        }
        const We = fe === "turn_on" ? o ? `On ${Math.round(se)}%` : "Turn on" : "Turn off";
        this._schedule.scheduleDelayed(T, We, this._feedback, () => {
          const nt = this._config.entity.split(".")[0] === "scene" ? "scene" : "light";
          if (fe === "turn_off")
            return this.hass.callService(
              nt,
              "turn_off",
              {},
              { entity_id: this._config.entity }
            );
          const lt = {};
          return nt === "light" && o && se > 0 && (lt.brightness_pct = Math.min(100, Math.max(1, Math.round(se)))), this.hass.callService(nt, "turn_on", lt, {
            entity_id: this._config.entity
          });
        });
      }
    }) : f}
    `;
  }
};
Pi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftPct: { state: !0 },
  _draftRgb: { state: !0 },
  _draftKelvin: { state: !0 },
  _draftScene: { state: !0 },
  _modeTab: { state: !0 }
}, Pi.styles = [
  Ee,
  ai,
  $t,
  kt,
  me`
      .card {
        height: 100%;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: 18px;
        padding: 16px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 14px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .card.compact {
        min-height: 56px;
        padding: 7px 16px;
        justify-content: center;
        gap: 0;
      }
      .header {
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: default;
        user-select: none;
        outline: none;
      }
      .header.interactive {
        cursor: pointer;
      }
      .header.interactive:active .icon-circle {
        transform: scale(0.93);
      }
      .icon-circle {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: var(--mm-icon-bg);
        color: var(--mm-icon-color);
        --mdc-icon-size: 20px;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .title-wrap {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .title {
        font-size: 15px;
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.25;
      }
      .sub {
        font-size: 13px;
        color: var(--mm-muted);
        text-transform: capitalize;
        line-height: 1.25;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .card.compact .title {
        font-size: 14px;
        line-height: 1.2;
      }
      .card.compact .sub {
        font-size: 12px;
        line-height: 1.2;
      }
      .header-right {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-shrink: 0;
      }
      .right-pct {
        font-size: 14px;
        font-weight: 700;
        color: var(--mm-muted);
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
        letter-spacing: var(--mm-display-tracking);
        line-height: 1;
        transition:
          color var(--mm-dur) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      .slider-wrap {
        position: relative;
        padding-top: 2px;
      }
      .slider-track-wrap {
        position: relative;
        height: 36px;
        margin: -8px 0;
        display: flex;
        align-items: center;
      }
      .slider-track {
        position: relative;
        width: 100%;
        height: 6px;
        border-radius: 999px;
        background: var(--mm-track);
        transition: background var(--mm-dur) var(--mm-ease);
      }
      .slider-fill {
        position: absolute;
        inset: 0 auto 0 0;
        border-radius: 999px;
        pointer-events: none;
        transition:
          width var(--mm-dur) var(--mm-ease),
          background var(--mm-dur-glow) ease,
          box-shadow var(--mm-dur-glow) ease,
          opacity var(--mm-dur) var(--mm-ease);
      }
      .slider-wrap.dragging .slider-fill {
        transition:
          color var(--mm-dur-fast) ease,
          background var(--mm-dur-fast) ease,
          box-shadow var(--mm-dur-fast) ease,
          opacity var(--mm-dur) var(--mm-ease);
      }
      input[type='range'] {
        -webkit-appearance: none;
        appearance: none;
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        background: transparent;
        outline: none;
        margin: 0;
        cursor: pointer;
      }
      input[type='range']:disabled {
        cursor: default;
      }
      input[type='range']::-webkit-slider-thumb {
        -webkit-appearance: none;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--thumb-color);
        box-shadow:
          0 0 10px var(--thumb-color),
          0 0 20px var(--thumb-glow);
        border: none;
        transition:
          background var(--mm-dur-glow) ease,
          box-shadow var(--mm-dur-glow) ease,
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      input[type='range']:not(:disabled):hover::-webkit-slider-thumb {
        transform: scale(1.12);
      }
      input[type='range']:not(:disabled):active::-webkit-slider-thumb {
        transform: scale(1.2);
      }
      input[type='range'].hidden-thumb::-webkit-slider-thumb {
        opacity: 0;
        transform: scale(0.5);
        box-shadow: none;
      }
      input[type='range']::-moz-range-thumb {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--thumb-color);
        box-shadow:
          0 0 10px var(--thumb-color),
          0 0 20px var(--thumb-glow);
        border: none;
        transition:
          background var(--mm-dur-glow) ease,
          box-shadow var(--mm-dur-glow) ease,
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      input[type='range'].hidden-thumb::-moz-range-thumb {
        opacity: 0;
        transform: scale(0.5);
        box-shadow: none;
      }
      .color-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
        padding-top: 2px;
      }
      .swatches {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex: 1;
        min-width: 0;
        flex-wrap: wrap;
        gap: 6px;
      }
      .swatch {
        width: 24px;
        height: 24px;
        padding: 0;
        border-radius: 50%;
        border: 1px solid var(--mm-border);
        cursor: pointer;
        flex-shrink: 0;
        transition:
          transform var(--mm-dur-fast) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease);
      }
      .swatch:hover {
        transform: scale(1.1);
      }
      .swatch:active {
        transform: scale(0.92);
      }
      .color-picker-wrap {
        position: relative;
        width: 26px;
        height: 26px;
        border-radius: 50%;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--mm-muted);
        --mdc-icon-size: 14px;
        flex-shrink: 0;
        overflow: hidden;
        cursor: pointer;
        transition:
          transform var(--mm-dur-fast) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease);
      }
      .color-picker-wrap:hover {
        transform: scale(1.08);
        color: var(--mm-text);
      }
      .color-picker-wrap input[type='color'] {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        opacity: 0;
        padding: 0;
        border: none;
        cursor: pointer;
      }
      .mode-toggle {
        display: inline-flex;
        align-self: flex-start;
        align-items: center;
        gap: 2px;
        padding: 3px;
        border-radius: 999px;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
      }
      .mode-btn {
        border: none;
        background: transparent;
        color: var(--mm-muted);
        font-family: inherit;
        font-size: 12px;
        font-weight: 600;
        line-height: 1;
        padding: 5px 12px;
        border-radius: 999px;
        cursor: pointer;
        transition:
          background var(--mm-dur-fast) var(--mm-ease),
          color var(--mm-dur-fast) var(--mm-ease),
          box-shadow var(--mm-dur-fast) var(--mm-ease);
      }
      .mode-btn:hover {
        color: var(--mm-text);
      }
      .mode-btn.active {
        background: var(--mm-icon-bg);
        color: var(--mm-text);
        box-shadow: 0 0 8px rgba(0, 0, 0, 0.15);
      }
      .card.unavailable .mode-toggle,
      .card.unavailable .kelvin-presets,
      .card.unavailable .presets-row,
      .card.unavailable .effects-row {
        pointer-events: none;
      }
      .kelvin-panel {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .kelvin-presets {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
      }
      .preset-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        --mdc-icon-size: 14px;
      }
      .preset-dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        flex-shrink: 0;
        border: 1px solid rgba(255, 255, 255, 0.22);
        box-sizing: border-box;
      }
      .chip-btn {
        appearance: none;
        font-family: inherit;
        min-height: 28px;
        padding: 4px 10px;
        border-radius: 999px;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-muted);
        font-size: 11.5px;
        font-weight: 600;
        line-height: 1.2;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
        cursor: pointer;
        user-select: none;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      @media (hover: hover) {
        .chip-btn:not(:disabled):hover {
          color: var(--mm-text);
        }
      }
      .chip-btn:not(:disabled):active {
        transform: scale(0.95);
      }
      .chip-btn:disabled {
        opacity: 0.45;
        cursor: default;
      }
    `
];
let xn = Pi;
const xs = [
  "entity",
  "name",
  "icon",
  "show_power",
  "show_schedule",
  "timer_entity",
  "dimmable",
  "color_support",
  "color_temp",
  "show_effects",
  "collapse_when_off"
], $s = [
  "accent",
  "secondary_info",
  "tap_action",
  "hold_action",
  "double_tap_action"
], to = [
  {
    name: "entity",
    required: !0,
    selector: { entity: { domain: "light" } }
  },
  D(
    { name: "name", selector: { text: {} } },
    { name: "icon", selector: { icon: {} } }
  ),
  Y("Controls & Features", "mdi:tune-variant", [
    D(
      { name: "show_power", selector: { boolean: {} } },
      { name: "show_schedule", selector: { boolean: {} } }
    ),
    zt(),
    D(
      { name: "dimmable", selector: { boolean: {} } },
      { name: "color_support", selector: { boolean: {} } }
    ),
    D(
      { name: "color_temp", selector: { boolean: {} } },
      { name: "show_effects", selector: { boolean: {} } }
    ),
    { name: "collapse_when_off", selector: { boolean: {} } }
  ])
], io = [
  Y("Appearance", "mdi:palette-outline", [
    D(
      {
        name: "accent",
        selector: {
          select: {
            options: it,
            mode: "dropdown"
          }
        }
      },
      {
        name: "secondary_info",
        selector: {
          select: {
            options: et,
            mode: "dropdown"
          }
        }
      }
    )
  ]),
  He()
], no = [
  {
    name: "scene_entity",
    selector: { entity: { domain: "select" } }
  }
], so = [
  D(
    { name: "name", selector: { text: {} } },
    { name: "icon", selector: { icon: {} } }
  ),
  D(
    { name: "rgb_color", selector: { color_rgb: {} } },
    {
      name: "color_temp_kelvin",
      selector: { number: { min: 1500, max: 9e3, step: 50, unit_of_measurement: "K", mode: "box" } }
    }
  ),
  {
    name: "brightness_pct",
    selector: { number: { min: 1, max: 100, step: 1, unit_of_measurement: "%", mode: "slider" } }
  }
], ks = [
  {
    name: "entity",
    required: !0,
    selector: { entity: { domain: ["scene", "script"] } }
  },
  D(
    { name: "name", selector: { text: {} } },
    { name: "icon", selector: { icon: {} } }
  )
], Ut = Me({
  entity: "Light / Scene Entity",
  show_power: "Show Header Power Toggle",
  show_schedule: "Show Schedule Button",
  timer_entity: "Timer Entity (Optional)",
  dimmable: "Dimmable",
  color_support: "Color Support",
  color_temp: "Color Temperature",
  collapse_when_off: "Collapse Controls When Off",
  show_effects: "Show Light Effects",
  scene_entity: "Device Scene Selector (select.*)",
  rgb_color: "RGB Color",
  color_temp_kelvin: "Color Temp (Kelvin)",
  brightness_pct: "Brightness (%)"
}), Kt = Ne({
  timer_entity: "Optional native HA timer.* helper (enable restore: true and use a timer.finished automation for cross-device scheduling). Leave blank for browser fallback.",
  dimmable: "Auto-detected from supported_color_modes if omitted.",
  color_support: "Auto-detected from supported_color_modes if omitted.",
  color_temp: "Auto-detected from supported_color_modes if omitted.",
  collapse_when_off: "Hides sliders, swatches, presets, and effects when off.",
  show_effects: "Shown when the light exposes an effect_list.",
  scene_entity: "Optional companion select.* entity (e.g. Govee scenes) to pin favorites."
}), Mi = class Mi extends ge {
  constructor() {
    super(), this._presetsExpanded = !1, this._sceneFilter = "", this._pendingScenes = [];
  }
  setConfig(e) {
    this._config = { ...e };
  }
  _emitConfig(e) {
    this._config = e, Xs(this, e);
  }
  _getSavedPresets() {
    var e;
    return (((e = this._config) == null ? void 0 : e.presets) ?? []).map(ta).filter((t) => !!t);
  }
  _emitPresets(e) {
    const t = { ...this._config };
    e.length === 0 ? delete t.presets : t.presets = e.map(Za), this._emitConfig(t);
  }
  _pickFormData(e) {
    const t = {};
    for (const i of e)
      i === "show_power" && this._config[i] === void 0 ? t[i] = !0 : this._config[i] !== void 0 && (t[i] = this._config[i]);
    return t;
  }
  _handleSectionChanged(e, t) {
    var s;
    t.stopPropagation();
    const i = ((s = t.detail) == null ? void 0 : s.value) ?? {}, n = { ...this._config };
    for (const a of e) {
      const r = i[a];
      r == null || r === "" ? delete n[a] : n[a] = r;
    }
    this._emitConfig(n);
  }
  _handleSceneEntityChanged(e) {
    var a, r, o;
    e.stopPropagation();
    const t = ((a = e.detail) == null ? void 0 : a.value) ?? {}, i = typeof t.scene_entity == "string" ? t.scene_entity.trim() : "", n = ((o = (r = this._config) == null ? void 0 : r.scene_entity) == null ? void 0 : o.trim()) ?? "", s = { ...this._config };
    i ? (s.scene_entity = i, i !== n && (delete s.pinned_scenes, this._sceneFilter = "")) : (delete s.scene_entity, delete s.pinned_scenes, this._sceneFilter = ""), this._emitConfig(s);
  }
  _togglePinnedScene(e) {
    var a;
    const t = Wt((a = this._config) == null ? void 0 : a.pinned_scenes), n = t.includes(e) ? t.filter((r) => r !== e) : [...t, e], s = { ...this._config };
    n.length === 0 ? delete s.pinned_scenes : s.pinned_scenes = n, this._emitConfig(s);
  }
  _clearPinnedScenes() {
    const e = { ...this._config };
    delete e.pinned_scenes, this._emitConfig(e);
  }
  _onMoodPresetChanged(e, t) {
    var p;
    t.stopPropagation();
    const i = this._getSavedPresets(), n = i[e];
    if (!n) return;
    const s = ((p = t.detail) == null ? void 0 : p.value) ?? {}, a = {};
    typeof s.name == "string" && s.name.trim() && (a.name = s.name.trim()), typeof s.icon == "string" && s.icon.trim() && (a.icon = s.icon.trim());
    const r = n.rgb_color !== void 0 ? he(n.rgb_color, Mt) : null, o = Array.isArray(s.rgb_color) && s.rgb_color.length >= 3 ? he(s.rgb_color, Mt) : null, h = s.color_temp_kelvin !== void 0 && s.color_temp_kelvin !== null && s.color_temp_kelvin !== "" && Number.isFinite(Number(s.color_temp_kelvin)) ? Math.round(Number(s.color_temp_kelvin)) : void 0, m = o !== null && JSON.stringify(o) !== JSON.stringify(r), u = h !== void 0 && h !== n.color_temp_kelvin;
    m && o ? a.rgb_color = o : u && h !== void 0 ? a.color_temp_kelvin = h : o !== null ? a.rgb_color = o : h !== void 0 && (a.color_temp_kelvin = h), s.brightness_pct !== void 0 && s.brightness_pct !== null && s.brightness_pct !== "" && Number.isFinite(Number(s.brightness_pct)) && (a.brightness_pct = Math.min(100, Math.max(1, Math.round(Number(s.brightness_pct))))), n.effect && (a.effect = n.effect), i[e] = a, this._emitPresets(i);
  }
  _onHaScenePresetChanged(e, t) {
    var a;
    t.stopPropagation();
    const i = this._getSavedPresets(), n = ((a = t.detail) == null ? void 0 : a.value) ?? {}, s = typeof n.entity == "string" ? n.entity.trim() : "";
    if (!s)
      i.splice(e, 1);
    else {
      const r = { entity: s };
      typeof n.name == "string" && n.name.trim() && (r.name = n.name.trim()), typeof n.icon == "string" && n.icon.trim() && (r.icon = n.icon.trim()), i[e] = r;
    }
    this._emitPresets(i);
  }
  _onPendingSceneChanged(e, t) {
    var r;
    t.stopPropagation();
    const i = ((r = t.detail) == null ? void 0 : r.value) ?? {}, n = typeof i.entity == "string" ? i.entity.trim() : "", s = typeof i.name == "string" ? i.name.trim() : "", a = typeof i.icon == "string" ? i.icon.trim() : "";
    if (n) {
      this._pendingScenes = this._pendingScenes.filter((h, m) => m !== e);
      const o = this._getSavedPresets(), l = { entity: n };
      s && (l.name = s), a && (l.icon = a), o.push(l), this._emitPresets(o);
    } else
      this._pendingScenes = this._pendingScenes.map(
        (o, l) => l === e ? { entity: "", ...s ? { name: s } : {}, ...a ? { icon: a } : {} } : o
      );
  }
  _movePreset(e, t) {
    const i = this._getSavedPresets(), n = e + t;
    if (n < 0 || n >= i.length) return;
    const s = [...i];
    [s[e], s[n]] = [s[n], s[e]], this._emitPresets(s);
  }
  _removePreset(e) {
    const t = this._getSavedPresets();
    t.splice(e, 1), this._emitPresets(t);
  }
  _addMoodPreset() {
    const e = this._getSavedPresets();
    e.push({ name: "New Preset", rgb_color: [245, 158, 11], brightness_pct: 80 }), this._emitPresets(e);
  }
  _addHaSceneRow() {
    this._pendingScenes = [...this._pendingScenes, { entity: "" }];
  }
  _removePendingScene(e) {
    this._pendingScenes = this._pendingScenes.filter((t, i) => i !== e);
  }
  render() {
    var h, m, u;
    if (!this.hass || !this._config) return d``;
    const e = this._getSavedPresets(), t = ((h = this._config.scene_entity) == null ? void 0 : h.trim()) ?? "", i = t ? Wt(this._config.pinned_scenes) : [], n = i.length + e.length, s = t ? (u = (m = this.hass.states[t]) == null ? void 0 : m.attributes) == null ? void 0 : u.options : void 0, a = Array.isArray(s) ? s.map((p) => String(p)) : [], r = Array.from(/* @__PURE__ */ new Set([...a, ...i])), o = this._sceneFilter.trim().toLowerCase(), l = o ? r.filter((p) => p.toLowerCase().includes(o)) : r;
    return d`
      <div class="editor">
        <ha-form
          .hass=${this.hass}
          .data=${this._pickFormData(xs)}
          .schema=${to}
          .computeLabel=${Ut}
          .computeHelper=${Kt}
          @value-changed=${(p) => this._handleSectionChanged(xs, p)}
        ></ha-form>

        <div class="accordion">
          <button
            type="button"
            class="accordion-header"
            aria-expanded=${this._presetsExpanded ? "true" : "false"}
            @click=${() => {
      this._presetsExpanded = !this._presetsExpanded;
    }}
          >
            <ha-icon .icon=${"mdi:palette-outline"}></ha-icon>
            <span class="accordion-title">
              Presets &amp; Scenes${n > 0 ? ` (${n})` : ""}
            </span>
            <ha-icon
              .icon=${this._presetsExpanded ? "mdi:chevron-up" : "mdi:chevron-down"}
            ></ha-icon>
          </button>

          ${this._presetsExpanded ? d`
                <div class="section-body">
                  <div class="subsection-title">Device Scene Selector</div>
                  <ha-form
                    .hass=${this.hass}
                    .data=${{ scene_entity: t }}
                    .schema=${no}
                    .computeLabel=${Ut}
                    .computeHelper=${Kt}
                    @value-changed=${this._handleSceneEntityChanged}
                  ></ha-form>

                  ${t ? d`
                        <div class="scene-tools">
                          <div class="scene-meta">
                            <span>${i.length} of ${r.length} pinned</span>
                            ${i.length > 0 ? d`
                                  <button
                                    type="button"
                                    class="link-btn"
                                    @click=${this._clearPinnedScenes}
                                  >
                                    Clear
                                  </button>
                                ` : f}
                          </div>
                          ${r.length > 8 ? d`
                                <input
                                  type="search"
                                  class="scene-search"
                                  placeholder="Filter scenes..."
                                  .value=${this._sceneFilter}
                                  @input=${(p) => {
      this._sceneFilter = p.target.value;
    }}
                                />
                              ` : f}
                          ${l.length > 0 ? d`
                                <div class="pin-grid" role="group" aria-label="Pin scenes">
                                  ${l.map((p) => {
      const g = i.includes(p);
      return d`
                                      <button
                                        type="button"
                                        class="pin-chip ${g ? "pinned" : ""}"
                                        aria-pressed=${g ? "true" : "false"}
                                        @click=${() => this._togglePinnedScene(p)}
                                      >
                                        ${p}
                                      </button>
                                    `;
    })}
                                </div>
                              ` : d`
                                <div class="section-hint">
                                  ${r.length === 0 ? "No scene options reported by this select entity." : "No scenes match your filter."}
                                </div>
                              `}
                        </div>
                      ` : f}

                  <div class="subsection-title">Custom Mood Presets &amp; HA Scenes</div>
                  <div class="section-hint">
                    Add custom RGB/Kelvin presets or link Home Assistant scene/script entities.
                  </div>

                  ${e.map(
      (p, g) => d`
                      <div class="preset-row">
                        <ha-form
                          class="preset-form"
                          .hass=${this.hass}
                          .data=${p.entity !== void 0 ? {
        entity: p.entity,
        name: p.name ?? "",
        icon: p.icon ?? ""
      } : {
        name: p.name ?? "",
        icon: p.icon ?? "",
        ...p.rgb_color !== void 0 ? { rgb_color: he(p.rgb_color, Mt) } : {},
        ...p.color_temp_kelvin !== void 0 ? { color_temp_kelvin: p.color_temp_kelvin } : {},
        ...p.brightness_pct !== void 0 ? { brightness_pct: p.brightness_pct } : {}
      }}
                          .schema=${p.entity !== void 0 ? ks : so}
                          .computeLabel=${Ut}
                          .computeHelper=${Kt}
                          @value-changed=${(y) => p.entity !== void 0 ? this._onHaScenePresetChanged(g, y) : this._onMoodPresetChanged(g, y)}
                        ></ha-form>
                        <div class="row-actions">
                          <button
                            type="button"
                            class="icon-btn"
                            title="Move up"
                            aria-label="Move preset up"
                            ?disabled=${g === 0}
                            @click=${() => this._movePreset(g, -1)}
                          >
                            <ha-icon .icon=${"mdi:arrow-up"}></ha-icon>
                          </button>
                          <button
                            type="button"
                            class="icon-btn"
                            title="Move down"
                            aria-label="Move preset down"
                            ?disabled=${g === e.length - 1}
                            @click=${() => this._movePreset(g, 1)}
                          >
                            <ha-icon .icon=${"mdi:arrow-down"}></ha-icon>
                          </button>
                          <button
                            type="button"
                            class="icon-btn danger"
                            title="Remove"
                            aria-label="Remove preset"
                            @click=${() => this._removePreset(g)}
                          >
                            <ha-icon .icon=${"mdi:delete-outline"}></ha-icon>
                          </button>
                        </div>
                      </div>
                    `
    )}

                  ${this._pendingScenes.map(
      (p, g) => d`
                      <div class="preset-row">
                        <ha-form
                          class="preset-form"
                          .hass=${this.hass}
                          .data=${{
        entity: p.entity ?? "",
        name: p.name ?? "",
        icon: p.icon ?? ""
      }}
                          .schema=${ks}
                          .computeLabel=${Ut}
                          .computeHelper=${Kt}
                          @value-changed=${(y) => this._onPendingSceneChanged(g, y)}
                        ></ha-form>
                        <div class="row-actions">
                          <button
                            type="button"
                            class="icon-btn danger"
                            title="Remove"
                            aria-label="Remove pending scene"
                            @click=${() => this._removePendingScene(g)}
                          >
                            <ha-icon .icon=${"mdi:delete-outline"}></ha-icon>
                          </button>
                        </div>
                      </div>
                    `
    )}

                  <div class="add-actions">
                    <button type="button" class="add-btn" @click=${this._addMoodPreset}>
                      <ha-icon .icon=${"mdi:plus"}></ha-icon>
                      <span>Add Mood Preset</span>
                    </button>
                    <button type="button" class="add-btn" @click=${this._addHaSceneRow}>
                      <ha-icon .icon=${"mdi:plus"}></ha-icon>
                      <span>Add HA Scene</span>
                    </button>
                  </div>
                </div>
              ` : f}
        </div>

        <ha-form
          .hass=${this.hass}
          .data=${this._pickFormData($s)}
          .schema=${io}
          .computeLabel=${Ut}
          .computeHelper=${Kt}
          @value-changed=${(p) => this._handleSectionChanged($s, p)}
        ></ha-form>
      </div>
    `;
  }
};
Mi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _presetsExpanded: { state: !0 },
  _sceneFilter: { state: !0 },
  _pendingScenes: { state: !0 }
}, Mi.styles = me`
    :host {
      display: block;
    }
    .editor {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .accordion {
      border-radius: 6px;
      border: 1px solid var(--outline-color, var(--divider-color, rgba(255, 255, 255, 0.14)));
      background: transparent;
      overflow: hidden;
    }
    .accordion-header {
      appearance: none;
      width: 100%;
      box-sizing: border-box;
      border: none;
      background: transparent;
      color: var(--primary-text-color, #f1f5f9);
      padding: 12px 14px;
      display: flex;
      align-items: center;
      gap: 12px;
      font-family: inherit;
      font-size: 14px;
      font-weight: 500;
      text-align: left;
      cursor: pointer;
      --mdc-icon-size: 20px;
      transition: background 120ms ease;
    }
    .accordion-header:hover {
      background: color-mix(in srgb, var(--primary-text-color, #ffffff) 4%, transparent);
    }
    .accordion-header ha-icon {
      color: var(--secondary-text-color, #94a3b8);
      flex-shrink: 0;
    }
    .accordion-title {
      flex: 1;
      min-width: 0;
    }
    .section-body {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 8px 12px 12px;
      border-top: 1px solid var(--divider-color, rgba(255, 255, 255, 0.1));
    }
    .subsection-title {
      font-size: 12px;
      font-weight: 600;
      color: var(--secondary-text-color, #94a3b8);
      text-transform: uppercase;
      letter-spacing: 0.04em;
      padding-top: 4px;
    }
    .section-hint {
      font-size: 12px;
      color: var(--secondary-text-color, #94a3b8);
    }
    .scene-tools {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .scene-search {
      width: 100%;
      box-sizing: border-box;
      padding: 8px 10px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.16));
      background: var(--ha-card-background, var(--card-background-color, transparent));
      color: var(--primary-text-color, #f1f5f9);
      font-family: inherit;
      font-size: 13px;
      outline: none;
    }
    .scene-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 12px;
      color: var(--secondary-text-color, #94a3b8);
    }
    .link-btn {
      appearance: none;
      border: none;
      background: transparent;
      color: var(--primary-color, #38bdf8);
      font-family: inherit;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      padding: 2px 4px;
    }
    .pin-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      max-height: 200px;
      overflow-y: auto;
      padding: 2px 0;
    }
    .pin-chip {
      appearance: none;
      font-family: inherit;
      padding: 5px 10px;
      border-radius: 999px;
      border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.16));
      background: transparent;
      color: var(--secondary-text-color, #94a3b8);
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      transition: background 120ms ease, border-color 120ms ease, color 120ms ease;
    }
    .pin-chip.pinned {
      background: color-mix(in srgb, var(--primary-color, #38bdf8) 18%, transparent);
      border-color: var(--primary-color, #38bdf8);
      color: var(--primary-text-color, #f1f5f9);
    }
    .preset-row {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      padding: 10px;
      border-radius: 10px;
      border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.1));
      background: var(--ha-card-background, var(--card-background-color, transparent));
    }
    .preset-form {
      flex: 1;
      min-width: 0;
    }
    .row-actions {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
      flex-shrink: 0;
    }
    .icon-btn {
      appearance: none;
      width: 32px;
      height: 32px;
      border: none;
      border-radius: 8px;
      background: transparent;
      color: var(--secondary-text-color, #94a3b8);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      --mdc-icon-size: 18px;
      transition: background 120ms ease, color 120ms ease;
    }
    .icon-btn:hover:not(:disabled) {
      background: var(--divider-color, rgba(255, 255, 255, 0.08));
      color: var(--primary-text-color, #f1f5f9);
    }
    .icon-btn.danger:hover:not(:disabled) {
      color: var(--error-color, #f87171);
    }
    .icon-btn:disabled {
      opacity: 0.3;
      cursor: default;
    }
    .add-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .add-btn {
      appearance: none;
      font-family: inherit;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 14px;
      border-radius: 8px;
      border: 1px solid var(--primary-color, #38bdf8);
      background: transparent;
      color: var(--primary-color, #38bdf8);
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      --mdc-icon-size: 16px;
      transition: background 120ms ease;
    }
    .add-btn:hover {
      background: color-mix(in srgb, var(--primary-color, #38bdf8) 12%, transparent);
    }
  `;
let $n = Mi;
we("matte-light-card-editor", $n);
we("matte-light-card", xn);
const Ni = class Ni extends ge {
  constructor() {
    super(...arguments), this._ticker = new Je(this), this._feedback = new Pe(this), this._gestures = new Ae({
      onTap: () => {
        !this.hass || !this._config || (w(this._config.tap_action) ? N(
          this,
          this.hass,
          this._config.tap_action,
          this._config.progress_entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isEntityUnavailable() && N(this, this.hass, { action: "more-info" }, this._config.progress_entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || N(
          this,
          this.hass,
          this._config.hold_action,
          this._config.progress_entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || N(
          this,
          this.hass,
          this._config.double_tap_action,
          this._config.progress_entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    });
  }
  _isEntityUnavailable() {
    var i, n, s, a, r, o;
    const e = (s = (i = this.hass) == null ? void 0 : i.states) == null ? void 0 : s[((n = this._config) == null ? void 0 : n.progress_entity) ?? ""], t = (a = this._config) != null && a.running_entity ? (o = (r = this.hass) == null ? void 0 : r.states) == null ? void 0 : o[this._config.running_entity] : void 0;
    return !e || e.state === "unavailable" || (t ? t.state === "unavailable" : !1);
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), this._ticker.sync((e = this._config) == null ? void 0 : e.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gestures.clear(), this._feedback.clear(), this._ticker.clear();
  }
  setConfig(e) {
    if (!e.progress_entity) throw new Error("Progress entity is required");
    this._config = { accent: "blue", auto_color: !1, ...e }, this._ticker.sync(this._config.secondary_info);
  }
  getCardSize() {
    return 3;
  }
  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 12 };
  }
  static getStubConfig() {
    return {
      type: "custom:matte-appliance-card",
      name: "Samsung Dryer",
      icon: "mdi:tumble-dryer",
      running_entity: "binary_sensor.bathroom_samsung_dryer_running",
      progress_entity: "sensor.bathroom_samsung_dryer_progress_percent"
    };
  }
  static getConfigForm() {
    return {
      schema: [
        D(
          { name: "name", required: !0, selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        {
          name: "running_entity",
          selector: { entity: { domain: "binary_sensor" } }
        },
        {
          name: "progress_entity",
          required: !0,
          selector: { entity: { domain: "sensor" } }
        },
        Y("Cycle Details & Pills", "mdi:washing-machine", [
          D(
            { name: "phase_entity", selector: { entity: { domain: "sensor" } } },
            {
              name: "time_left_entity",
              selector: { entity: { domain: "sensor" } }
            }
          ),
          D(
            {
              name: "idle_text_entity",
              selector: { entity: { domain: "sensor" } }
            },
            { name: "idle_prefix", selector: { text: {} } }
          ),
          { name: "pills", selector: { entity: { multiple: !0 } } },
          { name: "always_show_bar", selector: { boolean: {} } }
        ]),
        Y("Appearance", "mdi:palette-outline", [
          D(
            {
              name: "accent",
              selector: {
                select: {
                  options: it,
                  mode: "dropdown"
                }
              }
            },
            { name: "auto_color", selector: { boolean: {} } }
          ),
          {
            name: "secondary_info",
            selector: {
              select: {
                options: et,
                mode: "dropdown"
              }
            }
          }
        ]),
        He()
      ],
      computeLabel: Me({
        name: "Appliance Name",
        running_entity: "Running Sensor",
        progress_entity: "Progress Sensor",
        phase_entity: "Phase / Cycle Sensor",
        time_left_entity: "Remaining Time Sensor",
        idle_text_entity: "Idle Status Sensor",
        idle_prefix: "Idle Status Prefix",
        always_show_bar: "Always Show Progress Bar",
        pills: "Telemetry / Switch Pills"
      }),
      computeHelper: Ne({
        progress_entity: "Numeric 0–100% progress sensor.",
        always_show_bar: "Keep the progress bar visible even when idle."
      })
    };
  }
  render() {
    var C, H, U, Q;
    if (!this.hass || !this._config) return d``;
    const e = this.hass.states[this._config.progress_entity];
    if (!e) return Ye(this._config.progress_entity);
    const t = this._config.running_entity ? this.hass.states[this._config.running_entity] : void 0, i = !e || e.state === "unavailable" || (t ? t.state === "unavailable" : !1), n = !i && (this._config.running_entity ? (t == null ? void 0 : t.state) === "on" : !!this._config.always_show_bar), s = !i && (n || !!this._config.always_show_bar), a = (P) => {
      if (!P) return !1;
      const z = P.trim().toLowerCase();
      return z !== "" && z !== "unavailable" && z !== "unknown";
    }, r = Number(e == null ? void 0 : e.state), o = Number.isNaN(r) ? 0 : Math.min(100, Math.max(0, Math.round(r))), l = this._config.phase_entity ? (C = this.hass.states[this._config.phase_entity]) == null ? void 0 : C.state : void 0, h = a(l) ? l : "Running", m = this._config.time_left_entity ? (H = this.hass.states[this._config.time_left_entity]) == null ? void 0 : H.state : void 0, u = m !== void 0 ? Number(m) : NaN, p = a(m) ? Number.isNaN(u) ? m : u > 0 ? `${u} min left` : "" : "", g = k[this._config.accent || "blue"] || k.blue, y = i ? null : si(
      e,
      this._config.thresholds,
      !!this._config.auto_color
    ), b = y ? { hex: y.hex, bg: y.bg, border: y.border } : g, $ = this._config.idle_text_entity ? this.hass.states[this._config.idle_text_entity] : void 0, v = !!($ && a($.state)), x = ((U = $ == null ? void 0 : $.attributes) == null ? void 0 : U.unit_of_measurement) || "", A = i ? "Unavailable" : n ? `${h}${p ? ` · ${p}` : ""}` : "Idle · Off", E = this._config.secondary_info, F = Xe(
      e,
      E,
      A
    ), B = (!E || E === "state") && !i && n, R = w(this._config.tap_action) || w(this._config.hold_action) || w(this._config.double_tap_action) || i, q = I(b.hex);
    return d`
      <div class="card ${i ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="top ${R ? "interactive" : ""}"
          role=${R ? "button" : f}
          tabindex=${R ? "0" : f}
          @pointerdown=${this._gestures.onPointerDown}
          @pointermove=${this._gestures.onPointerMove}
          @pointercancel=${this._gestures.onPointerCancel}
          @pointerup=${this._gestures.onPointerUp}
          @click=${this._gestures.onClick}
          @contextmenu=${this._gestures.onContextMenu}
          @keydown=${this._gestures.onKeyDown}
        >
          <div
            class="icon-circle"
            style=${s ? `background:${b.bg};color:${b.hex};box-shadow:0 0 14px ${b.bg};` : ""}
          >
            <ha-icon
              .icon=${this._config.icon || "mdi:washing-machine"}
            ></ha-icon>
          </div>
          <div class="info">
            <div class="name" title=${this._config.name}>${this._config.name}</div>
            ${F ? d`<div class="sub">
                  ${B ? d`<span style="color:${q};font-weight:500;"
                          >${h}</span
                        >${p ? ` · ${p}` : ""}` : F}
                </div>` : ""}
          </div>
          ${s ? d`<div class="pct" style="color:${q};">${o}%</div>` : ""}
        </div>

        ${s ? d`
              <div class="track">
                <div
                  class="fill"
                  style="width:${o}%;background:${b.hex};box-shadow:0 0 12px color-mix(in srgb, ${b.hex} 65%, transparent), 0 0 22px ${b.bg};"
                ></div>
              </div>
            ` : !i && v && $ ? d`<div class="idle-note">
                ${this._config.idle_prefix || ""}${$.state}${x ? ` ${x}` : ""}
              </div>` : ""}
        ${(Q = this._config.pills) != null && Q.length ? d`
              <div class="pills">
                ${this._config.pills.map((P) => {
      const z = this.hass.states[P];
      if (!z) return "";
      const G = z.state === "unavailable", ie = P.startsWith("switch."), oe = !G && z.state === "on", W = (z.attributes.friendly_name || P).replace(
        /^Samsung (Dryer|Washer)\s+/i,
        ""
      ), j = () => {
        L(this, "light"), !G && ie ? this._feedback.run(
          () => this.hass.callService("switch", "toggle", {}, { entity_id: P })
        ) : je(this, P);
      };
      return d`
                    <div
                      class="pill ${oe ? "on" : ""} ${G ? "unavailable" : ""}"
                      role="button"
                      tabindex="0"
                      aria-pressed=${ie ? oe ? "true" : "false" : f}
                      @click=${j}
                      @keydown=${(re) => {
        (re.key === "Enter" || re.key === " ") && (re.preventDefault(), j());
      }}
                    >
                      ${ie ? `${W}: ${G ? "Unavailable" : oe ? "On" : "Off"}` : W}
                    </div>
                  `;
    })}
              </div>
            ` : ""}
      </div>
    `;
  }
};
Ni.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, Ni.styles = [
  Ee,
  me`
      .card {
        height: 100%;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: 18px;
        padding: 16px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 12px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .top {
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: default;
        user-select: none;
        outline: none;
      }
      .top.interactive {
        cursor: pointer;
      }
      .top.interactive:focus-visible {
        border-radius: 12px;
        box-shadow: 0 0 0 2px var(--mm-border);
      }
      .top.interactive:active .icon-circle {
        transform: scale(0.94);
      }
      .icon-circle {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: var(--mm-icon-bg);
        color: var(--mm-icon-color);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        --mdc-icon-size: 20px;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .info {
        flex: 1;
        min-width: 0;
      }
      .name {
        font-size: var(--mm-title-size);
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .sub {
        font-size: 13px;
        color: var(--mm-muted);
        text-transform: capitalize;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        font-variant-numeric: tabular-nums;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .pct {
        font-size: 22px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        letter-spacing: var(--mm-display-tracking);
        line-height: 1;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .track {
        width: 100%;
        height: 10px;
        border-radius: 999px;
        background: var(--mm-track);
        position: relative;
        transition: background var(--mm-dur) var(--mm-ease);
      }
      .fill {
        height: 100%;
        border-radius: 999px;
        transition:
          width 0.45s var(--mm-ease),
          background var(--mm-dur) ease,
          box-shadow var(--mm-dur-glow) ease;
      }
      .idle-note {
        font-size: 12px;
        color: var(--mm-muted);
      }
      .pills {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .pill {
        min-height: 32px;
        display: inline-flex;
        align-items: center;
        padding: 5px 12px;
        border-radius: 999px;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-icon-color);
        font-size: 12px;
        font-weight: 500;
        cursor: pointer;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .pill:active {
        transform: scale(0.96);
      }
      .pill.on {
        border-color: rgba(96, 165, 250, 0.45);
        color: var(--mm-text);
        box-shadow: 0 0 12px rgba(96, 165, 250, 0.25);
      }
    `
];
let kn = Ni;
we("matte-appliance-card", kn);
const ao = [245, 158, 11], oo = [96, 165, 250], hi = 48, mi = 300, jt = 72, ro = [
  { label: "6h", hours: 6 },
  { label: "24h", hours: 24 },
  { label: "72h", hours: 72 },
  { label: "7d", hours: 168 }
];
function co(c) {
  return c >= 168 && c % 24 === 0 ? `${Math.round(c / 24)}d ago` : `${c}h ago`;
}
function lo(c, e) {
  const t = new Date(c), i = String(t.getHours()).padStart(2, "0"), n = String(t.getMinutes()).padStart(2, "0");
  return e > 24 ? `${t.toLocaleDateString(void 0, { weekday: "short" })} ${i}:${n}` : `${i}:${n}`;
}
const Di = class Di extends ge {
  constructor() {
    super(), this._lastFetch = 0, this._fetchId = 0, this._touchPending = !1, this._touchScrubbing = !1, this._didScrubDrag = !1, this._touchStartX = 0, this._touchStartY = 0, this._feedback = new Pe(this), this._gesture = new Ae({
      onTap: () => {
        !this.hass || !this._config || (w(this._config.tap_action) ? N(
          this,
          this.hass,
          this._config.tap_action,
          this._config.primary_entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isPrimaryUnavailable() && N(this, this.hass, { action: "more-info" }, this._config.primary_entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || N(
          this,
          this.hass,
          this._config.hold_action,
          this._config.primary_entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || N(
          this,
          this.hass,
          this._config.double_tap_action,
          this._config.primary_entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.tap_action) || this._isPrimaryUnavailable();
      },
      hasHold: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    }), this._seriesA = [], this._seriesB = [], this._windowStart = 0, this._windowEnd = 0, this._activeHours = null, this._scrubX = null, this._loading = !1, this._error = !1;
  }
  _isPrimaryUnavailable() {
    var t, i, n, s;
    const e = (s = (n = (t = this.hass) == null ? void 0 : t.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.primary_entity) ?? ""]) == null ? void 0 : s.state;
    return e === "unavailable" || e === "unknown";
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear();
  }
  setConfig(e) {
    if (!e.primary_entity) throw new Error("Primary entity is required");
    const t = this._config, i = e.hours ?? 24, n = !t || t.primary_entity !== e.primary_entity || t.secondary_entity !== e.secondary_entity || (t.hours ?? 24) !== i;
    this._config = { hours: i, ...e }, n && (this._fetchId += 1, this._seriesA = [], this._seriesB = [], this._windowStart = 0, this._windowEnd = 0, this._activeHours = null, this._scrubX = null, this._lastFetch = 0, this._error = !1);
  }
  getCardSize() {
    var t, i;
    return !!((t = this._config) != null && t.show_extrema || (i = this._config) != null && i.show_range_selector) ? 3 : 2;
  }
  getGridOptions() {
    var t, i;
    return !!((t = this._config) != null && t.show_extrema || (i = this._config) != null && i.show_range_selector) ? { columns: 12, rows: "auto", min_columns: 12, min_rows: 2 } : { columns: 12, rows: 2, min_columns: 12, min_rows: 2 };
  }
  static getStubConfig() {
    return {
      type: "custom:matte-trend-card",
      primary_entity: "sensor.living_room_temperature",
      secondary_entity: "sensor.living_room_humidity",
      hours: 24
    };
  }
  static getConfigForm() {
    return {
      schema: [
        { name: "primary_entity", required: !0, selector: { entity: { domain: "sensor" } } },
        D(
          { name: "primary_label", selector: { text: {} } },
          { name: "primary_color", selector: { color_rgb: {} } }
        ),
        { name: "secondary_entity", selector: { entity: { domain: "sensor" } } },
        D(
          { name: "secondary_label", selector: { text: {} } },
          { name: "secondary_color", selector: { color_rgb: {} } }
        ),
        Y("Chart Options", "mdi:chart-areaspline", [
          D(
            { name: "hours", selector: { number: { min: 1, max: 168, mode: "box" } } },
            { name: "decimals", selector: { number: { min: 0, max: 4, step: 1, mode: "box" } } }
          ),
          D(
            { name: "show_extrema", selector: { boolean: {} } },
            { name: "show_range_selector", selector: { boolean: {} } }
          )
        ]),
        He()
      ],
      computeLabel: Me({
        primary_entity: "Primary Entity",
        primary_label: "Primary Label",
        primary_color: "Primary Line Color",
        secondary_entity: "Secondary Entity",
        secondary_label: "Secondary Label",
        secondary_color: "Secondary Line Color",
        hours: "Lookback Hours",
        decimals: "Decimal Places",
        show_extrema: "Show Min / Max Summary",
        show_range_selector: "Show Timeframe Switcher"
      }),
      computeHelper: Ne({
        hours: "Default window (1–168 hours; uses statistics beyond 48h).",
        show_range_selector: "Adds compact 6h / 24h / 72h / 7d pills above the chart."
      })
    };
  }
  updated() {
    this.hass && this._config && Date.now() - this._lastFetch > 3e5 && this._fetchHistory();
  }
  _effectiveHours() {
    var e;
    return this._activeHours ?? ((e = this._config) == null ? void 0 : e.hours) ?? 24;
  }
  _selectRange(e, t) {
    t.stopPropagation(), e !== this._effectiveHours() && (L(this, "selection"), this._activeHours = e, this._scrubX = null, this._fetchHistory(!0));
  }
  _extractSeries(e, t, i, n) {
    var b, $;
    if (!t) return [];
    const s = [];
    for (const v of e ?? []) {
      const x = Number(v.s ?? v.state);
      if (Number.isNaN(x)) continue;
      const A = v.lu ?? v.lc ?? v.last_updated ?? v.last_changed;
      let E = null;
      if (typeof A == "number" && Number.isFinite(A))
        E = A < 1e12 ? A * 1e3 : A;
      else if (typeof A == "string") {
        const F = Date.parse(A);
        Number.isNaN(F) || (E = F);
      }
      s.push({ t: E, v: x });
    }
    const a = [], r = Math.max(1, n - i);
    s.forEach((v, x) => {
      const A = s.length > 1 ? i + x / (s.length - 1) * r : i, E = Math.min(n, Math.max(i, v.t ?? A));
      a.push({ t: E, v: v.v });
    }), a.sort((v, x) => v.t - x.t);
    const o = ($ = (b = this.hass) == null ? void 0 : b.states) == null ? void 0 : $[t], l = o && o.state !== "unavailable" && o.state !== "unknown" && o.state !== "" ? Number(o.state) : NaN, h = Number.isNaN(l) ? a.length > 0 ? a[a.length - 1].v : NaN : l;
    if (Number.isNaN(h) || (a.length === 0 ? a.push({ t: i, v: h }, { t: n, v: h }) : a[a.length - 1].t < n ? a.push({ t: n, v: h }) : a[a.length - 1] = { t: n, v: h }), a.length === 1 && (a.unshift({ t: i, v: a[0].v }), a[1].t < n && a.push({ t: n, v: a[1].v })), a.length <= hi) return a;
    const m = a[0].t, u = a[a.length - 1].t, p = Math.max(1, u - m), g = [];
    let y = 0;
    for (let v = 0; v < hi; v++) {
      const x = v === 0 ? m : v === hi - 1 ? u : m + v / (hi - 1) * p;
      for (; y < a.length - 2 && a[y + 1].t <= x; )
        y += 1;
      const A = a[y], E = a[y + 1];
      if (!E || E.t <= A.t || x <= A.t)
        g.push({ t: x, v: A.v });
      else if (x >= E.t)
        g.push({ t: x, v: E.v });
      else {
        const F = (x - A.t) / (E.t - A.t);
        g.push({ t: x, v: A.v + (E.v - A.v) * F });
      }
    }
    return g;
  }
  async _fetchHistory(e = !1) {
    const t = ++this._fetchId;
    this._lastFetch = Date.now(), this._loading = e || this._seriesA.length === 0 && this._seriesB.length === 0, this._error = !1;
    const i = this._effectiveHours(), n = /* @__PURE__ */ new Date(), s = new Date(n.getTime() - i * 3600 * 1e3), a = s.getTime(), r = n.getTime(), o = [this._config.primary_entity, this._config.secondary_entity].filter(Boolean);
    try {
      const l = await qs(this.hass, o, s, n);
      if (t !== this._fetchId) return;
      this._windowStart = a, this._windowEnd = r, this._seriesA = this._extractSeries(l == null ? void 0 : l[this._config.primary_entity], this._config.primary_entity, a, r), this._seriesB = this._extractSeries(
        this._config.secondary_entity ? l == null ? void 0 : l[this._config.secondary_entity] : void 0,
        this._config.secondary_entity,
        a,
        r
      );
    } catch {
      if (t !== this._fetchId) return;
      this._error = this._seriesA.length === 0 && this._seriesB.length === 0;
    } finally {
      t === this._fetchId && (this._loading = !1);
    }
  }
  _buildGeometry(e, t, i, n, s) {
    if (e.length < 2) return null;
    const a = e.map(($) => $.v), r = Math.min(...a), o = Math.max(...a), l = o === r, h = Math.max(1, i - t), m = (n + s) / 2, u = e.map(($) => {
      const x = Math.min(1, Math.max(0, ($.t - t) / h)) * mi, A = l ? m : s - ($.v - r) / (o - r) * (s - n);
      return { ...$, x, y: A };
    });
    let p = `M ${u[0].x.toFixed(1)} ${u[0].y.toFixed(1)}`;
    for (let $ = 0; $ < u.length - 1; $++) {
      const v = (u[$].x + u[$ + 1].x) / 2, x = (u[$].y + u[$ + 1].y) / 2;
      p += ` Q ${u[$].x.toFixed(1)} ${u[$].y.toFixed(1)}, ${v.toFixed(1)} ${x.toFixed(1)}`;
    }
    const g = u[u.length - 1], y = `${p} T ${g.x.toFixed(1)} ${g.y.toFixed(1)}`, b = `${y} L ${g.x.toFixed(1)} ${jt} L ${u[0].x.toFixed(1)} ${jt} Z`;
    return { path: y, areaPath: b, pts: u, min: r, max: o };
  }
  _sampleAtTime(e, t) {
    if (!e || e.pts.length === 0) return null;
    const i = e.pts;
    if (t < i[0].t - 1e3) return null;
    if (t <= i[0].t) return i[0];
    if (t >= i[i.length - 1].t) return i[i.length - 1];
    for (let n = 0; n < i.length - 1; n++) {
      const s = i[n], a = i[n + 1];
      if (t >= s.t && t <= a.t) {
        const r = a.t - s.t, o = r > 0 ? (t - s.t) / r : 0;
        return {
          t,
          v: s.v + (a.v - s.v) * o,
          x: s.x + (a.x - s.x) * o,
          y: s.y + (a.y - s.y) * o
        };
      }
    }
    return i[i.length - 1];
  }
  _updateScrubFromEvent(e) {
    const i = e.currentTarget.getBoundingClientRect();
    i.width <= 0 || (this._scrubX = Math.min(1, Math.max(0, (e.clientX - i.left) / i.width)));
  }
  _onChartPointerDown(e) {
    if (this._didScrubDrag = !1, this._touchStartX = e.clientX, this._touchStartY = e.clientY, e.pointerType === "mouse") {
      e.stopPropagation(), this._touchScrubbing = !0;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
      }
      this._updateScrubFromEvent(e);
    } else
      this._touchPending = !0;
  }
  _onChartPointerMove(e) {
    if (this._touchPending) {
      const t = Math.abs(e.clientX - this._touchStartX), i = Math.abs(e.clientY - this._touchStartY);
      if (t >= 6 && t >= i) {
        this._touchPending = !1, this._touchScrubbing = !0, this._didScrubDrag = !0, e.stopPropagation();
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
        }
        this._updateScrubFromEvent(e);
      } else i > 8 && i > t && (this._touchPending = !1);
      return;
    }
    (e.pointerType === "mouse" || this._touchScrubbing) && (this._touchScrubbing && (e.stopPropagation(), Math.abs(e.clientX - this._touchStartX) >= 4 && (this._didScrubDrag = !0)), this._updateScrubFromEvent(e));
  }
  _onChartPointerUp(e) {
    if (this._touchPending = !1, this._touchScrubbing) {
      e.stopPropagation(), this._touchScrubbing = !1;
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
      }
      e.pointerType !== "mouse" && (this._scrubX = null);
    }
  }
  _onChartPointerLeave(e) {
    e.pointerType === "mouse" && (this._touchPending = !1, this._touchScrubbing = !1, this._scrubX = null);
  }
  _formatValue(e, t, i) {
    const n = this._config.decimals;
    if (n != null && String(n) !== "") {
      const s = Number(n);
      if (Number.isFinite(s)) {
        const a = Math.min(4, Math.max(0, Math.round(s)));
        return `${e.toFixed(a)}${t}`;
      }
    }
    return i && t === "%" ? `${Math.round(e)}${t}` : `${e.toFixed(1)}${t}`;
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const e = this.hass.states[this._config.primary_entity], t = this._config.secondary_entity ? this.hass.states[this._config.secondary_entity] : void 0;
    if (!e && !t) return Ye(this._config.primary_entity);
    const i = !e || e.state === "unavailable" || e.state === "unknown", n = this._config.secondary_entity ? !t || t.state === "unavailable" || t.state === "unknown" : !0, s = i && n, a = vi(this._config.primary_color, ao), r = vi(this._config.secondary_color, oo), o = Z(a), l = Z(r), h = this._seriesA.length >= 2, m = this._seriesB.length >= 2, u = h && m, p = h ? this._buildGeometry(
      this._seriesA,
      this._windowStart,
      this._windowEnd,
      6,
      u ? 40 : 66
    ) : null, g = m ? this._buildGeometry(
      this._seriesB,
      this._windowStart,
      this._windowEnd,
      u ? 32 : 6,
      66
    ) : null, y = !!(p || g), b = this._effectiveHours(), $ = this._scrubX !== null && y && this._windowEnd > this._windowStart, v = $ ? this._windowStart + this._scrubX * (this._windowEnd - this._windowStart) : null, x = $ && v !== null ? this._sampleAtTime(p, v) : null, A = $ && v !== null ? this._sampleAtTime(g, v) : null, E = this._config.primary_label || (e == null ? void 0 : e.attributes.friendly_name) || this._config.primary_entity, F = this._config.secondary_label || (t == null ? void 0 : t.attributes.friendly_name) || this._config.secondary_entity || "", B = (e == null ? void 0 : e.attributes.unit_of_measurement) || "", R = (t == null ? void 0 : t.attributes.unit_of_measurement) || "", q = x ? this._formatValue(x.v, B, !1) : i || !e || Number.isNaN(Number(e.state)) ? "Unavailable" : this._formatValue(Number(e.state), B, !1), C = A ? this._formatValue(A.v, R, !0) : !t || t.state === "unavailable" || t.state === "unknown" || Number.isNaN(Number(t.state)) ? "Unavailable" : this._formatValue(Number(t.state), R, !0), H = w(this._config.tap_action) || w(this._config.hold_action) || w(this._config.double_tap_action) || s, U = `drop-shadow(0 0 4px ${_(a, 0.55)}) drop-shadow(0 0 10px ${_(a, 0.28)})`, Q = `drop-shadow(0 0 4px ${_(r, 0.55)}) drop-shadow(0 0 10px ${_(r, 0.28)})`;
    return d`
      <div
        class="card ${H ? "interactive" : ""} ${s ? "unavailable" : ""} ${this._feedback.stateClass}"
        role=${H ? "button" : f}
        tabindex=${H ? "0" : f}
        @pointerdown=${this._gesture.onPointerDown}
        @pointermove=${this._gesture.onPointerMove}
        @pointercancel=${this._gesture.onPointerCancel}
        @pointerup=${this._gesture.onPointerUp}
        @click=${this._gesture.onClick}
        @contextmenu=${this._gesture.onContextMenu}
        @keydown=${this._gesture.onKeyDown}
      >
        ${this._feedback.renderConfirm()}
        <div class="top-bar">
          <div class="legend">
            ${e ? d`<span class="legend-item">
                  <span
                    class="dot"
                    style="background:${o};box-shadow:0 0 8px ${_(a, 0.55)};"
                  ></span>
                  ${E} ·<span
                    class="val"
                    style=${x ? `color:${I(o)};` : ""}
                    >${q}</span
                  >
                </span>` : ""}
            ${t ? d`<span class="legend-item">
                  <span
                    class="dot"
                    style="background:${l};box-shadow:0 0 8px ${_(r, 0.55)};"
                  ></span>
                  ${F} ·<span
                    class="val"
                    style=${A ? `color:${I(l)};` : ""}
                    >${C}</span
                  >
                </span>` : ""}
          </div>
          ${$ && v !== null ? d`<span class="scrub-time">${lo(v, b)}</span>` : this._config.show_range_selector ? d`
                  <div
                    class="range-pills"
                    role="group"
                    aria-label="Time range"
                    @pointerdown=${(P) => P.stopPropagation()}
                    @pointerup=${(P) => P.stopPropagation()}
                    @keydown=${(P) => P.stopPropagation()}
                    @click=${(P) => P.stopPropagation()}
                  >
                    ${ro.map(
      (P) => d`
                        <button
                          type="button"
                          class="range-btn ${b === P.hours ? "active" : ""}"
                          aria-pressed=${b === P.hours ? "true" : "false"}
                          @click=${(z) => this._selectRange(P.hours, z)}
                        >
                          ${P.label}
                        </button>
                      `
    )}
                  </div>
                ` : f}
        </div>

        ${y ? d`
              <div
                class="chart-wrap"
                @pointerdown=${this._onChartPointerDown}
                @pointermove=${this._onChartPointerMove}
                @pointerup=${this._onChartPointerUp}
                @pointercancel=${this._onChartPointerUp}
                @pointerleave=${this._onChartPointerLeave}
                @click=${(P) => {
      this._didScrubDrag && (P.stopPropagation(), this._didScrubDrag = !1);
    }}
              >
                <svg viewBox="0 0 ${mi} ${jt}" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="gA" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color=${o} stop-opacity="0.22" />
                      <stop offset="100%" stop-color=${o} stop-opacity="0" />
                    </linearGradient>
                    <linearGradient id="gB" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color=${l} stop-opacity="0.22" />
                      <stop offset="100%" stop-color=${l} stop-opacity="0" />
                    </linearGradient>
                  </defs>
                  ${p ? Jt`
                        <path d=${p.areaPath} fill="url(#gA)"></path>
                        <path
                          class="line-primary"
                          d=${p.path}
                          fill="none"
                          stroke=${o}
                          stroke-width="2.5"
                          stroke-linecap="round"
                          vector-effect="non-scaling-stroke"
                          style="filter:${U};"
                        ></path>
                      ` : ""}
                  ${g ? Jt`
                        <path d=${g.areaPath} fill="url(#gB)"></path>
                        <path
                          class="line-secondary"
                          d=${g.path}
                          fill="none"
                          stroke=${l}
                          stroke-width="2.5"
                          stroke-linecap="round"
                          vector-effect="non-scaling-stroke"
                          style="filter:${Q};"
                        ></path>
                      ` : ""}
                </svg>
                ${$ ? d`
                      <div
                        class="scrub-line"
                        style="left:${(this._scrubX * 100).toFixed(2)}%;"
                      ></div>
                      ${x ? d`
                            <div
                              class="scrub-dot"
                              style="left:${(x.x / mi * 100).toFixed(2)}%;top:${(x.y / jt * 100).toFixed(2)}%;background:${o};box-shadow:0 0 10px ${_(a, 0.85)};"
                            ></div>
                          ` : f}
                      ${A ? d`
                            <div
                              class="scrub-dot"
                              style="left:${(A.x / mi * 100).toFixed(2)}%;top:${(A.y / jt * 100).toFixed(2)}%;background:${l};box-shadow:0 0 10px ${_(r, 0.85)};"
                            ></div>
                          ` : f}
                    ` : f}
              </div>
            ` : this._loading ? d`<div class="chart-empty"><div class="mm-shimmer" style="width:100%;height:52px;"></div></div>` : d`<div class="chart-empty">
                <span class="mm-inline-msg ${this._error ? "error" : ""}">
                  <ha-icon icon=${this._error ? "mdi:alert-circle-outline" : "mdi:chart-line-variant"} style="--mdc-icon-size:15px;"></ha-icon>
                  ${this._error ? "History unavailable" : "No history data yet"}
                </span>
              </div>`}

        ${this._config.show_extrema && (p || g) ? d`
              <div class="extrema-row">
                ${p ? d`
                      <span class="extrema-item">
                        <span class="extrema-dot" style="background:${o};"></span>
                        <span>↓ ${this._formatValue(p.min, B, !1)}</span>
                        <span>·</span>
                        <span>↑ ${this._formatValue(p.max, B, !1)}</span>
                      </span>
                    ` : f}
                ${g ? d`
                      <span class="extrema-item">
                        <span class="extrema-dot" style="background:${l};"></span>
                        <span>↓ ${this._formatValue(g.min, R, !0)}</span>
                        <span>·</span>
                        <span>↑ ${this._formatValue(g.max, R, !0)}</span>
                      </span>
                    ` : f}
              </div>
            ` : f}

        <div class="axis">
          <span>${co(b)}</span>
          <span>Now</span>
        </div>
      </div>
    `;
  }
};
Di.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _seriesA: { state: !0 },
  _seriesB: { state: !0 },
  _windowStart: { state: !0 },
  _windowEnd: { state: !0 },
  _activeHours: { state: !0 },
  _scrubX: { state: !0 },
  _loading: { state: !0 },
  _error: { state: !0 }
}, Di.styles = [
  Ee,
  me`
      .card {
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 6px;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-card);
        padding: 16px;
        box-sizing: border-box;
        cursor: default;
        user-select: none;
        outline: none;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .card.interactive {
        cursor: pointer;
      }
      .card.interactive:active {
        transform: scale(0.99);
      }
      .card.interactive:focus-visible {
        box-shadow: var(--mm-focus-ring);
      }
      .top-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
      }
      .legend {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px 14px;
        font-size: 12px;
        color: var(--mm-muted);
        min-width: 0;
        flex: 1;
      }
      .legend-item {
        display: inline-flex;
        align-items: center;
        min-width: 0;
        white-space: nowrap;
      }
      .dot {
        display: inline-block;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        margin-right: 6px;
        flex-shrink: 0;
        transition:
          background var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .val {
        color: var(--mm-text);
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        margin-left: 3px;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .scrub-time {
        font-size: 11px;
        font-weight: 600;
        color: var(--mm-text);
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        border-radius: 999px;
        padding: 2px 8px;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }
      .range-pills {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        padding: 2px;
        border-radius: 999px;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        flex-shrink: 0;
      }
      .range-btn {
        appearance: none;
        font-family: inherit;
        border: none;
        background: transparent;
        color: var(--mm-muted);
        font-size: 10.5px;
        font-weight: 600;
        line-height: 1;
        padding: 4px 7px;
        border-radius: 999px;
        cursor: pointer;
        font-variant-numeric: tabular-nums;
        transition:
          background var(--mm-dur-fast) var(--mm-ease),
          color var(--mm-dur-fast) var(--mm-ease);
      }
      .range-btn:hover {
        color: var(--mm-text);
      }
      .range-btn.active {
        background: var(--mm-icon-bg);
        color: var(--mm-text);
      }
      .chart-wrap {
        position: relative;
        width: 100%;
        height: 76px;
        touch-action: pan-y;
        cursor: crosshair;
      }
      .chart-empty {
        height: 76px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      svg {
        width: 100%;
        height: 76px;
        display: block;
        overflow: visible;
      }
      svg path {
        transition:
          opacity var(--mm-dur-glow) var(--mm-ease),
          stroke var(--mm-dur) var(--mm-ease),
          filter var(--mm-dur-glow) var(--mm-ease);
      }
      .scrub-line {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 1px;
        background: color-mix(in srgb, var(--mm-text) 28%, transparent);
        pointer-events: none;
        transform: translateX(-0.5px);
      }
      .scrub-dot {
        position: absolute;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        border: 2px solid var(--mm-bg);
        box-sizing: border-box;
        transform: translate(-50%, -50%);
        pointer-events: none;
      }
      .extrema-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 6px 14px;
        font-size: 11px;
        color: var(--mm-muted);
        font-variant-numeric: tabular-nums;
      }
      .extrema-item {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        white-space: nowrap;
      }
      .extrema-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        flex-shrink: 0;
      }
      .axis {
        display: flex;
        justify-content: space-between;
        font-size: 11px;
        color: var(--mm-subtle);
      }
    `
];
let Sn = Di;
we("matte-trend-card", Sn);
const tt = {
  TURN_ON: 1,
  PAUSE: 4,
  STOP: 8,
  RETURN_HOME: 16,
  FAN_SPEED: 32,
  LOCATE: 512,
  CLEAN_SPOT: 1024,
  START: 8192,
  CLEAN_AREA: 16384
}, Ss = {
  cyan: [56, 189, 248],
  blue: [96, 165, 250],
  amber: [245, 158, 11],
  green: [52, 211, 153],
  red: [248, 113, 113]
}, Vt = [245, 158, 11], Tn = [52, 211, 153], gi = [248, 113, 113];
function qt(c) {
  return c.replace(/_/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function ho(c, e) {
  const t = Math.min(100, Math.max(0, Math.round(c))), i = t >= 50 ? Tn : t >= 20 ? Vt : gi, n = Z(i), s = Math.round(t / 10) * 10;
  let a;
  return e ? s >= 100 ? a = "mdi:battery-charging-100" : s <= 0 ? a = "mdi:battery-charging-outline" : a = `mdi:battery-charging-${s}` : s >= 100 ? a = "mdi:battery" : s <= 0 ? a = "mdi:battery-outline" : a = `mdi:battery-${s}`, { icon: a, rgb: i, hex: n };
}
function mo(c, e, t) {
  if (t) return t;
  const i = `${c} ${e}`.toLowerCase();
  return i.includes("empty") || i.includes("dust") || i.includes("bin") ? "mdi:delete-empty-outline" : i.includes("wash") || i.includes("mop") || i.includes("rinse") ? "mdi:water-sync" : i.includes("dry") ? "mdi:hair-dryer-outline" : "mdi:home-cog-outline";
}
const at = 1, on = 4, Ts = 0.5, Hi = class Hi extends ge {
  constructor() {
    super(), this._ticker = new Je(this), this._mapTimer = null, this._mapTimerIntervalMs = 0, this._feedback = new Pe(this), this._explicitCleanRoomsService = !1, this._activePointers = /* @__PURE__ */ new Map(), this._pinchStartDist = 0, this._pinchStartZoom = 1, this._pinchStartMidX = 0, this._pinchStartMidY = 0, this._pinchStartPanX = 0, this._pinchStartPanY = 0, this._panStartX = 0, this._panStartY = 0, this._panOriginX = 0, this._panOriginY = 0, this._suppressMapClick = !1, this._gestures = new Ae({
      onTap: () => {
        !this.hass || !this._config || (w(this._config.tap_action) ? N(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isEntityUnavailable() && N(this, this.hass, { action: "more-info" }, this._config.entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || N(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || N(
          this,
          this.hass,
          this._config.double_tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    }), this._mapExpanded = !1, this._mapRefreshTick = 0, this._selectedRooms = [], this._dockedExpanded = !1, this._mapZoom = 1, this._mapPanX = 0, this._mapPanY = 0, this._mapDragging = !1;
  }
  _isEntityUnavailable() {
    var t, i, n, s;
    const e = (s = (n = (t = this.hass) == null ? void 0 : t.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : s.state;
    return e === "unavailable" || e === "unknown";
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), this._ticker.sync((e = this._config) == null ? void 0 : e.secondary_info), this._syncMapRefreshTimer();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gestures.clear(), this._feedback.clear(), this._ticker.clear(), this._activePointers.clear(), this._mapTimer !== null && (window.clearInterval(this._mapTimer), this._mapTimer = null, this._mapTimerIntervalMs = 0);
  }
  _clampMapPan(e, t, i, n) {
    if (i <= at) return { x: 0, y: 0 };
    const s = n == null ? void 0 : n.getBoundingClientRect();
    if (!s || s.width <= 0 || s.height <= 0)
      return { x: 0, y: 0 };
    const a = (i - 1) * s.width / 2, r = (i - 1) * s.height / 2;
    return {
      x: Math.min(a, Math.max(-a, e)),
      y: Math.min(r, Math.max(-r, t))
    };
  }
  _setMapZoom(e, t) {
    const i = Math.min(
      on,
      Math.max(at, Math.round(e * 100) / 100)
    ), n = this._clampMapPan(this._mapPanX, this._mapPanY, i, t);
    this._mapZoom = i, this._mapPanX = n.x, this._mapPanY = n.y;
  }
  _resetMapZoom() {
    this._mapZoom = 1, this._mapPanX = 0, this._mapPanY = 0, this._mapDragging = !1, this._activePointers.clear();
  }
  _zoomMapBy(e, t) {
    var n;
    t.stopPropagation(), L(this, "selection");
    const i = (n = this.shadowRoot) == null ? void 0 : n.querySelector(".map-box");
    this._setMapZoom(this._mapZoom + e, i);
  }
  _onMapPointerDown(e) {
    var i;
    const t = e.currentTarget;
    this._activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try {
      (i = t.setPointerCapture) == null || i.call(t, e.pointerId);
    } catch {
    }
    if (this._activePointers.size === 2) {
      const [n, s] = Array.from(this._activePointers.values());
      this._pinchStartDist = Math.hypot(s.x - n.x, s.y - n.y) || 1, this._pinchStartZoom = this._mapZoom, this._pinchStartMidX = (n.x + s.x) / 2, this._pinchStartMidY = (n.y + s.y) / 2, this._pinchStartPanX = this._mapPanX, this._pinchStartPanY = this._mapPanY, this._mapDragging = !0, this._suppressMapClick = !0;
    } else this._activePointers.size === 1 && this._mapZoom > at && (this._panStartX = e.clientX, this._panStartY = e.clientY, this._panOriginX = this._mapPanX, this._panOriginY = this._mapPanY, this._suppressMapClick = !1);
  }
  _onMapPointerMove(e) {
    if (!this._activePointers.has(e.pointerId)) return;
    this._activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const t = e.currentTarget;
    if (this._activePointers.size === 2) {
      const [i, n] = Array.from(this._activePointers.values()), a = Math.hypot(n.x - i.x, n.y - i.y) / (this._pinchStartDist || 1), r = Math.min(
        on,
        Math.max(at, Math.round(this._pinchStartZoom * a * 100) / 100)
      ), o = (i.x + n.x) / 2, l = (i.y + n.y) / 2, h = this._clampMapPan(
        this._pinchStartPanX + (o - this._pinchStartMidX),
        this._pinchStartPanY + (l - this._pinchStartMidY),
        r,
        t
      );
      this._mapZoom = r, this._mapPanX = h.x, this._mapPanY = h.y, this._mapDragging = !0, this._suppressMapClick = !0;
      return;
    }
    if (this._activePointers.size === 1 && this._mapZoom > at) {
      const i = e.clientX - this._panStartX, n = e.clientY - this._panStartY;
      if (!this._mapDragging && Math.hypot(i, n) <= 4) return;
      this._mapDragging = !0, this._suppressMapClick = !0;
      const s = this._clampMapPan(
        this._panOriginX + i,
        this._panOriginY + n,
        this._mapZoom,
        t
      );
      this._mapPanX = s.x, this._mapPanY = s.y;
    }
  }
  _onMapPointerUp(e) {
    if (this._activePointers.delete(e.pointerId), this._activePointers.size === 1 && this._mapZoom > at) {
      const [t] = Array.from(this._activePointers.values());
      this._panStartX = t.x, this._panStartY = t.y, this._panOriginX = this._mapPanX, this._panOriginY = this._mapPanY;
      return;
    }
    this._activePointers.size === 0 && (this._mapDragging = !1);
  }
  _onMapTouchMove(e) {
    (e.touches.length === 2 || this._mapZoom > at) && e.preventDefault();
  }
  _onMapWheel(e) {
    if (!e.ctrlKey) return;
    e.preventDefault();
    const t = e.currentTarget;
    this._setMapZoom(this._mapZoom - e.deltaY * 0.01, t);
  }
  _onMapClick() {
    if (this._suppressMapClick) {
      this._suppressMapClick = !1;
      return;
    }
    je(this, this._config.map_entity);
  }
  updated() {
    this._syncMapRefreshTimer();
  }
  _syncMapRefreshTimer() {
    var r, o, l, h, m;
    const e = (l = (r = this.hass) == null ? void 0 : r.states) == null ? void 0 : l[((o = this._config) == null ? void 0 : o.entity) ?? ""], t = ((e == null ? void 0 : e.state) || "").toLowerCase(), i = t === "cleaning" || t === "returning", n = Number(((h = this._config) == null ? void 0 : h.map_refresh_seconds) ?? 10), s = this.isConnected && !!((m = this._config) != null && m.map_entity) && this._mapExpanded && i && Number.isFinite(n) && n > 0, a = Math.max(2e3, Math.round(n * 1e3));
    s ? (this._mapTimer === null || this._mapTimerIntervalMs !== a) && (this._mapTimer !== null && window.clearInterval(this._mapTimer), this._mapTimerIntervalMs = a, this._mapTimer = window.setInterval(() => {
      this._mapRefreshTick = Date.now();
    }, a)) : this._mapTimer !== null && (window.clearInterval(this._mapTimer), this._mapTimer = null, this._mapTimerIntervalMs = 0);
  }
  setConfig(e) {
    var n;
    if (!e.entity)
      throw new Error("Vacuum entity is required");
    const t = (n = this._config) == null ? void 0 : n.map_expanded, i = typeof e.clean_rooms_service == "string" ? e.clean_rooms_service.trim() : "";
    this._explicitCleanRoomsService = i.length > 0, this._config = {
      ...e,
      accent: e.accent || "cyan",
      show_spot: e.show_spot !== !1,
      show_locate: e.show_locate !== !1,
      show_stop: e.show_stop !== !1,
      map_refresh_seconds: e.map_refresh_seconds ?? 10,
      clean_rooms_service: i || "vacuum.send_command",
      clean_rooms_command: e.clean_rooms_command || "app_segment_clean",
      compact_when_docked: e.compact_when_docked ?? !1
    }, t !== e.map_expanded && (this._mapExpanded = !!e.map_expanded), this._selectedRooms = [], this._ticker.sync(this._config.secondary_info), this._syncMapRefreshTimer();
  }
  getCardSize() {
    return 4;
  }
  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 12 };
  }
  static getStubConfig() {
    return {
      type: "custom:matte-vacuum-card",
      entity: "vacuum.robot_vacuum",
      name: "Robot Vacuum",
      accent: "cyan"
    };
  }
  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          required: !0,
          selector: { entity: { domain: "vacuum" } }
        },
        D(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Y("Telemetry & Map", "mdi:map-outline", [
          {
            name: "battery_entity",
            selector: { entity: { domain: "sensor", device_class: "battery" } }
          },
          D(
            { name: "area_entity", selector: { entity: { domain: "sensor" } } },
            { name: "time_entity", selector: { entity: { domain: "sensor" } } }
          ),
          {
            name: "map_entity",
            selector: { entity: { domain: ["camera", "image"] } }
          },
          D(
            { name: "map_expanded", selector: { boolean: {} } },
            {
              name: "map_refresh_seconds",
              selector: { number: { min: 0, max: 120, step: 1, mode: "box" } }
            }
          )
        ]),
        Y("Modes, Dock & Shortcuts", "mdi:tune-variant", [
          D(
            { name: "fan_speed_entity", selector: { entity: { domain: "select" } } },
            { name: "mop_entity", selector: { entity: { domain: "select" } } }
          ),
          {
            name: "dock_actions",
            selector: {
              entity: {
                domain: ["button", "script", "switch", "scene", "input_button"],
                multiple: !0
              }
            }
          },
          {
            name: "shortcuts",
            selector: { entity: { multiple: !0 } }
          },
          { name: "clean_rooms_service", selector: { text: {} } }
        ]),
        Y("Buttons & Appearance", "mdi:palette-outline", [
          D(
            { name: "show_spot", selector: { boolean: {} } },
            { name: "show_locate", selector: { boolean: {} } }
          ),
          D(
            { name: "show_stop", selector: { boolean: {} } },
            { name: "compact_when_docked", selector: { boolean: {} } }
          ),
          D(
            {
              name: "accent",
              selector: {
                select: {
                  options: it,
                  mode: "dropdown"
                }
              }
            },
            {
              name: "secondary_info",
              selector: {
                select: {
                  options: et,
                  mode: "dropdown"
                }
              }
            }
          )
        ]),
        He()
      ],
      computeLabel: Me({
        entity: "Vacuum Entity",
        battery_entity: "Battery Sensor",
        area_entity: "Cleaned Area Sensor",
        time_entity: "Cleaning Time Sensor",
        map_entity: "Map Entity",
        map_expanded: "Expand Map by Default",
        map_refresh_seconds: "Map Refresh Interval (s)",
        fan_speed_entity: "Suction Speed Selector",
        mop_entity: "Mop Intensity Selector",
        dock_actions: "Dock Maintenance Actions",
        shortcuts: "Room / Zone Shortcuts",
        clean_rooms_service: "Multi-Room Clean Service",
        compact_when_docked: "Collapse Options When Docked",
        show_spot: "Show Spot Clean",
        show_locate: "Show Locate",
        show_stop: "Show Stop"
      }),
      computeHelper: Ne({
        map_refresh_seconds: "Set to 0 to disable live auto-refresh while cleaning.",
        dock_actions: "Buttons or scripts like Empty Bin, Wash Mop, or Dry Mop.",
        clean_rooms_service: "Optional service for YAML-configured rooms. Defaults to native vacuum.clean_area (HA 2026.3+) when supported and rooms set area_id, with vacuum.send_command fallback.",
        compact_when_docked: "Tucks extra pills behind an Options toggle while docked."
      })
    };
  }
  _callVacuum(e, t = {}, i = "light") {
    L(this, i), this._feedback.run(
      () => this.hass.callService("vacuum", e, t, {
        entity_id: this._config.entity
      })
    );
  }
  _triggerShortcut(e) {
    L(this, "light");
    const t = e.split(".")[0];
    t === "script" ? this._feedback.run(
      () => this.hass.callService("script", "turn_on", {}, { entity_id: e })
    ) : t === "button" || t === "input_button" ? this._feedback.run(
      () => this.hass.callService(t, "press", {}, { entity_id: e })
    ) : t === "scene" ? this._feedback.run(
      () => this.hass.callService("scene", "turn_on", {}, { entity_id: e })
    ) : t === "switch" || t === "input_boolean" ? this._feedback.run(
      () => this.hass.callService(t, "toggle", {}, { entity_id: e })
    ) : je(this, e);
  }
  _toggleRoomSelection(e) {
    L(this, "selection"), this._selectedRooms.includes(e) ? this._selectedRooms = this._selectedRooms.filter((t) => t !== e) : this._selectedRooms = [...this._selectedRooms, e];
  }
  _cleanSelectedRooms() {
    var y, b, $;
    if (this._selectedRooms.length === 0) return;
    const e = [...this._selectedRooms], t = (this._config.clean_rooms_service || "vacuum.send_command").trim(), [i, n] = t.includes(".") ? t.split(".", 2) : ["vacuum", "send_command"], s = Array.isArray(this._config.rooms) ? this._config.rooms : [], a = e.map(
      (v) => s.find((x) => x && x.id === v)
    ), r = (b = (y = this.hass) == null ? void 0 : y.states) == null ? void 0 : b[this._config.entity], o = ($ = r == null ? void 0 : r.attributes) == null ? void 0 : $.supported_features, l = typeof o == "number" && (o & tt.CLEAN_AREA) !== 0, h = a.every(
      (v) => typeof (v == null ? void 0 : v.area_id) == "string" && v.area_id.trim().length > 0
    ), u = this._explicitCleanRoomsService && i === "vacuum" && n === "clean_area" || !this._explicitCleanRoomsService && l && h;
    let p = [];
    if (u && (p = e.map((v, x) => {
      var E;
      const A = (E = a[x]) == null ? void 0 : E.area_id;
      return typeof A == "string" && A.trim().length > 0 ? A.trim() : String(v).trim();
    }).filter((v) => v.length > 0), p.length === 0)) {
      this._feedback.triggerError();
      return;
    }
    L(this, "medium"), this._selectedRooms = [];
    let g;
    try {
      u ? g = this.hass.callService(
        "vacuum",
        "clean_area",
        { cleaning_area_id: p },
        { entity_id: this._config.entity }
      ) : i === "vacuum" && n === "send_command" ? g = this.hass.callService(
        "vacuum",
        "send_command",
        {
          command: this._config.clean_rooms_command || "app_segment_clean",
          params: e
        },
        { entity_id: this._config.entity }
      ) : i === "script" && n !== "turn_on" ? g = this.hass.callService("script", n, {
        segments: e,
        rooms: e
      }) : g = this.hass.callService(
        i,
        n,
        { segments: e },
        { entity_id: this._config.entity }
      );
    } catch {
      this._selectedRooms = e, this._feedback.triggerError();
      return;
    }
    g && typeof g.catch == "function" && g.catch(() => {
      this._selectedRooms.length === 0 && (this._selectedRooms = e);
    }), this._feedback.track(g);
  }
  _activePillStyle(e, t) {
    return `background:${_(e, 0.18)};border-color:${_(e, 0.45)};color:color-mix(in srgb, ${t} 85%, var(--mm-text));box-shadow:0 0 12px ${_(e, 0.25)};`;
  }
  render() {
    var Se, ne, ye, V;
    if (!this.hass || !this._config) return d``;
    const e = this.hass.states[this._config.entity];
    if (!e) return Ye(this._config.entity);
    const t = (e.state || "unknown").toLowerCase(), i = t === "cleaning", n = t === "returning", s = t === "paused", a = t === "error", r = t === "docked", o = t === "unavailable" || t === "unknown", l = this._config.accent || "cyan", h = Ss[l] ?? Ss.cyan, m = ((Se = k[l]) == null ? void 0 : Se.hex) ?? Z(h), u = Z(Vt), p = Z(gi);
    let g = "", y = "";
    i ? (g = `background:${_(h, 0.18)};color:${I(m)};box-shadow:0 0 16px ${_(h, 0.4)};--pulse-low:${_(h, 0.28)};--pulse-high:${_(h, 0.65)};`, y = `color:${I(m)};`) : n || s ? (g = `background:${_(Vt, 0.18)};color:${I(u)};box-shadow:0 0 14px ${_(Vt, 0.35)};`, y = `color:${I(u)};`) : a && (g = `background:${_(gi, 0.18)};color:${I(p)};box-shadow:0 0 14px ${_(gi, 0.4)};`, y = `color:${I(p)};`);
    const b = this._config.name || e.attributes.friendly_name || this._config.entity, $ = qt(t), v = typeof e.attributes.status == "string" ? e.attributes.status.trim() : "", A = v.length > 0 && v.toLowerCase() !== t && v.toLowerCase() !== $.toLowerCase() ? `${$} · ${v}` : $, E = Xe(
      e,
      this._config.secondary_info,
      A
    );
    let F = null;
    const B = this._config.battery_entity ? this.hass.states[this._config.battery_entity] : void 0;
    B && B.state !== "unavailable" && B.state !== "unknown" && !Number.isNaN(Number(B.state)) ? F = Number(B.state) : e.attributes.battery_level !== null && e.attributes.battery_level !== void 0 && e.attributes.battery_level !== "" && !Number.isNaN(Number(e.attributes.battery_level)) && (F = Number(e.attributes.battery_level));
    const R = F !== null ? ho(F, r) : null, q = [];
    for (const S of [
      { id: this._config.area_entity, fallbackIcon: "mdi:floor-plan" },
      { id: this._config.time_entity, fallbackIcon: "mdi:timer-outline" }
    ]) {
      if (!S.id) continue;
      const ee = this.hass.states[S.id];
      if (!ee || ee.state === "unavailable" || ee.state === "unknown") continue;
      const $e = ee.attributes.unit_of_measurement || "", Ie = $e ? `${ee.state} ${$e}` : ee.state;
      q.push({
        id: S.id,
        icon: ee.attributes.icon || S.fallbackIcon,
        text: Ie,
        title: ee.attributes.friendly_name || S.id
      });
    }
    const C = Number(e.attributes.supported_features ?? 0), H = (S) => C > 0 ? (C & S) !== 0 : !0, U = C === 0 || (C & (tt.START | tt.TURN_ON)) !== 0, Q = H(tt.PAUSE), P = H(tt.STOP), z = H(tt.RETURN_HOME), G = H(tt.CLEAN_SPOT), ie = H(tt.LOCATE), oe = i ? Q : U, W = this._config.show_stop !== !1 && (i || s || n) && P, j = z, re = this._config.show_spot !== !1 && G, be = this._config.show_locate !== !1 && ie, ue = !!this._config.map_entity, pe = this._config.map_entity ? this.hass.states[this._config.map_entity] : void 0, M = (ne = pe == null ? void 0 : pe.attributes) == null ? void 0 : ne.entity_picture, K = M && this._mapRefreshTick > 0 && !M.startsWith("data:") ? `${M}${M.includes("?") ? "&" : "?"}_mm=${this._mapRefreshTick}` : M, ae = () => {
      i ? this._callVacuum("pause") : C > 0 && !(C & tt.START) && (C & tt.TURN_ON) !== 0 ? this._callVacuum("turn_on") : this._callVacuum("start");
    }, te = this._config.fan_speed_entity ? this.hass.states[this._config.fan_speed_entity] : void 0, ce = !!te && Array.isArray((ye = te == null ? void 0 : te.attributes) == null ? void 0 : ye.options) && te.attributes.options.length > 0, le = ce ? te.attributes.options : Array.isArray(e.attributes.fan_speed_list) && H(tt.FAN_SPEED) ? e.attributes.fan_speed_list : [], Re = ce ? te.state : e.attributes.fan_speed, _e = this._config.mop_entity ? this.hass.states[this._config.mop_entity] : void 0, ve = _e && Array.isArray((V = _e.attributes) == null ? void 0 : V.options) ? _e.attributes.options : [], ze = _e == null ? void 0 : _e.state, Oe = Array.isArray(this._config.rooms) ? this._config.rooms.filter(
      (S) => !!(S && typeof S.name == "string" && S.id !== void 0 && S.id !== null)
    ) : [], Ue = (this._config.dock_actions ?? []).map((S) => this.hass.states[S]).filter((S) => !!S), xe = (this._config.shortcuts ?? []).map((S) => this.hass.states[S]).filter((S) => !!S), Fe = le.length > 0 || ve.length > 0 || Oe.length > 0 || Ue.length > 0 || xe.length > 0, J = !!this._config.compact_when_docked && r, De = Fe && (!J || this._dockedExpanded), Le = w(this._config.tap_action) || w(this._config.hold_action) || w(this._config.double_tap_action) || o;
    return d`
      <div class="card ${o ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${Le ? "interactive" : ""}"
          role=${Le ? "button" : f}
          tabindex=${Le ? "0" : f}
          @pointerdown=${this._gestures.onPointerDown}
          @pointermove=${this._gestures.onPointerMove}
          @pointercancel=${this._gestures.onPointerCancel}
          @pointerup=${this._gestures.onPointerUp}
          @click=${this._gestures.onClick}
          @contextmenu=${this._gestures.onContextMenu}
          @keydown=${this._gestures.onKeyDown}
        >
          <div
            class="icon-circle ${i ? "cleaning" : ""}"
            style=${g}
          >
            <ha-icon
              .icon=${this._config.icon || "mdi:robot-vacuum"}
            ></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${b}</div>
            ${E ? d`<div class="subtitle" style=${y}>
                  ${E}
                </div>` : ""}
          </div>
          ${R ? d`
                <div
                  class="battery-badge tabular ${this._config.battery_entity ? "interactive" : ""}"
                  role=${this._config.battery_entity ? "button" : f}
                  tabindex=${this._config.battery_entity ? "0" : f}
                  aria-label=${`Battery: ${Math.round(F)}%${r ? " (Charging)" : ""}`}
                  title=${`Battery: ${Math.round(F)}%${r ? " (Charging)" : ""}`}
                  style="background:${_(R.rgb, 0.14)};border-color:${_(R.rgb, 0.35)};color:color-mix(in srgb, ${R.hex} 88%, var(--mm-text));"
                  @pointerdown=${(S) => {
      this._config.battery_entity && S.stopPropagation();
    }}
                  @contextmenu=${(S) => {
      this._config.battery_entity && S.stopPropagation();
    }}
                  @keydown=${(S) => {
      this._config.battery_entity && (S.key === "Enter" || S.key === " ") && (S.preventDefault(), S.stopPropagation(), je(this, this._config.battery_entity));
    }}
                  @click=${(S) => {
      this._config.battery_entity && (S.stopPropagation(), je(this, this._config.battery_entity));
    }}
                >
                  <ha-icon .icon=${R.icon}></ha-icon>
                  <span>${Math.round(F)}%</span>
                </div>
              ` : ""}
        </div>

        ${q.length > 0 ? d`
              <div class="telemetry-row">
                ${q.map(
      (S) => d`
                    <button
                      type="button"
                      class="telemetry-pill"
                      title=${S.title}
                      @click=${() => je(this, S.id)}
                    >
                      <ha-icon .icon=${S.icon}></ha-icon>
                      <span class="telemetry-val">${S.text}</span>
                    </button>
                  `
    )}
              </div>
            ` : ""}

        <div class="actions" role="group" aria-label="Vacuum controls">
          ${oe ? d`
                <button
                  type="button"
                  class="action-btn"
                  ?disabled=${o}
                  style=${this._activePillStyle(h, m)}
                  @click=${ae}
                >
                  <ha-icon
                    .icon=${i ? "mdi:pause" : "mdi:play"}
                  ></ha-icon>
                  <span>${i ? "Pause" : s ? "Resume" : "Start"}</span>
                </button>
              ` : ""}
          ${W ? d`
                <button
                  type="button"
                  class="action-btn"
                  ?disabled=${o}
                  @click=${() => this._callVacuum("stop")}
                >
                  <ha-icon icon="mdi:stop"></ha-icon>
                  <span>Stop</span>
                </button>
              ` : ""}
          ${j ? d`
                <button
                  type="button"
                  class="action-btn"
                  ?disabled=${o}
                  style=${n ? this._activePillStyle(Vt, u) : ""}
                  @click=${() => this._callVacuum("return_to_base")}
                >
                  <ha-icon icon="mdi:home"></ha-icon>
                  <span>Dock</span>
                </button>
              ` : ""}
          ${re ? d`
                <button
                  type="button"
                  class="action-btn"
                  ?disabled=${o}
                  @click=${() => this._callVacuum("clean_spot")}
                >
                  <ha-icon icon="mdi:target"></ha-icon>
                  <span>Spot</span>
                </button>
              ` : ""}
          ${be ? d`
                <button
                  type="button"
                  class="action-btn"
                  ?disabled=${o}
                  @click=${() => this._callVacuum("locate")}
                >
                  <ha-icon icon="mdi:map-marker-radius"></ha-icon>
                  <span>Locate</span>
                </button>
              ` : ""}
          ${ue ? d`
                <button
                  type="button"
                  class="action-btn"
                  aria-expanded=${this._mapExpanded ? "true" : "false"}
                  style=${this._mapExpanded ? this._activePillStyle(h, m) : ""}
                  @click=${() => {
      L(this, "light"), this._mapExpanded = !this._mapExpanded, this._mapExpanded || this._resetMapZoom();
    }}
                >
                  <ha-icon icon="mdi:map-outline"></ha-icon>
                  <span>Map</span>
                </button>
              ` : ""}
        </div>

        ${ue ? d`
              <div
                class="map-collapse ${this._mapExpanded ? "open" : ""}"
                aria-hidden=${this._mapExpanded ? f : "true"}
              >
                <div class="map-collapse-inner">
                  <div
                    class="map-box ${this._mapZoom > at ? "zoomed" : ""} ${this._mapDragging ? "dragging" : ""}"
                    role="button"
                    tabindex=${this._mapExpanded ? "0" : "-1"}
                    aria-label=${`${b} map. Open details`}
                    @pointerdown=${this._onMapPointerDown}
                    @pointermove=${this._onMapPointerMove}
                    @pointerup=${this._onMapPointerUp}
                    @pointercancel=${this._onMapPointerUp}
                    @touchmove=${this._onMapTouchMove}
                    @wheel=${this._onMapWheel}
                    @keydown=${(S) => {
      (S.key === "Enter" || S.key === " ") && (S.preventDefault(), je(this, this._config.map_entity));
    }}
                    @click=${() => this._onMapClick()}
                  >
                    ${K ? d`
                          <img
                            class="map-img"
                            src=${K}
                            alt=${`${b} map`}
                            draggable="false"
                            style=${`transform:translate3d(${this._mapPanX.toFixed(1)}px, ${this._mapPanY.toFixed(1)}px, 0) scale(${this._mapZoom})`}
                          />
                          <div
                            class="map-zoom-controls"
                            @pointerdown=${(S) => S.stopPropagation()}
                            @touchstart=${(S) => S.stopPropagation()}
                            @click=${(S) => S.stopPropagation()}
                            @keydown=${(S) => S.stopPropagation()}
                          >
                            ${this._mapZoom > at ? d`
                                  <button
                                    type="button"
                                    class="map-zoom-btn reset"
                                    aria-label="Reset map zoom"
                                    @click=${() => {
      L(this, "selection"), this._resetMapZoom();
    }}
                                  >
                                    ${Number(this._mapZoom.toFixed(1))}×
                                  </button>
                                ` : f}
                            <button
                              type="button"
                              class="map-zoom-btn"
                              aria-label="Zoom out map"
                              ?disabled=${this._mapZoom <= at}
                              @click=${(S) => this._zoomMapBy(-Ts, S)}
                            >
                              <ha-icon .icon=${"mdi:minus"}></ha-icon>
                            </button>
                            <button
                              type="button"
                              class="map-zoom-btn"
                              aria-label="Zoom in map"
                              ?disabled=${this._mapZoom >= on}
                              @click=${(S) => this._zoomMapBy(Ts, S)}
                            >
                              <ha-icon .icon=${"mdi:plus"}></ha-icon>
                            </button>
                          </div>
                        ` : d`
                          <div class="map-empty">
                            <ha-icon icon="mdi:map-search-outline"></ha-icon>
                            <span>Map preview unavailable</span>
                          </div>
                        `}
                  </div>
                </div>
              </div>
            ` : ""}

        ${J && Fe ? d`
              <button
                type="button"
                class="compact-toggle"
                aria-expanded=${this._dockedExpanded ? "true" : "false"}
                @click=${() => {
      L(this, "selection"), this._dockedExpanded = !this._dockedExpanded;
    }}
              >
                <ha-icon
                  .icon=${this._dockedExpanded ? "mdi:chevron-up" : "mdi:chevron-down"}
                ></ha-icon>
                <span>${this._dockedExpanded ? "Hide options" : "Options"}</span>
              </button>
            ` : ""}

        ${De && Oe.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Clean rooms">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:floor-plan"></ha-icon>
                  <span>Rooms</span>
                </span>
                <div class="pills mm-pill-list">
                  ${Oe.map((S) => {
      const ee = this._selectedRooms.includes(S.id);
      return d`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${o}
                        aria-pressed=${ee ? "true" : "false"}
                        style=${ee ? this._activePillStyle(h, m) : ""}
                        @click=${() => this._toggleRoomSelection(S.id)}
                      >
                        ${S.icon ? d`<ha-icon .icon=${S.icon}></ha-icon>` : f}
                        <span>${S.name}</span>
                      </button>
                    `;
    })}
                  ${this._selectedRooms.length > 0 ? d`
                        <button
                          type="button"
                          class="pill"
                          ?disabled=${o}
                          style=${this._activePillStyle(Tn, Z(Tn))}
                          @click=${() => this._cleanSelectedRooms()}
                        >
                          <ha-icon icon="mdi:play"></ha-icon>
                          <span>Clean (${this._selectedRooms.length})</span>
                        </button>
                      ` : f}
                </div>
              </div>
            ` : ""}

        ${De && Ue.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Dock actions">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:home-cog-outline"></ha-icon>
                  <span>Dock</span>
                </span>
                <div class="pills mm-pill-list">
                  ${Ue.map((S) => {
      const ee = S.state === "on", $e = o || S.state === "unavailable", Ie = S.attributes.friendly_name || qt(S.entity_id.split(".")[1] || S.entity_id), qe = mo(S.entity_id, Ie, S.attributes.icon);
      return d`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${$e}
                        style=${ee ? this._activePillStyle(h, m) : ""}
                        @click=${() => this._triggerShortcut(S.entity_id)}
                      >
                        <ha-icon .icon=${qe}></ha-icon>
                        <span>${Ie}</span>
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${De && le.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Suction speed">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:fan"></ha-icon>
                  <span>Suction</span>
                </span>
                <div class="pills mm-pill-list">
                  ${le.map((S) => {
      const ee = Re === S;
      return d`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${o}
                        aria-pressed=${ee ? "true" : "false"}
                        style=${ee ? this._activePillStyle(h, m) : ""}
                        @click=${() => {
        ce ? (L(this, "selection"), this._feedback.run(
          () => this.hass.callService(
            "select",
            "select_option",
            { option: S },
            { entity_id: this._config.fan_speed_entity }
          )
        )) : this._callVacuum(
          "set_fan_speed",
          { fan_speed: S },
          "selection"
        );
      }}
                      >
                        ${qt(S)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${De && ve.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Mop intensity">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:water-outline"></ha-icon>
                  <span>Mop</span>
                </span>
                <div class="pills mm-pill-list">
                  ${ve.map((S) => {
      const ee = ze === S;
      return d`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${o}
                        aria-pressed=${ee ? "true" : "false"}
                        style=${ee ? this._activePillStyle(h, m) : ""}
                        @click=${() => {
        L(this, "selection"), this._feedback.run(
          () => this.hass.callService(
            "select",
            "select_option",
            { option: S },
            { entity_id: this._config.mop_entity }
          )
        );
      }}
                      >
                        ${qt(S)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${De && xe.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Shortcuts">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:lightning-bolt-outline"></ha-icon>
                  <span>Shortcuts</span>
                </span>
                <div class="pills mm-pill-list">
                  ${xe.map((S) => {
      const ee = S.state === "on", $e = o || S.state === "unavailable", Ie = S.attributes.friendly_name || qt(S.entity_id.split(".")[1] || S.entity_id);
      return d`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${$e}
                        style=${ee ? this._activePillStyle(h, m) : ""}
                        @click=${() => this._triggerShortcut(S.entity_id)}
                      >
                        ${S.attributes.icon ? d`<ha-icon .icon=${S.attributes.icon}></ha-icon>` : ""}
                        <span>${Ie}</span>
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}
      </div>
    `;
  }
};
Hi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _mapExpanded: { state: !0 },
  _mapRefreshTick: { state: !0 },
  _selectedRooms: { state: !0 },
  _dockedExpanded: { state: !0 },
  _mapZoom: { state: !0 },
  _mapPanX: { state: !0 },
  _mapPanY: { state: !0 },
  _mapDragging: { state: !0 }
}, Hi.styles = [
  Ee,
  $t,
  me`
      .card {
        height: 100%;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: 18px;
        padding: 16px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 12px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .header {
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: default;
        user-select: none;
        outline: none;
      }
      .header.interactive {
        cursor: pointer;
      }
      .header.interactive:active .icon-circle {
        transform: scale(0.94);
      }
      .icon-circle {
        position: relative;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: var(--mm-icon-bg);
        color: var(--mm-icon-color);
        --mdc-icon-size: 20px;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .icon-circle.cleaning {
        animation: mm-vacuum-pulse 2.2s var(--mm-ease) infinite;
      }
      @keyframes mm-vacuum-pulse {
        0%,
        100% {
          box-shadow: 0 0 12px var(--pulse-low, rgba(56, 189, 248, 0.3));
        }
        50% {
          box-shadow: 0 0 22px var(--pulse-high, rgba(56, 189, 248, 0.65));
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .icon-circle.cleaning {
          animation: none;
        }
      }
      .title-wrap {
        flex: 1;
        min-width: 0;
      }
      .title {
        font-size: 15px;
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .subtitle {
        font-size: 12.5px;
        font-weight: 500;
        color: var(--mm-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        margin-top: 1px;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .battery-badge {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 5px 9px;
        border-radius: 999px;
        border: 1px solid var(--mm-border);
        background: var(--mm-bg-inner);
        font-size: 12px;
        font-weight: 600;
        line-height: 1;
        white-space: nowrap;
        flex-shrink: 0;
        --mdc-icon-size: 15px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .battery-badge.interactive {
        cursor: pointer;
      }
      .battery-badge.interactive:active {
        transform: scale(0.95);
      }
      .telemetry-row {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .telemetry-pill {
        appearance: none;
        font-family: inherit;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 6px 10px;
        border-radius: 10px;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-muted);
        font-size: 12px;
        font-weight: 500;
        line-height: 1.2;
        cursor: pointer;
        user-select: none;
        --mdc-icon-size: 15px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .telemetry-pill:hover {
        color: var(--mm-text);
      }
      .telemetry-pill:active {
        transform: scale(0.97);
      }
      .telemetry-val {
        color: var(--mm-text);
        font-weight: 600;
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .action-btn {
        appearance: none;
        font-family: inherit;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        flex: 1 1 0;
        min-width: 66px;
        padding: 9px 8px;
        border-radius: var(--mm-radius-btn);
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-icon-color);
        font-size: 12px;
        font-weight: 600;
        line-height: 1;
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
        --mdc-icon-size: 16px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      .action-btn:hover:not(:disabled) {
        color: var(--mm-text);
      }
      .action-btn:active:not(:disabled) {
        transform: scale(0.96);
      }
      .action-btn:disabled {
        opacity: 0.45;
        cursor: default;
      }
      .map-collapse {
        display: grid;
        grid-template-rows: 0fr;
        opacity: 0;
        margin-top: -12px;
        pointer-events: none;
        transition:
          grid-template-rows var(--mm-dur) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease),
          margin-top var(--mm-dur) var(--mm-ease);
      }
      .map-collapse.open {
        grid-template-rows: 1fr;
        opacity: 1;
        margin-top: 0;
        pointer-events: auto;
      }
      .map-collapse-inner {
        overflow: hidden;
      }
      .map-box {
        position: relative;
        border-radius: 12px;
        overflow: hidden;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        cursor: pointer;
        user-select: none;
        touch-action: pan-x pan-y;
        transition: border-color var(--mm-dur) var(--mm-ease);
      }
      .map-box.zoomed {
        touch-action: none;
        cursor: grab;
      }
      .map-box.zoomed.dragging {
        cursor: grabbing;
      }
      .map-img {
        display: block;
        width: 100%;
        max-height: 280px;
        object-fit: contain;
        background: var(--mm-bg-inner);
        transform-origin: center center;
        transition: transform var(--mm-dur-fast) var(--mm-ease);
        user-select: none;
        -webkit-user-drag: none;
        pointer-events: none;
      }
      .map-box.dragging .map-img {
        transition: none;
      }
      .map-zoom-controls {
        position: absolute;
        right: 8px;
        bottom: 8px;
        z-index: 2;
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .map-zoom-btn {
        appearance: none;
        font-family: inherit;
        min-width: 30px;
        height: 30px;
        padding: 0;
        border-radius: 999px;
        border: 1px solid var(--mm-border);
        background: color-mix(in srgb, var(--mm-bg) 84%, transparent);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        color: var(--mm-text);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        --mdc-icon-size: 16px;
        transition:
          background var(--mm-dur-fast) var(--mm-ease),
          border-color var(--mm-dur-fast) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur-fast) var(--mm-ease);
      }
      .map-zoom-btn.reset {
        padding: 0 9px;
        font-size: 11px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      .map-zoom-btn:hover:not(:disabled) {
        background: color-mix(in srgb, var(--mm-bg) 94%, var(--mm-text));
      }
      .map-zoom-btn:active:not(:disabled) {
        transform: scale(0.92);
      }
      .map-zoom-btn:disabled {
        opacity: 0.38;
        cursor: default;
      }
      .map-empty {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 28px 16px;
        color: var(--mm-muted);
        font-size: 12.5px;
        --mdc-icon-size: 18px;
      }
      .pill {
        appearance: none;
        font-family: inherit;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 5px 10px;
        border-radius: 999px;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-muted);
        font-size: 11.5px;
        font-weight: 600;
        line-height: 1.2;
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
        --mdc-icon-size: 13px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .pill:hover:not(:disabled) {
        color: var(--mm-text);
      }
      .pill:active:not(:disabled) {
        transform: scale(0.95);
      }
      .pill:disabled {
        opacity: 0.45;
        cursor: default;
        pointer-events: none;
      }
      .compact-toggle {
        appearance: none;
        font-family: inherit;
        align-self: flex-start;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 4px 10px;
        border-radius: 999px;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-muted);
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
        user-select: none;
        --mdc-icon-size: 14px;
        transition:
          color var(--mm-dur-fast) var(--mm-ease),
          border-color var(--mm-dur-fast) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .compact-toggle:hover {
        color: var(--mm-text);
      }
      .compact-toggle:active {
        transform: scale(0.96);
      }
    `
];
let Cn = Hi;
we("matte-vacuum-card", Cn);
const uo = [96, 165, 250], ui = [248, 113, 113], po = 1, _o = 4, fo = 8, go = 16, bo = 32, vo = 2048, yo = 16384, wo = 32768, xo = 65536, $o = 262144;
function rn(c) {
  return c ? c.replace(/_/g, " ").replace(/\b\w/g, (e) => e.toUpperCase()) : "";
}
const Ri = class Ri extends ge {
  constructor() {
    super(), this._isDragging = !1, this._lastEntityRef = null, this._clearDraftTimer = null, this._ticker = new Je(this), this._feedback = new Pe(this), this._schedule = new St(this), this._optimistic = new Ht(this), this._gestures = new Ae({
      onTap: () => {
        !this.hass || !this._config || (w(this._config.tap_action) ? N(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isEntityUnavailable() && N(this, this.hass, { action: "more-info" }, this._config.entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || N(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || N(
          this,
          this.hass,
          this._config.double_tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    }), this._draftVolume = null, this._brokenImgSrc = null;
  }
  _isEntityUnavailable() {
    var e, t, i;
    return ct((i = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : i[((t = this._config) == null ? void 0 : t.entity) ?? ""]);
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), this._ticker.sync((e = this._config) == null ? void 0 : e.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gestures.clear(), this._feedback.clear(), this._schedule.clear(), this._optimistic.clear(), this._ticker.clear(), this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null);
  }
  willUpdate(e) {
    var t, i, n;
    if (e.has("hass") && ((t = this._config) != null && t.entity)) {
      const s = (i = this.hass) == null ? void 0 : i.states[this._config.entity];
      this._optimistic.reconcile(s), !this._isDragging && this._draftVolume !== null && s !== this._lastEntityRef && (this._draftVolume = null), this._brokenImgSrc !== null && ((n = s == null ? void 0 : s.attributes) == null ? void 0 : n.entity_picture) !== this._brokenImgSrc && (this._brokenImgSrc = null);
    }
  }
  setConfig(e) {
    if (!e.entity) throw new Error("Media player entity is required");
    this._config = {
      ...e,
      accent: e.accent || "blue",
      show_artwork: e.show_artwork ?? !0,
      show_volume: e.show_volume ?? !0,
      show_sources: e.show_sources ?? !0,
      show_sound_modes: e.show_sound_modes ?? !0,
      show_shuffle_repeat: e.show_shuffle_repeat ?? !0
    }, this._ticker.sync(this._config.secondary_info);
  }
  getCardSize() {
    return 3;
  }
  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 6 };
  }
  static getStubConfig() {
    return {
      type: "custom:matte-media-player-card",
      entity: "media_player.living_room_tv",
      name: "Living Room Media",
      icon: "mdi:cast",
      accent: "blue",
      show_artwork: !0,
      show_volume: !0,
      show_sources: !0
    };
  }
  updated() {
    var e;
    this._schedule.syncSelects(this.shadowRoot), this._schedule.syncHaTimer(this.hass, (e = this._config) == null ? void 0 : e.timer_entity);
  }
  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          required: !0,
          selector: { entity: { domain: "media_player" } }
        },
        D(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Y("Controls", "mdi:tune-variant", [
          D(
            { name: "show_artwork", selector: { boolean: {} } },
            { name: "show_volume", selector: { boolean: {} } }
          ),
          D(
            { name: "show_sources", selector: { boolean: {} } },
            { name: "show_sound_modes", selector: { boolean: {} } }
          ),
          D(
            { name: "show_shuffle_repeat", selector: { boolean: {} } },
            { name: "show_schedule", selector: { boolean: {} } }
          ),
          zt()
        ]),
        Y("Appearance", "mdi:palette-outline", [
          D(
            {
              name: "accent",
              selector: {
                select: {
                  options: it,
                  mode: "dropdown"
                }
              }
            },
            {
              name: "secondary_info",
              selector: {
                select: {
                  options: et,
                  mode: "dropdown"
                }
              }
            }
          )
        ]),
        He()
      ],
      computeLabel: Me({
        entity: "Media Player Entity",
        show_artwork: "Show Artwork",
        show_volume: "Show Volume Slider",
        show_sources: "Show Source Selector",
        show_sound_modes: "Show Sound Mode Selector",
        show_shuffle_repeat: "Show Shuffle & Repeat",
        show_schedule: "Show Schedule Button",
        timer_entity: "Timer Entity (Optional)"
      }),
      computeHelper: Ne({
        show_artwork: "Displays entity_picture thumbnail while active.",
        timer_entity: "Optional native HA timer.* helper (enable restore: true and use a timer.finished automation for cross-device scheduling). Leave blank for browser fallback."
      })
    };
  }
  _handlePowerToggle(e) {
    var s;
    e.stopPropagation();
    const t = (s = this.hass) == null ? void 0 : s.states[this._config.entity], i = !t || t.state === "off" || t.state === "standby", n = this._optimistic.value ?? !i;
    this._optimistic.callService(
      !n,
      t,
      this._feedback,
      this.hass,
      "media_player",
      "toggle",
      {},
      "light",
      { entity_id: this._config.entity }
    );
  }
  _handlePowerKeydown(e) {
    (e.key === "Enter" || e.key === " ") && e.stopPropagation();
  }
  _callMediaService(e, t, i = "light") {
    L(this, i);
    const n = this.hass.callService(
      "media_player",
      e,
      { ...t },
      { entity_id: this._config.entity }
    );
    e === "volume_set" && n && typeof n.catch == "function" && n.catch(() => {
      this._draftVolume = null;
    }), this._feedback.track(n);
  }
  _onVolumeInput(e) {
    this._isDragging = !0, this._draftVolume = Number(e.target.value);
  }
  _onVolumeChange(e) {
    var i;
    const t = Math.min(
      100,
      Math.max(0, Math.round(Number(e.target.value)))
    );
    this._isDragging = !1, this._draftVolume = t, this._lastEntityRef = ((i = this.hass) == null ? void 0 : i.states[this._config.entity]) ?? null, this._clearDraftTimer !== null && window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = window.setTimeout(() => {
      this._draftVolume = null, this._clearDraftTimer = null;
    }, 1500), this._callMediaService("volume_set", {
      volume_level: Math.round(t) / 100
    });
  }
  _buildSubtitle(e, t, i, n) {
    if (i || n)
      return rn(e);
    const s = typeof t.media_title == "string" ? t.media_title.trim() : "", a = typeof t.media_artist == "string" ? t.media_artist.trim() : "", r = typeof t.app_name == "string" ? t.app_name.trim() : "";
    return s && a ? `${s} · ${a}` : s && r ? `${s} · ${r}` : s || (a && r ? `${a} · ${r}` : a || (r ? `${rn(e)} · ${r}` : rn(e)));
  }
  _volumeIcon(e, t, i) {
    return e ? "mdi:volume-off" : !i || t >= 66 ? "mdi:volume-high" : t >= 33 ? "mdi:volume-medium" : "mdi:volume-low";
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const e = this.hass.states[this._config.entity];
    if (!e) return Ye(this._config.entity);
    const t = e.state, i = e.attributes, n = t === "unavailable" || t === "unknown", s = t === "off" || t === "standby", a = n ? !1 : this._optimistic.value ?? !s, r = !a, o = a && (t === "playing" || t === "buffering"), l = this._config.show_artwork !== !1, h = this._config.show_volume !== !1, m = this._config.show_sources !== !1, u = this._config.show_sound_modes !== !1, p = this._config.show_shuffle_repeat !== !1, g = k[this._config.accent || "blue"] || k.blue, y = he(g.hex, uo), b = Z(y), $ = i.supported_features, v = typeof $ == "number" && !Number.isNaN($) && $ > 0, x = v ? $ : 0, A = v ? (x & go) !== 0 : !0, E = v ? (x & (yo | po)) !== 0 : !0, F = v ? (x & bo) !== 0 : !0, B = v ? (x & _o) !== 0 : !0, R = v ? (x & fo) !== 0 : !0, q = v ? (x & vo) !== 0 : !0, C = v ? (x & wo) !== 0 : i.shuffle !== void 0, H = v ? (x & $o) !== 0 : i.repeat !== void 0, U = v ? (x & xo) !== 0 : !0, Q = p && C && i.shuffle !== void 0, P = p && H && i.repeat !== void 0, z = !!i.shuffle, G = typeof i.repeat == "string" ? i.repeat.toLowerCase() : "off", ie = G === "off" ? "all" : G === "all" ? "one" : "off", oe = [
      ...Q ? ["0.78fr"] : [],
      "1fr",
      "1.35fr",
      "1fr",
      ...P ? ["0.78fr"] : []
    ].join(" "), W = this._config.name || i.friendly_name || this._config.entity, j = this._config.icon || i.icon || "mdi:cast", re = this._buildSubtitle(
      t,
      i,
      n,
      r
    ), be = Xe(
      e,
      this._config.secondary_info,
      re
    ), ue = typeof i.entity_picture == "string" && i.entity_picture.trim() ? i.entity_picture.trim() : "", pe = l && !!ue && a && this._brokenImgSrc !== ue, M = o ? `background:${g.bg};color:${b};box-shadow:0 0 14px ${_(y, 0.36)};` : a ? `background:${g.bg};color:${b};` : "", K = o ? `border-color:${g.border};box-shadow:0 0 14px ${_(y, 0.36)};` : a ? `border-color:${_(y, 0.35)};` : "", ae = a ? `background:${g.bg};border-color:${g.border};color:${b};box-shadow:0 0 12px ${_(y, 0.25)};` : "", te = o ? `background:${g.bg};border-color:${g.border};color:${I(b)};box-shadow:0 0 16px ${_(y, 0.35)};` : "", ce = i.volume_level, le = ce != null && ce !== "" && !Number.isNaN(Number(ce)), Re = le ? Math.min(100, Math.max(0, Math.round(Number(ce) * 100))) : 0, _e = Math.min(100, Math.max(0, this._draftVolume ?? Re)), ve = !!i.is_volume_muted, ze = a && (le || this._draftVolume !== null), Oe = ze ? `width:${Qe(_e)};opacity:${ve ? 0.45 : 1};background:linear-gradient(to right, ${_(y, 0.65)} 0%, ${b} 100%);box-shadow:0 0 12px ${_(y, ve ? 0.25 : 0.55)}, 0 0 24px ${_(y, ve ? 0.12 : 0.28)};` : "width:0%;opacity:0;box-shadow:none;", Ue = a && ve ? `background:${_(ui, 0.18)};border-color:${_(ui, 0.45)};color:${Z(ui)};box-shadow:0 0 12px ${_(ui, 0.25)};` : "", xe = Array.isArray(i.source_list) ? i.source_list.filter((ne) => typeof ne == "string" && ne.length > 0) : [], Fe = typeof i.source == "string" ? i.source : "", J = Array.isArray(i.sound_mode_list) ? i.sound_mode_list.filter((ne) => typeof ne == "string" && ne.length > 0) : [], De = typeof i.sound_mode == "string" ? i.sound_mode : "", Le = `background:${g.bg};border-color:${g.border};color:${I(b)};box-shadow:0 0 10px ${_(y, 0.25)};`, Se = w(this._config.tap_action) || w(this._config.hold_action) || w(this._config.double_tap_action) || n;
    return d`
      <div class="card ${n ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${Se ? "interactive" : ""}"
          role=${Se ? "button" : f}
          tabindex=${Se ? "0" : f}
          @pointerdown=${this._gestures.onPointerDown}
          @pointermove=${this._gestures.onPointerMove}
          @pointercancel=${this._gestures.onPointerCancel}
          @pointerup=${this._gestures.onPointerUp}
          @click=${this._gestures.onClick}
          @contextmenu=${this._gestures.onContextMenu}
          @keydown=${this._gestures.onKeyDown}
        >
          ${pe ? d`
                <img
                  class="artwork"
                  src=${ue}
                  alt=${W}
                  style=${K}
                  @error=${() => {
      this._brokenImgSrc = ue;
    }}
                />
              ` : d`
                <div class="icon-circle" style=${M}>
                  <ha-icon .icon=${j}></ha-icon>
                </div>
              `}
          <div class="title-wrap">
            <div class="title">${W}</div>
            ${be ? d`<div class="sub" style=${o ? `color:${I(b)};` : ""}>
                  ${be}
                </div>` : ""}
          </div>
          <button
            type="button"
            class="power-btn"
            style=${ae}
            ?disabled=${n}
            title=${a ? "Turn off" : "Turn on"}
            aria-label=${a ? "Turn off" : "Turn on"}
            @pointerdown=${(ne) => ne.stopPropagation()}
            @contextmenu=${(ne) => ne.stopPropagation()}
            @click=${this._handlePowerToggle}
            @keydown=${this._handlePowerKeydown}
          >
            <ha-icon icon="mdi:power"></ha-icon>
          </button>
          ${this._config.show_schedule ? this._schedule.renderButton({
      disabled: n,
      title: "Sleep timer / schedule",
      hass: this.hass,
      timerEntity: this._config.timer_entity,
      feedback: this._feedback,
      onOpen: () => this._schedule.openDialog({
        minutes: 30,
        action: o ? "media_pause" : a ? "turn_off" : "turn_on"
      })
    }) : f}
        </div>

        <div class="controls-row" style="grid-template-columns:${oe};">
          ${Q ? d`
                <button
                  type="button"
                  class="ctrl-btn secondary"
                  style=${a && z ? Le : ""}
                  ?disabled=${!a}
                  aria-pressed=${z ? "true" : "false"}
                  title=${z ? "Disable shuffle" : "Enable shuffle"}
                  aria-label=${z ? "Disable shuffle" : "Enable shuffle"}
                  @click=${() => this._callMediaService(
      "shuffle_set",
      { shuffle: !z },
      "selection"
    )}
                >
                  <ha-icon .icon=${"mdi:shuffle"}></ha-icon>
                </button>
              ` : f}
          <button
            type="button"
            class="ctrl-btn"
            ?disabled=${!a || !A}
            title="Previous track"
            aria-label="Previous track"
            @click=${() => this._callMediaService("media_previous_track")}
          >
            <ha-icon icon="mdi:skip-previous"></ha-icon>
          </button>
          <button
            type="button"
            class="ctrl-btn primary"
            style=${te}
            ?disabled=${!a || !E}
            title=${o ? "Pause" : "Play"}
            aria-label=${o ? "Pause" : "Play"}
            @click=${() => this._callMediaService("media_play_pause")}
          >
            <ha-icon icon=${o ? "mdi:pause" : "mdi:play"}></ha-icon>
          </button>
          <button
            type="button"
            class="ctrl-btn"
            ?disabled=${!a || !F}
            title="Next track"
            aria-label="Next track"
            @click=${() => this._callMediaService("media_next_track")}
          >
            <ha-icon icon="mdi:skip-next"></ha-icon>
          </button>
          ${P ? d`
                <button
                  type="button"
                  class="ctrl-btn secondary"
                  style=${a && G !== "off" ? Le : ""}
                  ?disabled=${!a}
                  aria-label=${`Repeat: ${G}`}
                  title=${`Repeat: ${G}`}
                  @click=${() => this._callMediaService(
      "repeat_set",
      { repeat: ie },
      "selection"
    )}
                >
                  <ha-icon
                    .icon=${G === "one" ? "mdi:repeat-once" : G === "all" ? "mdi:repeat" : "mdi:repeat-off"}
                  ></ha-icon>
                </button>
              ` : f}
        </div>

        ${h ? d`
              <div class="volume-row">
                <button
                  type="button"
                  class="mute-btn"
                  style=${Ue}
                  ?disabled=${!a || !R}
                  title=${ve ? "Unmute" : "Mute"}
                  aria-label=${ve ? "Unmute" : "Mute"}
                  @click=${() => this._callMediaService("volume_mute", {
      is_volume_muted: !ve
    })}
                >
                  <ha-icon
                    icon=${this._volumeIcon(ve, _e, ze)}
                  ></ha-icon>
                </button>
                <div class="slider-wrap ${this._isDragging ? "dragging" : ""}">
                  <div
                    class="mm-drag-bubble ${this._isDragging && ze ? "" : "hidden"}"
                    style="${ti(_e)}color:${I(b)};--mm-bubble-border:${_(y, 0.48)};--mm-bubble-glow:0 0 12px ${_(y, 0.22)};"
                  >
                    ${this._isDragging && ze ? `${_e}%` : ""}
                  </div>
                  <div class="slider-track-wrap">
                    <div class="slider-track">
                      <div class="slider-fill" style=${Oe}></div>
                    </div>
                    <input
                      type="range"
                      class=${ze ? "" : "hidden-thumb"}
                      ?disabled=${!a || !le || !B}
                      min="0"
                      max="100"
                      step="1"
                      .value=${String(_e)}
                      aria-label="Volume"
                      aria-valuetext=${`${_e}%`}
                      style="--thumb-color:${b};--thumb-glow:${_(y, 0.55)};"
                      @input=${this._onVolumeInput}
                      @change=${this._onVolumeChange}
                    />
                  </div>
                </div>
                ${ze ? d`<span class="vol-pct" style=${ve ? "" : `color:${I(b)};`}>${_e}%</span>` : d`<span class="vol-pct">--</span>`}
              </div>
            ` : ""}
        ${m && a && q && xe.length > 0 ? d`
              <div class="sources-row mm-pill-section">
                <span class="sources-label mm-pill-label">
                  <ha-icon icon="mdi:import"></ha-icon>
                  Source
                </span>
                <div class="source-pills mm-pill-list">
                  ${xe.map((ne) => {
      const ye = ne === Fe, V = ye ? `background:${g.bg};border-color:${g.border};color:${I(b)};box-shadow:0 0 10px ${_(y, 0.25)};` : "";
      return d`
                      <button
                        type="button"
                        class="source-pill"
                        aria-pressed=${ye ? "true" : "false"}
                        style=${V}
                        @click=${() => this._callMediaService(
        "select_source",
        { source: ne },
        "selection"
      )}
                      >
                        ${ne}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}
        ${u && a && U && J.length > 0 ? d`
              <div class="sources-row mm-pill-section" role="group" aria-label="Sound mode">
                <span class="sources-label mm-pill-label">
                  <ha-icon .icon=${"mdi:equalizer"}></ha-icon>
                  Sound
                </span>
                <div class="source-pills mm-pill-list">
                  ${J.map((ne) => {
      const ye = ne === De;
      return d`
                      <button
                        type="button"
                        class="source-pill"
                        aria-pressed=${ye ? "true" : "false"}
                        style=${ye ? Le : ""}
                        @click=${() => this._callMediaService(
        "select_sound_mode",
        { sound_mode: ne },
        "selection"
      )}
                      >
                        ${ne}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}
      </div>
      ${this._config.show_schedule ? this._schedule.renderDialog({
      hass: this.hass,
      entity: e,
      feedback: this._feedback,
      timerEntity: this._config.timer_entity,
      title: `Schedule ${W}`,
      actions: [
        { value: "turn_off", label: "Turn Off" },
        { value: "media_pause", label: "Pause" },
        { value: "media_play", label: "Play" },
        { value: "turn_on", label: "Turn On" }
      ],
      onSubmit: ({ minutes: ne, action: ye }) => {
        const V = Rt(this.hass, this._config.timer_entity);
        if (V) {
          this._schedule.startHaTimer(this.hass, V, ne, this._feedback);
          return;
        }
        const S = ye === "media_pause" ? "Pause" : ye === "media_play" ? "Play" : ye === "turn_on" ? "Turn on" : "Turn off";
        this._schedule.scheduleDelayed(
          ne,
          S,
          this._feedback,
          () => this.hass.callService(
            "media_player",
            ye,
            {},
            { entity_id: this._config.entity }
          )
        );
      }
    }) : f}
    `;
  }
};
Ri.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftVolume: { state: !0 },
  _brokenImgSrc: { state: !0 }
}, Ri.styles = [
  Ee,
  ai,
  $t,
  kt,
  me`
      .card {
        height: 100%;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: 18px;
        padding: 16px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 14px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .header {
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: default;
        user-select: none;
        outline: none;
      }
      .header.interactive {
        cursor: pointer;
      }
      .header.interactive:active .icon-circle,
      .header.interactive:active .artwork {
        transform: scale(0.95);
      }
      .icon-circle {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: var(--mm-icon-bg);
        color: var(--mm-icon-color);
        --mdc-icon-size: 20px;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .artwork {
        width: 40px;
        height: 40px;
        border-radius: 12px;
        object-fit: cover;
        flex-shrink: 0;
        border: 1px solid var(--mm-border);
        background: var(--mm-bg-inner);
        box-sizing: border-box;
        transition:
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .title-wrap {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .title {
        font-size: 15px;
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.25;
      }
      .sub {
        font-size: 13px;
        color: var(--mm-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.25;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .power-btn {
        --mm-power-btn-size: 36px;
        display: flex;
      }
      .controls-row {
        display: grid;
        grid-template-columns: 1fr 1.35fr 1fr;
        gap: 8px;
        align-items: center;
      }
      .ctrl-btn {
        appearance: none;
        font-family: inherit;
        height: 38px;
        border-radius: var(--mm-radius-btn);
        padding: 0 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-icon-color);
        --mdc-icon-size: 20px;
        cursor: pointer;
        user-select: none;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      .ctrl-btn.primary {
        --mdc-icon-size: 22px;
      }
      .ctrl-btn.secondary {
        --mdc-icon-size: 18px;
      }
      .ctrl-btn:not(:disabled):hover {
        color: var(--mm-text);
      }
      .ctrl-btn:not(:disabled):active {
        transform: scale(0.95);
      }
      .ctrl-btn:disabled {
        opacity: 0.35;
        cursor: default;
      }
      .volume-row {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .vol-pct {
        font-size: 12.5px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        min-width: 34px;
        text-align: right;
        color: var(--mm-muted);
        white-space: nowrap;
        flex-shrink: 0;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .mute-btn {
        appearance: none;
        font-family: inherit;
        width: 32px;
        height: 32px;
        border-radius: 10px;
        padding: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-icon-color);
        --mdc-icon-size: 18px;
        cursor: pointer;
        user-select: none;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      .mute-btn:not(:disabled):hover {
        color: var(--mm-text);
      }
      .mute-btn:not(:disabled):active {
        transform: scale(0.93);
      }
      .mute-btn:disabled {
        opacity: 0.35;
        cursor: default;
      }
      .slider-wrap {
        position: relative;
        flex: 1;
        min-width: 0;
        padding-top: 2px;
      }
      .slider-track-wrap {
        position: relative;
        height: 36px;
        margin: -2px 0;
        display: flex;
        align-items: center;
      }
      .slider-track {
        position: relative;
        width: 100%;
        height: 6px;
        border-radius: 999px;
        background: var(--mm-track);
        transition: background var(--mm-dur) var(--mm-ease);
      }
      .slider-fill {
        position: absolute;
        inset: 0 auto 0 0;
        border-radius: 999px;
        pointer-events: none;
        transition:
          width var(--mm-dur) var(--mm-ease),
          background var(--mm-dur-glow) ease,
          box-shadow var(--mm-dur-glow) ease,
          opacity var(--mm-dur) var(--mm-ease);
      }
      .slider-wrap.dragging .slider-fill {
        transition:
          color var(--mm-dur-fast) ease,
          background var(--mm-dur-fast) ease,
          box-shadow var(--mm-dur-fast) ease,
          opacity var(--mm-dur) var(--mm-ease);
      }
      input[type='range'] {
        -webkit-appearance: none;
        appearance: none;
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        background: transparent;
        outline: none;
        margin: 0;
        cursor: pointer;
      }
      input[type='range']:disabled {
        cursor: default;
      }
      input[type='range']::-webkit-slider-thumb {
        -webkit-appearance: none;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--thumb-color);
        box-shadow:
          0 0 10px var(--thumb-color),
          0 0 20px var(--thumb-glow);
        border: none;
        transition:
          background var(--mm-dur-glow) ease,
          box-shadow var(--mm-dur-glow) ease,
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      input[type='range']:not(:disabled):hover::-webkit-slider-thumb {
        transform: scale(1.12);
      }
      input[type='range']:not(:disabled):active::-webkit-slider-thumb {
        transform: scale(1.2);
      }
      input[type='range'].hidden-thumb::-webkit-slider-thumb {
        opacity: 0;
        transform: scale(0.5);
        box-shadow: none;
      }
      input[type='range']::-moz-range-thumb {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--thumb-color);
        box-shadow:
          0 0 10px var(--thumb-color),
          0 0 20px var(--thumb-glow);
        border: none;
        transition:
          background var(--mm-dur-glow) ease,
          box-shadow var(--mm-dur-glow) ease,
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      input[type='range'].hidden-thumb::-moz-range-thumb {
        opacity: 0;
        transform: scale(0.5);
        box-shadow: none;
      }
      .source-pill {
        appearance: none;
        font-family: inherit;
        padding: 5px 10px;
        border-radius: 999px;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-muted);
        font-size: 11.5px;
        font-weight: 600;
        line-height: 1.2;
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .source-pill:hover {
        color: var(--mm-text);
      }
      .source-pill:active {
        transform: scale(0.95);
      }
    `
];
let An = Ri;
we("matte-media-player-card", An);
const ko = 1, So = 2, To = 4, Co = 8, Ao = 128, Eo = [96, 165, 250], Cs = {
  garage: { open: "mdi:garage-open", closed: "mdi:garage" },
  blind: { open: "mdi:blinds-open", closed: "mdi:blinds" },
  shade: { open: "mdi:roller-shade", closed: "mdi:roller-shade-closed" },
  curtain: { open: "mdi:curtains", closed: "mdi:curtains-closed" },
  shutter: { open: "mdi:window-shutter-open", closed: "mdi:window-shutter" },
  gate: { open: "mdi:gate-open", closed: "mdi:gate" },
  window: { open: "mdi:window-open", closed: "mdi:window-closed" },
  door: { open: "mdi:door-open", closed: "mdi:door-closed" },
  awning: { open: "mdi:awning", closed: "mdi:awning-outline" },
  damper: { open: "mdi:valve-open", closed: "mdi:valve-closed" }
};
function Po(c, e) {
  const t = c && Cs[c] || Cs.shutter;
  return e ? t.open : t.closed;
}
function As(c) {
  if (c == null || c === "") return null;
  const e = Number(c);
  return Number.isNaN(e) ? null : Math.min(100, Math.max(0, Math.round(e)));
}
function pi(c) {
  return Math.min(100, Math.max(0, Math.round(c)));
}
const zi = class zi extends ge {
  constructor() {
    super(), this._isDraggingPos = !1, this._isDraggingTilt = !1, this._lastEntityRefPos = null, this._lastEntityRefTilt = null, this._clearPosTimer = null, this._clearTiltTimer = null, this._ticker = new Je(this), this._feedback = new Pe(this), this._schedule = new St(this), this._gesture = new Ae({
      onTap: () => {
        !this.hass || !this._config || (w(this._config.tap_action) ? N(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isEntityUnavailable() && N(this, this.hass, { action: "more-info" }, this._config.entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || N(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || N(
          this,
          this.hass,
          this._config.double_tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    }), this._draftPos = null, this._draftTilt = null, this._selectedSpeed = null;
  }
  _isEntityUnavailable() {
    var t, i, n, s;
    const e = (s = (n = (t = this.hass) == null ? void 0 : t.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : s.state;
    return e === "unavailable" || e === "unknown";
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), this._ticker.sync((e = this._config) == null ? void 0 : e.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._schedule.clear(), this._clearTimers(), this._ticker.clear();
  }
  _clearTimers() {
    this._clearPosTimer !== null && (window.clearTimeout(this._clearPosTimer), this._clearPosTimer = null), this._clearTiltTimer !== null && (window.clearTimeout(this._clearTiltTimer), this._clearTiltTimer = null);
  }
  willUpdate(e) {
    var t, i;
    if (e.has("hass") && ((t = this._config) != null && t.entity)) {
      const n = (i = this.hass) == null ? void 0 : i.states[this._config.entity];
      !this._isDraggingPos && this._draftPos !== null && n !== this._lastEntityRefPos && (this._draftPos = null), !this._isDraggingTilt && this._draftTilt !== null && n !== this._lastEntityRefTilt && (this._draftTilt = null), this._selectedSpeed !== null && !this._getSupportedSpeeds().includes(this._selectedSpeed) && (this._selectedSpeed = null);
    }
  }
  setConfig(e) {
    var t;
    if (!e.entity) throw new Error("Cover entity is required");
    (((t = this._config) == null ? void 0 : t.entity) !== e.entity || e.show_speed === !1) && (this._selectedSpeed = null), this._config = {
      ...e,
      accent: e.accent || "blue",
      show_position: e.show_position ?? !0,
      show_tilt: e.show_tilt ?? !1,
      show_speed: e.show_speed ?? !0
    }, this._ticker.sync(this._config.secondary_info);
  }
  getCardSize() {
    return 3;
  }
  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 6 };
  }
  static getStubConfig() {
    return {
      type: "custom:matte-cover-card",
      entity: "cover.living_room_blinds",
      name: "Living Room Blinds",
      accent: "blue",
      show_position: !0,
      show_tilt: !1
    };
  }
  updated() {
    var e;
    this._schedule.syncSelects(this.shadowRoot), this._schedule.syncHaTimer(this.hass, (e = this._config) == null ? void 0 : e.timer_entity);
  }
  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          required: !0,
          selector: { entity: { domain: "cover" } }
        },
        D(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Y("Controls", "mdi:tune-variant", [
          D(
            { name: "show_position", selector: { boolean: {} } },
            { name: "show_tilt", selector: { boolean: {} } }
          ),
          D(
            { name: "show_speed", selector: { boolean: {} } },
            { name: "show_schedule", selector: { boolean: {} } }
          ),
          zt()
        ]),
        Y("Appearance", "mdi:palette-outline", [
          D(
            {
              name: "accent",
              selector: {
                select: {
                  options: it,
                  mode: "dropdown"
                }
              }
            },
            {
              name: "secondary_info",
              selector: {
                select: {
                  options: et,
                  mode: "dropdown"
                }
              }
            }
          )
        ]),
        He()
      ],
      computeLabel: Me({
        entity: "Cover Entity",
        show_position: "Show Position Slider",
        show_tilt: "Show Tilt Slider",
        show_speed: "Show Speed Selector",
        show_schedule: "Show Schedule Button",
        timer_entity: "Timer Entity (Optional)"
      }),
      computeHelper: Ne({
        show_tilt: "Shown only when the cover reports a tilt position.",
        show_speed: "Shown only when the cover exposes supported_speeds (HA 2026.9+).",
        timer_entity: "Optional native HA timer.* helper (enable restore: true and use a timer.finished automation for cross-device scheduling). Leave blank for browser fallback."
      })
    };
  }
  _getSupportedSpeeds() {
    var t, i, n, s, a;
    const e = (a = (s = (n = (t = this.hass) == null ? void 0 : t.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : s.attributes) == null ? void 0 : a.supported_speeds;
    return Array.isArray(e) ? e.filter((r) => typeof r == "string").map((r) => r.trim()).filter((r) => r.length > 0) : [];
  }
  _getActiveSpeed(e) {
    var i;
    if (((i = this._config) == null ? void 0 : i.show_speed) === !1) return null;
    const t = e ?? this._getSupportedSpeeds();
    return this._selectedSpeed && t.includes(this._selectedSpeed) ? this._selectedSpeed : null;
  }
  _toggleSpeed(e) {
    this._selectedSpeed = this._selectedSpeed === e ? null : e, L(this, "selection");
  }
  _callCoverAction(e) {
    const t = {};
    if (e === "open_cover" || e === "close_cover") {
      const i = this._getActiveSpeed();
      i !== null && (t.speed = i);
    }
    this._feedback.callService(
      this.hass,
      "cover",
      e,
      t,
      "light",
      { entity_id: this._config.entity }
    );
  }
  _onPositionInput(e) {
    this._isDraggingPos = !0, this._draftPos = pi(Number(e.target.value));
  }
  _onPositionChange(e) {
    var a;
    const t = pi(Number(e.target.value));
    this._isDraggingPos = !1, this._draftPos = t, this._lastEntityRefPos = ((a = this.hass) == null ? void 0 : a.states[this._config.entity]) ?? null, this._clearPosTimer !== null && window.clearTimeout(this._clearPosTimer), this._clearPosTimer = window.setTimeout(() => {
      this._draftPos = null, this._clearPosTimer = null;
    }, 1500), L(this, "light");
    const i = { position: t }, n = this._getActiveSpeed();
    n !== null && (i.speed = n);
    const s = this.hass.callService(
      "cover",
      "set_cover_position",
      i,
      { entity_id: this._config.entity }
    );
    s && typeof s.catch == "function" && s.catch(() => {
      this._draftPos = null;
    }), this._feedback.track(s);
  }
  _onTiltInput(e) {
    this._isDraggingTilt = !0, this._draftTilt = pi(Number(e.target.value));
  }
  _onTiltChange(e) {
    var n;
    const t = pi(Number(e.target.value));
    this._isDraggingTilt = !1, this._draftTilt = t, this._lastEntityRefTilt = ((n = this.hass) == null ? void 0 : n.states[this._config.entity]) ?? null, this._clearTiltTimer !== null && window.clearTimeout(this._clearTiltTimer), this._clearTiltTimer = window.setTimeout(() => {
      this._draftTilt = null, this._clearTiltTimer = null;
    }, 1500), L(this, "light");
    const i = this.hass.callService(
      "cover",
      "set_cover_tilt_position",
      { tilt_position: t },
      { entity_id: this._config.entity }
    );
    i && typeof i.catch == "function" && i.catch(() => {
      this._draftTilt = null;
    }), this._feedback.track(i);
  }
  _renderSlider(e) {
    const {
      label: t,
      ariaLabel: i,
      pct: n,
      isDragging: s,
      available: a,
      interactive: r,
      accentRgb: o,
      accentHex: l,
      onInput: h,
      onChange: m
    } = e, u = a && (n > 0 || s), p = a && r, g = u ? `width:${Qe(n)};opacity:1;background:linear-gradient(to right, ${_(o, 0.6)} 0%, ${l} 100%);box-shadow:0 0 12px ${_(o, 0.55)}, 0 0 24px ${_(o, 0.25)};` : "width:0%;opacity:0;box-shadow:none;";
    return d`
      <div class="slider-block">
        ${t ? d`<div class="slider-label">${t}</div>` : ""}
        <div class="slider-wrap ${s ? "dragging" : ""}">
          <div
            class="mm-drag-bubble ${s && a ? "" : "hidden"}"
            style="${ti(n)}color:${I(l)};--mm-bubble-border:${_(o, 0.48)};--mm-bubble-glow:0 0 12px ${_(o, 0.22)};"
          >
            ${s && a ? `${n}%` : ""}
          </div>
          <div class="slider-track-wrap">
            <div class="slider-track">
              <div class="slider-fill" style=${g}></div>
            </div>
            <input
              type="range"
              class=${p ? "" : "hidden-thumb"}
              ?disabled=${!a || !r}
              min="0"
              max="100"
              step="1"
              .value=${String(n)}
              aria-label=${i}
              aria-valuetext=${`${n}%`}
              style="--thumb-color:${l};--thumb-glow:${_(o, 0.55)};"
              @input=${h}
              @change=${m}
            />
          </div>
        </div>
      </div>
    `;
  }
  _formatStateLabel(e, t, i, n, s) {
    if (t)
      return e.charAt(0).toUpperCase() + e.slice(1);
    const a = i && n !== null ? ` · ${s}%` : "";
    switch (e) {
      case "open":
        return `Open${a}`;
      case "closed":
        return "Closed";
      case "opening":
        return i && n !== null && s > 0 && s < 100 ? `Opening · ${s}%` : "Opening";
      case "closing":
        return i && n !== null && s > 0 && s < 100 ? `Closing · ${s}%` : "Closing";
      default:
        return e ? e.charAt(0).toUpperCase() + e.slice(1) : "Unknown";
    }
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const e = this.hass.states[this._config.entity];
    if (!e) return Ye(this._config.entity);
    const t = e.state, i = t === "unavailable" || t === "unknown", n = t === "opening" || t === "closing", s = t === "open" || n, a = k[this._config.accent || "blue"] || k.blue, r = he(a.hex, Eo), o = Z(r), l = e.attributes.supported_features, h = typeof l == "number", m = !h || (l & ko) !== 0, u = !h || (l & So) !== 0, p = !h || (l & Co) !== 0, g = !h || (l & To) !== 0, y = !h || (l & Ao) !== 0, b = As(e.attributes.current_position), $ = As(e.attributes.current_tilt_position), v = this._config.show_position !== !1, A = v && (b !== null || h && g), E = !i && (b !== null || this._draftPos !== null), F = this._draftPos ?? b ?? (t === "open" ? 100 : 0), R = !!this._config.show_tilt && ($ !== null || this._draftTilt !== null), q = !i && ($ !== null || this._draftTilt !== null), C = this._draftTilt ?? $ ?? 0, H = s ? `background:${_(r, 0.18)};color:${o};box-shadow:0 0 14px ${_(r, 0.34)};` : "", U = this._config.name || e.attributes.friendly_name || this._config.entity, Q = e.attributes.device_class, P = this._config.icon || e.attributes.icon || Po(Q, s), z = this._formatStateLabel(
      t,
      i,
      v,
      b,
      F
    ), G = `background:${_(r, 0.16)};border-color:${_(r, 0.48)};color:${I(o)};box-shadow:0 0 12px ${_(r, 0.24)};`, ie = `background:${_(r, 0.22)};border-color:${_(r, 0.6)};color:${I(o)};box-shadow:0 0 16px ${_(r, 0.36)};`, oe = "background:color-mix(in srgb, var(--mm-text) 8%, var(--mm-bg-inner));border-color:color-mix(in srgb, var(--mm-text) 22%, transparent);color:var(--mm-text);", W = "border-color:color-mix(in srgb, var(--mm-text) 22%, transparent);color:var(--mm-text);", j = [];
    m && j.push({
      id: "open",
      label: "Open",
      icon: "mdi:arrow-up",
      service: "open_cover",
      style: t === "opening" ? ie : t === "open" ? G : "",
      moving: t === "opening"
    }), p && j.push({
      id: "stop",
      label: "Stop",
      icon: "mdi:stop",
      service: "stop_cover",
      style: n ? W : "",
      moving: !1
    }), u && j.push({
      id: "close",
      label: "Close",
      icon: "mdi:arrow-down",
      service: "close_cover",
      style: t === "closing" ? ie : t === "closed" ? oe : "",
      moving: t === "closing"
    });
    const re = this._config.secondary_info, be = Xe(e, re, z), ue = (re === "last-changed" || re === "last-updated") && be !== z, pe = w(this._config.tap_action) || w(this._config.hold_action) || w(this._config.double_tap_action) || i;
    return d`
      <div class="card ${i ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${pe ? "interactive" : ""}"
          role=${pe ? "button" : f}
          tabindex=${pe ? "0" : f}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointercancel=${this._gesture.onPointerCancel}
          @pointerup=${this._gesture.onPointerUp}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div class="icon-circle ${n ? "moving" : ""}" style=${H}>
            <ha-icon .icon=${P}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${U}</div>
            ${be ? d`<div
                  class="sub"
                  style=${!ue && s ? `color:${I(o)};` : ""}
                >
                  ${be}
                </div>` : ""}
          </div>
          ${A && E ? d`<div
                class="right-pct"
                style=${s ? `color:${I(o)};` : ""}
              >
                ${F}%
              </div>` : ""}
          ${this._config.show_schedule ? this._schedule.renderButton({
      disabled: i,
      hass: this.hass,
      timerEntity: this._config.timer_entity,
      feedback: this._feedback,
      onOpen: () => this._schedule.openDialog({
        minutes: 30,
        action: s ? "close" : "open",
        level: F
      })
    }) : f}
        </div>

        ${A ? this._renderSlider({
      label: R ? "Position" : void 0,
      ariaLabel: "Position",
      pct: F,
      isDragging: this._isDraggingPos,
      available: E,
      interactive: g,
      accentRgb: r,
      accentHex: o,
      onInput: this._onPositionInput,
      onChange: this._onPositionChange
    }) : ""}

        ${R ? this._renderSlider({
      label: "Tilt",
      ariaLabel: "Tilt position",
      pct: C,
      isDragging: this._isDraggingTilt,
      available: q,
      interactive: y,
      accentRgb: r,
      accentHex: o,
      onInput: this._onTiltInput,
      onChange: this._onTiltChange
    }) : ""}

        ${(() => {
      const M = this._getSupportedSpeeds();
      if (!(this._config.show_speed !== !1 && M.length > 0)) return f;
      const ae = this._getActiveSpeed(M);
      return d`
            <div class="mm-pill-section" role="group" aria-label="Cover speed">
              <span class="mm-pill-label">
                <ha-icon icon="mdi:speedometer"></ha-icon>
                <span>Speed</span>
              </span>
              <div class="mm-pill-list">
                ${M.map((te) => {
        const ce = ae === te;
        return d`
                    <button
                      type="button"
                      class="speed-pill"
                      ?disabled=${i}
                      aria-pressed=${ce ? "true" : "false"}
                      style=${ce ? G : ""}
                      @click=${() => this._toggleSpeed(te)}
                    >
                      ${te}
                    </button>
                  `;
      })}
              </div>
            </div>
          `;
    })()}

        ${j.length > 0 ? d`
              <div
                class="actions"
                style="grid-template-columns:repeat(${j.length}, minmax(0, 1fr));"
              >
                ${j.map(
      (M) => d`
                    <button
                      type="button"
                      class="action-btn ${M.moving ? "moving" : ""}"
                      style=${i ? "" : M.style}
                      ?disabled=${i}
                      aria-label=${M.label}
                      @click=${() => this._callCoverAction(M.service)}
                    >
                      <ha-icon icon=${M.icon}></ha-icon>
                      <span>${M.label}</span>
                    </button>
                  `
    )}
              </div>
            ` : ""}
      </div>
      ${this._config.show_schedule ? this._schedule.renderDialog({
      hass: this.hass,
      entity: e,
      feedback: this._feedback,
      timerEntity: this._config.timer_entity,
      title: `Schedule ${U}`,
      actions: [
        { value: "close", label: "Close" },
        { value: "open", label: "Open" },
        { value: "stop", label: "Stop" },
        ...g ? [{ value: "set_position", label: "Set Position" }] : []
      ],
      levelLabel: g ? "Position (%)" : void 0,
      levelMin: 0,
      levelMax: 100,
      levelStep: 1,
      showLevelForActions: ["set_position"],
      onSubmit: ({ minutes: M, action: K, level: ae }) => {
        const te = Rt(this.hass, this._config.timer_entity);
        if (te) {
          this._schedule.startHaTimer(this.hass, te, M, this._feedback);
          return;
        }
        const ce = K === "set_position" ? `Position ${Math.round(ae)}%` : K === "open" ? "Open" : K === "stop" ? "Stop" : "Close";
        this._schedule.scheduleDelayed(M, ce, this._feedback, () => {
          const le = this._getActiveSpeed();
          if (K === "set_position") {
            const ve = {
              position: Math.min(100, Math.max(0, Math.round(ae)))
            };
            return le !== null && (ve.speed = le), this.hass.callService(
              "cover",
              "set_cover_position",
              ve,
              { entity_id: this._config.entity }
            );
          }
          const Re = K === "open" ? "open_cover" : K === "stop" ? "stop_cover" : "close_cover", _e = {};
          return le !== null && (Re === "open_cover" || Re === "close_cover") && (_e.speed = le), this.hass.callService("cover", Re, _e, {
            entity_id: this._config.entity
          });
        });
      }
    }) : f}
    `;
  }
};
zi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftPos: { state: !0 },
  _draftTilt: { state: !0 },
  _selectedSpeed: { state: !0 }
}, zi.styles = [
  Ee,
  $t,
  kt,
  me`
      .card {
        height: 100%;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: 18px;
        padding: 16px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 14px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .header {
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: default;
        user-select: none;
        outline: none;
      }
      .header.interactive {
        cursor: pointer;
      }
      .header.interactive:active .icon-circle {
        transform: scale(0.93);
      }
      .icon-circle {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: var(--mm-icon-bg);
        color: var(--mm-icon-color);
        --mdc-icon-size: 20px;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .icon-circle.moving {
        animation: mm-cover-pulse 1.8s var(--mm-ease) infinite;
      }
      .title-wrap {
        flex: 1;
        min-width: 0;
      }
      .title {
        font-size: 15px;
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.25;
      }
      .sub {
        font-size: 13px;
        color: var(--mm-muted);
        line-height: 1.25;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .right-pct {
        font-size: 14px;
        font-weight: 700;
        color: var(--mm-muted);
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
        letter-spacing: var(--mm-display-tracking);
        line-height: 1;
        transition:
          color var(--mm-dur) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      .slider-block {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .slider-label {
        font-size: 11.5px;
        font-weight: 600;
        color: var(--mm-muted);
        line-height: 1.2;
      }
      .slider-wrap {
        position: relative;
        padding-top: 2px;
      }
      .slider-track-wrap {
        position: relative;
        height: 36px;
        margin: -8px 0;
        display: flex;
        align-items: center;
      }
      .slider-track {
        position: relative;
        width: 100%;
        height: 6px;
        border-radius: 999px;
        background: var(--mm-track);
        transition: background var(--mm-dur) var(--mm-ease);
      }
      .slider-fill {
        position: absolute;
        inset: 0 auto 0 0;
        border-radius: 999px;
        pointer-events: none;
        transition:
          width var(--mm-dur) var(--mm-ease),
          background var(--mm-dur-glow) ease,
          box-shadow var(--mm-dur-glow) ease,
          opacity var(--mm-dur) var(--mm-ease);
      }
      .slider-wrap.dragging .slider-fill {
        transition:
          color var(--mm-dur-fast) ease,
          background var(--mm-dur-fast) ease,
          box-shadow var(--mm-dur-fast) ease,
          opacity var(--mm-dur) var(--mm-ease);
      }
      input[type='range'] {
        -webkit-appearance: none;
        appearance: none;
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        background: transparent;
        outline: none;
        margin: 0;
        cursor: pointer;
      }
      input[type='range']:disabled {
        cursor: default;
      }
      input[type='range']::-webkit-slider-thumb {
        -webkit-appearance: none;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--thumb-color);
        box-shadow:
          0 0 10px var(--thumb-color),
          0 0 20px var(--thumb-glow);
        border: none;
        transition:
          background var(--mm-dur-glow) ease,
          box-shadow var(--mm-dur-glow) ease,
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      input[type='range']:not(:disabled):hover::-webkit-slider-thumb {
        transform: scale(1.12);
      }
      input[type='range']:not(:disabled):active::-webkit-slider-thumb {
        transform: scale(1.2);
      }
      input[type='range'].hidden-thumb::-webkit-slider-thumb {
        opacity: 0;
        transform: scale(0.5);
        box-shadow: none;
      }
      input[type='range']::-moz-range-thumb {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--thumb-color);
        box-shadow:
          0 0 10px var(--thumb-color),
          0 0 20px var(--thumb-glow);
        border: none;
        transition:
          background var(--mm-dur-glow) ease,
          box-shadow var(--mm-dur-glow) ease,
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      input[type='range'].hidden-thumb::-moz-range-thumb {
        opacity: 0;
        transform: scale(0.5);
        box-shadow: none;
      }
      .actions {
        display: grid;
        gap: 8px;
      }
      .action-btn {
        appearance: none;
        font-family: inherit;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-width: 0;
        padding: 10px 8px;
        border-radius: var(--mm-radius-btn);
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-icon-color);
        font-size: 12.5px;
        font-weight: 600;
        line-height: 1;
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
        --mdc-icon-size: 16px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      .action-btn:not(:disabled):hover {
        color: var(--mm-text);
      }
      .action-btn:not(:disabled):active {
        transform: scale(0.96);
      }
      .action-btn:disabled {
        opacity: 0.45;
        cursor: default;
      }
      .action-btn.moving {
        animation: mm-cover-pulse 1.8s var(--mm-ease) infinite;
      }
      .speed-pill {
        appearance: none;
        font-family: inherit;
        padding: 5px 10px;
        border-radius: 999px;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-muted);
        font-size: 11.5px;
        font-weight: 600;
        line-height: 1.2;
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .speed-pill:not(:disabled):hover {
        color: var(--mm-text);
      }
      .speed-pill:not(:disabled):active {
        transform: scale(0.95);
      }
      .speed-pill:disabled {
        opacity: 0.45;
        cursor: default;
      }
      @keyframes mm-cover-pulse {
        0%,
        100% {
          opacity: 1;
        }
        50% {
          opacity: 0.72;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .icon-circle.moving,
        .action-btn.moving {
          animation: none;
        }
      }
    `
];
let En = zi;
we("matte-cover-card", En);
const Mo = [56, 189, 248], _i = {
  SET_SPEED: 1,
  OSCILLATE: 2,
  DIRECTION: 4,
  PRESET_MODE: 8
}, Oi = class Oi extends ge {
  constructor() {
    super(), this._isDragging = !1, this._lastEntityRef = null, this._clearDraftTimer = null, this._ticker = new Je(this), this._feedback = new Pe(this), this._schedule = new St(this), this._optimistic = new Ht(this), this._gesture = new Ae({
      onTap: () => {
        const e = this._effectiveTapAction();
        !this.hass || !this._config || !w(e) || N(
          this,
          this.hass,
          e,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onHold: () => {
        !this.hass || !this._config || !w(this._config.hold_action) || N(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || !w(this._config.double_tap_action) || N(
          this,
          this.hass,
          this._config.double_tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => w(this._effectiveTapAction()),
      hasHold: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    }), this._draftPct = null;
  }
  _isEntityUnavailable() {
    var e, t, i;
    return ct((i = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : i[((t = this._config) == null ? void 0 : t.entity) ?? ""]);
  }
  _effectiveTapAction() {
    if (this._config) {
      if (this._config.tap_action !== void 0) return this._config.tap_action;
      if (this._isEntityUnavailable()) return { action: "more-info" };
    }
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), this._ticker.sync((e = this._config) == null ? void 0 : e.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._schedule.clear(), this._optimistic.clear(), this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null), this._ticker.clear();
  }
  willUpdate(e) {
    var t, i;
    if (e.has("hass") && ((t = this._config) != null && t.entity)) {
      const n = (i = this.hass) == null ? void 0 : i.states[this._config.entity];
      this._optimistic.reconcile(n), !this._isDragging && this._draftPct !== null && n !== this._lastEntityRef && (this._draftPct = null);
    }
  }
  setConfig(e) {
    if (!e.entity) throw new Error("Fan entity is required");
    this._config = {
      ...e,
      accent: e.accent || "cyan",
      show_percentage: e.show_percentage ?? !0,
      show_oscillate: e.show_oscillate ?? !0,
      show_direction: e.show_direction ?? !0
    }, this._ticker.sync(this._config.secondary_info);
  }
  getCardSize() {
    var t, i, n;
    return ((t = this._config) == null ? void 0 : t.show_percentage) === !1 && ((i = this._config) == null ? void 0 : i.show_oscillate) === !1 && ((n = this._config) == null ? void 0 : n.show_direction) === !1 ? 1 : 3;
  }
  getGridOptions() {
    var t, i, n;
    return ((t = this._config) == null ? void 0 : t.show_percentage) === !1 && ((i = this._config) == null ? void 0 : i.show_oscillate) === !1 && ((n = this._config) == null ? void 0 : n.show_direction) === !1 ? { columns: 6, rows: 1, min_columns: 6, min_rows: 1 } : { columns: 12, rows: "auto", min_columns: 6 };
  }
  static getStubConfig() {
    return {
      type: "custom:matte-fan-card",
      entity: "fan.bedroom_fan",
      name: "Bedroom Fan",
      icon: "mdi:fan",
      accent: "cyan",
      show_percentage: !0,
      show_oscillate: !0,
      show_direction: !0
    };
  }
  updated() {
    var e;
    this._schedule.syncSelects(this.shadowRoot), this._schedule.syncHaTimer(this.hass, (e = this._config) == null ? void 0 : e.timer_entity);
  }
  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          required: !0,
          selector: { entity: { domain: "fan" } }
        },
        D(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Y("Controls", "mdi:tune-variant", [
          D(
            { name: "show_power", selector: { boolean: {} } },
            { name: "show_schedule", selector: { boolean: {} } }
          ),
          zt(),
          D(
            { name: "show_percentage", selector: { boolean: {} } },
            { name: "show_oscillate", selector: { boolean: {} } }
          ),
          { name: "show_direction", selector: { boolean: {} } }
        ]),
        Y("Appearance", "mdi:palette-outline", [
          D(
            {
              name: "accent",
              selector: {
                select: {
                  options: it,
                  mode: "dropdown"
                }
              }
            },
            {
              name: "secondary_info",
              selector: {
                select: {
                  options: et,
                  mode: "dropdown"
                }
              }
            }
          )
        ]),
        He()
      ],
      computeLabel: Me({
        entity: "Fan Entity",
        show_power: "Show Header Power Toggle",
        show_schedule: "Show Schedule Button",
        timer_entity: "Timer Entity (Optional)",
        show_percentage: "Show Speed Slider",
        show_oscillate: "Show Oscillate Toggle",
        show_direction: "Show Direction Toggle"
      }),
      computeHelper: Ne({
        show_percentage: "Automatically hidden if the fan only supports on/off.",
        timer_entity: "Optional native HA timer.* helper (enable restore: true and use a timer.finished automation for cross-device scheduling). Leave blank for browser fallback."
      })
    };
  }
  _togglePower(e) {
    var i;
    const t = (i = this.hass) == null ? void 0 : i.states[this._config.entity];
    this._optimistic.callService(
      !e,
      t,
      this._feedback,
      this.hass,
      "fan",
      "toggle",
      {},
      "light",
      { entity_id: this._config.entity }
    );
  }
  _onPercentageInput(e) {
    this._isDragging = !0, this._draftPct = Number(e.target.value);
  }
  _onPercentageChange(e) {
    var n;
    const t = Math.min(100, Math.max(0, Math.round(Number(e.target.value))));
    this._isDragging = !1, this._draftPct = t, this._lastEntityRef = ((n = this.hass) == null ? void 0 : n.states[this._config.entity]) ?? null, this._clearDraftTimer !== null && window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = window.setTimeout(() => {
      this._draftPct = null, this._clearDraftTimer = null;
    }, 1500), L(this, "light");
    const i = this.hass.callService(
      "fan",
      "set_percentage",
      { percentage: t },
      { entity_id: this._config.entity }
    );
    i && typeof i.catch == "function" && i.catch(() => {
      this._draftPct = null;
    }), this._feedback.track(i);
  }
  _toggleOscillate(e) {
    this._feedback.callService(
      this.hass,
      "fan",
      "oscillate",
      { oscillating: !e },
      "selection",
      { entity_id: this._config.entity }
    );
  }
  _toggleDirection(e) {
    const t = e === "reverse" ? "forward" : "reverse";
    this._feedback.callService(
      this.hass,
      "fan",
      "set_direction",
      { direction: t },
      "selection",
      { entity_id: this._config.entity }
    );
  }
  _setPresetMode(e) {
    this._feedback.callService(
      this.hass,
      "fan",
      "set_preset_mode",
      { preset_mode: e },
      "selection",
      { entity_id: this._config.entity }
    );
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const e = this.hass.states[this._config.entity];
    if (!e) return Ye(this._config.entity);
    const t = e.state === "on", i = e.state === "unavailable" || e.state === "unknown", n = i ? !1 : this._optimistic.value ?? t, s = this._config.show_power !== !1, a = e.attributes.supported_features, r = a != null && a !== "" && !Number.isNaN(Number(a)), o = r ? Number(a) : 0, l = (K) => r ? (o & K) !== 0 : !0, h = this._config.show_percentage !== !1 && l(_i.SET_SPEED), m = this._config.show_oscillate !== !1 && l(_i.OSCILLATE), u = this._config.show_direction !== !1 && l(_i.DIRECTION), p = l(_i.PRESET_MODE), g = k[this._config.accent || "cyan"] || k.cyan, y = he(g.hex, Mo), b = Z(y), $ = e.attributes.percentage, v = $ != null && $ !== "" && !Number.isNaN(Number($)), x = v ? Math.min(100, Math.max(0, Math.round(Number($)))) : n ? 100 : 0, A = Math.min(100, Math.max(0, this._draftPct ?? x)), E = !i && (n || this._draftPct !== null), F = n ? `background:${_(y, 0.18)};color:${b};box-shadow:0 0 14px ${_(y, 0.34)};` : "", B = E ? `width:${Qe(A)};opacity:1;background:linear-gradient(to right, ${_(y, 0.65)} 0%, ${b} 100%);box-shadow:0 0 12px ${_(y, 0.55)}, 0 0 24px ${_(y, 0.28)};` : "width:0%;opacity:0;box-shadow:none;", R = `background:${_(y, 0.16)};border-color:${_(y, 0.5)};color:${I(b)};box-shadow:0 0 12px ${_(y, 0.24)};`, q = this._config.name || e.attributes.friendly_name || this._config.entity, C = this._config.icon || e.attributes.icon || "mdi:fan", H = i ? e.state : n ? h && (v || this._draftPct !== null) ? `On · ${A}%` : e.attributes.preset_mode ? `On · ${e.attributes.preset_mode}` : "On" : "Off", U = e.attributes.oscillating, Q = n && m && U !== void 0 && U !== null, P = !!U, z = e.attributes.direction, G = n && u && z !== void 0 && z !== null && z !== "", ie = String(z || "forward").toLowerCase(), oe = n && p && Array.isArray(e.attributes.preset_modes) ? e.attributes.preset_modes : [], W = e.attributes.preset_mode, j = Q || G || oe.length > 0, re = !h && !j, be = this._config.secondary_info, ue = Xe(e, be, H), pe = (be === "last-changed" || be === "last-updated") && ue !== H, M = w(this._effectiveTapAction()) || w(this._config.hold_action) || w(this._config.double_tap_action);
    return d`
      <div
        class="card ${re ? "compact" : ""} ${i ? "unavailable" : ""} ${this._feedback.stateClass}"
      >
        ${this._feedback.renderConfirm()}
        <div
          class="header ${M ? "interactive" : ""}"
          role=${M ? "button" : f}
          tabindex=${M ? "0" : f}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointercancel=${this._gesture.onPointerCancel}
          @pointerup=${this._gesture.onPointerUp}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div class="icon-circle ${n ? "spinning" : ""}" style=${F}>
            <ha-icon .icon=${C}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${q}</div>
            ${ue ? d`<div
                  class="sub"
                  style=${pe ? "text-transform:none;" : n ? `color:${I(b)};` : ""}
                >
                  ${ue}
                </div>` : ""}
          </div>
          ${h && E && (v || this._draftPct !== null) || s || this._config.show_schedule ? d`
                <div class="header-right">
                  ${h && E && (v || this._draftPct !== null) ? d`<div class="right-pct" style="color:${I(b)};">
                        ${A}%
                      </div>` : f}
                  ${s ? d`
                        <button
                          type="button"
                          class="power-btn"
                          ?disabled=${i}
                          aria-label=${n ? "Turn off" : "Turn on"}
                          aria-pressed=${n ? "true" : "false"}
                          style=${n ? `background:${_(y, 0.18)};border-color:${_(y, 0.45)};color:${I(b)};box-shadow:0 0 10px ${_(y, 0.25)};` : ""}
                          @pointerdown=${(K) => K.stopPropagation()}
                          @pointerup=${(K) => K.stopPropagation()}
                          @contextmenu=${(K) => K.stopPropagation()}
                          @keydown=${(K) => K.stopPropagation()}
                          @click=${(K) => {
      K.stopPropagation(), i || this._togglePower(n);
    }}
                        >
                          <ha-icon .icon=${"mdi:power"}></ha-icon>
                        </button>
                      ` : f}
                  ${this._config.show_schedule ? this._schedule.renderButton({
      disabled: i,
      hass: this.hass,
      timerEntity: this._config.timer_entity,
      feedback: this._feedback,
      onOpen: () => this._schedule.openDialog({
        minutes: 30,
        action: n ? "turn_off" : "turn_on",
        level: A > 0 ? A : 100
      })
    }) : f}
                </div>
              ` : f}
        </div>

        ${h ? d`
              <div class="slider-wrap ${this._isDragging ? "dragging" : ""}">
                <div
                  class="mm-drag-bubble ${this._isDragging && E ? "" : "hidden"}"
                  style="${ti(A)}color:${I(b)};--mm-bubble-border:${_(y, 0.48)};--mm-bubble-glow:0 0 12px ${_(y, 0.22)};"
                >
                  ${this._isDragging && E ? `${A}%` : ""}
                </div>
                <div class="slider-track-wrap">
                  <div class="slider-track">
                    <div class="slider-fill" style=${B}></div>
                  </div>
                  <input
                    type="range"
                    class=${E ? "" : "hidden-thumb"}
                    ?disabled=${i}
                    min="0"
                    max="100"
                    step="1"
                    .value=${String(A)}
                    aria-label="Fan Speed"
                    aria-valuetext=${`${A}%`}
                    style="--thumb-color:${b};--thumb-glow:${_(y, 0.55)};"
                    @input=${this._onPercentageInput}
                    @change=${this._onPercentageChange}
                  />
                </div>
              </div>
            ` : ""}
        ${j ? d`
              <div class="pills-row mm-pill-list">
                ${Q ? d`
                      <button
                        type="button"
                        class="pill"
                        style=${P ? R : ""}
                        aria-pressed=${P ? "true" : "false"}
                        @click=${() => this._toggleOscillate(P)}
                      >
                        <ha-icon icon="mdi:oscillate"></ha-icon>
                        <span>Oscillate</span>
                      </button>
                    ` : ""}
                ${G ? d`
                      <button
                        type="button"
                        class="pill"
                        style=${ie === "reverse" ? R : ""}
                        aria-pressed=${ie === "reverse" ? "true" : "false"}
                        @click=${() => this._toggleDirection(ie)}
                      >
                        <ha-icon
                          .icon=${ie === "reverse" ? "mdi:rotate-left" : "mdi:rotate-right"}
                        ></ha-icon>
                        <span>${ie === "reverse" ? "Reverse" : "Forward"}</span>
                      </button>
                    ` : ""}
                ${oe.map((K) => {
      const ae = W === K;
      return d`
                    <button
                      type="button"
                      class="pill"
                      style=${ae ? R : ""}
                      aria-pressed=${ae ? "true" : "false"}
                      @click=${() => this._setPresetMode(K)}
                    >
                      <span>${K}</span>
                    </button>
                  `;
    })}
              </div>
            ` : ""}
      </div>
      ${this._config.show_schedule ? this._schedule.renderDialog({
      hass: this.hass,
      entity: e,
      feedback: this._feedback,
      timerEntity: this._config.timer_entity,
      title: `Schedule ${q}`,
      actions: [
        { value: "turn_off", label: "Turn Off" },
        { value: "turn_on", label: "Turn On" }
      ],
      levelLabel: h ? "Speed (%)" : void 0,
      levelMin: 1,
      levelMax: 100,
      levelStep: 1,
      showLevelForActions: ["turn_on"],
      onSubmit: ({ minutes: K, action: ae, level: te }) => {
        const ce = Rt(this.hass, this._config.timer_entity);
        if (ce) {
          this._schedule.startHaTimer(this.hass, ce, K, this._feedback);
          return;
        }
        const le = ae === "turn_on" ? h ? `On ${Math.round(te)}%` : "Turn on" : "Turn off";
        this._schedule.scheduleDelayed(K, le, this._feedback, () => {
          if (ae === "turn_off")
            return this.hass.callService(
              "fan",
              "turn_off",
              {},
              { entity_id: this._config.entity }
            );
          const Re = {};
          return h && te > 0 && (Re.percentage = Math.min(100, Math.max(1, Math.round(te)))), this.hass.callService("fan", "turn_on", Re, {
            entity_id: this._config.entity
          });
        });
      }
    }) : f}
    `;
  }
};
Oi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftPct: { state: !0 }
}, Oi.styles = [
  Ee,
  ai,
  $t,
  kt,
  me`
      .card {
        height: 100%;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: 18px;
        padding: 16px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 14px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .card.compact {
        min-height: 56px;
        padding: 7px 16px;
        justify-content: center;
        gap: 0;
      }
      .header {
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: default;
        user-select: none;
        outline: none;
      }
      .header.interactive {
        cursor: pointer;
      }
      .header.interactive:active .icon-circle {
        transform: scale(0.93);
      }
      .icon-circle {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: var(--mm-icon-bg);
        color: var(--mm-icon-color);
        --mdc-icon-size: 20px;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .icon-circle.spinning ha-icon {
        animation: mm-fan-spin 2.2s linear infinite;
      }
      @keyframes mm-fan-spin {
        from {
          transform: rotate(0deg);
        }
        to {
          transform: rotate(360deg);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .icon-circle.spinning ha-icon {
          animation: none;
        }
      }
      .title-wrap {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .title {
        font-size: 15px;
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.25;
      }
      .sub {
        font-size: 13px;
        color: var(--mm-muted);
        text-transform: capitalize;
        line-height: 1.25;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .card.compact .title {
        font-size: 14px;
        line-height: 1.2;
      }
      .card.compact .sub {
        font-size: 12px;
        line-height: 1.2;
      }
      .header-right {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-shrink: 0;
      }
      .right-pct {
        font-size: 14px;
        font-weight: 700;
        color: var(--mm-muted);
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
        letter-spacing: var(--mm-display-tracking);
        line-height: 1;
        transition:
          color var(--mm-dur) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      .slider-wrap {
        position: relative;
        padding-top: 2px;
      }
      .slider-track-wrap {
        position: relative;
        height: 36px;
        margin: -8px 0;
        display: flex;
        align-items: center;
      }
      .slider-track {
        position: relative;
        width: 100%;
        height: 6px;
        border-radius: 999px;
        background: var(--mm-track);
        transition: background var(--mm-dur) var(--mm-ease);
      }
      .slider-fill {
        position: absolute;
        inset: 0 auto 0 0;
        border-radius: 999px;
        pointer-events: none;
        transition:
          width var(--mm-dur) var(--mm-ease),
          background var(--mm-dur-glow) ease,
          box-shadow var(--mm-dur-glow) ease,
          opacity var(--mm-dur) var(--mm-ease);
      }
      .slider-wrap.dragging .slider-fill {
        transition:
          color var(--mm-dur-fast) ease,
          background var(--mm-dur-fast) ease,
          box-shadow var(--mm-dur-fast) ease,
          opacity var(--mm-dur) var(--mm-ease);
      }
      input[type='range'] {
        -webkit-appearance: none;
        appearance: none;
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        background: transparent;
        outline: none;
        margin: 0;
        cursor: pointer;
      }
      input[type='range']:disabled {
        cursor: default;
      }
      input[type='range']::-webkit-slider-thumb {
        -webkit-appearance: none;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--thumb-color);
        box-shadow:
          0 0 10px var(--thumb-color),
          0 0 20px var(--thumb-glow);
        border: none;
        transition:
          background var(--mm-dur-glow) ease,
          box-shadow var(--mm-dur-glow) ease,
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      input[type='range']:not(:disabled):hover::-webkit-slider-thumb {
        transform: scale(1.12);
      }
      input[type='range']:not(:disabled):active::-webkit-slider-thumb {
        transform: scale(1.2);
      }
      input[type='range'].hidden-thumb::-webkit-slider-thumb {
        opacity: 0;
        transform: scale(0.5);
        box-shadow: none;
      }
      input[type='range']::-moz-range-thumb {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--thumb-color);
        box-shadow:
          0 0 10px var(--thumb-color),
          0 0 20px var(--thumb-glow);
        border: none;
        transition:
          background var(--mm-dur-glow) ease,
          box-shadow var(--mm-dur-glow) ease,
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur) var(--mm-ease);
      }
      input[type='range'].hidden-thumb::-moz-range-thumb {
        opacity: 0;
        transform: scale(0.5);
        box-shadow: none;
      }
      .pills-row {
        padding-top: 2px;
      }
      .pill {
        appearance: none;
        font-family: inherit;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 6px 11px;
        border-radius: 999px;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-muted);
        font-size: 12px;
        font-weight: 600;
        line-height: 1.2;
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
        --mdc-icon-size: 14px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .pill:hover {
        color: var(--mm-text);
      }
      .pill:active {
        transform: scale(0.95);
      }
    `
];
let Pn = Oi;
we("matte-fan-card", Pn);
const No = 1, Do = 2, Ho = 4, Ro = {
  daily: "Daily",
  twice_daily: "Day/Night",
  hourly: "Hourly"
}, Es = 900 * 1e3, zo = 60 * 1e3, Oo = {
  sunny: { icon: "mdi:weather-sunny", label: "Sunny", rgb: [245, 158, 11] },
  "clear-night": { icon: "mdi:weather-night", label: "Clear Night", rgb: [129, 140, 248] },
  partlycloudy: { icon: "mdi:weather-partly-cloudy", label: "Partly Cloudy", rgb: [245, 158, 11] },
  cloudy: { icon: "mdi:weather-cloudy", label: "Cloudy", rgb: [96, 165, 250] },
  fog: { icon: "mdi:weather-fog", label: "Fog", rgb: [148, 163, 184] },
  rainy: { icon: "mdi:weather-rainy", label: "Rainy", rgb: [56, 189, 248] },
  pouring: { icon: "mdi:weather-pouring", label: "Pouring", rgb: [96, 165, 250] },
  snowy: { icon: "mdi:weather-snowy", label: "Snowy", rgb: [56, 189, 248] },
  "snowy-rainy": { icon: "mdi:weather-snowy-rainy", label: "Snowy & Rainy", rgb: [56, 189, 248] },
  hail: { icon: "mdi:weather-hail", label: "Hail", rgb: [56, 189, 248] },
  lightning: { icon: "mdi:weather-lightning", label: "Lightning", rgb: [245, 158, 11] },
  "lightning-rainy": { icon: "mdi:weather-lightning-rainy", label: "Thunderstorm", rgb: [96, 165, 250] },
  windy: { icon: "mdi:weather-windy", label: "Windy", rgb: [56, 189, 248] },
  "windy-variant": { icon: "mdi:weather-windy-variant", label: "Windy", rgb: [56, 189, 248] },
  exceptional: { icon: "mdi:alert-circle-outline", label: "Exceptional", rgb: [248, 113, 113] }
};
function Ps(c, e) {
  if (!c || c === "unavailable" || c === "unknown")
    return {
      icon: "mdi:cloud-off-outline",
      label: c === "unknown" ? "Unknown" : "Unavailable",
      rgb: e
    };
  const t = Oo[c];
  return t || { icon: "mdi:weather-cloudy", label: c.replace(/[-_]/g, " ").replace(/\b\w/g, (n) => n.toUpperCase()), rgb: e };
}
function Ms(c) {
  const e = Number(c);
  return c == null || Number.isNaN(e) ? "--" : Number.isInteger(e) ? `${e}` : e.toFixed(1);
}
function Fo(c, e, t) {
  const i = new Date(c);
  if (Number.isNaN(i.getTime())) return "";
  if (e === "hourly")
    return i.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  const n = /* @__PURE__ */ new Date(), s = i.getFullYear() === n.getFullYear() && i.getMonth() === n.getMonth() && i.getDate() === n.getDate();
  if (e === "twice_daily") {
    const a = t === !1 || t === void 0 && (i.getHours() >= 18 || i.getHours() < 6);
    if (s) return a ? "Tonight" : "Today";
    const r = i.toLocaleDateString([], { weekday: "short" });
    return a ? `${r} Nt` : r;
  }
  return s ? "Today" : i.toLocaleDateString([], { weekday: "short" });
}
function Lo(c, e, t) {
  const i = Number(c.precipitation_probability), n = c.precipitation_probability !== void 0 && c.precipitation_probability !== null && !Number.isNaN(i) && i > 0, s = Number(c.precipitation), a = c.precipitation !== void 0 && c.precipitation !== null && !Number.isNaN(s) && s > 0, r = n ? `${Math.round(i)}%` : "", o = a ? `${s < 10 && !Number.isInteger(s) ? s.toFixed(1) : Math.round(s)} ${t}`.trim() : "";
  return e === "amount" ? o || r : r || o;
}
const Fi = class Fi extends ge {
  constructor() {
    super(), this._lastFetch = 0, this._fetchedKey = "", this._fetching = !1, this._ticker = null, this._feedback = new Pe(this), this._gesture = new Ae({
      onTap: () => {
        !this.hass || !this._config || (w(this._config.tap_action) ? N(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isEntityUnavailable() && N(this, this.hass, { action: "more-info" }, this._config.entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || N(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || N(
          this,
          this.hass,
          this._config.double_tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    }), this._forecasts = [], this._activeForecastType = null, this._tick = 0, this._forecastError = !1;
  }
  _isEntityUnavailable() {
    var t, i, n, s;
    const e = (s = (n = (t = this.hass) == null ? void 0 : t.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : s.state;
    return e === "unavailable" || e === "unknown";
  }
  connectedCallback() {
    super.connectedCallback(), this._syncTicker();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._ticker !== null && (window.clearInterval(this._ticker), this._ticker = null);
  }
  _syncTicker() {
    var i;
    const e = (i = this._config) == null ? void 0 : i.secondary_info, t = this.isConnected && (e === "last-changed" || e === "last-updated");
    t && this._ticker === null ? this._ticker = window.setInterval(() => {
      this._tick = Date.now();
    }, 3e4) : !t && this._ticker !== null && (window.clearInterval(this._ticker), this._ticker = null);
  }
  setConfig(e) {
    if (!e.entity) throw new Error("Weather entity is required");
    const t = e.forecast_type === "hourly" ? "hourly" : e.forecast_type === "twice_daily" ? "twice_daily" : "daily", i = Number(e.forecast_count ?? 5), n = Number.isNaN(i) ? 5 : Math.min(7, Math.max(3, Math.round(i))), s = this._config ? `${this._config.entity}:${this._config.forecast_type}` : "", a = `${e.entity}:${t}`;
    this._config = {
      ...e,
      show_details: e.show_details ?? !0,
      show_forecast: e.show_forecast ?? !0,
      forecast_type: t,
      forecast_count: n,
      show_forecast_toggle: e.show_forecast_toggle ?? !1,
      show_precipitation: e.show_precipitation ?? !0,
      precipitation_type: e.precipitation_type === "amount" ? "amount" : "probability",
      accent: e.accent || "cyan"
    }, s !== a && (this._activeForecastType = null, this._lastFetch = 0, this._fetchedKey = "", this._forecasts = []), this._syncTicker();
  }
  _effectiveForecastType() {
    var e;
    return this._activeForecastType ?? ((e = this._config) == null ? void 0 : e.forecast_type) ?? "daily";
  }
  _selectForecastType(e) {
    e !== this._effectiveForecastType() && (L(this, "selection"), this._activeForecastType = e, this._lastFetch = 0, this._fetchedKey = "", this._forecasts = []);
  }
  getCardSize() {
    return 4;
  }
  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 6 };
  }
  static getStubConfig() {
    return {
      type: "custom:matte-weather-card",
      entity: "weather.forecast_home",
      show_details: !0,
      show_forecast: !0,
      forecast_type: "daily",
      forecast_count: 5,
      accent: "cyan"
    };
  }
  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          required: !0,
          selector: { entity: { domain: "weather" } }
        },
        { name: "name", selector: { text: {} } },
        Y("Forecast & Details", "mdi:weather-partly-cloudy", [
          D(
            { name: "show_details", selector: { boolean: {} } },
            { name: "show_forecast", selector: { boolean: {} } }
          ),
          D(
            {
              name: "forecast_type",
              selector: {
                select: {
                  options: [
                    { value: "daily", label: "Daily" },
                    { value: "twice_daily", label: "Twice Daily (Day / Night)" },
                    { value: "hourly", label: "Hourly" }
                  ],
                  mode: "dropdown"
                }
              }
            },
            {
              name: "forecast_count",
              selector: { number: { min: 3, max: 7, step: 1, mode: "box" } }
            }
          ),
          D(
            { name: "show_forecast_toggle", selector: { boolean: {} } },
            { name: "show_precipitation", selector: { boolean: {} } }
          ),
          {
            name: "precipitation_type",
            selector: {
              select: {
                options: [
                  { value: "probability", label: "Probability (%)" },
                  { value: "amount", label: "Amount (mm / in)" }
                ],
                mode: "dropdown"
              }
            }
          }
        ]),
        Y("Appearance", "mdi:palette-outline", [
          D(
            {
              name: "accent",
              selector: {
                select: {
                  options: it,
                  mode: "dropdown"
                }
              }
            },
            {
              name: "secondary_info",
              selector: {
                select: {
                  options: [
                    { value: "state", label: "Condition" },
                    { value: "last-changed", label: "Last Changed" },
                    { value: "last-updated", label: "Last Updated" },
                    { value: "none", label: "None" }
                  ],
                  mode: "dropdown"
                }
              }
            }
          )
        ]),
        He()
      ],
      computeLabel: Me({
        entity: "Weather Entity",
        show_details: "Show Details Strip",
        show_forecast: "Show Forecast",
        forecast_type: "Forecast Type",
        forecast_count: "Forecast Count",
        show_forecast_toggle: "Show Forecast Type Switcher",
        show_precipitation: "Show Precipitation",
        precipitation_type: "Precipitation Display"
      }),
      computeHelper: Ne({
        forecast_count: "Number of forecast columns (3–7).",
        show_forecast_toggle: "Inline segmented toggle to switch Daily / Day-Night / Hourly.",
        show_precipitation: "Shows a compact rain drop readout when precipitation > 0."
      })
    };
  }
  updated(e) {
    if (!this.hass || !this._config || !this._config.show_forecast) return;
    const t = this.hass.states[this._config.entity];
    if (!t || t.state === "unavailable") return;
    const i = this._effectiveForecastType(), n = `${this._config.entity}:${i}`, s = Date.now() - this._lastFetch > Es;
    !this._fetching && (this._fetchedKey !== n || s) && this._fetchForecasts(this._config.entity, i, n);
  }
  async _fetchForecasts(e, t, i) {
    var n, s, a;
    this._fetching = !0, this._forecastError = !1, this._lastFetch = Date.now();
    try {
      const r = await this.hass.callWS({
        type: "call_service",
        domain: "weather",
        service: "get_forecasts",
        service_data: { type: t },
        target: { entity_id: e },
        return_response: !0
      }), o = ((s = (n = r == null ? void 0 : r.response) == null ? void 0 : n[e]) == null ? void 0 : s.forecast) ?? ((a = r == null ? void 0 : r[e]) == null ? void 0 : a.forecast);
      if (!this.isConnected || this._config && `${this._config.entity}:${this._effectiveForecastType()}` !== i) return;
      this._fetchedKey = i, Array.isArray(o) && (this._forecasts = o);
    } catch {
      this._fetchedKey = i, this._forecastError = !0, this._lastFetch = Date.now() - (Es - zo);
    } finally {
      this._fetching = !1, this.requestUpdate();
    }
  }
  _renderDetailsStrip(e) {
    const t = [];
    if (e.humidity !== void 0 && e.humidity !== null && !Number.isNaN(Number(e.humidity)) && t.push({
      icon: "mdi:water-percent",
      label: "Humidity",
      value: `${Math.round(Number(e.humidity))}%`
    }), e.wind_speed !== void 0 && e.wind_speed !== null && !Number.isNaN(Number(e.wind_speed))) {
      const i = Number(e.wind_speed), n = Number.isInteger(i) ? `${i}` : i.toFixed(1), s = e.wind_speed_unit || "";
      t.push({
        icon: "mdi:weather-windy",
        label: "Wind",
        value: s ? `${n} ${s}` : n
      });
    }
    if (e.pressure !== void 0 && e.pressure !== null && !Number.isNaN(Number(e.pressure))) {
      const i = Number(e.pressure), n = i < 100 ? i.toFixed(1) : `${Math.round(i)}`, s = e.pressure_unit || "hPa";
      t.push({
        icon: "mdi:gauge",
        label: "Pressure",
        value: `${n} ${s}`
      });
    } else if (e.apparent_temperature !== void 0 && e.apparent_temperature !== null && !Number.isNaN(Number(e.apparent_temperature))) {
      const i = e.temperature_unit || "°";
      t.push({
        icon: "mdi:thermometer",
        label: "Feels like",
        value: `${Ms(e.apparent_temperature)}${i}`
      });
    }
    return t.length ? d`
      <div
        class="metrics-strip"
        style="grid-template-columns: repeat(${t.length}, minmax(0, 1fr));"
      >
        ${t.map(
      (i) => d`
            <div class="metric-cell">
              <div class="metric-label">
                <ha-icon .icon=${i.icon}></ha-icon>
                <span>${i.label}</span>
              </div>
              <div class="metric-val">${i.value}</div>
            </div>
          `
    )}
      </div>
    ` : "";
  }
  _renderForecastRow(e, t, i, n, s, a, r) {
    return e.length ? d`
      <div
        class="forecast-row"
        style="grid-template-columns: repeat(${e.length}, minmax(0, 1fr));"
      >
        ${e.map((o, l) => {
      const h = Ps(o.condition, n), m = o.temperature !== void 0 && o.temperature !== null && !Number.isNaN(Number(o.temperature)), u = o.templow !== void 0 && o.templow !== null && !Number.isNaN(Number(o.templow)), p = Fo(o.datetime, t, o.is_daytime), g = s ? Lo(o, a, r) : "";
      return d`
            <div
              class="forecast-col ${l === 0 ? "is-first" : ""}"
              style=${l === 0 ? `border-color: ${_(n, 0.3)};` : ""}
            >
              <div class="forecast-day" style=${l === 0 ? `color: ${I(i)};` : ""}>
                ${p}
              </div>
              <div
                class="forecast-icon"
                style="color: rgb(${h.rgb.join(",")});"
                title=${h.label}
              >
                <ha-icon .icon=${h.icon}></ha-icon>
              </div>
              <div class="forecast-temps">
                <span class="forecast-high">${m ? `${Math.round(Number(o.temperature))}°` : "--"}</span>
                ${u ? d`<span class="forecast-low">${Math.round(Number(o.templow))}°</span>` : ""}
              </div>
              ${g ? d`
                    <div class="forecast-precip">
                      <ha-icon .icon=${"mdi:water"}></ha-icon>
                      <span>${g}</span>
                    </div>
                  ` : f}
            </div>
          `;
    })}
      </div>
    ` : this._fetching ? d`<div class="mm-shimmer" style="width:100%;height:68px;border-radius:12px;"></div>` : this._forecastError ? d`
          <div class="mm-inline-msg error" style="justify-content:center;padding:8px 0;">
            <ha-icon icon="mdi:alert-circle-outline" style="--mdc-icon-size:14px;"></ha-icon>
            Forecast unavailable
          </div>
        ` : "";
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const e = this.hass.states[this._config.entity];
    if (!e) return Ye(this._config.entity);
    const t = k[this._config.accent || "cyan"] || k.cyan, i = he(t.hex, [56, 189, 248]), n = e.state === "unavailable" || e.state === "unknown", s = (e == null ? void 0 : e.attributes) || {}, a = this._config.name || s.friendly_name || this._config.entity, r = Ps(e == null ? void 0 : e.state, i);
    this._tick;
    const o = Xe(e, this._config.secondary_info, r.label), l = n ? "--" : Ms(s.temperature), h = !n && l !== "--" ? s.temperature_unit || "°" : "", m = n ? "" : `background: ${_(r.rgb, 0.16)}; color: rgb(${r.rgb.join(",")}); box-shadow: 0 0 16px ${_(r.rgb, 0.28)}, inset 0 0 8px ${_(r.rgb, 0.12)};`, u = this._effectiveForecastType(), p = Math.min(7, Math.max(3, Math.round(Number(this._config.forecast_count ?? 5)))), g = Number(s.supported_features), y = Number.isFinite(g) && g > 0, b = [];
    y ? ((g & No) !== 0 && b.push("daily"), (g & Ho) !== 0 && b.push("twice_daily"), (g & Do) !== 0 && b.push("hourly"), b.includes(u) || b.push(u)) : (b.push("daily"), (this._config.forecast_type === "twice_daily" || u === "twice_daily") && b.push("twice_daily"), b.push("hourly"));
    const $ = !!this._config.show_forecast_toggle && b.length > 1, v = this._config.show_precipitation !== !1, x = this._config.precipitation_type === "amount" ? "amount" : "probability", A = typeof s.precipitation_unit == "string" ? s.precipitation_unit : "mm", F = (this._forecasts.length ? this._forecasts : Array.isArray(s.forecast) ? s.forecast : []).slice(0, p), B = w(this._config.tap_action) || w(this._config.hold_action) || w(this._config.double_tap_action) || n;
    return d`
      <div class="card ${n ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${B ? "interactive" : ""}"
          role=${B ? "button" : f}
          tabindex=${B ? "0" : f}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointercancel=${this._gesture.onPointerCancel}
          @pointerup=${this._gesture.onPointerUp}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div class="icon-circle" style=${m}>
            <ha-icon .icon=${r.icon}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="name">${a}</div>
            ${o ? d`<div class="condition">${o}</div>` : ""}
          </div>
          <div class="temp-readout tabular">
            <span class="temp-val">${l}</span>
            ${h ? d`<span class="temp-unit" style="color:${I(t.hex)};">${h}</span>` : ""}
          </div>
        </div>

        ${this._config.show_details && !n ? this._renderDetailsStrip(s) : ""}

        ${this._config.show_forecast && !n ? d`
              ${$ ? d`
                    <div class="forecast-toggle" role="tablist" aria-label="Forecast range">
                      ${b.map(
      (R) => d`
                          <button
                            type="button"
                            role="tab"
                            class="forecast-toggle-btn ${u === R ? "active" : ""}"
                            aria-selected=${u === R ? "true" : "false"}
                            @click=${() => this._selectForecastType(R)}
                          >
                            ${Ro[R]}
                          </button>
                        `
    )}
                    </div>
                  ` : f}
              ${this._renderForecastRow(
      F,
      u,
      t.hex,
      i,
      v,
      x,
      A
    )}
            ` : ""}
      </div>
    `;
  }
};
Fi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _forecasts: { state: !0 },
  _activeForecastType: { state: !0 },
  _tick: { state: !0 },
  _forecastError: { state: !0 }
}, Fi.styles = [
  Ee,
  me`
      .card {
        height: 100%;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: 18px;
        padding: 16px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 14px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .header {
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: default;
        user-select: none;
        outline: none;
      }
      .header.interactive {
        cursor: pointer;
      }
      .header.interactive:focus-visible {
        border-radius: 12px;
        box-shadow: 0 0 0 2px var(--mm-border);
      }
      .header.interactive:active .icon-circle {
        transform: scale(0.94);
      }
      .icon-circle {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: var(--mm-icon-bg);
        color: var(--mm-icon-color);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        --mdc-icon-size: 20px;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .title-wrap {
        flex: 1;
        min-width: 0;
      }
      .name {
        font-size: 16px;
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.25;
      }
      .condition {
        font-size: 13px;
        color: var(--mm-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.3;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .temp-readout {
        display: flex;
        align-items: baseline;
        gap: 2px;
        flex-shrink: 0;
        line-height: 1;
      }
      .temp-val {
        font-size: 28px;
        font-weight: 700;
        color: var(--mm-text);
        letter-spacing: var(--mm-display-tracking);
        line-height: 1;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .temp-unit {
        font-size: 15px;
        font-weight: 600;
        color: var(--mm-muted);
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .metrics-strip {
        display: grid;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-tile);
        padding: 10px 4px;
        box-sizing: border-box;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease);
      }
      .metric-cell {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 3px;
        padding: 2px 6px;
        border-right: 1px solid var(--mm-border);
        min-width: 0;
      }
      .metric-cell:last-child {
        border-right: none;
      }
      .metric-label {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 11px;
        font-weight: 500;
        color: var(--mm-muted);
        --mdc-icon-size: 14px;
        white-space: nowrap;
      }
      .metric-val {
        font-size: 14px;
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 100%;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .forecast-toggle {
        display: inline-flex;
        align-self: flex-start;
        align-items: center;
        gap: 2px;
        padding: 3px;
        border-radius: 999px;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
      }
      .forecast-toggle-btn {
        appearance: none;
        border: none;
        background: transparent;
        color: var(--mm-muted);
        font-family: inherit;
        font-size: 11.5px;
        font-weight: 600;
        line-height: 1;
        padding: 5px 10px;
        border-radius: 999px;
        cursor: pointer;
        transition:
          background var(--mm-dur-fast) var(--mm-ease),
          color var(--mm-dur-fast) var(--mm-ease),
          box-shadow var(--mm-dur-fast) var(--mm-ease);
      }
      .forecast-toggle-btn:hover {
        color: var(--mm-text);
      }
      .forecast-toggle-btn.active {
        background: var(--mm-icon-bg);
        color: var(--mm-text);
        box-shadow: 0 0 8px rgba(0, 0, 0, 0.15);
      }
      .forecast-row {
        display: grid;
        gap: 4px;
        padding-top: 2px;
      }
      .forecast-col {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        padding: 8px 4px;
        border-radius: 12px;
        background: var(--mm-bg-inner);
        border: 1px solid transparent;
        min-width: 0;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .forecast-col.is-first {
        border-color: var(--mm-border);
      }
      .forecast-day {
        font-size: 11px;
        font-weight: 600;
        color: var(--mm-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 100%;
      }
      .forecast-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        --mdc-icon-size: 20px;
        height: 24px;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .forecast-temps {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1px;
        line-height: 1.2;
      }
      .forecast-high {
        font-size: 13px;
        font-weight: 600;
        color: var(--mm-text);
      }
      .forecast-low {
        font-size: 11px;
        font-weight: 500;
        color: var(--mm-muted);
      }
      .forecast-precip {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        font-size: 10.5px;
        font-weight: 600;
        line-height: 1.1;
        color: color-mix(in srgb, #38bdf8 82%, var(--mm-text));
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
        --mdc-icon-size: 11px;
      }
    `
];
let Mn = Fi;
we("matte-weather-card", Mn);
const Io = 1, Bo = 2, Uo = 4, Ko = 16, jo = 32, Gt = [52, 211, 153], Nn = [245, 158, 11], Dn = [96, 165, 250], qo = [56, 189, 248], Hn = [248, 113, 113], Rn = [
  {
    state: "armed_home",
    featureBit: Io,
    label: "Home",
    statusLabel: "Armed Home",
    service: "alarm_arm_home",
    icon: "mdi:home",
    shieldIcon: "mdi:shield-home",
    rgb: Dn
  },
  {
    state: "armed_away",
    featureBit: Bo,
    label: "Away",
    statusLabel: "Armed Away",
    service: "alarm_arm_away",
    icon: "mdi:shield-lock",
    shieldIcon: "mdi:shield-lock",
    rgb: Nn
  },
  {
    state: "armed_night",
    featureBit: Uo,
    label: "Night",
    statusLabel: "Armed Night",
    service: "alarm_arm_night",
    icon: "mdi:weather-night",
    shieldIcon: "mdi:shield-moon",
    rgb: Dn
  },
  {
    state: "armed_vacation",
    featureBit: jo,
    label: "Vacation",
    statusLabel: "Armed Vacation",
    service: "alarm_arm_vacation",
    icon: "mdi:airplane",
    shieldIcon: "mdi:shield-airplane",
    rgb: qo
  },
  {
    state: "armed_custom_bypass",
    featureBit: Ko,
    label: "Custom",
    statusLabel: "Armed Custom",
    service: "alarm_arm_custom_bypass",
    icon: "mdi:tune-variant",
    shieldIcon: "mdi:shield-star",
    rgb: Nn
  }
], ia = new Map(Rn.map((c) => [c.state, c])), Vo = [
  { value: "1", label: "1", kind: "digit" },
  { value: "2", label: "2", kind: "digit" },
  { value: "3", label: "3", kind: "digit" },
  { value: "4", label: "4", kind: "digit" },
  { value: "5", label: "5", kind: "digit" },
  { value: "6", label: "6", kind: "digit" },
  { value: "7", label: "7", kind: "digit" },
  { value: "8", label: "8", kind: "digit" },
  { value: "9", label: "9", kind: "digit" },
  { value: "clear", label: "Clear", kind: "clear" },
  { value: "0", label: "0", kind: "digit" },
  { value: "backspace", label: "Backspace", kind: "backspace" }
];
function zn(c) {
  return c.replace(/_/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function Go(c) {
  if (c === "disarmed")
    return {
      rgb: Gt,
      icon: "mdi:shield-check",
      label: "Disarmed",
      pulse: null,
      isArmed: !1
    };
  if (c === "arming" || c === "pending")
    return {
      rgb: Nn,
      icon: "mdi:shield-sync",
      label: c === "arming" ? "Arming" : "Pending",
      pulse: "amber",
      isArmed: !0
    };
  if (c === "triggered")
    return {
      rgb: Hn,
      icon: "mdi:shield-alert",
      label: "Triggered",
      pulse: "red",
      isArmed: !0
    };
  const e = ia.get(c);
  return e ? {
    rgb: e.rgb,
    icon: e.shieldIcon,
    label: e.statusLabel,
    pulse: null,
    isArmed: !0
  } : c === "unavailable" || c === "unknown" ? {
    rgb: null,
    icon: "mdi:shield-off-outline",
    label: zn(c),
    pulse: null,
    isArmed: !1
  } : {
    rgb: Dn,
    icon: "mdi:shield",
    label: zn(c),
    pulse: null,
    isArmed: !1
  };
}
const Li = class Li extends ge {
  constructor() {
    super(), this._highlightTimer = null, this._pinErrorTimer = null, this._countdownTimer = null, this._countdownStateKey = "", this._countdownStartMs = 0, this._ticker = new Je(this), this._feedback = new Pe(this), this._gestures = new Ae({
      onTap: () => {
        !this.hass || !this._config || (w(this._config.tap_action) ? N(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isEntityUnavailable() && N(this, this.hass, { action: "more-info" }, this._config.entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || N(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || N(
          this,
          this.hass,
          this._config.double_tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    }), this._code = "", this._keypadHighlight = !1, this._keypadOpen = !1, this._pendingAction = null, this._pinError = null, this._countdownNow = Date.now();
  }
  _isEntityUnavailable() {
    var t, i, n, s;
    const e = (s = (n = (t = this.hass) == null ? void 0 : t.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : s.state;
    return e === "unavailable" || e === "unknown";
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), this._ticker.sync((e = this._config) == null ? void 0 : e.secondary_info), this._syncCountdownTimer();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gestures.clear(), this._feedback.clear(), this._ticker.clear(), this._highlightTimer !== null && (window.clearTimeout(this._highlightTimer), this._highlightTimer = null), this._pinErrorTimer !== null && (window.clearTimeout(this._pinErrorTimer), this._pinErrorTimer = null), this._countdownTimer !== null && (window.clearInterval(this._countdownTimer), this._countdownTimer = null);
  }
  willUpdate() {
    var n, s, a;
    const e = (a = (n = this.hass) == null ? void 0 : n.states) == null ? void 0 : a[((s = this._config) == null ? void 0 : s.entity) ?? ""], t = (e == null ? void 0 : e.state) || "";
    if (t === "arming" || t === "pending") {
      const r = `${t}:${(e == null ? void 0 : e.last_changed) || ""}`;
      if (r !== this._countdownStateKey) {
        this._countdownStateKey = r;
        const o = e != null && e.last_changed ? Date.parse(e.last_changed) : NaN;
        this._countdownStartMs = Number.isFinite(o) ? o : Date.now(), this._countdownNow = Date.now();
      }
    } else
      this._countdownStateKey = "";
    this._pendingAction && (this._pendingAction.service === "alarm_disarm" && t === "disarmed" || this._pendingAction.targetState && t === this._pendingAction.targetState) && (this._pendingAction = null, this._code = "", this._pinError = null, this._keypadHighlight = !1, this._resolveKeypadMode() === "auto" && (this._keypadOpen = !1));
  }
  updated() {
    this._syncCountdownTimer();
  }
  _syncCountdownTimer() {
    var n, s, a;
    const e = (a = (n = this.hass) == null ? void 0 : n.states) == null ? void 0 : a[((s = this._config) == null ? void 0 : s.entity) ?? ""], t = (e == null ? void 0 : e.state) || "";
    if ((t === "arming" || t === "pending") && this.isConnected) {
      const r = `${t}:${(e == null ? void 0 : e.last_changed) || ""}`;
      if (r !== this._countdownStateKey) {
        this._countdownStateKey = r;
        const o = e != null && e.last_changed ? Date.parse(e.last_changed) : NaN;
        this._countdownStartMs = Number.isFinite(o) ? o : Date.now(), this._countdownNow = Date.now();
      }
      this._countdownTimer === null && (this._countdownTimer = window.setInterval(() => {
        this._countdownNow = Date.now();
      }, 250));
    } else
      this._countdownStateKey = "", this._countdownTimer !== null && (window.clearInterval(this._countdownTimer), this._countdownTimer = null);
  }
  _resolveKeypadMode() {
    var e, t, i, n, s;
    return ((e = this._config) == null ? void 0 : e.keypad_mode) === "auto" || ((t = this._config) == null ? void 0 : t.keypad_mode) === "always" || ((i = this._config) == null ? void 0 : i.keypad_mode) === "never" ? this._config.keypad_mode : ((n = this._config) == null ? void 0 : n.show_keypad) === !1 ? "never" : ((s = this._config) == null ? void 0 : s.show_keypad) === !0 ? "always" : "auto";
  }
  setConfig(e) {
    if (!e.entity) throw new Error("Alarm entity is required");
    this._config = { ...e }, this._code = "", this._keypadOpen = !1, this._pendingAction = null, this._pinError = null, this._ticker.sync(this._config.secondary_info), this._syncCountdownTimer();
  }
  getCardSize() {
    return this._resolveKeypadMode() === "always" ? 5 : 2;
  }
  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 6 };
  }
  static getStubConfig() {
    return {
      type: "custom:matte-alarm-card",
      entity: "alarm_control_panel.home_alarm",
      name: "Home Alarm",
      keypad_mode: "auto"
    };
  }
  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          required: !0,
          selector: { entity: { domain: "alarm_control_panel" } }
        },
        D(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Y("Security & Keypad", "mdi:shield-lock-outline", [
          {
            name: "keypad_mode",
            selector: {
              select: {
                mode: "dropdown",
                options: [
                  { value: "auto", label: "Auto (Expand on Demand)" },
                  { value: "always", label: "Always Visible" },
                  { value: "never", label: "Never (Use More-Info)" }
                ]
              }
            }
          },
          {
            name: "states",
            selector: {
              select: {
                multiple: !0,
                mode: "list",
                options: [
                  { value: "armed_home", label: "Armed Home" },
                  { value: "armed_away", label: "Armed Away" },
                  { value: "armed_night", label: "Armed Night" },
                  { value: "armed_vacation", label: "Armed Vacation" },
                  { value: "armed_custom_bypass", label: "Armed Custom Bypass" }
                ]
              }
            }
          },
          {
            name: "monitored_sensors",
            selector: { entity: { multiple: !0 } }
          }
        ]),
        Y("Appearance", "mdi:palette-outline", [
          {
            name: "secondary_info",
            selector: {
              select: {
                options: et,
                mode: "dropdown"
              }
            }
          }
        ]),
        He()
      ],
      computeLabel: Me({
        entity: "Alarm Entity",
        states: "Arming Modes",
        keypad_mode: "PIN Keypad Mode",
        monitored_sensors: "Monitored Open Sensors"
      }),
      computeHelper: Ne({
        states: "Leave empty to auto-detect modes from supported_features.",
        keypad_mode: "Auto stays collapsed until a PIN-protected action is tapped.",
        monitored_sensors: "Shows a warning strip before arming if any sensor is open."
      })
    };
  }
  _getSupportedModes(e) {
    const t = this._config.states;
    if (Array.isArray(t) && t.length > 0) {
      const n = t.map((s) => ia.get(s)).filter((s) => !!s);
      if (n.length > 0) return n;
    }
    const i = Number(e);
    if (Number.isFinite(i) && i > 0) {
      const n = Rn.filter((s) => (i & s.featureBit) !== 0);
      if (n.length > 0) return n;
    }
    return Rn.filter(
      (n) => n.state === "armed_home" || n.state === "armed_away"
    );
  }
  _triggerKeypadHighlight() {
    this._keypadHighlight = !1, this._highlightTimer !== null && window.clearTimeout(this._highlightTimer), requestAnimationFrame(() => {
      this._keypadHighlight = !0, this._highlightTimer = window.setTimeout(() => {
        this._keypadHighlight = !1, this._highlightTimer = null;
      }, 950);
    });
  }
  _triggerPinError(e) {
    this._pinError = null, this._pinErrorTimer !== null && window.clearTimeout(this._pinErrorTimer), L(this, "failure"), requestAnimationFrame(() => {
      this._pinError = e, this._pinErrorTimer = window.setTimeout(() => {
        this._pinError = null, this._pinErrorTimer = null;
      }, 3e3);
    });
  }
  _closeKeypad() {
    this._code = "", this._pendingAction = null, this._keypadOpen = !1, this._keypadHighlight = !1, this._pinError = null;
  }
  _onKeyPress(e, t) {
    if (L(this, "selection"), this._keypadHighlight = !1, this._pinError = null, e === "clear") {
      this._code = "";
      return;
    }
    if (e === "backspace") {
      this._code = this._code.slice(0, -1);
      return;
    }
    this._code.length < 16 && (this._code += t);
  }
  _submitAlarmService(e, t, i) {
    L(this, "medium");
    const n = {};
    this._code.length > 0 && (n.code = this._code);
    const s = this._resolveKeypadMode();
    this._code = "", this._keypadHighlight = !1, this._pinError = null;
    let a;
    try {
      a = this.hass.callService("alarm_control_panel", e, n, {
        entity_id: this._config.entity
      });
    } catch {
      this._feedback.triggerError(), i && this._triggerPinError(t === "text" ? "Invalid code" : "Invalid PIN");
      return;
    }
    this._feedback.track(a), a && typeof a.then == "function" ? a.then(
      () => {
        this._pendingAction = null, s === "auto" && (this._keypadOpen = !1);
      },
      () => {
        i && (s === "auto" && (this._keypadOpen = !0), this._triggerPinError(t === "text" ? "Invalid code" : "Invalid PIN"));
      }
    ) : (this._pendingAction = null, s === "auto" && (this._keypadOpen = !1));
  }
  _handleAction(e, t, i, n, s, a, r, o) {
    if (r === "unavailable" || r === "unknown" || o && r === o) return;
    const h = (e === "alarm_disarm" || a) && i;
    if (h && this._code.length === 0) {
      if (n === "never") {
        L(this, "medium"), je(this, this._config.entity);
        return;
      }
      if (n === "auto" && !this._keypadOpen) {
        L(this, "selection"), this._pendingAction = { service: e, label: t, targetState: o }, this._keypadOpen = !0, this._pinError = null, this.updateComplete.then(() => {
          const m = this.renderRoot.querySelector(".pin-text-input");
          m && m.focus();
        });
        return;
      }
      if (this._pendingAction && this._pendingAction.service !== e) {
        L(this, "selection"), this._pendingAction = { service: e, label: t, targetState: o }, this._pinError = null;
        return;
      }
      this._pendingAction = { service: e, label: t, targetState: o }, L(this, "warning"), this._triggerKeypadHighlight();
      return;
    }
    this._submitAlarmService(e, s, this._code.length > 0 || h);
  }
  _onCardKeyDown(e, t, i, n, s) {
    var r, o;
    if (!t || i) return;
    const a = e.target;
    if (!(a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA"))) {
      if (e.key >= "0" && e.key <= "9")
        e.preventDefault(), this._onKeyPress("digit", e.key);
      else if (e.key === "Backspace")
        e.preventDefault(), this._onKeyPress("backspace", "");
      else if (e.key === "Escape")
        e.preventDefault(), L(this, "light"), this._closeKeypad();
      else if (e.key === "Enter" && this._code.length > 0) {
        if (a != null && a.closest(".keypad-close, .sensor-chip, .header, .key-btn.utility"))
          return;
        const l = a == null ? void 0 : a.closest(".mode-btn"), h = (r = l == null ? void 0 : l.dataset) == null ? void 0 : r.service;
        if (h && this._pendingAction && h !== this._pendingAction.service)
          return;
        const m = ((o = this._pendingAction) == null ? void 0 : o.service) || (s !== "disarmed" ? "alarm_disarm" : null);
        m && (e.preventDefault(), this._submitAlarmService(m, n, !0));
      }
    }
  }
  _collectOpenSensors(e) {
    const t = [], i = /* @__PURE__ */ new Set();
    let n = !1;
    const s = (o) => {
      !o || i.has(o) || (i.add(o), t.push(o));
    }, a = e.attributes.open_sensors;
    if (Array.isArray(a))
      for (const o of a)
        typeof o == "string" && o.trim() && (n = !0, s(o.trim()));
    else if (a && typeof a == "object")
      for (const o of Object.keys(a))
        o.trim() && (n = !0, s(o.trim()));
    for (const o of this._config.monitored_sensors ?? []) {
      const l = this.hass.states[o];
      if (!l) continue;
      const h = String(l.state ?? "").toLowerCase(), m = o.split(".")[0];
      (m === "binary_sensor" ? h === "on" : m === "cover" ? h === "open" || h === "opening" : m === "lock" ? h === "unlocked" || h === "jammed" : h === "on" || h === "open") && s(o);
    }
    return { items: t.map((o) => {
      var u, p, g;
      const l = this.hass.states[o], h = String(((u = l == null ? void 0 : l.attributes) == null ? void 0 : u.device_class) || "").toLowerCase(), m = h === "window" ? "mdi:window-open-variant" : h === "garage_door" ? "mdi:garage-open" : o.startsWith("lock.") ? "mdi:lock-open-variant" : "mdi:door-open";
      return {
        id: o,
        name: ((p = l == null ? void 0 : l.attributes) == null ? void 0 : p.friendly_name) || o,
        icon: ((g = l == null ? void 0 : l.attributes) == null ? void 0 : g.icon) || m
      };
    }), fromAttr: n };
  }
  render() {
    var be, ue, pe;
    if (!this.hass || !this._config) return d``;
    const e = this.hass.states[this._config.entity];
    if (!e) return Ye(this._config.entity);
    const t = e.state || "unknown", i = t === "unavailable" || t === "unknown", n = Go(t), s = n.rgb ? Z(n.rgb) : "", a = s ? `color-mix(in srgb, ${s} 82%, var(--mm-text))` : "", r = t === "triggered" ? `border-color:${_(Hn, 0.55)};box-shadow:0 0 22px ${_(Hn, 0.22)};` : n.isArmed && n.rgb ? `border-color:${_(n.rgb, 0.34)};box-shadow:0 0 18px ${_(n.rgb, 0.14)};` : "", o = n.rgb ? `background:${_(n.rgb, t === "disarmed" ? 0.14 : 0.18)};color:${a};box-shadow:0 0 14px ${_(n.rgb, t === "disarmed" ? 0.22 : 0.36)};` : "", l = n.rgb ? `background:${_(n.rgb, 0.14)};border-color:${_(n.rgb, 0.38)};color:${a};` : "", h = this._config.name || e.attributes.friendly_name || this._config.entity, m = this._config.icon || n.icon, u = e.attributes.next_state, p = e.attributes.changed_by, g = t === "arming" && typeof u == "string" && u ? `Next: ${zn(u)}` : typeof p == "string" && p.trim() ? `By ${p.trim()}` : "", y = Xe(
      e,
      this._config.secondary_info,
      g
    ), b = e.attributes.code_format, $ = !!e.attributes.code_arm_required, v = b === "text", A = b === "number" || $ && !v || v, E = this._resolveKeypadMode(), F = !i && A && (E === "always" || E === "auto" && this._keypadOpen), B = this._getSupportedModes(e.attributes.supported_features), R = !i && t !== "disarmed", q = t === "arming" || t === "pending", C = t === "pending" ? [e.attributes.delay, e.attributes.delay_time, e.attributes.arming_time] : [e.attributes.delay, e.attributes.arming_time, e.attributes.delay_time];
    let H = null;
    for (const M of C) {
      if (M == null || M === "") continue;
      const K = Number(M);
      if (Number.isFinite(K) && K > 0) {
        H = K;
        break;
      }
    }
    const U = Math.max(0, (this._countdownNow - this._countdownStartMs) / 1e3), Q = H !== null ? Math.max(0, Math.ceil(H - U)) : null, P = H !== null ? Math.min(100, Math.max(0, (H - U) / H * 100)) : null, { items: z, fromAttr: G } = this._collectOpenSensors(e), ie = !i && z.length > 0 && (t === "disarmed" || G), oe = n.pulse ? `pulse-${n.pulse}` : "", W = w(this._config.tap_action) || w(this._config.hold_action) || w(this._config.double_tap_action) || i, j = ((be = this._pendingAction) == null ? void 0 : be.service) || (t !== "disarmed" ? "alarm_disarm" : null), re = ((ue = this._pendingAction) == null ? void 0 : ue.label) || (t !== "disarmed" ? "Disarm" : "Submit");
    return d`
      <div
        class="card ${i ? "unavailable" : ""} ${this._feedback.stateClass}"
        style=${r}
        @keydown=${(M) => this._onCardKeyDown(M, F, v, b, t)}
      >
        ${this._feedback.renderConfirm()}
        <div
          class="header ${W ? "interactive" : ""}"
          role=${W ? "button" : f}
          tabindex=${W ? "0" : f}
          aria-label=${W ? `${h}: ${n.label}. Open details` : f}
          @pointerdown=${this._gestures.onPointerDown}
          @pointermove=${this._gestures.onPointerMove}
          @pointercancel=${this._gestures.onPointerCancel}
          @pointerup=${this._gestures.onPointerUp}
          @click=${this._gestures.onClick}
          @contextmenu=${this._gestures.onContextMenu}
          @keydown=${this._gestures.onKeyDown}
        >
          <div class="icon-circle ${oe}" style=${o}>
            <ha-icon .icon=${m}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${h}</div>
            ${y ? d`<div class="sub">${y}</div>` : ""}
          </div>
          <div class="status-badge" style=${l}>
            <span class="status-dot ${oe}"></span>
            <span>${n.label}</span>
          </div>
        </div>

        ${q ? d`
              <div class="countdown-wrap" role="status" aria-live="polite">
                <div class="countdown-head">
                  <span>${t === "arming" ? "Arming" : "Entry delay"}</span>
                  <span>
                    ${Q !== null ? `${Q}s` : "In progress…"}
                  </span>
                </div>
                <div class="countdown-track">
                  <div
                    class="countdown-fill ${P === null ? "indeterminate" : ""}"
                    style=${P !== null ? `width:${P.toFixed(1)}%;` : ""}
                  ></div>
                </div>
              </div>
            ` : ""}

        ${ie ? d`
              <div class="open-sensors" role="status" aria-live="polite">
                <div class="open-sensors-head">
                  <ha-icon icon="mdi:alert-outline"></ha-icon>
                  <span>
                    ${z.length} open ${z.length === 1 ? "sensor" : "sensors"}
                  </span>
                </div>
                <div class="open-sensors-chips">
                  ${z.map(
      (M) => d`
                      <button
                        type="button"
                        class="sensor-chip"
                        @click=${() => {
        L(this, "light"), je(this, M.id);
      }}
                      >
                        <ha-icon .icon=${M.icon}></ha-icon>
                        <span>${M.name}</span>
                      </button>
                    `
    )}
                </div>
              </div>
            ` : ""}

        <div class="actions" role="group" aria-label="Alarm modes">
          ${R ? d`
                <button
                  type="button"
                  class="mode-btn"
                  data-service="alarm_disarm"
                  ?disabled=${i}
                  style=${t === "triggered" || ((pe = this._pendingAction) == null ? void 0 : pe.service) === "alarm_disarm" ? `background:${_(Gt, 0.18)};border-color:${_(Gt, 0.45)};color:color-mix(in srgb, ${Z(Gt)} 82%, var(--mm-text));box-shadow:0 0 12px ${_(Gt, 0.24)};` : ""}
                  @click=${() => this._handleAction(
      "alarm_disarm",
      "Disarm",
      A,
      E,
      b,
      $,
      t
    )}
                >
                  <ha-icon icon="mdi:shield-off"></ha-icon>
                  <span>Disarm</span>
                </button>
              ` : ""}
          ${B.map((M) => {
      var le;
      const K = t === M.state, ae = ((le = this._pendingAction) == null ? void 0 : le.service) === M.service, te = Z(M.rgb), ce = K || ae ? `background:${_(M.rgb, 0.18)};border-color:${_(M.rgb, 0.45)};color:color-mix(in srgb, ${te} 82%, var(--mm-text));box-shadow:0 0 14px ${_(M.rgb, 0.26)};` : "";
      return d`
              <button
                type="button"
                class="mode-btn"
                data-service=${M.service}
                aria-pressed=${K ? "true" : "false"}
                ?disabled=${i}
                style=${ce}
                @click=${() => this._handleAction(
        M.service,
        `Arm ${M.label}`,
        A,
        E,
        b,
        $,
        t,
        M.state
      )}
              >
                <ha-icon .icon=${M.icon}></ha-icon>
                <span>${M.label}</span>
              </button>
            `;
    })}
        </div>

        ${F ? d`
              <div
                class="keypad-wrap ${this._pinError ? "pin-error" : this._keypadHighlight ? "highlight" : ""}"
              >
                ${E === "auto" ? d`
                      <div class="keypad-bar">
                        <span>
                          ${this._pendingAction ? `${v ? "Code" : "PIN"} for ${this._pendingAction.label}` : v ? "Enter code" : "Enter PIN"}
                        </span>
                        <button
                          type="button"
                          class="keypad-close"
                          aria-label="Close keypad"
                          @click=${() => {
      L(this, "light"), this._closeKeypad();
    }}
                        >
                          <ha-icon icon="mdi:close"></ha-icon>
                        </button>
                      </div>
                    ` : f}
                ${v ? d`
                      <div class="pin-text-row">
                        <input
                          type="password"
                          class="pin-text-input"
                          autocomplete="off"
                          placeholder=${this._pinError || "Enter code"}
                          .value=${this._code}
                          aria-label="Alarm code"
                          @input=${(M) => {
      this._code = M.target.value, this._pinError = null, this._keypadHighlight = !1;
    }}
                          @keydown=${(M) => {
      M.key === "Enter" && this._code.length > 0 && j ? (M.preventDefault(), this._submitAlarmService(j, b, !0)) : M.key === "Escape" && (M.preventDefault(), this._closeKeypad());
    }}
                        />
                        ${j ? d`
                              <button
                                type="button"
                                class="keypad-submit"
                                ?disabled=${this._code.length === 0}
                                @click=${() => this._submitAlarmService(j, b, !0)}
                              >
                                <ha-icon icon="mdi:check"></ha-icon>
                                <span>${re}</span>
                              </button>
                            ` : f}
                      </div>
                      ${this._pinError ? d`<div class="pin-error-msg" role="alert">${this._pinError}</div>` : f}
                    ` : d`
                      <div
                        class="pin-display"
                        aria-live="polite"
                        aria-label=${this._pinError ? this._pinError : this._code.length > 0 ? `${this._code.length} digits entered` : "No PIN entered"}
                      >
                        ${this._code.length > 0 ? Array.from({ length: this._code.length }).map(
      () => d`<span class="pin-dot"></span>`
    ) : d`<span class="pin-placeholder">
                              ${this._pinError || (this._keypadHighlight ? "PIN required" : "Enter PIN")}
                            </span>`}
                      </div>
                      <div class="keypad-grid" role="group" aria-label="PIN keypad">
                        ${Vo.map(
      (M) => d`
                            <button
                              type="button"
                              class="key-btn ${M.kind !== "digit" ? "utility" : ""}"
                              aria-label=${M.label}
                              ?disabled=${M.kind !== "digit" && this._code.length === 0}
                              @click=${() => this._onKeyPress(M.kind, M.value)}
                            >
                              ${M.kind === "backspace" ? d`<ha-icon icon="mdi:backspace-outline"></ha-icon>` : M.label}
                            </button>
                          `
    )}
                      </div>
                      ${this._pendingAction ? d`
                            <button
                              type="button"
                              class="keypad-submit"
                              ?disabled=${this._code.length === 0}
                              @click=${() => this._submitAlarmService(
      this._pendingAction.service,
      b,
      !0
    )}
                            >
                              <ha-icon icon="mdi:check"></ha-icon>
                              <span>${this._pendingAction.label}</span>
                            </button>
                          ` : f}
                    `}
              </div>
            ` : ""}
      </div>
    `;
  }
};
Li.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _code: { state: !0 },
  _keypadHighlight: { state: !0 },
  _keypadOpen: { state: !0 },
  _pendingAction: { state: !0 },
  _pinError: { state: !0 },
  _countdownNow: { state: !0 }
}, Li.styles = [
  Ee,
  me`
      @keyframes pulse-amber {
        0%,
        100% {
          box-shadow: 0 0 12px rgba(245, 158, 11, 0.28);
        }
        50% {
          box-shadow: 0 0 22px rgba(245, 158, 11, 0.62);
        }
      }
      @keyframes pulse-red {
        0%,
        100% {
          box-shadow: 0 0 14px rgba(248, 113, 113, 0.35);
        }
        50% {
          box-shadow: 0 0 26px rgba(248, 113, 113, 0.78);
        }
      }
      @keyframes dot-pulse {
        0%,
        100% {
          opacity: 1;
          transform: scale(1);
        }
        50% {
          opacity: 0.45;
          transform: scale(0.82);
        }
      }
      @keyframes keypad-nudge {
        0%,
        100% {
          transform: translateX(0);
        }
        20% {
          transform: translateX(-4px);
        }
        40% {
          transform: translateX(4px);
        }
        60% {
          transform: translateX(-3px);
        }
        80% {
          transform: translateX(2px);
        }
      }
      .card {
        height: 100%;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: 18px;
        padding: 16px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 14px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .header {
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: default;
        user-select: none;
        outline: none;
      }
      .header.interactive {
        cursor: pointer;
      }
      .header.interactive:focus-visible {
        border-radius: 12px;
        box-shadow: 0 0 0 2px var(--mm-border);
      }
      .header.interactive:active .icon-circle {
        transform: scale(0.94);
      }
      .icon-circle {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: var(--mm-icon-bg);
        color: var(--mm-icon-color);
        --mdc-icon-size: 20px;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .icon-circle.pulse-amber {
        animation: pulse-amber 1.6s var(--mm-ease) infinite;
      }
      .icon-circle.pulse-red {
        animation: pulse-red 1s var(--mm-ease) infinite;
      }
      .title-wrap {
        flex: 1;
        min-width: 0;
      }
      .title {
        font-size: 15px;
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.25;
      }
      .sub {
        font-size: 12px;
        color: var(--mm-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.3;
        margin-top: 2px;
      }
      .status-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 5px 10px;
        border-radius: 999px;
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-muted);
        font-size: 12px;
        font-weight: 600;
        white-space: nowrap;
        flex-shrink: 0;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .status-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: currentColor;
        flex-shrink: 0;
      }
      .status-dot.pulse-amber {
        animation: dot-pulse 1.4s var(--mm-ease) infinite;
      }
      .status-dot.pulse-red {
        animation: dot-pulse 0.9s var(--mm-ease) infinite;
      }
      .actions {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(68px, 1fr));
        gap: 8px;
      }
      .mode-btn {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 5px;
        padding: 10px 6px;
        border-radius: var(--mm-radius-btn);
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-muted);
        font-size: 11px;
        font-weight: 600;
        font-family: inherit;
        cursor: pointer;
        --mdc-icon-size: 18px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .mode-btn:hover:not(:disabled) {
        color: var(--mm-text);
        border-color: color-mix(in srgb, var(--mm-text) 20%, transparent);
      }
      .mode-btn:active:not(:disabled) {
        transform: scale(0.95);
      }
      .mode-btn:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }
      .countdown-wrap {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .countdown-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 12px;
        font-weight: 600;
        color: color-mix(in srgb, #f59e0b 85%, var(--mm-text));
        font-variant-numeric: tabular-nums;
      }
      .countdown-track {
        height: 6px;
        border-radius: 999px;
        background: var(--mm-track);
        overflow: hidden;
      }
      .countdown-fill {
        height: 100%;
        border-radius: 999px;
        background: linear-gradient(90deg, rgba(245, 158, 11, 0.7), #f59e0b);
        box-shadow: 0 0 10px rgba(245, 158, 11, 0.55);
        transition: width 0.25s linear;
      }
      .countdown-fill.indeterminate {
        width: 45%;
        animation: countdown-slide 1.4s ease-in-out infinite;
      }
      @keyframes countdown-slide {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(240%); }
      }
      .open-sensors {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 9px 11px;
        border-radius: var(--mm-radius-tile);
        background: color-mix(in srgb, #f59e0b 9%, var(--mm-bg-inner));
        border: 1px solid rgba(245, 158, 11, 0.35);
      }
      .open-sensors-head {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        font-weight: 600;
        color: color-mix(in srgb, #f59e0b 85%, var(--mm-text));
        --mdc-icon-size: 15px;
      }
      .open-sensors-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .sensor-chip {
        appearance: none;
        font-family: inherit;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 3px 9px;
        border-radius: 999px;
        background: var(--mm-bg);
        border: 1px solid rgba(245, 158, 11, 0.32);
        color: var(--mm-text);
        font-size: 11.5px;
        font-weight: 500;
        cursor: pointer;
        --mdc-icon-size: 13px;
        transition:
          border-color var(--mm-dur-fast) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .sensor-chip:active {
        transform: scale(0.95);
      }
      .keypad-wrap {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 12px;
        border-radius: var(--mm-radius-tile);
        background: color-mix(in srgb, var(--mm-bg-inner) 72%, var(--mm-bg));
        border: 1px solid var(--mm-border);
        animation: mm-fade-in 0.16s var(--mm-ease);
        transition:
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          background var(--mm-dur) var(--mm-ease);
      }
      .keypad-wrap.highlight {
        border-color: rgba(245, 158, 11, 0.72);
        box-shadow: 0 0 18px rgba(245, 158, 11, 0.28);
        animation: keypad-nudge 0.42s var(--mm-ease);
      }
      .keypad-wrap.pin-error {
        border-color: rgba(248, 113, 113, 0.75);
        box-shadow: 0 0 18px rgba(248, 113, 113, 0.28);
        animation: keypad-nudge 0.42s var(--mm-ease);
      }
      .keypad-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-size: 12px;
        font-weight: 600;
        color: var(--mm-muted);
      }
      .keypad-close {
        appearance: none;
        font-family: inherit;
        width: 26px;
        height: 26px;
        border-radius: 50%;
        padding: 0;
        border: 1px solid var(--mm-border);
        background: var(--mm-bg);
        color: var(--mm-muted);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        --mdc-icon-size: 15px;
      }
      .keypad-close:hover {
        color: var(--mm-text);
      }
      .pin-display {
        min-height: 28px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 4px 10px;
        border-radius: 10px;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        transition:
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .keypad-wrap.highlight .pin-display {
        border-color: rgba(245, 158, 11, 0.6);
      }
      .keypad-wrap.pin-error .pin-display {
        border-color: rgba(248, 113, 113, 0.65);
      }
      .pin-placeholder {
        font-size: 12px;
        font-weight: 500;
        color: var(--mm-subtle);
        letter-spacing: 0.02em;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .keypad-wrap.highlight .pin-placeholder {
        color: color-mix(in srgb, #f59e0b 85%, var(--mm-text));
      }
      .keypad-wrap.pin-error .pin-placeholder {
        color: color-mix(in srgb, #f87171 85%, var(--mm-text));
      }
      .pin-text-row {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .pin-text-input {
        flex: 1;
        min-width: 0;
        height: 38px;
        padding: 0 12px;
        border-radius: var(--mm-radius-btn);
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        color: var(--mm-text);
        font-size: 14px;
        font-family: inherit;
        outline: none;
        box-sizing: border-box;
      }
      .pin-text-input:focus {
        border-color: color-mix(in srgb, var(--mm-text) 35%, transparent);
      }
      .keypad-submit {
        appearance: none;
        font-family: inherit;
        height: 38px;
        padding: 0 14px;
        border-radius: var(--mm-radius-btn);
        background: rgba(52, 211, 153, 0.18);
        border: 1px solid rgba(52, 211, 153, 0.45);
        color: color-mix(in srgb, #34d399 82%, var(--mm-text));
        font-size: 12.5px;
        font-weight: 600;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        white-space: nowrap;
        --mdc-icon-size: 16px;
        transition:
          background var(--mm-dur-fast) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur-fast) var(--mm-ease);
      }
      .keypad-submit:active:not(:disabled) {
        transform: scale(0.96);
      }
      .keypad-submit:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }
      .pin-error-msg {
        font-size: 11.5px;
        font-weight: 600;
        color: color-mix(in srgb, #f87171 85%, var(--mm-text));
        text-align: center;
      }
      .pin-dot {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: var(--mm-text);
        box-shadow: 0 0 8px color-mix(in srgb, var(--mm-text) 45%, transparent);
        transition:
          transform var(--mm-dur-fast) var(--mm-ease),
          opacity var(--mm-dur-fast) var(--mm-ease);
      }
      .keypad-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 8px;
      }
      .key-btn {
        height: 40px;
        border-radius: var(--mm-radius-btn);
        background: var(--mm-bg-inner);
        border: 1px solid var(--mm-border);
        color: var(--mm-text);
        font-size: 16px;
        font-weight: 600;
        font-family: inherit;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        user-select: none;
        --mdc-icon-size: 18px;
        transition:
          background var(--mm-dur-fast) var(--mm-ease),
          border-color var(--mm-dur-fast) var(--mm-ease),
          color var(--mm-dur-fast) var(--mm-ease),
          box-shadow var(--mm-dur-fast) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .key-btn.utility {
        font-size: 12px;
        font-weight: 600;
        color: var(--mm-muted);
      }
      .key-btn:hover:not(:disabled) {
        background: color-mix(in srgb, var(--mm-text) 8%, var(--mm-bg-inner));
        border-color: color-mix(in srgb, var(--mm-text) 20%, transparent);
      }
      .key-btn.utility:hover:not(:disabled) {
        color: var(--mm-text);
      }
      .key-btn:active:not(:disabled) {
        transform: scale(0.94);
      }
      .key-btn:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }
      @media (prefers-reduced-motion: reduce) {
        .icon-circle.pulse-amber,
        .icon-circle.pulse-red,
        .status-dot.pulse-amber,
        .status-dot.pulse-red,
        .keypad-wrap.highlight,
        .keypad-wrap.pin-error,
        .countdown-fill.indeterminate {
          animation: none;
        }
      }
    `
];
let On = Li;
we("matte-alarm-card", On);
const ii = 72, Xo = 100, Yo = 90, Wo = 170, Zo = 10, Qo = 200, Ns = Qo / 360 * 2 * Math.PI * ii;
function na(c) {
  const e = c * Math.PI / 180;
  return [
    Xo + ii * Math.cos(e),
    Yo + ii * Math.sin(e)
  ];
}
const [Jo, er] = na(Wo), [tr, ir] = na(Zo), Ds = `M ${Jo.toFixed(2)} ${er.toFixed(2)} A ${ii} ${ii} 0 1 1 ${tr.toFixed(2)} ${ir.toFixed(2)}`, Ii = class Ii extends ge {
  constructor() {
    super(...arguments), this._ticker = new Je(this), this._feedback = new Pe(this), this._gestures = new Ae({
      onTap: () => {
        !this.hass || !this._config || (w(this._config.tap_action) ? N(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isEntityUnavailable() && N(this, this.hass, { action: "more-info" }, this._config.entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || N(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || N(
          this,
          this.hass,
          this._config.double_tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return w((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    });
  }
  _isEntityUnavailable() {
    var t, i, n, s;
    const e = (s = (n = (t = this.hass) == null ? void 0 : t.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : s.state;
    return e === "unavailable" || e === "unknown";
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), this._ticker.sync((e = this._config) == null ? void 0 : e.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gestures.clear(), this._feedback.clear(), this._ticker.clear();
  }
  setConfig(e) {
    if (!e.entity) throw new Error("Entity is required");
    this._config = {
      style: "arc",
      min: 0,
      max: 100,
      auto_color: !0,
      accent: "cyan",
      ...e
    }, this._ticker.sync(this._config.secondary_info);
  }
  getCardSize() {
    return 3;
  }
  getGridOptions() {
    return { columns: 6, rows: "auto", min_columns: 6 };
  }
  static getStubConfig() {
    return {
      type: "custom:matte-gauge-card",
      entity: "sensor.ups_battery",
      name: "UPS Battery",
      icon: "mdi:battery-high",
      style: "arc",
      min: 0,
      max: 100,
      auto_color: !0,
      accent: "cyan"
    };
  }
  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          required: !0,
          selector: { entity: { domain: "sensor" } }
        },
        D(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Y("Scale & Unit", "mdi:gauge", [
          {
            name: "style",
            selector: {
              select: {
                options: [
                  { value: "arc", label: "Arc (200°)" },
                  { value: "bar", label: "Horizontal Bar" }
                ],
                mode: "dropdown"
              }
            }
          },
          D(
            { name: "min", selector: { number: { mode: "box" } } },
            { name: "max", selector: { number: { mode: "box" } } }
          ),
          { name: "unit", selector: { text: {} } }
        ]),
        Y("Appearance", "mdi:palette-outline", [
          D(
            {
              name: "accent",
              selector: {
                select: {
                  options: it,
                  mode: "dropdown"
                }
              }
            },
            { name: "auto_color", selector: { boolean: {} } }
          ),
          {
            name: "secondary_info",
            selector: {
              select: {
                options: et,
                mode: "dropdown"
              }
            }
          }
        ]),
        He()
      ],
      computeLabel: Me({
        style: "Gauge Style",
        min: "Min",
        max: "Max",
        unit: "Unit Override"
      }),
      computeHelper: Ne({
        unit: "Leave blank to use the sensor unit."
      })
    };
  }
  render() {
    var B, R, q;
    if (!this.hass || !this._config) return d``;
    const e = this.hass.states[this._config.entity];
    if (!e) return Ye(this._config.entity);
    const t = e.state === "unavailable" || e.state === "unknown", i = typeof this._config.min == "number" && !Number.isNaN(this._config.min) ? this._config.min : 0, n = typeof this._config.max == "number" && !Number.isNaN(this._config.max) ? this._config.max : 100, s = n - i, a = t ? NaN : Number(e.state), o = !Number.isNaN(a) && s > 0 ? Math.min(1, Math.max(0, (a - i) / s)) : 0, l = o * 100, h = this._config.unit ?? ((B = e == null ? void 0 : e.attributes) == null ? void 0 : B.unit_of_measurement) ?? "", m = this._config.name || ((R = e == null ? void 0 : e.attributes) == null ? void 0 : R.friendly_name) || this._config.entity, u = this._config.icon || ((q = e == null ? void 0 : e.attributes) == null ? void 0 : q.icon) || "mdi:gauge", p = si(
      e,
      this._config.thresholds,
      this._config.auto_color !== !1
    ), g = k[this._config.accent || "cyan"] || k.cyan, y = p ? { hex: p.hex, bg: p.bg, border: p.border } : g, b = t ? "Unavailable" : h ? `${e.state}${h.length <= 2 ? "" : " "}${h}` : e.state, $ = Xe(
      e,
      this._config.secondary_info,
      b
    ), v = (C) => h ? `${C}${h.length <= 2 ? "" : " "}${h}` : `${C}`, x = this._config.style === "bar" ? "bar" : "arc", A = Ns * (1 - o), E = !t && o > 0, F = w(this._config.tap_action) || w(this._config.hold_action) || w(this._config.double_tap_action) || t;
    return d`
      <div
        class="card ${F ? "interactive" : ""} ${t ? "unavailable" : ""} ${this._feedback.stateClass}"
        role=${F ? "button" : f}
        tabindex=${F ? "0" : f}
        @pointerdown=${this._gestures.onPointerDown}
        @pointermove=${this._gestures.onPointerMove}
        @pointercancel=${this._gestures.onPointerCancel}
        @pointerup=${this._gestures.onPointerUp}
        @click=${this._gestures.onClick}
        @contextmenu=${this._gestures.onContextMenu}
        @keydown=${this._gestures.onKeyDown}
      >
        ${this._feedback.renderConfirm()}
        <div class="header">
          <div
            class="icon-circle"
            style=${t ? "" : `background:${y.bg};color:${y.hex};box-shadow:0 0 14px ${y.bg};`}
          >
            <ha-icon .icon=${u}></ha-icon>
          </div>
          <div class="info">
            <div class="name" title=${m}>${m}</div>
            ${$ ? d`<div class="sub">${$}</div>` : ""}
          </div>
          ${x === "bar" ? d`
                <div class="bar-readout">
                  ${t ? d`<span class="bar-unavail">Unavailable</span>` : d`
                        <span
                          class="bar-value"
                          style="color:${I(y.hex)};"
                          >${e.state}</span
                        >
                        ${h ? d`<span class="bar-unit">${h}</span>` : ""}
                      `}
                </div>
              ` : ""}
        </div>

        ${x === "arc" ? d`
              <div class="arc-body">
                <div class="arc-wrap">
                  <svg
                    class="arc-svg"
                    viewBox="0 0 200 116"
                    aria-hidden="true"
                  >
                    ${Jt`
                      <path
                        d=${Ds}
                        fill="none"
                        stroke="var(--mm-track)"
                        stroke-width="11"
                        stroke-linecap="round"
                      />
                      <path
                        class="arc-fill"
                        d=${Ds}
                        fill="none"
                        stroke=${y.hex}
                        stroke-width="11"
                        stroke-linecap="round"
                        stroke-dasharray=${Ns}
                        stroke-dashoffset=${A}
                        style=${`opacity:${E ? 1 : 0};filter:drop-shadow(0 0 5px ${y.border}) drop-shadow(0 0 12px ${y.bg});`}
                      />
                    `}
                  </svg>
                  <div class="arc-center">
                    ${t ? d`<span class="arc-unavail">Unavailable</span>` : d`
                          <div class="arc-readout">
                            <span class="arc-value">${e.state}</span>
                            ${h ? d`<span class="arc-unit"
                                  >${h}</span
                                >` : ""}
                          </div>
                        `}
                  </div>
                </div>
                <div class="range-labels arc-range">
                  <span>${v(i)}</span>
                  <span>${v(n)}</span>
                </div>
              </div>
            ` : d`
              <div class="bar-body">
                <div class="track">
                  <div
                    class="fill"
                    style=${!t && l > 0 ? `width:${l}%;background:${y.hex};box-shadow:0 0 12px color-mix(in srgb, ${y.hex} 65%, transparent), 0 0 22px ${y.bg};` : "width:0%;background:transparent;box-shadow:none;"}
                  ></div>
                </div>
                <div class="range-labels">
                  <span>${v(i)}</span>
                  <span>${v(n)}</span>
                </div>
              </div>
            `}
      </div>
    `;
  }
};
Ii.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, Ii.styles = [
  Ee,
  me`
      .card {
        height: 100%;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: 18px;
        padding: 16px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 12px;
        cursor: default;
        user-select: none;
        outline: none;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .card.interactive {
        cursor: pointer;
      }
      .card.interactive:active {
        transform: scale(0.99);
      }
      .card.interactive:focus-visible {
        box-shadow: 0 0 0 2px var(--mm-border);
      }
      .header {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
      }
      .icon-circle {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: var(--mm-icon-bg);
        color: var(--mm-icon-color);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        --mdc-icon-size: 20px;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .info {
        flex: 1;
        min-width: 0;
      }
      .name {
        font-size: var(--mm-title-size);
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .sub {
        font-size: 12px;
        color: var(--mm-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .bar-readout {
        display: flex;
        align-items: baseline;
        gap: 3px;
        flex-shrink: 0;
        font-variant-numeric: tabular-nums;
      }
      .bar-value {
        font-size: 24px;
        font-weight: 700;
        line-height: 1;
        letter-spacing: var(--mm-display-tracking);
        color: var(--mm-text);
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .bar-unit {
        font-size: 13px;
        font-weight: 500;
        color: var(--mm-muted);
      }
      .bar-unavail {
        font-size: 13px;
        font-weight: 500;
        color: var(--mm-muted);
      }
      .bar-body {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .track {
        width: 100%;
        height: 10px;
        border-radius: 999px;
        background: var(--mm-track);
        position: relative;
        transition: background var(--mm-dur) var(--mm-ease);
      }
      .fill {
        height: 100%;
        border-radius: 999px;
        transition:
          width 0.5s var(--mm-ease),
          background var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .range-labels {
        display: flex;
        justify-content: space-between;
        font-size: 11px;
        font-weight: 500;
        color: var(--mm-subtle);
        font-variant-numeric: tabular-nums;
      }
      .arc-body {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
      }
      .arc-wrap {
        position: relative;
        width: 100%;
        max-width: 210px;
        aspect-ratio: 200 / 116;
      }
      .arc-svg {
        width: 100%;
        height: 100%;
        display: block;
        overflow: visible;
      }
      .arc-fill {
        transition:
          stroke-dashoffset 0.55s var(--mm-ease),
          stroke var(--mm-dur) var(--mm-ease),
          filter var(--mm-dur-glow) var(--mm-ease),
          opacity var(--mm-dur-fast) var(--mm-ease);
      }
      .arc-center {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-end;
        padding-bottom: 14px;
        pointer-events: none;
      }
      .arc-readout {
        display: flex;
        align-items: baseline;
        justify-content: center;
        gap: 3px;
        font-variant-numeric: tabular-nums;
      }
      .arc-value {
        font-size: 28px;
        font-weight: 700;
        line-height: 1;
        letter-spacing: var(--mm-display-tracking);
        color: var(--mm-text);
        transition: color var(--mm-dur) var(--mm-ease);
      }
      .arc-unit {
        font-size: 13px;
        font-weight: 500;
        color: var(--mm-muted);
      }
      .arc-unavail {
        font-size: 14px;
        font-weight: 500;
        color: var(--mm-muted);
      }
      .arc-range {
        width: 100%;
        max-width: 210px;
        padding: 0 10px;
        box-sizing: border-box;
      }
    `
];
let Fn = Ii;
we("matte-gauge-card", Fn);
const ot = [248, 113, 113], Et = [245, 158, 11], nr = [52, 211, 153], Hs = /* @__PURE__ */ new Set([
  "safety",
  "moisture",
  "smoke",
  "gas",
  "problem",
  "tamper",
  "battery"
]), sr = /* @__PURE__ */ new Set([
  "door",
  "window",
  "garage_door",
  "opening"
]), ar = {
  moisture: { detail: "Moisture detected", icon: "mdi:water-alert" },
  smoke: { detail: "Smoke detected", icon: "mdi:smoke-detector-alert" },
  gas: { detail: "Gas detected", icon: "mdi:gas-cylinder" },
  problem: { detail: "Problem", icon: "mdi:alert-circle" },
  safety: { detail: "Unsafe", icon: "mdi:shield-alert" },
  tamper: { detail: "Tampered", icon: "mdi:shield-alert-outline" },
  battery: { detail: "Low battery", icon: "mdi:battery-alert" },
  door: { detail: "Open", icon: "mdi:door-open" },
  window: { detail: "Open", icon: "mdi:window-open" },
  garage_door: { detail: "Open", icon: "mdi:garage-open" },
  opening: { detail: "Open", icon: "mdi:door-open" }
}, Bi = class Bi extends ge {
  constructor() {
    super(...arguments), this._gestures = /* @__PURE__ */ new Map(), this._feedback = new Pe(this);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gestures.forEach((e) => e.clear()), this._gestures.clear(), this._feedback.clear();
  }
  setConfig(e) {
    this._config = {
      title: "Needs Attention",
      battery_threshold: 25,
      co2_threshold: 1e3,
      include_unavailable: !0,
      hide_when_empty: !1,
      columns: 2,
      ...e,
      entities: Array.isArray(e.entities) ? e.entities : [],
      rules: Array.isArray(e.rules) ? e.rules : []
    };
  }
  getCardSize() {
    return 2;
  }
  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 6 };
  }
  static getStubConfig() {
    return {
      type: "custom:matte-attention-card",
      title: "Needs Attention",
      entities: [
        "lock.front_door",
        "binary_sensor.front_door_contact",
        "sensor.living_room_airq_co2"
      ],
      battery_threshold: 25,
      co2_threshold: 1e3,
      include_unavailable: !0,
      hide_when_empty: !1,
      columns: 2
    };
  }
  static getConfigForm() {
    return {
      schema: [
        { name: "title", selector: { text: {} } },
        {
          name: "entities",
          required: !0,
          selector: { entity: { multiple: !0 } }
        },
        Y("Thresholds & Filtering", "mdi:alert-outline", [
          D(
            {
              name: "battery_threshold",
              selector: { number: { min: 1, max: 95, mode: "box" } }
            },
            {
              name: "co2_threshold",
              selector: { number: { min: 400, max: 5e3, mode: "box" } }
            }
          ),
          D(
            { name: "include_unavailable", selector: { boolean: {} } },
            { name: "hide_when_empty", selector: { boolean: {} } }
          )
        ]),
        Y("Appearance", "mdi:palette-outline", [
          {
            name: "columns",
            selector: {
              select: {
                options: [
                  { value: 1, label: "1 Column" },
                  { value: 2, label: "2 Columns" }
                ],
                mode: "dropdown"
              }
            }
          }
        ]),
        He()
      ],
      computeLabel: Me({
        title: "Title",
        entities: "Monitored Entities",
        battery_threshold: "Battery Threshold (%)",
        co2_threshold: "CO₂ Threshold (ppm)",
        include_unavailable: "Include Unavailable",
        hide_when_empty: "Hide When Empty",
        columns: "Columns"
      }),
      computeHelper: Ne({
        battery_threshold: "Flags battery sensors at or below this level.",
        co2_threshold: "Flags CO₂ sensors at or above this level.",
        hide_when_empty: "Collapses the card completely when there are no alerts."
      })
    };
  }
  _getGesture(e) {
    let t = this._gestures.get(e);
    return t || (t = new Ae({
      onTap: () => {
        var i;
        !this.hass || !this._config || (w(this._config.tap_action) ? N(
          this,
          this.hass,
          this._config.tap_action,
          e,
          "light",
          this._feedback.actionCallbacks
        ) : ((i = this.hass.states[e]) == null ? void 0 : i.state) === "unavailable" && N(this, this.hass, { action: "more-info" }, e, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || N(
          this,
          this.hass,
          this._config.hold_action,
          e,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || N(
          this,
          this.hass,
          this._config.double_tap_action,
          e,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => {
        var i, n, s;
        return w((i = this._config) == null ? void 0 : i.tap_action) || ((s = (n = this.hass) == null ? void 0 : n.states[e]) == null ? void 0 : s.state) === "unavailable";
      },
      hasHold: () => {
        var i;
        return w((i = this._config) == null ? void 0 : i.hold_action);
      },
      hasDoubleTap: () => {
        var i;
        return w((i = this._config) == null ? void 0 : i.double_tap_action);
      }
    }), this._gestures.set(e, t)), t;
  }
  _matchCustomRule(e, t) {
    const i = Number(e.state), n = e.state !== "" && !Number.isNaN(i), s = e.attributes.friendly_name || e.entity_id, a = e.attributes.unit_of_measurement || "";
    for (const r of t) {
      const o = r.below !== void 0 && n && i < r.below, l = r.above !== void 0 && n && i > r.above, h = r.state !== void 0 && e.state === r.state;
      if (o || l || h) {
        const m = vi(r.color, Et), u = m[0] === ot[0] && m[1] === ot[1] && m[2] === ot[2], p = n ? `${e.state}${a ? ` ${a}` : ""}` : e.state;
        return {
          entityId: e.entity_id,
          name: s,
          detail: r.label || p,
          icon: r.icon || e.attributes.icon || "mdi:alert-circle-outline",
          rgb: m,
          priority: u ? 0 : 1,
          unavailable: e.state === "unavailable"
        };
      }
    }
    return null;
  }
  _evaluateEntity(e, t, i) {
    var u;
    const n = this._matchCustomRule(e, t);
    if (n) return n;
    const s = e.attributes.friendly_name || e.entity_id, a = this._config.include_unavailable !== !1;
    if (e.state === "unavailable")
      return a ? {
        entityId: e.entity_id,
        name: s,
        detail: "Unavailable",
        icon: e.attributes.icon || "mdi:alert-circle-outline",
        rgb: Et,
        priority: 2,
        unavailable: !0
      } : null;
    if (!i) return null;
    const r = e.entity_id.split(".")[0], o = String(((u = e.attributes) == null ? void 0 : u.device_class) || "").toLowerCase(), l = e.entity_id.toLowerCase(), h = e.state.toLowerCase();
    if (r === "lock" && (h === "unlocked" || h === "jammed")) {
      const p = h === "jammed";
      return {
        entityId: e.entity_id,
        name: s,
        detail: p ? "Jammed" : "Unlocked",
        icon: e.attributes.icon || (p ? "mdi:lock-alert" : "mdi:lock-open-variant"),
        rgb: ot,
        priority: 0,
        unavailable: !1
      };
    }
    if (r === "alarm_control_panel" && h === "triggered")
      return {
        entityId: e.entity_id,
        name: s,
        detail: "Triggered",
        icon: e.attributes.icon || "mdi:alarm-light",
        rgb: ot,
        priority: 0,
        unavailable: !1
      };
    if (r === "vacuum" && h === "error")
      return {
        entityId: e.entity_id,
        name: s,
        detail: "Error",
        icon: e.attributes.icon || "mdi:robot-vacuum-alert",
        rgb: ot,
        priority: 0,
        unavailable: !1
      };
    const m = r === "binary_sensor" && (Hs.has(o) || sr.has(o));
    if ((r === "cover" || m) && (h === "on" || h === "open")) {
      const p = r === "binary_sensor" && Hs.has(o), g = ar[o] ?? {
        detail: "Open",
        icon: r === "cover" ? "mdi:blinds-open" : "mdi:alert-circle"
      };
      return {
        entityId: e.entity_id,
        name: s,
        detail: g.detail,
        icon: e.attributes.icon || g.icon,
        rgb: p ? ot : Et,
        priority: p ? 0 : 1,
        unavailable: !1
      };
    }
    if (r !== "binary_sensor") {
      const p = Number(e.state), g = e.state !== "" && !Number.isNaN(p);
      if (g && (o === "battery" || l.includes("battery") || l.includes("charge_level"))) {
        const y = this._config.battery_threshold ?? 25;
        if (p <= y) {
          const b = p <= 15;
          return {
            entityId: e.entity_id,
            name: s,
            detail: `Low battery (${Math.round(p)}%)`,
            icon: e.attributes.icon || (b ? "mdi:battery-alert" : "mdi:battery-20"),
            rgb: b ? ot : Et,
            priority: b ? 0 : 1,
            unavailable: !1
          };
        }
      }
      if (g && (o === "carbon_dioxide" || l.includes("co2"))) {
        const y = this._config.co2_threshold ?? 1e3;
        if (p >= y) {
          const b = p >= 1400;
          return {
            entityId: e.entity_id,
            name: s,
            detail: `CO₂ ${Math.round(p)} ppm`,
            icon: e.attributes.icon || "mdi:molecule-co2",
            rgb: b ? ot : Et,
            priority: b ? 0 : 1,
            unavailable: !1
          };
        }
      }
    }
    return null;
  }
  _collectAlerts() {
    const e = new Set(this._config.entities || []), t = /* @__PURE__ */ new Map();
    for (const a of this._config.rules || []) {
      if (!(a != null && a.entity)) continue;
      const r = t.get(a.entity);
      r ? r.push(a) : t.set(a.entity, [a]);
    }
    const i = [], n = /* @__PURE__ */ new Set();
    for (const a of this._config.entities || [])
      a && !n.has(a) && (n.add(a), i.push(a));
    for (const a of t.keys())
      n.has(a) || (n.add(a), i.push(a));
    const s = [];
    for (const a of i) {
      const r = this.hass.states[a];
      if (!r) continue;
      const o = this._evaluateEntity(
        r,
        t.get(a) ?? [],
        e.has(a)
      );
      o && s.push(o);
    }
    return s.sort((a, r) => a.priority - r.priority), s;
  }
  _renderAlertTile(e) {
    const t = this._getGesture(e.entityId), i = w(this._config.tap_action) || w(this._config.hold_action) || w(this._config.double_tap_action) || e.unavailable, n = Z(e.rgb), s = e.unavailable ? `border-color:${_(e.rgb, 0.28)};background:color-mix(in srgb, ${n} 4%, var(--mm-bg-inner));` : `border-color:${_(e.rgb, 0.4)};background:color-mix(in srgb, ${n} 7%, var(--mm-bg-inner));box-shadow:0 0 14px ${_(e.rgb, 0.14)};`, a = e.unavailable ? `background:${_(e.rgb, 0.14)};color:${n};` : `background:${_(e.rgb, 0.18)};color:${n};box-shadow:0 0 12px ${_(e.rgb, 0.24)};`;
    return d`
      <div
        class="tile ${i ? "interactive" : ""} ${e.unavailable ? "unavailable" : ""}"
        role=${i ? "button" : f}
        tabindex=${i ? "0" : f}
        style=${s}
        @pointerdown=${t.onPointerDown}
        @pointermove=${t.onPointerMove}
        @pointerup=${t.onPointerUp}
        @pointercancel=${t.onPointerCancel}
        @click=${t.onClick}
        @contextmenu=${t.onContextMenu}
        @keydown=${t.onKeyDown}
      >
        <div class="icon-circle" style=${a}>
          <ha-icon .icon=${e.icon}></ha-icon>
        </div>
        <div class="text">
          <div class="name" title=${e.name}>${e.name}</div>
          <div
            class="detail"
            title=${e.detail}
            style=${e.unavailable ? "" : `color:${I(n)};`}
          >
            ${e.detail}
          </div>
        </div>
      </div>
    `;
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const e = this._collectAlerts(), t = this._config.title || "Needs Attention";
    if (e.length === 0) {
      if (this._config.hide_when_empty)
        return this.toggleAttribute("hidden", !0), d``;
      this.toggleAttribute("hidden", !1);
      const r = k.green;
      return d`
        <div class="card empty">
          <div
            class="icon-circle"
            style="background:${r.bg};color:${r.hex};box-shadow:0 0 14px ${_(nr, 0.22)};"
          >
            <ha-icon icon="mdi:check-circle-outline"></ha-icon>
          </div>
          <div class="text">
            <div class="name">${t}</div>
            <div class="detail" style="color:${I(r.hex)};">All clear</div>
          </div>
        </div>
      `;
    }
    this.toggleAttribute("hidden", !1);
    const n = e.some((r) => r.priority === 0) ? ot : Et, s = Z(n), a = Number(this._config.columns) === 1 ? 1 : 2;
    return d`
      <div class="card ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div class="header">
          <div class="title" title=${t}>${t}</div>
          <div
            class="count-badge tabular"
            style="background:${_(n, 0.18)};color:${I(s)};border-color:${_(n, 0.42)};box-shadow:0 0 12px ${_(n, 0.22)};"
          >
            ${e.length}
          </div>
        </div>
        <div
          class="grid"
          style="grid-template-columns: repeat(${a}, minmax(0, 1fr));"
        >
          ${e.map((r) => this._renderAlertTile(r))}
        </div>
      </div>
    `;
  }
};
Bi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, Bi.styles = [
  Ee,
  me`
      :host([hidden]) {
        display: none !important;
      }
      .card {
        height: 100%;
        box-sizing: border-box;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: 18px;
        padding: 14px 16px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .card.empty {
        padding: 12px 16px;
        border-radius: 18px;
        flex-direction: row;
        align-items: center;
        gap: 12px;
      }
      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .title {
        font-size: var(--mm-title-size);
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.25;
      }
      .count-badge {
        min-width: 24px;
        height: 24px;
        padding: 0 8px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 700;
        line-height: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        box-sizing: border-box;
        border: 1px solid transparent;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .grid {
        display: grid;
        gap: 8px;
        align-content: start;
      }
      .tile {
        min-width: 0;
        box-sizing: border-box;
        padding: 8px 12px;
        border-radius: var(--mm-radius-tile);
        border: 1px solid var(--mm-border);
        background: var(--mm-bg-inner);
        display: flex;
        align-items: center;
        gap: 10px;
        cursor: default;
        user-select: none;
        outline: none;
        transition:
          background var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .tile.interactive {
        cursor: pointer;
      }
      .tile.interactive:focus-visible {
        box-shadow: 0 0 0 2px var(--mm-border);
      }
      .tile.interactive:active {
        transform: scale(0.98);
      }
      .icon-circle {
        width: 34px;
        height: 34px;
        flex-shrink: 0;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--mm-icon-bg);
        color: var(--mm-icon-color);
        --mdc-icon-size: 18px;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
      }
      .card.empty .icon-circle {
        width: 36px;
        height: 36px;
        --mdc-icon-size: 20px;
      }
      .text {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .name {
        font-size: 13px;
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.25;
      }
      .detail {
        font-size: 12px;
        color: var(--mm-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.2;
        transition: color var(--mm-dur) var(--mm-ease);
      }
    `
];
let Ln = Bi;
we("matte-attention-card", Ln);
window.customCards = window.customCards || [];
window.customCards.push(
  { type: "matte-room-card", name: "Matte Room Card", description: "Minimalist room tile with sensors, badge & navigation.", preview: !0 },
  { type: "matte-control-tile", name: "Matte Control Tile", description: "Compact toggle tile for lights, media, switches & locks.", preview: !0 },
  { type: "matte-timer-card", name: "Matte Timer Card", description: "Dialog card for scheduling HVAC actions with delay, mode, temperature & fan settings.", preview: !0 },
  { type: "matte-pill-bar", name: "Matte Pill Bar", description: "Horizontal status, sensor & scene pills.", preview: !0 },
  { type: "matte-summary-bar", name: "Matte Summary Bar", description: "4-column hairline-divided home metrics bar.", preview: !0 },
  { type: "matte-climate-card", name: "Matte Climate Card", description: "Glowing temp slider with current temp marker, HVAC modes, preset & fan speed pills.", preview: !0 },
  { type: "matte-water-heater-card", name: "Matte Water Heater Card", description: "Glowing boiler temp slider with current temp marker, power status & 2×2 switches.", preview: !0 },
  { type: "matte-light-card", name: "Matte Light Card", description: "Toggleable light card with glowing brightness slider, color temp & optional color swatches/picker.", preview: !0 },
  { type: "matte-appliance-card", name: "Matte Appliance Card", description: "Progress bar & status pills for Washer, Dryer, Dishwasher & UPS.", preview: !0 },
  { type: "matte-trend-card", name: "Matte 24h Trend Card", description: "Luminous glowing dual-line sparkline with live dot legend.", preview: !0 },
  { type: "matte-vacuum-card", name: "Matte Vacuum Card", description: "Robot vacuum controls, battery badge, telemetry, collapsible map & suction/mop/shortcut pills.", preview: !0 },
  { type: "matte-media-player-card", name: "Matte Media Player Card", description: "Album artwork, playback controls, glowing volume slider & source pills.", preview: !0 },
  { type: "matte-cover-card", name: "Matte Cover Card", description: "Blinds, curtains, shutters & garage doors with glowing position/tilt sliders.", preview: !0 },
  { type: "matte-fan-card", name: "Matte Fan Card", description: "Spinning fan toggle with glowing speed slider, oscillate, direction & presets.", preview: !0 },
  { type: "matte-weather-card", name: "Matte Weather Card", description: "Condition-tinted weather header, hairline metrics strip & daily/hourly forecast.", preview: !0 },
  { type: "matte-alarm-card", name: "Matte Alarm Card", description: "Alarm panel with glowing shield status, arm modes & inline PIN keypad.", preview: !0 },
  { type: "matte-gauge-card", name: "Matte Gauge Card", description: "Glowing arc or bar hero sensor gauge with auto/custom severity thresholds.", preview: !0 },
  { type: "matte-attention-card", name: "Matte Attention Card", description: "Auto-surfacing alert grid for low batteries, open doors, high CO₂ & unavailable entities.", preview: !0 }
);
window.customBadges = window.customBadges || [];
window.customBadges.push({
  type: "matte-pill-badge",
  name: "Matte Pill Badge",
  description: "Standalone matte pill badge for Home Assistant dashboard header badges.",
  preview: !0
});
