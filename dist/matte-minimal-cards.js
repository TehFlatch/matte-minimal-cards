/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const si = globalThis, Cn = si.ShadowRoot && (si.ShadyCSS === void 0 || si.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, An = Symbol(), zn = /* @__PURE__ */ new WeakMap();
let ya = class {
  constructor(e, t, i) {
    if (this._$cssResult$ = !0, i !== An) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Cn && e === void 0) {
      const i = t !== void 0 && t.length === 1;
      i && (e = zn.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && zn.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Ia = (r) => new ya(typeof r == "string" ? r : r + "", void 0, An), ce = (r, ...e) => {
  const t = r.length === 1 ? r[0] : e.reduce((i, n, a) => i + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + r[a + 1], r[0]);
  return new ya(t, r, An);
}, Ka = (r, e) => {
  if (Cn) r.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const i = document.createElement("style"), n = si.litNonce;
    n !== void 0 && i.setAttribute("nonce", n), i.textContent = t.cssText, r.appendChild(i);
  }
}, On = Cn ? (r) => r : (r) => r instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const i of e.cssRules) t += i.cssText;
  return Ia(t);
})(r) : r;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: ja, defineProperty: qa, getOwnPropertyDescriptor: Va, getOwnPropertyNames: Ga, getOwnPropertySymbols: Xa, getPrototypeOf: Ya } = Object, rt = globalThis, Hn = rt.trustedTypes, Wa = Hn ? Hn.emptyScript : "", Fi = rt.reactiveElementPolyfillSupport, Ft = (r, e) => r, Yi = { toAttribute(r, e) {
  switch (e) {
    case Boolean:
      r = r ? Wa : null;
      break;
    case Object:
    case Array:
      r = r == null ? r : JSON.stringify(r);
  }
  return r;
}, fromAttribute(r, e) {
  let t = r;
  switch (e) {
    case Boolean:
      t = r !== null;
      break;
    case Number:
      t = r === null ? null : Number(r);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(r);
      } catch {
        t = null;
      }
  }
  return t;
} }, xa = (r, e) => !ja(r, e), Fn = { attribute: !0, type: String, converter: Yi, reflect: !1, useDefault: !1, hasChanged: xa };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), rt.litPropertyMetadata ?? (rt.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let bt = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = Fn) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const i = Symbol(), n = this.getPropertyDescriptor(e, i, t);
      n !== void 0 && qa(this.prototype, e, n);
    }
  }
  static getPropertyDescriptor(e, t, i) {
    const { get: n, set: a } = Va(this.prototype, e) ?? { get() {
      return this[t];
    }, set(o) {
      this[t] = o;
    } };
    return { get: n, set(o) {
      const c = n == null ? void 0 : n.call(this);
      a == null || a.call(this, o), this.requestUpdate(e, c, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Fn;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Ft("elementProperties"))) return;
    const e = Ya(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Ft("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Ft("properties"))) {
      const t = this.properties, i = [...Ga(t), ...Xa(t)];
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
      for (const n of i) t.unshift(On(n));
    } else e !== void 0 && t.push(On(e));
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
    return Ka(e, this.constructor.elementStyles), e;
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
    var a;
    const i = this.constructor.elementProperties.get(e), n = this.constructor._$Eu(e, i);
    if (n !== void 0 && i.reflect === !0) {
      const o = (((a = i.converter) == null ? void 0 : a.toAttribute) !== void 0 ? i.converter : Yi).toAttribute(t, i.type);
      this._$Em = e, o == null ? this.removeAttribute(n) : this.setAttribute(n, o), this._$Em = null;
    }
  }
  _$AK(e, t) {
    var a, o;
    const i = this.constructor, n = i._$Eh.get(e);
    if (n !== void 0 && this._$Em !== n) {
      const c = i.getPropertyOptions(n), s = typeof c.converter == "function" ? { fromAttribute: c.converter } : ((a = c.converter) == null ? void 0 : a.fromAttribute) !== void 0 ? c.converter : Yi;
      this._$Em = n;
      const l = s.fromAttribute(t, c.type);
      this[n] = l ?? ((o = this._$Ej) == null ? void 0 : o.get(n)) ?? l, this._$Em = null;
    }
  }
  requestUpdate(e, t, i, n = !1, a) {
    var o;
    if (e !== void 0) {
      const c = this.constructor;
      if (n === !1 && (a = this[e]), i ?? (i = c.getPropertyOptions(e)), !((i.hasChanged ?? xa)(a, t) || i.useDefault && i.reflect && a === ((o = this._$Ej) == null ? void 0 : o.get(e)) && !this.hasAttribute(c._$Eu(e, i)))) return;
      this.C(e, t, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: i, reflect: n, wrapped: a }, o) {
    i && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(e) && (this._$Ej.set(e, o ?? t ?? this[e]), a !== !0 || o !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (t = void 0), this._$AL.set(e, t)), n === !0 && this._$Em !== e && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(e));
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
        for (const [a, o] of this._$Ep) this[a] = o;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [a, o] of n) {
        const { wrapped: c } = o, s = this[a];
        c !== !0 || this._$AL.has(a) || s === void 0 || this.C(a, void 0, o, s);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), (i = this._$EO) == null || i.forEach((n) => {
        var a;
        return (a = n.hostUpdate) == null ? void 0 : a.call(n);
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
bt.elementStyles = [], bt.shadowRootOptions = { mode: "open" }, bt[Ft("elementProperties")] = /* @__PURE__ */ new Map(), bt[Ft("finalized")] = /* @__PURE__ */ new Map(), Fi == null || Fi({ ReactiveElement: bt }), (rt.reactiveElementVersions ?? (rt.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Lt = globalThis, Ln = (r) => r, ci = Lt.trustedTypes, Bn = ci ? ci.createPolicy("lit-html", { createHTML: (r) => r }) : void 0, wa = "$lit$", st = `lit$${Math.random().toFixed(9).slice(2)}$`, $a = "?" + st, Za = `<${$a}>`, pt = document, Bt = () => pt.createComment(""), Ut = (r) => r === null || typeof r != "object" && typeof r != "function", Pn = Array.isArray, Ja = (r) => Pn(r) || typeof (r == null ? void 0 : r[Symbol.iterator]) == "function", Li = `[ 	
\f\r]`, Et = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Un = /-->/g, In = />/g, lt = RegExp(`>|${Li}(?:([^\\s"'>=/]+)(${Li}*=${Li}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Kn = /'/g, jn = /"/g, ka = /^(?:script|style|textarea|title)$/i, Sa = (r) => (e, ...t) => ({ _$litType$: r, strings: e, values: t }), d = Sa(1), It = Sa(2), yt = Symbol.for("lit-noChange"), f = Symbol.for("lit-nothing"), qn = /* @__PURE__ */ new WeakMap(), ht = pt.createTreeWalker(pt, 129);
function Ta(r, e) {
  if (!Pn(r) || !r.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Bn !== void 0 ? Bn.createHTML(e) : e;
}
const Qa = (r, e) => {
  const t = r.length - 1, i = [];
  let n, a = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = Et;
  for (let c = 0; c < t; c++) {
    const s = r[c];
    let l, h, m = -1, g = 0;
    for (; g < s.length && (o.lastIndex = g, h = o.exec(s), h !== null); ) g = o.lastIndex, o === Et ? h[1] === "!--" ? o = Un : h[1] !== void 0 ? o = In : h[2] !== void 0 ? (ka.test(h[2]) && (n = RegExp("</" + h[2], "g")), o = lt) : h[3] !== void 0 && (o = lt) : o === lt ? h[0] === ">" ? (o = n ?? Et, m = -1) : h[1] === void 0 ? m = -2 : (m = o.lastIndex - h[2].length, l = h[1], o = h[3] === void 0 ? lt : h[3] === '"' ? jn : Kn) : o === jn || o === Kn ? o = lt : o === Un || o === In ? o = Et : (o = lt, n = void 0);
    const u = o === lt && r[c + 1].startsWith("/>") ? " " : "";
    a += o === Et ? s + Za : m >= 0 ? (i.push(l), s.slice(0, m) + wa + s.slice(m) + st + u) : s + st + (m === -2 ? c : u);
  }
  return [Ta(r, a + (r[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class Kt {
  constructor({ strings: e, _$litType$: t }, i) {
    let n;
    this.parts = [];
    let a = 0, o = 0;
    const c = e.length - 1, s = this.parts, [l, h] = Qa(e, t);
    if (this.el = Kt.createElement(l, i), ht.currentNode = this.el.content, t === 2 || t === 3) {
      const m = this.el.content.firstChild;
      m.replaceWith(...m.childNodes);
    }
    for (; (n = ht.nextNode()) !== null && s.length < c; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const m of n.getAttributeNames()) if (m.endsWith(wa)) {
          const g = h[o++], u = n.getAttribute(m).split(st), _ = /([.?@])?(.*)/.exec(g);
          s.push({ type: 1, index: a, name: _[2], strings: u, ctor: _[1] === "." ? to : _[1] === "?" ? io : _[1] === "@" ? no : Ni }), n.removeAttribute(m);
        } else m.startsWith(st) && (s.push({ type: 6, index: a }), n.removeAttribute(m));
        if (ka.test(n.tagName)) {
          const m = n.textContent.split(st), g = m.length - 1;
          if (g > 0) {
            n.textContent = ci ? ci.emptyScript : "";
            for (let u = 0; u < g; u++) n.append(m[u], Bt()), ht.nextNode(), s.push({ type: 2, index: ++a });
            n.append(m[g], Bt());
          }
        }
      } else if (n.nodeType === 8) if (n.data === $a) s.push({ type: 2, index: a });
      else {
        let m = -1;
        for (; (m = n.data.indexOf(st, m + 1)) !== -1; ) s.push({ type: 7, index: a }), m += st.length - 1;
      }
      a++;
    }
  }
  static createElement(e, t) {
    const i = pt.createElement("template");
    return i.innerHTML = e, i;
  }
}
function xt(r, e, t = r, i) {
  var o, c;
  if (e === yt) return e;
  let n = i !== void 0 ? (o = t._$Co) == null ? void 0 : o[i] : t._$Cl;
  const a = Ut(e) ? void 0 : e._$litDirective$;
  return (n == null ? void 0 : n.constructor) !== a && ((c = n == null ? void 0 : n._$AO) == null || c.call(n, !1), a === void 0 ? n = void 0 : (n = new a(r), n._$AT(r, t, i)), i !== void 0 ? (t._$Co ?? (t._$Co = []))[i] = n : t._$Cl = n), n !== void 0 && (e = xt(r, n._$AS(r, e.values), n, i)), e;
}
class eo {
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
    const { el: { content: t }, parts: i } = this._$AD, n = ((e == null ? void 0 : e.creationScope) ?? pt).importNode(t, !0);
    ht.currentNode = n;
    let a = ht.nextNode(), o = 0, c = 0, s = i[0];
    for (; s !== void 0; ) {
      if (o === s.index) {
        let l;
        s.type === 2 ? l = new Vt(a, a.nextSibling, this, e) : s.type === 1 ? l = new s.ctor(a, s.name, s.strings, this, e) : s.type === 6 && (l = new ao(a, this, e)), this._$AV.push(l), s = i[++c];
      }
      o !== (s == null ? void 0 : s.index) && (a = ht.nextNode(), o++);
    }
    return ht.currentNode = pt, n;
  }
  p(e) {
    let t = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, t), t += i.strings.length - 2) : i._$AI(e[t])), t++;
  }
}
class Vt {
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
    e = xt(this, e, t), Ut(e) ? e === f || e == null || e === "" ? (this._$AH !== f && this._$AR(), this._$AH = f) : e !== this._$AH && e !== yt && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Ja(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== f && Ut(this._$AH) ? this._$AA.nextSibling.data = e : this.T(pt.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var a;
    const { values: t, _$litType$: i } = e, n = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = Kt.createElement(Ta(i.h, i.h[0]), this.options)), i);
    if (((a = this._$AH) == null ? void 0 : a._$AD) === n) this._$AH.p(t);
    else {
      const o = new eo(n, this), c = o.u(this.options);
      o.p(t), this.T(c), this._$AH = o;
    }
  }
  _$AC(e) {
    let t = qn.get(e.strings);
    return t === void 0 && qn.set(e.strings, t = new Kt(e)), t;
  }
  k(e) {
    Pn(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let i, n = 0;
    for (const a of e) n === t.length ? t.push(i = new Vt(this.O(Bt()), this.O(Bt()), this, this.options)) : i = t[n], i._$AI(a), n++;
    n < t.length && (this._$AR(i && i._$AB.nextSibling, n), t.length = n);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, t); e !== this._$AB; ) {
      const n = Ln(e).nextSibling;
      Ln(e).remove(), e = n;
    }
  }
  setConnected(e) {
    var t;
    this._$AM === void 0 && (this._$Cv = e, (t = this._$AP) == null || t.call(this, e));
  }
}
class Ni {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, i, n, a) {
    this.type = 1, this._$AH = f, this._$AN = void 0, this.element = e, this.name = t, this._$AM = n, this.options = a, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = f;
  }
  _$AI(e, t = this, i, n) {
    const a = this.strings;
    let o = !1;
    if (a === void 0) e = xt(this, e, t, 0), o = !Ut(e) || e !== this._$AH && e !== yt, o && (this._$AH = e);
    else {
      const c = e;
      let s, l;
      for (e = a[0], s = 0; s < a.length - 1; s++) l = xt(this, c[i + s], t, s), l === yt && (l = this._$AH[s]), o || (o = !Ut(l) || l !== this._$AH[s]), l === f ? e = f : e !== f && (e += (l ?? "") + a[s + 1]), this._$AH[s] = l;
    }
    o && !n && this.j(e);
  }
  j(e) {
    e === f ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class to extends Ni {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === f ? void 0 : e;
  }
}
class io extends Ni {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== f);
  }
}
class no extends Ni {
  constructor(e, t, i, n, a) {
    super(e, t, i, n, a), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = xt(this, e, t, 0) ?? f) === yt) return;
    const i = this._$AH, n = e === f && i !== f || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, a = e !== f && (i === f || n);
    n && this.element.removeEventListener(this.name, this, i), a && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var t;
    typeof this._$AH == "function" ? this._$AH.call(((t = this.options) == null ? void 0 : t.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class ao {
  constructor(e, t, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    xt(this, e);
  }
}
const Bi = Lt.litHtmlPolyfillSupport;
Bi == null || Bi(Kt, Vt), (Lt.litHtmlVersions ?? (Lt.litHtmlVersions = [])).push("3.3.3");
const oo = (r, e, t) => {
  const i = (t == null ? void 0 : t.renderBefore) ?? e;
  let n = i._$litPart$;
  if (n === void 0) {
    const a = (t == null ? void 0 : t.renderBefore) ?? null;
    i._$litPart$ = n = new Vt(e.insertBefore(Bt(), a), a, void 0, t ?? {});
  }
  return n._$AI(r), n;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const mt = globalThis;
class ue extends bt {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = oo(t, this.renderRoot, this.renderOptions);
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
    return yt;
  }
}
var va;
ue._$litElement$ = !0, ue.finalized = !0, (va = mt.litElementHydrateSupport) == null || va.call(mt, { LitElement: ue });
const Ui = mt.litElementPolyfillSupport;
Ui == null || Ui({ LitElement: ue });
(mt.litElementVersions ?? (mt.litElementVersions = [])).push("4.2.2");
const Ae = ce`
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
function Ue(r, e) {
  r.dispatchEvent(
    new CustomEvent("hass-more-info", {
      bubbles: !0,
      composed: !0,
      detail: { entityId: e }
    })
  );
}
function so(r) {
  const e = r == null ? void 0 : r.trim();
  if (!e) return;
  let t = e;
  t.startsWith("/") || (t = `/${window.location.pathname.split("/").filter(Boolean)[0] || "lovelace"}/${t}`), history.pushState(null, "", t), window.dispatchEvent(new CustomEvent("location-changed", { bubbles: !0, composed: !0 }));
}
const $ = {
  amber: { hex: "#F59E0B", bg: "rgba(245, 158, 11, 0.18)", border: "rgba(245, 158, 11, 0.40)" },
  blue: { hex: "#60A5FA", bg: "rgba(96, 165, 250, 0.18)", border: "rgba(96, 165, 250, 0.45)" },
  cyan: { hex: "#38BDF8", bg: "rgba(56, 189, 248, 0.18)", border: "rgba(56, 189, 248, 0.45)" },
  green: { hex: "#34D399", bg: "rgba(52, 211, 153, 0.16)", border: "rgba(52, 211, 153, 0.40)" },
  red: { hex: "#F87171", bg: "rgba(248, 113, 113, 0.18)", border: "rgba(248, 113, 113, 0.45)" }
};
function je(r) {
  return Math.min(255, Math.max(0, Math.round(r)));
}
function re(r, e) {
  if (Array.isArray(r) && r.length >= 3) {
    const [t, i, n] = r.map(Number);
    if (![t, i, n].some(Number.isNaN))
      return [je(t), je(i), je(n)];
  }
  if (typeof r == "string") {
    const t = r.trim(), i = /^#([0-9a-f]{3})$/i.exec(t);
    if (i) {
      const [o, c, s] = i[1].split("").map((l) => parseInt(l + l, 16));
      return [o, c, s];
    }
    const n = /^#([0-9a-f]{6})$/i.exec(t);
    if (n) {
      const o = n[1];
      return [
        parseInt(o.slice(0, 2), 16),
        parseInt(o.slice(2, 4), 16),
        parseInt(o.slice(4, 6), 16)
      ];
    }
    const a = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(t);
    if (a)
      return [
        je(Number(a[1])),
        je(Number(a[2])),
        je(Number(a[3]))
      ];
  }
  return e;
}
function X([r, e, t]) {
  const i = (n) => je(n).toString(16).padStart(2, "0");
  return `#${i(r)}${i(e)}${i(t)}`;
}
function p([r, e, t], i) {
  return `rgba(${je(r)}, ${je(e)}, ${je(t)}, ${i})`;
}
function ut(r, e, t) {
  const i = Math.min(1, Math.max(0, t));
  return [
    je(r[0] + (e[0] - r[0]) * i),
    je(r[1] + (e[1] - r[1]) * i),
    je(r[2] + (e[2] - r[2]) * i)
  ];
}
function We(r, e = 16) {
  const t = Math.min(100, Math.max(0, r)), n = e / 2 - e * t / 100;
  return n >= 0 ? `calc(${t.toFixed(2)}% + ${n.toFixed(2)}px)` : `calc(${t.toFixed(2)}% - ${Math.abs(n).toFixed(2)}px)`;
}
function jt(r) {
  const e = Math.min(100, Math.max(0, r));
  return `--mm-bubble-left:${e.toFixed(2)}%;--mm-bubble-x:-${e.toFixed(2)}%;`;
}
function Vn(r, e) {
  const t = e || X(r);
  return `border-color:${p(r, 0.42)};background:color-mix(in srgb, ${t} 6%, var(--mm-bg));box-shadow:0 0 18px ${p(r, 0.16)};`;
}
function B(r) {
  return `color-mix(in srgb, ${r} 82%, var(--mm-text))`;
}
function L(r, e = "light") {
  r.dispatchEvent(
    new CustomEvent("haptic", {
      bubbles: !0,
      composed: !0,
      detail: e
    })
  );
}
function Gn(r) {
  if (!r) return "";
  const e = Date.parse(r);
  if (Number.isNaN(e)) return "";
  const t = Math.max(0, Math.floor((Date.now() - e) / 1e3));
  if (t < 10) return "Just now";
  if (t < 60) return `${t}s ago`;
  const i = Math.floor(t / 60);
  if (i < 60) return `${i}m ago`;
  const n = Math.floor(i / 60);
  return n < 24 ? `${n}h ago` : `${Math.floor(n / 24)}d ago`;
}
function qe(r, e, t) {
  return e === "none" ? "" : e === "last-changed" ? Gn(r == null ? void 0 : r.last_changed) || t : e === "last-updated" && Gn(r == null ? void 0 : r.last_updated) || t;
}
function Ca(r, e) {
  const t = e.split(".")[0], i = r.states[e];
  if (t === "lock") {
    const n = (i == null ? void 0 : i.state) === "locked" ? "unlock" : "lock";
    return r.callService("lock", n, { entity_id: e });
  }
  if (t === "cover")
    return r.callService("cover", "toggle", { entity_id: e });
  if (t === "vacuum") {
    const n = (i == null ? void 0 : i.state) === "cleaning" || (i == null ? void 0 : i.state) === "returning";
    return r.callService("vacuum", n ? "return_to_base" : "start", {
      entity_id: e
    });
  }
  if (t === "scene" || t === "script")
    return r.callService(t, "turn_on", { entity_id: e });
  if (t === "button" || t === "input_button")
    return r.callService(t, "press", { entity_id: e });
  if (t === "climate" || t === "water_heater") {
    const n = !i || i.state === "off";
    return r.callService(t, n ? "turn_on" : "turn_off", {
      entity_id: e
    });
  }
  return ["light", "switch", "fan", "input_boolean", "media_player"].includes(t) ? r.callService(t, "toggle", { entity_id: e }) : r.callService("homeassistant", "toggle", { entity_id: e });
}
function M(r, e, t, i, n = "light", a) {
  const o = t;
  if (!o || o.action === "none") return;
  const c = o.entity || i, s = () => {
    var l, h;
    switch (o.action) {
      case "more-info":
        c && (L(r, n), Ue(r, c));
        break;
      case "toggle":
        if (c) {
          L(r, n);
          try {
            const m = Ca(e, c);
            a != null && a.onServiceResult ? a.onServiceResult(m) : m && typeof m.catch == "function" && m.catch(() => L(r, "warning"));
          } catch {
            (l = a == null ? void 0 : a.onError) == null || l.call(a), L(r, "warning");
          }
        }
        break;
      case "navigate":
        o.navigation_path && (L(r, n), so(o.navigation_path));
        break;
      case "url":
        o.url_path && (L(r, n), window.open(o.url_path, "_blank", "noopener"));
        break;
      case "call-service":
      case "perform-action": {
        const m = o.perform_action || o.service;
        if (!m || !m.includes(".")) break;
        const [g, u] = m.split(".", 2), _ = !!(o.target && Object.keys(o.target).length > 0), v = {
          ...o.service_data || {},
          ...o.data || {}
        };
        !_ && !v.entity_id && c && (v.entity_id = c), L(r, n);
        try {
          const y = _ ? e.callService(g, u, v, o.target) : e.callService(g, u, v);
          a != null && a.onServiceResult ? a.onServiceResult(y) : y && typeof y.catch == "function" && y.catch(() => L(r, "warning"));
        } catch {
          (h = a == null ? void 0 : a.onError) == null || h.call(a), L(r, "warning");
        }
        break;
      }
    }
  };
  if (o.confirmation) {
    const l = typeof o.confirmation == "object" && o.confirmation.text ? o.confirmation.text : "Are you sure you want to perform this action?";
    if (a != null && a.onConfirm) {
      a.onConfirm(l, s);
      return;
    }
    if (!window.confirm(l)) return;
  }
  s();
}
function b(r) {
  return !!(r && r.action && r.action !== "none");
}
class Ce {
  constructor(e) {
    this._opts = e, this._holdTimer = null, this._tapTimer = null, this._startX = 0, this._startY = 0, this._held = !1, this._ignoreNextClick = !1, this._tapCount = 0, this.onPointerDown = (t) => {
      if (t.button !== 0 && t.pointerType === "mouse") return;
      this._held = !1, this._startX = t.clientX, this._startY = t.clientY, this._holdTimer !== null && window.clearTimeout(this._holdTimer), !!(this._opts.onHold && (!this._opts.hasHold || this._opts.hasHold())) && (this._holdTimer = window.setTimeout(() => {
        var n, a;
        this._holdTimer = null, this._held = !0, this._ignoreNextClick = !0, this._tapCount = 0, this._tapTimer !== null && (window.clearTimeout(this._tapTimer), this._tapTimer = null), (a = (n = this._opts).onHold) == null || a.call(n);
      }, 500));
    }, this.onPointerMove = (t) => {
      this._holdTimer !== null && Math.hypot(t.clientX - this._startX, t.clientY - this._startY) > 10 && (window.clearTimeout(this._holdTimer), this._holdTimer = null);
    }, this.onPointerCancel = () => {
      this._holdTimer !== null && (window.clearTimeout(this._holdTimer), this._holdTimer = null);
    }, this.onPointerUp = () => {
      this._holdTimer !== null && (window.clearTimeout(this._holdTimer), this._holdTimer = null);
    }, this.onClick = (t) => {
      var a, o, c, s;
      if (this._ignoreNextClick || this._held) {
        this._ignoreNextClick = !1, this._held = !1, t.stopPropagation();
        return;
      }
      const i = this._opts.hasTap ? this._opts.hasTap() : !0, n = !!(this._opts.onDoubleTap && ((o = (a = this._opts).hasDoubleTap) != null && o.call(a)));
      if (!(!i && !n)) {
        if (!n) {
          this._opts.onTap();
          return;
        }
        this._tapCount += 1, this._tapCount === 1 ? this._tapTimer = window.setTimeout(() => {
          this._tapTimer = null, this._tapCount = 0, i && this._opts.onTap();
        }, 240) : this._tapCount >= 2 && (this._tapTimer !== null && (window.clearTimeout(this._tapTimer), this._tapTimer = null), this._tapCount = 0, (s = (c = this._opts).onDoubleTap) == null || s.call(c));
      }
    }, this.onContextMenu = (t) => {
      var n, a;
      this._opts.onHold && (!this._opts.hasHold || this._opts.hasHold()) && (t.preventDefault(), this._holdTimer !== null && (window.clearTimeout(this._holdTimer), this._holdTimer = null), (a = (n = this._opts).onHold) == null || a.call(n));
    }, this.onKeyDown = (t) => {
      (!this._opts.hasTap || this._opts.hasTap()) && (t.key === "Enter" || t.key === " ") && (t.preventDefault(), this._opts.onTap());
    };
  }
  clear() {
    this._holdTimer !== null && (window.clearTimeout(this._holdTimer), this._holdTimer = null), this._tapTimer !== null && (window.clearTimeout(this._tapTimer), this._tapTimer = null);
  }
}
function Ve(r, e = "Entity not found") {
  const t = r || "No entity configured";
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
  callService(e, t, i, n, a) {
    a && L(this._host, a), this.run(() => e.callService(t, i, n));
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
class wt {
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
      const a = n();
      a && typeof a.catch == "function" && a.catch(() => {
        this.rollback();
      }), i.track(a);
    } catch {
      this.rollback(), i.triggerError();
    }
  }
  callService(e, t, i, n, a, o, c, s) {
    s && L(this._host, s), this.run(
      e,
      t,
      i,
      () => n.callService(a, o, c)
    );
  }
}
class Ge {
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
const Di = /* @__PURE__ */ new Set([
  "moisture",
  "smoke",
  "gas",
  "safety",
  "problem",
  "tamper"
]), En = /* @__PURE__ */ new Set([
  "door",
  "window",
  "garage_door",
  "opening"
]), Mn = /* @__PURE__ */ new Set([
  "motion",
  "occupancy",
  "presence"
]);
function at(r) {
  return !r || r.state === "unavailable" || r.state === "unknown";
}
function Wi(r) {
  return !at(r) && r.state !== "" && !Number.isNaN(Number(r.state));
}
function Aa(r) {
  return r.replace(/_/g, " ").replace(/^\w/, (e) => e.toUpperCase());
}
function ye(r, e) {
  customElements.get(r) || customElements.define(r, e);
}
function Pa(r, e, t, i) {
  return r.callWS({
    type: "history/history_during_period",
    start_time: t.toISOString(),
    end_time: i.toISOString(),
    entity_ids: e,
    minimal_response: !0,
    no_attributes: !0,
    significant_changes_only: !1
  });
}
function ro(r, e = 24) {
  return r.length <= e ? r : e <= 1 ? [r[r.length - 1]] : Array.from(
    { length: e },
    (t, i) => r[Math.round(i / (e - 1) * (r.length - 1))]
  );
}
class Ea {
  constructor(e) {
    this._host = e, this.points = [], this.loading = !1, this._lastFetch = 0, this._fetchSeq = 0;
  }
  reset() {
    this._lastFetch = 0, this._lastEntityId = void 0, this._fetchSeq += 1, this.points = [], this.loading = !1;
  }
  async maybeFetch(e, t, i, n) {
    if (!t) return;
    this._lastEntityId !== t && (this._lastEntityId = t, this._lastFetch = 0, this.points = []);
    const a = e.states[t];
    if (at(a) || n != null && n.requireNumeric && !Wi(a)) return;
    const o = (n == null ? void 0 : n.ttlMs) ?? 3e5;
    if (Date.now() - this._lastFetch <= o) return;
    const c = ++this._fetchSeq;
    this._lastFetch = Date.now(), this.points.length === 0 && !this.loading && (this.loading = !0, this._host.requestUpdate());
    const l = (n == null ? void 0 : n.minHours) ?? 1, h = (n == null ? void 0 : n.maxHours) ?? 72, m = Math.min(h, Math.max(l, Number(i) || 12)), g = /* @__PURE__ */ new Date(), u = new Date(g.getTime() - m * 3600 * 1e3), _ = (n == null ? void 0 : n.maxPoints) ?? 24;
    try {
      const v = await Pa(e, [t], u, g);
      if (c !== this._fetchSeq || this._lastEntityId !== t) return;
      const y = v == null ? void 0 : v[t];
      if (!y) {
        this.points = [];
        return;
      }
      const S = y.map((x) => Number(x.s ?? x.state)).filter((x) => !Number.isNaN(x));
      this.points = ro(S, _);
    } catch {
    } finally {
      c === this._fetchSeq && (this.loading = !1, this._host.requestUpdate());
    }
  }
}
const Zt = [52, 211, 153], ft = [245, 158, 11], Mt = [248, 113, 113], Xn = [96, 165, 250], Zi = [56, 189, 248];
function li(r, e = Zi) {
  if (typeof r == "string") {
    const t = r.trim().toLowerCase();
    if ($[t])
      return re($[t].hex, e);
  }
  return re(r, e);
}
function Te(r, e) {
  return {
    rgb: r,
    hex: X(r),
    bg: p(r, 0.18),
    border: p(r, 0.45),
    level: e
  };
}
function Gt(r, e, t = !0) {
  var o;
  if (!r || r.state === "unavailable" || r.state === "unknown") return null;
  const i = Number(r.state);
  if (Number.isNaN(i)) return null;
  if (Array.isArray(e) && e.length > 0) {
    const c = [...e].filter((s) => typeof s.value == "number" && !Number.isNaN(s.value)).sort((s, l) => s.value - l.value);
    if (c.length > 0) {
      let s = c[0];
      for (const g of c)
        i >= g.value && (s = g);
      const l = li(s.color, Zi), h = X(l).toLowerCase();
      return Te(l, h === "#f87171" || h === "#ef4444" ? "critical" : h === "#f59e0b" || h === "#fbbf24" ? "warning" : "normal");
    }
  }
  if (!t) return null;
  const n = String(((o = r.attributes) == null ? void 0 : o.device_class) || "").toLowerCase(), a = r.entity_id.toLowerCase();
  return n === "battery" || a.includes("battery") || a.includes("charge_level") ? i <= 20 ? Te(Mt, "critical") : i <= 40 ? Te(ft, "warning") : Te(Zt, "normal") : n === "carbon_dioxide" || a.includes("co2") ? i >= 1200 ? Te(Mt, "critical") : i >= 800 ? Te(ft, "warning") : Te(Zt, "normal") : n === "pm25" || a.includes("pm25") || a.includes("pm2_5") ? i >= 35 ? Te(Mt, "critical") : i >= 12 ? Te(ft, "warning") : Te(Zt, "normal") : n === "volatile_organic_compounds" || n === "volatile_organic_compounds_parts" || a.includes("tvoc") ? i >= 500 ? Te(Mt, "critical") : i >= 250 ? Te(ft, "warning") : Te(Zt, "normal") : n === "temperature" ? i <= 18 ? Te(Xn, "cool") : i <= 22 ? Te(Zi, "normal") : i <= 26 ? Te(ft, "warm") : Te(Mt, "critical") : n === "humidity" ? i < 30 || i > 65 ? Te(ft, "warning") : Te(Xn, "normal") : null;
}
function Ma(r, e, t, i = 4) {
  if (r.length < 2) return "";
  const n = Math.min(...r), o = Math.max(...r) - n || 1, c = Math.max(1, t - i * 2), s = r.map((m, g) => ({
    x: g / (r.length - 1) * e,
    y: t - i - (m - n) / o * c
  }));
  let l = `M ${s[0].x.toFixed(1)} ${s[0].y.toFixed(1)}`;
  for (let m = 0; m < s.length - 1; m++) {
    const g = (s[m].x + s[m + 1].x) / 2, u = (s[m].y + s[m + 1].y) / 2;
    l += ` Q ${s[m].x.toFixed(1)} ${s[m].y.toFixed(1)}, ${g.toFixed(1)} ${u.toFixed(1)}`;
  }
  const h = s[s.length - 1];
  return `${l} T ${h.x.toFixed(1)} ${h.y.toFixed(1)}`;
}
const Ze = [
  { value: "amber", label: "Amber" },
  { value: "blue", label: "Blue" },
  { value: "cyan", label: "Cyan" },
  { value: "green", label: "Green" },
  { value: "red", label: "Red" }
], Xe = [
  { value: "state", label: "State" },
  { value: "last-changed", label: "Last Changed" },
  { value: "last-updated", label: "Last Updated" },
  { value: "none", label: "None" }
];
function D(...r) {
  return { type: "grid", name: "", flatten: !0, schema: r };
}
function Z(r, e, t) {
  return { type: "expandable", name: "", title: r, icon: e, flatten: !0, schema: t };
}
function De(r = []) {
  return Z("Interactions", "mdi:gesture-tap", [
    ...r,
    { name: "tap_action", selector: { ui_action: {} } },
    { name: "hold_action", selector: { ui_action: {} } },
    { name: "double_tap_action", selector: { ui_action: {} } }
  ]);
}
const co = {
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
}, lo = {
  auto_color: "Automatically tints numeric sensors by device class (battery, CO₂, temp, humidity).",
  read_only: "Display-only mode: disables slider and buttons so they only indicate state.",
  secondary_info: "Choose what appears in the subtitle line.",
  tap_action: "Overrides the default tap behavior.",
  hold_action: "Triggered on long-press (500ms) or right-click.",
  double_tap_action: "Triggered on a quick double-tap."
};
function Ee(r) {
  return (e) => (r == null ? void 0 : r[e.name]) ?? co[e.name] ?? e.name;
}
function Me(r) {
  return (e) => (r == null ? void 0 : r[e.name]) ?? lo[e.name];
}
function Na(r, e) {
  r.dispatchEvent(
    new CustomEvent("config-changed", {
      detail: { config: e },
      bubbles: !0,
      composed: !0
    })
  );
}
function Da(r) {
  if (typeof r == "string") {
    const e = r.trim();
    return e ? { entity: e } : null;
  }
  if (r && typeof r == "object" && typeof r.entity == "string") {
    const e = r.entity.trim();
    if (!e) return null;
    const t = typeof r.icon == "string" ? r.icon.trim() : "", i = { entity: e };
    return t && (i.icon = t), r.show_when_inactive === !0 && (i.show_when_inactive = !0), i;
  }
  return null;
}
function ho(r) {
  var i;
  const e = r.entity.trim(), t = (i = r.icon) == null ? void 0 : i.trim();
  return t || r.show_when_inactive === !0 ? {
    entity: e,
    ...t ? { icon: t } : {},
    ...r.show_when_inactive === !0 ? { show_when_inactive: !0 } : {}
  } : e;
}
const mo = /* @__PURE__ */ new Set([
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
function uo(r, e) {
  var i;
  const t = r.split(".")[0];
  if (mo.has(t)) return !0;
  if (t === "binary_sensor") {
    const n = String(((i = e.attributes) == null ? void 0 : i.device_class) || "").toLowerCase();
    return Di.has(n) || En.has(n) || Mn.has(n) || n === "running";
  }
  return !1;
}
function Yn(r, e) {
  var i;
  const t = r.split(".")[0];
  if (t === "lock" || t === "alarm_control_panel") return 0;
  if (t === "binary_sensor") {
    const n = String(((i = e.attributes) == null ? void 0 : i.device_class) || "").toLowerCase();
    return Di.has(n) ? 0 : 4;
  }
  return t === "climate" || t === "water_heater" ? 1 : t === "light" ? 2 : 3;
}
const po = /* @__PURE__ */ new Set([
  "on",
  "open",
  "unlocked",
  "active",
  "heating",
  "cooling",
  "heat",
  "cool"
]);
function go(r, e) {
  switch (r.split(".")[0]) {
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
const hi = class hi extends ue {
  constructor() {
    super(...arguments), this._ticker = new Ge(this), this._sparkline = new Ea(this), this._feedback = new Pe(this), this._gesture = new Ce({
      onTap: () => this._executeCardTap(),
      onHold: () => {
        !this.hass || !this._config || !b(this._config.hold_action) || M(
          this,
          this.hass,
          this._config.hold_action,
          this._config.status_entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || !b(this._config.double_tap_action) || M(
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
        return b((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    });
  }
  _hasCardTap() {
    var e, t, i;
    return b((e = this._config) == null ? void 0 : e.tap_action) || !!((i = (t = this._config) == null ? void 0 : t.navigation_path) != null && i.trim());
  }
  _hasCardAction() {
    var e, t;
    return this._hasCardTap() || b((e = this._config) == null ? void 0 : e.hold_action) || b((t = this._config) == null ? void 0 : t.double_tap_action);
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), this._ticker.sync((e = this._config) == null ? void 0 : e.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._ticker.clear();
  }
  _resolveAreaData(e) {
    var u, _, v, y, S, x, w, A, P, F;
    const t = e ?? this._config, i = ((u = t == null ? void 0 : t.area_id) == null ? void 0 : u.trim()) || "", n = i && this.hass ? (_ = this.hass.areas) == null ? void 0 : _[i] : void 0, a = ((v = t == null ? void 0 : t.name) == null ? void 0 : v.trim()) || (n == null ? void 0 : n.name) || i || "", o = ((y = t == null ? void 0 : t.icon) == null ? void 0 : y.trim()) || ((S = n == null ? void 0 : n.icon) == null ? void 0 : S.trim()) || "mdi:home", c = ((x = t == null ? void 0 : t.status_entity) == null ? void 0 : x.trim()) || void 0, s = ((t == null ? void 0 : t.badges) ?? []).map(Da).filter((U) => !!U);
    let l = ((w = t == null ? void 0 : t.temperature_entity) == null ? void 0 : w.trim()) || void 0, h = ((A = t == null ? void 0 : t.humidity_entity) == null ? void 0 : A.trim()) || void 0, m = s, g = !1;
    if (i && this.hass) {
      const U = new Set(
        ((t == null ? void 0 : t.exclude_entities) ?? []).map((C) => typeof C == "string" ? C.trim() : "").filter(Boolean)
      ), z = [];
      for (const C of Object.values(this.hass.entities ?? {})) {
        if (!(C != null && C.entity_id) || U.has(C.entity_id) || C.hidden || C.disabled || C.entity_category === "diagnostic" || C.entity_category === "config" || (C.area_id || (C.device_id ? (F = (P = this.hass.devices) == null ? void 0 : P[C.device_id]) == null ? void 0 : F.area_id : null)) !== i) continue;
        const I = this.hass.states[C.entity_id];
        I && z.push({ id: C.entity_id, state: I });
      }
      const q = (C) => {
        const R = z.filter(
          (I) => {
            var Y;
            return I.id.startsWith("sensor.") && String(((Y = I.state.attributes) == null ? void 0 : Y.device_class) || "").toLowerCase() === C;
          }
        );
        if (R.length !== 0)
          return R.sort((I, Y) => {
            const E = Wi(I.state) ? 0 : 1, O = Wi(Y.state) ? 0 : 1;
            return E - O || I.id.localeCompare(Y.id);
          }), R[0].id;
      };
      l || (l = q("temperature")), h || (h = q("humidity")), s.length === 0 && (g = !0, m = z.filter((C) => C.id !== c && uo(C.id, C.state)).sort(
        (C, R) => Yn(C.id, C.state) - Yn(R.id, R.state) || C.id.localeCompare(R.id)
      ).map((C) => ({ entity: C.id })));
    }
    return {
      areaId: i,
      name: a,
      icon: o,
      temperatureEntity: l,
      humidityEntity: h,
      statusEntity: c,
      badges: m,
      autoBadges: g
    };
  }
  _resolveSparkEntityId(e, t) {
    var a, o;
    const i = e ?? this._config;
    if (!i) return;
    const n = (a = i.sparkline_entity) == null ? void 0 : a.trim();
    if (n) return n;
    if (t) return t.temperatureEntity || t.humidityEntity;
    if (i.temperature_entity || i.humidity_entity)
      return i.temperature_entity || i.humidity_entity;
    if (this.hass && ((o = i.area_id) != null && o.trim())) {
      const c = this._resolveAreaData(i);
      return c.temperatureEntity || c.humidityEntity;
    }
  }
  setConfig(e) {
    var h, m, g, u, _, v, y;
    if (!((h = e.name) != null && h.trim()) && !((m = e.area_id) != null && m.trim()))
      throw new Error("You need to define a room name or area_id");
    const t = this._resolveSparkEntityId(this._config), i = ((u = (g = this._config) == null ? void 0 : g.area_id) == null ? void 0 : u.trim()) || "", n = ((_ = this._config) == null ? void 0 : _.sparkline_hours) ?? 12, a = !!((v = this._config) != null && v.show_sparkline);
    this._config = {
      layout: "vertical",
      show_sparkline: !1,
      sparkline_hours: 12,
      ...e
    };
    const o = this._resolveSparkEntityId(this._config), c = ((y = this._config.area_id) == null ? void 0 : y.trim()) || "", s = this._config.sparkline_hours ?? 12, l = !!this._config.show_sparkline;
    (t !== o || i !== c || n !== s || !a && l) && this._sparkline.reset(), this._ticker.sync(this._config.secondary_info);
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
    var n, a;
    const i = (n = this._config.sparkline_color) == null ? void 0 : n.trim();
    if (i) {
      const o = i.toLowerCase();
      return o in $ ? $[o].hex : X(re(i, [245, 158, 11]));
    }
    if (e) {
      const o = Gt(e, void 0, !0);
      if (o) return o.hex;
      const c = String(((a = e.attributes) == null ? void 0 : a.device_class) || "").toLowerCase();
      if (c === "temperature") return $.amber.hex;
      if (c === "humidity") return $.blue.hex;
    }
    return t || $.cyan.hex;
  }
  _renderSparkBg(e, t) {
    const i = `${e} L 200 40 L 0 40 Z`;
    return d`
      <div class="spark-bg" aria-hidden="true">
        <svg viewBox="0 0 200 40" preserveAspectRatio="none">
          ${It`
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
    if (b(this._config.tap_action)) {
      M(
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
    e && M(
      this,
      this.hass,
      { action: "navigate", navigation_path: e },
      this._config.status_entity,
      "light",
      this._feedback.actionCallbacks
    );
  }
  _onIconClick(e) {
    !this.hass || !this._config || !b(this._config.icon_tap_action) || (e.stopPropagation(), M(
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
    const i = t.map((o) => {
      const c = this.hass.states[o.entity], s = (c == null ? void 0 : c.state) ?? "unavailable", l = this._describeEntityStatus(o.entity), h = !c || !l || l.unavailable, m = !h && l.active;
      return { badge: o, ent: c, s, visual: l, isUnavailable: h, isActive: m };
    }), a = (this._config.active_only_badges !== void 0 ? this._config.active_only_badges === !0 : e.autoBadges) ? i.filter((o) => o.isActive || o.badge.show_when_inactive === !0) : i;
    return a.length === 0 ? "" : d`
      <div class="badges-row">
        ${a.map(({ badge: o, ent: c, s, visual: l, isUnavailable: h, isActive: m }) => {
      const g = o.icon || (c == null ? void 0 : c.attributes.icon) || go(o.entity, s), u = m && (l != null && l.color) ? `background:${l.bg};color:${l.color};border-color:${l.border};box-shadow:0 0 10px ${l.bg};` : "", _ = c != null && c.attributes.friendly_name ? `${c.attributes.friendly_name}: ${s}` : o.entity;
      return d`
            <span
              class="mini-badge ${h ? "unavailable" : ""}"
              style=${u}
              title=${_}
              aria-label=${_}
            >
              <ha-icon .icon=${g}></ha-icon>
            </span>
          `;
    })}
      </div>
    `;
  }
  _getStatusDeviceName(e, t) {
    var o, c;
    const i = (o = this.hass.entities) == null ? void 0 : o[e], n = i != null && i.device_id ? (c = this.hass.devices) == null ? void 0 : c[i.device_id] : void 0;
    return ((n == null ? void 0 : n.name_by_user) || (n == null ? void 0 : n.name) || (i == null ? void 0 : i.name) || t.attributes.friendly_name || "").trim();
  }
  _describeEntityStatus(e) {
    var h, m;
    const t = this.hass.states[e];
    if (!t) return null;
    const i = e.split(".")[0], n = t.state, a = this._getStatusDeviceName(e, t), o = (g) => a ? `${a}: ${g}` : g, c = (g, u = !1) => ({
      entityId: e,
      label: g,
      color: "",
      bg: "",
      border: "",
      active: !1,
      critical: !1,
      unavailable: u
    }), s = (g, u, _ = !1) => ({
      entityId: e,
      label: g,
      color: u.hex,
      bg: u.bg,
      border: u.border,
      active: !0,
      critical: _,
      unavailable: !1
    });
    if (n === "unavailable" || n === "unknown")
      return c(o("Unavailable"), !0);
    const l = Aa(n);
    if (i === "climate") {
      if (n === "off") return c(o("Off"));
      if (n === "fan_only") return s(o("Fan"), $.cyan);
      if (n === "dry") return s(o("Drying"), $.cyan);
      const g = String(((h = t.attributes) == null ? void 0 : h.hvac_action) ?? "").toLowerCase();
      if (g === "heating") return s(o("Heating"), $.amber);
      if (g === "preheating") return s(o("Preheating"), $.amber);
      if (g === "cooling") return s(o("Cooling"), $.blue);
      if (g === "drying") return s(o("Drying"), $.cyan);
      if (g === "fan") return s(o("Fan"), $.cyan);
      if (g === "defrosting") return s(o("Defrosting"), $.cyan);
      if (g === "idle") return c(o("Idle"));
      if (g === "off") return c(o("Off"));
      const u = String(((m = t.attributes) == null ? void 0 : m.hvac_mode) ?? "").toLowerCase();
      return u === "heat" ? s(o("Heating"), $.amber) : u === "cool" ? s(o("Cooling"), $.blue) : u === "dry" ? s(o("Drying"), $.cyan) : u === "fan_only" ? s(o("Fan"), $.cyan) : u === "auto" || u === "heat_cool" ? s(o("Auto"), $.cyan) : n === "heat" ? s(o("Heating"), $.amber) : n === "cool" ? s(o("Cooling"), $.blue) : s(o(n === "heat_cool" || n === "auto" ? "Auto" : l), $.cyan);
    }
    if (i === "lock")
      return n === "locked" ? c(o("Locked")) : s(o(n === "unlocked" ? "Unlocked" : l), $.red, !0);
    if (i === "alarm_control_panel")
      return n === "disarmed" ? c(o("Disarmed")) : n === "triggered" ? s(o("Triggered"), $.red, !0) : s(o(l), $.amber);
    if (i === "light")
      return n === "on" ? s(a ? `${a}: On` : "Lights On", $.amber) : c(a ? `${a}: Off` : "Lights Off");
    if (i === "binary_sensor") {
      if (n !== "on") return c(o("Idle"));
      const g = String(t.attributes.device_class || "").toLowerCase();
      if (Di.has(g)) {
        const u = g.replace(/_/g, " ").replace(/^\w/, (_) => _.toUpperCase());
        return s(o(u || "Alert"), $.red, !0);
      }
      return En.has(g) ? s(o("Open"), $.amber) : Mn.has(g) ? s(o(g === "occupancy" ? "Occupied" : "Motion"), $.cyan) : s(o(g === "running" ? "Running" : "Active"), $.cyan);
    }
    if (i === "water_heater") {
      const g = t.attributes.current_temperature, _ = g != null && g !== "" && !Number.isNaN(Number(g)) ? `${a || "Boiler"}: ${Math.round(Number(g))}°C` : o(n === "off" ? "Off" : l);
      return n !== "off" ? s(_, $.cyan) : c(_);
    }
    return i === "media_player" ? n === "playing" || n === "buffering" ? s(o(l), $.blue) : c(o(n === "paused" ? "Paused" : l)) : i === "fan" ? n === "on" ? s(o("On"), $.cyan) : c(o("Off")) : i === "cover" ? n === "open" || n === "opening" || n === "closing" ? s(o(l), $.blue) : c(o(n === "closed" ? "Closed" : l)) : i === "vacuum" ? n === "error" ? s(o("Error"), $.red, !0) : n === "cleaning" || n === "returning" ? s(o(l), $.cyan) : c(o(l)) : i === "switch" || i === "input_boolean" ? n === "on" ? s(o("On"), $.amber) : c(o("Off")) : po.has(n) ? s(o(l), $.amber) : c(o(l));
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
    const a = e.badges.map((l) => l.entity).filter((l) => l !== i), o = a.map((l) => this._describeEntityStatus(l)).filter((l) => !!l);
    if (n != null && n.critical) return n;
    const c = o.find((l) => l.critical);
    if (c) return c;
    if (n != null && n.active) return n;
    const s = o.find((l) => l.active);
    if (s) return s;
    if (n) return n;
    if (a.length > 0) {
      const l = o.some((h) => !h.unavailable);
      return {
        entityId: a[0],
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
    var s, l, h, m;
    const t = [], i = e.temperatureEntity, n = e.humidityEntity, a = i ? this.hass.states[i] : void 0, o = a ? Number(a.state) : NaN;
    if (!Number.isNaN(o)) {
      const g = ((s = a == null ? void 0 : a.attributes) == null ? void 0 : s.unit_of_measurement) || ((h = (l = this.hass.config) == null ? void 0 : l.unit_system) == null ? void 0 : h.temperature) || "°C";
      t.push(`${o.toFixed(1)}${g}`);
    }
    const c = n ? Number((m = this.hass.states[n]) == null ? void 0 : m.state) : NaN;
    return Number.isNaN(c) || t.push(`${Math.round(c)}%`), t.join(" · ");
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const e = this._resolveAreaData(), t = this._config.layout === "horizontal", i = this._getStatusVisual(e), n = this._getMetricsText(e), a = this._config.secondary_info, o = e.badges.map((E) => E.entity), c = i.entityId || e.statusEntity || e.temperatureEntity || e.humidityEntity || o[0], s = c ? this.hass.states[c] : void 0, l = a === "last-changed" || a === "last-updated" || a === "none", h = a === "last-changed" || a === "last-updated", m = l ? qe(s, a, i.label) : i.label, g = a === "none" ? "" : n, u = [
      e.temperatureEntity,
      e.humidityEntity,
      e.statusEntity
    ].filter((E) => !!E), _ = u.length > 0 ? u : o, v = _.length > 0 && _.every((E) => {
      const O = this.hass.states[E];
      return !O || O.state === "unavailable";
    }), y = i.bg || "var(--mm-icon-bg)", S = i.color || "var(--mm-icon-color)", x = a === "none" ? "" : [g, m].filter(Boolean).join(" · "), w = b(this._config.icon_tap_action), A = this._hasCardAction(), P = d`
      <div
        class="icon-circle ${w ? "interactive" : ""}"
        role=${w ? "button" : f}
        tabindex=${w ? "0" : f}
        aria-label=${w ? `${e.name} icon action` : f}
        style="background:${y};color:${S};${i.color ? `box-shadow:0 0 14px ${i.bg};` : ""}"
        @pointerdown=${w ? (E) => E.stopPropagation() : f}
        @click=${this._onIconClick}
        @keydown=${w ? (E) => {
      (E.key === "Enter" || E.key === " ") && (E.preventDefault(), this._onIconClick(E));
    } : f}
      >
        <ha-icon .icon=${e.icon}></ha-icon>
      </div>
    `, F = this._renderBadges(e), U = !!this._config.show_sparkline, z = U ? this._resolveSparkEntityId(this._config, e) : void 0, q = z ? this.hass.states[z] : void 0, C = at(q);
    let R = "";
    if (U && !C && this._sparkline.points.length >= 2) {
      const E = Math.min(...this._sparkline.points), O = Math.max(...this._sparkline.points);
      R = E === O ? "M 0 20 L 200 20" : Ma(this._sparkline.points, 200, 40, 5);
    }
    const I = this._resolveSparkColor(q, i.color), Y = U && !!z && !C && this._sparkline.loading && !R;
    return d`
      <div
        class="card ${t ? "horizontal" : ""} ${A ? "interactive" : ""} ${v ? "unavailable" : ""} ${this._feedback.stateClass}"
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
        ${R ? this._renderSparkBg(R, I) : Y ? d`<div class="spark-bg-skeleton mm-shimmer" aria-hidden="true"></div>` : ""}
        ${t ? P : d`<div class="top-row">${P}${F}</div>`}

        <div class="meta">
          <div class="name" title=${e.name}>${e.name}</div>
          ${t ? d`${x ? d`<div class="metrics" title=${x}>${x}</div>` : ""}` : d`
                <div
                  class="metrics ${g ? "" : "empty"}"
                  aria-hidden=${g ? f : "true"}
                >
                  ${g || " "}
                </div>
                ${m ? d`
                      <span
                        class="badge ${i.color && !h ? "" : "muted"}"
                        title=${m}
                        style=${i.color && !h ? `background:color-mix(in srgb, ${i.color} 18%, var(--mm-bg));color:${B(i.color)};box-shadow:0 0 10px ${i.bg};` : ""}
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
hi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, hi.styles = [
  Ae,
  ce`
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
let Ji = hi;
const Jt = Ee({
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
}), Qt = Me({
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
}), Wn = [
  "area_id",
  "name",
  "icon",
  "layout",
  "navigation_path",
  "status_entity"
], fo = [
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
], Zn = [
  D(
    { name: "entity", selector: { entity: {} } },
    { name: "icon", selector: { icon: {} } }
  ),
  { name: "show_when_inactive", selector: { boolean: {} } }
], Jn = [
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
], _o = [
  Z("Sensors & Sparkline", "mdi:chart-line", [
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
            options: Ze,
            custom_value: !0,
            mode: "dropdown"
          }
        }
      }
    )
  ]),
  Z("Badge Behavior & Display", "mdi:palette-outline", [
    { name: "include_badges_in_status", selector: { boolean: {} } },
    { name: "active_only_badges", selector: { boolean: {} } },
    { name: "exclude_entities", selector: { entity: { multiple: !0 } } },
    {
      name: "secondary_info",
      selector: {
        select: {
          options: Xe,
          mode: "dropdown"
        }
      }
    }
  ]),
  De([{ name: "icon_tap_action", selector: { ui_action: {} } }])
], mi = class mi extends ue {
  constructor() {
    super(), this._pendingRows = [], this._badgesExpanded = !1;
  }
  setConfig(e) {
    this._config = { ...e };
  }
  _emitConfig(e) {
    this._config = e, Na(this, e);
  }
  _getSavedBadges() {
    var e;
    return (((e = this._config) == null ? void 0 : e.badges) ?? []).map(Da).filter((t) => !!t);
  }
  _emitBadges(e) {
    const t = { ...this._config };
    e.length === 0 ? delete t.badges : t.badges = e.map(ho), this._emitConfig(t);
  }
  _pickFormData(e) {
    var i;
    const t = {};
    for (const n of e)
      n === "include_badges_in_status" && this._config[n] === void 0 ? t[n] = !0 : n === "show_sparkline" && this._config[n] === void 0 ? t[n] = !1 : n === "active_only_badges" && this._config[n] === void 0 ? t[n] = !!((i = this._config.area_id) != null && i.trim()) : n === "sparkline_hours" && this._config[n] === void 0 ? t[n] = 12 : this._config[n] !== void 0 && (t[n] = this._config[n]);
    return t;
  }
  _handleSectionChanged(e, t) {
    var a, o;
    t.stopPropagation();
    const i = ((a = t.detail) == null ? void 0 : a.value) ?? {}, n = { ...this._config };
    for (const c of e) {
      const s = i[c];
      if (c === "name") {
        const l = typeof s == "string" ? s : "", h = !!((o = typeof i.area_id == "string" ? i.area_id : n.area_id) != null && o.trim());
        !l.trim() && h ? delete n.name : n.name = l;
      } else s == null || s === "" || Array.isArray(s) && s.length === 0 ? delete n[c] : n[c] = s;
    }
    this._emitConfig(n);
  }
  _onSavedBadgeChanged(e, t) {
    var c, s;
    t.stopPropagation();
    const i = ((c = t.detail) == null ? void 0 : c.value) ?? {}, n = typeof i.entity == "string" ? i.entity.trim() : "", a = typeof i.icon == "string" ? i.icon.trim() : "", o = this._getSavedBadges();
    if (!n)
      o.splice(e, 1);
    else {
      const l = i.show_when_inactive !== void 0 ? i.show_when_inactive === !0 : ((s = o[e]) == null ? void 0 : s.show_when_inactive) === !0, h = { entity: n };
      a && (h.icon = a), l && (h.show_when_inactive = !0), o[e] = h;
    }
    this._emitBadges(o);
  }
  _moveSavedBadge(e, t) {
    const i = this._getSavedBadges(), n = e + t;
    if (n < 0 || n >= i.length) return;
    const a = [...i];
    [a[e], a[n]] = [a[n], a[e]], this._emitBadges(a);
  }
  _removeSavedBadge(e) {
    const t = this._getSavedBadges();
    t.splice(e, 1), this._emitBadges(t);
  }
  _onPendingBadgeChanged(e, t) {
    var c;
    t.stopPropagation();
    const i = ((c = t.detail) == null ? void 0 : c.value) ?? {}, n = typeof i.entity == "string" ? i.entity.trim() : "", a = typeof i.icon == "string" ? i.icon.trim() : "", o = i.show_when_inactive === !0;
    if (n) {
      const s = this._pendingRows.filter((m, g) => g !== e);
      this._pendingRows = s;
      const l = this._getSavedBadges(), h = { entity: n };
      a && (h.icon = a), o && (h.show_when_inactive = !0), l.push(h), this._emitBadges(l);
    } else
      this._pendingRows = this._pendingRows.map(
        (s, l) => l === e ? {
          entity: "",
          ...a ? { icon: a } : {},
          ...o ? { show_when_inactive: !0 } : {}
        } : s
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
          .data=${this._pickFormData(Wn)}
          .schema=${fo}
          .computeLabel=${Jt}
          .computeHelper=${Qt}
          @value-changed=${(i) => this._handleSectionChanged(Wn, i)}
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
                          .schema=${Zn}
                          .computeLabel=${Jt}
                          .computeHelper=${Qt}
                          @value-changed=${(a) => this._onSavedBadgeChanged(n, a)}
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
                          .schema=${Zn}
                          .computeLabel=${Jt}
                          .computeHelper=${Qt}
                          @value-changed=${(a) => this._onPendingBadgeChanged(n, a)}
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
          .data=${this._pickFormData(Jn)}
          .schema=${_o}
          .computeLabel=${Jt}
          .computeHelper=${Qt}
          @value-changed=${(i) => this._handleSectionChanged(Jn, i)}
        ></ha-form>
      </div>
    `;
  }
};
mi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _pendingRows: { state: !0 },
  _badgesExpanded: { state: !0 }
}, mi.styles = ce`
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
let Qi = mi;
ye("matte-room-card-editor", Qi);
ye("matte-room-card", Ji);
const Xt = ce`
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
`, Ra = ce`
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
`, $t = ce`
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
`, kt = ce`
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
`, bo = [15, 30, 60, 120];
function vo(r) {
  return r.replace(/_/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function Qn(r) {
  const e = Math.max(0, Math.ceil(r / 1e3));
  if (e < 60) return `${e}s`;
  const t = Math.ceil(e / 60);
  if (t < 60) return `${t}m`;
  const i = Math.floor(t / 60), n = t % 60;
  return n > 0 ? `${i}h${n}m` : `${i}h`;
}
class St {
  constructor(e) {
    this._host = e, this.open = !1, this.minutes = 30, this.action = "turn_off", this.mode = "", this.level = 100, this.temperature = 21, this.active = null, this._timeoutId = null, this._tickId = null, this.cancelActive = () => {
      this.clear(), this._host.requestUpdate();
    };
  }
  clear() {
    this._timeoutId !== null && (window.clearTimeout(this._timeoutId), this._timeoutId = null), this._tickId !== null && (window.clearInterval(this._tickId), this._tickId = null), this.active = null;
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
  scheduleDelayed(e, t, i, n) {
    this.clear();
    const o = Math.min(480, Math.max(1, Math.round(Number(e)) || 30)) * 6e4;
    this.active = {
      expiresAt: Date.now() + o,
      label: t
    }, this._timeoutId = window.setTimeout(() => {
      this.clear(), i.run(n), this._host.requestUpdate();
    }, o), this._tickId = window.setInterval(() => {
      (!this.active || Date.now() >= this.active.expiresAt) && this._tickId !== null && (window.clearInterval(this._tickId), this._tickId = null), this._host.requestUpdate();
    }, 1e3), this.closeDialog();
  }
  renderButton(e) {
    const t = this.active ? Qn(this.active.expiresAt - Date.now()) : null, i = t ? `Timer active (${t} remaining)` : e.title || "Schedule action";
    return d`
      <button
        type="button"
        class="schedule-btn ${t ? "active" : ""}"
        ?disabled=${!!e.disabled}
        aria-label=${i}
        title=${i}
        @pointerdown=${(n) => n.stopPropagation()}
        @pointerup=${(n) => n.stopPropagation()}
        @contextmenu=${(n) => n.stopPropagation()}
        @keydown=${(n) => n.stopPropagation()}
        @click=${(n) => {
      n.stopPropagation(), e.disabled || e.onOpen();
    }}
      >
        <ha-icon .icon=${t ? "mdi:timer" : "mdi:timer-outline"}></ha-icon>
        ${t ? d`<span>${t}</span>` : f}
      </button>
    `;
  }
  renderDialog(e) {
    if (!this.open) return f;
    const t = e.actions || [], i = e.modes || [], n = !!e.levelLabel && (!e.showLevelForActions || e.showLevelForActions.includes(this.action)), a = !!e.modeLabel && i.length > 0 && (!e.showModeForActions || e.showModeForActions.includes(this.action)), o = !!e.tempLabel && (!e.showTempForActions || e.showTempForActions.includes(this.action)), c = this.active ? Qn(this.active.expiresAt - Date.now()) : null, s = e.title || "Schedule Action";
    return d`
      <div
        class="schedule-dialog-overlay"
        @pointerdown=${(l) => l.stopPropagation()}
        @click=${(l) => {
      l.stopPropagation(), this.closeDialog();
    }}
      >
        <div
          class="schedule-dialog"
          role="dialog"
          aria-modal="true"
          aria-label=${s}
          @click=${(l) => l.stopPropagation()}
          @keydown=${(l) => {
      l.stopPropagation(), l.key === "Escape" && this.closeDialog();
    }}
        >
          <div class="schedule-dialog-header">
            <h2 class="schedule-dialog-title">${s}</h2>
            <button
              type="button"
              class="schedule-dialog-close"
              aria-label="Close"
              @click=${() => this.closeDialog()}
            >
              <ha-icon .icon=${"mdi:close"}></ha-icon>
            </button>
          </div>

          ${c && this.active ? d`
                <div class="schedule-active-banner" role="status">
                  <span>Active: ${this.active.label} in ${c}</span>
                  <button
                    type="button"
                    class="schedule-cancel-link"
                    @click=${this.cancelActive}
                  >
                    Cancel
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
              @input=${(l) => {
      const h = parseFloat(l.target.value);
      this.minutes = Number.isNaN(h) ? 30 : h, this._host.requestUpdate();
    }}
              min="1"
              max="480"
            />
            <div class="schedule-presets">
              ${bo.map(
      (l) => d`
                  <button
                    type="button"
                    class="schedule-preset-btn ${this.minutes === l ? "active" : ""}"
                    @click=${() => {
        this.minutes = l, this._host.requestUpdate();
      }}
                  >
                    ${l >= 60 ? `${l / 60}h` : `${l}m`}
                  </button>
                `
    )}
            </div>
          </div>

          ${t.length > 0 ? d`
                <div class="schedule-form-group">
                  <label class="schedule-form-label">Action</label>
                  <select
                    class="schedule-form-select"
                    name="schedule_action"
                    @change=${(l) => {
      this.action = l.target.value, this._host.requestUpdate();
    }}
                  >
                    ${t.map(
      (l) => d`
                        <option value=${l.value} .selected=${this.action === l.value}>
                          ${l.label}
                        </option>
                      `
    )}
                  </select>
                </div>
              ` : f}

          ${a ? d`
                <div class="schedule-form-group">
                  <label class="schedule-form-label">${e.modeLabel}</label>
                  <select
                    class="schedule-form-select"
                    name="schedule_mode"
                    @change=${(l) => {
      this.mode = l.target.value, this._host.requestUpdate();
    }}
                  >
                    ${i.map(
      (l) => d`
                        <option value=${l} .selected=${this.mode === l}>
                          ${vo(l)}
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
                    @input=${(l) => {
      const h = parseFloat(l.target.value);
      Number.isNaN(h) || (this.temperature = h, this._host.requestUpdate());
    }}
                    min=${e.tempMin ?? 16}
                    max=${e.tempMax ?? 30}
                    step=${e.tempStep ?? 0.5}
                  />
                </div>
              ` : f}

          ${n ? d`
                <div class="schedule-form-group">
                  <label class="schedule-form-label">${e.levelLabel}</label>
                  <input
                    type="number"
                    class="schedule-form-input"
                    name="schedule_level"
                    .value=${String(this.level)}
                    @input=${(l) => {
      const h = parseFloat(l.target.value);
      Number.isNaN(h) || (this.level = h, this._host.requestUpdate());
    }}
                    min=${e.levelMin ?? 0}
                    max=${e.levelMax ?? 100}
                    step=${e.levelStep ?? 1}
                  />
                </div>
              ` : f}

          <div class="action-buttons">
            <button
              type="button"
              class="schedule-btn-primary"
              ?disabled=${e.feedback.pending}
              @click=${() => {
      e.feedback.run(
        () => e.onSubmit({
          minutes: Math.min(480, Math.max(1, Math.round(Number(this.minutes)) || 30)),
          action: this.action,
          mode: this.mode,
          level: this.level,
          temperature: this.temperature
        })
      );
    }}
            >
              Schedule Action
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
function ea(r) {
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
  ].includes(r);
}
const yo = /* @__PURE__ */ new Set([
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
]), xo = /* @__PURE__ */ new Set([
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
]), ui = class ui extends ue {
  constructor() {
    super(...arguments), this._ticker = new Ge(this), this._sparkline = new Ea(this), this._feedback = new Pe(this), this._schedule = new St(this), this._optimistic = new wt(this), this._gesture = new Ce({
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
      hasTap: () => b(this._effectiveTapAction()),
      hasHold: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    });
  }
  _isEntityUnavailable() {
    var e, t, i;
    return at((i = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : i[((t = this._config) == null ? void 0 : t.entity) ?? ""]);
  }
  _effectiveTapAction() {
    if (!this._config) return;
    if (this._config.tap_action !== void 0) return this._config.tap_action;
    if (this._isEntityUnavailable()) return { action: "more-info" };
    const e = this._config.entity.split(".")[0];
    if (yo.has(e))
      return { action: "toggle" };
  }
  _executeTileAction(e) {
    if (!this.hass || !this._config || !b(e)) return;
    const t = this._config.entity, i = t.split(".")[0], n = i === "lock" ? "medium" : "light", a = (e == null ? void 0 : e.entity) || t;
    if (!((e == null ? void 0 : e.action) === "toggle" && a === t && !this._isEntityUnavailable() && xo.has(i))) {
      M(this, this.hass, e, t, n, this._feedback.actionCallbacks);
      return;
    }
    const c = this.hass.states[t], s = !!c && ["on", "playing", "unlocked", "open"].includes(c.state), l = !(this._optimistic.value ?? s), h = {
      onConfirm: (m, g) => {
        this._feedback.requestConfirm(m, () => {
          this._optimistic.set(l, c), g();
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
    e != null && e.confirmation || this._optimistic.set(l, c), M(this, this.hass, e, t, n, h);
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
    this._schedule.syncSelects(this.shadowRoot), !(!this.hass || !this._config || !this._config.show_sparkline) && this._sparkline.maybeFetch(
      this.hass,
      this._config.entity,
      this._config.sparkline_hours || 12
    );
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
        Z("Appearance", "mdi:palette-outline", [
          D(
            {
              name: "accent",
              selector: {
                select: {
                  options: Ze,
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
                  options: Xe,
                  mode: "dropdown"
                }
              }
            },
            { name: "show_schedule", selector: { boolean: {} } }
          )
        ]),
        Z("Sparkline", "mdi:chart-line", [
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
        De()
      ],
      computeLabel: Ee({
        sparkline_layout: "Sparkline Layout",
        show_schedule: "Show Schedule Button"
      }),
      computeHelper: Me({
        show_sparkline: "Displays a subtle history curve for numeric sensors.",
        sparkline_layout: "Right automatically falls back to Background on narrow tiles.",
        sparkline_hours: "History lookback window (1–72 hours)."
      })
    };
  }
  _renderSparkSvg(e, t, i) {
    const n = i === "background", a = `${e} L 200 40 L 0 40 Z`, o = n ? "0.24" : "0.28", c = n ? "1.75" : "1.9", s = n ? "0.52" : "0.92", l = n ? "" : `filter:drop-shadow(0 0 4px color-mix(in srgb, ${t} 45%, transparent));`;
    return d`
      <svg viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true">
        ${It`
          <defs>
            <linearGradient id="mm-spark-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="${t}" stop-opacity="${o}"></stop>
              <stop offset="100%" stop-color="${t}" stop-opacity="0.02"></stop>
            </linearGradient>
          </defs>
          <path class="spark-area" d=${a} fill="url(#mm-spark-grad)"></path>
          <path
            class="spark-line"
            d=${e}
            fill="none"
            stroke=${t}
            stroke-width=${c}
            stroke-opacity=${s}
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
    if (!e) return Ve(this._config.entity);
    const t = this._config.entity.split(".")[0], i = at(e), n = !i && ["on", "playing", "unlocked", "open"].includes(e.state), a = i ? !1 : this._optimistic.value ?? n, o = this._optimistic.value === null ? e.state : t === "lock" ? a ? "unlocked" : "locked" : t === "cover" ? a ? "open" : "closed" : a ? "on" : "off", c = t === "lock" ? o === "locked" ? "green" : "red" : this._config.accent || "amber", s = $[c] || $.amber, l = i ? !1 : t === "lock" ? !0 : a, h = t === "sensor" && !i ? Gt(
      e,
      this._config.thresholds,
      this._config.auto_color !== !1
    ) : null, m = (h == null ? void 0 : h.level) === "warning" || (h == null ? void 0 : h.level) === "critical", g = a ? Vn(re(s.hex, [245, 158, 11]), s.hex) : h && m ? Vn(re(h.hex, [245, 158, 11]), h.hex) : "", u = h ? `background:${h.bg};color:${h.hex};${m ? `box-shadow:0 0 12px ${h.bg};` : ""}` : l ? `background:${s.bg};color:${s.hex};${a ? `box-shadow:0 0 12px ${s.bg};` : ""}` : "", _ = !!this._config.show_sparkline, v = this._config.sparkline_layout || "background", y = _ && v === "bottom", S = _ && v === "background", x = _ && v === "right", w = _ && !i && this._sparkline.points.length >= 2 ? Ma(this._sparkline.points, 200, 40, 5) : "", A = h ? h.hex : s.hex, P = _ && this._sparkline.loading && !i && !w, F = e.attributes.unit_of_measurement || "", U = i ? "Unavailable" : t === "scene" ? "Activate" : F ? `${o}${F}` : o, z = this._config.secondary_info, q = qe(e, z, U), C = z === "last-changed" || z === "last-updated", R = this._config.name || e.attributes.friendly_name || this._config.entity, I = b(this._effectiveTapAction()) || b(this._config.hold_action) || b(this._config.double_tap_action), Y = d`
      <div class="icon-circle" style=${u}>
        <ha-icon
          .icon=${this._config.icon || e.attributes.icon || "mdi:lightbulb"}
        ></ha-icon>
      </div>
      <div class="text">
        <div class="name" title=${R}>${R}</div>
        ${q ? d`<div
              class="state"
              title=${q}
              style=${`${a ? `color:${B(s.hex)};` : ""}${C ? "text-transform:none;" : ""}`}
            >
              ${q}
            </div>` : ""}
      </div>
    `;
    return d`
      <div
        class="tile ${y ? "spark-bottom" : ""} ${x ? "spark-right" : ""} ${I ? "interactive" : ""} ${i ? "unavailable" : ""} ${this._feedback.stateClass}"
        role=${I ? "button" : f}
        tabindex=${I ? "0" : f}
        aria-label=${`${R}: ${q || U}`}
        style=${g}
        @pointerdown=${this._gesture.onPointerDown}
        @pointermove=${this._gesture.onPointerMove}
        @pointerup=${this._gesture.onPointerUp}
        @pointercancel=${this._gesture.onPointerCancel}
        @click=${this._gesture.onClick}
        @contextmenu=${this._gesture.onContextMenu}
        @keydown=${this._gesture.onKeyDown}
      >
        ${this._feedback.renderConfirm()}
        ${y ? d`
              <div class="tile-header">${Y}</div>
              ${w ? d`<div class="spark-bottom-wrap">
                    ${this._renderSparkSvg(w, A, "bottom")}
                  </div>` : P ? d`<div class="spark-bottom-skeleton mm-shimmer" aria-hidden="true"></div>` : ""}
            ` : d`
              ${S ? w ? d`<div class="spark-bg">
                      ${this._renderSparkSvg(w, A, "background")}
                    </div>` : P ? d`<div class="spark-bg-skeleton mm-shimmer" aria-hidden="true"></div>` : "" : ""}
              ${Y}
              ${x ? w ? d`<div class="spark-inline">
                      ${this._renderSparkSvg(w, A, "right")}
                    </div>` : P ? d`<div class="spark-inline-skeleton mm-shimmer" aria-hidden="true"></div>` : "" : ""}
            `}
        ${this._config.show_schedule && ea(t) ? this._schedule.renderButton({
      disabled: i,
      onOpen: () => this._schedule.openDialog({
        minutes: 30,
        action: a ? "turn_off" : "turn_on"
      })
    }) : f}
      </div>
      ${this._config.show_schedule && ea(t) ? this._schedule.renderDialog({
      hass: this.hass,
      entity: e,
      feedback: this._feedback,
      title: `Schedule ${R}`,
      actions: [
        { value: "turn_off", label: "Turn Off" },
        { value: "turn_on", label: "Turn On" },
        { value: "toggle", label: "Toggle" }
      ],
      onSubmit: ({ minutes: E, action: O }) => {
        const G = O === "turn_on" ? "Turn on" : O === "toggle" ? "Toggle" : "Turn off";
        this._schedule.scheduleDelayed(
          E,
          G,
          this._feedback,
          () => this.hass.callService("homeassistant", O, {
            entity_id: this._config.entity
          })
        );
      }
    }) : f}
    `;
  }
};
ui.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, ui.styles = [
  Ae,
  kt,
  ce`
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
let en = ui;
ye("matte-control-tile", en);
const Ii = /* @__PURE__ */ new Set([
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
]), ta = /* @__PURE__ */ new Set([
  "light",
  "switch",
  "fan",
  "input_boolean",
  "climate",
  "water_heater",
  "media_player",
  "siren",
  "humidifier"
]), wo = /* @__PURE__ */ new Set([
  "on",
  "running",
  "active",
  "heating",
  "cooling",
  "open",
  "detected"
]);
function za(r) {
  const e = r.trim();
  if (!e) return "Unknown";
  const t = e.toLowerCase();
  if (t === "home") return "Home";
  if (t === "not_home") return "Away";
  if (t === "unknown") return "Unknown";
  const i = e.replace(/_/g, " ");
  return i.charAt(0).toUpperCase() + i.slice(1);
}
function ct(r) {
  const e = String(r.state ?? "").trim().toLowerCase();
  if (!e || e === "unavailable" || e === "unknown") return !1;
  switch (r.entity_id.split(".")[0]) {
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
      if (wo.has(e)) return !0;
      const i = Number(e);
      return !Number.isNaN(i) && i > 0;
    }
    default:
      return e === "on" || e === "active" || e === "open" || e === "running";
  }
}
function Oa(r, e = $.blue.hex) {
  if (r) {
    const t = r.trim().toLowerCase();
    return t in $ ? $[t].hex : X(re(r, re(e, [96, 165, 250])));
  }
  return e;
}
function ke(r) {
  var a, o;
  const e = r.entity_id.split(".")[0], t = String(r.state ?? "").trim().toLowerCase(), i = String(((a = r.attributes) == null ? void 0 : a.device_class) ?? "").toLowerCase(), n = String(((o = r.attributes) == null ? void 0 : o.hvac_action) ?? "").toLowerCase();
  return e === "lock" && (t === "unlocked" || t === "jammed" || t === "unlocking") || e === "binary_sensor" && (Di.has(i) || i === "battery") || e === "alarm_control_panel" && t === "triggered" || e === "vacuum" && t === "error" ? $.red.hex : e === "light" || e === "climate" && (t === "heat" || n === "heating") || e === "binary_sensor" && En.has(i) || e === "alarm_control_panel" ? $.amber.hex : e === "water_heater" || e === "fan" || e === "cover" || e === "vacuum" || e === "binary_sensor" && (Mn.has(i) || i === "running") ? $.cyan.hex : e === "person" && t === "home" ? $.green.hex : $.blue.hex;
}
function tn(r) {
  const e = re(r, [96, 165, 250]);
  return `background:color-mix(in srgb, ${r} 16%, var(--mm-bg));border-color:${p(e, 0.48)};box-shadow:0 0 12px ${p(e, 0.22)};`;
}
function Ha(r) {
  switch (r) {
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
function Fa(r, e) {
  var c, s, l, h, m, g, u;
  const t = String(e ?? "").trim(), i = t.toLowerCase(), n = i.replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
  if (!t || i === "unknown" || i === "unavailable")
    return "mdi:map-marker-question-outline";
  if (i === "home") {
    const _ = (l = (s = (c = r == null ? void 0 : r.states) == null ? void 0 : c["zone.home"]) == null ? void 0 : s.attributes) == null ? void 0 : l.icon;
    return typeof _ == "string" && _.trim() ? _.trim() : "mdi:home";
  }
  if (i === "not_home")
    return "mdi:home-export-outline";
  const a = r == null ? void 0 : r.states;
  if (a) {
    const _ = n ? a[`zone.${n}`] : void 0;
    if (typeof ((h = _ == null ? void 0 : _.attributes) == null ? void 0 : h.icon) == "string" && _.attributes.icon.trim())
      return _.attributes.icon.trim();
    for (const v of Object.values(a)) {
      if (!((m = v == null ? void 0 : v.entity_id) != null && m.startsWith("zone."))) continue;
      const y = v.entity_id.slice(5).toLowerCase();
      if (String(((g = v.attributes) == null ? void 0 : g.friendly_name) || "").trim().toLowerCase() === i || y === i || n && y === n) {
        const x = (u = v.attributes) == null ? void 0 : u.icon;
        if (typeof x == "string" && x.trim()) return x.trim();
      }
    }
  }
  const o = r == null ? void 0 : r.areas;
  if (o) {
    const _ = o[t] ?? (n ? o[n] : void 0);
    if (typeof (_ == null ? void 0 : _.icon) == "string" && _.icon.trim())
      return _.icon.trim();
    for (const v of Object.values(o)) {
      if (!v) continue;
      const y = String(v.area_id || "").toLowerCase();
      if ((String(v.name || "").trim().toLowerCase() === i || y === i || n && y === n) && typeof v.icon == "string" && v.icon.trim())
        return v.icon.trim();
    }
  }
  return "mdi:map-marker";
}
const Ki = {
  light: {
    label: "Lights On",
    singular: "Light",
    plural: "Lights",
    icon: "mdi:lightbulb-group",
    color: $.amber.hex,
    match: (r) => r.entity_id.startsWith("light.") && r.state === "on"
  },
  door: {
    label: "Doors Open",
    singular: "Door",
    plural: "Doors",
    icon: "mdi:door-open",
    color: $.amber.hex,
    match: (r) => {
      var e;
      return r.entity_id.startsWith("binary_sensor.") && ["door", "garage_door", "opening"].includes(
        String(((e = r.attributes) == null ? void 0 : e.device_class) || "").toLowerCase()
      ) && r.state === "on";
    }
  },
  window: {
    label: "Windows Open",
    singular: "Window",
    plural: "Windows",
    icon: "mdi:window-open-variant",
    color: $.amber.hex,
    match: (r) => {
      var e;
      return r.entity_id.startsWith("binary_sensor.") && String(((e = r.attributes) == null ? void 0 : e.device_class) || "").toLowerCase() === "window" && r.state === "on";
    }
  },
  lock: {
    label: "Locks Unlocked",
    singular: "Unlocked",
    plural: "Unlocked",
    icon: "mdi:lock-open-variant",
    color: $.red.hex,
    match: (r) => r.entity_id.startsWith("lock.") && ["unlocked", "jammed", "unlocking"].includes(String(r.state).toLowerCase())
  },
  climate: {
    label: "Climate Active",
    singular: "Climate",
    plural: "Climate",
    icon: "mdi:thermostat",
    color: $.amber.hex,
    match: (r) => r.entity_id.startsWith("climate.") && ct(r)
  },
  cover: {
    label: "Covers Open",
    singular: "Open",
    plural: "Open",
    icon: "mdi:blinds-open",
    color: $.cyan.hex,
    match: (r) => r.entity_id.startsWith("cover.") && ct(r)
  },
  media_player: {
    label: "Media Playing",
    singular: "Playing",
    plural: "Playing",
    icon: "mdi:play-circle-outline",
    color: $.blue.hex,
    match: (r) => r.entity_id.startsWith("media_player.") && ct(r)
  },
  person: {
    label: "People Home",
    singular: "Home",
    plural: "Home",
    icon: "mdi:account-group",
    color: $.green.hex,
    match: (r) => r.entity_id.startsWith("person.") && String(r.state).toLowerCase() === "home"
  }
}, pi = class pi extends ue {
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
              options: Object.keys(Ki).map(
                (e) => ({ value: e, label: Ki[e].label })
              )
            }
          }
        },
        Z("Auto-Count Filtering", "mdi:filter-outline", [
          { name: "exclude_entities", selector: { entity: { multiple: !0 } } },
          { name: "include_groups", selector: { boolean: {} } }
        ]),
        Z("Appearance", "mdi:palette-outline", [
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
        De()
      ],
      computeLabel: Ee({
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
      computeHelper: Me({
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
    return Fa(this.hass, e);
  }
  _describe(e) {
    const t = e.entity_id.split(".")[0], i = String(e.attributes.device_class || "").toLowerCase(), n = e.attributes.friendly_name || e.entity_id, a = ct(e);
    if (t === "person")
      return {
        icon: this._resolvePersonLocationIcon(e.state),
        color: "var(--mm-icon-color)",
        text: n,
        sub: za(e.state)
      };
    if (t === "lock") {
      const o = e.state === "locked";
      return {
        icon: o ? "mdi:lock" : "mdi:lock-open-variant",
        color: o ? $.green.hex : $.red.hex,
        text: o ? "Locked" : "Unlocked"
      };
    }
    if (t === "scene")
      return {
        icon: e.attributes.icon || "mdi:palette",
        color: $.amber.hex,
        text: n
      };
    if (t === "sensor") {
      const o = Number(e.state), c = e.attributes.unit_of_measurement || "";
      return i === "temperature" ? {
        icon: "mdi:thermometer",
        color: $.amber.hex,
        text: `${Number.isNaN(o) ? e.state : o.toFixed(1)}${c}`
      } : i === "humidity" ? {
        icon: "mdi:water",
        color: $.blue.hex,
        text: `${Number.isNaN(o) ? e.state : Math.round(o)}${c}`
      } : i === "carbon_dioxide" || e.entity_id.includes("co2") ? Number.isNaN(o) ? {
        icon: "mdi:molecule-co2",
        color: "var(--mm-icon-color)",
        text: `CO₂ ${e.state}`
      } : { icon: "mdi:molecule-co2", color: o < 800 ? $.green.hex : o < 1200 ? $.amber.hex : $.red.hex, text: `CO₂ ${Math.round(o)} ppm` } : i === "volatile_organic_compounds" || i === "volatile_organic_compounds_parts" || e.entity_id.includes("tvoc") ? Number.isNaN(o) ? {
        icon: "mdi:weather-windy",
        color: "var(--mm-icon-color)",
        text: `TVOC ${e.state}`
      } : { icon: "mdi:weather-windy", color: "#2DD4BF", text: `TVOC ${Math.round(o)}` } : {
        icon: e.attributes.icon || "mdi:gauge",
        color: "var(--mm-icon-color)",
        text: `${e.state} ${c}`.trim()
      };
    }
    return t === "binary_sensor" ? {
      icon: e.attributes.icon || Ha(i),
      color: a ? ke(e) : "var(--mm-icon-color)",
      text: n
    } : t === "climate" ? {
      icon: e.attributes.icon || "mdi:thermostat",
      color: a ? ke(e) : "var(--mm-icon-color)",
      text: n
    } : t === "water_heater" ? {
      icon: e.attributes.icon || "mdi:water-boiler",
      color: a ? ke(e) : "var(--mm-icon-color)",
      text: n
    } : t === "cover" ? {
      icon: e.attributes.icon || (a ? "mdi:blinds-open" : "mdi:blinds"),
      color: a ? ke(e) : "var(--mm-icon-color)",
      text: n
    } : t === "media_player" ? {
      icon: e.attributes.icon || (a ? "mdi:play-circle-outline" : "mdi:television"),
      color: a ? ke(e) : "var(--mm-icon-color)",
      text: n
    } : t === "alarm_control_panel" ? {
      icon: e.attributes.icon || (a ? "mdi:shield-alert" : "mdi:shield-check"),
      color: a ? ke(e) : $.green.hex,
      text: n
    } : t === "vacuum" ? {
      icon: e.attributes.icon || "mdi:robot-vacuum",
      color: a ? ke(e) : "var(--mm-icon-color)",
      text: n
    } : {
      icon: e.attributes.icon || "mdi:circle-medium",
      color: a ? ke(e) : "var(--mm-icon-color)",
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
      const a = Ki[n];
      if (!a) continue;
      const o = t.filter((m) => a.match(m));
      if (o.length === 0) continue;
      const c = o.length, s = `${c} ${c === 1 ? a.singular : a.plural}`, l = o.map((m) => m.attributes.friendly_name || m.entity_id).join(", ");
      let h = a.color;
      n === "climate" && o.every(
        (m) => {
          var g;
          return String(m.state).toLowerCase() === "cool" || String(((g = m.attributes) == null ? void 0 : g.hvac_action) || "").toLowerCase() === "cooling";
        }
      ) && (h = $.blue.hex), e.push({
        key: `preset:${n}`,
        icon: a.icon,
        color: h,
        text: s,
        tooltip: `${s}: ${l}`,
        count: c,
        highlighted: !0,
        firstEntityId: (i = o[0]) == null ? void 0 : i.entity_id,
        matches: o
      });
    }
    return (this._config.count_pills ?? []).forEach((n, a) => {
      var u, _, v;
      let o;
      if (n.entities && n.entities.length > 0)
        o = n.entities.map((y) => this.hass.states[y]).filter((y) => !!y);
      else {
        const y = (u = n.domain) == null ? void 0 : u.trim().toLowerCase(), S = (_ = n.device_class) == null ? void 0 : _.trim().toLowerCase();
        o = t.filter((x) => {
          var w;
          return !(y && x.entity_id.split(".")[0] !== y || S && String(((w = x.attributes) == null ? void 0 : w.device_class) || "").toLowerCase() !== S);
        });
      }
      const c = n.state !== void 0 ? String(n.state).trim().toLowerCase() : void 0, s = o.filter(
        (y) => c !== void 0 ? String(y.state ?? "").trim().toLowerCase() === c : ct(y)
      );
      if (s.length === 0 && n.hide_when_zero !== !1) return;
      const l = s.length, h = n.name ? `${l} ${n.name}` : `${l} Active`, m = s.map((y) => y.attributes.friendly_name || y.entity_id).join(", "), g = s.length > 0 ? ke(s[0]) : $.blue.hex;
      e.push({
        key: `custom:${a}`,
        icon: n.icon || "mdi:counter",
        color: Oa(n.color, g),
        text: h,
        tooltip: s.length > 0 ? `${h}: ${m}` : h,
        count: l,
        highlighted: l > 0,
        firstEntityId: (v = s[0]) == null ? void 0 : v.entity_id,
        tapAction: n.tap_action,
        matches: s
      });
    }), e;
  }
  _getGesture(e) {
    let t = this._gestures.get(e);
    return t || (t = new Ce({
      onTap: () => {
        var i;
        !this.hass || !this._config || (b(this._config.tap_action) ? M(
          this,
          this.hass,
          this._config.tap_action,
          e,
          "light",
          this._feedback.actionCallbacks
        ) : ((i = this.hass.states[e]) == null ? void 0 : i.state) === "unavailable" && M(this, this.hass, { action: "more-info" }, e, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || !b(this._config.hold_action) || M(
          this,
          this.hass,
          this._config.hold_action,
          e,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || !b(this._config.double_tap_action) || M(
          this,
          this.hass,
          this._config.double_tap_action,
          e,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => {
        var i, n, a;
        return b((i = this._config) == null ? void 0 : i.tap_action) || ((a = (n = this.hass) == null ? void 0 : n.states[e]) == null ? void 0 : a.state) === "unavailable";
      },
      hasHold: () => {
        var i;
        return b((i = this._config) == null ? void 0 : i.hold_action);
      },
      hasDoubleTap: () => {
        var i;
        return b((i = this._config) == null ? void 0 : i.double_tap_action);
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
    return i || (i = new Ce({
      onTap: () => {
        if (!this.hass || !this._config) return;
        const n = this._countMeta.get(t), a = (n == null ? void 0 : n.tapAction) ?? this._config.tap_action;
        b(a) ? M(
          this,
          this.hass,
          a,
          n == null ? void 0 : n.entityId,
          "light",
          this._feedback.actionCallbacks
        ) : (a == null ? void 0 : a.action) !== "none" && n && n.matchCount > 0 && (L(this, "selection"), this._expandedCountKey = this._expandedCountKey === n.key ? null : n.key);
      },
      onHold: () => {
        if (!this.hass || !this._config || !b(this._config.hold_action)) return;
        const n = this._countMeta.get(t);
        M(
          this,
          this.hass,
          this._config.hold_action,
          n == null ? void 0 : n.entityId,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        if (!this.hass || !this._config || !b(this._config.double_tap_action)) return;
        const n = this._countMeta.get(t);
        M(
          this,
          this.hass,
          this._config.double_tap_action,
          n == null ? void 0 : n.entityId,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => {
        var o;
        const n = this._countMeta.get(t), a = (n == null ? void 0 : n.tapAction) ?? ((o = this._config) == null ? void 0 : o.tap_action);
        return b(a) || !!((a == null ? void 0 : a.action) !== "none" && n && n.matchCount > 0);
      },
      hasHold: () => {
        var n;
        return b((n = this._config) == null ? void 0 : n.hold_action);
      },
      hasDoubleTap: () => {
        var n;
        return b((n = this._config) == null ? void 0 : n.double_tap_action);
      }
    }), this._gestures.set(t, i)), i;
  }
  _handleDrawerEntityTap(e) {
    const t = e.entity_id.split(".")[0];
    Ii.has(t) ? (L(this, "light"), this._feedback.run(() => Ca(this.hass, e.entity_id))) : (L(this, "light"), Ue(this, e.entity_id));
  }
  _getBulkAction(e) {
    const t = e.filter(
      (a) => Ii.has(a.entity_id.split(".")[0])
    );
    if (t.length < 2) return null;
    const i = new Set(t.map((a) => a.entity_id.split(".")[0]));
    if (i.size === 1) {
      const a = [...i][0];
      if (a === "lock") {
        const o = t.filter((s) => s.state !== "locked");
        if (o.length < 2) return null;
        const c = o.map((s) => s.entity_id);
        return {
          label: "Lock all",
          icon: "mdi:lock",
          run: () => this._feedback.callService(this.hass, "lock", "lock", { entity_id: c })
        };
      }
      if (a === "cover") {
        const o = t.filter((s) => s.state !== "closed");
        if (o.length < 2) return null;
        const c = o.map((s) => s.entity_id);
        return {
          label: "Close all",
          icon: "mdi:blinds",
          run: () => this._feedback.callService(this.hass, "cover", "close_cover", { entity_id: c })
        };
      }
      if (a === "valve") {
        const o = t.filter((s) => s.state !== "closed");
        if (o.length < 2) return null;
        const c = o.map((s) => s.entity_id);
        return {
          label: "Close all",
          icon: "mdi:valve-closed",
          run: () => this._feedback.callService(this.hass, "valve", "close_valve", { entity_id: c })
        };
      }
      if (a === "vacuum") {
        const o = t.filter((s) => s.state !== "docked");
        if (o.length < 2) return null;
        const c = o.map((s) => s.entity_id);
        return {
          label: "Dock all",
          icon: "mdi:home",
          run: () => this._feedback.callService(this.hass, "vacuum", "return_to_base", { entity_id: c })
        };
      }
      if (ta.has(a)) {
        const o = t.filter((s) => s.state !== "off" && s.state !== "idle" && s.state !== "standby");
        if (o.length < 2) return null;
        const c = o.map((s) => s.entity_id);
        return {
          label: "Turn all off",
          icon: a === "light" ? "mdi:lightbulb-off-outline" : "mdi:power",
          run: () => this._feedback.callService(this.hass, a, "turn_off", { entity_id: c })
        };
      }
    }
    const n = t.filter(
      (a) => ta.has(a.entity_id.split(".")[0]) && a.state !== "off" && a.state !== "idle" && a.state !== "standby"
    );
    if (n.length >= 2) {
      const a = n.map((o) => o.entity_id);
      return {
        label: "Turn all off",
        icon: "mdi:power",
        run: () => this._feedback.callService(this.hass, "homeassistant", "turn_off", { entity_id: a })
      };
    }
    return null;
  }
  _renderCountDrawer(e) {
    const t = this._getBulkAction(e.matches), i = re(e.color, [96, 165, 250]), n = `background:${p(i, 0.16)};border-color:${p(i, 0.45)};color:${B(e.color)};`;
    return d`
      <div class="drawer" role="region" aria-label=${`${e.text} entities`}>
        ${e.matches.map((a) => {
      const o = this._describe(a), c = a.entity_id.split(".")[0], s = Ii.has(c), l = a.attributes.friendly_name || a.entity_id;
      return d`
            <button
              type="button"
              class="drawer-chip"
              title=${s ? `Toggle ${l} (right-click for details)` : `View ${l}`}
              @click=${() => this._handleDrawerEntityTap(a)}
              @contextmenu=${(h) => {
        h.preventDefault(), L(this, "light"), Ue(this, a.entity_id);
      }}
            >
              <ha-icon
                .icon=${o.icon}
                style="color:${B(ke(a))};"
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
    const a = String(e.state ?? "").trim().toLowerCase(), o = a === "home" ? $.green.hex : a === "not_home" || a === "unknown" || a === "unavailable" || !a ? "var(--mm-subtle)" : $.blue.hex, c = e.attributes.friendly_name || e.entity_id;
    return d`
      <span class="avatar-wrap">
        <img class="person-avatar" src=${n} alt=${c} />
        <span class="avatar-dot" style="background:${o};"></span>
      </span>
    `;
  }
  _renderPill(e, t, i, n, a, o, c) {
    const s = this._getGesture(e.entity_id), l = e.state === "unavailable", h = b(this._config.tap_action) || b(this._config.hold_action) || b(this._config.double_tap_action) || l, m = e.attributes.friendly_name || e.entity_id, g = o ? `${m}: ${o}` : a === m ? m : `${m}: ${a}`;
    return d`
      <div
        class="${t} ${h ? "interactive" : ""}"
        style=${c ?? f}
        role=${h ? "button" : f}
        tabindex=${h ? "0" : f}
        aria-label=${g}
        title=${g}
        @pointerdown=${s.onPointerDown}
        @pointermove=${s.onPointerMove}
        @pointercancel=${s.onPointerCancel}
        @pointerup=${s.onPointerUp}
        @click=${s.onClick}
        @contextmenu=${s.onContextMenu}
        @keydown=${s.onKeyDown}
      >
        ${this._renderPersonLeading(e, i, n)}
        <span class="pill-text">${a}${o ? d`<span class="pill-sub"> · ${o}</span>` : f}</span>
      </div>
    `;
  }
  _renderCountPill(e) {
    const t = this._getCountGesture(e), i = e.tapAction ?? this._config.tap_action, n = (i == null ? void 0 : i.action) !== "none" && !b(i) && e.matches.length > 0, a = n && this._expandedCountKey === e.key, o = b(i) || n || b(this._config.hold_action) || b(this._config.double_tap_action), c = e.highlighted ? tn(e.color) : f, s = e.highlighted ? B(e.color) : "var(--mm-icon-color)";
    return d`
      <div
        class="pill ${e.highlighted ? "highlight" : ""} ${o ? "interactive" : ""}"
        style=${c}
        role=${o ? "button" : f}
        tabindex=${o ? "0" : f}
        aria-expanded=${n ? a ? "true" : "false" : f}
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
        <ha-icon .icon=${e.icon} style="color:${s};"></ha-icon>
        <span class="pill-text">${e.text}</span>
        ${n ? d`<ha-icon
              class="pill-chevron ${a ? "open" : ""}"
              icon="mdi:chevron-down"
            ></ha-icon>` : f}
      </div>
    `;
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const e = (this._config.entities || []).map((c) => this.hass.states[c]).filter((c) => !!c), t = this._collectCountPills(), i = (this._config.active_only_entities || []).map((c) => this.hass.states[c]).filter((c) => !!(c && ct(c))), n = e.length + t.length + i.length, a = [
      "row",
      this._config.layout === "scroll" ? "scroll" : "",
      this._config.align === "center" ? "align-center" : this._config.align === "right" ? "align-right" : "",
      this._feedback.stateClass
    ].filter(Boolean).join(" ");
    if (this._expandedFoundInRender = !1, n === 0) {
      if (this._config.hide_when_empty !== !1)
        return this.toggleAttribute("hidden", !0), d``;
      this.toggleAttribute("hidden", !1);
      const c = this._config.empty_text || "All clear";
      return d`
        <div class=${a}>
          <div class="pill" aria-label=${c} title=${c}>
            <ha-icon icon="mdi:check-circle-outline" style="color:${$.green.hex};"></ha-icon>
            <span class="pill-text">${c}</span>
          </div>
        </div>
      `;
    }
    this.toggleAttribute("hidden", !1);
    const o = this._expandedCountKey ? t.find((c) => {
      const s = c.tapAction ?? this._config.tap_action;
      return c.key === this._expandedCountKey && (s == null ? void 0 : s.action) !== "none" && !b(s) && c.matches.length > 0;
    }) : void 0;
    return this._expandedFoundInRender = !!o, d`
      <div style="position:relative;">
        ${this._feedback.renderConfirm()}
        <div class=${a}>
          ${e.map((c) => {
      const s = c.state === "unavailable", l = s ? {
        icon: c.attributes.icon || "mdi:alert-circle-outline",
        color: "var(--mm-subtle)",
        text: c.attributes.friendly_name || c.entity_id
      } : this._describe(c);
      return this._renderPill(
        c,
        `pill ${s ? "unavailable" : ""}`,
        l.icon,
        l.color,
        l.text,
        l.sub
      );
    })}
          ${t.map((c) => this._renderCountPill(c))}
          ${i.map((c) => {
      const s = this._describe(c), l = ke(c);
      return this._renderPill(
        c,
        "pill highlight",
        s.icon,
        B(l),
        s.text,
        s.sub,
        tn(l)
      );
    })}
        </div>
        ${o ? this._renderCountDrawer(o) : f}
      </div>
    `;
  }
};
pi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _expandedCountKey: { state: !0 }
}, pi.styles = [
  Ae,
  ce`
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
let nn = pi;
ye("matte-pill-bar", nn);
const gi = class gi extends ue {
  constructor() {
    super(...arguments), this._feedback = new Pe(this), this._gesture = new Ce({
      onTap: () => {
        const e = this._effectiveTapAction();
        !this.hass || !this._config || !b(e) || M(
          this,
          this.hass,
          e,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onHold: () => {
        !this.hass || !this._config || !b(this._config.hold_action) || M(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || !b(this._config.double_tap_action) || M(
          this,
          this.hass,
          this._config.double_tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => b(this._effectiveTapAction()),
      hasHold: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.double_tap_action);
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
        Z("Appearance", "mdi:palette-outline", [
          {
            name: "color",
            selector: {
              select: {
                options: Ze,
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
        De()
      ],
      computeLabel: Ee({
        color: "Icon / Highlight Color",
        highlight_when_active: "Highlight When Active",
        show_entity_picture: "Show Entity Picture"
      }),
      computeHelper: Me({
        color: "Pick an accent name or enter a custom hex color.",
        highlight_when_active: "Adds a tinted border and glow while the entity is active.",
        show_entity_picture: "Displays circular entity_picture avatar on person entities.",
        tap_action: "Defaults to More Info if not set."
      })
    };
  }
  _describe(e) {
    var c, s;
    const t = e.entity_id.split(".")[0], i = String(((c = e.attributes) == null ? void 0 : c.device_class) || "").toLowerCase(), n = (s = this._config.name) == null ? void 0 : s.trim(), a = n || e.attributes.friendly_name || e.entity_id, o = ct(e);
    if (t === "person")
      return {
        icon: Fa(this.hass, e.state),
        color: "var(--mm-icon-color)",
        text: a,
        sub: za(e.state)
      };
    if (t === "lock") {
      const l = e.state === "locked";
      return {
        icon: l ? "mdi:lock" : "mdi:lock-open-variant",
        color: l ? $.green.hex : $.red.hex,
        text: n || (l ? "Locked" : "Unlocked"),
        sub: n ? l ? "Locked" : "Unlocked" : void 0
      };
    }
    if (t === "scene")
      return {
        icon: e.attributes.icon || "mdi:palette",
        color: $.amber.hex,
        text: a
      };
    if (t === "sensor") {
      const l = Number(e.state), h = e.attributes.unit_of_measurement || "";
      let m = e.attributes.icon || "mdi:gauge", g = "var(--mm-icon-color)", u = `${e.state} ${h}`.trim();
      return i === "temperature" ? (m = "mdi:thermometer", g = $.amber.hex, u = `${Number.isNaN(l) ? e.state : l.toFixed(1)}${h}`) : i === "humidity" ? (m = "mdi:water", g = $.blue.hex, u = `${Number.isNaN(l) ? e.state : Math.round(l)}${h}`) : i === "carbon_dioxide" || e.entity_id.includes("co2") ? (m = "mdi:molecule-co2", g = Number.isNaN(l) ? "var(--mm-icon-color)" : l < 800 ? $.green.hex : l < 1200 ? $.amber.hex : $.red.hex, u = Number.isNaN(l) ? `CO₂ ${e.state}` : `CO₂ ${Math.round(l)} ppm`) : (i === "volatile_organic_compounds" || i === "volatile_organic_compounds_parts" || e.entity_id.includes("tvoc")) && (m = "mdi:weather-windy", g = "#2DD4BF", u = Number.isNaN(l) ? `TVOC ${e.state}` : `TVOC ${Math.round(l)}`), n ? { icon: m, color: g, text: n, sub: u } : { icon: m, color: g, text: u };
    }
    return t === "binary_sensor" ? {
      icon: e.attributes.icon || Ha(i),
      color: o ? ke(e) : "var(--mm-icon-color)",
      text: a
    } : t === "climate" ? {
      icon: e.attributes.icon || "mdi:thermostat",
      color: o ? ke(e) : "var(--mm-icon-color)",
      text: a
    } : t === "water_heater" ? {
      icon: e.attributes.icon || "mdi:water-boiler",
      color: o ? ke(e) : "var(--mm-icon-color)",
      text: a
    } : t === "cover" ? {
      icon: e.attributes.icon || (o ? "mdi:blinds-open" : "mdi:blinds"),
      color: o ? ke(e) : "var(--mm-icon-color)",
      text: a
    } : t === "media_player" ? {
      icon: e.attributes.icon || (o ? "mdi:play-circle-outline" : "mdi:television"),
      color: o ? ke(e) : "var(--mm-icon-color)",
      text: a
    } : t === "alarm_control_panel" ? {
      icon: e.attributes.icon || (o ? "mdi:shield-alert" : "mdi:shield-check"),
      color: o ? ke(e) : $.green.hex,
      text: a
    } : t === "vacuum" ? {
      icon: e.attributes.icon || "mdi:robot-vacuum",
      color: o ? ke(e) : "var(--mm-icon-color)",
      text: a
    } : {
      icon: e.attributes.icon || "mdi:circle-medium",
      color: o ? ke(e) : "var(--mm-icon-color)",
      text: a
    };
  }
  render() {
    var S, x, w, A, P;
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
      text: ((S = this._config.name) == null ? void 0 : S.trim()) || e.attributes.friendly_name || e.entity_id,
      sub: void 0
    } : this._describe(e), n = ((x = this._config.icon) == null ? void 0 : x.trim()) || i.icon, a = !t && ct(e), o = (w = this._config.color) != null && w.trim() ? Oa(this._config.color, $.blue.hex) : void 0, c = !!this._config.highlight_when_active && a, s = o || ke(e), l = t ? "var(--mm-subtle)" : c ? B(s) : o || i.color, h = c ? tn(s) : f, m = e.entity_id.split(".")[0], g = this._config.show_entity_picture && m === "person" && !t && typeof ((A = e.attributes) == null ? void 0 : A.entity_picture) == "string" && e.attributes.entity_picture.trim() ? e.attributes.entity_picture.trim() : void 0, u = String(e.state).toLowerCase() === "home" ? $.green.hex : String(e.state).toLowerCase() === "not_home" ? "var(--mm-subtle)" : $.blue.hex, _ = b(this._effectiveTapAction()) || b(this._config.hold_action) || b(this._config.double_tap_action), v = ((P = this._config.name) == null ? void 0 : P.trim()) || e.attributes.friendly_name || e.entity_id, y = i.sub ? `${v}: ${i.sub}` : i.text === v ? v : `${v}: ${i.text}`;
    return d`
      <div
        class="pill ${t ? "unavailable" : ""} ${g ? "has-avatar" : ""} ${_ ? "interactive" : ""} ${this._feedback.stateClass}"
        style=${h}
        role=${_ ? "button" : f}
        tabindex=${_ ? "0" : f}
        aria-label=${y}
        title=${y}
        @pointerdown=${this._gesture.onPointerDown}
        @pointermove=${this._gesture.onPointerMove}
        @pointercancel=${this._gesture.onPointerCancel}
        @pointerup=${this._gesture.onPointerUp}
        @click=${this._gesture.onClick}
        @contextmenu=${this._gesture.onContextMenu}
        @keydown=${this._gesture.onKeyDown}
      >
        ${this._feedback.renderConfirm()}
        ${g ? d`
              <span class="pill-avatar-wrap">
                <img class="pill-avatar" src=${g} alt="" />
                <span class="pill-avatar-dot" style="background:${u};"></span>
              </span>
            ` : d`<ha-icon .icon=${n} style="color:${l};"></ha-icon>`}
        <span class="pill-text"
          >${i.text}${i.sub ? d`<span class="pill-sub"> · ${i.sub}</span>` : f}</span
        >
      </div>
    `;
  }
};
gi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, gi.styles = [
  Ae,
  ce`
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
let an = gi;
ye("matte-pill-badge", an);
const fi = class fi extends ue {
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
        Z("Appearance", "mdi:palette-outline", [
          { name: "auto_color", selector: { boolean: {} } }
        ]),
        De()
      ],
      computeLabel: Ee({
        entities: "Summary Metrics"
      }),
      computeHelper: Me({
        entities: "Pick 2–4 sensors for equal hairline-divided columns."
      })
    };
  }
  _getGesture(e) {
    let t = this._gestures.get(e);
    return t || (t = new Ce({
      onTap: () => {
        var i;
        !this.hass || !this._config || (b(this._config.tap_action) ? M(
          this,
          this.hass,
          this._config.tap_action,
          e,
          "light",
          this._feedback.actionCallbacks
        ) : ((i = this.hass.states[e]) == null ? void 0 : i.state) === "unavailable" && M(this, this.hass, { action: "more-info" }, e, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || !b(this._config.hold_action) || M(
          this,
          this.hass,
          this._config.hold_action,
          e,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || !b(this._config.double_tap_action) || M(
          this,
          this.hass,
          this._config.double_tap_action,
          e,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => {
        var i, n, a;
        return b((i = this._config) == null ? void 0 : i.tap_action) || ((a = (n = this.hass) == null ? void 0 : n.states[e]) == null ? void 0 : a.state) === "unavailable";
      },
      hasHold: () => {
        var i;
        return b((i = this._config) == null ? void 0 : i.hold_action);
      },
      hasDoubleTap: () => {
        var i;
        return b((i = this._config) == null ? void 0 : i.double_tap_action);
      }
    }), this._gestures.set(e, t)), t;
  }
  _renderCell(e) {
    var u;
    const t = e.attributes.device_class, i = e.state === "unavailable", n = Number(e.state), a = e.attributes.unit_of_measurement || "";
    let o = d`<ha-icon
      .icon=${e.attributes.icon || "mdi:gauge"}
    ></ha-icon>`, c = i ? "Unavailable" : `${e.state}${a}`;
    if (t === "temperature")
      o = d`<ha-icon icon="mdi:thermometer"></ha-icon>`, c = i ? "Unavailable" : `${Number.isNaN(n) ? e.state : n.toFixed(1)}${a || "°C"}`;
    else if (t === "humidity")
      o = d`<ha-icon icon="mdi:water"></ha-icon>`, c = i ? "Unavailable" : `${Number.isNaN(n) ? e.state : Math.round(n)}%`;
    else if (t === "carbon_dioxide" || e.entity_id.includes("co2"))
      o = d`CO₂`, c = i ? "Unavailable" : `${Number.isNaN(n) ? e.state : Math.round(n)}`;
    else if (t === "battery" || e.entity_id.includes("charge_level")) {
      const _ = Number.isNaN(n) ? 0 : Math.min(100, Math.max(0, Math.round(n))), v = Math.round(_ / 10) * 10, y = i || Number.isNaN(n) ? "mdi:battery-outline" : v >= 100 ? "mdi:battery" : v <= 0 ? "mdi:battery-outline" : `mdi:battery-${v}`;
      o = d`<ha-icon .icon=${e.attributes.icon || y}></ha-icon>`, c = i ? "Unavailable" : `${Number.isNaN(n) ? e.state : Math.round(n)}%`;
    }
    const s = i ? null : Gt(
      e,
      (u = this._config.thresholds) == null ? void 0 : u[e.entity_id],
      this._config.auto_color !== !1
    ), l = (s == null ? void 0 : s.level) === "warning" || (s == null ? void 0 : s.level) === "critical", h = b(this._config.tap_action) || b(this._config.hold_action) || b(this._config.double_tap_action) || i, m = this._getGesture(e.entity_id), g = `${e.attributes.friendly_name || e.entity_id}: ${c}`;
    return d`
      <div
        class="cell ${h ? "interactive" : ""} ${i ? "unavailable" : ""}"
        role=${h ? "button" : f}
        tabindex=${h ? "0" : f}
        aria-label=${g}
        title=${g}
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
          style=${s ? `color:${B(s.hex)};` : ""}
        >
          ${o}
        </div>
        <div
          class="val"
          style=${s && l ? `color:${B(s.hex)};text-shadow:0 0 10px color-mix(in srgb, ${s.hex} 35%, transparent);` : ""}
        >
          ${c}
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
fi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, fi.styles = [
  Ae,
  ce`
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
let on = fi;
ye("matte-summary-bar", on);
const $o = ["off", "heat", "cool", "dry", "fan_only", "auto"], ko = ["auto", "low", "medium", "high"];
function ei(r) {
  const e = r.trim();
  return e ? e.includes(".") ? e.split(".").pop() || "" : e : "";
}
const _i = class _i extends ue {
  constructor() {
    super(), this._feedback = new Pe(this), this._dialogOpen = !1, this._minutes = 30, this._hvacMode = "off", this._temperature = 21, this._fanMode = "auto", this._zone = "";
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._feedback.clear();
  }
  updated() {
    var i, n;
    if (!this._dialogOpen) return;
    const e = (i = this.shadowRoot) == null ? void 0 : i.querySelector('select[name="hvac_mode"]');
    e && e.value !== this._hvacMode && (e.value = this._hvacMode);
    const t = (n = this.shadowRoot) == null ? void 0 : n.querySelector('select[name="fan_mode"]');
    t && t.value !== this._fanMode && (t.value = this._fanMode);
  }
  setConfig(e) {
    if (!e.entity)
      throw new Error("Entity is required");
    this._config = { ...e }, this._zone = ei(e.entity);
  }
  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 6 };
  }
  static getStubConfig() {
    return {
      type: "custom:matte-timer-card",
      entity: "living_room",
      name: "Timer Settings"
    };
  }
  static getConfigForm() {
    return {
      schema: [
        { name: "entity", required: !0, selector: { text: {} } },
        D(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        )
      ],
      computeLabel: Ee({
        entity: "Zone Slug / Entity",
        name: "Title",
        icon: "Icon"
      }),
      computeHelper: Me({
        entity: "Zone slug (e.g., living_room) or climate entity matching your helper names."
      })
    };
  }
  _formatOptionLabel(e) {
    return e.replace(/_/g, " ").replace(/\b\w/g, (t) => t.toUpperCase());
  }
  _openDialog() {
    if (!this._config) return;
    const e = ei(this._config.entity);
    if (this._zone = e, this._dialogOpen = !0, this.hass && e) {
      const t = this.hass.states[`input_number.${e}_ac_queued_temp`], i = this.hass.states[`input_select.${e}_ac_queued_fan`], n = this.hass.states[`input_select.${e}_ac_queued_mode`];
      if (t != null && t.state) {
        const a = parseFloat(t.state);
        Number.isNaN(a) || (this._temperature = a);
      }
      i != null && i.state && i.state !== "unavailable" && i.state !== "unknown" && (this._fanMode = i.state), n != null && n.state && n.state !== "unavailable" && n.state !== "unknown" && (this._hvacMode = n.state);
    }
  }
  _closeDialog() {
    this._dialogOpen = !1;
  }
  _executeTimer() {
    if (!this.hass || !this._config) return;
    const e = ei(this._zone) || ei(this._config.entity);
    if (!e) {
      this._feedback.triggerError();
      return;
    }
    const t = Math.min(480, Math.max(1, Math.round(Number(this._minutes)) || 30)), i = this._hvacMode, n = this._temperature, a = this._fanMode;
    this._feedback.run(async () => {
      await this.hass.callService("input_select", "select_option", {
        entity_id: `input_select.${e}_ac_queued_mode`,
        option: i
      }), i !== "off" && !Number.isNaN(n) && await this.hass.callService("input_number", "set_value", {
        entity_id: `input_number.${e}_ac_queued_temp`,
        value: n
      }), i !== "off" && a && await this.hass.callService("input_select", "select_option", {
        entity_id: `input_select.${e}_ac_queued_fan`,
        option: a
      }), await this.hass.callService("timer", "start", {
        entity_id: `timer.${e}_ac_delay`,
        duration: Math.round(t * 60)
      }), this._closeDialog();
    });
  }
  render() {
    var i;
    if (!this.hass || !this._config) return d``;
    const e = ((i = this._config.icon) == null ? void 0 : i.trim()) || "mdi:timer-outline", t = this._config.name || "Timer Settings";
    return d`
      <div
        class="card ${this._feedback.stateClass}"
        role="button"
        tabindex="0"
        aria-label=${t}
        @click=${this._openDialog}
        @keydown=${(n) => {
      (n.key === "Enter" || n.key === " ") && (n.preventDefault(), this._openDialog());
    }}
      >
        <div class="card-header">
          <div>
            <h2 class="card-title">${t}</h2>
            <p class="card-subtitle">Schedule HVAC action</p>
          </div>
          <div class="timer-icon">
            <ha-icon .icon=${e}></ha-icon>
          </div>
        </div>
      </div>

      ${this._dialogOpen ? this._renderDialog() : f}
    `;
  }
  _renderDialog() {
    var a, o, c;
    const e = ((c = (o = (a = this.hass) == null ? void 0 : a.config) == null ? void 0 : o.unit_system) == null ? void 0 : c.temperature) || "°C", t = e === "°F", i = t ? 60 : 16, n = t ? 86 : 30;
    return d`
      <div class="dialog-container" @click=${this._closeDialog}>
        <div
          class="dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Schedule HVAC Action"
          @click=${(s) => s.stopPropagation()}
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

          <div class="form-group">
            <label class="form-label">Zone</label>
            <input
              type="text"
              class="form-input"
              .value=${this._zone}
              @input=${(s) => {
      this._zone = s.target.value;
    }}
              placeholder="e.g., living_room"
            />
            <div class="form-hint">Enter zone slug matching your helper names</div>
          </div>

          <div class="form-group">
            <label class="form-label">Delay (minutes)</label>
            <input
              type="number"
              class="form-input"
              .value=${String(this._minutes)}
              @input=${(s) => {
      const l = parseFloat(s.target.value);
      this._minutes = Number.isNaN(l) ? 0 : l;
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
              @change=${(s) => {
      this._hvacMode = s.target.value;
    }}
            >
              ${$o.map(
      (s) => d`
                  <option value=${s} .selected=${this._hvacMode === s}>
                    ${this._formatOptionLabel(s)}
                  </option>
                `
    )}
            </select>
            <div class="form-hint">Target HVAC mode</div>
          </div>

          <div class="form-group">
            <label class="form-label">Temperature (${e})</label>
            <input
              type="number"
              class="form-input"
              .value=${String(this._temperature)}
              @input=${(s) => {
      const l = parseFloat(s.target.value);
      this._temperature = Number.isNaN(l) ? 21 : l;
    }}
              min=${i}
              max=${n}
              step="0.5"
            />
            <div class="form-hint">Target temperature (ignored when mode is off)</div>
          </div>

          <div class="form-group">
            <label class="form-label">Fan Mode</label>
            <select
              class="form-select"
              name="fan_mode"
              @change=${(s) => {
      this._fanMode = s.target.value;
    }}
            >
              ${ko.map(
      (s) => d`
                  <option value=${s} .selected=${this._fanMode === s}>
                    ${this._formatOptionLabel(s)}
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
              ?disabled=${this._feedback.pending}
              @click=${this._executeTimer}
            >
              Schedule Action
            </button>
            <button type="button" class="btn btn-secondary" @click=${this._closeDialog}>
              Cancel
            </button>
          </div>

          ${this._feedback.error ? d`<div class="error" role="alert">Failed to schedule action</div>` : f}
        </div>
      </div>
    `;
  }
};
_i.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _dialogOpen: { state: !0 },
  _minutes: { state: !0 },
  _hvacMode: { state: !0 },
  _temperature: { state: !0 },
  _fanMode: { state: !0 },
  _zone: { state: !0 }
}, _i.styles = [
  Ae,
  ce`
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
    `
];
let sn = _i;
ye("matte-timer-card", sn);
const So = [56, 189, 248], To = [245, 158, 11], Qe = [52, 211, 153], Ke = [96, 165, 250], dt = [56, 189, 248], ia = 128, na = 256, aa = ["heat", "cool", "heat_cool", "auto", "dry", "fan_only", "off"], bi = class bi extends ue {
  constructor() {
    super(), this._ticker = new Ge(this), this._feedback = new Pe(this), this._optimistic = new wt(this), this._lastEntityRef = null, this._clearDraftTimer = null, this._isDragging = !1, this._gesture = new Ce({
      onTap: () => {
        !this.hass || !this._config || (b(this._config.tap_action) ? M(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isEntityUnavailable() && M(this, this.hass, { action: "more-info" }, this._config.entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || M(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || M(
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
        return b((e = this._config) == null ? void 0 : e.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    }), this._draftTemp = null, this._scheduleDialogOpen = !1, this._scheduleMinutes = 30, this._scheduleHvacMode = "off", this._scheduleTemperature = 21, this._scheduleFanMode = "auto";
  }
  _isEntityUnavailable() {
    var e, t;
    return at((t = this.hass) == null ? void 0 : t.states[((e = this._config) == null ? void 0 : e.entity) ?? ""]);
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), this._ticker.sync((e = this._config) == null ? void 0 : e.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._optimistic.clear(), this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null), this._ticker.clear();
  }
  willUpdate(e) {
    var t, i;
    e.has("hass") && ((t = this._config) != null && t.entity) && this._optimistic.reconcile((i = this.hass) == null ? void 0 : i.states[this._config.entity]);
  }
  updated(e) {
    var t, i, n, a;
    if (e.has("hass") && this._draftTemp !== null && !this._isDragging) {
      const o = (i = this.hass) == null ? void 0 : i.states[((t = this._config) == null ? void 0 : t.entity) ?? ""];
      o && o !== this._lastEntityRef && (this._draftTemp = null, this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null));
    }
    if (this._scheduleDialogOpen) {
      const o = (n = this.shadowRoot) == null ? void 0 : n.querySelector('select[name="hvac_mode"]');
      o && o.value !== this._scheduleHvacMode && (o.value = this._scheduleHvacMode);
      const c = (a = this.shadowRoot) == null ? void 0 : a.querySelector('select[name="fan_mode"]');
      c && c.value !== this._scheduleFanMode && (c.value = this._scheduleFanMode);
    }
  }
  setConfig(e) {
    if (!e.entity)
      throw new Error("Climate entity is required");
    this._config = { ...e }, this._ticker.sync(this._config.secondary_info);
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
        Z("Controls & Modes", "mdi:tune-variant", [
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
          { name: "read_only", selector: { boolean: {} } }
        ]),
        Z("Temperature Range & Colors", "mdi:thermometer-lines", [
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
        Z("Appearance", "mdi:palette-outline", [
          {
            name: "secondary_info",
            selector: {
              select: {
                options: Xe,
                mode: "dropdown"
              }
            }
          }
        ]),
        De()
      ],
      computeLabel: Ee({
        entity: "Climate Entity",
        humidity_entity: "Humidity Sensor",
        hvac_modes: "HVAC Modes Override",
        show_steppers: "Show − / + Steppers",
        show_swing_modes: "Show Swing Modes",
        show_power: "Show Header Power Toggle",
        show_schedule: "Show Schedule Button",
        min_temp: "Minimum Temperature",
        max_temp: "Maximum Temperature",
        step: "Temperature Step",
        cold_color: "Cold Color",
        hot_color: "Hot Color"
      }),
      computeHelper: Me({
        hvac_modes: "Leave empty to auto-detect supported modes from the entity.",
        humidity_entity: "Optional override if the thermostat lacks current_humidity.",
        show_schedule: "Displays a timer button to queue delayed HVAC actions using helper entities.",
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
    const i = this.hass.callService("climate", "set_temperature", {
      entity_id: this._config.entity,
      temperature: e
    });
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
  _stepTemp(e, t, i, n, a) {
    var l;
    if ((l = this._config) != null && l.read_only) return;
    const o = Math.min(n, Math.max(i, e + t)), c = Number((i + Math.round((o - i) / a) * a).toFixed(2)), s = Math.min(n, Math.max(i, c));
    s !== e && this._commitTemp(s, "selection");
  }
  _setSwingMode(e) {
    var t;
    (t = this._config) != null && t.read_only || this._feedback.callService(
      this.hass,
      "climate",
      "set_swing_mode",
      { entity_id: this._config.entity, swing_mode: e },
      "selection"
    );
  }
  _setSwingHorizontalMode(e) {
    var t;
    (t = this._config) != null && t.read_only || this._feedback.callService(
      this.hass,
      "climate",
      "set_swing_horizontal_mode",
      {
        entity_id: this._config.entity,
        swing_horizontal_mode: e
      },
      "selection"
    );
  }
  _setMode(e) {
    var t;
    (t = this._config) != null && t.read_only || this._feedback.callService(
      this.hass,
      "climate",
      "set_hvac_mode",
      { entity_id: this._config.entity, hvac_mode: e },
      "selection"
    );
  }
  _setFanMode(e) {
    var t;
    (t = this._config) != null && t.read_only || this._feedback.callService(
      this.hass,
      "climate",
      "set_fan_mode",
      { entity_id: this._config.entity, fan_mode: e },
      "selection"
    );
  }
  _setPresetMode(e) {
    var t;
    (t = this._config) != null && t.read_only || this._feedback.callService(
      this.hass,
      "climate",
      "set_preset_mode",
      { entity_id: this._config.entity, preset_mode: e },
      "selection"
    );
  }
  _togglePower(e, t, i, n, a) {
    var c, s;
    if ((c = this._config) != null && c.read_only) return;
    L(this, "medium");
    const o = (s = this.hass) == null ? void 0 : s.states[this._config.entity];
    this._optimistic.run(e, o, this._feedback, () => e ? !i || (t & na) !== 0 ? this.hass.callService("climate", "turn_on", {
      entity_id: this._config.entity
    }) : a ? this.hass.callService("climate", "set_hvac_mode", {
      entity_id: this._config.entity,
      hvac_mode: a
    }) : this.hass.callService("climate", "turn_on", {
      entity_id: this._config.entity
    }) : !i || (t & ia) !== 0 ? this.hass.callService("climate", "turn_off", {
      entity_id: this._config.entity
    }) : n.includes("off") ? this.hass.callService("climate", "set_hvac_mode", {
      entity_id: this._config.entity,
      hvac_mode: "off"
    }) : this.hass.callService("climate", "turn_off", {
      entity_id: this._config.entity
    }));
  }
  _formatOptionLabel(e) {
    return e.replace(/_/g, " ").replace(/\b\w/g, (t) => t.toUpperCase());
  }
  _openScheduleDialog() {
    var h, m, g, u, _, v, y;
    const e = (h = this.hass) == null ? void 0 : h.states[this._config.entity], t = this._config.entity.split(".").pop() || "climate", i = (m = this.hass) == null ? void 0 : m.states[`input_select.${t}_ac_queued_mode`], n = (g = this.hass) == null ? void 0 : g.states[`input_number.${t}_ac_queued_temp`], a = (u = this.hass) == null ? void 0 : u.states[`input_select.${t}_ac_queued_fan`], o = e != null && e.state && e.state !== "unavailable" && e.state !== "unknown" ? e.state : "off", c = typeof ((_ = e == null ? void 0 : e.attributes) == null ? void 0 : _.temperature) == "number" ? e.attributes.temperature : 21, s = typeof ((v = e == null ? void 0 : e.attributes) == null ? void 0 : v.fan_mode) == "string" ? e.attributes.fan_mode : Array.isArray((y = e == null ? void 0 : e.attributes) == null ? void 0 : y.fan_modes) && e.attributes.fan_modes.length > 0 ? e.attributes.fan_modes[0] : "auto";
    this._scheduleMinutes = 30, this._scheduleHvacMode = i != null && i.state && i.state !== "unavailable" && i.state !== "unknown" ? i.state : o;
    const l = n != null && n.state ? parseFloat(n.state) : NaN;
    this._scheduleTemperature = Number.isNaN(l) ? c : l, this._scheduleFanMode = a != null && a.state && a.state !== "unavailable" && a.state !== "unknown" ? a.state : s, this._scheduleDialogOpen = !0;
  }
  _closeScheduleDialog() {
    this._scheduleDialogOpen = !1;
  }
  _executeScheduledAction(e, t, i, n) {
    var s;
    if (!((s = this.hass) == null ? void 0 : s.states[this._config.entity])) return;
    const o = this._config.entity.split(".").pop() || "climate", c = Math.min(480, Math.max(1, Math.round(Number(e)) || 30));
    this._feedback.run(async () => {
      await this.hass.callService("input_select", "select_option", {
        entity_id: `input_select.${o}_ac_queued_mode`,
        option: t
      }), t !== "off" && i !== void 0 && !Number.isNaN(i) && await this.hass.callService("input_number", "set_value", {
        entity_id: `input_number.${o}_ac_queued_temp`,
        value: i
      }), t !== "off" && n && await this.hass.callService("input_select", "select_option", {
        entity_id: `input_select.${o}_ac_queued_fan`,
        option: n
      }), await this.hass.callService("timer", "start", {
        entity_id: `timer.${o}_ac_delay`,
        duration: Math.round(c * 60)
      }), this._closeScheduleDialog();
    });
  }
  render() {
    var Nn, Dn, Rn;
    if (!this.hass || !this._config) return d``;
    const e = this.hass.states[this._config.entity];
    if (!e) return Ve(this._config.entity);
    const t = (H) => {
      if (H == null || H === "") return null;
      const fe = Number(H);
      return Number.isFinite(fe) ? fe : null;
    }, i = (Rn = (Dn = (Nn = this.hass) == null ? void 0 : Nn.config) == null ? void 0 : Dn.unit_system) == null ? void 0 : Rn.temperature, n = t(e.attributes.min_temp), a = t(e.attributes.max_temp), o = t(e.attributes.target_temp_step), c = i === "°F" || !i && (a !== null && a > 45 || this._config.max_temp !== void 0 && this._config.max_temp > 45), s = i || (c ? "°F" : "°C"), l = this._config.min_temp ?? (n !== null ? n : c ? 60 : 16), h = this._config.max_temp ?? (a !== null ? a : c ? 86 : 30), m = this._config.step ?? (o !== null && o > 0 ? o : c ? 1 : 0.5), g = h - l > 0 ? h - l : 1, u = e.attributes.temperature, _ = u != null && u !== "" && !Number.isNaN(Number(u)), v = e.state === "cool", y = e.state === "dry", S = e.state === "fan_only", x = e.state === "auto" || e.state === "heat_cool", w = e.state === "unavailable" || e.state === "unknown", A = e.state === "off" || w, P = w ? !0 : this._optimistic.value !== null ? !this._optimistic.value : A, F = !P && (this._draftTemp !== null || _), U = this._draftTemp ?? (_ ? Number(u) : l), z = Math.min(h, Math.max(l, U)), q = (z - l) / g * 100, C = e.attributes.current_temperature, I = C != null && C !== "" && !Number.isNaN(Number(C)) ? Number(C) : null, Y = I !== null ? Math.min(h, Math.max(l, I)) : null, E = Y !== null ? (Y - l) / g * 100 : null, O = this._config.humidity_entity ? this.hass.states[this._config.humidity_entity] : void 0, G = O && O.state !== "unavailable" && O.state !== "unknown" && O.state !== "" ? O.state : e.attributes.current_humidity, ae = G != null && G !== "" && !Number.isNaN(Number(G)) ? Math.round(Number(G)) : null, W = re(this._config.cold_color, So), j = re(this._config.hot_color, To), le = X(W), pe = X(j), de = X(Qe), he = X(Ke), N = X(dt), K = ut(W, j, q / 100), oe = X(K), se = E !== null ? ut(W, j, E / 100) : W, ge = X(se), _e = P ? "var(--mm-icon-color)" : v ? le : y ? N : S ? he : x ? de : pe, Je = P ? "var(--mm-icon-bg)" : p(v ? W : y ? dt : S ? Ke : x ? Qe : j, 0.18), be = P ? "none" : v ? `0 0 14px ${p(W, 0.35)}` : y ? `0 0 14px ${p(dt, 0.35)}` : S ? `0 0 14px ${p(Ke, 0.35)}` : x ? `0 0 14px ${p(Qe, 0.35)}` : `0 0 14px ${p(j, 0.35)}`, xe = P ? "mdi:thermostat" : v ? "mdi:snowflake" : y ? "mdi:water-percent" : S ? "mdi:fan" : x ? "mdi:autorenew" : "mdi:fire", Re = F ? `width:${We(q)};opacity:1;background:linear-gradient(to right, ${le} 0%, ${oe} 100%);` : "width:0%;opacity:0;", ze = Aa(
      e.attributes.hvac_action || e.state || "off"
    ), Le = {
      heat: {
        id: "heat",
        label: "Heat",
        icon: "mdi:fire",
        col: `color-mix(in srgb, ${pe} 85%, var(--mm-text))`,
        bg: p(j, 0.18),
        bdr: p(j, 0.45),
        glow: p(j, 0.28)
      },
      cool: {
        id: "cool",
        label: "Cool",
        icon: "mdi:snowflake",
        col: `color-mix(in srgb, ${le} 85%, var(--mm-text))`,
        bg: p(W, 0.18),
        bdr: p(W, 0.45),
        glow: p(W, 0.28)
      },
      heat_cool: {
        id: "heat_cool",
        label: "Auto",
        icon: "mdi:autorenew",
        col: `color-mix(in srgb, ${de} 85%, var(--mm-text))`,
        bg: p(Qe, 0.18),
        bdr: p(Qe, 0.45),
        glow: p(Qe, 0.28)
      },
      auto: {
        id: "auto",
        label: "Auto",
        icon: "mdi:autorenew",
        col: `color-mix(in srgb, ${de} 85%, var(--mm-text))`,
        bg: p(Qe, 0.18),
        bdr: p(Qe, 0.45),
        glow: p(Qe, 0.28)
      },
      dry: {
        id: "dry",
        label: "Dry",
        icon: "mdi:water-percent",
        col: `color-mix(in srgb, ${N} 85%, var(--mm-text))`,
        bg: p(dt, 0.18),
        bdr: p(dt, 0.45),
        glow: p(dt, 0.28)
      },
      fan_only: {
        id: "fan_only",
        label: "Fan",
        icon: "mdi:fan",
        col: `color-mix(in srgb, ${he} 85%, var(--mm-text))`,
        bg: p(Ke, 0.18),
        bdr: p(Ke, 0.45),
        glow: p(Ke, 0.28)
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
    }, we = Array.isArray(this._config.hvac_modes) && this._config.hvac_modes.length > 0 ? this._config.hvac_modes : null, Oe = Array.isArray(e.attributes.hvac_modes) ? e.attributes.hvac_modes : [];
    let J;
    if (we)
      J = we;
    else if (Oe.length > 0) {
      const H = aa.filter((Hi) => Oe.includes(Hi)), fe = Oe.filter((Hi) => !aa.includes(Hi));
      J = [...H, ...fe];
    } else
      J = ["heat", "cool", "auto", "fan_only", "off"];
    const Ne = J.map((H) => Le[H] ? Le[H] : {
      id: H,
      label: this._formatOptionLabel(H),
      icon: "mdi:thermostat",
      col: `color-mix(in srgb, ${he} 85%, var(--mm-text))`,
      bg: p(Ke, 0.18),
      bdr: p(Ke, 0.45),
      glow: p(Ke, 0.28)
    }), He = Array.isArray(e.attributes.fan_modes) ? e.attributes.fan_modes : [], Se = e.attributes.fan_mode, ie = He.length > 0 && !P, ve = Array.isArray(e.attributes.swing_modes) ? e.attributes.swing_modes : [], V = e.attributes.swing_mode, k = this._config.show_swing_modes !== !1 && ve.length > 0 && !P, Q = Array.isArray(e.attributes.swing_horizontal_modes) ? e.attributes.swing_horizontal_modes : [], $e = e.attributes.swing_horizontal_mode, Fe = this._config.show_swing_modes !== !1 && Q.length > 0 && !P, Ye = Array.isArray(e.attributes.preset_modes) ? e.attributes.preset_modes : [], T = e.attributes.preset_mode, me = Ye.length > 0 && !P, ee = v ? W : y ? dt : S ? Ke : x ? Qe : j, Ie = X(ee), Be = e.attributes.supported_features, ot = Be != null && Be !== "" && !Number.isNaN(Number(Be)), Yt = ot ? Number(Be) : 0, Ri = !ot || (Yt & (ia | na)) !== 0 || Oe.includes("off"), Wt = this._config.show_power === !0 || this._config.show_power !== !1 && Ri, Tt = J.find((H) => H !== "off") ?? Oe.find((H) => H !== "off"), Ct = this._optimistic.value === !1 && !A ? "Off" : this._optimistic.value === !0 && A ? Tt ? this._formatOptionLabel(Tt) : "On" : ze, At = !!this._config.show_steppers && F, gt = this._config.secondary_info, nt = Ct, Pt = qe(e, gt, nt), zi = (gt === "last-changed" || gt === "last-updated") && Pt !== nt, te = !!this._config.read_only, Oi = b(this._config.tap_action) || b(this._config.hold_action) || b(this._config.double_tap_action) || w;
    return d`
      <div class="card ${w ? "unavailable" : ""} ${te ? "read-only" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${Oi ? "interactive" : ""}"
          role=${Oi ? "button" : f}
          tabindex=${Oi ? "0" : f}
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
            style="background:${Je};color:${_e};box-shadow:${be};"
          >
            <ha-icon .icon=${this._config.icon || xe}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">
              ${this._config.name || e.attributes.friendly_name || this._config.entity}
            </div>
            ${Pt ? zi ? d`<div class="sub">${Pt}</div>` : d`
                    <div class="sub">
                      <span
                        style="color:${P ? "var(--mm-subtle)" : B(_e)};font-weight:600;"
                        >${Ct}</span
                      >
                    </div>
                  ` : ""}
          </div>
          ${I !== null || ae !== null || Wt ? d`
                <div class="header-right">
                  ${I !== null || ae !== null ? d`
                        <div class="big-metrics">
                          ${I !== null ? d`<div class="big-temp">${I.toFixed(1)}${s}</div>` : ""}
                          ${ae !== null ? d`
                                <div class="big-humidity" title=${`Humidity: ${ae}%`}>
                                  <ha-icon icon="mdi:water"></ha-icon>
                                  <span>${ae}%</span>
                                </div>
                              ` : ""}
                        </div>
                      ` : ""}
                  ${Wt ? d`
                        <button
                          type="button"
                          class="power-btn"
                          ?disabled=${te || w}
                          tabindex=${te ? "-1" : f}
                          aria-label=${P ? "Turn on" : "Turn off"}
                          aria-pressed=${P ? "false" : "true"}
                          style=${P ? "" : `background:${p(ee, 0.18)};border-color:${p(ee, 0.45)};color:${B(Ie)};box-shadow:0 0 10px ${p(ee, 0.25)};`}
                          @pointerdown=${(H) => H.stopPropagation()}
                          @pointerup=${(H) => H.stopPropagation()}
                          @contextmenu=${(H) => H.stopPropagation()}
                          @keydown=${(H) => H.stopPropagation()}
                          @click=${(H) => {
      H.stopPropagation(), !te && !w && this._togglePower(P, Yt, ot, Oe, Tt);
    }}
                        >
                          <ha-icon .icon=${"mdi:power"}></ha-icon>
                        </button>
                        ${this._config.show_schedule ? d`
                              <button
                                type="button"
                                class="schedule-btn"
                                ?disabled=${te || w}
                                tabindex=${te ? "-1" : f}
                                aria-label="Schedule action"
                                @pointerdown=${(H) => H.stopPropagation()}
                                @pointerup=${(H) => H.stopPropagation()}
                                @contextmenu=${(H) => H.stopPropagation()}
                                @keydown=${(H) => H.stopPropagation()}
                                @click=${(H) => {
      H.stopPropagation(), !te && !w && this._openScheduleDialog();
    }}
                              >
                                <ha-icon .icon=${"mdi:timer-outline"}></ha-icon>
                              </button>
                            ` : f}
                      ` : f}
                </div>
              ` : ""}
        </div>

        <div class="slider-wrap ${this._isDragging ? "dragging" : ""} ${F ? "" : "collapsed"}">
          <div class="slider-row">
            ${At ? d`
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Decrease temperature"
                    ?disabled=${te || w || z <= l}
                    tabindex=${te ? "-1" : f}
                    @click=${te ? f : () => this._stepTemp(z, -m, l, h, m)}
                  >
                    <ha-icon icon="mdi:minus"></ha-icon>
                  </button>
                ` : f}
            <div class="slider-main">
              <div
                class="bubble ${F ? "" : "hidden"}"
                style="left:${We(q)};color:${B(oe)};text-shadow:0 0 10px ${p(K, 0.45)};"
              >
                ${F ? `${m < 1 ? U.toFixed(1) : Math.round(U)}${s}` : ""}
              </div>
              <div class="slider-track-wrap">
                <div class="slider-track">
                  <div class="slider-fill" style=${Re}></div>
                  ${E !== null ? d`
                        <div
                          class="curr-marker"
                          title=${`Current: ${I.toFixed(1)}${s}`}
                          style="left:${We(E)};background:${ge};box-shadow:0 0 0 1px ${p(se, 0.55)}, 0 0 10px ${p(se, 0.75)};"
                        ></div>
                      ` : ""}
                </div>
                <input
                  type="range"
                  class=${F ? "" : "hidden-thumb"}
                  ?disabled=${!F || te}
                  tabindex=${te ? "-1" : f}
                  min=${l}
                  max=${h}
                  step=${m}
                  .value=${String(z)}
                  aria-label="Target temperature"
                  aria-valuetext=${`${m < 1 ? U.toFixed(1) : Math.round(U)}${s}`}
                  style="--thumb-color:${oe};--thumb-glow:${p(K, 0.55)};"
                  @input=${this._onInput}
                  @change=${this._onChange}
                />
              </div>
            </div>
            ${At ? d`
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Increase temperature"
                    ?disabled=${te || w || z >= h}
                    tabindex=${te ? "-1" : f}
                    @click=${te ? f : () => this._stepTemp(z, m, l, h, m)}
                  >
                    <ha-icon icon="mdi:plus"></ha-icon>
                  </button>
                ` : f}
          </div>
          <div class="range-labels">
            <span>${l}${s}</span>
            <span>${h}${s}</span>
          </div>
        </div>

        ${Ne.length > 0 ? d`
              <div
                class="modes"
                role="group"
                aria-label="HVAC mode"
                style="grid-template-columns: repeat(${Math.min(Ne.length, 6)}, minmax(0, 1fr));"
              >
                ${Ne.map((H) => {
      const fe = H.id === "auto" && !J.includes("heat_cool") ? x : e.state === H.id;
      return d`
                    <button
                      type="button"
                      class="mode-btn"
                      ?disabled=${te || w}
                      aria-disabled=${te || w ? "true" : f}
                      aria-pressed=${fe ? "true" : "false"}
                      style=${fe ? `background:${H.bg};border-color:${H.bdr};color:${H.col};box-shadow:0 0 14px ${H.glow};` : ""}
                      @click=${te ? f : () => this._setMode(H.id)}
                    >
                      <ha-icon .icon=${H.icon}></ha-icon>
                      <span>${H.label}</span>
                    </button>
                  `;
    })}
              </div>
            ` : ""}

        ${ie ? d`
              <div class="fan-row mm-pill-section" role="group" aria-label="Fan mode">
                <span class="fan-label mm-pill-label">
                  <ha-icon icon="mdi:fan"></ha-icon>
                  <span>Fan</span>
                </span>
                <div class="fan-pills mm-pill-list">
                  ${He.map((H) => {
      const fe = Se === H;
      return d`
                      <button
                        type="button"
                        class="fan-pill ${fe ? "active" : ""}"
                        ?disabled=${te || w}
                        aria-disabled=${te || w ? "true" : f}
                        aria-pressed=${fe ? "true" : "false"}
                        style=${fe ? `background:${p(Ke, 0.18)};border-color:${p(Ke, 0.45)};color:color-mix(in srgb, ${he} 85%, var(--mm-text));box-shadow:0 0 10px ${p(Ke, 0.25)};` : ""}
                        @click=${te ? f : () => this._setFanMode(H)}
                      >
                        ${this._formatOptionLabel(H)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${k ? d`
              <div class="fan-row mm-pill-section" role="group" aria-label="Swing mode">
                <span class="fan-label mm-pill-label">
                  <ha-icon icon="mdi:arrow-oscillating"></ha-icon>
                  <span>Swing</span>
                </span>
                <div class="fan-pills mm-pill-list">
                  ${ve.map((H) => {
      const fe = V === H;
      return d`
                      <button
                        type="button"
                        class="fan-pill ${fe ? "active" : ""}"
                        ?disabled=${te || w}
                        aria-disabled=${te || w ? "true" : f}
                        aria-pressed=${fe ? "true" : "false"}
                        style=${fe ? `background:${p(ee, 0.18)};border-color:${p(ee, 0.45)};color:color-mix(in srgb, ${Ie} 85%, var(--mm-text));box-shadow:0 0 10px ${p(ee, 0.25)};` : ""}
                        @click=${te ? f : () => this._setSwingMode(H)}
                      >
                        ${this._formatOptionLabel(H)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${Fe ? d`
              <div class="fan-row mm-pill-section" role="group" aria-label="Horizontal swing mode">
                <span class="fan-label mm-pill-label">
                  <ha-icon .icon=${"mdi:arrow-left-right"}></ha-icon>
                  <span>H-Swing</span>
                </span>
                <div class="fan-pills mm-pill-list">
                  ${Q.map((H) => {
      const fe = $e === H;
      return d`
                      <button
                        type="button"
                        class="fan-pill ${fe ? "active" : ""}"
                        ?disabled=${te || w}
                        aria-disabled=${te || w ? "true" : f}
                        aria-pressed=${fe ? "true" : "false"}
                        style=${fe ? `background:${p(ee, 0.18)};border-color:${p(ee, 0.45)};color:color-mix(in srgb, ${Ie} 85%, var(--mm-text));box-shadow:0 0 10px ${p(ee, 0.25)};` : ""}
                        @click=${te ? f : () => this._setSwingHorizontalMode(H)}
                      >
                        ${this._formatOptionLabel(H)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${me ? d`
              <div class="fan-row mm-pill-section" role="group" aria-label="Preset mode">
                <span class="fan-label mm-pill-label">
                  <ha-icon icon="mdi:tune-variant"></ha-icon>
                  <span>Preset</span>
                </span>
                <div class="fan-pills mm-pill-list">
                  ${Ye.map((H) => {
      const fe = T === H;
      return d`
                      <button
                        type="button"
                        class="fan-pill ${fe ? "active" : ""}"
                        ?disabled=${te || w}
                        aria-disabled=${te || w ? "true" : f}
                        aria-pressed=${fe ? "true" : "false"}
                        style=${fe ? `background:${p(ee, 0.18)};border-color:${p(ee, 0.45)};color:color-mix(in srgb, ${Ie} 85%, var(--mm-text));box-shadow:0 0 10px ${p(ee, 0.25)};` : ""}
                        @click=${te ? f : () => this._setPresetMode(H)}
                      >
                        ${this._formatOptionLabel(H)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}
      </div>

      ${this._scheduleDialogOpen ? this._renderScheduleDialog() : f}
    `;
  }
  _renderScheduleDialog() {
    var l, h, m, g;
    const e = (l = this.hass) == null ? void 0 : l.states[this._config.entity];
    if (!e) return f;
    const t = ((g = (m = (h = this.hass) == null ? void 0 : h.config) == null ? void 0 : m.unit_system) == null ? void 0 : g.temperature) || "°C", i = t === "°F", n = this._config.min_temp ?? e.attributes.min_temp ?? (i ? 60 : 16), a = this._config.max_temp ?? e.attributes.max_temp ?? (i ? 86 : 30), o = this._config.step ?? e.attributes.target_temp_step ?? 0.5, c = Array.isArray(e.attributes.hvac_modes) && e.attributes.hvac_modes.length > 0 ? e.attributes.hvac_modes : ["off", "heat", "cool", "dry", "fan_only", "auto"], s = Array.isArray(e.attributes.fan_modes) && e.attributes.fan_modes.length > 0 ? e.attributes.fan_modes : ["auto", "low", "medium", "high"];
    return d`
      <div class="schedule-dialog-overlay" @click=${this._closeScheduleDialog}>
        <div
          class="schedule-dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Schedule HVAC Action"
          @click=${(u) => u.stopPropagation()}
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
            <div class="schedule-form-group">
              <label class="schedule-form-label">Delay (minutes)</label>
              <input
                type="number"
                class="schedule-form-input"
                .value=${String(this._scheduleMinutes)}
                @input=${(u) => {
      const _ = parseFloat(u.target.value);
      this._scheduleMinutes = Number.isNaN(_) ? 30 : _;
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
                @change=${(u) => {
      this._scheduleHvacMode = u.target.value;
    }}
              >
                ${c.map(
      (u) => d`
                    <option value=${u} .selected=${this._scheduleHvacMode === u}>
                      ${this._formatOptionLabel(u)}
                    </option>
                  `
    )}
              </select>
              <div class="schedule-form-hint">Target HVAC mode</div>
            </div>

            <div class="schedule-form-group">
              <label class="schedule-form-label">Temperature (${t})</label>
              <input
                type="number"
                class="schedule-form-input"
                .value=${String(this._scheduleTemperature)}
                @input=${(u) => {
      const _ = parseFloat(u.target.value);
      this._scheduleTemperature = Number.isNaN(_) ? 21 : _;
    }}
                min=${n}
                max=${a}
                step=${o}
              />
              <div class="schedule-form-hint">Target temperature (ignored when mode is off)</div>
            </div>

            <div class="schedule-form-group">
              <label class="schedule-form-label">Fan Mode</label>
              <select
                class="schedule-form-select"
                name="fan_mode"
                @change=${(u) => {
      this._scheduleFanMode = u.target.value;
    }}
              >
                ${s.map(
      (u) => d`
                    <option value=${u} .selected=${this._scheduleFanMode === u}>
                      ${this._formatOptionLabel(u)}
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
                ?disabled=${this._feedback.pending}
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

            ${this._feedback.error ? d`<div class="schedule-error" role="alert">Failed to schedule action</div>` : f}
          </div>
        </div>
      </div>
    `;
  }
};
bi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftTemp: { state: !0 },
  _scheduleDialogOpen: { state: !0 },
  _scheduleMinutes: { state: !0 },
  _scheduleHvacMode: { state: !0 },
  _scheduleTemperature: { state: !0 },
  _scheduleFanMode: { state: !0 }
}, bi.styles = [
  Ae,
  Xt,
  Ra,
  $t,
  ce`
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
      .schedule-btn {
        appearance: none;
        width: 34px;
        height: 34px;
        margin-left: 6px;
        border: 1px solid var(--mm-border);
        border-radius: 50%;
        padding: 0;
        background: var(--mm-bg-inner);
        color: var(--mm-icon-color);
        --mdc-icon-size: 18px;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        transition:
          color var(--mm-dur) var(--mm-ease),
          background var(--mm-dur) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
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
        border-color: var(--mm-accent, var(--accent-color));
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
    `
];
let rn = bi;
ye("matte-climate-card", rn);
const Co = [56, 189, 248], Ao = [245, 158, 11], Po = 8;
function ji(r) {
  return r.replace(/_/g, " ").replace(/^\w/, (e) => e.toUpperCase());
}
const vi = class vi extends ue {
  constructor() {
    super(), this._ticker = new Ge(this), this._feedback = new Pe(this), this._schedule = new St(this), this._optimistic = new wt(this), this._lastEntityRef = null, this._clearDraftTimer = null, this._isDragging = !1, this._gesture = new Ce({
      onTap: () => {
        !this.hass || !this._config || (b(this._config.tap_action) ? M(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isEntityUnavailable() && M(this, this.hass, { action: "more-info" }, this._config.entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || M(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || M(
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
        return b((e = this._config) == null ? void 0 : e.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    }), this._draftTemp = null;
  }
  _isEntityUnavailable() {
    var e, t;
    return at((t = this.hass) == null ? void 0 : t.states[((e = this._config) == null ? void 0 : e.entity) ?? ""]);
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
    var t, i;
    if (e.has("hass") && this._draftTemp !== null && !this._isDragging) {
      const n = (i = this.hass) == null ? void 0 : i.states[((t = this._config) == null ? void 0 : t.entity) ?? ""];
      n && n !== this._lastEntityRef && (this._draftTemp = null, this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null));
    }
    this._schedule.syncSelects(this.shadowRoot);
  }
  setConfig(e) {
    if (!e.entity)
      throw new Error("Water heater entity is required");
    this._config = { ...e }, this._ticker.sync(this._config.secondary_info);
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
        Z("Controls & Switches", "mdi:tune-variant", [
          D(
            { name: "show_power", selector: { boolean: {} } },
            { name: "show_schedule", selector: { boolean: {} } }
          ),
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
        Z("Temperature Range & Colors", "mdi:thermometer-lines", [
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
        Z("Appearance", "mdi:palette-outline", [
          {
            name: "secondary_info",
            selector: {
              select: {
                options: Xe,
                mode: "dropdown"
              }
            }
          }
        ]),
        De()
      ],
      computeLabel: Ee({
        entity: "Water Heater Entity",
        min_temp: "Minimum Temperature",
        max_temp: "Maximum Temperature",
        step: "Temperature Step",
        show_modes: "Show Operation Modes",
        show_power: "Show Header Power Toggle",
        show_schedule: "Show Schedule Button",
        show_steppers: "Show − / + Steppers",
        power_entity: "Power Sensor",
        switches: "Nested Switches",
        cold_color: "Cold Color",
        hot_color: "Hot Color"
      }),
      computeHelper: Me({
        switches: "Displayed in a 2×2 switch grid below the slider.",
        power_entity: "Optional live wattage readout shown in the header.",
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
    const i = this.hass.callService("water_heater", "set_temperature", {
      entity_id: this._config.entity,
      temperature: e
    });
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
  _stepTemp(e, t, i, n, a) {
    var l;
    if ((l = this._config) != null && l.read_only) return;
    const o = Math.min(n, Math.max(i, e + t)), c = Number((i + Math.round((o - i) / a) * a).toFixed(2)), s = Math.min(n, Math.max(i, c));
    s !== e && this._commitTemp(s, "selection");
  }
  _setOperationMode(e) {
    var t;
    (t = this._config) != null && t.read_only || this._feedback.callService(
      this.hass,
      "water_heater",
      "set_operation_mode",
      { entity_id: this._config.entity, operation_mode: e },
      "selection"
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
      { entity_id: this._config.entity },
      "medium"
    );
  }
  render() {
    var He, Se, ie, ve;
    if (!this.hass || !this._config) return d``;
    const e = this.hass.states[this._config.entity];
    if (!e) return Ve(this._config.entity);
    const t = (V) => {
      if (V == null || V === "") return null;
      const k = Number(V);
      return Number.isFinite(k) ? k : null;
    }, i = (ie = (Se = (He = this.hass) == null ? void 0 : He.config) == null ? void 0 : Se.unit_system) == null ? void 0 : ie.temperature, n = t(e.attributes.min_temp), a = t(e.attributes.max_temp), o = t(e.attributes.target_temp_step), c = i === "°F" || !i && (a !== null && a > 100 || this._config.max_temp !== void 0 && this._config.max_temp > 100), s = i || (c ? "°F" : "°C"), l = this._config.min_temp ?? (n !== null ? n : c ? 100 : 40), h = this._config.max_temp ?? (a !== null ? a : c ? 165 : 75), m = this._config.step ?? (o !== null && o > 0 ? o : 1), g = e.attributes.temperature, u = g != null && g !== "" && !Number.isNaN(Number(g)), _ = e.state === "unavailable" || e.state === "unknown", v = e.state === "off" || _, y = _ ? !0 : this._optimistic.value !== null ? !this._optimistic.value : v, S = !y && (this._draftTemp !== null || u), x = this._draftTemp ?? (u ? Number(g) : l), w = Math.min(h, Math.max(l, x)), A = h - l || 1, P = (w - l) / A * 100, F = e.attributes.current_temperature, z = F != null && F !== "" && !Number.isNaN(Number(F)) ? Number(F) : null, q = z !== null ? Math.min(h, Math.max(l, z)) : null, C = q !== null ? (q - l) / A * 100 : null, R = re(this._config.cold_color, Co), I = re(this._config.hot_color, Ao), Y = X(R);
    X(I);
    const E = ut(R, I, P / 100), O = X(E), G = C !== null ? ut(R, I, C / 100) : null, ne = G !== null ? X(G) : "", ae = y ? "background:var(--mm-icon-bg);color:var(--mm-icon-color);box-shadow:none;" : `background:linear-gradient(135deg, ${p(R, 0.22)}, ${p(I, 0.22)});color:${O};box-shadow:0 0 14px ${p(E, 0.32)};`, W = S ? `width:${We(P)};opacity:1;background:linear-gradient(to right, ${Y} 0%, ${O} 100%);` : "width:0%;opacity:0;", j = this._config.power_entity ? this.hass.states[this._config.power_entity] : void 0, le = j && j.state !== "unavailable" && j.state !== "unknown" && j.state !== "" ? Number(j.state) : NaN, pe = Number.isFinite(le), de = pe ? le : 0, he = y ? e.state === "off" ? "Off" : ji(e.state) : "On", N = Math.round(de), K = pe ? de > 10 ? `Heating · ${N} W` : `${N} W standby` : !y && e.state !== "on" ? ji(e.state) : "", oe = e.attributes.supported_features, se = oe != null && oe !== "" && !Number.isNaN(Number(oe)), ge = se ? Number(oe) : 0, _e = this._config.show_power === !0 || this._config.show_power !== !1 && (!se || (ge & Po) !== 0), Je = Array.isArray(e.attributes.operation_list) ? e.attributes.operation_list : [], be = e.attributes.operation_mode ?? e.state, xe = this._config.show_modes !== !1 && Je.length > 0, Re = !!this._config.show_steppers && S, ze = this._config.secondary_info, Le = K ? `${he} · ${K}` : he, we = qe(e, ze, Le), Oe = (ze === "last-changed" || ze === "last-updated") && we !== Le, J = !!this._config.read_only, Ne = b(this._config.tap_action) || b(this._config.hold_action) || b(this._config.double_tap_action) || _;
    return d`
      <div class="card ${_ ? "unavailable" : ""} ${J ? "read-only" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${Ne ? "interactive" : ""}"
          role=${Ne ? "button" : f}
          tabindex=${Ne ? "0" : f}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointercancel=${this._gesture.onPointerCancel}
          @pointerup=${this._gesture.onPointerUp}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div class="icon-circle" style=${ae}>
            <ha-icon
              .icon=${this._config.icon || e.attributes.icon || "mdi:water-boiler"}
            ></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">
              ${this._config.name || e.attributes.friendly_name || this._config.entity}
            </div>
            ${we ? Oe ? d`<div class="sub">${we}</div>` : d`
                    <div class="sub">
                      <span
                        style="color:${y ? "var(--mm-subtle)" : B($.green.hex)};font-weight:600;"
                        >${he}</span
                      >${K ? ` · ${K}` : ""}
                    </div>
                  ` : ""}
          </div>
          ${z !== null || _e || this._config.show_schedule ? d`
                <div class="header-right">
                  ${z !== null ? d`<div class="big-temp">${z.toFixed(1)}${s}</div>` : ""}
                  ${_e ? d`
                        <button
                          type="button"
                          class="power-btn"
                          ?disabled=${J || _}
                          tabindex=${J ? "-1" : f}
                          aria-label=${y ? "Turn on" : "Turn off"}
                          aria-pressed=${y ? "false" : "true"}
                          style=${y ? "" : `background:${p(E, 0.18)};border-color:${p(E, 0.45)};color:${B(O)};box-shadow:0 0 10px ${p(E, 0.25)};`}
                          @pointerdown=${(V) => V.stopPropagation()}
                          @pointerup=${(V) => V.stopPropagation()}
                          @contextmenu=${(V) => V.stopPropagation()}
                          @keydown=${(V) => V.stopPropagation()}
                          @click=${(V) => {
      V.stopPropagation(), !J && !_ && this._togglePower(y);
    }}
                        >
                          <ha-icon icon="mdi:power"></ha-icon>
                        </button>
                      ` : f}
                  ${this._config.show_schedule ? this._schedule.renderButton({
      disabled: J || _,
      onOpen: () => {
        const V = Array.isArray(e.attributes.operation_list) ? e.attributes.operation_list : [];
        this._schedule.openDialog({
          minutes: 30,
          action: y ? "turn_on" : "turn_off",
          mode: String(e.attributes.operation_mode || V[0] || ""),
          temperature: u ? Number(g) : w
        });
      }
    }) : f}
                </div>
              ` : ""}
        </div>

        <div class="slider-wrap ${this._isDragging ? "dragging" : ""} ${S ? "" : "collapsed"}">
          <div class="slider-row">
            ${Re ? d`
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Decrease temperature"
                    ?disabled=${J || _ || w <= l}
                    tabindex=${J ? "-1" : f}
                    @click=${J ? f : () => this._stepTemp(w, -m, l, h, m)}
                  >
                    <ha-icon icon="mdi:minus"></ha-icon>
                  </button>
                ` : f}
            <div class="slider-main">
              <div
                class="bubble ${S ? "" : "hidden"}"
                style="left:${We(P)};color:${B(O)};text-shadow:0 0 10px ${p(E, 0.45)};"
              >
                ${S ? `${m < 1 ? x.toFixed(1) : Math.round(x)}${s}` : ""}
              </div>
              <div class="slider-track-wrap">
                <div class="slider-track">
                  <div class="slider-fill" style=${W}></div>
                  ${C !== null && G !== null ? d`
                        <div
                          class="curr-marker"
                          title=${`Current: ${z.toFixed(1)}${s}`}
                          style="left:${We(C)};background:${ne};box-shadow:0 0 8px ${p(G, 0.75)};"
                        ></div>
                      ` : ""}
                </div>
                <input
                  type="range"
                  class=${S ? "" : "hidden-thumb"}
                  ?disabled=${!S || J}
                  tabindex=${J ? "-1" : f}
                  min=${l}
                  max=${h}
                  step=${m}
                  .value=${String(w)}
                  aria-label="Target temperature"
                  aria-valuetext=${`${m < 1 ? x.toFixed(1) : Math.round(x)}${s}`}
                  style="--thumb-color:${O};--thumb-glow:${p(E, 0.55)};"
                  @input=${this._onInput}
                  @change=${this._onChange}
                />
              </div>
            </div>
            ${Re ? d`
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Increase temperature"
                    ?disabled=${J || _ || w >= h}
                    tabindex=${J ? "-1" : f}
                    @click=${J ? f : () => this._stepTemp(w, m, l, h, m)}
                  >
                    <ha-icon icon="mdi:plus"></ha-icon>
                  </button>
                ` : f}
          </div>
          <div class="range-labels">
            <span>${l}${s}</span>
            <span>${h}${s}</span>
          </div>
        </div>

        ${xe ? d`
              <div class="modes-row mm-pill-section" role="group" aria-label="Operation mode">
                <span class="modes-label mm-pill-label">
                  <ha-icon icon="mdi:tune-variant"></ha-icon>
                  <span>Mode</span>
                </span>
                <div class="mode-pills mm-pill-list">
                  ${Je.map((V) => {
      const k = be === V, $e = V.toLowerCase() === "off" ? "background:color-mix(in srgb, var(--mm-text) 12%, var(--mm-bg-inner));border-color:color-mix(in srgb, var(--mm-text) 28%, transparent);color:var(--mm-text);" : `background:${p(E, 0.18)};border-color:${p(E, 0.45)};color:${B(O)};box-shadow:0 0 10px ${p(E, 0.25)};`;
      return d`
                      <button
                        type="button"
                        class="mode-pill ${k ? "active" : ""}"
                        ?disabled=${J || _}
                        aria-disabled=${J ? "true" : f}
                        aria-pressed=${k ? "true" : "false"}
                        style=${k ? $e : ""}
                        @click=${J ? f : () => this._setOperationMode(V)}
                      >
                        ${ji(V)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${(ve = this._config.switches) != null && ve.length ? d`
              <div class="switches">
                ${this._config.switches.map((V) => {
      const k = this.hass.states[V];
      if (!k) return "";
      const Q = k.state === "unavailable", $e = !Q && k.state === "on", Fe = (k.attributes.friendly_name || V).replace(/^(?:Electric\s+)?Water Heater\s+/i, ""), Ye = () => {
        var T;
        (T = this._config) != null && T.read_only || (Q ? (L(this, "light"), Ue(this, V)) : (L(this, "selection"), this._feedback.run(
          () => this.hass.callService("switch", "toggle", {
            entity_id: V
          })
        )));
      };
      return d`
                    <div
                      class="sw-tile ${$e ? "on" : ""} ${Q ? "unavailable" : ""}"
                      role=${J ? f : "button"}
                      tabindex=${J ? f : "0"}
                      aria-pressed=${$e ? "true" : "false"}
                      aria-label=${`${Fe}: ${k.state}`}
                      @click=${J ? f : Ye}
                      @keydown=${J ? f : (T) => {
        (T.key === "Enter" || T.key === " ") && (T.preventDefault(), Ye());
      }}
                      @contextmenu=${J ? f : (T) => {
        var me;
        (me = this._config) != null && me.read_only || (T.preventDefault(), L(this, "light"), Ue(this, V));
      }}
                    >
                      <div class="sw-icon">
                        <ha-icon
                          .icon=${k.attributes.icon || "mdi:toggle-switch"}
                        ></ha-icon>
                      </div>
                      <div class="sw-info">
                        <div class="sw-name">${Fe}</div>
                        <div class="sw-state">${k.state}</div>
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
      title: `Schedule ${name}`,
      actions: [
        { value: "turn_off", label: "Turn Off" },
        { value: "turn_on", label: "Turn On" },
        { value: "set_mode", label: "Set Mode / Temperature" }
      ],
      modeLabel: "Operation Mode",
      modes: Array.isArray(e.attributes.operation_list) ? e.attributes.operation_list : [],
      showModeForActions: ["turn_on", "set_mode"],
      tempLabel: `Temperature (${s})`,
      tempMin: l,
      tempMax: h,
      tempStep: m,
      showTempForActions: ["turn_on", "set_mode"],
      onSubmit: ({ minutes: V, action: k, mode: Q, temperature: $e }) => {
        const Fe = k === "turn_off" ? "Turn off" : k === "set_mode" ? `${Q || "Set"} ${$e}${s}` : `Turn on ${$e}${s}`;
        this._schedule.scheduleDelayed(V, Fe, this._feedback, async () => {
          if (k === "turn_off") {
            await this.hass.callService("water_heater", "turn_off", {
              entity_id: this._config.entity
            });
            return;
          }
          k === "turn_on" && await this.hass.callService("water_heater", "turn_on", {
            entity_id: this._config.entity
          }), Q && await this.hass.callService("water_heater", "set_operation_mode", {
            entity_id: this._config.entity,
            operation_mode: Q
          }), Number.isNaN($e) || await this.hass.callService("water_heater", "set_temperature", {
            entity_id: this._config.entity,
            temperature: $e
          });
        });
      }
    }) : f}
    `;
  }
};
vi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftTemp: { state: !0 }
}, vi.styles = [
  Ae,
  Xt,
  Ra,
  $t,
  kt,
  ce`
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
let cn = vi;
ye("matte-water-heater-card", cn);
function di(r) {
  if (!Array.isArray(r)) return [];
  const e = /* @__PURE__ */ new Set(), t = [];
  for (const i of r) {
    if (typeof i != "string") continue;
    const n = i.trim();
    !n || e.has(n) || (e.add(n), t.push(n));
  }
  return t;
}
function La(r) {
  if (typeof r == "string") {
    const t = r.trim();
    return t ? { entity: t } : null;
  }
  if (!r || typeof r != "object") return null;
  const e = {};
  return typeof r.entity == "string" && r.entity.trim() && (e.entity = r.entity.trim()), typeof r.name == "string" && r.name.trim() && (e.name = r.name.trim()), typeof r.icon == "string" && r.icon.trim() && (e.icon = r.icon.trim()), r.rgb_color !== void 0 && (e.rgb_color = r.rgb_color), r.color_temp_kelvin !== void 0 && r.color_temp_kelvin !== null && Number.isFinite(Number(r.color_temp_kelvin)) && (e.color_temp_kelvin = Math.round(Number(r.color_temp_kelvin))), r.brightness_pct !== void 0 && r.brightness_pct !== null && Number.isFinite(Number(r.brightness_pct)) && (e.brightness_pct = Math.min(100, Math.max(1, Math.round(Number(r.brightness_pct))))), typeof r.effect == "string" && r.effect.trim() && (e.effect = r.effect.trim()), !e.entity && !e.name && e.rgb_color === void 0 && e.color_temp_kelvin === void 0 && e.brightness_pct === void 0 && !e.effect ? null : e;
}
function Eo(r) {
  var a, o, c;
  const e = (a = r.entity) == null ? void 0 : a.trim(), t = (o = r.name) == null ? void 0 : o.trim(), i = (c = r.icon) == null ? void 0 : c.trim();
  if (e && !t && !i && r.rgb_color === void 0 && r.color_temp_kelvin === void 0 && r.brightness_pct === void 0 && !r.effect)
    return e;
  const n = {};
  return e && (n.entity = e), t && (n.name = t), i && (n.icon = i), r.rgb_color !== void 0 && (n.rgb_color = r.rgb_color), r.color_temp_kelvin !== void 0 && (n.color_temp_kelvin = r.color_temp_kelvin), r.brightness_pct !== void 0 && (n.brightness_pct = r.brightness_pct), r.effect && (n.effect = r.effect), n;
}
const Mo = [2700, 4e3, 5500], No = /* @__PURE__ */ new Set(["hs", "xy", "rgb", "rgbw", "rgbww"]), Do = [
  { label: "Warm", rgb: [255, 196, 120] },
  { label: "Amber", rgb: [245, 158, 11] },
  { label: "Coral", rgb: [248, 113, 113] },
  { label: "Rose", rgb: [244, 114, 182] },
  { label: "Violet", rgb: [167, 139, 250] },
  { label: "Blue", rgb: [96, 165, 250] },
  { label: "Cyan", rgb: [56, 189, 248] },
  { label: "Mint", rgb: [52, 211, 153] }
], vt = [245, 158, 11], qi = [255, 179, 71], Vi = [207, 232, 255];
function oa(r, e) {
  return Math.abs(r[0] - e[0]) <= 10 && Math.abs(r[1] - e[1]) <= 10 && Math.abs(r[2] - e[2]) <= 10;
}
const yi = class yi extends ue {
  constructor() {
    super(), this._isDragging = !1, this._isDraggingKelvin = !1, this._lastEntityRef = null, this._lastRgbEntityRef = null, this._lastKelvinEntityRef = null, this._lastSceneRef = null, this._clearDraftTimer = null, this._clearRgbDraftTimer = null, this._clearKelvinDraftTimer = null, this._clearSceneTimer = null, this._ticker = new Ge(this), this._feedback = new Pe(this), this._schedule = new St(this), this._optimistic = new wt(this), this._gesture = new Ce({
      onTap: () => {
        const e = this._effectiveTapAction();
        !this.hass || !this._config || !b(e) || M(
          this,
          this.hass,
          e,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onHold: () => {
        !this.hass || !this._config || !b(this._config.hold_action) || M(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || !b(this._config.double_tap_action) || M(
          this,
          this.hass,
          this._config.double_tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => b(this._effectiveTapAction()),
      hasHold: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    }), this._draftPct = null, this._draftRgb = null, this._draftKelvin = null, this._draftScene = null, this._modeTab = null;
  }
  _isEntityUnavailable() {
    var t, i, n, a;
    const e = (a = (n = (t = this.hass) == null ? void 0 : t.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : a.state;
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
    var t, i, n, a;
    if (e.has("hass") && ((t = this._config) != null && t.entity)) {
      const o = (i = this.hass) == null ? void 0 : i.states[this._config.entity];
      this._optimistic.reconcile(o), !this._isDragging && this._draftPct !== null && o !== this._lastEntityRef && (this._draftPct = null), this._draftRgb !== null && o !== this._lastRgbEntityRef && (this._draftRgb = null), !this._isDraggingKelvin && this._draftKelvin !== null && o !== this._lastKelvinEntityRef && (this._draftKelvin = null);
    }
    e.has("hass") && this._draftScene !== null && ((n = this._config) != null && n.scene_entity) && ((a = this.hass) == null ? void 0 : a.states[this._config.scene_entity]) !== this._lastSceneRef && (this._draftScene = null), this._schedule.syncSelects(this.shadowRoot);
  }
  setConfig(e) {
    if (!e.entity) throw new Error("Light entity is required");
    this._config = {
      ...e,
      secondary_info: e.secondary_info || "state",
      accent: e.accent || "amber"
    }, this._ticker.sync(this._config.secondary_info);
  }
  getGridOptions() {
    var i, n, a, o, c, s, l;
    const e = !!((i = this._config) != null && i.scene_entity) && di((n = this._config) == null ? void 0 : n.pinned_scenes).length > 0 || Array.isArray((a = this._config) == null ? void 0 : a.presets) && this._config.presets.length > 0;
    return ((o = this._config) == null ? void 0 : o.dimmable) === !1 && ((c = this._config) == null ? void 0 : c.color_support) === !1 && ((s = this._config) == null ? void 0 : s.color_temp) === !1 && !e && !((l = this._config) != null && l.show_effects) ? { columns: 6, rows: 1, min_columns: 6, min_rows: 1 } : { columns: 12, rows: "auto", min_columns: 6 };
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
      { entity_id: this._config.entity },
      "light"
    );
  }
  _selectSceneOption(e, t) {
    var n;
    this._draftScene = t, this._lastSceneRef = ((n = this.hass) == null ? void 0 : n.states[e]) ?? null, this._clearSceneTimer !== null && window.clearTimeout(this._clearSceneTimer), this._clearSceneTimer = window.setTimeout(() => {
      this._draftScene = null, this._clearSceneTimer = null;
    }, 1500), L(this, "selection");
    const i = this.hass.callService("select", "select_option", {
      entity_id: e,
      option: t
    });
    i && typeof i.catch == "function" && i.catch(() => {
      this._draftScene = null;
    }), this._feedback.track(i);
  }
  _activatePreset(e) {
    var c;
    if (L(this, "selection"), e.entity) {
      const s = e.entity.includes(".") ? e.entity.split(".")[0] : "scene";
      this._feedback.run(
        () => this.hass.callService(s, "turn_on", {
          entity_id: e.entity
        })
      );
      return;
    }
    const t = (c = this.hass) == null ? void 0 : c.states[this._config.entity], i = { entity_id: this._config.entity };
    let n = !1, a = !1, o = !1;
    if (e.rgb_color !== void 0) {
      const s = re(e.rgb_color, vt);
      i.rgb_color = s, this._draftRgb = s, this._lastRgbEntityRef = t ?? null, n = !0, this._clearRgbDraftTimer !== null && window.clearTimeout(this._clearRgbDraftTimer), this._clearRgbDraftTimer = window.setTimeout(() => {
        this._draftRgb = null, this._clearRgbDraftTimer = null;
      }, 1500);
    } else if (e.color_temp_kelvin !== void 0) {
      const s = Math.round(Number(e.color_temp_kelvin));
      i.color_temp_kelvin = s, this._draftKelvin = s, this._lastKelvinEntityRef = t ?? null, a = !0, this._clearKelvinDraftTimer !== null && window.clearTimeout(this._clearKelvinDraftTimer), this._clearKelvinDraftTimer = window.setTimeout(() => {
        this._draftKelvin = null, this._clearKelvinDraftTimer = null;
      }, 1500);
    }
    if (e.brightness_pct !== void 0) {
      const s = Math.min(100, Math.max(1, Math.round(Number(e.brightness_pct))));
      i.brightness_pct = s, this._draftPct = s, this._lastEntityRef = t ?? null, o = !0, this._clearDraftTimer !== null && window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = window.setTimeout(() => {
        this._draftPct = null, this._clearDraftTimer = null;
      }, 1500);
    }
    e.effect && (i.effect = e.effect), this._optimistic.run(!0, t, this._feedback, () => {
      const s = this.hass.callService("light", "turn_on", i);
      return s && typeof s.catch == "function" && s.catch(() => {
        n && (this._draftRgb = null), a && (this._draftKelvin = null), o && (this._draftPct = null);
      }), s;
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
    const i = t === 0 ? this.hass.callService("light", "turn_off", {
      entity_id: this._config.entity
    }) : this.hass.callService("light", "turn_on", {
      entity_id: this._config.entity,
      brightness_pct: t
    });
    i && typeof i.catch == "function" && i.catch(() => {
      this._draftPct = null;
    }), this._feedback.track(i);
  }
  _setKelvin(e, t = "selection") {
    var n;
    this._isDraggingKelvin = !1, this._draftKelvin = e, this._lastKelvinEntityRef = ((n = this.hass) == null ? void 0 : n.states[this._config.entity]) ?? null, this._clearKelvinDraftTimer !== null && window.clearTimeout(this._clearKelvinDraftTimer), this._clearKelvinDraftTimer = window.setTimeout(() => {
      this._draftKelvin = null, this._clearKelvinDraftTimer = null;
    }, 1500), L(this, t);
    const i = this.hass.callService("light", "turn_on", {
      entity_id: this._config.entity,
      color_temp_kelvin: e
    });
    i && typeof i.catch == "function" && i.catch(() => {
      this._draftKelvin = null;
    }), this._feedback.track(i);
  }
  _setEffect(e) {
    this._feedback.callService(
      this.hass,
      "light",
      "turn_on",
      { entity_id: this._config.entity, effect: e },
      "selection"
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
      { entity_id: this._config.entity, rgb_color: e },
      "selection"
    );
  }
  _onColorInput(e, t) {
    const i = e.target.value;
    this._draftRgb = re(i, t);
  }
  _onColorChange(e, t) {
    const i = e.target.value, n = re(i, t);
    this._setRgbColor(n);
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const e = this.hass.states[this._config.entity];
    if (!e) return Ve(this._config.entity);
    const t = e.state === "on", i = e.state === "unavailable" || e.state === "unknown", n = i ? !1 : this._optimistic.value ?? t, a = this._config.show_power !== !1, o = Array.isArray(e.attributes.supported_color_modes) ? e.attributes.supported_color_modes.map((T) => String(T).toLowerCase()) : [], c = o.length > 0, s = this._config.dimmable !== void 0 ? !!this._config.dimmable : c ? o.some((T) => T !== "onoff" && T !== "unknown") : !0, l = this._config.color_support !== void 0 ? !!this._config.color_support : c ? o.some((T) => No.has(T)) : !1, h = this._config.color_temp !== void 0 ? !!this._config.color_temp : c ? o.includes("color_temp") : !1, m = l && h, g = m ? this._modeTab ?? (e.attributes.color_mode === "color_temp" ? "white" : "color") : h ? "white" : "color", u = $[this._config.accent || "amber"] || $.amber, _ = re(u.hex, vt), v = e.attributes.rgb_color, S = n && Array.isArray(v) && v.length >= 3 && !v.slice(0, 3).some((T) => Number.isNaN(Number(T))) ? re(v, _) : null, x = this._draftRgb ?? S ?? _, w = X(x), A = e.attributes.brightness, P = A != null && A !== "" && !Number.isNaN(Number(A)), F = P ? Math.min(100, Math.max(0, Math.round(Number(A) / 255 * 100))) : n ? 100 : 0, U = Math.min(100, Math.max(0, this._draftPct ?? F)), z = Number(e.attributes.min_color_temp_kelvin ?? 2e3), q = Number(e.attributes.max_color_temp_kelvin ?? 6500), C = !Number.isNaN(z) && z > 0 ? z : 2e3, R = !Number.isNaN(q) && q > C ? q : Math.max(C + 500, 6500), I = e.attributes.color_temp_kelvin, Y = I != null && I !== "" && !Number.isNaN(Number(I)), E = Y ? Math.min(R, Math.max(C, Math.round(Number(I)))) : Math.round((C + R) / 2), O = Math.min(R, Math.max(C, Math.round(this._draftKelvin ?? E))), G = R > C ? Math.min(100, Math.max(0, (O - C) / (R - C) * 100)) : 0, ne = ut(qi, Vi, G / 100), ae = X(ne), W = !i && (n || this._draftPct !== null), j = !i && (n || this._draftKelvin !== null), le = n || this._draftRgb !== null, pe = le ? `background:${p(x, 0.18)};color:${w};box-shadow:0 0 14px ${p(x, 0.34)};` : "", de = W ? `width:${We(U)};opacity:1;background:linear-gradient(to right, ${p(x, 0.65)} 0%, ${w} 100%);box-shadow:0 0 12px ${p(x, 0.55)}, 0 0 24px ${p(x, 0.28)};` : "width:0%;opacity:0;box-shadow:none;", he = j ? `width:${We(G)};opacity:1;background:linear-gradient(to right, #FFB347 0%, ${ae} 100%);box-shadow:0 0 12px ${p(ne, 0.55)}, 0 0 24px ${p(ne, 0.28)};` : "width:0%;opacity:0;box-shadow:none;", N = j ? "background:linear-gradient(to right, rgba(255, 179, 71, 0.22), rgba(207, 232, 255, 0.22));" : "", K = this._config.name || e.attributes.friendly_name || this._config.entity, oe = this._config.icon || e.attributes.icon || "mdi:lightbulb", se = i ? e.state : n ? s && P ? `On · ${U}%` : "On" : "Off", ge = this._config.secondary_info, _e = qe(e, ge, se), Je = ge === "last-changed" || ge === "last-updated", be = this._config.show_effects && Array.isArray(e.attributes.effect_list) ? e.attributes.effect_list.filter((T) => typeof T == "string" && T.trim() !== "") : [], xe = e.attributes.effect, Re = Mo.filter((T) => T >= C && T <= R), ze = typeof this._config.scene_entity == "string" && this._config.scene_entity.trim() ? this._config.scene_entity.trim() : "", Le = ze ? di(this._config.pinned_scenes) : [], we = ze ? this.hass.states[ze] : void 0, Oe = !we || we.state === "unavailable" || we.state === "unknown", J = this._draftScene ?? (we == null ? void 0 : we.state) ?? "", Ne = Array.isArray(this._config.presets) ? this._config.presets.map(La).filter((T) => !!T) : [], He = Le.length > 0 || Ne.length > 0, Se = !!this._config.collapse_when_off && !n && this._draftPct === null && this._draftRgb === null && this._draftKelvin === null, ie = Se || !s && !l && !h && !He && be.length === 0, ve = !Se && s, V = !Se && m, k = !Se && l && (!m || g === "color"), Q = !Se && h && (!m || g === "white"), $e = !Se && He, Fe = !Se && be.length > 0, Ye = b(this._effectiveTapAction()) || b(this._config.hold_action) || b(this._config.double_tap_action);
    return d`
      <div
        class="card ${ie ? "compact" : ""} ${i ? "unavailable" : ""} ${this._feedback.stateClass}"
      >
        ${this._feedback.renderConfirm()}
        <div
          class="header ${Ye ? "interactive" : ""}"
          role=${Ye ? "button" : f}
          tabindex=${Ye ? "0" : f}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointerup=${this._gesture.onPointerUp}
          @pointercancel=${this._gesture.onPointerCancel}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div class="icon-circle" style=${pe}>
            <ha-icon .icon=${oe}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${K}</div>
            ${_e ? d`<div
                  class="sub"
                  style=${`${n ? `color:${B(w)};` : ""}${Je ? "text-transform:none;" : ""}`}
                >
                  ${_e}
                </div>` : ""}
          </div>
          ${s && W || a || this._config.show_schedule ? d`
                <div class="header-right">
                  ${s && W ? d`<div class="right-pct" style="color:${B(w)};">
                        ${U}%
                      </div>` : f}
                  ${a ? d`
                        <button
                          type="button"
                          class="power-btn"
                          ?disabled=${i}
                          aria-label=${n ? "Turn off" : "Turn on"}
                          aria-pressed=${n ? "true" : "false"}
                          style=${n ? `background:${p(x, 0.18)};border-color:${p(x, 0.45)};color:${B(w)};box-shadow:0 0 10px ${p(x, 0.25)};` : ""}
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
      onOpen: () => this._schedule.openDialog({
        minutes: 30,
        action: n ? "turn_off" : "turn_on",
        level: U > 0 ? U : 100
      })
    }) : f}
                </div>
              ` : f}
        </div>

        ${ve ? d`
              <div class="slider-wrap ${this._isDragging ? "dragging" : ""}">
                <div
                  class="mm-drag-bubble ${this._isDragging && W ? "" : "hidden"}"
                  style="${jt(U)}color:${B(w)};--mm-bubble-border:${p(x, 0.48)};--mm-bubble-glow:0 0 12px ${p(x, 0.22)};"
                >
                  ${this._isDragging && W ? `${U}%` : ""}
                </div>
                <div class="slider-track-wrap">
                  <div class="slider-track">
                    <div class="slider-fill" style=${de}></div>
                  </div>
                  <input
                    type="range"
                    class=${W ? "" : "hidden-thumb"}
                    ?disabled=${i}
                    min="0"
                    max="100"
                    step="1"
                    .value=${String(U)}
                    aria-label="Brightness"
                    aria-valuetext=${`${U}%`}
                    style="--thumb-color:${w};--thumb-glow:${p(x, 0.55)};"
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
                  aria-selected=${g === "color" ? "true" : "false"}
                  class="mode-btn ${g === "color" ? "active" : ""}"
                  @click=${() => this._setModeTab("color")}
                >
                  Color
                </button>
                <button
                  type="button"
                  role="tab"
                  ?disabled=${i}
                  tabindex=${i ? "-1" : f}
                  aria-selected=${g === "white" ? "true" : "false"}
                  class="mode-btn ${g === "white" ? "active" : ""}"
                  @click=${() => this._setModeTab("white")}
                >
                  White
                </button>
              </div>
            ` : ""}
        ${k ? d`
              <div class="color-row">
                <div class="swatches">
                  ${Do.map((T) => {
      const me = X(T.rgb), Ie = n && S !== null && oa(S, T.rgb) ? `background:${me};border-color:${me};transform:scale(1.1);box-shadow:0 0 0 2px var(--mm-bg), 0 0 0 3.5px ${me}, 0 0 12px ${p(T.rgb, 0.45)};` : `background:${me};`;
      return d`
                      <button
                        type="button"
                        class="swatch"
                        ?disabled=${i}
                        tabindex=${i ? "-1" : f}
                        style=${Ie}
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
                  style=${le && S ? `border-color:${p(x, 0.6)};box-shadow:0 0 10px ${p(x, 0.3)};color:${w};` : ""}
                >
                  <ha-icon icon="mdi:palette"></ha-icon>
                  <input
                    type="color"
                    ?disabled=${i}
                    tabindex=${i ? "-1" : f}
                    aria-label="Custom color"
                    .value=${w}
                    @input=${(T) => this._onColorInput(T, x)}
                    @change=${(T) => this._onColorChange(T, x)}
                  />
                </label>
              </div>
            ` : ""}
        ${Q ? d`
              <div class="kelvin-panel">
                <div class="slider-wrap ${this._isDraggingKelvin ? "dragging" : ""}">
                  <div
                    class="mm-drag-bubble ${this._isDraggingKelvin && j ? "" : "hidden"}"
                    style="${jt(G)}color:${B(ae)};--mm-bubble-border:${p(ne, 0.48)};--mm-bubble-glow:0 0 12px ${p(ne, 0.22)};"
                  >
                    ${this._isDraggingKelvin && j ? `${O}K` : ""}
                  </div>
                  <div class="slider-track-wrap">
                    <div class="slider-track" style=${N}>
                      <div class="slider-fill" style=${he}></div>
                    </div>
                    <input
                      type="range"
                      class=${j ? "" : "hidden-thumb"}
                      ?disabled=${i}
                      min=${String(C)}
                      max=${String(R)}
                      step="1"
                      .value=${String(O)}
                      aria-label="Color temperature"
                      aria-valuetext=${`${O}K`}
                      style="--thumb-color:${ae};--thumb-glow:${p(ne, 0.55)};"
                      @input=${this._onKelvinInput}
                      @change=${(T) => this._onKelvinChange(T, C, R)}
                    />
                  </div>
                </div>
                ${Re.length > 0 ? d`
                      <div class="kelvin-presets" role="group" aria-label="Kelvin presets">
                        ${Re.map((T) => {
      const me = R > C ? (T - C) / (R - C) : 0, ee = ut(qi, Vi, me), Ie = X(ee), Be = (n || this._draftKelvin !== null) && (Y || this._draftKelvin !== null) && Math.abs(O - T) <= 100 && (!l || e.attributes.color_mode === "color_temp" || this._draftKelvin !== null);
      return d`
                            <button
                              type="button"
                              class="chip-btn"
                              ?disabled=${i}
                              tabindex=${i ? "-1" : f}
                              aria-pressed=${Be ? "true" : "false"}
                              style=${Be ? `background:${p(ee, 0.18)};border-color:${p(ee, 0.48)};color:${B(Ie)};box-shadow:0 0 10px ${p(ee, 0.25)};` : ""}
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
                  ${Le.map((T) => {
      const me = n && J === T;
      return d`
                      <button
                        type="button"
                        class="chip-btn preset-pill"
                        ?disabled=${i || Oe}
                        tabindex=${i || Oe ? "-1" : f}
                        aria-pressed=${me ? "true" : "false"}
                        style=${me ? `background:${p(x, 0.18)};border-color:${p(x, 0.48)};color:${B(w)};box-shadow:0 0 10px ${p(x, 0.25)};` : ""}
                        @click=${() => this._selectSceneOption(ze, T)}
                      >
                        <span>${T}</span>
                      </button>
                    `;
    })}
                  ${Ne.map((T) => {
      var At, gt;
      if (T.entity) {
        const nt = this.hass.states[T.entity], Pt = T.name || ((At = nt == null ? void 0 : nt.attributes) == null ? void 0 : At.friendly_name) || T.entity, zi = T.icon || ((gt = nt == null ? void 0 : nt.attributes) == null ? void 0 : gt.icon) || "mdi:palette-outline";
        return d`
                        <button
                          type="button"
                          class="chip-btn preset-pill"
                          ?disabled=${i}
                          tabindex=${i ? "-1" : f}
                          @click=${() => this._activatePreset(T)}
                        >
                          <ha-icon .icon=${zi}></ha-icon>
                          <span>${Pt}</span>
                        </button>
                      `;
      }
      const me = T.rgb_color !== void 0, ee = me ? re(T.rgb_color, vt) : T.color_temp_kelvin !== void 0 ? ut(
        qi,
        Vi,
        R > C ? Math.min(1, Math.max(0, (T.color_temp_kelvin - C) / (R - C))) : 0.5
      ) : x, Ie = X(ee), Be = T.name || (T.color_temp_kelvin !== void 0 ? `${T.color_temp_kelvin}K` : T.brightness_pct !== void 0 ? `${T.brightness_pct}%` : "Preset"), ot = me || T.color_temp_kelvin !== void 0 || T.brightness_pct !== void 0 || !!T.effect, Yt = !me || S !== null && oa(this._draftRgb ?? S, ee), Ri = T.color_temp_kelvin === void 0 || (Y || this._draftKelvin !== null) && Math.abs(O - T.color_temp_kelvin) <= 100 && (!l || e.attributes.color_mode === "color_temp" || this._draftKelvin !== null), Wt = T.brightness_pct === void 0 || (P || this._draftPct !== null) && Math.abs(U - T.brightness_pct) <= 3, Tt = !T.effect || xe === T.effect, Ct = n && ot && Yt && Ri && Wt && Tt;
      return d`
                      <button
                        type="button"
                        class="chip-btn preset-pill"
                        ?disabled=${i}
                        tabindex=${i ? "-1" : f}
                        aria-pressed=${Ct ? "true" : "false"}
                        style=${Ct ? `background:${p(ee, 0.18)};border-color:${p(ee, 0.48)};color:${B(Ie)};box-shadow:0 0 10px ${p(ee, 0.25)};` : ""}
                        @click=${() => this._activatePreset(T)}
                      >
                        ${T.icon ? d`<ha-icon .icon=${T.icon}></ha-icon>` : me || T.color_temp_kelvin !== void 0 ? d`<span
                                class="preset-dot"
                                style="background:${Ie};box-shadow:0 0 6px ${p(ee, 0.5)};"
                              ></span>` : f}
                        <span>${Be}</span>
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : f}
        ${Fe ? d`
              <div class="effects-row mm-pill-section" role="group" aria-label="Light effects">
                <span class="effects-label mm-pill-label">
                  <ha-icon icon="mdi:auto-fix"></ha-icon>
                  <span>Effect</span>
                </span>
                <div class="effects-pills mm-pill-list">
                  ${be.map((T) => {
      const me = n && xe === T;
      return d`
                      <button
                        type="button"
                        class="chip-btn"
                        ?disabled=${i}
                        tabindex=${i ? "-1" : f}
                        aria-pressed=${me ? "true" : "false"}
                        style=${me ? `background:${p(x, 0.18)};border-color:${p(x, 0.48)};color:${B(w)};box-shadow:0 0 10px ${p(x, 0.25)};` : ""}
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
      title: `Schedule ${K}`,
      actions: [
        { value: "turn_off", label: "Turn Off" },
        { value: "turn_on", label: "Turn On" }
      ],
      levelLabel: s ? "Brightness (%)" : void 0,
      levelMin: 1,
      levelMax: 100,
      levelStep: 1,
      showLevelForActions: ["turn_on"],
      onSubmit: ({ minutes: T, action: me, level: ee }) => {
        const Ie = me === "turn_on" ? s ? `On ${Math.round(ee)}%` : "Turn on" : "Turn off";
        this._schedule.scheduleDelayed(T, Ie, this._feedback, () => {
          const Be = this._config.entity.split(".")[0] === "scene" ? "scene" : "light";
          if (me === "turn_off")
            return this.hass.callService(Be, "turn_off", { entity_id: this._config.entity });
          const ot = { entity_id: this._config.entity };
          return Be === "light" && s && ee > 0 && (ot.brightness_pct = Math.min(100, Math.max(1, Math.round(ee)))), this.hass.callService(Be, "turn_on", ot);
        });
      }
    }) : f}
    `;
  }
};
yi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftPct: { state: !0 },
  _draftRgb: { state: !0 },
  _draftKelvin: { state: !0 },
  _draftScene: { state: !0 },
  _modeTab: { state: !0 }
}, yi.styles = [
  Ae,
  Xt,
  $t,
  kt,
  ce`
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
let ln = yi;
const sa = [
  "entity",
  "name",
  "icon",
  "show_power",
  "show_schedule",
  "dimmable",
  "color_support",
  "color_temp",
  "show_effects",
  "collapse_when_off"
], ra = [
  "accent",
  "secondary_info",
  "tap_action",
  "hold_action",
  "double_tap_action"
], Ro = [
  {
    name: "entity",
    required: !0,
    selector: { entity: { domain: "light" } }
  },
  D(
    { name: "name", selector: { text: {} } },
    { name: "icon", selector: { icon: {} } }
  ),
  Z("Controls & Features", "mdi:tune-variant", [
    D(
      { name: "show_power", selector: { boolean: {} } },
      { name: "show_schedule", selector: { boolean: {} } }
    ),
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
], zo = [
  Z("Appearance", "mdi:palette-outline", [
    D(
      {
        name: "accent",
        selector: {
          select: {
            options: Ze,
            mode: "dropdown"
          }
        }
      },
      {
        name: "secondary_info",
        selector: {
          select: {
            options: Xe,
            mode: "dropdown"
          }
        }
      }
    )
  ]),
  De()
], Oo = [
  {
    name: "scene_entity",
    selector: { entity: { domain: "select" } }
  }
], Ho = [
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
], ca = [
  {
    name: "entity",
    required: !0,
    selector: { entity: { domain: ["scene", "script"] } }
  },
  D(
    { name: "name", selector: { text: {} } },
    { name: "icon", selector: { icon: {} } }
  )
], Nt = Ee({
  entity: "Light / Scene Entity",
  show_power: "Show Header Power Toggle",
  show_schedule: "Show Schedule Button",
  dimmable: "Dimmable",
  color_support: "Color Support",
  color_temp: "Color Temperature",
  collapse_when_off: "Collapse Controls When Off",
  show_effects: "Show Light Effects",
  scene_entity: "Device Scene Selector (select.*)",
  rgb_color: "RGB Color",
  color_temp_kelvin: "Color Temp (Kelvin)",
  brightness_pct: "Brightness (%)"
}), Dt = Me({
  dimmable: "Auto-detected from supported_color_modes if omitted.",
  color_support: "Auto-detected from supported_color_modes if omitted.",
  color_temp: "Auto-detected from supported_color_modes if omitted.",
  collapse_when_off: "Hides sliders, swatches, presets, and effects when off.",
  show_effects: "Shown when the light exposes an effect_list.",
  scene_entity: "Optional companion select.* entity (e.g. Govee scenes) to pin favorites."
}), xi = class xi extends ue {
  constructor() {
    super(), this._presetsExpanded = !1, this._sceneFilter = "", this._pendingScenes = [];
  }
  setConfig(e) {
    this._config = { ...e };
  }
  _emitConfig(e) {
    this._config = e, Na(this, e);
  }
  _getSavedPresets() {
    var e;
    return (((e = this._config) == null ? void 0 : e.presets) ?? []).map(La).filter((t) => !!t);
  }
  _emitPresets(e) {
    const t = { ...this._config };
    e.length === 0 ? delete t.presets : t.presets = e.map(Eo), this._emitConfig(t);
  }
  _pickFormData(e) {
    const t = {};
    for (const i of e)
      i === "show_power" && this._config[i] === void 0 ? t[i] = !0 : this._config[i] !== void 0 && (t[i] = this._config[i]);
    return t;
  }
  _handleSectionChanged(e, t) {
    var a;
    t.stopPropagation();
    const i = ((a = t.detail) == null ? void 0 : a.value) ?? {}, n = { ...this._config };
    for (const o of e) {
      const c = i[o];
      c == null || c === "" ? delete n[o] : n[o] = c;
    }
    this._emitConfig(n);
  }
  _handleSceneEntityChanged(e) {
    var o, c, s;
    e.stopPropagation();
    const t = ((o = e.detail) == null ? void 0 : o.value) ?? {}, i = typeof t.scene_entity == "string" ? t.scene_entity.trim() : "", n = ((s = (c = this._config) == null ? void 0 : c.scene_entity) == null ? void 0 : s.trim()) ?? "", a = { ...this._config };
    i ? (a.scene_entity = i, i !== n && (delete a.pinned_scenes, this._sceneFilter = "")) : (delete a.scene_entity, delete a.pinned_scenes, this._sceneFilter = ""), this._emitConfig(a);
  }
  _togglePinnedScene(e) {
    var o;
    const t = di((o = this._config) == null ? void 0 : o.pinned_scenes), n = t.includes(e) ? t.filter((c) => c !== e) : [...t, e], a = { ...this._config };
    n.length === 0 ? delete a.pinned_scenes : a.pinned_scenes = n, this._emitConfig(a);
  }
  _clearPinnedScenes() {
    const e = { ...this._config };
    delete e.pinned_scenes, this._emitConfig(e);
  }
  _onMoodPresetChanged(e, t) {
    var u;
    t.stopPropagation();
    const i = this._getSavedPresets(), n = i[e];
    if (!n) return;
    const a = ((u = t.detail) == null ? void 0 : u.value) ?? {}, o = {};
    typeof a.name == "string" && a.name.trim() && (o.name = a.name.trim()), typeof a.icon == "string" && a.icon.trim() && (o.icon = a.icon.trim());
    const c = n.rgb_color !== void 0 ? re(n.rgb_color, vt) : null, s = Array.isArray(a.rgb_color) && a.rgb_color.length >= 3 ? re(a.rgb_color, vt) : null, h = a.color_temp_kelvin !== void 0 && a.color_temp_kelvin !== null && a.color_temp_kelvin !== "" && Number.isFinite(Number(a.color_temp_kelvin)) ? Math.round(Number(a.color_temp_kelvin)) : void 0, m = s !== null && JSON.stringify(s) !== JSON.stringify(c), g = h !== void 0 && h !== n.color_temp_kelvin;
    m && s ? o.rgb_color = s : g && h !== void 0 ? o.color_temp_kelvin = h : s !== null ? o.rgb_color = s : h !== void 0 && (o.color_temp_kelvin = h), a.brightness_pct !== void 0 && a.brightness_pct !== null && a.brightness_pct !== "" && Number.isFinite(Number(a.brightness_pct)) && (o.brightness_pct = Math.min(100, Math.max(1, Math.round(Number(a.brightness_pct))))), n.effect && (o.effect = n.effect), i[e] = o, this._emitPresets(i);
  }
  _onHaScenePresetChanged(e, t) {
    var o;
    t.stopPropagation();
    const i = this._getSavedPresets(), n = ((o = t.detail) == null ? void 0 : o.value) ?? {}, a = typeof n.entity == "string" ? n.entity.trim() : "";
    if (!a)
      i.splice(e, 1);
    else {
      const c = { entity: a };
      typeof n.name == "string" && n.name.trim() && (c.name = n.name.trim()), typeof n.icon == "string" && n.icon.trim() && (c.icon = n.icon.trim()), i[e] = c;
    }
    this._emitPresets(i);
  }
  _onPendingSceneChanged(e, t) {
    var c;
    t.stopPropagation();
    const i = ((c = t.detail) == null ? void 0 : c.value) ?? {}, n = typeof i.entity == "string" ? i.entity.trim() : "", a = typeof i.name == "string" ? i.name.trim() : "", o = typeof i.icon == "string" ? i.icon.trim() : "";
    if (n) {
      this._pendingScenes = this._pendingScenes.filter((h, m) => m !== e);
      const s = this._getSavedPresets(), l = { entity: n };
      a && (l.name = a), o && (l.icon = o), s.push(l), this._emitPresets(s);
    } else
      this._pendingScenes = this._pendingScenes.map(
        (s, l) => l === e ? { entity: "", ...a ? { name: a } : {}, ...o ? { icon: o } : {} } : s
      );
  }
  _movePreset(e, t) {
    const i = this._getSavedPresets(), n = e + t;
    if (n < 0 || n >= i.length) return;
    const a = [...i];
    [a[e], a[n]] = [a[n], a[e]], this._emitPresets(a);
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
    var h, m, g;
    if (!this.hass || !this._config) return d``;
    const e = this._getSavedPresets(), t = ((h = this._config.scene_entity) == null ? void 0 : h.trim()) ?? "", i = t ? di(this._config.pinned_scenes) : [], n = i.length + e.length, a = t ? (g = (m = this.hass.states[t]) == null ? void 0 : m.attributes) == null ? void 0 : g.options : void 0, o = Array.isArray(a) ? a.map((u) => String(u)) : [], c = Array.from(/* @__PURE__ */ new Set([...o, ...i])), s = this._sceneFilter.trim().toLowerCase(), l = s ? c.filter((u) => u.toLowerCase().includes(s)) : c;
    return d`
      <div class="editor">
        <ha-form
          .hass=${this.hass}
          .data=${this._pickFormData(sa)}
          .schema=${Ro}
          .computeLabel=${Nt}
          .computeHelper=${Dt}
          @value-changed=${(u) => this._handleSectionChanged(sa, u)}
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
                    .schema=${Oo}
                    .computeLabel=${Nt}
                    .computeHelper=${Dt}
                    @value-changed=${this._handleSceneEntityChanged}
                  ></ha-form>

                  ${t ? d`
                        <div class="scene-tools">
                          <div class="scene-meta">
                            <span>${i.length} of ${c.length} pinned</span>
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
                          ${c.length > 8 ? d`
                                <input
                                  type="search"
                                  class="scene-search"
                                  placeholder="Filter scenes..."
                                  .value=${this._sceneFilter}
                                  @input=${(u) => {
      this._sceneFilter = u.target.value;
    }}
                                />
                              ` : f}
                          ${l.length > 0 ? d`
                                <div class="pin-grid" role="group" aria-label="Pin scenes">
                                  ${l.map((u) => {
      const _ = i.includes(u);
      return d`
                                      <button
                                        type="button"
                                        class="pin-chip ${_ ? "pinned" : ""}"
                                        aria-pressed=${_ ? "true" : "false"}
                                        @click=${() => this._togglePinnedScene(u)}
                                      >
                                        ${u}
                                      </button>
                                    `;
    })}
                                </div>
                              ` : d`
                                <div class="section-hint">
                                  ${c.length === 0 ? "No scene options reported by this select entity." : "No scenes match your filter."}
                                </div>
                              `}
                        </div>
                      ` : f}

                  <div class="subsection-title">Custom Mood Presets &amp; HA Scenes</div>
                  <div class="section-hint">
                    Add custom RGB/Kelvin presets or link Home Assistant scene/script entities.
                  </div>

                  ${e.map(
      (u, _) => d`
                      <div class="preset-row">
                        <ha-form
                          class="preset-form"
                          .hass=${this.hass}
                          .data=${u.entity !== void 0 ? {
        entity: u.entity,
        name: u.name ?? "",
        icon: u.icon ?? ""
      } : {
        name: u.name ?? "",
        icon: u.icon ?? "",
        ...u.rgb_color !== void 0 ? { rgb_color: re(u.rgb_color, vt) } : {},
        ...u.color_temp_kelvin !== void 0 ? { color_temp_kelvin: u.color_temp_kelvin } : {},
        ...u.brightness_pct !== void 0 ? { brightness_pct: u.brightness_pct } : {}
      }}
                          .schema=${u.entity !== void 0 ? ca : Ho}
                          .computeLabel=${Nt}
                          .computeHelper=${Dt}
                          @value-changed=${(v) => u.entity !== void 0 ? this._onHaScenePresetChanged(_, v) : this._onMoodPresetChanged(_, v)}
                        ></ha-form>
                        <div class="row-actions">
                          <button
                            type="button"
                            class="icon-btn"
                            title="Move up"
                            aria-label="Move preset up"
                            ?disabled=${_ === 0}
                            @click=${() => this._movePreset(_, -1)}
                          >
                            <ha-icon .icon=${"mdi:arrow-up"}></ha-icon>
                          </button>
                          <button
                            type="button"
                            class="icon-btn"
                            title="Move down"
                            aria-label="Move preset down"
                            ?disabled=${_ === e.length - 1}
                            @click=${() => this._movePreset(_, 1)}
                          >
                            <ha-icon .icon=${"mdi:arrow-down"}></ha-icon>
                          </button>
                          <button
                            type="button"
                            class="icon-btn danger"
                            title="Remove"
                            aria-label="Remove preset"
                            @click=${() => this._removePreset(_)}
                          >
                            <ha-icon .icon=${"mdi:delete-outline"}></ha-icon>
                          </button>
                        </div>
                      </div>
                    `
    )}

                  ${this._pendingScenes.map(
      (u, _) => d`
                      <div class="preset-row">
                        <ha-form
                          class="preset-form"
                          .hass=${this.hass}
                          .data=${{
        entity: u.entity ?? "",
        name: u.name ?? "",
        icon: u.icon ?? ""
      }}
                          .schema=${ca}
                          .computeLabel=${Nt}
                          .computeHelper=${Dt}
                          @value-changed=${(v) => this._onPendingSceneChanged(_, v)}
                        ></ha-form>
                        <div class="row-actions">
                          <button
                            type="button"
                            class="icon-btn danger"
                            title="Remove"
                            aria-label="Remove pending scene"
                            @click=${() => this._removePendingScene(_)}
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
          .data=${this._pickFormData(ra)}
          .schema=${zo}
          .computeLabel=${Nt}
          .computeHelper=${Dt}
          @value-changed=${(u) => this._handleSectionChanged(ra, u)}
        ></ha-form>
      </div>
    `;
  }
};
xi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _presetsExpanded: { state: !0 },
  _sceneFilter: { state: !0 },
  _pendingScenes: { state: !0 }
}, xi.styles = ce`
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
let dn = xi;
ye("matte-light-card-editor", dn);
ye("matte-light-card", ln);
const wi = class wi extends ue {
  constructor() {
    super(...arguments), this._ticker = new Ge(this), this._feedback = new Pe(this), this._gestures = new Ce({
      onTap: () => {
        !this.hass || !this._config || (b(this._config.tap_action) ? M(
          this,
          this.hass,
          this._config.tap_action,
          this._config.progress_entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isEntityUnavailable() && M(this, this.hass, { action: "more-info" }, this._config.progress_entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || M(
          this,
          this.hass,
          this._config.hold_action,
          this._config.progress_entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || M(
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
        return b((e = this._config) == null ? void 0 : e.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    });
  }
  _isEntityUnavailable() {
    var i, n, a, o, c, s;
    const e = (a = (i = this.hass) == null ? void 0 : i.states) == null ? void 0 : a[((n = this._config) == null ? void 0 : n.progress_entity) ?? ""], t = (o = this._config) != null && o.running_entity ? (s = (c = this.hass) == null ? void 0 : c.states) == null ? void 0 : s[this._config.running_entity] : void 0;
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
        Z("Cycle Details & Pills", "mdi:washing-machine", [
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
        Z("Appearance", "mdi:palette-outline", [
          D(
            {
              name: "accent",
              selector: {
                select: {
                  options: Ze,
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
                options: Xe,
                mode: "dropdown"
              }
            }
          }
        ]),
        De()
      ],
      computeLabel: Ee({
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
      computeHelper: Me({
        progress_entity: "Numeric 0–100% progress sensor.",
        always_show_bar: "Keep the progress bar visible even when idle."
      })
    };
  }
  render() {
    var C, R, I, Y;
    if (!this.hass || !this._config) return d``;
    const e = this.hass.states[this._config.progress_entity];
    if (!e) return Ve(this._config.progress_entity);
    const t = this._config.running_entity ? this.hass.states[this._config.running_entity] : void 0, i = !e || e.state === "unavailable" || (t ? t.state === "unavailable" : !1), n = !i && (this._config.running_entity ? (t == null ? void 0 : t.state) === "on" : !!this._config.always_show_bar), a = !i && (n || !!this._config.always_show_bar), o = (E) => {
      if (!E) return !1;
      const O = E.trim().toLowerCase();
      return O !== "" && O !== "unavailable" && O !== "unknown";
    }, c = Number(e == null ? void 0 : e.state), s = Number.isNaN(c) ? 0 : Math.min(100, Math.max(0, Math.round(c))), l = this._config.phase_entity ? (C = this.hass.states[this._config.phase_entity]) == null ? void 0 : C.state : void 0, h = o(l) ? l : "Running", m = this._config.time_left_entity ? (R = this.hass.states[this._config.time_left_entity]) == null ? void 0 : R.state : void 0, g = m !== void 0 ? Number(m) : NaN, u = o(m) ? Number.isNaN(g) ? m : g > 0 ? `${g} min left` : "" : "", _ = $[this._config.accent || "blue"] || $.blue, v = i ? null : Gt(
      e,
      this._config.thresholds,
      !!this._config.auto_color
    ), y = v ? { hex: v.hex, bg: v.bg, border: v.border } : _, S = this._config.idle_text_entity ? this.hass.states[this._config.idle_text_entity] : void 0, x = !!(S && o(S.state)), w = ((I = S == null ? void 0 : S.attributes) == null ? void 0 : I.unit_of_measurement) || "", A = i ? "Unavailable" : n ? `${h}${u ? ` · ${u}` : ""}` : "Idle · Off", P = this._config.secondary_info, F = qe(
      e,
      P,
      A
    ), U = (!P || P === "state") && !i && n, z = b(this._config.tap_action) || b(this._config.hold_action) || b(this._config.double_tap_action) || i, q = B(y.hex);
    return d`
      <div class="card ${i ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="top ${z ? "interactive" : ""}"
          role=${z ? "button" : f}
          tabindex=${z ? "0" : f}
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
            style=${a ? `background:${y.bg};color:${y.hex};box-shadow:0 0 14px ${y.bg};` : ""}
          >
            <ha-icon
              .icon=${this._config.icon || "mdi:washing-machine"}
            ></ha-icon>
          </div>
          <div class="info">
            <div class="name" title=${this._config.name}>${this._config.name}</div>
            ${F ? d`<div class="sub">
                  ${U ? d`<span style="color:${q};font-weight:500;"
                          >${h}</span
                        >${u ? ` · ${u}` : ""}` : F}
                </div>` : ""}
          </div>
          ${a ? d`<div class="pct" style="color:${q};">${s}%</div>` : ""}
        </div>

        ${a ? d`
              <div class="track">
                <div
                  class="fill"
                  style="width:${s}%;background:${y.hex};box-shadow:0 0 12px color-mix(in srgb, ${y.hex} 65%, transparent), 0 0 22px ${y.bg};"
                ></div>
              </div>
            ` : !i && x && S ? d`<div class="idle-note">
                ${this._config.idle_prefix || ""}${S.state}${w ? ` ${w}` : ""}
              </div>` : ""}
        ${(Y = this._config.pills) != null && Y.length ? d`
              <div class="pills">
                ${this._config.pills.map((E) => {
      const O = this.hass.states[E];
      if (!O) return "";
      const G = O.state === "unavailable", ne = E.startsWith("switch."), ae = !G && O.state === "on", W = (O.attributes.friendly_name || E).replace(
        /^Samsung (Dryer|Washer)\s+/i,
        ""
      ), j = () => {
        L(this, "light"), !G && ne ? this._feedback.run(
          () => this.hass.callService("switch", "toggle", {
            entity_id: E
          })
        ) : Ue(this, E);
      };
      return d`
                    <div
                      class="pill ${ae ? "on" : ""} ${G ? "unavailable" : ""}"
                      role="button"
                      tabindex="0"
                      aria-pressed=${ne ? ae ? "true" : "false" : f}
                      @click=${j}
                      @keydown=${(le) => {
        (le.key === "Enter" || le.key === " ") && (le.preventDefault(), j());
      }}
                    >
                      ${ne ? `${W}: ${G ? "Unavailable" : ae ? "On" : "Off"}` : W}
                    </div>
                  `;
    })}
              </div>
            ` : ""}
      </div>
    `;
  }
};
wi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, wi.styles = [
  Ae,
  ce`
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
let hn = wi;
ye("matte-appliance-card", hn);
const Fo = [245, 158, 11], Lo = [96, 165, 250], ti = 48, ii = 300, Rt = 72, Bo = [
  { label: "6h", hours: 6 },
  { label: "24h", hours: 24 },
  { label: "72h", hours: 72 },
  { label: "7d", hours: 168 }
];
function Uo(r) {
  return r >= 168 && r % 24 === 0 ? `${Math.round(r / 24)}d ago` : `${r}h ago`;
}
function Io(r, e) {
  const t = new Date(r), i = String(t.getHours()).padStart(2, "0"), n = String(t.getMinutes()).padStart(2, "0");
  return e > 24 ? `${t.toLocaleDateString(void 0, { weekday: "short" })} ${i}:${n}` : `${i}:${n}`;
}
const $i = class $i extends ue {
  constructor() {
    super(), this._lastFetch = 0, this._fetchId = 0, this._touchPending = !1, this._touchScrubbing = !1, this._didScrubDrag = !1, this._touchStartX = 0, this._touchStartY = 0, this._feedback = new Pe(this), this._gesture = new Ce({
      onTap: () => {
        !this.hass || !this._config || (b(this._config.tap_action) ? M(
          this,
          this.hass,
          this._config.tap_action,
          this._config.primary_entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isPrimaryUnavailable() && M(this, this.hass, { action: "more-info" }, this._config.primary_entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || M(
          this,
          this.hass,
          this._config.hold_action,
          this._config.primary_entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || M(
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
        return b((e = this._config) == null ? void 0 : e.tap_action) || this._isPrimaryUnavailable();
      },
      hasHold: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    }), this._seriesA = [], this._seriesB = [], this._windowStart = 0, this._windowEnd = 0, this._activeHours = null, this._scrubX = null, this._loading = !1, this._error = !1;
  }
  _isPrimaryUnavailable() {
    var t, i, n, a;
    const e = (a = (n = (t = this.hass) == null ? void 0 : t.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.primary_entity) ?? ""]) == null ? void 0 : a.state;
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
        Z("Chart Options", "mdi:chart-areaspline", [
          D(
            { name: "hours", selector: { number: { min: 1, max: 168, mode: "box" } } },
            { name: "decimals", selector: { number: { min: 0, max: 4, step: 1, mode: "box" } } }
          ),
          D(
            { name: "show_extrema", selector: { boolean: {} } },
            { name: "show_range_selector", selector: { boolean: {} } }
          )
        ]),
        De()
      ],
      computeLabel: Ee({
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
      computeHelper: Me({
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
    var y, S;
    if (!t) return [];
    const a = [];
    for (const x of e ?? []) {
      const w = Number(x.s ?? x.state);
      if (Number.isNaN(w)) continue;
      const A = x.lu ?? x.lc ?? x.last_updated ?? x.last_changed;
      let P = null;
      if (typeof A == "number" && Number.isFinite(A))
        P = A < 1e12 ? A * 1e3 : A;
      else if (typeof A == "string") {
        const F = Date.parse(A);
        Number.isNaN(F) || (P = F);
      }
      a.push({ t: P, v: w });
    }
    const o = [], c = Math.max(1, n - i);
    a.forEach((x, w) => {
      const A = a.length > 1 ? i + w / (a.length - 1) * c : i, P = Math.min(n, Math.max(i, x.t ?? A));
      o.push({ t: P, v: x.v });
    }), o.sort((x, w) => x.t - w.t);
    const s = (S = (y = this.hass) == null ? void 0 : y.states) == null ? void 0 : S[t], l = s && s.state !== "unavailable" && s.state !== "unknown" && s.state !== "" ? Number(s.state) : NaN, h = Number.isNaN(l) ? o.length > 0 ? o[o.length - 1].v : NaN : l;
    if (Number.isNaN(h) || (o.length === 0 ? o.push({ t: i, v: h }, { t: n, v: h }) : o[o.length - 1].t < n ? o.push({ t: n, v: h }) : o[o.length - 1] = { t: n, v: h }), o.length === 1 && (o.unshift({ t: i, v: o[0].v }), o[1].t < n && o.push({ t: n, v: o[1].v })), o.length <= ti) return o;
    const m = o[0].t, g = o[o.length - 1].t, u = Math.max(1, g - m), _ = [];
    let v = 0;
    for (let x = 0; x < ti; x++) {
      const w = x === 0 ? m : x === ti - 1 ? g : m + x / (ti - 1) * u;
      for (; v < o.length - 2 && o[v + 1].t <= w; )
        v += 1;
      const A = o[v], P = o[v + 1];
      if (!P || P.t <= A.t || w <= A.t)
        _.push({ t: w, v: A.v });
      else if (w >= P.t)
        _.push({ t: w, v: P.v });
      else {
        const F = (w - A.t) / (P.t - A.t);
        _.push({ t: w, v: A.v + (P.v - A.v) * F });
      }
    }
    return _;
  }
  async _fetchHistory(e = !1) {
    const t = ++this._fetchId;
    this._lastFetch = Date.now(), this._loading = e || this._seriesA.length === 0 && this._seriesB.length === 0, this._error = !1;
    const i = this._effectiveHours(), n = /* @__PURE__ */ new Date(), a = new Date(n.getTime() - i * 3600 * 1e3), o = a.getTime(), c = n.getTime(), s = [this._config.primary_entity, this._config.secondary_entity].filter(Boolean);
    try {
      const l = await Pa(this.hass, s, a, n);
      if (t !== this._fetchId) return;
      this._windowStart = o, this._windowEnd = c, this._seriesA = this._extractSeries(l == null ? void 0 : l[this._config.primary_entity], this._config.primary_entity, o, c), this._seriesB = this._extractSeries(
        this._config.secondary_entity ? l == null ? void 0 : l[this._config.secondary_entity] : void 0,
        this._config.secondary_entity,
        o,
        c
      );
    } catch {
      if (t !== this._fetchId) return;
      this._error = this._seriesA.length === 0 && this._seriesB.length === 0;
    } finally {
      t === this._fetchId && (this._loading = !1);
    }
  }
  _buildGeometry(e, t, i, n, a) {
    if (e.length < 2) return null;
    const o = e.map((S) => S.v), c = Math.min(...o), s = Math.max(...o), l = s === c, h = Math.max(1, i - t), m = (n + a) / 2, g = e.map((S) => {
      const w = Math.min(1, Math.max(0, (S.t - t) / h)) * ii, A = l ? m : a - (S.v - c) / (s - c) * (a - n);
      return { ...S, x: w, y: A };
    });
    let u = `M ${g[0].x.toFixed(1)} ${g[0].y.toFixed(1)}`;
    for (let S = 0; S < g.length - 1; S++) {
      const x = (g[S].x + g[S + 1].x) / 2, w = (g[S].y + g[S + 1].y) / 2;
      u += ` Q ${g[S].x.toFixed(1)} ${g[S].y.toFixed(1)}, ${x.toFixed(1)} ${w.toFixed(1)}`;
    }
    const _ = g[g.length - 1], v = `${u} T ${_.x.toFixed(1)} ${_.y.toFixed(1)}`, y = `${v} L ${_.x.toFixed(1)} ${Rt} L ${g[0].x.toFixed(1)} ${Rt} Z`;
    return { path: v, areaPath: y, pts: g, min: c, max: s };
  }
  _sampleAtTime(e, t) {
    if (!e || e.pts.length === 0) return null;
    const i = e.pts;
    if (t < i[0].t - 1e3) return null;
    if (t <= i[0].t) return i[0];
    if (t >= i[i.length - 1].t) return i[i.length - 1];
    for (let n = 0; n < i.length - 1; n++) {
      const a = i[n], o = i[n + 1];
      if (t >= a.t && t <= o.t) {
        const c = o.t - a.t, s = c > 0 ? (t - a.t) / c : 0;
        return {
          t,
          v: a.v + (o.v - a.v) * s,
          x: a.x + (o.x - a.x) * s,
          y: a.y + (o.y - a.y) * s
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
      const a = Number(n);
      if (Number.isFinite(a)) {
        const o = Math.min(4, Math.max(0, Math.round(a)));
        return `${e.toFixed(o)}${t}`;
      }
    }
    return i && t === "%" ? `${Math.round(e)}${t}` : `${e.toFixed(1)}${t}`;
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const e = this.hass.states[this._config.primary_entity], t = this._config.secondary_entity ? this.hass.states[this._config.secondary_entity] : void 0;
    if (!e && !t) return Ve(this._config.primary_entity);
    const i = !e || e.state === "unavailable" || e.state === "unknown", n = this._config.secondary_entity ? !t || t.state === "unavailable" || t.state === "unknown" : !0, a = i && n, o = li(this._config.primary_color, Fo), c = li(this._config.secondary_color, Lo), s = X(o), l = X(c), h = this._seriesA.length >= 2, m = this._seriesB.length >= 2, g = h && m, u = h ? this._buildGeometry(
      this._seriesA,
      this._windowStart,
      this._windowEnd,
      6,
      g ? 40 : 66
    ) : null, _ = m ? this._buildGeometry(
      this._seriesB,
      this._windowStart,
      this._windowEnd,
      g ? 32 : 6,
      66
    ) : null, v = !!(u || _), y = this._effectiveHours(), S = this._scrubX !== null && v && this._windowEnd > this._windowStart, x = S ? this._windowStart + this._scrubX * (this._windowEnd - this._windowStart) : null, w = S && x !== null ? this._sampleAtTime(u, x) : null, A = S && x !== null ? this._sampleAtTime(_, x) : null, P = this._config.primary_label || (e == null ? void 0 : e.attributes.friendly_name) || this._config.primary_entity, F = this._config.secondary_label || (t == null ? void 0 : t.attributes.friendly_name) || this._config.secondary_entity || "", U = (e == null ? void 0 : e.attributes.unit_of_measurement) || "", z = (t == null ? void 0 : t.attributes.unit_of_measurement) || "", q = w ? this._formatValue(w.v, U, !1) : i || !e || Number.isNaN(Number(e.state)) ? "Unavailable" : this._formatValue(Number(e.state), U, !1), C = A ? this._formatValue(A.v, z, !0) : !t || t.state === "unavailable" || t.state === "unknown" || Number.isNaN(Number(t.state)) ? "Unavailable" : this._formatValue(Number(t.state), z, !0), R = b(this._config.tap_action) || b(this._config.hold_action) || b(this._config.double_tap_action) || a, I = `drop-shadow(0 0 4px ${p(o, 0.55)}) drop-shadow(0 0 10px ${p(o, 0.28)})`, Y = `drop-shadow(0 0 4px ${p(c, 0.55)}) drop-shadow(0 0 10px ${p(c, 0.28)})`;
    return d`
      <div
        class="card ${R ? "interactive" : ""} ${a ? "unavailable" : ""} ${this._feedback.stateClass}"
        role=${R ? "button" : f}
        tabindex=${R ? "0" : f}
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
                    style="background:${s};box-shadow:0 0 8px ${p(o, 0.55)};"
                  ></span>
                  ${P} ·<span
                    class="val"
                    style=${w ? `color:${B(s)};` : ""}
                    >${q}</span
                  >
                </span>` : ""}
            ${t ? d`<span class="legend-item">
                  <span
                    class="dot"
                    style="background:${l};box-shadow:0 0 8px ${p(c, 0.55)};"
                  ></span>
                  ${F} ·<span
                    class="val"
                    style=${A ? `color:${B(l)};` : ""}
                    >${C}</span
                  >
                </span>` : ""}
          </div>
          ${S && x !== null ? d`<span class="scrub-time">${Io(x, y)}</span>` : this._config.show_range_selector ? d`
                  <div
                    class="range-pills"
                    role="group"
                    aria-label="Time range"
                    @pointerdown=${(E) => E.stopPropagation()}
                    @pointerup=${(E) => E.stopPropagation()}
                    @keydown=${(E) => E.stopPropagation()}
                    @click=${(E) => E.stopPropagation()}
                  >
                    ${Bo.map(
      (E) => d`
                        <button
                          type="button"
                          class="range-btn ${y === E.hours ? "active" : ""}"
                          aria-pressed=${y === E.hours ? "true" : "false"}
                          @click=${(O) => this._selectRange(E.hours, O)}
                        >
                          ${E.label}
                        </button>
                      `
    )}
                  </div>
                ` : f}
        </div>

        ${v ? d`
              <div
                class="chart-wrap"
                @pointerdown=${this._onChartPointerDown}
                @pointermove=${this._onChartPointerMove}
                @pointerup=${this._onChartPointerUp}
                @pointercancel=${this._onChartPointerUp}
                @pointerleave=${this._onChartPointerLeave}
                @click=${(E) => {
      this._didScrubDrag && (E.stopPropagation(), this._didScrubDrag = !1);
    }}
              >
                <svg viewBox="0 0 ${ii} ${Rt}" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="gA" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color=${s} stop-opacity="0.22" />
                      <stop offset="100%" stop-color=${s} stop-opacity="0" />
                    </linearGradient>
                    <linearGradient id="gB" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color=${l} stop-opacity="0.22" />
                      <stop offset="100%" stop-color=${l} stop-opacity="0" />
                    </linearGradient>
                  </defs>
                  ${u ? It`
                        <path d=${u.areaPath} fill="url(#gA)"></path>
                        <path
                          class="line-primary"
                          d=${u.path}
                          fill="none"
                          stroke=${s}
                          stroke-width="2.5"
                          stroke-linecap="round"
                          vector-effect="non-scaling-stroke"
                          style="filter:${I};"
                        ></path>
                      ` : ""}
                  ${_ ? It`
                        <path d=${_.areaPath} fill="url(#gB)"></path>
                        <path
                          class="line-secondary"
                          d=${_.path}
                          fill="none"
                          stroke=${l}
                          stroke-width="2.5"
                          stroke-linecap="round"
                          vector-effect="non-scaling-stroke"
                          style="filter:${Y};"
                        ></path>
                      ` : ""}
                </svg>
                ${S ? d`
                      <div
                        class="scrub-line"
                        style="left:${(this._scrubX * 100).toFixed(2)}%;"
                      ></div>
                      ${w ? d`
                            <div
                              class="scrub-dot"
                              style="left:${(w.x / ii * 100).toFixed(2)}%;top:${(w.y / Rt * 100).toFixed(2)}%;background:${s};box-shadow:0 0 10px ${p(o, 0.85)};"
                            ></div>
                          ` : f}
                      ${A ? d`
                            <div
                              class="scrub-dot"
                              style="left:${(A.x / ii * 100).toFixed(2)}%;top:${(A.y / Rt * 100).toFixed(2)}%;background:${l};box-shadow:0 0 10px ${p(c, 0.85)};"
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

        ${this._config.show_extrema && (u || _) ? d`
              <div class="extrema-row">
                ${u ? d`
                      <span class="extrema-item">
                        <span class="extrema-dot" style="background:${s};"></span>
                        <span>↓ ${this._formatValue(u.min, U, !1)}</span>
                        <span>·</span>
                        <span>↑ ${this._formatValue(u.max, U, !1)}</span>
                      </span>
                    ` : f}
                ${_ ? d`
                      <span class="extrema-item">
                        <span class="extrema-dot" style="background:${l};"></span>
                        <span>↓ ${this._formatValue(_.min, z, !0)}</span>
                        <span>·</span>
                        <span>↑ ${this._formatValue(_.max, z, !0)}</span>
                      </span>
                    ` : f}
              </div>
            ` : f}

        <div class="axis">
          <span>${Uo(y)}</span>
          <span>Now</span>
        </div>
      </div>
    `;
  }
};
$i.properties = {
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
}, $i.styles = [
  Ae,
  ce`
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
let mn = $i;
ye("matte-trend-card", mn);
const et = {
  TURN_ON: 1,
  PAUSE: 4,
  STOP: 8,
  RETURN_HOME: 16,
  FAN_SPEED: 32,
  LOCATE: 512,
  CLEAN_SPOT: 1024,
  START: 8192
}, la = {
  cyan: [56, 189, 248],
  blue: [96, 165, 250],
  amber: [245, 158, 11],
  green: [52, 211, 153],
  red: [248, 113, 113]
}, Ot = [245, 158, 11], un = [52, 211, 153], ri = [248, 113, 113];
function zt(r) {
  return r.replace(/_/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function Ko(r, e) {
  const t = Math.min(100, Math.max(0, Math.round(r))), i = t >= 50 ? un : t >= 20 ? Ot : ri, n = X(i), a = Math.round(t / 10) * 10;
  let o;
  return e ? a >= 100 ? o = "mdi:battery-charging-100" : a <= 0 ? o = "mdi:battery-charging-outline" : o = `mdi:battery-charging-${a}` : a >= 100 ? o = "mdi:battery" : a <= 0 ? o = "mdi:battery-outline" : o = `mdi:battery-${a}`, { icon: o, rgb: i, hex: n };
}
function jo(r, e, t) {
  if (t) return t;
  const i = `${r} ${e}`.toLowerCase();
  return i.includes("empty") || i.includes("dust") || i.includes("bin") ? "mdi:delete-empty-outline" : i.includes("wash") || i.includes("mop") || i.includes("rinse") ? "mdi:water-sync" : i.includes("dry") ? "mdi:hair-dryer-outline" : "mdi:home-cog-outline";
}
const tt = 1, Gi = 4, da = 0.5, ki = class ki extends ue {
  constructor() {
    super(), this._ticker = new Ge(this), this._mapTimer = null, this._mapTimerIntervalMs = 0, this._feedback = new Pe(this), this._activePointers = /* @__PURE__ */ new Map(), this._pinchStartDist = 0, this._pinchStartZoom = 1, this._pinchStartMidX = 0, this._pinchStartMidY = 0, this._pinchStartPanX = 0, this._pinchStartPanY = 0, this._panStartX = 0, this._panStartY = 0, this._panOriginX = 0, this._panOriginY = 0, this._suppressMapClick = !1, this._gestures = new Ce({
      onTap: () => {
        !this.hass || !this._config || (b(this._config.tap_action) ? M(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isEntityUnavailable() && M(this, this.hass, { action: "more-info" }, this._config.entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || M(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || M(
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
        return b((e = this._config) == null ? void 0 : e.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    }), this._mapExpanded = !1, this._mapRefreshTick = 0, this._selectedRooms = [], this._dockedExpanded = !1, this._mapZoom = 1, this._mapPanX = 0, this._mapPanY = 0, this._mapDragging = !1;
  }
  _isEntityUnavailable() {
    var t, i, n, a;
    const e = (a = (n = (t = this.hass) == null ? void 0 : t.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : a.state;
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
    if (i <= tt) return { x: 0, y: 0 };
    const a = n == null ? void 0 : n.getBoundingClientRect();
    if (!a || a.width <= 0 || a.height <= 0)
      return { x: 0, y: 0 };
    const o = (i - 1) * a.width / 2, c = (i - 1) * a.height / 2;
    return {
      x: Math.min(o, Math.max(-o, e)),
      y: Math.min(c, Math.max(-c, t))
    };
  }
  _setMapZoom(e, t) {
    const i = Math.min(
      Gi,
      Math.max(tt, Math.round(e * 100) / 100)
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
      const [n, a] = Array.from(this._activePointers.values());
      this._pinchStartDist = Math.hypot(a.x - n.x, a.y - n.y) || 1, this._pinchStartZoom = this._mapZoom, this._pinchStartMidX = (n.x + a.x) / 2, this._pinchStartMidY = (n.y + a.y) / 2, this._pinchStartPanX = this._mapPanX, this._pinchStartPanY = this._mapPanY, this._mapDragging = !0, this._suppressMapClick = !0;
    } else this._activePointers.size === 1 && this._mapZoom > tt && (this._panStartX = e.clientX, this._panStartY = e.clientY, this._panOriginX = this._mapPanX, this._panOriginY = this._mapPanY, this._suppressMapClick = !1);
  }
  _onMapPointerMove(e) {
    if (!this._activePointers.has(e.pointerId)) return;
    this._activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const t = e.currentTarget;
    if (this._activePointers.size === 2) {
      const [i, n] = Array.from(this._activePointers.values()), o = Math.hypot(n.x - i.x, n.y - i.y) / (this._pinchStartDist || 1), c = Math.min(
        Gi,
        Math.max(tt, Math.round(this._pinchStartZoom * o * 100) / 100)
      ), s = (i.x + n.x) / 2, l = (i.y + n.y) / 2, h = this._clampMapPan(
        this._pinchStartPanX + (s - this._pinchStartMidX),
        this._pinchStartPanY + (l - this._pinchStartMidY),
        c,
        t
      );
      this._mapZoom = c, this._mapPanX = h.x, this._mapPanY = h.y, this._mapDragging = !0, this._suppressMapClick = !0;
      return;
    }
    if (this._activePointers.size === 1 && this._mapZoom > tt) {
      const i = e.clientX - this._panStartX, n = e.clientY - this._panStartY;
      if (!this._mapDragging && Math.hypot(i, n) <= 4) return;
      this._mapDragging = !0, this._suppressMapClick = !0;
      const a = this._clampMapPan(
        this._panOriginX + i,
        this._panOriginY + n,
        this._mapZoom,
        t
      );
      this._mapPanX = a.x, this._mapPanY = a.y;
    }
  }
  _onMapPointerUp(e) {
    if (this._activePointers.delete(e.pointerId), this._activePointers.size === 1 && this._mapZoom > tt) {
      const [t] = Array.from(this._activePointers.values());
      this._panStartX = t.x, this._panStartY = t.y, this._panOriginX = this._mapPanX, this._panOriginY = this._mapPanY;
      return;
    }
    this._activePointers.size === 0 && (this._mapDragging = !1);
  }
  _onMapTouchMove(e) {
    (e.touches.length === 2 || this._mapZoom > tt) && e.preventDefault();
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
    Ue(this, this._config.map_entity);
  }
  updated() {
    this._syncMapRefreshTimer();
  }
  _syncMapRefreshTimer() {
    var c, s, l, h, m;
    const e = (l = (c = this.hass) == null ? void 0 : c.states) == null ? void 0 : l[((s = this._config) == null ? void 0 : s.entity) ?? ""], t = ((e == null ? void 0 : e.state) || "").toLowerCase(), i = t === "cleaning" || t === "returning", n = Number(((h = this._config) == null ? void 0 : h.map_refresh_seconds) ?? 10), a = this.isConnected && !!((m = this._config) != null && m.map_entity) && this._mapExpanded && i && Number.isFinite(n) && n > 0, o = Math.max(2e3, Math.round(n * 1e3));
    a ? (this._mapTimer === null || this._mapTimerIntervalMs !== o) && (this._mapTimer !== null && window.clearInterval(this._mapTimer), this._mapTimerIntervalMs = o, this._mapTimer = window.setInterval(() => {
      this._mapRefreshTick = Date.now();
    }, o)) : this._mapTimer !== null && (window.clearInterval(this._mapTimer), this._mapTimer = null, this._mapTimerIntervalMs = 0);
  }
  setConfig(e) {
    var i;
    if (!e.entity)
      throw new Error("Vacuum entity is required");
    const t = (i = this._config) == null ? void 0 : i.map_expanded;
    this._config = {
      ...e,
      accent: e.accent || "cyan",
      show_spot: e.show_spot !== !1,
      show_locate: e.show_locate !== !1,
      show_stop: e.show_stop !== !1,
      map_refresh_seconds: e.map_refresh_seconds ?? 10,
      clean_rooms_service: e.clean_rooms_service || "vacuum.send_command",
      clean_rooms_command: e.clean_rooms_command || "app_segment_clean",
      compact_when_docked: e.compact_when_docked ?? !1
    }, t !== e.map_expanded && (this._mapExpanded = !!e.map_expanded), this._selectedRooms = [], this._ticker.sync(this._config.secondary_info), this._syncMapRefreshTimer();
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
        Z("Telemetry & Map", "mdi:map-outline", [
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
        Z("Modes, Dock & Shortcuts", "mdi:tune-variant", [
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
        Z("Buttons & Appearance", "mdi:palette-outline", [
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
                  options: Ze,
                  mode: "dropdown"
                }
              }
            },
            {
              name: "secondary_info",
              selector: {
                select: {
                  options: Xe,
                  mode: "dropdown"
                }
              }
            }
          )
        ]),
        De()
      ],
      computeLabel: Ee({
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
      computeHelper: Me({
        map_refresh_seconds: "Set to 0 to disable live auto-refresh while cleaning.",
        dock_actions: "Buttons or scripts like Empty Bin, Wash Mop, or Dry Mop.",
        clean_rooms_service: "Optional service called when cleaning YAML-configured rooms.",
        compact_when_docked: "Tucks extra pills behind an Options toggle while docked."
      })
    };
  }
  _callVacuum(e, t = {}, i = "light") {
    L(this, i), this._feedback.run(
      () => this.hass.callService("vacuum", e, {
        entity_id: this._config.entity,
        ...t
      })
    );
  }
  _triggerShortcut(e) {
    L(this, "light");
    const t = e.split(".")[0];
    t === "script" ? this._feedback.run(
      () => this.hass.callService("script", "turn_on", { entity_id: e })
    ) : t === "button" || t === "input_button" ? this._feedback.run(
      () => this.hass.callService(t, "press", { entity_id: e })
    ) : t === "scene" ? this._feedback.run(
      () => this.hass.callService("scene", "turn_on", { entity_id: e })
    ) : t === "switch" || t === "input_boolean" ? this._feedback.run(
      () => this.hass.callService(t, "toggle", { entity_id: e })
    ) : Ue(this, e);
  }
  _toggleRoomSelection(e) {
    L(this, "selection"), this._selectedRooms.includes(e) ? this._selectedRooms = this._selectedRooms.filter((t) => t !== e) : this._selectedRooms = [...this._selectedRooms, e];
  }
  _cleanSelectedRooms() {
    if (this._selectedRooms.length === 0) return;
    const e = [...this._selectedRooms], t = (this._config.clean_rooms_service || "vacuum.send_command").trim(), [i, n] = t.includes(".") ? t.split(".", 2) : ["vacuum", "send_command"];
    L(this, "medium"), this._selectedRooms = [];
    let a;
    try {
      i === "vacuum" && n === "send_command" ? a = this.hass.callService("vacuum", "send_command", {
        entity_id: this._config.entity,
        command: this._config.clean_rooms_command || "app_segment_clean",
        params: e
      }) : i === "script" && n !== "turn_on" ? a = this.hass.callService("script", n, {
        segments: e,
        rooms: e
      }) : a = this.hass.callService(i, n, {
        entity_id: this._config.entity,
        segments: e
      });
    } catch {
      this._selectedRooms = e, this._feedback.triggerError();
      return;
    }
    a && typeof a.catch == "function" && a.catch(() => {
      this._selectedRooms.length === 0 && (this._selectedRooms = e);
    }), this._feedback.track(a);
  }
  _activePillStyle(e, t) {
    return `background:${p(e, 0.18)};border-color:${p(e, 0.45)};color:color-mix(in srgb, ${t} 85%, var(--mm-text));box-shadow:0 0 12px ${p(e, 0.25)};`;
  }
  render() {
    var Se, ie, ve, V;
    if (!this.hass || !this._config) return d``;
    const e = this.hass.states[this._config.entity];
    if (!e) return Ve(this._config.entity);
    const t = (e.state || "unknown").toLowerCase(), i = t === "cleaning", n = t === "returning", a = t === "paused", o = t === "error", c = t === "docked", s = t === "unavailable" || t === "unknown", l = this._config.accent || "cyan", h = la[l] ?? la.cyan, m = ((Se = $[l]) == null ? void 0 : Se.hex) ?? X(h), g = X(Ot), u = X(ri);
    let _ = "", v = "";
    i ? (_ = `background:${p(h, 0.18)};color:${B(m)};box-shadow:0 0 16px ${p(h, 0.4)};--pulse-low:${p(h, 0.28)};--pulse-high:${p(h, 0.65)};`, v = `color:${B(m)};`) : n || a ? (_ = `background:${p(Ot, 0.18)};color:${B(g)};box-shadow:0 0 14px ${p(Ot, 0.35)};`, v = `color:${B(g)};`) : o && (_ = `background:${p(ri, 0.18)};color:${B(u)};box-shadow:0 0 14px ${p(ri, 0.4)};`, v = `color:${B(u)};`);
    const y = this._config.name || e.attributes.friendly_name || this._config.entity, S = zt(t), x = typeof e.attributes.status == "string" ? e.attributes.status.trim() : "", A = x.length > 0 && x.toLowerCase() !== t && x.toLowerCase() !== S.toLowerCase() ? `${S} · ${x}` : S, P = qe(
      e,
      this._config.secondary_info,
      A
    );
    let F = null;
    const U = this._config.battery_entity ? this.hass.states[this._config.battery_entity] : void 0;
    U && U.state !== "unavailable" && U.state !== "unknown" && !Number.isNaN(Number(U.state)) ? F = Number(U.state) : e.attributes.battery_level !== null && e.attributes.battery_level !== void 0 && e.attributes.battery_level !== "" && !Number.isNaN(Number(e.attributes.battery_level)) && (F = Number(e.attributes.battery_level));
    const z = F !== null ? Ko(F, c) : null, q = [];
    for (const k of [
      { id: this._config.area_entity, fallbackIcon: "mdi:floor-plan" },
      { id: this._config.time_entity, fallbackIcon: "mdi:timer-outline" }
    ]) {
      if (!k.id) continue;
      const Q = this.hass.states[k.id];
      if (!Q || Q.state === "unavailable" || Q.state === "unknown") continue;
      const $e = Q.attributes.unit_of_measurement || "", Fe = $e ? `${Q.state} ${$e}` : Q.state;
      q.push({
        id: k.id,
        icon: Q.attributes.icon || k.fallbackIcon,
        text: Fe,
        title: Q.attributes.friendly_name || k.id
      });
    }
    const C = Number(e.attributes.supported_features ?? 0), R = (k) => C > 0 ? (C & k) !== 0 : !0, I = C === 0 || (C & (et.START | et.TURN_ON)) !== 0, Y = R(et.PAUSE), E = R(et.STOP), O = R(et.RETURN_HOME), G = R(et.CLEAN_SPOT), ne = R(et.LOCATE), ae = i ? Y : I, W = this._config.show_stop !== !1 && (i || a || n) && E, j = O, le = this._config.show_spot !== !1 && G, pe = this._config.show_locate !== !1 && ne, de = !!this._config.map_entity, he = this._config.map_entity ? this.hass.states[this._config.map_entity] : void 0, N = (ie = he == null ? void 0 : he.attributes) == null ? void 0 : ie.entity_picture, K = N && this._mapRefreshTick > 0 && !N.startsWith("data:") ? `${N}${N.includes("?") ? "&" : "?"}_mm=${this._mapRefreshTick}` : N, oe = () => {
      i ? this._callVacuum("pause") : C > 0 && !(C & et.START) && (C & et.TURN_ON) !== 0 ? this._callVacuum("turn_on") : this._callVacuum("start");
    }, se = this._config.fan_speed_entity ? this.hass.states[this._config.fan_speed_entity] : void 0, ge = !!se && Array.isArray((ve = se == null ? void 0 : se.attributes) == null ? void 0 : ve.options) && se.attributes.options.length > 0, _e = ge ? se.attributes.options : Array.isArray(e.attributes.fan_speed_list) && R(et.FAN_SPEED) ? e.attributes.fan_speed_list : [], Je = ge ? se.state : e.attributes.fan_speed, be = this._config.mop_entity ? this.hass.states[this._config.mop_entity] : void 0, xe = be && Array.isArray((V = be.attributes) == null ? void 0 : V.options) ? be.attributes.options : [], Re = be == null ? void 0 : be.state, ze = Array.isArray(this._config.rooms) ? this._config.rooms.filter(
      (k) => !!(k && typeof k.name == "string" && k.id !== void 0 && k.id !== null)
    ) : [], Le = (this._config.dock_actions ?? []).map((k) => this.hass.states[k]).filter((k) => !!k), we = (this._config.shortcuts ?? []).map((k) => this.hass.states[k]).filter((k) => !!k), Oe = _e.length > 0 || xe.length > 0 || ze.length > 0 || Le.length > 0 || we.length > 0, J = !!this._config.compact_when_docked && c, Ne = Oe && (!J || this._dockedExpanded), He = b(this._config.tap_action) || b(this._config.hold_action) || b(this._config.double_tap_action) || s;
    return d`
      <div class="card ${s ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${He ? "interactive" : ""}"
          role=${He ? "button" : f}
          tabindex=${He ? "0" : f}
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
            style=${_}
          >
            <ha-icon
              .icon=${this._config.icon || "mdi:robot-vacuum"}
            ></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${y}</div>
            ${P ? d`<div class="subtitle" style=${v}>
                  ${P}
                </div>` : ""}
          </div>
          ${z ? d`
                <div
                  class="battery-badge tabular ${this._config.battery_entity ? "interactive" : ""}"
                  role=${this._config.battery_entity ? "button" : f}
                  tabindex=${this._config.battery_entity ? "0" : f}
                  aria-label=${`Battery: ${Math.round(F)}%${c ? " (Charging)" : ""}`}
                  title=${`Battery: ${Math.round(F)}%${c ? " (Charging)" : ""}`}
                  style="background:${p(z.rgb, 0.14)};border-color:${p(z.rgb, 0.35)};color:color-mix(in srgb, ${z.hex} 88%, var(--mm-text));"
                  @pointerdown=${(k) => {
      this._config.battery_entity && k.stopPropagation();
    }}
                  @contextmenu=${(k) => {
      this._config.battery_entity && k.stopPropagation();
    }}
                  @keydown=${(k) => {
      this._config.battery_entity && (k.key === "Enter" || k.key === " ") && (k.preventDefault(), k.stopPropagation(), Ue(this, this._config.battery_entity));
    }}
                  @click=${(k) => {
      this._config.battery_entity && (k.stopPropagation(), Ue(this, this._config.battery_entity));
    }}
                >
                  <ha-icon .icon=${z.icon}></ha-icon>
                  <span>${Math.round(F)}%</span>
                </div>
              ` : ""}
        </div>

        ${q.length > 0 ? d`
              <div class="telemetry-row">
                ${q.map(
      (k) => d`
                    <button
                      type="button"
                      class="telemetry-pill"
                      title=${k.title}
                      @click=${() => Ue(this, k.id)}
                    >
                      <ha-icon .icon=${k.icon}></ha-icon>
                      <span class="telemetry-val">${k.text}</span>
                    </button>
                  `
    )}
              </div>
            ` : ""}

        <div class="actions" role="group" aria-label="Vacuum controls">
          ${ae ? d`
                <button
                  type="button"
                  class="action-btn"
                  ?disabled=${s}
                  style=${this._activePillStyle(h, m)}
                  @click=${oe}
                >
                  <ha-icon
                    .icon=${i ? "mdi:pause" : "mdi:play"}
                  ></ha-icon>
                  <span>${i ? "Pause" : a ? "Resume" : "Start"}</span>
                </button>
              ` : ""}
          ${W ? d`
                <button
                  type="button"
                  class="action-btn"
                  ?disabled=${s}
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
                  ?disabled=${s}
                  style=${n ? this._activePillStyle(Ot, g) : ""}
                  @click=${() => this._callVacuum("return_to_base")}
                >
                  <ha-icon icon="mdi:home"></ha-icon>
                  <span>Dock</span>
                </button>
              ` : ""}
          ${le ? d`
                <button
                  type="button"
                  class="action-btn"
                  ?disabled=${s}
                  @click=${() => this._callVacuum("clean_spot")}
                >
                  <ha-icon icon="mdi:target"></ha-icon>
                  <span>Spot</span>
                </button>
              ` : ""}
          ${pe ? d`
                <button
                  type="button"
                  class="action-btn"
                  ?disabled=${s}
                  @click=${() => this._callVacuum("locate")}
                >
                  <ha-icon icon="mdi:map-marker-radius"></ha-icon>
                  <span>Locate</span>
                </button>
              ` : ""}
          ${de ? d`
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

        ${de ? d`
              <div
                class="map-collapse ${this._mapExpanded ? "open" : ""}"
                aria-hidden=${this._mapExpanded ? f : "true"}
              >
                <div class="map-collapse-inner">
                  <div
                    class="map-box ${this._mapZoom > tt ? "zoomed" : ""} ${this._mapDragging ? "dragging" : ""}"
                    role="button"
                    tabindex=${this._mapExpanded ? "0" : "-1"}
                    aria-label=${`${y} map. Open details`}
                    @pointerdown=${this._onMapPointerDown}
                    @pointermove=${this._onMapPointerMove}
                    @pointerup=${this._onMapPointerUp}
                    @pointercancel=${this._onMapPointerUp}
                    @touchmove=${this._onMapTouchMove}
                    @wheel=${this._onMapWheel}
                    @keydown=${(k) => {
      (k.key === "Enter" || k.key === " ") && (k.preventDefault(), Ue(this, this._config.map_entity));
    }}
                    @click=${() => this._onMapClick()}
                  >
                    ${K ? d`
                          <img
                            class="map-img"
                            src=${K}
                            alt=${`${y} map`}
                            draggable="false"
                            style=${`transform:translate3d(${this._mapPanX.toFixed(1)}px, ${this._mapPanY.toFixed(1)}px, 0) scale(${this._mapZoom})`}
                          />
                          <div
                            class="map-zoom-controls"
                            @pointerdown=${(k) => k.stopPropagation()}
                            @touchstart=${(k) => k.stopPropagation()}
                            @click=${(k) => k.stopPropagation()}
                            @keydown=${(k) => k.stopPropagation()}
                          >
                            ${this._mapZoom > tt ? d`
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
                              ?disabled=${this._mapZoom <= tt}
                              @click=${(k) => this._zoomMapBy(-da, k)}
                            >
                              <ha-icon .icon=${"mdi:minus"}></ha-icon>
                            </button>
                            <button
                              type="button"
                              class="map-zoom-btn"
                              aria-label="Zoom in map"
                              ?disabled=${this._mapZoom >= Gi}
                              @click=${(k) => this._zoomMapBy(da, k)}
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

        ${J && Oe ? d`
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

        ${Ne && ze.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Clean rooms">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:floor-plan"></ha-icon>
                  <span>Rooms</span>
                </span>
                <div class="pills mm-pill-list">
                  ${ze.map((k) => {
      const Q = this._selectedRooms.includes(k.id);
      return d`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${s}
                        aria-pressed=${Q ? "true" : "false"}
                        style=${Q ? this._activePillStyle(h, m) : ""}
                        @click=${() => this._toggleRoomSelection(k.id)}
                      >
                        ${k.icon ? d`<ha-icon .icon=${k.icon}></ha-icon>` : f}
                        <span>${k.name}</span>
                      </button>
                    `;
    })}
                  ${this._selectedRooms.length > 0 ? d`
                        <button
                          type="button"
                          class="pill"
                          ?disabled=${s}
                          style=${this._activePillStyle(un, X(un))}
                          @click=${() => this._cleanSelectedRooms()}
                        >
                          <ha-icon icon="mdi:play"></ha-icon>
                          <span>Clean (${this._selectedRooms.length})</span>
                        </button>
                      ` : f}
                </div>
              </div>
            ` : ""}

        ${Ne && Le.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Dock actions">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:home-cog-outline"></ha-icon>
                  <span>Dock</span>
                </span>
                <div class="pills mm-pill-list">
                  ${Le.map((k) => {
      const Q = k.state === "on", $e = s || k.state === "unavailable", Fe = k.attributes.friendly_name || zt(k.entity_id.split(".")[1] || k.entity_id), Ye = jo(k.entity_id, Fe, k.attributes.icon);
      return d`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${$e}
                        style=${Q ? this._activePillStyle(h, m) : ""}
                        @click=${() => this._triggerShortcut(k.entity_id)}
                      >
                        <ha-icon .icon=${Ye}></ha-icon>
                        <span>${Fe}</span>
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${Ne && _e.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Suction speed">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:fan"></ha-icon>
                  <span>Suction</span>
                </span>
                <div class="pills mm-pill-list">
                  ${_e.map((k) => {
      const Q = Je === k;
      return d`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${s}
                        aria-pressed=${Q ? "true" : "false"}
                        style=${Q ? this._activePillStyle(h, m) : ""}
                        @click=${() => {
        ge ? (L(this, "selection"), this._feedback.run(
          () => this.hass.callService("select", "select_option", {
            entity_id: this._config.fan_speed_entity,
            option: k
          })
        )) : this._callVacuum(
          "set_fan_speed",
          { fan_speed: k },
          "selection"
        );
      }}
                      >
                        ${zt(k)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${Ne && xe.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Mop intensity">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:water-outline"></ha-icon>
                  <span>Mop</span>
                </span>
                <div class="pills mm-pill-list">
                  ${xe.map((k) => {
      const Q = Re === k;
      return d`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${s}
                        aria-pressed=${Q ? "true" : "false"}
                        style=${Q ? this._activePillStyle(h, m) : ""}
                        @click=${() => {
        L(this, "selection"), this._feedback.run(
          () => this.hass.callService("select", "select_option", {
            entity_id: this._config.mop_entity,
            option: k
          })
        );
      }}
                      >
                        ${zt(k)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${Ne && we.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Shortcuts">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:lightning-bolt-outline"></ha-icon>
                  <span>Shortcuts</span>
                </span>
                <div class="pills mm-pill-list">
                  ${we.map((k) => {
      const Q = k.state === "on", $e = s || k.state === "unavailable", Fe = k.attributes.friendly_name || zt(k.entity_id.split(".")[1] || k.entity_id);
      return d`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${$e}
                        style=${Q ? this._activePillStyle(h, m) : ""}
                        @click=${() => this._triggerShortcut(k.entity_id)}
                      >
                        ${k.attributes.icon ? d`<ha-icon .icon=${k.attributes.icon}></ha-icon>` : ""}
                        <span>${Fe}</span>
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
ki.properties = {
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
}, ki.styles = [
  Ae,
  $t,
  ce`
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
let pn = ki;
ye("matte-vacuum-card", pn);
const qo = [96, 165, 250], ni = [248, 113, 113], Vo = 1, Go = 4, Xo = 8, Yo = 16, Wo = 32, Zo = 2048, Jo = 16384, Qo = 32768, es = 65536, ts = 262144;
function Xi(r) {
  return r ? r.replace(/_/g, " ").replace(/\b\w/g, (e) => e.toUpperCase()) : "";
}
const Si = class Si extends ue {
  constructor() {
    super(), this._isDragging = !1, this._lastEntityRef = null, this._clearDraftTimer = null, this._ticker = new Ge(this), this._feedback = new Pe(this), this._schedule = new St(this), this._optimistic = new wt(this), this._gestures = new Ce({
      onTap: () => {
        !this.hass || !this._config || (b(this._config.tap_action) ? M(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isEntityUnavailable() && M(this, this.hass, { action: "more-info" }, this._config.entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || M(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || M(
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
        return b((e = this._config) == null ? void 0 : e.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    }), this._draftVolume = null, this._brokenImgSrc = null;
  }
  _isEntityUnavailable() {
    var e, t, i;
    return at((i = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : i[((t = this._config) == null ? void 0 : t.entity) ?? ""]);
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
      const a = (i = this.hass) == null ? void 0 : i.states[this._config.entity];
      this._optimistic.reconcile(a), !this._isDragging && this._draftVolume !== null && a !== this._lastEntityRef && (this._draftVolume = null), this._brokenImgSrc !== null && ((n = a == null ? void 0 : a.attributes) == null ? void 0 : n.entity_picture) !== this._brokenImgSrc && (this._brokenImgSrc = null);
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
    this._schedule.syncSelects(this.shadowRoot);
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
        Z("Controls", "mdi:tune-variant", [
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
          )
        ]),
        Z("Appearance", "mdi:palette-outline", [
          D(
            {
              name: "accent",
              selector: {
                select: {
                  options: Ze,
                  mode: "dropdown"
                }
              }
            },
            {
              name: "secondary_info",
              selector: {
                select: {
                  options: Xe,
                  mode: "dropdown"
                }
              }
            }
          )
        ]),
        De()
      ],
      computeLabel: Ee({
        entity: "Media Player Entity",
        show_artwork: "Show Artwork",
        show_volume: "Show Volume Slider",
        show_sources: "Show Source Selector",
        show_sound_modes: "Show Sound Mode Selector",
        show_shuffle_repeat: "Show Shuffle & Repeat",
        show_schedule: "Show Schedule Button"
      }),
      computeHelper: Me({
        show_artwork: "Displays entity_picture thumbnail while active."
      })
    };
  }
  _handlePowerToggle(e) {
    var a;
    e.stopPropagation();
    const t = (a = this.hass) == null ? void 0 : a.states[this._config.entity], i = !t || t.state === "off" || t.state === "standby", n = this._optimistic.value ?? !i;
    this._optimistic.callService(
      !n,
      t,
      this._feedback,
      this.hass,
      "media_player",
      "toggle",
      { entity_id: this._config.entity },
      "light"
    );
  }
  _handlePowerKeydown(e) {
    (e.key === "Enter" || e.key === " ") && e.stopPropagation();
  }
  _callMediaService(e, t, i = "light") {
    L(this, i);
    const n = this.hass.callService("media_player", e, {
      entity_id: this._config.entity,
      ...t
    });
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
      return Xi(e);
    const a = typeof t.media_title == "string" ? t.media_title.trim() : "", o = typeof t.media_artist == "string" ? t.media_artist.trim() : "", c = typeof t.app_name == "string" ? t.app_name.trim() : "";
    return a && o ? `${a} · ${o}` : a && c ? `${a} · ${c}` : a || (o && c ? `${o} · ${c}` : o || (c ? `${Xi(e)} · ${c}` : Xi(e)));
  }
  _volumeIcon(e, t, i) {
    return e ? "mdi:volume-off" : !i || t >= 66 ? "mdi:volume-high" : t >= 33 ? "mdi:volume-medium" : "mdi:volume-low";
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const e = this.hass.states[this._config.entity];
    if (!e) return Ve(this._config.entity);
    const t = e.state, i = e.attributes, n = t === "unavailable" || t === "unknown", a = t === "off" || t === "standby", o = n ? !1 : this._optimistic.value ?? !a, c = !o, s = o && (t === "playing" || t === "buffering"), l = this._config.show_artwork !== !1, h = this._config.show_volume !== !1, m = this._config.show_sources !== !1, g = this._config.show_sound_modes !== !1, u = this._config.show_shuffle_repeat !== !1, _ = $[this._config.accent || "blue"] || $.blue, v = re(_.hex, qo), y = X(v), S = i.supported_features, x = typeof S == "number" && !Number.isNaN(S) && S > 0, w = x ? S : 0, A = x ? (w & Yo) !== 0 : !0, P = x ? (w & (Jo | Vo)) !== 0 : !0, F = x ? (w & Wo) !== 0 : !0, U = x ? (w & Go) !== 0 : !0, z = x ? (w & Xo) !== 0 : !0, q = x ? (w & Zo) !== 0 : !0, C = x ? (w & Qo) !== 0 : i.shuffle !== void 0, R = x ? (w & ts) !== 0 : i.repeat !== void 0, I = x ? (w & es) !== 0 : !0, Y = u && C && i.shuffle !== void 0, E = u && R && i.repeat !== void 0, O = !!i.shuffle, G = typeof i.repeat == "string" ? i.repeat.toLowerCase() : "off", ne = G === "off" ? "all" : G === "all" ? "one" : "off", ae = [
      ...Y ? ["0.78fr"] : [],
      "1fr",
      "1.35fr",
      "1fr",
      ...E ? ["0.78fr"] : []
    ].join(" "), W = this._config.name || i.friendly_name || this._config.entity, j = this._config.icon || i.icon || "mdi:cast", le = this._buildSubtitle(
      t,
      i,
      n,
      c
    ), pe = qe(
      e,
      this._config.secondary_info,
      le
    ), de = typeof i.entity_picture == "string" && i.entity_picture.trim() ? i.entity_picture.trim() : "", he = l && !!de && o && this._brokenImgSrc !== de, N = s ? `background:${_.bg};color:${y};box-shadow:0 0 14px ${p(v, 0.36)};` : o ? `background:${_.bg};color:${y};` : "", K = s ? `border-color:${_.border};box-shadow:0 0 14px ${p(v, 0.36)};` : o ? `border-color:${p(v, 0.35)};` : "", oe = o ? `background:${_.bg};border-color:${_.border};color:${y};box-shadow:0 0 12px ${p(v, 0.25)};` : "", se = s ? `background:${_.bg};border-color:${_.border};color:${B(y)};box-shadow:0 0 16px ${p(v, 0.35)};` : "", ge = i.volume_level, _e = ge != null && ge !== "" && !Number.isNaN(Number(ge)), Je = _e ? Math.min(100, Math.max(0, Math.round(Number(ge) * 100))) : 0, be = Math.min(100, Math.max(0, this._draftVolume ?? Je)), xe = !!i.is_volume_muted, Re = o && (_e || this._draftVolume !== null), ze = Re ? `width:${We(be)};opacity:${xe ? 0.45 : 1};background:linear-gradient(to right, ${p(v, 0.65)} 0%, ${y} 100%);box-shadow:0 0 12px ${p(v, xe ? 0.25 : 0.55)}, 0 0 24px ${p(v, xe ? 0.12 : 0.28)};` : "width:0%;opacity:0;box-shadow:none;", Le = o && xe ? `background:${p(ni, 0.18)};border-color:${p(ni, 0.45)};color:${X(ni)};box-shadow:0 0 12px ${p(ni, 0.25)};` : "", we = Array.isArray(i.source_list) ? i.source_list.filter((ie) => typeof ie == "string" && ie.length > 0) : [], Oe = typeof i.source == "string" ? i.source : "", J = Array.isArray(i.sound_mode_list) ? i.sound_mode_list.filter((ie) => typeof ie == "string" && ie.length > 0) : [], Ne = typeof i.sound_mode == "string" ? i.sound_mode : "", He = `background:${_.bg};border-color:${_.border};color:${B(y)};box-shadow:0 0 10px ${p(v, 0.25)};`, Se = b(this._config.tap_action) || b(this._config.hold_action) || b(this._config.double_tap_action) || n;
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
          ${he ? d`
                <img
                  class="artwork"
                  src=${de}
                  alt=${W}
                  style=${K}
                  @error=${() => {
      this._brokenImgSrc = de;
    }}
                />
              ` : d`
                <div class="icon-circle" style=${N}>
                  <ha-icon .icon=${j}></ha-icon>
                </div>
              `}
          <div class="title-wrap">
            <div class="title">${W}</div>
            ${pe ? d`<div class="sub" style=${s ? `color:${B(y)};` : ""}>
                  ${pe}
                </div>` : ""}
          </div>
          <button
            type="button"
            class="power-btn"
            style=${oe}
            ?disabled=${n}
            title=${o ? "Turn off" : "Turn on"}
            aria-label=${o ? "Turn off" : "Turn on"}
            @pointerdown=${(ie) => ie.stopPropagation()}
            @contextmenu=${(ie) => ie.stopPropagation()}
            @click=${this._handlePowerToggle}
            @keydown=${this._handlePowerKeydown}
          >
            <ha-icon icon="mdi:power"></ha-icon>
          </button>
          ${this._config.show_schedule ? this._schedule.renderButton({
      disabled: n,
      title: "Sleep timer / schedule",
      onOpen: () => this._schedule.openDialog({
        minutes: 30,
        action: s ? "media_pause" : o ? "turn_off" : "turn_on"
      })
    }) : f}
        </div>

        <div class="controls-row" style="grid-template-columns:${ae};">
          ${Y ? d`
                <button
                  type="button"
                  class="ctrl-btn secondary"
                  style=${o && O ? He : ""}
                  ?disabled=${!o}
                  aria-pressed=${O ? "true" : "false"}
                  title=${O ? "Disable shuffle" : "Enable shuffle"}
                  aria-label=${O ? "Disable shuffle" : "Enable shuffle"}
                  @click=${() => this._callMediaService(
      "shuffle_set",
      { shuffle: !O },
      "selection"
    )}
                >
                  <ha-icon .icon=${"mdi:shuffle"}></ha-icon>
                </button>
              ` : f}
          <button
            type="button"
            class="ctrl-btn"
            ?disabled=${!o || !A}
            title="Previous track"
            aria-label="Previous track"
            @click=${() => this._callMediaService("media_previous_track")}
          >
            <ha-icon icon="mdi:skip-previous"></ha-icon>
          </button>
          <button
            type="button"
            class="ctrl-btn primary"
            style=${se}
            ?disabled=${!o || !P}
            title=${s ? "Pause" : "Play"}
            aria-label=${s ? "Pause" : "Play"}
            @click=${() => this._callMediaService("media_play_pause")}
          >
            <ha-icon icon=${s ? "mdi:pause" : "mdi:play"}></ha-icon>
          </button>
          <button
            type="button"
            class="ctrl-btn"
            ?disabled=${!o || !F}
            title="Next track"
            aria-label="Next track"
            @click=${() => this._callMediaService("media_next_track")}
          >
            <ha-icon icon="mdi:skip-next"></ha-icon>
          </button>
          ${E ? d`
                <button
                  type="button"
                  class="ctrl-btn secondary"
                  style=${o && G !== "off" ? He : ""}
                  ?disabled=${!o}
                  aria-label=${`Repeat: ${G}`}
                  title=${`Repeat: ${G}`}
                  @click=${() => this._callMediaService(
      "repeat_set",
      { repeat: ne },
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
                  style=${Le}
                  ?disabled=${!o || !z}
                  title=${xe ? "Unmute" : "Mute"}
                  aria-label=${xe ? "Unmute" : "Mute"}
                  @click=${() => this._callMediaService("volume_mute", {
      is_volume_muted: !xe
    })}
                >
                  <ha-icon
                    icon=${this._volumeIcon(xe, be, Re)}
                  ></ha-icon>
                </button>
                <div class="slider-wrap ${this._isDragging ? "dragging" : ""}">
                  <div
                    class="mm-drag-bubble ${this._isDragging && Re ? "" : "hidden"}"
                    style="${jt(be)}color:${B(y)};--mm-bubble-border:${p(v, 0.48)};--mm-bubble-glow:0 0 12px ${p(v, 0.22)};"
                  >
                    ${this._isDragging && Re ? `${be}%` : ""}
                  </div>
                  <div class="slider-track-wrap">
                    <div class="slider-track">
                      <div class="slider-fill" style=${ze}></div>
                    </div>
                    <input
                      type="range"
                      class=${Re ? "" : "hidden-thumb"}
                      ?disabled=${!o || !_e || !U}
                      min="0"
                      max="100"
                      step="1"
                      .value=${String(be)}
                      aria-label="Volume"
                      aria-valuetext=${`${be}%`}
                      style="--thumb-color:${y};--thumb-glow:${p(v, 0.55)};"
                      @input=${this._onVolumeInput}
                      @change=${this._onVolumeChange}
                    />
                  </div>
                </div>
                ${Re ? d`<span class="vol-pct" style=${xe ? "" : `color:${B(y)};`}>${be}%</span>` : d`<span class="vol-pct">--</span>`}
              </div>
            ` : ""}
        ${m && o && q && we.length > 0 ? d`
              <div class="sources-row mm-pill-section">
                <span class="sources-label mm-pill-label">
                  <ha-icon icon="mdi:import"></ha-icon>
                  Source
                </span>
                <div class="source-pills mm-pill-list">
                  ${we.map((ie) => {
      const ve = ie === Oe, V = ve ? `background:${_.bg};border-color:${_.border};color:${B(y)};box-shadow:0 0 10px ${p(v, 0.25)};` : "";
      return d`
                      <button
                        type="button"
                        class="source-pill"
                        aria-pressed=${ve ? "true" : "false"}
                        style=${V}
                        @click=${() => this._callMediaService(
        "select_source",
        { source: ie },
        "selection"
      )}
                      >
                        ${ie}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}
        ${g && o && I && J.length > 0 ? d`
              <div class="sources-row mm-pill-section" role="group" aria-label="Sound mode">
                <span class="sources-label mm-pill-label">
                  <ha-icon .icon=${"mdi:equalizer"}></ha-icon>
                  Sound
                </span>
                <div class="source-pills mm-pill-list">
                  ${J.map((ie) => {
      const ve = ie === Ne;
      return d`
                      <button
                        type="button"
                        class="source-pill"
                        aria-pressed=${ve ? "true" : "false"}
                        style=${ve ? He : ""}
                        @click=${() => this._callMediaService(
        "select_sound_mode",
        { sound_mode: ie },
        "selection"
      )}
                      >
                        ${ie}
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
      title: `Schedule ${W}`,
      actions: [
        { value: "turn_off", label: "Turn Off" },
        { value: "media_pause", label: "Pause" },
        { value: "media_play", label: "Play" },
        { value: "turn_on", label: "Turn On" }
      ],
      onSubmit: ({ minutes: ie, action: ve }) => {
        const V = ve === "media_pause" ? "Pause" : ve === "media_play" ? "Play" : ve === "turn_on" ? "Turn on" : "Turn off";
        this._schedule.scheduleDelayed(
          ie,
          V,
          this._feedback,
          () => this.hass.callService("media_player", ve, {
            entity_id: this._config.entity
          })
        );
      }
    }) : f}
    `;
  }
};
Si.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftVolume: { state: !0 },
  _brokenImgSrc: { state: !0 }
}, Si.styles = [
  Ae,
  Xt,
  $t,
  kt,
  ce`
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
let gn = Si;
ye("matte-media-player-card", gn);
const is = 1, ns = 2, as = 4, os = 8, ss = 128, rs = [96, 165, 250], ha = {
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
function cs(r, e) {
  const t = r && ha[r] || ha.shutter;
  return e ? t.open : t.closed;
}
function ma(r) {
  if (r == null || r === "") return null;
  const e = Number(r);
  return Number.isNaN(e) ? null : Math.min(100, Math.max(0, Math.round(e)));
}
function ai(r) {
  return Math.min(100, Math.max(0, Math.round(r)));
}
const Ti = class Ti extends ue {
  constructor() {
    super(), this._isDraggingPos = !1, this._isDraggingTilt = !1, this._lastEntityRefPos = null, this._lastEntityRefTilt = null, this._clearPosTimer = null, this._clearTiltTimer = null, this._ticker = new Ge(this), this._feedback = new Pe(this), this._schedule = new St(this), this._gesture = new Ce({
      onTap: () => {
        !this.hass || !this._config || (b(this._config.tap_action) ? M(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isEntityUnavailable() && M(this, this.hass, { action: "more-info" }, this._config.entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || M(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || M(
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
        return b((e = this._config) == null ? void 0 : e.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    }), this._draftPos = null, this._draftTilt = null;
  }
  _isEntityUnavailable() {
    var t, i, n, a;
    const e = (a = (n = (t = this.hass) == null ? void 0 : t.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : a.state;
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
      !this._isDraggingPos && this._draftPos !== null && n !== this._lastEntityRefPos && (this._draftPos = null), !this._isDraggingTilt && this._draftTilt !== null && n !== this._lastEntityRefTilt && (this._draftTilt = null);
    }
  }
  setConfig(e) {
    if (!e.entity) throw new Error("Cover entity is required");
    this._config = {
      ...e,
      accent: e.accent || "blue",
      show_position: e.show_position ?? !0,
      show_tilt: e.show_tilt ?? !1
    }, this._ticker.sync(this._config.secondary_info);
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
    this._schedule.syncSelects(this.shadowRoot);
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
        Z("Controls", "mdi:tune-variant", [
          D(
            { name: "show_position", selector: { boolean: {} } },
            { name: "show_tilt", selector: { boolean: {} } }
          ),
          { name: "show_schedule", selector: { boolean: {} } }
        ]),
        Z("Appearance", "mdi:palette-outline", [
          D(
            {
              name: "accent",
              selector: {
                select: {
                  options: Ze,
                  mode: "dropdown"
                }
              }
            },
            {
              name: "secondary_info",
              selector: {
                select: {
                  options: Xe,
                  mode: "dropdown"
                }
              }
            }
          )
        ]),
        De()
      ],
      computeLabel: Ee({
        entity: "Cover Entity",
        show_position: "Show Position Slider",
        show_tilt: "Show Tilt Slider",
        show_schedule: "Show Schedule Button"
      }),
      computeHelper: Me({
        show_tilt: "Shown only when the cover reports a tilt position."
      })
    };
  }
  _callCoverAction(e) {
    this._feedback.callService(
      this.hass,
      "cover",
      e,
      { entity_id: this._config.entity },
      "light"
    );
  }
  _onPositionInput(e) {
    this._isDraggingPos = !0, this._draftPos = ai(Number(e.target.value));
  }
  _onPositionChange(e) {
    var n;
    const t = ai(Number(e.target.value));
    this._isDraggingPos = !1, this._draftPos = t, this._lastEntityRefPos = ((n = this.hass) == null ? void 0 : n.states[this._config.entity]) ?? null, this._clearPosTimer !== null && window.clearTimeout(this._clearPosTimer), this._clearPosTimer = window.setTimeout(() => {
      this._draftPos = null, this._clearPosTimer = null;
    }, 1500), L(this, "light");
    const i = this.hass.callService("cover", "set_cover_position", {
      entity_id: this._config.entity,
      position: t
    });
    i && typeof i.catch == "function" && i.catch(() => {
      this._draftPos = null;
    }), this._feedback.track(i);
  }
  _onTiltInput(e) {
    this._isDraggingTilt = !0, this._draftTilt = ai(Number(e.target.value));
  }
  _onTiltChange(e) {
    var n;
    const t = ai(Number(e.target.value));
    this._isDraggingTilt = !1, this._draftTilt = t, this._lastEntityRefTilt = ((n = this.hass) == null ? void 0 : n.states[this._config.entity]) ?? null, this._clearTiltTimer !== null && window.clearTimeout(this._clearTiltTimer), this._clearTiltTimer = window.setTimeout(() => {
      this._draftTilt = null, this._clearTiltTimer = null;
    }, 1500), L(this, "light");
    const i = this.hass.callService("cover", "set_cover_tilt_position", {
      entity_id: this._config.entity,
      tilt_position: t
    });
    i && typeof i.catch == "function" && i.catch(() => {
      this._draftTilt = null;
    }), this._feedback.track(i);
  }
  _renderSlider(e) {
    const {
      label: t,
      ariaLabel: i,
      pct: n,
      isDragging: a,
      available: o,
      interactive: c,
      accentRgb: s,
      accentHex: l,
      onInput: h,
      onChange: m
    } = e, g = o && (n > 0 || a), u = o && c, _ = g ? `width:${We(n)};opacity:1;background:linear-gradient(to right, ${p(s, 0.6)} 0%, ${l} 100%);box-shadow:0 0 12px ${p(s, 0.55)}, 0 0 24px ${p(s, 0.25)};` : "width:0%;opacity:0;box-shadow:none;";
    return d`
      <div class="slider-block">
        ${t ? d`<div class="slider-label">${t}</div>` : ""}
        <div class="slider-wrap ${a ? "dragging" : ""}">
          <div
            class="mm-drag-bubble ${a && o ? "" : "hidden"}"
            style="${jt(n)}color:${B(l)};--mm-bubble-border:${p(s, 0.48)};--mm-bubble-glow:0 0 12px ${p(s, 0.22)};"
          >
            ${a && o ? `${n}%` : ""}
          </div>
          <div class="slider-track-wrap">
            <div class="slider-track">
              <div class="slider-fill" style=${_}></div>
            </div>
            <input
              type="range"
              class=${u ? "" : "hidden-thumb"}
              ?disabled=${!o || !c}
              min="0"
              max="100"
              step="1"
              .value=${String(n)}
              aria-label=${i}
              aria-valuetext=${`${n}%`}
              style="--thumb-color:${l};--thumb-glow:${p(s, 0.55)};"
              @input=${h}
              @change=${m}
            />
          </div>
        </div>
      </div>
    `;
  }
  _formatStateLabel(e, t, i, n, a) {
    if (t)
      return e.charAt(0).toUpperCase() + e.slice(1);
    const o = i && n !== null ? ` · ${a}%` : "";
    switch (e) {
      case "open":
        return `Open${o}`;
      case "closed":
        return "Closed";
      case "opening":
        return i && n !== null && a > 0 && a < 100 ? `Opening · ${a}%` : "Opening";
      case "closing":
        return i && n !== null && a > 0 && a < 100 ? `Closing · ${a}%` : "Closing";
      default:
        return e ? e.charAt(0).toUpperCase() + e.slice(1) : "Unknown";
    }
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const e = this.hass.states[this._config.entity];
    if (!e) return Ve(this._config.entity);
    const t = e.state, i = t === "unavailable" || t === "unknown", n = t === "opening" || t === "closing", a = t === "open" || n, o = $[this._config.accent || "blue"] || $.blue, c = re(o.hex, rs), s = X(c), l = e.attributes.supported_features, h = typeof l == "number", m = !h || (l & is) !== 0, g = !h || (l & ns) !== 0, u = !h || (l & os) !== 0, _ = !h || (l & as) !== 0, v = !h || (l & ss) !== 0, y = ma(e.attributes.current_position), S = ma(e.attributes.current_tilt_position), x = this._config.show_position !== !1, A = x && (y !== null || h && _), P = !i && (y !== null || this._draftPos !== null), F = this._draftPos ?? y ?? (t === "open" ? 100 : 0), z = !!this._config.show_tilt && (S !== null || this._draftTilt !== null), q = !i && (S !== null || this._draftTilt !== null), C = this._draftTilt ?? S ?? 0, R = a ? `background:${p(c, 0.18)};color:${s};box-shadow:0 0 14px ${p(c, 0.34)};` : "", I = this._config.name || e.attributes.friendly_name || this._config.entity, Y = e.attributes.device_class, E = this._config.icon || e.attributes.icon || cs(Y, a), O = this._formatStateLabel(
      t,
      i,
      x,
      y,
      F
    ), G = `background:${p(c, 0.16)};border-color:${p(c, 0.48)};color:${B(s)};box-shadow:0 0 12px ${p(c, 0.24)};`, ne = `background:${p(c, 0.22)};border-color:${p(c, 0.6)};color:${B(s)};box-shadow:0 0 16px ${p(c, 0.36)};`, ae = "background:color-mix(in srgb, var(--mm-text) 8%, var(--mm-bg-inner));border-color:color-mix(in srgb, var(--mm-text) 22%, transparent);color:var(--mm-text);", W = "border-color:color-mix(in srgb, var(--mm-text) 22%, transparent);color:var(--mm-text);", j = [];
    m && j.push({
      id: "open",
      label: "Open",
      icon: "mdi:arrow-up",
      service: "open_cover",
      style: t === "opening" ? ne : t === "open" ? G : "",
      moving: t === "opening"
    }), u && j.push({
      id: "stop",
      label: "Stop",
      icon: "mdi:stop",
      service: "stop_cover",
      style: n ? W : "",
      moving: !1
    }), g && j.push({
      id: "close",
      label: "Close",
      icon: "mdi:arrow-down",
      service: "close_cover",
      style: t === "closing" ? ne : t === "closed" ? ae : "",
      moving: t === "closing"
    });
    const le = this._config.secondary_info, pe = qe(e, le, O), de = (le === "last-changed" || le === "last-updated") && pe !== O, he = b(this._config.tap_action) || b(this._config.hold_action) || b(this._config.double_tap_action) || i;
    return d`
      <div class="card ${i ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${he ? "interactive" : ""}"
          role=${he ? "button" : f}
          tabindex=${he ? "0" : f}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointercancel=${this._gesture.onPointerCancel}
          @pointerup=${this._gesture.onPointerUp}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div class="icon-circle ${n ? "moving" : ""}" style=${R}>
            <ha-icon .icon=${E}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${I}</div>
            ${pe ? d`<div
                  class="sub"
                  style=${!de && a ? `color:${B(s)};` : ""}
                >
                  ${pe}
                </div>` : ""}
          </div>
          ${A && P ? d`<div
                class="right-pct"
                style=${a ? `color:${B(s)};` : ""}
              >
                ${F}%
              </div>` : ""}
          ${this._config.show_schedule ? this._schedule.renderButton({
      disabled: i,
      onOpen: () => this._schedule.openDialog({
        minutes: 30,
        action: a ? "close" : "open",
        level: F
      })
    }) : f}
        </div>

        ${A ? this._renderSlider({
      label: z ? "Position" : void 0,
      ariaLabel: "Position",
      pct: F,
      isDragging: this._isDraggingPos,
      available: P,
      interactive: _,
      accentRgb: c,
      accentHex: s,
      onInput: this._onPositionInput,
      onChange: this._onPositionChange
    }) : ""}

        ${z ? this._renderSlider({
      label: "Tilt",
      ariaLabel: "Tilt position",
      pct: C,
      isDragging: this._isDraggingTilt,
      available: q,
      interactive: v,
      accentRgb: c,
      accentHex: s,
      onInput: this._onTiltInput,
      onChange: this._onTiltChange
    }) : ""}

        ${j.length > 0 ? d`
              <div
                class="actions"
                style="grid-template-columns:repeat(${j.length}, minmax(0, 1fr));"
              >
                ${j.map(
      (N) => d`
                    <button
                      type="button"
                      class="action-btn ${N.moving ? "moving" : ""}"
                      style=${i ? "" : N.style}
                      ?disabled=${i}
                      aria-label=${N.label}
                      @click=${() => this._callCoverAction(N.service)}
                    >
                      <ha-icon icon=${N.icon}></ha-icon>
                      <span>${N.label}</span>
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
      title: `Schedule ${I}`,
      actions: [
        { value: "close", label: "Close" },
        { value: "open", label: "Open" },
        { value: "stop", label: "Stop" },
        ..._ ? [{ value: "set_position", label: "Set Position" }] : []
      ],
      levelLabel: _ ? "Position (%)" : void 0,
      levelMin: 0,
      levelMax: 100,
      levelStep: 1,
      showLevelForActions: ["set_position"],
      onSubmit: ({ minutes: N, action: K, level: oe }) => {
        const se = K === "set_position" ? `Position ${Math.round(oe)}%` : K === "open" ? "Open" : K === "stop" ? "Stop" : "Close";
        this._schedule.scheduleDelayed(N, se, this._feedback, () => {
          if (K === "set_position")
            return this.hass.callService("cover", "set_cover_position", {
              entity_id: this._config.entity,
              position: Math.min(100, Math.max(0, Math.round(oe)))
            });
          const ge = K === "open" ? "open_cover" : K === "stop" ? "stop_cover" : "close_cover";
          return this.hass.callService("cover", ge, {
            entity_id: this._config.entity
          });
        });
      }
    }) : f}
    `;
  }
};
Ti.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftPos: { state: !0 },
  _draftTilt: { state: !0 }
}, Ti.styles = [
  Ae,
  kt,
  ce`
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
let fn = Ti;
ye("matte-cover-card", fn);
const ls = [56, 189, 248], oi = {
  SET_SPEED: 1,
  OSCILLATE: 2,
  DIRECTION: 4,
  PRESET_MODE: 8
}, Ci = class Ci extends ue {
  constructor() {
    super(), this._isDragging = !1, this._lastEntityRef = null, this._clearDraftTimer = null, this._ticker = new Ge(this), this._feedback = new Pe(this), this._schedule = new St(this), this._optimistic = new wt(this), this._gesture = new Ce({
      onTap: () => {
        const e = this._effectiveTapAction();
        !this.hass || !this._config || !b(e) || M(
          this,
          this.hass,
          e,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onHold: () => {
        !this.hass || !this._config || !b(this._config.hold_action) || M(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || !b(this._config.double_tap_action) || M(
          this,
          this.hass,
          this._config.double_tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => b(this._effectiveTapAction()),
      hasHold: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    }), this._draftPct = null;
  }
  _isEntityUnavailable() {
    var e, t, i;
    return at((i = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : i[((t = this._config) == null ? void 0 : t.entity) ?? ""]);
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
    this._schedule.syncSelects(this.shadowRoot);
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
        Z("Controls", "mdi:tune-variant", [
          D(
            { name: "show_power", selector: { boolean: {} } },
            { name: "show_schedule", selector: { boolean: {} } }
          ),
          D(
            { name: "show_percentage", selector: { boolean: {} } },
            { name: "show_oscillate", selector: { boolean: {} } }
          ),
          { name: "show_direction", selector: { boolean: {} } }
        ]),
        Z("Appearance", "mdi:palette-outline", [
          D(
            {
              name: "accent",
              selector: {
                select: {
                  options: Ze,
                  mode: "dropdown"
                }
              }
            },
            {
              name: "secondary_info",
              selector: {
                select: {
                  options: Xe,
                  mode: "dropdown"
                }
              }
            }
          )
        ]),
        De()
      ],
      computeLabel: Ee({
        entity: "Fan Entity",
        show_power: "Show Header Power Toggle",
        show_schedule: "Show Schedule Button",
        show_percentage: "Show Speed Slider",
        show_oscillate: "Show Oscillate Toggle",
        show_direction: "Show Direction Toggle"
      }),
      computeHelper: Me({
        show_percentage: "Automatically hidden if the fan only supports on/off."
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
      { entity_id: this._config.entity },
      "light"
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
    const i = this.hass.callService("fan", "set_percentage", {
      entity_id: this._config.entity,
      percentage: t
    });
    i && typeof i.catch == "function" && i.catch(() => {
      this._draftPct = null;
    }), this._feedback.track(i);
  }
  _toggleOscillate(e) {
    this._feedback.callService(
      this.hass,
      "fan",
      "oscillate",
      { entity_id: this._config.entity, oscillating: !e },
      "selection"
    );
  }
  _toggleDirection(e) {
    const t = e === "reverse" ? "forward" : "reverse";
    this._feedback.callService(
      this.hass,
      "fan",
      "set_direction",
      { entity_id: this._config.entity, direction: t },
      "selection"
    );
  }
  _setPresetMode(e) {
    this._feedback.callService(
      this.hass,
      "fan",
      "set_preset_mode",
      { entity_id: this._config.entity, preset_mode: e },
      "selection"
    );
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const e = this.hass.states[this._config.entity];
    if (!e) return Ve(this._config.entity);
    const t = e.state === "on", i = e.state === "unavailable" || e.state === "unknown", n = i ? !1 : this._optimistic.value ?? t, a = this._config.show_power !== !1, o = e.attributes.supported_features, c = o != null && o !== "" && !Number.isNaN(Number(o)), s = c ? Number(o) : 0, l = (K) => c ? (s & K) !== 0 : !0, h = this._config.show_percentage !== !1 && l(oi.SET_SPEED), m = this._config.show_oscillate !== !1 && l(oi.OSCILLATE), g = this._config.show_direction !== !1 && l(oi.DIRECTION), u = l(oi.PRESET_MODE), _ = $[this._config.accent || "cyan"] || $.cyan, v = re(_.hex, ls), y = X(v), S = e.attributes.percentage, x = S != null && S !== "" && !Number.isNaN(Number(S)), w = x ? Math.min(100, Math.max(0, Math.round(Number(S)))) : n ? 100 : 0, A = Math.min(100, Math.max(0, this._draftPct ?? w)), P = !i && (n || this._draftPct !== null), F = n ? `background:${p(v, 0.18)};color:${y};box-shadow:0 0 14px ${p(v, 0.34)};` : "", U = P ? `width:${We(A)};opacity:1;background:linear-gradient(to right, ${p(v, 0.65)} 0%, ${y} 100%);box-shadow:0 0 12px ${p(v, 0.55)}, 0 0 24px ${p(v, 0.28)};` : "width:0%;opacity:0;box-shadow:none;", z = `background:${p(v, 0.16)};border-color:${p(v, 0.5)};color:${B(y)};box-shadow:0 0 12px ${p(v, 0.24)};`, q = this._config.name || e.attributes.friendly_name || this._config.entity, C = this._config.icon || e.attributes.icon || "mdi:fan", R = i ? e.state : n ? h && (x || this._draftPct !== null) ? `On · ${A}%` : e.attributes.preset_mode ? `On · ${e.attributes.preset_mode}` : "On" : "Off", I = e.attributes.oscillating, Y = n && m && I !== void 0 && I !== null, E = !!I, O = e.attributes.direction, G = n && g && O !== void 0 && O !== null && O !== "", ne = String(O || "forward").toLowerCase(), ae = n && u && Array.isArray(e.attributes.preset_modes) ? e.attributes.preset_modes : [], W = e.attributes.preset_mode, j = Y || G || ae.length > 0, le = !h && !j, pe = this._config.secondary_info, de = qe(e, pe, R), he = (pe === "last-changed" || pe === "last-updated") && de !== R, N = b(this._effectiveTapAction()) || b(this._config.hold_action) || b(this._config.double_tap_action);
    return d`
      <div
        class="card ${le ? "compact" : ""} ${i ? "unavailable" : ""} ${this._feedback.stateClass}"
      >
        ${this._feedback.renderConfirm()}
        <div
          class="header ${N ? "interactive" : ""}"
          role=${N ? "button" : f}
          tabindex=${N ? "0" : f}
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
            ${de ? d`<div
                  class="sub"
                  style=${he ? "text-transform:none;" : n ? `color:${B(y)};` : ""}
                >
                  ${de}
                </div>` : ""}
          </div>
          ${h && P && (x || this._draftPct !== null) || a || this._config.show_schedule ? d`
                <div class="header-right">
                  ${h && P && (x || this._draftPct !== null) ? d`<div class="right-pct" style="color:${B(y)};">
                        ${A}%
                      </div>` : f}
                  ${a ? d`
                        <button
                          type="button"
                          class="power-btn"
                          ?disabled=${i}
                          aria-label=${n ? "Turn off" : "Turn on"}
                          aria-pressed=${n ? "true" : "false"}
                          style=${n ? `background:${p(v, 0.18)};border-color:${p(v, 0.45)};color:${B(y)};box-shadow:0 0 10px ${p(v, 0.25)};` : ""}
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
                  class="mm-drag-bubble ${this._isDragging && P ? "" : "hidden"}"
                  style="${jt(A)}color:${B(y)};--mm-bubble-border:${p(v, 0.48)};--mm-bubble-glow:0 0 12px ${p(v, 0.22)};"
                >
                  ${this._isDragging && P ? `${A}%` : ""}
                </div>
                <div class="slider-track-wrap">
                  <div class="slider-track">
                    <div class="slider-fill" style=${U}></div>
                  </div>
                  <input
                    type="range"
                    class=${P ? "" : "hidden-thumb"}
                    ?disabled=${i}
                    min="0"
                    max="100"
                    step="1"
                    .value=${String(A)}
                    aria-label="Fan Speed"
                    aria-valuetext=${`${A}%`}
                    style="--thumb-color:${y};--thumb-glow:${p(v, 0.55)};"
                    @input=${this._onPercentageInput}
                    @change=${this._onPercentageChange}
                  />
                </div>
              </div>
            ` : ""}
        ${j ? d`
              <div class="pills-row mm-pill-list">
                ${Y ? d`
                      <button
                        type="button"
                        class="pill"
                        style=${E ? z : ""}
                        aria-pressed=${E ? "true" : "false"}
                        @click=${() => this._toggleOscillate(E)}
                      >
                        <ha-icon icon="mdi:oscillate"></ha-icon>
                        <span>Oscillate</span>
                      </button>
                    ` : ""}
                ${G ? d`
                      <button
                        type="button"
                        class="pill"
                        style=${ne === "reverse" ? z : ""}
                        aria-pressed=${ne === "reverse" ? "true" : "false"}
                        @click=${() => this._toggleDirection(ne)}
                      >
                        <ha-icon
                          .icon=${ne === "reverse" ? "mdi:rotate-left" : "mdi:rotate-right"}
                        ></ha-icon>
                        <span>${ne === "reverse" ? "Reverse" : "Forward"}</span>
                      </button>
                    ` : ""}
                ${ae.map((K) => {
      const oe = W === K;
      return d`
                    <button
                      type="button"
                      class="pill"
                      style=${oe ? z : ""}
                      aria-pressed=${oe ? "true" : "false"}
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
      onSubmit: ({ minutes: K, action: oe, level: se }) => {
        const ge = oe === "turn_on" ? h ? `On ${Math.round(se)}%` : "Turn on" : "Turn off";
        this._schedule.scheduleDelayed(K, ge, this._feedback, () => {
          if (oe === "turn_off")
            return this.hass.callService("fan", "turn_off", { entity_id: this._config.entity });
          const _e = { entity_id: this._config.entity };
          return h && se > 0 && (_e.percentage = Math.min(100, Math.max(1, Math.round(se)))), this.hass.callService("fan", "turn_on", _e);
        });
      }
    }) : f}
    `;
  }
};
Ci.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftPct: { state: !0 }
}, Ci.styles = [
  Ae,
  Xt,
  $t,
  kt,
  ce`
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
let _n = Ci;
ye("matte-fan-card", _n);
const ds = 1, hs = 2, ms = 4, us = {
  daily: "Daily",
  twice_daily: "Day/Night",
  hourly: "Hourly"
}, ua = 900 * 1e3, ps = 60 * 1e3, gs = {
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
function pa(r, e) {
  if (!r || r === "unavailable" || r === "unknown")
    return {
      icon: "mdi:cloud-off-outline",
      label: r === "unknown" ? "Unknown" : "Unavailable",
      rgb: e
    };
  const t = gs[r];
  return t || { icon: "mdi:weather-cloudy", label: r.replace(/[-_]/g, " ").replace(/\b\w/g, (n) => n.toUpperCase()), rgb: e };
}
function ga(r) {
  const e = Number(r);
  return r == null || Number.isNaN(e) ? "--" : Number.isInteger(e) ? `${e}` : e.toFixed(1);
}
function fs(r, e, t) {
  const i = new Date(r);
  if (Number.isNaN(i.getTime())) return "";
  if (e === "hourly")
    return i.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  const n = /* @__PURE__ */ new Date(), a = i.getFullYear() === n.getFullYear() && i.getMonth() === n.getMonth() && i.getDate() === n.getDate();
  if (e === "twice_daily") {
    const o = t === !1 || t === void 0 && (i.getHours() >= 18 || i.getHours() < 6);
    if (a) return o ? "Tonight" : "Today";
    const c = i.toLocaleDateString([], { weekday: "short" });
    return o ? `${c} Nt` : c;
  }
  return a ? "Today" : i.toLocaleDateString([], { weekday: "short" });
}
function _s(r, e, t) {
  const i = Number(r.precipitation_probability), n = r.precipitation_probability !== void 0 && r.precipitation_probability !== null && !Number.isNaN(i) && i > 0, a = Number(r.precipitation), o = r.precipitation !== void 0 && r.precipitation !== null && !Number.isNaN(a) && a > 0, c = n ? `${Math.round(i)}%` : "", s = o ? `${a < 10 && !Number.isInteger(a) ? a.toFixed(1) : Math.round(a)} ${t}`.trim() : "";
  return e === "amount" ? s || c : c || s;
}
const Ai = class Ai extends ue {
  constructor() {
    super(), this._lastFetch = 0, this._fetchedKey = "", this._fetching = !1, this._ticker = null, this._feedback = new Pe(this), this._gesture = new Ce({
      onTap: () => {
        !this.hass || !this._config || (b(this._config.tap_action) ? M(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isEntityUnavailable() && M(this, this.hass, { action: "more-info" }, this._config.entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || M(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || M(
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
        return b((e = this._config) == null ? void 0 : e.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    }), this._forecasts = [], this._activeForecastType = null, this._tick = 0, this._forecastError = !1;
  }
  _isEntityUnavailable() {
    var t, i, n, a;
    const e = (a = (n = (t = this.hass) == null ? void 0 : t.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : a.state;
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
    const t = e.forecast_type === "hourly" ? "hourly" : e.forecast_type === "twice_daily" ? "twice_daily" : "daily", i = Number(e.forecast_count ?? 5), n = Number.isNaN(i) ? 5 : Math.min(7, Math.max(3, Math.round(i))), a = this._config ? `${this._config.entity}:${this._config.forecast_type}` : "", o = `${e.entity}:${t}`;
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
    }, a !== o && (this._activeForecastType = null, this._lastFetch = 0, this._fetchedKey = "", this._forecasts = []), this._syncTicker();
  }
  _effectiveForecastType() {
    var e;
    return this._activeForecastType ?? ((e = this._config) == null ? void 0 : e.forecast_type) ?? "daily";
  }
  _selectForecastType(e) {
    e !== this._effectiveForecastType() && (L(this, "selection"), this._activeForecastType = e, this._lastFetch = 0, this._fetchedKey = "", this._forecasts = []);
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
        Z("Forecast & Details", "mdi:weather-partly-cloudy", [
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
        Z("Appearance", "mdi:palette-outline", [
          D(
            {
              name: "accent",
              selector: {
                select: {
                  options: Ze,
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
        De()
      ],
      computeLabel: Ee({
        entity: "Weather Entity",
        show_details: "Show Details Strip",
        show_forecast: "Show Forecast",
        forecast_type: "Forecast Type",
        forecast_count: "Forecast Count",
        show_forecast_toggle: "Show Forecast Type Switcher",
        show_precipitation: "Show Precipitation",
        precipitation_type: "Precipitation Display"
      }),
      computeHelper: Me({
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
    const i = this._effectiveForecastType(), n = `${this._config.entity}:${i}`, a = Date.now() - this._lastFetch > ua;
    !this._fetching && (this._fetchedKey !== n || a) && this._fetchForecasts(this._config.entity, i, n);
  }
  async _fetchForecasts(e, t, i) {
    var n, a, o;
    this._fetching = !0, this._forecastError = !1, this._lastFetch = Date.now();
    try {
      const c = await this.hass.callWS({
        type: "call_service",
        domain: "weather",
        service: "get_forecasts",
        service_data: { type: t },
        target: { entity_id: e },
        return_response: !0
      }), s = ((a = (n = c == null ? void 0 : c.response) == null ? void 0 : n[e]) == null ? void 0 : a.forecast) ?? ((o = c == null ? void 0 : c[e]) == null ? void 0 : o.forecast);
      if (!this.isConnected || this._config && `${this._config.entity}:${this._effectiveForecastType()}` !== i) return;
      this._fetchedKey = i, Array.isArray(s) && (this._forecasts = s);
    } catch {
      this._fetchedKey = i, this._forecastError = !0, this._lastFetch = Date.now() - (ua - ps);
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
      const i = Number(e.wind_speed), n = Number.isInteger(i) ? `${i}` : i.toFixed(1), a = e.wind_speed_unit || "";
      t.push({
        icon: "mdi:weather-windy",
        label: "Wind",
        value: a ? `${n} ${a}` : n
      });
    }
    if (e.pressure !== void 0 && e.pressure !== null && !Number.isNaN(Number(e.pressure))) {
      const i = Number(e.pressure), n = i < 100 ? i.toFixed(1) : `${Math.round(i)}`, a = e.pressure_unit || "hPa";
      t.push({
        icon: "mdi:gauge",
        label: "Pressure",
        value: `${n} ${a}`
      });
    } else if (e.apparent_temperature !== void 0 && e.apparent_temperature !== null && !Number.isNaN(Number(e.apparent_temperature))) {
      const i = e.temperature_unit || "°";
      t.push({
        icon: "mdi:thermometer",
        label: "Feels like",
        value: `${ga(e.apparent_temperature)}${i}`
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
  _renderForecastRow(e, t, i, n, a, o, c) {
    return e.length ? d`
      <div
        class="forecast-row"
        style="grid-template-columns: repeat(${e.length}, minmax(0, 1fr));"
      >
        ${e.map((s, l) => {
      const h = pa(s.condition, n), m = s.temperature !== void 0 && s.temperature !== null && !Number.isNaN(Number(s.temperature)), g = s.templow !== void 0 && s.templow !== null && !Number.isNaN(Number(s.templow)), u = fs(s.datetime, t, s.is_daytime), _ = a ? _s(s, o, c) : "";
      return d`
            <div
              class="forecast-col ${l === 0 ? "is-first" : ""}"
              style=${l === 0 ? `border-color: ${p(n, 0.3)};` : ""}
            >
              <div class="forecast-day" style=${l === 0 ? `color: ${B(i)};` : ""}>
                ${u}
              </div>
              <div
                class="forecast-icon"
                style="color: rgb(${h.rgb.join(",")});"
                title=${h.label}
              >
                <ha-icon .icon=${h.icon}></ha-icon>
              </div>
              <div class="forecast-temps">
                <span class="forecast-high">${m ? `${Math.round(Number(s.temperature))}°` : "--"}</span>
                ${g ? d`<span class="forecast-low">${Math.round(Number(s.templow))}°</span>` : ""}
              </div>
              ${_ ? d`
                    <div class="forecast-precip">
                      <ha-icon .icon=${"mdi:water"}></ha-icon>
                      <span>${_}</span>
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
    if (!e) return Ve(this._config.entity);
    const t = $[this._config.accent || "cyan"] || $.cyan, i = re(t.hex, [56, 189, 248]), n = e.state === "unavailable" || e.state === "unknown", a = (e == null ? void 0 : e.attributes) || {}, o = this._config.name || a.friendly_name || this._config.entity, c = pa(e == null ? void 0 : e.state, i);
    this._tick;
    const s = qe(e, this._config.secondary_info, c.label), l = n ? "--" : ga(a.temperature), h = !n && l !== "--" ? a.temperature_unit || "°" : "", m = n ? "" : `background: ${p(c.rgb, 0.16)}; color: rgb(${c.rgb.join(",")}); box-shadow: 0 0 16px ${p(c.rgb, 0.28)}, inset 0 0 8px ${p(c.rgb, 0.12)};`, g = this._effectiveForecastType(), u = Math.min(7, Math.max(3, Math.round(Number(this._config.forecast_count ?? 5)))), _ = Number(a.supported_features), v = Number.isFinite(_) && _ > 0, y = [];
    v ? ((_ & ds) !== 0 && y.push("daily"), (_ & ms) !== 0 && y.push("twice_daily"), (_ & hs) !== 0 && y.push("hourly"), y.includes(g) || y.push(g)) : (y.push("daily"), (this._config.forecast_type === "twice_daily" || g === "twice_daily") && y.push("twice_daily"), y.push("hourly"));
    const S = !!this._config.show_forecast_toggle && y.length > 1, x = this._config.show_precipitation !== !1, w = this._config.precipitation_type === "amount" ? "amount" : "probability", A = typeof a.precipitation_unit == "string" ? a.precipitation_unit : "mm", F = (this._forecasts.length ? this._forecasts : Array.isArray(a.forecast) ? a.forecast : []).slice(0, u), U = b(this._config.tap_action) || b(this._config.hold_action) || b(this._config.double_tap_action) || n;
    return d`
      <div class="card ${n ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${U ? "interactive" : ""}"
          role=${U ? "button" : f}
          tabindex=${U ? "0" : f}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointercancel=${this._gesture.onPointerCancel}
          @pointerup=${this._gesture.onPointerUp}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div class="icon-circle" style=${m}>
            <ha-icon .icon=${c.icon}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="name">${o}</div>
            ${s ? d`<div class="condition">${s}</div>` : ""}
          </div>
          <div class="temp-readout tabular">
            <span class="temp-val">${l}</span>
            ${h ? d`<span class="temp-unit" style="color:${B(t.hex)};">${h}</span>` : ""}
          </div>
        </div>

        ${this._config.show_details && !n ? this._renderDetailsStrip(a) : ""}

        ${this._config.show_forecast && !n ? d`
              ${S ? d`
                    <div class="forecast-toggle" role="tablist" aria-label="Forecast range">
                      ${y.map(
      (z) => d`
                          <button
                            type="button"
                            role="tab"
                            class="forecast-toggle-btn ${g === z ? "active" : ""}"
                            aria-selected=${g === z ? "true" : "false"}
                            @click=${() => this._selectForecastType(z)}
                          >
                            ${us[z]}
                          </button>
                        `
    )}
                    </div>
                  ` : f}
              ${this._renderForecastRow(
      F,
      g,
      t.hex,
      i,
      x,
      w,
      A
    )}
            ` : ""}
      </div>
    `;
  }
};
Ai.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _forecasts: { state: !0 },
  _activeForecastType: { state: !0 },
  _tick: { state: !0 },
  _forecastError: { state: !0 }
}, Ai.styles = [
  Ae,
  ce`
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
let bn = Ai;
ye("matte-weather-card", bn);
const bs = 1, vs = 2, ys = 4, xs = 16, ws = 32, Ht = [52, 211, 153], vn = [245, 158, 11], yn = [96, 165, 250], $s = [56, 189, 248], xn = [248, 113, 113], wn = [
  {
    state: "armed_home",
    featureBit: bs,
    label: "Home",
    statusLabel: "Armed Home",
    service: "alarm_arm_home",
    icon: "mdi:home",
    shieldIcon: "mdi:shield-home",
    rgb: yn
  },
  {
    state: "armed_away",
    featureBit: vs,
    label: "Away",
    statusLabel: "Armed Away",
    service: "alarm_arm_away",
    icon: "mdi:shield-lock",
    shieldIcon: "mdi:shield-lock",
    rgb: vn
  },
  {
    state: "armed_night",
    featureBit: ys,
    label: "Night",
    statusLabel: "Armed Night",
    service: "alarm_arm_night",
    icon: "mdi:weather-night",
    shieldIcon: "mdi:shield-moon",
    rgb: yn
  },
  {
    state: "armed_vacation",
    featureBit: ws,
    label: "Vacation",
    statusLabel: "Armed Vacation",
    service: "alarm_arm_vacation",
    icon: "mdi:airplane",
    shieldIcon: "mdi:shield-airplane",
    rgb: $s
  },
  {
    state: "armed_custom_bypass",
    featureBit: xs,
    label: "Custom",
    statusLabel: "Armed Custom",
    service: "alarm_arm_custom_bypass",
    icon: "mdi:tune-variant",
    shieldIcon: "mdi:shield-star",
    rgb: vn
  }
], Ba = new Map(wn.map((r) => [r.state, r])), ks = [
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
function $n(r) {
  return r.replace(/_/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function Ss(r) {
  if (r === "disarmed")
    return {
      rgb: Ht,
      icon: "mdi:shield-check",
      label: "Disarmed",
      pulse: null,
      isArmed: !1
    };
  if (r === "arming" || r === "pending")
    return {
      rgb: vn,
      icon: "mdi:shield-sync",
      label: r === "arming" ? "Arming" : "Pending",
      pulse: "amber",
      isArmed: !0
    };
  if (r === "triggered")
    return {
      rgb: xn,
      icon: "mdi:shield-alert",
      label: "Triggered",
      pulse: "red",
      isArmed: !0
    };
  const e = Ba.get(r);
  return e ? {
    rgb: e.rgb,
    icon: e.shieldIcon,
    label: e.statusLabel,
    pulse: null,
    isArmed: !0
  } : r === "unavailable" || r === "unknown" ? {
    rgb: null,
    icon: "mdi:shield-off-outline",
    label: $n(r),
    pulse: null,
    isArmed: !1
  } : {
    rgb: yn,
    icon: "mdi:shield",
    label: $n(r),
    pulse: null,
    isArmed: !1
  };
}
const Pi = class Pi extends ue {
  constructor() {
    super(), this._highlightTimer = null, this._pinErrorTimer = null, this._countdownTimer = null, this._countdownStateKey = "", this._countdownStartMs = 0, this._ticker = new Ge(this), this._feedback = new Pe(this), this._gestures = new Ce({
      onTap: () => {
        !this.hass || !this._config || (b(this._config.tap_action) ? M(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isEntityUnavailable() && M(this, this.hass, { action: "more-info" }, this._config.entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || M(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || M(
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
        return b((e = this._config) == null ? void 0 : e.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    }), this._code = "", this._keypadHighlight = !1, this._keypadOpen = !1, this._pendingAction = null, this._pinError = null, this._countdownNow = Date.now();
  }
  _isEntityUnavailable() {
    var t, i, n, a;
    const e = (a = (n = (t = this.hass) == null ? void 0 : t.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : a.state;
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
    var n, a, o;
    const e = (o = (n = this.hass) == null ? void 0 : n.states) == null ? void 0 : o[((a = this._config) == null ? void 0 : a.entity) ?? ""], t = (e == null ? void 0 : e.state) || "";
    if (t === "arming" || t === "pending") {
      const c = `${t}:${(e == null ? void 0 : e.last_changed) || ""}`;
      if (c !== this._countdownStateKey) {
        this._countdownStateKey = c;
        const s = e != null && e.last_changed ? Date.parse(e.last_changed) : NaN;
        this._countdownStartMs = Number.isFinite(s) ? s : Date.now(), this._countdownNow = Date.now();
      }
    } else
      this._countdownStateKey = "";
    this._pendingAction && (this._pendingAction.service === "alarm_disarm" && t === "disarmed" || this._pendingAction.targetState && t === this._pendingAction.targetState) && (this._pendingAction = null, this._code = "", this._pinError = null, this._keypadHighlight = !1, this._resolveKeypadMode() === "auto" && (this._keypadOpen = !1));
  }
  updated() {
    this._syncCountdownTimer();
  }
  _syncCountdownTimer() {
    var n, a, o;
    const e = (o = (n = this.hass) == null ? void 0 : n.states) == null ? void 0 : o[((a = this._config) == null ? void 0 : a.entity) ?? ""], t = (e == null ? void 0 : e.state) || "";
    if ((t === "arming" || t === "pending") && this.isConnected) {
      const c = `${t}:${(e == null ? void 0 : e.last_changed) || ""}`;
      if (c !== this._countdownStateKey) {
        this._countdownStateKey = c;
        const s = e != null && e.last_changed ? Date.parse(e.last_changed) : NaN;
        this._countdownStartMs = Number.isFinite(s) ? s : Date.now(), this._countdownNow = Date.now();
      }
      this._countdownTimer === null && (this._countdownTimer = window.setInterval(() => {
        this._countdownNow = Date.now();
      }, 250));
    } else
      this._countdownStateKey = "", this._countdownTimer !== null && (window.clearInterval(this._countdownTimer), this._countdownTimer = null);
  }
  _resolveKeypadMode() {
    var e, t, i, n, a;
    return ((e = this._config) == null ? void 0 : e.keypad_mode) === "auto" || ((t = this._config) == null ? void 0 : t.keypad_mode) === "always" || ((i = this._config) == null ? void 0 : i.keypad_mode) === "never" ? this._config.keypad_mode : ((n = this._config) == null ? void 0 : n.show_keypad) === !1 ? "never" : ((a = this._config) == null ? void 0 : a.show_keypad) === !0 ? "always" : "auto";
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
        Z("Security & Keypad", "mdi:shield-lock-outline", [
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
        Z("Appearance", "mdi:palette-outline", [
          {
            name: "secondary_info",
            selector: {
              select: {
                options: Xe,
                mode: "dropdown"
              }
            }
          }
        ]),
        De()
      ],
      computeLabel: Ee({
        entity: "Alarm Entity",
        states: "Arming Modes",
        keypad_mode: "PIN Keypad Mode",
        monitored_sensors: "Monitored Open Sensors"
      }),
      computeHelper: Me({
        states: "Leave empty to auto-detect modes from supported_features.",
        keypad_mode: "Auto stays collapsed until a PIN-protected action is tapped.",
        monitored_sensors: "Shows a warning strip before arming if any sensor is open."
      })
    };
  }
  _getSupportedModes(e) {
    const t = this._config.states;
    if (Array.isArray(t) && t.length > 0) {
      const n = t.map((a) => Ba.get(a)).filter((a) => !!a);
      if (n.length > 0) return n;
    }
    const i = Number(e);
    if (Number.isFinite(i) && i > 0) {
      const n = wn.filter((a) => (i & a.featureBit) !== 0);
      if (n.length > 0) return n;
    }
    return wn.filter(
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
    const n = { entity_id: this._config.entity };
    this._code.length > 0 && (n.code = this._code);
    const a = this._resolveKeypadMode();
    this._code = "", this._keypadHighlight = !1, this._pinError = null;
    let o;
    try {
      o = this.hass.callService("alarm_control_panel", e, n);
    } catch {
      this._feedback.triggerError(), i && this._triggerPinError(t === "text" ? "Invalid code" : "Invalid PIN");
      return;
    }
    this._feedback.track(o), o && typeof o.then == "function" ? o.then(
      () => {
        this._pendingAction = null, a === "auto" && (this._keypadOpen = !1);
      },
      () => {
        i && (a === "auto" && (this._keypadOpen = !0), this._triggerPinError(t === "text" ? "Invalid code" : "Invalid PIN"));
      }
    ) : (this._pendingAction = null, a === "auto" && (this._keypadOpen = !1));
  }
  _handleAction(e, t, i, n, a, o, c, s) {
    if (c === "unavailable" || c === "unknown" || s && c === s) return;
    const h = (e === "alarm_disarm" || o) && i;
    if (h && this._code.length === 0) {
      if (n === "never") {
        L(this, "medium"), Ue(this, this._config.entity);
        return;
      }
      if (n === "auto" && !this._keypadOpen) {
        L(this, "selection"), this._pendingAction = { service: e, label: t, targetState: s }, this._keypadOpen = !0, this._pinError = null, this.updateComplete.then(() => {
          const m = this.renderRoot.querySelector(".pin-text-input");
          m && m.focus();
        });
        return;
      }
      if (this._pendingAction && this._pendingAction.service !== e) {
        L(this, "selection"), this._pendingAction = { service: e, label: t, targetState: s }, this._pinError = null;
        return;
      }
      this._pendingAction = { service: e, label: t, targetState: s }, L(this, "warning"), this._triggerKeypadHighlight();
      return;
    }
    this._submitAlarmService(e, a, this._code.length > 0 || h);
  }
  _onCardKeyDown(e, t, i, n, a) {
    var c, s;
    if (!t || i) return;
    const o = e.target;
    if (!(o && (o.tagName === "INPUT" || o.tagName === "TEXTAREA"))) {
      if (e.key >= "0" && e.key <= "9")
        e.preventDefault(), this._onKeyPress("digit", e.key);
      else if (e.key === "Backspace")
        e.preventDefault(), this._onKeyPress("backspace", "");
      else if (e.key === "Escape")
        e.preventDefault(), L(this, "light"), this._closeKeypad();
      else if (e.key === "Enter" && this._code.length > 0) {
        if (o != null && o.closest(".keypad-close, .sensor-chip, .header, .key-btn.utility"))
          return;
        const l = o == null ? void 0 : o.closest(".mode-btn"), h = (c = l == null ? void 0 : l.dataset) == null ? void 0 : c.service;
        if (h && this._pendingAction && h !== this._pendingAction.service)
          return;
        const m = ((s = this._pendingAction) == null ? void 0 : s.service) || (a !== "disarmed" ? "alarm_disarm" : null);
        m && (e.preventDefault(), this._submitAlarmService(m, n, !0));
      }
    }
  }
  _collectOpenSensors(e) {
    const t = [], i = /* @__PURE__ */ new Set();
    let n = !1;
    const a = (s) => {
      !s || i.has(s) || (i.add(s), t.push(s));
    }, o = e.attributes.open_sensors;
    if (Array.isArray(o))
      for (const s of o)
        typeof s == "string" && s.trim() && (n = !0, a(s.trim()));
    else if (o && typeof o == "object")
      for (const s of Object.keys(o))
        s.trim() && (n = !0, a(s.trim()));
    for (const s of this._config.monitored_sensors ?? []) {
      const l = this.hass.states[s];
      if (!l) continue;
      const h = String(l.state ?? "").toLowerCase(), m = s.split(".")[0];
      (m === "binary_sensor" ? h === "on" : m === "cover" ? h === "open" || h === "opening" : m === "lock" ? h === "unlocked" || h === "jammed" : h === "on" || h === "open") && a(s);
    }
    return { items: t.map((s) => {
      var g, u, _;
      const l = this.hass.states[s], h = String(((g = l == null ? void 0 : l.attributes) == null ? void 0 : g.device_class) || "").toLowerCase(), m = h === "window" ? "mdi:window-open-variant" : h === "garage_door" ? "mdi:garage-open" : s.startsWith("lock.") ? "mdi:lock-open-variant" : "mdi:door-open";
      return {
        id: s,
        name: ((u = l == null ? void 0 : l.attributes) == null ? void 0 : u.friendly_name) || s,
        icon: ((_ = l == null ? void 0 : l.attributes) == null ? void 0 : _.icon) || m
      };
    }), fromAttr: n };
  }
  render() {
    var pe, de, he;
    if (!this.hass || !this._config) return d``;
    const e = this.hass.states[this._config.entity];
    if (!e) return Ve(this._config.entity);
    const t = e.state || "unknown", i = t === "unavailable" || t === "unknown", n = Ss(t), a = n.rgb ? X(n.rgb) : "", o = a ? `color-mix(in srgb, ${a} 82%, var(--mm-text))` : "", c = t === "triggered" ? `border-color:${p(xn, 0.55)};box-shadow:0 0 22px ${p(xn, 0.22)};` : n.isArmed && n.rgb ? `border-color:${p(n.rgb, 0.34)};box-shadow:0 0 18px ${p(n.rgb, 0.14)};` : "", s = n.rgb ? `background:${p(n.rgb, t === "disarmed" ? 0.14 : 0.18)};color:${o};box-shadow:0 0 14px ${p(n.rgb, t === "disarmed" ? 0.22 : 0.36)};` : "", l = n.rgb ? `background:${p(n.rgb, 0.14)};border-color:${p(n.rgb, 0.38)};color:${o};` : "", h = this._config.name || e.attributes.friendly_name || this._config.entity, m = this._config.icon || n.icon, g = e.attributes.next_state, u = e.attributes.changed_by, _ = t === "arming" && typeof g == "string" && g ? `Next: ${$n(g)}` : typeof u == "string" && u.trim() ? `By ${u.trim()}` : "", v = qe(
      e,
      this._config.secondary_info,
      _
    ), y = e.attributes.code_format, S = !!e.attributes.code_arm_required, x = y === "text", A = y === "number" || S && !x || x, P = this._resolveKeypadMode(), F = !i && A && (P === "always" || P === "auto" && this._keypadOpen), U = this._getSupportedModes(e.attributes.supported_features), z = !i && t !== "disarmed", q = t === "arming" || t === "pending", C = t === "pending" ? [e.attributes.delay, e.attributes.delay_time, e.attributes.arming_time] : [e.attributes.delay, e.attributes.arming_time, e.attributes.delay_time];
    let R = null;
    for (const N of C) {
      if (N == null || N === "") continue;
      const K = Number(N);
      if (Number.isFinite(K) && K > 0) {
        R = K;
        break;
      }
    }
    const I = Math.max(0, (this._countdownNow - this._countdownStartMs) / 1e3), Y = R !== null ? Math.max(0, Math.ceil(R - I)) : null, E = R !== null ? Math.min(100, Math.max(0, (R - I) / R * 100)) : null, { items: O, fromAttr: G } = this._collectOpenSensors(e), ne = !i && O.length > 0 && (t === "disarmed" || G), ae = n.pulse ? `pulse-${n.pulse}` : "", W = b(this._config.tap_action) || b(this._config.hold_action) || b(this._config.double_tap_action) || i, j = ((pe = this._pendingAction) == null ? void 0 : pe.service) || (t !== "disarmed" ? "alarm_disarm" : null), le = ((de = this._pendingAction) == null ? void 0 : de.label) || (t !== "disarmed" ? "Disarm" : "Submit");
    return d`
      <div
        class="card ${i ? "unavailable" : ""} ${this._feedback.stateClass}"
        style=${c}
        @keydown=${(N) => this._onCardKeyDown(N, F, x, y, t)}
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
          <div class="icon-circle ${ae}" style=${s}>
            <ha-icon .icon=${m}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${h}</div>
            ${v ? d`<div class="sub">${v}</div>` : ""}
          </div>
          <div class="status-badge" style=${l}>
            <span class="status-dot ${ae}"></span>
            <span>${n.label}</span>
          </div>
        </div>

        ${q ? d`
              <div class="countdown-wrap" role="status" aria-live="polite">
                <div class="countdown-head">
                  <span>${t === "arming" ? "Arming" : "Entry delay"}</span>
                  <span>
                    ${Y !== null ? `${Y}s` : "In progress…"}
                  </span>
                </div>
                <div class="countdown-track">
                  <div
                    class="countdown-fill ${E === null ? "indeterminate" : ""}"
                    style=${E !== null ? `width:${E.toFixed(1)}%;` : ""}
                  ></div>
                </div>
              </div>
            ` : ""}

        ${ne ? d`
              <div class="open-sensors" role="status" aria-live="polite">
                <div class="open-sensors-head">
                  <ha-icon icon="mdi:alert-outline"></ha-icon>
                  <span>
                    ${O.length} open ${O.length === 1 ? "sensor" : "sensors"}
                  </span>
                </div>
                <div class="open-sensors-chips">
                  ${O.map(
      (N) => d`
                      <button
                        type="button"
                        class="sensor-chip"
                        @click=${() => {
        L(this, "light"), Ue(this, N.id);
      }}
                      >
                        <ha-icon .icon=${N.icon}></ha-icon>
                        <span>${N.name}</span>
                      </button>
                    `
    )}
                </div>
              </div>
            ` : ""}

        <div class="actions" role="group" aria-label="Alarm modes">
          ${z ? d`
                <button
                  type="button"
                  class="mode-btn"
                  data-service="alarm_disarm"
                  ?disabled=${i}
                  style=${t === "triggered" || ((he = this._pendingAction) == null ? void 0 : he.service) === "alarm_disarm" ? `background:${p(Ht, 0.18)};border-color:${p(Ht, 0.45)};color:color-mix(in srgb, ${X(Ht)} 82%, var(--mm-text));box-shadow:0 0 12px ${p(Ht, 0.24)};` : ""}
                  @click=${() => this._handleAction(
      "alarm_disarm",
      "Disarm",
      A,
      P,
      y,
      S,
      t
    )}
                >
                  <ha-icon icon="mdi:shield-off"></ha-icon>
                  <span>Disarm</span>
                </button>
              ` : ""}
          ${U.map((N) => {
      var _e;
      const K = t === N.state, oe = ((_e = this._pendingAction) == null ? void 0 : _e.service) === N.service, se = X(N.rgb), ge = K || oe ? `background:${p(N.rgb, 0.18)};border-color:${p(N.rgb, 0.45)};color:color-mix(in srgb, ${se} 82%, var(--mm-text));box-shadow:0 0 14px ${p(N.rgb, 0.26)};` : "";
      return d`
              <button
                type="button"
                class="mode-btn"
                data-service=${N.service}
                aria-pressed=${K ? "true" : "false"}
                ?disabled=${i}
                style=${ge}
                @click=${() => this._handleAction(
        N.service,
        `Arm ${N.label}`,
        A,
        P,
        y,
        S,
        t,
        N.state
      )}
              >
                <ha-icon .icon=${N.icon}></ha-icon>
                <span>${N.label}</span>
              </button>
            `;
    })}
        </div>

        ${F ? d`
              <div
                class="keypad-wrap ${this._pinError ? "pin-error" : this._keypadHighlight ? "highlight" : ""}"
              >
                ${P === "auto" ? d`
                      <div class="keypad-bar">
                        <span>
                          ${this._pendingAction ? `${x ? "Code" : "PIN"} for ${this._pendingAction.label}` : x ? "Enter code" : "Enter PIN"}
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
                ${x ? d`
                      <div class="pin-text-row">
                        <input
                          type="password"
                          class="pin-text-input"
                          autocomplete="off"
                          placeholder=${this._pinError || "Enter code"}
                          .value=${this._code}
                          aria-label="Alarm code"
                          @input=${(N) => {
      this._code = N.target.value, this._pinError = null, this._keypadHighlight = !1;
    }}
                          @keydown=${(N) => {
      N.key === "Enter" && this._code.length > 0 && j ? (N.preventDefault(), this._submitAlarmService(j, y, !0)) : N.key === "Escape" && (N.preventDefault(), this._closeKeypad());
    }}
                        />
                        ${j ? d`
                              <button
                                type="button"
                                class="keypad-submit"
                                ?disabled=${this._code.length === 0}
                                @click=${() => this._submitAlarmService(j, y, !0)}
                              >
                                <ha-icon icon="mdi:check"></ha-icon>
                                <span>${le}</span>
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
                        ${ks.map(
      (N) => d`
                            <button
                              type="button"
                              class="key-btn ${N.kind !== "digit" ? "utility" : ""}"
                              aria-label=${N.label}
                              ?disabled=${N.kind !== "digit" && this._code.length === 0}
                              @click=${() => this._onKeyPress(N.kind, N.value)}
                            >
                              ${N.kind === "backspace" ? d`<ha-icon icon="mdi:backspace-outline"></ha-icon>` : N.label}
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
      y,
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
Pi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _code: { state: !0 },
  _keypadHighlight: { state: !0 },
  _keypadOpen: { state: !0 },
  _pendingAction: { state: !0 },
  _pinError: { state: !0 },
  _countdownNow: { state: !0 }
}, Pi.styles = [
  Ae,
  ce`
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
let kn = Pi;
ye("matte-alarm-card", kn);
const qt = 72, Ts = 100, Cs = 90, As = 170, Ps = 10, Es = 200, fa = Es / 360 * 2 * Math.PI * qt;
function Ua(r) {
  const e = r * Math.PI / 180;
  return [
    Ts + qt * Math.cos(e),
    Cs + qt * Math.sin(e)
  ];
}
const [Ms, Ns] = Ua(As), [Ds, Rs] = Ua(Ps), _a = `M ${Ms.toFixed(2)} ${Ns.toFixed(2)} A ${qt} ${qt} 0 1 1 ${Ds.toFixed(2)} ${Rs.toFixed(2)}`, Ei = class Ei extends ue {
  constructor() {
    super(...arguments), this._ticker = new Ge(this), this._feedback = new Pe(this), this._gestures = new Ce({
      onTap: () => {
        !this.hass || !this._config || (b(this._config.tap_action) ? M(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isEntityUnavailable() && M(this, this.hass, { action: "more-info" }, this._config.entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || M(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || M(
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
        return b((e = this._config) == null ? void 0 : e.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.hold_action);
      },
      hasDoubleTap: () => {
        var e;
        return b((e = this._config) == null ? void 0 : e.double_tap_action);
      }
    });
  }
  _isEntityUnavailable() {
    var t, i, n, a;
    const e = (a = (n = (t = this.hass) == null ? void 0 : t.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : a.state;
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
        Z("Scale & Unit", "mdi:gauge", [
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
        Z("Appearance", "mdi:palette-outline", [
          D(
            {
              name: "accent",
              selector: {
                select: {
                  options: Ze,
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
                options: Xe,
                mode: "dropdown"
              }
            }
          }
        ]),
        De()
      ],
      computeLabel: Ee({
        style: "Gauge Style",
        min: "Min",
        max: "Max",
        unit: "Unit Override"
      }),
      computeHelper: Me({
        unit: "Leave blank to use the sensor unit."
      })
    };
  }
  render() {
    var U, z, q;
    if (!this.hass || !this._config) return d``;
    const e = this.hass.states[this._config.entity];
    if (!e) return Ve(this._config.entity);
    const t = e.state === "unavailable" || e.state === "unknown", i = typeof this._config.min == "number" && !Number.isNaN(this._config.min) ? this._config.min : 0, n = typeof this._config.max == "number" && !Number.isNaN(this._config.max) ? this._config.max : 100, a = n - i, o = t ? NaN : Number(e.state), s = !Number.isNaN(o) && a > 0 ? Math.min(1, Math.max(0, (o - i) / a)) : 0, l = s * 100, h = this._config.unit ?? ((U = e == null ? void 0 : e.attributes) == null ? void 0 : U.unit_of_measurement) ?? "", m = this._config.name || ((z = e == null ? void 0 : e.attributes) == null ? void 0 : z.friendly_name) || this._config.entity, g = this._config.icon || ((q = e == null ? void 0 : e.attributes) == null ? void 0 : q.icon) || "mdi:gauge", u = Gt(
      e,
      this._config.thresholds,
      this._config.auto_color !== !1
    ), _ = $[this._config.accent || "cyan"] || $.cyan, v = u ? { hex: u.hex, bg: u.bg, border: u.border } : _, y = t ? "Unavailable" : h ? `${e.state}${h.length <= 2 ? "" : " "}${h}` : e.state, S = qe(
      e,
      this._config.secondary_info,
      y
    ), x = (C) => h ? `${C}${h.length <= 2 ? "" : " "}${h}` : `${C}`, w = this._config.style === "bar" ? "bar" : "arc", A = fa * (1 - s), P = !t && s > 0, F = b(this._config.tap_action) || b(this._config.hold_action) || b(this._config.double_tap_action) || t;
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
            style=${t ? "" : `background:${v.bg};color:${v.hex};box-shadow:0 0 14px ${v.bg};`}
          >
            <ha-icon .icon=${g}></ha-icon>
          </div>
          <div class="info">
            <div class="name" title=${m}>${m}</div>
            ${S ? d`<div class="sub">${S}</div>` : ""}
          </div>
          ${w === "bar" ? d`
                <div class="bar-readout">
                  ${t ? d`<span class="bar-unavail">Unavailable</span>` : d`
                        <span
                          class="bar-value"
                          style="color:${B(v.hex)};"
                          >${e.state}</span
                        >
                        ${h ? d`<span class="bar-unit">${h}</span>` : ""}
                      `}
                </div>
              ` : ""}
        </div>

        ${w === "arc" ? d`
              <div class="arc-body">
                <div class="arc-wrap">
                  <svg
                    class="arc-svg"
                    viewBox="0 0 200 116"
                    aria-hidden="true"
                  >
                    ${It`
                      <path
                        d=${_a}
                        fill="none"
                        stroke="var(--mm-track)"
                        stroke-width="11"
                        stroke-linecap="round"
                      />
                      <path
                        class="arc-fill"
                        d=${_a}
                        fill="none"
                        stroke=${v.hex}
                        stroke-width="11"
                        stroke-linecap="round"
                        stroke-dasharray=${fa}
                        stroke-dashoffset=${A}
                        style=${`opacity:${P ? 1 : 0};filter:drop-shadow(0 0 5px ${v.border}) drop-shadow(0 0 12px ${v.bg});`}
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
                  <span>${x(i)}</span>
                  <span>${x(n)}</span>
                </div>
              </div>
            ` : d`
              <div class="bar-body">
                <div class="track">
                  <div
                    class="fill"
                    style=${!t && l > 0 ? `width:${l}%;background:${v.hex};box-shadow:0 0 12px color-mix(in srgb, ${v.hex} 65%, transparent), 0 0 22px ${v.bg};` : "width:0%;background:transparent;box-shadow:none;"}
                  ></div>
                </div>
                <div class="range-labels">
                  <span>${x(i)}</span>
                  <span>${x(n)}</span>
                </div>
              </div>
            `}
      </div>
    `;
  }
};
Ei.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, Ei.styles = [
  Ae,
  ce`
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
let Sn = Ei;
ye("matte-gauge-card", Sn);
const it = [248, 113, 113], _t = [245, 158, 11], zs = [52, 211, 153], ba = /* @__PURE__ */ new Set([
  "safety",
  "moisture",
  "smoke",
  "gas",
  "problem",
  "tamper",
  "battery"
]), Os = /* @__PURE__ */ new Set([
  "door",
  "window",
  "garage_door",
  "opening"
]), Hs = {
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
}, Mi = class Mi extends ue {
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
        Z("Thresholds & Filtering", "mdi:alert-outline", [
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
        Z("Appearance", "mdi:palette-outline", [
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
        De()
      ],
      computeLabel: Ee({
        title: "Title",
        entities: "Monitored Entities",
        battery_threshold: "Battery Threshold (%)",
        co2_threshold: "CO₂ Threshold (ppm)",
        include_unavailable: "Include Unavailable",
        hide_when_empty: "Hide When Empty",
        columns: "Columns"
      }),
      computeHelper: Me({
        battery_threshold: "Flags battery sensors at or below this level.",
        co2_threshold: "Flags CO₂ sensors at or above this level.",
        hide_when_empty: "Collapses the card completely when there are no alerts."
      })
    };
  }
  _getGesture(e) {
    let t = this._gestures.get(e);
    return t || (t = new Ce({
      onTap: () => {
        var i;
        !this.hass || !this._config || (b(this._config.tap_action) ? M(
          this,
          this.hass,
          this._config.tap_action,
          e,
          "light",
          this._feedback.actionCallbacks
        ) : ((i = this.hass.states[e]) == null ? void 0 : i.state) === "unavailable" && M(this, this.hass, { action: "more-info" }, e, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || M(
          this,
          this.hass,
          this._config.hold_action,
          e,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || M(
          this,
          this.hass,
          this._config.double_tap_action,
          e,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => {
        var i, n, a;
        return b((i = this._config) == null ? void 0 : i.tap_action) || ((a = (n = this.hass) == null ? void 0 : n.states[e]) == null ? void 0 : a.state) === "unavailable";
      },
      hasHold: () => {
        var i;
        return b((i = this._config) == null ? void 0 : i.hold_action);
      },
      hasDoubleTap: () => {
        var i;
        return b((i = this._config) == null ? void 0 : i.double_tap_action);
      }
    }), this._gestures.set(e, t)), t;
  }
  _matchCustomRule(e, t) {
    const i = Number(e.state), n = e.state !== "" && !Number.isNaN(i), a = e.attributes.friendly_name || e.entity_id, o = e.attributes.unit_of_measurement || "";
    for (const c of t) {
      const s = c.below !== void 0 && n && i < c.below, l = c.above !== void 0 && n && i > c.above, h = c.state !== void 0 && e.state === c.state;
      if (s || l || h) {
        const m = li(c.color, _t), g = m[0] === it[0] && m[1] === it[1] && m[2] === it[2], u = n ? `${e.state}${o ? ` ${o}` : ""}` : e.state;
        return {
          entityId: e.entity_id,
          name: a,
          detail: c.label || u,
          icon: c.icon || e.attributes.icon || "mdi:alert-circle-outline",
          rgb: m,
          priority: g ? 0 : 1,
          unavailable: e.state === "unavailable"
        };
      }
    }
    return null;
  }
  _evaluateEntity(e, t, i) {
    var g;
    const n = this._matchCustomRule(e, t);
    if (n) return n;
    const a = e.attributes.friendly_name || e.entity_id, o = this._config.include_unavailable !== !1;
    if (e.state === "unavailable")
      return o ? {
        entityId: e.entity_id,
        name: a,
        detail: "Unavailable",
        icon: e.attributes.icon || "mdi:alert-circle-outline",
        rgb: _t,
        priority: 2,
        unavailable: !0
      } : null;
    if (!i) return null;
    const c = e.entity_id.split(".")[0], s = String(((g = e.attributes) == null ? void 0 : g.device_class) || "").toLowerCase(), l = e.entity_id.toLowerCase(), h = e.state.toLowerCase();
    if (c === "lock" && (h === "unlocked" || h === "jammed")) {
      const u = h === "jammed";
      return {
        entityId: e.entity_id,
        name: a,
        detail: u ? "Jammed" : "Unlocked",
        icon: e.attributes.icon || (u ? "mdi:lock-alert" : "mdi:lock-open-variant"),
        rgb: it,
        priority: 0,
        unavailable: !1
      };
    }
    if (c === "alarm_control_panel" && h === "triggered")
      return {
        entityId: e.entity_id,
        name: a,
        detail: "Triggered",
        icon: e.attributes.icon || "mdi:alarm-light",
        rgb: it,
        priority: 0,
        unavailable: !1
      };
    if (c === "vacuum" && h === "error")
      return {
        entityId: e.entity_id,
        name: a,
        detail: "Error",
        icon: e.attributes.icon || "mdi:robot-vacuum-alert",
        rgb: it,
        priority: 0,
        unavailable: !1
      };
    const m = c === "binary_sensor" && (ba.has(s) || Os.has(s));
    if ((c === "cover" || m) && (h === "on" || h === "open")) {
      const u = c === "binary_sensor" && ba.has(s), _ = Hs[s] ?? {
        detail: "Open",
        icon: c === "cover" ? "mdi:blinds-open" : "mdi:alert-circle"
      };
      return {
        entityId: e.entity_id,
        name: a,
        detail: _.detail,
        icon: e.attributes.icon || _.icon,
        rgb: u ? it : _t,
        priority: u ? 0 : 1,
        unavailable: !1
      };
    }
    if (c !== "binary_sensor") {
      const u = Number(e.state), _ = e.state !== "" && !Number.isNaN(u);
      if (_ && (s === "battery" || l.includes("battery") || l.includes("charge_level"))) {
        const v = this._config.battery_threshold ?? 25;
        if (u <= v) {
          const y = u <= 15;
          return {
            entityId: e.entity_id,
            name: a,
            detail: `Low battery (${Math.round(u)}%)`,
            icon: e.attributes.icon || (y ? "mdi:battery-alert" : "mdi:battery-20"),
            rgb: y ? it : _t,
            priority: y ? 0 : 1,
            unavailable: !1
          };
        }
      }
      if (_ && (s === "carbon_dioxide" || l.includes("co2"))) {
        const v = this._config.co2_threshold ?? 1e3;
        if (u >= v) {
          const y = u >= 1400;
          return {
            entityId: e.entity_id,
            name: a,
            detail: `CO₂ ${Math.round(u)} ppm`,
            icon: e.attributes.icon || "mdi:molecule-co2",
            rgb: y ? it : _t,
            priority: y ? 0 : 1,
            unavailable: !1
          };
        }
      }
    }
    return null;
  }
  _collectAlerts() {
    const e = new Set(this._config.entities || []), t = /* @__PURE__ */ new Map();
    for (const o of this._config.rules || []) {
      if (!(o != null && o.entity)) continue;
      const c = t.get(o.entity);
      c ? c.push(o) : t.set(o.entity, [o]);
    }
    const i = [], n = /* @__PURE__ */ new Set();
    for (const o of this._config.entities || [])
      o && !n.has(o) && (n.add(o), i.push(o));
    for (const o of t.keys())
      n.has(o) || (n.add(o), i.push(o));
    const a = [];
    for (const o of i) {
      const c = this.hass.states[o];
      if (!c) continue;
      const s = this._evaluateEntity(
        c,
        t.get(o) ?? [],
        e.has(o)
      );
      s && a.push(s);
    }
    return a.sort((o, c) => o.priority - c.priority), a;
  }
  _renderAlertTile(e) {
    const t = this._getGesture(e.entityId), i = b(this._config.tap_action) || b(this._config.hold_action) || b(this._config.double_tap_action) || e.unavailable, n = X(e.rgb), a = e.unavailable ? `border-color:${p(e.rgb, 0.28)};background:color-mix(in srgb, ${n} 4%, var(--mm-bg-inner));` : `border-color:${p(e.rgb, 0.4)};background:color-mix(in srgb, ${n} 7%, var(--mm-bg-inner));box-shadow:0 0 14px ${p(e.rgb, 0.14)};`, o = e.unavailable ? `background:${p(e.rgb, 0.14)};color:${n};` : `background:${p(e.rgb, 0.18)};color:${n};box-shadow:0 0 12px ${p(e.rgb, 0.24)};`;
    return d`
      <div
        class="tile ${i ? "interactive" : ""} ${e.unavailable ? "unavailable" : ""}"
        role=${i ? "button" : f}
        tabindex=${i ? "0" : f}
        style=${a}
        @pointerdown=${t.onPointerDown}
        @pointermove=${t.onPointerMove}
        @pointerup=${t.onPointerUp}
        @pointercancel=${t.onPointerCancel}
        @click=${t.onClick}
        @contextmenu=${t.onContextMenu}
        @keydown=${t.onKeyDown}
      >
        <div class="icon-circle" style=${o}>
          <ha-icon .icon=${e.icon}></ha-icon>
        </div>
        <div class="text">
          <div class="name" title=${e.name}>${e.name}</div>
          <div
            class="detail"
            title=${e.detail}
            style=${e.unavailable ? "" : `color:${B(n)};`}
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
      const c = $.green;
      return d`
        <div class="card empty">
          <div
            class="icon-circle"
            style="background:${c.bg};color:${c.hex};box-shadow:0 0 14px ${p(zs, 0.22)};"
          >
            <ha-icon icon="mdi:check-circle-outline"></ha-icon>
          </div>
          <div class="text">
            <div class="name">${t}</div>
            <div class="detail" style="color:${B(c.hex)};">All clear</div>
          </div>
        </div>
      `;
    }
    this.toggleAttribute("hidden", !1);
    const n = e.some((c) => c.priority === 0) ? it : _t, a = X(n), o = Number(this._config.columns) === 1 ? 1 : 2;
    return d`
      <div class="card ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div class="header">
          <div class="title" title=${t}>${t}</div>
          <div
            class="count-badge tabular"
            style="background:${p(n, 0.18)};color:${B(a)};border-color:${p(n, 0.42)};box-shadow:0 0 12px ${p(n, 0.22)};"
          >
            ${e.length}
          </div>
        </div>
        <div
          class="grid"
          style="grid-template-columns: repeat(${o}, minmax(0, 1fr));"
        >
          ${e.map((c) => this._renderAlertTile(c))}
        </div>
      </div>
    `;
  }
};
Mi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, Mi.styles = [
  Ae,
  ce`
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
let Tn = Mi;
ye("matte-attention-card", Tn);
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
