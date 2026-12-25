/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const fi = globalThis, Fn = fi.ShadowRoot && (fi.ShadyCSS === void 0 || fi.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Un = Symbol(), Zn = /* @__PURE__ */ new WeakMap();
let Ls = class {
  constructor(t, e, i) {
    if (this._$cssResult$ = !0, i !== Un) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (Fn && t === void 0) {
      const i = e !== void 0 && e.length === 1;
      i && (t = Zn.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && Zn.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const ha = (c) => new Ls(typeof c == "string" ? c : c + "", void 0, Un), ut = (c, ...t) => {
  const e = c.length === 1 ? c[0] : t.reduce((i, n, s) => i + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + c[s + 1], c[0]);
  return new Ls(e, c, Un);
}, ma = (c, t) => {
  if (Fn) c.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const i = document.createElement("style"), n = fi.litNonce;
    n !== void 0 && i.setAttribute("nonce", n), i.textContent = e.cssText, c.appendChild(i);
  }
}, Qn = Fn ? (c) => c : (c) => c instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const i of t.cssRules) e += i.cssText;
  return ha(e);
})(c) : c;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: ua, defineProperty: pa, getOwnPropertyDescriptor: _a, getOwnPropertyNames: fa, getOwnPropertySymbols: ga, getPrototypeOf: ba } = Object, ue = globalThis, Jn = ue.trustedTypes, va = Jn ? Jn.emptyScript : "", Zi = ue.reactiveElementPolyfillSupport, Xe = (c, t) => c, ln = { toAttribute(c, t) {
  switch (t) {
    case Boolean:
      c = c ? va : null;
      break;
    case Object:
    case Array:
      c = c == null ? c : JSON.stringify(c);
  }
  return c;
}, fromAttribute(c, t) {
  let e = c;
  switch (t) {
    case Boolean:
      e = c !== null;
      break;
    case Number:
      e = c === null ? null : Number(c);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(c);
      } catch {
        e = null;
      }
  }
  return e;
} }, Is = (c, t) => !ua(c, t), ts = { attribute: !0, type: String, converter: ln, reflect: !1, useDefault: !1, hasChanged: Is };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), ue.litPropertyMetadata ?? (ue.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let Ee = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = ts) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const i = Symbol(), n = this.getPropertyDescriptor(t, i, e);
      n !== void 0 && pa(this.prototype, t, n);
    }
  }
  static getPropertyDescriptor(t, e, i) {
    const { get: n, set: s } = _a(this.prototype, t) ?? { get() {
      return this[e];
    }, set(a) {
      this[e] = a;
    } };
    return { get: n, set(a) {
      const r = n == null ? void 0 : n.call(this);
      s == null || s.call(this, a), this.requestUpdate(t, r, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? ts;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Xe("elementProperties"))) return;
    const t = ba(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Xe("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Xe("properties"))) {
      const e = this.properties, i = [...fa(e), ...ga(e)];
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
      for (const n of i) e.unshift(Qn(n));
    } else t !== void 0 && e.push(Qn(t));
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
    return ma(t, this.constructor.elementStyles), t;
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
    var s;
    const i = this.constructor.elementProperties.get(t), n = this.constructor._$Eu(t, i);
    if (n !== void 0 && i.reflect === !0) {
      const a = (((s = i.converter) == null ? void 0 : s.toAttribute) !== void 0 ? i.converter : ln).toAttribute(e, i.type);
      this._$Em = t, a == null ? this.removeAttribute(n) : this.setAttribute(n, a), this._$Em = null;
    }
  }
  _$AK(t, e) {
    var s, a;
    const i = this.constructor, n = i._$Eh.get(t);
    if (n !== void 0 && this._$Em !== n) {
      const r = i.getPropertyOptions(n), o = typeof r.converter == "function" ? { fromAttribute: r.converter } : ((s = r.converter) == null ? void 0 : s.fromAttribute) !== void 0 ? r.converter : ln;
      this._$Em = n;
      const l = o.fromAttribute(e, r.type);
      this[n] = l ?? ((a = this._$Ej) == null ? void 0 : a.get(n)) ?? l, this._$Em = null;
    }
  }
  requestUpdate(t, e, i, n = !1, s) {
    var a;
    if (t !== void 0) {
      const r = this.constructor;
      if (n === !1 && (s = this[t]), i ?? (i = r.getPropertyOptions(t)), !((i.hasChanged ?? Is)(s, e) || i.useDefault && i.reflect && s === ((a = this._$Ej) == null ? void 0 : a.get(t)) && !this.hasAttribute(r._$Eu(t, i)))) return;
      this.C(t, e, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: i, reflect: n, wrapped: s }, a) {
    i && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, a ?? e ?? this[t]), s !== !0 || a !== void 0) || (this._$AL.has(t) || (this.hasUpdated || i || (e = void 0), this._$AL.set(t, e)), n === !0 && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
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
        for (const [s, a] of this._$Ep) this[s] = a;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [s, a] of n) {
        const { wrapped: r } = a, o = this[s];
        r !== !0 || this._$AL.has(s) || o === void 0 || this.C(s, void 0, a, o);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), (i = this._$EO) == null || i.forEach((n) => {
        var s;
        return (s = n.hostUpdate) == null ? void 0 : s.call(n);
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
Ee.elementStyles = [], Ee.shadowRootOptions = { mode: "open" }, Ee[Xe("elementProperties")] = /* @__PURE__ */ new Map(), Ee[Xe("finalized")] = /* @__PURE__ */ new Map(), Zi == null || Zi({ ReactiveElement: Ee }), (ue.reactiveElementVersions ?? (ue.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ye = globalThis, es = (c) => c, bi = Ye.trustedTypes, is = bi ? bi.createPolicy("lit-html", { createHTML: (c) => c }) : void 0, Bs = "$lit$", me = `lit$${Math.random().toFixed(9).slice(2)}$`, Fs = "?" + me, ya = `<${Fs}>`, $e = document, Ze = () => $e.createComment(""), Qe = (c) => c === null || typeof c != "object" && typeof c != "function", Kn = Array.isArray, wa = (c) => Kn(c) || typeof (c == null ? void 0 : c[Symbol.iterator]) == "function", Qi = `[ 	
\f\r]`, Ie = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ns = /-->/g, ss = />/g, be = RegExp(`>|${Qi}(?:([^\\s"'>=/]+)(${Qi}*=${Qi}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), as = /'/g, os = /"/g, Us = /^(?:script|style|textarea|title)$/i, Ks = (c) => (t, ...e) => ({ _$litType$: c, strings: t, values: e }), d = Ks(1), Je = Ks(2), Me = Symbol.for("lit-noChange"), g = Symbol.for("lit-nothing"), rs = /* @__PURE__ */ new WeakMap(), ye = $e.createTreeWalker($e, 129);
function js(c, t) {
  if (!Kn(c) || !c.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return is !== void 0 ? is.createHTML(t) : t;
}
const xa = (c, t) => {
  const e = c.length - 1, i = [];
  let n, s = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", a = Ie;
  for (let r = 0; r < e; r++) {
    const o = c[r];
    let l, h, m = -1, u = 0;
    for (; u < o.length && (a.lastIndex = u, h = a.exec(o), h !== null); ) u = a.lastIndex, a === Ie ? h[1] === "!--" ? a = ns : h[1] !== void 0 ? a = ss : h[2] !== void 0 ? (Us.test(h[2]) && (n = RegExp("</" + h[2], "g")), a = be) : h[3] !== void 0 && (a = be) : a === be ? h[0] === ">" ? (a = n ?? Ie, m = -1) : h[1] === void 0 ? m = -2 : (m = a.lastIndex - h[2].length, l = h[1], a = h[3] === void 0 ? be : h[3] === '"' ? os : as) : a === os || a === as ? a = be : a === ns || a === ss ? a = Ie : (a = be, n = void 0);
    const p = a === be && c[r + 1].startsWith("/>") ? " " : "";
    s += a === Ie ? o + ya : m >= 0 ? (i.push(l), o.slice(0, m) + Bs + o.slice(m) + me + p) : o + me + (m === -2 ? r : p);
  }
  return [js(c, s + (c[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
};
class ti {
  constructor({ strings: t, _$litType$: e }, i) {
    let n;
    this.parts = [];
    let s = 0, a = 0;
    const r = t.length - 1, o = this.parts, [l, h] = xa(t, e);
    if (this.el = ti.createElement(l, i), ye.currentNode = this.el.content, e === 2 || e === 3) {
      const m = this.el.content.firstChild;
      m.replaceWith(...m.childNodes);
    }
    for (; (n = ye.nextNode()) !== null && o.length < r; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const m of n.getAttributeNames()) if (m.endsWith(Bs)) {
          const u = h[a++], p = n.getAttribute(m).split(me), _ = /([.?@])?(.*)/.exec(u);
          o.push({ type: 1, index: s, name: _[2], strings: p, ctor: _[1] === "." ? ka : _[1] === "?" ? Sa : _[1] === "@" ? Ta : Ui }), n.removeAttribute(m);
        } else m.startsWith(me) && (o.push({ type: 6, index: s }), n.removeAttribute(m));
        if (Us.test(n.tagName)) {
          const m = n.textContent.split(me), u = m.length - 1;
          if (u > 0) {
            n.textContent = bi ? bi.emptyScript : "";
            for (let p = 0; p < u; p++) n.append(m[p], Ze()), ye.nextNode(), o.push({ type: 2, index: ++s });
            n.append(m[u], Ze());
          }
        }
      } else if (n.nodeType === 8) if (n.data === Fs) o.push({ type: 2, index: s });
      else {
        let m = -1;
        for (; (m = n.data.indexOf(me, m + 1)) !== -1; ) o.push({ type: 7, index: s }), m += me.length - 1;
      }
      s++;
    }
  }
  static createElement(t, e) {
    const i = $e.createElement("template");
    return i.innerHTML = t, i;
  }
}
function Ne(c, t, e = c, i) {
  var a, r;
  if (t === Me) return t;
  let n = i !== void 0 ? (a = e._$Co) == null ? void 0 : a[i] : e._$Cl;
  const s = Qe(t) ? void 0 : t._$litDirective$;
  return (n == null ? void 0 : n.constructor) !== s && ((r = n == null ? void 0 : n._$AO) == null || r.call(n, !1), s === void 0 ? n = void 0 : (n = new s(c), n._$AT(c, e, i)), i !== void 0 ? (e._$Co ?? (e._$Co = []))[i] = n : e._$Cl = n), n !== void 0 && (t = Ne(c, n._$AS(c, t.values), n, i)), t;
}
class $a {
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
    const { el: { content: e }, parts: i } = this._$AD, n = ((t == null ? void 0 : t.creationScope) ?? $e).importNode(e, !0);
    ye.currentNode = n;
    let s = ye.nextNode(), a = 0, r = 0, o = i[0];
    for (; o !== void 0; ) {
      if (a === o.index) {
        let l;
        o.type === 2 ? l = new ni(s, s.nextSibling, this, t) : o.type === 1 ? l = new o.ctor(s, o.name, o.strings, this, t) : o.type === 6 && (l = new Ca(s, this, t)), this._$AV.push(l), o = i[++r];
      }
      a !== (o == null ? void 0 : o.index) && (s = ye.nextNode(), a++);
    }
    return ye.currentNode = $e, n;
  }
  p(t) {
    let e = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(t, i, e), e += i.strings.length - 2) : i._$AI(t[e])), e++;
  }
}
class ni {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, e, i, n) {
    this.type = 2, this._$AH = g, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = i, this.options = n, this._$Cv = (n == null ? void 0 : n.isConnected) ?? !0;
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
    t = Ne(this, t, e), Qe(t) ? t === g || t == null || t === "" ? (this._$AH !== g && this._$AR(), this._$AH = g) : t !== this._$AH && t !== Me && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : wa(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== g && Qe(this._$AH) ? this._$AA.nextSibling.data = t : this.T($e.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var s;
    const { values: e, _$litType$: i } = t, n = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = ti.createElement(js(i.h, i.h[0]), this.options)), i);
    if (((s = this._$AH) == null ? void 0 : s._$AD) === n) this._$AH.p(e);
    else {
      const a = new $a(n, this), r = a.u(this.options);
      a.p(e), this.T(r), this._$AH = a;
    }
  }
  _$AC(t) {
    let e = rs.get(t.strings);
    return e === void 0 && rs.set(t.strings, e = new ti(t)), e;
  }
  k(t) {
    Kn(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let i, n = 0;
    for (const s of t) n === e.length ? e.push(i = new ni(this.O(Ze()), this.O(Ze()), this, this.options)) : i = e[n], i._$AI(s), n++;
    n < e.length && (this._$AR(i && i._$AB.nextSibling, n), e.length = n);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, e); t !== this._$AB; ) {
      const n = es(t).nextSibling;
      es(t).remove(), t = n;
    }
  }
  setConnected(t) {
    var e;
    this._$AM === void 0 && (this._$Cv = t, (e = this._$AP) == null || e.call(this, t));
  }
}
class Ui {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, i, n, s) {
    this.type = 1, this._$AH = g, this._$AN = void 0, this.element = t, this.name = e, this._$AM = n, this.options = s, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = g;
  }
  _$AI(t, e = this, i, n) {
    const s = this.strings;
    let a = !1;
    if (s === void 0) t = Ne(this, t, e, 0), a = !Qe(t) || t !== this._$AH && t !== Me, a && (this._$AH = t);
    else {
      const r = t;
      let o, l;
      for (t = s[0], o = 0; o < s.length - 1; o++) l = Ne(this, r[i + o], e, o), l === Me && (l = this._$AH[o]), a || (a = !Qe(l) || l !== this._$AH[o]), l === g ? t = g : t !== g && (t += (l ?? "") + s[o + 1]), this._$AH[o] = l;
    }
    a && !n && this.j(t);
  }
  j(t) {
    t === g ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class ka extends Ui {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === g ? void 0 : t;
  }
}
class Sa extends Ui {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== g);
  }
}
class Ta extends Ui {
  constructor(t, e, i, n, s) {
    super(t, e, i, n, s), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = Ne(this, t, e, 0) ?? g) === Me) return;
    const i = this._$AH, n = t === g && i !== g || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, s = t !== g && (i === g || n);
    n && this.element.removeEventListener(this.name, this, i), s && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var e;
    typeof this._$AH == "function" ? this._$AH.call(((e = this.options) == null ? void 0 : e.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Ca {
  constructor(t, e, i) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    Ne(this, t);
  }
}
const Ji = Ye.litHtmlPolyfillSupport;
Ji == null || Ji(ti, ni), (Ye.litHtmlVersions ?? (Ye.litHtmlVersions = [])).push("3.3.3");
const Ea = (c, t, e) => {
  const i = (e == null ? void 0 : e.renderBefore) ?? t;
  let n = i._$litPart$;
  if (n === void 0) {
    const s = (e == null ? void 0 : e.renderBefore) ?? null;
    i._$litPart$ = n = new ni(t.insertBefore(Ze(), s), s, void 0, e ?? {});
  }
  return n._$AI(c), n;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const we = globalThis;
class ft extends Ee {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Ea(e, this.renderRoot, this.renderOptions);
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
    return Me;
  }
}
var zs;
ft._$litElement$ = !0, ft.finalized = !0, (zs = we.litElementHydrateSupport) == null || zs.call(we, { LitElement: ft });
const tn = we.litElementPolyfillSupport;
tn == null || tn({ LitElement: ft });
(we.litElementVersions ?? (we.litElementVersions = [])).push("4.2.2");
const Pt = ut`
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
function jt(c, t) {
  c.dispatchEvent(
    new CustomEvent("hass-more-info", {
      bubbles: !0,
      composed: !0,
      detail: { entityId: t }
    })
  );
}
function Aa(c) {
  const t = c == null ? void 0 : c.trim();
  if (!t) return;
  let e = t;
  e.startsWith("/") || (e = `/${window.location.pathname.split("/").filter(Boolean)[0] || "lovelace"}/${e}`), history.pushState(null, "", e), window.dispatchEvent(new CustomEvent("location-changed", { bubbles: !0, composed: !0 }));
}
const S = {
  amber: { hex: "#F59E0B", bg: "rgba(245, 158, 11, 0.18)", border: "rgba(245, 158, 11, 0.40)" },
  blue: { hex: "#60A5FA", bg: "rgba(96, 165, 250, 0.18)", border: "rgba(96, 165, 250, 0.45)" },
  cyan: { hex: "#38BDF8", bg: "rgba(56, 189, 248, 0.18)", border: "rgba(56, 189, 248, 0.45)" },
  green: { hex: "#34D399", bg: "rgba(52, 211, 153, 0.16)", border: "rgba(52, 211, 153, 0.40)" },
  red: { hex: "#F87171", bg: "rgba(248, 113, 113, 0.18)", border: "rgba(248, 113, 113, 0.45)" }
};
function Xt(c) {
  return Math.min(255, Math.max(0, Math.round(c)));
}
function mt(c, t) {
  if (Array.isArray(c) && c.length >= 3) {
    const [e, i, n] = c.map(Number);
    if (![e, i, n].some(Number.isNaN))
      return [Xt(e), Xt(i), Xt(n)];
  }
  if (typeof c == "string") {
    const e = c.trim(), i = /^#([0-9a-f]{3})$/i.exec(e);
    if (i) {
      const [a, r, o] = i[1].split("").map((l) => parseInt(l + l, 16));
      return [a, r, o];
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
    const s = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(e);
    if (s)
      return [
        Xt(Number(s[1])),
        Xt(Number(s[2])),
        Xt(Number(s[3]))
      ];
  }
  return t;
}
function Z([c, t, e]) {
  const i = (n) => Xt(n).toString(16).padStart(2, "0");
  return `#${i(c)}${i(t)}${i(e)}`;
}
function f([c, t, e], i) {
  return `rgba(${Xt(c)}, ${Xt(t)}, ${Xt(e)}, ${i})`;
}
function xe(c, t, e) {
  const i = Math.min(1, Math.max(0, e));
  return [
    Xt(c[0] + (t[0] - c[0]) * i),
    Xt(c[1] + (t[1] - c[1]) * i),
    Xt(c[2] + (t[2] - c[2]) * i)
  ];
}
function Qt(c, t = 16) {
  const e = Math.min(100, Math.max(0, c)), n = t / 2 - t * e / 100;
  return n >= 0 ? `calc(${e.toFixed(2)}% + ${n.toFixed(2)}px)` : `calc(${e.toFixed(2)}% - ${Math.abs(n).toFixed(2)}px)`;
}
function ei(c) {
  const t = Math.min(100, Math.max(0, c));
  return `--mm-bubble-left:${t.toFixed(2)}%;--mm-bubble-x:-${t.toFixed(2)}%;`;
}
function cs(c, t) {
  const e = t || Z(c);
  return `border-color:${f(c, 0.42)};background:color-mix(in srgb, ${e} 6%, var(--mm-bg));box-shadow:0 0 18px ${f(c, 0.16)};`;
}
function B(c) {
  return `color-mix(in srgb, ${c} 82%, var(--mm-text))`;
}
function I(c, t = "light") {
  c.dispatchEvent(
    new CustomEvent("haptic", {
      bubbles: !0,
      composed: !0,
      detail: t
    })
  );
}
function ls(c) {
  if (!c) return "";
  const t = Date.parse(c);
  if (Number.isNaN(t)) return "";
  const e = Math.max(0, Math.floor((Date.now() - t) / 1e3));
  if (e < 10) return "Just now";
  if (e < 60) return `${e}s ago`;
  const i = Math.floor(e / 60);
  if (i < 60) return `${i}m ago`;
  const n = Math.floor(i / 60);
  return n < 24 ? `${n}h ago` : `${Math.floor(n / 24)}d ago`;
}
function Yt(c, t, e) {
  return t === "none" ? "" : t === "last-changed" ? ls(c == null ? void 0 : c.last_changed) || e : t === "last-updated" && ls(c == null ? void 0 : c.last_updated) || e;
}
function qs(c, t) {
  const e = t.split(".")[0], i = c.states[t];
  if (e === "lock") {
    const n = (i == null ? void 0 : i.state) === "locked" ? "unlock" : "lock";
    return c.callService("lock", n, {}, { entity_id: t });
  }
  if (e === "cover")
    return c.callService("cover", "toggle", {}, { entity_id: t });
  if (e === "vacuum") {
    const n = (i == null ? void 0 : i.state) === "cleaning" || (i == null ? void 0 : i.state) === "returning";
    return c.callService(
      "vacuum",
      n ? "return_to_base" : "start",
      {},
      { entity_id: t }
    );
  }
  if (e === "scene" || e === "script")
    return c.callService(e, "turn_on", {}, { entity_id: t });
  if (e === "button" || e === "input_button")
    return c.callService(e, "press", {}, { entity_id: t });
  if (e === "climate" || e === "water_heater") {
    const n = !i || i.state === "off";
    return c.callService(
      e,
      n ? "turn_on" : "turn_off",
      {},
      { entity_id: t }
    );
  }
  return ["light", "switch", "fan", "input_boolean", "media_player"].includes(e) ? c.callService(e, "toggle", {}, { entity_id: t }) : c.callService("homeassistant", "toggle", {}, { entity_id: t });
}
function D(c, t, e, i, n = "light", s) {
  const a = e;
  if (!a || a.action === "none") return;
  const r = a.entity || i, o = () => {
    var l, h;
    switch (a.action) {
      case "more-info":
        r && (I(c, n), jt(c, r));
        break;
      case "toggle":
        if (r) {
          I(c, n);
          try {
            const m = qs(t, r);
            s != null && s.onServiceResult ? s.onServiceResult(m) : m && typeof m.catch == "function" && m.catch(() => I(c, "warning"));
          } catch {
            (l = s == null ? void 0 : s.onError) == null || l.call(s), I(c, "warning");
          }
        }
        break;
      case "navigate":
        a.navigation_path && (I(c, n), Aa(a.navigation_path));
        break;
      case "url":
        a.url_path && (I(c, n), window.open(a.url_path, "_blank", "noopener"));
        break;
      case "call-service":
      case "perform-action": {
        const m = a.perform_action || a.service;
        if (!m || !m.includes(".")) break;
        const [u, p] = m.split(".", 2), _ = !!(a.target && Object.keys(a.target).length > 0), v = {
          ...a.service_data || {},
          ...a.data || {}
        }, b = _ ? a.target : !v.entity_id && r ? { entity_id: r } : void 0;
        I(c, n);
        try {
          const k = b !== void 0 ? t.callService(u, p, v, b) : t.callService(u, p, v);
          s != null && s.onServiceResult ? s.onServiceResult(k) : k && typeof k.catch == "function" && k.catch(() => I(c, "warning"));
        } catch {
          (h = s == null ? void 0 : s.onError) == null || h.call(s), I(c, "warning");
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
class At {
  constructor(t) {
    this._opts = t, this._holdTimer = null, this._tapTimer = null, this._startX = 0, this._startY = 0, this._held = !1, this._ignoreNextClick = !1, this._tapCount = 0, this.onPointerDown = (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      this._held = !1, this._startX = e.clientX, this._startY = e.clientY, this._holdTimer !== null && window.clearTimeout(this._holdTimer), !!(this._opts.onHold && (!this._opts.hasHold || this._opts.hasHold())) && (this._holdTimer = window.setTimeout(() => {
        var n, s;
        this._holdTimer = null, this._held = !0, this._ignoreNextClick = !0, this._tapCount = 0, this._tapTimer !== null && (window.clearTimeout(this._tapTimer), this._tapTimer = null), (s = (n = this._opts).onHold) == null || s.call(n);
      }, 500));
    }, this.onPointerMove = (e) => {
      this._holdTimer !== null && Math.hypot(e.clientX - this._startX, e.clientY - this._startY) > 10 && (window.clearTimeout(this._holdTimer), this._holdTimer = null);
    }, this.onPointerCancel = () => {
      this._holdTimer !== null && (window.clearTimeout(this._holdTimer), this._holdTimer = null);
    }, this.onPointerUp = () => {
      this._holdTimer !== null && (window.clearTimeout(this._holdTimer), this._holdTimer = null);
    }, this.onClick = (e) => {
      var s, a, r, o;
      if (this._ignoreNextClick || this._held) {
        this._ignoreNextClick = !1, this._held = !1, e.stopPropagation();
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
    }, this.onContextMenu = (e) => {
      var n, s;
      this._opts.onHold && (!this._opts.hasHold || this._opts.hasHold()) && (e.preventDefault(), this._holdTimer !== null && (window.clearTimeout(this._holdTimer), this._holdTimer = null), (s = (n = this._opts).onHold) == null || s.call(n));
    }, this.onKeyDown = (e) => {
      (!this._opts.hasTap || this._opts.hasTap()) && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), this._opts.onTap());
    };
  }
  clear() {
    this._holdTimer !== null && (window.clearTimeout(this._holdTimer), this._holdTimer = null), this._tapTimer !== null && (window.clearTimeout(this._tapTimer), this._tapTimer = null);
  }
}
function Wt(c, t = "Entity not found") {
  const e = c || "No entity configured";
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
class Mt {
  constructor(t) {
    this._host = t, this.pending = !1, this.error = !1, this.confirmPrompt = null, this._pendingCount = 0, this._errorTimer = null, this._pendingTimer = null, this.requestConfirm = (e, i) => {
      I(this._host, "warning"), this.confirmPrompt = { text: e, onConfirm: i }, this._host.requestUpdate();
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
  get isInFlight() {
    return this._pendingCount > 0;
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
  callService(t, e, i, n, s, a) {
    s && I(this._host, s), this.run(
      () => a !== void 0 ? t.callService(e, i, n ?? {}, a) : t.callService(e, i, n)
    );
  }
  triggerError() {
    I(this._host, "warning"), this.error = !0, this._host.requestUpdate(), this._errorTimer !== null && window.clearTimeout(this._errorTimer), this._errorTimer = window.setTimeout(() => {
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
class De {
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
      const s = n();
      s && typeof s.catch == "function" && s.catch(() => {
        this.rollback();
      }), i.track(s);
    } catch {
      this.rollback(), i.triggerError();
    }
  }
  callService(t, e, i, n, s, a, r, o, l) {
    o && I(this._host, o), this.run(
      t,
      e,
      i,
      () => l !== void 0 ? n.callService(s, a, r ?? {}, l) : n.callService(s, a, r)
    );
  }
}
class Jt {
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
const Ki = /* @__PURE__ */ new Set([
  "moisture",
  "smoke",
  "gas",
  "safety",
  "problem",
  "tamper"
]), jn = /* @__PURE__ */ new Set([
  "door",
  "window",
  "garage_door",
  "opening"
]), qn = /* @__PURE__ */ new Set([
  "motion",
  "occupancy",
  "presence"
]);
function re(c) {
  return !c || c.state === "unavailable" || c.state === "unknown";
}
function dn(c) {
  return !re(c) && c.state !== "" && !Number.isNaN(Number(c.state));
}
function Vs(c) {
  return c.replace(/_/g, " ").replace(/^\w/, (t) => t.toUpperCase());
}
function yt(c, t) {
  customElements.get(c) || customElements.define(c, t);
}
function Gs(c, t, e, i) {
  return c.callWS({
    type: "history/history_during_period",
    start_time: e.toISOString(),
    end_time: i.toISOString(),
    entity_ids: t,
    minimal_response: !0,
    no_attributes: !0,
    significant_changes_only: !1
  });
}
function Pa(c, t = 24) {
  return c.length <= t ? c : t <= 1 ? [c[c.length - 1]] : Array.from(
    { length: t },
    (e, i) => c[Math.round(i / (t - 1) * (c.length - 1))]
  );
}
class Xs {
  constructor(t) {
    this._host = t, this.points = [], this.loading = !1, this._lastFetch = 0, this._fetchSeq = 0;
  }
  reset() {
    this._lastFetch = 0, this._lastEntityId = void 0, this._fetchSeq += 1, this.points = [], this.loading = !1;
  }
  async maybeFetch(t, e, i, n) {
    if (!e) return;
    this._lastEntityId !== e && (this._lastEntityId = e, this._lastFetch = 0, this.points = []);
    const s = t.states[e];
    if (re(s) || n != null && n.requireNumeric && !dn(s)) return;
    const a = (n == null ? void 0 : n.ttlMs) ?? 3e5;
    if (Date.now() - this._lastFetch <= a) return;
    const r = ++this._fetchSeq;
    this._lastFetch = Date.now(), this.points.length === 0 && !this.loading && (this.loading = !0, this._host.requestUpdate());
    const l = (n == null ? void 0 : n.minHours) ?? 1, h = (n == null ? void 0 : n.maxHours) ?? 72, m = Math.min(h, Math.max(l, Number(i) || 12)), u = /* @__PURE__ */ new Date(), p = new Date(u.getTime() - m * 3600 * 1e3), _ = (n == null ? void 0 : n.maxPoints) ?? 24;
    try {
      const v = await Gs(t, [e], p, u);
      if (r !== this._fetchSeq || this._lastEntityId !== e) return;
      const b = v == null ? void 0 : v[e];
      if (!b) {
        this.points = [];
        return;
      }
      const k = b.map((y) => Number(y.s ?? y.state)).filter((y) => !Number.isNaN(y));
      this.points = Pa(k, _);
    } catch {
    } finally {
      r === this._fetchSeq && (this.loading = !1, this._host.requestUpdate());
    }
  }
}
const ri = [52, 211, 153], Te = [245, 158, 11], Be = [248, 113, 113], ds = [96, 165, 250], hn = [56, 189, 248];
function vi(c, t = hn) {
  if (typeof c == "string") {
    const e = c.trim().toLowerCase();
    if (S[e])
      return mt(S[e].hex, t);
  }
  return mt(c, t);
}
function Et(c, t) {
  return {
    rgb: c,
    hex: Z(c),
    bg: f(c, 0.18),
    border: f(c, 0.45),
    level: t
  };
}
function si(c, t, e = !0) {
  var a;
  if (!c || c.state === "unavailable" || c.state === "unknown") return null;
  const i = Number(c.state);
  if (Number.isNaN(i)) return null;
  if (Array.isArray(t) && t.length > 0) {
    const r = [...t].filter((o) => typeof o.value == "number" && !Number.isNaN(o.value)).sort((o, l) => o.value - l.value);
    if (r.length > 0) {
      let o = r[0];
      for (const u of r)
        i >= u.value && (o = u);
      const l = vi(o.color, hn), h = Z(l).toLowerCase();
      return Et(l, h === "#f87171" || h === "#ef4444" ? "critical" : h === "#f59e0b" || h === "#fbbf24" ? "warning" : "normal");
    }
  }
  if (!e) return null;
  const n = String(((a = c.attributes) == null ? void 0 : a.device_class) || "").toLowerCase(), s = c.entity_id.toLowerCase();
  return n === "battery" || s.includes("battery") || s.includes("charge_level") ? i <= 20 ? Et(Be, "critical") : i <= 40 ? Et(Te, "warning") : Et(ri, "normal") : n === "carbon_dioxide" || s.includes("co2") ? i >= 1200 ? Et(Be, "critical") : i >= 800 ? Et(Te, "warning") : Et(ri, "normal") : n === "pm25" || s.includes("pm25") || s.includes("pm2_5") ? i >= 35 ? Et(Be, "critical") : i >= 12 ? Et(Te, "warning") : Et(ri, "normal") : n === "volatile_organic_compounds" || n === "volatile_organic_compounds_parts" || s.includes("tvoc") ? i >= 500 ? Et(Be, "critical") : i >= 250 ? Et(Te, "warning") : Et(ri, "normal") : n === "temperature" ? i <= 18 ? Et(ds, "cool") : i <= 22 ? Et(hn, "normal") : i <= 26 ? Et(Te, "warm") : Et(Be, "critical") : n === "humidity" ? i < 30 || i > 65 ? Et(Te, "warning") : Et(ds, "normal") : null;
}
function Ys(c, t, e, i = 4) {
  if (c.length < 2) return "";
  const n = Math.min(...c), a = Math.max(...c) - n || 1, r = Math.max(1, e - i * 2), o = c.map((m, u) => ({
    x: u / (c.length - 1) * t,
    y: e - i - (m - n) / a * r
  }));
  let l = `M ${o[0].x.toFixed(1)} ${o[0].y.toFixed(1)}`;
  for (let m = 0; m < o.length - 1; m++) {
    const u = (o[m].x + o[m + 1].x) / 2, p = (o[m].y + o[m + 1].y) / 2;
    l += ` Q ${o[m].x.toFixed(1)} ${o[m].y.toFixed(1)}, ${u.toFixed(1)} ${p.toFixed(1)}`;
  }
  const h = o[o.length - 1];
  return `${l} T ${h.x.toFixed(1)} ${h.y.toFixed(1)}`;
}
const ie = [
  { value: "amber", label: "Amber" },
  { value: "blue", label: "Blue" },
  { value: "cyan", label: "Cyan" },
  { value: "green", label: "Green" },
  { value: "red", label: "Red" }
], te = [
  { value: "state", label: "State" },
  { value: "last-changed", label: "Last Changed" },
  { value: "last-updated", label: "Last Updated" },
  { value: "none", label: "None" }
];
function H(...c) {
  return { type: "grid", name: "", flatten: !0, schema: c };
}
function W(c, t, e) {
  return { type: "expandable", name: "", title: c, icon: t, flatten: !0, schema: e };
}
function Rt(c = []) {
  return W("Interactions", "mdi:gesture-tap", [
    ...c,
    { name: "tap_action", selector: { ui_action: {} } },
    { name: "hold_action", selector: { ui_action: {} } },
    { name: "double_tap_action", selector: { ui_action: {} } }
  ]);
}
const Ma = {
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
}, Na = {
  auto_color: "Automatically tints numeric sensors by device class (battery, CO₂, temp, humidity).",
  read_only: "Display-only mode: disables slider and buttons so they only indicate state.",
  secondary_info: "Choose what appears in the subtitle line.",
  tap_action: "Overrides the default tap behavior.",
  hold_action: "Triggered on long-press (500ms) or right-click.",
  double_tap_action: "Triggered on a quick double-tap."
};
function Nt(c) {
  return (t) => (c == null ? void 0 : c[t.name]) ?? Ma[t.name] ?? t.name;
}
function Dt(c) {
  return (t) => (c == null ? void 0 : c[t.name]) ?? Na[t.name];
}
function Ws(c, t) {
  c.dispatchEvent(
    new CustomEvent("config-changed", {
      detail: { config: t },
      bubbles: !0,
      composed: !0
    })
  );
}
function Zs(c) {
  if (typeof c == "string") {
    const t = c.trim();
    return t ? { entity: t } : null;
  }
  if (c && typeof c == "object" && typeof c.entity == "string") {
    const t = c.entity.trim();
    if (!t) return null;
    const e = typeof c.icon == "string" ? c.icon.trim() : "", i = { entity: t };
    return e && (i.icon = e), c.show_when_inactive === !0 && (i.show_when_inactive = !0), i;
  }
  return null;
}
function Da(c) {
  var i;
  const t = c.entity.trim(), e = (i = c.icon) == null ? void 0 : i.trim();
  return e || c.show_when_inactive === !0 ? {
    entity: t,
    ...e ? { icon: e } : {},
    ...c.show_when_inactive === !0 ? { show_when_inactive: !0 } : {}
  } : t;
}
const Ha = /* @__PURE__ */ new Set([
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
function Ra(c, t) {
  var i;
  const e = c.split(".")[0];
  if (Ha.has(e)) return !0;
  if (e === "binary_sensor") {
    const n = String(((i = t.attributes) == null ? void 0 : i.device_class) || "").toLowerCase();
    return Ki.has(n) || jn.has(n) || qn.has(n) || n === "running";
  }
  return !1;
}
function hs(c, t) {
  var i;
  const e = c.split(".")[0];
  if (e === "lock" || e === "alarm_control_panel") return 0;
  if (e === "binary_sensor") {
    const n = String(((i = t.attributes) == null ? void 0 : i.device_class) || "").toLowerCase();
    return Ki.has(n) ? 0 : 4;
  }
  return e === "climate" || e === "water_heater" ? 1 : e === "light" ? 2 : 3;
}
const Oa = /* @__PURE__ */ new Set([
  "on",
  "open",
  "unlocked",
  "active",
  "heating",
  "cooling",
  "heat",
  "cool"
]);
function za(c, t) {
  switch (c.split(".")[0]) {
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
const wi = class wi extends ft {
  constructor() {
    super(...arguments), this._ticker = new Jt(this), this._sparkline = new Xs(this), this._feedback = new Mt(this), this._gesture = new At({
      onTap: () => this._executeCardTap(),
      onHold: () => {
        !this.hass || !this._config || !w(this._config.hold_action) || D(
          this,
          this.hass,
          this._config.hold_action,
          this._config.status_entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || !w(this._config.double_tap_action) || D(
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
        return w((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return w((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    });
  }
  _hasCardTap() {
    var t, e, i;
    return w((t = this._config) == null ? void 0 : t.tap_action) || !!((i = (e = this._config) == null ? void 0 : e.navigation_path) != null && i.trim());
  }
  _hasCardAction() {
    var t, e;
    return this._hasCardTap() || w((t = this._config) == null ? void 0 : t.hold_action) || w((e = this._config) == null ? void 0 : e.double_tap_action);
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), this._ticker.sync((t = this._config) == null ? void 0 : t.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._ticker.clear();
  }
  _resolveAreaData(t) {
    var p, _, v, b, k, y, $, x, C, R;
    const e = t ?? this._config, i = ((p = e == null ? void 0 : e.area_id) == null ? void 0 : p.trim()) || "", n = i && this.hass ? (_ = this.hass.areas) == null ? void 0 : _[i] : void 0, s = ((v = e == null ? void 0 : e.name) == null ? void 0 : v.trim()) || (n == null ? void 0 : n.name) || i || "", a = ((b = e == null ? void 0 : e.icon) == null ? void 0 : b.trim()) || ((k = n == null ? void 0 : n.icon) == null ? void 0 : k.trim()) || "mdi:home", r = ((y = e == null ? void 0 : e.status_entity) == null ? void 0 : y.trim()) || void 0, o = ((e == null ? void 0 : e.badges) ?? []).map(Zs).filter((L) => !!L);
    let l = (($ = e == null ? void 0 : e.temperature_entity) == null ? void 0 : $.trim()) || void 0, h = ((x = e == null ? void 0 : e.humidity_entity) == null ? void 0 : x.trim()) || void 0, m = o, u = !1;
    if (i && this.hass) {
      const L = new Set(
        ((e == null ? void 0 : e.exclude_entities) ?? []).map((A) => typeof A == "string" ? A.trim() : "").filter(Boolean)
      ), O = [];
      for (const A of Object.values(this.hass.entities ?? {})) {
        if (!(A != null && A.entity_id) || L.has(A.entity_id) || A.hidden || A.disabled || A.entity_category === "diagnostic" || A.entity_category === "config" || (A.area_id || (A.device_id ? (R = (C = this.hass.devices) == null ? void 0 : C[A.device_id]) == null ? void 0 : R.area_id : null)) !== i) continue;
        const F = this.hass.states[A.entity_id];
        F && O.push({ id: A.entity_id, state: F });
      }
      const j = (A) => {
        const M = O.filter(
          (F) => {
            var G;
            return F.id.startsWith("sensor.") && String(((G = F.state.attributes) == null ? void 0 : G.device_class) || "").toLowerCase() === A;
          }
        );
        if (M.length !== 0)
          return M.sort((F, G) => {
            const P = dn(F.state) ? 0 : 1, z = dn(G.state) ? 0 : 1;
            return P - z || F.id.localeCompare(G.id);
          }), M[0].id;
      };
      l || (l = j("temperature")), h || (h = j("humidity")), o.length === 0 && (u = !0, m = O.filter((A) => A.id !== r && Ra(A.id, A.state)).sort(
        (A, M) => hs(A.id, A.state) - hs(M.id, M.state) || A.id.localeCompare(M.id)
      ).map((A) => ({ entity: A.id })));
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
  _resolveSparkEntityId(t, e) {
    var s, a;
    const i = t ?? this._config;
    if (!i) return;
    const n = (s = i.sparkline_entity) == null ? void 0 : s.trim();
    if (n) return n;
    if (e) return e.temperatureEntity || e.humidityEntity;
    if (i.temperature_entity || i.humidity_entity)
      return i.temperature_entity || i.humidity_entity;
    if (this.hass && ((a = i.area_id) != null && a.trim())) {
      const r = this._resolveAreaData(i);
      return r.temperatureEntity || r.humidityEntity;
    }
  }
  setConfig(t) {
    var h, m, u, p, _, v, b;
    if (!((h = t.name) != null && h.trim()) && !((m = t.area_id) != null && m.trim()))
      throw new Error("You need to define a room name or area_id");
    const e = this._resolveSparkEntityId(this._config), i = ((p = (u = this._config) == null ? void 0 : u.area_id) == null ? void 0 : p.trim()) || "", n = ((_ = this._config) == null ? void 0 : _.sparkline_hours) ?? 12, s = !!((v = this._config) != null && v.show_sparkline);
    this._config = {
      layout: "vertical",
      show_sparkline: !1,
      sparkline_hours: 12,
      ...t
    };
    const a = this._resolveSparkEntityId(this._config), r = ((b = this._config.area_id) == null ? void 0 : b.trim()) || "", o = this._config.sparkline_hours ?? 12, l = !!this._config.show_sparkline;
    (e !== a || i !== r || n !== o || !s && l) && this._sparkline.reset(), this._ticker.sync(this._config.secondary_info);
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
    var n, s;
    const i = (n = this._config.sparkline_color) == null ? void 0 : n.trim();
    if (i) {
      const a = i.toLowerCase();
      return a in S ? S[a].hex : Z(mt(i, [245, 158, 11]));
    }
    if (t) {
      const a = si(t, void 0, !0);
      if (a) return a.hex;
      const r = String(((s = t.attributes) == null ? void 0 : s.device_class) || "").toLowerCase();
      if (r === "temperature") return S.amber.hex;
      if (r === "humidity") return S.blue.hex;
    }
    return e || S.cyan.hex;
  }
  _renderSparkBg(t, e) {
    const i = `${t} L 200 40 L 0 40 Z`;
    return d`
      <div class="spark-bg" aria-hidden="true">
        <svg viewBox="0 0 200 40" preserveAspectRatio="none">
          ${Je`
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
  getCardSize() {
    var t;
    return ((t = this._config) == null ? void 0 : t.layout) === "horizontal" ? 2 : 3;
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
    if (w(this._config.tap_action)) {
      D(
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
    t && D(
      this,
      this.hass,
      { action: "navigate", navigation_path: t },
      this._config.status_entity,
      "light",
      this._feedback.actionCallbacks
    );
  }
  _onIconClick(t) {
    !this.hass || !this._config || !w(this._config.icon_tap_action) || (t.stopPropagation(), D(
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
      const r = this.hass.states[a.entity], o = (r == null ? void 0 : r.state) ?? "unavailable", l = this._describeEntityStatus(a.entity), h = !r || !l || l.unavailable, m = !h && l.active;
      return { badge: a, ent: r, s: o, visual: l, isUnavailable: h, isActive: m };
    }), s = (this._config.active_only_badges !== void 0 ? this._config.active_only_badges === !0 : t.autoBadges) ? i.filter((a) => a.isActive || a.badge.show_when_inactive === !0) : i;
    return s.length === 0 ? "" : d`
      <div class="badges-row">
        ${s.map(({ badge: a, ent: r, s: o, visual: l, isUnavailable: h, isActive: m }) => {
      const u = a.icon || (r == null ? void 0 : r.attributes.icon) || za(a.entity, o), p = m && (l != null && l.color) ? `background:${l.bg};color:${l.color};border-color:${l.border};box-shadow:0 0 10px ${l.bg};` : "", _ = r != null && r.attributes.friendly_name ? `${r.attributes.friendly_name}: ${o}` : a.entity;
      return d`
            <span
              class="mini-badge ${h ? "unavailable" : ""}"
              style=${p}
              title=${_}
              aria-label=${_}
            >
              <ha-icon .icon=${u}></ha-icon>
            </span>
          `;
    })}
      </div>
    `;
  }
  _getStatusDeviceName(t, e) {
    var a, r;
    const i = (a = this.hass.entities) == null ? void 0 : a[t], n = i != null && i.device_id ? (r = this.hass.devices) == null ? void 0 : r[i.device_id] : void 0;
    return ((n == null ? void 0 : n.name_by_user) || (n == null ? void 0 : n.name) || (i == null ? void 0 : i.name) || e.attributes.friendly_name || "").trim();
  }
  _describeEntityStatus(t) {
    var h, m;
    const e = this.hass.states[t];
    if (!e) return null;
    const i = t.split(".")[0], n = e.state, s = this._getStatusDeviceName(t, e), a = (u) => s ? `${s}: ${u}` : u, r = (u, p = !1) => ({
      entityId: t,
      label: u,
      color: "",
      bg: "",
      border: "",
      active: !1,
      critical: !1,
      unavailable: p
    }), o = (u, p, _ = !1) => ({
      entityId: t,
      label: u,
      color: p.hex,
      bg: p.bg,
      border: p.border,
      active: !0,
      critical: _,
      unavailable: !1
    });
    if (n === "unavailable" || n === "unknown")
      return r(a("Unavailable"), !0);
    const l = Vs(n);
    if (i === "climate") {
      if (n === "off") return r(a("Off"));
      if (n === "fan_only") return o(a("Fan"), S.cyan);
      if (n === "dry") return o(a("Drying"), S.cyan);
      const u = String(((h = e.attributes) == null ? void 0 : h.hvac_action) ?? "").toLowerCase();
      if (u === "heating") return o(a("Heating"), S.amber);
      if (u === "preheating") return o(a("Preheating"), S.amber);
      if (u === "cooling") return o(a("Cooling"), S.blue);
      if (u === "drying") return o(a("Drying"), S.cyan);
      if (u === "fan") return o(a("Fan"), S.cyan);
      if (u === "defrosting") return o(a("Defrosting"), S.cyan);
      if (u === "idle") return r(a("Idle"));
      if (u === "off") return r(a("Off"));
      const p = String(((m = e.attributes) == null ? void 0 : m.hvac_mode) ?? "").toLowerCase();
      return p === "heat" ? o(a("Heating"), S.amber) : p === "cool" ? o(a("Cooling"), S.blue) : p === "dry" ? o(a("Drying"), S.cyan) : p === "fan_only" ? o(a("Fan"), S.cyan) : p === "auto" || p === "heat_cool" ? o(a("Auto"), S.cyan) : n === "heat" ? o(a("Heating"), S.amber) : n === "cool" ? o(a("Cooling"), S.blue) : o(a(n === "heat_cool" || n === "auto" ? "Auto" : l), S.cyan);
    }
    if (i === "lock")
      return n === "locked" ? r(a("Locked")) : o(a(n === "unlocked" ? "Unlocked" : l), S.red, !0);
    if (i === "alarm_control_panel")
      return n === "disarmed" ? r(a("Disarmed")) : n === "triggered" ? o(a("Triggered"), S.red, !0) : o(a(l), S.amber);
    if (i === "light")
      return n === "on" ? o(s ? `${s}: On` : "Lights On", S.amber) : r(s ? `${s}: Off` : "Lights Off");
    if (i === "binary_sensor") {
      if (n !== "on") return r(a("Idle"));
      const u = String(e.attributes.device_class || "").toLowerCase();
      if (Ki.has(u)) {
        const p = u.replace(/_/g, " ").replace(/^\w/, (_) => _.toUpperCase());
        return o(a(p || "Alert"), S.red, !0);
      }
      return jn.has(u) ? o(a("Open"), S.amber) : qn.has(u) ? o(a(u === "occupancy" ? "Occupied" : "Motion"), S.cyan) : o(a(u === "running" ? "Running" : "Active"), S.cyan);
    }
    if (i === "water_heater") {
      const u = e.attributes.current_temperature, _ = u != null && u !== "" && !Number.isNaN(Number(u)) ? `${s || "Boiler"}: ${Math.round(Number(u))}°C` : a(n === "off" ? "Off" : l);
      return n !== "off" ? o(_, S.cyan) : r(_);
    }
    return i === "media_player" ? n === "playing" || n === "buffering" ? o(a(l), S.blue) : r(a(n === "paused" ? "Paused" : l)) : i === "fan" ? n === "on" ? o(a("On"), S.cyan) : r(a("Off")) : i === "cover" ? n === "open" || n === "opening" || n === "closing" ? o(a(l), S.blue) : r(a(n === "closed" ? "Closed" : l)) : i === "vacuum" ? n === "error" ? o(a("Error"), S.red, !0) : n === "cleaning" || n === "returning" ? o(a(l), S.cyan) : r(a(l)) : i === "switch" || i === "input_boolean" ? n === "on" ? o(a("On"), S.amber) : r(a("Off")) : Oa.has(n) ? o(a(l), S.amber) : r(a(l));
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
    const s = t.badges.map((l) => l.entity).filter((l) => l !== i), a = s.map((l) => this._describeEntityStatus(l)).filter((l) => !!l);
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
    return e;
  }
  _getMetricsText(t) {
    var o, l, h, m;
    const e = [], i = t.temperatureEntity, n = t.humidityEntity, s = i ? this.hass.states[i] : void 0, a = s ? Number(s.state) : NaN;
    if (!Number.isNaN(a)) {
      const u = ((o = s == null ? void 0 : s.attributes) == null ? void 0 : o.unit_of_measurement) || ((h = (l = this.hass.config) == null ? void 0 : l.unit_system) == null ? void 0 : h.temperature) || "°C";
      e.push(`${a.toFixed(1)}${u}`);
    }
    const r = n ? Number((m = this.hass.states[n]) == null ? void 0 : m.state) : NaN;
    return Number.isNaN(r) || e.push(`${Math.round(r)}%`), e.join(" · ");
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const t = this._resolveAreaData(), e = this._config.layout === "horizontal", i = this._getStatusVisual(t), n = this._getMetricsText(t), s = this._config.secondary_info, a = t.badges.map((P) => P.entity), r = i.entityId || t.statusEntity || t.temperatureEntity || t.humidityEntity || a[0], o = r ? this.hass.states[r] : void 0, l = s === "last-changed" || s === "last-updated" || s === "none", h = s === "last-changed" || s === "last-updated", m = l ? Yt(o, s, i.label) : i.label, u = s === "none" ? "" : n, p = [
      t.temperatureEntity,
      t.humidityEntity,
      t.statusEntity
    ].filter((P) => !!P), _ = p.length > 0 ? p : a, v = _.length > 0 && _.every((P) => {
      const z = this.hass.states[P];
      return !z || z.state === "unavailable";
    }), b = i.bg || "var(--mm-icon-bg)", k = i.color || "var(--mm-icon-color)", y = s === "none" ? "" : [u, m].filter(Boolean).join(" · "), $ = w(this._config.icon_tap_action), x = this._hasCardAction(), C = d`
      <div
        class="icon-circle ${$ ? "interactive" : ""}"
        role=${$ ? "button" : g}
        tabindex=${$ ? "0" : g}
        aria-label=${$ ? `${t.name} icon action` : g}
        style="background:${b};color:${k};${i.color ? `box-shadow:0 0 14px ${i.bg};` : ""}"
        @pointerdown=${$ ? (P) => P.stopPropagation() : g}
        @click=${this._onIconClick}
        @keydown=${$ ? (P) => {
      (P.key === "Enter" || P.key === " ") && (P.preventDefault(), this._onIconClick(P));
    } : g}
      >
        <ha-icon .icon=${t.icon}></ha-icon>
      </div>
    `, R = this._renderBadges(t), L = !!this._config.show_sparkline, O = L ? this._resolveSparkEntityId(this._config, t) : void 0, j = O ? this.hass.states[O] : void 0, A = re(j);
    let M = "";
    if (L && !A && this._sparkline.points.length >= 2) {
      const P = Math.min(...this._sparkline.points), z = Math.max(...this._sparkline.points);
      M = P === z ? "M 0 20 L 200 20" : Ys(this._sparkline.points, 200, 40, 5);
    }
    const F = this._resolveSparkColor(j, i.color), G = L && !!O && !A && this._sparkline.loading && !M;
    return d`
      <div
        class="card ${e ? "horizontal" : ""} ${x ? "interactive" : ""} ${v ? "unavailable" : ""} ${this._feedback.stateClass}"
        role=${x ? "button" : g}
        tabindex=${x ? "0" : g}
        @pointerdown=${this._gesture.onPointerDown}
        @pointermove=${this._gesture.onPointerMove}
        @pointerup=${this._gesture.onPointerUp}
        @pointercancel=${this._gesture.onPointerCancel}
        @click=${this._gesture.onClick}
        @contextmenu=${this._gesture.onContextMenu}
        @keydown=${this._gesture.onKeyDown}
      >
        ${this._feedback.renderConfirm()}
        ${M ? this._renderSparkBg(M, F) : G ? d`<div class="spark-bg-skeleton mm-shimmer" aria-hidden="true"></div>` : ""}
        ${e ? C : d`<div class="top-row">${C}${R}</div>`}

        <div class="meta">
          <div class="name" title=${t.name}>${t.name}</div>
          ${e ? d`${y ? d`<div class="metrics" title=${y}>${y}</div>` : ""}` : d`
                <div
                  class="metrics ${u ? "" : "empty"}"
                  aria-hidden=${u ? g : "true"}
                >
                  ${u || " "}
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

        ${e ? R : ""}
        ${e ? d`<div class="chevron">›</div>` : ""}
      </div>
    `;
  }
};
wi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, wi.styles = [
  Pt,
  ut`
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
let mn = wi;
const ci = Nt({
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
}), li = Dt({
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
}), ms = [
  "area_id",
  "name",
  "icon",
  "layout",
  "navigation_path",
  "status_entity"
], La = [
  { name: "area_id", selector: { area: {} } },
  { name: "name", selector: { text: {} } },
  H(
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
], us = [
  H(
    { name: "entity", selector: { entity: {} } },
    { name: "icon", selector: { icon: {} } }
  ),
  { name: "show_when_inactive", selector: { boolean: {} } }
], ps = [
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
], Ia = [
  W("Sensors & Sparkline", "mdi:chart-line", [
    H(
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
    H(
      { name: "sparkline_hours", selector: { number: { min: 1, max: 72, mode: "box" } } },
      {
        name: "sparkline_color",
        selector: {
          select: {
            options: ie,
            custom_value: !0,
            mode: "dropdown"
          }
        }
      }
    )
  ]),
  W("Badge Behavior & Display", "mdi:palette-outline", [
    { name: "include_badges_in_status", selector: { boolean: {} } },
    { name: "active_only_badges", selector: { boolean: {} } },
    { name: "exclude_entities", selector: { entity: { multiple: !0 } } },
    {
      name: "secondary_info",
      selector: {
        select: {
          options: te,
          mode: "dropdown"
        }
      }
    }
  ]),
  Rt([{ name: "icon_tap_action", selector: { ui_action: {} } }])
], xi = class xi extends ft {
  constructor() {
    super(), this._pendingRows = [], this._badgesExpanded = !1;
  }
  setConfig(t) {
    this._config = { ...t };
  }
  _emitConfig(t) {
    this._config = t, Ws(this, t);
  }
  _getSavedBadges() {
    var t;
    return (((t = this._config) == null ? void 0 : t.badges) ?? []).map(Zs).filter((e) => !!e);
  }
  _emitBadges(t) {
    const e = { ...this._config };
    t.length === 0 ? delete e.badges : e.badges = t.map(Da), this._emitConfig(e);
  }
  _pickFormData(t) {
    var i;
    const e = {};
    for (const n of t)
      n === "include_badges_in_status" && this._config[n] === void 0 ? e[n] = !0 : n === "show_sparkline" && this._config[n] === void 0 ? e[n] = !1 : n === "active_only_badges" && this._config[n] === void 0 ? e[n] = !!((i = this._config.area_id) != null && i.trim()) : n === "sparkline_hours" && this._config[n] === void 0 ? e[n] = 12 : this._config[n] !== void 0 && (e[n] = this._config[n]);
    return e;
  }
  _handleSectionChanged(t, e) {
    var s, a;
    e.stopPropagation();
    const i = ((s = e.detail) == null ? void 0 : s.value) ?? {}, n = { ...this._config };
    for (const r of t) {
      const o = i[r];
      if (r === "name") {
        const l = typeof o == "string" ? o : "", h = !!((a = typeof i.area_id == "string" ? i.area_id : n.area_id) != null && a.trim());
        !l.trim() && h ? delete n.name : n.name = l;
      } else o == null || o === "" || Array.isArray(o) && o.length === 0 ? delete n[r] : n[r] = o;
    }
    this._emitConfig(n);
  }
  _onSavedBadgeChanged(t, e) {
    var r, o;
    e.stopPropagation();
    const i = ((r = e.detail) == null ? void 0 : r.value) ?? {}, n = typeof i.entity == "string" ? i.entity.trim() : "", s = typeof i.icon == "string" ? i.icon.trim() : "", a = this._getSavedBadges();
    if (!n)
      a.splice(t, 1);
    else {
      const l = i.show_when_inactive !== void 0 ? i.show_when_inactive === !0 : ((o = a[t]) == null ? void 0 : o.show_when_inactive) === !0, h = { entity: n };
      s && (h.icon = s), l && (h.show_when_inactive = !0), a[t] = h;
    }
    this._emitBadges(a);
  }
  _moveSavedBadge(t, e) {
    const i = this._getSavedBadges(), n = t + e;
    if (n < 0 || n >= i.length) return;
    const s = [...i];
    [s[t], s[n]] = [s[n], s[t]], this._emitBadges(s);
  }
  _removeSavedBadge(t) {
    const e = this._getSavedBadges();
    e.splice(t, 1), this._emitBadges(e);
  }
  _onPendingBadgeChanged(t, e) {
    var r;
    e.stopPropagation();
    const i = ((r = e.detail) == null ? void 0 : r.value) ?? {}, n = typeof i.entity == "string" ? i.entity.trim() : "", s = typeof i.icon == "string" ? i.icon.trim() : "", a = i.show_when_inactive === !0;
    if (n) {
      const o = this._pendingRows.filter((m, u) => u !== t);
      this._pendingRows = o;
      const l = this._getSavedBadges(), h = { entity: n };
      s && (h.icon = s), a && (h.show_when_inactive = !0), l.push(h), this._emitBadges(l);
    } else
      this._pendingRows = this._pendingRows.map(
        (o, l) => l === t ? {
          entity: "",
          ...s ? { icon: s } : {},
          ...a ? { show_when_inactive: !0 } : {}
        } : o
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
          .data=${this._pickFormData(ms)}
          .schema=${La}
          .computeLabel=${ci}
          .computeHelper=${li}
          @value-changed=${(i) => this._handleSectionChanged(ms, i)}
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
                          .schema=${us}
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
                          .schema=${us}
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
              ` : g}
        </div>

        <ha-form
          .hass=${this.hass}
          .data=${this._pickFormData(ps)}
          .schema=${Ia}
          .computeLabel=${ci}
          .computeHelper=${li}
          @value-changed=${(i) => this._handleSectionChanged(ps, i)}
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
}, xi.styles = ut`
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
let un = xi;
yt("matte-room-card-editor", un);
yt("matte-room-card", mn);
const ai = ut`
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
`, Qs = ut`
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
`, ke = ut`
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
`, _e = ut`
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
`, Ba = [15, 30, 60, 120];
function Tt(c) {
  if (typeof c != "string") return;
  const t = c.trim();
  return t.length > 0 ? t : void 0;
}
function Ft(c, t) {
  return !!(t && (c != null && c.states) && Object.prototype.hasOwnProperty.call(c.states, t) && c.states[t]);
}
function Ae(c) {
  const t = c.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") || "entity", e = `matte_schedule_${t}`;
  return {
    slug: t,
    timerId: e,
    timerEntityId: `timer.${e}`,
    automationId: `matte_schedule_${t}`
  };
}
function _s(c) {
  var t;
  return !!(c && typeof c.callApi == "function" && typeof c.callWS == "function" && ((t = c.user) == null ? void 0 : t.is_admin) !== !1);
}
function fs(c, t, e) {
  if (!c || typeof c != "string") return !0;
  const i = c.trim().match(/^(\d+)\.(\d+)/);
  if (!i) return !0;
  const n = Number(i[1]), s = Number(i[2]);
  return n > t || n === t && s >= e;
}
function Fa(c) {
  const { timerEntityId: t, targetEntityId: e, aliasName: i, steps: n, haVersion: s } = c, a = fs(s, 2026, 5), r = fs(s, 2024, 10), o = a ? {
    trigger: "timer.finished",
    target: { entity_id: t }
  } : r ? {
    trigger: "event",
    event_type: "timer.finished",
    event_data: { entity_id: t }
  } : {
    platform: "event",
    event_type: "timer.finished",
    event_data: { entity_id: t }
  }, l = n.map((m) => {
    const u = { action: m.action };
    return m.target && Object.keys(m.target).length > 0 && (u.target = m.target), m.data && Object.keys(m.data).length > 0 && (u.data = m.data), u;
  }), h = {
    alias: `Matte Schedule: ${i || e}`,
    description: `Managed by Matte Minimal Cards for ${e}`,
    mode: "restart"
  };
  return r ? {
    ...h,
    triggers: [o],
    conditions: [],
    actions: l
  } : {
    ...h,
    trigger: [o],
    condition: [],
    action: l
  };
}
async function Ua(c, t) {
  const { timerId: e, timerEntityId: i } = Ae(t);
  if (Ft(c, i))
    return i;
  try {
    const s = await c.callWS({ type: "timer/list" });
    if (Array.isArray(s) && s.some((a) => (a == null ? void 0 : a.id) === e))
      return i;
  } catch {
  }
  const n = await c.callWS({
    type: "timer/create",
    name: e,
    icon: "mdi:timer-outline",
    restore: !0
  });
  return n != null && n.id ? `timer.${n.id}` : i;
}
async function gs(c, t) {
  for (const e of t) {
    const i = e.action.indexOf(".");
    if (i <= 0) continue;
    const n = e.action.slice(0, i), s = e.action.slice(i + 1);
    await c.callService(n, s, e.data ?? {}, e.target);
  }
}
function He(c, t) {
  const e = Tt(t);
  return Ft(c, e) ? e : null;
}
function yi(c) {
  const t = Number.isFinite(c) ? c : 0, e = Math.max(1, Math.round(t * 60)), i = Math.floor(e / 3600), n = Math.floor(e % 3600 / 60), s = e % 60;
  return [i, n, s].map((a) => String(a).padStart(2, "0")).join(":");
}
function Ka(c) {
  return !!(Tt(c.timer_entity) || Tt(c.mode_helper) || Tt(c.temp_helper) || Tt(c.fan_helper) || Tt(c.script_entity));
}
function pn(c, t, e) {
  const i = Tt(c.script_entity), n = Tt(c.timer_entity);
  if (i) {
    const l = { mode: "script", scriptEntity: i };
    return n && (l.timerEntity = n), l;
  }
  const s = Tt(c.mode_helper), a = Tt(c.temp_helper), r = Tt(c.fan_helper);
  if (n || s || a || r) {
    const l = { mode: "explicit" };
    return n && (l.timerEntity = n), s && (l.modeHelper = s), a && (l.tempHelper = a), r && (l.fanHelper = r), l;
  }
  const o = Tt(e);
  if (o && (t != null && t.states)) {
    const l = `timer.${o}_ac_delay`, h = `input_select.${o}_ac_queued_mode`, m = `input_number.${o}_ac_queued_temp`, u = `input_select.${o}_ac_queued_fan`, p = { mode: "legacy", legacyZone: o };
    let _ = !1;
    if (Ft(t, l) && (p.timerEntity = l, _ = !0), Ft(t, h) && (p.modeHelper = h, _ = !0), Ft(t, m) && (p.tempHelper = m, _ = !0), Ft(t, u) && (p.fanHelper = u, _ = !0), _) return p;
  }
  return { mode: "none" };
}
function Re() {
  return {
    name: "timer_entity",
    selector: { entity: { domain: "timer" } }
  };
}
function ja(c) {
  return c.replace(/_/g, " ").replace(/\b\w/g, (t) => t.toUpperCase());
}
function Js(c) {
  const t = Math.max(0, Math.ceil(c / 1e3));
  if (t < 60) return `${t}s`;
  const e = Math.ceil(t / 60);
  if (e < 60) return `${e}m`;
  const i = Math.floor(e / 60), n = e % 60;
  return n > 0 ? `${i}h${n}m` : `${i}h`;
}
function Fe(c) {
  var e;
  if (!c || c.state !== "active") return null;
  const t = (e = c.attributes) == null ? void 0 : e.finishes_at;
  if (typeof t == "string" && t) {
    const i = Date.parse(t);
    if (!Number.isNaN(i)) {
      const n = i - Date.now();
      return n > 0 ? Js(n) : "0s";
    }
  }
  return "active";
}
class fe {
  constructor(t) {
    this._host = t, this.open = !1, this.minutes = 30, this.action = "turn_off", this.mode = "", this.level = 100, this.temperature = 21, this.active = null, this._timeoutId = null, this._tickId = null, this._haTimerActive = !1, this._inDialogSubmit = !1, this._dialogSubmitPromise = void 0, this.cancelActive = (e, i, n, s) => {
      const a = Tt(i);
      let r = null;
      if (Ft(e, a))
        r = a;
      else if (Tt(s)) {
        const { timerEntityId: o } = Ae(s);
        Ft(e, o) && Fe(e.states[o]) && (r = o);
      }
      if (r) {
        if (n)
          n.callService(e, "timer", "cancel", {}, "warning", {
            entity_id: r
          });
        else
          try {
            const o = e.callService(
              "timer",
              "cancel",
              {},
              { entity_id: r }
            );
            o && typeof o.catch == "function" && o.catch(() => this._host.requestUpdate());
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
  openDialog(t) {
    t.minutes !== void 0 && (this.minutes = t.minutes), t.action !== void 0 && (this.action = t.action), t.mode !== void 0 && (this.mode = t.mode), t.level !== void 0 && (this.level = t.level), t.temperature !== void 0 && (this.temperature = t.temperature), this.open = !0, this._host.requestUpdate();
  }
  closeDialog() {
    this.open = !1, this._host.requestUpdate();
  }
  syncSelects(t) {
    if (!this.open || !t) return;
    const e = t.querySelector('select[name="schedule_action"]');
    e && e.value !== this.action && (e.value = this.action);
    const i = t.querySelector('select[name="schedule_mode"]');
    i && i.value !== this.mode && (i.value = this.mode);
  }
  _resolveActiveHaTimerId(t, e, i) {
    const n = Tt(e);
    if (Ft(t, n))
      return n;
    const s = Tt(i);
    if (s) {
      const { timerEntityId: a } = Ae(s);
      if (Ft(t, a))
        return a;
    }
    return null;
  }
  /** Keeps a 1s UI tick interval running while an HA timer or local browser timer is active and the host is connected. */
  syncHaTimer(t, e, i) {
    const n = this._resolveActiveHaTimerId(t, e, i), s = !!(n && Fe(t.states[n]));
    this._haTimerActive = s, (s || !!this.active) && this._host.isConnected ? this._tickId === null && (this._tickId = window.setInterval(() => {
      !this._haTimerActive && (!this.active || Date.now() >= this.active.expiresAt) && this._tickId !== null && (window.clearInterval(this._tickId), this._tickId = null), this._host.requestUpdate();
    }, 1e3)) : this._tickId !== null && (window.clearInterval(this._tickId), this._tickId = null);
  }
  /** Returns remaining countdown from an HA timer entity (explicit or auto-managed) when active, else from the local browser timer. */
  getRemaining(t, e, i) {
    const n = Tt(e);
    if (Ft(t, n))
      return Fe(t.states[n]);
    const s = Tt(i);
    if (s) {
      const { timerEntityId: a } = Ae(s);
      if (Ft(t, a)) {
        const r = Fe(t.states[a]);
        if (r) return r;
      }
    }
    return this.active ? Js(this.active.expiresAt - Date.now()) : null;
  }
  /** Starts a native HA `timer.*` entity via `timer.start` with `HH:MM:SS` duration and `target: { entity_id }`. */
  startHaTimer(t, e, i, n, s) {
    this.clear();
    const a = Math.min(480, Math.max(1, Math.round(Number(i)) || 30)), r = yi(a), o = () => {
      const l = t.callService(
        "timer",
        "start",
        { duration: r },
        { entity_id: e }
      );
      return l && typeof l.then == "function" ? l.then(
        () => {
          this.closeDialog(), s == null || s();
        },
        (h) => {
          throw this._host.requestUpdate(), h;
        }
      ) : (this.closeDialog(), s == null || s(), l);
    };
    if (this._inDialogSubmit) {
      this._dialogSubmitPromise = o();
      return;
    }
    n.run(o);
  }
  /**
   * Schedules a delayed action using Home Assistant's built-in backend (`timer/create` + `config/automation/config` + `timer.start`)
   * when supported, gracefully falling back to the in-browser timer if unavailable or unauthorized.
   */
  scheduleWithBackend(t) {
    const { hass: e, targetEntityId: i, aliasName: n, minutes: s, label: a, steps: r, feedback: o, onSuccess: l } = t;
    this.clear();
    const h = Math.min(480, Math.max(1, Math.round(Number(s)) || 30)), m = yi(h);
    if (!_s(e)) {
      this.scheduleDelayed(
        h,
        a,
        o,
        () => gs(e, r),
        l
      );
      return;
    }
    const u = async () => {
      var b, k, y;
      let p;
      const { automationId: _ } = Ae(i);
      try {
        p = await Ua(e, i);
        const $ = Fa({
          automationId: _,
          timerEntityId: p,
          targetEntityId: i,
          aliasName: n,
          steps: r,
          haVersion: (b = e.config) == null ? void 0 : b.version
        });
        await e.callApi("POST", `config/automation/config/${_}`, $);
      } catch {
        this.scheduleDelayed(
          h,
          a,
          o,
          () => gs(e, r),
          l
        );
        return;
      }
      const v = `automation.${_}`;
      ((y = (k = e.states) == null ? void 0 : k[v]) == null ? void 0 : y.state) === "off" && await e.callService("automation", "turn_on", {}, { entity_id: v }), await e.callService("timer", "start", { duration: m }, { entity_id: p }), this.closeDialog(), l == null || l();
    };
    if (this._inDialogSubmit) {
      this._dialogSubmitPromise = u();
      return;
    }
    o.run(u);
  }
  scheduleDelayed(t, e, i, n, s) {
    this.clear();
    const r = Math.min(480, Math.max(1, Math.round(Number(t)) || 30)) * 6e4;
    this.active = {
      expiresAt: Date.now() + r,
      label: e
    }, this._timeoutId = window.setTimeout(() => {
      this.clear(), i.run(n), this._host.requestUpdate();
    }, r), this._tickId = window.setInterval(() => {
      !this._haTimerActive && (!this.active || Date.now() >= this.active.expiresAt) && this._tickId !== null && (window.clearInterval(this._tickId), this._tickId = null), this._host.requestUpdate();
    }, 1e3), this.closeDialog(), s == null || s();
  }
  renderButton(t) {
    const e = this.getRemaining(
      t.hass,
      t.timerEntity,
      t.targetEntityId
    ), i = e ? `Timer active (${e} remaining)` : t.title || "Schedule action", n = d`
      <button
        type="button"
        class="schedule-btn ${e ? "active" : ""}"
        ?disabled=${!!t.disabled}
        aria-label=${i}
        title=${i}
        @pointerdown=${(s) => s.stopPropagation()}
        @pointerup=${(s) => s.stopPropagation()}
        @contextmenu=${(s) => s.stopPropagation()}
        @keydown=${(s) => s.stopPropagation()}
        @click=${(s) => {
      s.stopPropagation(), t.disabled || t.onOpen();
    }}
      >
        <ha-icon .icon=${e ? "mdi:timer" : "mdi:timer-outline"}></ha-icon>
        ${e ? d`<span>${e}</span>` : g}
      </button>
    `;
    return e ? d`
      <span class="schedule-control">
        ${n}
        <button
          type="button"
          class="schedule-quick-cancel"
          ?disabled=${!!t.disabled}
          aria-label="Cancel timer"
          title="Cancel timer"
          @pointerdown=${(s) => s.stopPropagation()}
          @pointerup=${(s) => s.stopPropagation()}
          @contextmenu=${(s) => s.stopPropagation()}
          @keydown=${(s) => s.stopPropagation()}
          @click=${(s) => {
      s.stopPropagation(), t.disabled || this.cancelActive(
        t.hass,
        t.timerEntity,
        t.feedback,
        t.targetEntityId
      );
    }}
        >
          <ha-icon .icon=${"mdi:close"}></ha-icon>
        </button>
      </span>
    ` : n;
  }
  renderDialog(t) {
    var $;
    if (!this.open) return g;
    const e = Tt(t.timerEntity), i = Ft(t.hass, e) && !t.alwaysShowControls, n = Tt(t.targetEntityId) || (($ = t.entity) == null ? void 0 : $.entity_id), s = n ? Ae(n) : null, a = !!(s && Ft(t.hass, s.timerEntityId)), r = !!(!i && n && _s(t.hass)), o = i ? [] : t.actions || [], l = t.modes || [], h = !i && !!t.levelLabel && (!t.showLevelForActions || t.showLevelForActions.includes(this.action)), m = !i && !!t.modeLabel && l.length > 0 && (!t.showModeForActions || t.showModeForActions.includes(this.action)), u = !i && !!t.tempLabel && (!t.showTempForActions || t.showTempForActions.includes(this.action)), p = this.getRemaining(t.hass, e, n), _ = Ft(t.hass, e) ? e : a && s && Fe(t.hass.states[s.timerEntityId]) ? s.timerEntityId : null, v = t.title || "Schedule Action", b = () => {
      var x;
      this.closeDialog(), (x = t.onClose) == null || x.call(t);
    }, k = i ? "ha" : r ? "ha-backend" : "browser", y = t.customHint ?? (i ? `Starts ${e} for cross-device countdowns. Configure an HA automation on timer.finished to execute the action.` : r ? "Synced via Home Assistant timer & automation (persists across reloads & devices)." : "Countdown runs in this browser tab only. Configure a Timer Entity or use an admin account for persistent cross-device countdowns.");
    return d`
      <div
        class="schedule-dialog-overlay"
        @pointerdown=${(x) => x.stopPropagation()}
        @click=${(x) => {
      x.stopPropagation(), b();
    }}
      >
        <div
          class="schedule-dialog"
          role="dialog"
          aria-modal="true"
          aria-label=${v}
          @click=${(x) => x.stopPropagation()}
          @keydown=${(x) => {
      x.stopPropagation(), x.key === "Escape" && b();
    }}
        >
          <div class="schedule-dialog-header">
            <h2 class="schedule-dialog-title">${v}</h2>
            <button
              type="button"
              class="schedule-dialog-close"
              aria-label="Close"
              @click=${b}
            >
              <ha-icon .icon=${"mdi:close"}></ha-icon>
            </button>
          </div>

          ${p && (_ || this.active) ? d`
                <div class="schedule-active-banner" role="status">
                  <span>
                    Active:
                    ${_ || this.active.label}
                    in ${p}
                  </span>
                  <button
                    type="button"
                    class="schedule-cancel-link"
                    @click=${() => this.cancelActive(
      t.hass,
      e,
      t.feedback,
      n
    )}
                  >
                    Cancel Timer
                  </button>
                </div>
              ` : g}

          ${t.legacyZoneInput ? d`
                <div class="schedule-form-group">
                  <label class="schedule-form-label">Zone</label>
                  <input
                    type="text"
                    class="schedule-form-input"
                    .value=${t.legacyZoneInput.value}
                    @input=${(x) => t.legacyZoneInput.onInput(x.target.value)}
                    placeholder="e.g., living_room"
                  />
                  <div class="schedule-form-hint">Enter zone slug matching your helper names</div>
                </div>
              ` : g}

          <div class="schedule-form-group">
            <label class="schedule-form-label">Delay (minutes)</label>
            <input
              type="number"
              class="schedule-form-input"
              name="schedule_minutes"
              .value=${String(this.minutes)}
              @input=${(x) => {
      const C = parseFloat(x.target.value);
      this.minutes = Number.isNaN(C) ? 30 : C, this._host.requestUpdate();
    }}
              min="1"
              max="480"
            />
            <div class="schedule-presets">
              ${Ba.map(
      (x) => d`
                  <button
                    type="button"
                    class="schedule-preset-btn ${this.minutes === x ? "active" : ""}"
                    @click=${() => {
        this.minutes = x, this._host.requestUpdate();
      }}
                  >
                    ${x >= 60 ? `${x / 60}h` : `${x}m`}
                  </button>
                `
    )}
            </div>
          </div>

          ${o.length > 0 ? d`
                <div class="schedule-form-group">
                  <label class="schedule-form-label">${t.actionLabel || "Action"}</label>
                  <select
                    class="schedule-form-select"
                    name="schedule_action"
                    @change=${(x) => {
      this.action = x.target.value, this._host.requestUpdate();
    }}
                  >
                    ${o.map(
      (x) => d`
                        <option value=${x.value} .selected=${this.action === x.value}>
                          ${x.label}
                        </option>
                      `
    )}
                  </select>
                </div>
              ` : g}

          ${m ? d`
                <div class="schedule-form-group">
                  <label class="schedule-form-label">${t.modeLabel}</label>
                  <select
                    class="schedule-form-select"
                    name="schedule_mode"
                    @change=${(x) => {
      this.mode = x.target.value, this._host.requestUpdate();
    }}
                  >
                    ${l.map(
      (x) => d`
                        <option value=${x} .selected=${this.mode === x}>
                          ${ja(x)}
                        </option>
                      `
    )}
                  </select>
                </div>
              ` : g}

          ${u ? d`
                <div class="schedule-form-group">
                  <label class="schedule-form-label">${t.tempLabel}</label>
                  <input
                    type="number"
                    class="schedule-form-input"
                    name="schedule_temperature"
                    .value=${String(this.temperature)}
                    @input=${(x) => {
      const C = parseFloat(x.target.value);
      Number.isNaN(C) || (this.temperature = C, this._host.requestUpdate());
    }}
                    min=${t.tempMin ?? 16}
                    max=${t.tempMax ?? 30}
                    step=${t.tempStep ?? 0.5}
                  />
                </div>
              ` : g}

          ${h ? d`
                <div class="schedule-form-group">
                  <label class="schedule-form-label">${t.levelLabel}</label>
                  <input
                    type="number"
                    class="schedule-form-input"
                    name="schedule_level"
                    .value=${String(this.level)}
                    @input=${(x) => {
      const C = parseFloat(x.target.value);
      Number.isNaN(C) || (this.level = C, this._host.requestUpdate());
    }}
                    min=${t.levelMin ?? 0}
                    max=${t.levelMax ?? 100}
                    step=${t.levelStep ?? 1}
                  />
                </div>
              ` : g}

          <div class="schedule-form-hint" data-timer-mode=${k}>
            ${y}
          </div>

          <div class="action-buttons">
            <button
              type="button"
              class="schedule-btn-primary"
              ?disabled=${t.feedback.isInFlight || !!t.submitDisabled}
              @click=${() => {
      if (!(t.feedback.isInFlight || t.submitDisabled)) {
        this._inDialogSubmit = !0, this._dialogSubmitPromise = void 0;
        try {
          const x = t.onSubmit({
            minutes: Math.min(480, Math.max(1, Math.round(Number(this.minutes)) || 30)),
            action: this.action,
            mode: this.mode,
            level: this.level,
            temperature: this.temperature
          });
          t.feedback.track(this._dialogSubmitPromise ?? x);
        } catch {
          t.feedback.triggerError();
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
              @click=${b}
            >
              Close
            </button>
          </div>

          ${t.customError ? d`<div class="schedule-error" role="alert">${t.customError}</div>` : t.feedback.error ? d`<div class="schedule-error" role="alert">Failed to schedule action</div>` : g}
        </div>
      </div>
    `;
  }
}
function bs(c) {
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
const qa = /* @__PURE__ */ new Set([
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
]), Va = /* @__PURE__ */ new Set([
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
]), $i = class $i extends ft {
  constructor() {
    super(...arguments), this._ticker = new Jt(this), this._sparkline = new Xs(this), this._feedback = new Mt(this), this._schedule = new fe(this), this._optimistic = new De(this), this._gesture = new At({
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
      hasTap: () => w(this._effectiveTapAction()),
      hasHold: () => {
        var t;
        return w((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return w((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    });
  }
  _isEntityUnavailable() {
    var t, e, i;
    return re((i = (t = this.hass) == null ? void 0 : t.states) == null ? void 0 : i[((e = this._config) == null ? void 0 : e.entity) ?? ""]);
  }
  _effectiveTapAction() {
    if (!this._config) return;
    if (this._config.tap_action !== void 0) return this._config.tap_action;
    if (this._isEntityUnavailable()) return { action: "more-info" };
    const t = this._config.entity.split(".")[0];
    if (qa.has(t))
      return { action: "toggle" };
  }
  _executeTileAction(t) {
    if (!this.hass || !this._config || !w(t)) return;
    const e = this._config.entity, i = e.split(".")[0], n = i === "lock" ? "medium" : "light", s = (t == null ? void 0 : t.entity) || e;
    if (!((t == null ? void 0 : t.action) === "toggle" && s === e && !this._isEntityUnavailable() && Va.has(i))) {
      D(this, this.hass, t, e, n, this._feedback.actionCallbacks);
      return;
    }
    const r = this.hass.states[e], o = !!r && ["on", "playing", "unlocked", "open"].includes(r.state), l = !(this._optimistic.value ?? o), h = {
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
    t != null && t.confirmation || this._optimistic.set(l, r), D(this, this.hass, t, e, n, h);
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), this._ticker.sync((t = this._config) == null ? void 0 : t.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._schedule.clear(), this._optimistic.clear(), this._ticker.clear();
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
    var t, e;
    this._schedule.syncSelects(this.shadowRoot), this._schedule.syncHaTimer(this.hass, (t = this._config) == null ? void 0 : t.timer_entity, (e = this._config) == null ? void 0 : e.entity), !(!this.hass || !this._config || !this._config.show_sparkline) && this._sparkline.maybeFetch(
      this.hass,
      this._config.entity,
      this._config.sparkline_hours || 12
    );
  }
  getCardSize() {
    var t, e;
    return (t = this._config) != null && t.show_sparkline && ((e = this._config) == null ? void 0 : e.sparkline_layout) === "bottom" ? 2 : 1;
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
        H(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        W("Appearance", "mdi:palette-outline", [
          H(
            {
              name: "accent",
              selector: {
                select: {
                  options: ie,
                  mode: "dropdown"
                }
              }
            },
            { name: "auto_color", selector: { boolean: {} } }
          ),
          H(
            {
              name: "secondary_info",
              selector: {
                select: {
                  options: te,
                  mode: "dropdown"
                }
              }
            },
            { name: "show_schedule", selector: { boolean: {} } }
          ),
          Re()
        ]),
        W("Sparkline", "mdi:chart-line", [
          { name: "show_sparkline", selector: { boolean: {} } },
          H(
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
        Rt()
      ],
      computeLabel: Nt({
        sparkline_layout: "Sparkline Layout",
        show_schedule: "Show Schedule Button",
        timer_entity: "Timer Entity (Optional)"
      }),
      computeHelper: Dt({
        show_sparkline: "Displays a subtle history curve for numeric sensors.",
        sparkline_layout: "Right automatically falls back to Background on narrow tiles.",
        sparkline_hours: "History lookback window (1–72 hours).",
        timer_entity: "Optional native HA timer.* helper (enable restore: true and use a timer.finished automation for cross-device scheduling). Leave blank for browser fallback."
      })
    };
  }
  _renderSparkSvg(t, e, i) {
    const n = i === "background", s = `${t} L 200 40 L 0 40 Z`, a = n ? "0.24" : "0.28", r = n ? "1.75" : "1.9", o = n ? "0.52" : "0.92", l = n ? "" : `filter:drop-shadow(0 0 4px color-mix(in srgb, ${e} 45%, transparent));`;
    return d`
      <svg viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true">
        ${Je`
          <defs>
            <linearGradient id="mm-spark-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="${e}" stop-opacity="${a}"></stop>
              <stop offset="100%" stop-color="${e}" stop-opacity="0.02"></stop>
            </linearGradient>
          </defs>
          <path class="spark-area" d=${s} fill="url(#mm-spark-grad)"></path>
          <path
            class="spark-line"
            d=${t}
            fill="none"
            stroke=${e}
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
    const t = this.hass.states[this._config.entity];
    if (!t) return Wt(this._config.entity);
    const e = this._config.entity.split(".")[0], i = re(t), n = !i && ["on", "playing", "unlocked", "open"].includes(t.state), s = i ? !1 : this._optimistic.value ?? n, a = this._optimistic.value === null ? t.state : e === "lock" ? s ? "unlocked" : "locked" : e === "cover" ? s ? "open" : "closed" : s ? "on" : "off", r = e === "lock" ? a === "locked" ? "green" : "red" : this._config.accent || "amber", o = S[r] || S.amber, l = i ? !1 : e === "lock" ? !0 : s, h = e === "sensor" && !i ? si(
      t,
      this._config.thresholds,
      this._config.auto_color !== !1
    ) : null, m = (h == null ? void 0 : h.level) === "warning" || (h == null ? void 0 : h.level) === "critical", u = s ? cs(mt(o.hex, [245, 158, 11]), o.hex) : h && m ? cs(mt(h.hex, [245, 158, 11]), h.hex) : "", p = h ? `background:${h.bg};color:${h.hex};${m ? `box-shadow:0 0 12px ${h.bg};` : ""}` : l ? `background:${o.bg};color:${o.hex};${s ? `box-shadow:0 0 12px ${o.bg};` : ""}` : "", _ = !!this._config.show_sparkline, v = this._config.sparkline_layout || "background", b = _ && v === "bottom", k = _ && v === "background", y = _ && v === "right", $ = _ && !i && this._sparkline.points.length >= 2 ? Ys(this._sparkline.points, 200, 40, 5) : "", x = h ? h.hex : o.hex, C = _ && this._sparkline.loading && !i && !$, R = t.attributes.unit_of_measurement || "", L = i ? "Unavailable" : e === "scene" ? "Activate" : R ? `${a}${R}` : a, O = this._config.secondary_info, j = Yt(t, O, L), A = O === "last-changed" || O === "last-updated", M = this._config.name || t.attributes.friendly_name || this._config.entity, F = w(this._effectiveTapAction()) || w(this._config.hold_action) || w(this._config.double_tap_action), G = d`
      <div class="icon-circle" style=${p}>
        <ha-icon
          .icon=${this._config.icon || t.attributes.icon || "mdi:lightbulb"}
        ></ha-icon>
      </div>
      <div class="text">
        <div class="name" title=${M}>${M}</div>
        ${j ? d`<div
              class="state"
              title=${j}
              style=${`${s ? `color:${B(o.hex)};` : ""}${A ? "text-transform:none;" : ""}`}
            >
              ${j}
            </div>` : ""}
      </div>
    `;
    return d`
      <div
        class="tile ${b ? "spark-bottom" : ""} ${y ? "spark-right" : ""} ${F ? "interactive" : ""} ${i ? "unavailable" : ""} ${this._feedback.stateClass}"
        role=${F ? "button" : g}
        tabindex=${F ? "0" : g}
        aria-label=${`${M}: ${j || L}`}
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
              <div class="tile-header">${G}</div>
              ${$ ? d`<div class="spark-bottom-wrap">
                    ${this._renderSparkSvg($, x, "bottom")}
                  </div>` : C ? d`<div class="spark-bottom-skeleton mm-shimmer" aria-hidden="true"></div>` : ""}
            ` : d`
              ${k ? $ ? d`<div class="spark-bg">
                      ${this._renderSparkSvg($, x, "background")}
                    </div>` : C ? d`<div class="spark-bg-skeleton mm-shimmer" aria-hidden="true"></div>` : "" : ""}
              ${G}
              ${y ? $ ? d`<div class="spark-inline">
                      ${this._renderSparkSvg($, x, "right")}
                    </div>` : C ? d`<div class="spark-inline-skeleton mm-shimmer" aria-hidden="true"></div>` : "" : ""}
            `}
        ${this._config.show_schedule && bs(e) ? this._schedule.renderButton({
      disabled: i,
      hass: this.hass,
      timerEntity: this._config.timer_entity,
      targetEntityId: this._config.entity,
      feedback: this._feedback,
      onOpen: () => this._schedule.openDialog({
        minutes: 30,
        action: s ? "turn_off" : "turn_on"
      })
    }) : g}
      </div>
      ${this._config.show_schedule && bs(e) ? this._schedule.renderDialog({
      hass: this.hass,
      entity: t,
      feedback: this._feedback,
      timerEntity: this._config.timer_entity,
      targetEntityId: this._config.entity,
      title: `Schedule ${M}`,
      actions: [
        { value: "turn_off", label: "Turn Off" },
        { value: "turn_on", label: "Turn On" },
        { value: "toggle", label: "Toggle" }
      ],
      onSubmit: ({ minutes: P, action: z }) => {
        const X = He(this.hass, this._config.timer_entity);
        if (X) {
          this._schedule.startHaTimer(this.hass, X, P, this._feedback);
          return;
        }
        const it = z === "turn_on" ? "Turn on" : z === "toggle" ? "Toggle" : "Turn off";
        this._schedule.scheduleWithBackend({
          hass: this.hass,
          targetEntityId: this._config.entity,
          aliasName: M,
          minutes: P,
          label: it,
          feedback: this._feedback,
          steps: [
            {
              action: `homeassistant.${z}`,
              target: { entity_id: this._config.entity }
            }
          ]
        });
      }
    }) : g}
    `;
  }
};
$i.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, $i.styles = [
  Pt,
  _e,
  ut`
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
let _n = $i;
yt("matte-control-tile", _n);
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
]), vs = /* @__PURE__ */ new Set([
  "light",
  "switch",
  "fan",
  "input_boolean",
  "climate",
  "water_heater",
  "media_player",
  "siren",
  "humidifier"
]), Ga = /* @__PURE__ */ new Set([
  "on",
  "running",
  "active",
  "heating",
  "cooling",
  "open",
  "detected"
]);
function ta(c) {
  const t = c.trim();
  if (!t) return "Unknown";
  const e = t.toLowerCase();
  if (e === "home") return "Home";
  if (e === "not_home") return "Away";
  if (e === "unknown") return "Unknown";
  const i = t.replace(/_/g, " ");
  return i.charAt(0).toUpperCase() + i.slice(1);
}
function pe(c) {
  const t = String(c.state ?? "").trim().toLowerCase();
  if (!t || t === "unavailable" || t === "unknown") return !1;
  switch (c.entity_id.split(".")[0]) {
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
      if (Ga.has(t)) return !0;
      const i = Number(t);
      return !Number.isNaN(i) && i > 0;
    }
    default:
      return t === "on" || t === "active" || t === "open" || t === "running";
  }
}
function ea(c, t = S.blue.hex) {
  if (c) {
    const e = c.trim().toLowerCase();
    return e in S ? S[e].hex : Z(mt(c, mt(t, [96, 165, 250])));
  }
  return t;
}
function St(c) {
  var s, a;
  const t = c.entity_id.split(".")[0], e = String(c.state ?? "").trim().toLowerCase(), i = String(((s = c.attributes) == null ? void 0 : s.device_class) ?? "").toLowerCase(), n = String(((a = c.attributes) == null ? void 0 : a.hvac_action) ?? "").toLowerCase();
  return t === "lock" && (e === "unlocked" || e === "jammed" || e === "unlocking") || t === "binary_sensor" && (Ki.has(i) || i === "battery") || t === "alarm_control_panel" && e === "triggered" || t === "vacuum" && e === "error" ? S.red.hex : t === "light" || t === "climate" && (e === "heat" || n === "heating") || t === "binary_sensor" && jn.has(i) || t === "alarm_control_panel" ? S.amber.hex : t === "water_heater" || t === "fan" || t === "cover" || t === "vacuum" || t === "binary_sensor" && (qn.has(i) || i === "running") ? S.cyan.hex : t === "person" && e === "home" ? S.green.hex : S.blue.hex;
}
function fn(c) {
  const t = mt(c, [96, 165, 250]);
  return `background:color-mix(in srgb, ${c} 16%, var(--mm-bg));border-color:${f(t, 0.48)};box-shadow:0 0 12px ${f(t, 0.22)};`;
}
function ia(c) {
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
function na(c, t) {
  var r, o, l, h, m, u, p;
  const e = String(t ?? "").trim(), i = e.toLowerCase(), n = i.replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
  if (!e || i === "unknown" || i === "unavailable")
    return "mdi:map-marker-question-outline";
  if (i === "home") {
    const _ = (l = (o = (r = c == null ? void 0 : c.states) == null ? void 0 : r["zone.home"]) == null ? void 0 : o.attributes) == null ? void 0 : l.icon;
    return typeof _ == "string" && _.trim() ? _.trim() : "mdi:home";
  }
  if (i === "not_home")
    return "mdi:home-export-outline";
  const s = c == null ? void 0 : c.states;
  if (s) {
    const _ = n ? s[`zone.${n}`] : void 0;
    if (typeof ((h = _ == null ? void 0 : _.attributes) == null ? void 0 : h.icon) == "string" && _.attributes.icon.trim())
      return _.attributes.icon.trim();
    for (const v of Object.values(s)) {
      if (!((m = v == null ? void 0 : v.entity_id) != null && m.startsWith("zone."))) continue;
      const b = v.entity_id.slice(5).toLowerCase();
      if (String(((u = v.attributes) == null ? void 0 : u.friendly_name) || "").trim().toLowerCase() === i || b === i || n && b === n) {
        const y = (p = v.attributes) == null ? void 0 : p.icon;
        if (typeof y == "string" && y.trim()) return y.trim();
      }
    }
  }
  const a = c == null ? void 0 : c.areas;
  if (a) {
    const _ = a[e] ?? (n ? a[n] : void 0);
    if (typeof (_ == null ? void 0 : _.icon) == "string" && _.icon.trim())
      return _.icon.trim();
    for (const v of Object.values(a)) {
      if (!v) continue;
      const b = String(v.area_id || "").toLowerCase();
      if ((String(v.name || "").trim().toLowerCase() === i || b === i || n && b === n) && typeof v.icon == "string" && v.icon.trim())
        return v.icon.trim();
    }
  }
  return "mdi:map-marker";
}
const nn = {
  light: {
    label: "Lights On",
    singular: "Light",
    plural: "Lights",
    icon: "mdi:lightbulb-group",
    color: S.amber.hex,
    match: (c) => c.entity_id.startsWith("light.") && c.state === "on"
  },
  door: {
    label: "Doors Open",
    singular: "Door",
    plural: "Doors",
    icon: "mdi:door-open",
    color: S.amber.hex,
    match: (c) => {
      var t;
      return c.entity_id.startsWith("binary_sensor.") && ["door", "garage_door", "opening"].includes(
        String(((t = c.attributes) == null ? void 0 : t.device_class) || "").toLowerCase()
      ) && c.state === "on";
    }
  },
  window: {
    label: "Windows Open",
    singular: "Window",
    plural: "Windows",
    icon: "mdi:window-open-variant",
    color: S.amber.hex,
    match: (c) => {
      var t;
      return c.entity_id.startsWith("binary_sensor.") && String(((t = c.attributes) == null ? void 0 : t.device_class) || "").toLowerCase() === "window" && c.state === "on";
    }
  },
  lock: {
    label: "Locks Unlocked",
    singular: "Unlocked",
    plural: "Unlocked",
    icon: "mdi:lock-open-variant",
    color: S.red.hex,
    match: (c) => c.entity_id.startsWith("lock.") && ["unlocked", "jammed", "unlocking"].includes(String(c.state).toLowerCase())
  },
  climate: {
    label: "Climate Active",
    singular: "Climate",
    plural: "Climate",
    icon: "mdi:thermostat",
    color: S.amber.hex,
    match: (c) => c.entity_id.startsWith("climate.") && pe(c)
  },
  cover: {
    label: "Covers Open",
    singular: "Open",
    plural: "Open",
    icon: "mdi:blinds-open",
    color: S.cyan.hex,
    match: (c) => c.entity_id.startsWith("cover.") && pe(c)
  },
  media_player: {
    label: "Media Playing",
    singular: "Playing",
    plural: "Playing",
    icon: "mdi:play-circle-outline",
    color: S.blue.hex,
    match: (c) => c.entity_id.startsWith("media_player.") && pe(c)
  },
  person: {
    label: "People Home",
    singular: "Home",
    plural: "Home",
    icon: "mdi:account-group",
    color: S.green.hex,
    match: (c) => c.entity_id.startsWith("person.") && String(c.state).toLowerCase() === "home"
  }
}, ki = class ki extends ft {
  constructor() {
    super(), this._gestures = /* @__PURE__ */ new Map(), this._countMeta = /* @__PURE__ */ new Map(), this._feedback = new Mt(this), this._expandedFoundInRender = !1, this._expandedCountKey = null;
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
              options: Object.keys(nn).map(
                (t) => ({ value: t, label: nn[t].label })
              )
            }
          }
        },
        W("Auto-Count Filtering", "mdi:filter-outline", [
          { name: "exclude_entities", selector: { entity: { multiple: !0 } } },
          { name: "include_groups", selector: { boolean: {} } }
        ]),
        W("Appearance", "mdi:palette-outline", [
          H(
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
        Rt()
      ],
      computeLabel: Nt({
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
      computeHelper: Dt({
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
    return na(this.hass, t);
  }
  _describe(t) {
    const e = t.entity_id.split(".")[0], i = String(t.attributes.device_class || "").toLowerCase(), n = t.attributes.friendly_name || t.entity_id, s = pe(t);
    if (e === "person")
      return {
        icon: this._resolvePersonLocationIcon(t.state),
        color: "var(--mm-icon-color)",
        text: n,
        sub: ta(t.state)
      };
    if (e === "lock") {
      const a = t.state === "locked";
      return {
        icon: a ? "mdi:lock" : "mdi:lock-open-variant",
        color: a ? S.green.hex : S.red.hex,
        text: a ? "Locked" : "Unlocked"
      };
    }
    if (e === "scene")
      return {
        icon: t.attributes.icon || "mdi:palette",
        color: S.amber.hex,
        text: n
      };
    if (e === "sensor") {
      const a = Number(t.state), r = t.attributes.unit_of_measurement || "";
      return i === "temperature" ? {
        icon: "mdi:thermometer",
        color: S.amber.hex,
        text: `${Number.isNaN(a) ? t.state : a.toFixed(1)}${r}`
      } : i === "humidity" ? {
        icon: "mdi:water",
        color: S.blue.hex,
        text: `${Number.isNaN(a) ? t.state : Math.round(a)}${r}`
      } : i === "carbon_dioxide" || t.entity_id.includes("co2") ? Number.isNaN(a) ? {
        icon: "mdi:molecule-co2",
        color: "var(--mm-icon-color)",
        text: `CO₂ ${t.state}`
      } : { icon: "mdi:molecule-co2", color: a < 800 ? S.green.hex : a < 1200 ? S.amber.hex : S.red.hex, text: `CO₂ ${Math.round(a)} ppm` } : i === "volatile_organic_compounds" || i === "volatile_organic_compounds_parts" || t.entity_id.includes("tvoc") ? Number.isNaN(a) ? {
        icon: "mdi:weather-windy",
        color: "var(--mm-icon-color)",
        text: `TVOC ${t.state}`
      } : { icon: "mdi:weather-windy", color: "#2DD4BF", text: `TVOC ${Math.round(a)}` } : {
        icon: t.attributes.icon || "mdi:gauge",
        color: "var(--mm-icon-color)",
        text: `${t.state} ${r}`.trim()
      };
    }
    return e === "binary_sensor" ? {
      icon: t.attributes.icon || ia(i),
      color: s ? St(t) : "var(--mm-icon-color)",
      text: n
    } : e === "climate" ? {
      icon: t.attributes.icon || "mdi:thermostat",
      color: s ? St(t) : "var(--mm-icon-color)",
      text: n
    } : e === "water_heater" ? {
      icon: t.attributes.icon || "mdi:water-boiler",
      color: s ? St(t) : "var(--mm-icon-color)",
      text: n
    } : e === "cover" ? {
      icon: t.attributes.icon || (s ? "mdi:blinds-open" : "mdi:blinds"),
      color: s ? St(t) : "var(--mm-icon-color)",
      text: n
    } : e === "media_player" ? {
      icon: t.attributes.icon || (s ? "mdi:play-circle-outline" : "mdi:television"),
      color: s ? St(t) : "var(--mm-icon-color)",
      text: n
    } : e === "alarm_control_panel" ? {
      icon: t.attributes.icon || (s ? "mdi:shield-alert" : "mdi:shield-check"),
      color: s ? St(t) : S.green.hex,
      text: n
    } : e === "vacuum" ? {
      icon: t.attributes.icon || "mdi:robot-vacuum",
      color: s ? St(t) : "var(--mm-icon-color)",
      text: n
    } : {
      icon: t.attributes.icon || "mdi:circle-medium",
      color: s ? St(t) : "var(--mm-icon-color)",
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
      const s = nn[n];
      if (!s) continue;
      const a = e.filter((m) => s.match(m));
      if (a.length === 0) continue;
      const r = a.length, o = `${r} ${r === 1 ? s.singular : s.plural}`, l = a.map((m) => m.attributes.friendly_name || m.entity_id).join(", ");
      let h = s.color;
      n === "climate" && a.every(
        (m) => {
          var u;
          return String(m.state).toLowerCase() === "cool" || String(((u = m.attributes) == null ? void 0 : u.hvac_action) || "").toLowerCase() === "cooling";
        }
      ) && (h = S.blue.hex), t.push({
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
      var p, _, v;
      let a;
      if (n.entities && n.entities.length > 0)
        a = n.entities.map((b) => this.hass.states[b]).filter((b) => !!b);
      else {
        const b = (p = n.domain) == null ? void 0 : p.trim().toLowerCase(), k = (_ = n.device_class) == null ? void 0 : _.trim().toLowerCase();
        a = e.filter((y) => {
          var $;
          return !(b && y.entity_id.split(".")[0] !== b || k && String((($ = y.attributes) == null ? void 0 : $.device_class) || "").toLowerCase() !== k);
        });
      }
      const r = n.state !== void 0 ? String(n.state).trim().toLowerCase() : void 0, o = a.filter(
        (b) => r !== void 0 ? String(b.state ?? "").trim().toLowerCase() === r : pe(b)
      );
      if (o.length === 0 && n.hide_when_zero !== !1) return;
      const l = o.length, h = n.name ? `${l} ${n.name}` : `${l} Active`, m = o.map((b) => b.attributes.friendly_name || b.entity_id).join(", "), u = o.length > 0 ? St(o[0]) : S.blue.hex;
      t.push({
        key: `custom:${s}`,
        icon: n.icon || "mdi:counter",
        color: ea(n.color, u),
        text: h,
        tooltip: o.length > 0 ? `${h}: ${m}` : h,
        count: l,
        highlighted: l > 0,
        firstEntityId: (v = o[0]) == null ? void 0 : v.entity_id,
        tapAction: n.tap_action,
        matches: o
      });
    }), t;
  }
  _getGesture(t) {
    let e = this._gestures.get(t);
    return e || (e = new At({
      onTap: () => {
        var i;
        !this.hass || !this._config || (w(this._config.tap_action) ? D(
          this,
          this.hass,
          this._config.tap_action,
          t,
          "light",
          this._feedback.actionCallbacks
        ) : ((i = this.hass.states[t]) == null ? void 0 : i.state) === "unavailable" && D(this, this.hass, { action: "more-info" }, t, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || !w(this._config.hold_action) || D(
          this,
          this.hass,
          this._config.hold_action,
          t,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || !w(this._config.double_tap_action) || D(
          this,
          this.hass,
          this._config.double_tap_action,
          t,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => {
        var i, n, s;
        return w((i = this._config) == null ? void 0 : i.tap_action) || ((s = (n = this.hass) == null ? void 0 : n.states[t]) == null ? void 0 : s.state) === "unavailable";
      },
      hasHold: () => {
        var i;
        return w((i = this._config) == null ? void 0 : i.hold_action);
      },
      hasDoubleTap: () => {
        var i;
        return w((i = this._config) == null ? void 0 : i.double_tap_action);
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
    return i || (i = new At({
      onTap: () => {
        if (!this.hass || !this._config) return;
        const n = this._countMeta.get(e), s = (n == null ? void 0 : n.tapAction) ?? this._config.tap_action;
        w(s) ? D(
          this,
          this.hass,
          s,
          n == null ? void 0 : n.entityId,
          "light",
          this._feedback.actionCallbacks
        ) : (s == null ? void 0 : s.action) !== "none" && n && n.matchCount > 0 && (I(this, "selection"), this._expandedCountKey = this._expandedCountKey === n.key ? null : n.key);
      },
      onHold: () => {
        if (!this.hass || !this._config || !w(this._config.hold_action)) return;
        const n = this._countMeta.get(e);
        D(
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
        const n = this._countMeta.get(e);
        D(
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
        const n = this._countMeta.get(e), s = (n == null ? void 0 : n.tapAction) ?? ((a = this._config) == null ? void 0 : a.tap_action);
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
    }), this._gestures.set(e, i)), i;
  }
  _handleDrawerEntityTap(t) {
    const e = t.entity_id.split(".")[0];
    en.has(e) ? (I(this, "light"), this._feedback.run(() => qs(this.hass, t.entity_id))) : (I(this, "light"), jt(this, t.entity_id));
  }
  _getBulkAction(t) {
    const e = t.filter(
      (s) => en.has(s.entity_id.split(".")[0])
    );
    if (e.length < 2) return null;
    const i = new Set(e.map((s) => s.entity_id.split(".")[0]));
    if (i.size === 1) {
      const s = [...i][0];
      if (s === "lock") {
        const a = e.filter((o) => o.state !== "locked");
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
        const a = e.filter((o) => o.state !== "closed");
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
        const a = e.filter((o) => o.state !== "closed");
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
        const a = e.filter((o) => o.state !== "docked");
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
      if (vs.has(s)) {
        const a = e.filter((o) => o.state !== "off" && o.state !== "idle" && o.state !== "standby");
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
    const n = e.filter(
      (s) => vs.has(s.entity_id.split(".")[0]) && s.state !== "off" && s.state !== "idle" && s.state !== "standby"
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
  _renderCountDrawer(t) {
    const e = this._getBulkAction(t.matches), i = mt(t.color, [96, 165, 250]), n = `background:${f(i, 0.16)};border-color:${f(i, 0.45)};color:${B(t.color)};`;
    return d`
      <div class="drawer" role="region" aria-label=${`${t.text} entities`}>
        ${t.matches.map((s) => {
      const a = this._describe(s), r = s.entity_id.split(".")[0], o = en.has(r), l = s.attributes.friendly_name || s.entity_id;
      return d`
            <button
              type="button"
              class="drawer-chip"
              title=${o ? `Toggle ${l} (right-click for details)` : `View ${l}`}
              @click=${() => this._handleDrawerEntityTap(s)}
              @contextmenu=${(h) => {
        h.preventDefault(), I(this, "light"), jt(this, s.entity_id);
      }}
            >
              <ha-icon
                .icon=${a.icon}
                style="color:${B(St(s))};"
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
      I(this, "medium"), e.run();
    }}
              >
                <ha-icon .icon=${e.icon}></ha-icon>
                <span>${e.label}</span>
              </button>
            ` : g}
      </div>
    `;
  }
  _renderPersonLeading(t, e, i) {
    const n = this._config.show_person_picture && t.entity_id.startsWith("person.") && typeof t.attributes.entity_picture == "string" && t.attributes.entity_picture.trim() ? t.attributes.entity_picture.trim() : null;
    if (!n)
      return d`<ha-icon .icon=${e} style="color:${i};"></ha-icon>`;
    const s = String(t.state ?? "").trim().toLowerCase(), a = s === "home" ? S.green.hex : s === "not_home" || s === "unknown" || s === "unavailable" || !s ? "var(--mm-subtle)" : S.blue.hex, r = t.attributes.friendly_name || t.entity_id;
    return d`
      <span class="avatar-wrap">
        <img class="person-avatar" src=${n} alt=${r} />
        <span class="avatar-dot" style="background:${a};"></span>
      </span>
    `;
  }
  _renderPill(t, e, i, n, s, a, r) {
    const o = this._getGesture(t.entity_id), l = t.state === "unavailable", h = w(this._config.tap_action) || w(this._config.hold_action) || w(this._config.double_tap_action) || l, m = t.attributes.friendly_name || t.entity_id, u = a ? `${m}: ${a}` : s === m ? m : `${m}: ${s}`;
    return d`
      <div
        class="${e} ${h ? "interactive" : ""}"
        style=${r ?? g}
        role=${h ? "button" : g}
        tabindex=${h ? "0" : g}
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
        ${this._renderPersonLeading(t, i, n)}
        <span class="pill-text">${s}${a ? d`<span class="pill-sub"> · ${a}</span>` : g}</span>
      </div>
    `;
  }
  _renderCountPill(t) {
    const e = this._getCountGesture(t), i = t.tapAction ?? this._config.tap_action, n = (i == null ? void 0 : i.action) !== "none" && !w(i) && t.matches.length > 0, s = n && this._expandedCountKey === t.key, a = w(i) || n || w(this._config.hold_action) || w(this._config.double_tap_action), r = t.highlighted ? fn(t.color) : g, o = t.highlighted ? B(t.color) : "var(--mm-icon-color)";
    return d`
      <div
        class="pill ${t.highlighted ? "highlight" : ""} ${a ? "interactive" : ""}"
        style=${r}
        role=${a ? "button" : g}
        tabindex=${a ? "0" : g}
        aria-expanded=${n ? s ? "true" : "false" : g}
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
        <ha-icon .icon=${t.icon} style="color:${o};"></ha-icon>
        <span class="pill-text">${t.text}</span>
        ${n ? d`<ha-icon
              class="pill-chevron ${s ? "open" : ""}"
              icon="mdi:chevron-down"
            ></ha-icon>` : g}
      </div>
    `;
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const t = (this._config.entities || []).map((r) => this.hass.states[r]).filter((r) => !!r), e = this._collectCountPills(), i = (this._config.active_only_entities || []).map((r) => this.hass.states[r]).filter((r) => !!(r && pe(r))), n = t.length + e.length + i.length, s = [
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
            <ha-icon icon="mdi:check-circle-outline" style="color:${S.green.hex};"></ha-icon>
            <span class="pill-text">${r}</span>
          </div>
        </div>
      `;
    }
    this.toggleAttribute("hidden", !1);
    const a = this._expandedCountKey ? e.find((r) => {
      const o = r.tapAction ?? this._config.tap_action;
      return r.key === this._expandedCountKey && (o == null ? void 0 : o.action) !== "none" && !w(o) && r.matches.length > 0;
    }) : void 0;
    return this._expandedFoundInRender = !!a, d`
      <div style="position:relative;">
        ${this._feedback.renderConfirm()}
        <div class=${s}>
          ${t.map((r) => {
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
          ${e.map((r) => this._renderCountPill(r))}
          ${i.map((r) => {
      const o = this._describe(r), l = St(r);
      return this._renderPill(
        r,
        "pill highlight",
        o.icon,
        B(l),
        o.text,
        o.sub,
        fn(l)
      );
    })}
        </div>
        ${a ? this._renderCountDrawer(a) : g}
      </div>
    `;
  }
};
ki.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _expandedCountKey: { state: !0 }
}, ki.styles = [
  Pt,
  ut`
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
let gn = ki;
yt("matte-pill-bar", gn);
const Si = class Si extends ft {
  constructor() {
    super(...arguments), this._feedback = new Mt(this), this._gesture = new At({
      onTap: () => {
        const t = this._effectiveTapAction();
        !this.hass || !this._config || !w(t) || D(
          this,
          this.hass,
          t,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onHold: () => {
        !this.hass || !this._config || !w(this._config.hold_action) || D(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || !w(this._config.double_tap_action) || D(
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
        var t;
        return w((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return w((t = this._config) == null ? void 0 : t.double_tap_action);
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
        H(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        W("Appearance", "mdi:palette-outline", [
          {
            name: "color",
            selector: {
              select: {
                options: ie,
                custom_value: !0,
                mode: "dropdown"
              }
            }
          },
          H(
            { name: "highlight_when_active", selector: { boolean: {} } },
            { name: "show_entity_picture", selector: { boolean: {} } }
          )
        ]),
        Rt()
      ],
      computeLabel: Nt({
        color: "Icon / Highlight Color",
        highlight_when_active: "Highlight When Active",
        show_entity_picture: "Show Entity Picture"
      }),
      computeHelper: Dt({
        color: "Pick an accent name or enter a custom hex color.",
        highlight_when_active: "Adds a tinted border and glow while the entity is active.",
        show_entity_picture: "Displays circular entity_picture avatar on person entities.",
        tap_action: "Defaults to More Info if not set."
      })
    };
  }
  _describe(t) {
    var r, o;
    const e = t.entity_id.split(".")[0], i = String(((r = t.attributes) == null ? void 0 : r.device_class) || "").toLowerCase(), n = (o = this._config.name) == null ? void 0 : o.trim(), s = n || t.attributes.friendly_name || t.entity_id, a = pe(t);
    if (e === "person")
      return {
        icon: na(this.hass, t.state),
        color: "var(--mm-icon-color)",
        text: s,
        sub: ta(t.state)
      };
    if (e === "lock") {
      const l = t.state === "locked";
      return {
        icon: l ? "mdi:lock" : "mdi:lock-open-variant",
        color: l ? S.green.hex : S.red.hex,
        text: n || (l ? "Locked" : "Unlocked"),
        sub: n ? l ? "Locked" : "Unlocked" : void 0
      };
    }
    if (e === "scene")
      return {
        icon: t.attributes.icon || "mdi:palette",
        color: S.amber.hex,
        text: s
      };
    if (e === "sensor") {
      const l = Number(t.state), h = t.attributes.unit_of_measurement || "";
      let m = t.attributes.icon || "mdi:gauge", u = "var(--mm-icon-color)", p = `${t.state} ${h}`.trim();
      return i === "temperature" ? (m = "mdi:thermometer", u = S.amber.hex, p = `${Number.isNaN(l) ? t.state : l.toFixed(1)}${h}`) : i === "humidity" ? (m = "mdi:water", u = S.blue.hex, p = `${Number.isNaN(l) ? t.state : Math.round(l)}${h}`) : i === "carbon_dioxide" || t.entity_id.includes("co2") ? (m = "mdi:molecule-co2", u = Number.isNaN(l) ? "var(--mm-icon-color)" : l < 800 ? S.green.hex : l < 1200 ? S.amber.hex : S.red.hex, p = Number.isNaN(l) ? `CO₂ ${t.state}` : `CO₂ ${Math.round(l)} ppm`) : (i === "volatile_organic_compounds" || i === "volatile_organic_compounds_parts" || t.entity_id.includes("tvoc")) && (m = "mdi:weather-windy", u = "#2DD4BF", p = Number.isNaN(l) ? `TVOC ${t.state}` : `TVOC ${Math.round(l)}`), n ? { icon: m, color: u, text: n, sub: p } : { icon: m, color: u, text: p };
    }
    return e === "binary_sensor" ? {
      icon: t.attributes.icon || ia(i),
      color: a ? St(t) : "var(--mm-icon-color)",
      text: s
    } : e === "climate" ? {
      icon: t.attributes.icon || "mdi:thermostat",
      color: a ? St(t) : "var(--mm-icon-color)",
      text: s
    } : e === "water_heater" ? {
      icon: t.attributes.icon || "mdi:water-boiler",
      color: a ? St(t) : "var(--mm-icon-color)",
      text: s
    } : e === "cover" ? {
      icon: t.attributes.icon || (a ? "mdi:blinds-open" : "mdi:blinds"),
      color: a ? St(t) : "var(--mm-icon-color)",
      text: s
    } : e === "media_player" ? {
      icon: t.attributes.icon || (a ? "mdi:play-circle-outline" : "mdi:television"),
      color: a ? St(t) : "var(--mm-icon-color)",
      text: s
    } : e === "alarm_control_panel" ? {
      icon: t.attributes.icon || (a ? "mdi:shield-alert" : "mdi:shield-check"),
      color: a ? St(t) : S.green.hex,
      text: s
    } : e === "vacuum" ? {
      icon: t.attributes.icon || "mdi:robot-vacuum",
      color: a ? St(t) : "var(--mm-icon-color)",
      text: s
    } : {
      icon: t.attributes.icon || "mdi:circle-medium",
      color: a ? St(t) : "var(--mm-icon-color)",
      text: s
    };
  }
  render() {
    var k, y, $, x, C;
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
      text: ((k = this._config.name) == null ? void 0 : k.trim()) || t.attributes.friendly_name || t.entity_id,
      sub: void 0
    } : this._describe(t), n = ((y = this._config.icon) == null ? void 0 : y.trim()) || i.icon, s = !e && pe(t), a = ($ = this._config.color) != null && $.trim() ? ea(this._config.color, S.blue.hex) : void 0, r = !!this._config.highlight_when_active && s, o = a || St(t), l = e ? "var(--mm-subtle)" : r ? B(o) : a || i.color, h = r ? fn(o) : g, m = t.entity_id.split(".")[0], u = this._config.show_entity_picture && m === "person" && !e && typeof ((x = t.attributes) == null ? void 0 : x.entity_picture) == "string" && t.attributes.entity_picture.trim() ? t.attributes.entity_picture.trim() : void 0, p = String(t.state).toLowerCase() === "home" ? S.green.hex : String(t.state).toLowerCase() === "not_home" ? "var(--mm-subtle)" : S.blue.hex, _ = w(this._effectiveTapAction()) || w(this._config.hold_action) || w(this._config.double_tap_action), v = ((C = this._config.name) == null ? void 0 : C.trim()) || t.attributes.friendly_name || t.entity_id, b = i.sub ? `${v}: ${i.sub}` : i.text === v ? v : `${v}: ${i.text}`;
    return d`
      <div
        class="pill ${e ? "unavailable" : ""} ${u ? "has-avatar" : ""} ${_ ? "interactive" : ""} ${this._feedback.stateClass}"
        style=${h}
        role=${_ ? "button" : g}
        tabindex=${_ ? "0" : g}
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
          >${i.text}${i.sub ? d`<span class="pill-sub"> · ${i.sub}</span>` : g}</span
        >
      </div>
    `;
  }
};
Si.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, Si.styles = [
  Pt,
  ut`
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
let bn = Si;
yt("matte-pill-badge", bn);
const Ti = class Ti extends ft {
  constructor() {
    super(...arguments), this._gestures = /* @__PURE__ */ new Map(), this._feedback = new Mt(this);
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
        W("Appearance", "mdi:palette-outline", [
          { name: "auto_color", selector: { boolean: {} } }
        ]),
        Rt()
      ],
      computeLabel: Nt({
        entities: "Summary Metrics"
      }),
      computeHelper: Dt({
        entities: "Pick 2–4 sensors for equal hairline-divided columns."
      })
    };
  }
  _getGesture(t) {
    let e = this._gestures.get(t);
    return e || (e = new At({
      onTap: () => {
        var i;
        !this.hass || !this._config || (w(this._config.tap_action) ? D(
          this,
          this.hass,
          this._config.tap_action,
          t,
          "light",
          this._feedback.actionCallbacks
        ) : ((i = this.hass.states[t]) == null ? void 0 : i.state) === "unavailable" && D(this, this.hass, { action: "more-info" }, t, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || !w(this._config.hold_action) || D(
          this,
          this.hass,
          this._config.hold_action,
          t,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || !w(this._config.double_tap_action) || D(
          this,
          this.hass,
          this._config.double_tap_action,
          t,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => {
        var i, n, s;
        return w((i = this._config) == null ? void 0 : i.tap_action) || ((s = (n = this.hass) == null ? void 0 : n.states[t]) == null ? void 0 : s.state) === "unavailable";
      },
      hasHold: () => {
        var i;
        return w((i = this._config) == null ? void 0 : i.hold_action);
      },
      hasDoubleTap: () => {
        var i;
        return w((i = this._config) == null ? void 0 : i.double_tap_action);
      }
    }), this._gestures.set(t, e)), e;
  }
  _renderCell(t) {
    var p;
    const e = t.attributes.device_class, i = t.state === "unavailable", n = Number(t.state), s = t.attributes.unit_of_measurement || "";
    let a = d`<ha-icon
      .icon=${t.attributes.icon || "mdi:gauge"}
    ></ha-icon>`, r = i ? "Unavailable" : `${t.state}${s}`;
    if (e === "temperature")
      a = d`<ha-icon icon="mdi:thermometer"></ha-icon>`, r = i ? "Unavailable" : `${Number.isNaN(n) ? t.state : n.toFixed(1)}${s || "°C"}`;
    else if (e === "humidity")
      a = d`<ha-icon icon="mdi:water"></ha-icon>`, r = i ? "Unavailable" : `${Number.isNaN(n) ? t.state : Math.round(n)}%`;
    else if (e === "carbon_dioxide" || t.entity_id.includes("co2"))
      a = d`CO₂`, r = i ? "Unavailable" : `${Number.isNaN(n) ? t.state : Math.round(n)}`;
    else if (e === "battery" || t.entity_id.includes("charge_level")) {
      const _ = Number.isNaN(n) ? 0 : Math.min(100, Math.max(0, Math.round(n))), v = Math.round(_ / 10) * 10, b = i || Number.isNaN(n) ? "mdi:battery-outline" : v >= 100 ? "mdi:battery" : v <= 0 ? "mdi:battery-outline" : `mdi:battery-${v}`;
      a = d`<ha-icon .icon=${t.attributes.icon || b}></ha-icon>`, r = i ? "Unavailable" : `${Number.isNaN(n) ? t.state : Math.round(n)}%`;
    }
    const o = i ? null : si(
      t,
      (p = this._config.thresholds) == null ? void 0 : p[t.entity_id],
      this._config.auto_color !== !1
    ), l = (o == null ? void 0 : o.level) === "warning" || (o == null ? void 0 : o.level) === "critical", h = w(this._config.tap_action) || w(this._config.hold_action) || w(this._config.double_tap_action) || i, m = this._getGesture(t.entity_id), u = `${t.attributes.friendly_name || t.entity_id}: ${r}`;
    return d`
      <div
        class="cell ${h ? "interactive" : ""} ${i ? "unavailable" : ""}"
        role=${h ? "button" : g}
        tabindex=${h ? "0" : g}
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
          style=${o ? `color:${B(o.hex)};` : ""}
        >
          ${a}
        </div>
        <div
          class="val"
          style=${o && l ? `color:${B(o.hex)};text-shadow:0 0 10px color-mix(in srgb, ${o.hex} 35%, transparent);` : ""}
        >
          ${r}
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
Ti.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, Ti.styles = [
  Pt,
  ut`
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
let vn = Ti;
yt("matte-summary-bar", vn);
const Xa = ["off", "heat", "cool", "dry", "fan_only", "auto"], Ya = ["auto", "low", "medium", "high"];
function di(c) {
  const t = c.trim();
  return t ? t.includes(".") ? t.split(".").pop() || "" : t : "";
}
const Ci = class Ci extends ft {
  constructor() {
    super(), this._feedback = new Mt(this), this._schedule = new fe(this), this._openedInLegacyMode = !1, this._zone = "", this._scheduleError = null;
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._feedback.clear(), this._schedule.clear();
  }
  _resolveHelpers() {
    var e;
    const t = di(this._zone) || di(((e = this._config) == null ? void 0 : e.entity) || "");
    return pn(this._config || {}, this.hass, t);
  }
  _getTargetEntityId() {
    var i, n, s, a;
    const t = ((n = (i = this._config) == null ? void 0 : i.entity) == null ? void 0 : n.trim()) || "";
    if (!t) return;
    if (t.includes(".")) return t;
    const e = `climate.${t}`;
    if ((a = (s = this.hass) == null ? void 0 : s.states) != null && a[e]) return e;
  }
  _getClimateEntity() {
    var e;
    const t = this._getTargetEntityId();
    if (!(!t || !((e = this.hass) != null && e.states)))
      return this.hass.states[t];
  }
  _getHvacModes(t) {
    var n, s, a, r;
    const e = this._getClimateEntity();
    if (Array.isArray((n = e == null ? void 0 : e.attributes) == null ? void 0 : n.hvac_modes) && e.attributes.hvac_modes.length > 0)
      return e.attributes.hvac_modes;
    const i = t.modeHelper ? (a = (s = this.hass) == null ? void 0 : s.states) == null ? void 0 : a[t.modeHelper] : void 0;
    return Array.isArray((r = i == null ? void 0 : i.attributes) == null ? void 0 : r.options) && i.attributes.options.length > 0 ? i.attributes.options : Xa;
  }
  _getFanModes(t) {
    var n, s, a, r;
    const e = this._getClimateEntity();
    if (Array.isArray((n = e == null ? void 0 : e.attributes) == null ? void 0 : n.fan_modes) && e.attributes.fan_modes.length > 0)
      return e.attributes.fan_modes;
    const i = t.fanHelper ? (a = (s = this.hass) == null ? void 0 : s.states) == null ? void 0 : a[t.fanHelper] : void 0;
    return Array.isArray((r = i == null ? void 0 : i.attributes) == null ? void 0 : r.options) && i.attributes.options.length > 0 ? i.attributes.options : Ya;
  }
  updated() {
    const t = this._resolveHelpers();
    this._schedule.syncHaTimer(this.hass, t.timerEntity, this._getTargetEntityId()), this._schedule.syncSelects(this.shadowRoot);
  }
  setConfig(t) {
    const e = typeof t.entity == "string" && t.entity.trim().length > 0, i = typeof t.timer_entity == "string" && t.timer_entity.trim().length > 0, n = typeof t.script_entity == "string" && t.script_entity.trim().length > 0;
    if (!e && !i && !n)
      throw new Error("Entity is required unless timer_entity or script_entity is set");
    this._config = { ...t }, this._zone = e ? di(t.entity) : "";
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
        H(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        W("Schedule Helpers", "mdi:timer-cog-outline", [
          { name: "timer_entity", selector: { entity: { domain: "timer" } } },
          { name: "mode_helper", selector: { entity: { domain: "input_select" } } },
          { name: "temp_helper", selector: { entity: { domain: "input_number" } } },
          { name: "fan_helper", selector: { entity: { domain: "input_select" } } },
          { name: "script_entity", selector: { entity: { domain: "script" } } }
        ])
      ],
      computeLabel: Nt({
        entity: "Climate Entity",
        name: "Title",
        icon: "Icon",
        timer_entity: "Timer Entity",
        mode_helper: "Queued Mode Helper",
        temp_helper: "Queued Temperature Helper",
        fan_helper: "Queued Fan Helper",
        script_entity: "Schedule Script Entity"
      }),
      computeHelper: Dt({
        entity: "Optional climate entity providing live modes and defaults (optional when Timer Entity or Script Entity is set).",
        timer_entity: "HA timer.* helper used for cross-device countdowns and cancellation (enable Restore in HA).",
        mode_helper: "Optional input_select helper storing the queued HVAC mode.",
        temp_helper: "Optional input_number helper storing the queued target temperature.",
        fan_helper: "Optional input_select helper storing the queued fan mode.",
        script_entity: "Optional script.* called with delay/mode/temp/fan variables; supersedes individual queued helpers. Leave all Schedule Helpers blank to fall back only if legacy <zone>_ac_* entities exist."
      })
    };
  }
  _formatOptionLabel(t) {
    return t.replace(/_/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
  }
  _openDialog() {
    var m, u, p, _, v, b, k, y, $;
    if (!this._config) return;
    this._scheduleError = null;
    const t = di(this._config.entity || "");
    this._zone = t, this._openedInLegacyMode = pn(this._config, this.hass, t).mode === "legacy";
    const e = this._resolveHelpers(), i = this._getClimateEntity(), n = e.tempHelper ? (u = (m = this.hass) == null ? void 0 : m.states) == null ? void 0 : u[e.tempHelper] : void 0, s = e.fanHelper ? (_ = (p = this.hass) == null ? void 0 : p.states) == null ? void 0 : _[e.fanHelper] : void 0, a = e.modeHelper ? (b = (v = this.hass) == null ? void 0 : v.states) == null ? void 0 : b[e.modeHelper] : void 0, r = n != null && n.state ? parseFloat(n.state) : NaN, o = Number.isNaN(r) ? typeof ((k = i == null ? void 0 : i.attributes) == null ? void 0 : k.temperature) == "number" ? i.attributes.temperature : 21 : r, l = s != null && s.state && s.state !== "unavailable" && s.state !== "unknown" ? s.state : typeof ((y = i == null ? void 0 : i.attributes) == null ? void 0 : y.fan_mode) == "string" ? i.attributes.fan_mode : Array.isArray(($ = i == null ? void 0 : i.attributes) == null ? void 0 : $.fan_modes) && i.attributes.fan_modes.length > 0 ? i.attributes.fan_modes[0] : "auto", h = a != null && a.state && a.state !== "unavailable" && a.state !== "unknown" ? a.state : i != null && i.state && i.state !== "unavailable" && i.state !== "unknown" ? i.state : "off";
    this._schedule.openDialog({
      minutes: 30,
      action: h,
      temperature: o,
      mode: l
    });
  }
  _cancelTimer(t) {
    if (t == null || t.stopPropagation(), !this.hass || !this._config) return;
    const e = this._resolveHelpers();
    this._schedule.cancelActive(
      this.hass,
      e.timerEntity,
      this._feedback,
      this._getTargetEntityId()
    );
  }
  render() {
    var a;
    if (!this.hass || !this._config) return d``;
    const t = ((a = this._config.icon) == null ? void 0 : a.trim()) || "mdi:timer-outline", e = this._config.name || "Timer Settings", i = this._resolveHelpers(), n = this._getTargetEntityId(), s = this._schedule.getRemaining(this.hass, i.timerEntity, n);
    return d`
      <div
        class="card ${this._feedback.stateClass}"
        role="button"
        tabindex="0"
        aria-label=${e}
        @click=${this._openDialog}
        @keydown=${(r) => {
      (r.key === "Enter" || r.key === " ") && (r.preventDefault(), this._openDialog());
    }}
      >
        <div class="card-header">
          <div>
            <h2 class="card-title">${e}</h2>
            <p class="card-subtitle">
              ${s ? `Active · ${s} remaining` : "Schedule HVAC action"}
            </p>
          </div>
          <div class="header-actions">
            ${s ? d`
                  <button
                    type="button"
                    class="cancel-timer-btn"
                    aria-label="Cancel timer"
                    @click=${this._cancelTimer}
                    @keydown=${(r) => r.stopPropagation()}
                  >
                    Cancel Timer
                  </button>
                ` : g}
            <div class="timer-icon ${s ? "active" : ""}">
              <ha-icon .icon=${s ? "mdi:timer" : t}></ha-icon>
            </div>
          </div>
        </div>
      </div>

      ${this._renderDialog(e, i, n)}
    `;
  }
  _renderDialog(t, e, i) {
    var _, v, b, k, y, $;
    const n = this._getClimateEntity(), s = ((b = (v = (_ = this.hass) == null ? void 0 : _.config) == null ? void 0 : v.unit_system) == null ? void 0 : b.temperature) || "°C", a = s === "°F", r = ((k = n == null ? void 0 : n.attributes) == null ? void 0 : k.min_temp) ?? (a ? 60 : 16), o = ((y = n == null ? void 0 : n.attributes) == null ? void 0 : y.max_temp) ?? (a ? 86 : 30), l = (($ = n == null ? void 0 : n.attributes) == null ? void 0 : $.target_temp_step) ?? 0.5, h = this._getHvacModes(e), m = this._getFanModes(e), u = e.mode === "none" && !i, p = u ? "Configure a Timer Entity, helper entities, Script Entity, or a climate.* entity in the card editor." : e.mode === "script" ? `Calls ${e.scriptEntity} when scheduled.` : e.mode === "explicit" || e.mode === "legacy" ? e.timerEntity ? `Starts ${e.timerEntity} with your configured HVAC helpers.` : "Applies values to your configured HVAC helpers." : void 0;
    return this._schedule.renderDialog({
      hass: this.hass,
      entity: n,
      feedback: this._feedback,
      timerEntity: e.timerEntity,
      targetEntityId: i,
      title: "Schedule HVAC Action",
      alwaysShowControls: !0,
      actionLabel: "HVAC Mode",
      actions: h.map((x) => ({
        value: x,
        label: this._formatOptionLabel(x)
      })),
      modeLabel: "Fan Mode",
      modes: m,
      tempLabel: `Temperature (${s})`,
      tempMin: r,
      tempMax: o,
      tempStep: l,
      legacyZoneInput: this._openedInLegacyMode && !Ka(this._config || {}) ? {
        value: this._zone,
        onInput: (x) => {
          this._zone = x;
        }
      } : void 0,
      submitDisabled: u,
      customHint: p,
      customError: this._scheduleError,
      onClose: () => {
        this._scheduleError = null, this._openedInLegacyMode = !1;
      },
      onSubmit: ({ minutes: x, action: C, mode: R, temperature: L }) => {
        var A;
        this._scheduleError = null;
        const O = yi(x);
        if (e.mode === "none") {
          if (!i) {
            this._scheduleError = "Configure a Timer Entity, helper entities, Script Entity, or a climate.* entity in the card editor.";
            return;
          }
          const M = C === "off" ? "Turn off" : this._formatOptionLabel(C), F = !n || Array.isArray((A = n.attributes) == null ? void 0 : A.fan_modes) && n.attributes.fan_modes.length > 0, G = [
            {
              action: "climate.set_hvac_mode",
              target: { entity_id: i },
              data: { hvac_mode: C }
            }
          ];
          C !== "off" && !Number.isNaN(L) && G.push({
            action: "climate.set_temperature",
            target: { entity_id: i },
            data: { temperature: L }
          }), C !== "off" && R && F && G.push({
            action: "climate.set_fan_mode",
            target: { entity_id: i },
            data: { fan_mode: R }
          }), this._schedule.scheduleWithBackend({
            hass: this.hass,
            targetEntityId: i,
            aliasName: t,
            minutes: x,
            label: M,
            steps: G,
            feedback: this._feedback,
            onSuccess: () => {
              this._openedInLegacyMode = !1;
            }
          });
          return;
        }
        if (e.mode === "script" && e.scriptEntity) {
          const M = e.scriptEntity;
          return Promise.resolve(
            this.hass.callService(
              "script",
              "turn_on",
              {
                variables: {
                  entity_id: this._config.entity,
                  minutes: x,
                  duration: O,
                  hvac_mode: C,
                  temperature: L,
                  fan_mode: R
                }
              },
              { entity_id: M }
            )
          ).then(() => {
            this._scheduleError = null, this._openedInLegacyMode = !1, this._schedule.closeDialog();
          });
        }
        const j = [];
        if (e.modeHelper && j.push({
          domain: "input_select",
          service: "select_option",
          data: { option: C },
          target: { entity_id: e.modeHelper }
        }), e.tempHelper && C !== "off" && !Number.isNaN(L) && j.push({
          domain: "input_number",
          service: "set_value",
          data: { value: L },
          target: { entity_id: e.tempHelper }
        }), e.fanHelper && C !== "off" && R && j.push({
          domain: "input_select",
          service: "select_option",
          data: { option: R },
          target: { entity_id: e.fanHelper }
        }), e.timerEntity && j.push({
          domain: "timer",
          service: "start",
          data: { duration: O },
          target: { entity_id: e.timerEntity }
        }), j.length === 0) {
          this._scheduleError = "No configured schedule helpers apply to this action. Configure a Timer Entity, Mode Helper, or Script Entity.";
          return;
        }
        return (async () => {
          for (const M of j)
            await this.hass.callService(
              M.domain,
              M.service,
              M.data,
              M.target
            );
          this._scheduleError = null, this._openedInLegacyMode = !1, this._schedule.closeDialog();
        })();
      }
    });
  }
};
Ci.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _zone: { state: !0 },
  _scheduleError: { state: !0 }
}, Ci.styles = [
  Pt,
  _e,
  ut`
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
    `
];
let yn = Ci;
yt("matte-timer-card", yn);
const Wa = [56, 189, 248], Za = [245, 158, 11], ne = [52, 211, 153], Gt = [96, 165, 250], ve = [56, 189, 248], Qa = 4, ys = 128, ws = 256, xs = ["heat", "cool", "heat_cool", "auto", "dry", "fan_only", "off"], Ei = class Ei extends ft {
  constructor() {
    super(), this._ticker = new Jt(this), this._feedback = new Mt(this), this._schedule = new fe(this), this._optimistic = new De(this), this._lastEntityRef = null, this._lastHumEntityRef = null, this._clearDraftTimer = null, this._clearHumDraftTimer = null, this._isDragging = !1, this._isDraggingHumidity = !1, this._gesture = new At({
      onTap: () => {
        !this.hass || !this._config || (w(this._config.tap_action) ? D(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isEntityUnavailable() && D(this, this.hass, { action: "more-info" }, this._config.entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || D(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || D(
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
        return w((t = this._config) == null ? void 0 : t.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var t;
        return w((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return w((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._draftTemp = null, this._draftHumidity = null, this._scheduleError = null;
  }
  _isEntityUnavailable() {
    var t, e;
    return re((e = this.hass) == null ? void 0 : e.states[((t = this._config) == null ? void 0 : t.entity) ?? ""]);
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), this._ticker.sync((t = this._config) == null ? void 0 : t.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._schedule.clear(), this._optimistic.clear(), this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null), this._clearHumDraftTimer !== null && (window.clearTimeout(this._clearHumDraftTimer), this._clearHumDraftTimer = null), this._ticker.clear();
  }
  willUpdate(t) {
    var e, i;
    t.has("hass") && ((e = this._config) != null && e.entity) && this._optimistic.reconcile((i = this.hass) == null ? void 0 : i.states[this._config.entity]);
  }
  _resolveScheduleHelpers() {
    var e;
    if (!((e = this._config) != null && e.entity))
      return { mode: "none" };
    const t = this._config.entity.split(".").pop() || "climate";
    return pn(this._config, this.hass, t);
  }
  updated(t) {
    var i, n, s;
    if (t.has("hass")) {
      const a = (n = this.hass) == null ? void 0 : n.states[((i = this._config) == null ? void 0 : i.entity) ?? ""];
      this._draftTemp !== null && !this._isDragging && a && a !== this._lastEntityRef && (this._draftTemp = null, this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null)), this._draftHumidity !== null && !this._isDraggingHumidity && a && a !== this._lastHumEntityRef && (this._draftHumidity = null, this._clearHumDraftTimer !== null && (window.clearTimeout(this._clearHumDraftTimer), this._clearHumDraftTimer = null));
    }
    const e = this._resolveScheduleHelpers();
    this._schedule.syncHaTimer(this.hass, e.timerEntity, (s = this._config) == null ? void 0 : s.entity), this._schedule.syncSelects(this.shadowRoot);
  }
  setConfig(t) {
    if (!t.entity)
      throw new Error("Climate entity is required");
    this._config = { ...t }, this._ticker.sync(this._config.secondary_info);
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
        H(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        W("Controls & Modes", "mdi:tune-variant", [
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
          H(
            { name: "show_steppers", selector: { boolean: {} } },
            { name: "show_swing_modes", selector: { boolean: {} } }
          ),
          {
            name: "humidity_entity",
            selector: { entity: { domain: "sensor", device_class: "humidity" } }
          },
          H(
            { name: "show_power", selector: { boolean: {} } },
            { name: "show_schedule", selector: { boolean: {} } }
          ),
          H(
            { name: "show_target_humidity", selector: { boolean: {} } },
            { name: "read_only", selector: { boolean: {} } }
          )
        ]),
        W("Schedule Helpers", "mdi:timer-cog-outline", [
          { name: "timer_entity", selector: { entity: { domain: "timer" } } },
          { name: "mode_helper", selector: { entity: { domain: "input_select" } } },
          { name: "temp_helper", selector: { entity: { domain: "input_number" } } },
          { name: "fan_helper", selector: { entity: { domain: "input_select" } } },
          { name: "script_entity", selector: { entity: { domain: "script" } } }
        ]),
        W("Temperature Range & Colors", "mdi:thermometer-lines", [
          H(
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
          H(
            { name: "cold_color", selector: { color_rgb: {} } },
            { name: "hot_color", selector: { color_rgb: {} } }
          )
        ]),
        W("Appearance", "mdi:palette-outline", [
          {
            name: "secondary_info",
            selector: {
              select: {
                options: te,
                mode: "dropdown"
              }
            }
          }
        ]),
        Rt()
      ],
      computeLabel: Nt({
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
      computeHelper: Dt({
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
  _onInput(t) {
    var e;
    (e = this._config) != null && e.read_only || (this._isDragging = !0, this._draftTemp = Number(t.target.value));
  }
  _commitTemp(t, e = "light") {
    var n;
    this._isDragging = !1, this._draftTemp = t, this._lastEntityRef = ((n = this.hass) == null ? void 0 : n.states[this._config.entity]) ?? null, this._clearDraftTimer !== null && window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = window.setTimeout(() => {
      this._draftTemp = null, this._clearDraftTimer = null;
    }, 1500), I(this, e);
    const i = this.hass.callService(
      "climate",
      "set_temperature",
      { temperature: t },
      { entity_id: this._config.entity }
    );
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
  _stepTemp(t, e, i, n, s) {
    var l;
    if ((l = this._config) != null && l.read_only) return;
    const a = Math.min(n, Math.max(i, t + e)), r = Number((i + Math.round((a - i) / s) * s).toFixed(2)), o = Math.min(n, Math.max(i, r));
    o !== t && this._commitTemp(o, "selection");
  }
  _onHumidityInput(t) {
    var e;
    (e = this._config) != null && e.read_only || (this._isDraggingHumidity = !0, this._draftHumidity = Number(t.target.value));
  }
  _commitHumidity(t, e, i, n, s = "light") {
    var m;
    const a = n > 0 ? n : 1, r = Math.min(i, Math.max(e, t)), o = Number((e + Math.round((r - e) / a) * a).toFixed(2)), l = Math.min(i, Math.max(e, o));
    this._isDraggingHumidity = !1, this._draftHumidity = l, this._lastHumEntityRef = ((m = this.hass) == null ? void 0 : m.states[this._config.entity]) ?? null, this._clearHumDraftTimer !== null && window.clearTimeout(this._clearHumDraftTimer), this._clearHumDraftTimer = window.setTimeout(() => {
      this._draftHumidity = null, this._clearHumDraftTimer = null;
    }, 1500), I(this, s);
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
  _onHumidityChange(t, e, i, n) {
    var a;
    if ((a = this._config) != null && a.read_only) return;
    const s = Number(t.target.value);
    Number.isFinite(s) && this._commitHumidity(s, e, i, n, "light");
  }
  _stepHumidity(t, e, i, n, s) {
    var h;
    if ((h = this._config) != null && h.read_only) return;
    const a = s > 0 ? s : 1, r = Math.min(n, Math.max(i, t + e)), o = Number((i + Math.round((r - i) / a) * a).toFixed(2)), l = Math.min(n, Math.max(i, o));
    l !== t && this._commitHumidity(l, i, n, a, "selection");
  }
  _setSwingMode(t) {
    var e;
    (e = this._config) != null && e.read_only || this._feedback.callService(
      this.hass,
      "climate",
      "set_swing_mode",
      { swing_mode: t },
      "selection",
      { entity_id: this._config.entity }
    );
  }
  _setSwingHorizontalMode(t) {
    var e;
    (e = this._config) != null && e.read_only || this._feedback.callService(
      this.hass,
      "climate",
      "set_swing_horizontal_mode",
      { swing_horizontal_mode: t },
      "selection",
      { entity_id: this._config.entity }
    );
  }
  _setMode(t) {
    var e;
    (e = this._config) != null && e.read_only || this._feedback.callService(
      this.hass,
      "climate",
      "set_hvac_mode",
      { hvac_mode: t },
      "selection",
      { entity_id: this._config.entity }
    );
  }
  _setFanMode(t) {
    var e;
    (e = this._config) != null && e.read_only || this._feedback.callService(
      this.hass,
      "climate",
      "set_fan_mode",
      { fan_mode: t },
      "selection",
      { entity_id: this._config.entity }
    );
  }
  _setPresetMode(t) {
    var e;
    (e = this._config) != null && e.read_only || this._feedback.callService(
      this.hass,
      "climate",
      "set_preset_mode",
      { preset_mode: t },
      "selection",
      { entity_id: this._config.entity }
    );
  }
  _togglePower(t, e, i, n, s) {
    var r, o;
    if ((r = this._config) != null && r.read_only) return;
    I(this, "medium");
    const a = (o = this.hass) == null ? void 0 : o.states[this._config.entity];
    this._optimistic.run(t, a, this._feedback, () => t ? !i || (e & ws) !== 0 ? this.hass.callService("climate", "turn_on", {}, { entity_id: this._config.entity }) : s ? this.hass.callService(
      "climate",
      "set_hvac_mode",
      { hvac_mode: s },
      { entity_id: this._config.entity }
    ) : this.hass.callService("climate", "turn_on", {}, { entity_id: this._config.entity }) : !i || (e & ys) !== 0 ? this.hass.callService("climate", "turn_off", {}, { entity_id: this._config.entity }) : n.includes("off") ? this.hass.callService(
      "climate",
      "set_hvac_mode",
      { hvac_mode: "off" },
      { entity_id: this._config.entity }
    ) : this.hass.callService("climate", "turn_off", {}, { entity_id: this._config.entity }));
  }
  _formatOptionLabel(t) {
    return t.replace(/_/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
  }
  _openScheduleDialog() {
    var h, m, u, p, _, v, b;
    const t = (h = this.hass) == null ? void 0 : h.states[this._config.entity], e = this._resolveScheduleHelpers(), i = e.modeHelper ? (m = this.hass) == null ? void 0 : m.states[e.modeHelper] : void 0, n = e.tempHelper ? (u = this.hass) == null ? void 0 : u.states[e.tempHelper] : void 0, s = e.fanHelper ? (p = this.hass) == null ? void 0 : p.states[e.fanHelper] : void 0, a = t != null && t.state && t.state !== "unavailable" && t.state !== "unknown" ? t.state : "off", r = typeof ((_ = t == null ? void 0 : t.attributes) == null ? void 0 : _.temperature) == "number" ? t.attributes.temperature : 21, o = typeof ((v = t == null ? void 0 : t.attributes) == null ? void 0 : v.fan_mode) == "string" ? t.attributes.fan_mode : Array.isArray((b = t == null ? void 0 : t.attributes) == null ? void 0 : b.fan_modes) && t.attributes.fan_modes.length > 0 ? t.attributes.fan_modes[0] : "auto", l = n != null && n.state ? parseFloat(n.state) : NaN;
    this._scheduleError = null, this._schedule.openDialog({
      minutes: 30,
      action: i != null && i.state && i.state !== "unavailable" && i.state !== "unknown" ? i.state : a,
      temperature: Number.isNaN(l) ? r : l,
      mode: s != null && s.state && s.state !== "unavailable" && s.state !== "unknown" ? s.state : o
    });
  }
  render() {
    var Xn, Yn, Wn;
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return Wt(this._config.entity);
    const e = (U) => {
      if (U == null || U === "") return null;
      const bt = Number(U);
      return Number.isFinite(bt) ? bt : null;
    }, i = (Wn = (Yn = (Xn = this.hass) == null ? void 0 : Xn.config) == null ? void 0 : Yn.unit_system) == null ? void 0 : Wn.temperature, n = e(t.attributes.min_temp), s = e(t.attributes.max_temp), a = e(t.attributes.target_temp_step), r = i === "°F" || !i && (s !== null && s > 45 || this._config.max_temp !== void 0 && this._config.max_temp > 45), o = i || (r ? "°F" : "°C"), l = this._config.min_temp ?? (n !== null ? n : r ? 60 : 16), h = this._config.max_temp ?? (s !== null ? s : r ? 86 : 30), m = this._config.step ?? (a !== null && a > 0 ? a : r ? 1 : 0.5), u = h - l > 0 ? h - l : 1, p = t.attributes.temperature, _ = p != null && p !== "" && !Number.isNaN(Number(p)), v = t.state === "cool", b = t.state === "dry", k = t.state === "fan_only", y = t.state === "auto" || t.state === "heat_cool", $ = t.state === "unavailable" || t.state === "unknown", x = t.state === "off" || $, C = $ ? !0 : this._optimistic.value !== null ? !this._optimistic.value : x, R = !C && (this._draftTemp !== null || _), L = this._draftTemp ?? (_ ? Number(p) : l), O = Math.min(h, Math.max(l, L)), j = (O - l) / u * 100, A = t.attributes.current_temperature, F = A != null && A !== "" && !Number.isNaN(Number(A)) ? Number(A) : null, G = F !== null ? Math.min(h, Math.max(l, F)) : null, P = G !== null ? (G - l) / u * 100 : null, z = this._config.humidity_entity ? this.hass.states[this._config.humidity_entity] : void 0, X = z && z.state !== "unavailable" && z.state !== "unknown" && z.state !== "" ? z.state : t.attributes.current_humidity, rt = X != null && X !== "" && !Number.isNaN(Number(X)) ? Math.round(Number(X)) : null, Y = mt(this._config.cold_color, Wa), q = mt(this._config.hot_color, Za), ct = Z(Y), gt = Z(q), pt = Z(ne), _t = Z(Gt), N = Z(ve), K = xe(Y, q, j / 100), at = Z(K), et = P !== null ? xe(Y, q, P / 100) : Y, lt = Z(et), dt = C ? "var(--mm-icon-color)" : v ? ct : b ? N : k ? _t : y ? pt : gt, wt = C ? "var(--mm-icon-bg)" : f(v ? Y : b ? ve : k ? Gt : y ? ne : q, 0.18), ot = C ? "none" : v ? `0 0 14px ${f(Y, 0.35)}` : b ? `0 0 14px ${f(ve, 0.35)}` : k ? `0 0 14px ${f(Gt, 0.35)}` : y ? `0 0 14px ${f(ne, 0.35)}` : `0 0 14px ${f(q, 0.35)}`, xt = C ? "mdi:thermostat" : v ? "mdi:snowflake" : b ? "mdi:water-percent" : k ? "mdi:fan" : y ? "mdi:autorenew" : "mdi:fire", Ot = R ? `width:${Qt(j)};opacity:1;background:linear-gradient(to right, ${ct} 0%, ${at} 100%);` : "width:0%;opacity:0;", zt = Vs(
      t.attributes.hvac_action || t.state || "off"
    ), Ut = {
      heat: {
        id: "heat",
        label: "Heat",
        icon: "mdi:fire",
        col: `color-mix(in srgb, ${gt} 85%, var(--mm-text))`,
        bg: f(q, 0.18),
        bdr: f(q, 0.45),
        glow: f(q, 0.28)
      },
      cool: {
        id: "cool",
        label: "Cool",
        icon: "mdi:snowflake",
        col: `color-mix(in srgb, ${ct} 85%, var(--mm-text))`,
        bg: f(Y, 0.18),
        bdr: f(Y, 0.45),
        glow: f(Y, 0.28)
      },
      heat_cool: {
        id: "heat_cool",
        label: "Auto",
        icon: "mdi:autorenew",
        col: `color-mix(in srgb, ${pt} 85%, var(--mm-text))`,
        bg: f(ne, 0.18),
        bdr: f(ne, 0.45),
        glow: f(ne, 0.28)
      },
      auto: {
        id: "auto",
        label: "Auto",
        icon: "mdi:autorenew",
        col: `color-mix(in srgb, ${pt} 85%, var(--mm-text))`,
        bg: f(ne, 0.18),
        bdr: f(ne, 0.45),
        glow: f(ne, 0.28)
      },
      dry: {
        id: "dry",
        label: "Dry",
        icon: "mdi:water-percent",
        col: `color-mix(in srgb, ${N} 85%, var(--mm-text))`,
        bg: f(ve, 0.18),
        bdr: f(ve, 0.45),
        glow: f(ve, 0.28)
      },
      fan_only: {
        id: "fan_only",
        label: "Fan",
        icon: "mdi:fan",
        col: `color-mix(in srgb, ${_t} 85%, var(--mm-text))`,
        bg: f(Gt, 0.18),
        bdr: f(Gt, 0.45),
        glow: f(Gt, 0.28)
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
    }, $t = Array.isArray(this._config.hvac_modes) && this._config.hvac_modes.length > 0 ? this._config.hvac_modes : null, Lt = Array.isArray(t.attributes.hvac_modes) ? t.attributes.hvac_modes : [];
    let Q;
    if ($t)
      Q = $t;
    else if (Lt.length > 0) {
      const U = xs.filter((Wi) => Lt.includes(Wi)), bt = Lt.filter((Wi) => !xs.includes(Wi));
      Q = [...U, ...bt];
    } else
      Q = ["heat", "cool", "auto", "fan_only", "off"];
    const Ht = Q.map((U) => Ut[U] ? Ut[U] : {
      id: U,
      label: this._formatOptionLabel(U),
      icon: "mdi:thermostat",
      col: `color-mix(in srgb, ${_t} 85%, var(--mm-text))`,
      bg: f(Gt, 0.18),
      bdr: f(Gt, 0.45),
      glow: f(Gt, 0.28)
    }), It = Array.isArray(t.attributes.fan_modes) ? t.attributes.fan_modes : [], Ct = t.attributes.fan_mode, nt = It.length > 0 && !C, vt = Array.isArray(t.attributes.swing_modes) ? t.attributes.swing_modes : [], V = t.attributes.swing_mode, T = this._config.show_swing_modes !== !1 && vt.length > 0 && !C, tt = Array.isArray(t.attributes.swing_horizontal_modes) ? t.attributes.swing_horizontal_modes : [], kt = t.attributes.swing_horizontal_mode, Bt = this._config.show_swing_modes !== !1 && tt.length > 0 && !C, qt = Array.isArray(t.attributes.preset_modes) ? t.attributes.preset_modes : [], E = t.attributes.preset_mode, ht = qt.length > 0 && !C, st = v ? Y : b ? ve : k ? Gt : y ? ne : q, Kt = Z(st), Vt = t.attributes.supported_features, ce = Vt != null && Vt !== "" && !Number.isNaN(Number(Vt)), oe = ce ? Number(Vt) : 0, ji = !ce || (oe & (ys | ws)) !== 0 || Lt.includes("off"), oi = this._config.show_power === !0 || this._config.show_power !== !1 && ji, Oe = Q.find((U) => U !== "off") ?? Lt.find((U) => U !== "off"), ze = this._optimistic.value === !1 && !x ? "Off" : this._optimistic.value === !0 && x ? Oe ? this._formatOptionLabel(Oe) : "On" : zt, Le = !!this._config.show_steppers && R, Se = e(t.attributes.humidity), le = ce && (oe & Qa) !== 0 || Se !== null, qi = this._config.show_target_humidity !== !1 && le && !C, Zt = e(t.attributes.min_humidity) ?? 30, de = e(t.attributes.max_humidity) ?? 99, Vi = e(t.attributes.target_humidity_step), ge = Vi !== null && Vi > 0 ? Vi : 1, ra = de - Zt > 0 ? de - Zt : 1, ca = this._draftHumidity ?? (Se !== null ? Se : Zt), he = Math.min(de, Math.max(Zt, ca)), la = (he - Zt) / ra * 100, Vn = ge < 1 ? he.toFixed(1) : String(Math.round(he)), Gi = this._config.secondary_info, Gn = ze, Xi = Yt(t, Gi, Gn), da = (Gi === "last-changed" || Gi === "last-updated") && Xi !== Gn, J = !!this._config.read_only, Yi = w(this._config.tap_action) || w(this._config.hold_action) || w(this._config.double_tap_action) || $;
    return d`
      <div class="card ${$ ? "unavailable" : ""} ${J ? "read-only" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${Yi ? "interactive" : ""}"
          role=${Yi ? "button" : g}
          tabindex=${Yi ? "0" : g}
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
            style="background:${wt};color:${dt};box-shadow:${ot};"
          >
            <ha-icon .icon=${this._config.icon || xt}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">
              ${this._config.name || t.attributes.friendly_name || this._config.entity}
            </div>
            ${Xi ? da ? d`<div class="sub">${Xi}</div>` : d`
                    <div class="sub">
                      <span
                        style="color:${C ? "var(--mm-subtle)" : B(dt)};font-weight:600;"
                        >${ze}</span
                      >
                    </div>
                  ` : ""}
          </div>
          ${F !== null || rt !== null || oi || this._config.show_schedule ? d`
                <div class="header-right">
                  ${F !== null || rt !== null ? d`
                        <div class="big-metrics">
                          ${F !== null ? d`<div class="big-temp">${F.toFixed(1)}${o}</div>` : ""}
                          ${rt !== null ? d`
                                <div class="big-humidity" title=${`Humidity: ${rt}%`}>
                                  <ha-icon icon="mdi:water"></ha-icon>
                                  <span>${rt}%</span>
                                </div>
                              ` : ""}
                        </div>
                      ` : ""}
                  ${oi ? d`
                        <button
                          type="button"
                          class="power-btn"
                          ?disabled=${J || $}
                          tabindex=${J ? "-1" : g}
                          aria-label=${C ? "Turn on" : "Turn off"}
                          aria-pressed=${C ? "false" : "true"}
                          style=${C ? "" : `background:${f(st, 0.18)};border-color:${f(st, 0.45)};color:${B(Kt)};box-shadow:0 0 10px ${f(st, 0.25)};`}
                          @pointerdown=${(U) => U.stopPropagation()}
                          @pointerup=${(U) => U.stopPropagation()}
                          @contextmenu=${(U) => U.stopPropagation()}
                          @keydown=${(U) => U.stopPropagation()}
                          @click=${(U) => {
      U.stopPropagation(), !J && !$ && this._togglePower(C, oe, ce, Lt, Oe);
    }}
                        >
                          <ha-icon .icon=${"mdi:power"}></ha-icon>
                        </button>
                      ` : g}
                  ${this._config.show_schedule ? this._schedule.renderButton({
      disabled: J || $,
      title: "Schedule action",
      hass: this.hass,
      timerEntity: this._resolveScheduleHelpers().timerEntity,
      targetEntityId: this._config.entity,
      feedback: this._feedback,
      onOpen: () => this._openScheduleDialog()
    }) : g}
                </div>
              ` : ""}
        </div>

        <div class="slider-wrap ${this._isDragging ? "dragging" : ""} ${R ? "" : "collapsed"}">
          <div class="slider-row">
            ${Le ? d`
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Decrease temperature"
                    ?disabled=${J || $ || O <= l}
                    tabindex=${J ? "-1" : g}
                    @click=${J ? g : () => this._stepTemp(O, -m, l, h, m)}
                  >
                    <ha-icon icon="mdi:minus"></ha-icon>
                  </button>
                ` : g}
            <div class="slider-main">
              <div
                class="bubble ${R ? "" : "hidden"}"
                style="left:${Qt(j)};color:${B(at)};text-shadow:0 0 10px ${f(K, 0.45)};"
              >
                ${R ? `${m < 1 ? L.toFixed(1) : Math.round(L)}${o}` : ""}
              </div>
              <div class="slider-track-wrap">
                <div class="slider-track">
                  <div class="slider-fill" style=${Ot}></div>
                  ${P !== null ? d`
                        <div
                          class="curr-marker"
                          title=${`Current: ${F.toFixed(1)}${o}`}
                          style="left:${Qt(P)};background:${lt};box-shadow:0 0 0 1px ${f(et, 0.55)}, 0 0 10px ${f(et, 0.75)};"
                        ></div>
                      ` : ""}
                </div>
                <input
                  type="range"
                  class=${R ? "" : "hidden-thumb"}
                  ?disabled=${!R || J}
                  tabindex=${J ? "-1" : g}
                  min=${l}
                  max=${h}
                  step=${m}
                  .value=${String(O)}
                  aria-label="Target temperature"
                  aria-valuetext=${`${m < 1 ? L.toFixed(1) : Math.round(L)}${o}`}
                  style="--thumb-color:${at};--thumb-glow:${f(K, 0.55)};"
                  @input=${this._onInput}
                  @change=${this._onChange}
                />
              </div>
            </div>
            ${Le ? d`
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Increase temperature"
                    ?disabled=${J || $ || O >= h}
                    tabindex=${J ? "-1" : g}
                    @click=${J ? g : () => this._stepTemp(O, m, l, h, m)}
                  >
                    <ha-icon icon="mdi:plus"></ha-icon>
                  </button>
                ` : g}
          </div>
          <div class="range-labels">
            <span>${l}${o}</span>
            <span>${h}${o}</span>
          </div>
        </div>

        ${Ht.length > 0 ? d`
              <div
                class="modes"
                role="group"
                aria-label="HVAC mode"
                style="grid-template-columns: repeat(${Math.min(Ht.length, 6)}, minmax(0, 1fr));"
              >
                ${Ht.map((U) => {
      const bt = U.id === "auto" && !Q.includes("heat_cool") ? y : t.state === U.id;
      return d`
                    <button
                      type="button"
                      class="mode-btn"
                      ?disabled=${J || $}
                      aria-disabled=${J || $ ? "true" : g}
                      aria-pressed=${bt ? "true" : "false"}
                      style=${bt ? `background:${U.bg};border-color:${U.bdr};color:${U.col};box-shadow:0 0 14px ${U.glow};` : ""}
                      @click=${J ? g : () => this._setMode(U.id)}
                    >
                      <ha-icon .icon=${U.icon}></ha-icon>
                      <span>${U.label}</span>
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
                  ${It.map((U) => {
      const bt = Ct === U;
      return d`
                      <button
                        type="button"
                        class="fan-pill ${bt ? "active" : ""}"
                        ?disabled=${J || $}
                        aria-disabled=${J || $ ? "true" : g}
                        aria-pressed=${bt ? "true" : "false"}
                        style=${bt ? `background:${f(Gt, 0.18)};border-color:${f(Gt, 0.45)};color:color-mix(in srgb, ${_t} 85%, var(--mm-text));box-shadow:0 0 10px ${f(Gt, 0.25)};` : ""}
                        @click=${J ? g : () => this._setFanMode(U)}
                      >
                        ${this._formatOptionLabel(U)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${T ? d`
              <div class="fan-row mm-pill-section" role="group" aria-label="Swing mode">
                <span class="fan-label mm-pill-label">
                  <ha-icon icon="mdi:arrow-oscillating"></ha-icon>
                  <span>Swing</span>
                </span>
                <div class="fan-pills mm-pill-list">
                  ${vt.map((U) => {
      const bt = V === U;
      return d`
                      <button
                        type="button"
                        class="fan-pill ${bt ? "active" : ""}"
                        ?disabled=${J || $}
                        aria-disabled=${J || $ ? "true" : g}
                        aria-pressed=${bt ? "true" : "false"}
                        style=${bt ? `background:${f(st, 0.18)};border-color:${f(st, 0.45)};color:color-mix(in srgb, ${Kt} 85%, var(--mm-text));box-shadow:0 0 10px ${f(st, 0.25)};` : ""}
                        @click=${J ? g : () => this._setSwingMode(U)}
                      >
                        ${this._formatOptionLabel(U)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${Bt ? d`
              <div class="fan-row mm-pill-section" role="group" aria-label="Horizontal swing mode">
                <span class="fan-label mm-pill-label">
                  <ha-icon .icon=${"mdi:arrow-left-right"}></ha-icon>
                  <span>H-Swing</span>
                </span>
                <div class="fan-pills mm-pill-list">
                  ${tt.map((U) => {
      const bt = kt === U;
      return d`
                      <button
                        type="button"
                        class="fan-pill ${bt ? "active" : ""}"
                        ?disabled=${J || $}
                        aria-disabled=${J || $ ? "true" : g}
                        aria-pressed=${bt ? "true" : "false"}
                        style=${bt ? `background:${f(st, 0.18)};border-color:${f(st, 0.45)};color:color-mix(in srgb, ${Kt} 85%, var(--mm-text));box-shadow:0 0 10px ${f(st, 0.25)};` : ""}
                        @click=${J ? g : () => this._setSwingHorizontalMode(U)}
                      >
                        ${this._formatOptionLabel(U)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${ht ? d`
              <div class="fan-row mm-pill-section" role="group" aria-label="Preset mode">
                <span class="fan-label mm-pill-label">
                  <ha-icon icon="mdi:tune-variant"></ha-icon>
                  <span>Preset</span>
                </span>
                <div class="fan-pills mm-pill-list">
                  ${qt.map((U) => {
      const bt = E === U;
      return d`
                      <button
                        type="button"
                        class="fan-pill ${bt ? "active" : ""}"
                        ?disabled=${J || $}
                        aria-disabled=${J || $ ? "true" : g}
                        aria-pressed=${bt ? "true" : "false"}
                        style=${bt ? `background:${f(st, 0.18)};border-color:${f(st, 0.45)};color:color-mix(in srgb, ${Kt} 85%, var(--mm-text));box-shadow:0 0 10px ${f(st, 0.25)};` : ""}
                        @click=${J ? g : () => this._setPresetMode(U)}
                      >
                        ${this._formatOptionLabel(U)}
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
                  <span class="humidity-value">${Vn}%</span>
                </div>
                <div class="humidity-slider-row">
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Decrease humidity"
                    ?disabled=${J || $ || he <= Zt}
                    tabindex=${J ? "-1" : g}
                    @click=${J ? g : () => this._stepHumidity(he, -ge, Zt, de, ge)}
                  >
                    <ha-icon icon="mdi:minus"></ha-icon>
                  </button>
                  <div class="slider-track-wrap">
                    <div class="slider-track">
                      <div
                        class="slider-fill"
                        style="width:${Qt(la)};opacity:1;background:${ct};"
                      ></div>
                    </div>
                    <input
                      type="range"
                      ?disabled=${J || $}
                      tabindex=${J ? "-1" : g}
                      min=${Zt}
                      max=${de}
                      step=${ge}
                      .value=${String(he)}
                      aria-label="Target humidity"
                      aria-valuetext=${`${Vn}%`}
                      style="--thumb-color:${ct};--thumb-glow:${f(Y, 0.55)};"
                      @input=${this._onHumidityInput}
                      @change=${(U) => this._onHumidityChange(U, Zt, de, ge)}
                    />
                  </div>
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Increase humidity"
                    ?disabled=${J || $ || he >= de}
                    tabindex=${J ? "-1" : g}
                    @click=${J ? g : () => this._stepHumidity(he, ge, Zt, de, ge)}
                  >
                    <ha-icon icon="mdi:plus"></ha-icon>
                  </button>
                </div>
              </div>
            ` : g}
      </div>

      ${this._config.show_schedule ? this._renderScheduleDialog(
      t,
      this._config.name || t.attributes.friendly_name || this._config.entity,
      l,
      h,
      m,
      o
    ) : g}
    `;
  }
  _renderScheduleDialog(t, e, i, n, s, a) {
    const r = this._resolveScheduleHelpers(), o = Array.isArray(t.attributes.hvac_modes) && t.attributes.hvac_modes.length > 0 ? t.attributes.hvac_modes : ["off", "heat", "cool", "dry", "fan_only", "auto"], l = Array.isArray(t.attributes.fan_modes) && t.attributes.fan_modes.length > 0 ? t.attributes.fan_modes : ["auto", "low", "medium", "high"], h = r.mode === "script" ? `Calls ${r.scriptEntity} when scheduled.` : r.mode === "explicit" || r.mode === "legacy" ? r.timerEntity ? `Starts ${r.timerEntity} with your configured HVAC helpers.` : "Applies values to your configured HVAC helpers." : void 0;
    return this._schedule.renderDialog({
      hass: this.hass,
      entity: t,
      feedback: this._feedback,
      timerEntity: r.timerEntity,
      targetEntityId: this._config.entity,
      title: `Schedule ${e}`,
      alwaysShowControls: !0,
      actionLabel: "HVAC Mode",
      actions: o.map((m) => ({
        value: m,
        label: this._formatOptionLabel(m)
      })),
      modeLabel: "Fan Mode",
      modes: l,
      tempLabel: `Temperature (${a})`,
      tempMin: i,
      tempMax: n,
      tempStep: s,
      customHint: h,
      customError: this._scheduleError,
      onClose: () => {
        this._scheduleError = null;
      },
      onSubmit: ({ minutes: m, action: u, mode: p, temperature: _ }) => {
        this._scheduleError = null;
        const v = yi(m);
        if (r.mode === "none") {
          const k = this._config.entity, y = u === "off" ? "Turn off" : this._formatOptionLabel(u), $ = Array.isArray(t.attributes.fan_modes) && t.attributes.fan_modes.length > 0, x = [
            {
              action: "climate.set_hvac_mode",
              target: { entity_id: k },
              data: { hvac_mode: u }
            }
          ];
          u !== "off" && !Number.isNaN(_) && x.push({
            action: "climate.set_temperature",
            target: { entity_id: k },
            data: { temperature: _ }
          }), u !== "off" && p && $ && x.push({
            action: "climate.set_fan_mode",
            target: { entity_id: k },
            data: { fan_mode: p }
          }), this._schedule.scheduleWithBackend({
            hass: this.hass,
            targetEntityId: k,
            aliasName: e,
            minutes: m,
            label: y,
            steps: x,
            feedback: this._feedback
          });
          return;
        }
        if (r.mode === "script" && r.scriptEntity) {
          const k = r.scriptEntity;
          return Promise.resolve(
            this.hass.callService(
              "script",
              "turn_on",
              {
                variables: {
                  entity_id: this._config.entity,
                  minutes: m,
                  duration: v,
                  hvac_mode: u,
                  temperature: _,
                  fan_mode: p
                }
              },
              { entity_id: k }
            )
          ).then(() => {
            this._scheduleError = null, this._schedule.closeDialog();
          });
        }
        const b = [];
        if (r.modeHelper && b.push({
          domain: "input_select",
          service: "select_option",
          data: { option: u },
          target: { entity_id: r.modeHelper }
        }), r.tempHelper && u !== "off" && !Number.isNaN(_) && b.push({
          domain: "input_number",
          service: "set_value",
          data: { value: _ },
          target: { entity_id: r.tempHelper }
        }), r.fanHelper && u !== "off" && p && b.push({
          domain: "input_select",
          service: "select_option",
          data: { option: p },
          target: { entity_id: r.fanHelper }
        }), r.timerEntity && b.push({
          domain: "timer",
          service: "start",
          data: { duration: v },
          target: { entity_id: r.timerEntity }
        }), b.length === 0) {
          this._scheduleError = "No configured schedule helpers apply to this action. Configure a Timer Entity, Mode Helper, or Script Entity.";
          return;
        }
        return (async () => {
          for (const k of b)
            await this.hass.callService(
              k.domain,
              k.service,
              k.data,
              k.target
            );
          this._scheduleError = null, this._schedule.closeDialog();
        })();
      }
    });
  }
};
Ei.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftTemp: { state: !0 },
  _draftHumidity: { state: !0 },
  _scheduleError: { state: !0 }
}, Ei.styles = [
  Pt,
  ai,
  Qs,
  ke,
  _e,
  ut`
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
let wn = Ei;
yt("matte-climate-card", wn);
const Ja = [56, 189, 248], to = [245, 158, 11], eo = 8;
function sn(c) {
  return c.replace(/_/g, " ").replace(/^\w/, (t) => t.toUpperCase());
}
const Ai = class Ai extends ft {
  constructor() {
    super(), this._ticker = new Jt(this), this._feedback = new Mt(this), this._schedule = new fe(this), this._optimistic = new De(this), this._lastEntityRef = null, this._clearDraftTimer = null, this._isDragging = !1, this._gesture = new At({
      onTap: () => {
        !this.hass || !this._config || (w(this._config.tap_action) ? D(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isEntityUnavailable() && D(this, this.hass, { action: "more-info" }, this._config.entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || D(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || D(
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
        return w((t = this._config) == null ? void 0 : t.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var t;
        return w((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return w((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._draftTemp = null;
  }
  _isEntityUnavailable() {
    var t, e;
    return re((e = this.hass) == null ? void 0 : e.states[((t = this._config) == null ? void 0 : t.entity) ?? ""]);
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), this._ticker.sync((t = this._config) == null ? void 0 : t.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._schedule.clear(), this._optimistic.clear(), this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null), this._ticker.clear();
  }
  willUpdate(t) {
    var e, i;
    t.has("hass") && ((e = this._config) != null && e.entity) && this._optimistic.reconcile((i = this.hass) == null ? void 0 : i.states[this._config.entity]);
  }
  updated(t) {
    var e, i, n, s;
    if (t.has("hass") && this._draftTemp !== null && !this._isDragging) {
      const a = (i = this.hass) == null ? void 0 : i.states[((e = this._config) == null ? void 0 : e.entity) ?? ""];
      a && a !== this._lastEntityRef && (this._draftTemp = null, this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null));
    }
    this._schedule.syncSelects(this.shadowRoot), this._schedule.syncHaTimer(this.hass, (n = this._config) == null ? void 0 : n.timer_entity, (s = this._config) == null ? void 0 : s.entity);
  }
  setConfig(t) {
    if (!t.entity)
      throw new Error("Water heater entity is required");
    this._config = { ...t }, this._ticker.sync(this._config.secondary_info);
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
        H(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        W("Controls & Switches", "mdi:tune-variant", [
          H(
            { name: "show_power", selector: { boolean: {} } },
            { name: "show_schedule", selector: { boolean: {} } }
          ),
          Re(),
          H(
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
        W("Temperature Range & Colors", "mdi:thermometer-lines", [
          H(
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
          H(
            { name: "cold_color", selector: { color_rgb: {} } },
            { name: "hot_color", selector: { color_rgb: {} } }
          )
        ]),
        W("Appearance", "mdi:palette-outline", [
          {
            name: "secondary_info",
            selector: {
              select: {
                options: te,
                mode: "dropdown"
              }
            }
          }
        ]),
        Rt()
      ],
      computeLabel: Nt({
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
      computeHelper: Dt({
        switches: "Displayed in a 2×2 switch grid below the slider.",
        power_entity: "Optional live wattage readout shown in the header.",
        min_temp: "Leave blank to use the entity's default minimum.",
        max_temp: "Leave blank to use the entity's default maximum.",
        timer_entity: "Optional native HA timer.* helper (enable restore: true and use a timer.finished automation for cross-device scheduling). Leave blank for browser fallback."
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
    }, 1500), I(this, e);
    const i = this.hass.callService(
      "water_heater",
      "set_temperature",
      { temperature: t },
      { entity_id: this._config.entity }
    );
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
  _stepTemp(t, e, i, n, s) {
    var l;
    if ((l = this._config) != null && l.read_only) return;
    const a = Math.min(n, Math.max(i, t + e)), r = Number((i + Math.round((a - i) / s) * s).toFixed(2)), o = Math.min(n, Math.max(i, r));
    o !== t && this._commitTemp(o, "selection");
  }
  _setOperationMode(t) {
    var e;
    (e = this._config) != null && e.read_only || this._feedback.callService(
      this.hass,
      "water_heater",
      "set_operation_mode",
      { operation_mode: t },
      "selection",
      { entity_id: this._config.entity }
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
      {},
      "medium",
      { entity_id: this._config.entity }
    );
  }
  render() {
    var It, Ct, nt, vt;
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return Wt(this._config.entity);
    const e = (V) => {
      if (V == null || V === "") return null;
      const T = Number(V);
      return Number.isFinite(T) ? T : null;
    }, i = (nt = (Ct = (It = this.hass) == null ? void 0 : It.config) == null ? void 0 : Ct.unit_system) == null ? void 0 : nt.temperature, n = e(t.attributes.min_temp), s = e(t.attributes.max_temp), a = e(t.attributes.target_temp_step), r = i === "°F" || !i && (s !== null && s > 100 || this._config.max_temp !== void 0 && this._config.max_temp > 100), o = i || (r ? "°F" : "°C"), l = this._config.min_temp ?? (n !== null ? n : r ? 100 : 40), h = this._config.max_temp ?? (s !== null ? s : r ? 165 : 75), m = this._config.step ?? (a !== null && a > 0 ? a : 1), u = t.attributes.temperature, p = u != null && u !== "" && !Number.isNaN(Number(u)), _ = t.state === "unavailable" || t.state === "unknown", v = t.state === "off" || _, b = _ ? !0 : this._optimistic.value !== null ? !this._optimistic.value : v, k = !b && (this._draftTemp !== null || p), y = this._draftTemp ?? (p ? Number(u) : l), $ = Math.min(h, Math.max(l, y)), x = h - l || 1, C = ($ - l) / x * 100, R = t.attributes.current_temperature, O = R != null && R !== "" && !Number.isNaN(Number(R)) ? Number(R) : null, j = O !== null ? Math.min(h, Math.max(l, O)) : null, A = j !== null ? (j - l) / x * 100 : null, M = mt(this._config.cold_color, Ja), F = mt(this._config.hot_color, to), G = Z(M);
    Z(F);
    const P = xe(M, F, C / 100), z = Z(P), X = A !== null ? xe(M, F, A / 100) : null, it = X !== null ? Z(X) : "", rt = b ? "background:var(--mm-icon-bg);color:var(--mm-icon-color);box-shadow:none;" : `background:linear-gradient(135deg, ${f(M, 0.22)}, ${f(F, 0.22)});color:${z};box-shadow:0 0 14px ${f(P, 0.32)};`, Y = k ? `width:${Qt(C)};opacity:1;background:linear-gradient(to right, ${G} 0%, ${z} 100%);` : "width:0%;opacity:0;", q = this._config.power_entity ? this.hass.states[this._config.power_entity] : void 0, ct = q && q.state !== "unavailable" && q.state !== "unknown" && q.state !== "" ? Number(q.state) : NaN, gt = Number.isFinite(ct), pt = gt ? ct : 0, _t = b ? t.state === "off" ? "Off" : sn(t.state) : "On", N = Math.round(pt), K = gt ? pt > 10 ? `Heating · ${N} W` : `${N} W standby` : !b && t.state !== "on" ? sn(t.state) : "", at = t.attributes.supported_features, et = at != null && at !== "" && !Number.isNaN(Number(at)), lt = et ? Number(at) : 0, dt = this._config.show_power === !0 || this._config.show_power !== !1 && (!et || (lt & eo) !== 0), wt = Array.isArray(t.attributes.operation_list) ? t.attributes.operation_list : [], ot = t.attributes.operation_mode ?? t.state, xt = this._config.show_modes !== !1 && wt.length > 0, Ot = !!this._config.show_steppers && k, zt = this._config.secondary_info, Ut = K ? `${_t} · ${K}` : _t, $t = Yt(t, zt, Ut), Lt = (zt === "last-changed" || zt === "last-updated") && $t !== Ut, Q = !!this._config.read_only, Ht = w(this._config.tap_action) || w(this._config.hold_action) || w(this._config.double_tap_action) || _;
    return d`
      <div class="card ${_ ? "unavailable" : ""} ${Q ? "read-only" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${Ht ? "interactive" : ""}"
          role=${Ht ? "button" : g}
          tabindex=${Ht ? "0" : g}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointercancel=${this._gesture.onPointerCancel}
          @pointerup=${this._gesture.onPointerUp}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div class="icon-circle" style=${rt}>
            <ha-icon
              .icon=${this._config.icon || t.attributes.icon || "mdi:water-boiler"}
            ></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">
              ${this._config.name || t.attributes.friendly_name || this._config.entity}
            </div>
            ${$t ? Lt ? d`<div class="sub">${$t}</div>` : d`
                    <div class="sub">
                      <span
                        style="color:${b ? "var(--mm-subtle)" : B(S.green.hex)};font-weight:600;"
                        >${_t}</span
                      >${K ? ` · ${K}` : ""}
                    </div>
                  ` : ""}
          </div>
          ${O !== null || dt || this._config.show_schedule ? d`
                <div class="header-right">
                  ${O !== null ? d`<div class="big-temp">${O.toFixed(1)}${o}</div>` : ""}
                  ${dt ? d`
                        <button
                          type="button"
                          class="power-btn"
                          ?disabled=${Q || _}
                          tabindex=${Q ? "-1" : g}
                          aria-label=${b ? "Turn on" : "Turn off"}
                          aria-pressed=${b ? "false" : "true"}
                          style=${b ? "" : `background:${f(P, 0.18)};border-color:${f(P, 0.45)};color:${B(z)};box-shadow:0 0 10px ${f(P, 0.25)};`}
                          @pointerdown=${(V) => V.stopPropagation()}
                          @pointerup=${(V) => V.stopPropagation()}
                          @contextmenu=${(V) => V.stopPropagation()}
                          @keydown=${(V) => V.stopPropagation()}
                          @click=${(V) => {
      V.stopPropagation(), !Q && !_ && this._togglePower(b);
    }}
                        >
                          <ha-icon icon="mdi:power"></ha-icon>
                        </button>
                      ` : g}
                  ${this._config.show_schedule ? this._schedule.renderButton({
      disabled: Q || _,
      hass: this.hass,
      timerEntity: this._config.timer_entity,
      targetEntityId: this._config.entity,
      feedback: this._feedback,
      onOpen: () => {
        const V = Array.isArray(t.attributes.operation_list) ? t.attributes.operation_list : [];
        this._schedule.openDialog({
          minutes: 30,
          action: b ? "turn_on" : "turn_off",
          mode: String(t.attributes.operation_mode || V[0] || ""),
          temperature: p ? Number(u) : $
        });
      }
    }) : g}
                </div>
              ` : ""}
        </div>

        <div class="slider-wrap ${this._isDragging ? "dragging" : ""} ${k ? "" : "collapsed"}">
          <div class="slider-row">
            ${Ot ? d`
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Decrease temperature"
                    ?disabled=${Q || _ || $ <= l}
                    tabindex=${Q ? "-1" : g}
                    @click=${Q ? g : () => this._stepTemp($, -m, l, h, m)}
                  >
                    <ha-icon icon="mdi:minus"></ha-icon>
                  </button>
                ` : g}
            <div class="slider-main">
              <div
                class="bubble ${k ? "" : "hidden"}"
                style="left:${Qt(C)};color:${B(z)};text-shadow:0 0 10px ${f(P, 0.45)};"
              >
                ${k ? `${m < 1 ? y.toFixed(1) : Math.round(y)}${o}` : ""}
              </div>
              <div class="slider-track-wrap">
                <div class="slider-track">
                  <div class="slider-fill" style=${Y}></div>
                  ${A !== null && X !== null ? d`
                        <div
                          class="curr-marker"
                          title=${`Current: ${O.toFixed(1)}${o}`}
                          style="left:${Qt(A)};background:${it};box-shadow:0 0 8px ${f(X, 0.75)};"
                        ></div>
                      ` : ""}
                </div>
                <input
                  type="range"
                  class=${k ? "" : "hidden-thumb"}
                  ?disabled=${!k || Q}
                  tabindex=${Q ? "-1" : g}
                  min=${l}
                  max=${h}
                  step=${m}
                  .value=${String($)}
                  aria-label="Target temperature"
                  aria-valuetext=${`${m < 1 ? y.toFixed(1) : Math.round(y)}${o}`}
                  style="--thumb-color:${z};--thumb-glow:${f(P, 0.55)};"
                  @input=${this._onInput}
                  @change=${this._onChange}
                />
              </div>
            </div>
            ${Ot ? d`
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Increase temperature"
                    ?disabled=${Q || _ || $ >= h}
                    tabindex=${Q ? "-1" : g}
                    @click=${Q ? g : () => this._stepTemp($, m, l, h, m)}
                  >
                    <ha-icon icon="mdi:plus"></ha-icon>
                  </button>
                ` : g}
          </div>
          <div class="range-labels">
            <span>${l}${o}</span>
            <span>${h}${o}</span>
          </div>
        </div>

        ${xt ? d`
              <div class="modes-row mm-pill-section" role="group" aria-label="Operation mode">
                <span class="modes-label mm-pill-label">
                  <ha-icon icon="mdi:tune-variant"></ha-icon>
                  <span>Mode</span>
                </span>
                <div class="mode-pills mm-pill-list">
                  ${wt.map((V) => {
      const T = ot === V, kt = V.toLowerCase() === "off" ? "background:color-mix(in srgb, var(--mm-text) 12%, var(--mm-bg-inner));border-color:color-mix(in srgb, var(--mm-text) 28%, transparent);color:var(--mm-text);" : `background:${f(P, 0.18)};border-color:${f(P, 0.45)};color:${B(z)};box-shadow:0 0 10px ${f(P, 0.25)};`;
      return d`
                      <button
                        type="button"
                        class="mode-pill ${T ? "active" : ""}"
                        ?disabled=${Q || _}
                        aria-disabled=${Q ? "true" : g}
                        aria-pressed=${T ? "true" : "false"}
                        style=${T ? kt : ""}
                        @click=${Q ? g : () => this._setOperationMode(V)}
                      >
                        ${sn(V)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${(vt = this._config.switches) != null && vt.length ? d`
              <div class="switches">
                ${this._config.switches.map((V) => {
      const T = this.hass.states[V];
      if (!T) return "";
      const tt = T.state === "unavailable", kt = !tt && T.state === "on", Bt = (T.attributes.friendly_name || V).replace(/^(?:Electric\s+)?Water Heater\s+/i, ""), qt = () => {
        var E;
        (E = this._config) != null && E.read_only || (tt ? (I(this, "light"), jt(this, V)) : (I(this, "selection"), this._feedback.run(
          () => this.hass.callService("switch", "toggle", {}, {
            entity_id: V
          })
        )));
      };
      return d`
                    <div
                      class="sw-tile ${kt ? "on" : ""} ${tt ? "unavailable" : ""}"
                      role=${Q ? g : "button"}
                      tabindex=${Q ? g : "0"}
                      aria-pressed=${kt ? "true" : "false"}
                      aria-label=${`${Bt}: ${T.state}`}
                      @click=${Q ? g : qt}
                      @keydown=${Q ? g : (E) => {
        (E.key === "Enter" || E.key === " ") && (E.preventDefault(), qt());
      }}
                      @contextmenu=${Q ? g : (E) => {
        var ht;
        (ht = this._config) != null && ht.read_only || (E.preventDefault(), I(this, "light"), jt(this, V));
      }}
                    >
                      <div class="sw-icon">
                        <ha-icon
                          .icon=${T.attributes.icon || "mdi:toggle-switch"}
                        ></ha-icon>
                      </div>
                      <div class="sw-info">
                        <div class="sw-name">${Bt}</div>
                        <div class="sw-state">${T.state}</div>
                      </div>
                    </div>
                  `;
    })}
              </div>
            ` : ""}
      </div>
      ${this._config.show_schedule ? this._schedule.renderDialog({
      hass: this.hass,
      entity: t,
      feedback: this._feedback,
      timerEntity: this._config.timer_entity,
      targetEntityId: this._config.entity,
      title: `Schedule ${this._config.name || t.attributes.friendly_name || this._config.entity}`,
      actions: [
        { value: "turn_off", label: "Turn Off" },
        { value: "turn_on", label: "Turn On" },
        { value: "set_mode", label: "Set Mode / Temperature" }
      ],
      modeLabel: "Operation Mode",
      modes: Array.isArray(t.attributes.operation_list) ? t.attributes.operation_list : [],
      showModeForActions: ["turn_on", "set_mode"],
      tempLabel: `Temperature (${o})`,
      tempMin: l,
      tempMax: h,
      tempStep: m,
      showTempForActions: ["turn_on", "set_mode"],
      onSubmit: ({ minutes: V, action: T, mode: tt, temperature: kt }) => {
        const Bt = He(this.hass, this._config.timer_entity);
        if (Bt) {
          this._schedule.startHaTimer(this.hass, Bt, V, this._feedback);
          return;
        }
        const qt = T === "turn_off" ? "Turn off" : T === "set_mode" ? `${tt || "Set"} ${kt}${o}` : `Turn on ${kt}${o}`, E = [];
        T === "turn_off" ? E.push({
          action: "water_heater.turn_off",
          target: { entity_id: this._config.entity }
        }) : (T === "turn_on" && E.push({
          action: "water_heater.turn_on",
          target: { entity_id: this._config.entity }
        }), tt && E.push({
          action: "water_heater.set_operation_mode",
          target: { entity_id: this._config.entity },
          data: { operation_mode: tt }
        }), Number.isNaN(kt) || E.push({
          action: "water_heater.set_temperature",
          target: { entity_id: this._config.entity },
          data: { temperature: kt }
        })), this._schedule.scheduleWithBackend({
          hass: this.hass,
          targetEntityId: this._config.entity,
          aliasName: this._config.name || t.attributes.friendly_name || this._config.entity,
          minutes: V,
          label: qt,
          feedback: this._feedback,
          steps: E
        });
      }
    }) : g}
    `;
  }
};
Ai.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftTemp: { state: !0 }
}, Ai.styles = [
  Pt,
  ai,
  Qs,
  ke,
  _e,
  ut`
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
let xn = Ai;
yt("matte-water-heater-card", xn);
function We(c) {
  if (!Array.isArray(c)) return [];
  const t = /* @__PURE__ */ new Set(), e = [];
  for (const i of c) {
    if (typeof i != "string") continue;
    const n = i.trim();
    !n || t.has(n) || (t.add(n), e.push(n));
  }
  return e;
}
function sa(c) {
  if (typeof c == "string") {
    const e = c.trim();
    return e ? { entity: e } : null;
  }
  if (!c || typeof c != "object") return null;
  const t = {};
  return typeof c.entity == "string" && c.entity.trim() && (t.entity = c.entity.trim()), typeof c.name == "string" && c.name.trim() && (t.name = c.name.trim()), typeof c.icon == "string" && c.icon.trim() && (t.icon = c.icon.trim()), c.rgb_color !== void 0 && (t.rgb_color = c.rgb_color), c.color_temp_kelvin !== void 0 && c.color_temp_kelvin !== null && Number.isFinite(Number(c.color_temp_kelvin)) && (t.color_temp_kelvin = Math.round(Number(c.color_temp_kelvin))), c.brightness_pct !== void 0 && c.brightness_pct !== null && Number.isFinite(Number(c.brightness_pct)) && (t.brightness_pct = Math.min(100, Math.max(1, Math.round(Number(c.brightness_pct))))), typeof c.effect == "string" && c.effect.trim() && (t.effect = c.effect.trim()), !t.entity && !t.name && t.rgb_color === void 0 && t.color_temp_kelvin === void 0 && t.brightness_pct === void 0 && !t.effect ? null : t;
}
function io(c) {
  var s, a, r;
  const t = (s = c.entity) == null ? void 0 : s.trim(), e = (a = c.name) == null ? void 0 : a.trim(), i = (r = c.icon) == null ? void 0 : r.trim();
  if (t && !e && !i && c.rgb_color === void 0 && c.color_temp_kelvin === void 0 && c.brightness_pct === void 0 && !c.effect)
    return t;
  const n = {};
  return t && (n.entity = t), e && (n.name = e), i && (n.icon = i), c.rgb_color !== void 0 && (n.rgb_color = c.rgb_color), c.color_temp_kelvin !== void 0 && (n.color_temp_kelvin = c.color_temp_kelvin), c.brightness_pct !== void 0 && (n.brightness_pct = c.brightness_pct), c.effect && (n.effect = c.effect), n;
}
const no = [2700, 4e3, 5500], so = /* @__PURE__ */ new Set(["hs", "xy", "rgb", "rgbw", "rgbww"]), ao = [
  { label: "Warm", rgb: [255, 196, 120] },
  { label: "Amber", rgb: [245, 158, 11] },
  { label: "Coral", rgb: [248, 113, 113] },
  { label: "Rose", rgb: [244, 114, 182] },
  { label: "Violet", rgb: [167, 139, 250] },
  { label: "Blue", rgb: [96, 165, 250] },
  { label: "Cyan", rgb: [56, 189, 248] },
  { label: "Mint", rgb: [52, 211, 153] }
], Pe = [245, 158, 11], an = [255, 179, 71], on = [207, 232, 255];
function $s(c, t) {
  return Math.abs(c[0] - t[0]) <= 10 && Math.abs(c[1] - t[1]) <= 10 && Math.abs(c[2] - t[2]) <= 10;
}
const Pi = class Pi extends ft {
  constructor() {
    super(), this._isDragging = !1, this._isDraggingKelvin = !1, this._lastEntityRef = null, this._lastRgbEntityRef = null, this._lastKelvinEntityRef = null, this._lastSceneRef = null, this._clearDraftTimer = null, this._clearRgbDraftTimer = null, this._clearKelvinDraftTimer = null, this._clearSceneTimer = null, this._ticker = new Jt(this), this._feedback = new Mt(this), this._schedule = new fe(this), this._optimistic = new De(this), this._gesture = new At({
      onTap: () => {
        const t = this._effectiveTapAction();
        !this.hass || !this._config || !w(t) || D(
          this,
          this.hass,
          t,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onHold: () => {
        !this.hass || !this._config || !w(this._config.hold_action) || D(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || !w(this._config.double_tap_action) || D(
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
        var t;
        return w((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return w((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._draftPct = null, this._draftRgb = null, this._draftKelvin = null, this._draftScene = null, this._modeTab = null;
  }
  _isEntityUnavailable() {
    var e, i, n, s;
    const t = (s = (n = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : s.state;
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
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._schedule.clear(), this._optimistic.clear(), this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null), this._clearRgbDraftTimer !== null && (window.clearTimeout(this._clearRgbDraftTimer), this._clearRgbDraftTimer = null), this._clearKelvinDraftTimer !== null && (window.clearTimeout(this._clearKelvinDraftTimer), this._clearKelvinDraftTimer = null), this._clearSceneTimer !== null && (window.clearTimeout(this._clearSceneTimer), this._clearSceneTimer = null), this._ticker.clear();
  }
  willUpdate(t) {
    var e, i, n, s;
    if (t.has("hass") && ((e = this._config) != null && e.entity)) {
      const a = (i = this.hass) == null ? void 0 : i.states[this._config.entity];
      this._optimistic.reconcile(a), !this._isDragging && this._draftPct !== null && a !== this._lastEntityRef && (this._draftPct = null), this._draftRgb !== null && a !== this._lastRgbEntityRef && (this._draftRgb = null), !this._isDraggingKelvin && this._draftKelvin !== null && a !== this._lastKelvinEntityRef && (this._draftKelvin = null);
    }
    t.has("hass") && this._draftScene !== null && ((n = this._config) != null && n.scene_entity) && ((s = this.hass) == null ? void 0 : s.states[this._config.scene_entity]) !== this._lastSceneRef && (this._draftScene = null);
  }
  updated() {
    var t, e;
    this._schedule.syncSelects(this.shadowRoot), this._schedule.syncHaTimer(this.hass, (t = this._config) == null ? void 0 : t.timer_entity, (e = this._config) == null ? void 0 : e.entity);
  }
  setConfig(t) {
    if (!t.entity) throw new Error("Light entity is required");
    this._config = {
      ...t,
      secondary_info: t.secondary_info || "state",
      accent: t.accent || "amber"
    }, this._ticker.sync(this._config.secondary_info);
  }
  getCardSize() {
    var i, n, s, a, r, o, l;
    const t = !!((i = this._config) != null && i.scene_entity) && We((n = this._config) == null ? void 0 : n.pinned_scenes).length > 0 || Array.isArray((s = this._config) == null ? void 0 : s.presets) && this._config.presets.length > 0;
    return ((a = this._config) == null ? void 0 : a.dimmable) === !1 && ((r = this._config) == null ? void 0 : r.color_support) === !1 && ((o = this._config) == null ? void 0 : o.color_temp) === !1 && !t && !((l = this._config) != null && l.show_effects) ? 1 : 3;
  }
  getGridOptions() {
    var i, n, s, a, r, o, l;
    const t = !!((i = this._config) != null && i.scene_entity) && We((n = this._config) == null ? void 0 : n.pinned_scenes).length > 0 || Array.isArray((s = this._config) == null ? void 0 : s.presets) && this._config.presets.length > 0;
    return ((a = this._config) == null ? void 0 : a.dimmable) === !1 && ((r = this._config) == null ? void 0 : r.color_support) === !1 && ((o = this._config) == null ? void 0 : o.color_temp) === !1 && !t && !((l = this._config) != null && l.show_effects) ? { columns: 6, rows: 1, min_columns: 6, min_rows: 1 } : { columns: 12, rows: "auto", min_columns: 6 };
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
      {},
      "light",
      { entity_id: this._config.entity }
    );
  }
  _selectSceneOption(t, e) {
    var n;
    this._draftScene = e, this._lastSceneRef = ((n = this.hass) == null ? void 0 : n.states[t]) ?? null, this._clearSceneTimer !== null && window.clearTimeout(this._clearSceneTimer), this._clearSceneTimer = window.setTimeout(() => {
      this._draftScene = null, this._clearSceneTimer = null;
    }, 1500), I(this, "selection");
    const i = this.hass.callService(
      "select",
      "select_option",
      { option: e },
      { entity_id: t }
    );
    i && typeof i.catch == "function" && i.catch(() => {
      this._draftScene = null;
    }), this._feedback.track(i);
  }
  _activatePreset(t) {
    var r;
    if (I(this, "selection"), t.entity) {
      const o = t.entity.includes(".") ? t.entity.split(".")[0] : "scene";
      this._feedback.run(
        () => this.hass.callService(o, "turn_on", {}, { entity_id: t.entity })
      );
      return;
    }
    const e = (r = this.hass) == null ? void 0 : r.states[this._config.entity], i = {};
    let n = !1, s = !1, a = !1;
    if (t.rgb_color !== void 0) {
      const o = mt(t.rgb_color, Pe);
      i.rgb_color = o, this._draftRgb = o, this._lastRgbEntityRef = e ?? null, n = !0, this._clearRgbDraftTimer !== null && window.clearTimeout(this._clearRgbDraftTimer), this._clearRgbDraftTimer = window.setTimeout(() => {
        this._draftRgb = null, this._clearRgbDraftTimer = null;
      }, 1500);
    } else if (t.color_temp_kelvin !== void 0) {
      const o = Math.round(Number(t.color_temp_kelvin));
      i.color_temp_kelvin = o, this._draftKelvin = o, this._lastKelvinEntityRef = e ?? null, s = !0, this._clearKelvinDraftTimer !== null && window.clearTimeout(this._clearKelvinDraftTimer), this._clearKelvinDraftTimer = window.setTimeout(() => {
        this._draftKelvin = null, this._clearKelvinDraftTimer = null;
      }, 1500);
    }
    if (t.brightness_pct !== void 0) {
      const o = Math.min(100, Math.max(1, Math.round(Number(t.brightness_pct))));
      i.brightness_pct = o, this._draftPct = o, this._lastEntityRef = e ?? null, a = !0, this._clearDraftTimer !== null && window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = window.setTimeout(() => {
        this._draftPct = null, this._clearDraftTimer = null;
      }, 1500);
    }
    t.effect && (i.effect = t.effect), this._optimistic.run(!0, e, this._feedback, () => {
      const o = this.hass.callService("light", "turn_on", i, {
        entity_id: this._config.entity
      });
      return o && typeof o.catch == "function" && o.catch(() => {
        n && (this._draftRgb = null), s && (this._draftKelvin = null), a && (this._draftPct = null);
      }), o;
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
    }, 1500), I(this, "light");
    const i = e === 0 ? this.hass.callService("light", "turn_off", {}, { entity_id: this._config.entity }) : this.hass.callService(
      "light",
      "turn_on",
      { brightness_pct: e },
      { entity_id: this._config.entity }
    );
    i && typeof i.catch == "function" && i.catch(() => {
      this._draftPct = null;
    }), this._feedback.track(i);
  }
  _setKelvin(t, e = "selection") {
    var n;
    this._isDraggingKelvin = !1, this._draftKelvin = t, this._lastKelvinEntityRef = ((n = this.hass) == null ? void 0 : n.states[this._config.entity]) ?? null, this._clearKelvinDraftTimer !== null && window.clearTimeout(this._clearKelvinDraftTimer), this._clearKelvinDraftTimer = window.setTimeout(() => {
      this._draftKelvin = null, this._clearKelvinDraftTimer = null;
    }, 1500), I(this, e);
    const i = this.hass.callService(
      "light",
      "turn_on",
      { color_temp_kelvin: t },
      { entity_id: this._config.entity }
    );
    i && typeof i.catch == "function" && i.catch(() => {
      this._draftKelvin = null;
    }), this._feedback.track(i);
  }
  _setEffect(t) {
    this._feedback.callService(
      this.hass,
      "light",
      "turn_on",
      { effect: t },
      "selection",
      { entity_id: this._config.entity }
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
    this._modeTab = t, I(this, "selection");
  }
  _setRgbColor(t) {
    this._draftRgb = null, this._feedback.callService(
      this.hass,
      "light",
      "turn_on",
      { rgb_color: t },
      "selection",
      { entity_id: this._config.entity }
    );
  }
  _onColorInput(t, e) {
    const i = t.target.value;
    this._draftRgb = mt(i, e);
  }
  _onColorChange(t, e) {
    const i = t.target.value, n = mt(i, e);
    this._setRgbColor(n);
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return Wt(this._config.entity);
    const e = t.state === "on", i = t.state === "unavailable" || t.state === "unknown", n = i ? !1 : this._optimistic.value ?? e, s = this._config.show_power !== !1, a = Array.isArray(t.attributes.supported_color_modes) ? t.attributes.supported_color_modes.map((E) => String(E).toLowerCase()) : [], r = a.length > 0, o = this._config.dimmable !== void 0 ? !!this._config.dimmable : r ? a.some((E) => E !== "onoff" && E !== "unknown") : !0, l = this._config.color_support !== void 0 ? !!this._config.color_support : r ? a.some((E) => so.has(E)) : !1, h = this._config.color_temp !== void 0 ? !!this._config.color_temp : r ? a.includes("color_temp") : !1, m = l && h, u = m ? this._modeTab ?? (t.attributes.color_mode === "color_temp" ? "white" : "color") : h ? "white" : "color", p = S[this._config.accent || "amber"] || S.amber, _ = mt(p.hex, Pe), v = t.attributes.rgb_color, k = n && Array.isArray(v) && v.length >= 3 && !v.slice(0, 3).some((E) => Number.isNaN(Number(E))) ? mt(v, _) : null, y = this._draftRgb ?? k ?? _, $ = Z(y), x = t.attributes.brightness, C = x != null && x !== "" && !Number.isNaN(Number(x)), R = C ? Math.min(100, Math.max(0, Math.round(Number(x) / 255 * 100))) : n ? 100 : 0, L = Math.min(100, Math.max(0, this._draftPct ?? R)), O = Number(t.attributes.min_color_temp_kelvin ?? 2e3), j = Number(t.attributes.max_color_temp_kelvin ?? 6500), A = !Number.isNaN(O) && O > 0 ? O : 2e3, M = !Number.isNaN(j) && j > A ? j : Math.max(A + 500, 6500), F = t.attributes.color_temp_kelvin, G = F != null && F !== "" && !Number.isNaN(Number(F)), P = G ? Math.min(M, Math.max(A, Math.round(Number(F)))) : Math.round((A + M) / 2), z = Math.min(M, Math.max(A, Math.round(this._draftKelvin ?? P))), X = M > A ? Math.min(100, Math.max(0, (z - A) / (M - A) * 100)) : 0, it = xe(an, on, X / 100), rt = Z(it), Y = !i && (n || this._draftPct !== null), q = !i && (n || this._draftKelvin !== null), ct = n || this._draftRgb !== null, gt = ct ? `background:${f(y, 0.18)};color:${$};box-shadow:0 0 14px ${f(y, 0.34)};` : "", pt = Y ? `width:${Qt(L)};opacity:1;background:linear-gradient(to right, ${f(y, 0.65)} 0%, ${$} 100%);box-shadow:0 0 12px ${f(y, 0.55)}, 0 0 24px ${f(y, 0.28)};` : "width:0%;opacity:0;box-shadow:none;", _t = q ? `width:${Qt(X)};opacity:1;background:linear-gradient(to right, #FFB347 0%, ${rt} 100%);box-shadow:0 0 12px ${f(it, 0.55)}, 0 0 24px ${f(it, 0.28)};` : "width:0%;opacity:0;box-shadow:none;", N = q ? "background:linear-gradient(to right, rgba(255, 179, 71, 0.22), rgba(207, 232, 255, 0.22));" : "", K = this._config.name || t.attributes.friendly_name || this._config.entity, at = this._config.icon || t.attributes.icon || "mdi:lightbulb", et = i ? t.state : n ? o && C ? `On · ${L}%` : "On" : "Off", lt = this._config.secondary_info, dt = Yt(t, lt, et), wt = lt === "last-changed" || lt === "last-updated", ot = this._config.show_effects && Array.isArray(t.attributes.effect_list) ? t.attributes.effect_list.filter((E) => typeof E == "string" && E.trim() !== "") : [], xt = t.attributes.effect, Ot = no.filter((E) => E >= A && E <= M), zt = typeof this._config.scene_entity == "string" && this._config.scene_entity.trim() ? this._config.scene_entity.trim() : "", Ut = zt ? We(this._config.pinned_scenes) : [], $t = zt ? this.hass.states[zt] : void 0, Lt = !$t || $t.state === "unavailable" || $t.state === "unknown", Q = this._draftScene ?? ($t == null ? void 0 : $t.state) ?? "", Ht = Array.isArray(this._config.presets) ? this._config.presets.map(sa).filter((E) => !!E) : [], It = Ut.length > 0 || Ht.length > 0, Ct = !!this._config.collapse_when_off && !n && this._draftPct === null && this._draftRgb === null && this._draftKelvin === null, nt = Ct || !o && !l && !h && !It && ot.length === 0, vt = !Ct && o, V = !Ct && m, T = !Ct && l && (!m || u === "color"), tt = !Ct && h && (!m || u === "white"), kt = !Ct && It, Bt = !Ct && ot.length > 0, qt = w(this._effectiveTapAction()) || w(this._config.hold_action) || w(this._config.double_tap_action);
    return d`
      <div
        class="card ${nt ? "compact" : ""} ${i ? "unavailable" : ""} ${this._feedback.stateClass}"
      >
        ${this._feedback.renderConfirm()}
        <div
          class="header ${qt ? "interactive" : ""}"
          role=${qt ? "button" : g}
          tabindex=${qt ? "0" : g}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointerup=${this._gesture.onPointerUp}
          @pointercancel=${this._gesture.onPointerCancel}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div class="icon-circle" style=${gt}>
            <ha-icon .icon=${at}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${K}</div>
            ${dt ? d`<div
                  class="sub"
                  style=${`${n ? `color:${B($)};` : ""}${wt ? "text-transform:none;" : ""}`}
                >
                  ${dt}
                </div>` : ""}
          </div>
          ${o && Y || s || this._config.show_schedule ? d`
                <div class="header-right">
                  ${o && Y ? d`<div class="right-pct" style="color:${B($)};">
                        ${L}%
                      </div>` : g}
                  ${s ? d`
                        <button
                          type="button"
                          class="power-btn"
                          ?disabled=${i}
                          aria-label=${n ? "Turn off" : "Turn on"}
                          aria-pressed=${n ? "true" : "false"}
                          style=${n ? `background:${f(y, 0.18)};border-color:${f(y, 0.45)};color:${B($)};box-shadow:0 0 10px ${f(y, 0.25)};` : ""}
                          @pointerdown=${(E) => E.stopPropagation()}
                          @pointerup=${(E) => E.stopPropagation()}
                          @contextmenu=${(E) => E.stopPropagation()}
                          @keydown=${(E) => E.stopPropagation()}
                          @click=${(E) => {
      E.stopPropagation(), i || this._togglePower(n);
    }}
                        >
                          <ha-icon .icon=${"mdi:power"}></ha-icon>
                        </button>
                      ` : g}
                  ${this._config.show_schedule ? this._schedule.renderButton({
      disabled: i,
      hass: this.hass,
      timerEntity: this._config.timer_entity,
      targetEntityId: this._config.entity,
      feedback: this._feedback,
      onOpen: () => this._schedule.openDialog({
        minutes: 30,
        action: n ? "turn_off" : "turn_on",
        level: L > 0 ? L : 100
      })
    }) : g}
                </div>
              ` : g}
        </div>

        ${vt ? d`
              <div class="slider-wrap ${this._isDragging ? "dragging" : ""}">
                <div
                  class="mm-drag-bubble ${this._isDragging && Y ? "" : "hidden"}"
                  style="${ei(L)}color:${B($)};--mm-bubble-border:${f(y, 0.48)};--mm-bubble-glow:0 0 12px ${f(y, 0.22)};"
                >
                  ${this._isDragging && Y ? `${L}%` : ""}
                </div>
                <div class="slider-track-wrap">
                  <div class="slider-track">
                    <div class="slider-fill" style=${pt}></div>
                  </div>
                  <input
                    type="range"
                    class=${Y ? "" : "hidden-thumb"}
                    ?disabled=${i}
                    min="0"
                    max="100"
                    step="1"
                    .value=${String(L)}
                    aria-label="Brightness"
                    aria-valuetext=${`${L}%`}
                    style="--thumb-color:${$};--thumb-glow:${f(y, 0.55)};"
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
                  tabindex=${i ? "-1" : g}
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
                  tabindex=${i ? "-1" : g}
                  aria-selected=${u === "white" ? "true" : "false"}
                  class="mode-btn ${u === "white" ? "active" : ""}"
                  @click=${() => this._setModeTab("white")}
                >
                  White
                </button>
              </div>
            ` : ""}
        ${T ? d`
              <div class="color-row">
                <div class="swatches">
                  ${ao.map((E) => {
      const ht = Z(E.rgb), Kt = n && k !== null && $s(k, E.rgb) ? `background:${ht};border-color:${ht};transform:scale(1.1);box-shadow:0 0 0 2px var(--mm-bg), 0 0 0 3.5px ${ht}, 0 0 12px ${f(E.rgb, 0.45)};` : `background:${ht};`;
      return d`
                      <button
                        type="button"
                        class="swatch"
                        ?disabled=${i}
                        tabindex=${i ? "-1" : g}
                        style=${Kt}
                        title=${E.label}
                        aria-label=${E.label}
                        @click=${() => this._setRgbColor(E.rgb)}
                      ></button>
                    `;
    })}
                </div>
                <label
                  class="color-picker-wrap"
                  title="Custom color"
                  style=${ct && k ? `border-color:${f(y, 0.6)};box-shadow:0 0 10px ${f(y, 0.3)};color:${$};` : ""}
                >
                  <ha-icon icon="mdi:palette"></ha-icon>
                  <input
                    type="color"
                    ?disabled=${i}
                    tabindex=${i ? "-1" : g}
                    aria-label="Custom color"
                    .value=${$}
                    @input=${(E) => this._onColorInput(E, y)}
                    @change=${(E) => this._onColorChange(E, y)}
                  />
                </label>
              </div>
            ` : ""}
        ${tt ? d`
              <div class="kelvin-panel">
                <div class="slider-wrap ${this._isDraggingKelvin ? "dragging" : ""}">
                  <div
                    class="mm-drag-bubble ${this._isDraggingKelvin && q ? "" : "hidden"}"
                    style="${ei(X)}color:${B(rt)};--mm-bubble-border:${f(it, 0.48)};--mm-bubble-glow:0 0 12px ${f(it, 0.22)};"
                  >
                    ${this._isDraggingKelvin && q ? `${z}K` : ""}
                  </div>
                  <div class="slider-track-wrap">
                    <div class="slider-track" style=${N}>
                      <div class="slider-fill" style=${_t}></div>
                    </div>
                    <input
                      type="range"
                      class=${q ? "" : "hidden-thumb"}
                      ?disabled=${i}
                      min=${String(A)}
                      max=${String(M)}
                      step="1"
                      .value=${String(z)}
                      aria-label="Color temperature"
                      aria-valuetext=${`${z}K`}
                      style="--thumb-color:${rt};--thumb-glow:${f(it, 0.55)};"
                      @input=${this._onKelvinInput}
                      @change=${(E) => this._onKelvinChange(E, A, M)}
                    />
                  </div>
                </div>
                ${Ot.length > 0 ? d`
                      <div class="kelvin-presets" role="group" aria-label="Kelvin presets">
                        ${Ot.map((E) => {
      const ht = M > A ? (E - A) / (M - A) : 0, st = xe(an, on, ht), Kt = Z(st), Vt = (n || this._draftKelvin !== null) && (G || this._draftKelvin !== null) && Math.abs(z - E) <= 100 && (!l || t.attributes.color_mode === "color_temp" || this._draftKelvin !== null);
      return d`
                            <button
                              type="button"
                              class="chip-btn"
                              ?disabled=${i}
                              tabindex=${i ? "-1" : g}
                              aria-pressed=${Vt ? "true" : "false"}
                              style=${Vt ? `background:${f(st, 0.18)};border-color:${f(st, 0.48)};color:${B(Kt)};box-shadow:0 0 10px ${f(st, 0.25)};` : ""}
                              @click=${() => this._setKelvin(E)}
                            >
                              ${E}K
                            </button>
                          `;
    })}
                      </div>
                    ` : g}
              </div>
            ` : ""}
        ${kt ? d`
              <div class="presets-row mm-pill-section" role="group" aria-label="Presets and scenes">
                <span class="presets-label mm-pill-label">
                  <ha-icon .icon=${"mdi:palette-outline"}></ha-icon>
                  <span>Presets</span>
                </span>
                <div class="presets-pills mm-pill-list">
                  ${Ut.map((E) => {
      const ht = n && Q === E;
      return d`
                      <button
                        type="button"
                        class="chip-btn preset-pill"
                        ?disabled=${i || Lt}
                        tabindex=${i || Lt ? "-1" : g}
                        aria-pressed=${ht ? "true" : "false"}
                        style=${ht ? `background:${f(y, 0.18)};border-color:${f(y, 0.48)};color:${B($)};box-shadow:0 0 10px ${f(y, 0.25)};` : ""}
                        @click=${() => this._selectSceneOption(zt, E)}
                      >
                        <span>${E}</span>
                      </button>
                    `;
    })}
                  ${Ht.map((E) => {
      var Le, Se;
      if (E.entity) {
        const le = this.hass.states[E.entity], qi = E.name || ((Le = le == null ? void 0 : le.attributes) == null ? void 0 : Le.friendly_name) || E.entity, Zt = E.icon || ((Se = le == null ? void 0 : le.attributes) == null ? void 0 : Se.icon) || "mdi:palette-outline";
        return d`
                        <button
                          type="button"
                          class="chip-btn preset-pill"
                          ?disabled=${i}
                          tabindex=${i ? "-1" : g}
                          @click=${() => this._activatePreset(E)}
                        >
                          <ha-icon .icon=${Zt}></ha-icon>
                          <span>${qi}</span>
                        </button>
                      `;
      }
      const ht = E.rgb_color !== void 0, st = ht ? mt(E.rgb_color, Pe) : E.color_temp_kelvin !== void 0 ? xe(
        an,
        on,
        M > A ? Math.min(1, Math.max(0, (E.color_temp_kelvin - A) / (M - A))) : 0.5
      ) : y, Kt = Z(st), Vt = E.name || (E.color_temp_kelvin !== void 0 ? `${E.color_temp_kelvin}K` : E.brightness_pct !== void 0 ? `${E.brightness_pct}%` : "Preset"), ce = ht || E.color_temp_kelvin !== void 0 || E.brightness_pct !== void 0 || !!E.effect, oe = !ht || k !== null && $s(this._draftRgb ?? k, st), ji = E.color_temp_kelvin === void 0 || (G || this._draftKelvin !== null) && Math.abs(z - E.color_temp_kelvin) <= 100 && (!l || t.attributes.color_mode === "color_temp" || this._draftKelvin !== null), oi = E.brightness_pct === void 0 || (C || this._draftPct !== null) && Math.abs(L - E.brightness_pct) <= 3, Oe = !E.effect || xt === E.effect, ze = n && ce && oe && ji && oi && Oe;
      return d`
                      <button
                        type="button"
                        class="chip-btn preset-pill"
                        ?disabled=${i}
                        tabindex=${i ? "-1" : g}
                        aria-pressed=${ze ? "true" : "false"}
                        style=${ze ? `background:${f(st, 0.18)};border-color:${f(st, 0.48)};color:${B(Kt)};box-shadow:0 0 10px ${f(st, 0.25)};` : ""}
                        @click=${() => this._activatePreset(E)}
                      >
                        ${E.icon ? d`<ha-icon .icon=${E.icon}></ha-icon>` : ht || E.color_temp_kelvin !== void 0 ? d`<span
                                class="preset-dot"
                                style="background:${Kt};box-shadow:0 0 6px ${f(st, 0.5)};"
                              ></span>` : g}
                        <span>${Vt}</span>
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : g}
        ${Bt ? d`
              <div class="effects-row mm-pill-section" role="group" aria-label="Light effects">
                <span class="effects-label mm-pill-label">
                  <ha-icon icon="mdi:auto-fix"></ha-icon>
                  <span>Effect</span>
                </span>
                <div class="effects-pills mm-pill-list">
                  ${ot.map((E) => {
      const ht = n && xt === E;
      return d`
                      <button
                        type="button"
                        class="chip-btn"
                        ?disabled=${i}
                        tabindex=${i ? "-1" : g}
                        aria-pressed=${ht ? "true" : "false"}
                        style=${ht ? `background:${f(y, 0.18)};border-color:${f(y, 0.48)};color:${B($)};box-shadow:0 0 10px ${f(y, 0.25)};` : ""}
                        @click=${() => this._setEffect(E)}
                      >
                        ${E}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}
      </div>
      ${this._config.show_schedule ? this._schedule.renderDialog({
      hass: this.hass,
      entity: t,
      feedback: this._feedback,
      timerEntity: this._config.timer_entity,
      targetEntityId: this._config.entity,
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
      onSubmit: ({ minutes: E, action: ht, level: st }) => {
        const Kt = He(this.hass, this._config.timer_entity);
        if (Kt) {
          this._schedule.startHaTimer(this.hass, Kt, E, this._feedback);
          return;
        }
        const Vt = this._config.entity.split(".")[0] === "scene" ? "scene" : "light", ce = ht === "turn_on" ? o ? `On ${Math.round(st)}%` : "Turn on" : "Turn off", oe = {};
        ht === "turn_on" && Vt === "light" && o && st > 0 && (oe.brightness_pct = Math.min(100, Math.max(1, Math.round(st)))), this._schedule.scheduleWithBackend({
          hass: this.hass,
          targetEntityId: this._config.entity,
          aliasName: K,
          minutes: E,
          label: ce,
          feedback: this._feedback,
          steps: [
            {
              action: `${Vt}.${ht === "turn_off" ? "turn_off" : "turn_on"}`,
              target: { entity_id: this._config.entity },
              ...Object.keys(oe).length > 0 ? { data: oe } : {}
            }
          ]
        });
      }
    }) : g}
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
  Pt,
  ai,
  ke,
  _e,
  ut`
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
let $n = Pi;
const ks = [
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
], Ss = [
  "accent",
  "secondary_info",
  "tap_action",
  "hold_action",
  "double_tap_action"
], oo = [
  {
    name: "entity",
    required: !0,
    selector: { entity: { domain: "light" } }
  },
  H(
    { name: "name", selector: { text: {} } },
    { name: "icon", selector: { icon: {} } }
  ),
  W("Controls & Features", "mdi:tune-variant", [
    H(
      { name: "show_power", selector: { boolean: {} } },
      { name: "show_schedule", selector: { boolean: {} } }
    ),
    Re(),
    H(
      { name: "dimmable", selector: { boolean: {} } },
      { name: "color_support", selector: { boolean: {} } }
    ),
    H(
      { name: "color_temp", selector: { boolean: {} } },
      { name: "show_effects", selector: { boolean: {} } }
    ),
    { name: "collapse_when_off", selector: { boolean: {} } }
  ])
], ro = [
  W("Appearance", "mdi:palette-outline", [
    H(
      {
        name: "accent",
        selector: {
          select: {
            options: ie,
            mode: "dropdown"
          }
        }
      },
      {
        name: "secondary_info",
        selector: {
          select: {
            options: te,
            mode: "dropdown"
          }
        }
      }
    )
  ]),
  Rt()
], co = [
  {
    name: "scene_entity",
    selector: { entity: { domain: "select" } }
  }
], lo = [
  H(
    { name: "name", selector: { text: {} } },
    { name: "icon", selector: { icon: {} } }
  ),
  H(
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
], Ts = [
  {
    name: "entity",
    required: !0,
    selector: { entity: { domain: ["scene", "script"] } }
  },
  H(
    { name: "name", selector: { text: {} } },
    { name: "icon", selector: { icon: {} } }
  )
], Ue = Nt({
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
}), Ke = Dt({
  timer_entity: "Optional native HA timer.* helper (enable restore: true and use a timer.finished automation for cross-device scheduling). Leave blank for browser fallback.",
  dimmable: "Auto-detected from supported_color_modes if omitted.",
  color_support: "Auto-detected from supported_color_modes if omitted.",
  color_temp: "Auto-detected from supported_color_modes if omitted.",
  collapse_when_off: "Hides sliders, swatches, presets, and effects when off.",
  show_effects: "Shown when the light exposes an effect_list.",
  scene_entity: "Optional companion select.* entity (e.g. Govee scenes) to pin favorites."
}), Mi = class Mi extends ft {
  constructor() {
    super(), this._presetsExpanded = !1, this._sceneFilter = "", this._pendingScenes = [];
  }
  setConfig(t) {
    this._config = { ...t };
  }
  _emitConfig(t) {
    this._config = t, Ws(this, t);
  }
  _getSavedPresets() {
    var t;
    return (((t = this._config) == null ? void 0 : t.presets) ?? []).map(sa).filter((e) => !!e);
  }
  _emitPresets(t) {
    const e = { ...this._config };
    t.length === 0 ? delete e.presets : e.presets = t.map(io), this._emitConfig(e);
  }
  _pickFormData(t) {
    const e = {};
    for (const i of t)
      i === "show_power" && this._config[i] === void 0 ? e[i] = !0 : this._config[i] !== void 0 && (e[i] = this._config[i]);
    return e;
  }
  _handleSectionChanged(t, e) {
    var s;
    e.stopPropagation();
    const i = ((s = e.detail) == null ? void 0 : s.value) ?? {}, n = { ...this._config };
    for (const a of t) {
      const r = i[a];
      r == null || r === "" ? delete n[a] : n[a] = r;
    }
    this._emitConfig(n);
  }
  _handleSceneEntityChanged(t) {
    var a, r, o;
    t.stopPropagation();
    const e = ((a = t.detail) == null ? void 0 : a.value) ?? {}, i = typeof e.scene_entity == "string" ? e.scene_entity.trim() : "", n = ((o = (r = this._config) == null ? void 0 : r.scene_entity) == null ? void 0 : o.trim()) ?? "", s = { ...this._config };
    i ? (s.scene_entity = i, i !== n && (delete s.pinned_scenes, this._sceneFilter = "")) : (delete s.scene_entity, delete s.pinned_scenes, this._sceneFilter = ""), this._emitConfig(s);
  }
  _togglePinnedScene(t) {
    var a;
    const e = We((a = this._config) == null ? void 0 : a.pinned_scenes), n = e.includes(t) ? e.filter((r) => r !== t) : [...e, t], s = { ...this._config };
    n.length === 0 ? delete s.pinned_scenes : s.pinned_scenes = n, this._emitConfig(s);
  }
  _clearPinnedScenes() {
    const t = { ...this._config };
    delete t.pinned_scenes, this._emitConfig(t);
  }
  _onMoodPresetChanged(t, e) {
    var p;
    e.stopPropagation();
    const i = this._getSavedPresets(), n = i[t];
    if (!n) return;
    const s = ((p = e.detail) == null ? void 0 : p.value) ?? {}, a = {};
    typeof s.name == "string" && s.name.trim() && (a.name = s.name.trim()), typeof s.icon == "string" && s.icon.trim() && (a.icon = s.icon.trim());
    const r = n.rgb_color !== void 0 ? mt(n.rgb_color, Pe) : null, o = Array.isArray(s.rgb_color) && s.rgb_color.length >= 3 ? mt(s.rgb_color, Pe) : null, h = s.color_temp_kelvin !== void 0 && s.color_temp_kelvin !== null && s.color_temp_kelvin !== "" && Number.isFinite(Number(s.color_temp_kelvin)) ? Math.round(Number(s.color_temp_kelvin)) : void 0, m = o !== null && JSON.stringify(o) !== JSON.stringify(r), u = h !== void 0 && h !== n.color_temp_kelvin;
    m && o ? a.rgb_color = o : u && h !== void 0 ? a.color_temp_kelvin = h : o !== null ? a.rgb_color = o : h !== void 0 && (a.color_temp_kelvin = h), s.brightness_pct !== void 0 && s.brightness_pct !== null && s.brightness_pct !== "" && Number.isFinite(Number(s.brightness_pct)) && (a.brightness_pct = Math.min(100, Math.max(1, Math.round(Number(s.brightness_pct))))), n.effect && (a.effect = n.effect), i[t] = a, this._emitPresets(i);
  }
  _onHaScenePresetChanged(t, e) {
    var a;
    e.stopPropagation();
    const i = this._getSavedPresets(), n = ((a = e.detail) == null ? void 0 : a.value) ?? {}, s = typeof n.entity == "string" ? n.entity.trim() : "";
    if (!s)
      i.splice(t, 1);
    else {
      const r = { entity: s };
      typeof n.name == "string" && n.name.trim() && (r.name = n.name.trim()), typeof n.icon == "string" && n.icon.trim() && (r.icon = n.icon.trim()), i[t] = r;
    }
    this._emitPresets(i);
  }
  _onPendingSceneChanged(t, e) {
    var r;
    e.stopPropagation();
    const i = ((r = e.detail) == null ? void 0 : r.value) ?? {}, n = typeof i.entity == "string" ? i.entity.trim() : "", s = typeof i.name == "string" ? i.name.trim() : "", a = typeof i.icon == "string" ? i.icon.trim() : "";
    if (n) {
      this._pendingScenes = this._pendingScenes.filter((h, m) => m !== t);
      const o = this._getSavedPresets(), l = { entity: n };
      s && (l.name = s), a && (l.icon = a), o.push(l), this._emitPresets(o);
    } else
      this._pendingScenes = this._pendingScenes.map(
        (o, l) => l === t ? { entity: "", ...s ? { name: s } : {}, ...a ? { icon: a } : {} } : o
      );
  }
  _movePreset(t, e) {
    const i = this._getSavedPresets(), n = t + e;
    if (n < 0 || n >= i.length) return;
    const s = [...i];
    [s[t], s[n]] = [s[n], s[t]], this._emitPresets(s);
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
    var h, m, u;
    if (!this.hass || !this._config) return d``;
    const t = this._getSavedPresets(), e = ((h = this._config.scene_entity) == null ? void 0 : h.trim()) ?? "", i = e ? We(this._config.pinned_scenes) : [], n = i.length + t.length, s = e ? (u = (m = this.hass.states[e]) == null ? void 0 : m.attributes) == null ? void 0 : u.options : void 0, a = Array.isArray(s) ? s.map((p) => String(p)) : [], r = Array.from(/* @__PURE__ */ new Set([...a, ...i])), o = this._sceneFilter.trim().toLowerCase(), l = o ? r.filter((p) => p.toLowerCase().includes(o)) : r;
    return d`
      <div class="editor">
        <ha-form
          .hass=${this.hass}
          .data=${this._pickFormData(ks)}
          .schema=${oo}
          .computeLabel=${Ue}
          .computeHelper=${Ke}
          @value-changed=${(p) => this._handleSectionChanged(ks, p)}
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
                    .schema=${co}
                    .computeLabel=${Ue}
                    .computeHelper=${Ke}
                    @value-changed=${this._handleSceneEntityChanged}
                  ></ha-form>

                  ${e ? d`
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
                                ` : g}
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
                              ` : g}
                          ${l.length > 0 ? d`
                                <div class="pin-grid" role="group" aria-label="Pin scenes">
                                  ${l.map((p) => {
      const _ = i.includes(p);
      return d`
                                      <button
                                        type="button"
                                        class="pin-chip ${_ ? "pinned" : ""}"
                                        aria-pressed=${_ ? "true" : "false"}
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
                      ` : g}

                  <div class="subsection-title">Custom Mood Presets &amp; HA Scenes</div>
                  <div class="section-hint">
                    Add custom RGB/Kelvin presets or link Home Assistant scene/script entities.
                  </div>

                  ${t.map(
      (p, _) => d`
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
        ...p.rgb_color !== void 0 ? { rgb_color: mt(p.rgb_color, Pe) } : {},
        ...p.color_temp_kelvin !== void 0 ? { color_temp_kelvin: p.color_temp_kelvin } : {},
        ...p.brightness_pct !== void 0 ? { brightness_pct: p.brightness_pct } : {}
      }}
                          .schema=${p.entity !== void 0 ? Ts : lo}
                          .computeLabel=${Ue}
                          .computeHelper=${Ke}
                          @value-changed=${(v) => p.entity !== void 0 ? this._onHaScenePresetChanged(_, v) : this._onMoodPresetChanged(_, v)}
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
                            ?disabled=${_ === t.length - 1}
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
      (p, _) => d`
                      <div class="preset-row">
                        <ha-form
                          class="preset-form"
                          .hass=${this.hass}
                          .data=${{
        entity: p.entity ?? "",
        name: p.name ?? "",
        icon: p.icon ?? ""
      }}
                          .schema=${Ts}
                          .computeLabel=${Ue}
                          .computeHelper=${Ke}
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
              ` : g}
        </div>

        <ha-form
          .hass=${this.hass}
          .data=${this._pickFormData(Ss)}
          .schema=${ro}
          .computeLabel=${Ue}
          .computeHelper=${Ke}
          @value-changed=${(p) => this._handleSectionChanged(Ss, p)}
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
}, Mi.styles = ut`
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
let kn = Mi;
yt("matte-light-card-editor", kn);
yt("matte-light-card", $n);
const Ni = class Ni extends ft {
  constructor() {
    super(...arguments), this._ticker = new Jt(this), this._feedback = new Mt(this), this._gestures = new At({
      onTap: () => {
        !this.hass || !this._config || (w(this._config.tap_action) ? D(
          this,
          this.hass,
          this._config.tap_action,
          this._config.progress_entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isEntityUnavailable() && D(this, this.hass, { action: "more-info" }, this._config.progress_entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || D(
          this,
          this.hass,
          this._config.hold_action,
          this._config.progress_entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || D(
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
        return w((t = this._config) == null ? void 0 : t.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var t;
        return w((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return w((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    });
  }
  _isEntityUnavailable() {
    var i, n, s, a, r, o;
    const t = (s = (i = this.hass) == null ? void 0 : i.states) == null ? void 0 : s[((n = this._config) == null ? void 0 : n.progress_entity) ?? ""], e = (a = this._config) != null && a.running_entity ? (o = (r = this.hass) == null ? void 0 : r.states) == null ? void 0 : o[this._config.running_entity] : void 0;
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
        H(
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
        W("Cycle Details & Pills", "mdi:washing-machine", [
          H(
            { name: "phase_entity", selector: { entity: { domain: "sensor" } } },
            {
              name: "time_left_entity",
              selector: { entity: { domain: "sensor" } }
            }
          ),
          H(
            {
              name: "idle_text_entity",
              selector: { entity: { domain: "sensor" } }
            },
            { name: "idle_prefix", selector: { text: {} } }
          ),
          { name: "pills", selector: { entity: { multiple: !0 } } },
          { name: "always_show_bar", selector: { boolean: {} } }
        ]),
        W("Appearance", "mdi:palette-outline", [
          H(
            {
              name: "accent",
              selector: {
                select: {
                  options: ie,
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
                options: te,
                mode: "dropdown"
              }
            }
          }
        ]),
        Rt()
      ],
      computeLabel: Nt({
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
      computeHelper: Dt({
        progress_entity: "Numeric 0–100% progress sensor.",
        always_show_bar: "Keep the progress bar visible even when idle."
      })
    };
  }
  render() {
    var A, M, F, G;
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.progress_entity];
    if (!t) return Wt(this._config.progress_entity);
    const e = this._config.running_entity ? this.hass.states[this._config.running_entity] : void 0, i = !t || t.state === "unavailable" || (e ? e.state === "unavailable" : !1), n = !i && (this._config.running_entity ? (e == null ? void 0 : e.state) === "on" : !!this._config.always_show_bar), s = !i && (n || !!this._config.always_show_bar), a = (P) => {
      if (!P) return !1;
      const z = P.trim().toLowerCase();
      return z !== "" && z !== "unavailable" && z !== "unknown";
    }, r = Number(t == null ? void 0 : t.state), o = Number.isNaN(r) ? 0 : Math.min(100, Math.max(0, Math.round(r))), l = this._config.phase_entity ? (A = this.hass.states[this._config.phase_entity]) == null ? void 0 : A.state : void 0, h = a(l) ? l : "Running", m = this._config.time_left_entity ? (M = this.hass.states[this._config.time_left_entity]) == null ? void 0 : M.state : void 0, u = m !== void 0 ? Number(m) : NaN, p = a(m) ? Number.isNaN(u) ? m : u > 0 ? `${u} min left` : "" : "", _ = S[this._config.accent || "blue"] || S.blue, v = i ? null : si(
      t,
      this._config.thresholds,
      !!this._config.auto_color
    ), b = v ? { hex: v.hex, bg: v.bg, border: v.border } : _, k = this._config.idle_text_entity ? this.hass.states[this._config.idle_text_entity] : void 0, y = !!(k && a(k.state)), $ = ((F = k == null ? void 0 : k.attributes) == null ? void 0 : F.unit_of_measurement) || "", x = i ? "Unavailable" : n ? `${h}${p ? ` · ${p}` : ""}` : "Idle · Off", C = this._config.secondary_info, R = Yt(
      t,
      C,
      x
    ), L = (!C || C === "state") && !i && n, O = w(this._config.tap_action) || w(this._config.hold_action) || w(this._config.double_tap_action) || i, j = B(b.hex);
    return d`
      <div class="card ${i ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="top ${O ? "interactive" : ""}"
          role=${O ? "button" : g}
          tabindex=${O ? "0" : g}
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
            ${R ? d`<div class="sub">
                  ${L ? d`<span style="color:${j};font-weight:500;"
                          >${h}</span
                        >${p ? ` · ${p}` : ""}` : R}
                </div>` : ""}
          </div>
          ${s ? d`<div class="pct" style="color:${j};">${o}%</div>` : ""}
        </div>

        ${s ? d`
              <div class="track">
                <div
                  class="fill"
                  style="width:${o}%;background:${b.hex};box-shadow:0 0 12px color-mix(in srgb, ${b.hex} 65%, transparent), 0 0 22px ${b.bg};"
                ></div>
              </div>
            ` : !i && y && k ? d`<div class="idle-note">
                ${this._config.idle_prefix || ""}${k.state}${$ ? ` ${$}` : ""}
              </div>` : ""}
        ${(G = this._config.pills) != null && G.length ? d`
              <div class="pills">
                ${this._config.pills.map((P) => {
      const z = this.hass.states[P];
      if (!z) return "";
      const X = z.state === "unavailable", it = P.startsWith("switch."), rt = !X && z.state === "on", Y = (z.attributes.friendly_name || P).replace(
        /^Samsung (Dryer|Washer)\s+/i,
        ""
      ), q = () => {
        I(this, "light"), !X && it ? this._feedback.run(
          () => this.hass.callService("switch", "toggle", {}, { entity_id: P })
        ) : jt(this, P);
      };
      return d`
                    <div
                      class="pill ${rt ? "on" : ""} ${X ? "unavailable" : ""}"
                      role="button"
                      tabindex="0"
                      aria-pressed=${it ? rt ? "true" : "false" : g}
                      @click=${q}
                      @keydown=${(ct) => {
        (ct.key === "Enter" || ct.key === " ") && (ct.preventDefault(), q());
      }}
                    >
                      ${it ? `${Y}: ${X ? "Unavailable" : rt ? "On" : "Off"}` : Y}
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
  Pt,
  ut`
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
let Sn = Ni;
yt("matte-appliance-card", Sn);
const ho = [245, 158, 11], mo = [96, 165, 250], hi = 48, mi = 300, je = 72, uo = [
  { label: "6h", hours: 6 },
  { label: "24h", hours: 24 },
  { label: "72h", hours: 72 },
  { label: "7d", hours: 168 }
];
function po(c) {
  return c >= 168 && c % 24 === 0 ? `${Math.round(c / 24)}d ago` : `${c}h ago`;
}
function _o(c, t) {
  const e = new Date(c), i = String(e.getHours()).padStart(2, "0"), n = String(e.getMinutes()).padStart(2, "0");
  return t > 24 ? `${e.toLocaleDateString(void 0, { weekday: "short" })} ${i}:${n}` : `${i}:${n}`;
}
const Di = class Di extends ft {
  constructor() {
    super(), this._lastFetch = 0, this._fetchId = 0, this._touchPending = !1, this._touchScrubbing = !1, this._didScrubDrag = !1, this._touchStartX = 0, this._touchStartY = 0, this._feedback = new Mt(this), this._gesture = new At({
      onTap: () => {
        !this.hass || !this._config || (w(this._config.tap_action) ? D(
          this,
          this.hass,
          this._config.tap_action,
          this._config.primary_entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isPrimaryUnavailable() && D(this, this.hass, { action: "more-info" }, this._config.primary_entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || D(
          this,
          this.hass,
          this._config.hold_action,
          this._config.primary_entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || D(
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
        return w((t = this._config) == null ? void 0 : t.tap_action) || this._isPrimaryUnavailable();
      },
      hasHold: () => {
        var t;
        return w((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return w((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._seriesA = [], this._seriesB = [], this._windowStart = 0, this._windowEnd = 0, this._activeHours = null, this._scrubX = null, this._loading = !1, this._error = !1;
  }
  _isPrimaryUnavailable() {
    var e, i, n, s;
    const t = (s = (n = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.primary_entity) ?? ""]) == null ? void 0 : s.state;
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
  getCardSize() {
    var e, i;
    return !!((e = this._config) != null && e.show_extrema || (i = this._config) != null && i.show_range_selector) ? 3 : 2;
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
        H(
          { name: "primary_label", selector: { text: {} } },
          { name: "primary_color", selector: { color_rgb: {} } }
        ),
        { name: "secondary_entity", selector: { entity: { domain: "sensor" } } },
        H(
          { name: "secondary_label", selector: { text: {} } },
          { name: "secondary_color", selector: { color_rgb: {} } }
        ),
        W("Chart Options", "mdi:chart-areaspline", [
          H(
            { name: "hours", selector: { number: { min: 1, max: 168, mode: "box" } } },
            { name: "decimals", selector: { number: { min: 0, max: 4, step: 1, mode: "box" } } }
          ),
          H(
            { name: "show_extrema", selector: { boolean: {} } },
            { name: "show_range_selector", selector: { boolean: {} } }
          )
        ]),
        Rt()
      ],
      computeLabel: Nt({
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
      computeHelper: Dt({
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
    e.stopPropagation(), t !== this._effectiveHours() && (I(this, "selection"), this._activeHours = t, this._scrubX = null, this._fetchHistory(!0));
  }
  _extractSeries(t, e, i, n) {
    var b, k;
    if (!e) return [];
    const s = [];
    for (const y of t ?? []) {
      const $ = Number(y.s ?? y.state);
      if (Number.isNaN($)) continue;
      const x = y.lu ?? y.lc ?? y.last_updated ?? y.last_changed;
      let C = null;
      if (typeof x == "number" && Number.isFinite(x))
        C = x < 1e12 ? x * 1e3 : x;
      else if (typeof x == "string") {
        const R = Date.parse(x);
        Number.isNaN(R) || (C = R);
      }
      s.push({ t: C, v: $ });
    }
    const a = [], r = Math.max(1, n - i);
    s.forEach((y, $) => {
      const x = s.length > 1 ? i + $ / (s.length - 1) * r : i, C = Math.min(n, Math.max(i, y.t ?? x));
      a.push({ t: C, v: y.v });
    }), a.sort((y, $) => y.t - $.t);
    const o = (k = (b = this.hass) == null ? void 0 : b.states) == null ? void 0 : k[e], l = o && o.state !== "unavailable" && o.state !== "unknown" && o.state !== "" ? Number(o.state) : NaN, h = Number.isNaN(l) ? a.length > 0 ? a[a.length - 1].v : NaN : l;
    if (Number.isNaN(h) || (a.length === 0 ? a.push({ t: i, v: h }, { t: n, v: h }) : a[a.length - 1].t < n ? a.push({ t: n, v: h }) : a[a.length - 1] = { t: n, v: h }), a.length === 1 && (a.unshift({ t: i, v: a[0].v }), a[1].t < n && a.push({ t: n, v: a[1].v })), a.length <= hi) return a;
    const m = a[0].t, u = a[a.length - 1].t, p = Math.max(1, u - m), _ = [];
    let v = 0;
    for (let y = 0; y < hi; y++) {
      const $ = y === 0 ? m : y === hi - 1 ? u : m + y / (hi - 1) * p;
      for (; v < a.length - 2 && a[v + 1].t <= $; )
        v += 1;
      const x = a[v], C = a[v + 1];
      if (!C || C.t <= x.t || $ <= x.t)
        _.push({ t: $, v: x.v });
      else if ($ >= C.t)
        _.push({ t: $, v: C.v });
      else {
        const R = ($ - x.t) / (C.t - x.t);
        _.push({ t: $, v: x.v + (C.v - x.v) * R });
      }
    }
    return _;
  }
  async _fetchHistory(t = !1) {
    const e = ++this._fetchId;
    this._lastFetch = Date.now(), this._loading = t || this._seriesA.length === 0 && this._seriesB.length === 0, this._error = !1;
    const i = this._effectiveHours(), n = /* @__PURE__ */ new Date(), s = new Date(n.getTime() - i * 3600 * 1e3), a = s.getTime(), r = n.getTime(), o = [this._config.primary_entity, this._config.secondary_entity].filter(Boolean);
    try {
      const l = await Gs(this.hass, o, s, n);
      if (e !== this._fetchId) return;
      this._windowStart = a, this._windowEnd = r, this._seriesA = this._extractSeries(l == null ? void 0 : l[this._config.primary_entity], this._config.primary_entity, a, r), this._seriesB = this._extractSeries(
        this._config.secondary_entity ? l == null ? void 0 : l[this._config.secondary_entity] : void 0,
        this._config.secondary_entity,
        a,
        r
      );
    } catch {
      if (e !== this._fetchId) return;
      this._error = this._seriesA.length === 0 && this._seriesB.length === 0;
    } finally {
      e === this._fetchId && (this._loading = !1);
    }
  }
  _buildGeometry(t, e, i, n, s) {
    if (t.length < 2) return null;
    const a = t.map((k) => k.v), r = Math.min(...a), o = Math.max(...a), l = o === r, h = Math.max(1, i - e), m = (n + s) / 2, u = t.map((k) => {
      const $ = Math.min(1, Math.max(0, (k.t - e) / h)) * mi, x = l ? m : s - (k.v - r) / (o - r) * (s - n);
      return { ...k, x: $, y: x };
    });
    let p = `M ${u[0].x.toFixed(1)} ${u[0].y.toFixed(1)}`;
    for (let k = 0; k < u.length - 1; k++) {
      const y = (u[k].x + u[k + 1].x) / 2, $ = (u[k].y + u[k + 1].y) / 2;
      p += ` Q ${u[k].x.toFixed(1)} ${u[k].y.toFixed(1)}, ${y.toFixed(1)} ${$.toFixed(1)}`;
    }
    const _ = u[u.length - 1], v = `${p} T ${_.x.toFixed(1)} ${_.y.toFixed(1)}`, b = `${v} L ${_.x.toFixed(1)} ${je} L ${u[0].x.toFixed(1)} ${je} Z`;
    return { path: v, areaPath: b, pts: u, min: r, max: o };
  }
  _sampleAtTime(t, e) {
    if (!t || t.pts.length === 0) return null;
    const i = t.pts;
    if (e < i[0].t - 1e3) return null;
    if (e <= i[0].t) return i[0];
    if (e >= i[i.length - 1].t) return i[i.length - 1];
    for (let n = 0; n < i.length - 1; n++) {
      const s = i[n], a = i[n + 1];
      if (e >= s.t && e <= a.t) {
        const r = a.t - s.t, o = r > 0 ? (e - s.t) / r : 0;
        return {
          t: e,
          v: s.v + (a.v - s.v) * o,
          x: s.x + (a.x - s.x) * o,
          y: s.y + (a.y - s.y) * o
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
      const s = Number(n);
      if (Number.isFinite(s)) {
        const a = Math.min(4, Math.max(0, Math.round(s)));
        return `${t.toFixed(a)}${e}`;
      }
    }
    return i && e === "%" ? `${Math.round(t)}${e}` : `${t.toFixed(1)}${e}`;
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.primary_entity], e = this._config.secondary_entity ? this.hass.states[this._config.secondary_entity] : void 0;
    if (!t && !e) return Wt(this._config.primary_entity);
    const i = !t || t.state === "unavailable" || t.state === "unknown", n = this._config.secondary_entity ? !e || e.state === "unavailable" || e.state === "unknown" : !0, s = i && n, a = vi(this._config.primary_color, ho), r = vi(this._config.secondary_color, mo), o = Z(a), l = Z(r), h = this._seriesA.length >= 2, m = this._seriesB.length >= 2, u = h && m, p = h ? this._buildGeometry(
      this._seriesA,
      this._windowStart,
      this._windowEnd,
      6,
      u ? 40 : 66
    ) : null, _ = m ? this._buildGeometry(
      this._seriesB,
      this._windowStart,
      this._windowEnd,
      u ? 32 : 6,
      66
    ) : null, v = !!(p || _), b = this._effectiveHours(), k = this._scrubX !== null && v && this._windowEnd > this._windowStart, y = k ? this._windowStart + this._scrubX * (this._windowEnd - this._windowStart) : null, $ = k && y !== null ? this._sampleAtTime(p, y) : null, x = k && y !== null ? this._sampleAtTime(_, y) : null, C = this._config.primary_label || (t == null ? void 0 : t.attributes.friendly_name) || this._config.primary_entity, R = this._config.secondary_label || (e == null ? void 0 : e.attributes.friendly_name) || this._config.secondary_entity || "", L = (t == null ? void 0 : t.attributes.unit_of_measurement) || "", O = (e == null ? void 0 : e.attributes.unit_of_measurement) || "", j = $ ? this._formatValue($.v, L, !1) : i || !t || Number.isNaN(Number(t.state)) ? "Unavailable" : this._formatValue(Number(t.state), L, !1), A = x ? this._formatValue(x.v, O, !0) : !e || e.state === "unavailable" || e.state === "unknown" || Number.isNaN(Number(e.state)) ? "Unavailable" : this._formatValue(Number(e.state), O, !0), M = w(this._config.tap_action) || w(this._config.hold_action) || w(this._config.double_tap_action) || s, F = `drop-shadow(0 0 4px ${f(a, 0.55)}) drop-shadow(0 0 10px ${f(a, 0.28)})`, G = `drop-shadow(0 0 4px ${f(r, 0.55)}) drop-shadow(0 0 10px ${f(r, 0.28)})`;
    return d`
      <div
        class="card ${M ? "interactive" : ""} ${s ? "unavailable" : ""} ${this._feedback.stateClass}"
        role=${M ? "button" : g}
        tabindex=${M ? "0" : g}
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
                    style="background:${o};box-shadow:0 0 8px ${f(a, 0.55)};"
                  ></span>
                  ${C} ·<span
                    class="val"
                    style=${$ ? `color:${B(o)};` : ""}
                    >${j}</span
                  >
                </span>` : ""}
            ${e ? d`<span class="legend-item">
                  <span
                    class="dot"
                    style="background:${l};box-shadow:0 0 8px ${f(r, 0.55)};"
                  ></span>
                  ${R} ·<span
                    class="val"
                    style=${x ? `color:${B(l)};` : ""}
                    >${A}</span
                  >
                </span>` : ""}
          </div>
          ${k && y !== null ? d`<span class="scrub-time">${_o(y, b)}</span>` : this._config.show_range_selector ? d`
                  <div
                    class="range-pills"
                    role="group"
                    aria-label="Time range"
                    @pointerdown=${(P) => P.stopPropagation()}
                    @pointerup=${(P) => P.stopPropagation()}
                    @keydown=${(P) => P.stopPropagation()}
                    @click=${(P) => P.stopPropagation()}
                  >
                    ${uo.map(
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
                ` : g}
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
                <svg viewBox="0 0 ${mi} ${je}" preserveAspectRatio="none">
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
                  ${p ? Je`
                        <path d=${p.areaPath} fill="url(#gA)"></path>
                        <path
                          class="line-primary"
                          d=${p.path}
                          fill="none"
                          stroke=${o}
                          stroke-width="2.5"
                          stroke-linecap="round"
                          vector-effect="non-scaling-stroke"
                          style="filter:${F};"
                        ></path>
                      ` : ""}
                  ${_ ? Je`
                        <path d=${_.areaPath} fill="url(#gB)"></path>
                        <path
                          class="line-secondary"
                          d=${_.path}
                          fill="none"
                          stroke=${l}
                          stroke-width="2.5"
                          stroke-linecap="round"
                          vector-effect="non-scaling-stroke"
                          style="filter:${G};"
                        ></path>
                      ` : ""}
                </svg>
                ${k ? d`
                      <div
                        class="scrub-line"
                        style="left:${(this._scrubX * 100).toFixed(2)}%;"
                      ></div>
                      ${$ ? d`
                            <div
                              class="scrub-dot"
                              style="left:${($.x / mi * 100).toFixed(2)}%;top:${($.y / je * 100).toFixed(2)}%;background:${o};box-shadow:0 0 10px ${f(a, 0.85)};"
                            ></div>
                          ` : g}
                      ${x ? d`
                            <div
                              class="scrub-dot"
                              style="left:${(x.x / mi * 100).toFixed(2)}%;top:${(x.y / je * 100).toFixed(2)}%;background:${l};box-shadow:0 0 10px ${f(r, 0.85)};"
                            ></div>
                          ` : g}
                    ` : g}
              </div>
            ` : this._loading ? d`<div class="chart-empty"><div class="mm-shimmer" style="width:100%;height:52px;"></div></div>` : d`<div class="chart-empty">
                <span class="mm-inline-msg ${this._error ? "error" : ""}">
                  <ha-icon icon=${this._error ? "mdi:alert-circle-outline" : "mdi:chart-line-variant"} style="--mdc-icon-size:15px;"></ha-icon>
                  ${this._error ? "History unavailable" : "No history data yet"}
                </span>
              </div>`}

        ${this._config.show_extrema && (p || _) ? d`
              <div class="extrema-row">
                ${p ? d`
                      <span class="extrema-item">
                        <span class="extrema-dot" style="background:${o};"></span>
                        <span>↓ ${this._formatValue(p.min, L, !1)}</span>
                        <span>·</span>
                        <span>↑ ${this._formatValue(p.max, L, !1)}</span>
                      </span>
                    ` : g}
                ${_ ? d`
                      <span class="extrema-item">
                        <span class="extrema-dot" style="background:${l};"></span>
                        <span>↓ ${this._formatValue(_.min, O, !0)}</span>
                        <span>·</span>
                        <span>↑ ${this._formatValue(_.max, O, !0)}</span>
                      </span>
                    ` : g}
              </div>
            ` : g}

        <div class="axis">
          <span>${po(b)}</span>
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
  Pt,
  ut`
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
let Tn = Di;
yt("matte-trend-card", Tn);
const ee = {
  TURN_ON: 1,
  PAUSE: 4,
  STOP: 8,
  RETURN_HOME: 16,
  FAN_SPEED: 32,
  LOCATE: 512,
  CLEAN_SPOT: 1024,
  START: 8192,
  CLEAN_AREA: 16384
}, Cs = {
  cyan: [56, 189, 248],
  blue: [96, 165, 250],
  amber: [245, 158, 11],
  green: [52, 211, 153],
  red: [248, 113, 113]
}, Ve = [245, 158, 11], Cn = [52, 211, 153], gi = [248, 113, 113];
function qe(c) {
  return c.replace(/_/g, " ").replace(/\b\w/g, (t) => t.toUpperCase());
}
function fo(c, t) {
  const e = Math.min(100, Math.max(0, Math.round(c))), i = e >= 50 ? Cn : e >= 20 ? Ve : gi, n = Z(i), s = Math.round(e / 10) * 10;
  let a;
  return t ? s >= 100 ? a = "mdi:battery-charging-100" : s <= 0 ? a = "mdi:battery-charging-outline" : a = `mdi:battery-charging-${s}` : s >= 100 ? a = "mdi:battery" : s <= 0 ? a = "mdi:battery-outline" : a = `mdi:battery-${s}`, { icon: a, rgb: i, hex: n };
}
function go(c, t, e) {
  if (e) return e;
  const i = `${c} ${t}`.toLowerCase();
  return i.includes("empty") || i.includes("dust") || i.includes("bin") ? "mdi:delete-empty-outline" : i.includes("wash") || i.includes("mop") || i.includes("rinse") ? "mdi:water-sync" : i.includes("dry") ? "mdi:hair-dryer-outline" : "mdi:home-cog-outline";
}
const se = 1, rn = 4, Es = 0.5, Hi = class Hi extends ft {
  constructor() {
    super(), this._ticker = new Jt(this), this._mapTimer = null, this._mapTimerIntervalMs = 0, this._feedback = new Mt(this), this._explicitCleanRoomsService = !1, this._activePointers = /* @__PURE__ */ new Map(), this._pinchStartDist = 0, this._pinchStartZoom = 1, this._pinchStartMidX = 0, this._pinchStartMidY = 0, this._pinchStartPanX = 0, this._pinchStartPanY = 0, this._panStartX = 0, this._panStartY = 0, this._panOriginX = 0, this._panOriginY = 0, this._suppressMapClick = !1, this._gestures = new At({
      onTap: () => {
        !this.hass || !this._config || (w(this._config.tap_action) ? D(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isEntityUnavailable() && D(this, this.hass, { action: "more-info" }, this._config.entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || D(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || D(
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
        return w((t = this._config) == null ? void 0 : t.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var t;
        return w((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return w((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._mapExpanded = !1, this._mapRefreshTick = 0, this._selectedRooms = [], this._dockedExpanded = !1, this._mapZoom = 1, this._mapPanX = 0, this._mapPanY = 0, this._mapDragging = !1;
  }
  _isEntityUnavailable() {
    var e, i, n, s;
    const t = (s = (n = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : s.state;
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
    if (i <= se) return { x: 0, y: 0 };
    const s = n == null ? void 0 : n.getBoundingClientRect();
    if (!s || s.width <= 0 || s.height <= 0)
      return { x: 0, y: 0 };
    const a = (i - 1) * s.width / 2, r = (i - 1) * s.height / 2;
    return {
      x: Math.min(a, Math.max(-a, t)),
      y: Math.min(r, Math.max(-r, e))
    };
  }
  _setMapZoom(t, e) {
    const i = Math.min(
      rn,
      Math.max(se, Math.round(t * 100) / 100)
    ), n = this._clampMapPan(this._mapPanX, this._mapPanY, i, e);
    this._mapZoom = i, this._mapPanX = n.x, this._mapPanY = n.y;
  }
  _resetMapZoom() {
    this._mapZoom = 1, this._mapPanX = 0, this._mapPanY = 0, this._mapDragging = !1, this._activePointers.clear();
  }
  _zoomMapBy(t, e) {
    var n;
    e.stopPropagation(), I(this, "selection");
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
      const [n, s] = Array.from(this._activePointers.values());
      this._pinchStartDist = Math.hypot(s.x - n.x, s.y - n.y) || 1, this._pinchStartZoom = this._mapZoom, this._pinchStartMidX = (n.x + s.x) / 2, this._pinchStartMidY = (n.y + s.y) / 2, this._pinchStartPanX = this._mapPanX, this._pinchStartPanY = this._mapPanY, this._mapDragging = !0, this._suppressMapClick = !0;
    } else this._activePointers.size === 1 && this._mapZoom > se && (this._panStartX = t.clientX, this._panStartY = t.clientY, this._panOriginX = this._mapPanX, this._panOriginY = this._mapPanY, this._suppressMapClick = !1);
  }
  _onMapPointerMove(t) {
    if (!this._activePointers.has(t.pointerId)) return;
    this._activePointers.set(t.pointerId, { x: t.clientX, y: t.clientY });
    const e = t.currentTarget;
    if (this._activePointers.size === 2) {
      const [i, n] = Array.from(this._activePointers.values()), a = Math.hypot(n.x - i.x, n.y - i.y) / (this._pinchStartDist || 1), r = Math.min(
        rn,
        Math.max(se, Math.round(this._pinchStartZoom * a * 100) / 100)
      ), o = (i.x + n.x) / 2, l = (i.y + n.y) / 2, h = this._clampMapPan(
        this._pinchStartPanX + (o - this._pinchStartMidX),
        this._pinchStartPanY + (l - this._pinchStartMidY),
        r,
        e
      );
      this._mapZoom = r, this._mapPanX = h.x, this._mapPanY = h.y, this._mapDragging = !0, this._suppressMapClick = !0;
      return;
    }
    if (this._activePointers.size === 1 && this._mapZoom > se) {
      const i = t.clientX - this._panStartX, n = t.clientY - this._panStartY;
      if (!this._mapDragging && Math.hypot(i, n) <= 4) return;
      this._mapDragging = !0, this._suppressMapClick = !0;
      const s = this._clampMapPan(
        this._panOriginX + i,
        this._panOriginY + n,
        this._mapZoom,
        e
      );
      this._mapPanX = s.x, this._mapPanY = s.y;
    }
  }
  _onMapPointerUp(t) {
    if (this._activePointers.delete(t.pointerId), this._activePointers.size === 1 && this._mapZoom > se) {
      const [e] = Array.from(this._activePointers.values());
      this._panStartX = e.x, this._panStartY = e.y, this._panOriginX = this._mapPanX, this._panOriginY = this._mapPanY;
      return;
    }
    this._activePointers.size === 0 && (this._mapDragging = !1);
  }
  _onMapTouchMove(t) {
    (t.touches.length === 2 || this._mapZoom > se) && t.preventDefault();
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
    jt(this, this._config.map_entity);
  }
  updated() {
    this._syncMapRefreshTimer();
  }
  _syncMapRefreshTimer() {
    var r, o, l, h, m;
    const t = (l = (r = this.hass) == null ? void 0 : r.states) == null ? void 0 : l[((o = this._config) == null ? void 0 : o.entity) ?? ""], e = ((t == null ? void 0 : t.state) || "").toLowerCase(), i = e === "cleaning" || e === "returning", n = Number(((h = this._config) == null ? void 0 : h.map_refresh_seconds) ?? 10), s = this.isConnected && !!((m = this._config) != null && m.map_entity) && this._mapExpanded && i && Number.isFinite(n) && n > 0, a = Math.max(2e3, Math.round(n * 1e3));
    s ? (this._mapTimer === null || this._mapTimerIntervalMs !== a) && (this._mapTimer !== null && window.clearInterval(this._mapTimer), this._mapTimerIntervalMs = a, this._mapTimer = window.setInterval(() => {
      this._mapRefreshTick = Date.now();
    }, a)) : this._mapTimer !== null && (window.clearInterval(this._mapTimer), this._mapTimer = null, this._mapTimerIntervalMs = 0);
  }
  setConfig(t) {
    var n;
    if (!t.entity)
      throw new Error("Vacuum entity is required");
    const e = (n = this._config) == null ? void 0 : n.map_expanded, i = typeof t.clean_rooms_service == "string" ? t.clean_rooms_service.trim() : "";
    this._explicitCleanRoomsService = i.length > 0, this._config = {
      ...t,
      accent: t.accent || "cyan",
      show_spot: t.show_spot !== !1,
      show_locate: t.show_locate !== !1,
      show_stop: t.show_stop !== !1,
      map_refresh_seconds: t.map_refresh_seconds ?? 10,
      clean_rooms_service: i || "vacuum.send_command",
      clean_rooms_command: t.clean_rooms_command || "app_segment_clean",
      compact_when_docked: t.compact_when_docked ?? !1
    }, e !== t.map_expanded && (this._mapExpanded = !!t.map_expanded), this._selectedRooms = [], this._ticker.sync(this._config.secondary_info), this._syncMapRefreshTimer();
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
        H(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        W("Telemetry & Map", "mdi:map-outline", [
          {
            name: "battery_entity",
            selector: { entity: { domain: "sensor", device_class: "battery" } }
          },
          H(
            { name: "area_entity", selector: { entity: { domain: "sensor" } } },
            { name: "time_entity", selector: { entity: { domain: "sensor" } } }
          ),
          {
            name: "map_entity",
            selector: { entity: { domain: ["camera", "image"] } }
          },
          H(
            { name: "map_expanded", selector: { boolean: {} } },
            {
              name: "map_refresh_seconds",
              selector: { number: { min: 0, max: 120, step: 1, mode: "box" } }
            }
          )
        ]),
        W("Modes, Dock & Shortcuts", "mdi:tune-variant", [
          H(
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
        W("Buttons & Appearance", "mdi:palette-outline", [
          H(
            { name: "show_spot", selector: { boolean: {} } },
            { name: "show_locate", selector: { boolean: {} } }
          ),
          H(
            { name: "show_stop", selector: { boolean: {} } },
            { name: "compact_when_docked", selector: { boolean: {} } }
          ),
          H(
            {
              name: "accent",
              selector: {
                select: {
                  options: ie,
                  mode: "dropdown"
                }
              }
            },
            {
              name: "secondary_info",
              selector: {
                select: {
                  options: te,
                  mode: "dropdown"
                }
              }
            }
          )
        ]),
        Rt()
      ],
      computeLabel: Nt({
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
      computeHelper: Dt({
        map_refresh_seconds: "Set to 0 to disable live auto-refresh while cleaning.",
        dock_actions: "Buttons or scripts like Empty Bin, Wash Mop, or Dry Mop.",
        clean_rooms_service: "Optional service for YAML-configured rooms. Defaults to native vacuum.clean_area (HA 2026.3+) when supported and rooms set area_id, with vacuum.send_command fallback.",
        compact_when_docked: "Tucks extra pills behind an Options toggle while docked."
      })
    };
  }
  _callVacuum(t, e = {}, i = "light") {
    I(this, i), this._feedback.run(
      () => this.hass.callService("vacuum", t, e, {
        entity_id: this._config.entity
      })
    );
  }
  _triggerShortcut(t) {
    I(this, "light");
    const e = t.split(".")[0];
    e === "script" ? this._feedback.run(
      () => this.hass.callService("script", "turn_on", {}, { entity_id: t })
    ) : e === "button" || e === "input_button" ? this._feedback.run(
      () => this.hass.callService(e, "press", {}, { entity_id: t })
    ) : e === "scene" ? this._feedback.run(
      () => this.hass.callService("scene", "turn_on", {}, { entity_id: t })
    ) : e === "switch" || e === "input_boolean" ? this._feedback.run(
      () => this.hass.callService(e, "toggle", {}, { entity_id: t })
    ) : jt(this, t);
  }
  _toggleRoomSelection(t) {
    I(this, "selection"), this._selectedRooms.includes(t) ? this._selectedRooms = this._selectedRooms.filter((e) => e !== t) : this._selectedRooms = [...this._selectedRooms, t];
  }
  _cleanSelectedRooms() {
    var v, b, k;
    if (this._selectedRooms.length === 0) return;
    const t = [...this._selectedRooms], e = (this._config.clean_rooms_service || "vacuum.send_command").trim(), [i, n] = e.includes(".") ? e.split(".", 2) : ["vacuum", "send_command"], s = Array.isArray(this._config.rooms) ? this._config.rooms : [], a = t.map(
      (y) => s.find(($) => $ && $.id === y)
    ), r = (b = (v = this.hass) == null ? void 0 : v.states) == null ? void 0 : b[this._config.entity], o = (k = r == null ? void 0 : r.attributes) == null ? void 0 : k.supported_features, l = typeof o == "number" && (o & ee.CLEAN_AREA) !== 0, h = a.every(
      (y) => typeof (y == null ? void 0 : y.area_id) == "string" && y.area_id.trim().length > 0
    ), u = this._explicitCleanRoomsService && i === "vacuum" && n === "clean_area" || !this._explicitCleanRoomsService && l && h;
    let p = [];
    if (u && (p = t.map((y, $) => {
      var C;
      const x = (C = a[$]) == null ? void 0 : C.area_id;
      return typeof x == "string" && x.trim().length > 0 ? x.trim() : String(y).trim();
    }).filter((y) => y.length > 0), p.length === 0)) {
      this._feedback.triggerError();
      return;
    }
    I(this, "medium"), this._selectedRooms = [];
    let _;
    try {
      u ? _ = this.hass.callService(
        "vacuum",
        "clean_area",
        { cleaning_area_id: p },
        { entity_id: this._config.entity }
      ) : i === "vacuum" && n === "send_command" ? _ = this.hass.callService(
        "vacuum",
        "send_command",
        {
          command: this._config.clean_rooms_command || "app_segment_clean",
          params: t
        },
        { entity_id: this._config.entity }
      ) : i === "script" && n !== "turn_on" ? _ = this.hass.callService("script", n, {
        segments: t,
        rooms: t
      }) : _ = this.hass.callService(
        i,
        n,
        { segments: t },
        { entity_id: this._config.entity }
      );
    } catch {
      this._selectedRooms = t, this._feedback.triggerError();
      return;
    }
    _ && typeof _.catch == "function" && _.catch(() => {
      this._selectedRooms.length === 0 && (this._selectedRooms = t);
    }), this._feedback.track(_);
  }
  _activePillStyle(t, e) {
    return `background:${f(t, 0.18)};border-color:${f(t, 0.45)};color:color-mix(in srgb, ${e} 85%, var(--mm-text));box-shadow:0 0 12px ${f(t, 0.25)};`;
  }
  render() {
    var Ct, nt, vt, V;
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return Wt(this._config.entity);
    const e = (t.state || "unknown").toLowerCase(), i = e === "cleaning", n = e === "returning", s = e === "paused", a = e === "error", r = e === "docked", o = e === "unavailable" || e === "unknown", l = this._config.accent || "cyan", h = Cs[l] ?? Cs.cyan, m = ((Ct = S[l]) == null ? void 0 : Ct.hex) ?? Z(h), u = Z(Ve), p = Z(gi);
    let _ = "", v = "";
    i ? (_ = `background:${f(h, 0.18)};color:${B(m)};box-shadow:0 0 16px ${f(h, 0.4)};--pulse-low:${f(h, 0.28)};--pulse-high:${f(h, 0.65)};`, v = `color:${B(m)};`) : n || s ? (_ = `background:${f(Ve, 0.18)};color:${B(u)};box-shadow:0 0 14px ${f(Ve, 0.35)};`, v = `color:${B(u)};`) : a && (_ = `background:${f(gi, 0.18)};color:${B(p)};box-shadow:0 0 14px ${f(gi, 0.4)};`, v = `color:${B(p)};`);
    const b = this._config.name || t.attributes.friendly_name || this._config.entity, k = qe(e), y = typeof t.attributes.status == "string" ? t.attributes.status.trim() : "", x = y.length > 0 && y.toLowerCase() !== e && y.toLowerCase() !== k.toLowerCase() ? `${k} · ${y}` : k, C = Yt(
      t,
      this._config.secondary_info,
      x
    );
    let R = null;
    const L = this._config.battery_entity ? this.hass.states[this._config.battery_entity] : void 0;
    L && L.state !== "unavailable" && L.state !== "unknown" && !Number.isNaN(Number(L.state)) ? R = Number(L.state) : t.attributes.battery_level !== null && t.attributes.battery_level !== void 0 && t.attributes.battery_level !== "" && !Number.isNaN(Number(t.attributes.battery_level)) && (R = Number(t.attributes.battery_level));
    const O = R !== null ? fo(R, r) : null, j = [];
    for (const T of [
      { id: this._config.area_entity, fallbackIcon: "mdi:floor-plan" },
      { id: this._config.time_entity, fallbackIcon: "mdi:timer-outline" }
    ]) {
      if (!T.id) continue;
      const tt = this.hass.states[T.id];
      if (!tt || tt.state === "unavailable" || tt.state === "unknown") continue;
      const kt = tt.attributes.unit_of_measurement || "", Bt = kt ? `${tt.state} ${kt}` : tt.state;
      j.push({
        id: T.id,
        icon: tt.attributes.icon || T.fallbackIcon,
        text: Bt,
        title: tt.attributes.friendly_name || T.id
      });
    }
    const A = Number(t.attributes.supported_features ?? 0), M = (T) => A > 0 ? (A & T) !== 0 : !0, F = A === 0 || (A & (ee.START | ee.TURN_ON)) !== 0, G = M(ee.PAUSE), P = M(ee.STOP), z = M(ee.RETURN_HOME), X = M(ee.CLEAN_SPOT), it = M(ee.LOCATE), rt = i ? G : F, Y = this._config.show_stop !== !1 && (i || s || n) && P, q = z, ct = this._config.show_spot !== !1 && X, gt = this._config.show_locate !== !1 && it, pt = !!this._config.map_entity, _t = this._config.map_entity ? this.hass.states[this._config.map_entity] : void 0, N = (nt = _t == null ? void 0 : _t.attributes) == null ? void 0 : nt.entity_picture, K = N && this._mapRefreshTick > 0 && !N.startsWith("data:") ? `${N}${N.includes("?") ? "&" : "?"}_mm=${this._mapRefreshTick}` : N, at = () => {
      i ? this._callVacuum("pause") : A > 0 && !(A & ee.START) && (A & ee.TURN_ON) !== 0 ? this._callVacuum("turn_on") : this._callVacuum("start");
    }, et = this._config.fan_speed_entity ? this.hass.states[this._config.fan_speed_entity] : void 0, lt = !!et && Array.isArray((vt = et == null ? void 0 : et.attributes) == null ? void 0 : vt.options) && et.attributes.options.length > 0, dt = lt ? et.attributes.options : Array.isArray(t.attributes.fan_speed_list) && M(ee.FAN_SPEED) ? t.attributes.fan_speed_list : [], wt = lt ? et.state : t.attributes.fan_speed, ot = this._config.mop_entity ? this.hass.states[this._config.mop_entity] : void 0, xt = ot && Array.isArray((V = ot.attributes) == null ? void 0 : V.options) ? ot.attributes.options : [], Ot = ot == null ? void 0 : ot.state, zt = Array.isArray(this._config.rooms) ? this._config.rooms.filter(
      (T) => !!(T && typeof T.name == "string" && T.id !== void 0 && T.id !== null)
    ) : [], Ut = (this._config.dock_actions ?? []).map((T) => this.hass.states[T]).filter((T) => !!T), $t = (this._config.shortcuts ?? []).map((T) => this.hass.states[T]).filter((T) => !!T), Lt = dt.length > 0 || xt.length > 0 || zt.length > 0 || Ut.length > 0 || $t.length > 0, Q = !!this._config.compact_when_docked && r, Ht = Lt && (!Q || this._dockedExpanded), It = w(this._config.tap_action) || w(this._config.hold_action) || w(this._config.double_tap_action) || o;
    return d`
      <div class="card ${o ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${It ? "interactive" : ""}"
          role=${It ? "button" : g}
          tabindex=${It ? "0" : g}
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
            <div class="title">${b}</div>
            ${C ? d`<div class="subtitle" style=${v}>
                  ${C}
                </div>` : ""}
          </div>
          ${O ? d`
                <div
                  class="battery-badge tabular ${this._config.battery_entity ? "interactive" : ""}"
                  role=${this._config.battery_entity ? "button" : g}
                  tabindex=${this._config.battery_entity ? "0" : g}
                  aria-label=${`Battery: ${Math.round(R)}%${r ? " (Charging)" : ""}`}
                  title=${`Battery: ${Math.round(R)}%${r ? " (Charging)" : ""}`}
                  style="background:${f(O.rgb, 0.14)};border-color:${f(O.rgb, 0.35)};color:color-mix(in srgb, ${O.hex} 88%, var(--mm-text));"
                  @pointerdown=${(T) => {
      this._config.battery_entity && T.stopPropagation();
    }}
                  @contextmenu=${(T) => {
      this._config.battery_entity && T.stopPropagation();
    }}
                  @keydown=${(T) => {
      this._config.battery_entity && (T.key === "Enter" || T.key === " ") && (T.preventDefault(), T.stopPropagation(), jt(this, this._config.battery_entity));
    }}
                  @click=${(T) => {
      this._config.battery_entity && (T.stopPropagation(), jt(this, this._config.battery_entity));
    }}
                >
                  <ha-icon .icon=${O.icon}></ha-icon>
                  <span>${Math.round(R)}%</span>
                </div>
              ` : ""}
        </div>

        ${j.length > 0 ? d`
              <div class="telemetry-row">
                ${j.map(
      (T) => d`
                    <button
                      type="button"
                      class="telemetry-pill"
                      title=${T.title}
                      @click=${() => jt(this, T.id)}
                    >
                      <ha-icon .icon=${T.icon}></ha-icon>
                      <span class="telemetry-val">${T.text}</span>
                    </button>
                  `
    )}
              </div>
            ` : ""}

        <div class="actions" role="group" aria-label="Vacuum controls">
          ${rt ? d`
                <button
                  type="button"
                  class="action-btn"
                  ?disabled=${o}
                  style=${this._activePillStyle(h, m)}
                  @click=${at}
                >
                  <ha-icon
                    .icon=${i ? "mdi:pause" : "mdi:play"}
                  ></ha-icon>
                  <span>${i ? "Pause" : s ? "Resume" : "Start"}</span>
                </button>
              ` : ""}
          ${Y ? d`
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
          ${q ? d`
                <button
                  type="button"
                  class="action-btn"
                  ?disabled=${o}
                  style=${n ? this._activePillStyle(Ve, u) : ""}
                  @click=${() => this._callVacuum("return_to_base")}
                >
                  <ha-icon icon="mdi:home"></ha-icon>
                  <span>Dock</span>
                </button>
              ` : ""}
          ${ct ? d`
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
          ${gt ? d`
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
          ${pt ? d`
                <button
                  type="button"
                  class="action-btn"
                  aria-expanded=${this._mapExpanded ? "true" : "false"}
                  style=${this._mapExpanded ? this._activePillStyle(h, m) : ""}
                  @click=${() => {
      I(this, "light"), this._mapExpanded = !this._mapExpanded, this._mapExpanded || this._resetMapZoom();
    }}
                >
                  <ha-icon icon="mdi:map-outline"></ha-icon>
                  <span>Map</span>
                </button>
              ` : ""}
        </div>

        ${pt ? d`
              <div
                class="map-collapse ${this._mapExpanded ? "open" : ""}"
                aria-hidden=${this._mapExpanded ? g : "true"}
              >
                <div class="map-collapse-inner">
                  <div
                    class="map-box ${this._mapZoom > se ? "zoomed" : ""} ${this._mapDragging ? "dragging" : ""}"
                    role="button"
                    tabindex=${this._mapExpanded ? "0" : "-1"}
                    aria-label=${`${b} map. Open details`}
                    @pointerdown=${this._onMapPointerDown}
                    @pointermove=${this._onMapPointerMove}
                    @pointerup=${this._onMapPointerUp}
                    @pointercancel=${this._onMapPointerUp}
                    @touchmove=${this._onMapTouchMove}
                    @wheel=${this._onMapWheel}
                    @keydown=${(T) => {
      (T.key === "Enter" || T.key === " ") && (T.preventDefault(), jt(this, this._config.map_entity));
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
                            @pointerdown=${(T) => T.stopPropagation()}
                            @touchstart=${(T) => T.stopPropagation()}
                            @click=${(T) => T.stopPropagation()}
                            @keydown=${(T) => T.stopPropagation()}
                          >
                            ${this._mapZoom > se ? d`
                                  <button
                                    type="button"
                                    class="map-zoom-btn reset"
                                    aria-label="Reset map zoom"
                                    @click=${() => {
      I(this, "selection"), this._resetMapZoom();
    }}
                                  >
                                    ${Number(this._mapZoom.toFixed(1))}×
                                  </button>
                                ` : g}
                            <button
                              type="button"
                              class="map-zoom-btn"
                              aria-label="Zoom out map"
                              ?disabled=${this._mapZoom <= se}
                              @click=${(T) => this._zoomMapBy(-Es, T)}
                            >
                              <ha-icon .icon=${"mdi:minus"}></ha-icon>
                            </button>
                            <button
                              type="button"
                              class="map-zoom-btn"
                              aria-label="Zoom in map"
                              ?disabled=${this._mapZoom >= rn}
                              @click=${(T) => this._zoomMapBy(Es, T)}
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

        ${Q && Lt ? d`
              <button
                type="button"
                class="compact-toggle"
                aria-expanded=${this._dockedExpanded ? "true" : "false"}
                @click=${() => {
      I(this, "selection"), this._dockedExpanded = !this._dockedExpanded;
    }}
              >
                <ha-icon
                  .icon=${this._dockedExpanded ? "mdi:chevron-up" : "mdi:chevron-down"}
                ></ha-icon>
                <span>${this._dockedExpanded ? "Hide options" : "Options"}</span>
              </button>
            ` : ""}

        ${Ht && zt.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Clean rooms">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:floor-plan"></ha-icon>
                  <span>Rooms</span>
                </span>
                <div class="pills mm-pill-list">
                  ${zt.map((T) => {
      const tt = this._selectedRooms.includes(T.id);
      return d`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${o}
                        aria-pressed=${tt ? "true" : "false"}
                        style=${tt ? this._activePillStyle(h, m) : ""}
                        @click=${() => this._toggleRoomSelection(T.id)}
                      >
                        ${T.icon ? d`<ha-icon .icon=${T.icon}></ha-icon>` : g}
                        <span>${T.name}</span>
                      </button>
                    `;
    })}
                  ${this._selectedRooms.length > 0 ? d`
                        <button
                          type="button"
                          class="pill"
                          ?disabled=${o}
                          style=${this._activePillStyle(Cn, Z(Cn))}
                          @click=${() => this._cleanSelectedRooms()}
                        >
                          <ha-icon icon="mdi:play"></ha-icon>
                          <span>Clean (${this._selectedRooms.length})</span>
                        </button>
                      ` : g}
                </div>
              </div>
            ` : ""}

        ${Ht && Ut.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Dock actions">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:home-cog-outline"></ha-icon>
                  <span>Dock</span>
                </span>
                <div class="pills mm-pill-list">
                  ${Ut.map((T) => {
      const tt = T.state === "on", kt = o || T.state === "unavailable", Bt = T.attributes.friendly_name || qe(T.entity_id.split(".")[1] || T.entity_id), qt = go(T.entity_id, Bt, T.attributes.icon);
      return d`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${kt}
                        style=${tt ? this._activePillStyle(h, m) : ""}
                        @click=${() => this._triggerShortcut(T.entity_id)}
                      >
                        <ha-icon .icon=${qt}></ha-icon>
                        <span>${Bt}</span>
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${Ht && dt.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Suction speed">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:fan"></ha-icon>
                  <span>Suction</span>
                </span>
                <div class="pills mm-pill-list">
                  ${dt.map((T) => {
      const tt = wt === T;
      return d`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${o}
                        aria-pressed=${tt ? "true" : "false"}
                        style=${tt ? this._activePillStyle(h, m) : ""}
                        @click=${() => {
        lt ? (I(this, "selection"), this._feedback.run(
          () => this.hass.callService(
            "select",
            "select_option",
            { option: T },
            { entity_id: this._config.fan_speed_entity }
          )
        )) : this._callVacuum(
          "set_fan_speed",
          { fan_speed: T },
          "selection"
        );
      }}
                      >
                        ${qe(T)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${Ht && xt.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Mop intensity">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:water-outline"></ha-icon>
                  <span>Mop</span>
                </span>
                <div class="pills mm-pill-list">
                  ${xt.map((T) => {
      const tt = Ot === T;
      return d`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${o}
                        aria-pressed=${tt ? "true" : "false"}
                        style=${tt ? this._activePillStyle(h, m) : ""}
                        @click=${() => {
        I(this, "selection"), this._feedback.run(
          () => this.hass.callService(
            "select",
            "select_option",
            { option: T },
            { entity_id: this._config.mop_entity }
          )
        );
      }}
                      >
                        ${qe(T)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${Ht && $t.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Shortcuts">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:lightning-bolt-outline"></ha-icon>
                  <span>Shortcuts</span>
                </span>
                <div class="pills mm-pill-list">
                  ${$t.map((T) => {
      const tt = T.state === "on", kt = o || T.state === "unavailable", Bt = T.attributes.friendly_name || qe(T.entity_id.split(".")[1] || T.entity_id);
      return d`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${kt}
                        style=${tt ? this._activePillStyle(h, m) : ""}
                        @click=${() => this._triggerShortcut(T.entity_id)}
                      >
                        ${T.attributes.icon ? d`<ha-icon .icon=${T.attributes.icon}></ha-icon>` : ""}
                        <span>${Bt}</span>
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
  Pt,
  ke,
  ut`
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
let En = Hi;
yt("matte-vacuum-card", En);
const bo = [96, 165, 250], ui = [248, 113, 113], vo = 1, yo = 4, wo = 8, xo = 16, $o = 32, ko = 2048, So = 16384, To = 32768, Co = 65536, Eo = 262144;
function cn(c) {
  return c ? c.replace(/_/g, " ").replace(/\b\w/g, (t) => t.toUpperCase()) : "";
}
const Ri = class Ri extends ft {
  constructor() {
    super(), this._isDragging = !1, this._lastEntityRef = null, this._clearDraftTimer = null, this._ticker = new Jt(this), this._feedback = new Mt(this), this._schedule = new fe(this), this._optimistic = new De(this), this._gestures = new At({
      onTap: () => {
        !this.hass || !this._config || (w(this._config.tap_action) ? D(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isEntityUnavailable() && D(this, this.hass, { action: "more-info" }, this._config.entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || D(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || D(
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
        return w((t = this._config) == null ? void 0 : t.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var t;
        return w((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return w((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._draftVolume = null, this._brokenImgSrc = null;
  }
  _isEntityUnavailable() {
    var t, e, i;
    return re((i = (t = this.hass) == null ? void 0 : t.states) == null ? void 0 : i[((e = this._config) == null ? void 0 : e.entity) ?? ""]);
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), this._ticker.sync((t = this._config) == null ? void 0 : t.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gestures.clear(), this._feedback.clear(), this._schedule.clear(), this._optimistic.clear(), this._ticker.clear(), this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null);
  }
  willUpdate(t) {
    var e, i, n;
    if (t.has("hass") && ((e = this._config) != null && e.entity)) {
      const s = (i = this.hass) == null ? void 0 : i.states[this._config.entity];
      this._optimistic.reconcile(s), !this._isDragging && this._draftVolume !== null && s !== this._lastEntityRef && (this._draftVolume = null), this._brokenImgSrc !== null && ((n = s == null ? void 0 : s.attributes) == null ? void 0 : n.entity_picture) !== this._brokenImgSrc && (this._brokenImgSrc = null);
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
    var t, e;
    this._schedule.syncSelects(this.shadowRoot), this._schedule.syncHaTimer(this.hass, (t = this._config) == null ? void 0 : t.timer_entity, (e = this._config) == null ? void 0 : e.entity);
  }
  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          required: !0,
          selector: { entity: { domain: "media_player" } }
        },
        H(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        W("Controls", "mdi:tune-variant", [
          H(
            { name: "show_artwork", selector: { boolean: {} } },
            { name: "show_volume", selector: { boolean: {} } }
          ),
          H(
            { name: "show_sources", selector: { boolean: {} } },
            { name: "show_sound_modes", selector: { boolean: {} } }
          ),
          H(
            { name: "show_shuffle_repeat", selector: { boolean: {} } },
            { name: "show_schedule", selector: { boolean: {} } }
          ),
          Re()
        ]),
        W("Appearance", "mdi:palette-outline", [
          H(
            {
              name: "accent",
              selector: {
                select: {
                  options: ie,
                  mode: "dropdown"
                }
              }
            },
            {
              name: "secondary_info",
              selector: {
                select: {
                  options: te,
                  mode: "dropdown"
                }
              }
            }
          )
        ]),
        Rt()
      ],
      computeLabel: Nt({
        entity: "Media Player Entity",
        show_artwork: "Show Artwork",
        show_volume: "Show Volume Slider",
        show_sources: "Show Source Selector",
        show_sound_modes: "Show Sound Mode Selector",
        show_shuffle_repeat: "Show Shuffle & Repeat",
        show_schedule: "Show Schedule Button",
        timer_entity: "Timer Entity (Optional)"
      }),
      computeHelper: Dt({
        show_artwork: "Displays entity_picture thumbnail while active.",
        timer_entity: "Optional native HA timer.* helper (enable restore: true and use a timer.finished automation for cross-device scheduling). Leave blank for browser fallback."
      })
    };
  }
  _handlePowerToggle(t) {
    var s;
    t.stopPropagation();
    const e = (s = this.hass) == null ? void 0 : s.states[this._config.entity], i = !e || e.state === "off" || e.state === "standby", n = this._optimistic.value ?? !i;
    this._optimistic.callService(
      !n,
      e,
      this._feedback,
      this.hass,
      "media_player",
      "toggle",
      {},
      "light",
      { entity_id: this._config.entity }
    );
  }
  _handlePowerKeydown(t) {
    (t.key === "Enter" || t.key === " ") && t.stopPropagation();
  }
  _callMediaService(t, e, i = "light") {
    I(this, i);
    const n = this.hass.callService(
      "media_player",
      t,
      { ...e },
      { entity_id: this._config.entity }
    );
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
      return cn(t);
    const s = typeof e.media_title == "string" ? e.media_title.trim() : "", a = typeof e.media_artist == "string" ? e.media_artist.trim() : "", r = typeof e.app_name == "string" ? e.app_name.trim() : "";
    return s && a ? `${s} · ${a}` : s && r ? `${s} · ${r}` : s || (a && r ? `${a} · ${r}` : a || (r ? `${cn(t)} · ${r}` : cn(t)));
  }
  _volumeIcon(t, e, i) {
    return t ? "mdi:volume-off" : !i || e >= 66 ? "mdi:volume-high" : e >= 33 ? "mdi:volume-medium" : "mdi:volume-low";
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return Wt(this._config.entity);
    const e = t.state, i = t.attributes, n = e === "unavailable" || e === "unknown", s = e === "off" || e === "standby", a = n ? !1 : this._optimistic.value ?? !s, r = !a, o = a && (e === "playing" || e === "buffering"), l = this._config.show_artwork !== !1, h = this._config.show_volume !== !1, m = this._config.show_sources !== !1, u = this._config.show_sound_modes !== !1, p = this._config.show_shuffle_repeat !== !1, _ = S[this._config.accent || "blue"] || S.blue, v = mt(_.hex, bo), b = Z(v), k = i.supported_features, y = typeof k == "number" && !Number.isNaN(k) && k > 0, $ = y ? k : 0, x = y ? ($ & xo) !== 0 : !0, C = y ? ($ & (So | vo)) !== 0 : !0, R = y ? ($ & $o) !== 0 : !0, L = y ? ($ & yo) !== 0 : !0, O = y ? ($ & wo) !== 0 : !0, j = y ? ($ & ko) !== 0 : !0, A = y ? ($ & To) !== 0 : i.shuffle !== void 0, M = y ? ($ & Eo) !== 0 : i.repeat !== void 0, F = y ? ($ & Co) !== 0 : !0, G = p && A && i.shuffle !== void 0, P = p && M && i.repeat !== void 0, z = !!i.shuffle, X = typeof i.repeat == "string" ? i.repeat.toLowerCase() : "off", it = X === "off" ? "all" : X === "all" ? "one" : "off", rt = [
      ...G ? ["0.78fr"] : [],
      "1fr",
      "1.35fr",
      "1fr",
      ...P ? ["0.78fr"] : []
    ].join(" "), Y = this._config.name || i.friendly_name || this._config.entity, q = this._config.icon || i.icon || "mdi:cast", ct = this._buildSubtitle(
      e,
      i,
      n,
      r
    ), gt = Yt(
      t,
      this._config.secondary_info,
      ct
    ), pt = typeof i.entity_picture == "string" && i.entity_picture.trim() ? i.entity_picture.trim() : "", _t = l && !!pt && a && this._brokenImgSrc !== pt, N = o ? `background:${_.bg};color:${b};box-shadow:0 0 14px ${f(v, 0.36)};` : a ? `background:${_.bg};color:${b};` : "", K = o ? `border-color:${_.border};box-shadow:0 0 14px ${f(v, 0.36)};` : a ? `border-color:${f(v, 0.35)};` : "", at = a ? `background:${_.bg};border-color:${_.border};color:${b};box-shadow:0 0 12px ${f(v, 0.25)};` : "", et = o ? `background:${_.bg};border-color:${_.border};color:${B(b)};box-shadow:0 0 16px ${f(v, 0.35)};` : "", lt = i.volume_level, dt = lt != null && lt !== "" && !Number.isNaN(Number(lt)), wt = dt ? Math.min(100, Math.max(0, Math.round(Number(lt) * 100))) : 0, ot = Math.min(100, Math.max(0, this._draftVolume ?? wt)), xt = !!i.is_volume_muted, Ot = a && (dt || this._draftVolume !== null), zt = Ot ? `width:${Qt(ot)};opacity:${xt ? 0.45 : 1};background:linear-gradient(to right, ${f(v, 0.65)} 0%, ${b} 100%);box-shadow:0 0 12px ${f(v, xt ? 0.25 : 0.55)}, 0 0 24px ${f(v, xt ? 0.12 : 0.28)};` : "width:0%;opacity:0;box-shadow:none;", Ut = a && xt ? `background:${f(ui, 0.18)};border-color:${f(ui, 0.45)};color:${Z(ui)};box-shadow:0 0 12px ${f(ui, 0.25)};` : "", $t = Array.isArray(i.source_list) ? i.source_list.filter((nt) => typeof nt == "string" && nt.length > 0) : [], Lt = typeof i.source == "string" ? i.source : "", Q = Array.isArray(i.sound_mode_list) ? i.sound_mode_list.filter((nt) => typeof nt == "string" && nt.length > 0) : [], Ht = typeof i.sound_mode == "string" ? i.sound_mode : "", It = `background:${_.bg};border-color:${_.border};color:${B(b)};box-shadow:0 0 10px ${f(v, 0.25)};`, Ct = w(this._config.tap_action) || w(this._config.hold_action) || w(this._config.double_tap_action) || n;
    return d`
      <div class="card ${n ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${Ct ? "interactive" : ""}"
          role=${Ct ? "button" : g}
          tabindex=${Ct ? "0" : g}
          @pointerdown=${this._gestures.onPointerDown}
          @pointermove=${this._gestures.onPointerMove}
          @pointercancel=${this._gestures.onPointerCancel}
          @pointerup=${this._gestures.onPointerUp}
          @click=${this._gestures.onClick}
          @contextmenu=${this._gestures.onContextMenu}
          @keydown=${this._gestures.onKeyDown}
        >
          ${_t ? d`
                <img
                  class="artwork"
                  src=${pt}
                  alt=${Y}
                  style=${K}
                  @error=${() => {
      this._brokenImgSrc = pt;
    }}
                />
              ` : d`
                <div class="icon-circle" style=${N}>
                  <ha-icon .icon=${q}></ha-icon>
                </div>
              `}
          <div class="title-wrap">
            <div class="title">${Y}</div>
            ${gt ? d`<div class="sub" style=${o ? `color:${B(b)};` : ""}>
                  ${gt}
                </div>` : ""}
          </div>
          <button
            type="button"
            class="power-btn"
            style=${at}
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
          ${this._config.show_schedule ? this._schedule.renderButton({
      disabled: n,
      title: "Sleep timer / schedule",
      hass: this.hass,
      timerEntity: this._config.timer_entity,
      targetEntityId: this._config.entity,
      feedback: this._feedback,
      onOpen: () => this._schedule.openDialog({
        minutes: 30,
        action: o ? "media_pause" : a ? "turn_off" : "turn_on"
      })
    }) : g}
        </div>

        <div class="controls-row" style="grid-template-columns:${rt};">
          ${G ? d`
                <button
                  type="button"
                  class="ctrl-btn secondary"
                  style=${a && z ? It : ""}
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
              ` : g}
          <button
            type="button"
            class="ctrl-btn"
            ?disabled=${!a || !x}
            title="Previous track"
            aria-label="Previous track"
            @click=${() => this._callMediaService("media_previous_track")}
          >
            <ha-icon icon="mdi:skip-previous"></ha-icon>
          </button>
          <button
            type="button"
            class="ctrl-btn primary"
            style=${et}
            ?disabled=${!a || !C}
            title=${o ? "Pause" : "Play"}
            aria-label=${o ? "Pause" : "Play"}
            @click=${() => this._callMediaService("media_play_pause")}
          >
            <ha-icon icon=${o ? "mdi:pause" : "mdi:play"}></ha-icon>
          </button>
          <button
            type="button"
            class="ctrl-btn"
            ?disabled=${!a || !R}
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
                  style=${a && X !== "off" ? It : ""}
                  ?disabled=${!a}
                  aria-label=${`Repeat: ${X}`}
                  title=${`Repeat: ${X}`}
                  @click=${() => this._callMediaService(
      "repeat_set",
      { repeat: it },
      "selection"
    )}
                >
                  <ha-icon
                    .icon=${X === "one" ? "mdi:repeat-once" : X === "all" ? "mdi:repeat" : "mdi:repeat-off"}
                  ></ha-icon>
                </button>
              ` : g}
        </div>

        ${h ? d`
              <div class="volume-row">
                <button
                  type="button"
                  class="mute-btn"
                  style=${Ut}
                  ?disabled=${!a || !O}
                  title=${xt ? "Unmute" : "Mute"}
                  aria-label=${xt ? "Unmute" : "Mute"}
                  @click=${() => this._callMediaService("volume_mute", {
      is_volume_muted: !xt
    })}
                >
                  <ha-icon
                    icon=${this._volumeIcon(xt, ot, Ot)}
                  ></ha-icon>
                </button>
                <div class="slider-wrap ${this._isDragging ? "dragging" : ""}">
                  <div
                    class="mm-drag-bubble ${this._isDragging && Ot ? "" : "hidden"}"
                    style="${ei(ot)}color:${B(b)};--mm-bubble-border:${f(v, 0.48)};--mm-bubble-glow:0 0 12px ${f(v, 0.22)};"
                  >
                    ${this._isDragging && Ot ? `${ot}%` : ""}
                  </div>
                  <div class="slider-track-wrap">
                    <div class="slider-track">
                      <div class="slider-fill" style=${zt}></div>
                    </div>
                    <input
                      type="range"
                      class=${Ot ? "" : "hidden-thumb"}
                      ?disabled=${!a || !dt || !L}
                      min="0"
                      max="100"
                      step="1"
                      .value=${String(ot)}
                      aria-label="Volume"
                      aria-valuetext=${`${ot}%`}
                      style="--thumb-color:${b};--thumb-glow:${f(v, 0.55)};"
                      @input=${this._onVolumeInput}
                      @change=${this._onVolumeChange}
                    />
                  </div>
                </div>
                ${Ot ? d`<span class="vol-pct" style=${xt ? "" : `color:${B(b)};`}>${ot}%</span>` : d`<span class="vol-pct">--</span>`}
              </div>
            ` : ""}
        ${m && a && j && $t.length > 0 ? d`
              <div class="sources-row mm-pill-section">
                <span class="sources-label mm-pill-label">
                  <ha-icon icon="mdi:import"></ha-icon>
                  Source
                </span>
                <div class="source-pills mm-pill-list">
                  ${$t.map((nt) => {
      const vt = nt === Lt, V = vt ? `background:${_.bg};border-color:${_.border};color:${B(b)};box-shadow:0 0 10px ${f(v, 0.25)};` : "";
      return d`
                      <button
                        type="button"
                        class="source-pill"
                        aria-pressed=${vt ? "true" : "false"}
                        style=${V}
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
        ${u && a && F && Q.length > 0 ? d`
              <div class="sources-row mm-pill-section" role="group" aria-label="Sound mode">
                <span class="sources-label mm-pill-label">
                  <ha-icon .icon=${"mdi:equalizer"}></ha-icon>
                  Sound
                </span>
                <div class="source-pills mm-pill-list">
                  ${Q.map((nt) => {
      const vt = nt === Ht;
      return d`
                      <button
                        type="button"
                        class="source-pill"
                        aria-pressed=${vt ? "true" : "false"}
                        style=${vt ? It : ""}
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
      ${this._config.show_schedule ? this._schedule.renderDialog({
      hass: this.hass,
      entity: t,
      feedback: this._feedback,
      timerEntity: this._config.timer_entity,
      targetEntityId: this._config.entity,
      title: `Schedule ${Y}`,
      actions: [
        { value: "turn_off", label: "Turn Off" },
        { value: "media_pause", label: "Pause" },
        { value: "media_play", label: "Play" },
        { value: "turn_on", label: "Turn On" }
      ],
      onSubmit: ({ minutes: nt, action: vt }) => {
        const V = He(this.hass, this._config.timer_entity);
        if (V) {
          this._schedule.startHaTimer(this.hass, V, nt, this._feedback);
          return;
        }
        const T = vt === "media_pause" ? "Pause" : vt === "media_play" ? "Play" : vt === "turn_on" ? "Turn on" : "Turn off";
        this._schedule.scheduleWithBackend({
          hass: this.hass,
          targetEntityId: this._config.entity,
          aliasName: Y,
          minutes: nt,
          label: T,
          feedback: this._feedback,
          steps: [
            {
              action: `media_player.${vt}`,
              target: { entity_id: this._config.entity }
            }
          ]
        });
      }
    }) : g}
    `;
  }
};
Ri.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftVolume: { state: !0 },
  _brokenImgSrc: { state: !0 }
}, Ri.styles = [
  Pt,
  ai,
  ke,
  _e,
  ut`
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
yt("matte-media-player-card", An);
const Ao = 1, Po = 2, Mo = 4, No = 8, Do = 128, Ho = [96, 165, 250], As = {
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
function Ro(c, t) {
  const e = c && As[c] || As.shutter;
  return t ? e.open : e.closed;
}
function Ps(c) {
  if (c == null || c === "") return null;
  const t = Number(c);
  return Number.isNaN(t) ? null : Math.min(100, Math.max(0, Math.round(t)));
}
function pi(c) {
  return Math.min(100, Math.max(0, Math.round(c)));
}
const Oi = class Oi extends ft {
  constructor() {
    super(), this._isDraggingPos = !1, this._isDraggingTilt = !1, this._lastEntityRefPos = null, this._lastEntityRefTilt = null, this._clearPosTimer = null, this._clearTiltTimer = null, this._ticker = new Jt(this), this._feedback = new Mt(this), this._schedule = new fe(this), this._gesture = new At({
      onTap: () => {
        !this.hass || !this._config || (w(this._config.tap_action) ? D(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isEntityUnavailable() && D(this, this.hass, { action: "more-info" }, this._config.entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || D(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || D(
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
        return w((t = this._config) == null ? void 0 : t.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var t;
        return w((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return w((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._draftPos = null, this._draftTilt = null, this._selectedSpeed = null;
  }
  _isEntityUnavailable() {
    var e, i, n, s;
    const t = (s = (n = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : s.state;
    return t === "unavailable" || t === "unknown";
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), this._ticker.sync((t = this._config) == null ? void 0 : t.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._schedule.clear(), this._clearTimers(), this._ticker.clear();
  }
  _clearTimers() {
    this._clearPosTimer !== null && (window.clearTimeout(this._clearPosTimer), this._clearPosTimer = null), this._clearTiltTimer !== null && (window.clearTimeout(this._clearTiltTimer), this._clearTiltTimer = null);
  }
  willUpdate(t) {
    var e, i;
    if (t.has("hass") && ((e = this._config) != null && e.entity)) {
      const n = (i = this.hass) == null ? void 0 : i.states[this._config.entity];
      !this._isDraggingPos && this._draftPos !== null && n !== this._lastEntityRefPos && (this._draftPos = null), !this._isDraggingTilt && this._draftTilt !== null && n !== this._lastEntityRefTilt && (this._draftTilt = null), this._selectedSpeed !== null && !this._getSupportedSpeeds().includes(this._selectedSpeed) && (this._selectedSpeed = null);
    }
  }
  setConfig(t) {
    var e;
    if (!t.entity) throw new Error("Cover entity is required");
    (((e = this._config) == null ? void 0 : e.entity) !== t.entity || t.show_speed === !1) && (this._selectedSpeed = null), this._config = {
      ...t,
      accent: t.accent || "blue",
      show_position: t.show_position ?? !0,
      show_tilt: t.show_tilt ?? !1,
      show_speed: t.show_speed ?? !0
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
    var t, e;
    this._schedule.syncSelects(this.shadowRoot), this._schedule.syncHaTimer(this.hass, (t = this._config) == null ? void 0 : t.timer_entity, (e = this._config) == null ? void 0 : e.entity);
  }
  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          required: !0,
          selector: { entity: { domain: "cover" } }
        },
        H(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        W("Controls", "mdi:tune-variant", [
          H(
            { name: "show_position", selector: { boolean: {} } },
            { name: "show_tilt", selector: { boolean: {} } }
          ),
          H(
            { name: "show_speed", selector: { boolean: {} } },
            { name: "show_schedule", selector: { boolean: {} } }
          ),
          Re()
        ]),
        W("Appearance", "mdi:palette-outline", [
          H(
            {
              name: "accent",
              selector: {
                select: {
                  options: ie,
                  mode: "dropdown"
                }
              }
            },
            {
              name: "secondary_info",
              selector: {
                select: {
                  options: te,
                  mode: "dropdown"
                }
              }
            }
          )
        ]),
        Rt()
      ],
      computeLabel: Nt({
        entity: "Cover Entity",
        show_position: "Show Position Slider",
        show_tilt: "Show Tilt Slider",
        show_speed: "Show Speed Selector",
        show_schedule: "Show Schedule Button",
        timer_entity: "Timer Entity (Optional)"
      }),
      computeHelper: Dt({
        show_tilt: "Shown only when the cover reports a tilt position.",
        show_speed: "Shown only when the cover exposes supported_speeds (HA 2026.9+).",
        timer_entity: "Optional native HA timer.* helper (enable restore: true and use a timer.finished automation for cross-device scheduling). Leave blank for browser fallback."
      })
    };
  }
  _getSupportedSpeeds() {
    var e, i, n, s, a;
    const t = (a = (s = (n = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : s.attributes) == null ? void 0 : a.supported_speeds;
    return Array.isArray(t) ? t.filter((r) => typeof r == "string").map((r) => r.trim()).filter((r) => r.length > 0) : [];
  }
  _getActiveSpeed(t) {
    var i;
    if (((i = this._config) == null ? void 0 : i.show_speed) === !1) return null;
    const e = t ?? this._getSupportedSpeeds();
    return this._selectedSpeed && e.includes(this._selectedSpeed) ? this._selectedSpeed : null;
  }
  _toggleSpeed(t) {
    this._selectedSpeed = this._selectedSpeed === t ? null : t, I(this, "selection");
  }
  _callCoverAction(t) {
    const e = {};
    if (t === "open_cover" || t === "close_cover") {
      const i = this._getActiveSpeed();
      i !== null && (e.speed = i);
    }
    this._feedback.callService(
      this.hass,
      "cover",
      t,
      e,
      "light",
      { entity_id: this._config.entity }
    );
  }
  _onPositionInput(t) {
    this._isDraggingPos = !0, this._draftPos = pi(Number(t.target.value));
  }
  _onPositionChange(t) {
    var a;
    const e = pi(Number(t.target.value));
    this._isDraggingPos = !1, this._draftPos = e, this._lastEntityRefPos = ((a = this.hass) == null ? void 0 : a.states[this._config.entity]) ?? null, this._clearPosTimer !== null && window.clearTimeout(this._clearPosTimer), this._clearPosTimer = window.setTimeout(() => {
      this._draftPos = null, this._clearPosTimer = null;
    }, 1500), I(this, "light");
    const i = { position: e }, n = this._getActiveSpeed();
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
  _onTiltInput(t) {
    this._isDraggingTilt = !0, this._draftTilt = pi(Number(t.target.value));
  }
  _onTiltChange(t) {
    var n;
    const e = pi(Number(t.target.value));
    this._isDraggingTilt = !1, this._draftTilt = e, this._lastEntityRefTilt = ((n = this.hass) == null ? void 0 : n.states[this._config.entity]) ?? null, this._clearTiltTimer !== null && window.clearTimeout(this._clearTiltTimer), this._clearTiltTimer = window.setTimeout(() => {
      this._draftTilt = null, this._clearTiltTimer = null;
    }, 1500), I(this, "light");
    const i = this.hass.callService(
      "cover",
      "set_cover_tilt_position",
      { tilt_position: e },
      { entity_id: this._config.entity }
    );
    i && typeof i.catch == "function" && i.catch(() => {
      this._draftTilt = null;
    }), this._feedback.track(i);
  }
  _renderSlider(t) {
    const {
      label: e,
      ariaLabel: i,
      pct: n,
      isDragging: s,
      available: a,
      interactive: r,
      accentRgb: o,
      accentHex: l,
      onInput: h,
      onChange: m
    } = t, u = a && (n > 0 || s), p = a && r, _ = u ? `width:${Qt(n)};opacity:1;background:linear-gradient(to right, ${f(o, 0.6)} 0%, ${l} 100%);box-shadow:0 0 12px ${f(o, 0.55)}, 0 0 24px ${f(o, 0.25)};` : "width:0%;opacity:0;box-shadow:none;";
    return d`
      <div class="slider-block">
        ${e ? d`<div class="slider-label">${e}</div>` : ""}
        <div class="slider-wrap ${s ? "dragging" : ""}">
          <div
            class="mm-drag-bubble ${s && a ? "" : "hidden"}"
            style="${ei(n)}color:${B(l)};--mm-bubble-border:${f(o, 0.48)};--mm-bubble-glow:0 0 12px ${f(o, 0.22)};"
          >
            ${s && a ? `${n}%` : ""}
          </div>
          <div class="slider-track-wrap">
            <div class="slider-track">
              <div class="slider-fill" style=${_}></div>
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
              style="--thumb-color:${l};--thumb-glow:${f(o, 0.55)};"
              @input=${h}
              @change=${m}
            />
          </div>
        </div>
      </div>
    `;
  }
  _formatStateLabel(t, e, i, n, s) {
    if (e)
      return t.charAt(0).toUpperCase() + t.slice(1);
    const a = i && n !== null ? ` · ${s}%` : "";
    switch (t) {
      case "open":
        return `Open${a}`;
      case "closed":
        return "Closed";
      case "opening":
        return i && n !== null && s > 0 && s < 100 ? `Opening · ${s}%` : "Opening";
      case "closing":
        return i && n !== null && s > 0 && s < 100 ? `Closing · ${s}%` : "Closing";
      default:
        return t ? t.charAt(0).toUpperCase() + t.slice(1) : "Unknown";
    }
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return Wt(this._config.entity);
    const e = t.state, i = e === "unavailable" || e === "unknown", n = e === "opening" || e === "closing", s = e === "open" || n, a = S[this._config.accent || "blue"] || S.blue, r = mt(a.hex, Ho), o = Z(r), l = t.attributes.supported_features, h = typeof l == "number", m = !h || (l & Ao) !== 0, u = !h || (l & Po) !== 0, p = !h || (l & No) !== 0, _ = !h || (l & Mo) !== 0, v = !h || (l & Do) !== 0, b = Ps(t.attributes.current_position), k = Ps(t.attributes.current_tilt_position), y = this._config.show_position !== !1, x = y && (b !== null || h && _), C = !i && (b !== null || this._draftPos !== null), R = this._draftPos ?? b ?? (e === "open" ? 100 : 0), O = !!this._config.show_tilt && (k !== null || this._draftTilt !== null), j = !i && (k !== null || this._draftTilt !== null), A = this._draftTilt ?? k ?? 0, M = s ? `background:${f(r, 0.18)};color:${o};box-shadow:0 0 14px ${f(r, 0.34)};` : "", F = this._config.name || t.attributes.friendly_name || this._config.entity, G = t.attributes.device_class, P = this._config.icon || t.attributes.icon || Ro(G, s), z = this._formatStateLabel(
      e,
      i,
      y,
      b,
      R
    ), X = `background:${f(r, 0.16)};border-color:${f(r, 0.48)};color:${B(o)};box-shadow:0 0 12px ${f(r, 0.24)};`, it = `background:${f(r, 0.22)};border-color:${f(r, 0.6)};color:${B(o)};box-shadow:0 0 16px ${f(r, 0.36)};`, rt = "background:color-mix(in srgb, var(--mm-text) 8%, var(--mm-bg-inner));border-color:color-mix(in srgb, var(--mm-text) 22%, transparent);color:var(--mm-text);", Y = "border-color:color-mix(in srgb, var(--mm-text) 22%, transparent);color:var(--mm-text);", q = [];
    m && q.push({
      id: "open",
      label: "Open",
      icon: "mdi:arrow-up",
      service: "open_cover",
      style: e === "opening" ? it : e === "open" ? X : "",
      moving: e === "opening"
    }), p && q.push({
      id: "stop",
      label: "Stop",
      icon: "mdi:stop",
      service: "stop_cover",
      style: n ? Y : "",
      moving: !1
    }), u && q.push({
      id: "close",
      label: "Close",
      icon: "mdi:arrow-down",
      service: "close_cover",
      style: e === "closing" ? it : e === "closed" ? rt : "",
      moving: e === "closing"
    });
    const ct = this._config.secondary_info, gt = Yt(t, ct, z), pt = (ct === "last-changed" || ct === "last-updated") && gt !== z, _t = w(this._config.tap_action) || w(this._config.hold_action) || w(this._config.double_tap_action) || i;
    return d`
      <div class="card ${i ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${_t ? "interactive" : ""}"
          role=${_t ? "button" : g}
          tabindex=${_t ? "0" : g}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointercancel=${this._gesture.onPointerCancel}
          @pointerup=${this._gesture.onPointerUp}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div class="icon-circle ${n ? "moving" : ""}" style=${M}>
            <ha-icon .icon=${P}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${F}</div>
            ${gt ? d`<div
                  class="sub"
                  style=${!pt && s ? `color:${B(o)};` : ""}
                >
                  ${gt}
                </div>` : ""}
          </div>
          ${x && C ? d`<div
                class="right-pct"
                style=${s ? `color:${B(o)};` : ""}
              >
                ${R}%
              </div>` : ""}
          ${this._config.show_schedule ? this._schedule.renderButton({
      disabled: i,
      hass: this.hass,
      timerEntity: this._config.timer_entity,
      targetEntityId: this._config.entity,
      feedback: this._feedback,
      onOpen: () => this._schedule.openDialog({
        minutes: 30,
        action: s ? "close" : "open",
        level: R
      })
    }) : g}
        </div>

        ${x ? this._renderSlider({
      label: O ? "Position" : void 0,
      ariaLabel: "Position",
      pct: R,
      isDragging: this._isDraggingPos,
      available: C,
      interactive: _,
      accentRgb: r,
      accentHex: o,
      onInput: this._onPositionInput,
      onChange: this._onPositionChange
    }) : ""}

        ${O ? this._renderSlider({
      label: "Tilt",
      ariaLabel: "Tilt position",
      pct: A,
      isDragging: this._isDraggingTilt,
      available: j,
      interactive: v,
      accentRgb: r,
      accentHex: o,
      onInput: this._onTiltInput,
      onChange: this._onTiltChange
    }) : ""}

        ${(() => {
      const N = this._getSupportedSpeeds();
      if (!(this._config.show_speed !== !1 && N.length > 0)) return g;
      const at = this._getActiveSpeed(N);
      return d`
            <div class="mm-pill-section" role="group" aria-label="Cover speed">
              <span class="mm-pill-label">
                <ha-icon icon="mdi:speedometer"></ha-icon>
                <span>Speed</span>
              </span>
              <div class="mm-pill-list">
                ${N.map((et) => {
        const lt = at === et;
        return d`
                    <button
                      type="button"
                      class="speed-pill"
                      ?disabled=${i}
                      aria-pressed=${lt ? "true" : "false"}
                      style=${lt ? X : ""}
                      @click=${() => this._toggleSpeed(et)}
                    >
                      ${et}
                    </button>
                  `;
      })}
              </div>
            </div>
          `;
    })()}

        ${q.length > 0 ? d`
              <div
                class="actions"
                style="grid-template-columns:repeat(${q.length}, minmax(0, 1fr));"
              >
                ${q.map(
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
      entity: t,
      feedback: this._feedback,
      timerEntity: this._config.timer_entity,
      targetEntityId: this._config.entity,
      title: `Schedule ${F}`,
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
      onSubmit: ({ minutes: N, action: K, level: at }) => {
        const et = He(this.hass, this._config.timer_entity);
        if (et) {
          this._schedule.startHaTimer(this.hass, et, N, this._feedback);
          return;
        }
        const lt = K === "set_position" ? `Position ${Math.round(at)}%` : K === "open" ? "Open" : K === "stop" ? "Stop" : "Close", dt = this._getActiveSpeed(), wt = {};
        let ot = "close_cover";
        K === "set_position" ? (ot = "set_cover_position", wt.position = Math.min(100, Math.max(0, Math.round(at))), dt !== null && (wt.speed = dt)) : (ot = K === "open" ? "open_cover" : K === "stop" ? "stop_cover" : "close_cover", dt !== null && (ot === "open_cover" || ot === "close_cover") && (wt.speed = dt)), this._schedule.scheduleWithBackend({
          hass: this.hass,
          targetEntityId: this._config.entity,
          aliasName: F,
          minutes: N,
          label: lt,
          feedback: this._feedback,
          steps: [
            {
              action: `cover.${ot}`,
              target: { entity_id: this._config.entity },
              ...Object.keys(wt).length > 0 ? { data: wt } : {}
            }
          ]
        });
      }
    }) : g}
    `;
  }
};
Oi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftPos: { state: !0 },
  _draftTilt: { state: !0 },
  _selectedSpeed: { state: !0 }
}, Oi.styles = [
  Pt,
  ke,
  _e,
  ut`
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
let Pn = Oi;
yt("matte-cover-card", Pn);
const Oo = [56, 189, 248], _i = {
  SET_SPEED: 1,
  OSCILLATE: 2,
  DIRECTION: 4,
  PRESET_MODE: 8
}, zi = class zi extends ft {
  constructor() {
    super(), this._isDragging = !1, this._lastEntityRef = null, this._clearDraftTimer = null, this._ticker = new Jt(this), this._feedback = new Mt(this), this._schedule = new fe(this), this._optimistic = new De(this), this._gesture = new At({
      onTap: () => {
        const t = this._effectiveTapAction();
        !this.hass || !this._config || !w(t) || D(
          this,
          this.hass,
          t,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onHold: () => {
        !this.hass || !this._config || !w(this._config.hold_action) || D(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || !w(this._config.double_tap_action) || D(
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
        var t;
        return w((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return w((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._draftPct = null;
  }
  _isEntityUnavailable() {
    var t, e, i;
    return re((i = (t = this.hass) == null ? void 0 : t.states) == null ? void 0 : i[((e = this._config) == null ? void 0 : e.entity) ?? ""]);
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
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._schedule.clear(), this._optimistic.clear(), this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null), this._ticker.clear();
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
  getCardSize() {
    var e, i, n;
    return ((e = this._config) == null ? void 0 : e.show_percentage) === !1 && ((i = this._config) == null ? void 0 : i.show_oscillate) === !1 && ((n = this._config) == null ? void 0 : n.show_direction) === !1 ? 1 : 3;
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
  updated() {
    var t, e;
    this._schedule.syncSelects(this.shadowRoot), this._schedule.syncHaTimer(this.hass, (t = this._config) == null ? void 0 : t.timer_entity, (e = this._config) == null ? void 0 : e.entity);
  }
  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          required: !0,
          selector: { entity: { domain: "fan" } }
        },
        H(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        W("Controls", "mdi:tune-variant", [
          H(
            { name: "show_power", selector: { boolean: {} } },
            { name: "show_schedule", selector: { boolean: {} } }
          ),
          Re(),
          H(
            { name: "show_percentage", selector: { boolean: {} } },
            { name: "show_oscillate", selector: { boolean: {} } }
          ),
          { name: "show_direction", selector: { boolean: {} } }
        ]),
        W("Appearance", "mdi:palette-outline", [
          H(
            {
              name: "accent",
              selector: {
                select: {
                  options: ie,
                  mode: "dropdown"
                }
              }
            },
            {
              name: "secondary_info",
              selector: {
                select: {
                  options: te,
                  mode: "dropdown"
                }
              }
            }
          )
        ]),
        Rt()
      ],
      computeLabel: Nt({
        entity: "Fan Entity",
        show_power: "Show Header Power Toggle",
        show_schedule: "Show Schedule Button",
        timer_entity: "Timer Entity (Optional)",
        show_percentage: "Show Speed Slider",
        show_oscillate: "Show Oscillate Toggle",
        show_direction: "Show Direction Toggle"
      }),
      computeHelper: Dt({
        show_percentage: "Automatically hidden if the fan only supports on/off.",
        timer_entity: "Optional native HA timer.* helper (enable restore: true and use a timer.finished automation for cross-device scheduling). Leave blank for browser fallback."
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
      {},
      "light",
      { entity_id: this._config.entity }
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
    }, 1500), I(this, "light");
    const i = this.hass.callService(
      "fan",
      "set_percentage",
      { percentage: e },
      { entity_id: this._config.entity }
    );
    i && typeof i.catch == "function" && i.catch(() => {
      this._draftPct = null;
    }), this._feedback.track(i);
  }
  _toggleOscillate(t) {
    this._feedback.callService(
      this.hass,
      "fan",
      "oscillate",
      { oscillating: !t },
      "selection",
      { entity_id: this._config.entity }
    );
  }
  _toggleDirection(t) {
    const e = t === "reverse" ? "forward" : "reverse";
    this._feedback.callService(
      this.hass,
      "fan",
      "set_direction",
      { direction: e },
      "selection",
      { entity_id: this._config.entity }
    );
  }
  _setPresetMode(t) {
    this._feedback.callService(
      this.hass,
      "fan",
      "set_preset_mode",
      { preset_mode: t },
      "selection",
      { entity_id: this._config.entity }
    );
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return Wt(this._config.entity);
    const e = t.state === "on", i = t.state === "unavailable" || t.state === "unknown", n = i ? !1 : this._optimistic.value ?? e, s = this._config.show_power !== !1, a = t.attributes.supported_features, r = a != null && a !== "" && !Number.isNaN(Number(a)), o = r ? Number(a) : 0, l = (K) => r ? (o & K) !== 0 : !0, h = this._config.show_percentage !== !1 && l(_i.SET_SPEED), m = this._config.show_oscillate !== !1 && l(_i.OSCILLATE), u = this._config.show_direction !== !1 && l(_i.DIRECTION), p = l(_i.PRESET_MODE), _ = S[this._config.accent || "cyan"] || S.cyan, v = mt(_.hex, Oo), b = Z(v), k = t.attributes.percentage, y = k != null && k !== "" && !Number.isNaN(Number(k)), $ = y ? Math.min(100, Math.max(0, Math.round(Number(k)))) : n ? 100 : 0, x = Math.min(100, Math.max(0, this._draftPct ?? $)), C = !i && (n || this._draftPct !== null), R = n ? `background:${f(v, 0.18)};color:${b};box-shadow:0 0 14px ${f(v, 0.34)};` : "", L = C ? `width:${Qt(x)};opacity:1;background:linear-gradient(to right, ${f(v, 0.65)} 0%, ${b} 100%);box-shadow:0 0 12px ${f(v, 0.55)}, 0 0 24px ${f(v, 0.28)};` : "width:0%;opacity:0;box-shadow:none;", O = `background:${f(v, 0.16)};border-color:${f(v, 0.5)};color:${B(b)};box-shadow:0 0 12px ${f(v, 0.24)};`, j = this._config.name || t.attributes.friendly_name || this._config.entity, A = this._config.icon || t.attributes.icon || "mdi:fan", M = i ? t.state : n ? h && (y || this._draftPct !== null) ? `On · ${x}%` : t.attributes.preset_mode ? `On · ${t.attributes.preset_mode}` : "On" : "Off", F = t.attributes.oscillating, G = n && m && F !== void 0 && F !== null, P = !!F, z = t.attributes.direction, X = n && u && z !== void 0 && z !== null && z !== "", it = String(z || "forward").toLowerCase(), rt = n && p && Array.isArray(t.attributes.preset_modes) ? t.attributes.preset_modes : [], Y = t.attributes.preset_mode, q = G || X || rt.length > 0, ct = !h && !q, gt = this._config.secondary_info, pt = Yt(t, gt, M), _t = (gt === "last-changed" || gt === "last-updated") && pt !== M, N = w(this._effectiveTapAction()) || w(this._config.hold_action) || w(this._config.double_tap_action);
    return d`
      <div
        class="card ${ct ? "compact" : ""} ${i ? "unavailable" : ""} ${this._feedback.stateClass}"
      >
        ${this._feedback.renderConfirm()}
        <div
          class="header ${N ? "interactive" : ""}"
          role=${N ? "button" : g}
          tabindex=${N ? "0" : g}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointercancel=${this._gesture.onPointerCancel}
          @pointerup=${this._gesture.onPointerUp}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div class="icon-circle ${n ? "spinning" : ""}" style=${R}>
            <ha-icon .icon=${A}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${j}</div>
            ${pt ? d`<div
                  class="sub"
                  style=${_t ? "text-transform:none;" : n ? `color:${B(b)};` : ""}
                >
                  ${pt}
                </div>` : ""}
          </div>
          ${h && C && (y || this._draftPct !== null) || s || this._config.show_schedule ? d`
                <div class="header-right">
                  ${h && C && (y || this._draftPct !== null) ? d`<div class="right-pct" style="color:${B(b)};">
                        ${x}%
                      </div>` : g}
                  ${s ? d`
                        <button
                          type="button"
                          class="power-btn"
                          ?disabled=${i}
                          aria-label=${n ? "Turn off" : "Turn on"}
                          aria-pressed=${n ? "true" : "false"}
                          style=${n ? `background:${f(v, 0.18)};border-color:${f(v, 0.45)};color:${B(b)};box-shadow:0 0 10px ${f(v, 0.25)};` : ""}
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
                      ` : g}
                  ${this._config.show_schedule ? this._schedule.renderButton({
      disabled: i,
      hass: this.hass,
      timerEntity: this._config.timer_entity,
      targetEntityId: this._config.entity,
      feedback: this._feedback,
      onOpen: () => this._schedule.openDialog({
        minutes: 30,
        action: n ? "turn_off" : "turn_on",
        level: x > 0 ? x : 100
      })
    }) : g}
                </div>
              ` : g}
        </div>

        ${h ? d`
              <div class="slider-wrap ${this._isDragging ? "dragging" : ""}">
                <div
                  class="mm-drag-bubble ${this._isDragging && C ? "" : "hidden"}"
                  style="${ei(x)}color:${B(b)};--mm-bubble-border:${f(v, 0.48)};--mm-bubble-glow:0 0 12px ${f(v, 0.22)};"
                >
                  ${this._isDragging && C ? `${x}%` : ""}
                </div>
                <div class="slider-track-wrap">
                  <div class="slider-track">
                    <div class="slider-fill" style=${L}></div>
                  </div>
                  <input
                    type="range"
                    class=${C ? "" : "hidden-thumb"}
                    ?disabled=${i}
                    min="0"
                    max="100"
                    step="1"
                    .value=${String(x)}
                    aria-label="Fan Speed"
                    aria-valuetext=${`${x}%`}
                    style="--thumb-color:${b};--thumb-glow:${f(v, 0.55)};"
                    @input=${this._onPercentageInput}
                    @change=${this._onPercentageChange}
                  />
                </div>
              </div>
            ` : ""}
        ${q ? d`
              <div class="pills-row mm-pill-list">
                ${G ? d`
                      <button
                        type="button"
                        class="pill"
                        style=${P ? O : ""}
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
                        style=${it === "reverse" ? O : ""}
                        aria-pressed=${it === "reverse" ? "true" : "false"}
                        @click=${() => this._toggleDirection(it)}
                      >
                        <ha-icon
                          .icon=${it === "reverse" ? "mdi:rotate-left" : "mdi:rotate-right"}
                        ></ha-icon>
                        <span>${it === "reverse" ? "Reverse" : "Forward"}</span>
                      </button>
                    ` : ""}
                ${rt.map((K) => {
      const at = Y === K;
      return d`
                    <button
                      type="button"
                      class="pill"
                      style=${at ? O : ""}
                      aria-pressed=${at ? "true" : "false"}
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
      entity: t,
      feedback: this._feedback,
      timerEntity: this._config.timer_entity,
      targetEntityId: this._config.entity,
      title: `Schedule ${j}`,
      actions: [
        { value: "turn_off", label: "Turn Off" },
        { value: "turn_on", label: "Turn On" }
      ],
      levelLabel: h ? "Speed (%)" : void 0,
      levelMin: 1,
      levelMax: 100,
      levelStep: 1,
      showLevelForActions: ["turn_on"],
      onSubmit: ({ minutes: K, action: at, level: et }) => {
        const lt = He(this.hass, this._config.timer_entity);
        if (lt) {
          this._schedule.startHaTimer(this.hass, lt, K, this._feedback);
          return;
        }
        const dt = at === "turn_on" ? h ? `On ${Math.round(et)}%` : "Turn on" : "Turn off", wt = {};
        at === "turn_on" && h && et > 0 && (wt.percentage = Math.min(100, Math.max(1, Math.round(et)))), this._schedule.scheduleWithBackend({
          hass: this.hass,
          targetEntityId: this._config.entity,
          aliasName: j,
          minutes: K,
          label: dt,
          feedback: this._feedback,
          steps: [
            {
              action: `fan.${at === "turn_off" ? "turn_off" : "turn_on"}`,
              target: { entity_id: this._config.entity },
              ...Object.keys(wt).length > 0 ? { data: wt } : {}
            }
          ]
        });
      }
    }) : g}
    `;
  }
};
zi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftPct: { state: !0 }
}, zi.styles = [
  Pt,
  ai,
  ke,
  _e,
  ut`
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
let Mn = zi;
yt("matte-fan-card", Mn);
const zo = 1, Lo = 2, Io = 4, Bo = {
  daily: "Daily",
  twice_daily: "Day/Night",
  hourly: "Hourly"
}, Ms = 900 * 1e3, Fo = 60 * 1e3, Uo = {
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
function Ns(c, t) {
  if (!c || c === "unavailable" || c === "unknown")
    return {
      icon: "mdi:cloud-off-outline",
      label: c === "unknown" ? "Unknown" : "Unavailable",
      rgb: t
    };
  const e = Uo[c];
  return e || { icon: "mdi:weather-cloudy", label: c.replace(/[-_]/g, " ").replace(/\b\w/g, (n) => n.toUpperCase()), rgb: t };
}
function Ds(c) {
  const t = Number(c);
  return c == null || Number.isNaN(t) ? "--" : Number.isInteger(t) ? `${t}` : t.toFixed(1);
}
function Ko(c, t, e) {
  const i = new Date(c);
  if (Number.isNaN(i.getTime())) return "";
  if (t === "hourly")
    return i.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  const n = /* @__PURE__ */ new Date(), s = i.getFullYear() === n.getFullYear() && i.getMonth() === n.getMonth() && i.getDate() === n.getDate();
  if (t === "twice_daily") {
    const a = e === !1 || e === void 0 && (i.getHours() >= 18 || i.getHours() < 6);
    if (s) return a ? "Tonight" : "Today";
    const r = i.toLocaleDateString([], { weekday: "short" });
    return a ? `${r} Nt` : r;
  }
  return s ? "Today" : i.toLocaleDateString([], { weekday: "short" });
}
function jo(c, t, e) {
  const i = Number(c.precipitation_probability), n = c.precipitation_probability !== void 0 && c.precipitation_probability !== null && !Number.isNaN(i) && i > 0, s = Number(c.precipitation), a = c.precipitation !== void 0 && c.precipitation !== null && !Number.isNaN(s) && s > 0, r = n ? `${Math.round(i)}%` : "", o = a ? `${s < 10 && !Number.isInteger(s) ? s.toFixed(1) : Math.round(s)} ${e}`.trim() : "";
  return t === "amount" ? o || r : r || o;
}
const Li = class Li extends ft {
  constructor() {
    super(), this._lastFetch = 0, this._fetchedKey = "", this._fetching = !1, this._ticker = null, this._feedback = new Mt(this), this._gesture = new At({
      onTap: () => {
        !this.hass || !this._config || (w(this._config.tap_action) ? D(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isEntityUnavailable() && D(this, this.hass, { action: "more-info" }, this._config.entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || D(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || D(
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
        return w((t = this._config) == null ? void 0 : t.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var t;
        return w((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return w((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._forecasts = [], this._activeForecastType = null, this._tick = 0, this._forecastError = !1;
  }
  _isEntityUnavailable() {
    var e, i, n, s;
    const t = (s = (n = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : s.state;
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
    const e = t.forecast_type === "hourly" ? "hourly" : t.forecast_type === "twice_daily" ? "twice_daily" : "daily", i = Number(t.forecast_count ?? 5), n = Number.isNaN(i) ? 5 : Math.min(7, Math.max(3, Math.round(i))), s = this._config ? `${this._config.entity}:${this._config.forecast_type}` : "", a = `${t.entity}:${e}`;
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
    }, s !== a && (this._activeForecastType = null, this._lastFetch = 0, this._fetchedKey = "", this._forecasts = []), this._syncTicker();
  }
  _effectiveForecastType() {
    var t;
    return this._activeForecastType ?? ((t = this._config) == null ? void 0 : t.forecast_type) ?? "daily";
  }
  _selectForecastType(t) {
    t !== this._effectiveForecastType() && (I(this, "selection"), this._activeForecastType = t, this._lastFetch = 0, this._fetchedKey = "", this._forecasts = []);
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
        W("Forecast & Details", "mdi:weather-partly-cloudy", [
          H(
            { name: "show_details", selector: { boolean: {} } },
            { name: "show_forecast", selector: { boolean: {} } }
          ),
          H(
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
          H(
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
        W("Appearance", "mdi:palette-outline", [
          H(
            {
              name: "accent",
              selector: {
                select: {
                  options: ie,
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
        Rt()
      ],
      computeLabel: Nt({
        entity: "Weather Entity",
        show_details: "Show Details Strip",
        show_forecast: "Show Forecast",
        forecast_type: "Forecast Type",
        forecast_count: "Forecast Count",
        show_forecast_toggle: "Show Forecast Type Switcher",
        show_precipitation: "Show Precipitation",
        precipitation_type: "Precipitation Display"
      }),
      computeHelper: Dt({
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
    const i = this._effectiveForecastType(), n = `${this._config.entity}:${i}`, s = Date.now() - this._lastFetch > Ms;
    !this._fetching && (this._fetchedKey !== n || s) && this._fetchForecasts(this._config.entity, i, n);
  }
  async _fetchForecasts(t, e, i) {
    var n, s, a;
    this._fetching = !0, this._forecastError = !1, this._lastFetch = Date.now();
    try {
      const r = await this.hass.callWS({
        type: "call_service",
        domain: "weather",
        service: "get_forecasts",
        service_data: { type: e },
        target: { entity_id: t },
        return_response: !0
      }), o = ((s = (n = r == null ? void 0 : r.response) == null ? void 0 : n[t]) == null ? void 0 : s.forecast) ?? ((a = r == null ? void 0 : r[t]) == null ? void 0 : a.forecast);
      if (!this.isConnected || this._config && `${this._config.entity}:${this._effectiveForecastType()}` !== i) return;
      this._fetchedKey = i, Array.isArray(o) && (this._forecasts = o);
    } catch {
      this._fetchedKey = i, this._forecastError = !0, this._lastFetch = Date.now() - (Ms - Fo);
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
      const i = Number(t.wind_speed), n = Number.isInteger(i) ? `${i}` : i.toFixed(1), s = t.wind_speed_unit || "";
      e.push({
        icon: "mdi:weather-windy",
        label: "Wind",
        value: s ? `${n} ${s}` : n
      });
    }
    if (t.pressure !== void 0 && t.pressure !== null && !Number.isNaN(Number(t.pressure))) {
      const i = Number(t.pressure), n = i < 100 ? i.toFixed(1) : `${Math.round(i)}`, s = t.pressure_unit || "hPa";
      e.push({
        icon: "mdi:gauge",
        label: "Pressure",
        value: `${n} ${s}`
      });
    } else if (t.apparent_temperature !== void 0 && t.apparent_temperature !== null && !Number.isNaN(Number(t.apparent_temperature))) {
      const i = t.temperature_unit || "°";
      e.push({
        icon: "mdi:thermometer",
        label: "Feels like",
        value: `${Ds(t.apparent_temperature)}${i}`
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
  _renderForecastRow(t, e, i, n, s, a, r) {
    return t.length ? d`
      <div
        class="forecast-row"
        style="grid-template-columns: repeat(${t.length}, minmax(0, 1fr));"
      >
        ${t.map((o, l) => {
      const h = Ns(o.condition, n), m = o.temperature !== void 0 && o.temperature !== null && !Number.isNaN(Number(o.temperature)), u = o.templow !== void 0 && o.templow !== null && !Number.isNaN(Number(o.templow)), p = Ko(o.datetime, e, o.is_daytime), _ = s ? jo(o, a, r) : "";
      return d`
            <div
              class="forecast-col ${l === 0 ? "is-first" : ""}"
              style=${l === 0 ? `border-color: ${f(n, 0.3)};` : ""}
            >
              <div class="forecast-day" style=${l === 0 ? `color: ${B(i)};` : ""}>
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
              ${_ ? d`
                    <div class="forecast-precip">
                      <ha-icon .icon=${"mdi:water"}></ha-icon>
                      <span>${_}</span>
                    </div>
                  ` : g}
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
    if (!t) return Wt(this._config.entity);
    const e = S[this._config.accent || "cyan"] || S.cyan, i = mt(e.hex, [56, 189, 248]), n = t.state === "unavailable" || t.state === "unknown", s = (t == null ? void 0 : t.attributes) || {}, a = this._config.name || s.friendly_name || this._config.entity, r = Ns(t == null ? void 0 : t.state, i);
    this._tick;
    const o = Yt(t, this._config.secondary_info, r.label), l = n ? "--" : Ds(s.temperature), h = !n && l !== "--" ? s.temperature_unit || "°" : "", m = n ? "" : `background: ${f(r.rgb, 0.16)}; color: rgb(${r.rgb.join(",")}); box-shadow: 0 0 16px ${f(r.rgb, 0.28)}, inset 0 0 8px ${f(r.rgb, 0.12)};`, u = this._effectiveForecastType(), p = Math.min(7, Math.max(3, Math.round(Number(this._config.forecast_count ?? 5)))), _ = Number(s.supported_features), v = Number.isFinite(_) && _ > 0, b = [];
    v ? ((_ & zo) !== 0 && b.push("daily"), (_ & Io) !== 0 && b.push("twice_daily"), (_ & Lo) !== 0 && b.push("hourly"), b.includes(u) || b.push(u)) : (b.push("daily"), (this._config.forecast_type === "twice_daily" || u === "twice_daily") && b.push("twice_daily"), b.push("hourly"));
    const k = !!this._config.show_forecast_toggle && b.length > 1, y = this._config.show_precipitation !== !1, $ = this._config.precipitation_type === "amount" ? "amount" : "probability", x = typeof s.precipitation_unit == "string" ? s.precipitation_unit : "mm", R = (this._forecasts.length ? this._forecasts : Array.isArray(s.forecast) ? s.forecast : []).slice(0, p), L = w(this._config.tap_action) || w(this._config.hold_action) || w(this._config.double_tap_action) || n;
    return d`
      <div class="card ${n ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${L ? "interactive" : ""}"
          role=${L ? "button" : g}
          tabindex=${L ? "0" : g}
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
            ${h ? d`<span class="temp-unit" style="color:${B(e.hex)};">${h}</span>` : ""}
          </div>
        </div>

        ${this._config.show_details && !n ? this._renderDetailsStrip(s) : ""}

        ${this._config.show_forecast && !n ? d`
              ${k ? d`
                    <div class="forecast-toggle" role="tablist" aria-label="Forecast range">
                      ${b.map(
      (O) => d`
                          <button
                            type="button"
                            role="tab"
                            class="forecast-toggle-btn ${u === O ? "active" : ""}"
                            aria-selected=${u === O ? "true" : "false"}
                            @click=${() => this._selectForecastType(O)}
                          >
                            ${Bo[O]}
                          </button>
                        `
    )}
                    </div>
                  ` : g}
              ${this._renderForecastRow(
      R,
      u,
      e.hex,
      i,
      y,
      $,
      x
    )}
            ` : ""}
      </div>
    `;
  }
};
Li.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _forecasts: { state: !0 },
  _activeForecastType: { state: !0 },
  _tick: { state: !0 },
  _forecastError: { state: !0 }
}, Li.styles = [
  Pt,
  ut`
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
let Nn = Li;
yt("matte-weather-card", Nn);
const qo = 1, Vo = 2, Go = 4, Xo = 16, Yo = 32, Ge = [52, 211, 153], Dn = [245, 158, 11], Hn = [96, 165, 250], Wo = [56, 189, 248], Rn = [248, 113, 113], On = [
  {
    state: "armed_home",
    featureBit: qo,
    label: "Home",
    statusLabel: "Armed Home",
    service: "alarm_arm_home",
    icon: "mdi:home",
    shieldIcon: "mdi:shield-home",
    rgb: Hn
  },
  {
    state: "armed_away",
    featureBit: Vo,
    label: "Away",
    statusLabel: "Armed Away",
    service: "alarm_arm_away",
    icon: "mdi:shield-lock",
    shieldIcon: "mdi:shield-lock",
    rgb: Dn
  },
  {
    state: "armed_night",
    featureBit: Go,
    label: "Night",
    statusLabel: "Armed Night",
    service: "alarm_arm_night",
    icon: "mdi:weather-night",
    shieldIcon: "mdi:shield-moon",
    rgb: Hn
  },
  {
    state: "armed_vacation",
    featureBit: Yo,
    label: "Vacation",
    statusLabel: "Armed Vacation",
    service: "alarm_arm_vacation",
    icon: "mdi:airplane",
    shieldIcon: "mdi:shield-airplane",
    rgb: Wo
  },
  {
    state: "armed_custom_bypass",
    featureBit: Xo,
    label: "Custom",
    statusLabel: "Armed Custom",
    service: "alarm_arm_custom_bypass",
    icon: "mdi:tune-variant",
    shieldIcon: "mdi:shield-star",
    rgb: Dn
  }
], aa = new Map(On.map((c) => [c.state, c])), Zo = [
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
  return c.replace(/_/g, " ").replace(/\b\w/g, (t) => t.toUpperCase());
}
function Qo(c) {
  if (c === "disarmed")
    return {
      rgb: Ge,
      icon: "mdi:shield-check",
      label: "Disarmed",
      pulse: null,
      isArmed: !1
    };
  if (c === "arming" || c === "pending")
    return {
      rgb: Dn,
      icon: "mdi:shield-sync",
      label: c === "arming" ? "Arming" : "Pending",
      pulse: "amber",
      isArmed: !0
    };
  if (c === "triggered")
    return {
      rgb: Rn,
      icon: "mdi:shield-alert",
      label: "Triggered",
      pulse: "red",
      isArmed: !0
    };
  const t = aa.get(c);
  return t ? {
    rgb: t.rgb,
    icon: t.shieldIcon,
    label: t.statusLabel,
    pulse: null,
    isArmed: !0
  } : c === "unavailable" || c === "unknown" ? {
    rgb: null,
    icon: "mdi:shield-off-outline",
    label: zn(c),
    pulse: null,
    isArmed: !1
  } : {
    rgb: Hn,
    icon: "mdi:shield",
    label: zn(c),
    pulse: null,
    isArmed: !1
  };
}
const Ii = class Ii extends ft {
  constructor() {
    super(), this._highlightTimer = null, this._pinErrorTimer = null, this._countdownTimer = null, this._countdownStateKey = "", this._countdownStartMs = 0, this._ticker = new Jt(this), this._feedback = new Mt(this), this._gestures = new At({
      onTap: () => {
        !this.hass || !this._config || (w(this._config.tap_action) ? D(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isEntityUnavailable() && D(this, this.hass, { action: "more-info" }, this._config.entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || D(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || D(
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
        return w((t = this._config) == null ? void 0 : t.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var t;
        return w((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return w((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._code = "", this._keypadHighlight = !1, this._keypadOpen = !1, this._pendingAction = null, this._pinError = null, this._countdownNow = Date.now();
  }
  _isEntityUnavailable() {
    var e, i, n, s;
    const t = (s = (n = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : s.state;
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
    var n, s, a;
    const t = (a = (n = this.hass) == null ? void 0 : n.states) == null ? void 0 : a[((s = this._config) == null ? void 0 : s.entity) ?? ""], e = (t == null ? void 0 : t.state) || "";
    if (e === "arming" || e === "pending") {
      const r = `${e}:${(t == null ? void 0 : t.last_changed) || ""}`;
      if (r !== this._countdownStateKey) {
        this._countdownStateKey = r;
        const o = t != null && t.last_changed ? Date.parse(t.last_changed) : NaN;
        this._countdownStartMs = Number.isFinite(o) ? o : Date.now(), this._countdownNow = Date.now();
      }
    } else
      this._countdownStateKey = "";
    this._pendingAction && (this._pendingAction.service === "alarm_disarm" && e === "disarmed" || this._pendingAction.targetState && e === this._pendingAction.targetState) && (this._pendingAction = null, this._code = "", this._pinError = null, this._keypadHighlight = !1, this._resolveKeypadMode() === "auto" && (this._keypadOpen = !1));
  }
  updated() {
    this._syncCountdownTimer();
  }
  _syncCountdownTimer() {
    var n, s, a;
    const t = (a = (n = this.hass) == null ? void 0 : n.states) == null ? void 0 : a[((s = this._config) == null ? void 0 : s.entity) ?? ""], e = (t == null ? void 0 : t.state) || "";
    if ((e === "arming" || e === "pending") && this.isConnected) {
      const r = `${e}:${(t == null ? void 0 : t.last_changed) || ""}`;
      if (r !== this._countdownStateKey) {
        this._countdownStateKey = r;
        const o = t != null && t.last_changed ? Date.parse(t.last_changed) : NaN;
        this._countdownStartMs = Number.isFinite(o) ? o : Date.now(), this._countdownNow = Date.now();
      }
      this._countdownTimer === null && (this._countdownTimer = window.setInterval(() => {
        this._countdownNow = Date.now();
      }, 250));
    } else
      this._countdownStateKey = "", this._countdownTimer !== null && (window.clearInterval(this._countdownTimer), this._countdownTimer = null);
  }
  _resolveKeypadMode() {
    var t, e, i, n, s;
    return ((t = this._config) == null ? void 0 : t.keypad_mode) === "auto" || ((e = this._config) == null ? void 0 : e.keypad_mode) === "always" || ((i = this._config) == null ? void 0 : i.keypad_mode) === "never" ? this._config.keypad_mode : ((n = this._config) == null ? void 0 : n.show_keypad) === !1 ? "never" : ((s = this._config) == null ? void 0 : s.show_keypad) === !0 ? "always" : "auto";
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
        H(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        W("Security & Keypad", "mdi:shield-lock-outline", [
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
        W("Appearance", "mdi:palette-outline", [
          {
            name: "secondary_info",
            selector: {
              select: {
                options: te,
                mode: "dropdown"
              }
            }
          }
        ]),
        Rt()
      ],
      computeLabel: Nt({
        entity: "Alarm Entity",
        states: "Arming Modes",
        keypad_mode: "PIN Keypad Mode",
        monitored_sensors: "Monitored Open Sensors"
      }),
      computeHelper: Dt({
        states: "Leave empty to auto-detect modes from supported_features.",
        keypad_mode: "Auto stays collapsed until a PIN-protected action is tapped.",
        monitored_sensors: "Shows a warning strip before arming if any sensor is open."
      })
    };
  }
  _getSupportedModes(t) {
    const e = this._config.states;
    if (Array.isArray(e) && e.length > 0) {
      const n = e.map((s) => aa.get(s)).filter((s) => !!s);
      if (n.length > 0) return n;
    }
    const i = Number(t);
    if (Number.isFinite(i) && i > 0) {
      const n = On.filter((s) => (i & s.featureBit) !== 0);
      if (n.length > 0) return n;
    }
    return On.filter(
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
    this._pinError = null, this._pinErrorTimer !== null && window.clearTimeout(this._pinErrorTimer), I(this, "failure"), requestAnimationFrame(() => {
      this._pinError = t, this._pinErrorTimer = window.setTimeout(() => {
        this._pinError = null, this._pinErrorTimer = null;
      }, 3e3);
    });
  }
  _closeKeypad() {
    this._code = "", this._pendingAction = null, this._keypadOpen = !1, this._keypadHighlight = !1, this._pinError = null;
  }
  _onKeyPress(t, e) {
    if (I(this, "selection"), this._keypadHighlight = !1, this._pinError = null, t === "clear") {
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
    I(this, "medium");
    const n = {};
    this._code.length > 0 && (n.code = this._code);
    const s = this._resolveKeypadMode();
    this._code = "", this._keypadHighlight = !1, this._pinError = null;
    let a;
    try {
      a = this.hass.callService("alarm_control_panel", t, n, {
        entity_id: this._config.entity
      });
    } catch {
      this._feedback.triggerError(), i && this._triggerPinError(e === "text" ? "Invalid code" : "Invalid PIN");
      return;
    }
    this._feedback.track(a), a && typeof a.then == "function" ? a.then(
      () => {
        this._pendingAction = null, s === "auto" && (this._keypadOpen = !1);
      },
      () => {
        i && (s === "auto" && (this._keypadOpen = !0), this._triggerPinError(e === "text" ? "Invalid code" : "Invalid PIN"));
      }
    ) : (this._pendingAction = null, s === "auto" && (this._keypadOpen = !1));
  }
  _handleAction(t, e, i, n, s, a, r, o) {
    if (r === "unavailable" || r === "unknown" || o && r === o) return;
    const h = (t === "alarm_disarm" || a) && i;
    if (h && this._code.length === 0) {
      if (n === "never") {
        I(this, "medium"), jt(this, this._config.entity);
        return;
      }
      if (n === "auto" && !this._keypadOpen) {
        I(this, "selection"), this._pendingAction = { service: t, label: e, targetState: o }, this._keypadOpen = !0, this._pinError = null, this.updateComplete.then(() => {
          const m = this.renderRoot.querySelector(".pin-text-input");
          m && m.focus();
        });
        return;
      }
      if (this._pendingAction && this._pendingAction.service !== t) {
        I(this, "selection"), this._pendingAction = { service: t, label: e, targetState: o }, this._pinError = null;
        return;
      }
      this._pendingAction = { service: t, label: e, targetState: o }, I(this, "warning"), this._triggerKeypadHighlight();
      return;
    }
    this._submitAlarmService(t, s, this._code.length > 0 || h);
  }
  _onCardKeyDown(t, e, i, n, s) {
    var r, o;
    if (!e || i) return;
    const a = t.target;
    if (!(a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA"))) {
      if (t.key >= "0" && t.key <= "9")
        t.preventDefault(), this._onKeyPress("digit", t.key);
      else if (t.key === "Backspace")
        t.preventDefault(), this._onKeyPress("backspace", "");
      else if (t.key === "Escape")
        t.preventDefault(), I(this, "light"), this._closeKeypad();
      else if (t.key === "Enter" && this._code.length > 0) {
        if (a != null && a.closest(".keypad-close, .sensor-chip, .header, .key-btn.utility"))
          return;
        const l = a == null ? void 0 : a.closest(".mode-btn"), h = (r = l == null ? void 0 : l.dataset) == null ? void 0 : r.service;
        if (h && this._pendingAction && h !== this._pendingAction.service)
          return;
        const m = ((o = this._pendingAction) == null ? void 0 : o.service) || (s !== "disarmed" ? "alarm_disarm" : null);
        m && (t.preventDefault(), this._submitAlarmService(m, n, !0));
      }
    }
  }
  _collectOpenSensors(t) {
    const e = [], i = /* @__PURE__ */ new Set();
    let n = !1;
    const s = (o) => {
      !o || i.has(o) || (i.add(o), e.push(o));
    }, a = t.attributes.open_sensors;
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
    return { items: e.map((o) => {
      var u, p, _;
      const l = this.hass.states[o], h = String(((u = l == null ? void 0 : l.attributes) == null ? void 0 : u.device_class) || "").toLowerCase(), m = h === "window" ? "mdi:window-open-variant" : h === "garage_door" ? "mdi:garage-open" : o.startsWith("lock.") ? "mdi:lock-open-variant" : "mdi:door-open";
      return {
        id: o,
        name: ((p = l == null ? void 0 : l.attributes) == null ? void 0 : p.friendly_name) || o,
        icon: ((_ = l == null ? void 0 : l.attributes) == null ? void 0 : _.icon) || m
      };
    }), fromAttr: n };
  }
  render() {
    var gt, pt, _t;
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return Wt(this._config.entity);
    const e = t.state || "unknown", i = e === "unavailable" || e === "unknown", n = Qo(e), s = n.rgb ? Z(n.rgb) : "", a = s ? `color-mix(in srgb, ${s} 82%, var(--mm-text))` : "", r = e === "triggered" ? `border-color:${f(Rn, 0.55)};box-shadow:0 0 22px ${f(Rn, 0.22)};` : n.isArmed && n.rgb ? `border-color:${f(n.rgb, 0.34)};box-shadow:0 0 18px ${f(n.rgb, 0.14)};` : "", o = n.rgb ? `background:${f(n.rgb, e === "disarmed" ? 0.14 : 0.18)};color:${a};box-shadow:0 0 14px ${f(n.rgb, e === "disarmed" ? 0.22 : 0.36)};` : "", l = n.rgb ? `background:${f(n.rgb, 0.14)};border-color:${f(n.rgb, 0.38)};color:${a};` : "", h = this._config.name || t.attributes.friendly_name || this._config.entity, m = this._config.icon || n.icon, u = t.attributes.next_state, p = t.attributes.changed_by, _ = e === "arming" && typeof u == "string" && u ? `Next: ${zn(u)}` : typeof p == "string" && p.trim() ? `By ${p.trim()}` : "", v = Yt(
      t,
      this._config.secondary_info,
      _
    ), b = t.attributes.code_format, k = !!t.attributes.code_arm_required, y = b === "text", x = b === "number" || k && !y || y, C = this._resolveKeypadMode(), R = !i && x && (C === "always" || C === "auto" && this._keypadOpen), L = this._getSupportedModes(t.attributes.supported_features), O = !i && e !== "disarmed", j = e === "arming" || e === "pending", A = e === "pending" ? [t.attributes.delay, t.attributes.delay_time, t.attributes.arming_time] : [t.attributes.delay, t.attributes.arming_time, t.attributes.delay_time];
    let M = null;
    for (const N of A) {
      if (N == null || N === "") continue;
      const K = Number(N);
      if (Number.isFinite(K) && K > 0) {
        M = K;
        break;
      }
    }
    const F = Math.max(0, (this._countdownNow - this._countdownStartMs) / 1e3), G = M !== null ? Math.max(0, Math.ceil(M - F)) : null, P = M !== null ? Math.min(100, Math.max(0, (M - F) / M * 100)) : null, { items: z, fromAttr: X } = this._collectOpenSensors(t), it = !i && z.length > 0 && (e === "disarmed" || X), rt = n.pulse ? `pulse-${n.pulse}` : "", Y = w(this._config.tap_action) || w(this._config.hold_action) || w(this._config.double_tap_action) || i, q = ((gt = this._pendingAction) == null ? void 0 : gt.service) || (e !== "disarmed" ? "alarm_disarm" : null), ct = ((pt = this._pendingAction) == null ? void 0 : pt.label) || (e !== "disarmed" ? "Disarm" : "Submit");
    return d`
      <div
        class="card ${i ? "unavailable" : ""} ${this._feedback.stateClass}"
        style=${r}
        @keydown=${(N) => this._onCardKeyDown(N, R, y, b, e)}
      >
        ${this._feedback.renderConfirm()}
        <div
          class="header ${Y ? "interactive" : ""}"
          role=${Y ? "button" : g}
          tabindex=${Y ? "0" : g}
          aria-label=${Y ? `${h}: ${n.label}. Open details` : g}
          @pointerdown=${this._gestures.onPointerDown}
          @pointermove=${this._gestures.onPointerMove}
          @pointercancel=${this._gestures.onPointerCancel}
          @pointerup=${this._gestures.onPointerUp}
          @click=${this._gestures.onClick}
          @contextmenu=${this._gestures.onContextMenu}
          @keydown=${this._gestures.onKeyDown}
        >
          <div class="icon-circle ${rt}" style=${o}>
            <ha-icon .icon=${m}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${h}</div>
            ${v ? d`<div class="sub">${v}</div>` : ""}
          </div>
          <div class="status-badge" style=${l}>
            <span class="status-dot ${rt}"></span>
            <span>${n.label}</span>
          </div>
        </div>

        ${j ? d`
              <div class="countdown-wrap" role="status" aria-live="polite">
                <div class="countdown-head">
                  <span>${e === "arming" ? "Arming" : "Entry delay"}</span>
                  <span>
                    ${G !== null ? `${G}s` : "In progress…"}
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

        ${it ? d`
              <div class="open-sensors" role="status" aria-live="polite">
                <div class="open-sensors-head">
                  <ha-icon icon="mdi:alert-outline"></ha-icon>
                  <span>
                    ${z.length} open ${z.length === 1 ? "sensor" : "sensors"}
                  </span>
                </div>
                <div class="open-sensors-chips">
                  ${z.map(
      (N) => d`
                      <button
                        type="button"
                        class="sensor-chip"
                        @click=${() => {
        I(this, "light"), jt(this, N.id);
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
          ${O ? d`
                <button
                  type="button"
                  class="mode-btn"
                  data-service="alarm_disarm"
                  ?disabled=${i}
                  style=${e === "triggered" || ((_t = this._pendingAction) == null ? void 0 : _t.service) === "alarm_disarm" ? `background:${f(Ge, 0.18)};border-color:${f(Ge, 0.45)};color:color-mix(in srgb, ${Z(Ge)} 82%, var(--mm-text));box-shadow:0 0 12px ${f(Ge, 0.24)};` : ""}
                  @click=${() => this._handleAction(
      "alarm_disarm",
      "Disarm",
      x,
      C,
      b,
      k,
      e
    )}
                >
                  <ha-icon icon="mdi:shield-off"></ha-icon>
                  <span>Disarm</span>
                </button>
              ` : ""}
          ${L.map((N) => {
      var dt;
      const K = e === N.state, at = ((dt = this._pendingAction) == null ? void 0 : dt.service) === N.service, et = Z(N.rgb), lt = K || at ? `background:${f(N.rgb, 0.18)};border-color:${f(N.rgb, 0.45)};color:color-mix(in srgb, ${et} 82%, var(--mm-text));box-shadow:0 0 14px ${f(N.rgb, 0.26)};` : "";
      return d`
              <button
                type="button"
                class="mode-btn"
                data-service=${N.service}
                aria-pressed=${K ? "true" : "false"}
                ?disabled=${i}
                style=${lt}
                @click=${() => this._handleAction(
        N.service,
        `Arm ${N.label}`,
        x,
        C,
        b,
        k,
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

        ${R ? d`
              <div
                class="keypad-wrap ${this._pinError ? "pin-error" : this._keypadHighlight ? "highlight" : ""}"
              >
                ${C === "auto" ? d`
                      <div class="keypad-bar">
                        <span>
                          ${this._pendingAction ? `${y ? "Code" : "PIN"} for ${this._pendingAction.label}` : y ? "Enter code" : "Enter PIN"}
                        </span>
                        <button
                          type="button"
                          class="keypad-close"
                          aria-label="Close keypad"
                          @click=${() => {
      I(this, "light"), this._closeKeypad();
    }}
                        >
                          <ha-icon icon="mdi:close"></ha-icon>
                        </button>
                      </div>
                    ` : g}
                ${y ? d`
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
      N.key === "Enter" && this._code.length > 0 && q ? (N.preventDefault(), this._submitAlarmService(q, b, !0)) : N.key === "Escape" && (N.preventDefault(), this._closeKeypad());
    }}
                        />
                        ${q ? d`
                              <button
                                type="button"
                                class="keypad-submit"
                                ?disabled=${this._code.length === 0}
                                @click=${() => this._submitAlarmService(q, b, !0)}
                              >
                                <ha-icon icon="mdi:check"></ha-icon>
                                <span>${ct}</span>
                              </button>
                            ` : g}
                      </div>
                      ${this._pinError ? d`<div class="pin-error-msg" role="alert">${this._pinError}</div>` : g}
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
                        ${Zo.map(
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
      b,
      !0
    )}
                            >
                              <ha-icon icon="mdi:check"></ha-icon>
                              <span>${this._pendingAction.label}</span>
                            </button>
                          ` : g}
                    `}
              </div>
            ` : ""}
      </div>
    `;
  }
};
Ii.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _code: { state: !0 },
  _keypadHighlight: { state: !0 },
  _keypadOpen: { state: !0 },
  _pendingAction: { state: !0 },
  _pinError: { state: !0 },
  _countdownNow: { state: !0 }
}, Ii.styles = [
  Pt,
  ut`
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
let Ln = Ii;
yt("matte-alarm-card", Ln);
const ii = 72, Jo = 100, tr = 90, er = 170, ir = 10, nr = 200, Hs = nr / 360 * 2 * Math.PI * ii;
function oa(c) {
  const t = c * Math.PI / 180;
  return [
    Jo + ii * Math.cos(t),
    tr + ii * Math.sin(t)
  ];
}
const [sr, ar] = oa(er), [or, rr] = oa(ir), Rs = `M ${sr.toFixed(2)} ${ar.toFixed(2)} A ${ii} ${ii} 0 1 1 ${or.toFixed(2)} ${rr.toFixed(2)}`, Bi = class Bi extends ft {
  constructor() {
    super(...arguments), this._ticker = new Jt(this), this._feedback = new Mt(this), this._gestures = new At({
      onTap: () => {
        !this.hass || !this._config || (w(this._config.tap_action) ? D(
          this,
          this.hass,
          this._config.tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        ) : this._isEntityUnavailable() && D(this, this.hass, { action: "more-info" }, this._config.entity, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || D(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || D(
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
        return w((t = this._config) == null ? void 0 : t.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var t;
        return w((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return w((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    });
  }
  _isEntityUnavailable() {
    var e, i, n, s;
    const t = (s = (n = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : s.state;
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
        H(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        W("Scale & Unit", "mdi:gauge", [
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
          H(
            { name: "min", selector: { number: { mode: "box" } } },
            { name: "max", selector: { number: { mode: "box" } } }
          ),
          { name: "unit", selector: { text: {} } }
        ]),
        W("Appearance", "mdi:palette-outline", [
          H(
            {
              name: "accent",
              selector: {
                select: {
                  options: ie,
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
                options: te,
                mode: "dropdown"
              }
            }
          }
        ]),
        Rt()
      ],
      computeLabel: Nt({
        style: "Gauge Style",
        min: "Min",
        max: "Max",
        unit: "Unit Override"
      }),
      computeHelper: Dt({
        unit: "Leave blank to use the sensor unit."
      })
    };
  }
  render() {
    var L, O, j;
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return Wt(this._config.entity);
    const e = t.state === "unavailable" || t.state === "unknown", i = typeof this._config.min == "number" && !Number.isNaN(this._config.min) ? this._config.min : 0, n = typeof this._config.max == "number" && !Number.isNaN(this._config.max) ? this._config.max : 100, s = n - i, a = e ? NaN : Number(t.state), o = !Number.isNaN(a) && s > 0 ? Math.min(1, Math.max(0, (a - i) / s)) : 0, l = o * 100, h = this._config.unit ?? ((L = t == null ? void 0 : t.attributes) == null ? void 0 : L.unit_of_measurement) ?? "", m = this._config.name || ((O = t == null ? void 0 : t.attributes) == null ? void 0 : O.friendly_name) || this._config.entity, u = this._config.icon || ((j = t == null ? void 0 : t.attributes) == null ? void 0 : j.icon) || "mdi:gauge", p = si(
      t,
      this._config.thresholds,
      this._config.auto_color !== !1
    ), _ = S[this._config.accent || "cyan"] || S.cyan, v = p ? { hex: p.hex, bg: p.bg, border: p.border } : _, b = e ? "Unavailable" : h ? `${t.state}${h.length <= 2 ? "" : " "}${h}` : t.state, k = Yt(
      t,
      this._config.secondary_info,
      b
    ), y = (A) => h ? `${A}${h.length <= 2 ? "" : " "}${h}` : `${A}`, $ = this._config.style === "bar" ? "bar" : "arc", x = Hs * (1 - o), C = !e && o > 0, R = w(this._config.tap_action) || w(this._config.hold_action) || w(this._config.double_tap_action) || e;
    return d`
      <div
        class="card ${R ? "interactive" : ""} ${e ? "unavailable" : ""} ${this._feedback.stateClass}"
        role=${R ? "button" : g}
        tabindex=${R ? "0" : g}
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
            <ha-icon .icon=${u}></ha-icon>
          </div>
          <div class="info">
            <div class="name" title=${m}>${m}</div>
            ${k ? d`<div class="sub">${k}</div>` : ""}
          </div>
          ${$ === "bar" ? d`
                <div class="bar-readout">
                  ${e ? d`<span class="bar-unavail">Unavailable</span>` : d`
                        <span
                          class="bar-value"
                          style="color:${B(v.hex)};"
                          >${t.state}</span
                        >
                        ${h ? d`<span class="bar-unit">${h}</span>` : ""}
                      `}
                </div>
              ` : ""}
        </div>

        ${$ === "arc" ? d`
              <div class="arc-body">
                <div class="arc-wrap">
                  <svg
                    class="arc-svg"
                    viewBox="0 0 200 116"
                    aria-hidden="true"
                  >
                    ${Je`
                      <path
                        d=${Rs}
                        fill="none"
                        stroke="var(--mm-track)"
                        stroke-width="11"
                        stroke-linecap="round"
                      />
                      <path
                        class="arc-fill"
                        d=${Rs}
                        fill="none"
                        stroke=${v.hex}
                        stroke-width="11"
                        stroke-linecap="round"
                        stroke-dasharray=${Hs}
                        stroke-dashoffset=${x}
                        style=${`opacity:${C ? 1 : 0};filter:drop-shadow(0 0 5px ${v.border}) drop-shadow(0 0 12px ${v.bg});`}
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
                  <span>${y(i)}</span>
                  <span>${y(n)}</span>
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
                  <span>${y(i)}</span>
                  <span>${y(n)}</span>
                </div>
              </div>
            `}
      </div>
    `;
  }
};
Bi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, Bi.styles = [
  Pt,
  ut`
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
let In = Bi;
yt("matte-gauge-card", In);
const ae = [248, 113, 113], Ce = [245, 158, 11], cr = [52, 211, 153], Os = /* @__PURE__ */ new Set([
  "safety",
  "moisture",
  "smoke",
  "gas",
  "problem",
  "tamper",
  "battery"
]), lr = /* @__PURE__ */ new Set([
  "door",
  "window",
  "garage_door",
  "opening"
]), dr = {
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
}, Fi = class Fi extends ft {
  constructor() {
    super(...arguments), this._gestures = /* @__PURE__ */ new Map(), this._feedback = new Mt(this);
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
        W("Thresholds & Filtering", "mdi:alert-outline", [
          H(
            {
              name: "battery_threshold",
              selector: { number: { min: 1, max: 95, mode: "box" } }
            },
            {
              name: "co2_threshold",
              selector: { number: { min: 400, max: 5e3, mode: "box" } }
            }
          ),
          H(
            { name: "include_unavailable", selector: { boolean: {} } },
            { name: "hide_when_empty", selector: { boolean: {} } }
          )
        ]),
        W("Appearance", "mdi:palette-outline", [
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
        Rt()
      ],
      computeLabel: Nt({
        title: "Title",
        entities: "Monitored Entities",
        battery_threshold: "Battery Threshold (%)",
        co2_threshold: "CO₂ Threshold (ppm)",
        include_unavailable: "Include Unavailable",
        hide_when_empty: "Hide When Empty",
        columns: "Columns"
      }),
      computeHelper: Dt({
        battery_threshold: "Flags battery sensors at or below this level.",
        co2_threshold: "Flags CO₂ sensors at or above this level.",
        hide_when_empty: "Collapses the card completely when there are no alerts."
      })
    };
  }
  _getGesture(t) {
    let e = this._gestures.get(t);
    return e || (e = new At({
      onTap: () => {
        var i;
        !this.hass || !this._config || (w(this._config.tap_action) ? D(
          this,
          this.hass,
          this._config.tap_action,
          t,
          "light",
          this._feedback.actionCallbacks
        ) : ((i = this.hass.states[t]) == null ? void 0 : i.state) === "unavailable" && D(this, this.hass, { action: "more-info" }, t, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || D(
          this,
          this.hass,
          this._config.hold_action,
          t,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || D(
          this,
          this.hass,
          this._config.double_tap_action,
          t,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => {
        var i, n, s;
        return w((i = this._config) == null ? void 0 : i.tap_action) || ((s = (n = this.hass) == null ? void 0 : n.states[t]) == null ? void 0 : s.state) === "unavailable";
      },
      hasHold: () => {
        var i;
        return w((i = this._config) == null ? void 0 : i.hold_action);
      },
      hasDoubleTap: () => {
        var i;
        return w((i = this._config) == null ? void 0 : i.double_tap_action);
      }
    }), this._gestures.set(t, e)), e;
  }
  _matchCustomRule(t, e) {
    const i = Number(t.state), n = t.state !== "" && !Number.isNaN(i), s = t.attributes.friendly_name || t.entity_id, a = t.attributes.unit_of_measurement || "";
    for (const r of e) {
      const o = r.below !== void 0 && n && i < r.below, l = r.above !== void 0 && n && i > r.above, h = r.state !== void 0 && t.state === r.state;
      if (o || l || h) {
        const m = vi(r.color, Ce), u = m[0] === ae[0] && m[1] === ae[1] && m[2] === ae[2], p = n ? `${t.state}${a ? ` ${a}` : ""}` : t.state;
        return {
          entityId: t.entity_id,
          name: s,
          detail: r.label || p,
          icon: r.icon || t.attributes.icon || "mdi:alert-circle-outline",
          rgb: m,
          priority: u ? 0 : 1,
          unavailable: t.state === "unavailable"
        };
      }
    }
    return null;
  }
  _evaluateEntity(t, e, i) {
    var u;
    const n = this._matchCustomRule(t, e);
    if (n) return n;
    const s = t.attributes.friendly_name || t.entity_id, a = this._config.include_unavailable !== !1;
    if (t.state === "unavailable")
      return a ? {
        entityId: t.entity_id,
        name: s,
        detail: "Unavailable",
        icon: t.attributes.icon || "mdi:alert-circle-outline",
        rgb: Ce,
        priority: 2,
        unavailable: !0
      } : null;
    if (!i) return null;
    const r = t.entity_id.split(".")[0], o = String(((u = t.attributes) == null ? void 0 : u.device_class) || "").toLowerCase(), l = t.entity_id.toLowerCase(), h = t.state.toLowerCase();
    if (r === "lock" && (h === "unlocked" || h === "jammed")) {
      const p = h === "jammed";
      return {
        entityId: t.entity_id,
        name: s,
        detail: p ? "Jammed" : "Unlocked",
        icon: t.attributes.icon || (p ? "mdi:lock-alert" : "mdi:lock-open-variant"),
        rgb: ae,
        priority: 0,
        unavailable: !1
      };
    }
    if (r === "alarm_control_panel" && h === "triggered")
      return {
        entityId: t.entity_id,
        name: s,
        detail: "Triggered",
        icon: t.attributes.icon || "mdi:alarm-light",
        rgb: ae,
        priority: 0,
        unavailable: !1
      };
    if (r === "vacuum" && h === "error")
      return {
        entityId: t.entity_id,
        name: s,
        detail: "Error",
        icon: t.attributes.icon || "mdi:robot-vacuum-alert",
        rgb: ae,
        priority: 0,
        unavailable: !1
      };
    const m = r === "binary_sensor" && (Os.has(o) || lr.has(o));
    if ((r === "cover" || m) && (h === "on" || h === "open")) {
      const p = r === "binary_sensor" && Os.has(o), _ = dr[o] ?? {
        detail: "Open",
        icon: r === "cover" ? "mdi:blinds-open" : "mdi:alert-circle"
      };
      return {
        entityId: t.entity_id,
        name: s,
        detail: _.detail,
        icon: t.attributes.icon || _.icon,
        rgb: p ? ae : Ce,
        priority: p ? 0 : 1,
        unavailable: !1
      };
    }
    if (r !== "binary_sensor") {
      const p = Number(t.state), _ = t.state !== "" && !Number.isNaN(p);
      if (_ && (o === "battery" || l.includes("battery") || l.includes("charge_level"))) {
        const v = this._config.battery_threshold ?? 25;
        if (p <= v) {
          const b = p <= 15;
          return {
            entityId: t.entity_id,
            name: s,
            detail: `Low battery (${Math.round(p)}%)`,
            icon: t.attributes.icon || (b ? "mdi:battery-alert" : "mdi:battery-20"),
            rgb: b ? ae : Ce,
            priority: b ? 0 : 1,
            unavailable: !1
          };
        }
      }
      if (_ && (o === "carbon_dioxide" || l.includes("co2"))) {
        const v = this._config.co2_threshold ?? 1e3;
        if (p >= v) {
          const b = p >= 1400;
          return {
            entityId: t.entity_id,
            name: s,
            detail: `CO₂ ${Math.round(p)} ppm`,
            icon: t.attributes.icon || "mdi:molecule-co2",
            rgb: b ? ae : Ce,
            priority: b ? 0 : 1,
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
      const r = e.get(a.entity);
      r ? r.push(a) : e.set(a.entity, [a]);
    }
    const i = [], n = /* @__PURE__ */ new Set();
    for (const a of this._config.entities || [])
      a && !n.has(a) && (n.add(a), i.push(a));
    for (const a of e.keys())
      n.has(a) || (n.add(a), i.push(a));
    const s = [];
    for (const a of i) {
      const r = this.hass.states[a];
      if (!r) continue;
      const o = this._evaluateEntity(
        r,
        e.get(a) ?? [],
        t.has(a)
      );
      o && s.push(o);
    }
    return s.sort((a, r) => a.priority - r.priority), s;
  }
  _renderAlertTile(t) {
    const e = this._getGesture(t.entityId), i = w(this._config.tap_action) || w(this._config.hold_action) || w(this._config.double_tap_action) || t.unavailable, n = Z(t.rgb), s = t.unavailable ? `border-color:${f(t.rgb, 0.28)};background:color-mix(in srgb, ${n} 4%, var(--mm-bg-inner));` : `border-color:${f(t.rgb, 0.4)};background:color-mix(in srgb, ${n} 7%, var(--mm-bg-inner));box-shadow:0 0 14px ${f(t.rgb, 0.14)};`, a = t.unavailable ? `background:${f(t.rgb, 0.14)};color:${n};` : `background:${f(t.rgb, 0.18)};color:${n};box-shadow:0 0 12px ${f(t.rgb, 0.24)};`;
    return d`
      <div
        class="tile ${i ? "interactive" : ""} ${t.unavailable ? "unavailable" : ""}"
        role=${i ? "button" : g}
        tabindex=${i ? "0" : g}
        style=${s}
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
            style=${t.unavailable ? "" : `color:${B(n)};`}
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
      const r = S.green;
      return d`
        <div class="card empty">
          <div
            class="icon-circle"
            style="background:${r.bg};color:${r.hex};box-shadow:0 0 14px ${f(cr, 0.22)};"
          >
            <ha-icon icon="mdi:check-circle-outline"></ha-icon>
          </div>
          <div class="text">
            <div class="name">${e}</div>
            <div class="detail" style="color:${B(r.hex)};">All clear</div>
          </div>
        </div>
      `;
    }
    this.toggleAttribute("hidden", !1);
    const n = t.some((r) => r.priority === 0) ? ae : Ce, s = Z(n), a = Number(this._config.columns) === 1 ? 1 : 2;
    return d`
      <div class="card ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div class="header">
          <div class="title" title=${e}>${e}</div>
          <div
            class="count-badge tabular"
            style="background:${f(n, 0.18)};color:${B(s)};border-color:${f(n, 0.42)};box-shadow:0 0 12px ${f(n, 0.22)};"
          >
            ${t.length}
          </div>
        </div>
        <div
          class="grid"
          style="grid-template-columns: repeat(${a}, minmax(0, 1fr));"
        >
          ${t.map((r) => this._renderAlertTile(r))}
        </div>
      </div>
    `;
  }
};
Fi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, Fi.styles = [
  Pt,
  ut`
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
let Bn = Fi;
yt("matte-attention-card", Bn);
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
