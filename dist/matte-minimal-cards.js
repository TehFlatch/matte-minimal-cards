/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ni = globalThis, kn = ni.ShadowRoot && (ni.ShadyCSS === void 0 || ni.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Sn = Symbol(), On = /* @__PURE__ */ new WeakMap();
let yo = class {
  constructor(t, e, i) {
    if (this._$cssResult$ = !0, i !== Sn) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (kn && t === void 0) {
      const i = e !== void 0 && e.length === 1;
      i && (t = On.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && On.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Go = (r) => new yo(typeof r == "string" ? r : r + "", void 0, Sn), dt = (r, ...t) => {
  const e = r.length === 1 ? r[0] : t.reduce((i, n, o) => i + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + r[o + 1], r[0]);
  return new yo(e, r, Sn);
}, qo = (r, t) => {
  if (kn) r.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const i = document.createElement("style"), n = ni.litNonce;
    n !== void 0 && i.setAttribute("nonce", n), i.textContent = e.cssText, r.appendChild(i);
  }
}, Hn = kn ? (r) => r : (r) => r instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const i of t.cssRules) e += i.cssText;
  return Go(e);
})(r) : r;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Yo, defineProperty: Xo, getOwnPropertyDescriptor: Wo, getOwnPropertyNames: Zo, getOwnPropertySymbols: Jo, getPrototypeOf: Qo } = Object, se = globalThis, Fn = se.trustedTypes, ta = Fn ? Fn.emptyScript : "", zi = se.reactiveElementPolyfillSupport, Oe = (r, t) => r, Gi = { toAttribute(r, t) {
  switch (t) {
    case Boolean:
      r = r ? ta : null;
      break;
    case Object:
    case Array:
      r = r == null ? r : JSON.stringify(r);
  }
  return r;
}, fromAttribute(r, t) {
  let e = r;
  switch (t) {
    case Boolean:
      e = r !== null;
      break;
    case Number:
      e = r === null ? null : Number(r);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(r);
      } catch {
        e = null;
      }
  }
  return e;
} }, xo = (r, t) => !Yo(r, t), Ln = { attribute: !0, type: String, converter: Gi, reflect: !1, useDefault: !1, hasChanged: xo };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), se.litPropertyMetadata ?? (se.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let _e = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = Ln) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const i = Symbol(), n = this.getPropertyDescriptor(t, i, e);
      n !== void 0 && Xo(this.prototype, t, n);
    }
  }
  static getPropertyDescriptor(t, e, i) {
    const { get: n, set: o } = Wo(this.prototype, t) ?? { get() {
      return this[e];
    }, set(a) {
      this[e] = a;
    } };
    return { get: n, set(a) {
      const c = n == null ? void 0 : n.call(this);
      o == null || o.call(this, a), this.requestUpdate(t, c, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Ln;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Oe("elementProperties"))) return;
    const t = Qo(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Oe("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Oe("properties"))) {
      const e = this.properties, i = [...Zo(e), ...Jo(e)];
      for (const n of i) this.createProperty(n, e[n]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [i, n] of e) this.elementProperties.set(i, n);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, i] of this.elementProperties) {
      const n = this._$Eu(e, i);
      n !== void 0 && this._$Eh.set(n, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const i = new Set(t.flat(1 / 0).reverse());
      for (const n of i) e.unshift(Hn(n));
    } else t !== void 0 && e.push(Hn(t));
    return e;
  }
  static _$Eu(t, e) {
    const i = e.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var t;
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (t = this.constructor.l) == null || t.forEach((e) => e(this));
  }
  addController(t) {
    var e;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t), this.renderRoot !== void 0 && this.isConnected && ((e = t.hostConnected) == null || e.call(t));
  }
  removeController(t) {
    var e;
    (e = this._$EO) == null || e.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), e = this.constructor.elementProperties;
    for (const i of e.keys()) this.hasOwnProperty(i) && (t.set(i, this[i]), delete this[i]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return qo(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    var t;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (t = this._$EO) == null || t.forEach((e) => {
      var i;
      return (i = e.hostConnected) == null ? void 0 : i.call(e);
    });
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    var t;
    (t = this._$EO) == null || t.forEach((e) => {
      var i;
      return (i = e.hostDisconnected) == null ? void 0 : i.call(e);
    });
  }
  attributeChangedCallback(t, e, i) {
    this._$AK(t, i);
  }
  _$ET(t, e) {
    var o;
    const i = this.constructor.elementProperties.get(t), n = this.constructor._$Eu(t, i);
    if (n !== void 0 && i.reflect === !0) {
      const a = (((o = i.converter) == null ? void 0 : o.toAttribute) !== void 0 ? i.converter : Gi).toAttribute(e, i.type);
      this._$Em = t, a == null ? this.removeAttribute(n) : this.setAttribute(n, a), this._$Em = null;
    }
  }
  _$AK(t, e) {
    var o, a;
    const i = this.constructor, n = i._$Eh.get(t);
    if (n !== void 0 && this._$Em !== n) {
      const c = i.getPropertyOptions(n), s = typeof c.converter == "function" ? { fromAttribute: c.converter } : ((o = c.converter) == null ? void 0 : o.fromAttribute) !== void 0 ? c.converter : Gi;
      this._$Em = n;
      const l = s.fromAttribute(e, c.type);
      this[n] = l ?? ((a = this._$Ej) == null ? void 0 : a.get(n)) ?? l, this._$Em = null;
    }
  }
  requestUpdate(t, e, i, n = !1, o) {
    var a;
    if (t !== void 0) {
      const c = this.constructor;
      if (n === !1 && (o = this[t]), i ?? (i = c.getPropertyOptions(t)), !((i.hasChanged ?? xo)(o, e) || i.useDefault && i.reflect && o === ((a = this._$Ej) == null ? void 0 : a.get(t)) && !this.hasAttribute(c._$Eu(t, i)))) return;
      this.C(t, e, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: i, reflect: n, wrapped: o }, a) {
    i && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, a ?? e ?? this[t]), o !== !0 || a !== void 0) || (this._$AL.has(t) || (this.hasUpdated || i || (e = void 0), this._$AL.set(t, e)), n === !0 && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (e) {
      Promise.reject(e);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    var i;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [o, a] of this._$Ep) this[o] = a;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [o, a] of n) {
        const { wrapped: c } = a, s = this[o];
        c !== !0 || this._$AL.has(o) || s === void 0 || this.C(o, void 0, a, s);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), (i = this._$EO) == null || i.forEach((n) => {
        var o;
        return (o = n.hostUpdate) == null ? void 0 : o.call(n);
      }), this.update(e)) : this._$EM();
    } catch (n) {
      throw t = !1, this._$EM(), n;
    }
    t && this._$AE(e);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    var e;
    (e = this._$EO) == null || e.forEach((i) => {
      var n;
      return (n = i.hostUpdated) == null ? void 0 : n.call(i);
    }), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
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
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((e) => this._$ET(e, this[e]))), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
_e.elementStyles = [], _e.shadowRootOptions = { mode: "open" }, _e[Oe("elementProperties")] = /* @__PURE__ */ new Map(), _e[Oe("finalized")] = /* @__PURE__ */ new Map(), zi == null || zi({ ReactiveElement: _e }), (se.reactiveElementVersions ?? (se.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const He = globalThis, Un = (r) => r, ai = He.trustedTypes, Bn = ai ? ai.createPolicy("lit-html", { createHTML: (r) => r }) : void 0, wo = "$lit$", ae = `lit$${Math.random().toFixed(9).slice(2)}$`, $o = "?" + ae, ea = `<${$o}>`, ue = document, Fe = () => ue.createComment(""), Le = (r) => r === null || typeof r != "object" && typeof r != "function", Tn = Array.isArray, ia = (r) => Tn(r) || typeof (r == null ? void 0 : r[Symbol.iterator]) == "function", Oi = `[ 	
\f\r]`, Ae = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, In = /-->/g, Kn = />/g, ce = RegExp(`>|${Oi}(?:([^\\s"'>=/]+)(${Oi}*=${Oi}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), jn = /'/g, Vn = /"/g, ko = /^(?:script|style|textarea|title)$/i, So = (r) => (t, ...e) => ({ _$litType$: r, strings: t, values: e }), d = So(1), Ue = So(2), ve = Symbol.for("lit-noChange"), _ = Symbol.for("lit-nothing"), Gn = /* @__PURE__ */ new WeakMap(), de = ue.createTreeWalker(ue, 129);
function To(r, t) {
  if (!Tn(r) || !r.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Bn !== void 0 ? Bn.createHTML(t) : t;
}
const na = (r, t) => {
  const e = r.length - 1, i = [];
  let n, o = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", a = Ae;
  for (let c = 0; c < e; c++) {
    const s = r[c];
    let l, h, m = -1, p = 0;
    for (; p < s.length && (a.lastIndex = p, h = a.exec(s), h !== null); ) p = a.lastIndex, a === Ae ? h[1] === "!--" ? a = In : h[1] !== void 0 ? a = Kn : h[2] !== void 0 ? (ko.test(h[2]) && (n = RegExp("</" + h[2], "g")), a = ce) : h[3] !== void 0 && (a = ce) : a === ce ? h[0] === ">" ? (a = n ?? Ae, m = -1) : h[1] === void 0 ? m = -2 : (m = a.lastIndex - h[2].length, l = h[1], a = h[3] === void 0 ? ce : h[3] === '"' ? Vn : jn) : a === Vn || a === jn ? a = ce : a === In || a === Kn ? a = Ae : (a = ce, n = void 0);
    const g = a === ce && r[c + 1].startsWith("/>") ? " " : "";
    o += a === Ae ? s + ea : m >= 0 ? (i.push(l), s.slice(0, m) + wo + s.slice(m) + ae + g) : s + ae + (m === -2 ? c : g);
  }
  return [To(r, o + (r[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
};
class Be {
  constructor({ strings: t, _$litType$: e }, i) {
    let n;
    this.parts = [];
    let o = 0, a = 0;
    const c = t.length - 1, s = this.parts, [l, h] = na(t, e);
    if (this.el = Be.createElement(l, i), de.currentNode = this.el.content, e === 2 || e === 3) {
      const m = this.el.content.firstChild;
      m.replaceWith(...m.childNodes);
    }
    for (; (n = de.nextNode()) !== null && s.length < c; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const m of n.getAttributeNames()) if (m.endsWith(wo)) {
          const p = h[a++], g = n.getAttribute(m).split(ae), f = /([.?@])?(.*)/.exec(p);
          s.push({ type: 1, index: o, name: f[2], strings: g, ctor: f[1] === "." ? aa : f[1] === "?" ? sa : f[1] === "@" ? ra : Ei }), n.removeAttribute(m);
        } else m.startsWith(ae) && (s.push({ type: 6, index: o }), n.removeAttribute(m));
        if (ko.test(n.tagName)) {
          const m = n.textContent.split(ae), p = m.length - 1;
          if (p > 0) {
            n.textContent = ai ? ai.emptyScript : "";
            for (let g = 0; g < p; g++) n.append(m[g], Fe()), de.nextNode(), s.push({ type: 2, index: ++o });
            n.append(m[p], Fe());
          }
        }
      } else if (n.nodeType === 8) if (n.data === $o) s.push({ type: 2, index: o });
      else {
        let m = -1;
        for (; (m = n.data.indexOf(ae, m + 1)) !== -1; ) s.push({ type: 7, index: o }), m += ae.length - 1;
      }
      o++;
    }
  }
  static createElement(t, e) {
    const i = ue.createElement("template");
    return i.innerHTML = t, i;
  }
}
function ye(r, t, e = r, i) {
  var a, c;
  if (t === ve) return t;
  let n = i !== void 0 ? (a = e._$Co) == null ? void 0 : a[i] : e._$Cl;
  const o = Le(t) ? void 0 : t._$litDirective$;
  return (n == null ? void 0 : n.constructor) !== o && ((c = n == null ? void 0 : n._$AO) == null || c.call(n, !1), o === void 0 ? n = void 0 : (n = new o(r), n._$AT(r, e, i)), i !== void 0 ? (e._$Co ?? (e._$Co = []))[i] = n : e._$Cl = n), n !== void 0 && (t = ye(r, n._$AS(r, t.values), n, i)), t;
}
class oa {
  constructor(t, e) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = e;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: e }, parts: i } = this._$AD, n = ((t == null ? void 0 : t.creationScope) ?? ue).importNode(e, !0);
    de.currentNode = n;
    let o = de.nextNode(), a = 0, c = 0, s = i[0];
    for (; s !== void 0; ) {
      if (a === s.index) {
        let l;
        s.type === 2 ? l = new je(o, o.nextSibling, this, t) : s.type === 1 ? l = new s.ctor(o, s.name, s.strings, this, t) : s.type === 6 && (l = new ca(o, this, t)), this._$AV.push(l), s = i[++c];
      }
      a !== (s == null ? void 0 : s.index) && (o = de.nextNode(), a++);
    }
    return de.currentNode = ue, n;
  }
  p(t) {
    let e = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(t, i, e), e += i.strings.length - 2) : i._$AI(t[e])), e++;
  }
}
class je {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, e, i, n) {
    this.type = 2, this._$AH = _, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = i, this.options = n, this._$Cv = (n == null ? void 0 : n.isConnected) ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const e = this._$AM;
    return e !== void 0 && (t == null ? void 0 : t.nodeType) === 11 && (t = e.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, e = this) {
    t = ye(this, t, e), Le(t) ? t === _ || t == null || t === "" ? (this._$AH !== _ && this._$AR(), this._$AH = _) : t !== this._$AH && t !== ve && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : ia(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== _ && Le(this._$AH) ? this._$AA.nextSibling.data = t : this.T(ue.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var o;
    const { values: e, _$litType$: i } = t, n = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = Be.createElement(To(i.h, i.h[0]), this.options)), i);
    if (((o = this._$AH) == null ? void 0 : o._$AD) === n) this._$AH.p(e);
    else {
      const a = new oa(n, this), c = a.u(this.options);
      a.p(e), this.T(c), this._$AH = a;
    }
  }
  _$AC(t) {
    let e = Gn.get(t.strings);
    return e === void 0 && Gn.set(t.strings, e = new Be(t)), e;
  }
  k(t) {
    Tn(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let i, n = 0;
    for (const o of t) n === e.length ? e.push(i = new je(this.O(Fe()), this.O(Fe()), this, this.options)) : i = e[n], i._$AI(o), n++;
    n < e.length && (this._$AR(i && i._$AB.nextSibling, n), e.length = n);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, e); t !== this._$AB; ) {
      const n = Un(t).nextSibling;
      Un(t).remove(), t = n;
    }
  }
  setConnected(t) {
    var e;
    this._$AM === void 0 && (this._$Cv = t, (e = this._$AP) == null || e.call(this, t));
  }
}
class Ei {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, i, n, o) {
    this.type = 1, this._$AH = _, this._$AN = void 0, this.element = t, this.name = e, this._$AM = n, this.options = o, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = _;
  }
  _$AI(t, e = this, i, n) {
    const o = this.strings;
    let a = !1;
    if (o === void 0) t = ye(this, t, e, 0), a = !Le(t) || t !== this._$AH && t !== ve, a && (this._$AH = t);
    else {
      const c = t;
      let s, l;
      for (t = o[0], s = 0; s < o.length - 1; s++) l = ye(this, c[i + s], e, s), l === ve && (l = this._$AH[s]), a || (a = !Le(l) || l !== this._$AH[s]), l === _ ? t = _ : t !== _ && (t += (l ?? "") + o[s + 1]), this._$AH[s] = l;
    }
    a && !n && this.j(t);
  }
  j(t) {
    t === _ ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class aa extends Ei {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === _ ? void 0 : t;
  }
}
class sa extends Ei {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== _);
  }
}
class ra extends Ei {
  constructor(t, e, i, n, o) {
    super(t, e, i, n, o), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = ye(this, t, e, 0) ?? _) === ve) return;
    const i = this._$AH, n = t === _ && i !== _ || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, o = t !== _ && (i === _ || n);
    n && this.element.removeEventListener(this.name, this, i), o && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var e;
    typeof this._$AH == "function" ? this._$AH.call(((e = this.options) == null ? void 0 : e.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class ca {
  constructor(t, e, i) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    ye(this, t);
  }
}
const Hi = He.litHtmlPolyfillSupport;
Hi == null || Hi(Be, je), (He.litHtmlVersions ?? (He.litHtmlVersions = [])).push("3.3.3");
const la = (r, t, e) => {
  const i = (e == null ? void 0 : e.renderBefore) ?? t;
  let n = i._$litPart$;
  if (n === void 0) {
    const o = (e == null ? void 0 : e.renderBefore) ?? null;
    i._$litPart$ = n = new je(t.insertBefore(Fe(), o), o, void 0, e ?? {});
  }
  return n._$AI(r), n;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const he = globalThis;
class st extends _e {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var e;
    const t = super.createRenderRoot();
    return (e = this.renderOptions).renderBefore ?? (e.renderBefore = t.firstChild), t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = la(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), (t = this._$Do) == null || t.setConnected(!0);
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this._$Do) == null || t.setConnected(!1);
  }
  render() {
    return ve;
  }
}
var vo;
st._$litElement$ = !0, st.finalized = !0, (vo = he.litElementHydrateSupport) == null || vo.call(he, { LitElement: st });
const Fi = he.litElementPolyfillSupport;
Fi == null || Fi({ LitElement: st });
(he.litElementVersions ?? (he.litElementVersions = [])).push("4.2.2");
const At = dt`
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
function Lt(r, t) {
  r.dispatchEvent(
    new CustomEvent("hass-more-info", {
      bubbles: !0,
      composed: !0,
      detail: { entityId: t }
    })
  );
}
function da(r) {
  const t = r == null ? void 0 : r.trim();
  if (!t) return;
  let e = t;
  e.startsWith("/") || (e = `/${window.location.pathname.split("/").filter(Boolean)[0] || "lovelace"}/${e}`), history.pushState(null, "", e), window.dispatchEvent(new CustomEvent("location-changed", { bubbles: !0, composed: !0 }));
}
const $ = {
  amber: { hex: "#F59E0B", bg: "rgba(245, 158, 11, 0.18)", border: "rgba(245, 158, 11, 0.40)" },
  blue: { hex: "#60A5FA", bg: "rgba(96, 165, 250, 0.18)", border: "rgba(96, 165, 250, 0.45)" },
  cyan: { hex: "#38BDF8", bg: "rgba(56, 189, 248, 0.18)", border: "rgba(56, 189, 248, 0.45)" },
  green: { hex: "#34D399", bg: "rgba(52, 211, 153, 0.16)", border: "rgba(52, 211, 153, 0.40)" },
  red: { hex: "#F87171", bg: "rgba(248, 113, 113, 0.18)", border: "rgba(248, 113, 113, 0.45)" }
};
function It(r) {
  return Math.min(255, Math.max(0, Math.round(r)));
}
function at(r, t) {
  if (Array.isArray(r) && r.length >= 3) {
    const [e, i, n] = r.map(Number);
    if (![e, i, n].some(Number.isNaN))
      return [It(e), It(i), It(n)];
  }
  if (typeof r == "string") {
    const e = r.trim(), i = /^#([0-9a-f]{3})$/i.exec(e);
    if (i) {
      const [a, c, s] = i[1].split("").map((l) => parseInt(l + l, 16));
      return [a, c, s];
    }
    const n = /^#([0-9a-f]{6})$/i.exec(e);
    if (n) {
      const a = n[1];
      return [
        parseInt(a.slice(0, 2), 16),
        parseInt(a.slice(2, 4), 16),
        parseInt(a.slice(4, 6), 16)
      ];
    }
    const o = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(e);
    if (o)
      return [
        It(Number(o[1])),
        It(Number(o[2])),
        It(Number(o[3]))
      ];
  }
  return t;
}
function G([r, t, e]) {
  const i = (n) => It(n).toString(16).padStart(2, "0");
  return `#${i(r)}${i(t)}${i(e)}`;
}
function u([r, t, e], i) {
  return `rgba(${It(r)}, ${It(t)}, ${It(e)}, ${i})`;
}
function me(r, t, e) {
  const i = Math.min(1, Math.max(0, e));
  return [
    It(r[0] + (t[0] - r[0]) * i),
    It(r[1] + (t[1] - r[1]) * i),
    It(r[2] + (t[2] - r[2]) * i)
  ];
}
function Xt(r, t = 16) {
  const e = Math.min(100, Math.max(0, r)), n = t / 2 - t * e / 100;
  return n >= 0 ? `calc(${e.toFixed(2)}% + ${n.toFixed(2)}px)` : `calc(${e.toFixed(2)}% - ${Math.abs(n).toFixed(2)}px)`;
}
function Ie(r) {
  const t = Math.min(100, Math.max(0, r));
  return `--mm-bubble-left:${t.toFixed(2)}%;--mm-bubble-x:-${t.toFixed(2)}%;`;
}
function qn(r, t) {
  const e = t || G(r);
  return `border-color:${u(r, 0.42)};background:color-mix(in srgb, ${e} 6%, var(--mm-bg));box-shadow:0 0 18px ${u(r, 0.16)};`;
}
function U(r) {
  return `color-mix(in srgb, ${r} 82%, var(--mm-text))`;
}
function L(r, t = "light") {
  r.dispatchEvent(
    new CustomEvent("haptic", {
      bubbles: !0,
      composed: !0,
      detail: t
    })
  );
}
function Yn(r) {
  if (!r) return "";
  const t = Date.parse(r);
  if (Number.isNaN(t)) return "";
  const e = Math.max(0, Math.floor((Date.now() - t) / 1e3));
  if (e < 10) return "Just now";
  if (e < 60) return `${e}s ago`;
  const i = Math.floor(e / 60);
  if (i < 60) return `${i}m ago`;
  const n = Math.floor(i / 60);
  return n < 24 ? `${n}h ago` : `${Math.floor(n / 24)}d ago`;
}
function Kt(r, t, e) {
  return t === "none" ? "" : t === "last-changed" ? Yn(r == null ? void 0 : r.last_changed) || e : t === "last-updated" && Yn(r == null ? void 0 : r.last_updated) || e;
}
function Co(r, t) {
  const e = t.split(".")[0], i = r.states[t];
  if (e === "lock") {
    const n = (i == null ? void 0 : i.state) === "locked" ? "unlock" : "lock";
    return r.callService("lock", n, { entity_id: t });
  }
  if (e === "cover")
    return r.callService("cover", "toggle", { entity_id: t });
  if (e === "vacuum") {
    const n = (i == null ? void 0 : i.state) === "cleaning" || (i == null ? void 0 : i.state) === "returning";
    return r.callService("vacuum", n ? "return_to_base" : "start", {
      entity_id: t
    });
  }
  if (e === "scene" || e === "script")
    return r.callService(e, "turn_on", { entity_id: t });
  if (e === "button" || e === "input_button")
    return r.callService(e, "press", { entity_id: t });
  if (e === "climate" || e === "water_heater") {
    const n = !i || i.state === "off";
    return r.callService(e, n ? "turn_on" : "turn_off", {
      entity_id: t
    });
  }
  return ["light", "switch", "fan", "input_boolean", "media_player"].includes(e) ? r.callService(e, "toggle", { entity_id: t }) : r.callService("homeassistant", "toggle", { entity_id: t });
}
function M(r, t, e, i, n = "light", o) {
  const a = e;
  if (!a || a.action === "none") return;
  const c = a.entity || i, s = () => {
    var l, h;
    switch (a.action) {
      case "more-info":
        c && (L(r, n), Lt(r, c));
        break;
      case "toggle":
        if (c) {
          L(r, n);
          try {
            const m = Co(t, c);
            o != null && o.onServiceResult ? o.onServiceResult(m) : m && typeof m.catch == "function" && m.catch(() => L(r, "warning"));
          } catch {
            (l = o == null ? void 0 : o.onError) == null || l.call(o), L(r, "warning");
          }
        }
        break;
      case "navigate":
        a.navigation_path && (L(r, n), da(a.navigation_path));
        break;
      case "url":
        a.url_path && (L(r, n), window.open(a.url_path, "_blank", "noopener"));
        break;
      case "call-service":
      case "perform-action": {
        const m = a.perform_action || a.service;
        if (!m || !m.includes(".")) break;
        const [p, g] = m.split(".", 2), f = !!(a.target && Object.keys(a.target).length > 0), v = {
          ...a.service_data || {},
          ...a.data || {}
        };
        !f && !v.entity_id && c && (v.entity_id = c), L(r, n);
        try {
          const y = f ? t.callService(p, g, v, a.target) : t.callService(p, g, v);
          o != null && o.onServiceResult ? o.onServiceResult(y) : y && typeof y.catch == "function" && y.catch(() => L(r, "warning"));
        } catch {
          (h = o == null ? void 0 : o.onError) == null || h.call(o), L(r, "warning");
        }
        break;
      }
    }
  };
  if (a.confirmation) {
    const l = typeof a.confirmation == "object" && a.confirmation.text ? a.confirmation.text : "Are you sure you want to perform this action?";
    if (o != null && o.onConfirm) {
      o.onConfirm(l, s);
      return;
    }
    if (!window.confirm(l)) return;
  }
  s();
}
function b(r) {
  return !!(r && r.action && r.action !== "none");
}
class St {
  constructor(t) {
    this._opts = t, this._holdTimer = null, this._tapTimer = null, this._startX = 0, this._startY = 0, this._held = !1, this._ignoreNextClick = !1, this._tapCount = 0, this.onPointerDown = (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      this._held = !1, this._startX = e.clientX, this._startY = e.clientY, this._holdTimer !== null && window.clearTimeout(this._holdTimer), !!(this._opts.onHold && (!this._opts.hasHold || this._opts.hasHold())) && (this._holdTimer = window.setTimeout(() => {
        var n, o;
        this._holdTimer = null, this._held = !0, this._ignoreNextClick = !0, this._tapCount = 0, this._tapTimer !== null && (window.clearTimeout(this._tapTimer), this._tapTimer = null), (o = (n = this._opts).onHold) == null || o.call(n);
      }, 500));
    }, this.onPointerMove = (e) => {
      this._holdTimer !== null && Math.hypot(e.clientX - this._startX, e.clientY - this._startY) > 10 && (window.clearTimeout(this._holdTimer), this._holdTimer = null);
    }, this.onPointerCancel = () => {
      this._holdTimer !== null && (window.clearTimeout(this._holdTimer), this._holdTimer = null);
    }, this.onPointerUp = () => {
      this._holdTimer !== null && (window.clearTimeout(this._holdTimer), this._holdTimer = null);
    }, this.onClick = (e) => {
      var o, a, c, s;
      if (this._ignoreNextClick || this._held) {
        this._ignoreNextClick = !1, this._held = !1, e.stopPropagation();
        return;
      }
      const i = this._opts.hasTap ? this._opts.hasTap() : !0, n = !!(this._opts.onDoubleTap && ((a = (o = this._opts).hasDoubleTap) != null && a.call(o)));
      if (!(!i && !n)) {
        if (!n) {
          this._opts.onTap();
          return;
        }
        this._tapCount += 1, this._tapCount === 1 ? this._tapTimer = window.setTimeout(() => {
          this._tapTimer = null, this._tapCount = 0, i && this._opts.onTap();
        }, 240) : this._tapCount >= 2 && (this._tapTimer !== null && (window.clearTimeout(this._tapTimer), this._tapTimer = null), this._tapCount = 0, (s = (c = this._opts).onDoubleTap) == null || s.call(c));
      }
    }, this.onContextMenu = (e) => {
      var n, o;
      this._opts.onHold && (!this._opts.hasHold || this._opts.hasHold()) && (e.preventDefault(), this._holdTimer !== null && (window.clearTimeout(this._holdTimer), this._holdTimer = null), (o = (n = this._opts).onHold) == null || o.call(n));
    }, this.onKeyDown = (e) => {
      (!this._opts.hasTap || this._opts.hasTap()) && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), this._opts.onTap());
    };
  }
  clear() {
    this._holdTimer !== null && (window.clearTimeout(this._holdTimer), this._holdTimer = null), this._tapTimer !== null && (window.clearTimeout(this._tapTimer), this._tapTimer = null);
  }
}
function jt(r, t = "Entity not found") {
  const e = r || "No entity configured";
  return d`
    <div class="mm-missing" role="status" aria-live="polite" title=${e}>
      <div class="mm-missing-icon">
        <ha-icon icon="mdi:help-circle-outline"></ha-icon>
      </div>
      <div class="mm-missing-text">
        <div class="mm-missing-title">${t}</div>
        <div class="mm-missing-id">${e}</div>
      </div>
    </div>
  `;
}
class Tt {
  constructor(t) {
    this._host = t, this.pending = !1, this.error = !1, this.confirmPrompt = null, this._pendingCount = 0, this._errorTimer = null, this._pendingTimer = null, this.requestConfirm = (e, i) => {
      L(this._host, "warning"), this.confirmPrompt = { text: e, onConfirm: i }, this._host.requestUpdate();
    }, this.cancelConfirm = (e) => {
      e == null || e.stopPropagation(), this.confirmPrompt = null, this._host.requestUpdate();
    }, this.acceptConfirm = (e) => {
      e == null || e.stopPropagation();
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
      onServiceResult: (t) => this.track(t),
      onError: () => this.triggerError()
    };
  }
  track(t) {
    !t || typeof t.then != "function" || (this._pendingCount += 1, this._pendingTimer === null && (this._pendingTimer = window.setTimeout(() => {
      this._pendingTimer = null, this._pendingCount > 0 && (this.pending = !0, this._host.requestUpdate());
    }, 80)), t.then(
      () => this._finishPending(),
      () => {
        this._finishPending(), this.triggerError();
      }
    ));
  }
  _finishPending() {
    this._pendingCount = Math.max(0, this._pendingCount - 1), this._pendingCount === 0 && (this._pendingTimer !== null && (window.clearTimeout(this._pendingTimer), this._pendingTimer = null), this.pending && (this.pending = !1, this._host.requestUpdate()));
  }
  run(t) {
    try {
      const e = t();
      this.track(e);
    } catch {
      this.triggerError();
    }
  }
  callService(t, e, i, n, o) {
    o && L(this._host, o), this.run(() => t.callService(e, i, n));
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
        @pointerdown=${(t) => t.stopPropagation()}
        @click=${(t) => t.stopPropagation()}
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
class xe {
  constructor(t) {
    this._host = t, this.value = null, this._entityRef = null, this._timer = null;
  }
  set(t, e, i = 1500) {
    this.value = t, this._entityRef = e, this._timer !== null && window.clearTimeout(this._timer), this._timer = window.setTimeout(() => {
      this._timer = null, this.rollback();
    }, i), this._host.requestUpdate();
  }
  reconcile(t, e = !1) {
    this.value !== null && t !== this._entityRef && (this._timer !== null && (window.clearTimeout(this._timer), this._timer = null), this.value = null, this._entityRef = null, e && this._host.requestUpdate());
  }
  rollback() {
    this._timer !== null && (window.clearTimeout(this._timer), this._timer = null), this.value !== null && (this.value = null, this._entityRef = null, this._host.requestUpdate());
  }
  clear() {
    this._timer !== null && (window.clearTimeout(this._timer), this._timer = null);
  }
  run(t, e, i, n) {
    this.set(t, e);
    try {
      const o = n();
      o && typeof o.catch == "function" && o.catch(() => {
        this.rollback();
      }), i.track(o);
    } catch {
      this.rollback(), i.triggerError();
    }
  }
  callService(t, e, i, n, o, a, c, s) {
    s && L(this._host, s), this.run(
      t,
      e,
      i,
      () => n.callService(o, a, c)
    );
  }
}
class Vt {
  constructor(t, e = 3e4) {
    this._host = t, this._intervalMs = e, this._timer = null;
  }
  sync(t) {
    (t === !0 || t === "last-changed" || t === "last-updated") && this._host.isConnected ? this._timer === null && (this._timer = window.setInterval(
      () => this._host.requestUpdate(),
      this._intervalMs
    )) : this.clear();
  }
  clear() {
    this._timer !== null && (window.clearInterval(this._timer), this._timer = null);
  }
}
const Pi = /* @__PURE__ */ new Set([
  "moisture",
  "smoke",
  "gas",
  "safety",
  "problem",
  "tamper"
]), Cn = /* @__PURE__ */ new Set([
  "door",
  "window",
  "garage_door",
  "opening"
]), An = /* @__PURE__ */ new Set([
  "motion",
  "occupancy",
  "presence"
]);
function oe(r) {
  return !r || r.state === "unavailable" || r.state === "unknown";
}
function qi(r) {
  return !oe(r) && r.state !== "" && !Number.isNaN(Number(r.state));
}
function Ao(r) {
  return r.replace(/_/g, " ").replace(/^\w/, (t) => t.toUpperCase());
}
function gt(r, t) {
  customElements.get(r) || customElements.define(r, t);
}
function Eo(r, t, e, i) {
  return r.callWS({
    type: "history/history_during_period",
    start_time: e.toISOString(),
    end_time: i.toISOString(),
    entity_ids: t,
    minimal_response: !0,
    no_attributes: !0,
    significant_changes_only: !1
  });
}
function ha(r, t = 24) {
  return r.length <= t ? r : t <= 1 ? [r[r.length - 1]] : Array.from(
    { length: t },
    (e, i) => r[Math.round(i / (t - 1) * (r.length - 1))]
  );
}
class Po {
  constructor(t) {
    this._host = t, this.points = [], this.loading = !1, this._lastFetch = 0, this._fetchSeq = 0;
  }
  reset() {
    this._lastFetch = 0, this._lastEntityId = void 0, this._fetchSeq += 1, this.points = [], this.loading = !1;
  }
  async maybeFetch(t, e, i, n) {
    if (!e) return;
    this._lastEntityId !== e && (this._lastEntityId = e, this._lastFetch = 0, this.points = []);
    const o = t.states[e];
    if (oe(o) || n != null && n.requireNumeric && !qi(o)) return;
    const a = (n == null ? void 0 : n.ttlMs) ?? 3e5;
    if (Date.now() - this._lastFetch <= a) return;
    const c = ++this._fetchSeq;
    this._lastFetch = Date.now(), this.points.length === 0 && !this.loading && (this.loading = !0, this._host.requestUpdate());
    const l = (n == null ? void 0 : n.minHours) ?? 1, h = (n == null ? void 0 : n.maxHours) ?? 72, m = Math.min(h, Math.max(l, Number(i) || 12)), p = /* @__PURE__ */ new Date(), g = new Date(p.getTime() - m * 3600 * 1e3), f = (n == null ? void 0 : n.maxPoints) ?? 24;
    try {
      const v = await Eo(t, [e], g, p);
      if (c !== this._fetchSeq || this._lastEntityId !== e) return;
      const y = v == null ? void 0 : v[e];
      if (!y) {
        this.points = [];
        return;
      }
      const S = y.map((x) => Number(x.s ?? x.state)).filter((x) => !Number.isNaN(x));
      this.points = ha(S, f);
    } catch {
    } finally {
      c === this._fetchSeq && (this.loading = !1, this._host.requestUpdate());
    }
  }
}
const Xe = [52, 211, 153], ge = [245, 158, 11], Ee = [248, 113, 113], Xn = [96, 165, 250], Yi = [56, 189, 248];
function si(r, t = Yi) {
  if (typeof r == "string") {
    const e = r.trim().toLowerCase();
    if ($[e])
      return at($[e].hex, t);
  }
  return at(r, t);
}
function kt(r, t) {
  return {
    rgb: r,
    hex: G(r),
    bg: u(r, 0.18),
    border: u(r, 0.45),
    level: t
  };
}
function Ve(r, t, e = !0) {
  var a;
  if (!r || r.state === "unavailable" || r.state === "unknown") return null;
  const i = Number(r.state);
  if (Number.isNaN(i)) return null;
  if (Array.isArray(t) && t.length > 0) {
    const c = [...t].filter((s) => typeof s.value == "number" && !Number.isNaN(s.value)).sort((s, l) => s.value - l.value);
    if (c.length > 0) {
      let s = c[0];
      for (const p of c)
        i >= p.value && (s = p);
      const l = si(s.color, Yi), h = G(l).toLowerCase();
      return kt(l, h === "#f87171" || h === "#ef4444" ? "critical" : h === "#f59e0b" || h === "#fbbf24" ? "warning" : "normal");
    }
  }
  if (!e) return null;
  const n = String(((a = r.attributes) == null ? void 0 : a.device_class) || "").toLowerCase(), o = r.entity_id.toLowerCase();
  return n === "battery" || o.includes("battery") || o.includes("charge_level") ? i <= 20 ? kt(Ee, "critical") : i <= 40 ? kt(ge, "warning") : kt(Xe, "normal") : n === "carbon_dioxide" || o.includes("co2") ? i >= 1200 ? kt(Ee, "critical") : i >= 800 ? kt(ge, "warning") : kt(Xe, "normal") : n === "pm25" || o.includes("pm25") || o.includes("pm2_5") ? i >= 35 ? kt(Ee, "critical") : i >= 12 ? kt(ge, "warning") : kt(Xe, "normal") : n === "volatile_organic_compounds" || n === "volatile_organic_compounds_parts" || o.includes("tvoc") ? i >= 500 ? kt(Ee, "critical") : i >= 250 ? kt(ge, "warning") : kt(Xe, "normal") : n === "temperature" ? i <= 18 ? kt(Xn, "cool") : i <= 22 ? kt(Yi, "normal") : i <= 26 ? kt(ge, "warm") : kt(Ee, "critical") : n === "humidity" ? i < 30 || i > 65 ? kt(ge, "warning") : kt(Xn, "normal") : null;
}
function Mo(r, t, e, i = 4) {
  if (r.length < 2) return "";
  const n = Math.min(...r), a = Math.max(...r) - n || 1, c = Math.max(1, e - i * 2), s = r.map((m, p) => ({
    x: p / (r.length - 1) * t,
    y: e - i - (m - n) / a * c
  }));
  let l = `M ${s[0].x.toFixed(1)} ${s[0].y.toFixed(1)}`;
  for (let m = 0; m < s.length - 1; m++) {
    const p = (s[m].x + s[m + 1].x) / 2, g = (s[m].y + s[m + 1].y) / 2;
    l += ` Q ${s[m].x.toFixed(1)} ${s[m].y.toFixed(1)}, ${p.toFixed(1)} ${g.toFixed(1)}`;
  }
  const h = s[s.length - 1];
  return `${l} T ${h.x.toFixed(1)} ${h.y.toFixed(1)}`;
}
const Wt = [
  { value: "amber", label: "Amber" },
  { value: "blue", label: "Blue" },
  { value: "cyan", label: "Cyan" },
  { value: "green", label: "Green" },
  { value: "red", label: "Red" }
], Gt = [
  { value: "state", label: "State" },
  { value: "last-changed", label: "Last Changed" },
  { value: "last-updated", label: "Last Updated" },
  { value: "none", label: "None" }
];
function R(...r) {
  return { type: "grid", name: "", flatten: !0, schema: r };
}
function Y(r, t, e) {
  return { type: "expandable", name: "", title: r, icon: t, flatten: !0, schema: e };
}
function Et(r = []) {
  return Y("Interactions", "mdi:gesture-tap", [
    ...r,
    { name: "tap_action", selector: { ui_action: {} } },
    { name: "hold_action", selector: { ui_action: {} } },
    { name: "double_tap_action", selector: { ui_action: {} } }
  ]);
}
const ma = {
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
}, ua = {
  auto_color: "Automatically tints numeric sensors by device class (battery, CO₂, temp, humidity).",
  read_only: "Display-only mode: disables slider and buttons so they only indicate state.",
  secondary_info: "Choose what appears in the subtitle line.",
  tap_action: "Overrides the default tap behavior.",
  hold_action: "Triggered on long-press (500ms) or right-click.",
  double_tap_action: "Triggered on a quick double-tap."
};
function Pt(r) {
  return (t) => (r == null ? void 0 : r[t.name]) ?? ma[t.name] ?? t.name;
}
function Mt(r) {
  return (t) => (r == null ? void 0 : r[t.name]) ?? ua[t.name];
}
function En(r, t) {
  r.dispatchEvent(
    new CustomEvent("config-changed", {
      detail: { config: t },
      bubbles: !0,
      composed: !0
    })
  );
}
function No(r) {
  if (typeof r == "string") {
    const t = r.trim();
    return t ? { entity: t } : null;
  }
  if (r && typeof r == "object" && typeof r.entity == "string") {
    const t = r.entity.trim();
    if (!t) return null;
    const e = typeof r.icon == "string" ? r.icon.trim() : "", i = { entity: t };
    return e && (i.icon = e), r.show_when_inactive === !0 && (i.show_when_inactive = !0), i;
  }
  return null;
}
function pa(r) {
  var i;
  const t = r.entity.trim(), e = (i = r.icon) == null ? void 0 : i.trim();
  return e || r.show_when_inactive === !0 ? {
    entity: t,
    ...e ? { icon: e } : {},
    ...r.show_when_inactive === !0 ? { show_when_inactive: !0 } : {}
  } : t;
}
const ga = /* @__PURE__ */ new Set([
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
function fa(r, t) {
  var i;
  const e = r.split(".")[0];
  if (ga.has(e)) return !0;
  if (e === "binary_sensor") {
    const n = String(((i = t.attributes) == null ? void 0 : i.device_class) || "").toLowerCase();
    return Pi.has(n) || Cn.has(n) || An.has(n) || n === "running";
  }
  return !1;
}
function Wn(r, t) {
  var i;
  const e = r.split(".")[0];
  if (e === "lock" || e === "alarm_control_panel") return 0;
  if (e === "binary_sensor") {
    const n = String(((i = t.attributes) == null ? void 0 : i.device_class) || "").toLowerCase();
    return Pi.has(n) ? 0 : 4;
  }
  return e === "climate" || e === "water_heater" ? 1 : e === "light" ? 2 : 3;
}
const _a = /* @__PURE__ */ new Set([
  "on",
  "open",
  "unlocked",
  "active",
  "heating",
  "cooling",
  "heat",
  "cool"
]);
function ba(r, t) {
  switch (r.split(".")[0]) {
    case "light":
      return "mdi:lightbulb";
    case "climate":
      return "mdi:thermostat";
    case "lock":
      return t === "locked" ? "mdi:lock" : "mdi:lock-open-variant";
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
const li = class li extends st {
  constructor() {
    super(...arguments), this._ticker = new Vt(this), this._sparkline = new Po(this), this._feedback = new Tt(this), this._gesture = new St({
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
        var t;
        return b((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return b((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    });
  }
  _hasCardTap() {
    var t, e, i;
    return b((t = this._config) == null ? void 0 : t.tap_action) || !!((i = (e = this._config) == null ? void 0 : e.navigation_path) != null && i.trim());
  }
  _hasCardAction() {
    var t, e;
    return this._hasCardTap() || b((t = this._config) == null ? void 0 : t.hold_action) || b((e = this._config) == null ? void 0 : e.double_tap_action);
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), this._ticker.sync((t = this._config) == null ? void 0 : t.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._ticker.clear();
  }
  _resolveAreaData(t) {
    var g, f, v, y, S, x, w, A, E, H;
    const e = t ?? this._config, i = ((g = e == null ? void 0 : e.area_id) == null ? void 0 : g.trim()) || "", n = i && this.hass ? (f = this.hass.areas) == null ? void 0 : f[i] : void 0, o = ((v = e == null ? void 0 : e.name) == null ? void 0 : v.trim()) || (n == null ? void 0 : n.name) || i || "", a = ((y = e == null ? void 0 : e.icon) == null ? void 0 : y.trim()) || ((S = n == null ? void 0 : n.icon) == null ? void 0 : S.trim()) || "mdi:home", c = ((x = e == null ? void 0 : e.status_entity) == null ? void 0 : x.trim()) || void 0, s = ((e == null ? void 0 : e.badges) ?? []).map(No).filter((B) => !!B);
    let l = ((w = e == null ? void 0 : e.temperature_entity) == null ? void 0 : w.trim()) || void 0, h = ((A = e == null ? void 0 : e.humidity_entity) == null ? void 0 : A.trim()) || void 0, m = s, p = !1;
    if (i && this.hass) {
      const B = new Set(
        ((e == null ? void 0 : e.exclude_entities) ?? []).map((C) => typeof C == "string" ? C.trim() : "").filter(Boolean)
      ), z = [];
      for (const C of Object.values(this.hass.entities ?? {})) {
        if (!(C != null && C.entity_id) || B.has(C.entity_id) || C.hidden || C.disabled || C.entity_category === "diagnostic" || C.entity_category === "config" || (C.area_id || (C.device_id ? (H = (E = this.hass.devices) == null ? void 0 : E[C.device_id]) == null ? void 0 : H.area_id : null)) !== i) continue;
        const I = this.hass.states[C.entity_id];
        I && z.push({ id: C.entity_id, state: I });
      }
      const j = (C) => {
        const D = z.filter(
          (I) => {
            var q;
            return I.id.startsWith("sensor.") && String(((q = I.state.attributes) == null ? void 0 : q.device_class) || "").toLowerCase() === C;
          }
        );
        if (D.length !== 0)
          return D.sort((I, q) => {
            const P = qi(I.state) ? 0 : 1, F = qi(q.state) ? 0 : 1;
            return P - F || I.id.localeCompare(q.id);
          }), D[0].id;
      };
      l || (l = j("temperature")), h || (h = j("humidity")), s.length === 0 && (p = !0, m = z.filter((C) => C.id !== c && fa(C.id, C.state)).sort(
        (C, D) => Wn(C.id, C.state) - Wn(D.id, D.state) || C.id.localeCompare(D.id)
      ).map((C) => ({ entity: C.id })));
    }
    return {
      areaId: i,
      name: o,
      icon: a,
      temperatureEntity: l,
      humidityEntity: h,
      statusEntity: c,
      badges: m,
      autoBadges: p
    };
  }
  _resolveSparkEntityId(t, e) {
    var o, a;
    const i = t ?? this._config;
    if (!i) return;
    const n = (o = i.sparkline_entity) == null ? void 0 : o.trim();
    if (n) return n;
    if (e) return e.temperatureEntity || e.humidityEntity;
    if (i.temperature_entity || i.humidity_entity)
      return i.temperature_entity || i.humidity_entity;
    if (this.hass && ((a = i.area_id) != null && a.trim())) {
      const c = this._resolveAreaData(i);
      return c.temperatureEntity || c.humidityEntity;
    }
  }
  setConfig(t) {
    var h, m, p, g, f, v, y;
    if (!((h = t.name) != null && h.trim()) && !((m = t.area_id) != null && m.trim()))
      throw new Error("You need to define a room name or area_id");
    const e = this._resolveSparkEntityId(this._config), i = ((g = (p = this._config) == null ? void 0 : p.area_id) == null ? void 0 : g.trim()) || "", n = ((f = this._config) == null ? void 0 : f.sparkline_hours) ?? 12, o = !!((v = this._config) != null && v.show_sparkline);
    this._config = {
      layout: "vertical",
      show_sparkline: !1,
      sparkline_hours: 12,
      ...t
    };
    const a = this._resolveSparkEntityId(this._config), c = ((y = this._config.area_id) == null ? void 0 : y.trim()) || "", s = this._config.sparkline_hours ?? 12, l = !!this._config.show_sparkline;
    (e !== a || i !== c || n !== s || !o && l) && this._sparkline.reset(), this._ticker.sync(this._config.secondary_info);
  }
  updated() {
    var e;
    if (!this.hass || !((e = this._config) != null && e.show_sparkline)) return;
    const t = this._resolveSparkEntityId();
    t && this._sparkline.maybeFetch(
      this.hass,
      t,
      this._config.sparkline_hours ?? 12,
      { requireNumeric: !0, minHours: 1, maxHours: 72 }
    );
  }
  _resolveSparkColor(t, e) {
    var n, o;
    const i = (n = this._config.sparkline_color) == null ? void 0 : n.trim();
    if (i) {
      const a = i.toLowerCase();
      return a in $ ? $[a].hex : G(at(i, [245, 158, 11]));
    }
    if (t) {
      const a = Ve(t, void 0, !0);
      if (a) return a.hex;
      const c = String(((o = t.attributes) == null ? void 0 : o.device_class) || "").toLowerCase();
      if (c === "temperature") return $.amber.hex;
      if (c === "humidity") return $.blue.hex;
    }
    return e || $.cyan.hex;
  }
  _renderSparkBg(t, e) {
    const i = `${t} L 200 40 L 0 40 Z`;
    return d`
      <div class="spark-bg" aria-hidden="true">
        <svg viewBox="0 0 200 40" preserveAspectRatio="none">
          ${Ue`
            <defs>
              <linearGradient id="mm-room-spark-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="${e}" stop-opacity="0.24"></stop>
                <stop offset="100%" stop-color="${e}" stop-opacity="0.02"></stop>
              </linearGradient>
            </defs>
            <path d=${i} fill="url(#mm-room-spark-grad)"></path>
            <path
              d=${t}
              fill="none"
              stroke=${e}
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
    var t;
    return ((t = this._config) == null ? void 0 : t.layout) === "horizontal" ? { columns: 12, rows: "auto", min_columns: 6 } : { columns: 6, rows: 3, min_columns: 6, min_rows: 2 };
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
    var e;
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
    const t = (e = this._config.navigation_path) == null ? void 0 : e.trim();
    t && M(
      this,
      this.hass,
      { action: "navigate", navigation_path: t },
      this._config.status_entity,
      "light",
      this._feedback.actionCallbacks
    );
  }
  _onIconClick(t) {
    !this.hass || !this._config || !b(this._config.icon_tap_action) || (t.stopPropagation(), M(
      this,
      this.hass,
      this._config.icon_tap_action,
      this._config.status_entity,
      "light",
      this._feedback.actionCallbacks
    ));
  }
  _renderBadges(t) {
    const e = t.badges;
    if (e.length === 0) return "";
    const i = e.map((a) => {
      const c = this.hass.states[a.entity], s = (c == null ? void 0 : c.state) ?? "unavailable", l = this._describeEntityStatus(a.entity), h = !c || !l || l.unavailable, m = !h && l.active;
      return { badge: a, ent: c, s, visual: l, isUnavailable: h, isActive: m };
    }), o = (this._config.active_only_badges !== void 0 ? this._config.active_only_badges === !0 : t.autoBadges) ? i.filter((a) => a.isActive || a.badge.show_when_inactive === !0) : i;
    return o.length === 0 ? "" : d`
      <div class="badges-row">
        ${o.map(({ badge: a, ent: c, s, visual: l, isUnavailable: h, isActive: m }) => {
      const p = a.icon || (c == null ? void 0 : c.attributes.icon) || ba(a.entity, s), g = m && (l != null && l.color) ? `background:${l.bg};color:${l.color};border-color:${l.border};box-shadow:0 0 10px ${l.bg};` : "", f = c != null && c.attributes.friendly_name ? `${c.attributes.friendly_name}: ${s}` : a.entity;
      return d`
            <span
              class="mini-badge ${h ? "unavailable" : ""}"
              style=${g}
              title=${f}
              aria-label=${f}
            >
              <ha-icon .icon=${p}></ha-icon>
            </span>
          `;
    })}
      </div>
    `;
  }
  _getStatusDeviceName(t, e) {
    var a, c;
    const i = (a = this.hass.entities) == null ? void 0 : a[t], n = i != null && i.device_id ? (c = this.hass.devices) == null ? void 0 : c[i.device_id] : void 0;
    return ((n == null ? void 0 : n.name_by_user) || (n == null ? void 0 : n.name) || (i == null ? void 0 : i.name) || e.attributes.friendly_name || "").trim();
  }
  _describeEntityStatus(t) {
    var h, m;
    const e = this.hass.states[t];
    if (!e) return null;
    const i = t.split(".")[0], n = e.state, o = this._getStatusDeviceName(t, e), a = (p) => o ? `${o}: ${p}` : p, c = (p, g = !1) => ({
      entityId: t,
      label: p,
      color: "",
      bg: "",
      border: "",
      active: !1,
      critical: !1,
      unavailable: g
    }), s = (p, g, f = !1) => ({
      entityId: t,
      label: p,
      color: g.hex,
      bg: g.bg,
      border: g.border,
      active: !0,
      critical: f,
      unavailable: !1
    });
    if (n === "unavailable" || n === "unknown")
      return c(a("Unavailable"), !0);
    const l = Ao(n);
    if (i === "climate") {
      if (n === "off") return c(a("Off"));
      if (n === "fan_only") return s(a("Fan"), $.cyan);
      if (n === "dry") return s(a("Drying"), $.cyan);
      const p = String(((h = e.attributes) == null ? void 0 : h.hvac_action) ?? "").toLowerCase();
      if (p === "heating") return s(a("Heating"), $.amber);
      if (p === "preheating") return s(a("Preheating"), $.amber);
      if (p === "cooling") return s(a("Cooling"), $.blue);
      if (p === "drying") return s(a("Drying"), $.cyan);
      if (p === "fan") return s(a("Fan"), $.cyan);
      if (p === "defrosting") return s(a("Defrosting"), $.cyan);
      if (p === "idle") return c(a("Idle"));
      if (p === "off") return c(a("Off"));
      const g = String(((m = e.attributes) == null ? void 0 : m.hvac_mode) ?? "").toLowerCase();
      return g === "heat" ? s(a("Heating"), $.amber) : g === "cool" ? s(a("Cooling"), $.blue) : g === "dry" ? s(a("Drying"), $.cyan) : g === "fan_only" ? s(a("Fan"), $.cyan) : g === "auto" || g === "heat_cool" ? s(a("Auto"), $.cyan) : n === "heat" ? s(a("Heating"), $.amber) : n === "cool" ? s(a("Cooling"), $.blue) : s(a(n === "heat_cool" || n === "auto" ? "Auto" : l), $.cyan);
    }
    if (i === "lock")
      return n === "locked" ? c(a("Locked")) : s(a(n === "unlocked" ? "Unlocked" : l), $.red, !0);
    if (i === "alarm_control_panel")
      return n === "disarmed" ? c(a("Disarmed")) : n === "triggered" ? s(a("Triggered"), $.red, !0) : s(a(l), $.amber);
    if (i === "light")
      return n === "on" ? s(o ? `${o}: On` : "Lights On", $.amber) : c(o ? `${o}: Off` : "Lights Off");
    if (i === "binary_sensor") {
      if (n !== "on") return c(a("Idle"));
      const p = String(e.attributes.device_class || "").toLowerCase();
      if (Pi.has(p)) {
        const g = p.replace(/_/g, " ").replace(/^\w/, (f) => f.toUpperCase());
        return s(a(g || "Alert"), $.red, !0);
      }
      return Cn.has(p) ? s(a("Open"), $.amber) : An.has(p) ? s(a(p === "occupancy" ? "Occupied" : "Motion"), $.cyan) : s(a(p === "running" ? "Running" : "Active"), $.cyan);
    }
    if (i === "water_heater") {
      const p = e.attributes.current_temperature, f = p != null && p !== "" && !Number.isNaN(Number(p)) ? `${o || "Boiler"}: ${Math.round(Number(p))}°C` : a(n === "off" ? "Off" : l);
      return n !== "off" ? s(f, $.cyan) : c(f);
    }
    return i === "media_player" ? n === "playing" || n === "buffering" ? s(a(l), $.blue) : c(a(n === "paused" ? "Paused" : l)) : i === "fan" ? n === "on" ? s(a("On"), $.cyan) : c(a("Off")) : i === "cover" ? n === "open" || n === "opening" || n === "closing" ? s(a(l), $.blue) : c(a(n === "closed" ? "Closed" : l)) : i === "vacuum" ? n === "error" ? s(a("Error"), $.red, !0) : n === "cleaning" || n === "returning" ? s(a(l), $.cyan) : c(a(l)) : i === "switch" || i === "input_boolean" ? n === "on" ? s(a("On"), $.amber) : c(a("Off")) : _a.has(n) ? s(a(l), $.amber) : c(a(l));
  }
  _getStatusVisual(t) {
    const e = {
      entityId: void 0,
      label: "",
      color: "",
      bg: "",
      border: "",
      active: !1,
      critical: !1,
      unavailable: !1
    }, i = t.statusEntity, n = i ? this._describeEntityStatus(i) : null;
    if (this._config.include_badges_in_status === !1)
      return n ?? e;
    const o = t.badges.map((l) => l.entity).filter((l) => l !== i), a = o.map((l) => this._describeEntityStatus(l)).filter((l) => !!l);
    if (n != null && n.critical) return n;
    const c = a.find((l) => l.critical);
    if (c) return c;
    if (n != null && n.active) return n;
    const s = a.find((l) => l.active);
    if (s) return s;
    if (n) return n;
    if (o.length > 0) {
      const l = a.some((h) => !h.unavailable);
      return {
        entityId: o[0],
        label: l ? "Off" : "Unavailable",
        color: "",
        bg: "",
        border: "",
        active: !1,
        critical: !1,
        unavailable: !l
      };
    }
    return e;
  }
  _getMetricsText(t) {
    var s, l, h, m;
    const e = [], i = t.temperatureEntity, n = t.humidityEntity, o = i ? this.hass.states[i] : void 0, a = o ? Number(o.state) : NaN;
    if (!Number.isNaN(a)) {
      const p = ((s = o == null ? void 0 : o.attributes) == null ? void 0 : s.unit_of_measurement) || ((h = (l = this.hass.config) == null ? void 0 : l.unit_system) == null ? void 0 : h.temperature) || "°C";
      e.push(`${a.toFixed(1)}${p}`);
    }
    const c = n ? Number((m = this.hass.states[n]) == null ? void 0 : m.state) : NaN;
    return Number.isNaN(c) || e.push(`${Math.round(c)}%`), e.join(" · ");
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const t = this._resolveAreaData(), e = this._config.layout === "horizontal", i = this._getStatusVisual(t), n = this._getMetricsText(t), o = this._config.secondary_info, a = t.badges.map((P) => P.entity), c = i.entityId || t.statusEntity || t.temperatureEntity || t.humidityEntity || a[0], s = c ? this.hass.states[c] : void 0, l = o === "last-changed" || o === "last-updated" || o === "none", h = o === "last-changed" || o === "last-updated", m = l ? Kt(s, o, i.label) : i.label, p = o === "none" ? "" : n, g = [
      t.temperatureEntity,
      t.humidityEntity,
      t.statusEntity
    ].filter((P) => !!P), f = g.length > 0 ? g : a, v = f.length > 0 && f.every((P) => {
      const F = this.hass.states[P];
      return !F || F.state === "unavailable";
    }), y = i.bg || "var(--mm-icon-bg)", S = i.color || "var(--mm-icon-color)", x = o === "none" ? "" : [p, m].filter(Boolean).join(" · "), w = b(this._config.icon_tap_action), A = this._hasCardAction(), E = d`
      <div
        class="icon-circle ${w ? "interactive" : ""}"
        role=${w ? "button" : _}
        tabindex=${w ? "0" : _}
        aria-label=${w ? `${t.name} icon action` : _}
        style="background:${y};color:${S};${i.color ? `box-shadow:0 0 14px ${i.bg};` : ""}"
        @pointerdown=${w ? (P) => P.stopPropagation() : _}
        @click=${this._onIconClick}
        @keydown=${w ? (P) => {
      (P.key === "Enter" || P.key === " ") && (P.preventDefault(), this._onIconClick(P));
    } : _}
      >
        <ha-icon .icon=${t.icon}></ha-icon>
      </div>
    `, H = this._renderBadges(t), B = !!this._config.show_sparkline, z = B ? this._resolveSparkEntityId(this._config, t) : void 0, j = z ? this.hass.states[z] : void 0, C = oe(j);
    let D = "";
    if (B && !C && this._sparkline.points.length >= 2) {
      const P = Math.min(...this._sparkline.points), F = Math.max(...this._sparkline.points);
      D = P === F ? "M 0 20 L 200 20" : Mo(this._sparkline.points, 200, 40, 5);
    }
    const I = this._resolveSparkColor(j, i.color), q = B && !!z && !C && this._sparkline.loading && !D;
    return d`
      <div
        class="card ${e ? "horizontal" : ""} ${A ? "interactive" : ""} ${v ? "unavailable" : ""} ${this._feedback.stateClass}"
        role=${A ? "button" : _}
        tabindex=${A ? "0" : _}
        @pointerdown=${this._gesture.onPointerDown}
        @pointermove=${this._gesture.onPointerMove}
        @pointerup=${this._gesture.onPointerUp}
        @pointercancel=${this._gesture.onPointerCancel}
        @click=${this._gesture.onClick}
        @contextmenu=${this._gesture.onContextMenu}
        @keydown=${this._gesture.onKeyDown}
      >
        ${this._feedback.renderConfirm()}
        ${D ? this._renderSparkBg(D, I) : q ? d`<div class="spark-bg-skeleton mm-shimmer" aria-hidden="true"></div>` : ""}
        ${e ? E : d`<div class="top-row">${E}${H}</div>`}

        <div class="meta">
          <div class="name" title=${t.name}>${t.name}</div>
          ${e ? d`${x ? d`<div class="metrics" title=${x}>${x}</div>` : ""}` : d`
                <div
                  class="metrics ${p ? "" : "empty"}"
                  aria-hidden=${p ? _ : "true"}
                >
                  ${p || " "}
                </div>
                ${m ? d`
                      <span
                        class="badge ${i.color && !h ? "" : "muted"}"
                        title=${m}
                        style=${i.color && !h ? `background:color-mix(in srgb, ${i.color} 18%, var(--mm-bg));color:${U(i.color)};box-shadow:0 0 10px ${i.bg};` : ""}
                      >
                        ${m}
                      </span>
                    ` : ""}
              `}
        </div>

        ${e ? H : ""}
        ${e ? d`<div class="chevron">›</div>` : ""}
      </div>
    `;
  }
};
li.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, li.styles = [
  At,
  dt`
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
let Xi = li;
const We = Pt({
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
}), Ze = Mt({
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
}), Zn = [
  "area_id",
  "name",
  "icon",
  "layout",
  "navigation_path",
  "status_entity"
], va = [
  { name: "area_id", selector: { area: {} } },
  { name: "name", selector: { text: {} } },
  R(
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
], Jn = [
  R(
    { name: "entity", selector: { entity: {} } },
    { name: "icon", selector: { icon: {} } }
  ),
  { name: "show_when_inactive", selector: { boolean: {} } }
], Qn = [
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
], ya = [
  Y("Sensors & Sparkline", "mdi:chart-line", [
    R(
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
    R(
      { name: "sparkline_hours", selector: { number: { min: 1, max: 72, mode: "box" } } },
      {
        name: "sparkline_color",
        selector: {
          select: {
            options: Wt,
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
          options: Gt,
          mode: "dropdown"
        }
      }
    }
  ]),
  Et([{ name: "icon_tap_action", selector: { ui_action: {} } }])
], di = class di extends st {
  constructor() {
    super(), this._pendingRows = [], this._badgesExpanded = !1;
  }
  setConfig(t) {
    this._config = { ...t };
  }
  _emitConfig(t) {
    this._config = t, En(this, t);
  }
  _getSavedBadges() {
    var t;
    return (((t = this._config) == null ? void 0 : t.badges) ?? []).map(No).filter((e) => !!e);
  }
  _emitBadges(t) {
    const e = { ...this._config };
    t.length === 0 ? delete e.badges : e.badges = t.map(pa), this._emitConfig(e);
  }
  _pickFormData(t) {
    var i;
    const e = {};
    for (const n of t)
      n === "include_badges_in_status" && this._config[n] === void 0 ? e[n] = !0 : n === "show_sparkline" && this._config[n] === void 0 ? e[n] = !1 : n === "active_only_badges" && this._config[n] === void 0 ? e[n] = !!((i = this._config.area_id) != null && i.trim()) : n === "sparkline_hours" && this._config[n] === void 0 ? e[n] = 12 : this._config[n] !== void 0 && (e[n] = this._config[n]);
    return e;
  }
  _handleSectionChanged(t, e) {
    var o, a;
    e.stopPropagation();
    const i = ((o = e.detail) == null ? void 0 : o.value) ?? {}, n = { ...this._config };
    for (const c of t) {
      const s = i[c];
      if (c === "name") {
        const l = typeof s == "string" ? s : "", h = !!((a = typeof i.area_id == "string" ? i.area_id : n.area_id) != null && a.trim());
        !l.trim() && h ? delete n.name : n.name = l;
      } else s == null || s === "" || Array.isArray(s) && s.length === 0 ? delete n[c] : n[c] = s;
    }
    this._emitConfig(n);
  }
  _onSavedBadgeChanged(t, e) {
    var c, s;
    e.stopPropagation();
    const i = ((c = e.detail) == null ? void 0 : c.value) ?? {}, n = typeof i.entity == "string" ? i.entity.trim() : "", o = typeof i.icon == "string" ? i.icon.trim() : "", a = this._getSavedBadges();
    if (!n)
      a.splice(t, 1);
    else {
      const l = i.show_when_inactive !== void 0 ? i.show_when_inactive === !0 : ((s = a[t]) == null ? void 0 : s.show_when_inactive) === !0, h = { entity: n };
      o && (h.icon = o), l && (h.show_when_inactive = !0), a[t] = h;
    }
    this._emitBadges(a);
  }
  _moveSavedBadge(t, e) {
    const i = this._getSavedBadges(), n = t + e;
    if (n < 0 || n >= i.length) return;
    const o = [...i];
    [o[t], o[n]] = [o[n], o[t]], this._emitBadges(o);
  }
  _removeSavedBadge(t) {
    const e = this._getSavedBadges();
    e.splice(t, 1), this._emitBadges(e);
  }
  _onPendingBadgeChanged(t, e) {
    var c;
    e.stopPropagation();
    const i = ((c = e.detail) == null ? void 0 : c.value) ?? {}, n = typeof i.entity == "string" ? i.entity.trim() : "", o = typeof i.icon == "string" ? i.icon.trim() : "", a = i.show_when_inactive === !0;
    if (n) {
      const s = this._pendingRows.filter((m, p) => p !== t);
      this._pendingRows = s;
      const l = this._getSavedBadges(), h = { entity: n };
      o && (h.icon = o), a && (h.show_when_inactive = !0), l.push(h), this._emitBadges(l);
    } else
      this._pendingRows = this._pendingRows.map(
        (s, l) => l === t ? {
          entity: "",
          ...o ? { icon: o } : {},
          ...a ? { show_when_inactive: !0 } : {}
        } : s
      );
  }
  _removePendingBadge(t) {
    this._pendingRows = this._pendingRows.filter((e, i) => i !== t);
  }
  _addPendingBadge() {
    this._pendingRows = [...this._pendingRows, { entity: "" }];
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const t = this._getSavedBadges(), e = t.length;
    return d`
      <div class="editor">
        <ha-form
          .hass=${this.hass}
          .data=${this._pickFormData(Zn)}
          .schema=${va}
          .computeLabel=${We}
          .computeHelper=${Ze}
          @value-changed=${(i) => this._handleSectionChanged(Zn, i)}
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
              Secondary Entities${e > 0 ? ` (${e})` : ""}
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

                  ${t.map(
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
                          .schema=${Jn}
                          .computeLabel=${We}
                          .computeHelper=${Ze}
                          @value-changed=${(o) => this._onSavedBadgeChanged(n, o)}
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
                            ?disabled=${n === t.length - 1}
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
                          .schema=${Jn}
                          .computeLabel=${We}
                          .computeHelper=${Ze}
                          @value-changed=${(o) => this._onPendingBadgeChanged(n, o)}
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
              ` : _}
        </div>

        <ha-form
          .hass=${this.hass}
          .data=${this._pickFormData(Qn)}
          .schema=${ya}
          .computeLabel=${We}
          .computeHelper=${Ze}
          @value-changed=${(i) => this._handleSectionChanged(Qn, i)}
        ></ha-form>
      </div>
    `;
  }
};
di.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _pendingRows: { state: !0 },
  _badgesExpanded: { state: !0 }
}, di.styles = dt`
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
let Wi = di;
gt("matte-room-card-editor", Wi);
gt("matte-room-card", Xi);
const xa = /* @__PURE__ */ new Set([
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
]), wa = /* @__PURE__ */ new Set([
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
]), hi = class hi extends st {
  constructor() {
    super(...arguments), this._ticker = new Vt(this), this._sparkline = new Po(this), this._feedback = new Tt(this), this._optimistic = new xe(this), this._gesture = new St({
      onTap: () => {
        this._executeTileAction(this._effectiveTapAction());
      },
      onHold: () => {
        var t;
        this._executeTileAction((t = this._config) == null ? void 0 : t.hold_action);
      },
      onDoubleTap: () => {
        var t;
        this._executeTileAction((t = this._config) == null ? void 0 : t.double_tap_action);
      },
      hasTap: () => b(this._effectiveTapAction()),
      hasHold: () => {
        var t;
        return b((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return b((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    });
  }
  _isEntityUnavailable() {
    var t, e, i;
    return oe((i = (t = this.hass) == null ? void 0 : t.states) == null ? void 0 : i[((e = this._config) == null ? void 0 : e.entity) ?? ""]);
  }
  _effectiveTapAction() {
    if (!this._config) return;
    if (this._config.tap_action !== void 0) return this._config.tap_action;
    if (this._isEntityUnavailable()) return { action: "more-info" };
    const t = this._config.entity.split(".")[0];
    if (xa.has(t))
      return { action: "toggle" };
  }
  _executeTileAction(t) {
    if (!this.hass || !this._config || !b(t)) return;
    const e = this._config.entity, i = e.split(".")[0], n = i === "lock" ? "medium" : "light", o = (t == null ? void 0 : t.entity) || e;
    if (!((t == null ? void 0 : t.action) === "toggle" && o === e && !this._isEntityUnavailable() && wa.has(i))) {
      M(this, this.hass, t, e, n, this._feedback.actionCallbacks);
      return;
    }
    const c = this.hass.states[e], s = !!c && ["on", "playing", "unlocked", "open"].includes(c.state), l = !(this._optimistic.value ?? s), h = {
      onConfirm: (m, p) => {
        this._feedback.requestConfirm(m, () => {
          this._optimistic.set(l, c), p();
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
    t != null && t.confirmation || this._optimistic.set(l, c), M(this, this.hass, t, e, n, h);
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), this._ticker.sync((t = this._config) == null ? void 0 : t.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._optimistic.clear(), this._ticker.clear();
  }
  setConfig(t) {
    if (!t.entity) throw new Error("Entity is required");
    this._config = {
      accent: "amber",
      secondary_info: "state",
      auto_color: !0,
      show_sparkline: !1,
      sparkline_layout: "background",
      sparkline_hours: 12,
      ...t
    }, this._sparkline.reset(), this._ticker.sync(this._config.secondary_info);
  }
  willUpdate(t) {
    var e, i;
    t.has("hass") && ((e = this._config) != null && e.entity) && this._optimistic.reconcile((i = this.hass) == null ? void 0 : i.states[this._config.entity]);
  }
  updated() {
    !this.hass || !this._config || !this._config.show_sparkline || this._sparkline.maybeFetch(
      this.hass,
      this._config.entity,
      this._config.sparkline_hours || 12
    );
  }
  getGridOptions() {
    var t, e;
    return (t = this._config) != null && t.show_sparkline && ((e = this._config) == null ? void 0 : e.sparkline_layout) === "bottom" ? { columns: 6, rows: 2, min_columns: 6, min_rows: 2 } : { columns: 6, rows: 1, min_columns: 6, min_rows: 1 };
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
        R(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Y("Appearance", "mdi:palette-outline", [
          R(
            {
              name: "accent",
              selector: {
                select: {
                  options: Wt,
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
                options: Gt,
                mode: "dropdown"
              }
            }
          }
        ]),
        Y("Sparkline", "mdi:chart-line", [
          { name: "show_sparkline", selector: { boolean: {} } },
          R(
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
        Et()
      ],
      computeLabel: Pt({
        sparkline_layout: "Sparkline Layout"
      }),
      computeHelper: Mt({
        show_sparkline: "Displays a subtle history curve for numeric sensors.",
        sparkline_layout: "Right automatically falls back to Background on narrow tiles.",
        sparkline_hours: "History lookback window (1–72 hours)."
      })
    };
  }
  _renderSparkSvg(t, e, i) {
    const n = i === "background", o = `${t} L 200 40 L 0 40 Z`, a = n ? "0.24" : "0.28", c = n ? "1.75" : "1.9", s = n ? "0.52" : "0.92", l = n ? "" : `filter:drop-shadow(0 0 4px color-mix(in srgb, ${e} 45%, transparent));`;
    return d`
      <svg viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true">
        ${Ue`
          <defs>
            <linearGradient id="mm-spark-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="${e}" stop-opacity="${a}"></stop>
              <stop offset="100%" stop-color="${e}" stop-opacity="0.02"></stop>
            </linearGradient>
          </defs>
          <path class="spark-area" d=${o} fill="url(#mm-spark-grad)"></path>
          <path
            class="spark-line"
            d=${t}
            fill="none"
            stroke=${e}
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
    const t = this.hass.states[this._config.entity];
    if (!t) return jt(this._config.entity);
    const e = this._config.entity.split(".")[0], i = oe(t), n = !i && ["on", "playing", "unlocked", "open"].includes(t.state), o = i ? !1 : this._optimistic.value ?? n, a = this._optimistic.value === null ? t.state : e === "lock" ? o ? "unlocked" : "locked" : e === "cover" ? o ? "open" : "closed" : o ? "on" : "off", c = e === "lock" ? a === "locked" ? "green" : "red" : this._config.accent || "amber", s = $[c] || $.amber, l = i ? !1 : e === "lock" ? !0 : o, h = e === "sensor" && !i ? Ve(
      t,
      this._config.thresholds,
      this._config.auto_color !== !1
    ) : null, m = (h == null ? void 0 : h.level) === "warning" || (h == null ? void 0 : h.level) === "critical", p = o ? qn(at(s.hex, [245, 158, 11]), s.hex) : h && m ? qn(at(h.hex, [245, 158, 11]), h.hex) : "", g = h ? `background:${h.bg};color:${h.hex};${m ? `box-shadow:0 0 12px ${h.bg};` : ""}` : l ? `background:${s.bg};color:${s.hex};${o ? `box-shadow:0 0 12px ${s.bg};` : ""}` : "", f = !!this._config.show_sparkline, v = this._config.sparkline_layout || "background", y = f && v === "bottom", S = f && v === "background", x = f && v === "right", w = f && !i && this._sparkline.points.length >= 2 ? Mo(this._sparkline.points, 200, 40, 5) : "", A = h ? h.hex : s.hex, E = f && this._sparkline.loading && !i && !w, H = t.attributes.unit_of_measurement || "", B = i ? "Unavailable" : e === "scene" ? "Activate" : H ? `${a}${H}` : a, z = this._config.secondary_info, j = Kt(t, z, B), C = z === "last-changed" || z === "last-updated", D = this._config.name || t.attributes.friendly_name || this._config.entity, I = b(this._effectiveTapAction()) || b(this._config.hold_action) || b(this._config.double_tap_action), q = d`
      <div class="icon-circle" style=${g}>
        <ha-icon
          .icon=${this._config.icon || t.attributes.icon || "mdi:lightbulb"}
        ></ha-icon>
      </div>
      <div class="text">
        <div class="name" title=${D}>${D}</div>
        ${j ? d`<div
              class="state"
              title=${j}
              style=${`${o ? `color:${U(s.hex)};` : ""}${C ? "text-transform:none;" : ""}`}
            >
              ${j}
            </div>` : ""}
      </div>
    `;
    return d`
      <div
        class="tile ${y ? "spark-bottom" : ""} ${x ? "spark-right" : ""} ${I ? "interactive" : ""} ${i ? "unavailable" : ""} ${this._feedback.stateClass}"
        role=${I ? "button" : _}
        tabindex=${I ? "0" : _}
        aria-label=${`${D}: ${j || B}`}
        style=${p}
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
              <div class="tile-header">${q}</div>
              ${w ? d`<div class="spark-bottom-wrap">
                    ${this._renderSparkSvg(w, A, "bottom")}
                  </div>` : E ? d`<div class="spark-bottom-skeleton mm-shimmer" aria-hidden="true"></div>` : ""}
            ` : d`
              ${S ? w ? d`<div class="spark-bg">
                      ${this._renderSparkSvg(w, A, "background")}
                    </div>` : E ? d`<div class="spark-bg-skeleton mm-shimmer" aria-hidden="true"></div>` : "" : ""}
              ${q}
              ${x ? w ? d`<div class="spark-inline">
                      ${this._renderSparkSvg(w, A, "right")}
                    </div>` : E ? d`<div class="spark-inline-skeleton mm-shimmer" aria-hidden="true"></div>` : "" : ""}
            `}
      </div>
    `;
  }
};
hi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, hi.styles = [
  At,
  dt`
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
let Zi = hi;
gt("matte-control-tile", Zi);
const Li = /* @__PURE__ */ new Set([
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
]), to = /* @__PURE__ */ new Set([
  "light",
  "switch",
  "fan",
  "input_boolean",
  "climate",
  "water_heater",
  "media_player",
  "siren",
  "humidifier"
]), $a = /* @__PURE__ */ new Set([
  "on",
  "running",
  "active",
  "heating",
  "cooling",
  "open",
  "detected"
]);
function Do(r) {
  const t = r.trim();
  if (!t) return "Unknown";
  const e = t.toLowerCase();
  if (e === "home") return "Home";
  if (e === "not_home") return "Away";
  if (e === "unknown") return "Unknown";
  const i = t.replace(/_/g, " ");
  return i.charAt(0).toUpperCase() + i.slice(1);
}
function re(r) {
  const t = String(r.state ?? "").trim().toLowerCase();
  if (!t || t === "unavailable" || t === "unknown") return !1;
  switch (r.entity_id.split(".")[0]) {
    case "light":
    case "switch":
    case "fan":
    case "input_boolean":
    case "siren":
    case "humidifier":
    case "binary_sensor":
      return t === "on";
    case "valve":
      return t === "open" || t === "opening" || t === "on";
    case "lock":
      return t === "unlocked" || t === "unlocking" || t === "jammed";
    case "cover":
      return t === "open" || t === "opening";
    case "climate":
    case "water_heater":
      return t !== "off";
    case "media_player":
      return t === "playing" || t === "buffering";
    case "vacuum":
      return t === "cleaning" || t === "returning" || t === "error";
    case "alarm_control_panel":
      return t !== "disarmed";
    case "person":
      return t === "home";
    case "timer":
      return t === "active";
    case "sensor": {
      if ($a.has(t)) return !0;
      const i = Number(t);
      return !Number.isNaN(i) && i > 0;
    }
    default:
      return t === "on" || t === "active" || t === "open" || t === "running";
  }
}
function Ro(r, t = $.blue.hex) {
  if (r) {
    const e = r.trim().toLowerCase();
    return e in $ ? $[e].hex : G(at(r, at(t, [96, 165, 250])));
  }
  return t;
}
function yt(r) {
  var o, a;
  const t = r.entity_id.split(".")[0], e = String(r.state ?? "").trim().toLowerCase(), i = String(((o = r.attributes) == null ? void 0 : o.device_class) ?? "").toLowerCase(), n = String(((a = r.attributes) == null ? void 0 : a.hvac_action) ?? "").toLowerCase();
  return t === "lock" && (e === "unlocked" || e === "jammed" || e === "unlocking") || t === "binary_sensor" && (Pi.has(i) || i === "battery") || t === "alarm_control_panel" && e === "triggered" || t === "vacuum" && e === "error" ? $.red.hex : t === "light" || t === "climate" && (e === "heat" || n === "heating") || t === "binary_sensor" && Cn.has(i) || t === "alarm_control_panel" ? $.amber.hex : t === "water_heater" || t === "fan" || t === "cover" || t === "vacuum" || t === "binary_sensor" && (An.has(i) || i === "running") ? $.cyan.hex : t === "person" && e === "home" ? $.green.hex : $.blue.hex;
}
function Ji(r) {
  const t = at(r, [96, 165, 250]);
  return `background:color-mix(in srgb, ${r} 16%, var(--mm-bg));border-color:${u(t, 0.48)};box-shadow:0 0 12px ${u(t, 0.22)};`;
}
function zo(r) {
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
function Oo(r, t) {
  var c, s, l, h, m, p, g;
  const e = String(t ?? "").trim(), i = e.toLowerCase(), n = i.replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
  if (!e || i === "unknown" || i === "unavailable")
    return "mdi:map-marker-question-outline";
  if (i === "home") {
    const f = (l = (s = (c = r == null ? void 0 : r.states) == null ? void 0 : c["zone.home"]) == null ? void 0 : s.attributes) == null ? void 0 : l.icon;
    return typeof f == "string" && f.trim() ? f.trim() : "mdi:home";
  }
  if (i === "not_home")
    return "mdi:home-export-outline";
  const o = r == null ? void 0 : r.states;
  if (o) {
    const f = n ? o[`zone.${n}`] : void 0;
    if (typeof ((h = f == null ? void 0 : f.attributes) == null ? void 0 : h.icon) == "string" && f.attributes.icon.trim())
      return f.attributes.icon.trim();
    for (const v of Object.values(o)) {
      if (!((m = v == null ? void 0 : v.entity_id) != null && m.startsWith("zone."))) continue;
      const y = v.entity_id.slice(5).toLowerCase();
      if (String(((p = v.attributes) == null ? void 0 : p.friendly_name) || "").trim().toLowerCase() === i || y === i || n && y === n) {
        const x = (g = v.attributes) == null ? void 0 : g.icon;
        if (typeof x == "string" && x.trim()) return x.trim();
      }
    }
  }
  const a = r == null ? void 0 : r.areas;
  if (a) {
    const f = a[e] ?? (n ? a[n] : void 0);
    if (typeof (f == null ? void 0 : f.icon) == "string" && f.icon.trim())
      return f.icon.trim();
    for (const v of Object.values(a)) {
      if (!v) continue;
      const y = String(v.area_id || "").toLowerCase();
      if ((String(v.name || "").trim().toLowerCase() === i || y === i || n && y === n) && typeof v.icon == "string" && v.icon.trim())
        return v.icon.trim();
    }
  }
  return "mdi:map-marker";
}
const Ui = {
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
      var t;
      return r.entity_id.startsWith("binary_sensor.") && ["door", "garage_door", "opening"].includes(
        String(((t = r.attributes) == null ? void 0 : t.device_class) || "").toLowerCase()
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
      var t;
      return r.entity_id.startsWith("binary_sensor.") && String(((t = r.attributes) == null ? void 0 : t.device_class) || "").toLowerCase() === "window" && r.state === "on";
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
    match: (r) => r.entity_id.startsWith("climate.") && re(r)
  },
  cover: {
    label: "Covers Open",
    singular: "Open",
    plural: "Open",
    icon: "mdi:blinds-open",
    color: $.cyan.hex,
    match: (r) => r.entity_id.startsWith("cover.") && re(r)
  },
  media_player: {
    label: "Media Playing",
    singular: "Playing",
    plural: "Playing",
    icon: "mdi:play-circle-outline",
    color: $.blue.hex,
    match: (r) => r.entity_id.startsWith("media_player.") && re(r)
  },
  person: {
    label: "People Home",
    singular: "Home",
    plural: "Home",
    icon: "mdi:account-group",
    color: $.green.hex,
    match: (r) => r.entity_id.startsWith("person.") && String(r.state).toLowerCase() === "home"
  }
}, mi = class mi extends st {
  constructor() {
    super(), this._gestures = /* @__PURE__ */ new Map(), this._countMeta = /* @__PURE__ */ new Map(), this._feedback = new Tt(this), this._expandedFoundInRender = !1, this._expandedCountKey = null;
  }
  updated() {
    this._expandedCountKey !== null && !this._expandedFoundInRender && (this._expandedCountKey = null);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gestures.forEach((t) => t.clear()), this._gestures.clear(), this._countMeta.clear(), this._feedback.clear();
  }
  setConfig(t) {
    this._config = {
      ...t,
      entities: t.entities ?? [],
      active_only_entities: t.active_only_entities ?? [],
      count_domains: t.count_domains ?? [],
      count_pills: t.count_pills ?? [],
      exclude_entities: t.exclude_entities ?? [],
      layout: t.layout === "scroll" ? "scroll" : "wrap",
      align: t.align ?? "left",
      show_person_picture: t.show_person_picture ?? !1,
      hide_when_empty: t.hide_when_empty ?? !0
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
              options: Object.keys(Ui).map(
                (t) => ({ value: t, label: Ui[t].label })
              )
            }
          }
        },
        Y("Auto-Count Filtering", "mdi:filter-outline", [
          { name: "exclude_entities", selector: { entity: { multiple: !0 } } },
          { name: "include_groups", selector: { boolean: {} } }
        ]),
        Y("Appearance", "mdi:palette-outline", [
          R(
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
        Et()
      ],
      computeLabel: Pt({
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
      computeHelper: Mt({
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
  _resolvePersonLocationIcon(t) {
    return Oo(this.hass, t);
  }
  _describe(t) {
    const e = t.entity_id.split(".")[0], i = String(t.attributes.device_class || "").toLowerCase(), n = t.attributes.friendly_name || t.entity_id, o = re(t);
    if (e === "person")
      return {
        icon: this._resolvePersonLocationIcon(t.state),
        color: "var(--mm-icon-color)",
        text: n,
        sub: Do(t.state)
      };
    if (e === "lock") {
      const a = t.state === "locked";
      return {
        icon: a ? "mdi:lock" : "mdi:lock-open-variant",
        color: a ? $.green.hex : $.red.hex,
        text: a ? "Locked" : "Unlocked"
      };
    }
    if (e === "scene")
      return {
        icon: t.attributes.icon || "mdi:palette",
        color: $.amber.hex,
        text: n
      };
    if (e === "sensor") {
      const a = Number(t.state), c = t.attributes.unit_of_measurement || "";
      return i === "temperature" ? {
        icon: "mdi:thermometer",
        color: $.amber.hex,
        text: `${Number.isNaN(a) ? t.state : a.toFixed(1)}${c}`
      } : i === "humidity" ? {
        icon: "mdi:water",
        color: $.blue.hex,
        text: `${Number.isNaN(a) ? t.state : Math.round(a)}${c}`
      } : i === "carbon_dioxide" || t.entity_id.includes("co2") ? Number.isNaN(a) ? {
        icon: "mdi:molecule-co2",
        color: "var(--mm-icon-color)",
        text: `CO₂ ${t.state}`
      } : { icon: "mdi:molecule-co2", color: a < 800 ? $.green.hex : a < 1200 ? $.amber.hex : $.red.hex, text: `CO₂ ${Math.round(a)} ppm` } : i === "volatile_organic_compounds" || i === "volatile_organic_compounds_parts" || t.entity_id.includes("tvoc") ? Number.isNaN(a) ? {
        icon: "mdi:weather-windy",
        color: "var(--mm-icon-color)",
        text: `TVOC ${t.state}`
      } : { icon: "mdi:weather-windy", color: "#2DD4BF", text: `TVOC ${Math.round(a)}` } : {
        icon: t.attributes.icon || "mdi:gauge",
        color: "var(--mm-icon-color)",
        text: `${t.state} ${c}`.trim()
      };
    }
    return e === "binary_sensor" ? {
      icon: t.attributes.icon || zo(i),
      color: o ? yt(t) : "var(--mm-icon-color)",
      text: n
    } : e === "climate" ? {
      icon: t.attributes.icon || "mdi:thermostat",
      color: o ? yt(t) : "var(--mm-icon-color)",
      text: n
    } : e === "water_heater" ? {
      icon: t.attributes.icon || "mdi:water-boiler",
      color: o ? yt(t) : "var(--mm-icon-color)",
      text: n
    } : e === "cover" ? {
      icon: t.attributes.icon || (o ? "mdi:blinds-open" : "mdi:blinds"),
      color: o ? yt(t) : "var(--mm-icon-color)",
      text: n
    } : e === "media_player" ? {
      icon: t.attributes.icon || (o ? "mdi:play-circle-outline" : "mdi:television"),
      color: o ? yt(t) : "var(--mm-icon-color)",
      text: n
    } : e === "alarm_control_panel" ? {
      icon: t.attributes.icon || (o ? "mdi:shield-alert" : "mdi:shield-check"),
      color: o ? yt(t) : $.green.hex,
      text: n
    } : e === "vacuum" ? {
      icon: t.attributes.icon || "mdi:robot-vacuum",
      color: o ? yt(t) : "var(--mm-icon-color)",
      text: n
    } : {
      icon: t.attributes.icon || "mdi:circle-medium",
      color: o ? yt(t) : "var(--mm-icon-color)",
      text: n
    };
  }
  _getAllScannableEntities() {
    const t = new Set(this._config.exclude_entities ?? []), e = this._config.include_groups === !0;
    return Object.values(this.hass.states).filter((i) => {
      var n;
      return !(!i || t.has(i.entity_id) || !e && Array.isArray((n = i.attributes) == null ? void 0 : n.entity_id));
    });
  }
  _collectCountPills() {
    var i;
    const t = [], e = this._getAllScannableEntities();
    for (const n of this._config.count_domains ?? []) {
      const o = Ui[n];
      if (!o) continue;
      const a = e.filter((m) => o.match(m));
      if (a.length === 0) continue;
      const c = a.length, s = `${c} ${c === 1 ? o.singular : o.plural}`, l = a.map((m) => m.attributes.friendly_name || m.entity_id).join(", ");
      let h = o.color;
      n === "climate" && a.every(
        (m) => {
          var p;
          return String(m.state).toLowerCase() === "cool" || String(((p = m.attributes) == null ? void 0 : p.hvac_action) || "").toLowerCase() === "cooling";
        }
      ) && (h = $.blue.hex), t.push({
        key: `preset:${n}`,
        icon: o.icon,
        color: h,
        text: s,
        tooltip: `${s}: ${l}`,
        count: c,
        highlighted: !0,
        firstEntityId: (i = a[0]) == null ? void 0 : i.entity_id,
        matches: a
      });
    }
    return (this._config.count_pills ?? []).forEach((n, o) => {
      var g, f, v;
      let a;
      if (n.entities && n.entities.length > 0)
        a = n.entities.map((y) => this.hass.states[y]).filter((y) => !!y);
      else {
        const y = (g = n.domain) == null ? void 0 : g.trim().toLowerCase(), S = (f = n.device_class) == null ? void 0 : f.trim().toLowerCase();
        a = e.filter((x) => {
          var w;
          return !(y && x.entity_id.split(".")[0] !== y || S && String(((w = x.attributes) == null ? void 0 : w.device_class) || "").toLowerCase() !== S);
        });
      }
      const c = n.state !== void 0 ? String(n.state).trim().toLowerCase() : void 0, s = a.filter(
        (y) => c !== void 0 ? String(y.state ?? "").trim().toLowerCase() === c : re(y)
      );
      if (s.length === 0 && n.hide_when_zero !== !1) return;
      const l = s.length, h = n.name ? `${l} ${n.name}` : `${l} Active`, m = s.map((y) => y.attributes.friendly_name || y.entity_id).join(", "), p = s.length > 0 ? yt(s[0]) : $.blue.hex;
      t.push({
        key: `custom:${o}`,
        icon: n.icon || "mdi:counter",
        color: Ro(n.color, p),
        text: h,
        tooltip: s.length > 0 ? `${h}: ${m}` : h,
        count: l,
        highlighted: l > 0,
        firstEntityId: (v = s[0]) == null ? void 0 : v.entity_id,
        tapAction: n.tap_action,
        matches: s
      });
    }), t;
  }
  _getGesture(t) {
    let e = this._gestures.get(t);
    return e || (e = new St({
      onTap: () => {
        var i;
        !this.hass || !this._config || (b(this._config.tap_action) ? M(
          this,
          this.hass,
          this._config.tap_action,
          t,
          "light",
          this._feedback.actionCallbacks
        ) : ((i = this.hass.states[t]) == null ? void 0 : i.state) === "unavailable" && M(this, this.hass, { action: "more-info" }, t, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || !b(this._config.hold_action) || M(
          this,
          this.hass,
          this._config.hold_action,
          t,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || !b(this._config.double_tap_action) || M(
          this,
          this.hass,
          this._config.double_tap_action,
          t,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => {
        var i, n, o;
        return b((i = this._config) == null ? void 0 : i.tap_action) || ((o = (n = this.hass) == null ? void 0 : n.states[t]) == null ? void 0 : o.state) === "unavailable";
      },
      hasHold: () => {
        var i;
        return b((i = this._config) == null ? void 0 : i.hold_action);
      },
      hasDoubleTap: () => {
        var i;
        return b((i = this._config) == null ? void 0 : i.double_tap_action);
      }
    }), this._gestures.set(t, e)), e;
  }
  _getCountGesture(t) {
    const e = `count:${t.key}`;
    this._countMeta.set(e, {
      key: t.key,
      tapAction: t.tapAction,
      entityId: t.firstEntityId,
      matchCount: t.matches.length
    });
    let i = this._gestures.get(e);
    return i || (i = new St({
      onTap: () => {
        if (!this.hass || !this._config) return;
        const n = this._countMeta.get(e), o = (n == null ? void 0 : n.tapAction) ?? this._config.tap_action;
        b(o) ? M(
          this,
          this.hass,
          o,
          n == null ? void 0 : n.entityId,
          "light",
          this._feedback.actionCallbacks
        ) : (o == null ? void 0 : o.action) !== "none" && n && n.matchCount > 0 && (L(this, "selection"), this._expandedCountKey = this._expandedCountKey === n.key ? null : n.key);
      },
      onHold: () => {
        if (!this.hass || !this._config || !b(this._config.hold_action)) return;
        const n = this._countMeta.get(e);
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
        const n = this._countMeta.get(e);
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
        var a;
        const n = this._countMeta.get(e), o = (n == null ? void 0 : n.tapAction) ?? ((a = this._config) == null ? void 0 : a.tap_action);
        return b(o) || !!((o == null ? void 0 : o.action) !== "none" && n && n.matchCount > 0);
      },
      hasHold: () => {
        var n;
        return b((n = this._config) == null ? void 0 : n.hold_action);
      },
      hasDoubleTap: () => {
        var n;
        return b((n = this._config) == null ? void 0 : n.double_tap_action);
      }
    }), this._gestures.set(e, i)), i;
  }
  _handleDrawerEntityTap(t) {
    const e = t.entity_id.split(".")[0];
    Li.has(e) ? (L(this, "light"), this._feedback.run(() => Co(this.hass, t.entity_id))) : (L(this, "light"), Lt(this, t.entity_id));
  }
  _getBulkAction(t) {
    const e = t.filter(
      (o) => Li.has(o.entity_id.split(".")[0])
    );
    if (e.length < 2) return null;
    const i = new Set(e.map((o) => o.entity_id.split(".")[0]));
    if (i.size === 1) {
      const o = [...i][0];
      if (o === "lock") {
        const a = e.filter((s) => s.state !== "locked");
        if (a.length < 2) return null;
        const c = a.map((s) => s.entity_id);
        return {
          label: "Lock all",
          icon: "mdi:lock",
          run: () => this._feedback.callService(this.hass, "lock", "lock", { entity_id: c })
        };
      }
      if (o === "cover") {
        const a = e.filter((s) => s.state !== "closed");
        if (a.length < 2) return null;
        const c = a.map((s) => s.entity_id);
        return {
          label: "Close all",
          icon: "mdi:blinds",
          run: () => this._feedback.callService(this.hass, "cover", "close_cover", { entity_id: c })
        };
      }
      if (o === "valve") {
        const a = e.filter((s) => s.state !== "closed");
        if (a.length < 2) return null;
        const c = a.map((s) => s.entity_id);
        return {
          label: "Close all",
          icon: "mdi:valve-closed",
          run: () => this._feedback.callService(this.hass, "valve", "close_valve", { entity_id: c })
        };
      }
      if (o === "vacuum") {
        const a = e.filter((s) => s.state !== "docked");
        if (a.length < 2) return null;
        const c = a.map((s) => s.entity_id);
        return {
          label: "Dock all",
          icon: "mdi:home",
          run: () => this._feedback.callService(this.hass, "vacuum", "return_to_base", { entity_id: c })
        };
      }
      if (to.has(o)) {
        const a = e.filter((s) => s.state !== "off" && s.state !== "idle" && s.state !== "standby");
        if (a.length < 2) return null;
        const c = a.map((s) => s.entity_id);
        return {
          label: "Turn all off",
          icon: o === "light" ? "mdi:lightbulb-off-outline" : "mdi:power",
          run: () => this._feedback.callService(this.hass, o, "turn_off", { entity_id: c })
        };
      }
    }
    const n = e.filter(
      (o) => to.has(o.entity_id.split(".")[0]) && o.state !== "off" && o.state !== "idle" && o.state !== "standby"
    );
    if (n.length >= 2) {
      const o = n.map((a) => a.entity_id);
      return {
        label: "Turn all off",
        icon: "mdi:power",
        run: () => this._feedback.callService(this.hass, "homeassistant", "turn_off", { entity_id: o })
      };
    }
    return null;
  }
  _renderCountDrawer(t) {
    const e = this._getBulkAction(t.matches), i = at(t.color, [96, 165, 250]), n = `background:${u(i, 0.16)};border-color:${u(i, 0.45)};color:${U(t.color)};`;
    return d`
      <div class="drawer" role="region" aria-label=${`${t.text} entities`}>
        ${t.matches.map((o) => {
      const a = this._describe(o), c = o.entity_id.split(".")[0], s = Li.has(c), l = o.attributes.friendly_name || o.entity_id;
      return d`
            <button
              type="button"
              class="drawer-chip"
              title=${s ? `Toggle ${l} (right-click for details)` : `View ${l}`}
              @click=${() => this._handleDrawerEntityTap(o)}
              @contextmenu=${(h) => {
        h.preventDefault(), L(this, "light"), Lt(this, o.entity_id);
      }}
            >
              <ha-icon
                .icon=${a.icon}
                style="color:${U(yt(o))};"
              ></ha-icon>
              <span>${l}</span>
            </button>
          `;
    })}
        ${e ? d`
              <button
                type="button"
                class="drawer-chip bulk"
                style=${n}
                @click=${() => {
      L(this, "medium"), e.run();
    }}
              >
                <ha-icon .icon=${e.icon}></ha-icon>
                <span>${e.label}</span>
              </button>
            ` : _}
      </div>
    `;
  }
  _renderPersonLeading(t, e, i) {
    const n = this._config.show_person_picture && t.entity_id.startsWith("person.") && typeof t.attributes.entity_picture == "string" && t.attributes.entity_picture.trim() ? t.attributes.entity_picture.trim() : null;
    if (!n)
      return d`<ha-icon .icon=${e} style="color:${i};"></ha-icon>`;
    const o = String(t.state ?? "").trim().toLowerCase(), a = o === "home" ? $.green.hex : o === "not_home" || o === "unknown" || o === "unavailable" || !o ? "var(--mm-subtle)" : $.blue.hex, c = t.attributes.friendly_name || t.entity_id;
    return d`
      <span class="avatar-wrap">
        <img class="person-avatar" src=${n} alt=${c} />
        <span class="avatar-dot" style="background:${a};"></span>
      </span>
    `;
  }
  _renderPill(t, e, i, n, o, a, c) {
    const s = this._getGesture(t.entity_id), l = t.state === "unavailable", h = b(this._config.tap_action) || b(this._config.hold_action) || b(this._config.double_tap_action) || l, m = t.attributes.friendly_name || t.entity_id, p = a ? `${m}: ${a}` : o === m ? m : `${m}: ${o}`;
    return d`
      <div
        class="${e} ${h ? "interactive" : ""}"
        style=${c ?? _}
        role=${h ? "button" : _}
        tabindex=${h ? "0" : _}
        aria-label=${p}
        title=${p}
        @pointerdown=${s.onPointerDown}
        @pointermove=${s.onPointerMove}
        @pointercancel=${s.onPointerCancel}
        @pointerup=${s.onPointerUp}
        @click=${s.onClick}
        @contextmenu=${s.onContextMenu}
        @keydown=${s.onKeyDown}
      >
        ${this._renderPersonLeading(t, i, n)}
        <span class="pill-text">${o}${a ? d`<span class="pill-sub"> · ${a}</span>` : _}</span>
      </div>
    `;
  }
  _renderCountPill(t) {
    const e = this._getCountGesture(t), i = t.tapAction ?? this._config.tap_action, n = (i == null ? void 0 : i.action) !== "none" && !b(i) && t.matches.length > 0, o = n && this._expandedCountKey === t.key, a = b(i) || n || b(this._config.hold_action) || b(this._config.double_tap_action), c = t.highlighted ? Ji(t.color) : _, s = t.highlighted ? U(t.color) : "var(--mm-icon-color)";
    return d`
      <div
        class="pill ${t.highlighted ? "highlight" : ""} ${a ? "interactive" : ""}"
        style=${c}
        role=${a ? "button" : _}
        tabindex=${a ? "0" : _}
        aria-expanded=${n ? o ? "true" : "false" : _}
        aria-label=${t.tooltip}
        title=${t.tooltip}
        @pointerdown=${e.onPointerDown}
        @pointermove=${e.onPointerMove}
        @pointercancel=${e.onPointerCancel}
        @pointerup=${e.onPointerUp}
        @click=${e.onClick}
        @contextmenu=${e.onContextMenu}
        @keydown=${e.onKeyDown}
      >
        <ha-icon .icon=${t.icon} style="color:${s};"></ha-icon>
        <span class="pill-text">${t.text}</span>
        ${n ? d`<ha-icon
              class="pill-chevron ${o ? "open" : ""}"
              icon="mdi:chevron-down"
            ></ha-icon>` : _}
      </div>
    `;
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const t = (this._config.entities || []).map((c) => this.hass.states[c]).filter((c) => !!c), e = this._collectCountPills(), i = (this._config.active_only_entities || []).map((c) => this.hass.states[c]).filter((c) => !!(c && re(c))), n = t.length + e.length + i.length, o = [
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
        <div class=${o}>
          <div class="pill" aria-label=${c} title=${c}>
            <ha-icon icon="mdi:check-circle-outline" style="color:${$.green.hex};"></ha-icon>
            <span class="pill-text">${c}</span>
          </div>
        </div>
      `;
    }
    this.toggleAttribute("hidden", !1);
    const a = this._expandedCountKey ? e.find((c) => {
      const s = c.tapAction ?? this._config.tap_action;
      return c.key === this._expandedCountKey && (s == null ? void 0 : s.action) !== "none" && !b(s) && c.matches.length > 0;
    }) : void 0;
    return this._expandedFoundInRender = !!a, d`
      <div style="position:relative;">
        ${this._feedback.renderConfirm()}
        <div class=${o}>
          ${t.map((c) => {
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
          ${e.map((c) => this._renderCountPill(c))}
          ${i.map((c) => {
      const s = this._describe(c), l = yt(c);
      return this._renderPill(
        c,
        "pill highlight",
        s.icon,
        U(l),
        s.text,
        s.sub,
        Ji(l)
      );
    })}
        </div>
        ${a ? this._renderCountDrawer(a) : _}
      </div>
    `;
  }
};
mi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _expandedCountKey: { state: !0 }
}, mi.styles = [
  At,
  dt`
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
let Qi = mi;
gt("matte-pill-bar", Qi);
const ui = class ui extends st {
  constructor() {
    super(...arguments), this._feedback = new Tt(this), this._gesture = new St({
      onTap: () => {
        const t = this._effectiveTapAction();
        !this.hass || !this._config || !b(t) || M(
          this,
          this.hass,
          t,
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
        var t;
        return b((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return b((t = this._config) == null ? void 0 : t.double_tap_action);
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
  setConfig(t) {
    if (!t.entity) throw new Error("Entity is required");
    this._config = {
      highlight_when_active: !1,
      show_entity_picture: !1,
      ...t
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
        R(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Y("Appearance", "mdi:palette-outline", [
          {
            name: "color",
            selector: {
              select: {
                options: Wt,
                custom_value: !0,
                mode: "dropdown"
              }
            }
          },
          R(
            { name: "highlight_when_active", selector: { boolean: {} } },
            { name: "show_entity_picture", selector: { boolean: {} } }
          )
        ]),
        Et()
      ],
      computeLabel: Pt({
        color: "Icon / Highlight Color",
        highlight_when_active: "Highlight When Active",
        show_entity_picture: "Show Entity Picture"
      }),
      computeHelper: Mt({
        color: "Pick an accent name or enter a custom hex color.",
        highlight_when_active: "Adds a tinted border and glow while the entity is active.",
        show_entity_picture: "Displays circular entity_picture avatar on person entities.",
        tap_action: "Defaults to More Info if not set."
      })
    };
  }
  _describe(t) {
    var c, s;
    const e = t.entity_id.split(".")[0], i = String(((c = t.attributes) == null ? void 0 : c.device_class) || "").toLowerCase(), n = (s = this._config.name) == null ? void 0 : s.trim(), o = n || t.attributes.friendly_name || t.entity_id, a = re(t);
    if (e === "person")
      return {
        icon: Oo(this.hass, t.state),
        color: "var(--mm-icon-color)",
        text: o,
        sub: Do(t.state)
      };
    if (e === "lock") {
      const l = t.state === "locked";
      return {
        icon: l ? "mdi:lock" : "mdi:lock-open-variant",
        color: l ? $.green.hex : $.red.hex,
        text: n || (l ? "Locked" : "Unlocked"),
        sub: n ? l ? "Locked" : "Unlocked" : void 0
      };
    }
    if (e === "scene")
      return {
        icon: t.attributes.icon || "mdi:palette",
        color: $.amber.hex,
        text: o
      };
    if (e === "sensor") {
      const l = Number(t.state), h = t.attributes.unit_of_measurement || "";
      let m = t.attributes.icon || "mdi:gauge", p = "var(--mm-icon-color)", g = `${t.state} ${h}`.trim();
      return i === "temperature" ? (m = "mdi:thermometer", p = $.amber.hex, g = `${Number.isNaN(l) ? t.state : l.toFixed(1)}${h}`) : i === "humidity" ? (m = "mdi:water", p = $.blue.hex, g = `${Number.isNaN(l) ? t.state : Math.round(l)}${h}`) : i === "carbon_dioxide" || t.entity_id.includes("co2") ? (m = "mdi:molecule-co2", p = Number.isNaN(l) ? "var(--mm-icon-color)" : l < 800 ? $.green.hex : l < 1200 ? $.amber.hex : $.red.hex, g = Number.isNaN(l) ? `CO₂ ${t.state}` : `CO₂ ${Math.round(l)} ppm`) : (i === "volatile_organic_compounds" || i === "volatile_organic_compounds_parts" || t.entity_id.includes("tvoc")) && (m = "mdi:weather-windy", p = "#2DD4BF", g = Number.isNaN(l) ? `TVOC ${t.state}` : `TVOC ${Math.round(l)}`), n ? { icon: m, color: p, text: n, sub: g } : { icon: m, color: p, text: g };
    }
    return e === "binary_sensor" ? {
      icon: t.attributes.icon || zo(i),
      color: a ? yt(t) : "var(--mm-icon-color)",
      text: o
    } : e === "climate" ? {
      icon: t.attributes.icon || "mdi:thermostat",
      color: a ? yt(t) : "var(--mm-icon-color)",
      text: o
    } : e === "water_heater" ? {
      icon: t.attributes.icon || "mdi:water-boiler",
      color: a ? yt(t) : "var(--mm-icon-color)",
      text: o
    } : e === "cover" ? {
      icon: t.attributes.icon || (a ? "mdi:blinds-open" : "mdi:blinds"),
      color: a ? yt(t) : "var(--mm-icon-color)",
      text: o
    } : e === "media_player" ? {
      icon: t.attributes.icon || (a ? "mdi:play-circle-outline" : "mdi:television"),
      color: a ? yt(t) : "var(--mm-icon-color)",
      text: o
    } : e === "alarm_control_panel" ? {
      icon: t.attributes.icon || (a ? "mdi:shield-alert" : "mdi:shield-check"),
      color: a ? yt(t) : $.green.hex,
      text: o
    } : e === "vacuum" ? {
      icon: t.attributes.icon || "mdi:robot-vacuum",
      color: a ? yt(t) : "var(--mm-icon-color)",
      text: o
    } : {
      icon: t.attributes.icon || "mdi:circle-medium",
      color: a ? yt(t) : "var(--mm-icon-color)",
      text: o
    };
  }
  render() {
    var S, x, w, A, E;
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t)
      return d`
        <div class="pill missing" title=${`Entity not found: ${this._config.entity}`}>
          <ha-icon .icon=${"mdi:alert-circle-outline"} style="color:var(--mm-subtle);"></ha-icon>
          <span class="pill-text">${this._config.entity}</span>
        </div>
      `;
    const e = t.state === "unavailable" || t.state === "unknown", i = e ? {
      icon: t.attributes.icon || "mdi:alert-circle-outline",
      color: "var(--mm-subtle)",
      text: ((S = this._config.name) == null ? void 0 : S.trim()) || t.attributes.friendly_name || t.entity_id,
      sub: void 0
    } : this._describe(t), n = ((x = this._config.icon) == null ? void 0 : x.trim()) || i.icon, o = !e && re(t), a = (w = this._config.color) != null && w.trim() ? Ro(this._config.color, $.blue.hex) : void 0, c = !!this._config.highlight_when_active && o, s = a || yt(t), l = e ? "var(--mm-subtle)" : c ? U(s) : a || i.color, h = c ? Ji(s) : _, m = t.entity_id.split(".")[0], p = this._config.show_entity_picture && m === "person" && !e && typeof ((A = t.attributes) == null ? void 0 : A.entity_picture) == "string" && t.attributes.entity_picture.trim() ? t.attributes.entity_picture.trim() : void 0, g = String(t.state).toLowerCase() === "home" ? $.green.hex : String(t.state).toLowerCase() === "not_home" ? "var(--mm-subtle)" : $.blue.hex, f = b(this._effectiveTapAction()) || b(this._config.hold_action) || b(this._config.double_tap_action), v = ((E = this._config.name) == null ? void 0 : E.trim()) || t.attributes.friendly_name || t.entity_id, y = i.sub ? `${v}: ${i.sub}` : i.text === v ? v : `${v}: ${i.text}`;
    return d`
      <div
        class="pill ${e ? "unavailable" : ""} ${p ? "has-avatar" : ""} ${f ? "interactive" : ""} ${this._feedback.stateClass}"
        style=${h}
        role=${f ? "button" : _}
        tabindex=${f ? "0" : _}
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
        ${p ? d`
              <span class="pill-avatar-wrap">
                <img class="pill-avatar" src=${p} alt="" />
                <span class="pill-avatar-dot" style="background:${g};"></span>
              </span>
            ` : d`<ha-icon .icon=${n} style="color:${l};"></ha-icon>`}
        <span class="pill-text"
          >${i.text}${i.sub ? d`<span class="pill-sub"> · ${i.sub}</span>` : _}</span
        >
      </div>
    `;
  }
};
ui.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, ui.styles = [
  At,
  dt`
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
let tn = ui;
gt("matte-pill-badge", tn);
const pi = class pi extends st {
  constructor() {
    super(...arguments), this._gestures = /* @__PURE__ */ new Map(), this._feedback = new Tt(this);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gestures.forEach((t) => t.clear()), this._gestures.clear(), this._feedback.clear();
  }
  setConfig(t) {
    this._config = {
      auto_color: !0,
      ...t,
      entities: t.entities ?? []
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
        Y("Appearance", "mdi:palette-outline", [
          { name: "auto_color", selector: { boolean: {} } }
        ]),
        Et()
      ],
      computeLabel: Pt({
        entities: "Summary Metrics"
      }),
      computeHelper: Mt({
        entities: "Pick 2–4 sensors for equal hairline-divided columns."
      })
    };
  }
  _getGesture(t) {
    let e = this._gestures.get(t);
    return e || (e = new St({
      onTap: () => {
        var i;
        !this.hass || !this._config || (b(this._config.tap_action) ? M(
          this,
          this.hass,
          this._config.tap_action,
          t,
          "light",
          this._feedback.actionCallbacks
        ) : ((i = this.hass.states[t]) == null ? void 0 : i.state) === "unavailable" && M(this, this.hass, { action: "more-info" }, t, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || !b(this._config.hold_action) || M(
          this,
          this.hass,
          this._config.hold_action,
          t,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || !b(this._config.double_tap_action) || M(
          this,
          this.hass,
          this._config.double_tap_action,
          t,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => {
        var i, n, o;
        return b((i = this._config) == null ? void 0 : i.tap_action) || ((o = (n = this.hass) == null ? void 0 : n.states[t]) == null ? void 0 : o.state) === "unavailable";
      },
      hasHold: () => {
        var i;
        return b((i = this._config) == null ? void 0 : i.hold_action);
      },
      hasDoubleTap: () => {
        var i;
        return b((i = this._config) == null ? void 0 : i.double_tap_action);
      }
    }), this._gestures.set(t, e)), e;
  }
  _renderCell(t) {
    var g;
    const e = t.attributes.device_class, i = t.state === "unavailable", n = Number(t.state), o = t.attributes.unit_of_measurement || "";
    let a = d`<ha-icon
      .icon=${t.attributes.icon || "mdi:gauge"}
    ></ha-icon>`, c = i ? "Unavailable" : `${t.state}${o}`;
    if (e === "temperature")
      a = d`<ha-icon icon="mdi:thermometer"></ha-icon>`, c = i ? "Unavailable" : `${Number.isNaN(n) ? t.state : n.toFixed(1)}${o || "°C"}`;
    else if (e === "humidity")
      a = d`<ha-icon icon="mdi:water"></ha-icon>`, c = i ? "Unavailable" : `${Number.isNaN(n) ? t.state : Math.round(n)}%`;
    else if (e === "carbon_dioxide" || t.entity_id.includes("co2"))
      a = d`CO₂`, c = i ? "Unavailable" : `${Number.isNaN(n) ? t.state : Math.round(n)}`;
    else if (e === "battery" || t.entity_id.includes("charge_level")) {
      const f = Number.isNaN(n) ? 0 : Math.min(100, Math.max(0, Math.round(n))), v = Math.round(f / 10) * 10, y = i || Number.isNaN(n) ? "mdi:battery-outline" : v >= 100 ? "mdi:battery" : v <= 0 ? "mdi:battery-outline" : `mdi:battery-${v}`;
      a = d`<ha-icon .icon=${t.attributes.icon || y}></ha-icon>`, c = i ? "Unavailable" : `${Number.isNaN(n) ? t.state : Math.round(n)}%`;
    }
    const s = i ? null : Ve(
      t,
      (g = this._config.thresholds) == null ? void 0 : g[t.entity_id],
      this._config.auto_color !== !1
    ), l = (s == null ? void 0 : s.level) === "warning" || (s == null ? void 0 : s.level) === "critical", h = b(this._config.tap_action) || b(this._config.hold_action) || b(this._config.double_tap_action) || i, m = this._getGesture(t.entity_id), p = `${t.attributes.friendly_name || t.entity_id}: ${c}`;
    return d`
      <div
        class="cell ${h ? "interactive" : ""} ${i ? "unavailable" : ""}"
        role=${h ? "button" : _}
        tabindex=${h ? "0" : _}
        aria-label=${p}
        title=${p}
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
          style=${s ? `color:${U(s.hex)};` : ""}
        >
          ${a}
        </div>
        <div
          class="val"
          style=${s && l ? `color:${U(s.hex)};text-shadow:0 0 10px color-mix(in srgb, ${s.hex} 35%, transparent);` : ""}
        >
          ${c}
        </div>
      </div>
    `;
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const t = (this._config.entities || []).map((i) => this.hass.states[i]).filter((i) => !!i);
    if (!t.length) return d``;
    const e = t.every((i) => i.state === "unavailable");
    return d`
      <div
        class="bar ${e ? "unavailable" : ""} ${this._feedback.stateClass}"
        style="position:relative;grid-template-columns: repeat(${t.length}, minmax(0, 1fr));"
      >
        ${this._feedback.renderConfirm()}
        ${t.map((i) => this._renderCell(i))}
      </div>
    `;
  }
};
pi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, pi.styles = [
  At,
  dt`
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
let en = pi;
gt("matte-summary-bar", en);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ka = (r) => (t, e) => {
  e !== void 0 ? e.addInitializer(() => {
    customElements.define(r, t);
  }) : customElements.define(r, t);
};
var Sa = Object.create, Pn = Object.defineProperty, Ta = Object.getOwnPropertyDescriptor, Ho = (r, t) => (t = Symbol[r]) ? t : Symbol.for("Symbol." + r), Fo = (r) => {
  throw TypeError(r);
}, Ca = (r, t, e) => t in r ? Pn(r, t, { enumerable: !0, configurable: !0, writable: !0, value: e }) : r[t] = e, Aa = (r, t) => Pn(r, "name", { value: t, configurable: !0 }), Ea = (r) => [, , , Sa((r == null ? void 0 : r[Ho("metadata")]) ?? null)], Pa = ["class", "method", "getter", "setter", "accessor", "field", "value", "get", "set"], Lo = (r) => r !== void 0 && typeof r != "function" ? Fo("Function expected") : r, Ma = (r, t, e, i, n) => ({ kind: Pa[r], name: t, metadata: i, addInitializer: (o) => e._ ? Fo("Already initialized") : n.push(Lo(o || null)) }), Na = (r, t) => Ca(t, Ho("metadata"), r[3]), Da = (r, t, e, i) => {
  for (var n = 0, o = r[t >> 1], a = o && o.length; n < a; n++) o[n].call(e);
  return i;
}, Ra = (r, t, e, i, n, o) => {
  var a, c, s, l = t & 7, h = !1, m = 0, p = r[m] || (r[m] = []), g = l && (n = n.prototype, l < 5 && (l > 3 || !h) && Ta(n, e));
  Aa(n, e);
  for (var f = i.length - 1; f >= 0; f--)
    s = Ma(l, e, c = {}, r[3], p), a = (0, i[f])(n, s), c._ = 1, Lo(a) && (n = a);
  return Na(r, n), g && Pn(n, e, g), h ? l ^ 4 ? o : g : n;
}, Uo, Mn, Bo;
Uo = [ka("matte-timer-card")];
class ri extends (Bo = st) {
  constructor() {
    super(), this._feedback = new Tt(this), this._dialogOpen = !1, this._minutes = 30, this._hvacMode = "off", this._temperature = 21, this._fanMode = "auto", this._zone = "";
  }
  static get styles() {
    return dt`
      :host {
        display: block;
        --mm-card-padding: 16px;
        --mm-card-radius: 12px;
        --mm-bg-color: var(--ha-card-background);
        --mm-text-primary: var(--primary-text-color);
        --mm-text-secondary: var(--secondary-text-color);
        --mm-accent-color: var(--accent-color);
        --mm-border-color: var(--divider-color, rgba(0, 0, 0, 0.12));
      }

      .card {
        padding: var(--mm-card-padding);
        border-radius: var(--mm-card-radius);
        background: var(--mm-bg-color);
        cursor: pointer;
        transition: box-shadow 0.2s ease;
      }

      .card:hover {
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
      }

      .card-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 12px;
      }

      .card-title {
        font-size: 18px;
        font-weight: 500;
        color: var(--mm-text-primary);
        margin: 0;
      }

      .card-subtitle {
        font-size: 13px;
        color: var(--mm-text-secondary);
        margin-top: 4px;
      }

      .timer-icon {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: var(--mm-accent-color);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 24px;
      }

      .dialog-container {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
      }

      .dialog {
        background: var(--mm-bg-color);
        border-radius: 16px;
        padding: 24px;
        width: 90%;
        max-width: 400px;
        max-height: 90vh;
        overflow-y: auto;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
      }

      .dialog-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
        padding-bottom: 16px;
        border-bottom: 1px solid var(--mm-border-color);
      }

      .dialog-title {
        font-size: 20px;
        font-weight: 600;
        color: var(--mm-text-primary);
        margin: 0;
      }

      .close-btn {
        background: none;
        border: none;
        font-size: 24px;
        color: var(--mm-text-secondary);
        cursor: pointer;
        padding: 8px;
        border-radius: 50%;
        transition: background 0.2s;
      }

      .close-btn:hover {
        background: rgba(0, 0, 0, 0.1);
      }

      .form-group {
        margin-bottom: 20px;
      }

      .form-label {
        display: block;
        font-size: 13px;
        font-weight: 500;
        color: var(--mm-text-secondary);
        margin-bottom: 8px;
        text-transform: capitalize;
      }

      .form-input {
        width: 100%;
        padding: 12px 16px;
        border: 1px solid var(--mm-border-color);
        border-radius: 8px;
        font-size: 16px;
        background: var(--mm-bg-color);
        color: var(--mm-text-primary);
        transition: border-color 0.2s;
      }

      .form-input:focus {
        outline: none;
        border-color: var(--mm-accent-color);
      }

      .form-select {
        width: 100%;
        padding: 12px 16px;
        border: 1px solid var(--mm-border-color);
        border-radius: 8px;
        font-size: 16px;
        background: var(--mm-bg-color);
        color: var(--mm-text-primary);
        cursor: pointer;
      }

      .form-select:focus {
        outline: none;
        border-color: var(--mm-accent-color);
      }

      .form-hint {
        font-size: 12px;
        color: var(--mm-text-secondary);
        margin-top: 6px;
      }

      .action-buttons {
        display: flex;
        gap: 12px;
        margin-top: 24px;
      }

      .btn {
        flex: 1;
        padding: 14px 20px;
        border: none;
        border-radius: 8px;
        font-size: 15px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s;
      }

      .btn-primary {
        background: var(--mm-accent-color);
        color: white;
      }

      .btn-primary:hover {
        opacity: 0.9;
        transform: translateY(-1px);
      }

      .btn-secondary {
        background: transparent;
        color: var(--mm-text-secondary);
        border: 1px solid var(--mm-border-color);
      }

      .btn-secondary:hover {
        background: rgba(0, 0, 0, 0.05);
      }

      .loading {
        opacity: 0.6;
        pointer-events: none;
      }

      .error {
        color: #d32f2f;
        font-size: 13px;
        margin-top: 8px;
      }
    `;
  }
  connectedCallback() {
    super.connectedCallback(), this._config && this._config.entity && (this._zone = this._config.entity);
  }
  render() {
    return d`
      <div class="card" @click=${this._openDialog}>
        <div class="card-header">
          <div>
            <h2 class="card-title">${this._config.name || "Timer Settings"}</h2>
            <p class="card-subtitle">Schedule HVAC action</p>
          </div>
          <div class="timer-icon">⏱️</div>
        </div>
      </div>

      ${this._dialogOpen ? this._renderDialog() : _}
    `;
  }
  _openDialog() {
    if (this._dialogOpen = !0, this.hass && this._config.entity) {
      const t = this._config.entity, e = this.hass.states[`input_number.${t}_ac_queued_temp`], i = this.hass.states[`input_select.${t}_ac_queued_fan`], n = this.hass.states[`input_select.${t}_ac_queued_mode`];
      e != null && e.state && (this._temperature = parseFloat(e.state)), i != null && i.state && (this._fanMode = i.state), n != null && n.state && (this._hvacMode = n.state);
    }
  }
  _renderDialog() {
    return d`
      <div class="dialog-container" @click=${this._closeDialog}>
        <div class="dialog" @click=${(t) => t.stopPropagation()}>
          <div class="dialog-header">
            <h2 class="dialog-title">Schedule HVAC Action</h2>
            <button class="close-btn" @click=${this._closeDialog}>×</button>
          </div>

          <div class="form-group">
            <label class="form-label">Zone</label>
            <input
              type="text"
              class="form-input"
              .value=${this._zone}
              @input=${(t) => {
      this._zone = t.target.value;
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
              .value=${this._minutes}
              @input=${(t) => {
      this._minutes = parseFloat(t.target.value) || 0;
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
              .value=${this._hvacMode}
              @change=${(t) => {
      this._hvacMode = t.target.value;
    }}
            >
              <option value="off">off</option>
              <option value="heat">heat</option>
              <option value="cool">cool</option>
              <option value="dry">dry</option>
              <option value="fan_only">fan_only</option>
              <option value="auto">auto</option>
            </select>
            <div class="form-hint">Target HVAC mode</div>
          </div>

          <div class="form-group">
            <label class="form-label">Temperature (°C)</label>
            <input
              type="number"
              class="form-input"
              .value=${this._temperature}
              @input=${(t) => {
      this._temperature = parseFloat(t.target.value) || 21;
    }}
              min="16"
              max="30"
              step="0.5"
            />
            <div class="form-hint">Target temperature (ignored when mode is off)</div>
          </div>

          <div class="form-group">
            <label class="form-label">Fan Mode</label>
            <select
              class="form-select"
              .value=${this._fanMode}
              @change=${(t) => {
      this._fanMode = t.target.value;
    }}
            >
              <option value="auto">auto</option>
              <option value="low">low</option>
              <option value="medium">medium</option>
              <option value="high">high</option>
            </select>
            <div class="form-hint">Optional fan mode (ignored when mode is off)</div>
          </div>

          <div class="action-buttons">
            <button
              class="btn btn-primary"
              @click=${this._executeTimer}
              ?class.loading=${this._feedback.pending}
            >
              Schedule Action
            </button>
            <button class="btn btn-secondary" @click=${this._closeDialog}>
              Cancel
            </button>
          </div>

          ${this._feedback.error ? d`<div class="error">Failed to schedule action</div>` : _}
        </div>
      </div>
    `;
  }
  _closeDialog() {
    this._dialogOpen = !1;
  }
  async _executeTimer() {
    if (!this.hass || !this._config.entity) return;
    const t = this._zone || this._config.entity, e = this._minutes, i = this._hvacMode, n = this._temperature, o = this._fanMode;
    try {
      await this.hass.callService("input_select", "select_option", {
        entity_id: `input_select.${t}_ac_queued_mode`,
        option: i
      }), i !== "off" && n && await this.hass.callService("input_number", "set_value", {
        entity_id: `input_number.${t}_ac_queued_temp`,
        value: n
      }), i !== "off" && o && await this.hass.callService("input_select", "select_option", {
        entity_id: `input_select.${t}_ac_queued_fan`,
        option: o
      }), await this.hass.callService("timer", "start", {
        entity_id: `timer.${t}_ac_delay`,
        duration: e * 60
      }), this._feedback.clear(), this._closeDialog();
    } catch (a) {
      this._feedback.error = !0, console.error("Failed to execute timer:", a);
    }
  }
  updated(t) {
    if (super.updated(t), t.has("_config")) {
      const e = t.get("_config");
      e && e.entity && (this._zone = e.entity);
    }
  }
  static getConfigElement() {
    return document.createElement("matte-timer-card-editor");
  }
}
Mn = Ea(Bo);
ri = Ra(Mn, 0, "MatteTimerCard", Uo, ri);
Da(Mn, 1, ri);
const Nn = class Nn extends st {
  constructor() {
    super(), this._config = { type: "matte-timer-card", entity: "" };
  }
  setConfig(t) {
    this._config = t;
  }
  render() {
    return d`
      <ha-form-group>
        <ha-textfield
          label="Entity"
          .value=${this._config.entity || ""}
          @input=${(t) => {
      const e = t.target;
      this._config = { ...this._config, entity: e.value }, En(this, this._config);
    }}
        ></ha-textfield>
      </ha-form-group>
    `;
  }
};
Nn.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
};
let nn = Nn;
gt("matte-timer-card-editor", nn);
gt("matte-timer-card", ri);
const Ge = dt`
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
`, Io = dt`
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
`, we = dt`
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
`, za = [56, 189, 248], Oa = [245, 158, 11], Qt = [52, 211, 153], Bt = [96, 165, 250], le = [56, 189, 248], eo = 128, io = 256, no = ["heat", "cool", "heat_cool", "auto", "dry", "fan_only", "off"], gi = class gi extends st {
  constructor() {
    super(), this._ticker = new Vt(this), this._feedback = new Tt(this), this._optimistic = new xe(this), this._lastEntityRef = null, this._clearDraftTimer = null, this._isDragging = !1, this._gesture = new St({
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
        var t;
        return b((t = this._config) == null ? void 0 : t.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var t;
        return b((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return b((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._draftTemp = null, this._scheduleDialogOpen = !1, this._scheduleMinutes = 30, this._scheduleHvacMode = "off", this._scheduleTemperature = 21, this._scheduleFanMode = "auto";
  }
  _isEntityUnavailable() {
    var t, e;
    return oe((e = this.hass) == null ? void 0 : e.states[((t = this._config) == null ? void 0 : t.entity) ?? ""]);
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), this._ticker.sync((t = this._config) == null ? void 0 : t.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._optimistic.clear(), this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null), this._ticker.clear();
  }
  willUpdate(t) {
    var e, i;
    t.has("hass") && ((e = this._config) != null && e.entity) && this._optimistic.reconcile((i = this.hass) == null ? void 0 : i.states[this._config.entity]);
  }
  updated(t) {
    var e, i;
    if (t.has("hass") && this._draftTemp !== null && !this._isDragging) {
      const n = (i = this.hass) == null ? void 0 : i.states[((e = this._config) == null ? void 0 : e.entity) ?? ""];
      n && n !== this._lastEntityRef && (this._draftTemp = null, this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null));
    }
  }
  setConfig(t) {
    if (!t.entity)
      throw new Error("Climate entity is required");
    this._config = { ...t }, this._ticker.sync(this._config.secondary_info);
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
        R(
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
          R(
            { name: "show_steppers", selector: { boolean: {} } },
            { name: "show_swing_modes", selector: { boolean: {} } }
          ),
          {
            name: "humidity_entity",
            selector: { entity: { domain: "sensor", device_class: "humidity" } }
          },
          R(
            { name: "show_power", selector: { boolean: {} } },
            { name: "read_only", selector: { boolean: {} } }
          )
        ]),
        Y("Temperature Range & Colors", "mdi:thermometer-lines", [
          R(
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
          R(
            { name: "cold_color", selector: { color_rgb: {} } },
            { name: "hot_color", selector: { color_rgb: {} } }
          )
        ]),
        Y("Appearance", "mdi:palette-outline", [
          {
            name: "secondary_info",
            selector: {
              select: {
                options: Gt,
                mode: "dropdown"
              }
            }
          }
        ]),
        Et()
      ],
      computeLabel: Pt({
        entity: "Climate Entity",
        humidity_entity: "Humidity Sensor",
        hvac_modes: "HVAC Modes Override",
        show_steppers: "Show − / + Steppers",
        show_swing_modes: "Show Swing Modes",
        show_power: "Show Header Power Toggle",
        min_temp: "Minimum Temperature",
        max_temp: "Maximum Temperature",
        step: "Temperature Step",
        cold_color: "Cold Color",
        hot_color: "Hot Color"
      }),
      computeHelper: Mt({
        hvac_modes: "Leave empty to auto-detect supported modes from the entity.",
        humidity_entity: "Optional override if the thermostat lacks current_humidity.",
        min_temp: "Leave blank to use the entity's default minimum.",
        max_temp: "Leave blank to use the entity's default maximum."
      })
    };
  }
  _onInput(t) {
    var e;
    (e = this._config) != null && e.read_only || (this._isDragging = !0, this._draftTemp = Number(t.target.value));
  }
  _commitTemp(t, e = "light") {
    var n;
    this._isDragging = !1, this._draftTemp = t, this._lastEntityRef = ((n = this.hass) == null ? void 0 : n.states[this._config.entity]) ?? null, this._clearDraftTimer !== null && window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = window.setTimeout(() => {
      this._draftTemp = null, this._clearDraftTimer = null;
    }, 1500), L(this, e);
    const i = this.hass.callService("climate", "set_temperature", {
      entity_id: this._config.entity,
      temperature: t
    });
    i && typeof i.catch == "function" && i.catch(() => {
      this._draftTemp = null;
    }), this._feedback.track(i);
  }
  _onChange(t) {
    var i;
    if ((i = this._config) != null && i.read_only) return;
    const e = Number(t.target.value);
    this._commitTemp(e, "light");
  }
  _stepTemp(t, e, i, n, o) {
    var l;
    if ((l = this._config) != null && l.read_only) return;
    const a = Math.min(n, Math.max(i, t + e)), c = Number((i + Math.round((a - i) / o) * o).toFixed(2)), s = Math.min(n, Math.max(i, c));
    s !== t && this._commitTemp(s, "selection");
  }
  _setSwingMode(t) {
    var e;
    (e = this._config) != null && e.read_only || this._feedback.callService(
      this.hass,
      "climate",
      "set_swing_mode",
      { entity_id: this._config.entity, swing_mode: t },
      "selection"
    );
  }
  _setSwingHorizontalMode(t) {
    var e;
    (e = this._config) != null && e.read_only || this._feedback.callService(
      this.hass,
      "climate",
      "set_swing_horizontal_mode",
      {
        entity_id: this._config.entity,
        swing_horizontal_mode: t
      },
      "selection"
    );
  }
  _setMode(t) {
    var e;
    (e = this._config) != null && e.read_only || this._feedback.callService(
      this.hass,
      "climate",
      "set_hvac_mode",
      { entity_id: this._config.entity, hvac_mode: t },
      "selection"
    );
  }
  _setFanMode(t) {
    var e;
    (e = this._config) != null && e.read_only || this._feedback.callService(
      this.hass,
      "climate",
      "set_fan_mode",
      { entity_id: this._config.entity, fan_mode: t },
      "selection"
    );
  }
  _setPresetMode(t) {
    var e;
    (e = this._config) != null && e.read_only || this._feedback.callService(
      this.hass,
      "climate",
      "set_preset_mode",
      { entity_id: this._config.entity, preset_mode: t },
      "selection"
    );
  }
  _togglePower(t, e, i, n, o) {
    var c, s;
    if ((c = this._config) != null && c.read_only) return;
    L(this, "medium");
    const a = (s = this.hass) == null ? void 0 : s.states[this._config.entity];
    this._optimistic.run(t, a, this._feedback, () => t ? !i || (e & io) !== 0 ? this.hass.callService("climate", "turn_on", {
      entity_id: this._config.entity
    }) : o ? this.hass.callService("climate", "set_hvac_mode", {
      entity_id: this._config.entity,
      hvac_mode: o
    }) : this.hass.callService("climate", "turn_on", {
      entity_id: this._config.entity
    }) : !i || (e & eo) !== 0 ? this.hass.callService("climate", "turn_off", {
      entity_id: this._config.entity
    }) : n.includes("off") ? this.hass.callService("climate", "set_hvac_mode", {
      entity_id: this._config.entity,
      hvac_mode: "off"
    }) : this.hass.callService("climate", "turn_off", {
      entity_id: this._config.entity
    }));
  }
  _formatOptionLabel(t) {
    return t.replace(/_/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
  }
  _openScheduleDialog() {
    this._scheduleDialogOpen = !0;
  }
  _closeScheduleDialog() {
    this._scheduleDialogOpen = !1;
  }
  _executeScheduledAction(t, e, i, n) {
    var c;
    if (!((c = this.hass) == null ? void 0 : c.states[this._config.entity])) return;
    const a = this._config.entity.split(".").pop() || "climate";
    this.hass.callService("input_select", "select_option", {
      entity_id: `input_select.${a}_ac_queued_mode`,
      option: e
    }), e !== "off" && i !== void 0 && this.hass.callService("input_number", "set_value", {
      entity_id: `input_number.${a}_ac_queued_temp`,
      value: i
    }), e !== "off" && n !== void 0 && this.hass.callService("input_select", "select_option", {
      entity_id: `input_select.${a}_ac_queued_fan`,
      option: n
    }), this.hass.callService("timer", "start", {
      entity_id: `timer.${a}_ac_delay`,
      duration: t * 60
    }), this._closeScheduleDialog();
  }
  render() {
    var Dn, Rn, zn;
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return jt(this._config.entity);
    const e = (O) => {
      if (O == null || O === "") return null;
      const mt = Number(O);
      return Number.isFinite(mt) ? mt : null;
    }, i = (zn = (Rn = (Dn = this.hass) == null ? void 0 : Dn.config) == null ? void 0 : Rn.unit_system) == null ? void 0 : zn.temperature, n = e(t.attributes.min_temp), o = e(t.attributes.max_temp), a = e(t.attributes.target_temp_step), c = i === "°F" || !i && (o !== null && o > 45 || this._config.max_temp !== void 0 && this._config.max_temp > 45), s = i || (c ? "°F" : "°C"), l = this._config.min_temp ?? (n !== null ? n : c ? 60 : 16), h = this._config.max_temp ?? (o !== null ? o : c ? 86 : 30), m = this._config.step ?? (a !== null && a > 0 ? a : c ? 1 : 0.5), p = h - l > 0 ? h - l : 1, g = t.attributes.temperature, f = g != null && g !== "" && !Number.isNaN(Number(g)), v = t.state === "cool", y = t.state === "dry", S = t.state === "fan_only", x = t.state === "auto" || t.state === "heat_cool", w = t.state === "unavailable" || t.state === "unknown", A = t.state === "off" || w, E = w ? !0 : this._optimistic.value !== null ? !this._optimistic.value : A, H = !E && (this._draftTemp !== null || f), B = this._draftTemp ?? (f ? Number(g) : l), z = Math.min(h, Math.max(l, B)), j = (z - l) / p * 100, C = t.attributes.current_temperature, I = C != null && C !== "" && !Number.isNaN(Number(C)) ? Number(C) : null, q = I !== null ? Math.min(h, Math.max(l, I)) : null, P = q !== null ? (q - l) / p * 100 : null, F = this._config.humidity_entity ? this.hass.states[this._config.humidity_entity] : void 0, X = F && F.state !== "unavailable" && F.state !== "unknown" && F.state !== "" ? F.state : t.attributes.current_humidity, it = X != null && X !== "" && !Number.isNaN(Number(X)) ? Math.round(Number(X)) : null, W = at(this._config.cold_color, za), K = at(this._config.hot_color, Oa), rt = G(W), ht = G(K), ct = G(Qt), lt = G(Bt), N = G(le), V = me(W, K, j / 100), ft = G(V), _t = P !== null ? me(W, K, P / 100) : W, xt = G(_t), wt = E ? "var(--mm-icon-color)" : v ? rt : y ? N : S ? lt : x ? ct : ht, Zt = E ? "var(--mm-icon-bg)" : u(v ? W : y ? le : S ? Bt : x ? Qt : K, 0.18), ut = E ? "none" : v ? `0 0 14px ${u(W, 0.35)}` : y ? `0 0 14px ${u(le, 0.35)}` : S ? `0 0 14px ${u(Bt, 0.35)}` : x ? `0 0 14px ${u(Qt, 0.35)}` : `0 0 14px ${u(K, 0.35)}`, bt = E ? "mdi:thermostat" : v ? "mdi:snowflake" : y ? "mdi:water-percent" : S ? "mdi:fan" : x ? "mdi:autorenew" : "mdi:fire", Nt = H ? `width:${Xt(j)};opacity:1;background:linear-gradient(to right, ${rt} 0%, ${ft} 100%);` : "width:0%;opacity:0;", Dt = Ao(
      t.attributes.hvac_action || t.state || "off"
    ), Ft = {
      heat: {
        id: "heat",
        label: "Heat",
        icon: "mdi:fire",
        col: `color-mix(in srgb, ${ht} 85%, var(--mm-text))`,
        bg: u(K, 0.18),
        bdr: u(K, 0.45),
        glow: u(K, 0.28)
      },
      cool: {
        id: "cool",
        label: "Cool",
        icon: "mdi:snowflake",
        col: `color-mix(in srgb, ${rt} 85%, var(--mm-text))`,
        bg: u(W, 0.18),
        bdr: u(W, 0.45),
        glow: u(W, 0.28)
      },
      heat_cool: {
        id: "heat_cool",
        label: "Auto",
        icon: "mdi:autorenew",
        col: `color-mix(in srgb, ${ct} 85%, var(--mm-text))`,
        bg: u(Qt, 0.18),
        bdr: u(Qt, 0.45),
        glow: u(Qt, 0.28)
      },
      auto: {
        id: "auto",
        label: "Auto",
        icon: "mdi:autorenew",
        col: `color-mix(in srgb, ${ct} 85%, var(--mm-text))`,
        bg: u(Qt, 0.18),
        bdr: u(Qt, 0.45),
        glow: u(Qt, 0.28)
      },
      dry: {
        id: "dry",
        label: "Dry",
        icon: "mdi:water-percent",
        col: `color-mix(in srgb, ${N} 85%, var(--mm-text))`,
        bg: u(le, 0.18),
        bdr: u(le, 0.45),
        glow: u(le, 0.28)
      },
      fan_only: {
        id: "fan_only",
        label: "Fan",
        icon: "mdi:fan",
        col: `color-mix(in srgb, ${lt} 85%, var(--mm-text))`,
        bg: u(Bt, 0.18),
        bdr: u(Bt, 0.45),
        glow: u(Bt, 0.28)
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
    }, vt = Array.isArray(this._config.hvac_modes) && this._config.hvac_modes.length > 0 ? this._config.hvac_modes : null, Rt = Array.isArray(t.attributes.hvac_modes) ? t.attributes.hvac_modes : [];
    let Z;
    if (vt)
      Z = vt;
    else if (Rt.length > 0) {
      const O = no.filter((Ri) => Rt.includes(Ri)), mt = Rt.filter((Ri) => !no.includes(Ri));
      Z = [...O, ...mt];
    } else
      Z = ["heat", "cool", "auto", "fan_only", "off"];
    const Ct = Z.map((O) => Ft[O] ? Ft[O] : {
      id: O,
      label: this._formatOptionLabel(O),
      icon: "mdi:thermostat",
      col: `color-mix(in srgb, ${lt} 85%, var(--mm-text))`,
      bg: u(Bt, 0.18),
      bdr: u(Bt, 0.45),
      glow: u(Bt, 0.28)
    }), zt = Array.isArray(t.attributes.fan_modes) ? t.attributes.fan_modes : [], $t = t.attributes.fan_mode, nt = zt.length > 0 && !E, Ot = Array.isArray(t.attributes.swing_modes) ? t.attributes.swing_modes : [], J = t.attributes.swing_mode, k = this._config.show_swing_modes !== !1 && Ot.length > 0 && !E, Q = Array.isArray(t.attributes.swing_horizontal_modes) ? t.attributes.swing_horizontal_modes : [], Ht = t.attributes.swing_horizontal_mode, Ut = this._config.show_swing_modes !== !1 && Q.length > 0 && !E, qt = Array.isArray(t.attributes.preset_modes) ? t.attributes.preset_modes : [], T = t.attributes.preset_mode, pt = qt.length > 0 && !E, ot = v ? W : y ? le : S ? Bt : x ? Qt : K, Yt = G(ot), Jt = t.attributes.supported_features, $e = Jt != null && Jt !== "" && !Number.isNaN(Number(Jt)), qe = $e ? Number(Jt) : 0, Mi = !$e || (qe & (eo | io)) !== 0 || Rt.includes("off"), Ye = this._config.show_power === !0 || this._config.show_power !== !1 && Mi, ke = Z.find((O) => O !== "off") ?? Rt.find((O) => O !== "off"), Se = this._optimistic.value === !1 && !A ? "Off" : this._optimistic.value === !0 && A ? ke ? this._formatOptionLabel(ke) : "On" : Dt, Te = !!this._config.show_steppers && H, pe = this._config.secondary_info, ne = Se, Ce = Kt(t, pe, ne), Ni = (pe === "last-changed" || pe === "last-updated") && Ce !== ne, tt = !!this._config.read_only, Di = b(this._config.tap_action) || b(this._config.hold_action) || b(this._config.double_tap_action) || w;
    return d`
      <div class="card ${w ? "unavailable" : ""} ${tt ? "read-only" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${Di ? "interactive" : ""}"
          role=${Di ? "button" : _}
          tabindex=${Di ? "0" : _}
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
            style="background:${Zt};color:${wt};box-shadow:${ut};"
          >
            <ha-icon .icon=${this._config.icon || bt}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">
              ${this._config.name || t.attributes.friendly_name || this._config.entity}
            </div>
            ${Ce ? Ni ? d`<div class="sub">${Ce}</div>` : d`
                    <div class="sub">
                      <span
                        style="color:${E ? "var(--mm-subtle)" : U(wt)};font-weight:600;"
                        >${Se}</span
                      >
                    </div>
                  ` : ""}
          </div>
          ${I !== null || it !== null || Ye ? d`
                <div class="header-right">
                  ${I !== null || it !== null ? d`
                        <div class="big-metrics">
                          ${I !== null ? d`<div class="big-temp">${I.toFixed(1)}${s}</div>` : ""}
                          ${it !== null ? d`
                                <div class="big-humidity" title=${`Humidity: ${it}%`}>
                                  <ha-icon icon="mdi:water"></ha-icon>
                                  <span>${it}%</span>
                                </div>
                              ` : ""}
                        </div>
                      ` : ""}
                  ${Ye ? d`
                        <button
                          type="button"
                          class="power-btn"
                          ?disabled=${tt || w}
                          tabindex=${tt ? "-1" : _}
                          aria-label=${E ? "Turn on" : "Turn off"}
                          aria-pressed=${E ? "false" : "true"}
                          style=${E ? "" : `background:${u(ot, 0.18)};border-color:${u(ot, 0.45)};color:${U(Yt)};box-shadow:0 0 10px ${u(ot, 0.25)};`}
                          @pointerdown=${(O) => O.stopPropagation()}
                          @pointerup=${(O) => O.stopPropagation()}
                          @contextmenu=${(O) => O.stopPropagation()}
                          @keydown=${(O) => O.stopPropagation()}
                          @click=${(O) => {
      O.stopPropagation(), !tt && !w && this._togglePower(E, qe, $e, Rt, ke);
    }}
                        >
                          <ha-icon .icon=${"mdi:power"}></ha-icon>
                        </button>
                        ${this._config.show_schedule ? d`
                              <button
                                type="button"
                                class="schedule-btn"
                                ?disabled=${tt || w}
                                tabindex=${tt ? "-1" : _}
                                aria-label="Schedule action"
                                @pointerdown=${(O) => O.stopPropagation()}
                                @pointerup=${(O) => O.stopPropagation()}
                                @contextmenu=${(O) => O.stopPropagation()}
                                @keydown=${(O) => O.stopPropagation()}
                                @click=${(O) => {
      O.stopPropagation(), !tt && !w && this._openScheduleDialog();
    }}
                              >
                                <ha-icon .icon=${"mdi:timer-outline"}></ha-icon>
                              </button>
                            ` : _}
                      ` : _}
                </div>
              ` : ""}
        </div>

        <div class="slider-wrap ${this._isDragging ? "dragging" : ""} ${H ? "" : "collapsed"}">
          <div class="slider-row">
            ${Te ? d`
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Decrease temperature"
                    ?disabled=${tt || w || z <= l}
                    tabindex=${tt ? "-1" : _}
                    @click=${tt ? _ : () => this._stepTemp(z, -m, l, h, m)}
                  >
                    <ha-icon icon="mdi:minus"></ha-icon>
                  </button>
                ` : _}
            <div class="slider-main">
              <div
                class="bubble ${H ? "" : "hidden"}"
                style="left:${Xt(j)};color:${U(ft)};text-shadow:0 0 10px ${u(V, 0.45)};"
              >
                ${H ? `${m < 1 ? B.toFixed(1) : Math.round(B)}${s}` : ""}
              </div>
              <div class="slider-track-wrap">
                <div class="slider-track">
                  <div class="slider-fill" style=${Nt}></div>
                  ${P !== null ? d`
                        <div
                          class="curr-marker"
                          title=${`Current: ${I.toFixed(1)}${s}`}
                          style="left:${Xt(P)};background:${xt};box-shadow:0 0 0 1px ${u(_t, 0.55)}, 0 0 10px ${u(_t, 0.75)};"
                        ></div>
                      ` : ""}
                </div>
                <input
                  type="range"
                  class=${H ? "" : "hidden-thumb"}
                  ?disabled=${!H || tt}
                  tabindex=${tt ? "-1" : _}
                  min=${l}
                  max=${h}
                  step=${m}
                  .value=${String(z)}
                  aria-label="Target temperature"
                  aria-valuetext=${`${m < 1 ? B.toFixed(1) : Math.round(B)}${s}`}
                  style="--thumb-color:${ft};--thumb-glow:${u(V, 0.55)};"
                  @input=${this._onInput}
                  @change=${this._onChange}
                />
              </div>
            </div>
            ${Te ? d`
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Increase temperature"
                    ?disabled=${tt || w || z >= h}
                    tabindex=${tt ? "-1" : _}
                    @click=${tt ? _ : () => this._stepTemp(z, m, l, h, m)}
                  >
                    <ha-icon icon="mdi:plus"></ha-icon>
                  </button>
                ` : _}
          </div>
          <div class="range-labels">
            <span>${l}${s}</span>
            <span>${h}${s}</span>
          </div>
        </div>

        ${Ct.length > 0 ? d`
              <div
                class="modes"
                role="group"
                aria-label="HVAC mode"
                style="grid-template-columns: repeat(${Math.min(Ct.length, 6)}, minmax(0, 1fr));"
              >
                ${Ct.map((O) => {
      const mt = O.id === "auto" && !Z.includes("heat_cool") ? x : t.state === O.id;
      return d`
                    <button
                      type="button"
                      class="mode-btn"
                      ?disabled=${tt || w}
                      aria-disabled=${tt || w ? "true" : _}
                      aria-pressed=${mt ? "true" : "false"}
                      style=${mt ? `background:${O.bg};border-color:${O.bdr};color:${O.col};box-shadow:0 0 14px ${O.glow};` : ""}
                      @click=${tt ? _ : () => this._setMode(O.id)}
                    >
                      <ha-icon .icon=${O.icon}></ha-icon>
                      <span>${O.label}</span>
                    </button>
                  `;
    })}
              </div>
            ` : ""}

        ${nt ? d`
              <div class="fan-row mm-pill-section" role="group" aria-label="Fan mode">
                <span class="fan-label mm-pill-label">
                  <ha-icon icon="mdi:fan"></ha-icon>
                  <span>Fan</span>
                </span>
                <div class="fan-pills mm-pill-list">
                  ${zt.map((O) => {
      const mt = $t === O;
      return d`
                      <button
                        type="button"
                        class="fan-pill ${mt ? "active" : ""}"
                        ?disabled=${tt || w}
                        aria-disabled=${tt || w ? "true" : _}
                        aria-pressed=${mt ? "true" : "false"}
                        style=${mt ? `background:${u(Bt, 0.18)};border-color:${u(Bt, 0.45)};color:color-mix(in srgb, ${lt} 85%, var(--mm-text));box-shadow:0 0 10px ${u(Bt, 0.25)};` : ""}
                        @click=${tt ? _ : () => this._setFanMode(O)}
                      >
                        ${this._formatOptionLabel(O)}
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
                  ${Ot.map((O) => {
      const mt = J === O;
      return d`
                      <button
                        type="button"
                        class="fan-pill ${mt ? "active" : ""}"
                        ?disabled=${tt || w}
                        aria-disabled=${tt || w ? "true" : _}
                        aria-pressed=${mt ? "true" : "false"}
                        style=${mt ? `background:${u(ot, 0.18)};border-color:${u(ot, 0.45)};color:color-mix(in srgb, ${Yt} 85%, var(--mm-text));box-shadow:0 0 10px ${u(ot, 0.25)};` : ""}
                        @click=${tt ? _ : () => this._setSwingMode(O)}
                      >
                        ${this._formatOptionLabel(O)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${Ut ? d`
              <div class="fan-row mm-pill-section" role="group" aria-label="Horizontal swing mode">
                <span class="fan-label mm-pill-label">
                  <ha-icon .icon=${"mdi:arrow-left-right"}></ha-icon>
                  <span>H-Swing</span>
                </span>
                <div class="fan-pills mm-pill-list">
                  ${Q.map((O) => {
      const mt = Ht === O;
      return d`
                      <button
                        type="button"
                        class="fan-pill ${mt ? "active" : ""}"
                        ?disabled=${tt || w}
                        aria-disabled=${tt || w ? "true" : _}
                        aria-pressed=${mt ? "true" : "false"}
                        style=${mt ? `background:${u(ot, 0.18)};border-color:${u(ot, 0.45)};color:color-mix(in srgb, ${Yt} 85%, var(--mm-text));box-shadow:0 0 10px ${u(ot, 0.25)};` : ""}
                        @click=${tt ? _ : () => this._setSwingHorizontalMode(O)}
                      >
                        ${this._formatOptionLabel(O)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${pt ? d`
              <div class="fan-row mm-pill-section" role="group" aria-label="Preset mode">
                <span class="fan-label mm-pill-label">
                  <ha-icon icon="mdi:tune-variant"></ha-icon>
                  <span>Preset</span>
                </span>
                <div class="fan-pills mm-pill-list">
                  ${qt.map((O) => {
      const mt = T === O;
      return d`
                      <button
                        type="button"
                        class="fan-pill ${mt ? "active" : ""}"
                        ?disabled=${tt || w}
                        aria-disabled=${tt || w ? "true" : _}
                        aria-pressed=${mt ? "true" : "false"}
                        style=${mt ? `background:${u(ot, 0.18)};border-color:${u(ot, 0.45)};color:color-mix(in srgb, ${Yt} 85%, var(--mm-text));box-shadow:0 0 10px ${u(ot, 0.25)};` : ""}
                        @click=${tt ? _ : () => this._setPresetMode(O)}
                      >
                        ${this._formatOptionLabel(O)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}
      </div>

      ${this._scheduleDialogOpen ? this._renderScheduleDialog() : _}
    `;
  }
  _renderScheduleDialog() {
    var e;
    const t = (e = this.hass) == null ? void 0 : e.states[this._config.entity];
    return t ? (this._config.entity.split(".").pop(), d`
      <div class="schedule-dialog-overlay" @click=${this._closeScheduleDialog}>
        <div class="schedule-dialog" @click=${(i) => i.stopPropagation()}>
          <div class="schedule-dialog-header">
            <h2 class="schedule-dialog-title">Schedule HVAC Action</h2>
            <button class="schedule-dialog-close" @click=${this._closeScheduleDialog}>×</button>
          </div>

          <div class="schedule-dialog-content">
            <div class="schedule-form-group">
              <label class="schedule-form-label">Delay (minutes)</label>
              <input
                type="number"
                class="schedule-form-input"
                .value="30"
                @input=${(i) => {
      const n = parseFloat(i.target.value) || 30;
      this._scheduleMinutes = n;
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
                .value=${t.state === "off" ? "off" : t.state}
                @change=${(i) => {
      this._scheduleHvacMode = i.target.value;
    }}
              >
                ${t.attributes.hvac_mode ? t.attributes.hvac_mode.map((i) => d`
                  <option value="${i}">${i}</option>
                `) : d`
                  <option value="off">off</option>
                  <option value="heat">heat</option>
                  <option value="cool">cool</option>
                  <option value="dry">dry</option>
                  <option value="fan_only">fan_only</option>
                  <option value="auto">auto</option>
                `}
              </select>
              <div class="schedule-form-hint">Target HVAC mode</div>
            </div>

            <div class="schedule-form-group">
              <label class="schedule-form-label">Temperature (°C)</label>
              <input
                type="number"
                class="schedule-form-input"
                .value=${t.attributes.temperature ?? 21}
                @input=${(i) => {
      this._scheduleTemperature = parseFloat(i.target.value) || 21;
    }}
                min="16"
                max="30"
                step="0.5"
              />
              <div class="schedule-form-hint">Target temperature (ignored when mode is off)</div>
            </div>

            <div class="action-buttons">
              <button
                class="schedule-btn-primary"
                @click=${() => this._executeScheduledAction(
      this._scheduleMinutes,
      this._scheduleHvacMode,
      this._scheduleTemperature,
      this._scheduleFanMode
    )}
              >
                Schedule Action
              </button>
              <button class="schedule-btn-secondary" @click=${this._closeScheduleDialog}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    `) : _;
  }
};
gi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftTemp: { state: !0 }
}, gi.styles = [
  At,
  Ge,
  Io,
  we,
  dt`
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
        width: 36px;
        height: 36px;
        margin-left: 8px;
        border: none;
        border-radius: 50%;
        background: transparent;
        color: var(--primary-text-color);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s ease;
      }
      .schedule-btn:hover {
        background: rgba(0, 0, 0, 0.1);
      }
      .schedule-btn:disabled {
        opacity: 0.3;
        cursor: not-allowed;
      }
      .schedule-dialog-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        animation: fadeIn 0.2s ease;
      }
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      .schedule-dialog {
        background: var(--ha-card-background);
        border-radius: 16px;
        padding: 24px;
        width: 90%;
        max-width: 400px;
        max-height: 90vh;
        overflow-y: auto;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        animation: slideUp 0.3s ease;
      }
      @keyframes slideUp {
        from { transform: translateY(20px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
      }
      .schedule-dialog-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
        padding-bottom: 16px;
        border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      }
      .schedule-dialog-title {
        font-size: 20px;
        font-weight: 600;
        color: var(--primary-text-color);
        margin: 0;
      }
      .schedule-dialog-close {
        background: none;
        border: none;
        font-size: 24px;
        color: var(--secondary-text-color);
        cursor: pointer;
        padding: 8px;
        border-radius: 50%;
        transition: background 0.2s;
      }
      .schedule-dialog-close:hover {
        background: rgba(0, 0, 0, 0.1);
      }
      .schedule-form-group {
        margin-bottom: 20px;
      }
      .schedule-form-label {
        display: block;
        font-size: 13px;
        font-weight: 500;
        color: var(--secondary-text-color);
        margin-bottom: 8px;
        text-transform: capitalize;
      }
      .schedule-form-input,
      .schedule-form-select {
        width: 100%;
        padding: 12px 16px;
        border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        border-radius: 8px;
        font-size: 16px;
        background: var(--ha-card-background);
        color: var(--primary-text-color);
        transition: border-color 0.2s;
      }
      .schedule-form-input:focus,
      .schedule-form-select:focus {
        outline: none;
        border-color: var(--accent-color);
      }
      .schedule-form-hint {
        font-size: 12px;
        color: var(--secondary-text-color);
        margin-top: 6px;
      }
      .action-buttons {
        display: flex;
        gap: 12px;
        margin-top: 24px;
      }
      .schedule-btn-primary {
        flex: 1;
        padding: 14px 20px;
        border: none;
        border-radius: 8px;
        font-size: 15px;
        font-weight: 500;
        cursor: pointer;
        background: var(--accent-color);
        color: white;
        transition: all 0.2s;
      }
      .schedule-btn-primary:hover {
        opacity: 0.9;
        transform: translateY(-1px);
      }
      .schedule-btn-secondary {
        flex: 1;
        padding: 14px 20px;
        border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        border-radius: 8px;
        font-size: 15px;
        font-weight: 500;
        cursor: pointer;
        background: transparent;
        color: var(--secondary-text-color);
        transition: all 0.2s;
      }
      .schedule-btn-secondary:hover {
        background: rgba(0, 0, 0, 0.05);
      }
    `
];
let on = gi;
gt("matte-climate-card", on);
const Ha = [56, 189, 248], Fa = [245, 158, 11], La = 8;
function Bi(r) {
  return r.replace(/_/g, " ").replace(/^\w/, (t) => t.toUpperCase());
}
const fi = class fi extends st {
  constructor() {
    super(), this._ticker = new Vt(this), this._feedback = new Tt(this), this._optimistic = new xe(this), this._lastEntityRef = null, this._clearDraftTimer = null, this._isDragging = !1, this._gesture = new St({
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
        var t;
        return b((t = this._config) == null ? void 0 : t.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var t;
        return b((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return b((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._draftTemp = null;
  }
  _isEntityUnavailable() {
    var t, e;
    return oe((e = this.hass) == null ? void 0 : e.states[((t = this._config) == null ? void 0 : t.entity) ?? ""]);
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), this._ticker.sync((t = this._config) == null ? void 0 : t.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._optimistic.clear(), this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null), this._ticker.clear();
  }
  willUpdate(t) {
    var e, i;
    t.has("hass") && ((e = this._config) != null && e.entity) && this._optimistic.reconcile((i = this.hass) == null ? void 0 : i.states[this._config.entity]);
  }
  updated(t) {
    var e, i;
    if (t.has("hass") && this._draftTemp !== null && !this._isDragging) {
      const n = (i = this.hass) == null ? void 0 : i.states[((e = this._config) == null ? void 0 : e.entity) ?? ""];
      n && n !== this._lastEntityRef && (this._draftTemp = null, this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null));
    }
  }
  setConfig(t) {
    if (!t.entity)
      throw new Error("Water heater entity is required");
    this._config = { ...t }, this._ticker.sync(this._config.secondary_info);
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
        R(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Y("Controls & Switches", "mdi:tune-variant", [
          R(
            { name: "show_modes", selector: { boolean: {} } },
            { name: "show_power", selector: { boolean: {} } }
          ),
          R(
            { name: "show_steppers", selector: { boolean: {} } },
            { name: "read_only", selector: { boolean: {} } }
          ),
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
          R(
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
          R(
            { name: "cold_color", selector: { color_rgb: {} } },
            { name: "hot_color", selector: { color_rgb: {} } }
          )
        ]),
        Y("Appearance", "mdi:palette-outline", [
          {
            name: "secondary_info",
            selector: {
              select: {
                options: Gt,
                mode: "dropdown"
              }
            }
          }
        ]),
        Et()
      ],
      computeLabel: Pt({
        entity: "Water Heater Entity",
        min_temp: "Minimum Temperature",
        max_temp: "Maximum Temperature",
        step: "Temperature Step",
        show_modes: "Show Operation Modes",
        show_power: "Show Header Power Toggle",
        show_steppers: "Show − / + Steppers",
        power_entity: "Power Sensor",
        switches: "Nested Switches",
        cold_color: "Cold Color",
        hot_color: "Hot Color"
      }),
      computeHelper: Mt({
        switches: "Displayed in a 2×2 switch grid below the slider.",
        power_entity: "Optional live wattage readout shown in the header.",
        min_temp: "Leave blank to use the entity's default minimum.",
        max_temp: "Leave blank to use the entity's default maximum."
      })
    };
  }
  _onInput(t) {
    var e;
    (e = this._config) != null && e.read_only || (this._isDragging = !0, this._draftTemp = Number(t.target.value));
  }
  _commitTemp(t, e = "light") {
    var n;
    this._isDragging = !1, this._draftTemp = t, this._lastEntityRef = ((n = this.hass) == null ? void 0 : n.states[this._config.entity]) ?? null, this._clearDraftTimer !== null && window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = window.setTimeout(() => {
      this._draftTemp = null, this._clearDraftTimer = null;
    }, 1500), L(this, e);
    const i = this.hass.callService("water_heater", "set_temperature", {
      entity_id: this._config.entity,
      temperature: t
    });
    i && typeof i.catch == "function" && i.catch(() => {
      this._draftTemp = null;
    }), this._feedback.track(i);
  }
  _onChange(t) {
    var i;
    if ((i = this._config) != null && i.read_only) return;
    const e = Number(t.target.value);
    this._commitTemp(e, "light");
  }
  _stepTemp(t, e, i, n, o) {
    var l;
    if ((l = this._config) != null && l.read_only) return;
    const a = Math.min(n, Math.max(i, t + e)), c = Number((i + Math.round((a - i) / o) * o).toFixed(2)), s = Math.min(n, Math.max(i, c));
    s !== t && this._commitTemp(s, "selection");
  }
  _setOperationMode(t) {
    var e;
    (e = this._config) != null && e.read_only || this._feedback.callService(
      this.hass,
      "water_heater",
      "set_operation_mode",
      { entity_id: this._config.entity, operation_mode: t },
      "selection"
    );
  }
  _togglePower(t) {
    var i, n;
    if ((i = this._config) != null && i.read_only) return;
    const e = (n = this.hass) == null ? void 0 : n.states[this._config.entity];
    this._optimistic.callService(
      t,
      e,
      this._feedback,
      this.hass,
      "water_heater",
      t ? "turn_on" : "turn_off",
      { entity_id: this._config.entity },
      "medium"
    );
  }
  render() {
    var zt, $t, nt, Ot;
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return jt(this._config.entity);
    const e = (J) => {
      if (J == null || J === "") return null;
      const k = Number(J);
      return Number.isFinite(k) ? k : null;
    }, i = (nt = ($t = (zt = this.hass) == null ? void 0 : zt.config) == null ? void 0 : $t.unit_system) == null ? void 0 : nt.temperature, n = e(t.attributes.min_temp), o = e(t.attributes.max_temp), a = e(t.attributes.target_temp_step), c = i === "°F" || !i && (o !== null && o > 100 || this._config.max_temp !== void 0 && this._config.max_temp > 100), s = i || (c ? "°F" : "°C"), l = this._config.min_temp ?? (n !== null ? n : c ? 100 : 40), h = this._config.max_temp ?? (o !== null ? o : c ? 165 : 75), m = this._config.step ?? (a !== null && a > 0 ? a : 1), p = t.attributes.temperature, g = p != null && p !== "" && !Number.isNaN(Number(p)), f = t.state === "unavailable" || t.state === "unknown", v = t.state === "off" || f, y = f ? !0 : this._optimistic.value !== null ? !this._optimistic.value : v, S = !y && (this._draftTemp !== null || g), x = this._draftTemp ?? (g ? Number(p) : l), w = Math.min(h, Math.max(l, x)), A = h - l || 1, E = (w - l) / A * 100, H = t.attributes.current_temperature, z = H != null && H !== "" && !Number.isNaN(Number(H)) ? Number(H) : null, j = z !== null ? Math.min(h, Math.max(l, z)) : null, C = j !== null ? (j - l) / A * 100 : null, D = at(this._config.cold_color, Ha), I = at(this._config.hot_color, Fa), q = G(D);
    G(I);
    const P = me(D, I, E / 100), F = G(P), X = C !== null ? me(D, I, C / 100) : null, et = X !== null ? G(X) : "", it = y ? "background:var(--mm-icon-bg);color:var(--mm-icon-color);box-shadow:none;" : `background:linear-gradient(135deg, ${u(D, 0.22)}, ${u(I, 0.22)});color:${F};box-shadow:0 0 14px ${u(P, 0.32)};`, W = S ? `width:${Xt(E)};opacity:1;background:linear-gradient(to right, ${q} 0%, ${F} 100%);` : "width:0%;opacity:0;", K = this._config.power_entity ? this.hass.states[this._config.power_entity] : void 0, rt = K && K.state !== "unavailable" && K.state !== "unknown" && K.state !== "" ? Number(K.state) : NaN, ht = Number.isFinite(rt), ct = ht ? rt : 0, lt = y ? t.state === "off" ? "Off" : Bi(t.state) : "On", N = Math.round(ct), V = ht ? ct > 10 ? `Heating · ${N} W` : `${N} W standby` : !y && t.state !== "on" ? Bi(t.state) : "", ft = t.attributes.supported_features, _t = ft != null && ft !== "" && !Number.isNaN(Number(ft)), xt = _t ? Number(ft) : 0, wt = this._config.show_power === !0 || this._config.show_power !== !1 && (!_t || (xt & La) !== 0), Zt = Array.isArray(t.attributes.operation_list) ? t.attributes.operation_list : [], ut = t.attributes.operation_mode ?? t.state, bt = this._config.show_modes !== !1 && Zt.length > 0, Nt = !!this._config.show_steppers && S, Dt = this._config.secondary_info, Ft = V ? `${lt} · ${V}` : lt, vt = Kt(t, Dt, Ft), Rt = (Dt === "last-changed" || Dt === "last-updated") && vt !== Ft, Z = !!this._config.read_only, Ct = b(this._config.tap_action) || b(this._config.hold_action) || b(this._config.double_tap_action) || f;
    return d`
      <div class="card ${f ? "unavailable" : ""} ${Z ? "read-only" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${Ct ? "interactive" : ""}"
          role=${Ct ? "button" : _}
          tabindex=${Ct ? "0" : _}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointercancel=${this._gesture.onPointerCancel}
          @pointerup=${this._gesture.onPointerUp}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div class="icon-circle" style=${it}>
            <ha-icon
              .icon=${this._config.icon || t.attributes.icon || "mdi:water-boiler"}
            ></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">
              ${this._config.name || t.attributes.friendly_name || this._config.entity}
            </div>
            ${vt ? Rt ? d`<div class="sub">${vt}</div>` : d`
                    <div class="sub">
                      <span
                        style="color:${y ? "var(--mm-subtle)" : U($.green.hex)};font-weight:600;"
                        >${lt}</span
                      >${V ? ` · ${V}` : ""}
                    </div>
                  ` : ""}
          </div>
          ${z !== null || wt ? d`
                <div class="header-right">
                  ${z !== null ? d`<div class="big-temp">${z.toFixed(1)}${s}</div>` : ""}
                  ${wt ? d`
                        <button
                          type="button"
                          class="power-btn"
                          ?disabled=${Z || f}
                          tabindex=${Z ? "-1" : _}
                          aria-label=${y ? "Turn on" : "Turn off"}
                          aria-pressed=${y ? "false" : "true"}
                          style=${y ? "" : `background:${u(P, 0.18)};border-color:${u(P, 0.45)};color:${U(F)};box-shadow:0 0 10px ${u(P, 0.25)};`}
                          @pointerdown=${(J) => J.stopPropagation()}
                          @pointerup=${(J) => J.stopPropagation()}
                          @contextmenu=${(J) => J.stopPropagation()}
                          @keydown=${(J) => J.stopPropagation()}
                          @click=${(J) => {
      J.stopPropagation(), !Z && !f && this._togglePower(y);
    }}
                        >
                          <ha-icon icon="mdi:power"></ha-icon>
                        </button>
                      ` : _}
                </div>
              ` : ""}
        </div>

        <div class="slider-wrap ${this._isDragging ? "dragging" : ""} ${S ? "" : "collapsed"}">
          <div class="slider-row">
            ${Nt ? d`
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Decrease temperature"
                    ?disabled=${Z || f || w <= l}
                    tabindex=${Z ? "-1" : _}
                    @click=${Z ? _ : () => this._stepTemp(w, -m, l, h, m)}
                  >
                    <ha-icon icon="mdi:minus"></ha-icon>
                  </button>
                ` : _}
            <div class="slider-main">
              <div
                class="bubble ${S ? "" : "hidden"}"
                style="left:${Xt(E)};color:${U(F)};text-shadow:0 0 10px ${u(P, 0.45)};"
              >
                ${S ? `${m < 1 ? x.toFixed(1) : Math.round(x)}${s}` : ""}
              </div>
              <div class="slider-track-wrap">
                <div class="slider-track">
                  <div class="slider-fill" style=${W}></div>
                  ${C !== null && X !== null ? d`
                        <div
                          class="curr-marker"
                          title=${`Current: ${z.toFixed(1)}${s}`}
                          style="left:${Xt(C)};background:${et};box-shadow:0 0 8px ${u(X, 0.75)};"
                        ></div>
                      ` : ""}
                </div>
                <input
                  type="range"
                  class=${S ? "" : "hidden-thumb"}
                  ?disabled=${!S || Z}
                  tabindex=${Z ? "-1" : _}
                  min=${l}
                  max=${h}
                  step=${m}
                  .value=${String(w)}
                  aria-label="Target temperature"
                  aria-valuetext=${`${m < 1 ? x.toFixed(1) : Math.round(x)}${s}`}
                  style="--thumb-color:${F};--thumb-glow:${u(P, 0.55)};"
                  @input=${this._onInput}
                  @change=${this._onChange}
                />
              </div>
            </div>
            ${Nt ? d`
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Increase temperature"
                    ?disabled=${Z || f || w >= h}
                    tabindex=${Z ? "-1" : _}
                    @click=${Z ? _ : () => this._stepTemp(w, m, l, h, m)}
                  >
                    <ha-icon icon="mdi:plus"></ha-icon>
                  </button>
                ` : _}
          </div>
          <div class="range-labels">
            <span>${l}${s}</span>
            <span>${h}${s}</span>
          </div>
        </div>

        ${bt ? d`
              <div class="modes-row mm-pill-section" role="group" aria-label="Operation mode">
                <span class="modes-label mm-pill-label">
                  <ha-icon icon="mdi:tune-variant"></ha-icon>
                  <span>Mode</span>
                </span>
                <div class="mode-pills mm-pill-list">
                  ${Zt.map((J) => {
      const k = ut === J, Ht = J.toLowerCase() === "off" ? "background:color-mix(in srgb, var(--mm-text) 12%, var(--mm-bg-inner));border-color:color-mix(in srgb, var(--mm-text) 28%, transparent);color:var(--mm-text);" : `background:${u(P, 0.18)};border-color:${u(P, 0.45)};color:${U(F)};box-shadow:0 0 10px ${u(P, 0.25)};`;
      return d`
                      <button
                        type="button"
                        class="mode-pill ${k ? "active" : ""}"
                        ?disabled=${Z || f}
                        aria-disabled=${Z ? "true" : _}
                        aria-pressed=${k ? "true" : "false"}
                        style=${k ? Ht : ""}
                        @click=${Z ? _ : () => this._setOperationMode(J)}
                      >
                        ${Bi(J)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${(Ot = this._config.switches) != null && Ot.length ? d`
              <div class="switches">
                ${this._config.switches.map((J) => {
      const k = this.hass.states[J];
      if (!k) return "";
      const Q = k.state === "unavailable", Ht = !Q && k.state === "on", Ut = (k.attributes.friendly_name || J).replace(/^(?:Electric\s+)?Water Heater\s+/i, ""), qt = () => {
        var T;
        (T = this._config) != null && T.read_only || (Q ? (L(this, "light"), Lt(this, J)) : (L(this, "selection"), this._feedback.run(
          () => this.hass.callService("switch", "toggle", {
            entity_id: J
          })
        )));
      };
      return d`
                    <div
                      class="sw-tile ${Ht ? "on" : ""} ${Q ? "unavailable" : ""}"
                      role=${Z ? _ : "button"}
                      tabindex=${Z ? _ : "0"}
                      aria-pressed=${Ht ? "true" : "false"}
                      aria-label=${`${Ut}: ${k.state}`}
                      @click=${Z ? _ : qt}
                      @keydown=${Z ? _ : (T) => {
        (T.key === "Enter" || T.key === " ") && (T.preventDefault(), qt());
      }}
                      @contextmenu=${Z ? _ : (T) => {
        var pt;
        (pt = this._config) != null && pt.read_only || (T.preventDefault(), L(this, "light"), Lt(this, J));
      }}
                    >
                      <div class="sw-icon">
                        <ha-icon
                          .icon=${k.attributes.icon || "mdi:toggle-switch"}
                        ></ha-icon>
                      </div>
                      <div class="sw-info">
                        <div class="sw-name">${Ut}</div>
                        <div class="sw-state">${k.state}</div>
                      </div>
                    </div>
                  `;
    })}
              </div>
            ` : ""}
      </div>
    `;
  }
};
fi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftTemp: { state: !0 }
}, fi.styles = [
  At,
  Ge,
  Io,
  we,
  dt`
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
let an = fi;
gt("matte-water-heater-card", an);
function ci(r) {
  if (!Array.isArray(r)) return [];
  const t = /* @__PURE__ */ new Set(), e = [];
  for (const i of r) {
    if (typeof i != "string") continue;
    const n = i.trim();
    !n || t.has(n) || (t.add(n), e.push(n));
  }
  return e;
}
function Ko(r) {
  if (typeof r == "string") {
    const e = r.trim();
    return e ? { entity: e } : null;
  }
  if (!r || typeof r != "object") return null;
  const t = {};
  return typeof r.entity == "string" && r.entity.trim() && (t.entity = r.entity.trim()), typeof r.name == "string" && r.name.trim() && (t.name = r.name.trim()), typeof r.icon == "string" && r.icon.trim() && (t.icon = r.icon.trim()), r.rgb_color !== void 0 && (t.rgb_color = r.rgb_color), r.color_temp_kelvin !== void 0 && r.color_temp_kelvin !== null && Number.isFinite(Number(r.color_temp_kelvin)) && (t.color_temp_kelvin = Math.round(Number(r.color_temp_kelvin))), r.brightness_pct !== void 0 && r.brightness_pct !== null && Number.isFinite(Number(r.brightness_pct)) && (t.brightness_pct = Math.min(100, Math.max(1, Math.round(Number(r.brightness_pct))))), typeof r.effect == "string" && r.effect.trim() && (t.effect = r.effect.trim()), !t.entity && !t.name && t.rgb_color === void 0 && t.color_temp_kelvin === void 0 && t.brightness_pct === void 0 && !t.effect ? null : t;
}
function Ua(r) {
  var o, a, c;
  const t = (o = r.entity) == null ? void 0 : o.trim(), e = (a = r.name) == null ? void 0 : a.trim(), i = (c = r.icon) == null ? void 0 : c.trim();
  if (t && !e && !i && r.rgb_color === void 0 && r.color_temp_kelvin === void 0 && r.brightness_pct === void 0 && !r.effect)
    return t;
  const n = {};
  return t && (n.entity = t), e && (n.name = e), i && (n.icon = i), r.rgb_color !== void 0 && (n.rgb_color = r.rgb_color), r.color_temp_kelvin !== void 0 && (n.color_temp_kelvin = r.color_temp_kelvin), r.brightness_pct !== void 0 && (n.brightness_pct = r.brightness_pct), r.effect && (n.effect = r.effect), n;
}
const Ba = [2700, 4e3, 5500], Ia = /* @__PURE__ */ new Set(["hs", "xy", "rgb", "rgbw", "rgbww"]), Ka = [
  { label: "Warm", rgb: [255, 196, 120] },
  { label: "Amber", rgb: [245, 158, 11] },
  { label: "Coral", rgb: [248, 113, 113] },
  { label: "Rose", rgb: [244, 114, 182] },
  { label: "Violet", rgb: [167, 139, 250] },
  { label: "Blue", rgb: [96, 165, 250] },
  { label: "Cyan", rgb: [56, 189, 248] },
  { label: "Mint", rgb: [52, 211, 153] }
], be = [245, 158, 11], Ii = [255, 179, 71], Ki = [207, 232, 255];
function oo(r, t) {
  return Math.abs(r[0] - t[0]) <= 10 && Math.abs(r[1] - t[1]) <= 10 && Math.abs(r[2] - t[2]) <= 10;
}
const _i = class _i extends st {
  constructor() {
    super(), this._isDragging = !1, this._isDraggingKelvin = !1, this._lastEntityRef = null, this._lastRgbEntityRef = null, this._lastKelvinEntityRef = null, this._lastSceneRef = null, this._clearDraftTimer = null, this._clearRgbDraftTimer = null, this._clearKelvinDraftTimer = null, this._clearSceneTimer = null, this._ticker = new Vt(this), this._feedback = new Tt(this), this._optimistic = new xe(this), this._gesture = new St({
      onTap: () => {
        const t = this._effectiveTapAction();
        !this.hass || !this._config || !b(t) || M(
          this,
          this.hass,
          t,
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
        var t;
        return b((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return b((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._draftPct = null, this._draftRgb = null, this._draftKelvin = null, this._draftScene = null, this._modeTab = null;
  }
  _isEntityUnavailable() {
    var e, i, n, o;
    const t = (o = (n = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : o.state;
    return t === "unavailable" || t === "unknown";
  }
  _effectiveTapAction() {
    if (this._config) {
      if (this._config.tap_action !== void 0) return this._config.tap_action;
      if (this._isEntityUnavailable()) return { action: "more-info" };
    }
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), this._ticker.sync((t = this._config) == null ? void 0 : t.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._optimistic.clear(), this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null), this._clearRgbDraftTimer !== null && (window.clearTimeout(this._clearRgbDraftTimer), this._clearRgbDraftTimer = null), this._clearKelvinDraftTimer !== null && (window.clearTimeout(this._clearKelvinDraftTimer), this._clearKelvinDraftTimer = null), this._clearSceneTimer !== null && (window.clearTimeout(this._clearSceneTimer), this._clearSceneTimer = null), this._ticker.clear();
  }
  willUpdate(t) {
    var e, i, n, o;
    if (t.has("hass") && ((e = this._config) != null && e.entity)) {
      const a = (i = this.hass) == null ? void 0 : i.states[this._config.entity];
      this._optimistic.reconcile(a), !this._isDragging && this._draftPct !== null && a !== this._lastEntityRef && (this._draftPct = null), this._draftRgb !== null && a !== this._lastRgbEntityRef && (this._draftRgb = null), !this._isDraggingKelvin && this._draftKelvin !== null && a !== this._lastKelvinEntityRef && (this._draftKelvin = null);
    }
    t.has("hass") && this._draftScene !== null && ((n = this._config) != null && n.scene_entity) && ((o = this.hass) == null ? void 0 : o.states[this._config.scene_entity]) !== this._lastSceneRef && (this._draftScene = null);
  }
  setConfig(t) {
    if (!t.entity) throw new Error("Light entity is required");
    this._config = {
      ...t,
      secondary_info: t.secondary_info || "state",
      accent: t.accent || "amber"
    }, this._ticker.sync(this._config.secondary_info);
  }
  getGridOptions() {
    var i, n, o, a, c, s, l;
    const t = !!((i = this._config) != null && i.scene_entity) && ci((n = this._config) == null ? void 0 : n.pinned_scenes).length > 0 || Array.isArray((o = this._config) == null ? void 0 : o.presets) && this._config.presets.length > 0;
    return ((a = this._config) == null ? void 0 : a.dimmable) === !1 && ((c = this._config) == null ? void 0 : c.color_support) === !1 && ((s = this._config) == null ? void 0 : s.color_temp) === !1 && !t && !((l = this._config) != null && l.show_effects) ? { columns: 6, rows: 1, min_columns: 6, min_rows: 1 } : { columns: 12, rows: "auto", min_columns: 6 };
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
  _togglePower(t) {
    var i;
    const e = (i = this.hass) == null ? void 0 : i.states[this._config.entity];
    this._optimistic.callService(
      !t,
      e,
      this._feedback,
      this.hass,
      "light",
      "toggle",
      { entity_id: this._config.entity },
      "light"
    );
  }
  _selectSceneOption(t, e) {
    var n;
    this._draftScene = e, this._lastSceneRef = ((n = this.hass) == null ? void 0 : n.states[t]) ?? null, this._clearSceneTimer !== null && window.clearTimeout(this._clearSceneTimer), this._clearSceneTimer = window.setTimeout(() => {
      this._draftScene = null, this._clearSceneTimer = null;
    }, 1500), L(this, "selection");
    const i = this.hass.callService("select", "select_option", {
      entity_id: t,
      option: e
    });
    i && typeof i.catch == "function" && i.catch(() => {
      this._draftScene = null;
    }), this._feedback.track(i);
  }
  _activatePreset(t) {
    var c;
    if (L(this, "selection"), t.entity) {
      const s = t.entity.includes(".") ? t.entity.split(".")[0] : "scene";
      this._feedback.run(
        () => this.hass.callService(s, "turn_on", {
          entity_id: t.entity
        })
      );
      return;
    }
    const e = (c = this.hass) == null ? void 0 : c.states[this._config.entity], i = { entity_id: this._config.entity };
    let n = !1, o = !1, a = !1;
    if (t.rgb_color !== void 0) {
      const s = at(t.rgb_color, be);
      i.rgb_color = s, this._draftRgb = s, this._lastRgbEntityRef = e ?? null, n = !0, this._clearRgbDraftTimer !== null && window.clearTimeout(this._clearRgbDraftTimer), this._clearRgbDraftTimer = window.setTimeout(() => {
        this._draftRgb = null, this._clearRgbDraftTimer = null;
      }, 1500);
    } else if (t.color_temp_kelvin !== void 0) {
      const s = Math.round(Number(t.color_temp_kelvin));
      i.color_temp_kelvin = s, this._draftKelvin = s, this._lastKelvinEntityRef = e ?? null, o = !0, this._clearKelvinDraftTimer !== null && window.clearTimeout(this._clearKelvinDraftTimer), this._clearKelvinDraftTimer = window.setTimeout(() => {
        this._draftKelvin = null, this._clearKelvinDraftTimer = null;
      }, 1500);
    }
    if (t.brightness_pct !== void 0) {
      const s = Math.min(100, Math.max(1, Math.round(Number(t.brightness_pct))));
      i.brightness_pct = s, this._draftPct = s, this._lastEntityRef = e ?? null, a = !0, this._clearDraftTimer !== null && window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = window.setTimeout(() => {
        this._draftPct = null, this._clearDraftTimer = null;
      }, 1500);
    }
    t.effect && (i.effect = t.effect), this._optimistic.run(!0, e, this._feedback, () => {
      const s = this.hass.callService("light", "turn_on", i);
      return s && typeof s.catch == "function" && s.catch(() => {
        n && (this._draftRgb = null), o && (this._draftKelvin = null), a && (this._draftPct = null);
      }), s;
    });
  }
  _onBrightnessInput(t) {
    this._isDragging = !0, this._draftPct = Number(t.target.value);
  }
  _onBrightnessChange(t) {
    var n;
    const e = Math.min(100, Math.max(0, Math.round(Number(t.target.value))));
    this._isDragging = !1, this._draftPct = e, this._lastEntityRef = ((n = this.hass) == null ? void 0 : n.states[this._config.entity]) ?? null, this._clearDraftTimer !== null && window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = window.setTimeout(() => {
      this._draftPct = null, this._clearDraftTimer = null;
    }, 1500), L(this, "light");
    const i = e === 0 ? this.hass.callService("light", "turn_off", {
      entity_id: this._config.entity
    }) : this.hass.callService("light", "turn_on", {
      entity_id: this._config.entity,
      brightness_pct: e
    });
    i && typeof i.catch == "function" && i.catch(() => {
      this._draftPct = null;
    }), this._feedback.track(i);
  }
  _setKelvin(t, e = "selection") {
    var n;
    this._isDraggingKelvin = !1, this._draftKelvin = t, this._lastKelvinEntityRef = ((n = this.hass) == null ? void 0 : n.states[this._config.entity]) ?? null, this._clearKelvinDraftTimer !== null && window.clearTimeout(this._clearKelvinDraftTimer), this._clearKelvinDraftTimer = window.setTimeout(() => {
      this._draftKelvin = null, this._clearKelvinDraftTimer = null;
    }, 1500), L(this, e);
    const i = this.hass.callService("light", "turn_on", {
      entity_id: this._config.entity,
      color_temp_kelvin: t
    });
    i && typeof i.catch == "function" && i.catch(() => {
      this._draftKelvin = null;
    }), this._feedback.track(i);
  }
  _setEffect(t) {
    this._feedback.callService(
      this.hass,
      "light",
      "turn_on",
      { entity_id: this._config.entity, effect: t },
      "selection"
    );
  }
  _onKelvinInput(t) {
    this._isDraggingKelvin = !0, this._draftKelvin = Number(t.target.value);
  }
  _onKelvinChange(t, e, i) {
    const n = Math.min(
      i,
      Math.max(e, Math.round(Number(t.target.value)))
    );
    this._setKelvin(n, "light");
  }
  _setModeTab(t) {
    this._modeTab = t, L(this, "selection");
  }
  _setRgbColor(t) {
    this._draftRgb = null, this._feedback.callService(
      this.hass,
      "light",
      "turn_on",
      { entity_id: this._config.entity, rgb_color: t },
      "selection"
    );
  }
  _onColorInput(t, e) {
    const i = t.target.value;
    this._draftRgb = at(i, e);
  }
  _onColorChange(t, e) {
    const i = t.target.value, n = at(i, e);
    this._setRgbColor(n);
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return jt(this._config.entity);
    const e = t.state === "on", i = t.state === "unavailable" || t.state === "unknown", n = i ? !1 : this._optimistic.value ?? e, o = this._config.show_power !== !1, a = Array.isArray(t.attributes.supported_color_modes) ? t.attributes.supported_color_modes.map((T) => String(T).toLowerCase()) : [], c = a.length > 0, s = this._config.dimmable !== void 0 ? !!this._config.dimmable : c ? a.some((T) => T !== "onoff" && T !== "unknown") : !0, l = this._config.color_support !== void 0 ? !!this._config.color_support : c ? a.some((T) => Ia.has(T)) : !1, h = this._config.color_temp !== void 0 ? !!this._config.color_temp : c ? a.includes("color_temp") : !1, m = l && h, p = m ? this._modeTab ?? (t.attributes.color_mode === "color_temp" ? "white" : "color") : h ? "white" : "color", g = $[this._config.accent || "amber"] || $.amber, f = at(g.hex, be), v = t.attributes.rgb_color, S = n && Array.isArray(v) && v.length >= 3 && !v.slice(0, 3).some((T) => Number.isNaN(Number(T))) ? at(v, f) : null, x = this._draftRgb ?? S ?? f, w = G(x), A = t.attributes.brightness, E = A != null && A !== "" && !Number.isNaN(Number(A)), H = E ? Math.min(100, Math.max(0, Math.round(Number(A) / 255 * 100))) : n ? 100 : 0, B = Math.min(100, Math.max(0, this._draftPct ?? H)), z = Number(t.attributes.min_color_temp_kelvin ?? 2e3), j = Number(t.attributes.max_color_temp_kelvin ?? 6500), C = !Number.isNaN(z) && z > 0 ? z : 2e3, D = !Number.isNaN(j) && j > C ? j : Math.max(C + 500, 6500), I = t.attributes.color_temp_kelvin, q = I != null && I !== "" && !Number.isNaN(Number(I)), P = q ? Math.min(D, Math.max(C, Math.round(Number(I)))) : Math.round((C + D) / 2), F = Math.min(D, Math.max(C, Math.round(this._draftKelvin ?? P))), X = D > C ? Math.min(100, Math.max(0, (F - C) / (D - C) * 100)) : 0, et = me(Ii, Ki, X / 100), it = G(et), W = !i && (n || this._draftPct !== null), K = !i && (n || this._draftKelvin !== null), rt = n || this._draftRgb !== null, ht = rt ? `background:${u(x, 0.18)};color:${w};box-shadow:0 0 14px ${u(x, 0.34)};` : "", ct = W ? `width:${Xt(B)};opacity:1;background:linear-gradient(to right, ${u(x, 0.65)} 0%, ${w} 100%);box-shadow:0 0 12px ${u(x, 0.55)}, 0 0 24px ${u(x, 0.28)};` : "width:0%;opacity:0;box-shadow:none;", lt = K ? `width:${Xt(X)};opacity:1;background:linear-gradient(to right, #FFB347 0%, ${it} 100%);box-shadow:0 0 12px ${u(et, 0.55)}, 0 0 24px ${u(et, 0.28)};` : "width:0%;opacity:0;box-shadow:none;", N = K ? "background:linear-gradient(to right, rgba(255, 179, 71, 0.22), rgba(207, 232, 255, 0.22));" : "", V = this._config.name || t.attributes.friendly_name || this._config.entity, ft = this._config.icon || t.attributes.icon || "mdi:lightbulb", _t = i ? t.state : n ? s && E ? `On · ${B}%` : "On" : "Off", xt = this._config.secondary_info, wt = Kt(t, xt, _t), Zt = xt === "last-changed" || xt === "last-updated", ut = this._config.show_effects && Array.isArray(t.attributes.effect_list) ? t.attributes.effect_list.filter((T) => typeof T == "string" && T.trim() !== "") : [], bt = t.attributes.effect, Nt = Ba.filter((T) => T >= C && T <= D), Dt = typeof this._config.scene_entity == "string" && this._config.scene_entity.trim() ? this._config.scene_entity.trim() : "", Ft = Dt ? ci(this._config.pinned_scenes) : [], vt = Dt ? this.hass.states[Dt] : void 0, Rt = !vt || vt.state === "unavailable" || vt.state === "unknown", Z = this._draftScene ?? (vt == null ? void 0 : vt.state) ?? "", Ct = Array.isArray(this._config.presets) ? this._config.presets.map(Ko).filter((T) => !!T) : [], zt = Ft.length > 0 || Ct.length > 0, $t = !!this._config.collapse_when_off && !n && this._draftPct === null && this._draftRgb === null && this._draftKelvin === null, nt = $t || !s && !l && !h && !zt && ut.length === 0, Ot = !$t && s, J = !$t && m, k = !$t && l && (!m || p === "color"), Q = !$t && h && (!m || p === "white"), Ht = !$t && zt, Ut = !$t && ut.length > 0, qt = b(this._effectiveTapAction()) || b(this._config.hold_action) || b(this._config.double_tap_action);
    return d`
      <div
        class="card ${nt ? "compact" : ""} ${i ? "unavailable" : ""} ${this._feedback.stateClass}"
      >
        ${this._feedback.renderConfirm()}
        <div
          class="header ${qt ? "interactive" : ""}"
          role=${qt ? "button" : _}
          tabindex=${qt ? "0" : _}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointerup=${this._gesture.onPointerUp}
          @pointercancel=${this._gesture.onPointerCancel}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div class="icon-circle" style=${ht}>
            <ha-icon .icon=${ft}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${V}</div>
            ${wt ? d`<div
                  class="sub"
                  style=${`${n ? `color:${U(w)};` : ""}${Zt ? "text-transform:none;" : ""}`}
                >
                  ${wt}
                </div>` : ""}
          </div>
          ${s && W || o ? d`
                <div class="header-right">
                  ${s && W ? d`<div class="right-pct" style="color:${U(w)};">
                        ${B}%
                      </div>` : _}
                  ${o ? d`
                        <button
                          type="button"
                          class="power-btn"
                          ?disabled=${i}
                          aria-label=${n ? "Turn off" : "Turn on"}
                          aria-pressed=${n ? "true" : "false"}
                          style=${n ? `background:${u(x, 0.18)};border-color:${u(x, 0.45)};color:${U(w)};box-shadow:0 0 10px ${u(x, 0.25)};` : ""}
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
                      ` : _}
                </div>
              ` : _}
        </div>

        ${Ot ? d`
              <div class="slider-wrap ${this._isDragging ? "dragging" : ""}">
                <div
                  class="mm-drag-bubble ${this._isDragging && W ? "" : "hidden"}"
                  style="${Ie(B)}color:${U(w)};--mm-bubble-border:${u(x, 0.48)};--mm-bubble-glow:0 0 12px ${u(x, 0.22)};"
                >
                  ${this._isDragging && W ? `${B}%` : ""}
                </div>
                <div class="slider-track-wrap">
                  <div class="slider-track">
                    <div class="slider-fill" style=${ct}></div>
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
                    style="--thumb-color:${w};--thumb-glow:${u(x, 0.55)};"
                    @input=${this._onBrightnessInput}
                    @change=${this._onBrightnessChange}
                  />
                </div>
              </div>
            ` : ""}
        ${J ? d`
              <div class="mode-toggle" role="tablist" aria-label="Light mode">
                <button
                  type="button"
                  role="tab"
                  ?disabled=${i}
                  tabindex=${i ? "-1" : _}
                  aria-selected=${p === "color" ? "true" : "false"}
                  class="mode-btn ${p === "color" ? "active" : ""}"
                  @click=${() => this._setModeTab("color")}
                >
                  Color
                </button>
                <button
                  type="button"
                  role="tab"
                  ?disabled=${i}
                  tabindex=${i ? "-1" : _}
                  aria-selected=${p === "white" ? "true" : "false"}
                  class="mode-btn ${p === "white" ? "active" : ""}"
                  @click=${() => this._setModeTab("white")}
                >
                  White
                </button>
              </div>
            ` : ""}
        ${k ? d`
              <div class="color-row">
                <div class="swatches">
                  ${Ka.map((T) => {
      const pt = G(T.rgb), Yt = n && S !== null && oo(S, T.rgb) ? `background:${pt};border-color:${pt};transform:scale(1.1);box-shadow:0 0 0 2px var(--mm-bg), 0 0 0 3.5px ${pt}, 0 0 12px ${u(T.rgb, 0.45)};` : `background:${pt};`;
      return d`
                      <button
                        type="button"
                        class="swatch"
                        ?disabled=${i}
                        tabindex=${i ? "-1" : _}
                        style=${Yt}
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
                  style=${rt && S ? `border-color:${u(x, 0.6)};box-shadow:0 0 10px ${u(x, 0.3)};color:${w};` : ""}
                >
                  <ha-icon icon="mdi:palette"></ha-icon>
                  <input
                    type="color"
                    ?disabled=${i}
                    tabindex=${i ? "-1" : _}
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
                    class="mm-drag-bubble ${this._isDraggingKelvin && K ? "" : "hidden"}"
                    style="${Ie(X)}color:${U(it)};--mm-bubble-border:${u(et, 0.48)};--mm-bubble-glow:0 0 12px ${u(et, 0.22)};"
                  >
                    ${this._isDraggingKelvin && K ? `${F}K` : ""}
                  </div>
                  <div class="slider-track-wrap">
                    <div class="slider-track" style=${N}>
                      <div class="slider-fill" style=${lt}></div>
                    </div>
                    <input
                      type="range"
                      class=${K ? "" : "hidden-thumb"}
                      ?disabled=${i}
                      min=${String(C)}
                      max=${String(D)}
                      step="1"
                      .value=${String(F)}
                      aria-label="Color temperature"
                      aria-valuetext=${`${F}K`}
                      style="--thumb-color:${it};--thumb-glow:${u(et, 0.55)};"
                      @input=${this._onKelvinInput}
                      @change=${(T) => this._onKelvinChange(T, C, D)}
                    />
                  </div>
                </div>
                ${Nt.length > 0 ? d`
                      <div class="kelvin-presets" role="group" aria-label="Kelvin presets">
                        ${Nt.map((T) => {
      const pt = D > C ? (T - C) / (D - C) : 0, ot = me(Ii, Ki, pt), Yt = G(ot), Jt = (n || this._draftKelvin !== null) && (q || this._draftKelvin !== null) && Math.abs(F - T) <= 100 && (!l || t.attributes.color_mode === "color_temp" || this._draftKelvin !== null);
      return d`
                            <button
                              type="button"
                              class="chip-btn"
                              ?disabled=${i}
                              tabindex=${i ? "-1" : _}
                              aria-pressed=${Jt ? "true" : "false"}
                              style=${Jt ? `background:${u(ot, 0.18)};border-color:${u(ot, 0.48)};color:${U(Yt)};box-shadow:0 0 10px ${u(ot, 0.25)};` : ""}
                              @click=${() => this._setKelvin(T)}
                            >
                              ${T}K
                            </button>
                          `;
    })}
                      </div>
                    ` : _}
              </div>
            ` : ""}
        ${Ht ? d`
              <div class="presets-row mm-pill-section" role="group" aria-label="Presets and scenes">
                <span class="presets-label mm-pill-label">
                  <ha-icon .icon=${"mdi:palette-outline"}></ha-icon>
                  <span>Presets</span>
                </span>
                <div class="presets-pills mm-pill-list">
                  ${Ft.map((T) => {
      const pt = n && Z === T;
      return d`
                      <button
                        type="button"
                        class="chip-btn preset-pill"
                        ?disabled=${i || Rt}
                        tabindex=${i || Rt ? "-1" : _}
                        aria-pressed=${pt ? "true" : "false"}
                        style=${pt ? `background:${u(x, 0.18)};border-color:${u(x, 0.48)};color:${U(w)};box-shadow:0 0 10px ${u(x, 0.25)};` : ""}
                        @click=${() => this._selectSceneOption(Dt, T)}
                      >
                        <span>${T}</span>
                      </button>
                    `;
    })}
                  ${Ct.map((T) => {
      var Te, pe;
      if (T.entity) {
        const ne = this.hass.states[T.entity], Ce = T.name || ((Te = ne == null ? void 0 : ne.attributes) == null ? void 0 : Te.friendly_name) || T.entity, Ni = T.icon || ((pe = ne == null ? void 0 : ne.attributes) == null ? void 0 : pe.icon) || "mdi:palette-outline";
        return d`
                        <button
                          type="button"
                          class="chip-btn preset-pill"
                          ?disabled=${i}
                          tabindex=${i ? "-1" : _}
                          @click=${() => this._activatePreset(T)}
                        >
                          <ha-icon .icon=${Ni}></ha-icon>
                          <span>${Ce}</span>
                        </button>
                      `;
      }
      const pt = T.rgb_color !== void 0, ot = pt ? at(T.rgb_color, be) : T.color_temp_kelvin !== void 0 ? me(
        Ii,
        Ki,
        D > C ? Math.min(1, Math.max(0, (T.color_temp_kelvin - C) / (D - C))) : 0.5
      ) : x, Yt = G(ot), Jt = T.name || (T.color_temp_kelvin !== void 0 ? `${T.color_temp_kelvin}K` : T.brightness_pct !== void 0 ? `${T.brightness_pct}%` : "Preset"), $e = pt || T.color_temp_kelvin !== void 0 || T.brightness_pct !== void 0 || !!T.effect, qe = !pt || S !== null && oo(this._draftRgb ?? S, ot), Mi = T.color_temp_kelvin === void 0 || (q || this._draftKelvin !== null) && Math.abs(F - T.color_temp_kelvin) <= 100 && (!l || t.attributes.color_mode === "color_temp" || this._draftKelvin !== null), Ye = T.brightness_pct === void 0 || (E || this._draftPct !== null) && Math.abs(B - T.brightness_pct) <= 3, ke = !T.effect || bt === T.effect, Se = n && $e && qe && Mi && Ye && ke;
      return d`
                      <button
                        type="button"
                        class="chip-btn preset-pill"
                        ?disabled=${i}
                        tabindex=${i ? "-1" : _}
                        aria-pressed=${Se ? "true" : "false"}
                        style=${Se ? `background:${u(ot, 0.18)};border-color:${u(ot, 0.48)};color:${U(Yt)};box-shadow:0 0 10px ${u(ot, 0.25)};` : ""}
                        @click=${() => this._activatePreset(T)}
                      >
                        ${T.icon ? d`<ha-icon .icon=${T.icon}></ha-icon>` : pt || T.color_temp_kelvin !== void 0 ? d`<span
                                class="preset-dot"
                                style="background:${Yt};box-shadow:0 0 6px ${u(ot, 0.5)};"
                              ></span>` : _}
                        <span>${Jt}</span>
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : _}
        ${Ut ? d`
              <div class="effects-row mm-pill-section" role="group" aria-label="Light effects">
                <span class="effects-label mm-pill-label">
                  <ha-icon icon="mdi:auto-fix"></ha-icon>
                  <span>Effect</span>
                </span>
                <div class="effects-pills mm-pill-list">
                  ${ut.map((T) => {
      const pt = n && bt === T;
      return d`
                      <button
                        type="button"
                        class="chip-btn"
                        ?disabled=${i}
                        tabindex=${i ? "-1" : _}
                        aria-pressed=${pt ? "true" : "false"}
                        style=${pt ? `background:${u(x, 0.18)};border-color:${u(x, 0.48)};color:${U(w)};box-shadow:0 0 10px ${u(x, 0.25)};` : ""}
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
    `;
  }
};
_i.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftPct: { state: !0 },
  _draftRgb: { state: !0 },
  _draftKelvin: { state: !0 },
  _draftScene: { state: !0 },
  _modeTab: { state: !0 }
}, _i.styles = [
  At,
  Ge,
  we,
  dt`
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
let sn = _i;
const ao = [
  "entity",
  "name",
  "icon",
  "show_power",
  "dimmable",
  "color_support",
  "color_temp",
  "show_effects",
  "collapse_when_off"
], so = [
  "accent",
  "secondary_info",
  "tap_action",
  "hold_action",
  "double_tap_action"
], ja = [
  {
    name: "entity",
    required: !0,
    selector: { entity: { domain: "light" } }
  },
  R(
    { name: "name", selector: { text: {} } },
    { name: "icon", selector: { icon: {} } }
  ),
  Y("Controls & Features", "mdi:tune-variant", [
    R(
      { name: "show_power", selector: { boolean: {} } },
      { name: "dimmable", selector: { boolean: {} } }
    ),
    R(
      { name: "color_support", selector: { boolean: {} } },
      { name: "color_temp", selector: { boolean: {} } }
    ),
    R(
      { name: "show_effects", selector: { boolean: {} } },
      { name: "collapse_when_off", selector: { boolean: {} } }
    )
  ])
], Va = [
  Y("Appearance", "mdi:palette-outline", [
    R(
      {
        name: "accent",
        selector: {
          select: {
            options: Wt,
            mode: "dropdown"
          }
        }
      },
      {
        name: "secondary_info",
        selector: {
          select: {
            options: Gt,
            mode: "dropdown"
          }
        }
      }
    )
  ]),
  Et()
], Ga = [
  {
    name: "scene_entity",
    selector: { entity: { domain: "select" } }
  }
], qa = [
  R(
    { name: "name", selector: { text: {} } },
    { name: "icon", selector: { icon: {} } }
  ),
  R(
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
], ro = [
  {
    name: "entity",
    required: !0,
    selector: { entity: { domain: ["scene", "script"] } }
  },
  R(
    { name: "name", selector: { text: {} } },
    { name: "icon", selector: { icon: {} } }
  )
], Pe = Pt({
  entity: "Light / Scene Entity",
  show_power: "Show Header Power Toggle",
  dimmable: "Dimmable",
  color_support: "Color Support",
  color_temp: "Color Temperature",
  collapse_when_off: "Collapse Controls When Off",
  show_effects: "Show Light Effects",
  scene_entity: "Device Scene Selector (select.*)",
  rgb_color: "RGB Color",
  color_temp_kelvin: "Color Temp (Kelvin)",
  brightness_pct: "Brightness (%)"
}), Me = Mt({
  dimmable: "Auto-detected from supported_color_modes if omitted.",
  color_support: "Auto-detected from supported_color_modes if omitted.",
  color_temp: "Auto-detected from supported_color_modes if omitted.",
  collapse_when_off: "Hides sliders, swatches, presets, and effects when off.",
  show_effects: "Shown when the light exposes an effect_list.",
  scene_entity: "Optional companion select.* entity (e.g. Govee scenes) to pin favorites."
}), bi = class bi extends st {
  constructor() {
    super(), this._presetsExpanded = !1, this._sceneFilter = "", this._pendingScenes = [];
  }
  setConfig(t) {
    this._config = { ...t };
  }
  _emitConfig(t) {
    this._config = t, En(this, t);
  }
  _getSavedPresets() {
    var t;
    return (((t = this._config) == null ? void 0 : t.presets) ?? []).map(Ko).filter((e) => !!e);
  }
  _emitPresets(t) {
    const e = { ...this._config };
    t.length === 0 ? delete e.presets : e.presets = t.map(Ua), this._emitConfig(e);
  }
  _pickFormData(t) {
    const e = {};
    for (const i of t)
      i === "show_power" && this._config[i] === void 0 ? e[i] = !0 : this._config[i] !== void 0 && (e[i] = this._config[i]);
    return e;
  }
  _handleSectionChanged(t, e) {
    var o;
    e.stopPropagation();
    const i = ((o = e.detail) == null ? void 0 : o.value) ?? {}, n = { ...this._config };
    for (const a of t) {
      const c = i[a];
      c == null || c === "" ? delete n[a] : n[a] = c;
    }
    this._emitConfig(n);
  }
  _handleSceneEntityChanged(t) {
    var a, c, s;
    t.stopPropagation();
    const e = ((a = t.detail) == null ? void 0 : a.value) ?? {}, i = typeof e.scene_entity == "string" ? e.scene_entity.trim() : "", n = ((s = (c = this._config) == null ? void 0 : c.scene_entity) == null ? void 0 : s.trim()) ?? "", o = { ...this._config };
    i ? (o.scene_entity = i, i !== n && (delete o.pinned_scenes, this._sceneFilter = "")) : (delete o.scene_entity, delete o.pinned_scenes, this._sceneFilter = ""), this._emitConfig(o);
  }
  _togglePinnedScene(t) {
    var a;
    const e = ci((a = this._config) == null ? void 0 : a.pinned_scenes), n = e.includes(t) ? e.filter((c) => c !== t) : [...e, t], o = { ...this._config };
    n.length === 0 ? delete o.pinned_scenes : o.pinned_scenes = n, this._emitConfig(o);
  }
  _clearPinnedScenes() {
    const t = { ...this._config };
    delete t.pinned_scenes, this._emitConfig(t);
  }
  _onMoodPresetChanged(t, e) {
    var g;
    e.stopPropagation();
    const i = this._getSavedPresets(), n = i[t];
    if (!n) return;
    const o = ((g = e.detail) == null ? void 0 : g.value) ?? {}, a = {};
    typeof o.name == "string" && o.name.trim() && (a.name = o.name.trim()), typeof o.icon == "string" && o.icon.trim() && (a.icon = o.icon.trim());
    const c = n.rgb_color !== void 0 ? at(n.rgb_color, be) : null, s = Array.isArray(o.rgb_color) && o.rgb_color.length >= 3 ? at(o.rgb_color, be) : null, h = o.color_temp_kelvin !== void 0 && o.color_temp_kelvin !== null && o.color_temp_kelvin !== "" && Number.isFinite(Number(o.color_temp_kelvin)) ? Math.round(Number(o.color_temp_kelvin)) : void 0, m = s !== null && JSON.stringify(s) !== JSON.stringify(c), p = h !== void 0 && h !== n.color_temp_kelvin;
    m && s ? a.rgb_color = s : p && h !== void 0 ? a.color_temp_kelvin = h : s !== null ? a.rgb_color = s : h !== void 0 && (a.color_temp_kelvin = h), o.brightness_pct !== void 0 && o.brightness_pct !== null && o.brightness_pct !== "" && Number.isFinite(Number(o.brightness_pct)) && (a.brightness_pct = Math.min(100, Math.max(1, Math.round(Number(o.brightness_pct))))), n.effect && (a.effect = n.effect), i[t] = a, this._emitPresets(i);
  }
  _onHaScenePresetChanged(t, e) {
    var a;
    e.stopPropagation();
    const i = this._getSavedPresets(), n = ((a = e.detail) == null ? void 0 : a.value) ?? {}, o = typeof n.entity == "string" ? n.entity.trim() : "";
    if (!o)
      i.splice(t, 1);
    else {
      const c = { entity: o };
      typeof n.name == "string" && n.name.trim() && (c.name = n.name.trim()), typeof n.icon == "string" && n.icon.trim() && (c.icon = n.icon.trim()), i[t] = c;
    }
    this._emitPresets(i);
  }
  _onPendingSceneChanged(t, e) {
    var c;
    e.stopPropagation();
    const i = ((c = e.detail) == null ? void 0 : c.value) ?? {}, n = typeof i.entity == "string" ? i.entity.trim() : "", o = typeof i.name == "string" ? i.name.trim() : "", a = typeof i.icon == "string" ? i.icon.trim() : "";
    if (n) {
      this._pendingScenes = this._pendingScenes.filter((h, m) => m !== t);
      const s = this._getSavedPresets(), l = { entity: n };
      o && (l.name = o), a && (l.icon = a), s.push(l), this._emitPresets(s);
    } else
      this._pendingScenes = this._pendingScenes.map(
        (s, l) => l === t ? { entity: "", ...o ? { name: o } : {}, ...a ? { icon: a } : {} } : s
      );
  }
  _movePreset(t, e) {
    const i = this._getSavedPresets(), n = t + e;
    if (n < 0 || n >= i.length) return;
    const o = [...i];
    [o[t], o[n]] = [o[n], o[t]], this._emitPresets(o);
  }
  _removePreset(t) {
    const e = this._getSavedPresets();
    e.splice(t, 1), this._emitPresets(e);
  }
  _addMoodPreset() {
    const t = this._getSavedPresets();
    t.push({ name: "New Preset", rgb_color: [245, 158, 11], brightness_pct: 80 }), this._emitPresets(t);
  }
  _addHaSceneRow() {
    this._pendingScenes = [...this._pendingScenes, { entity: "" }];
  }
  _removePendingScene(t) {
    this._pendingScenes = this._pendingScenes.filter((e, i) => i !== t);
  }
  render() {
    var h, m, p;
    if (!this.hass || !this._config) return d``;
    const t = this._getSavedPresets(), e = ((h = this._config.scene_entity) == null ? void 0 : h.trim()) ?? "", i = e ? ci(this._config.pinned_scenes) : [], n = i.length + t.length, o = e ? (p = (m = this.hass.states[e]) == null ? void 0 : m.attributes) == null ? void 0 : p.options : void 0, a = Array.isArray(o) ? o.map((g) => String(g)) : [], c = Array.from(/* @__PURE__ */ new Set([...a, ...i])), s = this._sceneFilter.trim().toLowerCase(), l = s ? c.filter((g) => g.toLowerCase().includes(s)) : c;
    return d`
      <div class="editor">
        <ha-form
          .hass=${this.hass}
          .data=${this._pickFormData(ao)}
          .schema=${ja}
          .computeLabel=${Pe}
          .computeHelper=${Me}
          @value-changed=${(g) => this._handleSectionChanged(ao, g)}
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
                    .data=${{ scene_entity: e }}
                    .schema=${Ga}
                    .computeLabel=${Pe}
                    .computeHelper=${Me}
                    @value-changed=${this._handleSceneEntityChanged}
                  ></ha-form>

                  ${e ? d`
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
                                ` : _}
                          </div>
                          ${c.length > 8 ? d`
                                <input
                                  type="search"
                                  class="scene-search"
                                  placeholder="Filter scenes..."
                                  .value=${this._sceneFilter}
                                  @input=${(g) => {
      this._sceneFilter = g.target.value;
    }}
                                />
                              ` : _}
                          ${l.length > 0 ? d`
                                <div class="pin-grid" role="group" aria-label="Pin scenes">
                                  ${l.map((g) => {
      const f = i.includes(g);
      return d`
                                      <button
                                        type="button"
                                        class="pin-chip ${f ? "pinned" : ""}"
                                        aria-pressed=${f ? "true" : "false"}
                                        @click=${() => this._togglePinnedScene(g)}
                                      >
                                        ${g}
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
                      ` : _}

                  <div class="subsection-title">Custom Mood Presets &amp; HA Scenes</div>
                  <div class="section-hint">
                    Add custom RGB/Kelvin presets or link Home Assistant scene/script entities.
                  </div>

                  ${t.map(
      (g, f) => d`
                      <div class="preset-row">
                        <ha-form
                          class="preset-form"
                          .hass=${this.hass}
                          .data=${g.entity !== void 0 ? {
        entity: g.entity,
        name: g.name ?? "",
        icon: g.icon ?? ""
      } : {
        name: g.name ?? "",
        icon: g.icon ?? "",
        ...g.rgb_color !== void 0 ? { rgb_color: at(g.rgb_color, be) } : {},
        ...g.color_temp_kelvin !== void 0 ? { color_temp_kelvin: g.color_temp_kelvin } : {},
        ...g.brightness_pct !== void 0 ? { brightness_pct: g.brightness_pct } : {}
      }}
                          .schema=${g.entity !== void 0 ? ro : qa}
                          .computeLabel=${Pe}
                          .computeHelper=${Me}
                          @value-changed=${(v) => g.entity !== void 0 ? this._onHaScenePresetChanged(f, v) : this._onMoodPresetChanged(f, v)}
                        ></ha-form>
                        <div class="row-actions">
                          <button
                            type="button"
                            class="icon-btn"
                            title="Move up"
                            aria-label="Move preset up"
                            ?disabled=${f === 0}
                            @click=${() => this._movePreset(f, -1)}
                          >
                            <ha-icon .icon=${"mdi:arrow-up"}></ha-icon>
                          </button>
                          <button
                            type="button"
                            class="icon-btn"
                            title="Move down"
                            aria-label="Move preset down"
                            ?disabled=${f === t.length - 1}
                            @click=${() => this._movePreset(f, 1)}
                          >
                            <ha-icon .icon=${"mdi:arrow-down"}></ha-icon>
                          </button>
                          <button
                            type="button"
                            class="icon-btn danger"
                            title="Remove"
                            aria-label="Remove preset"
                            @click=${() => this._removePreset(f)}
                          >
                            <ha-icon .icon=${"mdi:delete-outline"}></ha-icon>
                          </button>
                        </div>
                      </div>
                    `
    )}

                  ${this._pendingScenes.map(
      (g, f) => d`
                      <div class="preset-row">
                        <ha-form
                          class="preset-form"
                          .hass=${this.hass}
                          .data=${{
        entity: g.entity ?? "",
        name: g.name ?? "",
        icon: g.icon ?? ""
      }}
                          .schema=${ro}
                          .computeLabel=${Pe}
                          .computeHelper=${Me}
                          @value-changed=${(v) => this._onPendingSceneChanged(f, v)}
                        ></ha-form>
                        <div class="row-actions">
                          <button
                            type="button"
                            class="icon-btn danger"
                            title="Remove"
                            aria-label="Remove pending scene"
                            @click=${() => this._removePendingScene(f)}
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
              ` : _}
        </div>

        <ha-form
          .hass=${this.hass}
          .data=${this._pickFormData(so)}
          .schema=${Va}
          .computeLabel=${Pe}
          .computeHelper=${Me}
          @value-changed=${(g) => this._handleSectionChanged(so, g)}
        ></ha-form>
      </div>
    `;
  }
};
bi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _presetsExpanded: { state: !0 },
  _sceneFilter: { state: !0 },
  _pendingScenes: { state: !0 }
}, bi.styles = dt`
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
let rn = bi;
gt("matte-light-card-editor", rn);
gt("matte-light-card", sn);
const vi = class vi extends st {
  constructor() {
    super(...arguments), this._ticker = new Vt(this), this._feedback = new Tt(this), this._gestures = new St({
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
        var t;
        return b((t = this._config) == null ? void 0 : t.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var t;
        return b((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return b((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    });
  }
  _isEntityUnavailable() {
    var i, n, o, a, c, s;
    const t = (o = (i = this.hass) == null ? void 0 : i.states) == null ? void 0 : o[((n = this._config) == null ? void 0 : n.progress_entity) ?? ""], e = (a = this._config) != null && a.running_entity ? (s = (c = this.hass) == null ? void 0 : c.states) == null ? void 0 : s[this._config.running_entity] : void 0;
    return !t || t.state === "unavailable" || (e ? e.state === "unavailable" : !1);
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), this._ticker.sync((t = this._config) == null ? void 0 : t.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gestures.clear(), this._feedback.clear(), this._ticker.clear();
  }
  setConfig(t) {
    if (!t.progress_entity) throw new Error("Progress entity is required");
    this._config = { accent: "blue", auto_color: !1, ...t }, this._ticker.sync(this._config.secondary_info);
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
        R(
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
          R(
            { name: "phase_entity", selector: { entity: { domain: "sensor" } } },
            {
              name: "time_left_entity",
              selector: { entity: { domain: "sensor" } }
            }
          ),
          R(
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
          R(
            {
              name: "accent",
              selector: {
                select: {
                  options: Wt,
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
                options: Gt,
                mode: "dropdown"
              }
            }
          }
        ]),
        Et()
      ],
      computeLabel: Pt({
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
      computeHelper: Mt({
        progress_entity: "Numeric 0–100% progress sensor.",
        always_show_bar: "Keep the progress bar visible even when idle."
      })
    };
  }
  render() {
    var C, D, I, q;
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.progress_entity];
    if (!t) return jt(this._config.progress_entity);
    const e = this._config.running_entity ? this.hass.states[this._config.running_entity] : void 0, i = !t || t.state === "unavailable" || (e ? e.state === "unavailable" : !1), n = !i && (this._config.running_entity ? (e == null ? void 0 : e.state) === "on" : !!this._config.always_show_bar), o = !i && (n || !!this._config.always_show_bar), a = (P) => {
      if (!P) return !1;
      const F = P.trim().toLowerCase();
      return F !== "" && F !== "unavailable" && F !== "unknown";
    }, c = Number(t == null ? void 0 : t.state), s = Number.isNaN(c) ? 0 : Math.min(100, Math.max(0, Math.round(c))), l = this._config.phase_entity ? (C = this.hass.states[this._config.phase_entity]) == null ? void 0 : C.state : void 0, h = a(l) ? l : "Running", m = this._config.time_left_entity ? (D = this.hass.states[this._config.time_left_entity]) == null ? void 0 : D.state : void 0, p = m !== void 0 ? Number(m) : NaN, g = a(m) ? Number.isNaN(p) ? m : p > 0 ? `${p} min left` : "" : "", f = $[this._config.accent || "blue"] || $.blue, v = i ? null : Ve(
      t,
      this._config.thresholds,
      !!this._config.auto_color
    ), y = v ? { hex: v.hex, bg: v.bg, border: v.border } : f, S = this._config.idle_text_entity ? this.hass.states[this._config.idle_text_entity] : void 0, x = !!(S && a(S.state)), w = ((I = S == null ? void 0 : S.attributes) == null ? void 0 : I.unit_of_measurement) || "", A = i ? "Unavailable" : n ? `${h}${g ? ` · ${g}` : ""}` : "Idle · Off", E = this._config.secondary_info, H = Kt(
      t,
      E,
      A
    ), B = (!E || E === "state") && !i && n, z = b(this._config.tap_action) || b(this._config.hold_action) || b(this._config.double_tap_action) || i, j = U(y.hex);
    return d`
      <div class="card ${i ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="top ${z ? "interactive" : ""}"
          role=${z ? "button" : _}
          tabindex=${z ? "0" : _}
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
            style=${o ? `background:${y.bg};color:${y.hex};box-shadow:0 0 14px ${y.bg};` : ""}
          >
            <ha-icon
              .icon=${this._config.icon || "mdi:washing-machine"}
            ></ha-icon>
          </div>
          <div class="info">
            <div class="name" title=${this._config.name}>${this._config.name}</div>
            ${H ? d`<div class="sub">
                  ${B ? d`<span style="color:${j};font-weight:500;"
                          >${h}</span
                        >${g ? ` · ${g}` : ""}` : H}
                </div>` : ""}
          </div>
          ${o ? d`<div class="pct" style="color:${j};">${s}%</div>` : ""}
        </div>

        ${o ? d`
              <div class="track">
                <div
                  class="fill"
                  style="width:${s}%;background:${y.hex};box-shadow:0 0 12px color-mix(in srgb, ${y.hex} 65%, transparent), 0 0 22px ${y.bg};"
                ></div>
              </div>
            ` : !i && x && S ? d`<div class="idle-note">
                ${this._config.idle_prefix || ""}${S.state}${w ? ` ${w}` : ""}
              </div>` : ""}
        ${(q = this._config.pills) != null && q.length ? d`
              <div class="pills">
                ${this._config.pills.map((P) => {
      const F = this.hass.states[P];
      if (!F) return "";
      const X = F.state === "unavailable", et = P.startsWith("switch."), it = !X && F.state === "on", W = (F.attributes.friendly_name || P).replace(
        /^Samsung (Dryer|Washer)\s+/i,
        ""
      ), K = () => {
        L(this, "light"), !X && et ? this._feedback.run(
          () => this.hass.callService("switch", "toggle", {
            entity_id: P
          })
        ) : Lt(this, P);
      };
      return d`
                    <div
                      class="pill ${it ? "on" : ""} ${X ? "unavailable" : ""}"
                      role="button"
                      tabindex="0"
                      aria-pressed=${et ? it ? "true" : "false" : _}
                      @click=${K}
                      @keydown=${(rt) => {
        (rt.key === "Enter" || rt.key === " ") && (rt.preventDefault(), K());
      }}
                    >
                      ${et ? `${W}: ${X ? "Unavailable" : it ? "On" : "Off"}` : W}
                    </div>
                  `;
    })}
              </div>
            ` : ""}
      </div>
    `;
  }
};
vi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, vi.styles = [
  At,
  dt`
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
let cn = vi;
gt("matte-appliance-card", cn);
const Ya = [245, 158, 11], Xa = [96, 165, 250], Je = 48, Qe = 300, Ne = 72, Wa = [
  { label: "6h", hours: 6 },
  { label: "24h", hours: 24 },
  { label: "72h", hours: 72 },
  { label: "7d", hours: 168 }
];
function Za(r) {
  return r >= 168 && r % 24 === 0 ? `${Math.round(r / 24)}d ago` : `${r}h ago`;
}
function Ja(r, t) {
  const e = new Date(r), i = String(e.getHours()).padStart(2, "0"), n = String(e.getMinutes()).padStart(2, "0");
  return t > 24 ? `${e.toLocaleDateString(void 0, { weekday: "short" })} ${i}:${n}` : `${i}:${n}`;
}
const yi = class yi extends st {
  constructor() {
    super(), this._lastFetch = 0, this._fetchId = 0, this._touchPending = !1, this._touchScrubbing = !1, this._didScrubDrag = !1, this._touchStartX = 0, this._touchStartY = 0, this._feedback = new Tt(this), this._gesture = new St({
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
        var t;
        return b((t = this._config) == null ? void 0 : t.tap_action) || this._isPrimaryUnavailable();
      },
      hasHold: () => {
        var t;
        return b((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return b((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._seriesA = [], this._seriesB = [], this._windowStart = 0, this._windowEnd = 0, this._activeHours = null, this._scrubX = null, this._loading = !1, this._error = !1;
  }
  _isPrimaryUnavailable() {
    var e, i, n, o;
    const t = (o = (n = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.primary_entity) ?? ""]) == null ? void 0 : o.state;
    return t === "unavailable" || t === "unknown";
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear();
  }
  setConfig(t) {
    if (!t.primary_entity) throw new Error("Primary entity is required");
    const e = this._config, i = t.hours ?? 24, n = !e || e.primary_entity !== t.primary_entity || e.secondary_entity !== t.secondary_entity || (e.hours ?? 24) !== i;
    this._config = { hours: i, ...t }, n && (this._fetchId += 1, this._seriesA = [], this._seriesB = [], this._windowStart = 0, this._windowEnd = 0, this._activeHours = null, this._scrubX = null, this._lastFetch = 0, this._error = !1);
  }
  getGridOptions() {
    var e, i;
    return !!((e = this._config) != null && e.show_extrema || (i = this._config) != null && i.show_range_selector) ? { columns: 12, rows: "auto", min_columns: 12, min_rows: 2 } : { columns: 12, rows: 2, min_columns: 12, min_rows: 2 };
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
        R(
          { name: "primary_label", selector: { text: {} } },
          { name: "primary_color", selector: { color_rgb: {} } }
        ),
        { name: "secondary_entity", selector: { entity: { domain: "sensor" } } },
        R(
          { name: "secondary_label", selector: { text: {} } },
          { name: "secondary_color", selector: { color_rgb: {} } }
        ),
        Y("Chart Options", "mdi:chart-areaspline", [
          R(
            { name: "hours", selector: { number: { min: 1, max: 168, mode: "box" } } },
            { name: "decimals", selector: { number: { min: 0, max: 4, step: 1, mode: "box" } } }
          ),
          R(
            { name: "show_extrema", selector: { boolean: {} } },
            { name: "show_range_selector", selector: { boolean: {} } }
          )
        ]),
        Et()
      ],
      computeLabel: Pt({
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
      computeHelper: Mt({
        hours: "Default window (1–168 hours; uses statistics beyond 48h).",
        show_range_selector: "Adds compact 6h / 24h / 72h / 7d pills above the chart."
      })
    };
  }
  updated() {
    this.hass && this._config && Date.now() - this._lastFetch > 3e5 && this._fetchHistory();
  }
  _effectiveHours() {
    var t;
    return this._activeHours ?? ((t = this._config) == null ? void 0 : t.hours) ?? 24;
  }
  _selectRange(t, e) {
    e.stopPropagation(), t !== this._effectiveHours() && (L(this, "selection"), this._activeHours = t, this._scrubX = null, this._fetchHistory(!0));
  }
  _extractSeries(t, e, i, n) {
    var y, S;
    if (!e) return [];
    const o = [];
    for (const x of t ?? []) {
      const w = Number(x.s ?? x.state);
      if (Number.isNaN(w)) continue;
      const A = x.lu ?? x.lc ?? x.last_updated ?? x.last_changed;
      let E = null;
      if (typeof A == "number" && Number.isFinite(A))
        E = A < 1e12 ? A * 1e3 : A;
      else if (typeof A == "string") {
        const H = Date.parse(A);
        Number.isNaN(H) || (E = H);
      }
      o.push({ t: E, v: w });
    }
    const a = [], c = Math.max(1, n - i);
    o.forEach((x, w) => {
      const A = o.length > 1 ? i + w / (o.length - 1) * c : i, E = Math.min(n, Math.max(i, x.t ?? A));
      a.push({ t: E, v: x.v });
    }), a.sort((x, w) => x.t - w.t);
    const s = (S = (y = this.hass) == null ? void 0 : y.states) == null ? void 0 : S[e], l = s && s.state !== "unavailable" && s.state !== "unknown" && s.state !== "" ? Number(s.state) : NaN, h = Number.isNaN(l) ? a.length > 0 ? a[a.length - 1].v : NaN : l;
    if (Number.isNaN(h) || (a.length === 0 ? a.push({ t: i, v: h }, { t: n, v: h }) : a[a.length - 1].t < n ? a.push({ t: n, v: h }) : a[a.length - 1] = { t: n, v: h }), a.length === 1 && (a.unshift({ t: i, v: a[0].v }), a[1].t < n && a.push({ t: n, v: a[1].v })), a.length <= Je) return a;
    const m = a[0].t, p = a[a.length - 1].t, g = Math.max(1, p - m), f = [];
    let v = 0;
    for (let x = 0; x < Je; x++) {
      const w = x === 0 ? m : x === Je - 1 ? p : m + x / (Je - 1) * g;
      for (; v < a.length - 2 && a[v + 1].t <= w; )
        v += 1;
      const A = a[v], E = a[v + 1];
      if (!E || E.t <= A.t || w <= A.t)
        f.push({ t: w, v: A.v });
      else if (w >= E.t)
        f.push({ t: w, v: E.v });
      else {
        const H = (w - A.t) / (E.t - A.t);
        f.push({ t: w, v: A.v + (E.v - A.v) * H });
      }
    }
    return f;
  }
  async _fetchHistory(t = !1) {
    const e = ++this._fetchId;
    this._lastFetch = Date.now(), this._loading = t || this._seriesA.length === 0 && this._seriesB.length === 0, this._error = !1;
    const i = this._effectiveHours(), n = /* @__PURE__ */ new Date(), o = new Date(n.getTime() - i * 3600 * 1e3), a = o.getTime(), c = n.getTime(), s = [this._config.primary_entity, this._config.secondary_entity].filter(Boolean);
    try {
      const l = await Eo(this.hass, s, o, n);
      if (e !== this._fetchId) return;
      this._windowStart = a, this._windowEnd = c, this._seriesA = this._extractSeries(l == null ? void 0 : l[this._config.primary_entity], this._config.primary_entity, a, c), this._seriesB = this._extractSeries(
        this._config.secondary_entity ? l == null ? void 0 : l[this._config.secondary_entity] : void 0,
        this._config.secondary_entity,
        a,
        c
      );
    } catch {
      if (e !== this._fetchId) return;
      this._error = this._seriesA.length === 0 && this._seriesB.length === 0;
    } finally {
      e === this._fetchId && (this._loading = !1);
    }
  }
  _buildGeometry(t, e, i, n, o) {
    if (t.length < 2) return null;
    const a = t.map((S) => S.v), c = Math.min(...a), s = Math.max(...a), l = s === c, h = Math.max(1, i - e), m = (n + o) / 2, p = t.map((S) => {
      const w = Math.min(1, Math.max(0, (S.t - e) / h)) * Qe, A = l ? m : o - (S.v - c) / (s - c) * (o - n);
      return { ...S, x: w, y: A };
    });
    let g = `M ${p[0].x.toFixed(1)} ${p[0].y.toFixed(1)}`;
    for (let S = 0; S < p.length - 1; S++) {
      const x = (p[S].x + p[S + 1].x) / 2, w = (p[S].y + p[S + 1].y) / 2;
      g += ` Q ${p[S].x.toFixed(1)} ${p[S].y.toFixed(1)}, ${x.toFixed(1)} ${w.toFixed(1)}`;
    }
    const f = p[p.length - 1], v = `${g} T ${f.x.toFixed(1)} ${f.y.toFixed(1)}`, y = `${v} L ${f.x.toFixed(1)} ${Ne} L ${p[0].x.toFixed(1)} ${Ne} Z`;
    return { path: v, areaPath: y, pts: p, min: c, max: s };
  }
  _sampleAtTime(t, e) {
    if (!t || t.pts.length === 0) return null;
    const i = t.pts;
    if (e < i[0].t - 1e3) return null;
    if (e <= i[0].t) return i[0];
    if (e >= i[i.length - 1].t) return i[i.length - 1];
    for (let n = 0; n < i.length - 1; n++) {
      const o = i[n], a = i[n + 1];
      if (e >= o.t && e <= a.t) {
        const c = a.t - o.t, s = c > 0 ? (e - o.t) / c : 0;
        return {
          t: e,
          v: o.v + (a.v - o.v) * s,
          x: o.x + (a.x - o.x) * s,
          y: o.y + (a.y - o.y) * s
        };
      }
    }
    return i[i.length - 1];
  }
  _updateScrubFromEvent(t) {
    const i = t.currentTarget.getBoundingClientRect();
    i.width <= 0 || (this._scrubX = Math.min(1, Math.max(0, (t.clientX - i.left) / i.width)));
  }
  _onChartPointerDown(t) {
    if (this._didScrubDrag = !1, this._touchStartX = t.clientX, this._touchStartY = t.clientY, t.pointerType === "mouse") {
      t.stopPropagation(), this._touchScrubbing = !0;
      try {
        t.currentTarget.setPointerCapture(t.pointerId);
      } catch {
      }
      this._updateScrubFromEvent(t);
    } else
      this._touchPending = !0;
  }
  _onChartPointerMove(t) {
    if (this._touchPending) {
      const e = Math.abs(t.clientX - this._touchStartX), i = Math.abs(t.clientY - this._touchStartY);
      if (e >= 6 && e >= i) {
        this._touchPending = !1, this._touchScrubbing = !0, this._didScrubDrag = !0, t.stopPropagation();
        try {
          t.currentTarget.setPointerCapture(t.pointerId);
        } catch {
        }
        this._updateScrubFromEvent(t);
      } else i > 8 && i > e && (this._touchPending = !1);
      return;
    }
    (t.pointerType === "mouse" || this._touchScrubbing) && (this._touchScrubbing && (t.stopPropagation(), Math.abs(t.clientX - this._touchStartX) >= 4 && (this._didScrubDrag = !0)), this._updateScrubFromEvent(t));
  }
  _onChartPointerUp(t) {
    if (this._touchPending = !1, this._touchScrubbing) {
      t.stopPropagation(), this._touchScrubbing = !1;
      try {
        t.currentTarget.releasePointerCapture(t.pointerId);
      } catch {
      }
      t.pointerType !== "mouse" && (this._scrubX = null);
    }
  }
  _onChartPointerLeave(t) {
    t.pointerType === "mouse" && (this._touchPending = !1, this._touchScrubbing = !1, this._scrubX = null);
  }
  _formatValue(t, e, i) {
    const n = this._config.decimals;
    if (n != null && String(n) !== "") {
      const o = Number(n);
      if (Number.isFinite(o)) {
        const a = Math.min(4, Math.max(0, Math.round(o)));
        return `${t.toFixed(a)}${e}`;
      }
    }
    return i && e === "%" ? `${Math.round(t)}${e}` : `${t.toFixed(1)}${e}`;
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.primary_entity], e = this._config.secondary_entity ? this.hass.states[this._config.secondary_entity] : void 0;
    if (!t && !e) return jt(this._config.primary_entity);
    const i = !t || t.state === "unavailable" || t.state === "unknown", n = this._config.secondary_entity ? !e || e.state === "unavailable" || e.state === "unknown" : !0, o = i && n, a = si(this._config.primary_color, Ya), c = si(this._config.secondary_color, Xa), s = G(a), l = G(c), h = this._seriesA.length >= 2, m = this._seriesB.length >= 2, p = h && m, g = h ? this._buildGeometry(
      this._seriesA,
      this._windowStart,
      this._windowEnd,
      6,
      p ? 40 : 66
    ) : null, f = m ? this._buildGeometry(
      this._seriesB,
      this._windowStart,
      this._windowEnd,
      p ? 32 : 6,
      66
    ) : null, v = !!(g || f), y = this._effectiveHours(), S = this._scrubX !== null && v && this._windowEnd > this._windowStart, x = S ? this._windowStart + this._scrubX * (this._windowEnd - this._windowStart) : null, w = S && x !== null ? this._sampleAtTime(g, x) : null, A = S && x !== null ? this._sampleAtTime(f, x) : null, E = this._config.primary_label || (t == null ? void 0 : t.attributes.friendly_name) || this._config.primary_entity, H = this._config.secondary_label || (e == null ? void 0 : e.attributes.friendly_name) || this._config.secondary_entity || "", B = (t == null ? void 0 : t.attributes.unit_of_measurement) || "", z = (e == null ? void 0 : e.attributes.unit_of_measurement) || "", j = w ? this._formatValue(w.v, B, !1) : i || !t || Number.isNaN(Number(t.state)) ? "Unavailable" : this._formatValue(Number(t.state), B, !1), C = A ? this._formatValue(A.v, z, !0) : !e || e.state === "unavailable" || e.state === "unknown" || Number.isNaN(Number(e.state)) ? "Unavailable" : this._formatValue(Number(e.state), z, !0), D = b(this._config.tap_action) || b(this._config.hold_action) || b(this._config.double_tap_action) || o, I = `drop-shadow(0 0 4px ${u(a, 0.55)}) drop-shadow(0 0 10px ${u(a, 0.28)})`, q = `drop-shadow(0 0 4px ${u(c, 0.55)}) drop-shadow(0 0 10px ${u(c, 0.28)})`;
    return d`
      <div
        class="card ${D ? "interactive" : ""} ${o ? "unavailable" : ""} ${this._feedback.stateClass}"
        role=${D ? "button" : _}
        tabindex=${D ? "0" : _}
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
            ${t ? d`<span class="legend-item">
                  <span
                    class="dot"
                    style="background:${s};box-shadow:0 0 8px ${u(a, 0.55)};"
                  ></span>
                  ${E} ·<span
                    class="val"
                    style=${w ? `color:${U(s)};` : ""}
                    >${j}</span
                  >
                </span>` : ""}
            ${e ? d`<span class="legend-item">
                  <span
                    class="dot"
                    style="background:${l};box-shadow:0 0 8px ${u(c, 0.55)};"
                  ></span>
                  ${H} ·<span
                    class="val"
                    style=${A ? `color:${U(l)};` : ""}
                    >${C}</span
                  >
                </span>` : ""}
          </div>
          ${S && x !== null ? d`<span class="scrub-time">${Ja(x, y)}</span>` : this._config.show_range_selector ? d`
                  <div
                    class="range-pills"
                    role="group"
                    aria-label="Time range"
                    @pointerdown=${(P) => P.stopPropagation()}
                    @pointerup=${(P) => P.stopPropagation()}
                    @keydown=${(P) => P.stopPropagation()}
                    @click=${(P) => P.stopPropagation()}
                  >
                    ${Wa.map(
      (P) => d`
                        <button
                          type="button"
                          class="range-btn ${y === P.hours ? "active" : ""}"
                          aria-pressed=${y === P.hours ? "true" : "false"}
                          @click=${(F) => this._selectRange(P.hours, F)}
                        >
                          ${P.label}
                        </button>
                      `
    )}
                  </div>
                ` : _}
        </div>

        ${v ? d`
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
                <svg viewBox="0 0 ${Qe} ${Ne}" preserveAspectRatio="none">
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
                  ${g ? Ue`
                        <path d=${g.areaPath} fill="url(#gA)"></path>
                        <path
                          class="line-primary"
                          d=${g.path}
                          fill="none"
                          stroke=${s}
                          stroke-width="2.5"
                          stroke-linecap="round"
                          vector-effect="non-scaling-stroke"
                          style="filter:${I};"
                        ></path>
                      ` : ""}
                  ${f ? Ue`
                        <path d=${f.areaPath} fill="url(#gB)"></path>
                        <path
                          class="line-secondary"
                          d=${f.path}
                          fill="none"
                          stroke=${l}
                          stroke-width="2.5"
                          stroke-linecap="round"
                          vector-effect="non-scaling-stroke"
                          style="filter:${q};"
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
                              style="left:${(w.x / Qe * 100).toFixed(2)}%;top:${(w.y / Ne * 100).toFixed(2)}%;background:${s};box-shadow:0 0 10px ${u(a, 0.85)};"
                            ></div>
                          ` : _}
                      ${A ? d`
                            <div
                              class="scrub-dot"
                              style="left:${(A.x / Qe * 100).toFixed(2)}%;top:${(A.y / Ne * 100).toFixed(2)}%;background:${l};box-shadow:0 0 10px ${u(c, 0.85)};"
                            ></div>
                          ` : _}
                    ` : _}
              </div>
            ` : this._loading ? d`<div class="chart-empty"><div class="mm-shimmer" style="width:100%;height:52px;"></div></div>` : d`<div class="chart-empty">
                <span class="mm-inline-msg ${this._error ? "error" : ""}">
                  <ha-icon icon=${this._error ? "mdi:alert-circle-outline" : "mdi:chart-line-variant"} style="--mdc-icon-size:15px;"></ha-icon>
                  ${this._error ? "History unavailable" : "No history data yet"}
                </span>
              </div>`}

        ${this._config.show_extrema && (g || f) ? d`
              <div class="extrema-row">
                ${g ? d`
                      <span class="extrema-item">
                        <span class="extrema-dot" style="background:${s};"></span>
                        <span>↓ ${this._formatValue(g.min, B, !1)}</span>
                        <span>·</span>
                        <span>↑ ${this._formatValue(g.max, B, !1)}</span>
                      </span>
                    ` : _}
                ${f ? d`
                      <span class="extrema-item">
                        <span class="extrema-dot" style="background:${l};"></span>
                        <span>↓ ${this._formatValue(f.min, z, !0)}</span>
                        <span>·</span>
                        <span>↑ ${this._formatValue(f.max, z, !0)}</span>
                      </span>
                    ` : _}
              </div>
            ` : _}

        <div class="axis">
          <span>${Za(y)}</span>
          <span>Now</span>
        </div>
      </div>
    `;
  }
};
yi.properties = {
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
}, yi.styles = [
  At,
  dt`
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
let ln = yi;
gt("matte-trend-card", ln);
const te = {
  TURN_ON: 1,
  PAUSE: 4,
  STOP: 8,
  RETURN_HOME: 16,
  FAN_SPEED: 32,
  LOCATE: 512,
  CLEAN_SPOT: 1024,
  START: 8192
}, co = {
  cyan: [56, 189, 248],
  blue: [96, 165, 250],
  amber: [245, 158, 11],
  green: [52, 211, 153],
  red: [248, 113, 113]
}, Re = [245, 158, 11], dn = [52, 211, 153], oi = [248, 113, 113];
function De(r) {
  return r.replace(/_/g, " ").replace(/\b\w/g, (t) => t.toUpperCase());
}
function Qa(r, t) {
  const e = Math.min(100, Math.max(0, Math.round(r))), i = e >= 50 ? dn : e >= 20 ? Re : oi, n = G(i), o = Math.round(e / 10) * 10;
  let a;
  return t ? o >= 100 ? a = "mdi:battery-charging-100" : o <= 0 ? a = "mdi:battery-charging-outline" : a = `mdi:battery-charging-${o}` : o >= 100 ? a = "mdi:battery" : o <= 0 ? a = "mdi:battery-outline" : a = `mdi:battery-${o}`, { icon: a, rgb: i, hex: n };
}
function ts(r, t, e) {
  if (e) return e;
  const i = `${r} ${t}`.toLowerCase();
  return i.includes("empty") || i.includes("dust") || i.includes("bin") ? "mdi:delete-empty-outline" : i.includes("wash") || i.includes("mop") || i.includes("rinse") ? "mdi:water-sync" : i.includes("dry") ? "mdi:hair-dryer-outline" : "mdi:home-cog-outline";
}
const ee = 1, ji = 4, lo = 0.5, xi = class xi extends st {
  constructor() {
    super(), this._ticker = new Vt(this), this._mapTimer = null, this._mapTimerIntervalMs = 0, this._feedback = new Tt(this), this._activePointers = /* @__PURE__ */ new Map(), this._pinchStartDist = 0, this._pinchStartZoom = 1, this._pinchStartMidX = 0, this._pinchStartMidY = 0, this._pinchStartPanX = 0, this._pinchStartPanY = 0, this._panStartX = 0, this._panStartY = 0, this._panOriginX = 0, this._panOriginY = 0, this._suppressMapClick = !1, this._gestures = new St({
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
        var t;
        return b((t = this._config) == null ? void 0 : t.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var t;
        return b((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return b((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._mapExpanded = !1, this._mapRefreshTick = 0, this._selectedRooms = [], this._dockedExpanded = !1, this._mapZoom = 1, this._mapPanX = 0, this._mapPanY = 0, this._mapDragging = !1;
  }
  _isEntityUnavailable() {
    var e, i, n, o;
    const t = (o = (n = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : o.state;
    return t === "unavailable" || t === "unknown";
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), this._ticker.sync((t = this._config) == null ? void 0 : t.secondary_info), this._syncMapRefreshTimer();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gestures.clear(), this._feedback.clear(), this._ticker.clear(), this._activePointers.clear(), this._mapTimer !== null && (window.clearInterval(this._mapTimer), this._mapTimer = null, this._mapTimerIntervalMs = 0);
  }
  _clampMapPan(t, e, i, n) {
    if (i <= ee) return { x: 0, y: 0 };
    const o = n == null ? void 0 : n.getBoundingClientRect();
    if (!o || o.width <= 0 || o.height <= 0)
      return { x: 0, y: 0 };
    const a = (i - 1) * o.width / 2, c = (i - 1) * o.height / 2;
    return {
      x: Math.min(a, Math.max(-a, t)),
      y: Math.min(c, Math.max(-c, e))
    };
  }
  _setMapZoom(t, e) {
    const i = Math.min(
      ji,
      Math.max(ee, Math.round(t * 100) / 100)
    ), n = this._clampMapPan(this._mapPanX, this._mapPanY, i, e);
    this._mapZoom = i, this._mapPanX = n.x, this._mapPanY = n.y;
  }
  _resetMapZoom() {
    this._mapZoom = 1, this._mapPanX = 0, this._mapPanY = 0, this._mapDragging = !1, this._activePointers.clear();
  }
  _zoomMapBy(t, e) {
    var n;
    e.stopPropagation(), L(this, "selection");
    const i = (n = this.shadowRoot) == null ? void 0 : n.querySelector(".map-box");
    this._setMapZoom(this._mapZoom + t, i);
  }
  _onMapPointerDown(t) {
    var i;
    const e = t.currentTarget;
    this._activePointers.set(t.pointerId, { x: t.clientX, y: t.clientY });
    try {
      (i = e.setPointerCapture) == null || i.call(e, t.pointerId);
    } catch {
    }
    if (this._activePointers.size === 2) {
      const [n, o] = Array.from(this._activePointers.values());
      this._pinchStartDist = Math.hypot(o.x - n.x, o.y - n.y) || 1, this._pinchStartZoom = this._mapZoom, this._pinchStartMidX = (n.x + o.x) / 2, this._pinchStartMidY = (n.y + o.y) / 2, this._pinchStartPanX = this._mapPanX, this._pinchStartPanY = this._mapPanY, this._mapDragging = !0, this._suppressMapClick = !0;
    } else this._activePointers.size === 1 && this._mapZoom > ee && (this._panStartX = t.clientX, this._panStartY = t.clientY, this._panOriginX = this._mapPanX, this._panOriginY = this._mapPanY, this._suppressMapClick = !1);
  }
  _onMapPointerMove(t) {
    if (!this._activePointers.has(t.pointerId)) return;
    this._activePointers.set(t.pointerId, { x: t.clientX, y: t.clientY });
    const e = t.currentTarget;
    if (this._activePointers.size === 2) {
      const [i, n] = Array.from(this._activePointers.values()), a = Math.hypot(n.x - i.x, n.y - i.y) / (this._pinchStartDist || 1), c = Math.min(
        ji,
        Math.max(ee, Math.round(this._pinchStartZoom * a * 100) / 100)
      ), s = (i.x + n.x) / 2, l = (i.y + n.y) / 2, h = this._clampMapPan(
        this._pinchStartPanX + (s - this._pinchStartMidX),
        this._pinchStartPanY + (l - this._pinchStartMidY),
        c,
        e
      );
      this._mapZoom = c, this._mapPanX = h.x, this._mapPanY = h.y, this._mapDragging = !0, this._suppressMapClick = !0;
      return;
    }
    if (this._activePointers.size === 1 && this._mapZoom > ee) {
      const i = t.clientX - this._panStartX, n = t.clientY - this._panStartY;
      if (!this._mapDragging && Math.hypot(i, n) <= 4) return;
      this._mapDragging = !0, this._suppressMapClick = !0;
      const o = this._clampMapPan(
        this._panOriginX + i,
        this._panOriginY + n,
        this._mapZoom,
        e
      );
      this._mapPanX = o.x, this._mapPanY = o.y;
    }
  }
  _onMapPointerUp(t) {
    if (this._activePointers.delete(t.pointerId), this._activePointers.size === 1 && this._mapZoom > ee) {
      const [e] = Array.from(this._activePointers.values());
      this._panStartX = e.x, this._panStartY = e.y, this._panOriginX = this._mapPanX, this._panOriginY = this._mapPanY;
      return;
    }
    this._activePointers.size === 0 && (this._mapDragging = !1);
  }
  _onMapTouchMove(t) {
    (t.touches.length === 2 || this._mapZoom > ee) && t.preventDefault();
  }
  _onMapWheel(t) {
    if (!t.ctrlKey) return;
    t.preventDefault();
    const e = t.currentTarget;
    this._setMapZoom(this._mapZoom - t.deltaY * 0.01, e);
  }
  _onMapClick() {
    if (this._suppressMapClick) {
      this._suppressMapClick = !1;
      return;
    }
    Lt(this, this._config.map_entity);
  }
  updated() {
    this._syncMapRefreshTimer();
  }
  _syncMapRefreshTimer() {
    var c, s, l, h, m;
    const t = (l = (c = this.hass) == null ? void 0 : c.states) == null ? void 0 : l[((s = this._config) == null ? void 0 : s.entity) ?? ""], e = ((t == null ? void 0 : t.state) || "").toLowerCase(), i = e === "cleaning" || e === "returning", n = Number(((h = this._config) == null ? void 0 : h.map_refresh_seconds) ?? 10), o = this.isConnected && !!((m = this._config) != null && m.map_entity) && this._mapExpanded && i && Number.isFinite(n) && n > 0, a = Math.max(2e3, Math.round(n * 1e3));
    o ? (this._mapTimer === null || this._mapTimerIntervalMs !== a) && (this._mapTimer !== null && window.clearInterval(this._mapTimer), this._mapTimerIntervalMs = a, this._mapTimer = window.setInterval(() => {
      this._mapRefreshTick = Date.now();
    }, a)) : this._mapTimer !== null && (window.clearInterval(this._mapTimer), this._mapTimer = null, this._mapTimerIntervalMs = 0);
  }
  setConfig(t) {
    var i;
    if (!t.entity)
      throw new Error("Vacuum entity is required");
    const e = (i = this._config) == null ? void 0 : i.map_expanded;
    this._config = {
      ...t,
      accent: t.accent || "cyan",
      show_spot: t.show_spot !== !1,
      show_locate: t.show_locate !== !1,
      show_stop: t.show_stop !== !1,
      map_refresh_seconds: t.map_refresh_seconds ?? 10,
      clean_rooms_service: t.clean_rooms_service || "vacuum.send_command",
      clean_rooms_command: t.clean_rooms_command || "app_segment_clean",
      compact_when_docked: t.compact_when_docked ?? !1
    }, e !== t.map_expanded && (this._mapExpanded = !!t.map_expanded), this._selectedRooms = [], this._ticker.sync(this._config.secondary_info), this._syncMapRefreshTimer();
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
        R(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Y("Telemetry & Map", "mdi:map-outline", [
          {
            name: "battery_entity",
            selector: { entity: { domain: "sensor", device_class: "battery" } }
          },
          R(
            { name: "area_entity", selector: { entity: { domain: "sensor" } } },
            { name: "time_entity", selector: { entity: { domain: "sensor" } } }
          ),
          {
            name: "map_entity",
            selector: { entity: { domain: ["camera", "image"] } }
          },
          R(
            { name: "map_expanded", selector: { boolean: {} } },
            {
              name: "map_refresh_seconds",
              selector: { number: { min: 0, max: 120, step: 1, mode: "box" } }
            }
          )
        ]),
        Y("Modes, Dock & Shortcuts", "mdi:tune-variant", [
          R(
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
          R(
            { name: "show_spot", selector: { boolean: {} } },
            { name: "show_locate", selector: { boolean: {} } }
          ),
          R(
            { name: "show_stop", selector: { boolean: {} } },
            { name: "compact_when_docked", selector: { boolean: {} } }
          ),
          R(
            {
              name: "accent",
              selector: {
                select: {
                  options: Wt,
                  mode: "dropdown"
                }
              }
            },
            {
              name: "secondary_info",
              selector: {
                select: {
                  options: Gt,
                  mode: "dropdown"
                }
              }
            }
          )
        ]),
        Et()
      ],
      computeLabel: Pt({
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
      computeHelper: Mt({
        map_refresh_seconds: "Set to 0 to disable live auto-refresh while cleaning.",
        dock_actions: "Buttons or scripts like Empty Bin, Wash Mop, or Dry Mop.",
        clean_rooms_service: "Optional service called when cleaning YAML-configured rooms.",
        compact_when_docked: "Tucks extra pills behind an Options toggle while docked."
      })
    };
  }
  _callVacuum(t, e = {}, i = "light") {
    L(this, i), this._feedback.run(
      () => this.hass.callService("vacuum", t, {
        entity_id: this._config.entity,
        ...e
      })
    );
  }
  _triggerShortcut(t) {
    L(this, "light");
    const e = t.split(".")[0];
    e === "script" ? this._feedback.run(
      () => this.hass.callService("script", "turn_on", { entity_id: t })
    ) : e === "button" || e === "input_button" ? this._feedback.run(
      () => this.hass.callService(e, "press", { entity_id: t })
    ) : e === "scene" ? this._feedback.run(
      () => this.hass.callService("scene", "turn_on", { entity_id: t })
    ) : e === "switch" || e === "input_boolean" ? this._feedback.run(
      () => this.hass.callService(e, "toggle", { entity_id: t })
    ) : Lt(this, t);
  }
  _toggleRoomSelection(t) {
    L(this, "selection"), this._selectedRooms.includes(t) ? this._selectedRooms = this._selectedRooms.filter((e) => e !== t) : this._selectedRooms = [...this._selectedRooms, t];
  }
  _cleanSelectedRooms() {
    if (this._selectedRooms.length === 0) return;
    const t = [...this._selectedRooms], e = (this._config.clean_rooms_service || "vacuum.send_command").trim(), [i, n] = e.includes(".") ? e.split(".", 2) : ["vacuum", "send_command"];
    L(this, "medium"), this._selectedRooms = [];
    let o;
    try {
      i === "vacuum" && n === "send_command" ? o = this.hass.callService("vacuum", "send_command", {
        entity_id: this._config.entity,
        command: this._config.clean_rooms_command || "app_segment_clean",
        params: t
      }) : i === "script" && n !== "turn_on" ? o = this.hass.callService("script", n, {
        segments: t,
        rooms: t
      }) : o = this.hass.callService(i, n, {
        entity_id: this._config.entity,
        segments: t
      });
    } catch {
      this._selectedRooms = t, this._feedback.triggerError();
      return;
    }
    o && typeof o.catch == "function" && o.catch(() => {
      this._selectedRooms.length === 0 && (this._selectedRooms = t);
    }), this._feedback.track(o);
  }
  _activePillStyle(t, e) {
    return `background:${u(t, 0.18)};border-color:${u(t, 0.45)};color:color-mix(in srgb, ${e} 85%, var(--mm-text));box-shadow:0 0 12px ${u(t, 0.25)};`;
  }
  render() {
    var $t, nt, Ot, J;
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return jt(this._config.entity);
    const e = (t.state || "unknown").toLowerCase(), i = e === "cleaning", n = e === "returning", o = e === "paused", a = e === "error", c = e === "docked", s = e === "unavailable" || e === "unknown", l = this._config.accent || "cyan", h = co[l] ?? co.cyan, m = (($t = $[l]) == null ? void 0 : $t.hex) ?? G(h), p = G(Re), g = G(oi);
    let f = "", v = "";
    i ? (f = `background:${u(h, 0.18)};color:${U(m)};box-shadow:0 0 16px ${u(h, 0.4)};--pulse-low:${u(h, 0.28)};--pulse-high:${u(h, 0.65)};`, v = `color:${U(m)};`) : n || o ? (f = `background:${u(Re, 0.18)};color:${U(p)};box-shadow:0 0 14px ${u(Re, 0.35)};`, v = `color:${U(p)};`) : a && (f = `background:${u(oi, 0.18)};color:${U(g)};box-shadow:0 0 14px ${u(oi, 0.4)};`, v = `color:${U(g)};`);
    const y = this._config.name || t.attributes.friendly_name || this._config.entity, S = De(e), x = typeof t.attributes.status == "string" ? t.attributes.status.trim() : "", A = x.length > 0 && x.toLowerCase() !== e && x.toLowerCase() !== S.toLowerCase() ? `${S} · ${x}` : S, E = Kt(
      t,
      this._config.secondary_info,
      A
    );
    let H = null;
    const B = this._config.battery_entity ? this.hass.states[this._config.battery_entity] : void 0;
    B && B.state !== "unavailable" && B.state !== "unknown" && !Number.isNaN(Number(B.state)) ? H = Number(B.state) : t.attributes.battery_level !== null && t.attributes.battery_level !== void 0 && t.attributes.battery_level !== "" && !Number.isNaN(Number(t.attributes.battery_level)) && (H = Number(t.attributes.battery_level));
    const z = H !== null ? Qa(H, c) : null, j = [];
    for (const k of [
      { id: this._config.area_entity, fallbackIcon: "mdi:floor-plan" },
      { id: this._config.time_entity, fallbackIcon: "mdi:timer-outline" }
    ]) {
      if (!k.id) continue;
      const Q = this.hass.states[k.id];
      if (!Q || Q.state === "unavailable" || Q.state === "unknown") continue;
      const Ht = Q.attributes.unit_of_measurement || "", Ut = Ht ? `${Q.state} ${Ht}` : Q.state;
      j.push({
        id: k.id,
        icon: Q.attributes.icon || k.fallbackIcon,
        text: Ut,
        title: Q.attributes.friendly_name || k.id
      });
    }
    const C = Number(t.attributes.supported_features ?? 0), D = (k) => C > 0 ? (C & k) !== 0 : !0, I = C === 0 || (C & (te.START | te.TURN_ON)) !== 0, q = D(te.PAUSE), P = D(te.STOP), F = D(te.RETURN_HOME), X = D(te.CLEAN_SPOT), et = D(te.LOCATE), it = i ? q : I, W = this._config.show_stop !== !1 && (i || o || n) && P, K = F, rt = this._config.show_spot !== !1 && X, ht = this._config.show_locate !== !1 && et, ct = !!this._config.map_entity, lt = this._config.map_entity ? this.hass.states[this._config.map_entity] : void 0, N = (nt = lt == null ? void 0 : lt.attributes) == null ? void 0 : nt.entity_picture, V = N && this._mapRefreshTick > 0 && !N.startsWith("data:") ? `${N}${N.includes("?") ? "&" : "?"}_mm=${this._mapRefreshTick}` : N, ft = () => {
      i ? this._callVacuum("pause") : C > 0 && !(C & te.START) && (C & te.TURN_ON) !== 0 ? this._callVacuum("turn_on") : this._callVacuum("start");
    }, _t = this._config.fan_speed_entity ? this.hass.states[this._config.fan_speed_entity] : void 0, xt = !!_t && Array.isArray((Ot = _t == null ? void 0 : _t.attributes) == null ? void 0 : Ot.options) && _t.attributes.options.length > 0, wt = xt ? _t.attributes.options : Array.isArray(t.attributes.fan_speed_list) && D(te.FAN_SPEED) ? t.attributes.fan_speed_list : [], Zt = xt ? _t.state : t.attributes.fan_speed, ut = this._config.mop_entity ? this.hass.states[this._config.mop_entity] : void 0, bt = ut && Array.isArray((J = ut.attributes) == null ? void 0 : J.options) ? ut.attributes.options : [], Nt = ut == null ? void 0 : ut.state, Dt = Array.isArray(this._config.rooms) ? this._config.rooms.filter(
      (k) => !!(k && typeof k.name == "string" && k.id !== void 0 && k.id !== null)
    ) : [], Ft = (this._config.dock_actions ?? []).map((k) => this.hass.states[k]).filter((k) => !!k), vt = (this._config.shortcuts ?? []).map((k) => this.hass.states[k]).filter((k) => !!k), Rt = wt.length > 0 || bt.length > 0 || Dt.length > 0 || Ft.length > 0 || vt.length > 0, Z = !!this._config.compact_when_docked && c, Ct = Rt && (!Z || this._dockedExpanded), zt = b(this._config.tap_action) || b(this._config.hold_action) || b(this._config.double_tap_action) || s;
    return d`
      <div class="card ${s ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${zt ? "interactive" : ""}"
          role=${zt ? "button" : _}
          tabindex=${zt ? "0" : _}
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
            style=${f}
          >
            <ha-icon
              .icon=${this._config.icon || "mdi:robot-vacuum"}
            ></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${y}</div>
            ${E ? d`<div class="subtitle" style=${v}>
                  ${E}
                </div>` : ""}
          </div>
          ${z ? d`
                <div
                  class="battery-badge tabular ${this._config.battery_entity ? "interactive" : ""}"
                  role=${this._config.battery_entity ? "button" : _}
                  tabindex=${this._config.battery_entity ? "0" : _}
                  aria-label=${`Battery: ${Math.round(H)}%${c ? " (Charging)" : ""}`}
                  title=${`Battery: ${Math.round(H)}%${c ? " (Charging)" : ""}`}
                  style="background:${u(z.rgb, 0.14)};border-color:${u(z.rgb, 0.35)};color:color-mix(in srgb, ${z.hex} 88%, var(--mm-text));"
                  @pointerdown=${(k) => {
      this._config.battery_entity && k.stopPropagation();
    }}
                  @contextmenu=${(k) => {
      this._config.battery_entity && k.stopPropagation();
    }}
                  @keydown=${(k) => {
      this._config.battery_entity && (k.key === "Enter" || k.key === " ") && (k.preventDefault(), k.stopPropagation(), Lt(this, this._config.battery_entity));
    }}
                  @click=${(k) => {
      this._config.battery_entity && (k.stopPropagation(), Lt(this, this._config.battery_entity));
    }}
                >
                  <ha-icon .icon=${z.icon}></ha-icon>
                  <span>${Math.round(H)}%</span>
                </div>
              ` : ""}
        </div>

        ${j.length > 0 ? d`
              <div class="telemetry-row">
                ${j.map(
      (k) => d`
                    <button
                      type="button"
                      class="telemetry-pill"
                      title=${k.title}
                      @click=${() => Lt(this, k.id)}
                    >
                      <ha-icon .icon=${k.icon}></ha-icon>
                      <span class="telemetry-val">${k.text}</span>
                    </button>
                  `
    )}
              </div>
            ` : ""}

        <div class="actions" role="group" aria-label="Vacuum controls">
          ${it ? d`
                <button
                  type="button"
                  class="action-btn"
                  ?disabled=${s}
                  style=${this._activePillStyle(h, m)}
                  @click=${ft}
                >
                  <ha-icon
                    .icon=${i ? "mdi:pause" : "mdi:play"}
                  ></ha-icon>
                  <span>${i ? "Pause" : o ? "Resume" : "Start"}</span>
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
          ${K ? d`
                <button
                  type="button"
                  class="action-btn"
                  ?disabled=${s}
                  style=${n ? this._activePillStyle(Re, p) : ""}
                  @click=${() => this._callVacuum("return_to_base")}
                >
                  <ha-icon icon="mdi:home"></ha-icon>
                  <span>Dock</span>
                </button>
              ` : ""}
          ${rt ? d`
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
          ${ht ? d`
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
          ${ct ? d`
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

        ${ct ? d`
              <div
                class="map-collapse ${this._mapExpanded ? "open" : ""}"
                aria-hidden=${this._mapExpanded ? _ : "true"}
              >
                <div class="map-collapse-inner">
                  <div
                    class="map-box ${this._mapZoom > ee ? "zoomed" : ""} ${this._mapDragging ? "dragging" : ""}"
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
      (k.key === "Enter" || k.key === " ") && (k.preventDefault(), Lt(this, this._config.map_entity));
    }}
                    @click=${() => this._onMapClick()}
                  >
                    ${V ? d`
                          <img
                            class="map-img"
                            src=${V}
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
                            ${this._mapZoom > ee ? d`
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
                                ` : _}
                            <button
                              type="button"
                              class="map-zoom-btn"
                              aria-label="Zoom out map"
                              ?disabled=${this._mapZoom <= ee}
                              @click=${(k) => this._zoomMapBy(-lo, k)}
                            >
                              <ha-icon .icon=${"mdi:minus"}></ha-icon>
                            </button>
                            <button
                              type="button"
                              class="map-zoom-btn"
                              aria-label="Zoom in map"
                              ?disabled=${this._mapZoom >= ji}
                              @click=${(k) => this._zoomMapBy(lo, k)}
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

        ${Z && Rt ? d`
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

        ${Ct && Dt.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Clean rooms">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:floor-plan"></ha-icon>
                  <span>Rooms</span>
                </span>
                <div class="pills mm-pill-list">
                  ${Dt.map((k) => {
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
                        ${k.icon ? d`<ha-icon .icon=${k.icon}></ha-icon>` : _}
                        <span>${k.name}</span>
                      </button>
                    `;
    })}
                  ${this._selectedRooms.length > 0 ? d`
                        <button
                          type="button"
                          class="pill"
                          ?disabled=${s}
                          style=${this._activePillStyle(dn, G(dn))}
                          @click=${() => this._cleanSelectedRooms()}
                        >
                          <ha-icon icon="mdi:play"></ha-icon>
                          <span>Clean (${this._selectedRooms.length})</span>
                        </button>
                      ` : _}
                </div>
              </div>
            ` : ""}

        ${Ct && Ft.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Dock actions">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:home-cog-outline"></ha-icon>
                  <span>Dock</span>
                </span>
                <div class="pills mm-pill-list">
                  ${Ft.map((k) => {
      const Q = k.state === "on", Ht = s || k.state === "unavailable", Ut = k.attributes.friendly_name || De(k.entity_id.split(".")[1] || k.entity_id), qt = ts(k.entity_id, Ut, k.attributes.icon);
      return d`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${Ht}
                        style=${Q ? this._activePillStyle(h, m) : ""}
                        @click=${() => this._triggerShortcut(k.entity_id)}
                      >
                        <ha-icon .icon=${qt}></ha-icon>
                        <span>${Ut}</span>
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${Ct && wt.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Suction speed">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:fan"></ha-icon>
                  <span>Suction</span>
                </span>
                <div class="pills mm-pill-list">
                  ${wt.map((k) => {
      const Q = Zt === k;
      return d`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${s}
                        aria-pressed=${Q ? "true" : "false"}
                        style=${Q ? this._activePillStyle(h, m) : ""}
                        @click=${() => {
        xt ? (L(this, "selection"), this._feedback.run(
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
                        ${De(k)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${Ct && bt.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Mop intensity">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:water-outline"></ha-icon>
                  <span>Mop</span>
                </span>
                <div class="pills mm-pill-list">
                  ${bt.map((k) => {
      const Q = Nt === k;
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
                        ${De(k)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${Ct && vt.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Shortcuts">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:lightning-bolt-outline"></ha-icon>
                  <span>Shortcuts</span>
                </span>
                <div class="pills mm-pill-list">
                  ${vt.map((k) => {
      const Q = k.state === "on", Ht = s || k.state === "unavailable", Ut = k.attributes.friendly_name || De(k.entity_id.split(".")[1] || k.entity_id);
      return d`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${Ht}
                        style=${Q ? this._activePillStyle(h, m) : ""}
                        @click=${() => this._triggerShortcut(k.entity_id)}
                      >
                        ${k.attributes.icon ? d`<ha-icon .icon=${k.attributes.icon}></ha-icon>` : ""}
                        <span>${Ut}</span>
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
xi.properties = {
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
}, xi.styles = [
  At,
  we,
  dt`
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
let hn = xi;
gt("matte-vacuum-card", hn);
const es = [96, 165, 250], ti = [248, 113, 113], is = 1, ns = 4, os = 8, as = 16, ss = 32, rs = 2048, cs = 16384, ls = 32768, ds = 65536, hs = 262144;
function Vi(r) {
  return r ? r.replace(/_/g, " ").replace(/\b\w/g, (t) => t.toUpperCase()) : "";
}
const wi = class wi extends st {
  constructor() {
    super(), this._isDragging = !1, this._lastEntityRef = null, this._clearDraftTimer = null, this._ticker = new Vt(this), this._feedback = new Tt(this), this._optimistic = new xe(this), this._gestures = new St({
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
        var t;
        return b((t = this._config) == null ? void 0 : t.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var t;
        return b((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return b((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._draftVolume = null, this._brokenImgSrc = null;
  }
  _isEntityUnavailable() {
    var t, e, i;
    return oe((i = (t = this.hass) == null ? void 0 : t.states) == null ? void 0 : i[((e = this._config) == null ? void 0 : e.entity) ?? ""]);
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), this._ticker.sync((t = this._config) == null ? void 0 : t.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gestures.clear(), this._feedback.clear(), this._optimistic.clear(), this._ticker.clear(), this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null);
  }
  willUpdate(t) {
    var e, i, n;
    if (t.has("hass") && ((e = this._config) != null && e.entity)) {
      const o = (i = this.hass) == null ? void 0 : i.states[this._config.entity];
      this._optimistic.reconcile(o), !this._isDragging && this._draftVolume !== null && o !== this._lastEntityRef && (this._draftVolume = null), this._brokenImgSrc !== null && ((n = o == null ? void 0 : o.attributes) == null ? void 0 : n.entity_picture) !== this._brokenImgSrc && (this._brokenImgSrc = null);
    }
  }
  setConfig(t) {
    if (!t.entity) throw new Error("Media player entity is required");
    this._config = {
      ...t,
      accent: t.accent || "blue",
      show_artwork: t.show_artwork ?? !0,
      show_volume: t.show_volume ?? !0,
      show_sources: t.show_sources ?? !0,
      show_sound_modes: t.show_sound_modes ?? !0,
      show_shuffle_repeat: t.show_shuffle_repeat ?? !0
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
  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          required: !0,
          selector: { entity: { domain: "media_player" } }
        },
        R(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Y("Controls", "mdi:tune-variant", [
          R(
            { name: "show_artwork", selector: { boolean: {} } },
            { name: "show_volume", selector: { boolean: {} } }
          ),
          R(
            { name: "show_sources", selector: { boolean: {} } },
            { name: "show_sound_modes", selector: { boolean: {} } }
          ),
          { name: "show_shuffle_repeat", selector: { boolean: {} } }
        ]),
        Y("Appearance", "mdi:palette-outline", [
          R(
            {
              name: "accent",
              selector: {
                select: {
                  options: Wt,
                  mode: "dropdown"
                }
              }
            },
            {
              name: "secondary_info",
              selector: {
                select: {
                  options: Gt,
                  mode: "dropdown"
                }
              }
            }
          )
        ]),
        Et()
      ],
      computeLabel: Pt({
        entity: "Media Player Entity",
        show_artwork: "Show Artwork",
        show_volume: "Show Volume Slider",
        show_sources: "Show Source Selector",
        show_sound_modes: "Show Sound Mode Selector",
        show_shuffle_repeat: "Show Shuffle & Repeat"
      }),
      computeHelper: Mt({
        show_artwork: "Displays entity_picture thumbnail while active."
      })
    };
  }
  _handlePowerToggle(t) {
    var o;
    t.stopPropagation();
    const e = (o = this.hass) == null ? void 0 : o.states[this._config.entity], i = !e || e.state === "off" || e.state === "standby", n = this._optimistic.value ?? !i;
    this._optimistic.callService(
      !n,
      e,
      this._feedback,
      this.hass,
      "media_player",
      "toggle",
      { entity_id: this._config.entity },
      "light"
    );
  }
  _handlePowerKeydown(t) {
    (t.key === "Enter" || t.key === " ") && t.stopPropagation();
  }
  _callMediaService(t, e, i = "light") {
    L(this, i);
    const n = this.hass.callService("media_player", t, {
      entity_id: this._config.entity,
      ...e
    });
    t === "volume_set" && n && typeof n.catch == "function" && n.catch(() => {
      this._draftVolume = null;
    }), this._feedback.track(n);
  }
  _onVolumeInput(t) {
    this._isDragging = !0, this._draftVolume = Number(t.target.value);
  }
  _onVolumeChange(t) {
    var i;
    const e = Math.min(
      100,
      Math.max(0, Math.round(Number(t.target.value)))
    );
    this._isDragging = !1, this._draftVolume = e, this._lastEntityRef = ((i = this.hass) == null ? void 0 : i.states[this._config.entity]) ?? null, this._clearDraftTimer !== null && window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = window.setTimeout(() => {
      this._draftVolume = null, this._clearDraftTimer = null;
    }, 1500), this._callMediaService("volume_set", {
      volume_level: Math.round(e) / 100
    });
  }
  _buildSubtitle(t, e, i, n) {
    if (i || n)
      return Vi(t);
    const o = typeof e.media_title == "string" ? e.media_title.trim() : "", a = typeof e.media_artist == "string" ? e.media_artist.trim() : "", c = typeof e.app_name == "string" ? e.app_name.trim() : "";
    return o && a ? `${o} · ${a}` : o && c ? `${o} · ${c}` : o || (a && c ? `${a} · ${c}` : a || (c ? `${Vi(t)} · ${c}` : Vi(t)));
  }
  _volumeIcon(t, e, i) {
    return t ? "mdi:volume-off" : !i || e >= 66 ? "mdi:volume-high" : e >= 33 ? "mdi:volume-medium" : "mdi:volume-low";
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return jt(this._config.entity);
    const e = t.state, i = t.attributes, n = e === "unavailable" || e === "unknown", o = e === "off" || e === "standby", a = n ? !1 : this._optimistic.value ?? !o, c = !a, s = a && (e === "playing" || e === "buffering"), l = this._config.show_artwork !== !1, h = this._config.show_volume !== !1, m = this._config.show_sources !== !1, p = this._config.show_sound_modes !== !1, g = this._config.show_shuffle_repeat !== !1, f = $[this._config.accent || "blue"] || $.blue, v = at(f.hex, es), y = G(v), S = i.supported_features, x = typeof S == "number" && !Number.isNaN(S) && S > 0, w = x ? S : 0, A = x ? (w & as) !== 0 : !0, E = x ? (w & (cs | is)) !== 0 : !0, H = x ? (w & ss) !== 0 : !0, B = x ? (w & ns) !== 0 : !0, z = x ? (w & os) !== 0 : !0, j = x ? (w & rs) !== 0 : !0, C = x ? (w & ls) !== 0 : i.shuffle !== void 0, D = x ? (w & hs) !== 0 : i.repeat !== void 0, I = x ? (w & ds) !== 0 : !0, q = g && C && i.shuffle !== void 0, P = g && D && i.repeat !== void 0, F = !!i.shuffle, X = typeof i.repeat == "string" ? i.repeat.toLowerCase() : "off", et = X === "off" ? "all" : X === "all" ? "one" : "off", it = [
      ...q ? ["0.78fr"] : [],
      "1fr",
      "1.35fr",
      "1fr",
      ...P ? ["0.78fr"] : []
    ].join(" "), W = this._config.name || i.friendly_name || this._config.entity, K = this._config.icon || i.icon || "mdi:cast", rt = this._buildSubtitle(
      e,
      i,
      n,
      c
    ), ht = Kt(
      t,
      this._config.secondary_info,
      rt
    ), ct = typeof i.entity_picture == "string" && i.entity_picture.trim() ? i.entity_picture.trim() : "", lt = l && !!ct && a && this._brokenImgSrc !== ct, N = s ? `background:${f.bg};color:${y};box-shadow:0 0 14px ${u(v, 0.36)};` : a ? `background:${f.bg};color:${y};` : "", V = s ? `border-color:${f.border};box-shadow:0 0 14px ${u(v, 0.36)};` : a ? `border-color:${u(v, 0.35)};` : "", ft = a ? `background:${f.bg};border-color:${f.border};color:${y};box-shadow:0 0 12px ${u(v, 0.25)};` : "", _t = s ? `background:${f.bg};border-color:${f.border};color:${U(y)};box-shadow:0 0 16px ${u(v, 0.35)};` : "", xt = i.volume_level, wt = xt != null && xt !== "" && !Number.isNaN(Number(xt)), Zt = wt ? Math.min(100, Math.max(0, Math.round(Number(xt) * 100))) : 0, ut = Math.min(100, Math.max(0, this._draftVolume ?? Zt)), bt = !!i.is_volume_muted, Nt = a && (wt || this._draftVolume !== null), Dt = Nt ? `width:${Xt(ut)};opacity:${bt ? 0.45 : 1};background:linear-gradient(to right, ${u(v, 0.65)} 0%, ${y} 100%);box-shadow:0 0 12px ${u(v, bt ? 0.25 : 0.55)}, 0 0 24px ${u(v, bt ? 0.12 : 0.28)};` : "width:0%;opacity:0;box-shadow:none;", Ft = a && bt ? `background:${u(ti, 0.18)};border-color:${u(ti, 0.45)};color:${G(ti)};box-shadow:0 0 12px ${u(ti, 0.25)};` : "", vt = Array.isArray(i.source_list) ? i.source_list.filter((nt) => typeof nt == "string" && nt.length > 0) : [], Rt = typeof i.source == "string" ? i.source : "", Z = Array.isArray(i.sound_mode_list) ? i.sound_mode_list.filter((nt) => typeof nt == "string" && nt.length > 0) : [], Ct = typeof i.sound_mode == "string" ? i.sound_mode : "", zt = `background:${f.bg};border-color:${f.border};color:${U(y)};box-shadow:0 0 10px ${u(v, 0.25)};`, $t = b(this._config.tap_action) || b(this._config.hold_action) || b(this._config.double_tap_action) || n;
    return d`
      <div class="card ${n ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${$t ? "interactive" : ""}"
          role=${$t ? "button" : _}
          tabindex=${$t ? "0" : _}
          @pointerdown=${this._gestures.onPointerDown}
          @pointermove=${this._gestures.onPointerMove}
          @pointercancel=${this._gestures.onPointerCancel}
          @pointerup=${this._gestures.onPointerUp}
          @click=${this._gestures.onClick}
          @contextmenu=${this._gestures.onContextMenu}
          @keydown=${this._gestures.onKeyDown}
        >
          ${lt ? d`
                <img
                  class="artwork"
                  src=${ct}
                  alt=${W}
                  style=${V}
                  @error=${() => {
      this._brokenImgSrc = ct;
    }}
                />
              ` : d`
                <div class="icon-circle" style=${N}>
                  <ha-icon .icon=${K}></ha-icon>
                </div>
              `}
          <div class="title-wrap">
            <div class="title">${W}</div>
            ${ht ? d`<div class="sub" style=${s ? `color:${U(y)};` : ""}>
                  ${ht}
                </div>` : ""}
          </div>
          <button
            type="button"
            class="power-btn"
            style=${ft}
            ?disabled=${n}
            title=${a ? "Turn off" : "Turn on"}
            aria-label=${a ? "Turn off" : "Turn on"}
            @pointerdown=${(nt) => nt.stopPropagation()}
            @contextmenu=${(nt) => nt.stopPropagation()}
            @click=${this._handlePowerToggle}
            @keydown=${this._handlePowerKeydown}
          >
            <ha-icon icon="mdi:power"></ha-icon>
          </button>
        </div>

        <div class="controls-row" style="grid-template-columns:${it};">
          ${q ? d`
                <button
                  type="button"
                  class="ctrl-btn secondary"
                  style=${a && F ? zt : ""}
                  ?disabled=${!a}
                  aria-pressed=${F ? "true" : "false"}
                  title=${F ? "Disable shuffle" : "Enable shuffle"}
                  aria-label=${F ? "Disable shuffle" : "Enable shuffle"}
                  @click=${() => this._callMediaService(
      "shuffle_set",
      { shuffle: !F },
      "selection"
    )}
                >
                  <ha-icon .icon=${"mdi:shuffle"}></ha-icon>
                </button>
              ` : _}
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
            style=${_t}
            ?disabled=${!a || !E}
            title=${s ? "Pause" : "Play"}
            aria-label=${s ? "Pause" : "Play"}
            @click=${() => this._callMediaService("media_play_pause")}
          >
            <ha-icon icon=${s ? "mdi:pause" : "mdi:play"}></ha-icon>
          </button>
          <button
            type="button"
            class="ctrl-btn"
            ?disabled=${!a || !H}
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
                  style=${a && X !== "off" ? zt : ""}
                  ?disabled=${!a}
                  aria-label=${`Repeat: ${X}`}
                  title=${`Repeat: ${X}`}
                  @click=${() => this._callMediaService(
      "repeat_set",
      { repeat: et },
      "selection"
    )}
                >
                  <ha-icon
                    .icon=${X === "one" ? "mdi:repeat-once" : X === "all" ? "mdi:repeat" : "mdi:repeat-off"}
                  ></ha-icon>
                </button>
              ` : _}
        </div>

        ${h ? d`
              <div class="volume-row">
                <button
                  type="button"
                  class="mute-btn"
                  style=${Ft}
                  ?disabled=${!a || !z}
                  title=${bt ? "Unmute" : "Mute"}
                  aria-label=${bt ? "Unmute" : "Mute"}
                  @click=${() => this._callMediaService("volume_mute", {
      is_volume_muted: !bt
    })}
                >
                  <ha-icon
                    icon=${this._volumeIcon(bt, ut, Nt)}
                  ></ha-icon>
                </button>
                <div class="slider-wrap ${this._isDragging ? "dragging" : ""}">
                  <div
                    class="mm-drag-bubble ${this._isDragging && Nt ? "" : "hidden"}"
                    style="${Ie(ut)}color:${U(y)};--mm-bubble-border:${u(v, 0.48)};--mm-bubble-glow:0 0 12px ${u(v, 0.22)};"
                  >
                    ${this._isDragging && Nt ? `${ut}%` : ""}
                  </div>
                  <div class="slider-track-wrap">
                    <div class="slider-track">
                      <div class="slider-fill" style=${Dt}></div>
                    </div>
                    <input
                      type="range"
                      class=${Nt ? "" : "hidden-thumb"}
                      ?disabled=${!a || !wt || !B}
                      min="0"
                      max="100"
                      step="1"
                      .value=${String(ut)}
                      aria-label="Volume"
                      aria-valuetext=${`${ut}%`}
                      style="--thumb-color:${y};--thumb-glow:${u(v, 0.55)};"
                      @input=${this._onVolumeInput}
                      @change=${this._onVolumeChange}
                    />
                  </div>
                </div>
                ${Nt ? d`<span class="vol-pct" style=${bt ? "" : `color:${U(y)};`}>${ut}%</span>` : d`<span class="vol-pct">--</span>`}
              </div>
            ` : ""}
        ${m && a && j && vt.length > 0 ? d`
              <div class="sources-row mm-pill-section">
                <span class="sources-label mm-pill-label">
                  <ha-icon icon="mdi:import"></ha-icon>
                  Source
                </span>
                <div class="source-pills mm-pill-list">
                  ${vt.map((nt) => {
      const Ot = nt === Rt, J = Ot ? `background:${f.bg};border-color:${f.border};color:${U(y)};box-shadow:0 0 10px ${u(v, 0.25)};` : "";
      return d`
                      <button
                        type="button"
                        class="source-pill"
                        aria-pressed=${Ot ? "true" : "false"}
                        style=${J}
                        @click=${() => this._callMediaService(
        "select_source",
        { source: nt },
        "selection"
      )}
                      >
                        ${nt}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}
        ${p && a && I && Z.length > 0 ? d`
              <div class="sources-row mm-pill-section" role="group" aria-label="Sound mode">
                <span class="sources-label mm-pill-label">
                  <ha-icon .icon=${"mdi:equalizer"}></ha-icon>
                  Sound
                </span>
                <div class="source-pills mm-pill-list">
                  ${Z.map((nt) => {
      const Ot = nt === Ct;
      return d`
                      <button
                        type="button"
                        class="source-pill"
                        aria-pressed=${Ot ? "true" : "false"}
                        style=${Ot ? zt : ""}
                        @click=${() => this._callMediaService(
        "select_sound_mode",
        { sound_mode: nt },
        "selection"
      )}
                      >
                        ${nt}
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
wi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftVolume: { state: !0 },
  _brokenImgSrc: { state: !0 }
}, wi.styles = [
  At,
  Ge,
  we,
  dt`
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
let mn = wi;
gt("matte-media-player-card", mn);
const ms = 1, us = 2, ps = 4, gs = 8, fs = 128, _s = [96, 165, 250], ho = {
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
function bs(r, t) {
  const e = r && ho[r] || ho.shutter;
  return t ? e.open : e.closed;
}
function mo(r) {
  if (r == null || r === "") return null;
  const t = Number(r);
  return Number.isNaN(t) ? null : Math.min(100, Math.max(0, Math.round(t)));
}
function ei(r) {
  return Math.min(100, Math.max(0, Math.round(r)));
}
const $i = class $i extends st {
  constructor() {
    super(), this._isDraggingPos = !1, this._isDraggingTilt = !1, this._lastEntityRefPos = null, this._lastEntityRefTilt = null, this._clearPosTimer = null, this._clearTiltTimer = null, this._ticker = new Vt(this), this._feedback = new Tt(this), this._gesture = new St({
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
        var t;
        return b((t = this._config) == null ? void 0 : t.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var t;
        return b((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return b((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._draftPos = null, this._draftTilt = null;
  }
  _isEntityUnavailable() {
    var e, i, n, o;
    const t = (o = (n = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : o.state;
    return t === "unavailable" || t === "unknown";
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), this._ticker.sync((t = this._config) == null ? void 0 : t.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._clearTimers(), this._ticker.clear();
  }
  _clearTimers() {
    this._clearPosTimer !== null && (window.clearTimeout(this._clearPosTimer), this._clearPosTimer = null), this._clearTiltTimer !== null && (window.clearTimeout(this._clearTiltTimer), this._clearTiltTimer = null);
  }
  willUpdate(t) {
    var e, i;
    if (t.has("hass") && ((e = this._config) != null && e.entity)) {
      const n = (i = this.hass) == null ? void 0 : i.states[this._config.entity];
      !this._isDraggingPos && this._draftPos !== null && n !== this._lastEntityRefPos && (this._draftPos = null), !this._isDraggingTilt && this._draftTilt !== null && n !== this._lastEntityRefTilt && (this._draftTilt = null);
    }
  }
  setConfig(t) {
    if (!t.entity) throw new Error("Cover entity is required");
    this._config = {
      ...t,
      accent: t.accent || "blue",
      show_position: t.show_position ?? !0,
      show_tilt: t.show_tilt ?? !1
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
  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          required: !0,
          selector: { entity: { domain: "cover" } }
        },
        R(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Y("Controls", "mdi:tune-variant", [
          R(
            { name: "show_position", selector: { boolean: {} } },
            { name: "show_tilt", selector: { boolean: {} } }
          )
        ]),
        Y("Appearance", "mdi:palette-outline", [
          R(
            {
              name: "accent",
              selector: {
                select: {
                  options: Wt,
                  mode: "dropdown"
                }
              }
            },
            {
              name: "secondary_info",
              selector: {
                select: {
                  options: Gt,
                  mode: "dropdown"
                }
              }
            }
          )
        ]),
        Et()
      ],
      computeLabel: Pt({
        entity: "Cover Entity",
        show_position: "Show Position Slider",
        show_tilt: "Show Tilt Slider"
      }),
      computeHelper: Mt({
        show_tilt: "Shown only when the cover reports a tilt position."
      })
    };
  }
  _callCoverAction(t) {
    this._feedback.callService(
      this.hass,
      "cover",
      t,
      { entity_id: this._config.entity },
      "light"
    );
  }
  _onPositionInput(t) {
    this._isDraggingPos = !0, this._draftPos = ei(Number(t.target.value));
  }
  _onPositionChange(t) {
    var n;
    const e = ei(Number(t.target.value));
    this._isDraggingPos = !1, this._draftPos = e, this._lastEntityRefPos = ((n = this.hass) == null ? void 0 : n.states[this._config.entity]) ?? null, this._clearPosTimer !== null && window.clearTimeout(this._clearPosTimer), this._clearPosTimer = window.setTimeout(() => {
      this._draftPos = null, this._clearPosTimer = null;
    }, 1500), L(this, "light");
    const i = this.hass.callService("cover", "set_cover_position", {
      entity_id: this._config.entity,
      position: e
    });
    i && typeof i.catch == "function" && i.catch(() => {
      this._draftPos = null;
    }), this._feedback.track(i);
  }
  _onTiltInput(t) {
    this._isDraggingTilt = !0, this._draftTilt = ei(Number(t.target.value));
  }
  _onTiltChange(t) {
    var n;
    const e = ei(Number(t.target.value));
    this._isDraggingTilt = !1, this._draftTilt = e, this._lastEntityRefTilt = ((n = this.hass) == null ? void 0 : n.states[this._config.entity]) ?? null, this._clearTiltTimer !== null && window.clearTimeout(this._clearTiltTimer), this._clearTiltTimer = window.setTimeout(() => {
      this._draftTilt = null, this._clearTiltTimer = null;
    }, 1500), L(this, "light");
    const i = this.hass.callService("cover", "set_cover_tilt_position", {
      entity_id: this._config.entity,
      tilt_position: e
    });
    i && typeof i.catch == "function" && i.catch(() => {
      this._draftTilt = null;
    }), this._feedback.track(i);
  }
  _renderSlider(t) {
    const {
      label: e,
      ariaLabel: i,
      pct: n,
      isDragging: o,
      available: a,
      interactive: c,
      accentRgb: s,
      accentHex: l,
      onInput: h,
      onChange: m
    } = t, p = a && (n > 0 || o), g = a && c, f = p ? `width:${Xt(n)};opacity:1;background:linear-gradient(to right, ${u(s, 0.6)} 0%, ${l} 100%);box-shadow:0 0 12px ${u(s, 0.55)}, 0 0 24px ${u(s, 0.25)};` : "width:0%;opacity:0;box-shadow:none;";
    return d`
      <div class="slider-block">
        ${e ? d`<div class="slider-label">${e}</div>` : ""}
        <div class="slider-wrap ${o ? "dragging" : ""}">
          <div
            class="mm-drag-bubble ${o && a ? "" : "hidden"}"
            style="${Ie(n)}color:${U(l)};--mm-bubble-border:${u(s, 0.48)};--mm-bubble-glow:0 0 12px ${u(s, 0.22)};"
          >
            ${o && a ? `${n}%` : ""}
          </div>
          <div class="slider-track-wrap">
            <div class="slider-track">
              <div class="slider-fill" style=${f}></div>
            </div>
            <input
              type="range"
              class=${g ? "" : "hidden-thumb"}
              ?disabled=${!a || !c}
              min="0"
              max="100"
              step="1"
              .value=${String(n)}
              aria-label=${i}
              aria-valuetext=${`${n}%`}
              style="--thumb-color:${l};--thumb-glow:${u(s, 0.55)};"
              @input=${h}
              @change=${m}
            />
          </div>
        </div>
      </div>
    `;
  }
  _formatStateLabel(t, e, i, n, o) {
    if (e)
      return t.charAt(0).toUpperCase() + t.slice(1);
    const a = i && n !== null ? ` · ${o}%` : "";
    switch (t) {
      case "open":
        return `Open${a}`;
      case "closed":
        return "Closed";
      case "opening":
        return i && n !== null && o > 0 && o < 100 ? `Opening · ${o}%` : "Opening";
      case "closing":
        return i && n !== null && o > 0 && o < 100 ? `Closing · ${o}%` : "Closing";
      default:
        return t ? t.charAt(0).toUpperCase() + t.slice(1) : "Unknown";
    }
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return jt(this._config.entity);
    const e = t.state, i = e === "unavailable" || e === "unknown", n = e === "opening" || e === "closing", o = e === "open" || n, a = $[this._config.accent || "blue"] || $.blue, c = at(a.hex, _s), s = G(c), l = t.attributes.supported_features, h = typeof l == "number", m = !h || (l & ms) !== 0, p = !h || (l & us) !== 0, g = !h || (l & gs) !== 0, f = !h || (l & ps) !== 0, v = !h || (l & fs) !== 0, y = mo(t.attributes.current_position), S = mo(t.attributes.current_tilt_position), x = this._config.show_position !== !1, A = x && (y !== null || h && f), E = !i && (y !== null || this._draftPos !== null), H = this._draftPos ?? y ?? (e === "open" ? 100 : 0), z = !!this._config.show_tilt && (S !== null || this._draftTilt !== null), j = !i && (S !== null || this._draftTilt !== null), C = this._draftTilt ?? S ?? 0, D = o ? `background:${u(c, 0.18)};color:${s};box-shadow:0 0 14px ${u(c, 0.34)};` : "", I = this._config.name || t.attributes.friendly_name || this._config.entity, q = t.attributes.device_class, P = this._config.icon || t.attributes.icon || bs(q, o), F = this._formatStateLabel(
      e,
      i,
      x,
      y,
      H
    ), X = `background:${u(c, 0.16)};border-color:${u(c, 0.48)};color:${U(s)};box-shadow:0 0 12px ${u(c, 0.24)};`, et = `background:${u(c, 0.22)};border-color:${u(c, 0.6)};color:${U(s)};box-shadow:0 0 16px ${u(c, 0.36)};`, it = "background:color-mix(in srgb, var(--mm-text) 8%, var(--mm-bg-inner));border-color:color-mix(in srgb, var(--mm-text) 22%, transparent);color:var(--mm-text);", W = "border-color:color-mix(in srgb, var(--mm-text) 22%, transparent);color:var(--mm-text);", K = [];
    m && K.push({
      id: "open",
      label: "Open",
      icon: "mdi:arrow-up",
      service: "open_cover",
      style: e === "opening" ? et : e === "open" ? X : "",
      moving: e === "opening"
    }), g && K.push({
      id: "stop",
      label: "Stop",
      icon: "mdi:stop",
      service: "stop_cover",
      style: n ? W : "",
      moving: !1
    }), p && K.push({
      id: "close",
      label: "Close",
      icon: "mdi:arrow-down",
      service: "close_cover",
      style: e === "closing" ? et : e === "closed" ? it : "",
      moving: e === "closing"
    });
    const rt = this._config.secondary_info, ht = Kt(t, rt, F), ct = (rt === "last-changed" || rt === "last-updated") && ht !== F, lt = b(this._config.tap_action) || b(this._config.hold_action) || b(this._config.double_tap_action) || i;
    return d`
      <div class="card ${i ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${lt ? "interactive" : ""}"
          role=${lt ? "button" : _}
          tabindex=${lt ? "0" : _}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointercancel=${this._gesture.onPointerCancel}
          @pointerup=${this._gesture.onPointerUp}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div class="icon-circle ${n ? "moving" : ""}" style=${D}>
            <ha-icon .icon=${P}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${I}</div>
            ${ht ? d`<div
                  class="sub"
                  style=${!ct && o ? `color:${U(s)};` : ""}
                >
                  ${ht}
                </div>` : ""}
          </div>
          ${A && E ? d`<div
                class="right-pct"
                style=${o ? `color:${U(s)};` : ""}
              >
                ${H}%
              </div>` : ""}
        </div>

        ${A ? this._renderSlider({
      label: z ? "Position" : void 0,
      ariaLabel: "Position",
      pct: H,
      isDragging: this._isDraggingPos,
      available: E,
      interactive: f,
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
      available: j,
      interactive: v,
      accentRgb: c,
      accentHex: s,
      onInput: this._onTiltInput,
      onChange: this._onTiltChange
    }) : ""}

        ${K.length > 0 ? d`
              <div
                class="actions"
                style="grid-template-columns:repeat(${K.length}, minmax(0, 1fr));"
              >
                ${K.map(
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
    `;
  }
};
$i.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftPos: { state: !0 },
  _draftTilt: { state: !0 }
}, $i.styles = [
  At,
  dt`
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
let un = $i;
gt("matte-cover-card", un);
const vs = [56, 189, 248], ii = {
  SET_SPEED: 1,
  OSCILLATE: 2,
  DIRECTION: 4,
  PRESET_MODE: 8
}, ki = class ki extends st {
  constructor() {
    super(), this._isDragging = !1, this._lastEntityRef = null, this._clearDraftTimer = null, this._ticker = new Vt(this), this._feedback = new Tt(this), this._optimistic = new xe(this), this._gesture = new St({
      onTap: () => {
        const t = this._effectiveTapAction();
        !this.hass || !this._config || !b(t) || M(
          this,
          this.hass,
          t,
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
        var t;
        return b((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return b((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._draftPct = null;
  }
  _isEntityUnavailable() {
    var t, e, i;
    return oe((i = (t = this.hass) == null ? void 0 : t.states) == null ? void 0 : i[((e = this._config) == null ? void 0 : e.entity) ?? ""]);
  }
  _effectiveTapAction() {
    if (this._config) {
      if (this._config.tap_action !== void 0) return this._config.tap_action;
      if (this._isEntityUnavailable()) return { action: "more-info" };
    }
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), this._ticker.sync((t = this._config) == null ? void 0 : t.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._optimistic.clear(), this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null), this._ticker.clear();
  }
  willUpdate(t) {
    var e, i;
    if (t.has("hass") && ((e = this._config) != null && e.entity)) {
      const n = (i = this.hass) == null ? void 0 : i.states[this._config.entity];
      this._optimistic.reconcile(n), !this._isDragging && this._draftPct !== null && n !== this._lastEntityRef && (this._draftPct = null);
    }
  }
  setConfig(t) {
    if (!t.entity) throw new Error("Fan entity is required");
    this._config = {
      ...t,
      accent: t.accent || "cyan",
      show_percentage: t.show_percentage ?? !0,
      show_oscillate: t.show_oscillate ?? !0,
      show_direction: t.show_direction ?? !0
    }, this._ticker.sync(this._config.secondary_info);
  }
  getGridOptions() {
    var e, i, n;
    return ((e = this._config) == null ? void 0 : e.show_percentage) === !1 && ((i = this._config) == null ? void 0 : i.show_oscillate) === !1 && ((n = this._config) == null ? void 0 : n.show_direction) === !1 ? { columns: 6, rows: 1, min_columns: 6, min_rows: 1 } : { columns: 12, rows: "auto", min_columns: 6 };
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
  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          required: !0,
          selector: { entity: { domain: "fan" } }
        },
        R(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Y("Controls", "mdi:tune-variant", [
          R(
            { name: "show_power", selector: { boolean: {} } },
            { name: "show_percentage", selector: { boolean: {} } }
          ),
          R(
            { name: "show_oscillate", selector: { boolean: {} } },
            { name: "show_direction", selector: { boolean: {} } }
          )
        ]),
        Y("Appearance", "mdi:palette-outline", [
          R(
            {
              name: "accent",
              selector: {
                select: {
                  options: Wt,
                  mode: "dropdown"
                }
              }
            },
            {
              name: "secondary_info",
              selector: {
                select: {
                  options: Gt,
                  mode: "dropdown"
                }
              }
            }
          )
        ]),
        Et()
      ],
      computeLabel: Pt({
        entity: "Fan Entity",
        show_power: "Show Header Power Toggle",
        show_percentage: "Show Speed Slider",
        show_oscillate: "Show Oscillate Toggle",
        show_direction: "Show Direction Toggle"
      }),
      computeHelper: Mt({
        show_percentage: "Automatically hidden if the fan only supports on/off."
      })
    };
  }
  _togglePower(t) {
    var i;
    const e = (i = this.hass) == null ? void 0 : i.states[this._config.entity];
    this._optimistic.callService(
      !t,
      e,
      this._feedback,
      this.hass,
      "fan",
      "toggle",
      { entity_id: this._config.entity },
      "light"
    );
  }
  _onPercentageInput(t) {
    this._isDragging = !0, this._draftPct = Number(t.target.value);
  }
  _onPercentageChange(t) {
    var n;
    const e = Math.min(100, Math.max(0, Math.round(Number(t.target.value))));
    this._isDragging = !1, this._draftPct = e, this._lastEntityRef = ((n = this.hass) == null ? void 0 : n.states[this._config.entity]) ?? null, this._clearDraftTimer !== null && window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = window.setTimeout(() => {
      this._draftPct = null, this._clearDraftTimer = null;
    }, 1500), L(this, "light");
    const i = this.hass.callService("fan", "set_percentage", {
      entity_id: this._config.entity,
      percentage: e
    });
    i && typeof i.catch == "function" && i.catch(() => {
      this._draftPct = null;
    }), this._feedback.track(i);
  }
  _toggleOscillate(t) {
    this._feedback.callService(
      this.hass,
      "fan",
      "oscillate",
      { entity_id: this._config.entity, oscillating: !t },
      "selection"
    );
  }
  _toggleDirection(t) {
    const e = t === "reverse" ? "forward" : "reverse";
    this._feedback.callService(
      this.hass,
      "fan",
      "set_direction",
      { entity_id: this._config.entity, direction: e },
      "selection"
    );
  }
  _setPresetMode(t) {
    this._feedback.callService(
      this.hass,
      "fan",
      "set_preset_mode",
      { entity_id: this._config.entity, preset_mode: t },
      "selection"
    );
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return jt(this._config.entity);
    const e = t.state === "on", i = t.state === "unavailable" || t.state === "unknown", n = i ? !1 : this._optimistic.value ?? e, o = this._config.show_power !== !1, a = t.attributes.supported_features, c = a != null && a !== "" && !Number.isNaN(Number(a)), s = c ? Number(a) : 0, l = (V) => c ? (s & V) !== 0 : !0, h = this._config.show_percentage !== !1 && l(ii.SET_SPEED), m = this._config.show_oscillate !== !1 && l(ii.OSCILLATE), p = this._config.show_direction !== !1 && l(ii.DIRECTION), g = l(ii.PRESET_MODE), f = $[this._config.accent || "cyan"] || $.cyan, v = at(f.hex, vs), y = G(v), S = t.attributes.percentage, x = S != null && S !== "" && !Number.isNaN(Number(S)), w = x ? Math.min(100, Math.max(0, Math.round(Number(S)))) : n ? 100 : 0, A = Math.min(100, Math.max(0, this._draftPct ?? w)), E = !i && (n || this._draftPct !== null), H = n ? `background:${u(v, 0.18)};color:${y};box-shadow:0 0 14px ${u(v, 0.34)};` : "", B = E ? `width:${Xt(A)};opacity:1;background:linear-gradient(to right, ${u(v, 0.65)} 0%, ${y} 100%);box-shadow:0 0 12px ${u(v, 0.55)}, 0 0 24px ${u(v, 0.28)};` : "width:0%;opacity:0;box-shadow:none;", z = `background:${u(v, 0.16)};border-color:${u(v, 0.5)};color:${U(y)};box-shadow:0 0 12px ${u(v, 0.24)};`, j = this._config.name || t.attributes.friendly_name || this._config.entity, C = this._config.icon || t.attributes.icon || "mdi:fan", D = i ? t.state : n ? h && (x || this._draftPct !== null) ? `On · ${A}%` : t.attributes.preset_mode ? `On · ${t.attributes.preset_mode}` : "On" : "Off", I = t.attributes.oscillating, q = n && m && I !== void 0 && I !== null, P = !!I, F = t.attributes.direction, X = n && p && F !== void 0 && F !== null && F !== "", et = String(F || "forward").toLowerCase(), it = n && g && Array.isArray(t.attributes.preset_modes) ? t.attributes.preset_modes : [], W = t.attributes.preset_mode, K = q || X || it.length > 0, rt = !h && !K, ht = this._config.secondary_info, ct = Kt(t, ht, D), lt = (ht === "last-changed" || ht === "last-updated") && ct !== D, N = b(this._effectiveTapAction()) || b(this._config.hold_action) || b(this._config.double_tap_action);
    return d`
      <div
        class="card ${rt ? "compact" : ""} ${i ? "unavailable" : ""} ${this._feedback.stateClass}"
      >
        ${this._feedback.renderConfirm()}
        <div
          class="header ${N ? "interactive" : ""}"
          role=${N ? "button" : _}
          tabindex=${N ? "0" : _}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointercancel=${this._gesture.onPointerCancel}
          @pointerup=${this._gesture.onPointerUp}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div class="icon-circle ${n ? "spinning" : ""}" style=${H}>
            <ha-icon .icon=${C}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${j}</div>
            ${ct ? d`<div
                  class="sub"
                  style=${lt ? "text-transform:none;" : n ? `color:${U(y)};` : ""}
                >
                  ${ct}
                </div>` : ""}
          </div>
          ${h && E && (x || this._draftPct !== null) || o ? d`
                <div class="header-right">
                  ${h && E && (x || this._draftPct !== null) ? d`<div class="right-pct" style="color:${U(y)};">
                        ${A}%
                      </div>` : _}
                  ${o ? d`
                        <button
                          type="button"
                          class="power-btn"
                          ?disabled=${i}
                          aria-label=${n ? "Turn off" : "Turn on"}
                          aria-pressed=${n ? "true" : "false"}
                          style=${n ? `background:${u(v, 0.18)};border-color:${u(v, 0.45)};color:${U(y)};box-shadow:0 0 10px ${u(v, 0.25)};` : ""}
                          @pointerdown=${(V) => V.stopPropagation()}
                          @pointerup=${(V) => V.stopPropagation()}
                          @contextmenu=${(V) => V.stopPropagation()}
                          @keydown=${(V) => V.stopPropagation()}
                          @click=${(V) => {
      V.stopPropagation(), i || this._togglePower(n);
    }}
                        >
                          <ha-icon .icon=${"mdi:power"}></ha-icon>
                        </button>
                      ` : _}
                </div>
              ` : _}
        </div>

        ${h ? d`
              <div class="slider-wrap ${this._isDragging ? "dragging" : ""}">
                <div
                  class="mm-drag-bubble ${this._isDragging && E ? "" : "hidden"}"
                  style="${Ie(A)}color:${U(y)};--mm-bubble-border:${u(v, 0.48)};--mm-bubble-glow:0 0 12px ${u(v, 0.22)};"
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
                    style="--thumb-color:${y};--thumb-glow:${u(v, 0.55)};"
                    @input=${this._onPercentageInput}
                    @change=${this._onPercentageChange}
                  />
                </div>
              </div>
            ` : ""}
        ${K ? d`
              <div class="pills-row mm-pill-list">
                ${q ? d`
                      <button
                        type="button"
                        class="pill"
                        style=${P ? z : ""}
                        aria-pressed=${P ? "true" : "false"}
                        @click=${() => this._toggleOscillate(P)}
                      >
                        <ha-icon icon="mdi:oscillate"></ha-icon>
                        <span>Oscillate</span>
                      </button>
                    ` : ""}
                ${X ? d`
                      <button
                        type="button"
                        class="pill"
                        style=${et === "reverse" ? z : ""}
                        aria-pressed=${et === "reverse" ? "true" : "false"}
                        @click=${() => this._toggleDirection(et)}
                      >
                        <ha-icon
                          .icon=${et === "reverse" ? "mdi:rotate-left" : "mdi:rotate-right"}
                        ></ha-icon>
                        <span>${et === "reverse" ? "Reverse" : "Forward"}</span>
                      </button>
                    ` : ""}
                ${it.map((V) => {
      const ft = W === V;
      return d`
                    <button
                      type="button"
                      class="pill"
                      style=${ft ? z : ""}
                      aria-pressed=${ft ? "true" : "false"}
                      @click=${() => this._setPresetMode(V)}
                    >
                      <span>${V}</span>
                    </button>
                  `;
    })}
              </div>
            ` : ""}
      </div>
    `;
  }
};
ki.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftPct: { state: !0 }
}, ki.styles = [
  At,
  Ge,
  we,
  dt`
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
let pn = ki;
gt("matte-fan-card", pn);
const ys = 1, xs = 2, ws = 4, $s = {
  daily: "Daily",
  twice_daily: "Day/Night",
  hourly: "Hourly"
}, uo = 900 * 1e3, ks = 60 * 1e3, Ss = {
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
function po(r, t) {
  if (!r || r === "unavailable" || r === "unknown")
    return {
      icon: "mdi:cloud-off-outline",
      label: r === "unknown" ? "Unknown" : "Unavailable",
      rgb: t
    };
  const e = Ss[r];
  return e || { icon: "mdi:weather-cloudy", label: r.replace(/[-_]/g, " ").replace(/\b\w/g, (n) => n.toUpperCase()), rgb: t };
}
function go(r) {
  const t = Number(r);
  return r == null || Number.isNaN(t) ? "--" : Number.isInteger(t) ? `${t}` : t.toFixed(1);
}
function Ts(r, t, e) {
  const i = new Date(r);
  if (Number.isNaN(i.getTime())) return "";
  if (t === "hourly")
    return i.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  const n = /* @__PURE__ */ new Date(), o = i.getFullYear() === n.getFullYear() && i.getMonth() === n.getMonth() && i.getDate() === n.getDate();
  if (t === "twice_daily") {
    const a = e === !1 || e === void 0 && (i.getHours() >= 18 || i.getHours() < 6);
    if (o) return a ? "Tonight" : "Today";
    const c = i.toLocaleDateString([], { weekday: "short" });
    return a ? `${c} Nt` : c;
  }
  return o ? "Today" : i.toLocaleDateString([], { weekday: "short" });
}
function Cs(r, t, e) {
  const i = Number(r.precipitation_probability), n = r.precipitation_probability !== void 0 && r.precipitation_probability !== null && !Number.isNaN(i) && i > 0, o = Number(r.precipitation), a = r.precipitation !== void 0 && r.precipitation !== null && !Number.isNaN(o) && o > 0, c = n ? `${Math.round(i)}%` : "", s = a ? `${o < 10 && !Number.isInteger(o) ? o.toFixed(1) : Math.round(o)} ${e}`.trim() : "";
  return t === "amount" ? s || c : c || s;
}
const Si = class Si extends st {
  constructor() {
    super(), this._lastFetch = 0, this._fetchedKey = "", this._fetching = !1, this._ticker = null, this._feedback = new Tt(this), this._gesture = new St({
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
        var t;
        return b((t = this._config) == null ? void 0 : t.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var t;
        return b((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return b((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._forecasts = [], this._activeForecastType = null, this._tick = 0, this._forecastError = !1;
  }
  _isEntityUnavailable() {
    var e, i, n, o;
    const t = (o = (n = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : o.state;
    return t === "unavailable" || t === "unknown";
  }
  connectedCallback() {
    super.connectedCallback(), this._syncTicker();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._ticker !== null && (window.clearInterval(this._ticker), this._ticker = null);
  }
  _syncTicker() {
    var i;
    const t = (i = this._config) == null ? void 0 : i.secondary_info, e = this.isConnected && (t === "last-changed" || t === "last-updated");
    e && this._ticker === null ? this._ticker = window.setInterval(() => {
      this._tick = Date.now();
    }, 3e4) : !e && this._ticker !== null && (window.clearInterval(this._ticker), this._ticker = null);
  }
  setConfig(t) {
    if (!t.entity) throw new Error("Weather entity is required");
    const e = t.forecast_type === "hourly" ? "hourly" : t.forecast_type === "twice_daily" ? "twice_daily" : "daily", i = Number(t.forecast_count ?? 5), n = Number.isNaN(i) ? 5 : Math.min(7, Math.max(3, Math.round(i))), o = this._config ? `${this._config.entity}:${this._config.forecast_type}` : "", a = `${t.entity}:${e}`;
    this._config = {
      ...t,
      show_details: t.show_details ?? !0,
      show_forecast: t.show_forecast ?? !0,
      forecast_type: e,
      forecast_count: n,
      show_forecast_toggle: t.show_forecast_toggle ?? !1,
      show_precipitation: t.show_precipitation ?? !0,
      precipitation_type: t.precipitation_type === "amount" ? "amount" : "probability",
      accent: t.accent || "cyan"
    }, o !== a && (this._activeForecastType = null, this._lastFetch = 0, this._fetchedKey = "", this._forecasts = []), this._syncTicker();
  }
  _effectiveForecastType() {
    var t;
    return this._activeForecastType ?? ((t = this._config) == null ? void 0 : t.forecast_type) ?? "daily";
  }
  _selectForecastType(t) {
    t !== this._effectiveForecastType() && (L(this, "selection"), this._activeForecastType = t, this._lastFetch = 0, this._fetchedKey = "", this._forecasts = []);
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
          R(
            { name: "show_details", selector: { boolean: {} } },
            { name: "show_forecast", selector: { boolean: {} } }
          ),
          R(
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
          R(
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
          R(
            {
              name: "accent",
              selector: {
                select: {
                  options: Wt,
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
        Et()
      ],
      computeLabel: Pt({
        entity: "Weather Entity",
        show_details: "Show Details Strip",
        show_forecast: "Show Forecast",
        forecast_type: "Forecast Type",
        forecast_count: "Forecast Count",
        show_forecast_toggle: "Show Forecast Type Switcher",
        show_precipitation: "Show Precipitation",
        precipitation_type: "Precipitation Display"
      }),
      computeHelper: Mt({
        forecast_count: "Number of forecast columns (3–7).",
        show_forecast_toggle: "Inline segmented toggle to switch Daily / Day-Night / Hourly.",
        show_precipitation: "Shows a compact rain drop readout when precipitation > 0."
      })
    };
  }
  updated(t) {
    if (!this.hass || !this._config || !this._config.show_forecast) return;
    const e = this.hass.states[this._config.entity];
    if (!e || e.state === "unavailable") return;
    const i = this._effectiveForecastType(), n = `${this._config.entity}:${i}`, o = Date.now() - this._lastFetch > uo;
    !this._fetching && (this._fetchedKey !== n || o) && this._fetchForecasts(this._config.entity, i, n);
  }
  async _fetchForecasts(t, e, i) {
    var n, o, a;
    this._fetching = !0, this._forecastError = !1, this._lastFetch = Date.now();
    try {
      const c = await this.hass.callWS({
        type: "call_service",
        domain: "weather",
        service: "get_forecasts",
        service_data: { type: e },
        target: { entity_id: t },
        return_response: !0
      }), s = ((o = (n = c == null ? void 0 : c.response) == null ? void 0 : n[t]) == null ? void 0 : o.forecast) ?? ((a = c == null ? void 0 : c[t]) == null ? void 0 : a.forecast);
      if (!this.isConnected || this._config && `${this._config.entity}:${this._effectiveForecastType()}` !== i) return;
      this._fetchedKey = i, Array.isArray(s) && (this._forecasts = s);
    } catch {
      this._fetchedKey = i, this._forecastError = !0, this._lastFetch = Date.now() - (uo - ks);
    } finally {
      this._fetching = !1, this.requestUpdate();
    }
  }
  _renderDetailsStrip(t) {
    const e = [];
    if (t.humidity !== void 0 && t.humidity !== null && !Number.isNaN(Number(t.humidity)) && e.push({
      icon: "mdi:water-percent",
      label: "Humidity",
      value: `${Math.round(Number(t.humidity))}%`
    }), t.wind_speed !== void 0 && t.wind_speed !== null && !Number.isNaN(Number(t.wind_speed))) {
      const i = Number(t.wind_speed), n = Number.isInteger(i) ? `${i}` : i.toFixed(1), o = t.wind_speed_unit || "";
      e.push({
        icon: "mdi:weather-windy",
        label: "Wind",
        value: o ? `${n} ${o}` : n
      });
    }
    if (t.pressure !== void 0 && t.pressure !== null && !Number.isNaN(Number(t.pressure))) {
      const i = Number(t.pressure), n = i < 100 ? i.toFixed(1) : `${Math.round(i)}`, o = t.pressure_unit || "hPa";
      e.push({
        icon: "mdi:gauge",
        label: "Pressure",
        value: `${n} ${o}`
      });
    } else if (t.apparent_temperature !== void 0 && t.apparent_temperature !== null && !Number.isNaN(Number(t.apparent_temperature))) {
      const i = t.temperature_unit || "°";
      e.push({
        icon: "mdi:thermometer",
        label: "Feels like",
        value: `${go(t.apparent_temperature)}${i}`
      });
    }
    return e.length ? d`
      <div
        class="metrics-strip"
        style="grid-template-columns: repeat(${e.length}, minmax(0, 1fr));"
      >
        ${e.map(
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
  _renderForecastRow(t, e, i, n, o, a, c) {
    return t.length ? d`
      <div
        class="forecast-row"
        style="grid-template-columns: repeat(${t.length}, minmax(0, 1fr));"
      >
        ${t.map((s, l) => {
      const h = po(s.condition, n), m = s.temperature !== void 0 && s.temperature !== null && !Number.isNaN(Number(s.temperature)), p = s.templow !== void 0 && s.templow !== null && !Number.isNaN(Number(s.templow)), g = Ts(s.datetime, e, s.is_daytime), f = o ? Cs(s, a, c) : "";
      return d`
            <div
              class="forecast-col ${l === 0 ? "is-first" : ""}"
              style=${l === 0 ? `border-color: ${u(n, 0.3)};` : ""}
            >
              <div class="forecast-day" style=${l === 0 ? `color: ${U(i)};` : ""}>
                ${g}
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
                ${p ? d`<span class="forecast-low">${Math.round(Number(s.templow))}°</span>` : ""}
              </div>
              ${f ? d`
                    <div class="forecast-precip">
                      <ha-icon .icon=${"mdi:water"}></ha-icon>
                      <span>${f}</span>
                    </div>
                  ` : _}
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
    const t = this.hass.states[this._config.entity];
    if (!t) return jt(this._config.entity);
    const e = $[this._config.accent || "cyan"] || $.cyan, i = at(e.hex, [56, 189, 248]), n = t.state === "unavailable" || t.state === "unknown", o = (t == null ? void 0 : t.attributes) || {}, a = this._config.name || o.friendly_name || this._config.entity, c = po(t == null ? void 0 : t.state, i);
    this._tick;
    const s = Kt(t, this._config.secondary_info, c.label), l = n ? "--" : go(o.temperature), h = !n && l !== "--" ? o.temperature_unit || "°" : "", m = n ? "" : `background: ${u(c.rgb, 0.16)}; color: rgb(${c.rgb.join(",")}); box-shadow: 0 0 16px ${u(c.rgb, 0.28)}, inset 0 0 8px ${u(c.rgb, 0.12)};`, p = this._effectiveForecastType(), g = Math.min(7, Math.max(3, Math.round(Number(this._config.forecast_count ?? 5)))), f = Number(o.supported_features), v = Number.isFinite(f) && f > 0, y = [];
    v ? ((f & ys) !== 0 && y.push("daily"), (f & ws) !== 0 && y.push("twice_daily"), (f & xs) !== 0 && y.push("hourly"), y.includes(p) || y.push(p)) : (y.push("daily"), (this._config.forecast_type === "twice_daily" || p === "twice_daily") && y.push("twice_daily"), y.push("hourly"));
    const S = !!this._config.show_forecast_toggle && y.length > 1, x = this._config.show_precipitation !== !1, w = this._config.precipitation_type === "amount" ? "amount" : "probability", A = typeof o.precipitation_unit == "string" ? o.precipitation_unit : "mm", H = (this._forecasts.length ? this._forecasts : Array.isArray(o.forecast) ? o.forecast : []).slice(0, g), B = b(this._config.tap_action) || b(this._config.hold_action) || b(this._config.double_tap_action) || n;
    return d`
      <div class="card ${n ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${B ? "interactive" : ""}"
          role=${B ? "button" : _}
          tabindex=${B ? "0" : _}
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
            <div class="name">${a}</div>
            ${s ? d`<div class="condition">${s}</div>` : ""}
          </div>
          <div class="temp-readout tabular">
            <span class="temp-val">${l}</span>
            ${h ? d`<span class="temp-unit" style="color:${U(e.hex)};">${h}</span>` : ""}
          </div>
        </div>

        ${this._config.show_details && !n ? this._renderDetailsStrip(o) : ""}

        ${this._config.show_forecast && !n ? d`
              ${S ? d`
                    <div class="forecast-toggle" role="tablist" aria-label="Forecast range">
                      ${y.map(
      (z) => d`
                          <button
                            type="button"
                            role="tab"
                            class="forecast-toggle-btn ${p === z ? "active" : ""}"
                            aria-selected=${p === z ? "true" : "false"}
                            @click=${() => this._selectForecastType(z)}
                          >
                            ${$s[z]}
                          </button>
                        `
    )}
                    </div>
                  ` : _}
              ${this._renderForecastRow(
      H,
      p,
      e.hex,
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
Si.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _forecasts: { state: !0 },
  _activeForecastType: { state: !0 },
  _tick: { state: !0 },
  _forecastError: { state: !0 }
}, Si.styles = [
  At,
  dt`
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
let gn = Si;
gt("matte-weather-card", gn);
const As = 1, Es = 2, Ps = 4, Ms = 16, Ns = 32, ze = [52, 211, 153], fn = [245, 158, 11], _n = [96, 165, 250], Ds = [56, 189, 248], bn = [248, 113, 113], vn = [
  {
    state: "armed_home",
    featureBit: As,
    label: "Home",
    statusLabel: "Armed Home",
    service: "alarm_arm_home",
    icon: "mdi:home",
    shieldIcon: "mdi:shield-home",
    rgb: _n
  },
  {
    state: "armed_away",
    featureBit: Es,
    label: "Away",
    statusLabel: "Armed Away",
    service: "alarm_arm_away",
    icon: "mdi:shield-lock",
    shieldIcon: "mdi:shield-lock",
    rgb: fn
  },
  {
    state: "armed_night",
    featureBit: Ps,
    label: "Night",
    statusLabel: "Armed Night",
    service: "alarm_arm_night",
    icon: "mdi:weather-night",
    shieldIcon: "mdi:shield-moon",
    rgb: _n
  },
  {
    state: "armed_vacation",
    featureBit: Ns,
    label: "Vacation",
    statusLabel: "Armed Vacation",
    service: "alarm_arm_vacation",
    icon: "mdi:airplane",
    shieldIcon: "mdi:shield-airplane",
    rgb: Ds
  },
  {
    state: "armed_custom_bypass",
    featureBit: Ms,
    label: "Custom",
    statusLabel: "Armed Custom",
    service: "alarm_arm_custom_bypass",
    icon: "mdi:tune-variant",
    shieldIcon: "mdi:shield-star",
    rgb: fn
  }
], jo = new Map(vn.map((r) => [r.state, r])), Rs = [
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
function yn(r) {
  return r.replace(/_/g, " ").replace(/\b\w/g, (t) => t.toUpperCase());
}
function zs(r) {
  if (r === "disarmed")
    return {
      rgb: ze,
      icon: "mdi:shield-check",
      label: "Disarmed",
      pulse: null,
      isArmed: !1
    };
  if (r === "arming" || r === "pending")
    return {
      rgb: fn,
      icon: "mdi:shield-sync",
      label: r === "arming" ? "Arming" : "Pending",
      pulse: "amber",
      isArmed: !0
    };
  if (r === "triggered")
    return {
      rgb: bn,
      icon: "mdi:shield-alert",
      label: "Triggered",
      pulse: "red",
      isArmed: !0
    };
  const t = jo.get(r);
  return t ? {
    rgb: t.rgb,
    icon: t.shieldIcon,
    label: t.statusLabel,
    pulse: null,
    isArmed: !0
  } : r === "unavailable" || r === "unknown" ? {
    rgb: null,
    icon: "mdi:shield-off-outline",
    label: yn(r),
    pulse: null,
    isArmed: !1
  } : {
    rgb: _n,
    icon: "mdi:shield",
    label: yn(r),
    pulse: null,
    isArmed: !1
  };
}
const Ti = class Ti extends st {
  constructor() {
    super(), this._highlightTimer = null, this._pinErrorTimer = null, this._countdownTimer = null, this._countdownStateKey = "", this._countdownStartMs = 0, this._ticker = new Vt(this), this._feedback = new Tt(this), this._gestures = new St({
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
        var t;
        return b((t = this._config) == null ? void 0 : t.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var t;
        return b((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return b((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._code = "", this._keypadHighlight = !1, this._keypadOpen = !1, this._pendingAction = null, this._pinError = null, this._countdownNow = Date.now();
  }
  _isEntityUnavailable() {
    var e, i, n, o;
    const t = (o = (n = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : o.state;
    return t === "unavailable" || t === "unknown";
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), this._ticker.sync((t = this._config) == null ? void 0 : t.secondary_info), this._syncCountdownTimer();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gestures.clear(), this._feedback.clear(), this._ticker.clear(), this._highlightTimer !== null && (window.clearTimeout(this._highlightTimer), this._highlightTimer = null), this._pinErrorTimer !== null && (window.clearTimeout(this._pinErrorTimer), this._pinErrorTimer = null), this._countdownTimer !== null && (window.clearInterval(this._countdownTimer), this._countdownTimer = null);
  }
  willUpdate() {
    var n, o, a;
    const t = (a = (n = this.hass) == null ? void 0 : n.states) == null ? void 0 : a[((o = this._config) == null ? void 0 : o.entity) ?? ""], e = (t == null ? void 0 : t.state) || "";
    if (e === "arming" || e === "pending") {
      const c = `${e}:${(t == null ? void 0 : t.last_changed) || ""}`;
      if (c !== this._countdownStateKey) {
        this._countdownStateKey = c;
        const s = t != null && t.last_changed ? Date.parse(t.last_changed) : NaN;
        this._countdownStartMs = Number.isFinite(s) ? s : Date.now(), this._countdownNow = Date.now();
      }
    } else
      this._countdownStateKey = "";
    this._pendingAction && (this._pendingAction.service === "alarm_disarm" && e === "disarmed" || this._pendingAction.targetState && e === this._pendingAction.targetState) && (this._pendingAction = null, this._code = "", this._pinError = null, this._keypadHighlight = !1, this._resolveKeypadMode() === "auto" && (this._keypadOpen = !1));
  }
  updated() {
    this._syncCountdownTimer();
  }
  _syncCountdownTimer() {
    var n, o, a;
    const t = (a = (n = this.hass) == null ? void 0 : n.states) == null ? void 0 : a[((o = this._config) == null ? void 0 : o.entity) ?? ""], e = (t == null ? void 0 : t.state) || "";
    if ((e === "arming" || e === "pending") && this.isConnected) {
      const c = `${e}:${(t == null ? void 0 : t.last_changed) || ""}`;
      if (c !== this._countdownStateKey) {
        this._countdownStateKey = c;
        const s = t != null && t.last_changed ? Date.parse(t.last_changed) : NaN;
        this._countdownStartMs = Number.isFinite(s) ? s : Date.now(), this._countdownNow = Date.now();
      }
      this._countdownTimer === null && (this._countdownTimer = window.setInterval(() => {
        this._countdownNow = Date.now();
      }, 250));
    } else
      this._countdownStateKey = "", this._countdownTimer !== null && (window.clearInterval(this._countdownTimer), this._countdownTimer = null);
  }
  _resolveKeypadMode() {
    var t, e, i, n, o;
    return ((t = this._config) == null ? void 0 : t.keypad_mode) === "auto" || ((e = this._config) == null ? void 0 : e.keypad_mode) === "always" || ((i = this._config) == null ? void 0 : i.keypad_mode) === "never" ? this._config.keypad_mode : ((n = this._config) == null ? void 0 : n.show_keypad) === !1 ? "never" : ((o = this._config) == null ? void 0 : o.show_keypad) === !0 ? "always" : "auto";
  }
  setConfig(t) {
    if (!t.entity) throw new Error("Alarm entity is required");
    this._config = { ...t }, this._code = "", this._keypadOpen = !1, this._pendingAction = null, this._pinError = null, this._ticker.sync(this._config.secondary_info), this._syncCountdownTimer();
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
        R(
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
                options: Gt,
                mode: "dropdown"
              }
            }
          }
        ]),
        Et()
      ],
      computeLabel: Pt({
        entity: "Alarm Entity",
        states: "Arming Modes",
        keypad_mode: "PIN Keypad Mode",
        monitored_sensors: "Monitored Open Sensors"
      }),
      computeHelper: Mt({
        states: "Leave empty to auto-detect modes from supported_features.",
        keypad_mode: "Auto stays collapsed until a PIN-protected action is tapped.",
        monitored_sensors: "Shows a warning strip before arming if any sensor is open."
      })
    };
  }
  _getSupportedModes(t) {
    const e = this._config.states;
    if (Array.isArray(e) && e.length > 0) {
      const n = e.map((o) => jo.get(o)).filter((o) => !!o);
      if (n.length > 0) return n;
    }
    const i = Number(t);
    if (Number.isFinite(i) && i > 0) {
      const n = vn.filter((o) => (i & o.featureBit) !== 0);
      if (n.length > 0) return n;
    }
    return vn.filter(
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
  _triggerPinError(t) {
    this._pinError = null, this._pinErrorTimer !== null && window.clearTimeout(this._pinErrorTimer), L(this, "failure"), requestAnimationFrame(() => {
      this._pinError = t, this._pinErrorTimer = window.setTimeout(() => {
        this._pinError = null, this._pinErrorTimer = null;
      }, 3e3);
    });
  }
  _closeKeypad() {
    this._code = "", this._pendingAction = null, this._keypadOpen = !1, this._keypadHighlight = !1, this._pinError = null;
  }
  _onKeyPress(t, e) {
    if (L(this, "selection"), this._keypadHighlight = !1, this._pinError = null, t === "clear") {
      this._code = "";
      return;
    }
    if (t === "backspace") {
      this._code = this._code.slice(0, -1);
      return;
    }
    this._code.length < 16 && (this._code += e);
  }
  _submitAlarmService(t, e, i) {
    L(this, "medium");
    const n = { entity_id: this._config.entity };
    this._code.length > 0 && (n.code = this._code);
    const o = this._resolveKeypadMode();
    this._code = "", this._keypadHighlight = !1, this._pinError = null;
    let a;
    try {
      a = this.hass.callService("alarm_control_panel", t, n);
    } catch {
      this._feedback.triggerError(), i && this._triggerPinError(e === "text" ? "Invalid code" : "Invalid PIN");
      return;
    }
    this._feedback.track(a), a && typeof a.then == "function" ? a.then(
      () => {
        this._pendingAction = null, o === "auto" && (this._keypadOpen = !1);
      },
      () => {
        i && (o === "auto" && (this._keypadOpen = !0), this._triggerPinError(e === "text" ? "Invalid code" : "Invalid PIN"));
      }
    ) : (this._pendingAction = null, o === "auto" && (this._keypadOpen = !1));
  }
  _handleAction(t, e, i, n, o, a, c, s) {
    if (c === "unavailable" || c === "unknown" || s && c === s) return;
    const h = (t === "alarm_disarm" || a) && i;
    if (h && this._code.length === 0) {
      if (n === "never") {
        L(this, "medium"), Lt(this, this._config.entity);
        return;
      }
      if (n === "auto" && !this._keypadOpen) {
        L(this, "selection"), this._pendingAction = { service: t, label: e, targetState: s }, this._keypadOpen = !0, this._pinError = null, this.updateComplete.then(() => {
          const m = this.renderRoot.querySelector(".pin-text-input");
          m && m.focus();
        });
        return;
      }
      if (this._pendingAction && this._pendingAction.service !== t) {
        L(this, "selection"), this._pendingAction = { service: t, label: e, targetState: s }, this._pinError = null;
        return;
      }
      this._pendingAction = { service: t, label: e, targetState: s }, L(this, "warning"), this._triggerKeypadHighlight();
      return;
    }
    this._submitAlarmService(t, o, this._code.length > 0 || h);
  }
  _onCardKeyDown(t, e, i, n, o) {
    var c, s;
    if (!e || i) return;
    const a = t.target;
    if (!(a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA"))) {
      if (t.key >= "0" && t.key <= "9")
        t.preventDefault(), this._onKeyPress("digit", t.key);
      else if (t.key === "Backspace")
        t.preventDefault(), this._onKeyPress("backspace", "");
      else if (t.key === "Escape")
        t.preventDefault(), L(this, "light"), this._closeKeypad();
      else if (t.key === "Enter" && this._code.length > 0) {
        if (a != null && a.closest(".keypad-close, .sensor-chip, .header, .key-btn.utility"))
          return;
        const l = a == null ? void 0 : a.closest(".mode-btn"), h = (c = l == null ? void 0 : l.dataset) == null ? void 0 : c.service;
        if (h && this._pendingAction && h !== this._pendingAction.service)
          return;
        const m = ((s = this._pendingAction) == null ? void 0 : s.service) || (o !== "disarmed" ? "alarm_disarm" : null);
        m && (t.preventDefault(), this._submitAlarmService(m, n, !0));
      }
    }
  }
  _collectOpenSensors(t) {
    const e = [], i = /* @__PURE__ */ new Set();
    let n = !1;
    const o = (s) => {
      !s || i.has(s) || (i.add(s), e.push(s));
    }, a = t.attributes.open_sensors;
    if (Array.isArray(a))
      for (const s of a)
        typeof s == "string" && s.trim() && (n = !0, o(s.trim()));
    else if (a && typeof a == "object")
      for (const s of Object.keys(a))
        s.trim() && (n = !0, o(s.trim()));
    for (const s of this._config.monitored_sensors ?? []) {
      const l = this.hass.states[s];
      if (!l) continue;
      const h = String(l.state ?? "").toLowerCase(), m = s.split(".")[0];
      (m === "binary_sensor" ? h === "on" : m === "cover" ? h === "open" || h === "opening" : m === "lock" ? h === "unlocked" || h === "jammed" : h === "on" || h === "open") && o(s);
    }
    return { items: e.map((s) => {
      var p, g, f;
      const l = this.hass.states[s], h = String(((p = l == null ? void 0 : l.attributes) == null ? void 0 : p.device_class) || "").toLowerCase(), m = h === "window" ? "mdi:window-open-variant" : h === "garage_door" ? "mdi:garage-open" : s.startsWith("lock.") ? "mdi:lock-open-variant" : "mdi:door-open";
      return {
        id: s,
        name: ((g = l == null ? void 0 : l.attributes) == null ? void 0 : g.friendly_name) || s,
        icon: ((f = l == null ? void 0 : l.attributes) == null ? void 0 : f.icon) || m
      };
    }), fromAttr: n };
  }
  render() {
    var ht, ct, lt;
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return jt(this._config.entity);
    const e = t.state || "unknown", i = e === "unavailable" || e === "unknown", n = zs(e), o = n.rgb ? G(n.rgb) : "", a = o ? `color-mix(in srgb, ${o} 82%, var(--mm-text))` : "", c = e === "triggered" ? `border-color:${u(bn, 0.55)};box-shadow:0 0 22px ${u(bn, 0.22)};` : n.isArmed && n.rgb ? `border-color:${u(n.rgb, 0.34)};box-shadow:0 0 18px ${u(n.rgb, 0.14)};` : "", s = n.rgb ? `background:${u(n.rgb, e === "disarmed" ? 0.14 : 0.18)};color:${a};box-shadow:0 0 14px ${u(n.rgb, e === "disarmed" ? 0.22 : 0.36)};` : "", l = n.rgb ? `background:${u(n.rgb, 0.14)};border-color:${u(n.rgb, 0.38)};color:${a};` : "", h = this._config.name || t.attributes.friendly_name || this._config.entity, m = this._config.icon || n.icon, p = t.attributes.next_state, g = t.attributes.changed_by, f = e === "arming" && typeof p == "string" && p ? `Next: ${yn(p)}` : typeof g == "string" && g.trim() ? `By ${g.trim()}` : "", v = Kt(
      t,
      this._config.secondary_info,
      f
    ), y = t.attributes.code_format, S = !!t.attributes.code_arm_required, x = y === "text", A = y === "number" || S && !x || x, E = this._resolveKeypadMode(), H = !i && A && (E === "always" || E === "auto" && this._keypadOpen), B = this._getSupportedModes(t.attributes.supported_features), z = !i && e !== "disarmed", j = e === "arming" || e === "pending", C = e === "pending" ? [t.attributes.delay, t.attributes.delay_time, t.attributes.arming_time] : [t.attributes.delay, t.attributes.arming_time, t.attributes.delay_time];
    let D = null;
    for (const N of C) {
      if (N == null || N === "") continue;
      const V = Number(N);
      if (Number.isFinite(V) && V > 0) {
        D = V;
        break;
      }
    }
    const I = Math.max(0, (this._countdownNow - this._countdownStartMs) / 1e3), q = D !== null ? Math.max(0, Math.ceil(D - I)) : null, P = D !== null ? Math.min(100, Math.max(0, (D - I) / D * 100)) : null, { items: F, fromAttr: X } = this._collectOpenSensors(t), et = !i && F.length > 0 && (e === "disarmed" || X), it = n.pulse ? `pulse-${n.pulse}` : "", W = b(this._config.tap_action) || b(this._config.hold_action) || b(this._config.double_tap_action) || i, K = ((ht = this._pendingAction) == null ? void 0 : ht.service) || (e !== "disarmed" ? "alarm_disarm" : null), rt = ((ct = this._pendingAction) == null ? void 0 : ct.label) || (e !== "disarmed" ? "Disarm" : "Submit");
    return d`
      <div
        class="card ${i ? "unavailable" : ""} ${this._feedback.stateClass}"
        style=${c}
        @keydown=${(N) => this._onCardKeyDown(N, H, x, y, e)}
      >
        ${this._feedback.renderConfirm()}
        <div
          class="header ${W ? "interactive" : ""}"
          role=${W ? "button" : _}
          tabindex=${W ? "0" : _}
          aria-label=${W ? `${h}: ${n.label}. Open details` : _}
          @pointerdown=${this._gestures.onPointerDown}
          @pointermove=${this._gestures.onPointerMove}
          @pointercancel=${this._gestures.onPointerCancel}
          @pointerup=${this._gestures.onPointerUp}
          @click=${this._gestures.onClick}
          @contextmenu=${this._gestures.onContextMenu}
          @keydown=${this._gestures.onKeyDown}
        >
          <div class="icon-circle ${it}" style=${s}>
            <ha-icon .icon=${m}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${h}</div>
            ${v ? d`<div class="sub">${v}</div>` : ""}
          </div>
          <div class="status-badge" style=${l}>
            <span class="status-dot ${it}"></span>
            <span>${n.label}</span>
          </div>
        </div>

        ${j ? d`
              <div class="countdown-wrap" role="status" aria-live="polite">
                <div class="countdown-head">
                  <span>${e === "arming" ? "Arming" : "Entry delay"}</span>
                  <span>
                    ${q !== null ? `${q}s` : "In progress…"}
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

        ${et ? d`
              <div class="open-sensors" role="status" aria-live="polite">
                <div class="open-sensors-head">
                  <ha-icon icon="mdi:alert-outline"></ha-icon>
                  <span>
                    ${F.length} open ${F.length === 1 ? "sensor" : "sensors"}
                  </span>
                </div>
                <div class="open-sensors-chips">
                  ${F.map(
      (N) => d`
                      <button
                        type="button"
                        class="sensor-chip"
                        @click=${() => {
        L(this, "light"), Lt(this, N.id);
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
                  style=${e === "triggered" || ((lt = this._pendingAction) == null ? void 0 : lt.service) === "alarm_disarm" ? `background:${u(ze, 0.18)};border-color:${u(ze, 0.45)};color:color-mix(in srgb, ${G(ze)} 82%, var(--mm-text));box-shadow:0 0 12px ${u(ze, 0.24)};` : ""}
                  @click=${() => this._handleAction(
      "alarm_disarm",
      "Disarm",
      A,
      E,
      y,
      S,
      e
    )}
                >
                  <ha-icon icon="mdi:shield-off"></ha-icon>
                  <span>Disarm</span>
                </button>
              ` : ""}
          ${B.map((N) => {
      var wt;
      const V = e === N.state, ft = ((wt = this._pendingAction) == null ? void 0 : wt.service) === N.service, _t = G(N.rgb), xt = V || ft ? `background:${u(N.rgb, 0.18)};border-color:${u(N.rgb, 0.45)};color:color-mix(in srgb, ${_t} 82%, var(--mm-text));box-shadow:0 0 14px ${u(N.rgb, 0.26)};` : "";
      return d`
              <button
                type="button"
                class="mode-btn"
                data-service=${N.service}
                aria-pressed=${V ? "true" : "false"}
                ?disabled=${i}
                style=${xt}
                @click=${() => this._handleAction(
        N.service,
        `Arm ${N.label}`,
        A,
        E,
        y,
        S,
        e,
        N.state
      )}
              >
                <ha-icon .icon=${N.icon}></ha-icon>
                <span>${N.label}</span>
              </button>
            `;
    })}
        </div>

        ${H ? d`
              <div
                class="keypad-wrap ${this._pinError ? "pin-error" : this._keypadHighlight ? "highlight" : ""}"
              >
                ${E === "auto" ? d`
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
                    ` : _}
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
      N.key === "Enter" && this._code.length > 0 && K ? (N.preventDefault(), this._submitAlarmService(K, y, !0)) : N.key === "Escape" && (N.preventDefault(), this._closeKeypad());
    }}
                        />
                        ${K ? d`
                              <button
                                type="button"
                                class="keypad-submit"
                                ?disabled=${this._code.length === 0}
                                @click=${() => this._submitAlarmService(K, y, !0)}
                              >
                                <ha-icon icon="mdi:check"></ha-icon>
                                <span>${rt}</span>
                              </button>
                            ` : _}
                      </div>
                      ${this._pinError ? d`<div class="pin-error-msg" role="alert">${this._pinError}</div>` : _}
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
                        ${Rs.map(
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
                          ` : _}
                    `}
              </div>
            ` : ""}
      </div>
    `;
  }
};
Ti.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _code: { state: !0 },
  _keypadHighlight: { state: !0 },
  _keypadOpen: { state: !0 },
  _pendingAction: { state: !0 },
  _pinError: { state: !0 },
  _countdownNow: { state: !0 }
}, Ti.styles = [
  At,
  dt`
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
let xn = Ti;
gt("matte-alarm-card", xn);
const Ke = 72, Os = 100, Hs = 90, Fs = 170, Ls = 10, Us = 200, fo = Us / 360 * 2 * Math.PI * Ke;
function Vo(r) {
  const t = r * Math.PI / 180;
  return [
    Os + Ke * Math.cos(t),
    Hs + Ke * Math.sin(t)
  ];
}
const [Bs, Is] = Vo(Fs), [Ks, js] = Vo(Ls), _o = `M ${Bs.toFixed(2)} ${Is.toFixed(2)} A ${Ke} ${Ke} 0 1 1 ${Ks.toFixed(2)} ${js.toFixed(2)}`, Ci = class Ci extends st {
  constructor() {
    super(...arguments), this._ticker = new Vt(this), this._feedback = new Tt(this), this._gestures = new St({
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
        var t;
        return b((t = this._config) == null ? void 0 : t.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var t;
        return b((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return b((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    });
  }
  _isEntityUnavailable() {
    var e, i, n, o;
    const t = (o = (n = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : o.state;
    return t === "unavailable" || t === "unknown";
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), this._ticker.sync((t = this._config) == null ? void 0 : t.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gestures.clear(), this._feedback.clear(), this._ticker.clear();
  }
  setConfig(t) {
    if (!t.entity) throw new Error("Entity is required");
    this._config = {
      style: "arc",
      min: 0,
      max: 100,
      auto_color: !0,
      accent: "cyan",
      ...t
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
        R(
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
          R(
            { name: "min", selector: { number: { mode: "box" } } },
            { name: "max", selector: { number: { mode: "box" } } }
          ),
          { name: "unit", selector: { text: {} } }
        ]),
        Y("Appearance", "mdi:palette-outline", [
          R(
            {
              name: "accent",
              selector: {
                select: {
                  options: Wt,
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
                options: Gt,
                mode: "dropdown"
              }
            }
          }
        ]),
        Et()
      ],
      computeLabel: Pt({
        style: "Gauge Style",
        min: "Min",
        max: "Max",
        unit: "Unit Override"
      }),
      computeHelper: Mt({
        unit: "Leave blank to use the sensor unit."
      })
    };
  }
  render() {
    var B, z, j;
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return jt(this._config.entity);
    const e = t.state === "unavailable" || t.state === "unknown", i = typeof this._config.min == "number" && !Number.isNaN(this._config.min) ? this._config.min : 0, n = typeof this._config.max == "number" && !Number.isNaN(this._config.max) ? this._config.max : 100, o = n - i, a = e ? NaN : Number(t.state), s = !Number.isNaN(a) && o > 0 ? Math.min(1, Math.max(0, (a - i) / o)) : 0, l = s * 100, h = this._config.unit ?? ((B = t == null ? void 0 : t.attributes) == null ? void 0 : B.unit_of_measurement) ?? "", m = this._config.name || ((z = t == null ? void 0 : t.attributes) == null ? void 0 : z.friendly_name) || this._config.entity, p = this._config.icon || ((j = t == null ? void 0 : t.attributes) == null ? void 0 : j.icon) || "mdi:gauge", g = Ve(
      t,
      this._config.thresholds,
      this._config.auto_color !== !1
    ), f = $[this._config.accent || "cyan"] || $.cyan, v = g ? { hex: g.hex, bg: g.bg, border: g.border } : f, y = e ? "Unavailable" : h ? `${t.state}${h.length <= 2 ? "" : " "}${h}` : t.state, S = Kt(
      t,
      this._config.secondary_info,
      y
    ), x = (C) => h ? `${C}${h.length <= 2 ? "" : " "}${h}` : `${C}`, w = this._config.style === "bar" ? "bar" : "arc", A = fo * (1 - s), E = !e && s > 0, H = b(this._config.tap_action) || b(this._config.hold_action) || b(this._config.double_tap_action) || e;
    return d`
      <div
        class="card ${H ? "interactive" : ""} ${e ? "unavailable" : ""} ${this._feedback.stateClass}"
        role=${H ? "button" : _}
        tabindex=${H ? "0" : _}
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
            style=${e ? "" : `background:${v.bg};color:${v.hex};box-shadow:0 0 14px ${v.bg};`}
          >
            <ha-icon .icon=${p}></ha-icon>
          </div>
          <div class="info">
            <div class="name" title=${m}>${m}</div>
            ${S ? d`<div class="sub">${S}</div>` : ""}
          </div>
          ${w === "bar" ? d`
                <div class="bar-readout">
                  ${e ? d`<span class="bar-unavail">Unavailable</span>` : d`
                        <span
                          class="bar-value"
                          style="color:${U(v.hex)};"
                          >${t.state}</span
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
                    ${Ue`
                      <path
                        d=${_o}
                        fill="none"
                        stroke="var(--mm-track)"
                        stroke-width="11"
                        stroke-linecap="round"
                      />
                      <path
                        class="arc-fill"
                        d=${_o}
                        fill="none"
                        stroke=${v.hex}
                        stroke-width="11"
                        stroke-linecap="round"
                        stroke-dasharray=${fo}
                        stroke-dashoffset=${A}
                        style=${`opacity:${E ? 1 : 0};filter:drop-shadow(0 0 5px ${v.border}) drop-shadow(0 0 12px ${v.bg});`}
                      />
                    `}
                  </svg>
                  <div class="arc-center">
                    ${e ? d`<span class="arc-unavail">Unavailable</span>` : d`
                          <div class="arc-readout">
                            <span class="arc-value">${t.state}</span>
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
                    style=${!e && l > 0 ? `width:${l}%;background:${v.hex};box-shadow:0 0 12px color-mix(in srgb, ${v.hex} 65%, transparent), 0 0 22px ${v.bg};` : "width:0%;background:transparent;box-shadow:none;"}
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
Ci.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, Ci.styles = [
  At,
  dt`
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
let wn = Ci;
gt("matte-gauge-card", wn);
const ie = [248, 113, 113], fe = [245, 158, 11], Vs = [52, 211, 153], bo = /* @__PURE__ */ new Set([
  "safety",
  "moisture",
  "smoke",
  "gas",
  "problem",
  "tamper",
  "battery"
]), Gs = /* @__PURE__ */ new Set([
  "door",
  "window",
  "garage_door",
  "opening"
]), qs = {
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
}, Ai = class Ai extends st {
  constructor() {
    super(...arguments), this._gestures = /* @__PURE__ */ new Map(), this._feedback = new Tt(this);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gestures.forEach((t) => t.clear()), this._gestures.clear(), this._feedback.clear();
  }
  setConfig(t) {
    this._config = {
      title: "Needs Attention",
      battery_threshold: 25,
      co2_threshold: 1e3,
      include_unavailable: !0,
      hide_when_empty: !1,
      columns: 2,
      ...t,
      entities: Array.isArray(t.entities) ? t.entities : [],
      rules: Array.isArray(t.rules) ? t.rules : []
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
        Y("Thresholds & Filtering", "mdi:alert-outline", [
          R(
            {
              name: "battery_threshold",
              selector: { number: { min: 1, max: 95, mode: "box" } }
            },
            {
              name: "co2_threshold",
              selector: { number: { min: 400, max: 5e3, mode: "box" } }
            }
          ),
          R(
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
        Et()
      ],
      computeLabel: Pt({
        title: "Title",
        entities: "Monitored Entities",
        battery_threshold: "Battery Threshold (%)",
        co2_threshold: "CO₂ Threshold (ppm)",
        include_unavailable: "Include Unavailable",
        hide_when_empty: "Hide When Empty",
        columns: "Columns"
      }),
      computeHelper: Mt({
        battery_threshold: "Flags battery sensors at or below this level.",
        co2_threshold: "Flags CO₂ sensors at or above this level.",
        hide_when_empty: "Collapses the card completely when there are no alerts."
      })
    };
  }
  _getGesture(t) {
    let e = this._gestures.get(t);
    return e || (e = new St({
      onTap: () => {
        var i;
        !this.hass || !this._config || (b(this._config.tap_action) ? M(
          this,
          this.hass,
          this._config.tap_action,
          t,
          "light",
          this._feedback.actionCallbacks
        ) : ((i = this.hass.states[t]) == null ? void 0 : i.state) === "unavailable" && M(this, this.hass, { action: "more-info" }, t, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || M(
          this,
          this.hass,
          this._config.hold_action,
          t,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || M(
          this,
          this.hass,
          this._config.double_tap_action,
          t,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => {
        var i, n, o;
        return b((i = this._config) == null ? void 0 : i.tap_action) || ((o = (n = this.hass) == null ? void 0 : n.states[t]) == null ? void 0 : o.state) === "unavailable";
      },
      hasHold: () => {
        var i;
        return b((i = this._config) == null ? void 0 : i.hold_action);
      },
      hasDoubleTap: () => {
        var i;
        return b((i = this._config) == null ? void 0 : i.double_tap_action);
      }
    }), this._gestures.set(t, e)), e;
  }
  _matchCustomRule(t, e) {
    const i = Number(t.state), n = t.state !== "" && !Number.isNaN(i), o = t.attributes.friendly_name || t.entity_id, a = t.attributes.unit_of_measurement || "";
    for (const c of e) {
      const s = c.below !== void 0 && n && i < c.below, l = c.above !== void 0 && n && i > c.above, h = c.state !== void 0 && t.state === c.state;
      if (s || l || h) {
        const m = si(c.color, fe), p = m[0] === ie[0] && m[1] === ie[1] && m[2] === ie[2], g = n ? `${t.state}${a ? ` ${a}` : ""}` : t.state;
        return {
          entityId: t.entity_id,
          name: o,
          detail: c.label || g,
          icon: c.icon || t.attributes.icon || "mdi:alert-circle-outline",
          rgb: m,
          priority: p ? 0 : 1,
          unavailable: t.state === "unavailable"
        };
      }
    }
    return null;
  }
  _evaluateEntity(t, e, i) {
    var p;
    const n = this._matchCustomRule(t, e);
    if (n) return n;
    const o = t.attributes.friendly_name || t.entity_id, a = this._config.include_unavailable !== !1;
    if (t.state === "unavailable")
      return a ? {
        entityId: t.entity_id,
        name: o,
        detail: "Unavailable",
        icon: t.attributes.icon || "mdi:alert-circle-outline",
        rgb: fe,
        priority: 2,
        unavailable: !0
      } : null;
    if (!i) return null;
    const c = t.entity_id.split(".")[0], s = String(((p = t.attributes) == null ? void 0 : p.device_class) || "").toLowerCase(), l = t.entity_id.toLowerCase(), h = t.state.toLowerCase();
    if (c === "lock" && (h === "unlocked" || h === "jammed")) {
      const g = h === "jammed";
      return {
        entityId: t.entity_id,
        name: o,
        detail: g ? "Jammed" : "Unlocked",
        icon: t.attributes.icon || (g ? "mdi:lock-alert" : "mdi:lock-open-variant"),
        rgb: ie,
        priority: 0,
        unavailable: !1
      };
    }
    if (c === "alarm_control_panel" && h === "triggered")
      return {
        entityId: t.entity_id,
        name: o,
        detail: "Triggered",
        icon: t.attributes.icon || "mdi:alarm-light",
        rgb: ie,
        priority: 0,
        unavailable: !1
      };
    if (c === "vacuum" && h === "error")
      return {
        entityId: t.entity_id,
        name: o,
        detail: "Error",
        icon: t.attributes.icon || "mdi:robot-vacuum-alert",
        rgb: ie,
        priority: 0,
        unavailable: !1
      };
    const m = c === "binary_sensor" && (bo.has(s) || Gs.has(s));
    if ((c === "cover" || m) && (h === "on" || h === "open")) {
      const g = c === "binary_sensor" && bo.has(s), f = qs[s] ?? {
        detail: "Open",
        icon: c === "cover" ? "mdi:blinds-open" : "mdi:alert-circle"
      };
      return {
        entityId: t.entity_id,
        name: o,
        detail: f.detail,
        icon: t.attributes.icon || f.icon,
        rgb: g ? ie : fe,
        priority: g ? 0 : 1,
        unavailable: !1
      };
    }
    if (c !== "binary_sensor") {
      const g = Number(t.state), f = t.state !== "" && !Number.isNaN(g);
      if (f && (s === "battery" || l.includes("battery") || l.includes("charge_level"))) {
        const v = this._config.battery_threshold ?? 25;
        if (g <= v) {
          const y = g <= 15;
          return {
            entityId: t.entity_id,
            name: o,
            detail: `Low battery (${Math.round(g)}%)`,
            icon: t.attributes.icon || (y ? "mdi:battery-alert" : "mdi:battery-20"),
            rgb: y ? ie : fe,
            priority: y ? 0 : 1,
            unavailable: !1
          };
        }
      }
      if (f && (s === "carbon_dioxide" || l.includes("co2"))) {
        const v = this._config.co2_threshold ?? 1e3;
        if (g >= v) {
          const y = g >= 1400;
          return {
            entityId: t.entity_id,
            name: o,
            detail: `CO₂ ${Math.round(g)} ppm`,
            icon: t.attributes.icon || "mdi:molecule-co2",
            rgb: y ? ie : fe,
            priority: y ? 0 : 1,
            unavailable: !1
          };
        }
      }
    }
    return null;
  }
  _collectAlerts() {
    const t = new Set(this._config.entities || []), e = /* @__PURE__ */ new Map();
    for (const a of this._config.rules || []) {
      if (!(a != null && a.entity)) continue;
      const c = e.get(a.entity);
      c ? c.push(a) : e.set(a.entity, [a]);
    }
    const i = [], n = /* @__PURE__ */ new Set();
    for (const a of this._config.entities || [])
      a && !n.has(a) && (n.add(a), i.push(a));
    for (const a of e.keys())
      n.has(a) || (n.add(a), i.push(a));
    const o = [];
    for (const a of i) {
      const c = this.hass.states[a];
      if (!c) continue;
      const s = this._evaluateEntity(
        c,
        e.get(a) ?? [],
        t.has(a)
      );
      s && o.push(s);
    }
    return o.sort((a, c) => a.priority - c.priority), o;
  }
  _renderAlertTile(t) {
    const e = this._getGesture(t.entityId), i = b(this._config.tap_action) || b(this._config.hold_action) || b(this._config.double_tap_action) || t.unavailable, n = G(t.rgb), o = t.unavailable ? `border-color:${u(t.rgb, 0.28)};background:color-mix(in srgb, ${n} 4%, var(--mm-bg-inner));` : `border-color:${u(t.rgb, 0.4)};background:color-mix(in srgb, ${n} 7%, var(--mm-bg-inner));box-shadow:0 0 14px ${u(t.rgb, 0.14)};`, a = t.unavailable ? `background:${u(t.rgb, 0.14)};color:${n};` : `background:${u(t.rgb, 0.18)};color:${n};box-shadow:0 0 12px ${u(t.rgb, 0.24)};`;
    return d`
      <div
        class="tile ${i ? "interactive" : ""} ${t.unavailable ? "unavailable" : ""}"
        role=${i ? "button" : _}
        tabindex=${i ? "0" : _}
        style=${o}
        @pointerdown=${e.onPointerDown}
        @pointermove=${e.onPointerMove}
        @pointerup=${e.onPointerUp}
        @pointercancel=${e.onPointerCancel}
        @click=${e.onClick}
        @contextmenu=${e.onContextMenu}
        @keydown=${e.onKeyDown}
      >
        <div class="icon-circle" style=${a}>
          <ha-icon .icon=${t.icon}></ha-icon>
        </div>
        <div class="text">
          <div class="name" title=${t.name}>${t.name}</div>
          <div
            class="detail"
            title=${t.detail}
            style=${t.unavailable ? "" : `color:${U(n)};`}
          >
            ${t.detail}
          </div>
        </div>
      </div>
    `;
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const t = this._collectAlerts(), e = this._config.title || "Needs Attention";
    if (t.length === 0) {
      if (this._config.hide_when_empty)
        return this.toggleAttribute("hidden", !0), d``;
      this.toggleAttribute("hidden", !1);
      const c = $.green;
      return d`
        <div class="card empty">
          <div
            class="icon-circle"
            style="background:${c.bg};color:${c.hex};box-shadow:0 0 14px ${u(Vs, 0.22)};"
          >
            <ha-icon icon="mdi:check-circle-outline"></ha-icon>
          </div>
          <div class="text">
            <div class="name">${e}</div>
            <div class="detail" style="color:${U(c.hex)};">All clear</div>
          </div>
        </div>
      `;
    }
    this.toggleAttribute("hidden", !1);
    const n = t.some((c) => c.priority === 0) ? ie : fe, o = G(n), a = Number(this._config.columns) === 1 ? 1 : 2;
    return d`
      <div class="card ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div class="header">
          <div class="title" title=${e}>${e}</div>
          <div
            class="count-badge tabular"
            style="background:${u(n, 0.18)};color:${U(o)};border-color:${u(n, 0.42)};box-shadow:0 0 12px ${u(n, 0.22)};"
          >
            ${t.length}
          </div>
        </div>
        <div
          class="grid"
          style="grid-template-columns: repeat(${a}, minmax(0, 1fr));"
        >
          ${t.map((c) => this._renderAlertTile(c))}
        </div>
      </div>
    `;
  }
};
Ai.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, Ai.styles = [
  At,
  dt`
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
let $n = Ai;
gt("matte-attention-card", $n);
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
