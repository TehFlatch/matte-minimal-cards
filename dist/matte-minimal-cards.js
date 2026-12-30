/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const wi = globalThis, Gn = wi.ShadowRoot && (wi.ShadyCSS === void 0 || wi.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Yn = Symbol(), aa = /* @__PURE__ */ new WeakMap();
let Ya = class {
  constructor(t, e, i) {
    if (this._$cssResult$ = !0, i !== Yn) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (Gn && t === void 0) {
      const i = e !== void 0 && e.length === 1;
      i && (t = aa.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && aa.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const $s = (r) => new Ya(typeof r == "string" ? r : r + "", void 0, Yn), lt = (r, ...t) => {
  const e = r.length === 1 ? r[0] : t.reduce((i, n, a) => i + ((s) => {
    if (s._$cssResult$ === !0) return s.cssText;
    if (typeof s == "number") return s;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + s + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + r[a + 1], r[0]);
  return new Ya(e, r, Yn);
}, ks = (r, t) => {
  if (Gn) r.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const i = document.createElement("style"), n = wi.litNonce;
    n !== void 0 && i.setAttribute("nonce", n), i.textContent = e.cssText, r.appendChild(i);
  }
}, sa = Gn ? (r) => r : (r) => r instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const i of t.cssRules) e += i.cssText;
  return $s(e);
})(r) : r;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Ss, defineProperty: Ts, getOwnPropertyDescriptor: Cs, getOwnPropertyNames: As, getOwnPropertySymbols: Es, getPrototypeOf: Ps } = Object, ge = globalThis, oa = ge.trustedTypes, Ms = oa ? oa.emptyScript : "", en = ge.reactiveElementPolyfillSupport, Ye = (r, t) => r, pn = { toAttribute(r, t) {
  switch (t) {
    case Boolean:
      r = r ? Ms : null;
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
} }, Xa = (r, t) => !Ss(r, t), ra = { attribute: !0, type: String, converter: pn, reflect: !1, useDefault: !1, hasChanged: Xa };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), ge.litPropertyMetadata ?? (ge.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let Ne = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = ra) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const i = Symbol(), n = this.getPropertyDescriptor(t, i, e);
      n !== void 0 && Ts(this.prototype, t, n);
    }
  }
  static getPropertyDescriptor(t, e, i) {
    const { get: n, set: a } = Cs(this.prototype, t) ?? { get() {
      return this[e];
    }, set(s) {
      this[e] = s;
    } };
    return { get: n, set(s) {
      const c = n == null ? void 0 : n.call(this);
      a == null || a.call(this, s), this.requestUpdate(t, c, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? ra;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Ye("elementProperties"))) return;
    const t = Ps(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Ye("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Ye("properties"))) {
      const e = this.properties, i = [...As(e), ...Es(e)];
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
      for (const n of i) e.unshift(sa(n));
    } else t !== void 0 && e.push(sa(t));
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
    return ks(t, this.constructor.elementStyles), t;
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
    var a;
    const i = this.constructor.elementProperties.get(t), n = this.constructor._$Eu(t, i);
    if (n !== void 0 && i.reflect === !0) {
      const s = (((a = i.converter) == null ? void 0 : a.toAttribute) !== void 0 ? i.converter : pn).toAttribute(e, i.type);
      this._$Em = t, s == null ? this.removeAttribute(n) : this.setAttribute(n, s), this._$Em = null;
    }
  }
  _$AK(t, e) {
    var a, s;
    const i = this.constructor, n = i._$Eh.get(t);
    if (n !== void 0 && this._$Em !== n) {
      const c = i.getPropertyOptions(n), o = typeof c.converter == "function" ? { fromAttribute: c.converter } : ((a = c.converter) == null ? void 0 : a.fromAttribute) !== void 0 ? c.converter : pn;
      this._$Em = n;
      const l = o.fromAttribute(e, c.type);
      this[n] = l ?? ((s = this._$Ej) == null ? void 0 : s.get(n)) ?? l, this._$Em = null;
    }
  }
  requestUpdate(t, e, i, n = !1, a) {
    var s;
    if (t !== void 0) {
      const c = this.constructor;
      if (n === !1 && (a = this[t]), i ?? (i = c.getPropertyOptions(t)), !((i.hasChanged ?? Xa)(a, e) || i.useDefault && i.reflect && a === ((s = this._$Ej) == null ? void 0 : s.get(t)) && !this.hasAttribute(c._$Eu(t, i)))) return;
      this.C(t, e, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: i, reflect: n, wrapped: a }, s) {
    i && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, s ?? e ?? this[t]), a !== !0 || s !== void 0) || (this._$AL.has(t) || (this.hasUpdated || i || (e = void 0), this._$AL.set(t, e)), n === !0 && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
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
        for (const [a, s] of this._$Ep) this[a] = s;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [a, s] of n) {
        const { wrapped: c } = s, o = this[a];
        c !== !0 || this._$AL.has(a) || o === void 0 || this.C(a, void 0, s, o);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), (i = this._$EO) == null || i.forEach((n) => {
        var a;
        return (a = n.hostUpdate) == null ? void 0 : a.call(n);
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
Ne.elementStyles = [], Ne.shadowRootOptions = { mode: "open" }, Ne[Ye("elementProperties")] = /* @__PURE__ */ new Map(), Ne[Ye("finalized")] = /* @__PURE__ */ new Map(), en == null || en({ ReactiveElement: Ne }), (ge.reactiveElementVersions ?? (ge.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Xe = globalThis, ca = (r) => r, $i = Xe.trustedTypes, la = $i ? $i.createPolicy("lit-html", { createHTML: (r) => r }) : void 0, Wa = "$lit$", fe = `lit$${Math.random().toFixed(9).slice(2)}$`, Za = "?" + fe, Ns = `<${Za}>`, Se = document, Ze = () => Se.createComment(""), Je = (r) => r === null || typeof r != "object" && typeof r != "function", Xn = Array.isArray, Ds = (r) => Xn(r) || typeof (r == null ? void 0 : r[Symbol.iterator]) == "function", nn = `[ 	
\f\r]`, Fe = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, da = /-->/g, ma = />/g, we = RegExp(`>|${nn}(?:([^\\s"'>=/]+)(${nn}*=${nn}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ha = /'/g, ua = /"/g, Ja = /^(?:script|style|textarea|title)$/i, Qa = (r) => (t, ...e) => ({ _$litType$: r, strings: t, values: e }), d = Qa(1), Qe = Qa(2), Re = Symbol.for("lit-noChange"), f = Symbol.for("lit-nothing"), pa = /* @__PURE__ */ new WeakMap(), xe = Se.createTreeWalker(Se, 129);
function ts(r, t) {
  if (!Xn(r) || !r.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return la !== void 0 ? la.createHTML(t) : t;
}
const Rs = (r, t) => {
  const e = r.length - 1, i = [];
  let n, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", s = Fe;
  for (let c = 0; c < e; c++) {
    const o = r[c];
    let l, m, h = -1, u = 0;
    for (; u < o.length && (s.lastIndex = u, m = s.exec(o), m !== null); ) u = s.lastIndex, s === Fe ? m[1] === "!--" ? s = da : m[1] !== void 0 ? s = ma : m[2] !== void 0 ? (Ja.test(m[2]) && (n = RegExp("</" + m[2], "g")), s = we) : m[3] !== void 0 && (s = we) : s === we ? m[0] === ">" ? (s = n ?? Fe, h = -1) : m[1] === void 0 ? h = -2 : (h = s.lastIndex - m[2].length, l = m[1], s = m[3] === void 0 ? we : m[3] === '"' ? ua : ha) : s === ua || s === ha ? s = we : s === da || s === ma ? s = Fe : (s = we, n = void 0);
    const p = s === we && r[c + 1].startsWith("/>") ? " " : "";
    a += s === Fe ? o + Ns : h >= 0 ? (i.push(l), o.slice(0, h) + Wa + o.slice(h) + fe + p) : o + fe + (h === -2 ? c : p);
  }
  return [ts(r, a + (r[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
};
class ti {
  constructor({ strings: t, _$litType$: e }, i) {
    let n;
    this.parts = [];
    let a = 0, s = 0;
    const c = t.length - 1, o = this.parts, [l, m] = Rs(t, e);
    if (this.el = ti.createElement(l, i), xe.currentNode = this.el.content, e === 2 || e === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (n = xe.nextNode()) !== null && o.length < c; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const h of n.getAttributeNames()) if (h.endsWith(Wa)) {
          const u = m[s++], p = n.getAttribute(h).split(fe), g = /([.?@])?(.*)/.exec(u);
          o.push({ type: 1, index: a, name: g[2], strings: p, ctor: g[1] === "." ? Os : g[1] === "?" ? Hs : g[1] === "@" ? Is : Yi }), n.removeAttribute(h);
        } else h.startsWith(fe) && (o.push({ type: 6, index: a }), n.removeAttribute(h));
        if (Ja.test(n.tagName)) {
          const h = n.textContent.split(fe), u = h.length - 1;
          if (u > 0) {
            n.textContent = $i ? $i.emptyScript : "";
            for (let p = 0; p < u; p++) n.append(h[p], Ze()), xe.nextNode(), o.push({ type: 2, index: ++a });
            n.append(h[u], Ze());
          }
        }
      } else if (n.nodeType === 8) if (n.data === Za) o.push({ type: 2, index: a });
      else {
        let h = -1;
        for (; (h = n.data.indexOf(fe, h + 1)) !== -1; ) o.push({ type: 7, index: a }), h += fe.length - 1;
      }
      a++;
    }
  }
  static createElement(t, e) {
    const i = Se.createElement("template");
    return i.innerHTML = t, i;
  }
}
function ze(r, t, e = r, i) {
  var s, c;
  if (t === Re) return t;
  let n = i !== void 0 ? (s = e._$Co) == null ? void 0 : s[i] : e._$Cl;
  const a = Je(t) ? void 0 : t._$litDirective$;
  return (n == null ? void 0 : n.constructor) !== a && ((c = n == null ? void 0 : n._$AO) == null || c.call(n, !1), a === void 0 ? n = void 0 : (n = new a(r), n._$AT(r, e, i)), i !== void 0 ? (e._$Co ?? (e._$Co = []))[i] = n : e._$Cl = n), n !== void 0 && (t = ze(r, n._$AS(r, t.values), n, i)), t;
}
class zs {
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
    const { el: { content: e }, parts: i } = this._$AD, n = ((t == null ? void 0 : t.creationScope) ?? Se).importNode(e, !0);
    xe.currentNode = n;
    let a = xe.nextNode(), s = 0, c = 0, o = i[0];
    for (; o !== void 0; ) {
      if (s === o.index) {
        let l;
        o.type === 2 ? l = new si(a, a.nextSibling, this, t) : o.type === 1 ? l = new o.ctor(a, o.name, o.strings, this, t) : o.type === 6 && (l = new Ls(a, this, t)), this._$AV.push(l), o = i[++c];
      }
      s !== (o == null ? void 0 : o.index) && (a = xe.nextNode(), s++);
    }
    return xe.currentNode = Se, n;
  }
  p(t) {
    let e = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(t, i, e), e += i.strings.length - 2) : i._$AI(t[e])), e++;
  }
}
class si {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, e, i, n) {
    this.type = 2, this._$AH = f, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = i, this.options = n, this._$Cv = (n == null ? void 0 : n.isConnected) ?? !0;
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
    t = ze(this, t, e), Je(t) ? t === f || t == null || t === "" ? (this._$AH !== f && this._$AR(), this._$AH = f) : t !== this._$AH && t !== Re && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Ds(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== f && Je(this._$AH) ? this._$AA.nextSibling.data = t : this.T(Se.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var a;
    const { values: e, _$litType$: i } = t, n = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = ti.createElement(ts(i.h, i.h[0]), this.options)), i);
    if (((a = this._$AH) == null ? void 0 : a._$AD) === n) this._$AH.p(e);
    else {
      const s = new zs(n, this), c = s.u(this.options);
      s.p(e), this.T(c), this._$AH = s;
    }
  }
  _$AC(t) {
    let e = pa.get(t.strings);
    return e === void 0 && pa.set(t.strings, e = new ti(t)), e;
  }
  k(t) {
    Xn(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let i, n = 0;
    for (const a of t) n === e.length ? e.push(i = new si(this.O(Ze()), this.O(Ze()), this, this.options)) : i = e[n], i._$AI(a), n++;
    n < e.length && (this._$AR(i && i._$AB.nextSibling, n), e.length = n);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, e); t !== this._$AB; ) {
      const n = ca(t).nextSibling;
      ca(t).remove(), t = n;
    }
  }
  setConnected(t) {
    var e;
    this._$AM === void 0 && (this._$Cv = t, (e = this._$AP) == null || e.call(this, t));
  }
}
class Yi {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, i, n, a) {
    this.type = 1, this._$AH = f, this._$AN = void 0, this.element = t, this.name = e, this._$AM = n, this.options = a, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = f;
  }
  _$AI(t, e = this, i, n) {
    const a = this.strings;
    let s = !1;
    if (a === void 0) t = ze(this, t, e, 0), s = !Je(t) || t !== this._$AH && t !== Re, s && (this._$AH = t);
    else {
      const c = t;
      let o, l;
      for (t = a[0], o = 0; o < a.length - 1; o++) l = ze(this, c[i + o], e, o), l === Re && (l = this._$AH[o]), s || (s = !Je(l) || l !== this._$AH[o]), l === f ? t = f : t !== f && (t += (l ?? "") + a[o + 1]), this._$AH[o] = l;
    }
    s && !n && this.j(t);
  }
  j(t) {
    t === f ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Os extends Yi {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === f ? void 0 : t;
  }
}
class Hs extends Yi {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== f);
  }
}
class Is extends Yi {
  constructor(t, e, i, n, a) {
    super(t, e, i, n, a), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = ze(this, t, e, 0) ?? f) === Re) return;
    const i = this._$AH, n = t === f && i !== f || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, a = t !== f && (i === f || n);
    n && this.element.removeEventListener(this.name, this, i), a && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var e;
    typeof this._$AH == "function" ? this._$AH.call(((e = this.options) == null ? void 0 : e.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Ls {
  constructor(t, e, i) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    ze(this, t);
  }
}
const an = Xe.litHtmlPolyfillSupport;
an == null || an(ti, si), (Xe.litHtmlVersions ?? (Xe.litHtmlVersions = [])).push("3.3.3");
const Bs = (r, t, e) => {
  const i = (e == null ? void 0 : e.renderBefore) ?? t;
  let n = i._$litPart$;
  if (n === void 0) {
    const a = (e == null ? void 0 : e.renderBefore) ?? null;
    i._$litPart$ = n = new si(t.insertBefore(Ze(), a), a, void 0, e ?? {});
  }
  return n._$AI(r), n;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const $e = globalThis;
class ht extends Ne {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Bs(e, this.renderRoot, this.renderOptions);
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
    return Re;
  }
}
var Ga;
ht._$litElement$ = !0, ht.finalized = !0, (Ga = $e.litElementHydrateSupport) == null || Ga.call($e, { LitElement: ht });
const sn = $e.litElementPolyfillSupport;
sn == null || sn({ LitElement: ht });
($e.litElementVersions ?? ($e.litElementVersions = [])).push("4.2.2");
const Et = lt`
  :host {
    --mm-bg: var(--matte-card-bg, var(--ha-card-background, var(--card-background-color, #161920)));
    --mm-bg-inner: var(--matte-card-inner-bg, var(--secondary-background-color, color-mix(in srgb, var(--primary-text-color, #f3f4f6) 6%, var(--mm-bg))));
    --mm-border: var(--matte-border-color, var(--ha-card-border-color, var(--divider-color, color-mix(in srgb, var(--primary-text-color, #f3f4f6) 10%, transparent))));
    --mm-text: var(--matte-text-primary, var(--primary-text-color, #f3f4f6));
    --mm-muted: var(--matte-text-secondary, var(--secondary-text-color, #8e95a5));
    --mm-subtle: var(--matte-text-subtle, color-mix(in srgb, var(--primary-text-color, #f3f4f6) 50%, transparent));
    --mm-icon-bg: var(--matte-icon-bg, color-mix(in srgb, var(--primary-text-color, #f3f4f6) 8%, transparent));
    --mm-icon-color: var(--matte-icon-color, var(--secondary-text-color, color-mix(in srgb, var(--primary-text-color, #f3f4f6) 65%, transparent)));
    --mm-icon-border: var(--matte-icon-border, color-mix(in srgb, var(--mm-border) 80%, #000000 35%));
    --mm-icon-glow-idle: var(--matte-icon-glow-idle, 0 0 10px color-mix(in srgb, var(--mm-text) 8%, transparent));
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
  .icon-circle {
    box-sizing: border-box;
    border: 1px solid var(--mm-icon-border);
    box-shadow: var(--mm-icon-glow-idle);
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
    border-radius: var(--mm-radius-card);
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
    animation: mm-fade-in var(--mm-dur-fast) var(--mm-ease);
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
    border-radius: var(--mm-radius-pill);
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
    border-radius: var(--mm-radius-pill);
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
function Kt(r, t) {
  r.dispatchEvent(
    new CustomEvent("hass-more-info", {
      bubbles: !0,
      composed: !0,
      detail: { entityId: t }
    })
  );
}
function Fs(r) {
  const t = r == null ? void 0 : r.trim();
  if (!t) return;
  let e = t;
  e.startsWith("/") || (e = `/${window.location.pathname.split("/").filter(Boolean)[0] || "lovelace"}/${e}`), history.pushState(null, "", e), window.dispatchEvent(new CustomEvent("location-changed", { bubbles: !0, composed: !0 }));
}
const k = {
  amber: { hex: "#F59E0B", bg: "rgba(245, 158, 11, 0.18)", border: "rgba(245, 158, 11, 0.40)" },
  blue: { hex: "#60A5FA", bg: "rgba(96, 165, 250, 0.18)", border: "rgba(96, 165, 250, 0.45)" },
  cyan: { hex: "#38BDF8", bg: "rgba(56, 189, 248, 0.18)", border: "rgba(56, 189, 248, 0.45)" },
  green: { hex: "#34D399", bg: "rgba(52, 211, 153, 0.16)", border: "rgba(52, 211, 153, 0.40)" },
  red: { hex: "#F87171", bg: "rgba(248, 113, 113, 0.18)", border: "rgba(248, 113, 113, 0.45)" }
};
function Vt(r) {
  return Math.min(255, Math.max(0, Math.round(r)));
}
function et(r, t) {
  if (Array.isArray(r) && r.length >= 3) {
    const [e, i, n] = r.map(Number);
    if (![e, i, n].some(Number.isNaN))
      return [Vt(e), Vt(i), Vt(n)];
  }
  if (typeof r == "string") {
    const e = r.trim(), i = /^#([0-9a-f]{3})$/i.exec(e);
    if (i) {
      const [s, c, o] = i[1].split("").map((l) => parseInt(l + l, 16));
      return [s, c, o];
    }
    const n = /^#([0-9a-f]{6})$/i.exec(e);
    if (n) {
      const s = n[1];
      return [
        parseInt(s.slice(0, 2), 16),
        parseInt(s.slice(2, 4), 16),
        parseInt(s.slice(4, 6), 16)
      ];
    }
    const a = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(e);
    if (a)
      return [
        Vt(Number(a[1])),
        Vt(Number(a[2])),
        Vt(Number(a[3]))
      ];
  }
  return t;
}
function X([r, t, e]) {
  const i = (n) => Vt(n).toString(16).padStart(2, "0");
  return `#${i(r)}${i(t)}${i(e)}`;
}
function b([r, t, e], i) {
  return `rgba(${Vt(r)}, ${Vt(t)}, ${Vt(e)}, ${i})`;
}
function ke(r, t, e) {
  const i = Math.min(1, Math.max(0, e));
  return [
    Vt(r[0] + (t[0] - r[0]) * i),
    Vt(r[1] + (t[1] - r[1]) * i),
    Vt(r[2] + (t[2] - r[2]) * i)
  ];
}
function te(r, t = 16) {
  const e = Math.min(100, Math.max(0, r)), n = t / 2 - t * e / 100;
  return n >= 0 ? `calc(${e.toFixed(2)}% + ${n.toFixed(2)}px)` : `calc(${e.toFixed(2)}% - ${Math.abs(n).toFixed(2)}px)`;
}
function ei(r) {
  const t = Math.min(100, Math.max(0, r));
  return `--mm-bubble-left:${t.toFixed(2)}%;--mm-bubble-x:-${t.toFixed(2)}%;`;
}
function fa(r, t) {
  const e = t || X(r);
  return `border-color:${b(r, 0.42)};background:color-mix(in srgb, ${e} 6%, var(--mm-bg));box-shadow:0 0 18px ${b(r, 0.16)};`;
}
function Ot(r, t) {
  const e = t || X(r);
  return `background:${b(r, 0.18)};color:${e};border-color:${e};box-shadow:0 0 14px ${b(r, 0.35)};`;
}
function j(r) {
  return `color-mix(in srgb, ${r} 82%, var(--mm-text))`;
}
const Us = /^(?:(\d+(?:\.\d+)?)\s*(?:d|day|days))?\s*(?:(\d+(?:\.\d+)?)\s*(?:h|hr|hrs|hour|hours))?\s*(?:(\d+(?:\.\d+)?)\s*(?:m|min|mins|minute|minutes))?\s*(?:(\d+(?:\.\d+)?)\s*(?:s|sec|secs|second|seconds))?\s*(?:left|remaining)?$/i;
function Ks(r) {
  const t = r.match(Us);
  if (!t) return null;
  const [, e, i, n, a] = t;
  if (!e && !i && !n && !a) return null;
  const s = e ? Number(e) : 0, c = i ? Number(i) : 0, o = n ? Number(n) : 0, l = a ? Number(a) : 0;
  return [s, c, o, l].every(Number.isFinite) ? s * 1440 + c * 60 + o + l / 60 : null;
}
function di(r) {
  if (!Number.isFinite(r)) return "";
  const t = Math.round(r);
  if (t <= 0) return "";
  const e = Math.floor(t / 60), i = t % 60;
  return e > 0 && i > 0 ? `${e}h ${i}m` : e > 0 ? `${e}h` : `${i}m`;
}
function Wn(r) {
  if (!Number.isFinite(r) || r <= 0) return "0s";
  const t = Math.ceil(r / 1e3);
  if (t < 60) return `${t}s`;
  const e = Math.ceil(t / 60);
  if (e < 60) return `${e}m`;
  const i = Math.floor(e / 60), n = e % 60;
  return n > 0 ? `${i}h ${n}m` : `${i}h`;
}
function js(r) {
  return !Number.isFinite(r) || r <= 0 ? "0s" : Wn(r * 1e3);
}
function ii(r) {
  const t = r.trim();
  return t ? /^\d+[dhms](?:\s+\d+[hms])*$/.test(t) ? `${t} left` : t : "";
}
function Vs(r) {
  if (!Number.isFinite(r)) return "";
  const t = Math.max(0, Math.floor(r));
  if (t < 10) return "Just now";
  if (t < 60) return `${t}s ago`;
  const e = Math.floor(t / 60);
  if (e < 60) return `${e}m ago`;
  const i = Math.floor(e / 60);
  return i < 24 ? `${i}h ago` : `${Math.floor(i / 24)}d ago`;
}
function ga(r) {
  if (!r) return "";
  const t = Date.parse(r);
  return Number.isNaN(t) ? "" : Vs((Date.now() - t) / 1e3);
}
function es(r) {
  var a, s;
  if (!r || r.state === "unavailable" || r.state === "unknown") return "";
  const t = r.state.trim();
  if (!t) return "";
  const e = Number(t);
  if (!Number.isNaN(e)) {
    const c = String(((a = r.attributes) == null ? void 0 : a.unit_of_measurement) ?? "").trim().toLowerCase();
    let o = e;
    return c === "s" || c === "sec" || c === "secs" || c === "second" || c === "seconds" ? o = e / 60 : (c === "h" || c === "hr" || c === "hrs" || c === "hour" || c === "hours") && (o = e * 60), di(o);
  }
  if (((s = r.attributes) == null ? void 0 : s.device_class) === "timestamp" || /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/.test(t)) {
    const c = Date.parse(t);
    if (!Number.isNaN(c)) {
      const o = c - Date.now();
      return o <= 0 ? "" : di(Math.ceil(o / 6e4));
    }
  }
  const i = t.match(/^(\d+):(\d{1,2})(?::(\d{1,2}))?$/);
  if (i) {
    const c = Number(i[1]) * 60 + Number(i[2]) + (i[3] ? Math.round(Number(i[3]) / 60) : 0);
    return di(c);
  }
  const n = Ks(t);
  return n !== null ? di(n) : t;
}
function B(r, t = "light") {
  r.dispatchEvent(
    new CustomEvent("haptic", {
      bubbles: !0,
      composed: !0,
      detail: t
    })
  );
}
function Gt(r, t, e) {
  return t === "none" ? "" : t === "last-changed" ? ga(r == null ? void 0 : r.last_changed) || e : t === "last-updated" && ga(r == null ? void 0 : r.last_updated) || e;
}
function is(r, t) {
  const e = t.split(".")[0], i = r.states[t];
  if (e === "lock") {
    const n = (i == null ? void 0 : i.state) === "locked" ? "unlock" : "lock";
    return r.callService("lock", n, {}, { entity_id: t });
  }
  if (e === "cover")
    return r.callService("cover", "toggle", {}, { entity_id: t });
  if (e === "vacuum") {
    const n = (i == null ? void 0 : i.state) === "cleaning" || (i == null ? void 0 : i.state) === "returning";
    return r.callService(
      "vacuum",
      n ? "return_to_base" : "start",
      {},
      { entity_id: t }
    );
  }
  if (e === "scene" || e === "script")
    return r.callService(e, "turn_on", {}, { entity_id: t });
  if (e === "button" || e === "input_button")
    return r.callService(e, "press", {}, { entity_id: t });
  if (e === "climate" || e === "water_heater") {
    const n = !i || i.state === "off";
    return r.callService(
      e,
      n ? "turn_on" : "turn_off",
      {},
      { entity_id: t }
    );
  }
  return ["light", "switch", "fan", "input_boolean", "media_player"].includes(e) ? r.callService(e, "toggle", {}, { entity_id: t }) : r.callService("homeassistant", "toggle", {}, { entity_id: t });
}
function N(r, t, e, i, n = "light", a) {
  const s = e;
  if (!s || s.action === "none") return;
  const c = s.entity || i, o = () => {
    var l, m;
    switch (s.action) {
      case "more-info":
        c && (B(r, n), Kt(r, c));
        break;
      case "toggle":
        if (c) {
          B(r, n);
          try {
            const h = is(t, c);
            a != null && a.onServiceResult ? a.onServiceResult(h) : h && typeof h.catch == "function" && h.catch(() => B(r, "warning"));
          } catch {
            (l = a == null ? void 0 : a.onError) == null || l.call(a), B(r, "warning");
          }
        }
        break;
      case "navigate":
        s.navigation_path && (B(r, n), Fs(s.navigation_path));
        break;
      case "url":
        s.url_path && (B(r, n), window.open(s.url_path, "_blank", "noopener"));
        break;
      case "call-service":
      case "perform-action": {
        const h = s.perform_action || s.service;
        if (!h || !h.includes(".")) break;
        const [u, p] = h.split(".", 2), g = !!(s.target && Object.keys(s.target).length > 0), v = {
          ...s.service_data || {},
          ...s.data || {}
        }, y = g ? s.target : !v.entity_id && c ? { entity_id: c } : void 0;
        B(r, n);
        try {
          const w = y !== void 0 ? t.callService(u, p, v, y) : t.callService(u, p, v);
          a != null && a.onServiceResult ? a.onServiceResult(w) : w && typeof w.catch == "function" && w.catch(() => B(r, "warning"));
        } catch {
          (m = a == null ? void 0 : a.onError) == null || m.call(a), B(r, "warning");
        }
        break;
      }
    }
  };
  if (s.confirmation) {
    const l = typeof s.confirmation == "object" && s.confirmation.text ? s.confirmation.text : "Are you sure you want to perform this action?";
    if (a != null && a.onConfirm) {
      a.onConfirm(l, o);
      return;
    }
    if (!window.confirm(l)) return;
  }
  o();
}
function x(r) {
  return !!(r && r.action && r.action !== "none");
}
class At {
  constructor(t) {
    this._opts = t, this._holdTimer = null, this._tapTimer = null, this._startX = 0, this._startY = 0, this._held = !1, this._ignoreNextClick = !1, this._tapCount = 0, this.onPointerDown = (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      this._held = !1, this._startX = e.clientX, this._startY = e.clientY, this._holdTimer !== null && window.clearTimeout(this._holdTimer), !!(this._opts.onHold && (!this._opts.hasHold || this._opts.hasHold())) && (this._holdTimer = window.setTimeout(() => {
        var n, a;
        this._holdTimer = null, this._held = !0, this._ignoreNextClick = !0, this._tapCount = 0, this._tapTimer !== null && (window.clearTimeout(this._tapTimer), this._tapTimer = null), (a = (n = this._opts).onHold) == null || a.call(n);
      }, 500));
    }, this.onPointerMove = (e) => {
      this._holdTimer !== null && Math.hypot(e.clientX - this._startX, e.clientY - this._startY) > 10 && (window.clearTimeout(this._holdTimer), this._holdTimer = null);
    }, this.onPointerCancel = () => {
      this._holdTimer !== null && (window.clearTimeout(this._holdTimer), this._holdTimer = null);
    }, this.onPointerUp = () => {
      this._holdTimer !== null && (window.clearTimeout(this._holdTimer), this._holdTimer = null);
    }, this.onClick = (e) => {
      var a, s, c, o;
      if (this._ignoreNextClick || this._held) {
        this._ignoreNextClick = !1, this._held = !1, e.stopPropagation();
        return;
      }
      const i = this._opts.hasTap ? this._opts.hasTap() : !0, n = !!(this._opts.onDoubleTap && ((s = (a = this._opts).hasDoubleTap) != null && s.call(a)));
      if (!(!i && !n)) {
        if (!n) {
          this._opts.onTap();
          return;
        }
        this._tapCount += 1, this._tapCount === 1 ? this._tapTimer = window.setTimeout(() => {
          this._tapTimer = null, this._tapCount = 0, i && this._opts.onTap();
        }, 240) : this._tapCount >= 2 && (this._tapTimer !== null && (window.clearTimeout(this._tapTimer), this._tapTimer = null), this._tapCount = 0, (o = (c = this._opts).onDoubleTap) == null || o.call(c));
      }
    }, this.onContextMenu = (e) => {
      var n, a;
      this._opts.onHold && (!this._opts.hasHold || this._opts.hasHold()) && (e.preventDefault(), this._holdTimer !== null && (window.clearTimeout(this._holdTimer), this._holdTimer = null), (a = (n = this._opts).onHold) == null || a.call(n));
    }, this.onKeyDown = (e) => {
      (!this._opts.hasTap || this._opts.hasTap()) && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), this._opts.onTap());
    };
  }
  clear() {
    this._holdTimer !== null && (window.clearTimeout(this._holdTimer), this._holdTimer = null), this._tapTimer !== null && (window.clearTimeout(this._tapTimer), this._tapTimer = null);
  }
}
function Yt(r, t = "Entity not found") {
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
class Pt {
  constructor(t) {
    this._host = t, this.pending = !1, this.error = !1, this.confirmPrompt = null, this._pendingCount = 0, this._errorTimer = null, this._pendingTimer = null, this.requestConfirm = (e, i) => {
      B(this._host, "warning"), this.confirmPrompt = { text: e, onConfirm: i }, this._host.requestUpdate();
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
  callService(t, e, i, n, a, s) {
    a && B(this._host, a), this.run(
      () => s !== void 0 ? t.callService(e, i, n ?? {}, s) : t.callService(e, i, n)
    );
  }
  triggerError() {
    B(this._host, "warning"), this.error = !0, this._host.requestUpdate(), this._errorTimer !== null && window.clearTimeout(this._errorTimer), this._errorTimer = window.setTimeout(() => {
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
class Oe {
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
      const a = n();
      a && typeof a.catch == "function" && a.catch(() => {
        this.rollback();
      }), i.track(a);
    } catch {
      this.rollback(), i.triggerError();
    }
  }
  callService(t, e, i, n, a, s, c, o, l) {
    o && B(this._host, o), this.run(
      t,
      e,
      i,
      () => l !== void 0 ? n.callService(a, s, c ?? {}, l) : n.callService(a, s, c)
    );
  }
}
class ie {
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
const Xi = /* @__PURE__ */ new Set([
  "moisture",
  "smoke",
  "gas",
  "safety",
  "problem",
  "tamper"
]), Zn = /* @__PURE__ */ new Set([
  "door",
  "window",
  "garage_door",
  "opening"
]), Jn = /* @__PURE__ */ new Set([
  "motion",
  "occupancy",
  "presence"
]);
function qt(r) {
  return !r || r.state === "unavailable" || r.state === "unknown";
}
function fn(r) {
  return !qt(r) && r.state !== "" && !Number.isNaN(Number(r.state));
}
function ns(r) {
  return r.replace(/_/g, " ").replace(/^\w/, (t) => t.toUpperCase());
}
const qs = /* @__PURE__ */ new Set([
  "mdi:lock",
  "mdi:lock-open",
  "mdi:lock-open-variant",
  "mdi:lock-open-outline",
  "mdi:lock-outline",
  "mdi:lock-alert",
  "mdi:lock-clock"
]);
function oi(r) {
  switch (String(r ?? "").toLowerCase()) {
    case "locked":
      return "mdi:lock";
    case "jammed":
      return "mdi:lock-alert";
    case "locking":
    case "unlocking":
    case "opening":
      return "mdi:lock-clock";
    default:
      return "mdi:lock-open-variant";
  }
}
function ri(r) {
  const t = String(r ?? "").toLowerCase();
  return t === "locked" ? "green" : t === "locking" || t === "unlocking" || t === "opening" ? "amber" : "red";
}
const as = {
  door: { open: "mdi:door-open", closed: "mdi:door-closed" },
  opening: { open: "mdi:door-open", closed: "mdi:door-closed" },
  garage_door: { open: "mdi:garage-open", closed: "mdi:garage" },
  garage: { open: "mdi:garage-open", closed: "mdi:garage" },
  window: { open: "mdi:window-open-variant", closed: "mdi:window-closed-variant" },
  shutter: { open: "mdi:window-shutter-open", closed: "mdi:window-shutter" }
}, Gs = /* @__PURE__ */ new Set([
  ...Object.values(as).flatMap((r) => [r.open, r.closed]),
  "mdi:door",
  "mdi:window-open",
  "mdi:window-closed",
  "mdi:garage-variant",
  "mdi:garage-open-variant"
]);
function ni(r, t) {
  const e = String(r ?? "").toLowerCase(), i = as[e];
  if (!i) return null;
  const n = String(t ?? "").toLowerCase();
  return n === "on" || n === "open" || n === "opening" ? i.open : i.closed;
}
function Te(r, t, e, i, n) {
  const a = e == null ? void 0 : e.trim();
  if (r != null && r.startsWith("lock."))
    return !a || qs.has(a) ? oi(t) : a;
  const s = r == null ? void 0 : r.split(".")[0];
  if (s === "binary_sensor" || s === "cover") {
    const c = ni(n, t);
    if (c && (!a || Gs.has(a)))
      return c;
  }
  return a || i;
}
function xt(r, t) {
  customElements.get(r) || customElements.define(r, t);
}
function ne(r, t, e) {
  if (r.size > 1 || !r.has("hass"))
    return !0;
  const i = r.get("hass");
  if (!i || !t || i.themes !== t.themes || i.locale !== t.locale)
    return !0;
  const n = i.states, a = t.states;
  if (!n || !a) return !0;
  for (const s of e) {
    if (typeof s != "string") continue;
    const c = s.trim();
    if (c && n[c] !== a[c])
      return !0;
  }
  return !1;
}
function ss(r, t, e, i) {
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
function Ys(r, t = 24) {
  return r.length <= t ? r : t <= 1 ? [r[r.length - 1]] : Array.from(
    { length: t },
    (e, i) => r[Math.round(i / (t - 1) * (r.length - 1))]
  );
}
class os {
  constructor(t) {
    this._host = t, this.points = [], this.loading = !1, this._lastFetch = 0, this._fetchSeq = 0;
  }
  reset() {
    this._lastFetch = 0, this._lastEntityId = void 0, this._fetchSeq += 1, this.points = [], this.loading = !1;
  }
  async maybeFetch(t, e, i, n) {
    if (!e) return;
    this._lastEntityId !== e && (this._lastEntityId = e, this._lastFetch = 0, this.points = []);
    const a = t.states[e];
    if (qt(a) || n != null && n.requireNumeric && !fn(a)) return;
    const s = (n == null ? void 0 : n.ttlMs) ?? 3e5;
    if (Date.now() - this._lastFetch <= s) return;
    const c = ++this._fetchSeq;
    this._lastFetch = Date.now(), this.points.length === 0 && !this.loading && (this.loading = !0, queueMicrotask(() => {
      c === this._fetchSeq && this.loading && this._host.requestUpdate();
    }));
    const l = (n == null ? void 0 : n.minHours) ?? 1, m = (n == null ? void 0 : n.maxHours) ?? 72, h = Math.min(m, Math.max(l, Number(i) || 12)), u = /* @__PURE__ */ new Date(), p = new Date(u.getTime() - h * 3600 * 1e3), g = (n == null ? void 0 : n.maxPoints) ?? 24;
    try {
      const v = await ss(t, [e], p, u);
      if (c !== this._fetchSeq || this._lastEntityId !== e) return;
      const y = v == null ? void 0 : v[e];
      if (!y) {
        this.points = [];
        return;
      }
      const w = y.map((_) => Number(_.s ?? _.state)).filter((_) => !Number.isNaN(_));
      this.points = Ys(w, g);
    } catch {
    } finally {
      c === this._fetchSeq && (this.loading = !1, this._host.requestUpdate());
    }
  }
}
const mi = [52, 211, 153], Ee = [245, 158, 11], Ue = [248, 113, 113], _a = [96, 165, 250], gn = [56, 189, 248];
function ki(r, t = gn) {
  if (typeof r == "string") {
    const e = r.trim().toLowerCase();
    if (k[e])
      return et(k[e].hex, t);
  }
  return et(r, t);
}
function Ct(r, t) {
  return {
    rgb: r,
    hex: X(r),
    bg: b(r, 0.18),
    border: b(r, 0.45),
    level: t
  };
}
function ci(r, t, e = !0) {
  var s;
  if (!r || r.state === "unavailable" || r.state === "unknown") return null;
  const i = Number(r.state);
  if (Number.isNaN(i)) return null;
  if (Array.isArray(t) && t.length > 0) {
    const c = [...t].filter((o) => typeof o.value == "number" && !Number.isNaN(o.value)).sort((o, l) => o.value - l.value);
    if (c.length > 0) {
      let o = c[0];
      for (const u of c)
        i >= u.value && (o = u);
      const l = ki(o.color, gn), m = X(l).toLowerCase();
      return Ct(l, m === "#f87171" || m === "#ef4444" ? "critical" : m === "#f59e0b" || m === "#fbbf24" ? "warning" : "normal");
    }
  }
  if (!e) return null;
  const n = String(((s = r.attributes) == null ? void 0 : s.device_class) || "").toLowerCase(), a = r.entity_id.toLowerCase();
  return n === "battery" || a.includes("battery") || a.includes("charge_level") ? i <= 20 ? Ct(Ue, "critical") : i <= 40 ? Ct(Ee, "warning") : Ct(mi, "normal") : n === "carbon_dioxide" || a.includes("co2") ? i >= 1200 ? Ct(Ue, "critical") : i >= 800 ? Ct(Ee, "warning") : Ct(mi, "normal") : n === "pm25" || a.includes("pm25") || a.includes("pm2_5") ? i >= 35 ? Ct(Ue, "critical") : i >= 12 ? Ct(Ee, "warning") : Ct(mi, "normal") : n === "volatile_organic_compounds" || n === "volatile_organic_compounds_parts" || a.includes("tvoc") ? i >= 500 ? Ct(Ue, "critical") : i >= 250 ? Ct(Ee, "warning") : Ct(mi, "normal") : n === "temperature" ? i <= 18 ? Ct(_a, "cool") : i <= 22 ? Ct(gn, "normal") : i <= 26 ? Ct(Ee, "warm") : Ct(Ue, "critical") : n === "humidity" ? i < 30 || i > 65 ? Ct(Ee, "warning") : Ct(_a, "normal") : null;
}
function rs(r, t, e, i = 4) {
  if (r.length < 2) return "";
  const n = Math.min(...r), s = Math.max(...r) - n || 1, c = Math.max(1, e - i * 2), o = r.map((h, u) => ({
    x: u / (r.length - 1) * t,
    y: e - i - (h - n) / s * c
  }));
  let l = `M ${o[0].x.toFixed(1)} ${o[0].y.toFixed(1)}`;
  for (let h = 0; h < o.length - 1; h++) {
    const u = (o[h].x + o[h + 1].x) / 2, p = (o[h].y + o[h + 1].y) / 2;
    l += ` Q ${o[h].x.toFixed(1)} ${o[h].y.toFixed(1)}, ${u.toFixed(1)} ${p.toFixed(1)}`;
  }
  const m = o[o.length - 1];
  return `${l} T ${m.x.toFixed(1)} ${m.y.toFixed(1)}`;
}
const Xt = [
  { value: "amber", label: "Amber" },
  { value: "blue", label: "Blue" },
  { value: "cyan", label: "Cyan" },
  { value: "green", label: "Green" },
  { value: "red", label: "Red" }
], ae = [
  { value: "state", label: "State" },
  { value: "last-changed", label: "Last Changed" },
  { value: "last-updated", label: "Last Updated" },
  { value: "none", label: "None" }
];
function P(...r) {
  return { type: "grid", name: "", flatten: !0, schema: r };
}
function Q(r, t, e) {
  return { type: "expandable", name: "", title: r, icon: t, flatten: !0, schema: e };
}
function Rt(r = []) {
  return Q("Interactions", "mdi:gesture-tap", [
    ...r,
    { name: "tap_action", selector: { ui_action: {} } },
    { name: "hold_action", selector: { ui_action: {} } },
    { name: "double_tap_action", selector: { ui_action: {} } }
  ]);
}
const Xs = {
  entity: "Entity",
  name: "Name",
  icon: "Icon",
  accent: "Accent Color",
  auto_color: "Auto Color by Thresholds",
  secondary_info: "Secondary Info",
  read_only: "Read-Only Mode",
  show_power: "Show Header Power Toggle",
  show_schedule: "Show Schedule Button",
  schedule_notify_service: "Schedule Error Notify Service",
  show_modes: "Show Operation Modes",
  show_steppers: "Show − / + Steppers",
  power_entity: "Power Sensor",
  time_left_entity: "Remaining Time Sensor",
  show_sparkline: "Show Sparkline",
  sparkline_hours: "Sparkline Hours",
  tap_action: "Tap Action",
  hold_action: "Hold Action",
  double_tap_action: "Double Tap Action"
}, Ws = {
  auto_color: "Automatically tints numeric sensors by device class (battery, CO₂, temp, humidity) and locks by state.",
  read_only: "Display-only mode: disables slider and buttons so they only indicate state.",
  secondary_info: "Choose what appears in the subtitle line.",
  show_schedule: "Displays a timer button to schedule delayed actions.",
  schedule_notify_service: "Optional notify service (e.g. notify.mobile_app_phone) alerted alongside persistent notifications if a scheduled action fails.",
  power_entity: "Optional live wattage readout shown in the header.",
  time_left_entity: "Optional remaining time readout shown next to the state.",
  tap_action: "Overrides the default tap behavior.",
  hold_action: "Triggered on long-press (500ms) or right-click.",
  double_tap_action: "Triggered on a quick double-tap."
};
function Mt(r) {
  return (t) => (r == null ? void 0 : r[t.name]) ?? Xs[t.name] ?? t.name;
}
function Nt(r) {
  return (t) => (r == null ? void 0 : r[t.name]) ?? Ws[t.name];
}
function Si(r, t) {
  r.dispatchEvent(
    new CustomEvent("config-changed", {
      detail: { config: t },
      bubbles: !0,
      composed: !0
    })
  );
}
function cs(r) {
  if (typeof r == "string") {
    const t = r.trim();
    return t ? { entity: t } : null;
  }
  if (r && typeof r == "object" && typeof r.entity == "string") {
    const t = r.entity.trim();
    if (!t) return null;
    const e = typeof r.icon == "string" ? r.icon.trim() : "", i = typeof r.accent == "string" ? r.accent.trim() : "", n = { entity: t };
    return e && (n.icon = e), i && (n.accent = i), r.show_when_inactive === !0 && (n.show_when_inactive = !0), n;
  }
  return null;
}
function Zs(r) {
  var n, a;
  const t = r.entity.trim(), e = (n = r.icon) == null ? void 0 : n.trim(), i = (a = r.accent) == null ? void 0 : a.trim();
  return e || i || r.show_when_inactive === !0 ? {
    entity: t,
    ...e ? { icon: e } : {},
    ...i ? { accent: i } : {},
    ...r.show_when_inactive === !0 ? { show_when_inactive: !0 } : {}
  } : t;
}
const Js = /* @__PURE__ */ new Set([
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
function Qs(r, t) {
  var i;
  const e = r.split(".")[0];
  if (Js.has(e)) return !0;
  if (e === "binary_sensor") {
    const n = String(((i = t.attributes) == null ? void 0 : i.device_class) || "").toLowerCase();
    return Xi.has(n) || Zn.has(n) || Jn.has(n) || n === "running";
  }
  return !1;
}
function ba(r, t) {
  var i;
  const e = r.split(".")[0];
  if (e === "lock" || e === "alarm_control_panel") return 0;
  if (e === "binary_sensor") {
    const n = String(((i = t.attributes) == null ? void 0 : i.device_class) || "").toLowerCase();
    return Xi.has(n) ? 0 : 4;
  }
  return e === "climate" || e === "water_heater" ? 1 : e === "light" ? 2 : 3;
}
const to = /* @__PURE__ */ new Set([
  "on",
  "open",
  "unlocked",
  "active",
  "heating",
  "cooling",
  "heat",
  "cool"
]);
function eo(r, t, e) {
  switch (r.split(".")[0]) {
    case "light":
      return "mdi:lightbulb";
    case "climate":
      return "mdi:thermostat";
    case "lock":
      return oi(t);
    case "binary_sensor":
      return ni(e, t) ?? "mdi:motion-sensor";
    case "switch":
      return "mdi:toggle-switch";
    case "fan":
      return "mdi:fan";
    case "cover":
      return ni(e, t) ?? "mdi:window-shutter";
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
const Ti = class Ti extends ht {
  constructor() {
    super(...arguments), this._ticker = new ie(this), this._sparkline = new os(this), this._feedback = new Pt(this), this._gesture = new At({
      onTap: () => this._executeCardTap(),
      onHold: () => {
        !this.hass || !this._config || !x(this._config.hold_action) || N(
          this,
          this.hass,
          this._config.hold_action,
          this._config.status_entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || !x(this._config.double_tap_action) || N(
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
        return x((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    });
  }
  _hasCardTap() {
    var t, e, i;
    return x((t = this._config) == null ? void 0 : t.tap_action) || !!((i = (e = this._config) == null ? void 0 : e.navigation_path) != null && i.trim());
  }
  _hasCardAction() {
    var t, e;
    return this._hasCardTap() || x((t = this._config) == null ? void 0 : t.hold_action) || x((e = this._config) == null ? void 0 : e.double_tap_action);
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), this._ticker.sync((t = this._config) == null ? void 0 : t.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._ticker.clear();
  }
  _resolveAreaData(t) {
    var p, g, v, y, w, _, $, S, E, O;
    const e = t ?? this._config, i = ((p = e == null ? void 0 : e.area_id) == null ? void 0 : p.trim()) || "", n = i && this.hass ? (g = this.hass.areas) == null ? void 0 : g[i] : void 0, a = ((v = e == null ? void 0 : e.name) == null ? void 0 : v.trim()) || (n == null ? void 0 : n.name) || i || "", s = ((y = e == null ? void 0 : e.icon) == null ? void 0 : y.trim()) || ((w = n == null ? void 0 : n.icon) == null ? void 0 : w.trim()) || "mdi:home", c = ((_ = e == null ? void 0 : e.status_entity) == null ? void 0 : _.trim()) || void 0, o = ((e == null ? void 0 : e.badges) ?? []).map(cs).filter((H) => !!H);
    let l = (($ = e == null ? void 0 : e.temperature_entity) == null ? void 0 : $.trim()) || void 0, m = ((S = e == null ? void 0 : e.humidity_entity) == null ? void 0 : S.trim()) || void 0, h = o, u = !1;
    if (i && this.hass) {
      const H = new Set(
        ((e == null ? void 0 : e.exclude_entities) ?? []).map((A) => typeof A == "string" ? A.trim() : "").filter(Boolean)
      ), z = [];
      for (const A of Object.values(this.hass.entities ?? {})) {
        if (!(A != null && A.entity_id) || H.has(A.entity_id) || A.hidden || A.disabled || A.entity_category === "diagnostic" || A.entity_category === "config" || (A.area_id || (A.device_id ? (O = (E = this.hass.devices) == null ? void 0 : E[A.device_id]) == null ? void 0 : O.area_id : null)) !== i) continue;
        const F = this.hass.states[A.entity_id];
        F && z.push({ id: A.entity_id, state: F });
      }
      const W = (A) => {
        const D = z.filter(
          (F) => {
            var G;
            return F.id.startsWith("sensor.") && String(((G = F.state.attributes) == null ? void 0 : G.device_class) || "").toLowerCase() === A;
          }
        );
        if (D.length !== 0)
          return D.sort((F, G) => {
            const R = fn(F.state) ? 0 : 1, U = fn(G.state) ? 0 : 1;
            return R - U || F.id.localeCompare(G.id);
          }), D[0].id;
      };
      l || (l = W("temperature")), m || (m = W("humidity")), o.length === 0 && (u = !0, h = z.filter((A) => A.id !== c && Qs(A.id, A.state)).sort(
        (A, D) => ba(A.id, A.state) - ba(D.id, D.state) || A.id.localeCompare(D.id)
      ).map((A) => ({ entity: A.id })));
    }
    return {
      areaId: i,
      name: a,
      icon: s,
      temperatureEntity: l,
      humidityEntity: m,
      statusEntity: c,
      badges: h,
      autoBadges: u
    };
  }
  _resolveSparkEntityId(t, e) {
    var a, s;
    const i = t ?? this._config;
    if (!i) return;
    const n = (a = i.sparkline_entity) == null ? void 0 : a.trim();
    if (n) return n;
    if (e) return e.temperatureEntity || e.humidityEntity;
    if (i.temperature_entity || i.humidity_entity)
      return i.temperature_entity || i.humidity_entity;
    if (this.hass && ((s = i.area_id) != null && s.trim())) {
      const c = this._resolveAreaData(i);
      return c.temperatureEntity || c.humidityEntity;
    }
  }
  setConfig(t) {
    var m, h, u, p, g, v, y;
    if (!((m = t.name) != null && m.trim()) && !((h = t.area_id) != null && h.trim()))
      throw new Error("You need to define a room name or area_id");
    const e = this._resolveSparkEntityId(this._config), i = ((p = (u = this._config) == null ? void 0 : u.area_id) == null ? void 0 : p.trim()) || "", n = ((g = this._config) == null ? void 0 : g.sparkline_hours) ?? 12, a = !!((v = this._config) != null && v.show_sparkline);
    this._config = {
      layout: "vertical",
      show_sparkline: !1,
      sparkline_hours: 12,
      ...t
    };
    const s = this._resolveSparkEntityId(this._config), c = ((y = this._config.area_id) == null ? void 0 : y.trim()) || "", o = this._config.sparkline_hours ?? 12, l = !!this._config.show_sparkline;
    (e !== s || i !== c || n !== o || !a && l) && this._sparkline.reset(), this._ticker.sync(this._config.secondary_info);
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
    var n, a;
    const i = (n = this._config.sparkline_color) == null ? void 0 : n.trim();
    if (i) {
      const s = i.toLowerCase();
      return s in k ? k[s].hex : X(et(i, [245, 158, 11]));
    }
    if (t) {
      const s = ci(t, void 0, !0);
      if (s) return s.hex;
      const c = String(((a = t.attributes) == null ? void 0 : a.device_class) || "").toLowerCase();
      if (c === "temperature") return k.amber.hex;
      if (c === "humidity") return k.blue.hex;
    }
    return e || k.cyan.hex;
  }
  _renderSparkBg(t, e) {
    const i = `${t} L 200 40 L 0 40 Z`;
    return d`
      <div class="spark-bg" aria-hidden="true">
        <svg viewBox="0 0 200 40" preserveAspectRatio="none">
          ${Qe`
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
    if (x(this._config.tap_action)) {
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
    const t = (e = this._config.navigation_path) == null ? void 0 : e.trim();
    t && N(
      this,
      this.hass,
      { action: "navigate", navigation_path: t },
      this._config.status_entity,
      "light",
      this._feedback.actionCallbacks
    );
  }
  _onIconClick(t) {
    !this.hass || !this._config || !x(this._config.icon_tap_action) || (t.stopPropagation(), N(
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
    const i = e.map((s) => {
      const c = this.hass.states[s.entity], o = (c == null ? void 0 : c.state) ?? "unavailable", l = this._describeEntityStatus(s.entity), m = !c || !l || l.unavailable, h = !m && l.active;
      return { badge: s, ent: c, s: o, visual: l, isUnavailable: m, isActive: h };
    }), a = (this._config.active_only_badges !== void 0 ? this._config.active_only_badges === !0 : t.autoBadges) ? i.filter((s) => s.isActive || s.badge.show_when_inactive === !0) : i;
    return a.length === 0 ? "" : d`
      <div class="badges-row">
        ${a.map(({ badge: s, ent: c, s: o, visual: l, isUnavailable: m, isActive: h }) => {
      var y;
      const u = String((c == null ? void 0 : c.attributes.device_class) || ""), p = Te(
        s.entity,
        o,
        s.icon || (c == null ? void 0 : c.attributes.icon),
        eo(s.entity, o, u),
        u
      );
      let g = "";
      if (h) {
        const w = (y = s.accent) == null ? void 0 : y.trim();
        if (w) {
          const _ = k[w.toLowerCase()];
          if (_)
            g = `background:${_.bg};color:${_.hex};border-color:${_.border};box-shadow:0 0 10px ${_.bg};`;
          else {
            const $ = et(w, [56, 189, 248]), S = b($, 0.18);
            g = `background:${S};color:${X($)};border-color:${b($, 0.45)};box-shadow:0 0 10px ${S};`;
          }
        } else l != null && l.color && (g = `background:${l.bg};color:${l.color};border-color:${l.border};box-shadow:0 0 10px ${l.bg};`);
      }
      const v = c != null && c.attributes.friendly_name ? `${c.attributes.friendly_name}: ${o}` : s.entity;
      return d`
            <span
              class="mini-badge ${m ? "unavailable" : ""}"
              style=${g}
              title=${v}
              aria-label=${v}
            >
              <ha-icon .icon=${p}></ha-icon>
            </span>
          `;
    })}
      </div>
    `;
  }
  _getStatusDeviceName(t, e) {
    var s, c;
    const i = (s = this.hass.entities) == null ? void 0 : s[t], n = i != null && i.device_id ? (c = this.hass.devices) == null ? void 0 : c[i.device_id] : void 0;
    return ((n == null ? void 0 : n.name_by_user) || (n == null ? void 0 : n.name) || (i == null ? void 0 : i.name) || e.attributes.friendly_name || "").trim();
  }
  _describeEntityStatus(t) {
    var m, h;
    const e = this.hass.states[t];
    if (!e) return null;
    const i = t.split(".")[0], n = e.state, a = this._getStatusDeviceName(t, e), s = (u) => a ? `${a}: ${u}` : u, c = (u, p = !1) => ({
      entityId: t,
      label: u,
      color: "",
      bg: "",
      border: "",
      active: !1,
      critical: !1,
      unavailable: p
    }), o = (u, p, g = !1) => ({
      entityId: t,
      label: u,
      color: p.hex,
      bg: p.bg,
      border: p.border,
      active: !0,
      critical: g,
      unavailable: !1
    });
    if (n === "unavailable" || n === "unknown")
      return c(s("Unavailable"), !0);
    const l = ns(n);
    if (i === "climate") {
      if (n === "off") return c(s("Off"));
      if (n === "fan_only") return o(s("Fan"), k.cyan);
      if (n === "dry") return o(s("Drying"), k.cyan);
      const u = String(((m = e.attributes) == null ? void 0 : m.hvac_action) ?? "").toLowerCase();
      if (u === "heating") return o(s("Heating"), k.amber);
      if (u === "preheating") return o(s("Preheating"), k.amber);
      if (u === "cooling") return o(s("Cooling"), k.blue);
      if (u === "drying") return o(s("Drying"), k.cyan);
      if (u === "fan") return o(s("Fan"), k.cyan);
      if (u === "defrosting") return o(s("Defrosting"), k.cyan);
      if (u === "idle") return c(s("Idle"));
      if (u === "off") return c(s("Off"));
      const p = String(((h = e.attributes) == null ? void 0 : h.hvac_mode) ?? "").toLowerCase();
      return p === "heat" ? o(s("Heating"), k.amber) : p === "cool" ? o(s("Cooling"), k.blue) : p === "dry" ? o(s("Drying"), k.cyan) : p === "fan_only" ? o(s("Fan"), k.cyan) : p === "auto" || p === "heat_cool" ? o(s("Auto"), k.cyan) : n === "heat" ? o(s("Heating"), k.amber) : n === "cool" ? o(s("Cooling"), k.blue) : o(s(n === "heat_cool" || n === "auto" ? "Auto" : l), k.cyan);
    }
    if (i === "lock") {
      if (n === "locked") return c(s("Locked"));
      const u = ri(n);
      return o(
        s(n === "unlocked" ? "Unlocked" : l),
        k[u],
        u === "red"
      );
    }
    if (i === "alarm_control_panel")
      return n === "disarmed" ? c(s("Disarmed")) : n === "triggered" ? o(s("Triggered"), k.red, !0) : o(s(l), k.amber);
    if (i === "light")
      return n === "on" ? o(a ? `${a}: On` : "Lights On", k.amber) : c(a ? `${a}: Off` : "Lights Off");
    if (i === "binary_sensor") {
      if (n !== "on") return c(s("Idle"));
      const u = String(e.attributes.device_class || "").toLowerCase();
      if (Xi.has(u)) {
        const p = u.replace(/_/g, " ").replace(/^\w/, (g) => g.toUpperCase());
        return o(s(p || "Alert"), k.red, !0);
      }
      return Zn.has(u) ? o(s("Open"), k.amber) : Jn.has(u) ? o(s(u === "occupancy" ? "Occupied" : "Motion"), k.cyan) : o(s(u === "running" ? "Running" : "Active"), k.cyan);
    }
    if (i === "water_heater") {
      const u = e.attributes.current_temperature, g = u != null && u !== "" && !Number.isNaN(Number(u)) ? `${a || "Boiler"}: ${Math.round(Number(u))}°C` : s(n === "off" ? "Off" : l);
      return n !== "off" ? o(g, k.cyan) : c(g);
    }
    return i === "media_player" ? n === "playing" || n === "buffering" ? o(s(l), k.blue) : c(s(n === "paused" ? "Paused" : l)) : i === "fan" ? n === "on" ? o(s("On"), k.cyan) : c(s("Off")) : i === "cover" ? n === "open" || n === "opening" || n === "closing" ? o(s(l), k.blue) : c(s(n === "closed" ? "Closed" : l)) : i === "vacuum" ? n === "error" ? o(s("Error"), k.red, !0) : n === "cleaning" || n === "returning" ? o(s(l), k.cyan) : c(s(l)) : i === "switch" || i === "input_boolean" ? n === "on" ? o(s("On"), k.amber) : c(s("Off")) : to.has(n) ? o(s(l), k.amber) : c(s(l));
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
    const a = t.badges.map((l) => l.entity).filter((l) => l !== i), s = a.map((l) => this._describeEntityStatus(l)).filter((l) => !!l);
    if (n != null && n.critical) return n;
    const c = s.find((l) => l.critical);
    if (c) return c;
    if (n != null && n.active) return n;
    const o = s.find((l) => l.active);
    if (o) return o;
    if (n) return n;
    if (a.length > 0) {
      const l = s.some((m) => !m.unavailable);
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
    return e;
  }
  _getMetricsText(t) {
    var o, l, m, h;
    const e = [], i = t.temperatureEntity, n = t.humidityEntity, a = i ? this.hass.states[i] : void 0, s = a ? Number(a.state) : NaN;
    if (!Number.isNaN(s)) {
      const u = ((o = a == null ? void 0 : a.attributes) == null ? void 0 : o.unit_of_measurement) || ((m = (l = this.hass.config) == null ? void 0 : l.unit_system) == null ? void 0 : m.temperature) || "°C";
      e.push(`${s.toFixed(1)}${u}`);
    }
    const c = n ? Number((h = this.hass.states[n]) == null ? void 0 : h.state) : NaN;
    return Number.isNaN(c) || e.push(`${Math.round(c)}%`), e.join(" · ");
  }
  render() {
    var at, tt;
    if (!this.hass || !this._config) return d``;
    const t = this._resolveAreaData(), e = this._config.layout === "horizontal", i = this._getStatusVisual(t), n = this._getMetricsText(t), a = this._config.secondary_info, s = t.badges.map((I) => I.entity), c = i.entityId || t.statusEntity || t.temperatureEntity || t.humidityEntity || s[0], o = c ? this.hass.states[c] : void 0, l = a === "last-changed" || a === "last-updated" || a === "none", m = a === "last-changed" || a === "last-updated", h = l ? Gt(o, a, i.label) : i.label, u = a === "none" ? "" : n, p = [
      t.temperatureEntity,
      t.humidityEntity,
      t.statusEntity
    ].filter((I) => !!I), g = p.length > 0 ? p : s, v = g.length > 0 && g.every((I) => {
      const Y = this.hass.states[I];
      return !Y || Y.state === "unavailable";
    }), y = i.color ? Ot(et(i.color, [245, 158, 11]), i.color) : "", w = a === "none" ? "" : [u, h].filter(Boolean).join(" · "), _ = x(this._config.icon_tap_action), $ = this._hasCardAction(), S = i.entityId ? this.hass.states[i.entityId] : void 0, E = (at = i.entityId) == null ? void 0 : at.split(".")[0], O = E === "binary_sensor" || E === "cover" ? ni(String((S == null ? void 0 : S.attributes.device_class) || ""), S == null ? void 0 : S.state) : null, H = (tt = i.entityId) != null && tt.startsWith("lock.") ? oi(S == null ? void 0 : S.state) : O ?? t.icon, z = d`
      <div
        class="icon-circle ${_ ? "interactive" : ""}"
        role=${_ ? "button" : f}
        tabindex=${_ ? "0" : f}
        aria-label=${_ ? `${t.name} icon action` : f}
        style=${y}
        @pointerdown=${_ ? (I) => I.stopPropagation() : f}
        @click=${this._onIconClick}
        @keydown=${_ ? (I) => {
      (I.key === "Enter" || I.key === " ") && (I.preventDefault(), this._onIconClick(I));
    } : f}
      >
        <ha-icon .icon=${H}></ha-icon>
      </div>
    `, W = this._renderBadges(t), A = !!this._config.show_sparkline, D = A ? this._resolveSparkEntityId(this._config, t) : void 0, F = D ? this.hass.states[D] : void 0, G = qt(F);
    let R = "";
    if (A && !G && this._sparkline.points.length >= 2) {
      const I = Math.min(...this._sparkline.points), Y = Math.max(...this._sparkline.points);
      R = I === Y ? "M 0 20 L 200 20" : rs(this._sparkline.points, 200, 40, 5);
    }
    const U = this._resolveSparkColor(F, i.color), Z = A && !!D && !G && this._sparkline.loading && !R;
    return d`
      <div
        class="card ${e ? "horizontal" : ""} ${$ ? "interactive" : ""} ${v ? "unavailable" : ""} ${this._feedback.stateClass}"
        role=${$ ? "button" : f}
        tabindex=${$ ? "0" : f}
        @pointerdown=${this._gesture.onPointerDown}
        @pointermove=${this._gesture.onPointerMove}
        @pointerup=${this._gesture.onPointerUp}
        @pointercancel=${this._gesture.onPointerCancel}
        @click=${this._gesture.onClick}
        @contextmenu=${this._gesture.onContextMenu}
        @keydown=${this._gesture.onKeyDown}
      >
        ${this._feedback.renderConfirm()}
        ${R ? this._renderSparkBg(R, U) : Z ? d`<div class="spark-bg-skeleton mm-shimmer" aria-hidden="true"></div>` : ""}
        ${e ? z : d`<div class="top-row">${z}${W}</div>`}

        <div class="meta">
          <div class="name" title=${t.name}>${t.name}</div>
          ${e ? d`${w ? d`<div class="metrics" title=${w}>${w}</div>` : ""}` : d`
                <div
                  class="metrics ${u ? "" : "empty"}"
                  aria-hidden=${u ? f : "true"}
                >
                  ${u || " "}
                </div>
                ${h ? d`
                      <span
                        class="badge ${i.color && !m ? "" : "muted"}"
                        title=${h}
                        style=${i.color && !m ? `background:color-mix(in srgb, ${i.color} 18%, var(--mm-bg));color:${j(i.color)};box-shadow:0 0 10px ${i.bg};` : ""}
                      >
                        ${h}
                      </span>
                    ` : ""}
              `}
        </div>

        ${e ? W : ""}
        ${e ? d`<div class="chevron">›</div>` : ""}
      </div>
    `;
  }
};
Ti.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, Ti.styles = [
  Et,
  lt`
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
        border-radius: var(--mm-radius-card);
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
          transform var(--mm-dur-fast) var(--mm-ease);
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
        border-radius: var(--mm-radius-card);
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
          border-color var(--mm-dur-glow) var(--mm-ease),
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
        font-size: var(--mm-title-size);
      }
      .metrics {
        font-size: var(--mm-sub-size);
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
let _n = Ti;
const hi = Mt({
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
}), ui = Nt({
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
}), va = [
  "area_id",
  "name",
  "icon",
  "layout",
  "navigation_path",
  "status_entity"
], io = [
  { name: "area_id", selector: { area: {} } },
  { name: "name", selector: { text: {} } },
  P(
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
], ya = [
  P(
    { name: "entity", selector: { entity: {} } },
    { name: "icon", selector: { icon: {} } }
  ),
  P(
    {
      name: "accent",
      selector: { select: { options: Xt, mode: "dropdown" } }
    },
    { name: "show_when_inactive", selector: { boolean: {} } }
  )
], wa = [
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
], no = [
  Q("Sensors & Sparkline", "mdi:chart-line", [
    P(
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
    P(
      { name: "sparkline_hours", selector: { number: { min: 1, max: 72, mode: "box" } } },
      {
        name: "sparkline_color",
        selector: {
          select: {
            options: Xt,
            custom_value: !0,
            mode: "dropdown"
          }
        }
      }
    )
  ]),
  Q("Appearance", "mdi:palette-outline", [
    { name: "include_badges_in_status", selector: { boolean: {} } },
    { name: "active_only_badges", selector: { boolean: {} } },
    { name: "exclude_entities", selector: { entity: { multiple: !0 } } },
    {
      name: "secondary_info",
      selector: {
        select: {
          options: ae,
          mode: "dropdown"
        }
      }
    }
  ]),
  Rt([{ name: "icon_tap_action", selector: { ui_action: {} } }])
], Ci = class Ci extends ht {
  constructor() {
    super(), this._pendingRows = [], this._badgesExpanded = !1;
  }
  setConfig(t) {
    this._config = { ...t };
  }
  _emitConfig(t) {
    this._config = t, Si(this, t);
  }
  _getSavedBadges() {
    var t;
    return (((t = this._config) == null ? void 0 : t.badges) ?? []).map(cs).filter((e) => !!e);
  }
  _emitBadges(t) {
    const e = { ...this._config };
    t.length === 0 ? delete e.badges : e.badges = t.map(Zs), this._emitConfig(e);
  }
  _pickFormData(t) {
    var i;
    const e = {};
    for (const n of t)
      n === "include_badges_in_status" && this._config[n] === void 0 ? e[n] = !0 : n === "show_sparkline" && this._config[n] === void 0 ? e[n] = !1 : n === "active_only_badges" && this._config[n] === void 0 ? e[n] = !!((i = this._config.area_id) != null && i.trim()) : n === "sparkline_hours" && this._config[n] === void 0 ? e[n] = 12 : this._config[n] !== void 0 && (e[n] = this._config[n]);
    return e;
  }
  _handleSectionChanged(t, e) {
    var a, s;
    e.stopPropagation();
    const i = ((a = e.detail) == null ? void 0 : a.value) ?? {}, n = { ...this._config };
    for (const c of t) {
      const o = i[c];
      if (c === "name") {
        const l = typeof o == "string" ? o : "", m = !!((s = typeof i.area_id == "string" ? i.area_id : n.area_id) != null && s.trim());
        !l.trim() && m ? delete n.name : n.name = l;
      } else o == null || o === "" || Array.isArray(o) && o.length === 0 ? delete n[c] : n[c] = o;
    }
    this._emitConfig(n);
  }
  _onSavedBadgeChanged(t, e) {
    var o, l;
    e.stopPropagation();
    const i = ((o = e.detail) == null ? void 0 : o.value) ?? {}, n = typeof i.entity == "string" ? i.entity.trim() : "", a = typeof i.icon == "string" ? i.icon.trim() : "", s = typeof i.accent == "string" ? i.accent.trim() : "", c = this._getSavedBadges();
    if (!n)
      c.splice(t, 1);
    else {
      const m = i.show_when_inactive !== void 0 ? i.show_when_inactive === !0 : ((l = c[t]) == null ? void 0 : l.show_when_inactive) === !0, h = { entity: n };
      a && (h.icon = a), s && (h.accent = s), m && (h.show_when_inactive = !0), c[t] = h;
    }
    this._emitBadges(c);
  }
  _moveSavedBadge(t, e) {
    const i = this._getSavedBadges(), n = t + e;
    if (n < 0 || n >= i.length) return;
    const a = [...i];
    [a[t], a[n]] = [a[n], a[t]], this._emitBadges(a);
  }
  _removeSavedBadge(t) {
    const e = this._getSavedBadges();
    e.splice(t, 1), this._emitBadges(e);
  }
  _onPendingBadgeChanged(t, e) {
    var o;
    e.stopPropagation();
    const i = ((o = e.detail) == null ? void 0 : o.value) ?? {}, n = typeof i.entity == "string" ? i.entity.trim() : "", a = typeof i.icon == "string" ? i.icon.trim() : "", s = typeof i.accent == "string" ? i.accent.trim() : "", c = i.show_when_inactive === !0;
    if (n) {
      const l = this._pendingRows.filter((u, p) => p !== t);
      this._pendingRows = l;
      const m = this._getSavedBadges(), h = { entity: n };
      a && (h.icon = a), s && (h.accent = s), c && (h.show_when_inactive = !0), m.push(h), this._emitBadges(m);
    } else
      this._pendingRows = this._pendingRows.map(
        (l, m) => m === t ? {
          entity: "",
          ...a ? { icon: a } : {},
          ...s ? { accent: s } : {},
          ...c ? { show_when_inactive: !0 } : {}
        } : l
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
          .data=${this._pickFormData(va)}
          .schema=${io}
          .computeLabel=${hi}
          .computeHelper=${ui}
          @value-changed=${(i) => this._handleSectionChanged(va, i)}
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
                    Choose an entity, optional custom icon, accent color, and visibility override for each mini badge.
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
        accent: i.accent ?? "",
        show_when_inactive: i.show_when_inactive === !0
      }}
                          .schema=${ya}
                          .computeLabel=${hi}
                          .computeHelper=${ui}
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
        accent: i.accent ?? "",
        show_when_inactive: i.show_when_inactive === !0
      }}
                          .schema=${ya}
                          .computeLabel=${hi}
                          .computeHelper=${ui}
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
          .data=${this._pickFormData(wa)}
          .schema=${no}
          .computeLabel=${hi}
          .computeHelper=${ui}
          @value-changed=${(i) => this._handleSectionChanged(wa, i)}
        ></ha-form>
      </div>
    `;
  }
};
Ci.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _pendingRows: { state: !0 },
  _badgesExpanded: { state: !0 }
}, Ci.styles = lt`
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
let bn = Ci;
xt("matte-room-card-editor", bn);
xt("matte-room-card", _n);
const li = lt`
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
`, ls = lt`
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
    border-radius: var(--mm-radius-pill);
    background: var(--mm-track);
    transition: background var(--mm-dur) var(--mm-ease);
  }
  .slider-fill {
    position: absolute;
    inset: 0 auto 0 0;
    border-radius: var(--mm-radius-pill);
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
`, Ce = lt`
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
`, be = lt`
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
  .schedule-sub-badge {
    appearance: none;
    background: transparent;
    border: none;
    padding: 0;
    margin: 0;
    font-family: inherit;
    font-size: inherit;
    font-weight: 600;
    line-height: inherit;
    font-variant-numeric: tabular-nums;
    text-transform: none;
    color: var(--mm-accent, #38bdf8);
    --mdc-icon-size: 13px;
    display: inline-flex;
    align-items: center;
    gap: 3px;
    vertical-align: baseline;
    cursor: pointer;
    transition: opacity var(--mm-dur-fast) var(--mm-ease);
  }
  .schedule-sub-badge ha-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: var(--mdc-icon-size, 13px);
    height: var(--mdc-icon-size, 13px);
    line-height: 1;
    flex-shrink: 0;
  }
  .schedule-sub-badge:hover:not(:disabled) {
    opacity: 0.8;
  }
  .schedule-sub-badge:disabled {
    opacity: 0.5;
    cursor: default;
  }
  .schedule-sub-badge:focus-visible {
    outline: none;
    border-radius: 4px;
    box-shadow: var(--mm-focus-ring);
  }
  .schedule-sub-dot {
    color: var(--mm-subtle);
    font-weight: 400;
    margin: 0 3px 0 4px;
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
    border-radius: var(--mm-radius-btn);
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
    border-radius: var(--mm-radius-btn);
    transition: background var(--mm-dur-fast) var(--mm-ease);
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
    transition:
      color var(--mm-dur-fast) var(--mm-ease),
      background var(--mm-dur-fast) var(--mm-ease),
      border-color var(--mm-dur-fast) var(--mm-ease);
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
    border-radius: var(--mm-radius-btn);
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
  .schedule-form-input:focus-visible,
  .schedule-form-select:focus-visible {
    outline: none;
    box-shadow: var(--mm-focus-ring);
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
`, ao = [15, 30, 60, 120];
function xa(r) {
  if (typeof r != "string") return;
  const t = r.trim();
  return t.length > 0 ? t : void 0;
}
function ds(r, t) {
  return !!(t && (r != null && r.states) && Object.prototype.hasOwnProperty.call(r.states, t) && r.states[t]);
}
function ee(r) {
  const t = r.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") || "entity", e = `matte_schedule_${t}`;
  return {
    slug: t,
    timerId: e,
    timerEntityId: `timer.${e}`,
    automationId: `matte_schedule_${t}`
  };
}
function $a(r) {
  var t;
  return !!(r && typeof r.callApi == "function" && typeof r.callWS == "function" && ((t = r.user) == null ? void 0 : t.is_admin) !== !1);
}
function ka(r, t, e) {
  if (!r || typeof r != "string") return !0;
  const i = r.trim().match(/^(\d+)\.(\d+)/);
  if (!i) return !0;
  const n = Number(i[1]), a = Number(i[2]);
  return n > t || n === t && a >= e;
}
function so(r) {
  const t = (r || "").trim();
  if (t)
    return t.includes(".") ? t : `notify.${t}`;
}
function ms(r) {
  const { targetEntityId: t, aliasName: e, message: i, notifyService: n } = r, a = t.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, ""), s = `Matte Schedule Failed: ${e || t}`, c = [
    {
      action: "persistent_notification.create",
      data: {
        title: s,
        message: i,
        notification_id: `matte_schedule_error_${a}`
      }
    }
  ], o = so(n);
  return o && c.push({
    action: o,
    data: { title: s, message: i }
  }), c;
}
async function oo(r, t) {
  const e = ms(t);
  for (const i of e) {
    const [n, a] = i.action.split(".");
    if (!(!n || !a))
      try {
        await r.callService(n, a, i.data || {});
      } catch {
      }
  }
}
function ro(r) {
  const {
    timerEntityId: t,
    targetEntityId: e,
    aliasName: i,
    actionLabel: n,
    notifyService: a,
    steps: s,
    haVersion: c
  } = r, o = ka(c, 2026, 5), l = ka(c, 2024, 10), m = o ? {
    trigger: "timer.finished",
    target: { entity_id: t }
  } : l ? {
    trigger: "event",
    event_type: "timer.finished",
    event_data: { entity_id: t }
  } : {
    platform: "event",
    event_type: "timer.finished",
    event_data: { entity_id: t }
  }, h = s.map((v) => {
    const y = {
      action: v.action,
      continue_on_error: !0
    };
    return v.target && Object.keys(v.target).length > 0 && (y.target = v.target), v.data && Object.keys(v.data).length > 0 && (y.data = v.data), y;
  }), u = n ? `Could not run scheduled action "${n}" because ${e} is unavailable.` : `Could not run scheduled action because ${e} is unavailable.`, p = [
    {
      if: [
        {
          condition: "template",
          value_template: `{{ states('${e}') in ['unavailable', 'unknown'] }}`
        }
      ],
      then: ms({
        targetEntityId: e,
        aliasName: i,
        message: u,
        notifyService: a
      }),
      else: h
    }
  ], g = {
    alias: `Matte Schedule: ${i || e}`,
    description: `Managed by Matte Minimal Cards for ${e}`,
    mode: "restart"
  };
  return l ? {
    ...g,
    triggers: [m],
    conditions: [],
    actions: p
  } : {
    ...g,
    trigger: [m],
    condition: [],
    action: p
  };
}
async function co(r, t) {
  const { timerId: e, timerEntityId: i } = ee(t);
  if (ds(r, i))
    return i;
  try {
    const a = await r.callWS({ type: "timer/list" });
    if (Array.isArray(a) && a.some((s) => (s == null ? void 0 : s.id) === e))
      return i;
  } catch {
  }
  const n = await r.callWS({
    type: "timer/create",
    name: e,
    icon: "mdi:timer-outline",
    restore: !0
  });
  return n != null && n.id ? `timer.${n.id}` : i;
}
async function lo(r, t) {
  for (const e of t) {
    const i = e.action.indexOf(".");
    if (i <= 0) continue;
    const n = e.action.slice(0, i), a = e.action.slice(i + 1);
    await r.callService(n, a, e.data ?? {}, e.target);
  }
}
function mo(r) {
  const t = Number.isFinite(r) ? r : 0, e = Math.max(1, Math.round(t * 60)), i = Math.floor(e / 3600), n = Math.floor(e % 3600 / 60), a = e % 60;
  return [i, n, a].map((s) => String(s).padStart(2, "0")).join(":");
}
function ho(r) {
  return r.replace(/_/g, " ").replace(/\b\w/g, (t) => t.toUpperCase());
}
function on(r) {
  var e;
  if (!r || r.state !== "active") return null;
  const t = (e = r.attributes) == null ? void 0 : e.finishes_at;
  if (typeof t == "string" && t) {
    const i = Date.parse(t);
    if (!Number.isNaN(i)) {
      const n = i - Date.now();
      return n > 0 ? Wn(n) : "0s";
    }
  }
  return "active";
}
class ve {
  constructor(t) {
    this._host = t, this.open = !1, this.minutes = 30, this.action = "turn_off", this.mode = "", this.level = 100, this.temperature = 21, this.active = null, this._timeoutId = null, this._tickId = null, this._haTimerActive = !1, this._inDialogSubmit = !1, this._dialogSubmitPromise = void 0, this.cancelActive = (e, i, n) => {
      const a = this._resolveActiveHaTimerId(e, i), s = a && on(e.states[a]) ? a : null;
      if (s) {
        if (n)
          n.callService(e, "timer", "cancel", {}, "warning", {
            entity_id: s
          });
        else
          try {
            const c = e.callService(
              "timer",
              "cancel",
              {},
              { entity_id: s }
            );
            c && typeof c.catch == "function" && c.catch(() => this._host.requestUpdate());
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
  _resolveActiveHaTimerId(t, e) {
    const i = xa(e);
    if (!i) return null;
    const { timerEntityId: n } = ee(i);
    return ds(t, n) ? n : null;
  }
  /** Keeps a 1s UI tick interval running while an HA timer or local browser timer is active and the host is connected. */
  syncHaTimer(t, e) {
    const i = this._resolveActiveHaTimerId(t, e), n = !!(i && on(t.states[i]));
    this._haTimerActive = n, (n || !!this.active) && this._host.isConnected ? this._tickId === null && (this._tickId = window.setInterval(() => {
      !this._haTimerActive && (!this.active || Date.now() >= this.active.expiresAt) && this._tickId !== null && (window.clearInterval(this._tickId), this._tickId = null), this._host.requestUpdate();
    }, 1e3)) : this._tickId !== null && (window.clearInterval(this._tickId), this._tickId = null);
  }
  /** Returns remaining countdown from the auto-managed HA timer entity when active, else from the local browser timer. */
  getRemaining(t, e) {
    const i = this._resolveActiveHaTimerId(t, e);
    if (i) {
      const n = on(t.states[i]);
      if (n) return n;
    }
    return this.active ? Wn(this.active.expiresAt - Date.now()) : null;
  }
  /**
   * Schedules a delayed action using Home Assistant's built-in backend (`timer/create` + `config/automation/config` + `timer.start`)
   * when supported, gracefully falling back to the in-browser timer if unavailable or unauthorized.
   */
  scheduleWithBackend(t) {
    const {
      hass: e,
      targetEntityId: i,
      aliasName: n,
      notifyService: a,
      minutes: s,
      label: c,
      steps: o,
      feedback: l,
      onSuccess: m
    } = t;
    this.clear();
    const h = Math.min(480, Math.max(1, Math.round(Number(s)) || 30)), u = mo(h), p = async () => {
      try {
        await lo(e, o);
      } catch (v) {
        const y = v instanceof Error ? v.message : String(v || "Unknown error");
        throw await oo(e, {
          targetEntityId: i,
          aliasName: n,
          message: `Could not run scheduled action "${c}" on ${i}: ${y}`,
          notifyService: a
        }), v;
      }
    };
    if (!$a(e)) {
      this.scheduleDelayed(
        h,
        c,
        l,
        p,
        m
      );
      return;
    }
    const g = async () => {
      var _, $, S;
      let v;
      const { automationId: y } = ee(i);
      try {
        v = await co(e, i);
        const E = ro({
          automationId: y,
          timerEntityId: v,
          targetEntityId: i,
          aliasName: n,
          actionLabel: c,
          notifyService: a,
          steps: o,
          haVersion: (_ = e.config) == null ? void 0 : _.version
        });
        await e.callApi("POST", `config/automation/config/${y}`, E);
      } catch {
        this.scheduleDelayed(
          h,
          c,
          l,
          p,
          m
        );
        return;
      }
      const w = `automation.${y}`;
      ((S = ($ = e.states) == null ? void 0 : $[w]) == null ? void 0 : S.state) === "off" && await e.callService("automation", "turn_on", {}, { entity_id: w }), await e.callService("timer", "start", { duration: u }, { entity_id: v }), this.closeDialog(), m == null || m();
    };
    if (this._inDialogSubmit) {
      this._dialogSubmitPromise = g();
      return;
    }
    l.run(g);
  }
  scheduleDelayed(t, e, i, n, a) {
    this.clear();
    const c = Math.min(480, Math.max(1, Math.round(Number(t)) || 30)) * 6e4;
    this.active = {
      expiresAt: Date.now() + c,
      label: e
    }, this._timeoutId = window.setTimeout(() => {
      this.clear(), i.run(n), this._host.requestUpdate();
    }, c), this._tickId = window.setInterval(() => {
      !this._haTimerActive && (!this.active || Date.now() >= this.active.expiresAt) && this._tickId !== null && (window.clearInterval(this._tickId), this._tickId = null), this._host.requestUpdate();
    }, 1e3), this.closeDialog(), a == null || a();
  }
  renderButton(t) {
    if (this.getRemaining(t.hass, t.targetEntityId)) return f;
    const i = t.title || "Schedule action";
    return d`
      <button
        type="button"
        class="schedule-btn"
        ?disabled=${!!t.disabled}
        aria-label=${i}
        title=${i}
        @pointerdown=${(n) => n.stopPropagation()}
        @pointerup=${(n) => n.stopPropagation()}
        @contextmenu=${(n) => n.stopPropagation()}
        @keydown=${(n) => n.stopPropagation()}
        @click=${(n) => {
      n.stopPropagation(), t.disabled || t.onOpen();
    }}
      >
        <ha-icon .icon=${"mdi:timer-outline"}></ha-icon>
      </button>
    `;
  }
  renderSubtitleBadge(t) {
    const e = this.getRemaining(t.hass, t.targetEntityId);
    if (!e) return f;
    const i = e === "active" ? "Timer active" : `Timer active (${ii(e)})`, n = t.hasPrefix !== !1;
    return d`<button
      type="button"
      class="schedule-sub-badge"
      ?disabled=${!!t.disabled}
      aria-label=${i}
      title=${i}
      @pointerdown=${(a) => a.stopPropagation()}
      @pointerup=${(a) => a.stopPropagation()}
      @contextmenu=${(a) => a.stopPropagation()}
      @keydown=${(a) => a.stopPropagation()}
      @click=${(a) => {
      a.stopPropagation(), t.disabled || t.onOpen();
    }}
    >${n ? d`<span class="schedule-sub-dot" aria-hidden="true">·</span>` : f}<ha-icon .icon=${"mdi:timer-outline"}></ha-icon><span>${e}</span></button>`;
  }
  renderDialog(t) {
    var y;
    if (!this.open) return f;
    const e = xa(t.targetEntityId) || ((y = t.entity) == null ? void 0 : y.entity_id), i = !!(e && $a(t.hass)), n = t.actions || [], a = t.modes || [], s = !!t.levelLabel && (!t.showLevelForActions || t.showLevelForActions.includes(this.action)), c = !!t.modeLabel && a.length > 0 && (!t.showModeForActions || t.showModeForActions.includes(this.action)), o = !!t.tempLabel && (!t.showTempForActions || t.showTempForActions.includes(this.action)), l = this.getRemaining(t.hass, e), m = t.title || "Schedule Action", h = () => {
      var w;
      this.closeDialog(), (w = t.onClose) == null || w.call(t);
    }, u = (w) => {
      const _ = w.currentTarget;
      _.dataset.selectAll = "1", _.select();
    }, p = (w) => {
      const _ = w.currentTarget;
      _.dataset.selectAll === "1" && (delete _.dataset.selectAll, w.preventDefault());
    }, g = i ? "ha-backend" : "browser", v = i ? "Synced via Home Assistant timer & automation (persists across reloads & devices)." : "Countdown runs in this browser tab only. Sign in with an admin account for persistent cross-device countdowns.";
    return d`
      <div
        class="schedule-dialog-overlay"
        @pointerdown=${(w) => w.stopPropagation()}
        @click=${(w) => {
      w.stopPropagation(), h();
    }}
      >
        <div
          class="schedule-dialog"
          role="dialog"
          aria-modal="true"
          aria-label=${m}
          @click=${(w) => w.stopPropagation()}
          @keydown=${(w) => {
      w.stopPropagation(), w.key === "Escape" && h();
    }}
        >
          <div class="schedule-dialog-header">
            <h2 class="schedule-dialog-title">${m}</h2>
            <button
              type="button"
              class="schedule-dialog-close"
              aria-label="Close"
              @click=${h}
            >
              <ha-icon .icon=${"mdi:close"}></ha-icon>
            </button>
          </div>

          ${l ? d`
                <div class="schedule-active-banner" role="status">
                  <span>
                    ${l === "active" ? "Timer active" : `Timer active · ${ii(l)}`}
                  </span>
                  <button
                    type="button"
                    class="schedule-cancel-link"
                    @click=${() => this.cancelActive(
      t.hass,
      e,
      t.feedback
    )}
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
              @focus=${u}
              @mouseup=${p}
              @input=${(w) => {
      const _ = w.target.value;
      if (_.trim() === "") return;
      const $ = parseFloat(_);
      Number.isNaN($) || (this.minutes = $, this._host.requestUpdate());
    }}
              @blur=${(w) => {
      const _ = w.currentTarget;
      delete _.dataset.selectAll;
      const $ = parseFloat(_.value);
      Number.isNaN($) && (_.value = String(this.minutes));
    }}
              min="1"
              max="480"
            />
            <div class="schedule-presets">
              ${ao.map(
      (w) => d`
                  <button
                    type="button"
                    class="schedule-preset-btn ${this.minutes === w ? "active" : ""}"
                    @click=${() => {
        this.minutes = w, this._host.requestUpdate();
      }}
                  >
                    ${w >= 60 ? `${w / 60}h` : `${w}m`}
                  </button>
                `
    )}
            </div>
          </div>

          ${n.length > 0 ? d`
                <div class="schedule-form-group">
                  <label class="schedule-form-label">${t.actionLabel || "Action"}</label>
                  <select
                    class="schedule-form-select"
                    name="schedule_action"
                    @change=${(w) => {
      this.action = w.target.value, this._host.requestUpdate();
    }}
                  >
                    ${n.map(
      (w) => d`
                        <option value=${w.value} .selected=${this.action === w.value}>
                          ${w.label}
                        </option>
                      `
    )}
                  </select>
                </div>
              ` : f}

          ${c ? d`
                <div class="schedule-form-group">
                  <label class="schedule-form-label">${t.modeLabel}</label>
                  <select
                    class="schedule-form-select"
                    name="schedule_mode"
                    @change=${(w) => {
      this.mode = w.target.value, this._host.requestUpdate();
    }}
                  >
                    ${a.map(
      (w) => d`
                        <option value=${w} .selected=${this.mode === w}>
                          ${ho(w)}
                        </option>
                      `
    )}
                  </select>
                </div>
              ` : f}

          ${o ? d`
                <div class="schedule-form-group">
                  <label class="schedule-form-label">${t.tempLabel}</label>
                  <input
                    type="number"
                    class="schedule-form-input"
                    name="schedule_temperature"
                    .value=${String(this.temperature)}
                    @focus=${u}
                    @mouseup=${p}
                    @input=${(w) => {
      const _ = w.target.value;
      if (_.trim() === "") return;
      const $ = parseFloat(_);
      Number.isNaN($) || (this.temperature = $, this._host.requestUpdate());
    }}
                    @blur=${(w) => {
      const _ = w.currentTarget;
      delete _.dataset.selectAll;
      const $ = parseFloat(_.value);
      Number.isNaN($) && (_.value = String(this.temperature));
    }}
                    min=${t.tempMin ?? 16}
                    max=${t.tempMax ?? 30}
                    step=${t.tempStep ?? 0.5}
                  />
                </div>
              ` : f}

          ${s ? d`
                <div class="schedule-form-group">
                  <label class="schedule-form-label">${t.levelLabel}</label>
                  <input
                    type="number"
                    class="schedule-form-input"
                    name="schedule_level"
                    .value=${String(this.level)}
                    @focus=${u}
                    @mouseup=${p}
                    @input=${(w) => {
      const _ = w.target.value;
      if (_.trim() === "") return;
      const $ = parseFloat(_);
      Number.isNaN($) || (this.level = $, this._host.requestUpdate());
    }}
                    @blur=${(w) => {
      const _ = w.currentTarget;
      delete _.dataset.selectAll;
      const $ = parseFloat(_.value);
      Number.isNaN($) && (_.value = String(this.level));
    }}
                    min=${t.levelMin ?? 0}
                    max=${t.levelMax ?? 100}
                    step=${t.levelStep ?? 1}
                  />
                </div>
              ` : f}

          <div class="schedule-form-hint" data-timer-mode=${g}>
            ${v}
          </div>

          <div class="action-buttons">
            <button
              type="button"
              class="schedule-btn-primary"
              ?disabled=${t.feedback.isInFlight}
              @click=${() => {
      if (!t.feedback.isInFlight) {
        this._inDialogSubmit = !0, this._dialogSubmitPromise = void 0;
        try {
          const w = t.onSubmit({
            minutes: Math.min(480, Math.max(1, Math.round(Number(this.minutes)) || 30)),
            action: this.action,
            mode: this.mode,
            level: this.level,
            temperature: this.temperature
          });
          t.feedback.track(this._dialogSubmitPromise ?? w);
        } catch {
          t.feedback.triggerError();
        } finally {
          this._inDialogSubmit = !1, this._dialogSubmitPromise = void 0;
        }
      }
    }}
            >
              Schedule Action
            </button>
            <button
              type="button"
              class="schedule-btn-secondary"
              @click=${h}
            >
              Close
            </button>
          </div>

          ${t.feedback.error ? d`<div class="schedule-error" role="alert">Failed to schedule action</div>` : f}
        </div>
      </div>
    `;
  }
}
function uo(r) {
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
function po(r, t) {
  var n;
  const e = Number((n = t.attributes) == null ? void 0 : n.supported_features) || 0;
  if (r === "lock") {
    const a = [
      { value: "lock", label: "Lock" },
      { value: "unlock", label: "Unlock" }
    ];
    return e & 1 && a.push({ value: "open", label: "Open" }), {
      actions: a,
      defaultAction: t.state === "locked" ? "unlock" : "lock",
      resolveStep: (s, c) => {
        const o = s === "unlock" || s === "open" ? s : "lock";
        return {
          label: o === "unlock" ? "Unlock" : o === "open" ? "Open" : "Lock",
          step: { action: `lock.${o}`, target: { entity_id: c } }
        };
      }
    };
  }
  if (r === "valve") {
    const a = t.state === "open" || t.state === "opening";
    return {
      actions: [
        { value: "close_valve", label: "Close" },
        { value: "open_valve", label: "Open" },
        { value: "toggle", label: "Toggle" }
      ],
      defaultAction: a ? "close_valve" : "open_valve",
      resolveStep: (s, c) => {
        const o = s === "open_valve" || s === "toggle" ? s : "close_valve";
        return {
          label: o === "open_valve" ? "Open" : o === "toggle" ? "Toggle" : "Close",
          step: { action: `valve.${o}`, target: { entity_id: c } }
        };
      }
    };
  }
  if (r === "cover") {
    const a = t.state === "open" || t.state === "opening";
    return {
      actions: [
        { value: "close_cover", label: "Close" },
        { value: "open_cover", label: "Open" },
        { value: "toggle", label: "Toggle" }
      ],
      defaultAction: a ? "close_cover" : "open_cover",
      resolveStep: (s, c) => {
        const o = s === "open_cover" || s === "toggle" ? s : "close_cover";
        return {
          label: o === "open_cover" ? "Open" : o === "toggle" ? "Toggle" : "Close",
          step: { action: `cover.${o}`, target: { entity_id: c } }
        };
      }
    };
  }
  const i = t.state !== "off" && t.state !== "idle" && t.state !== "standby" && t.state !== "unavailable" && t.state !== "unknown";
  return {
    actions: [
      { value: "turn_off", label: "Turn Off" },
      { value: "turn_on", label: "Turn On" },
      { value: "toggle", label: "Toggle" }
    ],
    defaultAction: i ? "turn_off" : "turn_on",
    resolveStep: (a, s) => {
      const c = a === "turn_on" || a === "toggle" ? a : "turn_off";
      return {
        label: c === "turn_on" ? "Turn on" : c === "toggle" ? "Toggle" : "Turn off",
        step: {
          action: `homeassistant.${c}`,
          target: { entity_id: s }
        }
      };
    }
  };
}
const fo = /* @__PURE__ */ new Set([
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
]), go = /* @__PURE__ */ new Set([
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
]), Ai = class Ai extends ht {
  constructor() {
    super(...arguments), this._ticker = new ie(this), this._sparkline = new os(this), this._feedback = new Pt(this), this._schedule = new ve(this), this._optimistic = new Oe(this), this._gesture = new At({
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
      hasTap: () => x(this._effectiveTapAction()),
      hasHold: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    });
  }
  _resolveActiveTarget() {
    var n, a, s, c, o, l, m;
    const t = ((n = this._config) == null ? void 0 : n.entity) ?? "", e = (s = (a = this.hass) == null ? void 0 : a.states) == null ? void 0 : s[t];
    if (!qt(e))
      return { entityId: t, entity: e, mainEntity: e };
    const i = (o = (c = this._config) == null ? void 0 : c.fallback_entity) == null ? void 0 : o.trim();
    if (i) {
      const h = (m = (l = this.hass) == null ? void 0 : l.states) == null ? void 0 : m[i];
      if (!qt(h))
        return { entityId: i, entity: h, mainEntity: e };
    }
    return { entityId: t, entity: e, mainEntity: e };
  }
  _isEntityUnavailable() {
    return qt(this._resolveActiveTarget().entity);
  }
  _effectiveTapAction() {
    if (!this._config) return;
    if (this._config.tap_action !== void 0) return this._config.tap_action;
    const { entityId: t, entity: e } = this._resolveActiveTarget();
    if (qt(e)) return { action: "more-info" };
    const i = t.split(".")[0];
    if (fo.has(i))
      return { action: "toggle" };
  }
  _executeTileAction(t) {
    if (!this.hass || !this._config || !x(t)) return;
    const { entityId: e, entity: i } = this._resolveActiveTarget(), n = e.split(".")[0], a = n === "lock" ? "medium" : "light", s = (t == null ? void 0 : t.entity) || e;
    if (!((t == null ? void 0 : t.action) === "toggle" && s === e && !qt(i) && go.has(n))) {
      N(this, this.hass, t, e, a, this._feedback.actionCallbacks);
      return;
    }
    const o = !!i && ["on", "playing", "unlocked", "open"].includes(i.state), l = !(this._optimistic.value ?? o), m = {
      onConfirm: (h, u) => {
        this._feedback.requestConfirm(h, () => {
          this._optimistic.set(l, i), u();
        });
      },
      onServiceResult: (h) => {
        h && typeof h.catch == "function" && h.catch(() => {
          this._optimistic.rollback();
        }), this._feedback.track(h);
      },
      onError: () => {
        this._optimistic.rollback(), this._feedback.triggerError();
      }
    };
    t != null && t.confirmation || this._optimistic.set(l, i), N(this, this.hass, t, e, a, m);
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
    var e;
    t.has("hass") && ((e = this._config) != null && e.entity) && this._optimistic.reconcile(this._resolveActiveTarget().entity);
  }
  shouldUpdate(t) {
    var n, a, s;
    const e = (n = this._config) == null ? void 0 : n.entity, i = ((s = (a = this._config) == null ? void 0 : a.fallback_entity) == null ? void 0 : s.trim()) || void 0;
    return ne(t, this.hass, [
      e,
      i,
      e ? ee(e).timerEntityId : void 0,
      i ? ee(i).timerEntityId : void 0
    ]);
  }
  updated() {
    this._schedule.syncSelects(this.shadowRoot);
    const { entityId: t } = this._resolveActiveTarget();
    this._schedule.syncHaTimer(this.hass, t), !(!this.hass || !this._config || !this._config.show_sparkline) && this._sparkline.maybeFetch(
      this.hass,
      t,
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
        { name: "fallback_entity", selector: { entity: {} } },
        P(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Q("Sparkline", "mdi:chart-line", [
          { name: "show_sparkline", selector: { boolean: {} } },
          P(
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
        Q("Appearance", "mdi:palette-outline", [
          P(
            {
              name: "accent",
              selector: {
                select: {
                  options: Xt,
                  mode: "dropdown"
                }
              }
            },
            { name: "auto_color", selector: { boolean: {} } }
          ),
          P(
            {
              name: "secondary_info",
              selector: {
                select: {
                  options: ae,
                  mode: "dropdown"
                }
              }
            },
            { name: "show_schedule", selector: { boolean: {} } }
          )
        ]),
        Rt()
      ],
      computeLabel: Mt({
        fallback_entity: "Fallback Entity",
        sparkline_layout: "Sparkline Layout",
        show_schedule: "Show Schedule Button"
      }),
      computeHelper: Nt({
        fallback_entity: "Optional entity used when the main entity is unavailable or unknown.",
        show_sparkline: "Displays a subtle history curve for numeric sensors.",
        sparkline_layout: "Right automatically falls back to Background on narrow tiles.",
        sparkline_hours: "History lookback window (1–72 hours)."
      })
    };
  }
  _renderSparkSvg(t, e, i) {
    const n = i === "background", a = `${t} L 200 40 L 0 40 Z`, s = n ? "0.24" : "0.28", c = n ? "1.75" : "1.9", o = n ? "0.52" : "0.92", l = n ? "" : `filter:drop-shadow(0 0 4px color-mix(in srgb, ${e} 45%, transparent));`;
    return d`
      <svg viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true">
        ${Qe`
          <defs>
            <linearGradient id="mm-spark-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="${e}" stop-opacity="${s}"></stop>
              <stop offset="100%" stop-color="${e}" stop-opacity="0.02"></stop>
            </linearGradient>
          </defs>
          <path class="spark-area" d=${a} fill="url(#mm-spark-grad)"></path>
          <path
            class="spark-line"
            d=${t}
            fill="none"
            stroke=${e}
            stroke-width=${c}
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
    const { entityId: t, entity: e, mainEntity: i } = this._resolveActiveTarget();
    if (!e) return Yt(this._config.entity);
    const n = t.split(".")[0], a = qt(e), s = !a && ["on", "playing", "unlocked", "open"].includes(e.state), c = a ? !1 : this._optimistic.value ?? s, o = this._optimistic.value === null ? e.state : n === "lock" ? c ? "unlocked" : "locked" : n === "cover" ? c ? "open" : "closed" : c ? "on" : "off", l = n === "lock" && this._config.auto_color !== !1 ? ri(o) : this._config.accent || "amber", m = k[l] || k.amber, h = a ? !1 : n === "lock" ? !0 : c, u = n === "sensor" && !a ? ci(
      e,
      this._config.thresholds,
      this._config.auto_color !== !1
    ) : null, p = (u == null ? void 0 : u.level) === "warning" || (u == null ? void 0 : u.level) === "critical", g = c ? fa(et(m.hex, [245, 158, 11]), m.hex) : u && p ? fa(et(u.hex, [245, 158, 11]), u.hex) : "", v = u ? Ot(et(u.hex, [245, 158, 11]), u.hex) : h ? Ot(et(m.hex, [56, 189, 248]), m.hex) : "", y = !!this._config.show_sparkline, w = this._config.sparkline_layout || "background", _ = y && w === "bottom", $ = y && w === "background", S = y && w === "right", E = y && !a && this._sparkline.points.length >= 2 ? rs(this._sparkline.points, 200, 40, 5) : "", O = u ? u.hex : m.hex, H = y && this._sparkline.loading && !a && !E, z = e.attributes.unit_of_measurement || "", W = a ? "Unavailable" : n === "scene" ? "Activate" : z ? `${o}${z}` : o, A = this._config.secondary_info, D = Gt(e, A, W), F = A === "last-changed" || A === "last-updated", G = this._config.name || (i == null ? void 0 : i.attributes.friendly_name) || e.attributes.friendly_name || this._config.entity, R = x(this._effectiveTapAction()) || x(this._config.hold_action) || x(this._config.double_tap_action), U = this._config.show_schedule && uo(n) ? po(n, e) : null, Z = U ? this._schedule.renderSubtitleBadge({
      disabled: a,
      hass: this.hass,
      targetEntityId: t,
      hasPrefix: !!D,
      onOpen: () => this._schedule.openDialog({
        minutes: 30,
        action: U.defaultAction
      })
    }) : f, at = Te(
      t,
      o,
      this._config.icon || e.attributes.icon,
      "mdi:lightbulb",
      String(e.attributes.device_class || "")
    ), tt = d`
      <div class="icon-circle" style=${v}>
        <ha-icon .icon=${at}></ha-icon>
      </div>
      <div class="text">
        <div class="name" title=${G}>${G}</div>
        ${D || Z !== f ? d`<div
              class="state"
              title=${D || ""}
              style=${`${c ? `color:${j(m.hex)};` : ""}${F ? "text-transform:none;" : ""}`}
            >
              ${D}${Z}
            </div>` : ""}
      </div>
    `;
    return d`
      <div
        class="tile ${_ ? "spark-bottom" : ""} ${S ? "spark-right" : ""} ${R ? "interactive" : ""} ${a ? "unavailable" : ""} ${this._feedback.stateClass}"
        role=${R ? "button" : f}
        tabindex=${R ? "0" : f}
        aria-label=${`${G}: ${D || W}`}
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
        ${_ ? d`
              <div class="tile-header">${tt}</div>
              ${E ? d`<div class="spark-bottom-wrap">
                    ${this._renderSparkSvg(E, O, "bottom")}
                  </div>` : H ? d`<div class="spark-bottom-skeleton mm-shimmer" aria-hidden="true"></div>` : ""}
            ` : d`
              ${$ ? E ? d`<div class="spark-bg">
                      ${this._renderSparkSvg(E, O, "background")}
                    </div>` : H ? d`<div class="spark-bg-skeleton mm-shimmer" aria-hidden="true"></div>` : "" : ""}
              ${tt}
              ${S ? E ? d`<div class="spark-inline">
                      ${this._renderSparkSvg(E, O, "right")}
                    </div>` : H ? d`<div class="spark-inline-skeleton mm-shimmer" aria-hidden="true"></div>` : "" : ""}
            `}
        ${U ? this._schedule.renderButton({
      disabled: a,
      hass: this.hass,
      targetEntityId: t,
      feedback: this._feedback,
      onOpen: () => this._schedule.openDialog({
        minutes: 30,
        action: U.defaultAction
      })
    }) : f}
      </div>
      ${U ? this._schedule.renderDialog({
      hass: this.hass,
      entity: e,
      feedback: this._feedback,
      targetEntityId: t,
      title: `Schedule ${G}`,
      actions: U.actions,
      onSubmit: ({ minutes: I, action: Y }) => {
        const { label: pt, step: dt } = U.resolveStep(
          Y,
          t
        );
        this._schedule.scheduleWithBackend({
          hass: this.hass,
          targetEntityId: t,
          aliasName: G,
          notifyService: this._config.schedule_notify_service,
          minutes: I,
          label: pt,
          feedback: this._feedback,
          steps: [dt]
        });
      }
    }) : f}
    `;
  }
};
Ai.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, Ai.styles = [
  Et,
  be,
  lt`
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
        border-radius: var(--mm-radius-card);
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
          transform var(--mm-dur-fast) var(--mm-ease);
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
          border-color var(--mm-dur-glow) var(--mm-ease),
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
        transition: color var(--mm-dur) var(--mm-ease);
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
let vn = Ai;
xt("matte-control-tile", vn);
const rn = /* @__PURE__ */ new Set([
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
]), Sa = /* @__PURE__ */ new Set([
  "light",
  "switch",
  "fan",
  "input_boolean",
  "climate",
  "water_heater",
  "media_player",
  "siren",
  "humidifier"
]), _o = /* @__PURE__ */ new Set([
  "on",
  "running",
  "active",
  "heating",
  "cooling",
  "open",
  "detected"
]);
function hs(r) {
  const t = r.trim();
  if (!t) return "Unknown";
  const e = t.toLowerCase();
  if (e === "home") return "Home";
  if (e === "not_home") return "Away";
  if (e === "unknown") return "Unknown";
  const i = t.replace(/_/g, " ");
  return i.charAt(0).toUpperCase() + i.slice(1);
}
function _e(r) {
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
      if (_o.has(t)) return !0;
      const i = Number(t);
      return !Number.isNaN(i) && i > 0;
    }
    default:
      return t === "on" || t === "active" || t === "open" || t === "running";
  }
}
function us(r, t = k.blue.hex) {
  if (r) {
    const e = r.trim().toLowerCase();
    return e in k ? k[e].hex : X(et(r, et(t, [96, 165, 250])));
  }
  return t;
}
function kt(r) {
  var a, s;
  const t = r.entity_id.split(".")[0], e = String(r.state ?? "").trim().toLowerCase(), i = String(((a = r.attributes) == null ? void 0 : a.device_class) ?? "").toLowerCase(), n = String(((s = r.attributes) == null ? void 0 : s.hvac_action) ?? "").toLowerCase();
  return t === "lock" ? k[ri(e)].hex : t === "binary_sensor" && (Xi.has(i) || i === "battery") || t === "alarm_control_panel" && e === "triggered" || t === "vacuum" && e === "error" ? k.red.hex : t === "light" || t === "climate" && (e === "heat" || n === "heating") || t === "binary_sensor" && Zn.has(i) || t === "alarm_control_panel" ? k.amber.hex : t === "water_heater" || t === "fan" || t === "cover" || t === "vacuum" || t === "binary_sensor" && (Jn.has(i) || i === "running") ? k.cyan.hex : t === "person" && e === "home" ? k.green.hex : k.blue.hex;
}
function yn(r) {
  const t = et(r, [96, 165, 250]);
  return `background:color-mix(in srgb, ${r} 16%, var(--mm-bg));border-color:${b(t, 0.48)};box-shadow:0 0 12px ${b(t, 0.22)};`;
}
function ps(r, t) {
  const e = ni(r, t ?? "on");
  if (e) return e;
  switch (r) {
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
function fs(r, t) {
  var c, o, l, m, h, u, p;
  const e = String(t ?? "").trim(), i = e.toLowerCase(), n = i.replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
  if (!e || i === "unknown" || i === "unavailable")
    return "mdi:map-marker-question-outline";
  if (i === "home") {
    const g = (l = (o = (c = r == null ? void 0 : r.states) == null ? void 0 : c["zone.home"]) == null ? void 0 : o.attributes) == null ? void 0 : l.icon;
    return typeof g == "string" && g.trim() ? g.trim() : "mdi:home";
  }
  if (i === "not_home")
    return "mdi:home-export-outline";
  const a = r == null ? void 0 : r.states;
  if (a) {
    const g = n ? a[`zone.${n}`] : void 0;
    if (typeof ((m = g == null ? void 0 : g.attributes) == null ? void 0 : m.icon) == "string" && g.attributes.icon.trim())
      return g.attributes.icon.trim();
    for (const v of Object.values(a)) {
      if (!((h = v == null ? void 0 : v.entity_id) != null && h.startsWith("zone."))) continue;
      const y = v.entity_id.slice(5).toLowerCase();
      if (String(((u = v.attributes) == null ? void 0 : u.friendly_name) || "").trim().toLowerCase() === i || y === i || n && y === n) {
        const _ = (p = v.attributes) == null ? void 0 : p.icon;
        if (typeof _ == "string" && _.trim()) return _.trim();
      }
    }
  }
  const s = r == null ? void 0 : r.areas;
  if (s) {
    const g = s[e] ?? (n ? s[n] : void 0);
    if (typeof (g == null ? void 0 : g.icon) == "string" && g.icon.trim())
      return g.icon.trim();
    for (const v of Object.values(s)) {
      if (!v) continue;
      const y = String(v.area_id || "").toLowerCase();
      if ((String(v.name || "").trim().toLowerCase() === i || y === i || n && y === n) && typeof v.icon == "string" && v.icon.trim())
        return v.icon.trim();
    }
  }
  return "mdi:map-marker";
}
const cn = {
  light: {
    label: "Lights On",
    singular: "Light",
    plural: "Lights",
    icon: "mdi:lightbulb-group",
    color: k.amber.hex,
    match: (r) => r.entity_id.startsWith("light.") && r.state === "on"
  },
  door: {
    label: "Doors Open",
    singular: "Door",
    plural: "Doors",
    icon: "mdi:door-open",
    color: k.amber.hex,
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
    color: k.amber.hex,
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
    color: k.red.hex,
    match: (r) => r.entity_id.startsWith("lock.") && ["unlocked", "jammed", "unlocking"].includes(String(r.state).toLowerCase())
  },
  climate: {
    label: "Climate Active",
    singular: "Climate",
    plural: "Climate",
    icon: "mdi:thermostat",
    color: k.amber.hex,
    match: (r) => r.entity_id.startsWith("climate.") && _e(r)
  },
  cover: {
    label: "Covers Open",
    singular: "Open",
    plural: "Open",
    icon: "mdi:blinds-open",
    color: k.cyan.hex,
    match: (r) => r.entity_id.startsWith("cover.") && _e(r)
  },
  media_player: {
    label: "Media Playing",
    singular: "Playing",
    plural: "Playing",
    icon: "mdi:play-circle-outline",
    color: k.blue.hex,
    match: (r) => r.entity_id.startsWith("media_player.") && _e(r)
  },
  person: {
    label: "People Home",
    singular: "Home",
    plural: "Home",
    icon: "mdi:account-group",
    color: k.green.hex,
    match: (r) => r.entity_id.startsWith("person.") && String(r.state).toLowerCase() === "home"
  }
}, Ei = class Ei extends ht {
  constructor() {
    super(), this._gestures = /* @__PURE__ */ new Map(), this._countMeta = /* @__PURE__ */ new Map(), this._feedback = new Pt(this), this._expandedFoundInRender = !1, this._expandedCountKey = null;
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
              options: Object.keys(cn).map(
                (t) => ({ value: t, label: cn[t].label })
              )
            }
          }
        },
        Q("Auto-Count Filtering", "mdi:filter-outline", [
          { name: "exclude_entities", selector: { entity: { multiple: !0 } } },
          { name: "include_groups", selector: { boolean: {} } }
        ]),
        Q("Appearance", "mdi:palette-outline", [
          P(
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
      computeLabel: Mt({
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
      computeHelper: Nt({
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
    return fs(this.hass, t);
  }
  _describe(t) {
    const e = t.entity_id.split(".")[0], i = String(t.attributes.device_class || "").toLowerCase(), n = t.attributes.friendly_name || t.entity_id, a = _e(t);
    if (e === "person")
      return {
        icon: this._resolvePersonLocationIcon(t.state),
        color: "var(--mm-icon-color)",
        text: n,
        sub: hs(t.state)
      };
    if (e === "lock") {
      const s = t.state === "locked";
      return {
        icon: oi(t.state),
        color: k[ri(t.state)].hex,
        text: s ? "Locked" : "Unlocked"
      };
    }
    if (e === "scene")
      return {
        icon: t.attributes.icon || "mdi:palette",
        color: k.amber.hex,
        text: n
      };
    if (e === "sensor") {
      const s = Number(t.state), c = t.attributes.unit_of_measurement || "";
      return i === "temperature" ? {
        icon: "mdi:thermometer",
        color: k.amber.hex,
        text: `${Number.isNaN(s) ? t.state : s.toFixed(1)}${c}`
      } : i === "humidity" ? {
        icon: "mdi:water",
        color: k.blue.hex,
        text: `${Number.isNaN(s) ? t.state : Math.round(s)}${c}`
      } : i === "carbon_dioxide" || t.entity_id.includes("co2") ? Number.isNaN(s) ? {
        icon: "mdi:molecule-co2",
        color: "var(--mm-icon-color)",
        text: `CO₂ ${t.state}`
      } : { icon: "mdi:molecule-co2", color: s < 800 ? k.green.hex : s < 1200 ? k.amber.hex : k.red.hex, text: `CO₂ ${Math.round(s)} ppm` } : i === "volatile_organic_compounds" || i === "volatile_organic_compounds_parts" || t.entity_id.includes("tvoc") ? Number.isNaN(s) ? {
        icon: "mdi:weather-windy",
        color: "var(--mm-icon-color)",
        text: `TVOC ${t.state}`
      } : { icon: "mdi:weather-windy", color: "#2DD4BF", text: `TVOC ${Math.round(s)}` } : {
        icon: t.attributes.icon || "mdi:gauge",
        color: "var(--mm-icon-color)",
        text: `${t.state} ${c}`.trim()
      };
    }
    return e === "binary_sensor" ? {
      icon: Te(
        t.entity_id,
        t.state,
        t.attributes.icon,
        ps(i, t.state),
        i
      ),
      color: a ? kt(t) : "var(--mm-icon-color)",
      text: n
    } : e === "climate" ? {
      icon: t.attributes.icon || "mdi:thermostat",
      color: a ? kt(t) : "var(--mm-icon-color)",
      text: n
    } : e === "water_heater" ? {
      icon: t.attributes.icon || "mdi:water-boiler",
      color: a ? kt(t) : "var(--mm-icon-color)",
      text: n
    } : e === "cover" ? {
      icon: Te(
        t.entity_id,
        t.state,
        t.attributes.icon,
        a ? "mdi:blinds-open" : "mdi:blinds",
        i
      ),
      color: a ? kt(t) : "var(--mm-icon-color)",
      text: n
    } : e === "media_player" ? {
      icon: t.attributes.icon || (a ? "mdi:play-circle-outline" : "mdi:television"),
      color: a ? kt(t) : "var(--mm-icon-color)",
      text: n
    } : e === "alarm_control_panel" ? {
      icon: t.attributes.icon || (a ? "mdi:shield-alert" : "mdi:shield-check"),
      color: a ? kt(t) : k.green.hex,
      text: n
    } : e === "vacuum" ? {
      icon: t.attributes.icon || "mdi:robot-vacuum",
      color: a ? kt(t) : "var(--mm-icon-color)",
      text: n
    } : {
      icon: t.attributes.icon || "mdi:circle-medium",
      color: a ? kt(t) : "var(--mm-icon-color)",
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
      const a = cn[n];
      if (!a) continue;
      const s = e.filter((h) => a.match(h));
      if (s.length === 0) continue;
      const c = s.length, o = `${c} ${c === 1 ? a.singular : a.plural}`, l = s.map((h) => h.attributes.friendly_name || h.entity_id).join(", ");
      let m = a.color;
      n === "climate" && s.every(
        (h) => {
          var u;
          return String(h.state).toLowerCase() === "cool" || String(((u = h.attributes) == null ? void 0 : u.hvac_action) || "").toLowerCase() === "cooling";
        }
      ) && (m = k.blue.hex), t.push({
        key: `preset:${n}`,
        icon: a.icon,
        color: m,
        text: o,
        tooltip: `${o}: ${l}`,
        count: c,
        highlighted: !0,
        firstEntityId: (i = s[0]) == null ? void 0 : i.entity_id,
        matches: s
      });
    }
    return (this._config.count_pills ?? []).forEach((n, a) => {
      var p, g, v;
      let s;
      if (n.entities && n.entities.length > 0)
        s = n.entities.map((y) => this.hass.states[y]).filter((y) => !!y);
      else {
        const y = (p = n.domain) == null ? void 0 : p.trim().toLowerCase(), w = (g = n.device_class) == null ? void 0 : g.trim().toLowerCase();
        s = e.filter((_) => {
          var $;
          return !(y && _.entity_id.split(".")[0] !== y || w && String((($ = _.attributes) == null ? void 0 : $.device_class) || "").toLowerCase() !== w);
        });
      }
      const c = n.state !== void 0 ? String(n.state).trim().toLowerCase() : void 0, o = s.filter(
        (y) => c !== void 0 ? String(y.state ?? "").trim().toLowerCase() === c : _e(y)
      );
      if (o.length === 0 && n.hide_when_zero !== !1) return;
      const l = o.length, m = n.name ? `${l} ${n.name}` : `${l} Active`, h = o.map((y) => y.attributes.friendly_name || y.entity_id).join(", "), u = o.length > 0 ? kt(o[0]) : k.blue.hex;
      t.push({
        key: `custom:${a}`,
        icon: n.icon || "mdi:counter",
        color: us(n.color, u),
        text: m,
        tooltip: o.length > 0 ? `${m}: ${h}` : m,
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
        !this.hass || !this._config || (x(this._config.tap_action) ? N(
          this,
          this.hass,
          this._config.tap_action,
          t,
          "light",
          this._feedback.actionCallbacks
        ) : ((i = this.hass.states[t]) == null ? void 0 : i.state) === "unavailable" && N(this, this.hass, { action: "more-info" }, t, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || !x(this._config.hold_action) || N(
          this,
          this.hass,
          this._config.hold_action,
          t,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || !x(this._config.double_tap_action) || N(
          this,
          this.hass,
          this._config.double_tap_action,
          t,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => {
        var i, n, a;
        return x((i = this._config) == null ? void 0 : i.tap_action) || ((a = (n = this.hass) == null ? void 0 : n.states[t]) == null ? void 0 : a.state) === "unavailable";
      },
      hasHold: () => {
        var i;
        return x((i = this._config) == null ? void 0 : i.hold_action);
      },
      hasDoubleTap: () => {
        var i;
        return x((i = this._config) == null ? void 0 : i.double_tap_action);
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
        const n = this._countMeta.get(e), a = (n == null ? void 0 : n.tapAction) ?? this._config.tap_action;
        x(a) ? N(
          this,
          this.hass,
          a,
          n == null ? void 0 : n.entityId,
          "light",
          this._feedback.actionCallbacks
        ) : (a == null ? void 0 : a.action) !== "none" && n && n.matchCount > 0 && (B(this, "selection"), this._expandedCountKey = this._expandedCountKey === n.key ? null : n.key);
      },
      onHold: () => {
        if (!this.hass || !this._config || !x(this._config.hold_action)) return;
        const n = this._countMeta.get(e);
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
        if (!this.hass || !this._config || !x(this._config.double_tap_action)) return;
        const n = this._countMeta.get(e);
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
        var s;
        const n = this._countMeta.get(e), a = (n == null ? void 0 : n.tapAction) ?? ((s = this._config) == null ? void 0 : s.tap_action);
        return x(a) || !!((a == null ? void 0 : a.action) !== "none" && n && n.matchCount > 0);
      },
      hasHold: () => {
        var n;
        return x((n = this._config) == null ? void 0 : n.hold_action);
      },
      hasDoubleTap: () => {
        var n;
        return x((n = this._config) == null ? void 0 : n.double_tap_action);
      }
    }), this._gestures.set(e, i)), i;
  }
  _handleDrawerEntityTap(t) {
    const e = t.entity_id.split(".")[0];
    rn.has(e) ? (B(this, "light"), this._feedback.run(() => is(this.hass, t.entity_id))) : (B(this, "light"), Kt(this, t.entity_id));
  }
  _getBulkAction(t) {
    const e = t.filter(
      (a) => rn.has(a.entity_id.split(".")[0])
    );
    if (e.length < 2) return null;
    const i = new Set(e.map((a) => a.entity_id.split(".")[0]));
    if (i.size === 1) {
      const a = [...i][0];
      if (a === "lock") {
        const s = e.filter((o) => o.state !== "locked");
        if (s.length < 2) return null;
        const c = s.map((o) => o.entity_id);
        return {
          label: "Lock all",
          icon: "mdi:lock",
          run: () => this._feedback.callService(this.hass, "lock", "lock", {}, void 0, {
            entity_id: c
          })
        };
      }
      if (a === "cover") {
        const s = e.filter((o) => o.state !== "closed");
        if (s.length < 2) return null;
        const c = s.map((o) => o.entity_id);
        return {
          label: "Close all",
          icon: "mdi:blinds",
          run: () => this._feedback.callService(this.hass, "cover", "close_cover", {}, void 0, {
            entity_id: c
          })
        };
      }
      if (a === "valve") {
        const s = e.filter((o) => o.state !== "closed");
        if (s.length < 2) return null;
        const c = s.map((o) => o.entity_id);
        return {
          label: "Close all",
          icon: "mdi:valve-closed",
          run: () => this._feedback.callService(this.hass, "valve", "close_valve", {}, void 0, {
            entity_id: c
          })
        };
      }
      if (a === "vacuum") {
        const s = e.filter((o) => o.state !== "docked");
        if (s.length < 2) return null;
        const c = s.map((o) => o.entity_id);
        return {
          label: "Dock all",
          icon: "mdi:home",
          run: () => this._feedback.callService(this.hass, "vacuum", "return_to_base", {}, void 0, {
            entity_id: c
          })
        };
      }
      if (Sa.has(a)) {
        const s = e.filter((o) => o.state !== "off" && o.state !== "idle" && o.state !== "standby");
        if (s.length < 2) return null;
        const c = s.map((o) => o.entity_id);
        return {
          label: "Turn all off",
          icon: a === "light" ? "mdi:lightbulb-off-outline" : "mdi:power",
          run: () => this._feedback.callService(this.hass, a, "turn_off", {}, void 0, {
            entity_id: c
          })
        };
      }
    }
    const n = e.filter(
      (a) => Sa.has(a.entity_id.split(".")[0]) && a.state !== "off" && a.state !== "idle" && a.state !== "standby"
    );
    if (n.length >= 2) {
      const a = n.map((s) => s.entity_id);
      return {
        label: "Turn all off",
        icon: "mdi:power",
        run: () => this._feedback.callService(this.hass, "homeassistant", "turn_off", {}, void 0, {
          entity_id: a
        })
      };
    }
    return null;
  }
  _renderCountDrawer(t) {
    const e = this._getBulkAction(t.matches), i = et(t.color, [96, 165, 250]), n = `background:${b(i, 0.16)};border-color:${b(i, 0.45)};color:${j(t.color)};`;
    return d`
      <div class="drawer" role="region" aria-label=${`${t.text} entities`}>
        ${t.matches.map((a) => {
      const s = this._describe(a), c = a.entity_id.split(".")[0], o = rn.has(c), l = a.attributes.friendly_name || a.entity_id;
      return d`
            <button
              type="button"
              class="drawer-chip"
              title=${o ? `Toggle ${l} (right-click for details)` : `View ${l}`}
              @click=${() => this._handleDrawerEntityTap(a)}
              @contextmenu=${(m) => {
        m.preventDefault(), B(this, "light"), Kt(this, a.entity_id);
      }}
            >
              <ha-icon
                .icon=${s.icon}
                style="color:${j(kt(a))};"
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
      B(this, "medium"), e.run();
    }}
              >
                <ha-icon .icon=${e.icon}></ha-icon>
                <span>${e.label}</span>
              </button>
            ` : f}
      </div>
    `;
  }
  _renderPersonLeading(t, e, i) {
    const n = this._config.show_person_picture && t.entity_id.startsWith("person.") && typeof t.attributes.entity_picture == "string" && t.attributes.entity_picture.trim() ? t.attributes.entity_picture.trim() : null;
    if (!n)
      return d`<ha-icon .icon=${e} style="color:${i};"></ha-icon>`;
    const a = String(t.state ?? "").trim().toLowerCase(), s = a === "home" ? k.green.hex : a === "not_home" || a === "unknown" || a === "unavailable" || !a ? "var(--mm-subtle)" : k.blue.hex, c = t.attributes.friendly_name || t.entity_id;
    return d`
      <span class="avatar-wrap">
        <img class="person-avatar" src=${n} alt=${c} />
        <span class="avatar-dot" style="background:${s};"></span>
      </span>
    `;
  }
  _renderPill(t, e, i, n, a, s, c) {
    const o = this._getGesture(t.entity_id), l = t.state === "unavailable", m = x(this._config.tap_action) || x(this._config.hold_action) || x(this._config.double_tap_action) || l, h = t.attributes.friendly_name || t.entity_id, u = s ? `${h}: ${s}` : a === h ? h : `${h}: ${a}`;
    return d`
      <div
        class="${e} ${m ? "interactive" : ""}"
        style=${c ?? f}
        role=${m ? "button" : f}
        tabindex=${m ? "0" : f}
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
        <span class="pill-text">${a}${s ? d`<span class="pill-sub"> · ${s}</span>` : f}</span>
      </div>
    `;
  }
  _renderCountPill(t) {
    const e = this._getCountGesture(t), i = t.tapAction ?? this._config.tap_action, n = (i == null ? void 0 : i.action) !== "none" && !x(i) && t.matches.length > 0, a = n && this._expandedCountKey === t.key, s = x(i) || n || x(this._config.hold_action) || x(this._config.double_tap_action), c = t.highlighted ? yn(t.color) : f, o = t.highlighted ? j(t.color) : "var(--mm-icon-color)";
    return d`
      <div
        class="pill ${t.highlighted ? "highlight" : ""} ${s ? "interactive" : ""}"
        style=${c}
        role=${s ? "button" : f}
        tabindex=${s ? "0" : f}
        aria-expanded=${n ? a ? "true" : "false" : f}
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
              class="pill-chevron ${a ? "open" : ""}"
              icon="mdi:chevron-down"
            ></ha-icon>` : f}
      </div>
    `;
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const t = (this._config.entities || []).map((c) => this.hass.states[c]).filter((c) => !!c), e = this._collectCountPills(), i = (this._config.active_only_entities || []).map((c) => this.hass.states[c]).filter((c) => !!(c && _e(c))), n = t.length + e.length + i.length, a = [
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
            <ha-icon icon="mdi:check-circle-outline" style="color:${k.green.hex};"></ha-icon>
            <span class="pill-text">${c}</span>
          </div>
        </div>
      `;
    }
    this.toggleAttribute("hidden", !1);
    const s = this._expandedCountKey ? e.find((c) => {
      const o = c.tapAction ?? this._config.tap_action;
      return c.key === this._expandedCountKey && (o == null ? void 0 : o.action) !== "none" && !x(o) && c.matches.length > 0;
    }) : void 0;
    return this._expandedFoundInRender = !!s, d`
      <div style="position:relative;">
        ${this._feedback.renderConfirm()}
        <div class=${a}>
          ${t.map((c) => {
      const o = c.state === "unavailable", l = o ? {
        icon: c.attributes.icon || "mdi:alert-circle-outline",
        color: "var(--mm-subtle)",
        text: c.attributes.friendly_name || c.entity_id
      } : this._describe(c);
      return this._renderPill(
        c,
        `pill ${o ? "unavailable" : ""}`,
        l.icon,
        l.color,
        l.text,
        l.sub
      );
    })}
          ${e.map((c) => this._renderCountPill(c))}
          ${i.map((c) => {
      const o = this._describe(c), l = kt(c);
      return this._renderPill(
        c,
        "pill highlight",
        o.icon,
        j(l),
        o.text,
        o.sub,
        yn(l)
      );
    })}
        </div>
        ${s ? this._renderCountDrawer(s) : f}
      </div>
    `;
  }
};
Ei.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _expandedCountKey: { state: !0 }
}, Ei.styles = [
  Et,
  lt`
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
let wn = Ei;
xt("matte-pill-bar", wn);
const Pi = class Pi extends ht {
  constructor() {
    super(...arguments), this._feedback = new Pt(this), this._gesture = new At({
      onTap: () => {
        const t = this._effectiveTapAction();
        !this.hass || !this._config || !x(t) || N(
          this,
          this.hass,
          t,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onHold: () => {
        !this.hass || !this._config || !x(this._config.hold_action) || N(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || !x(this._config.double_tap_action) || N(
          this,
          this.hass,
          this._config.double_tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => x(this._effectiveTapAction()),
      hasHold: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.double_tap_action);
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
  shouldUpdate(t) {
    var e;
    return ne(t, this.hass, [(e = this._config) == null ? void 0 : e.entity]);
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
        P(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Q("Appearance", "mdi:palette-outline", [
          {
            name: "color",
            selector: {
              select: {
                options: Xt,
                custom_value: !0,
                mode: "dropdown"
              }
            }
          },
          P(
            { name: "highlight_when_active", selector: { boolean: {} } },
            { name: "show_entity_picture", selector: { boolean: {} } }
          )
        ]),
        Rt()
      ],
      computeLabel: Mt({
        color: "Icon / Highlight Color",
        highlight_when_active: "Highlight When Active",
        show_entity_picture: "Show Entity Picture"
      }),
      computeHelper: Nt({
        color: "Pick an accent name or enter a custom hex color.",
        highlight_when_active: "Adds a tinted border and glow while the entity is active.",
        show_entity_picture: "Displays circular entity_picture avatar on person entities.",
        tap_action: "Defaults to More Info if not set."
      })
    };
  }
  _describe(t) {
    var c, o;
    const e = t.entity_id.split(".")[0], i = String(((c = t.attributes) == null ? void 0 : c.device_class) || "").toLowerCase(), n = (o = this._config.name) == null ? void 0 : o.trim(), a = n || t.attributes.friendly_name || t.entity_id, s = _e(t);
    if (e === "person")
      return {
        icon: fs(this.hass, t.state),
        color: "var(--mm-icon-color)",
        text: a,
        sub: hs(t.state)
      };
    if (e === "lock") {
      const l = t.state === "locked";
      return {
        icon: oi(t.state),
        color: k[ri(t.state)].hex,
        text: n || (l ? "Locked" : "Unlocked"),
        sub: n ? l ? "Locked" : "Unlocked" : void 0
      };
    }
    if (e === "scene")
      return {
        icon: t.attributes.icon || "mdi:palette",
        color: k.amber.hex,
        text: a
      };
    if (e === "sensor") {
      const l = Number(t.state), m = t.attributes.unit_of_measurement || "";
      let h = t.attributes.icon || "mdi:gauge", u = "var(--mm-icon-color)", p = `${t.state} ${m}`.trim();
      return i === "temperature" ? (h = "mdi:thermometer", u = k.amber.hex, p = `${Number.isNaN(l) ? t.state : l.toFixed(1)}${m}`) : i === "humidity" ? (h = "mdi:water", u = k.blue.hex, p = `${Number.isNaN(l) ? t.state : Math.round(l)}${m}`) : i === "carbon_dioxide" || t.entity_id.includes("co2") ? (h = "mdi:molecule-co2", u = Number.isNaN(l) ? "var(--mm-icon-color)" : l < 800 ? k.green.hex : l < 1200 ? k.amber.hex : k.red.hex, p = Number.isNaN(l) ? `CO₂ ${t.state}` : `CO₂ ${Math.round(l)} ppm`) : (i === "volatile_organic_compounds" || i === "volatile_organic_compounds_parts" || t.entity_id.includes("tvoc")) && (h = "mdi:weather-windy", u = "#2DD4BF", p = Number.isNaN(l) ? `TVOC ${t.state}` : `TVOC ${Math.round(l)}`), n ? { icon: h, color: u, text: n, sub: p } : { icon: h, color: u, text: p };
    }
    return e === "binary_sensor" ? {
      icon: Te(
        t.entity_id,
        t.state,
        t.attributes.icon,
        ps(i, t.state),
        i
      ),
      color: s ? kt(t) : "var(--mm-icon-color)",
      text: a
    } : e === "climate" ? {
      icon: t.attributes.icon || "mdi:thermostat",
      color: s ? kt(t) : "var(--mm-icon-color)",
      text: a
    } : e === "water_heater" ? {
      icon: t.attributes.icon || "mdi:water-boiler",
      color: s ? kt(t) : "var(--mm-icon-color)",
      text: a
    } : e === "cover" ? {
      icon: Te(
        t.entity_id,
        t.state,
        t.attributes.icon,
        s ? "mdi:blinds-open" : "mdi:blinds",
        i
      ),
      color: s ? kt(t) : "var(--mm-icon-color)",
      text: a
    } : e === "media_player" ? {
      icon: t.attributes.icon || (s ? "mdi:play-circle-outline" : "mdi:television"),
      color: s ? kt(t) : "var(--mm-icon-color)",
      text: a
    } : e === "alarm_control_panel" ? {
      icon: t.attributes.icon || (s ? "mdi:shield-alert" : "mdi:shield-check"),
      color: s ? kt(t) : k.green.hex,
      text: a
    } : e === "vacuum" ? {
      icon: t.attributes.icon || "mdi:robot-vacuum",
      color: s ? kt(t) : "var(--mm-icon-color)",
      text: a
    } : {
      icon: t.attributes.icon || "mdi:circle-medium",
      color: s ? kt(t) : "var(--mm-icon-color)",
      text: a
    };
  }
  render() {
    var w, _, $, S, E;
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
      text: ((w = this._config.name) == null ? void 0 : w.trim()) || t.attributes.friendly_name || t.entity_id,
      sub: void 0
    } : this._describe(t), n = ((_ = this._config.icon) == null ? void 0 : _.trim()) || i.icon, a = !e && _e(t), s = ($ = this._config.color) != null && $.trim() ? us(this._config.color, k.blue.hex) : void 0, c = !!this._config.highlight_when_active && a, o = s || kt(t), l = e ? "var(--mm-subtle)" : c ? j(o) : s || i.color, m = c ? yn(o) : f, h = t.entity_id.split(".")[0], u = this._config.show_entity_picture && h === "person" && !e && typeof ((S = t.attributes) == null ? void 0 : S.entity_picture) == "string" && t.attributes.entity_picture.trim() ? t.attributes.entity_picture.trim() : void 0, p = String(t.state).toLowerCase() === "home" ? k.green.hex : String(t.state).toLowerCase() === "not_home" ? "var(--mm-subtle)" : k.blue.hex, g = x(this._effectiveTapAction()) || x(this._config.hold_action) || x(this._config.double_tap_action), v = ((E = this._config.name) == null ? void 0 : E.trim()) || t.attributes.friendly_name || t.entity_id, y = i.sub ? `${v}: ${i.sub}` : i.text === v ? v : `${v}: ${i.text}`;
    return d`
      <div
        class="pill ${e ? "unavailable" : ""} ${u ? "has-avatar" : ""} ${g ? "interactive" : ""} ${this._feedback.stateClass}"
        style=${m}
        role=${g ? "button" : f}
        tabindex=${g ? "0" : f}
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
Pi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, Pi.styles = [
  Et,
  lt`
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
let xn = Pi;
xt("matte-pill-badge", xn);
const Mi = class Mi extends ht {
  constructor() {
    super(...arguments), this._gestures = /* @__PURE__ */ new Map(), this._feedback = new Pt(this);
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
        Q("Appearance", "mdi:palette-outline", [
          { name: "auto_color", selector: { boolean: {} } }
        ]),
        Rt()
      ],
      computeLabel: Mt({
        entities: "Summary Metrics"
      }),
      computeHelper: Nt({
        entities: "Pick 2–4 sensors for equal hairline-divided columns."
      })
    };
  }
  _getGesture(t) {
    let e = this._gestures.get(t);
    return e || (e = new At({
      onTap: () => {
        var i;
        !this.hass || !this._config || (x(this._config.tap_action) ? N(
          this,
          this.hass,
          this._config.tap_action,
          t,
          "light",
          this._feedback.actionCallbacks
        ) : ((i = this.hass.states[t]) == null ? void 0 : i.state) === "unavailable" && N(this, this.hass, { action: "more-info" }, t, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || !x(this._config.hold_action) || N(
          this,
          this.hass,
          this._config.hold_action,
          t,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || !x(this._config.double_tap_action) || N(
          this,
          this.hass,
          this._config.double_tap_action,
          t,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => {
        var i, n, a;
        return x((i = this._config) == null ? void 0 : i.tap_action) || ((a = (n = this.hass) == null ? void 0 : n.states[t]) == null ? void 0 : a.state) === "unavailable";
      },
      hasHold: () => {
        var i;
        return x((i = this._config) == null ? void 0 : i.hold_action);
      },
      hasDoubleTap: () => {
        var i;
        return x((i = this._config) == null ? void 0 : i.double_tap_action);
      }
    }), this._gestures.set(t, e)), e;
  }
  _renderCell(t) {
    var p;
    const e = t.attributes.device_class, i = t.state === "unavailable", n = Number(t.state), a = t.attributes.unit_of_measurement || "";
    let s = d`<ha-icon
      .icon=${t.attributes.icon || "mdi:gauge"}
    ></ha-icon>`, c = i ? "Unavailable" : `${t.state}${a}`;
    if (e === "temperature")
      s = d`<ha-icon icon="mdi:thermometer"></ha-icon>`, c = i ? "Unavailable" : `${Number.isNaN(n) ? t.state : n.toFixed(1)}${a || "°C"}`;
    else if (e === "humidity")
      s = d`<ha-icon icon="mdi:water"></ha-icon>`, c = i ? "Unavailable" : `${Number.isNaN(n) ? t.state : Math.round(n)}%`;
    else if (e === "carbon_dioxide" || t.entity_id.includes("co2"))
      s = d`CO₂`, c = i ? "Unavailable" : `${Number.isNaN(n) ? t.state : Math.round(n)}`;
    else if (e === "battery" || t.entity_id.includes("charge_level")) {
      const g = Number.isNaN(n) ? 0 : Math.min(100, Math.max(0, Math.round(n))), v = Math.round(g / 10) * 10, y = i || Number.isNaN(n) ? "mdi:battery-outline" : v >= 100 ? "mdi:battery" : v <= 0 ? "mdi:battery-outline" : `mdi:battery-${v}`;
      s = d`<ha-icon .icon=${t.attributes.icon || y}></ha-icon>`, c = i ? "Unavailable" : `${Number.isNaN(n) ? t.state : Math.round(n)}%`;
    }
    const o = i ? null : ci(
      t,
      (p = this._config.thresholds) == null ? void 0 : p[t.entity_id],
      this._config.auto_color !== !1
    ), l = (o == null ? void 0 : o.level) === "warning" || (o == null ? void 0 : o.level) === "critical", m = x(this._config.tap_action) || x(this._config.hold_action) || x(this._config.double_tap_action) || i, h = this._getGesture(t.entity_id), u = `${t.attributes.friendly_name || t.entity_id}: ${c}`;
    return d`
      <div
        class="cell ${m ? "interactive" : ""} ${i ? "unavailable" : ""}"
        role=${m ? "button" : f}
        tabindex=${m ? "0" : f}
        aria-label=${u}
        title=${u}
        @pointerdown=${h.onPointerDown}
        @pointermove=${h.onPointerMove}
        @pointercancel=${h.onPointerCancel}
        @pointerup=${h.onPointerUp}
        @click=${h.onClick}
        @contextmenu=${h.onContextMenu}
        @keydown=${h.onKeyDown}
      >
        <div
          class="top"
          style=${o ? `color:${j(o.hex)};` : ""}
        >
          ${s}
        </div>
        <div
          class="val"
          style=${o && l ? `color:${j(o.hex)};text-shadow:0 0 10px color-mix(in srgb, ${o.hex} 35%, transparent);` : ""}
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
Mi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, Mi.styles = [
  Et,
  lt`
      .bar {
        height: 100%;
        align-items: center;
        display: grid;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-card);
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
        border-radius: var(--mm-radius-btn);
        box-shadow: var(--mm-focus-ring);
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
let $n = Mi;
xt("matte-summary-bar", $n);
const bo = ["off", "heat", "cool", "dry", "fan_only", "auto"], vo = ["auto", "low", "medium", "high"], Ni = class Ni extends ht {
  constructor() {
    super(...arguments), this._feedback = new Pt(this), this._schedule = new ve(this);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._feedback.clear(), this._schedule.clear();
  }
  _getTargetEntityId() {
    var e, i;
    const t = ((i = (e = this._config) == null ? void 0 : e.entity) == null ? void 0 : i.trim()) || "";
    if (t)
      return t.includes(".") ? t : `climate.${t}`;
  }
  _getClimateEntity() {
    var e;
    const t = this._getTargetEntityId();
    if (!(!t || !((e = this.hass) != null && e.states)))
      return this.hass.states[t];
  }
  _getHvacModes() {
    var e;
    const t = this._getClimateEntity();
    return Array.isArray((e = t == null ? void 0 : t.attributes) == null ? void 0 : e.hvac_modes) && t.attributes.hvac_modes.length > 0 ? t.attributes.hvac_modes : bo;
  }
  _getFanModes() {
    var e;
    const t = this._getClimateEntity();
    return Array.isArray((e = t == null ? void 0 : t.attributes) == null ? void 0 : e.fan_modes) && t.attributes.fan_modes.length > 0 ? t.attributes.fan_modes : vo;
  }
  shouldUpdate(t) {
    const e = this._getTargetEntityId();
    return ne(t, this.hass, [
      e,
      e ? ee(e).timerEntityId : void 0
    ]);
  }
  updated() {
    this._schedule.syncHaTimer(this.hass, this._getTargetEntityId()), this._schedule.syncSelects(this.shadowRoot);
  }
  setConfig(t) {
    if (typeof t.entity != "string" || !t.entity.trim())
      throw new Error("Entity is required");
    this._config = { ...t };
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
        { name: "entity", required: !0, selector: { entity: { domain: "climate" } } },
        P(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        )
      ],
      computeLabel: Mt({
        entity: "Climate Entity"
      }),
      computeHelper: Nt({
        entity: "Climate entity to schedule delayed HVAC actions for."
      })
    };
  }
  _formatOptionLabel(t) {
    return t.replace(/_/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
  }
  _openDialog() {
    var a, s, c;
    if (!this._config) return;
    const t = this._getClimateEntity(), e = typeof ((a = t == null ? void 0 : t.attributes) == null ? void 0 : a.temperature) == "number" ? t.attributes.temperature : 21, i = typeof ((s = t == null ? void 0 : t.attributes) == null ? void 0 : s.fan_mode) == "string" ? t.attributes.fan_mode : Array.isArray((c = t == null ? void 0 : t.attributes) == null ? void 0 : c.fan_modes) && t.attributes.fan_modes.length > 0 ? t.attributes.fan_modes[0] : "auto", n = t != null && t.state && t.state !== "unavailable" && t.state !== "unknown" ? t.state : "off";
    this._schedule.openDialog({
      minutes: 30,
      action: n,
      temperature: e,
      mode: i
    });
  }
  _cancelTimer(t) {
    t == null || t.stopPropagation(), !(!this.hass || !this._config) && this._schedule.cancelActive(
      this.hass,
      this._getTargetEntityId(),
      this._feedback
    );
  }
  render() {
    var a;
    if (!this.hass || !this._config) return d``;
    const t = ((a = this._config.icon) == null ? void 0 : a.trim()) || "mdi:timer-outline", e = this._config.name || "Timer Settings", i = this._getTargetEntityId(), n = this._schedule.getRemaining(this.hass, i);
    return d`
      <div
        class="card ${this._feedback.stateClass}"
        role="button"
        tabindex="0"
        aria-label=${e}
        @click=${this._openDialog}
        @keydown=${(s) => {
      (s.key === "Enter" || s.key === " ") && (s.preventDefault(), this._openDialog());
    }}
      >
        <div class="card-header">
          <div>
            <h2 class="card-title">${e}</h2>
            <p class="card-subtitle">
              ${n ? n === "active" ? "Active" : `Active · ${ii(n)}` : "Schedule HVAC action"}
            </p>
          </div>
          <div class="header-actions">
            ${n ? d`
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
            <div class="timer-icon ${n ? "active" : ""}">
              <ha-icon .icon=${n ? "mdi:timer" : t}></ha-icon>
            </div>
          </div>
        </div>
      </div>

      ${this._renderDialog(e, i)}
    `;
  }
  _renderDialog(t, e) {
    var h, u, p, g, v, y;
    const i = this._getClimateEntity(), n = ((p = (u = (h = this.hass) == null ? void 0 : h.config) == null ? void 0 : u.unit_system) == null ? void 0 : p.temperature) || "°C", a = n === "°F", s = ((g = i == null ? void 0 : i.attributes) == null ? void 0 : g.min_temp) ?? (a ? 60 : 16), c = ((v = i == null ? void 0 : i.attributes) == null ? void 0 : v.max_temp) ?? (a ? 86 : 30), o = ((y = i == null ? void 0 : i.attributes) == null ? void 0 : y.target_temp_step) ?? 0.5, l = this._getHvacModes(), m = this._getFanModes();
    return this._schedule.renderDialog({
      hass: this.hass,
      entity: i,
      feedback: this._feedback,
      targetEntityId: e,
      title: "Schedule HVAC Action",
      actionLabel: "HVAC Mode",
      actions: l.map((w) => ({
        value: w,
        label: this._formatOptionLabel(w)
      })),
      modeLabel: "Fan Mode",
      modes: m,
      tempLabel: `Temperature (${n})`,
      tempMin: s,
      tempMax: c,
      tempStep: o,
      onSubmit: ({ minutes: w, action: _, mode: $, temperature: S }) => {
        var z;
        if (!e) return;
        const E = _ === "off" ? "Turn off" : this._formatOptionLabel(_), O = !i || Array.isArray((z = i.attributes) == null ? void 0 : z.fan_modes) && i.attributes.fan_modes.length > 0, H = [
          {
            action: "climate.set_hvac_mode",
            target: { entity_id: e },
            data: { hvac_mode: _ }
          }
        ];
        _ !== "off" && !Number.isNaN(S) && H.push({
          action: "climate.set_temperature",
          target: { entity_id: e },
          data: { temperature: S }
        }), _ !== "off" && $ && O && H.push({
          action: "climate.set_fan_mode",
          target: { entity_id: e },
          data: { fan_mode: $ }
        }), this._schedule.scheduleWithBackend({
          hass: this.hass,
          targetEntityId: e,
          aliasName: t,
          notifyService: this._config.schedule_notify_service,
          minutes: w,
          label: E,
          steps: H,
          feedback: this._feedback
        });
      }
    });
  }
};
Ni.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, Ni.styles = [
  Et,
  be,
  lt`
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
        font-size: var(--mm-title-size);
        font-weight: 600;
        color: var(--mm-text);
        margin: 0;
      }

      .card-subtitle {
        font-size: var(--mm-sub-size);
        color: var(--mm-muted);
        margin: 4px 0 0;
      }

      .timer-icon {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        box-sizing: border-box;
        background: var(--mm-icon-bg);
        border: 1px solid var(--mm-icon-border);
        box-shadow: var(--mm-icon-glow-idle);
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--mm-icon-color);
        flex-shrink: 0;
        --mdc-icon-size: 20px;
        transition:
          background var(--mm-dur-glow) var(--mm-ease),
          color var(--mm-dur) var(--mm-ease),
          border-color var(--mm-dur-glow) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }

      .timer-icon.active {
        color: var(--mm-accent, #38bdf8);
        border-color: color-mix(in srgb, var(--mm-accent, #38bdf8) 55%, #000000 28%);
        background: color-mix(in srgb, var(--mm-accent, #38bdf8) 18%, transparent);
        box-shadow: 0 0 14px color-mix(in srgb, var(--mm-accent, #38bdf8) 35%, transparent);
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
let kn = Ni;
xt("matte-timer-card", kn);
const yo = [56, 189, 248], wo = [245, 158, 11], me = [52, 211, 153], Qt = [96, 165, 250], Pe = [56, 189, 248], xo = 4, Ta = 128, Ca = 256, Aa = ["heat", "cool", "heat_cool", "auto", "dry", "fan_only", "off"], $o = 250, Di = class Di extends ht {
  constructor() {
    super(), this._ticker = new ie(this), this._feedback = new Pt(this), this._schedule = new ve(this), this._optimistic = new Oe(this), this._lastEntityRef = null, this._lastHumEntityRef = null, this._clearDraftTimer = null, this._clearHumDraftTimer = null, this._tempDebounceTimer = null, this._isDragging = !1, this._isDraggingHumidity = !1, this._gesture = new At({
      onTap: () => {
        !this.hass || !this._config || (x(this._config.tap_action) ? N(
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
        var t;
        return x((t = this._config) == null ? void 0 : t.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._draftTemp = null, this._draftHumidity = null;
  }
  _isEntityUnavailable() {
    var t, e;
    return qt((e = this.hass) == null ? void 0 : e.states[((t = this._config) == null ? void 0 : t.entity) ?? ""]);
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), this._ticker.sync((t = this._config) == null ? void 0 : t.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._schedule.clear(), this._optimistic.clear(), this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null), this._clearHumDraftTimer !== null && (window.clearTimeout(this._clearHumDraftTimer), this._clearHumDraftTimer = null), this._tempDebounceTimer !== null && (window.clearTimeout(this._tempDebounceTimer), this._tempDebounceTimer = null), this._ticker.clear();
  }
  willUpdate(t) {
    var e, i;
    t.has("hass") && ((e = this._config) != null && e.entity) && this._optimistic.reconcile((i = this.hass) == null ? void 0 : i.states[this._config.entity]);
  }
  shouldUpdate(t) {
    var i, n;
    const e = (i = this._config) == null ? void 0 : i.entity;
    return ne(t, this.hass, [
      e,
      e ? ee(e).timerEntityId : void 0,
      (n = this._config) == null ? void 0 : n.humidity_entity
    ]);
  }
  updated(t) {
    var e, i, n;
    if (t.has("hass")) {
      const a = (i = this.hass) == null ? void 0 : i.states[((e = this._config) == null ? void 0 : e.entity) ?? ""];
      this._draftTemp !== null && !this._isDragging && this._tempDebounceTimer === null && a && a !== this._lastEntityRef && (this._draftTemp = null, this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null)), this._draftHumidity !== null && !this._isDraggingHumidity && a && a !== this._lastHumEntityRef && (this._draftHumidity = null, this._clearHumDraftTimer !== null && (window.clearTimeout(this._clearHumDraftTimer), this._clearHumDraftTimer = null));
    }
    this._schedule.syncHaTimer(this.hass, (n = this._config) == null ? void 0 : n.entity), this._schedule.syncSelects(this.shadowRoot);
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
        P(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Q("Controls", "mdi:tune-variant", [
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
          P(
            { name: "show_steppers", selector: { boolean: {} } },
            { name: "show_swing_modes", selector: { boolean: {} } }
          ),
          {
            name: "humidity_entity",
            selector: { entity: { domain: "sensor", device_class: "humidity" } }
          },
          P(
            { name: "show_power", selector: { boolean: {} } },
            { name: "show_schedule", selector: { boolean: {} } }
          ),
          P(
            { name: "show_target_humidity", selector: { boolean: {} } },
            { name: "read_only", selector: { boolean: {} } }
          )
        ]),
        Q("Temperature Range & Colors", "mdi:thermometer-lines", [
          P(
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
          P(
            { name: "cold_color", selector: { color_rgb: {} } },
            { name: "hot_color", selector: { color_rgb: {} } }
          )
        ]),
        Q("Appearance", "mdi:palette-outline", [
          {
            name: "secondary_info",
            selector: {
              select: {
                options: ae,
                mode: "dropdown"
              }
            }
          }
        ]),
        Rt()
      ],
      computeLabel: Mt({
        entity: "Climate Entity",
        humidity_entity: "Humidity Sensor",
        hvac_modes: "HVAC Modes Override",
        show_swing_modes: "Show Swing Modes",
        show_target_humidity: "Show Target Humidity",
        min_temp: "Minimum Temperature",
        max_temp: "Maximum Temperature",
        step: "Temperature Step",
        cold_color: "Cold Color",
        hot_color: "Hot Color"
      }),
      computeHelper: Nt({
        hvac_modes: "Leave empty to auto-detect supported modes from the entity.",
        humidity_entity: "Optional override if the thermostat lacks current_humidity.",
        show_target_humidity: "Shown automatically when the climate entity supports target humidity.",
        show_schedule: "Displays a timer button to schedule delayed HVAC actions.",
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
    var i;
    this._isDragging = !1, this._draftTemp = t, this._lastEntityRef = ((i = this.hass) == null ? void 0 : i.states[this._config.entity]) ?? null, this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null), B(this, e), this._tempDebounceTimer !== null && window.clearTimeout(this._tempDebounceTimer), this._tempDebounceTimer = window.setTimeout(() => {
      var a;
      this._tempDebounceTimer = null, this._lastEntityRef = ((a = this.hass) == null ? void 0 : a.states[this._config.entity]) ?? null, this._clearDraftTimer !== null && window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = window.setTimeout(() => {
        this._draftTemp = null, this._clearDraftTimer = null;
      }, 1500);
      const n = this.hass.callService(
        "climate",
        "set_temperature",
        { temperature: t },
        { entity_id: this._config.entity }
      );
      n && typeof n.catch == "function" && n.catch(() => {
        this._draftTemp = null;
      }), this._feedback.track(n);
    }, $o);
  }
  _onChange(t) {
    var i;
    if ((i = this._config) != null && i.read_only) return;
    const e = Number(t.target.value);
    this._commitTemp(e, "light");
  }
  _stepTemp(t, e, i, n, a) {
    var l;
    if ((l = this._config) != null && l.read_only) return;
    const s = Math.min(n, Math.max(i, t + e)), c = Number((i + Math.round((s - i) / a) * a).toFixed(2)), o = Math.min(n, Math.max(i, c));
    o !== t && this._commitTemp(o, "selection");
  }
  _onHumidityInput(t) {
    var e;
    (e = this._config) != null && e.read_only || (this._isDraggingHumidity = !0, this._draftHumidity = Number(t.target.value));
  }
  _commitHumidity(t, e, i, n, a = "light") {
    var h;
    const s = n > 0 ? n : 1, c = Math.min(i, Math.max(e, t)), o = Number((e + Math.round((c - e) / s) * s).toFixed(2)), l = Math.min(i, Math.max(e, o));
    this._isDraggingHumidity = !1, this._draftHumidity = l, this._lastHumEntityRef = ((h = this.hass) == null ? void 0 : h.states[this._config.entity]) ?? null, this._clearHumDraftTimer !== null && window.clearTimeout(this._clearHumDraftTimer), this._clearHumDraftTimer = window.setTimeout(() => {
      this._draftHumidity = null, this._clearHumDraftTimer = null;
    }, 1500), B(this, a);
    const m = this.hass.callService(
      "climate",
      "set_humidity",
      { humidity: l },
      { entity_id: this._config.entity }
    );
    m && typeof m.catch == "function" && m.catch(() => {
      this._draftHumidity = null;
    }), this._feedback.track(m);
  }
  _onHumidityChange(t, e, i, n) {
    var s;
    if ((s = this._config) != null && s.read_only) return;
    const a = Number(t.target.value);
    Number.isFinite(a) && this._commitHumidity(a, e, i, n, "light");
  }
  _stepHumidity(t, e, i, n, a) {
    var m;
    if ((m = this._config) != null && m.read_only) return;
    const s = a > 0 ? a : 1, c = Math.min(n, Math.max(i, t + e)), o = Number((i + Math.round((c - i) / s) * s).toFixed(2)), l = Math.min(n, Math.max(i, o));
    l !== t && this._commitHumidity(l, i, n, s, "selection");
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
  _togglePower(t, e, i, n, a) {
    var c, o;
    if ((c = this._config) != null && c.read_only) return;
    B(this, "medium");
    const s = (o = this.hass) == null ? void 0 : o.states[this._config.entity];
    this._optimistic.run(t, s, this._feedback, () => t ? !i || (e & Ca) !== 0 ? this.hass.callService("climate", "turn_on", {}, { entity_id: this._config.entity }) : a ? this.hass.callService(
      "climate",
      "set_hvac_mode",
      { hvac_mode: a },
      { entity_id: this._config.entity }
    ) : this.hass.callService("climate", "turn_on", {}, { entity_id: this._config.entity }) : !i || (e & Ta) !== 0 ? this.hass.callService("climate", "turn_off", {}, { entity_id: this._config.entity }) : n.includes("off") ? this.hass.callService(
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
    var a, s, c, o;
    const t = (a = this.hass) == null ? void 0 : a.states[this._config.entity], e = t != null && t.state && t.state !== "unavailable" && t.state !== "unknown" ? t.state : "off", i = typeof ((s = t == null ? void 0 : t.attributes) == null ? void 0 : s.temperature) == "number" ? t.attributes.temperature : 21, n = typeof ((c = t == null ? void 0 : t.attributes) == null ? void 0 : c.fan_mode) == "string" ? t.attributes.fan_mode : Array.isArray((o = t == null ? void 0 : t.attributes) == null ? void 0 : o.fan_modes) && t.attributes.fan_modes.length > 0 ? t.attributes.fan_modes[0] : "auto";
    this._schedule.openDialog({
      minutes: 30,
      action: e,
      temperature: i,
      mode: n
    });
  }
  render() {
    var ea, ia, na;
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return Yt(this._config.entity);
    const e = (K) => {
      if (K == null || K === "") return null;
      const yt = Number(K);
      return Number.isFinite(yt) ? yt : null;
    }, i = (na = (ia = (ea = this.hass) == null ? void 0 : ea.config) == null ? void 0 : ia.unit_system) == null ? void 0 : na.temperature, n = e(t.attributes.min_temp), a = e(t.attributes.max_temp), s = e(t.attributes.target_temp_step), c = i === "°F" || !i && (a !== null && a > 45 || this._config.max_temp !== void 0 && this._config.max_temp > 45), o = i || (c ? "°F" : "°C"), l = this._config.min_temp ?? (n !== null ? n : c ? 60 : 16), m = this._config.max_temp ?? (a !== null ? a : c ? 86 : 30), h = this._config.step ?? (s !== null && s > 0 ? s : c ? 1 : 0.5), u = m - l > 0 ? m - l : 1, p = t.attributes.temperature, g = p != null && p !== "" && !Number.isNaN(Number(p)), v = t.state === "cool", y = t.state === "dry", w = t.state === "fan_only", _ = t.state === "auto" || t.state === "heat_cool", $ = t.state === "unavailable" || t.state === "unknown", S = t.state === "off" || $, E = $ ? !0 : this._optimistic.value !== null ? !this._optimistic.value : S, O = !E && (this._draftTemp !== null || g), H = this._draftTemp ?? (g ? Number(p) : l), z = Math.min(m, Math.max(l, H)), W = (z - l) / u * 100, A = t.attributes.current_temperature, F = A != null && A !== "" && !Number.isNaN(Number(A)) ? Number(A) : null, G = F !== null ? Math.min(m, Math.max(l, F)) : null, R = G !== null ? (G - l) / u * 100 : null, U = this._config.humidity_entity ? this.hass.states[this._config.humidity_entity] : void 0, Z = U && U.state !== "unavailable" && U.state !== "unknown" && U.state !== "" ? U.state : t.attributes.current_humidity, tt = Z != null && Z !== "" && !Number.isNaN(Number(Z)) ? Math.round(Number(Z)) : null, I = et(this._config.cold_color, yo), Y = et(this._config.hot_color, wo), pt = X(I), dt = X(Y), ft = X(me), ut = X(Qt), M = X(Pe), V = ke(I, Y, W / 100), st = X(V), mt = R !== null ? ke(I, Y, R / 100) : I, rt = X(mt), it = E ? "var(--mm-icon-color)" : v ? pt : y ? M : w ? ut : _ ? ft : dt, St = E ? "" : Ot(v ? I : y ? Pe : w ? Qt : _ ? me : Y, it), $t = E ? "mdi:thermostat" : v ? "mdi:snowflake" : y ? "mdi:water-percent" : w ? "mdi:fan" : _ ? "mdi:autorenew" : "mdi:fire", gt = O ? `width:${te(W)};opacity:1;background:linear-gradient(to right, ${pt} 0%, ${st} 100%);` : "width:0%;opacity:0;", Lt = ns(
      t.attributes.hvac_action || t.state || "off"
    ), se = {
      heat: {
        id: "heat",
        label: "Heat",
        icon: "mdi:fire",
        col: `color-mix(in srgb, ${dt} 85%, var(--mm-text))`,
        bg: b(Y, 0.18),
        bdr: b(Y, 0.45),
        glow: b(Y, 0.28)
      },
      cool: {
        id: "cool",
        label: "Cool",
        icon: "mdi:snowflake",
        col: `color-mix(in srgb, ${pt} 85%, var(--mm-text))`,
        bg: b(I, 0.18),
        bdr: b(I, 0.45),
        glow: b(I, 0.28)
      },
      heat_cool: {
        id: "heat_cool",
        label: "Auto",
        icon: "mdi:autorenew",
        col: `color-mix(in srgb, ${ft} 85%, var(--mm-text))`,
        bg: b(me, 0.18),
        bdr: b(me, 0.45),
        glow: b(me, 0.28)
      },
      auto: {
        id: "auto",
        label: "Auto",
        icon: "mdi:autorenew",
        col: `color-mix(in srgb, ${ft} 85%, var(--mm-text))`,
        bg: b(me, 0.18),
        bdr: b(me, 0.45),
        glow: b(me, 0.28)
      },
      dry: {
        id: "dry",
        label: "Dry",
        icon: "mdi:water-percent",
        col: `color-mix(in srgb, ${M} 85%, var(--mm-text))`,
        bg: b(Pe, 0.18),
        bdr: b(Pe, 0.45),
        glow: b(Pe, 0.28)
      },
      fan_only: {
        id: "fan_only",
        label: "Fan",
        icon: "mdi:fan",
        col: `color-mix(in srgb, ${ut} 85%, var(--mm-text))`,
        bg: b(Qt, 0.18),
        bdr: b(Qt, 0.45),
        glow: b(Qt, 0.28)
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
    }, Tt = Array.isArray(this._config.hvac_modes) && this._config.hvac_modes.length > 0 ? this._config.hvac_modes : null, Dt = Array.isArray(t.attributes.hvac_modes) ? t.attributes.hvac_modes : [];
    let zt;
    if (Tt)
      zt = Tt;
    else if (Dt.length > 0) {
      const K = Aa.filter((tn) => Dt.includes(tn)), yt = Dt.filter((tn) => !Aa.includes(tn));
      zt = [...K, ...yt];
    } else
      zt = ["heat", "cool", "auto", "fan_only", "off"];
    const jt = zt.map((K) => se[K] ? se[K] : {
      id: K,
      label: this._formatOptionLabel(K),
      icon: "mdi:thermostat",
      col: `color-mix(in srgb, ${ut} 85%, var(--mm-text))`,
      bg: b(Qt, 0.18),
      bdr: b(Qt, 0.45),
      glow: b(Qt, 0.28)
    }), Bt = Array.isArray(t.attributes.fan_modes) ? t.attributes.fan_modes : [], bt = t.attributes.fan_mode, nt = Bt.length > 0 && !E, _t = Array.isArray(t.attributes.swing_modes) ? t.attributes.swing_modes : [], Wt = t.attributes.swing_mode, ot = this._config.show_swing_modes !== !1 && _t.length > 0 && !E, oe = Array.isArray(t.attributes.swing_horizontal_modes) ? t.attributes.swing_horizontal_modes : [], C = t.attributes.swing_horizontal_mode, ct = this._config.show_swing_modes !== !1 && oe.length > 0 && !E, It = Array.isArray(t.attributes.preset_modes) ? t.attributes.preset_modes : [], T = t.attributes.preset_mode, L = It.length > 0 && !E, q = v ? I : y ? Pe : w ? Qt : _ ? me : Y, vt = X(q), wt = t.attributes.supported_features, Ft = wt != null && wt !== "" && !Number.isNaN(Number(wt)), Ut = Ft ? Number(wt) : 0, Zt = !Ft || (Ut & (Ta | Ca)) !== 0 || Dt.includes("off"), de = this._config.show_power === !0 || this._config.show_power !== !1 && Zt, He = zt.find((K) => K !== "off") ?? Dt.find((K) => K !== "off"), Ie = this._optimistic.value === !1 && !S ? "Off" : this._optimistic.value === !0 && S ? He ? this._formatOptionLabel(He) : "On" : Lt, Le = !!this._config.show_steppers && O, Ae = e(t.attributes.humidity), he = Ft && (Ut & xo) !== 0 || Ae !== null, Wi = this._config.show_target_humidity !== !1 && he && !E, Jt = e(t.attributes.min_humidity) ?? 30, ue = e(t.attributes.max_humidity) ?? 99, Zi = e(t.attributes.target_humidity_step), ye = Zi !== null && Zi > 0 ? Zi : 1, vs = ue - Jt > 0 ? ue - Jt : 1, ys = this._draftHumidity ?? (Ae !== null ? Ae : Jt), pe = Math.min(ue, Math.max(Jt, ys)), ws = (pe - Jt) / vs * 100, Qn = ye < 1 ? pe.toFixed(1) : String(Math.round(pe)), Ji = this._config.secondary_info, ta = Ie, Be = Gt(t, Ji, ta), xs = (Ji === "last-changed" || Ji === "last-updated") && Be !== ta, J = !!this._config.read_only, Qi = x(this._config.tap_action) || x(this._config.hold_action) || x(this._config.double_tap_action) || $;
    return d`
      <div class="card ${$ ? "unavailable" : ""} ${J ? "read-only" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${Qi ? "interactive" : ""}"
          role=${Qi ? "button" : f}
          tabindex=${Qi ? "0" : f}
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
            style=${St}
          >
            <ha-icon .icon=${this._config.icon || $t}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">
              ${this._config.name || t.attributes.friendly_name || this._config.entity}
            </div>
            ${(() => {
      const K = this._config.show_schedule ? this._schedule.renderSubtitleBadge({
        disabled: J || $,
        hass: this.hass,
        targetEntityId: this._config.entity,
        hasPrefix: !!Be,
        onOpen: () => this._openScheduleDialog()
      }) : f;
      return !Be && K === f ? "" : xs || !Be ? d`<div class="sub">${Be}${K}</div>` : d`
                    <div class="sub">
                      <span
                        style="color:${E ? "var(--mm-subtle)" : j(it)};font-weight:600;"
                        >${Ie}</span
                      >${K}
                    </div>
                  `;
    })()}
          </div>
          ${F !== null || tt !== null || de || this._config.show_schedule ? d`
                <div class="header-right">
                  ${F !== null || tt !== null ? d`
                        <div class="big-metrics">
                          ${F !== null ? d`<div class="big-temp">${F.toFixed(1)}${o}</div>` : ""}
                          ${tt !== null ? d`
                                <div class="big-humidity" title=${`Humidity: ${tt}%`}>
                                  <ha-icon icon="mdi:water"></ha-icon>
                                  <span>${tt}%</span>
                                </div>
                              ` : ""}
                        </div>
                      ` : ""}
                  ${de ? d`
                        <button
                          type="button"
                          class="power-btn"
                          ?disabled=${J || $}
                          tabindex=${J ? "-1" : f}
                          aria-label=${E ? "Turn on" : "Turn off"}
                          aria-pressed=${E ? "false" : "true"}
                          style=${E ? "" : `background:${b(q, 0.18)};border-color:${b(q, 0.45)};color:${j(vt)};box-shadow:0 0 10px ${b(q, 0.25)};`}
                          @pointerdown=${(K) => K.stopPropagation()}
                          @pointerup=${(K) => K.stopPropagation()}
                          @contextmenu=${(K) => K.stopPropagation()}
                          @keydown=${(K) => K.stopPropagation()}
                          @click=${(K) => {
      K.stopPropagation(), !J && !$ && this._togglePower(E, Ut, Ft, Dt, He);
    }}
                        >
                          <ha-icon .icon=${"mdi:power"}></ha-icon>
                        </button>
                      ` : f}
                  ${this._config.show_schedule ? this._schedule.renderButton({
      disabled: J || $,
      title: "Schedule action",
      hass: this.hass,
      targetEntityId: this._config.entity,
      feedback: this._feedback,
      onOpen: () => this._openScheduleDialog()
    }) : f}
                </div>
              ` : ""}
        </div>

        <div class="slider-wrap ${this._isDragging ? "dragging" : ""} ${O ? "" : "collapsed"}">
          <div class="slider-row">
            ${Le ? d`
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Decrease temperature"
                    ?disabled=${J || $ || z <= l}
                    tabindex=${J ? "-1" : f}
                    @click=${J ? f : () => this._stepTemp(z, -h, l, m, h)}
                  >
                    <ha-icon icon="mdi:minus"></ha-icon>
                  </button>
                ` : f}
            <div class="slider-main">
              <div
                class="bubble ${O ? "" : "hidden"}"
                style="left:${te(W)};color:${j(st)};text-shadow:0 0 10px ${b(V, 0.45)};"
              >
                ${O ? `${h < 1 ? H.toFixed(1) : Math.round(H)}${o}` : ""}
              </div>
              <div class="slider-track-wrap">
                <div class="slider-track">
                  <div class="slider-fill" style=${gt}></div>
                  ${R !== null ? d`
                        <div
                          class="curr-marker"
                          title=${`Current: ${F.toFixed(1)}${o}`}
                          style="left:${te(R)};background:${rt};box-shadow:0 0 0 1px ${b(mt, 0.55)}, 0 0 10px ${b(mt, 0.75)};"
                        ></div>
                      ` : ""}
                </div>
                <input
                  type="range"
                  class=${O ? "" : "hidden-thumb"}
                  ?disabled=${!O || J}
                  tabindex=${J ? "-1" : f}
                  min=${l}
                  max=${m}
                  step=${h}
                  .value=${String(z)}
                  aria-label="Target temperature"
                  aria-valuetext=${`${h < 1 ? H.toFixed(1) : Math.round(H)}${o}`}
                  style="--thumb-color:${st};--thumb-glow:${b(V, 0.55)};"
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
                    ?disabled=${J || $ || z >= m}
                    tabindex=${J ? "-1" : f}
                    @click=${J ? f : () => this._stepTemp(z, h, l, m, h)}
                  >
                    <ha-icon icon="mdi:plus"></ha-icon>
                  </button>
                ` : f}
          </div>
          <div class="range-labels">
            <span>${l}${o}</span>
            <span>${m}${o}</span>
          </div>
        </div>

        ${jt.length > 0 ? d`
              <div
                class="modes"
                role="group"
                aria-label="HVAC mode"
                style="grid-template-columns: repeat(${Math.min(jt.length, 6)}, minmax(0, 1fr));"
              >
                ${jt.map((K) => {
      const yt = K.id === "auto" && !zt.includes("heat_cool") ? _ : t.state === K.id;
      return d`
                    <button
                      type="button"
                      class="mode-btn"
                      ?disabled=${J || $}
                      aria-disabled=${J || $ ? "true" : f}
                      aria-pressed=${yt ? "true" : "false"}
                      style=${yt ? `background:${K.bg};border-color:${K.bdr};color:${K.col};box-shadow:0 0 14px ${K.glow};` : ""}
                      @click=${J ? f : () => this._setMode(K.id)}
                    >
                      <ha-icon .icon=${K.icon}></ha-icon>
                      <span>${K.label}</span>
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
                  ${Bt.map((K) => {
      const yt = bt === K;
      return d`
                      <button
                        type="button"
                        class="fan-pill ${yt ? "active" : ""}"
                        ?disabled=${J || $}
                        aria-disabled=${J || $ ? "true" : f}
                        aria-pressed=${yt ? "true" : "false"}
                        style=${yt ? `background:${b(Qt, 0.18)};border-color:${b(Qt, 0.45)};color:color-mix(in srgb, ${ut} 85%, var(--mm-text));box-shadow:0 0 10px ${b(Qt, 0.25)};` : ""}
                        @click=${J ? f : () => this._setFanMode(K)}
                      >
                        ${this._formatOptionLabel(K)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${ot ? d`
              <div class="fan-row mm-pill-section" role="group" aria-label="Swing mode">
                <span class="fan-label mm-pill-label">
                  <ha-icon icon="mdi:arrow-oscillating"></ha-icon>
                  <span>Swing</span>
                </span>
                <div class="fan-pills mm-pill-list">
                  ${_t.map((K) => {
      const yt = Wt === K;
      return d`
                      <button
                        type="button"
                        class="fan-pill ${yt ? "active" : ""}"
                        ?disabled=${J || $}
                        aria-disabled=${J || $ ? "true" : f}
                        aria-pressed=${yt ? "true" : "false"}
                        style=${yt ? `background:${b(q, 0.18)};border-color:${b(q, 0.45)};color:color-mix(in srgb, ${vt} 85%, var(--mm-text));box-shadow:0 0 10px ${b(q, 0.25)};` : ""}
                        @click=${J ? f : () => this._setSwingMode(K)}
                      >
                        ${this._formatOptionLabel(K)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${ct ? d`
              <div class="fan-row mm-pill-section" role="group" aria-label="Horizontal swing mode">
                <span class="fan-label mm-pill-label">
                  <ha-icon .icon=${"mdi:arrow-left-right"}></ha-icon>
                  <span>H-Swing</span>
                </span>
                <div class="fan-pills mm-pill-list">
                  ${oe.map((K) => {
      const yt = C === K;
      return d`
                      <button
                        type="button"
                        class="fan-pill ${yt ? "active" : ""}"
                        ?disabled=${J || $}
                        aria-disabled=${J || $ ? "true" : f}
                        aria-pressed=${yt ? "true" : "false"}
                        style=${yt ? `background:${b(q, 0.18)};border-color:${b(q, 0.45)};color:color-mix(in srgb, ${vt} 85%, var(--mm-text));box-shadow:0 0 10px ${b(q, 0.25)};` : ""}
                        @click=${J ? f : () => this._setSwingHorizontalMode(K)}
                      >
                        ${this._formatOptionLabel(K)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${L ? d`
              <div class="fan-row mm-pill-section" role="group" aria-label="Preset mode">
                <span class="fan-label mm-pill-label">
                  <ha-icon icon="mdi:tune-variant"></ha-icon>
                  <span>Preset</span>
                </span>
                <div class="fan-pills mm-pill-list">
                  ${It.map((K) => {
      const yt = T === K;
      return d`
                      <button
                        type="button"
                        class="fan-pill ${yt ? "active" : ""}"
                        ?disabled=${J || $}
                        aria-disabled=${J || $ ? "true" : f}
                        aria-pressed=${yt ? "true" : "false"}
                        style=${yt ? `background:${b(q, 0.18)};border-color:${b(q, 0.45)};color:color-mix(in srgb, ${vt} 85%, var(--mm-text));box-shadow:0 0 10px ${b(q, 0.25)};` : ""}
                        @click=${J ? f : () => this._setPresetMode(K)}
                      >
                        ${this._formatOptionLabel(K)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${Wi ? d`
              <div class="humidity-control" role="group" aria-label="Target humidity">
                <div class="humidity-header">
                  <span class="fan-label mm-pill-label">
                    <ha-icon icon="mdi:water-percent"></ha-icon>
                    <span>Humidity</span>
                  </span>
                  <span class="humidity-value">${Qn}%</span>
                </div>
                <div class="humidity-slider-row">
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Decrease humidity"
                    ?disabled=${J || $ || pe <= Jt}
                    tabindex=${J ? "-1" : f}
                    @click=${J ? f : () => this._stepHumidity(pe, -ye, Jt, ue, ye)}
                  >
                    <ha-icon icon="mdi:minus"></ha-icon>
                  </button>
                  <div class="slider-track-wrap">
                    <div class="slider-track">
                      <div
                        class="slider-fill"
                        style="width:${te(ws)};opacity:1;background:${pt};"
                      ></div>
                    </div>
                    <input
                      type="range"
                      ?disabled=${J || $}
                      tabindex=${J ? "-1" : f}
                      min=${Jt}
                      max=${ue}
                      step=${ye}
                      .value=${String(pe)}
                      aria-label="Target humidity"
                      aria-valuetext=${`${Qn}%`}
                      style="--thumb-color:${pt};--thumb-glow:${b(I, 0.55)};"
                      @input=${this._onHumidityInput}
                      @change=${(K) => this._onHumidityChange(K, Jt, ue, ye)}
                    />
                  </div>
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Increase humidity"
                    ?disabled=${J || $ || pe >= ue}
                    tabindex=${J ? "-1" : f}
                    @click=${J ? f : () => this._stepHumidity(pe, ye, Jt, ue, ye)}
                  >
                    <ha-icon icon="mdi:plus"></ha-icon>
                  </button>
                </div>
              </div>
            ` : f}
      </div>

      ${this._config.show_schedule ? this._renderScheduleDialog(
      t,
      this._config.name || t.attributes.friendly_name || this._config.entity,
      l,
      m,
      h,
      o
    ) : f}
    `;
  }
  _renderScheduleDialog(t, e, i, n, a, s) {
    const c = Array.isArray(t.attributes.hvac_modes) && t.attributes.hvac_modes.length > 0 ? t.attributes.hvac_modes : ["off", "heat", "cool", "dry", "fan_only", "auto"], o = Array.isArray(t.attributes.fan_modes) && t.attributes.fan_modes.length > 0 ? t.attributes.fan_modes : ["auto", "low", "medium", "high"];
    return this._schedule.renderDialog({
      hass: this.hass,
      entity: t,
      feedback: this._feedback,
      targetEntityId: this._config.entity,
      title: `Schedule ${e}`,
      actionLabel: "HVAC Mode",
      actions: c.map((l) => ({
        value: l,
        label: this._formatOptionLabel(l)
      })),
      modeLabel: "Fan Mode",
      modes: o,
      tempLabel: `Temperature (${s})`,
      tempMin: i,
      tempMax: n,
      tempStep: a,
      onSubmit: ({ minutes: l, action: m, mode: h, temperature: u }) => {
        const p = this._config.entity, g = m === "off" ? "Turn off" : this._formatOptionLabel(m), v = Array.isArray(t.attributes.fan_modes) && t.attributes.fan_modes.length > 0, y = [
          {
            action: "climate.set_hvac_mode",
            target: { entity_id: p },
            data: { hvac_mode: m }
          }
        ];
        m !== "off" && !Number.isNaN(u) && y.push({
          action: "climate.set_temperature",
          target: { entity_id: p },
          data: { temperature: u }
        }), m !== "off" && h && v && y.push({
          action: "climate.set_fan_mode",
          target: { entity_id: p },
          data: { fan_mode: h }
        }), this._schedule.scheduleWithBackend({
          hass: this.hass,
          targetEntityId: p,
          aliasName: e,
          notifyService: this._config.schedule_notify_service,
          minutes: l,
          label: g,
          steps: y,
          feedback: this._feedback
        });
      }
    });
  }
};
Di.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftTemp: { state: !0 },
  _draftHumidity: { state: !0 }
}, Di.styles = [
  Et,
  li,
  ls,
  Ce,
  be,
  lt`
      .card {
        height: 100%;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-card);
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
        font-size: var(--mm-title-size);
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .sub {
        font-size: var(--mm-sub-size);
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
        border-radius: var(--mm-radius-btn);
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
        border-radius: var(--mm-radius-pill);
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
let Sn = Di;
xt("matte-climate-card", Sn);
const ko = [56, 189, 248], Ea = [245, 158, 11], So = 8, To = 250;
function ln(r) {
  return r.replace(/_/g, " ").replace(/^\w/, (t) => t.toUpperCase());
}
const Ri = class Ri extends ht {
  constructor() {
    super(), this._ticker = new ie(this), this._feedback = new Pt(this), this._schedule = new ve(this), this._optimistic = new Oe(this), this._lastEntityRef = null, this._clearDraftTimer = null, this._tempDebounceTimer = null, this._isDragging = !1, this._gesture = new At({
      onTap: () => {
        !this.hass || !this._config || (x(this._config.tap_action) ? N(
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
        var t;
        return x((t = this._config) == null ? void 0 : t.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._draftTemp = null;
  }
  _isEntityUnavailable() {
    var t, e;
    return qt((e = this.hass) == null ? void 0 : e.states[((t = this._config) == null ? void 0 : t.entity) ?? ""]);
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), this._ticker.sync((t = this._config) == null ? void 0 : t.secondary_info);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._gesture.clear(), this._feedback.clear(), this._schedule.clear(), this._optimistic.clear(), this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null), this._tempDebounceTimer !== null && (window.clearTimeout(this._tempDebounceTimer), this._tempDebounceTimer = null), this._ticker.clear();
  }
  willUpdate(t) {
    var e, i;
    t.has("hass") && ((e = this._config) != null && e.entity) && this._optimistic.reconcile((i = this.hass) == null ? void 0 : i.states[this._config.entity]);
  }
  shouldUpdate(t) {
    var i, n, a, s;
    const e = (i = this._config) == null ? void 0 : i.entity;
    return ne(t, this.hass, [
      e,
      e ? ee(e).timerEntityId : void 0,
      (n = this._config) == null ? void 0 : n.power_entity,
      (a = this._config) == null ? void 0 : a.time_left_entity,
      ...((s = this._config) == null ? void 0 : s.switches) ?? []
    ]);
  }
  updated(t) {
    var e, i, n;
    if (t.has("hass") && this._draftTemp !== null && !this._isDragging && this._tempDebounceTimer === null) {
      const a = (i = this.hass) == null ? void 0 : i.states[((e = this._config) == null ? void 0 : e.entity) ?? ""];
      a && a !== this._lastEntityRef && (this._draftTemp = null, this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null));
    }
    this._schedule.syncSelects(this.shadowRoot), this._schedule.syncHaTimer(this.hass, (n = this._config) == null ? void 0 : n.entity);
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
        P(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Q("Controls", "mdi:tune-variant", [
          P(
            { name: "show_power", selector: { boolean: {} } },
            { name: "show_schedule", selector: { boolean: {} } }
          ),
          P(
            { name: "show_modes", selector: { boolean: {} } },
            { name: "show_steppers", selector: { boolean: {} } }
          ),
          { name: "read_only", selector: { boolean: {} } },
          P(
            {
              name: "power_entity",
              selector: { entity: { domain: "sensor", device_class: "power" } }
            },
            {
              name: "time_left_entity",
              selector: { entity: { domain: "sensor" } }
            }
          ),
          {
            name: "switches",
            selector: { entity: { domain: ["switch", "input_boolean"], multiple: !0 } }
          }
        ]),
        Q("Temperature Range & Colors", "mdi:thermometer-lines", [
          P(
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
          P(
            { name: "cold_color", selector: { color_rgb: {} } },
            { name: "hot_color", selector: { color_rgb: {} } }
          )
        ]),
        Q("Appearance", "mdi:palette-outline", [
          P(
            {
              name: "accent",
              selector: {
                select: {
                  options: Xt,
                  mode: "dropdown"
                }
              }
            },
            {
              name: "secondary_info",
              selector: {
                select: {
                  options: ae,
                  mode: "dropdown"
                }
              }
            }
          )
        ]),
        Rt()
      ],
      computeLabel: Mt({
        entity: "Water Heater Entity",
        min_temp: "Minimum Temperature",
        max_temp: "Maximum Temperature",
        step: "Temperature Step",
        switches: "Nested Switches",
        cold_color: "Cold Color",
        hot_color: "Hot Color"
      }),
      computeHelper: Nt({
        switches: "Displayed in a 2×2 switch grid below the slider.",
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
    var i;
    this._isDragging = !1, this._draftTemp = t, this._lastEntityRef = ((i = this.hass) == null ? void 0 : i.states[this._config.entity]) ?? null, this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null), B(this, e), this._tempDebounceTimer !== null && window.clearTimeout(this._tempDebounceTimer), this._tempDebounceTimer = window.setTimeout(() => {
      var a;
      this._tempDebounceTimer = null, this._lastEntityRef = ((a = this.hass) == null ? void 0 : a.states[this._config.entity]) ?? null, this._clearDraftTimer !== null && window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = window.setTimeout(() => {
        this._draftTemp = null, this._clearDraftTimer = null;
      }, 1500);
      const n = this.hass.callService(
        "water_heater",
        "set_temperature",
        { temperature: t },
        { entity_id: this._config.entity }
      );
      n && typeof n.catch == "function" && n.catch(() => {
        this._draftTemp = null;
      }), this._feedback.track(n);
    }, To);
  }
  _onChange(t) {
    var i;
    if ((i = this._config) != null && i.read_only) return;
    const e = Number(t.target.value);
    this._commitTemp(e, "light");
  }
  _stepTemp(t, e, i, n, a) {
    var l;
    if ((l = this._config) != null && l.read_only) return;
    const s = Math.min(n, Math.max(i, t + e)), c = Number((i + Math.round((s - i) / a) * a).toFixed(2)), o = Math.min(n, Math.max(i, c));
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
    var C, ct, It, T;
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return Yt(this._config.entity);
    const e = (L) => {
      if (L == null || L === "") return null;
      const q = Number(L);
      return Number.isFinite(q) ? q : null;
    }, i = (It = (ct = (C = this.hass) == null ? void 0 : C.config) == null ? void 0 : ct.unit_system) == null ? void 0 : It.temperature, n = e(t.attributes.min_temp), a = e(t.attributes.max_temp), s = e(t.attributes.target_temp_step), c = i === "°F" || !i && (a !== null && a > 100 || this._config.max_temp !== void 0 && this._config.max_temp > 100), o = i || (c ? "°F" : "°C"), l = this._config.min_temp ?? (n !== null ? n : c ? 100 : 40), m = this._config.max_temp ?? (a !== null ? a : c ? 165 : 75), h = this._config.step ?? (s !== null && s > 0 ? s : 1), u = t.attributes.temperature, p = u != null && u !== "" && !Number.isNaN(Number(u)), g = t.state === "unavailable" || t.state === "unknown", v = t.state === "off" || g, y = g ? !0 : this._optimistic.value !== null ? !this._optimistic.value : v, w = !y && (this._draftTemp !== null || p), _ = this._draftTemp ?? (p ? Number(u) : l), $ = Math.min(m, Math.max(l, _)), S = m - l || 1, E = ($ - l) / S * 100, O = t.attributes.current_temperature, z = O != null && O !== "" && !Number.isNaN(Number(O)) ? Number(O) : null, W = z !== null ? Math.min(m, Math.max(l, z)) : null, A = W !== null ? (W - l) / S * 100 : null, D = et(this._config.cold_color, ko), F = et(this._config.hot_color, Ea), G = X(D);
    X(F);
    const R = ke(D, F, E / 100), U = X(R), Z = A !== null ? ke(D, F, A / 100) : null, at = Z !== null ? X(Z) : "", tt = this._config.accent || "amber", I = k[tt], Y = et(
      I ? I.hex : tt,
      et(k.amber.hex, Ea)
    ), pt = I ? I.hex : X(Y), dt = y ? "" : Ot(Y, pt), ft = w ? `width:${te(E)};opacity:1;background:linear-gradient(to right, ${G} 0%, ${U} 100%);` : "width:0%;opacity:0;", ut = this._config.power_entity ? this.hass.states[this._config.power_entity] : void 0, M = ut && ut.state !== "unavailable" && ut.state !== "unknown" && ut.state !== "" ? Number(ut.state) : NaN, V = Number.isFinite(M), st = V ? M : 0, mt = y ? t.state === "off" ? "Off" : ln(t.state) : "On", rt = Math.round(st), it = V ? st > 10 ? `Heating · ${rt} W` : `${rt} W standby` : !y && t.state !== "on" ? ln(t.state) : "", Ht = this._config.time_left_entity ? this.hass.states[this._config.time_left_entity] : void 0, St = ii(es(Ht)), $t = [it, St].filter(Boolean).join(" · "), gt = t.attributes.supported_features, Lt = gt != null && gt !== "" && !Number.isNaN(Number(gt)), se = Lt ? Number(gt) : 0, Tt = this._config.show_power === !0 || this._config.show_power !== !1 && (!Lt || (se & So) !== 0), Dt = Array.isArray(t.attributes.operation_list) ? t.attributes.operation_list : [], zt = t.attributes.operation_mode ?? t.state, jt = this._config.show_modes !== !1 && Dt.length > 0, Bt = !!this._config.show_steppers && w, bt = this._config.secondary_info, nt = $t ? `${mt} · ${$t}` : mt, _t = Gt(t, bt, nt), Wt = (bt === "last-changed" || bt === "last-updated") && _t !== nt, ot = !!this._config.read_only, oe = x(this._config.tap_action) || x(this._config.hold_action) || x(this._config.double_tap_action) || g;
    return d`
      <div class="card ${g ? "unavailable" : ""} ${ot ? "read-only" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${oe ? "interactive" : ""}"
          role=${oe ? "button" : f}
          tabindex=${oe ? "0" : f}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointercancel=${this._gesture.onPointerCancel}
          @pointerup=${this._gesture.onPointerUp}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div class="icon-circle" style=${dt}>
            <ha-icon
              .icon=${this._config.icon || t.attributes.icon || "mdi:water-boiler"}
            ></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">
              ${this._config.name || t.attributes.friendly_name || this._config.entity}
            </div>
            ${(() => {
      const L = this._config.show_schedule ? this._schedule.renderSubtitleBadge({
        disabled: ot || g,
        hass: this.hass,
        targetEntityId: this._config.entity,
        hasPrefix: !!_t,
        onOpen: () => {
          const q = Array.isArray(t.attributes.operation_list) ? t.attributes.operation_list : [];
          this._schedule.openDialog({
            minutes: 30,
            action: y ? "turn_on" : "turn_off",
            mode: String(t.attributes.operation_mode || q[0] || ""),
            temperature: p ? Number(u) : $
          });
        }
      }) : f;
      return !_t && L === f ? "" : Wt || !_t ? d`<div class="sub">${_t}${L}</div>` : d`
                    <div class="sub">
                      <span
                        style="color:${y ? "var(--mm-subtle)" : j(k.green.hex)};font-weight:600;"
                        >${mt}</span
                      >${$t ? ` · ${$t}` : ""}${L}
                    </div>
                  `;
    })()}
          </div>
          ${z !== null || Tt || this._config.show_schedule ? d`
                <div class="header-right">
                  ${z !== null ? d`<div class="big-temp">${z.toFixed(1)}${o}</div>` : ""}
                  ${Tt ? d`
                        <button
                          type="button"
                          class="power-btn"
                          ?disabled=${ot || g}
                          tabindex=${ot ? "-1" : f}
                          aria-label=${y ? "Turn on" : "Turn off"}
                          aria-pressed=${y ? "false" : "true"}
                          style=${y ? "" : `background:${b(R, 0.18)};border-color:${b(R, 0.45)};color:${j(U)};box-shadow:0 0 10px ${b(R, 0.25)};`}
                          @pointerdown=${(L) => L.stopPropagation()}
                          @pointerup=${(L) => L.stopPropagation()}
                          @contextmenu=${(L) => L.stopPropagation()}
                          @keydown=${(L) => L.stopPropagation()}
                          @click=${(L) => {
      L.stopPropagation(), !ot && !g && this._togglePower(y);
    }}
                        >
                          <ha-icon icon="mdi:power"></ha-icon>
                        </button>
                      ` : f}
                  ${this._config.show_schedule ? this._schedule.renderButton({
      disabled: ot || g,
      hass: this.hass,
      targetEntityId: this._config.entity,
      feedback: this._feedback,
      onOpen: () => {
        const L = Array.isArray(t.attributes.operation_list) ? t.attributes.operation_list : [];
        this._schedule.openDialog({
          minutes: 30,
          action: y ? "turn_on" : "turn_off",
          mode: String(t.attributes.operation_mode || L[0] || ""),
          temperature: p ? Number(u) : $
        });
      }
    }) : f}
                </div>
              ` : ""}
        </div>

        <div class="slider-wrap ${this._isDragging ? "dragging" : ""} ${w ? "" : "collapsed"}">
          <div class="slider-row">
            ${Bt ? d`
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Decrease temperature"
                    ?disabled=${ot || g || $ <= l}
                    tabindex=${ot ? "-1" : f}
                    @click=${ot ? f : () => this._stepTemp($, -h, l, m, h)}
                  >
                    <ha-icon icon="mdi:minus"></ha-icon>
                  </button>
                ` : f}
            <div class="slider-main">
              <div
                class="bubble ${w ? "" : "hidden"}"
                style="left:${te(E)};color:${j(U)};text-shadow:0 0 10px ${b(R, 0.45)};"
              >
                ${w ? `${h < 1 ? _.toFixed(1) : Math.round(_)}${o}` : ""}
              </div>
              <div class="slider-track-wrap">
                <div class="slider-track">
                  <div class="slider-fill" style=${ft}></div>
                  ${A !== null && Z !== null ? d`
                        <div
                          class="curr-marker"
                          title=${`Current: ${z.toFixed(1)}${o}`}
                          style="left:${te(A)};background:${at};box-shadow:0 0 8px ${b(Z, 0.75)};"
                        ></div>
                      ` : ""}
                </div>
                <input
                  type="range"
                  class=${w ? "" : "hidden-thumb"}
                  ?disabled=${!w || ot}
                  tabindex=${ot ? "-1" : f}
                  min=${l}
                  max=${m}
                  step=${h}
                  .value=${String($)}
                  aria-label="Target temperature"
                  aria-valuetext=${`${h < 1 ? _.toFixed(1) : Math.round(_)}${o}`}
                  style="--thumb-color:${U};--thumb-glow:${b(R, 0.55)};"
                  @input=${this._onInput}
                  @change=${this._onChange}
                />
              </div>
            </div>
            ${Bt ? d`
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Increase temperature"
                    ?disabled=${ot || g || $ >= m}
                    tabindex=${ot ? "-1" : f}
                    @click=${ot ? f : () => this._stepTemp($, h, l, m, h)}
                  >
                    <ha-icon icon="mdi:plus"></ha-icon>
                  </button>
                ` : f}
          </div>
          <div class="range-labels">
            <span>${l}${o}</span>
            <span>${m}${o}</span>
          </div>
        </div>

        ${jt ? d`
              <div class="modes-row mm-pill-section" role="group" aria-label="Operation mode">
                <span class="modes-label mm-pill-label">
                  <ha-icon icon="mdi:tune-variant"></ha-icon>
                  <span>Mode</span>
                </span>
                <div class="mode-pills mm-pill-list">
                  ${Dt.map((L) => {
      const q = zt === L, wt = L.toLowerCase() === "off" ? "background:color-mix(in srgb, var(--mm-text) 12%, var(--mm-bg-inner));border-color:color-mix(in srgb, var(--mm-text) 28%, transparent);color:var(--mm-text);" : `background:${b(R, 0.18)};border-color:${b(R, 0.45)};color:${j(U)};box-shadow:0 0 10px ${b(R, 0.25)};`;
      return d`
                      <button
                        type="button"
                        class="mode-pill ${q ? "active" : ""}"
                        ?disabled=${ot || g}
                        aria-disabled=${ot ? "true" : f}
                        aria-pressed=${q ? "true" : "false"}
                        style=${q ? wt : ""}
                        @click=${ot ? f : () => this._setOperationMode(L)}
                      >
                        ${ln(L)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${(T = this._config.switches) != null && T.length ? d`
              <div class="switches">
                ${this._config.switches.map((L) => {
      const q = this.hass.states[L];
      if (!q) return "";
      const vt = q.state === "unavailable", wt = !vt && q.state === "on", Ft = (q.attributes.friendly_name || L).replace(/^(?:Electric\s+)?Water Heater\s+/i, ""), Ut = () => {
        var Zt;
        if (!((Zt = this._config) != null && Zt.read_only))
          if (vt)
            B(this, "light"), Kt(this, L);
          else {
            B(this, "selection");
            const de = L.split(".")[0] || "switch";
            this._feedback.run(
              () => this.hass.callService(de, "toggle", {}, {
                entity_id: L
              })
            );
          }
      };
      return d`
                    <div
                      class="sw-tile ${wt ? "on" : ""} ${vt ? "unavailable" : ""}"
                      role=${ot ? f : "button"}
                      tabindex=${ot ? f : "0"}
                      aria-pressed=${wt ? "true" : "false"}
                      aria-label=${`${Ft}: ${q.state}`}
                      @click=${ot ? f : Ut}
                      @keydown=${ot ? f : (Zt) => {
        (Zt.key === "Enter" || Zt.key === " ") && (Zt.preventDefault(), Ut());
      }}
                      @contextmenu=${ot ? f : (Zt) => {
        var de;
        (de = this._config) != null && de.read_only || (Zt.preventDefault(), B(this, "light"), Kt(this, L));
      }}
                    >
                      <div class="sw-icon">
                        <ha-icon
                          .icon=${q.attributes.icon || "mdi:toggle-switch"}
                        ></ha-icon>
                      </div>
                      <div class="sw-info">
                        <div class="sw-name">${Ft}</div>
                        <div class="sw-state">${q.state}</div>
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
      tempMax: m,
      tempStep: h,
      showTempForActions: ["turn_on", "set_mode"],
      onSubmit: ({ minutes: L, action: q, mode: vt, temperature: wt }) => {
        const Ft = q === "turn_off" ? "Turn off" : q === "set_mode" ? `${vt || "Set"} ${wt}${o}` : `Turn on ${wt}${o}`, Ut = [];
        q === "turn_off" ? Ut.push({
          action: "water_heater.turn_off",
          target: { entity_id: this._config.entity }
        }) : (q === "turn_on" && Ut.push({
          action: "water_heater.turn_on",
          target: { entity_id: this._config.entity }
        }), vt && Ut.push({
          action: "water_heater.set_operation_mode",
          target: { entity_id: this._config.entity },
          data: { operation_mode: vt }
        }), Number.isNaN(wt) || Ut.push({
          action: "water_heater.set_temperature",
          target: { entity_id: this._config.entity },
          data: { temperature: wt }
        })), this._schedule.scheduleWithBackend({
          hass: this.hass,
          targetEntityId: this._config.entity,
          aliasName: this._config.name || t.attributes.friendly_name || this._config.entity,
          notifyService: this._config.schedule_notify_service,
          minutes: L,
          label: Ft,
          feedback: this._feedback,
          steps: Ut
        });
      }
    }) : f}
    `;
  }
};
Ri.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftTemp: { state: !0 }
}, Ri.styles = [
  Et,
  li,
  ls,
  Ce,
  be,
  lt`
      .card {
        height: 100%;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-card);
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
        font-size: var(--mm-title-size);
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .sub {
        font-size: var(--mm-sub-size);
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
        border-radius: var(--mm-radius-pill);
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
let Tn = Ri;
xt("matte-water-heater-card", Tn);
function We(r) {
  if (!Array.isArray(r)) return [];
  const t = /* @__PURE__ */ new Set(), e = [];
  for (const i of r) {
    if (typeof i != "string") continue;
    const n = i.trim();
    !n || t.has(n) || (t.add(n), e.push(n));
  }
  return e;
}
function gs(r) {
  if (typeof r == "string") {
    const e = r.trim();
    return e ? { entity: e } : null;
  }
  if (!r || typeof r != "object") return null;
  const t = {};
  return typeof r.entity == "string" && r.entity.trim() && (t.entity = r.entity.trim()), typeof r.name == "string" && r.name.trim() && (t.name = r.name.trim()), typeof r.icon == "string" && r.icon.trim() && (t.icon = r.icon.trim()), r.rgb_color !== void 0 && (t.rgb_color = r.rgb_color), r.color_temp_kelvin !== void 0 && r.color_temp_kelvin !== null && Number.isFinite(Number(r.color_temp_kelvin)) && (t.color_temp_kelvin = Math.round(Number(r.color_temp_kelvin))), r.brightness_pct !== void 0 && r.brightness_pct !== null && Number.isFinite(Number(r.brightness_pct)) && (t.brightness_pct = Math.min(100, Math.max(1, Math.round(Number(r.brightness_pct))))), typeof r.effect == "string" && r.effect.trim() && (t.effect = r.effect.trim()), !t.entity && !t.name && t.rgb_color === void 0 && t.color_temp_kelvin === void 0 && t.brightness_pct === void 0 && !t.effect ? null : t;
}
function Co(r) {
  var a, s, c;
  const t = (a = r.entity) == null ? void 0 : a.trim(), e = (s = r.name) == null ? void 0 : s.trim(), i = (c = r.icon) == null ? void 0 : c.trim();
  if (t && !e && !i && r.rgb_color === void 0 && r.color_temp_kelvin === void 0 && r.brightness_pct === void 0 && !r.effect)
    return t;
  const n = {};
  return t && (n.entity = t), e && (n.name = e), i && (n.icon = i), r.rgb_color !== void 0 && (n.rgb_color = r.rgb_color), r.color_temp_kelvin !== void 0 && (n.color_temp_kelvin = r.color_temp_kelvin), r.brightness_pct !== void 0 && (n.brightness_pct = r.brightness_pct), r.effect && (n.effect = r.effect), n;
}
const Ao = [2700, 4e3, 5500], Eo = /* @__PURE__ */ new Set(["hs", "xy", "rgb", "rgbw", "rgbww"]), Po = [
  { label: "Warm", rgb: [255, 196, 120] },
  { label: "Amber", rgb: [245, 158, 11] },
  { label: "Coral", rgb: [248, 113, 113] },
  { label: "Rose", rgb: [244, 114, 182] },
  { label: "Violet", rgb: [167, 139, 250] },
  { label: "Blue", rgb: [96, 165, 250] },
  { label: "Cyan", rgb: [56, 189, 248] },
  { label: "Mint", rgb: [52, 211, 153] }
], De = [245, 158, 11], dn = [255, 179, 71], mn = [207, 232, 255];
function Pa(r, t) {
  return Math.abs(r[0] - t[0]) <= 10 && Math.abs(r[1] - t[1]) <= 10 && Math.abs(r[2] - t[2]) <= 10;
}
const zi = class zi extends ht {
  constructor() {
    super(), this._isDragging = !1, this._isDraggingKelvin = !1, this._lastEntityRef = null, this._lastRgbEntityRef = null, this._lastKelvinEntityRef = null, this._lastSceneRef = null, this._clearDraftTimer = null, this._clearRgbDraftTimer = null, this._clearKelvinDraftTimer = null, this._clearSceneTimer = null, this._ticker = new ie(this), this._feedback = new Pt(this), this._schedule = new ve(this), this._optimistic = new Oe(this), this._gesture = new At({
      onTap: () => {
        const t = this._effectiveTapAction();
        !this.hass || !this._config || !x(t) || N(
          this,
          this.hass,
          t,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onHold: () => {
        !this.hass || !this._config || !x(this._config.hold_action) || N(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || !x(this._config.double_tap_action) || N(
          this,
          this.hass,
          this._config.double_tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => x(this._effectiveTapAction()),
      hasHold: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._draftPct = null, this._draftRgb = null, this._draftKelvin = null, this._draftScene = null, this._modeTab = null;
  }
  _isEntityUnavailable() {
    var e, i, n, a;
    const t = (a = (n = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : a.state;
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
    var e, i, n, a;
    if (t.has("hass") && ((e = this._config) != null && e.entity)) {
      const s = (i = this.hass) == null ? void 0 : i.states[this._config.entity];
      this._optimistic.reconcile(s), !this._isDragging && this._draftPct !== null && s !== this._lastEntityRef && (this._draftPct = null), this._draftRgb !== null && s !== this._lastRgbEntityRef && (this._draftRgb = null), !this._isDraggingKelvin && this._draftKelvin !== null && s !== this._lastKelvinEntityRef && (this._draftKelvin = null);
    }
    t.has("hass") && this._draftScene !== null && ((n = this._config) != null && n.scene_entity) && ((a = this.hass) == null ? void 0 : a.states[this._config.scene_entity]) !== this._lastSceneRef && (this._draftScene = null);
  }
  shouldUpdate(t) {
    var n, a, s;
    const e = (n = this._config) == null ? void 0 : n.entity, i = (((a = this._config) == null ? void 0 : a.presets) ?? []).map(
      (c) => typeof c == "string" ? c : c == null ? void 0 : c.entity
    );
    return ne(t, this.hass, [
      e,
      e ? ee(e).timerEntityId : void 0,
      (s = this._config) == null ? void 0 : s.scene_entity,
      ...i
    ]);
  }
  updated() {
    var t;
    this._schedule.syncSelects(this.shadowRoot), this._schedule.syncHaTimer(this.hass, (t = this._config) == null ? void 0 : t.entity);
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
    var i, n, a, s, c, o, l;
    const t = !!((i = this._config) != null && i.scene_entity) && We((n = this._config) == null ? void 0 : n.pinned_scenes).length > 0 || Array.isArray((a = this._config) == null ? void 0 : a.presets) && this._config.presets.length > 0;
    return ((s = this._config) == null ? void 0 : s.dimmable) === !1 && ((c = this._config) == null ? void 0 : c.color_support) === !1 && ((o = this._config) == null ? void 0 : o.color_temp) === !1 && !t && !((l = this._config) != null && l.show_effects) ? 1 : 3;
  }
  getGridOptions() {
    var i, n, a, s, c, o, l;
    const t = !!((i = this._config) != null && i.scene_entity) && We((n = this._config) == null ? void 0 : n.pinned_scenes).length > 0 || Array.isArray((a = this._config) == null ? void 0 : a.presets) && this._config.presets.length > 0;
    return ((s = this._config) == null ? void 0 : s.dimmable) === !1 && ((c = this._config) == null ? void 0 : c.color_support) === !1 && ((o = this._config) == null ? void 0 : o.color_temp) === !1 && !t && !((l = this._config) != null && l.show_effects) ? { columns: 6, rows: 1, min_columns: 6, min_rows: 1 } : { columns: 12, rows: "auto", min_columns: 6 };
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
    }, 1500), B(this, "selection");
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
    var c;
    if (B(this, "selection"), t.entity) {
      const o = t.entity.includes(".") ? t.entity.split(".")[0] : "scene";
      this._feedback.run(
        () => this.hass.callService(o, "turn_on", {}, { entity_id: t.entity })
      );
      return;
    }
    const e = (c = this.hass) == null ? void 0 : c.states[this._config.entity], i = {};
    let n = !1, a = !1, s = !1;
    if (t.rgb_color !== void 0) {
      const o = et(t.rgb_color, De);
      i.rgb_color = o, this._draftRgb = o, this._lastRgbEntityRef = e ?? null, n = !0, this._clearRgbDraftTimer !== null && window.clearTimeout(this._clearRgbDraftTimer), this._clearRgbDraftTimer = window.setTimeout(() => {
        this._draftRgb = null, this._clearRgbDraftTimer = null;
      }, 1500);
    } else if (t.color_temp_kelvin !== void 0) {
      const o = Math.round(Number(t.color_temp_kelvin));
      i.color_temp_kelvin = o, this._draftKelvin = o, this._lastKelvinEntityRef = e ?? null, a = !0, this._clearKelvinDraftTimer !== null && window.clearTimeout(this._clearKelvinDraftTimer), this._clearKelvinDraftTimer = window.setTimeout(() => {
        this._draftKelvin = null, this._clearKelvinDraftTimer = null;
      }, 1500);
    }
    if (t.brightness_pct !== void 0) {
      const o = Math.min(100, Math.max(1, Math.round(Number(t.brightness_pct))));
      i.brightness_pct = o, this._draftPct = o, this._lastEntityRef = e ?? null, s = !0, this._clearDraftTimer !== null && window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = window.setTimeout(() => {
        this._draftPct = null, this._clearDraftTimer = null;
      }, 1500);
    }
    t.effect && (i.effect = t.effect), this._optimistic.run(!0, e, this._feedback, () => {
      const o = this.hass.callService("light", "turn_on", i, {
        entity_id: this._config.entity
      });
      return o && typeof o.catch == "function" && o.catch(() => {
        n && (this._draftRgb = null), a && (this._draftKelvin = null), s && (this._draftPct = null);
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
    }, 1500), B(this, "light");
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
    }, 1500), B(this, e);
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
    this._modeTab = t, B(this, "selection");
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
    this._draftRgb = et(i, e);
  }
  _onColorChange(t, e) {
    const i = t.target.value, n = et(i, e);
    this._setRgbColor(n);
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return Yt(this._config.entity);
    const e = t.state === "on", i = t.state === "unavailable" || t.state === "unknown", n = i ? !1 : this._optimistic.value ?? e, a = this._config.show_power !== !1, s = Array.isArray(t.attributes.supported_color_modes) ? t.attributes.supported_color_modes.map((T) => String(T).toLowerCase()) : [], c = s.length > 0, o = this._config.dimmable !== void 0 ? !!this._config.dimmable : c ? s.some((T) => T !== "onoff" && T !== "unknown") : !0, l = this._config.color_support !== void 0 ? !!this._config.color_support : c ? s.some((T) => Eo.has(T)) : !1, m = this._config.color_temp !== void 0 ? !!this._config.color_temp : c ? s.includes("color_temp") : !1, h = l && m, u = h ? this._modeTab ?? (t.attributes.color_mode === "color_temp" ? "white" : "color") : m ? "white" : "color", p = k[this._config.accent || "amber"] || k.amber, g = et(p.hex, De), v = t.attributes.rgb_color, w = n && Array.isArray(v) && v.length >= 3 && !v.slice(0, 3).some((T) => Number.isNaN(Number(T))) ? et(v, g) : null, _ = this._draftRgb ?? w ?? g, $ = X(_), S = t.attributes.brightness, E = S != null && S !== "" && !Number.isNaN(Number(S)), O = E ? Math.min(100, Math.max(0, Math.round(Number(S) / 255 * 100))) : n ? 100 : 0, H = Math.min(100, Math.max(0, this._draftPct ?? O)), z = Number(t.attributes.min_color_temp_kelvin ?? 2e3), W = Number(t.attributes.max_color_temp_kelvin ?? 6500), A = !Number.isNaN(z) && z > 0 ? z : 2e3, D = !Number.isNaN(W) && W > A ? W : Math.max(A + 500, 6500), F = t.attributes.color_temp_kelvin, G = F != null && F !== "" && !Number.isNaN(Number(F)), R = G ? Math.min(D, Math.max(A, Math.round(Number(F)))) : Math.round((A + D) / 2), U = Math.min(D, Math.max(A, Math.round(this._draftKelvin ?? R))), Z = D > A ? Math.min(100, Math.max(0, (U - A) / (D - A) * 100)) : 0, at = ke(dn, mn, Z / 100), tt = X(at), I = !i && (n || this._draftPct !== null), Y = !i && (n || this._draftKelvin !== null), pt = n || this._draftRgb !== null, dt = pt ? Ot(_, $) : "", ft = I ? `width:${te(H)};opacity:1;background:linear-gradient(to right, ${b(_, 0.65)} 0%, ${$} 100%);box-shadow:0 0 12px ${b(_, 0.55)}, 0 0 24px ${b(_, 0.28)};` : "width:0%;opacity:0;box-shadow:none;", ut = Y ? `width:${te(Z)};opacity:1;background:linear-gradient(to right, #FFB347 0%, ${tt} 100%);box-shadow:0 0 12px ${b(at, 0.55)}, 0 0 24px ${b(at, 0.28)};` : "width:0%;opacity:0;box-shadow:none;", M = Y ? "background:linear-gradient(to right, rgba(255, 179, 71, 0.22), rgba(207, 232, 255, 0.22));" : "", V = this._config.name || t.attributes.friendly_name || this._config.entity, st = this._config.icon || t.attributes.icon || "mdi:lightbulb", mt = i ? t.state : n ? o && E ? `On · ${H}%` : "On" : "Off", rt = this._config.secondary_info, it = Gt(t, rt, mt), Ht = rt === "last-changed" || rt === "last-updated", St = this._config.show_effects && Array.isArray(t.attributes.effect_list) ? t.attributes.effect_list.filter((T) => typeof T == "string" && T.trim() !== "") : [], $t = t.attributes.effect, gt = Ao.filter((T) => T >= A && T <= D), Lt = typeof this._config.scene_entity == "string" && this._config.scene_entity.trim() ? this._config.scene_entity.trim() : "", se = Lt ? We(this._config.pinned_scenes) : [], Tt = Lt ? this.hass.states[Lt] : void 0, Dt = !Tt || Tt.state === "unavailable" || Tt.state === "unknown", zt = this._draftScene ?? (Tt == null ? void 0 : Tt.state) ?? "", jt = Array.isArray(this._config.presets) ? this._config.presets.map(gs).filter((T) => !!T) : [], Bt = se.length > 0 || jt.length > 0, bt = !!this._config.collapse_when_off && !n && this._draftPct === null && this._draftRgb === null && this._draftKelvin === null, nt = bt || !o && !l && !m && !Bt && St.length === 0, _t = !bt && o, Wt = !bt && h, ot = !bt && l && (!h || u === "color"), oe = !bt && m && (!h || u === "white"), C = !bt && Bt, ct = !bt && St.length > 0, It = x(this._effectiveTapAction()) || x(this._config.hold_action) || x(this._config.double_tap_action);
    return d`
      <div
        class="card ${nt ? "compact" : ""} ${i ? "unavailable" : ""} ${this._feedback.stateClass}"
      >
        ${this._feedback.renderConfirm()}
        <div
          class="header ${It ? "interactive" : ""}"
          role=${It ? "button" : f}
          tabindex=${It ? "0" : f}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointerup=${this._gesture.onPointerUp}
          @pointercancel=${this._gesture.onPointerCancel}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div class="icon-circle" style=${dt}>
            <ha-icon .icon=${st}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${V}</div>
            ${(() => {
      const T = this._config.show_schedule ? this._schedule.renderSubtitleBadge({
        disabled: i,
        hass: this.hass,
        targetEntityId: this._config.entity,
        hasPrefix: !!it,
        onOpen: () => this._schedule.openDialog({
          minutes: 30,
          action: n ? "turn_off" : "turn_on",
          level: H > 0 ? H : 100
        })
      }) : f;
      return it || T !== f ? d`<div
                    class="sub"
                    style=${`${n ? `color:${j($)};` : ""}${Ht ? "text-transform:none;" : ""}`}
                  >
                    ${it}${T}
                  </div>` : "";
    })()}
          </div>
          ${o && I || a || this._config.show_schedule ? d`
                <div class="header-right">
                  ${o && I ? d`<div class="right-pct" style="color:${j($)};">
                        ${H}%
                      </div>` : f}
                  ${a ? d`
                        <button
                          type="button"
                          class="power-btn"
                          ?disabled=${i}
                          aria-label=${n ? "Turn off" : "Turn on"}
                          aria-pressed=${n ? "true" : "false"}
                          style=${n ? `background:${b(_, 0.18)};border-color:${b(_, 0.45)};color:${j($)};box-shadow:0 0 10px ${b(_, 0.25)};` : ""}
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
      targetEntityId: this._config.entity,
      feedback: this._feedback,
      onOpen: () => this._schedule.openDialog({
        minutes: 30,
        action: n ? "turn_off" : "turn_on",
        level: H > 0 ? H : 100
      })
    }) : f}
                </div>
              ` : f}
        </div>

        ${_t ? d`
              <div class="slider-wrap ${this._isDragging ? "dragging" : ""}">
                <div
                  class="mm-drag-bubble ${this._isDragging && I ? "" : "hidden"}"
                  style="${ei(H)}color:${j($)};--mm-bubble-border:${b(_, 0.48)};--mm-bubble-glow:0 0 12px ${b(_, 0.22)};"
                >
                  ${this._isDragging && I ? `${H}%` : ""}
                </div>
                <div class="slider-track-wrap">
                  <div class="slider-track">
                    <div class="slider-fill" style=${ft}></div>
                  </div>
                  <input
                    type="range"
                    class=${I ? "" : "hidden-thumb"}
                    ?disabled=${i}
                    min="0"
                    max="100"
                    step="1"
                    .value=${String(H)}
                    aria-label="Brightness"
                    aria-valuetext=${`${H}%`}
                    style="--thumb-color:${$};--thumb-glow:${b(_, 0.55)};"
                    @input=${this._onBrightnessInput}
                    @change=${this._onBrightnessChange}
                  />
                </div>
              </div>
            ` : ""}
        ${Wt ? d`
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
        ${ot ? d`
              <div class="color-row">
                <div class="swatches">
                  ${Po.map((T) => {
      const L = X(T.rgb), vt = n && w !== null && Pa(w, T.rgb) ? `background:${L};border-color:${L};transform:scale(1.1);box-shadow:0 0 0 2px var(--mm-bg), 0 0 0 3.5px ${L}, 0 0 12px ${b(T.rgb, 0.45)};` : `background:${L};`;
      return d`
                      <button
                        type="button"
                        class="swatch"
                        ?disabled=${i}
                        tabindex=${i ? "-1" : f}
                        style=${vt}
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
                  style=${pt && w ? `border-color:${b(_, 0.6)};box-shadow:0 0 10px ${b(_, 0.3)};color:${$};` : ""}
                >
                  <ha-icon icon="mdi:palette"></ha-icon>
                  <input
                    type="color"
                    ?disabled=${i}
                    tabindex=${i ? "-1" : f}
                    aria-label="Custom color"
                    .value=${$}
                    @input=${(T) => this._onColorInput(T, _)}
                    @change=${(T) => this._onColorChange(T, _)}
                  />
                </label>
              </div>
            ` : ""}
        ${oe ? d`
              <div class="kelvin-panel">
                <div class="slider-wrap ${this._isDraggingKelvin ? "dragging" : ""}">
                  <div
                    class="mm-drag-bubble ${this._isDraggingKelvin && Y ? "" : "hidden"}"
                    style="${ei(Z)}color:${j(tt)};--mm-bubble-border:${b(at, 0.48)};--mm-bubble-glow:0 0 12px ${b(at, 0.22)};"
                  >
                    ${this._isDraggingKelvin && Y ? `${U}K` : ""}
                  </div>
                  <div class="slider-track-wrap">
                    <div class="slider-track" style=${M}>
                      <div class="slider-fill" style=${ut}></div>
                    </div>
                    <input
                      type="range"
                      class=${Y ? "" : "hidden-thumb"}
                      ?disabled=${i}
                      min=${String(A)}
                      max=${String(D)}
                      step="1"
                      .value=${String(U)}
                      aria-label="Color temperature"
                      aria-valuetext=${`${U}K`}
                      style="--thumb-color:${tt};--thumb-glow:${b(at, 0.55)};"
                      @input=${this._onKelvinInput}
                      @change=${(T) => this._onKelvinChange(T, A, D)}
                    />
                  </div>
                </div>
                ${gt.length > 0 ? d`
                      <div class="kelvin-presets" role="group" aria-label="Kelvin presets">
                        ${gt.map((T) => {
      const L = D > A ? (T - A) / (D - A) : 0, q = ke(dn, mn, L), vt = X(q), wt = (n || this._draftKelvin !== null) && (G || this._draftKelvin !== null) && Math.abs(U - T) <= 100 && (!l || t.attributes.color_mode === "color_temp" || this._draftKelvin !== null);
      return d`
                            <button
                              type="button"
                              class="chip-btn"
                              ?disabled=${i}
                              tabindex=${i ? "-1" : f}
                              aria-pressed=${wt ? "true" : "false"}
                              style=${wt ? `background:${b(q, 0.18)};border-color:${b(q, 0.48)};color:${j(vt)};box-shadow:0 0 10px ${b(q, 0.25)};` : ""}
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
        ${C ? d`
              <div class="presets-row mm-pill-section" role="group" aria-label="Presets and scenes">
                <span class="presets-label mm-pill-label">
                  <ha-icon .icon=${"mdi:palette-outline"}></ha-icon>
                  <span>Presets</span>
                </span>
                <div class="presets-pills mm-pill-list">
                  ${se.map((T) => {
      const L = n && zt === T;
      return d`
                      <button
                        type="button"
                        class="chip-btn preset-pill"
                        ?disabled=${i || Dt}
                        tabindex=${i || Dt ? "-1" : f}
                        aria-pressed=${L ? "true" : "false"}
                        style=${L ? `background:${b(_, 0.18)};border-color:${b(_, 0.48)};color:${j($)};box-shadow:0 0 10px ${b(_, 0.25)};` : ""}
                        @click=${() => this._selectSceneOption(Lt, T)}
                      >
                        <span>${T}</span>
                      </button>
                    `;
    })}
                  ${jt.map((T) => {
      var Le, Ae;
      if (T.entity) {
        const he = this.hass.states[T.entity], Wi = T.name || ((Le = he == null ? void 0 : he.attributes) == null ? void 0 : Le.friendly_name) || T.entity, Jt = T.icon || ((Ae = he == null ? void 0 : he.attributes) == null ? void 0 : Ae.icon) || "mdi:palette-outline";
        return d`
                        <button
                          type="button"
                          class="chip-btn preset-pill"
                          ?disabled=${i}
                          tabindex=${i ? "-1" : f}
                          @click=${() => this._activatePreset(T)}
                        >
                          <ha-icon .icon=${Jt}></ha-icon>
                          <span>${Wi}</span>
                        </button>
                      `;
      }
      const L = T.rgb_color !== void 0, q = L ? et(T.rgb_color, De) : T.color_temp_kelvin !== void 0 ? ke(
        dn,
        mn,
        D > A ? Math.min(1, Math.max(0, (T.color_temp_kelvin - A) / (D - A))) : 0.5
      ) : _, vt = X(q), wt = T.name || (T.color_temp_kelvin !== void 0 ? `${T.color_temp_kelvin}K` : T.brightness_pct !== void 0 ? `${T.brightness_pct}%` : "Preset"), Ft = L || T.color_temp_kelvin !== void 0 || T.brightness_pct !== void 0 || !!T.effect, Ut = !L || w !== null && Pa(this._draftRgb ?? w, q), Zt = T.color_temp_kelvin === void 0 || (G || this._draftKelvin !== null) && Math.abs(U - T.color_temp_kelvin) <= 100 && (!l || t.attributes.color_mode === "color_temp" || this._draftKelvin !== null), de = T.brightness_pct === void 0 || (E || this._draftPct !== null) && Math.abs(H - T.brightness_pct) <= 3, He = !T.effect || $t === T.effect, Ie = n && Ft && Ut && Zt && de && He;
      return d`
                      <button
                        type="button"
                        class="chip-btn preset-pill"
                        ?disabled=${i}
                        tabindex=${i ? "-1" : f}
                        aria-pressed=${Ie ? "true" : "false"}
                        style=${Ie ? `background:${b(q, 0.18)};border-color:${b(q, 0.48)};color:${j(vt)};box-shadow:0 0 10px ${b(q, 0.25)};` : ""}
                        @click=${() => this._activatePreset(T)}
                      >
                        ${T.icon ? d`<ha-icon .icon=${T.icon}></ha-icon>` : L || T.color_temp_kelvin !== void 0 ? d`<span
                                class="preset-dot"
                                style="background:${vt};box-shadow:0 0 6px ${b(q, 0.5)};"
                              ></span>` : f}
                        <span>${wt}</span>
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : f}
        ${ct ? d`
              <div class="effects-row mm-pill-section" role="group" aria-label="Light effects">
                <span class="effects-label mm-pill-label">
                  <ha-icon icon="mdi:auto-fix"></ha-icon>
                  <span>Effect</span>
                </span>
                <div class="effects-pills mm-pill-list">
                  ${St.map((T) => {
      const L = n && $t === T;
      return d`
                      <button
                        type="button"
                        class="chip-btn"
                        ?disabled=${i}
                        tabindex=${i ? "-1" : f}
                        aria-pressed=${L ? "true" : "false"}
                        style=${L ? `background:${b(_, 0.18)};border-color:${b(_, 0.48)};color:${j($)};box-shadow:0 0 10px ${b(_, 0.25)};` : ""}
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
      entity: t,
      feedback: this._feedback,
      targetEntityId: this._config.entity,
      title: `Schedule ${V}`,
      actions: [
        { value: "turn_off", label: "Turn Off" },
        { value: "turn_on", label: "Turn On" }
      ],
      levelLabel: o ? "Brightness (%)" : void 0,
      levelMin: 1,
      levelMax: 100,
      levelStep: 1,
      showLevelForActions: ["turn_on"],
      onSubmit: ({ minutes: T, action: L, level: q }) => {
        const vt = this._config.entity.split(".")[0] === "scene" ? "scene" : "light", wt = L === "turn_on" ? o ? `On ${Math.round(q)}%` : "Turn on" : "Turn off", Ft = {};
        L === "turn_on" && vt === "light" && o && q > 0 && (Ft.brightness_pct = Math.min(100, Math.max(1, Math.round(q)))), this._schedule.scheduleWithBackend({
          hass: this.hass,
          targetEntityId: this._config.entity,
          aliasName: V,
          notifyService: this._config.schedule_notify_service,
          minutes: T,
          label: wt,
          feedback: this._feedback,
          steps: [
            {
              action: `${vt}.${L === "turn_off" ? "turn_off" : "turn_on"}`,
              target: { entity_id: this._config.entity },
              ...Object.keys(Ft).length > 0 ? { data: Ft } : {}
            }
          ]
        });
      }
    }) : f}
    `;
  }
};
zi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftPct: { state: !0 },
  _draftRgb: { state: !0 },
  _draftKelvin: { state: !0 },
  _draftScene: { state: !0 },
  _modeTab: { state: !0 }
}, zi.styles = [
  Et,
  li,
  Ce,
  be,
  lt`
      .card {
        height: 100%;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-card);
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
        font-size: var(--mm-title-size);
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.25;
      }
      .sub {
        font-size: var(--mm-sub-size);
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
        border-radius: var(--mm-radius-pill);
        background: var(--mm-track);
        transition: background var(--mm-dur) var(--mm-ease);
      }
      .slider-fill {
        position: absolute;
        inset: 0 auto 0 0;
        border-radius: var(--mm-radius-pill);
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
        border-radius: var(--mm-radius-pill);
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
        border-radius: var(--mm-radius-pill);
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
        border-radius: var(--mm-radius-pill);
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
let Cn = zi;
const Ma = [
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
], Na = [
  "accent",
  "secondary_info",
  "tap_action",
  "hold_action",
  "double_tap_action"
], Mo = [
  {
    name: "entity",
    required: !0,
    selector: { entity: { domain: "light" } }
  },
  P(
    { name: "name", selector: { text: {} } },
    { name: "icon", selector: { icon: {} } }
  ),
  Q("Controls", "mdi:tune-variant", [
    P(
      { name: "show_power", selector: { boolean: {} } },
      { name: "show_schedule", selector: { boolean: {} } }
    ),
    P(
      { name: "dimmable", selector: { boolean: {} } },
      { name: "color_support", selector: { boolean: {} } }
    ),
    P(
      { name: "color_temp", selector: { boolean: {} } },
      { name: "show_effects", selector: { boolean: {} } }
    ),
    { name: "collapse_when_off", selector: { boolean: {} } }
  ])
], No = [
  Q("Appearance", "mdi:palette-outline", [
    P(
      {
        name: "accent",
        selector: {
          select: {
            options: Xt,
            mode: "dropdown"
          }
        }
      },
      {
        name: "secondary_info",
        selector: {
          select: {
            options: ae,
            mode: "dropdown"
          }
        }
      }
    )
  ]),
  Rt()
], Do = [
  {
    name: "scene_entity",
    selector: { entity: { domain: "select" } }
  }
], Ro = [
  P(
    { name: "name", selector: { text: {} } },
    { name: "icon", selector: { icon: {} } }
  ),
  P(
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
], Da = [
  {
    name: "entity",
    required: !0,
    selector: { entity: { domain: ["scene", "script"] } }
  },
  P(
    { name: "name", selector: { text: {} } },
    { name: "icon", selector: { icon: {} } }
  )
], Ke = Mt({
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
}), je = Nt({
  dimmable: "Auto-detected from supported_color_modes if omitted.",
  color_support: "Auto-detected from supported_color_modes if omitted.",
  color_temp: "Auto-detected from supported_color_modes if omitted.",
  collapse_when_off: "Hides sliders, swatches, presets, and effects when off.",
  show_effects: "Shown when the light exposes an effect_list.",
  scene_entity: "Optional companion select.* entity (e.g. Govee scenes) to pin favorites."
}), Oi = class Oi extends ht {
  constructor() {
    super(), this._presetsExpanded = !1, this._sceneFilter = "", this._pendingScenes = [];
  }
  setConfig(t) {
    this._config = { ...t };
  }
  _emitConfig(t) {
    this._config = t, Si(this, t);
  }
  _getSavedPresets() {
    var t;
    return (((t = this._config) == null ? void 0 : t.presets) ?? []).map(gs).filter((e) => !!e);
  }
  _emitPresets(t) {
    const e = { ...this._config };
    t.length === 0 ? delete e.presets : e.presets = t.map(Co), this._emitConfig(e);
  }
  _pickFormData(t) {
    const e = {};
    for (const i of t)
      i === "show_power" && this._config[i] === void 0 ? e[i] = !0 : this._config[i] !== void 0 && (e[i] = this._config[i]);
    return e;
  }
  _handleSectionChanged(t, e) {
    var a;
    e.stopPropagation();
    const i = ((a = e.detail) == null ? void 0 : a.value) ?? {}, n = { ...this._config };
    for (const s of t) {
      const c = i[s];
      c == null || c === "" ? delete n[s] : n[s] = c;
    }
    this._emitConfig(n);
  }
  _handleSceneEntityChanged(t) {
    var s, c, o;
    t.stopPropagation();
    const e = ((s = t.detail) == null ? void 0 : s.value) ?? {}, i = typeof e.scene_entity == "string" ? e.scene_entity.trim() : "", n = ((o = (c = this._config) == null ? void 0 : c.scene_entity) == null ? void 0 : o.trim()) ?? "", a = { ...this._config };
    i ? (a.scene_entity = i, i !== n && (delete a.pinned_scenes, this._sceneFilter = "")) : (delete a.scene_entity, delete a.pinned_scenes, this._sceneFilter = ""), this._emitConfig(a);
  }
  _togglePinnedScene(t) {
    var s;
    const e = We((s = this._config) == null ? void 0 : s.pinned_scenes), n = e.includes(t) ? e.filter((c) => c !== t) : [...e, t], a = { ...this._config };
    n.length === 0 ? delete a.pinned_scenes : a.pinned_scenes = n, this._emitConfig(a);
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
    const a = ((p = e.detail) == null ? void 0 : p.value) ?? {}, s = {};
    typeof a.name == "string" && a.name.trim() && (s.name = a.name.trim()), typeof a.icon == "string" && a.icon.trim() && (s.icon = a.icon.trim());
    const c = n.rgb_color !== void 0 ? et(n.rgb_color, De) : null, o = Array.isArray(a.rgb_color) && a.rgb_color.length >= 3 ? et(a.rgb_color, De) : null, m = a.color_temp_kelvin !== void 0 && a.color_temp_kelvin !== null && a.color_temp_kelvin !== "" && Number.isFinite(Number(a.color_temp_kelvin)) ? Math.round(Number(a.color_temp_kelvin)) : void 0, h = o !== null && JSON.stringify(o) !== JSON.stringify(c), u = m !== void 0 && m !== n.color_temp_kelvin;
    h && o ? s.rgb_color = o : u && m !== void 0 ? s.color_temp_kelvin = m : o !== null ? s.rgb_color = o : m !== void 0 && (s.color_temp_kelvin = m), a.brightness_pct !== void 0 && a.brightness_pct !== null && a.brightness_pct !== "" && Number.isFinite(Number(a.brightness_pct)) && (s.brightness_pct = Math.min(100, Math.max(1, Math.round(Number(a.brightness_pct))))), n.effect && (s.effect = n.effect), i[t] = s, this._emitPresets(i);
  }
  _onHaScenePresetChanged(t, e) {
    var s;
    e.stopPropagation();
    const i = this._getSavedPresets(), n = ((s = e.detail) == null ? void 0 : s.value) ?? {}, a = typeof n.entity == "string" ? n.entity.trim() : "";
    if (!a)
      i.splice(t, 1);
    else {
      const c = { entity: a };
      typeof n.name == "string" && n.name.trim() && (c.name = n.name.trim()), typeof n.icon == "string" && n.icon.trim() && (c.icon = n.icon.trim()), i[t] = c;
    }
    this._emitPresets(i);
  }
  _onPendingSceneChanged(t, e) {
    var c;
    e.stopPropagation();
    const i = ((c = e.detail) == null ? void 0 : c.value) ?? {}, n = typeof i.entity == "string" ? i.entity.trim() : "", a = typeof i.name == "string" ? i.name.trim() : "", s = typeof i.icon == "string" ? i.icon.trim() : "";
    if (n) {
      this._pendingScenes = this._pendingScenes.filter((m, h) => h !== t);
      const o = this._getSavedPresets(), l = { entity: n };
      a && (l.name = a), s && (l.icon = s), o.push(l), this._emitPresets(o);
    } else
      this._pendingScenes = this._pendingScenes.map(
        (o, l) => l === t ? { entity: "", ...a ? { name: a } : {}, ...s ? { icon: s } : {} } : o
      );
  }
  _movePreset(t, e) {
    const i = this._getSavedPresets(), n = t + e;
    if (n < 0 || n >= i.length) return;
    const a = [...i];
    [a[t], a[n]] = [a[n], a[t]], this._emitPresets(a);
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
    var m, h, u;
    if (!this.hass || !this._config) return d``;
    const t = this._getSavedPresets(), e = ((m = this._config.scene_entity) == null ? void 0 : m.trim()) ?? "", i = e ? We(this._config.pinned_scenes) : [], n = i.length + t.length, a = e ? (u = (h = this.hass.states[e]) == null ? void 0 : h.attributes) == null ? void 0 : u.options : void 0, s = Array.isArray(a) ? a.map((p) => String(p)) : [], c = Array.from(/* @__PURE__ */ new Set([...s, ...i])), o = this._sceneFilter.trim().toLowerCase(), l = o ? c.filter((p) => p.toLowerCase().includes(o)) : c;
    return d`
      <div class="editor">
        <ha-form
          .hass=${this.hass}
          .data=${this._pickFormData(Ma)}
          .schema=${Mo}
          .computeLabel=${Ke}
          .computeHelper=${je}
          @value-changed=${(p) => this._handleSectionChanged(Ma, p)}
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
            <ha-icon .icon=${"mdi:palette-swatch-outline"}></ha-icon>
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
                    .schema=${Do}
                    .computeLabel=${Ke}
                    .computeHelper=${je}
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
                                ` : f}
                          </div>
                          ${c.length > 8 ? d`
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
                                  ${c.length === 0 ? "No scene options reported by this select entity." : "No scenes match your filter."}
                                </div>
                              `}
                        </div>
                      ` : f}

                  <div class="subsection-title">Custom Mood Presets &amp; HA Scenes</div>
                  <div class="section-hint">
                    Add custom RGB/Kelvin presets or link Home Assistant scene/script entities.
                  </div>

                  ${t.map(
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
        ...p.rgb_color !== void 0 ? { rgb_color: et(p.rgb_color, De) } : {},
        ...p.color_temp_kelvin !== void 0 ? { color_temp_kelvin: p.color_temp_kelvin } : {},
        ...p.brightness_pct !== void 0 ? { brightness_pct: p.brightness_pct } : {}
      }}
                          .schema=${p.entity !== void 0 ? Da : Ro}
                          .computeLabel=${Ke}
                          .computeHelper=${je}
                          @value-changed=${(v) => p.entity !== void 0 ? this._onHaScenePresetChanged(g, v) : this._onMoodPresetChanged(g, v)}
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
                            ?disabled=${g === t.length - 1}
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
                          .schema=${Da}
                          .computeLabel=${Ke}
                          .computeHelper=${je}
                          @value-changed=${(v) => this._onPendingSceneChanged(g, v)}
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
          .data=${this._pickFormData(Na)}
          .schema=${No}
          .computeLabel=${Ke}
          .computeHelper=${je}
          @value-changed=${(p) => this._handleSectionChanged(Na, p)}
        ></ha-form>
      </div>
    `;
  }
};
Oi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _presetsExpanded: { state: !0 },
  _sceneFilter: { state: !0 },
  _pendingScenes: { state: !0 }
}, Oi.styles = lt`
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
let An = Oi;
xt("matte-light-card-editor", An);
xt("matte-light-card", Cn);
const Hi = class Hi extends ht {
  constructor() {
    super(...arguments), this._ticker = new ie(this), this._feedback = new Pt(this), this._gestures = new At({
      onTap: () => {
        !this.hass || !this._config || (x(this._config.tap_action) ? N(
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
        var t;
        return x((t = this._config) == null ? void 0 : t.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    });
  }
  _isEntityUnavailable() {
    var i, n, a, s, c, o;
    const t = (a = (i = this.hass) == null ? void 0 : i.states) == null ? void 0 : a[((n = this._config) == null ? void 0 : n.progress_entity) ?? ""], e = (s = this._config) != null && s.running_entity ? (o = (c = this.hass) == null ? void 0 : c.states) == null ? void 0 : o[this._config.running_entity] : void 0;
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
        {
          name: "progress_entity",
          required: !0,
          selector: { entity: { domain: "sensor" } }
        },
        {
          name: "running_entity",
          selector: { entity: { domain: "binary_sensor" } }
        },
        P(
          { name: "name", required: !0, selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Q("Cycle Details & Pills", "mdi:washing-machine", [
          P(
            { name: "phase_entity", selector: { entity: { domain: "sensor" } } },
            {
              name: "time_left_entity",
              selector: { entity: { domain: "sensor" } }
            }
          ),
          P(
            {
              name: "idle_text_entity",
              selector: { entity: { domain: "sensor" } }
            },
            { name: "idle_prefix", selector: { text: {} } }
          ),
          { name: "pills", selector: { entity: { multiple: !0 } } },
          { name: "always_show_bar", selector: { boolean: {} } }
        ]),
        Q("Appearance", "mdi:palette-outline", [
          P(
            {
              name: "accent",
              selector: {
                select: {
                  options: Xt,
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
                options: ae,
                mode: "dropdown"
              }
            }
          }
        ]),
        Rt()
      ],
      computeLabel: Mt({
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
      computeHelper: Nt({
        progress_entity: "Numeric 0–100% progress sensor.",
        always_show_bar: "Keep the progress bar visible even when idle."
      })
    };
  }
  render() {
    var W, A, D;
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.progress_entity];
    if (!t) return Yt(this._config.progress_entity);
    const e = this._config.running_entity ? this.hass.states[this._config.running_entity] : void 0, i = !t || t.state === "unavailable" || (e ? e.state === "unavailable" : !1), n = !i && (this._config.running_entity ? (e == null ? void 0 : e.state) === "on" : !!this._config.always_show_bar), a = !i && (n || !!this._config.always_show_bar), s = (F) => {
      if (!F) return !1;
      const G = F.trim().toLowerCase();
      return G !== "" && G !== "unavailable" && G !== "unknown";
    }, c = Number(t == null ? void 0 : t.state), o = Number.isNaN(c) ? 0 : Math.min(100, Math.max(0, Math.round(c))), l = this._config.phase_entity ? (W = this.hass.states[this._config.phase_entity]) == null ? void 0 : W.state : void 0, m = s(l) ? l : "Running", h = this._config.time_left_entity ? this.hass.states[this._config.time_left_entity] : void 0, u = ii(es(h)), p = k[this._config.accent || "blue"] || k.blue, g = i ? null : ci(
      t,
      this._config.thresholds,
      !!this._config.auto_color
    ), v = g ? { hex: g.hex, bg: g.bg, border: g.border } : p, y = this._config.idle_text_entity ? this.hass.states[this._config.idle_text_entity] : void 0, w = !!(y && s(y.state)), _ = ((A = y == null ? void 0 : y.attributes) == null ? void 0 : A.unit_of_measurement) || "", $ = i ? "Unavailable" : n ? `${m}${u ? ` · ${u}` : ""}` : "Idle · Off", S = this._config.secondary_info, E = Gt(
      t,
      S,
      $
    ), O = (!S || S === "state") && !i && n, H = x(this._config.tap_action) || x(this._config.hold_action) || x(this._config.double_tap_action) || i, z = j(v.hex);
    return d`
      <div class="card ${i ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="top ${H ? "interactive" : ""}"
          role=${H ? "button" : f}
          tabindex=${H ? "0" : f}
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
            style=${a ? Ot(et(v.hex, [96, 165, 250]), v.hex) : ""}
          >
            <ha-icon
              .icon=${this._config.icon || "mdi:washing-machine"}
            ></ha-icon>
          </div>
          <div class="info">
            <div class="name" title=${this._config.name}>${this._config.name}</div>
            ${E ? d`<div class="sub">
                  ${O ? d`<span style="color:${z};font-weight:500;text-transform:capitalize;"
                          >${m}</span
                        >${u ? ` · ${u}` : ""}` : E}
                </div>` : ""}
          </div>
          ${a ? d`<div class="pct" style="color:${z};">${o}%</div>` : ""}
        </div>

        ${a ? d`
              <div class="track">
                <div
                  class="fill"
                  style="width:${o}%;background:${v.hex};box-shadow:0 0 12px color-mix(in srgb, ${v.hex} 65%, transparent), 0 0 22px ${v.bg};"
                ></div>
              </div>
            ` : !i && w && y ? d`<div class="idle-note">
                ${this._config.idle_prefix || ""}${y.state}${_ ? ` ${_}` : ""}
              </div>` : ""}
        ${(D = this._config.pills) != null && D.length ? d`
              <div class="pills">
                ${this._config.pills.map((F) => {
      const G = this.hass.states[F];
      if (!G) return "";
      const R = G.state === "unavailable", U = F.startsWith("switch."), Z = !R && G.state === "on", at = (G.attributes.friendly_name || F).replace(
        /^Samsung (Dryer|Washer)\s+/i,
        ""
      ), tt = () => {
        B(this, "light"), !R && U ? this._feedback.run(
          () => this.hass.callService("switch", "toggle", {}, { entity_id: F })
        ) : Kt(this, F);
      };
      return d`
                    <div
                      class="pill ${Z ? "on" : ""} ${R ? "unavailable" : ""}"
                      role="button"
                      tabindex="0"
                      aria-pressed=${U ? Z ? "true" : "false" : f}
                      @click=${tt}
                      @keydown=${(I) => {
        (I.key === "Enter" || I.key === " ") && (I.preventDefault(), tt());
      }}
                    >
                      ${U ? `${at}: ${R ? "Unavailable" : Z ? "On" : "Off"}` : at}
                    </div>
                  `;
    })}
              </div>
            ` : ""}
      </div>
    `;
  }
};
Hi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, Hi.styles = [
  Et,
  lt`
      .card {
        height: 100%;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-card);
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
        border-radius: var(--mm-radius-tile);
        box-shadow: var(--mm-focus-ring);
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
        font-size: var(--mm-sub-size);
        color: var(--mm-muted);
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
        border-radius: var(--mm-radius-pill);
        background: var(--mm-track);
        position: relative;
        transition: background var(--mm-dur) var(--mm-ease);
      }
      .fill {
        height: 100%;
        border-radius: var(--mm-radius-pill);
        transition:
          width var(--mm-dur-glow) var(--mm-ease),
          background var(--mm-dur) var(--mm-ease),
          box-shadow var(--mm-dur-glow) var(--mm-ease);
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
        border-radius: var(--mm-radius-pill);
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
let En = Hi;
xt("matte-appliance-card", En);
const zo = [245, 158, 11], Oo = [96, 165, 250], pi = 48, fi = 300, Ve = 72, Ho = [
  { label: "6h", hours: 6 },
  { label: "24h", hours: 24 },
  { label: "72h", hours: 72 },
  { label: "7d", hours: 168 }
];
function Io(r) {
  return r >= 168 && r % 24 === 0 ? `${Math.round(r / 24)}d ago` : `${r}h ago`;
}
function Lo(r, t) {
  const e = new Date(r), i = String(e.getHours()).padStart(2, "0"), n = String(e.getMinutes()).padStart(2, "0");
  return t > 24 ? `${e.toLocaleDateString(void 0, { weekday: "short" })} ${i}:${n}` : `${i}:${n}`;
}
const Ii = class Ii extends ht {
  constructor() {
    super(), this._lastFetch = 0, this._fetchId = 0, this._touchPending = !1, this._touchScrubbing = !1, this._didScrubDrag = !1, this._touchStartX = 0, this._touchStartY = 0, this._feedback = new Pt(this), this._gesture = new At({
      onTap: () => {
        !this.hass || !this._config || (x(this._config.tap_action) ? N(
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
        var t;
        return x((t = this._config) == null ? void 0 : t.tap_action) || this._isPrimaryUnavailable();
      },
      hasHold: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._seriesA = [], this._seriesB = [], this._windowStart = 0, this._windowEnd = 0, this._activeHours = null, this._scrubX = null, this._loading = !1, this._error = !1;
  }
  _isPrimaryUnavailable() {
    var e, i, n, a;
    const t = (a = (n = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.primary_entity) ?? ""]) == null ? void 0 : a.state;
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
        P(
          { name: "primary_label", selector: { text: {} } },
          { name: "primary_color", selector: { color_rgb: {} } }
        ),
        { name: "secondary_entity", selector: { entity: { domain: "sensor" } } },
        P(
          { name: "secondary_label", selector: { text: {} } },
          { name: "secondary_color", selector: { color_rgb: {} } }
        ),
        Q("Chart Options", "mdi:chart-areaspline", [
          P(
            { name: "hours", selector: { number: { min: 1, max: 168, mode: "box" } } },
            { name: "decimals", selector: { number: { min: 0, max: 4, step: 1, mode: "box" } } }
          ),
          P(
            { name: "show_extrema", selector: { boolean: {} } },
            { name: "show_range_selector", selector: { boolean: {} } }
          )
        ]),
        Rt()
      ],
      computeLabel: Mt({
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
      computeHelper: Nt({
        hours: "Default window (1–168 hours; uses statistics beyond 48h).",
        show_range_selector: "Adds compact 6h / 24h / 72h / 7d pills above the chart."
      })
    };
  }
  shouldUpdate(t) {
    var e, i;
    return ne(t, this.hass, [
      (e = this._config) == null ? void 0 : e.primary_entity,
      (i = this._config) == null ? void 0 : i.secondary_entity
    ]);
  }
  updated() {
    this.hass && this._config && Date.now() - this._lastFetch > 3e5 && (this._lastFetch = Date.now(), queueMicrotask(() => {
      this.isConnected && this.hass && this._config && this._fetchHistory();
    }));
  }
  _effectiveHours() {
    var t;
    return this._activeHours ?? ((t = this._config) == null ? void 0 : t.hours) ?? 24;
  }
  _selectRange(t, e) {
    e.stopPropagation(), t !== this._effectiveHours() && (B(this, "selection"), this._activeHours = t, this._scrubX = null, this._fetchHistory(!0));
  }
  _extractSeries(t, e, i, n) {
    var y, w;
    if (!e) return [];
    const a = [];
    for (const _ of t ?? []) {
      const $ = Number(_.s ?? _.state);
      if (Number.isNaN($)) continue;
      const S = _.lu ?? _.lc ?? _.last_updated ?? _.last_changed;
      let E = null;
      if (typeof S == "number" && Number.isFinite(S))
        E = S < 1e12 ? S * 1e3 : S;
      else if (typeof S == "string") {
        const O = Date.parse(S);
        Number.isNaN(O) || (E = O);
      }
      a.push({ t: E, v: $ });
    }
    const s = [], c = Math.max(1, n - i);
    a.forEach((_, $) => {
      const S = a.length > 1 ? i + $ / (a.length - 1) * c : i, E = Math.min(n, Math.max(i, _.t ?? S));
      s.push({ t: E, v: _.v });
    }), s.sort((_, $) => _.t - $.t);
    const o = (w = (y = this.hass) == null ? void 0 : y.states) == null ? void 0 : w[e], l = o && o.state !== "unavailable" && o.state !== "unknown" && o.state !== "" ? Number(o.state) : NaN, m = Number.isNaN(l) ? s.length > 0 ? s[s.length - 1].v : NaN : l;
    if (Number.isNaN(m) || (s.length === 0 ? s.push({ t: i, v: m }, { t: n, v: m }) : s[s.length - 1].t < n ? s.push({ t: n, v: m }) : s[s.length - 1] = { t: n, v: m }), s.length === 1 && (s.unshift({ t: i, v: s[0].v }), s[1].t < n && s.push({ t: n, v: s[1].v })), s.length <= pi) return s;
    const h = s[0].t, u = s[s.length - 1].t, p = Math.max(1, u - h), g = [];
    let v = 0;
    for (let _ = 0; _ < pi; _++) {
      const $ = _ === 0 ? h : _ === pi - 1 ? u : h + _ / (pi - 1) * p;
      for (; v < s.length - 2 && s[v + 1].t <= $; )
        v += 1;
      const S = s[v], E = s[v + 1];
      if (!E || E.t <= S.t || $ <= S.t)
        g.push({ t: $, v: S.v });
      else if ($ >= E.t)
        g.push({ t: $, v: E.v });
      else {
        const O = ($ - S.t) / (E.t - S.t);
        g.push({ t: $, v: S.v + (E.v - S.v) * O });
      }
    }
    return g;
  }
  async _fetchHistory(t = !1) {
    const e = ++this._fetchId;
    this._lastFetch = Date.now(), this._loading = t || this._seriesA.length === 0 && this._seriesB.length === 0, this._error = !1;
    const i = this._effectiveHours(), n = /* @__PURE__ */ new Date(), a = new Date(n.getTime() - i * 3600 * 1e3), s = a.getTime(), c = n.getTime(), o = [this._config.primary_entity, this._config.secondary_entity].filter(Boolean);
    try {
      const l = await ss(this.hass, o, a, n);
      if (e !== this._fetchId) return;
      this._windowStart = s, this._windowEnd = c, this._seriesA = this._extractSeries(l == null ? void 0 : l[this._config.primary_entity], this._config.primary_entity, s, c), this._seriesB = this._extractSeries(
        this._config.secondary_entity ? l == null ? void 0 : l[this._config.secondary_entity] : void 0,
        this._config.secondary_entity,
        s,
        c
      );
    } catch {
      if (e !== this._fetchId) return;
      this._error = this._seriesA.length === 0 && this._seriesB.length === 0;
    } finally {
      e === this._fetchId && (this._loading = !1);
    }
  }
  _buildGeometry(t, e, i, n, a) {
    if (t.length < 2) return null;
    const s = t.map((w) => w.v), c = Math.min(...s), o = Math.max(...s), l = o === c, m = Math.max(1, i - e), h = (n + a) / 2, u = t.map((w) => {
      const $ = Math.min(1, Math.max(0, (w.t - e) / m)) * fi, S = l ? h : a - (w.v - c) / (o - c) * (a - n);
      return { ...w, x: $, y: S };
    });
    let p = `M ${u[0].x.toFixed(1)} ${u[0].y.toFixed(1)}`;
    for (let w = 0; w < u.length - 1; w++) {
      const _ = (u[w].x + u[w + 1].x) / 2, $ = (u[w].y + u[w + 1].y) / 2;
      p += ` Q ${u[w].x.toFixed(1)} ${u[w].y.toFixed(1)}, ${_.toFixed(1)} ${$.toFixed(1)}`;
    }
    const g = u[u.length - 1], v = `${p} T ${g.x.toFixed(1)} ${g.y.toFixed(1)}`, y = `${v} L ${g.x.toFixed(1)} ${Ve} L ${u[0].x.toFixed(1)} ${Ve} Z`;
    return { path: v, areaPath: y, pts: u, min: c, max: o };
  }
  _sampleAtTime(t, e) {
    if (!t || t.pts.length === 0) return null;
    const i = t.pts;
    if (e < i[0].t - 1e3) return null;
    if (e <= i[0].t) return i[0];
    if (e >= i[i.length - 1].t) return i[i.length - 1];
    for (let n = 0; n < i.length - 1; n++) {
      const a = i[n], s = i[n + 1];
      if (e >= a.t && e <= s.t) {
        const c = s.t - a.t, o = c > 0 ? (e - a.t) / c : 0;
        return {
          t: e,
          v: a.v + (s.v - a.v) * o,
          x: a.x + (s.x - a.x) * o,
          y: a.y + (s.y - a.y) * o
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
      const a = Number(n);
      if (Number.isFinite(a)) {
        const s = Math.min(4, Math.max(0, Math.round(a)));
        return `${t.toFixed(s)}${e}`;
      }
    }
    return i && e === "%" ? `${Math.round(t)}${e}` : `${t.toFixed(1)}${e}`;
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.primary_entity], e = this._config.secondary_entity ? this.hass.states[this._config.secondary_entity] : void 0;
    if (!t && !e) return Yt(this._config.primary_entity);
    const i = !t || t.state === "unavailable" || t.state === "unknown", n = this._config.secondary_entity ? !e || e.state === "unavailable" || e.state === "unknown" : !0, a = i && n, s = ki(this._config.primary_color, zo), c = ki(this._config.secondary_color, Oo), o = X(s), l = X(c), m = this._seriesA.length >= 2, h = this._seriesB.length >= 2, u = m && h, p = m ? this._buildGeometry(
      this._seriesA,
      this._windowStart,
      this._windowEnd,
      6,
      u ? 40 : 66
    ) : null, g = h ? this._buildGeometry(
      this._seriesB,
      this._windowStart,
      this._windowEnd,
      u ? 32 : 6,
      66
    ) : null, v = !!(p || g), y = this._effectiveHours(), w = this._scrubX !== null && v && this._windowEnd > this._windowStart, _ = w ? this._windowStart + this._scrubX * (this._windowEnd - this._windowStart) : null, $ = w && _ !== null ? this._sampleAtTime(p, _) : null, S = w && _ !== null ? this._sampleAtTime(g, _) : null, E = this._config.primary_label || (t == null ? void 0 : t.attributes.friendly_name) || this._config.primary_entity, O = this._config.secondary_label || (e == null ? void 0 : e.attributes.friendly_name) || this._config.secondary_entity || "", H = (t == null ? void 0 : t.attributes.unit_of_measurement) || "", z = (e == null ? void 0 : e.attributes.unit_of_measurement) || "", W = $ ? this._formatValue($.v, H, !1) : i || !t || Number.isNaN(Number(t.state)) ? "Unavailable" : this._formatValue(Number(t.state), H, !1), A = S ? this._formatValue(S.v, z, !0) : !e || e.state === "unavailable" || e.state === "unknown" || Number.isNaN(Number(e.state)) ? "Unavailable" : this._formatValue(Number(e.state), z, !0), D = x(this._config.tap_action) || x(this._config.hold_action) || x(this._config.double_tap_action) || a, F = `drop-shadow(0 0 4px ${b(s, 0.55)}) drop-shadow(0 0 10px ${b(s, 0.28)})`, G = `drop-shadow(0 0 4px ${b(c, 0.55)}) drop-shadow(0 0 10px ${b(c, 0.28)})`;
    return d`
      <div
        class="card ${D ? "interactive" : ""} ${a ? "unavailable" : ""} ${this._feedback.stateClass}"
        role=${D ? "button" : f}
        tabindex=${D ? "0" : f}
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
                    style="background:${o};box-shadow:0 0 8px ${b(s, 0.55)};"
                  ></span>
                  ${E} ·<span
                    class="val"
                    style=${$ ? `color:${j(o)};` : ""}
                    >${W}</span
                  >
                </span>` : ""}
            ${e ? d`<span class="legend-item">
                  <span
                    class="dot"
                    style="background:${l};box-shadow:0 0 8px ${b(c, 0.55)};"
                  ></span>
                  ${O} ·<span
                    class="val"
                    style=${S ? `color:${j(l)};` : ""}
                    >${A}</span
                  >
                </span>` : ""}
          </div>
          ${w && _ !== null ? d`<span class="scrub-time">${Lo(_, y)}</span>` : this._config.show_range_selector ? d`
                  <div
                    class="range-pills"
                    role="group"
                    aria-label="Time range"
                    @pointerdown=${(R) => R.stopPropagation()}
                    @pointerup=${(R) => R.stopPropagation()}
                    @keydown=${(R) => R.stopPropagation()}
                    @click=${(R) => R.stopPropagation()}
                  >
                    ${Ho.map(
      (R) => d`
                        <button
                          type="button"
                          class="range-btn ${y === R.hours ? "active" : ""}"
                          aria-pressed=${y === R.hours ? "true" : "false"}
                          @click=${(U) => this._selectRange(R.hours, U)}
                        >
                          ${R.label}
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
                @click=${(R) => {
      this._didScrubDrag && (R.stopPropagation(), this._didScrubDrag = !1);
    }}
              >
                <svg viewBox="0 0 ${fi} ${Ve}" preserveAspectRatio="none">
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
                  ${p ? Qe`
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
                  ${g ? Qe`
                        <path d=${g.areaPath} fill="url(#gB)"></path>
                        <path
                          class="line-secondary"
                          d=${g.path}
                          fill="none"
                          stroke=${l}
                          stroke-width="2.5"
                          stroke-linecap="round"
                          vector-effect="non-scaling-stroke"
                          style="filter:${G};"
                        ></path>
                      ` : ""}
                </svg>
                ${w ? d`
                      <div
                        class="scrub-line"
                        style="left:${(this._scrubX * 100).toFixed(2)}%;"
                      ></div>
                      ${$ ? d`
                            <div
                              class="scrub-dot"
                              style="left:${($.x / fi * 100).toFixed(2)}%;top:${($.y / Ve * 100).toFixed(2)}%;background:${o};box-shadow:0 0 10px ${b(s, 0.85)};"
                            ></div>
                          ` : f}
                      ${S ? d`
                            <div
                              class="scrub-dot"
                              style="left:${(S.x / fi * 100).toFixed(2)}%;top:${(S.y / Ve * 100).toFixed(2)}%;background:${l};box-shadow:0 0 10px ${b(c, 0.85)};"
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
                        <span>↓ ${this._formatValue(p.min, H, !1)}</span>
                        <span>·</span>
                        <span>↑ ${this._formatValue(p.max, H, !1)}</span>
                      </span>
                    ` : f}
                ${g ? d`
                      <span class="extrema-item">
                        <span class="extrema-dot" style="background:${l};"></span>
                        <span>↓ ${this._formatValue(g.min, z, !0)}</span>
                        <span>·</span>
                        <span>↑ ${this._formatValue(g.max, z, !0)}</span>
                      </span>
                    ` : f}
              </div>
            ` : f}

        <div class="axis">
          <span>${Io(y)}</span>
          <span>Now</span>
        </div>
      </div>
    `;
  }
};
Ii.properties = {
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
}, Ii.styles = [
  Et,
  lt`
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
        border-radius: var(--mm-radius-pill);
        padding: 2px 8px;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }
      .range-pills {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        padding: 2px;
        border-radius: var(--mm-radius-pill);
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
        border-radius: var(--mm-radius-pill);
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
let Pn = Ii;
xt("matte-trend-card", Pn);
const re = {
  TURN_ON: 1,
  PAUSE: 4,
  STOP: 8,
  RETURN_HOME: 16,
  FAN_SPEED: 32,
  LOCATE: 512,
  CLEAN_SPOT: 1024,
  START: 8192,
  CLEAN_AREA: 16384
}, Ra = {
  cyan: [56, 189, 248],
  blue: [96, 165, 250],
  amber: [245, 158, 11],
  green: [52, 211, 153],
  red: [248, 113, 113]
}, xi = [245, 158, 11], Mn = [52, 211, 153], Nn = [248, 113, 113];
function qe(r) {
  return r.replace(/_/g, " ").replace(/\b\w/g, (t) => t.toUpperCase());
}
function Bo(r, t) {
  const e = Math.min(100, Math.max(0, Math.round(r))), i = e >= 50 ? Mn : e >= 20 ? xi : Nn, n = X(i), a = Math.round(e / 10) * 10;
  let s;
  return t ? a >= 100 ? s = "mdi:battery-charging-100" : a <= 0 ? s = "mdi:battery-charging-outline" : s = `mdi:battery-charging-${a}` : a >= 100 ? s = "mdi:battery" : a <= 0 ? s = "mdi:battery-outline" : s = `mdi:battery-${a}`, { icon: s, rgb: i, hex: n };
}
function Fo(r, t, e) {
  if (e) return e;
  const i = `${r} ${t}`.toLowerCase();
  return i.includes("empty") || i.includes("dust") || i.includes("bin") ? "mdi:delete-empty-outline" : i.includes("wash") || i.includes("mop") || i.includes("rinse") ? "mdi:water-sync" : i.includes("dry") ? "mdi:hair-dryer-outline" : "mdi:home-cog-outline";
}
const ce = 1, hn = 4, za = 0.5, Li = class Li extends ht {
  constructor() {
    super(), this._ticker = new ie(this), this._mapTimer = null, this._mapTimerIntervalMs = 0, this._feedback = new Pt(this), this._explicitCleanRoomsService = !1, this._activePointers = /* @__PURE__ */ new Map(), this._pinchStartDist = 0, this._pinchStartZoom = 1, this._pinchStartMidX = 0, this._pinchStartMidY = 0, this._pinchStartPanX = 0, this._pinchStartPanY = 0, this._panStartX = 0, this._panStartY = 0, this._panOriginX = 0, this._panOriginY = 0, this._suppressMapClick = !1, this._gestures = new At({
      onTap: () => {
        !this.hass || !this._config || (x(this._config.tap_action) ? N(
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
        var t;
        return x((t = this._config) == null ? void 0 : t.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._mapExpanded = !1, this._mapRefreshTick = 0, this._selectedRooms = [], this._dockedExpanded = !1, this._mapZoom = 1, this._mapPanX = 0, this._mapPanY = 0, this._mapDragging = !1;
  }
  _isEntityUnavailable() {
    var e, i, n, a;
    const t = (a = (n = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : a.state;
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
    if (i <= ce) return { x: 0, y: 0 };
    const a = n == null ? void 0 : n.getBoundingClientRect();
    if (!a || a.width <= 0 || a.height <= 0)
      return { x: 0, y: 0 };
    const s = (i - 1) * a.width / 2, c = (i - 1) * a.height / 2;
    return {
      x: Math.min(s, Math.max(-s, t)),
      y: Math.min(c, Math.max(-c, e))
    };
  }
  _setMapZoom(t, e) {
    const i = Math.min(
      hn,
      Math.max(ce, Math.round(t * 100) / 100)
    ), n = this._clampMapPan(this._mapPanX, this._mapPanY, i, e);
    this._mapZoom = i, this._mapPanX = n.x, this._mapPanY = n.y;
  }
  _resetMapZoom() {
    this._mapZoom = 1, this._mapPanX = 0, this._mapPanY = 0, this._mapDragging = !1, this._activePointers.clear();
  }
  _zoomMapBy(t, e) {
    var n;
    e.stopPropagation(), B(this, "selection");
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
      const [n, a] = Array.from(this._activePointers.values());
      this._pinchStartDist = Math.hypot(a.x - n.x, a.y - n.y) || 1, this._pinchStartZoom = this._mapZoom, this._pinchStartMidX = (n.x + a.x) / 2, this._pinchStartMidY = (n.y + a.y) / 2, this._pinchStartPanX = this._mapPanX, this._pinchStartPanY = this._mapPanY, this._mapDragging = !0, this._suppressMapClick = !0;
    } else this._activePointers.size === 1 && this._mapZoom > ce && (this._panStartX = t.clientX, this._panStartY = t.clientY, this._panOriginX = this._mapPanX, this._panOriginY = this._mapPanY, this._suppressMapClick = !1);
  }
  _onMapPointerMove(t) {
    if (!this._activePointers.has(t.pointerId)) return;
    this._activePointers.set(t.pointerId, { x: t.clientX, y: t.clientY });
    const e = t.currentTarget;
    if (this._activePointers.size === 2) {
      const [i, n] = Array.from(this._activePointers.values()), s = Math.hypot(n.x - i.x, n.y - i.y) / (this._pinchStartDist || 1), c = Math.min(
        hn,
        Math.max(ce, Math.round(this._pinchStartZoom * s * 100) / 100)
      ), o = (i.x + n.x) / 2, l = (i.y + n.y) / 2, m = this._clampMapPan(
        this._pinchStartPanX + (o - this._pinchStartMidX),
        this._pinchStartPanY + (l - this._pinchStartMidY),
        c,
        e
      );
      this._mapZoom = c, this._mapPanX = m.x, this._mapPanY = m.y, this._mapDragging = !0, this._suppressMapClick = !0;
      return;
    }
    if (this._activePointers.size === 1 && this._mapZoom > ce) {
      const i = t.clientX - this._panStartX, n = t.clientY - this._panStartY;
      if (!this._mapDragging && Math.hypot(i, n) <= 4) return;
      this._mapDragging = !0, this._suppressMapClick = !0;
      const a = this._clampMapPan(
        this._panOriginX + i,
        this._panOriginY + n,
        this._mapZoom,
        e
      );
      this._mapPanX = a.x, this._mapPanY = a.y;
    }
  }
  _onMapPointerUp(t) {
    if (this._activePointers.delete(t.pointerId), this._activePointers.size === 1 && this._mapZoom > ce) {
      const [e] = Array.from(this._activePointers.values());
      this._panStartX = e.x, this._panStartY = e.y, this._panOriginX = this._mapPanX, this._panOriginY = this._mapPanY;
      return;
    }
    this._activePointers.size === 0 && (this._mapDragging = !1);
  }
  _onMapTouchMove(t) {
    (t.touches.length === 2 || this._mapZoom > ce) && t.preventDefault();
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
    Kt(this, this._config.map_entity);
  }
  updated() {
    this._syncMapRefreshTimer();
  }
  _syncMapRefreshTimer() {
    var c, o, l, m, h;
    const t = (l = (c = this.hass) == null ? void 0 : c.states) == null ? void 0 : l[((o = this._config) == null ? void 0 : o.entity) ?? ""], e = ((t == null ? void 0 : t.state) || "").toLowerCase(), i = e === "cleaning" || e === "returning", n = Number(((m = this._config) == null ? void 0 : m.map_refresh_seconds) ?? 10), a = this.isConnected && !!((h = this._config) != null && h.map_entity) && this._mapExpanded && i && Number.isFinite(n) && n > 0, s = Math.max(2e3, Math.round(n * 1e3));
    a ? (this._mapTimer === null || this._mapTimerIntervalMs !== s) && (this._mapTimer !== null && window.clearInterval(this._mapTimer), this._mapTimerIntervalMs = s, this._mapTimer = window.setInterval(() => {
      this._mapRefreshTick = Date.now();
    }, s)) : this._mapTimer !== null && (window.clearInterval(this._mapTimer), this._mapTimer = null, this._mapTimerIntervalMs = 0);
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
  static getConfigElement() {
    return document.createElement("matte-vacuum-card-editor");
  }
  _callVacuum(t, e = {}, i = "light") {
    B(this, i), this._feedback.run(
      () => this.hass.callService("vacuum", t, e, {
        entity_id: this._config.entity
      })
    );
  }
  _triggerShortcut(t) {
    B(this, "light");
    const e = t.split(".")[0];
    e === "script" ? this._feedback.run(
      () => this.hass.callService("script", "turn_on", {}, { entity_id: t })
    ) : e === "button" || e === "input_button" ? this._feedback.run(
      () => this.hass.callService(e, "press", {}, { entity_id: t })
    ) : e === "scene" ? this._feedback.run(
      () => this.hass.callService("scene", "turn_on", {}, { entity_id: t })
    ) : e === "switch" || e === "input_boolean" ? this._feedback.run(
      () => this.hass.callService(e, "toggle", {}, { entity_id: t })
    ) : Kt(this, t);
  }
  _toggleRoomSelection(t) {
    B(this, "selection"), this._selectedRooms.includes(t) ? this._selectedRooms = this._selectedRooms.filter((e) => e !== t) : this._selectedRooms = [...this._selectedRooms, t];
  }
  _cleanSelectedRooms() {
    var v, y, w;
    if (this._selectedRooms.length === 0) return;
    const t = [...this._selectedRooms], e = (this._config.clean_rooms_service || "vacuum.send_command").trim(), [i, n] = e.includes(".") ? e.split(".", 2) : ["vacuum", "send_command"], a = Array.isArray(this._config.rooms) ? this._config.rooms : [], s = t.map(
      (_) => a.find(($) => $ && $.id === _)
    ), c = (y = (v = this.hass) == null ? void 0 : v.states) == null ? void 0 : y[this._config.entity], o = (w = c == null ? void 0 : c.attributes) == null ? void 0 : w.supported_features, l = typeof o == "number" && (o & re.CLEAN_AREA) !== 0, m = s.every(
      (_) => typeof (_ == null ? void 0 : _.area_id) == "string" && _.area_id.trim().length > 0
    ), u = this._explicitCleanRoomsService && i === "vacuum" && n === "clean_area" || !this._explicitCleanRoomsService && l && m;
    let p = [];
    if (u && (p = t.map((_, $) => {
      var E;
      const S = (E = s[$]) == null ? void 0 : E.area_id;
      return typeof S == "string" && S.trim().length > 0 ? S.trim() : String(_).trim();
    }).filter((_) => _.length > 0), p.length === 0)) {
      this._feedback.triggerError();
      return;
    }
    B(this, "medium"), this._selectedRooms = [];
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
          params: t
        },
        { entity_id: this._config.entity }
      ) : i === "script" && n !== "turn_on" ? g = this.hass.callService("script", n, {
        segments: t,
        rooms: t
      }) : g = this.hass.callService(
        i,
        n,
        { segments: t },
        { entity_id: this._config.entity }
      );
    } catch {
      this._selectedRooms = t, this._feedback.triggerError();
      return;
    }
    g && typeof g.catch == "function" && g.catch(() => {
      this._selectedRooms.length === 0 && (this._selectedRooms = t);
    }), this._feedback.track(g);
  }
  _activePillStyle(t, e) {
    return `background:${b(t, 0.18)};border-color:${b(t, 0.45)};color:color-mix(in srgb, ${e} 85%, var(--mm-text));box-shadow:0 0 12px ${b(t, 0.25)};`;
  }
  render() {
    var _t, Wt, ot, oe;
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return Yt(this._config.entity);
    const e = (t.state || "unknown").toLowerCase(), i = e === "cleaning", n = e === "returning", a = e === "paused", s = e === "error", c = e === "docked", o = e === "unavailable" || e === "unknown", l = this._config.accent || "cyan", m = Ra[l] ?? Ra.cyan, h = ((_t = k[l]) == null ? void 0 : _t.hex) ?? X(m), u = X(xi), p = X(Nn);
    let g = "", v = "";
    i ? (g = `${Ot(m, j(h))}--pulse-low:${b(m, 0.28)};--pulse-high:${b(m, 0.65)};`, v = `color:${j(h)};`) : n || a ? (g = Ot(xi, j(u)), v = `color:${j(u)};`) : s && (g = Ot(Nn, j(p)), v = `color:${j(p)};`);
    const y = this._config.name || t.attributes.friendly_name || this._config.entity, w = qe(e), _ = typeof t.attributes.status == "string" ? t.attributes.status.trim() : "", S = _.length > 0 && _.toLowerCase() !== e && _.toLowerCase() !== w.toLowerCase() ? `${w} · ${_}` : w, E = Gt(
      t,
      this._config.secondary_info,
      S
    );
    let O = null;
    const H = this._config.battery_entity ? this.hass.states[this._config.battery_entity] : void 0;
    H && H.state !== "unavailable" && H.state !== "unknown" && !Number.isNaN(Number(H.state)) ? O = Number(H.state) : t.attributes.battery_level !== null && t.attributes.battery_level !== void 0 && t.attributes.battery_level !== "" && !Number.isNaN(Number(t.attributes.battery_level)) && (O = Number(t.attributes.battery_level));
    const z = O !== null ? Bo(O, c) : null, W = [];
    for (const C of [
      { id: this._config.area_entity, fallbackIcon: "mdi:floor-plan" },
      { id: this._config.time_entity, fallbackIcon: "mdi:timer-outline" }
    ]) {
      if (!C.id) continue;
      const ct = this.hass.states[C.id];
      if (!ct || ct.state === "unavailable" || ct.state === "unknown") continue;
      const It = ct.attributes.unit_of_measurement || "", T = It ? `${ct.state} ${It}` : ct.state;
      W.push({
        id: C.id,
        icon: ct.attributes.icon || C.fallbackIcon,
        text: T,
        title: ct.attributes.friendly_name || C.id
      });
    }
    const A = Number(t.attributes.supported_features ?? 0), D = (C) => A > 0 ? (A & C) !== 0 : !0, F = A === 0 || (A & (re.START | re.TURN_ON)) !== 0, G = D(re.PAUSE), R = D(re.STOP), U = D(re.RETURN_HOME), Z = D(re.CLEAN_SPOT), at = D(re.LOCATE), tt = i && G, I = i && !G && R, Y = i ? G || R : F, pt = this._config.show_stop !== !1 && !I && (i || a || n) && R, dt = U, ft = this._config.show_spot !== !1 && Z, ut = this._config.show_locate !== !1 && at, M = !!this._config.map_entity, V = this._config.map_entity ? this.hass.states[this._config.map_entity] : void 0, st = (Wt = V == null ? void 0 : V.attributes) == null ? void 0 : Wt.entity_picture, mt = st && this._mapRefreshTick > 0 && !st.startsWith("data:") ? `${st}${st.includes("?") ? "&" : "?"}_mm=${this._mapRefreshTick}` : st, rt = () => {
      tt ? this._callVacuum("pause") : I ? this._callVacuum("stop") : A > 0 && !(A & re.START) && (A & re.TURN_ON) !== 0 ? this._callVacuum("turn_on") : this._callVacuum("start");
    }, it = this._config.fan_speed_entity ? this.hass.states[this._config.fan_speed_entity] : void 0, Ht = !!it && Array.isArray((ot = it == null ? void 0 : it.attributes) == null ? void 0 : ot.options) && it.attributes.options.length > 0, St = Ht ? it.attributes.options : Array.isArray(t.attributes.fan_speed_list) && D(re.FAN_SPEED) ? t.attributes.fan_speed_list : [], $t = Ht ? it.state : t.attributes.fan_speed, gt = this._config.mop_entity ? this.hass.states[this._config.mop_entity] : void 0, Lt = gt && Array.isArray((oe = gt.attributes) == null ? void 0 : oe.options) ? gt.attributes.options : [], se = gt == null ? void 0 : gt.state, Tt = Array.isArray(this._config.rooms) ? this._config.rooms.filter(
      (C) => !!(C && typeof C.name == "string" && C.id !== void 0 && C.id !== null)
    ) : [], Dt = (this._config.dock_actions ?? []).map((C) => this.hass.states[C]).filter((C) => !!C), zt = (this._config.shortcuts ?? []).map((C) => this.hass.states[C]).filter((C) => !!C), jt = St.length > 0 || Lt.length > 0 || Tt.length > 0 || Dt.length > 0 || zt.length > 0, Bt = !!this._config.compact_when_docked && c, bt = jt && (!Bt || this._dockedExpanded), nt = x(this._config.tap_action) || x(this._config.hold_action) || x(this._config.double_tap_action) || o;
    return d`
      <div class="card ${o ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${nt ? "interactive" : ""}"
          role=${nt ? "button" : f}
          tabindex=${nt ? "0" : f}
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
            <div class="title">${y}</div>
            ${E ? d`<div class="subtitle" style=${v}>
                  ${E}
                </div>` : ""}
          </div>
          ${z ? d`
                <div
                  class="battery-badge tabular ${this._config.battery_entity ? "interactive" : ""}"
                  role=${this._config.battery_entity ? "button" : f}
                  tabindex=${this._config.battery_entity ? "0" : f}
                  aria-label=${`Battery: ${Math.round(O)}%${c ? " (Charging)" : ""}`}
                  title=${`Battery: ${Math.round(O)}%${c ? " (Charging)" : ""}`}
                  style="background:${b(z.rgb, 0.14)};border-color:${b(z.rgb, 0.35)};color:color-mix(in srgb, ${z.hex} 88%, var(--mm-text));"
                  @pointerdown=${(C) => {
      this._config.battery_entity && C.stopPropagation();
    }}
                  @contextmenu=${(C) => {
      this._config.battery_entity && C.stopPropagation();
    }}
                  @keydown=${(C) => {
      this._config.battery_entity && (C.key === "Enter" || C.key === " ") && (C.preventDefault(), C.stopPropagation(), Kt(this, this._config.battery_entity));
    }}
                  @click=${(C) => {
      this._config.battery_entity && (C.stopPropagation(), Kt(this, this._config.battery_entity));
    }}
                >
                  <ha-icon .icon=${z.icon}></ha-icon>
                  <span>${Math.round(O)}%</span>
                </div>
              ` : ""}
        </div>

        ${W.length > 0 ? d`
              <div class="telemetry-row">
                ${W.map(
      (C) => d`
                    <button
                      type="button"
                      class="telemetry-pill"
                      title=${C.title}
                      @click=${() => Kt(this, C.id)}
                    >
                      <ha-icon .icon=${C.icon}></ha-icon>
                      <span class="telemetry-val">${C.text}</span>
                    </button>
                  `
    )}
              </div>
            ` : ""}

        <div class="actions" role="group" aria-label="Vacuum controls">
          ${Y ? d`
                <button
                  type="button"
                  class="action-btn"
                  ?disabled=${o}
                  style=${i ? this._activePillStyle(m, h) : `background:${h};border-color:${h};color:#0b0f17;box-shadow:none;`}
                  @click=${rt}
                >
                  <ha-icon
                    .icon=${tt ? "mdi:pause" : I ? "mdi:stop" : "mdi:play"}
                  ></ha-icon>
                  <span>${tt ? "Pause" : I ? "Stop" : a ? "Resume" : "Start"}</span>
                </button>
              ` : ""}
          ${pt ? d`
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
          ${dt ? d`
                <button
                  type="button"
                  class="action-btn"
                  ?disabled=${o}
                  style=${n ? this._activePillStyle(xi, u) : ""}
                  @click=${() => this._callVacuum("return_to_base")}
                >
                  <ha-icon icon="mdi:home"></ha-icon>
                  <span>Dock</span>
                </button>
              ` : ""}
          ${ft ? d`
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
          ${ut ? d`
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
          ${M ? d`
                <button
                  type="button"
                  class="action-btn"
                  aria-expanded=${this._mapExpanded ? "true" : "false"}
                  style=${this._mapExpanded ? this._activePillStyle(m, h) : ""}
                  @click=${() => {
      B(this, "light"), this._mapExpanded = !this._mapExpanded, this._mapExpanded || this._resetMapZoom();
    }}
                >
                  <ha-icon icon="mdi:map-outline"></ha-icon>
                  <span>Map</span>
                </button>
              ` : ""}
        </div>

        ${M ? d`
              <div
                class="map-collapse ${this._mapExpanded ? "open" : ""}"
                aria-hidden=${this._mapExpanded ? f : "true"}
              >
                <div class="map-collapse-inner">
                  <div
                    class="map-box ${this._mapZoom > ce ? "zoomed" : ""} ${this._mapDragging ? "dragging" : ""}"
                    role="button"
                    tabindex=${this._mapExpanded ? "0" : "-1"}
                    aria-label=${`${y} map. Open details`}
                    @pointerdown=${this._onMapPointerDown}
                    @pointermove=${this._onMapPointerMove}
                    @pointerup=${this._onMapPointerUp}
                    @pointercancel=${this._onMapPointerUp}
                    @touchmove=${this._onMapTouchMove}
                    @wheel=${this._onMapWheel}
                    @keydown=${(C) => {
      (C.key === "Enter" || C.key === " ") && (C.preventDefault(), Kt(this, this._config.map_entity));
    }}
                    @click=${() => this._onMapClick()}
                  >
                    ${mt ? d`
                          <img
                            class="map-img"
                            src=${mt}
                            alt=${`${y} map`}
                            draggable="false"
                            style=${`transform:translate3d(${this._mapPanX.toFixed(1)}px, ${this._mapPanY.toFixed(1)}px, 0) scale(${this._mapZoom})`}
                          />
                          <div
                            class="map-zoom-controls"
                            @pointerdown=${(C) => C.stopPropagation()}
                            @touchstart=${(C) => C.stopPropagation()}
                            @click=${(C) => C.stopPropagation()}
                            @keydown=${(C) => C.stopPropagation()}
                          >
                            ${this._mapZoom > ce ? d`
                                  <button
                                    type="button"
                                    class="map-zoom-btn reset"
                                    aria-label="Reset map zoom"
                                    @click=${() => {
      B(this, "selection"), this._resetMapZoom();
    }}
                                  >
                                    ${Number(this._mapZoom.toFixed(1))}×
                                  </button>
                                ` : f}
                            <button
                              type="button"
                              class="map-zoom-btn"
                              aria-label="Zoom out map"
                              ?disabled=${this._mapZoom <= ce}
                              @click=${(C) => this._zoomMapBy(-za, C)}
                            >
                              <ha-icon .icon=${"mdi:minus"}></ha-icon>
                            </button>
                            <button
                              type="button"
                              class="map-zoom-btn"
                              aria-label="Zoom in map"
                              ?disabled=${this._mapZoom >= hn}
                              @click=${(C) => this._zoomMapBy(za, C)}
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

        ${Bt && jt ? d`
              <button
                type="button"
                class="compact-toggle"
                aria-expanded=${this._dockedExpanded ? "true" : "false"}
                @click=${() => {
      B(this, "selection"), this._dockedExpanded = !this._dockedExpanded;
    }}
              >
                <ha-icon
                  .icon=${this._dockedExpanded ? "mdi:chevron-up" : "mdi:chevron-down"}
                ></ha-icon>
                <span>${this._dockedExpanded ? "Hide options" : "Options"}</span>
              </button>
            ` : ""}

        ${bt && Tt.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Clean rooms">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:floor-plan"></ha-icon>
                  <span>Rooms</span>
                </span>
                <div class="pills mm-pill-list">
                  ${Tt.map((C) => {
      const ct = this._selectedRooms.includes(C.id);
      return d`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${o}
                        aria-pressed=${ct ? "true" : "false"}
                        style=${ct ? this._activePillStyle(m, h) : ""}
                        @click=${() => this._toggleRoomSelection(C.id)}
                      >
                        ${C.icon ? d`<ha-icon .icon=${C.icon}></ha-icon>` : f}
                        <span>${C.name}</span>
                      </button>
                    `;
    })}
                  ${this._selectedRooms.length > 0 ? d`
                        <button
                          type="button"
                          class="pill"
                          ?disabled=${o}
                          style=${this._activePillStyle(Mn, X(Mn))}
                          @click=${() => this._cleanSelectedRooms()}
                        >
                          <ha-icon icon="mdi:play"></ha-icon>
                          <span>Clean (${this._selectedRooms.length})</span>
                        </button>
                      ` : f}
                </div>
              </div>
            ` : ""}

        ${bt && Dt.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Dock actions">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:home-cog-outline"></ha-icon>
                  <span>Dock</span>
                </span>
                <div class="pills mm-pill-list">
                  ${Dt.map((C) => {
      const ct = C.state === "on", It = o || C.state === "unavailable", T = C.attributes.friendly_name || qe(C.entity_id.split(".")[1] || C.entity_id), L = Fo(C.entity_id, T, C.attributes.icon);
      return d`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${It}
                        style=${ct ? this._activePillStyle(m, h) : ""}
                        @click=${() => this._triggerShortcut(C.entity_id)}
                      >
                        <ha-icon .icon=${L}></ha-icon>
                        <span>${T}</span>
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${bt && St.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Suction speed">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:fan"></ha-icon>
                  <span>Suction</span>
                </span>
                <div class="pills mm-pill-list">
                  ${St.map((C) => {
      const ct = $t === C;
      return d`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${o}
                        aria-pressed=${ct ? "true" : "false"}
                        style=${ct ? this._activePillStyle(m, h) : ""}
                        @click=${() => {
        Ht ? (B(this, "selection"), this._feedback.run(
          () => this.hass.callService(
            "select",
            "select_option",
            { option: C },
            { entity_id: this._config.fan_speed_entity }
          )
        )) : this._callVacuum(
          "set_fan_speed",
          { fan_speed: C },
          "selection"
        );
      }}
                      >
                        ${qe(C)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${bt && Lt.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Mop intensity">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:water-outline"></ha-icon>
                  <span>Mop</span>
                </span>
                <div class="pills mm-pill-list">
                  ${Lt.map((C) => {
      const ct = se === C;
      return d`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${o}
                        aria-pressed=${ct ? "true" : "false"}
                        style=${ct ? this._activePillStyle(m, h) : ""}
                        @click=${() => {
        B(this, "selection"), this._feedback.run(
          () => this.hass.callService(
            "select",
            "select_option",
            { option: C },
            { entity_id: this._config.mop_entity }
          )
        );
      }}
                      >
                        ${qe(C)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${bt && zt.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Shortcuts">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:lightning-bolt-outline"></ha-icon>
                  <span>Shortcuts</span>
                </span>
                <div class="pills mm-pill-list">
                  ${zt.map((C) => {
      const ct = C.state === "on", It = o || C.state === "unavailable", T = C.attributes.friendly_name || qe(C.entity_id.split(".")[1] || C.entity_id);
      return d`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${It}
                        style=${ct ? this._activePillStyle(m, h) : ""}
                        @click=${() => this._triggerShortcut(C.entity_id)}
                      >
                        ${C.attributes.icon ? d`<ha-icon .icon=${C.attributes.icon}></ha-icon>` : ""}
                        <span>${T}</span>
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
Li.properties = {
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
}, Li.styles = [
  Et,
  Ce,
  lt`
      .card {
        height: 100%;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-card);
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
        font-size: var(--mm-title-size);
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .subtitle {
        font-size: var(--mm-sub-size);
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
        border-radius: var(--mm-radius-pill);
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
        border-radius: var(--mm-radius-btn);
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
        border-radius: var(--mm-radius-tile);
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
        border-radius: var(--mm-radius-pill);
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
        border-radius: var(--mm-radius-pill);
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
        border-radius: var(--mm-radius-pill);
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
let Dn = Li;
const Oa = ["entity", "name", "icon"], Uo = [
  {
    name: "entity",
    required: !0,
    selector: { entity: { domain: "vacuum" } }
  },
  P(
    { name: "name", selector: { text: {} } },
    { name: "icon", selector: { icon: {} } }
  )
], Ha = [
  P(
    { name: "name", selector: { text: {} } },
    { name: "area_id", selector: { area: {} } }
  ),
  P(
    { name: "id", selector: { text: {} } },
    { name: "icon", selector: { icon: {} } }
  )
], Ia = [
  "fan_speed_entity",
  "mop_entity",
  "dock_actions",
  "shortcuts",
  "clean_rooms_service",
  "clean_rooms_command",
  "battery_entity",
  "area_entity",
  "time_entity",
  "map_entity",
  "map_expanded",
  "map_refresh_seconds",
  "show_spot",
  "show_locate",
  "show_stop",
  "compact_when_docked",
  "accent",
  "secondary_info",
  "tap_action",
  "hold_action",
  "double_tap_action"
], Ko = [
  Q("Controls", "mdi:tune-variant", [
    P(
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
    P(
      { name: "clean_rooms_service", selector: { text: {} } },
      { name: "clean_rooms_command", selector: { text: {} } }
    )
  ]),
  Q("Telemetry & Map", "mdi:map-outline", [
    {
      name: "battery_entity",
      selector: { entity: { domain: "sensor", device_class: "battery" } }
    },
    P(
      { name: "area_entity", selector: { entity: { domain: "sensor" } } },
      { name: "time_entity", selector: { entity: { domain: "sensor" } } }
    ),
    {
      name: "map_entity",
      selector: { entity: { domain: ["camera", "image"] } }
    },
    P(
      { name: "map_expanded", selector: { boolean: {} } },
      {
        name: "map_refresh_seconds",
        selector: { number: { min: 0, max: 120, step: 1, mode: "box" } }
      }
    )
  ]),
  Q("Appearance", "mdi:palette-outline", [
    P(
      { name: "show_spot", selector: { boolean: {} } },
      { name: "show_locate", selector: { boolean: {} } }
    ),
    P(
      { name: "show_stop", selector: { boolean: {} } },
      { name: "compact_when_docked", selector: { boolean: {} } }
    ),
    P(
      {
        name: "accent",
        selector: { select: { options: Xt, mode: "dropdown" } }
      },
      {
        name: "secondary_info",
        selector: { select: { options: ae, mode: "dropdown" } }
      }
    )
  ]),
  Rt()
], gi = Mt({
  entity: "Vacuum Entity",
  area_id: "Home Assistant Area",
  id: "Segment / Room ID",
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
  clean_rooms_command: "Custom Command",
  compact_when_docked: "Collapse Options When Docked",
  show_spot: "Show Spot Clean",
  show_locate: "Show Locate",
  show_stop: "Show Stop"
}), _i = Nt({
  area_id: "Optional HA area for native vacuum.clean_area (auto-fills name & icon).",
  id: "Vendor numeric segment ID or string room ID (defaults to Area ID when empty).",
  map_refresh_seconds: "Set to 0 to disable live auto-refresh while cleaning.",
  dock_actions: "Buttons or scripts like Empty Bin, Wash Mop, or Dry Mop.",
  clean_rooms_service: "Optional service for rooms. Defaults to native vacuum.clean_area (HA 2026.3+) when supported and rooms set area_id, with vacuum.send_command fallback.",
  clean_rooms_command: "Optional send_command name (defaults to app_segment_clean).",
  compact_when_docked: "Tucks extra pills behind an Options toggle while docked."
});
function jo(r) {
  const t = r.trim();
  return /^\d+$/.test(t) ? Number(t) : t;
}
const Bi = class Bi extends ht {
  constructor() {
    super(), this._pendingRooms = [], this._roomsExpanded = !1;
  }
  setConfig(t) {
    this._config = { ...t };
  }
  _pickFormData(t) {
    const e = {};
    for (const i of t)
      this._config[i] !== void 0 && (e[i] = this._config[i]);
    return e;
  }
  _handleSectionChanged(t, e) {
    var a;
    e.stopPropagation();
    const i = ((a = e.detail) == null ? void 0 : a.value) ?? {}, n = { ...this._config };
    for (const s of t)
      i[s] === void 0 || i[s] === "" ? delete n[s] : n[s] = i[s];
    this._config = n, Si(this, this._config);
  }
  _getSavedRooms() {
    var t;
    return Array.isArray((t = this._config) == null ? void 0 : t.rooms) ? this._config.rooms.map((e) => ({ ...e })) : [];
  }
  _emitRooms(t) {
    const e = { ...this._config };
    t.length > 0 ? e.rooms = t : delete e.rooms, this._config = e, Si(this, this._config);
  }
  _normalizeRoomValue(t) {
    var h, u, p, g;
    const e = typeof t.area_id == "string" ? t.area_id.trim() : "", i = e ? (u = (h = this.hass) == null ? void 0 : h.areas) == null ? void 0 : u[e] : void 0, n = typeof t.name == "string" ? t.name.trim() : "", a = t.id !== void 0 && t.id !== null ? String(t.id).trim() : "", s = typeof t.icon == "string" ? t.icon.trim() : "", c = n || ((p = i == null ? void 0 : i.name) == null ? void 0 : p.trim()) || "", o = a || e;
    if (!c && !o) return null;
    const l = s || ((g = i == null ? void 0 : i.icon) == null ? void 0 : g.trim()) || "", m = {
      name: c || o,
      id: jo(o || c)
    };
    return e && (m.area_id = e), l && (m.icon = l), m;
  }
  _onSavedRoomChanged(t, e) {
    var s;
    e.stopPropagation();
    const i = ((s = e.detail) == null ? void 0 : s.value) ?? {}, n = this._getSavedRooms(), a = this._normalizeRoomValue(i);
    a ? n[t] = a : n.splice(t, 1), this._emitRooms(n);
  }
  _moveSavedRoom(t, e) {
    const i = this._getSavedRooms(), n = t + e;
    if (n < 0 || n >= i.length) return;
    const a = [...i];
    [a[t], a[n]] = [a[n], a[t]], this._emitRooms(a);
  }
  _removeSavedRoom(t) {
    const e = this._getSavedRooms();
    e.splice(t, 1), this._emitRooms(e);
  }
  _onPendingRoomChanged(t, e) {
    var a;
    e.stopPropagation();
    const i = ((a = e.detail) == null ? void 0 : a.value) ?? {}, n = this._normalizeRoomValue(i);
    if (n) {
      this._pendingRooms = this._pendingRooms.filter((c, o) => o !== t);
      const s = this._getSavedRooms();
      s.push(n), this._emitRooms(s);
    } else
      this._pendingRooms = this._pendingRooms.map(
        (s, c) => c === t ? {
          name: typeof i.name == "string" ? i.name : "",
          id: i.id !== void 0 && i.id !== null ? String(i.id) : "",
          area_id: typeof i.area_id == "string" ? i.area_id : "",
          icon: typeof i.icon == "string" ? i.icon : ""
        } : s
      );
  }
  _removePendingRoom(t) {
    this._pendingRooms = this._pendingRooms.filter((e, i) => i !== t);
  }
  _addPendingRoom() {
    this._pendingRooms = [...this._pendingRooms, { name: "", id: "", area_id: "", icon: "" }];
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const t = this._getSavedRooms(), e = t.length;
    return d`
      <div class="editor">
        <ha-form
          .hass=${this.hass}
          .data=${this._pickFormData(Oa)}
          .schema=${Uo}
          .computeLabel=${gi}
          .computeHelper=${_i}
          @value-changed=${(i) => this._handleSectionChanged(Oa, i)}
        ></ha-form>

        <div class="accordion">
          <button
            type="button"
            class="accordion-header"
            aria-expanded=${this._roomsExpanded ? "true" : "false"}
            @click=${() => {
      this._roomsExpanded = !this._roomsExpanded;
    }}
          >
            <ha-icon icon="mdi:floor-plan"></ha-icon>
            <span class="accordion-title">
              Rooms${e > 0 ? ` (${e})` : ""}
            </span>
            <ha-icon
              .icon=${this._roomsExpanded ? "mdi:chevron-up" : "mdi:chevron-down"}
            ></ha-icon>
          </button>

          ${this._roomsExpanded ? d`
                <div class="rooms-section">
                  <div class="section-hint">
                    Add rooms to show multi-room cleaning chips. Pick a Home Assistant Area to auto-fill name &amp; icon and support native vacuum.clean_area.
                  </div>

                  ${t.map(
      (i, n) => d`
                      <div class="room-row">
                        <ha-form
                          class="room-form"
                          .hass=${this.hass}
                          .data=${{
        name: i.name ?? "",
        area_id: i.area_id ?? "",
        id: i.id !== void 0 ? String(i.id) : "",
        icon: i.icon ?? ""
      }}
                          .schema=${Ha}
                          .computeLabel=${gi}
                          .computeHelper=${_i}
                          @value-changed=${(a) => this._onSavedRoomChanged(n, a)}
                        ></ha-form>
                        <div class="row-actions">
                          <button
                            type="button"
                            class="icon-btn"
                            title="Move up"
                            aria-label="Move room up"
                            ?disabled=${n === 0}
                            @click=${() => this._moveSavedRoom(n, -1)}
                          >
                            <ha-icon icon="mdi:arrow-up"></ha-icon>
                          </button>
                          <button
                            type="button"
                            class="icon-btn"
                            title="Move down"
                            aria-label="Move room down"
                            ?disabled=${n === t.length - 1}
                            @click=${() => this._moveSavedRoom(n, 1)}
                          >
                            <ha-icon icon="mdi:arrow-down"></ha-icon>
                          </button>
                          <button
                            type="button"
                            class="icon-btn danger"
                            title="Remove"
                            aria-label="Remove room"
                            @click=${() => this._removeSavedRoom(n)}
                          >
                            <ha-icon icon="mdi:delete-outline"></ha-icon>
                          </button>
                        </div>
                      </div>
                    `
    )}

                  ${this._pendingRooms.map(
      (i, n) => d`
                      <div class="room-row">
                        <ha-form
                          class="room-form"
                          .hass=${this.hass}
                          .data=${i}
                          .schema=${Ha}
                          .computeLabel=${gi}
                          .computeHelper=${_i}
                          @value-changed=${(a) => this._onPendingRoomChanged(n, a)}
                        ></ha-form>
                        <div class="row-actions">
                          <button
                            type="button"
                            class="icon-btn danger"
                            title="Remove"
                            aria-label="Remove pending room"
                            @click=${() => this._removePendingRoom(n)}
                          >
                            <ha-icon icon="mdi:delete-outline"></ha-icon>
                          </button>
                        </div>
                      </div>
                    `
    )}

                  <button type="button" class="add-btn" @click=${this._addPendingRoom}>
                    <ha-icon icon="mdi:plus"></ha-icon>
                    <span>Add Room</span>
                  </button>
                </div>
              ` : f}
        </div>

        <ha-form
          .hass=${this.hass}
          .data=${this._pickFormData(Ia)}
          .schema=${Ko}
          .computeLabel=${gi}
          .computeHelper=${_i}
          @value-changed=${(i) => this._handleSectionChanged(Ia, i)}
        ></ha-form>
      </div>
    `;
  }
};
Bi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _pendingRooms: { state: !0 },
  _roomsExpanded: { state: !0 }
}, Bi.styles = lt`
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
    .rooms-section {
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
    .room-row {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      padding: 10px;
      border-radius: 10px;
      border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.1));
      background: var(--ha-card-background, var(--card-background-color, transparent));
    }
    .room-form {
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
let Rn = Bi;
xt("matte-vacuum-card-editor", Rn);
xt("matte-vacuum-card", Dn);
const Vo = [96, 165, 250], bi = [248, 113, 113], qo = 1, Go = 4, Yo = 8, Xo = 16, Wo = 32, Zo = 2048, Jo = 16384, Qo = 32768, tr = 65536, er = 262144;
function un(r) {
  return r ? r.replace(/_/g, " ").replace(/\b\w/g, (t) => t.toUpperCase()) : "";
}
const Fi = class Fi extends ht {
  constructor() {
    super(), this._isDragging = !1, this._lastEntityRef = null, this._clearDraftTimer = null, this._ticker = new ie(this), this._feedback = new Pt(this), this._schedule = new ve(this), this._optimistic = new Oe(this), this._gestures = new At({
      onTap: () => {
        !this.hass || !this._config || (x(this._config.tap_action) ? N(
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
        var t;
        return x((t = this._config) == null ? void 0 : t.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._draftVolume = null, this._brokenImgSrc = null;
  }
  _isEntityUnavailable() {
    var t, e, i;
    return qt((i = (t = this.hass) == null ? void 0 : t.states) == null ? void 0 : i[((e = this._config) == null ? void 0 : e.entity) ?? ""]);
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
      const a = (i = this.hass) == null ? void 0 : i.states[this._config.entity];
      this._optimistic.reconcile(a), !this._isDragging && this._draftVolume !== null && a !== this._lastEntityRef && (this._draftVolume = null), this._brokenImgSrc !== null && ((n = a == null ? void 0 : a.attributes) == null ? void 0 : n.entity_picture) !== this._brokenImgSrc && (this._brokenImgSrc = null);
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
  shouldUpdate(t) {
    var i;
    const e = (i = this._config) == null ? void 0 : i.entity;
    return ne(t, this.hass, [
      e,
      e ? ee(e).timerEntityId : void 0
    ]);
  }
  updated() {
    var t;
    this._schedule.syncSelects(this.shadowRoot), this._schedule.syncHaTimer(this.hass, (t = this._config) == null ? void 0 : t.entity);
  }
  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          required: !0,
          selector: { entity: { domain: "media_player" } }
        },
        P(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Q("Controls", "mdi:tune-variant", [
          P(
            { name: "show_artwork", selector: { boolean: {} } },
            { name: "show_volume", selector: { boolean: {} } }
          ),
          P(
            { name: "show_sources", selector: { boolean: {} } },
            { name: "show_sound_modes", selector: { boolean: {} } }
          ),
          P(
            { name: "show_shuffle_repeat", selector: { boolean: {} } },
            { name: "show_schedule", selector: { boolean: {} } }
          )
        ]),
        Q("Appearance", "mdi:palette-outline", [
          P(
            {
              name: "accent",
              selector: {
                select: {
                  options: Xt,
                  mode: "dropdown"
                }
              }
            },
            {
              name: "secondary_info",
              selector: {
                select: {
                  options: ae,
                  mode: "dropdown"
                }
              }
            }
          )
        ]),
        Rt()
      ],
      computeLabel: Mt({
        entity: "Media Player Entity",
        show_artwork: "Show Artwork",
        show_volume: "Show Volume Slider",
        show_sources: "Show Source Selector",
        show_sound_modes: "Show Sound Mode Selector",
        show_shuffle_repeat: "Show Shuffle & Repeat",
        show_schedule: "Show Schedule Button"
      }),
      computeHelper: Nt({
        show_artwork: "Displays entity_picture thumbnail while active."
      })
    };
  }
  _handlePowerToggle(t) {
    var a;
    t.stopPropagation();
    const e = (a = this.hass) == null ? void 0 : a.states[this._config.entity], i = !e || e.state === "off" || e.state === "standby", n = this._optimistic.value ?? !i;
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
    B(this, i);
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
      return un(t);
    const a = typeof e.media_title == "string" ? e.media_title.trim() : "", s = typeof e.media_artist == "string" ? e.media_artist.trim() : "", c = typeof e.app_name == "string" ? e.app_name.trim() : "";
    return a && s ? `${a} · ${s}` : a && c ? `${a} · ${c}` : a || (s && c ? `${s} · ${c}` : s || (c ? `${un(t)} · ${c}` : un(t)));
  }
  _volumeIcon(t, e, i) {
    return t ? "mdi:volume-off" : !i || e >= 66 ? "mdi:volume-high" : e >= 33 ? "mdi:volume-medium" : "mdi:volume-low";
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return Yt(this._config.entity);
    const e = t.state, i = t.attributes, n = e === "unavailable" || e === "unknown", a = e === "off" || e === "standby", s = n ? !1 : this._optimistic.value ?? !a, c = !s, o = s && (e === "playing" || e === "buffering"), l = this._config.show_artwork !== !1, m = this._config.show_volume !== !1, h = this._config.show_sources !== !1, u = this._config.show_sound_modes !== !1, p = this._config.show_shuffle_repeat !== !1, g = k[this._config.accent || "blue"] || k.blue, v = et(g.hex, Vo), y = X(v), w = i.supported_features, _ = typeof w == "number" && !Number.isNaN(w) && w > 0, $ = _ ? w : 0, S = _ ? ($ & Xo) !== 0 : !0, E = _ ? ($ & (Jo | qo)) !== 0 : !0, O = _ ? ($ & Wo) !== 0 : !0, H = _ ? ($ & Go) !== 0 : !0, z = _ ? ($ & Yo) !== 0 : !0, W = _ ? ($ & Zo) !== 0 : !0, A = _ ? ($ & Qo) !== 0 : i.shuffle !== void 0, D = _ ? ($ & er) !== 0 : i.repeat !== void 0, F = _ ? ($ & tr) !== 0 : !0, G = p && A && i.shuffle !== void 0, R = p && D && i.repeat !== void 0, U = !!i.shuffle, Z = typeof i.repeat == "string" ? i.repeat.toLowerCase() : "off", at = Z === "off" ? "all" : Z === "all" ? "one" : "off", tt = [
      ...G ? ["0.78fr"] : [],
      "1fr",
      "1.35fr",
      "1fr",
      ...R ? ["0.78fr"] : []
    ].join(" "), I = this._config.name || i.friendly_name || this._config.entity, Y = this._config.icon || i.icon || "mdi:cast", pt = this._buildSubtitle(
      e,
      i,
      n,
      c
    ), dt = Gt(
      t,
      this._config.secondary_info,
      pt
    ), ft = typeof i.entity_picture == "string" && i.entity_picture.trim() ? i.entity_picture.trim() : "", ut = l && !!ft && s && this._brokenImgSrc !== ft, M = o || s ? Ot(v, y) : "", V = o ? `border-color:${g.border};box-shadow:0 0 14px ${b(v, 0.36)};` : s ? `border-color:${b(v, 0.35)};` : "", st = s ? `background:${g.bg};border-color:${g.border};color:${y};box-shadow:0 0 12px ${b(v, 0.25)};` : "", mt = o ? `background:${g.bg};border-color:${g.border};color:${j(y)};box-shadow:0 0 16px ${b(v, 0.35)};` : "", rt = i.volume_level, it = rt != null && rt !== "" && !Number.isNaN(Number(rt)), Ht = it ? Math.min(100, Math.max(0, Math.round(Number(rt) * 100))) : 0, St = Math.min(100, Math.max(0, this._draftVolume ?? Ht)), $t = !!i.is_volume_muted, gt = s && (it || this._draftVolume !== null), Lt = gt ? `width:${te(St)};opacity:${$t ? 0.45 : 1};background:linear-gradient(to right, ${b(v, 0.65)} 0%, ${y} 100%);box-shadow:0 0 12px ${b(v, $t ? 0.25 : 0.55)}, 0 0 24px ${b(v, $t ? 0.12 : 0.28)};` : "width:0%;opacity:0;box-shadow:none;", se = s && $t ? `background:${b(bi, 0.18)};border-color:${b(bi, 0.45)};color:${X(bi)};box-shadow:0 0 12px ${b(bi, 0.25)};` : "", Tt = Array.isArray(i.source_list) ? i.source_list.filter((nt) => typeof nt == "string" && nt.length > 0) : [], Dt = typeof i.source == "string" ? i.source : "", zt = Array.isArray(i.sound_mode_list) ? i.sound_mode_list.filter((nt) => typeof nt == "string" && nt.length > 0) : [], jt = typeof i.sound_mode == "string" ? i.sound_mode : "", Bt = `background:${g.bg};border-color:${g.border};color:${j(y)};box-shadow:0 0 10px ${b(v, 0.25)};`, bt = x(this._config.tap_action) || x(this._config.hold_action) || x(this._config.double_tap_action) || n;
    return d`
      <div class="card ${n ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${bt ? "interactive" : ""}"
          role=${bt ? "button" : f}
          tabindex=${bt ? "0" : f}
          @pointerdown=${this._gestures.onPointerDown}
          @pointermove=${this._gestures.onPointerMove}
          @pointercancel=${this._gestures.onPointerCancel}
          @pointerup=${this._gestures.onPointerUp}
          @click=${this._gestures.onClick}
          @contextmenu=${this._gestures.onContextMenu}
          @keydown=${this._gestures.onKeyDown}
        >
          ${ut ? d`
                <img
                  class="artwork"
                  src=${ft}
                  alt=${I}
                  style=${V}
                  @error=${() => {
      this._brokenImgSrc = ft;
    }}
                />
              ` : d`
                <div class="icon-circle" style=${M}>
                  <ha-icon .icon=${Y}></ha-icon>
                </div>
              `}
          <div class="title-wrap">
            <div class="title">${I}</div>
            ${(() => {
      const nt = this._config.show_schedule ? this._schedule.renderSubtitleBadge({
        disabled: n,
        hass: this.hass,
        targetEntityId: this._config.entity,
        hasPrefix: !!dt,
        onOpen: () => this._schedule.openDialog({
          minutes: 30,
          action: o ? "media_pause" : s ? "turn_off" : "turn_on"
        })
      }) : f;
      return dt || nt !== f ? d`<div class="sub" style=${o ? `color:${j(y)};` : ""}>
                    ${dt}${nt}
                  </div>` : "";
    })()}
          </div>
          <button
            type="button"
            class="power-btn"
            style=${st}
            ?disabled=${n}
            title=${s ? "Turn off" : "Turn on"}
            aria-label=${s ? "Turn off" : "Turn on"}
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
      targetEntityId: this._config.entity,
      feedback: this._feedback,
      onOpen: () => this._schedule.openDialog({
        minutes: 30,
        action: o ? "media_pause" : s ? "turn_off" : "turn_on"
      })
    }) : f}
        </div>

        <div class="controls-row" style="grid-template-columns:${tt};">
          ${G ? d`
                <button
                  type="button"
                  class="ctrl-btn secondary"
                  style=${s && U ? Bt : ""}
                  ?disabled=${!s}
                  aria-pressed=${U ? "true" : "false"}
                  title=${U ? "Disable shuffle" : "Enable shuffle"}
                  aria-label=${U ? "Disable shuffle" : "Enable shuffle"}
                  @click=${() => this._callMediaService(
      "shuffle_set",
      { shuffle: !U },
      "selection"
    )}
                >
                  <ha-icon .icon=${"mdi:shuffle"}></ha-icon>
                </button>
              ` : f}
          <button
            type="button"
            class="ctrl-btn"
            ?disabled=${!s || !S}
            title="Previous track"
            aria-label="Previous track"
            @click=${() => this._callMediaService("media_previous_track")}
          >
            <ha-icon icon="mdi:skip-previous"></ha-icon>
          </button>
          <button
            type="button"
            class="ctrl-btn primary"
            style=${mt}
            ?disabled=${!s || !E}
            title=${o ? "Pause" : "Play"}
            aria-label=${o ? "Pause" : "Play"}
            @click=${() => this._callMediaService("media_play_pause")}
          >
            <ha-icon icon=${o ? "mdi:pause" : "mdi:play"}></ha-icon>
          </button>
          <button
            type="button"
            class="ctrl-btn"
            ?disabled=${!s || !O}
            title="Next track"
            aria-label="Next track"
            @click=${() => this._callMediaService("media_next_track")}
          >
            <ha-icon icon="mdi:skip-next"></ha-icon>
          </button>
          ${R ? d`
                <button
                  type="button"
                  class="ctrl-btn secondary"
                  style=${s && Z !== "off" ? Bt : ""}
                  ?disabled=${!s}
                  aria-label=${`Repeat: ${Z}`}
                  title=${`Repeat: ${Z}`}
                  @click=${() => this._callMediaService(
      "repeat_set",
      { repeat: at },
      "selection"
    )}
                >
                  <ha-icon
                    .icon=${Z === "one" ? "mdi:repeat-once" : Z === "all" ? "mdi:repeat" : "mdi:repeat-off"}
                  ></ha-icon>
                </button>
              ` : f}
        </div>

        ${m ? d`
              <div class="volume-row">
                <button
                  type="button"
                  class="mute-btn"
                  style=${se}
                  ?disabled=${!s || !z}
                  title=${$t ? "Unmute" : "Mute"}
                  aria-label=${$t ? "Unmute" : "Mute"}
                  @click=${() => this._callMediaService("volume_mute", {
      is_volume_muted: !$t
    })}
                >
                  <ha-icon
                    icon=${this._volumeIcon($t, St, gt)}
                  ></ha-icon>
                </button>
                <div class="slider-wrap ${this._isDragging ? "dragging" : ""}">
                  <div
                    class="mm-drag-bubble ${this._isDragging && gt ? "" : "hidden"}"
                    style="${ei(St)}color:${j(y)};--mm-bubble-border:${b(v, 0.48)};--mm-bubble-glow:0 0 12px ${b(v, 0.22)};"
                  >
                    ${this._isDragging && gt ? `${St}%` : ""}
                  </div>
                  <div class="slider-track-wrap">
                    <div class="slider-track">
                      <div class="slider-fill" style=${Lt}></div>
                    </div>
                    <input
                      type="range"
                      class=${gt ? "" : "hidden-thumb"}
                      ?disabled=${!s || !it || !H}
                      min="0"
                      max="100"
                      step="1"
                      .value=${String(St)}
                      aria-label="Volume"
                      aria-valuetext=${`${St}%`}
                      style="--thumb-color:${y};--thumb-glow:${b(v, 0.55)};"
                      @input=${this._onVolumeInput}
                      @change=${this._onVolumeChange}
                    />
                  </div>
                </div>
                ${gt ? d`<span class="vol-pct" style=${$t ? "" : `color:${j(y)};`}>${St}%</span>` : d`<span class="vol-pct">--</span>`}
              </div>
            ` : ""}
        ${h && s && W && Tt.length > 0 ? d`
              <div class="sources-row mm-pill-section">
                <span class="sources-label mm-pill-label">
                  <ha-icon icon="mdi:import"></ha-icon>
                  Source
                </span>
                <div class="source-pills mm-pill-list">
                  ${Tt.map((nt) => {
      const _t = nt === Dt, Wt = _t ? `background:${g.bg};border-color:${g.border};color:${j(y)};box-shadow:0 0 10px ${b(v, 0.25)};` : "";
      return d`
                      <button
                        type="button"
                        class="source-pill"
                        aria-pressed=${_t ? "true" : "false"}
                        style=${Wt}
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
        ${u && s && F && zt.length > 0 ? d`
              <div class="sources-row mm-pill-section" role="group" aria-label="Sound mode">
                <span class="sources-label mm-pill-label">
                  <ha-icon .icon=${"mdi:equalizer"}></ha-icon>
                  Sound
                </span>
                <div class="source-pills mm-pill-list">
                  ${zt.map((nt) => {
      const _t = nt === jt;
      return d`
                      <button
                        type="button"
                        class="source-pill"
                        aria-pressed=${_t ? "true" : "false"}
                        style=${_t ? Bt : ""}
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
      targetEntityId: this._config.entity,
      title: `Schedule ${I}`,
      actions: [
        { value: "turn_off", label: "Turn Off" },
        { value: "media_pause", label: "Pause" },
        { value: "media_play", label: "Play" },
        { value: "turn_on", label: "Turn On" }
      ],
      onSubmit: ({ minutes: nt, action: _t }) => {
        const Wt = _t === "media_pause" ? "Pause" : _t === "media_play" ? "Play" : _t === "turn_on" ? "Turn on" : "Turn off";
        this._schedule.scheduleWithBackend({
          hass: this.hass,
          targetEntityId: this._config.entity,
          aliasName: I,
          notifyService: this._config.schedule_notify_service,
          minutes: nt,
          label: Wt,
          feedback: this._feedback,
          steps: [
            {
              action: `media_player.${_t}`,
              target: { entity_id: this._config.entity }
            }
          ]
        });
      }
    }) : f}
    `;
  }
};
Fi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftVolume: { state: !0 },
  _brokenImgSrc: { state: !0 }
}, Fi.styles = [
  Et,
  li,
  Ce,
  be,
  lt`
      .card {
        height: 100%;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-card);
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
        border-radius: var(--mm-radius-tile);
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
        font-size: var(--mm-title-size);
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.25;
      }
      .sub {
        font-size: var(--mm-sub-size);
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
        border-radius: var(--mm-radius-btn);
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
        border-radius: var(--mm-radius-pill);
        background: var(--mm-track);
        transition: background var(--mm-dur) var(--mm-ease);
      }
      .slider-fill {
        position: absolute;
        inset: 0 auto 0 0;
        border-radius: var(--mm-radius-pill);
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
        border-radius: var(--mm-radius-pill);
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
let zn = Fi;
xt("matte-media-player-card", zn);
const ir = 1, nr = 2, ar = 4, sr = 8, or = 128, rr = [96, 165, 250], La = {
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
function cr(r, t) {
  const e = r && La[r] || La.shutter;
  return t ? e.open : e.closed;
}
function Ba(r) {
  if (r == null || r === "") return null;
  const t = Number(r);
  return Number.isNaN(t) ? null : Math.min(100, Math.max(0, Math.round(t)));
}
function vi(r) {
  return Math.min(100, Math.max(0, Math.round(r)));
}
const Ui = class Ui extends ht {
  constructor() {
    super(), this._isDraggingPos = !1, this._isDraggingTilt = !1, this._lastEntityRefPos = null, this._lastEntityRefTilt = null, this._clearPosTimer = null, this._clearTiltTimer = null, this._ticker = new ie(this), this._feedback = new Pt(this), this._schedule = new ve(this), this._gesture = new At({
      onTap: () => {
        !this.hass || !this._config || (x(this._config.tap_action) ? N(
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
        var t;
        return x((t = this._config) == null ? void 0 : t.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._draftPos = null, this._draftTilt = null, this._selectedSpeed = null;
  }
  _isEntityUnavailable() {
    var e, i, n, a;
    const t = (a = (n = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : a.state;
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
  shouldUpdate(t) {
    var i;
    const e = (i = this._config) == null ? void 0 : i.entity;
    return ne(t, this.hass, [
      e,
      e ? ee(e).timerEntityId : void 0
    ]);
  }
  updated() {
    var t;
    this._schedule.syncSelects(this.shadowRoot), this._schedule.syncHaTimer(this.hass, (t = this._config) == null ? void 0 : t.entity);
  }
  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          required: !0,
          selector: { entity: { domain: "cover" } }
        },
        P(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Q("Controls", "mdi:tune-variant", [
          P(
            { name: "show_position", selector: { boolean: {} } },
            { name: "show_tilt", selector: { boolean: {} } }
          ),
          P(
            { name: "show_speed", selector: { boolean: {} } },
            { name: "show_schedule", selector: { boolean: {} } }
          )
        ]),
        Q("Appearance", "mdi:palette-outline", [
          P(
            {
              name: "accent",
              selector: {
                select: {
                  options: Xt,
                  mode: "dropdown"
                }
              }
            },
            {
              name: "secondary_info",
              selector: {
                select: {
                  options: ae,
                  mode: "dropdown"
                }
              }
            }
          )
        ]),
        Rt()
      ],
      computeLabel: Mt({
        entity: "Cover Entity",
        show_position: "Show Position Slider",
        show_tilt: "Show Tilt Slider",
        show_speed: "Show Speed Selector",
        show_schedule: "Show Schedule Button"
      }),
      computeHelper: Nt({
        show_tilt: "Shown only when the cover reports a tilt position.",
        show_speed: "Shown only when the cover exposes supported_speeds (HA 2026.9+)."
      })
    };
  }
  _getSupportedSpeeds() {
    var e, i, n, a, s;
    const t = (s = (a = (n = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : a.attributes) == null ? void 0 : s.supported_speeds;
    return Array.isArray(t) ? t.filter((c) => typeof c == "string").map((c) => c.trim()).filter((c) => c.length > 0) : [];
  }
  _getActiveSpeed(t) {
    var i;
    if (((i = this._config) == null ? void 0 : i.show_speed) === !1) return null;
    const e = t ?? this._getSupportedSpeeds();
    return this._selectedSpeed && e.includes(this._selectedSpeed) ? this._selectedSpeed : null;
  }
  _toggleSpeed(t) {
    this._selectedSpeed = this._selectedSpeed === t ? null : t, B(this, "selection");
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
    this._isDraggingPos = !0, this._draftPos = vi(Number(t.target.value));
  }
  _onPositionChange(t) {
    var s;
    const e = vi(Number(t.target.value));
    this._isDraggingPos = !1, this._draftPos = e, this._lastEntityRefPos = ((s = this.hass) == null ? void 0 : s.states[this._config.entity]) ?? null, this._clearPosTimer !== null && window.clearTimeout(this._clearPosTimer), this._clearPosTimer = window.setTimeout(() => {
      this._draftPos = null, this._clearPosTimer = null;
    }, 1500), B(this, "light");
    const i = { position: e }, n = this._getActiveSpeed();
    n !== null && (i.speed = n);
    const a = this.hass.callService(
      "cover",
      "set_cover_position",
      i,
      { entity_id: this._config.entity }
    );
    a && typeof a.catch == "function" && a.catch(() => {
      this._draftPos = null;
    }), this._feedback.track(a);
  }
  _onTiltInput(t) {
    this._isDraggingTilt = !0, this._draftTilt = vi(Number(t.target.value));
  }
  _onTiltChange(t) {
    var n;
    const e = vi(Number(t.target.value));
    this._isDraggingTilt = !1, this._draftTilt = e, this._lastEntityRefTilt = ((n = this.hass) == null ? void 0 : n.states[this._config.entity]) ?? null, this._clearTiltTimer !== null && window.clearTimeout(this._clearTiltTimer), this._clearTiltTimer = window.setTimeout(() => {
      this._draftTilt = null, this._clearTiltTimer = null;
    }, 1500), B(this, "light");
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
      isDragging: a,
      available: s,
      interactive: c,
      accentRgb: o,
      accentHex: l,
      onInput: m,
      onChange: h
    } = t, u = s && (n > 0 || a), p = s && c, g = u ? `width:${te(n)};opacity:1;background:linear-gradient(to right, ${b(o, 0.6)} 0%, ${l} 100%);box-shadow:0 0 12px ${b(o, 0.55)}, 0 0 24px ${b(o, 0.25)};` : "width:0%;opacity:0;box-shadow:none;";
    return d`
      <div class="slider-block">
        ${e ? d`<div class="slider-label">${e}</div>` : ""}
        <div class="slider-wrap ${a ? "dragging" : ""}">
          <div
            class="mm-drag-bubble ${a && s ? "" : "hidden"}"
            style="${ei(n)}color:${j(l)};--mm-bubble-border:${b(o, 0.48)};--mm-bubble-glow:0 0 12px ${b(o, 0.22)};"
          >
            ${a && s ? `${n}%` : ""}
          </div>
          <div class="slider-track-wrap">
            <div class="slider-track">
              <div class="slider-fill" style=${g}></div>
            </div>
            <input
              type="range"
              class=${p ? "" : "hidden-thumb"}
              ?disabled=${!s || !c}
              min="0"
              max="100"
              step="1"
              .value=${String(n)}
              aria-label=${i}
              aria-valuetext=${`${n}%`}
              style="--thumb-color:${l};--thumb-glow:${b(o, 0.55)};"
              @input=${m}
              @change=${h}
            />
          </div>
        </div>
      </div>
    `;
  }
  _formatStateLabel(t, e, i, n, a) {
    if (e)
      return t.charAt(0).toUpperCase() + t.slice(1);
    const s = i && n !== null ? ` · ${a}%` : "";
    switch (t) {
      case "open":
        return `Open${s}`;
      case "closed":
        return "Closed";
      case "opening":
        return i && n !== null && a > 0 && a < 100 ? `Opening · ${a}%` : "Opening";
      case "closing":
        return i && n !== null && a > 0 && a < 100 ? `Closing · ${a}%` : "Closing";
      default:
        return t ? t.charAt(0).toUpperCase() + t.slice(1) : "Unknown";
    }
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return Yt(this._config.entity);
    const e = t.state, i = e === "unavailable" || e === "unknown", n = e === "opening" || e === "closing", a = e === "open" || n, s = k[this._config.accent || "blue"] || k.blue, c = et(s.hex, rr), o = X(c), l = t.attributes.supported_features, m = typeof l == "number", h = !m || (l & ir) !== 0, u = !m || (l & nr) !== 0, p = !m || (l & sr) !== 0, g = !m || (l & ar) !== 0, v = !m || (l & or) !== 0, y = Ba(t.attributes.current_position), w = Ba(t.attributes.current_tilt_position), _ = this._config.show_position !== !1, S = _ && (y !== null || m && g), E = !i && (y !== null || this._draftPos !== null), O = this._draftPos ?? y ?? (e === "open" ? 100 : 0), z = !!this._config.show_tilt && (w !== null || this._draftTilt !== null), W = !i && (w !== null || this._draftTilt !== null), A = this._draftTilt ?? w ?? 0, D = a ? Ot(c, o) : "", F = this._config.name || t.attributes.friendly_name || this._config.entity, G = t.attributes.device_class, R = this._config.icon || t.attributes.icon || cr(G, a), U = this._formatStateLabel(
      e,
      i,
      _,
      y,
      O
    ), Z = `background:${b(c, 0.16)};border-color:${b(c, 0.48)};color:${j(o)};box-shadow:0 0 12px ${b(c, 0.24)};`, at = `background:${b(c, 0.22)};border-color:${b(c, 0.6)};color:${j(o)};box-shadow:0 0 16px ${b(c, 0.36)};`, tt = "background:color-mix(in srgb, var(--mm-text) 8%, var(--mm-bg-inner));border-color:color-mix(in srgb, var(--mm-text) 22%, transparent);color:var(--mm-text);", I = "border-color:color-mix(in srgb, var(--mm-text) 22%, transparent);color:var(--mm-text);", Y = [];
    h && Y.push({
      id: "open",
      label: "Open",
      icon: "mdi:arrow-up",
      service: "open_cover",
      style: e === "opening" ? at : e === "open" ? Z : "",
      moving: e === "opening"
    }), p && Y.push({
      id: "stop",
      label: "Stop",
      icon: "mdi:stop",
      service: "stop_cover",
      style: n ? I : "",
      moving: !1
    }), u && Y.push({
      id: "close",
      label: "Close",
      icon: "mdi:arrow-down",
      service: "close_cover",
      style: e === "closing" ? at : e === "closed" ? tt : "",
      moving: e === "closing"
    });
    const pt = this._config.secondary_info, dt = Gt(t, pt, U), ft = (pt === "last-changed" || pt === "last-updated") && dt !== U, ut = x(this._config.tap_action) || x(this._config.hold_action) || x(this._config.double_tap_action) || i;
    return d`
      <div class="card ${i ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${ut ? "interactive" : ""}"
          role=${ut ? "button" : f}
          tabindex=${ut ? "0" : f}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointercancel=${this._gesture.onPointerCancel}
          @pointerup=${this._gesture.onPointerUp}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div class="icon-circle ${n ? "moving" : ""}" style=${D}>
            <ha-icon .icon=${R}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${F}</div>
            ${(() => {
      const M = this._config.show_schedule ? this._schedule.renderSubtitleBadge({
        disabled: i,
        hass: this.hass,
        targetEntityId: this._config.entity,
        hasPrefix: !!dt,
        onOpen: () => this._schedule.openDialog({
          minutes: 30,
          action: a ? "close" : "open",
          level: O
        })
      }) : f;
      return dt || M !== f ? d`<div
                    class="sub"
                    style=${!ft && a ? `color:${j(o)};` : ""}
                  >
                    ${dt}${M}
                  </div>` : "";
    })()}
          </div>
          ${S && E ? d`<div
                class="right-pct"
                style=${a ? `color:${j(o)};` : ""}
              >
                ${O}%
              </div>` : ""}
          ${this._config.show_schedule ? this._schedule.renderButton({
      disabled: i,
      hass: this.hass,
      targetEntityId: this._config.entity,
      feedback: this._feedback,
      onOpen: () => this._schedule.openDialog({
        minutes: 30,
        action: a ? "close" : "open",
        level: O
      })
    }) : f}
        </div>

        ${S ? this._renderSlider({
      label: z ? "Position" : void 0,
      ariaLabel: "Position",
      pct: O,
      isDragging: this._isDraggingPos,
      available: E,
      interactive: g,
      accentRgb: c,
      accentHex: o,
      onInput: this._onPositionInput,
      onChange: this._onPositionChange
    }) : ""}

        ${z ? this._renderSlider({
      label: "Tilt",
      ariaLabel: "Tilt position",
      pct: A,
      isDragging: this._isDraggingTilt,
      available: W,
      interactive: v,
      accentRgb: c,
      accentHex: o,
      onInput: this._onTiltInput,
      onChange: this._onTiltChange
    }) : ""}

        ${(() => {
      const M = this._getSupportedSpeeds();
      if (!(this._config.show_speed !== !1 && M.length > 0)) return f;
      const st = this._getActiveSpeed(M);
      return d`
            <div class="mm-pill-section" role="group" aria-label="Cover speed">
              <span class="mm-pill-label">
                <ha-icon icon="mdi:speedometer"></ha-icon>
                <span>Speed</span>
              </span>
              <div class="mm-pill-list">
                ${M.map((mt) => {
        const rt = st === mt;
        return d`
                    <button
                      type="button"
                      class="speed-pill"
                      ?disabled=${i}
                      aria-pressed=${rt ? "true" : "false"}
                      style=${rt ? Z : ""}
                      @click=${() => this._toggleSpeed(mt)}
                    >
                      ${mt}
                    </button>
                  `;
      })}
              </div>
            </div>
          `;
    })()}

        ${Y.length > 0 ? d`
              <div
                class="actions"
                style="grid-template-columns:repeat(${Y.length}, minmax(0, 1fr));"
              >
                ${Y.map(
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
      entity: t,
      feedback: this._feedback,
      targetEntityId: this._config.entity,
      title: `Schedule ${F}`,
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
      onSubmit: ({ minutes: M, action: V, level: st }) => {
        const mt = V === "set_position" ? `Position ${Math.round(st)}%` : V === "open" ? "Open" : V === "stop" ? "Stop" : "Close", rt = this._getActiveSpeed(), it = {};
        let Ht = "close_cover";
        V === "set_position" ? (Ht = "set_cover_position", it.position = Math.min(100, Math.max(0, Math.round(st))), rt !== null && (it.speed = rt)) : (Ht = V === "open" ? "open_cover" : V === "stop" ? "stop_cover" : "close_cover", rt !== null && (Ht === "open_cover" || Ht === "close_cover") && (it.speed = rt)), this._schedule.scheduleWithBackend({
          hass: this.hass,
          targetEntityId: this._config.entity,
          aliasName: F,
          notifyService: this._config.schedule_notify_service,
          minutes: M,
          label: mt,
          feedback: this._feedback,
          steps: [
            {
              action: `cover.${Ht}`,
              target: { entity_id: this._config.entity },
              ...Object.keys(it).length > 0 ? { data: it } : {}
            }
          ]
        });
      }
    }) : f}
    `;
  }
};
Ui.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftPos: { state: !0 },
  _draftTilt: { state: !0 },
  _selectedSpeed: { state: !0 }
}, Ui.styles = [
  Et,
  Ce,
  be,
  lt`
      .card {
        height: 100%;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-card);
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
        font-size: var(--mm-title-size);
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.25;
      }
      .sub {
        font-size: var(--mm-sub-size);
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
        border-radius: var(--mm-radius-pill);
        background: var(--mm-track);
        transition: background var(--mm-dur) var(--mm-ease);
      }
      .slider-fill {
        position: absolute;
        inset: 0 auto 0 0;
        border-radius: var(--mm-radius-pill);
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
        border-radius: var(--mm-radius-pill);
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
let On = Ui;
xt("matte-cover-card", On);
const lr = [56, 189, 248], yi = {
  SET_SPEED: 1,
  OSCILLATE: 2,
  DIRECTION: 4,
  PRESET_MODE: 8
}, Ki = class Ki extends ht {
  constructor() {
    super(), this._isDragging = !1, this._lastEntityRef = null, this._clearDraftTimer = null, this._ticker = new ie(this), this._feedback = new Pt(this), this._schedule = new ve(this), this._optimistic = new Oe(this), this._gesture = new At({
      onTap: () => {
        const t = this._effectiveTapAction();
        !this.hass || !this._config || !x(t) || N(
          this,
          this.hass,
          t,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onHold: () => {
        !this.hass || !this._config || !x(this._config.hold_action) || N(
          this,
          this.hass,
          this._config.hold_action,
          this._config.entity,
          "medium",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || !x(this._config.double_tap_action) || N(
          this,
          this.hass,
          this._config.double_tap_action,
          this._config.entity,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => x(this._effectiveTapAction()),
      hasHold: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._draftPct = null;
  }
  _isEntityUnavailable() {
    var t, e, i;
    return qt((i = (t = this.hass) == null ? void 0 : t.states) == null ? void 0 : i[((e = this._config) == null ? void 0 : e.entity) ?? ""]);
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
  shouldUpdate(t) {
    var i;
    const e = (i = this._config) == null ? void 0 : i.entity;
    return ne(t, this.hass, [
      e,
      e ? ee(e).timerEntityId : void 0
    ]);
  }
  updated() {
    var t;
    this._schedule.syncSelects(this.shadowRoot), this._schedule.syncHaTimer(this.hass, (t = this._config) == null ? void 0 : t.entity);
  }
  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          required: !0,
          selector: { entity: { domain: "fan" } }
        },
        P(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Q("Controls", "mdi:tune-variant", [
          P(
            { name: "show_power", selector: { boolean: {} } },
            { name: "show_schedule", selector: { boolean: {} } }
          ),
          P(
            { name: "show_percentage", selector: { boolean: {} } },
            { name: "show_oscillate", selector: { boolean: {} } }
          ),
          { name: "show_direction", selector: { boolean: {} } }
        ]),
        Q("Appearance", "mdi:palette-outline", [
          P(
            {
              name: "accent",
              selector: {
                select: {
                  options: Xt,
                  mode: "dropdown"
                }
              }
            },
            {
              name: "secondary_info",
              selector: {
                select: {
                  options: ae,
                  mode: "dropdown"
                }
              }
            }
          )
        ]),
        Rt()
      ],
      computeLabel: Mt({
        entity: "Fan Entity",
        show_power: "Show Header Power Toggle",
        show_schedule: "Show Schedule Button",
        show_percentage: "Show Speed Slider",
        show_oscillate: "Show Oscillate Toggle",
        show_direction: "Show Direction Toggle"
      }),
      computeHelper: Nt({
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
    }, 1500), B(this, "light");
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
    if (!t) return Yt(this._config.entity);
    const e = t.state === "on", i = t.state === "unavailable" || t.state === "unknown", n = i ? !1 : this._optimistic.value ?? e, a = this._config.show_power !== !1, s = t.attributes.supported_features, c = s != null && s !== "" && !Number.isNaN(Number(s)), o = c ? Number(s) : 0, l = (V) => c ? (o & V) !== 0 : !0, m = this._config.show_percentage !== !1 && l(yi.SET_SPEED), h = this._config.show_oscillate !== !1 && l(yi.OSCILLATE), u = this._config.show_direction !== !1 && l(yi.DIRECTION), p = l(yi.PRESET_MODE), g = k[this._config.accent || "cyan"] || k.cyan, v = et(g.hex, lr), y = X(v), w = t.attributes.percentage, _ = w != null && w !== "" && !Number.isNaN(Number(w)), $ = _ ? Math.min(100, Math.max(0, Math.round(Number(w)))) : n ? 100 : 0, S = Math.min(100, Math.max(0, this._draftPct ?? $)), E = !i && (n || this._draftPct !== null), O = n ? Ot(v, y) : "", H = E ? `width:${te(S)};opacity:1;background:linear-gradient(to right, ${b(v, 0.65)} 0%, ${y} 100%);box-shadow:0 0 12px ${b(v, 0.55)}, 0 0 24px ${b(v, 0.28)};` : "width:0%;opacity:0;box-shadow:none;", z = `background:${b(v, 0.16)};border-color:${b(v, 0.5)};color:${j(y)};box-shadow:0 0 12px ${b(v, 0.24)};`, W = this._config.name || t.attributes.friendly_name || this._config.entity, A = this._config.icon || t.attributes.icon || "mdi:fan", D = i ? t.state : n ? m && (_ || this._draftPct !== null) ? `On · ${S}%` : t.attributes.preset_mode ? `On · ${t.attributes.preset_mode}` : "On" : "Off", F = t.attributes.oscillating, G = n && h && F !== void 0 && F !== null, R = !!F, U = t.attributes.direction, Z = n && u && U !== void 0 && U !== null && U !== "", at = String(U || "forward").toLowerCase(), tt = n && p && Array.isArray(t.attributes.preset_modes) ? t.attributes.preset_modes : [], I = t.attributes.preset_mode, Y = G || Z || tt.length > 0, pt = !m && !Y, dt = this._config.secondary_info, ft = Gt(t, dt, D), ut = (dt === "last-changed" || dt === "last-updated") && ft !== D, M = x(this._effectiveTapAction()) || x(this._config.hold_action) || x(this._config.double_tap_action);
    return d`
      <div
        class="card ${pt ? "compact" : ""} ${i ? "unavailable" : ""} ${this._feedback.stateClass}"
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
          <div class="icon-circle ${n ? "spinning" : ""}" style=${O}>
            <ha-icon .icon=${A}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${W}</div>
            ${(() => {
      const V = this._config.show_schedule ? this._schedule.renderSubtitleBadge({
        disabled: i,
        hass: this.hass,
        targetEntityId: this._config.entity,
        hasPrefix: !!ft,
        onOpen: () => this._schedule.openDialog({
          minutes: 30,
          action: n ? "turn_off" : "turn_on",
          level: S > 0 ? S : 100
        })
      }) : f;
      return ft || V !== f ? d`<div
                    class="sub"
                    style=${ut ? "text-transform:none;" : n ? `color:${j(y)};` : ""}
                  >
                    ${ft}${V}
                  </div>` : "";
    })()}
          </div>
          ${m && E && (_ || this._draftPct !== null) || a || this._config.show_schedule ? d`
                <div class="header-right">
                  ${m && E && (_ || this._draftPct !== null) ? d`<div class="right-pct" style="color:${j(y)};">
                        ${S}%
                      </div>` : f}
                  ${a ? d`
                        <button
                          type="button"
                          class="power-btn"
                          ?disabled=${i}
                          aria-label=${n ? "Turn off" : "Turn on"}
                          aria-pressed=${n ? "true" : "false"}
                          style=${n ? `background:${b(v, 0.18)};border-color:${b(v, 0.45)};color:${j(y)};box-shadow:0 0 10px ${b(v, 0.25)};` : ""}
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
                      ` : f}
                  ${this._config.show_schedule ? this._schedule.renderButton({
      disabled: i,
      hass: this.hass,
      targetEntityId: this._config.entity,
      feedback: this._feedback,
      onOpen: () => this._schedule.openDialog({
        minutes: 30,
        action: n ? "turn_off" : "turn_on",
        level: S > 0 ? S : 100
      })
    }) : f}
                </div>
              ` : f}
        </div>

        ${m ? d`
              <div class="slider-wrap ${this._isDragging ? "dragging" : ""}">
                <div
                  class="mm-drag-bubble ${this._isDragging && E ? "" : "hidden"}"
                  style="${ei(S)}color:${j(y)};--mm-bubble-border:${b(v, 0.48)};--mm-bubble-glow:0 0 12px ${b(v, 0.22)};"
                >
                  ${this._isDragging && E ? `${S}%` : ""}
                </div>
                <div class="slider-track-wrap">
                  <div class="slider-track">
                    <div class="slider-fill" style=${H}></div>
                  </div>
                  <input
                    type="range"
                    class=${E ? "" : "hidden-thumb"}
                    ?disabled=${i}
                    min="0"
                    max="100"
                    step="1"
                    .value=${String(S)}
                    aria-label="Fan Speed"
                    aria-valuetext=${`${S}%`}
                    style="--thumb-color:${y};--thumb-glow:${b(v, 0.55)};"
                    @input=${this._onPercentageInput}
                    @change=${this._onPercentageChange}
                  />
                </div>
              </div>
            ` : ""}
        ${Y ? d`
              <div class="pills-row mm-pill-list">
                ${G ? d`
                      <button
                        type="button"
                        class="pill"
                        style=${R ? z : ""}
                        aria-pressed=${R ? "true" : "false"}
                        @click=${() => this._toggleOscillate(R)}
                      >
                        <ha-icon icon="mdi:oscillate"></ha-icon>
                        <span>Oscillate</span>
                      </button>
                    ` : ""}
                ${Z ? d`
                      <button
                        type="button"
                        class="pill"
                        style=${at === "reverse" ? z : ""}
                        aria-pressed=${at === "reverse" ? "true" : "false"}
                        @click=${() => this._toggleDirection(at)}
                      >
                        <ha-icon
                          .icon=${at === "reverse" ? "mdi:rotate-left" : "mdi:rotate-right"}
                        ></ha-icon>
                        <span>${at === "reverse" ? "Reverse" : "Forward"}</span>
                      </button>
                    ` : ""}
                ${tt.map((V) => {
      const st = I === V;
      return d`
                    <button
                      type="button"
                      class="pill"
                      style=${st ? z : ""}
                      aria-pressed=${st ? "true" : "false"}
                      @click=${() => this._setPresetMode(V)}
                    >
                      <span>${V}</span>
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
      targetEntityId: this._config.entity,
      title: `Schedule ${W}`,
      actions: [
        { value: "turn_off", label: "Turn Off" },
        { value: "turn_on", label: "Turn On" }
      ],
      levelLabel: m ? "Speed (%)" : void 0,
      levelMin: 1,
      levelMax: 100,
      levelStep: 1,
      showLevelForActions: ["turn_on"],
      onSubmit: ({ minutes: V, action: st, level: mt }) => {
        const rt = st === "turn_on" ? m ? `On ${Math.round(mt)}%` : "Turn on" : "Turn off", it = {};
        st === "turn_on" && m && mt > 0 && (it.percentage = Math.min(100, Math.max(1, Math.round(mt)))), this._schedule.scheduleWithBackend({
          hass: this.hass,
          targetEntityId: this._config.entity,
          aliasName: W,
          notifyService: this._config.schedule_notify_service,
          minutes: V,
          label: rt,
          feedback: this._feedback,
          steps: [
            {
              action: `fan.${st === "turn_off" ? "turn_off" : "turn_on"}`,
              target: { entity_id: this._config.entity },
              ...Object.keys(it).length > 0 ? { data: it } : {}
            }
          ]
        });
      }
    }) : f}
    `;
  }
};
Ki.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftPct: { state: !0 }
}, Ki.styles = [
  Et,
  li,
  Ce,
  be,
  lt`
      .card {
        height: 100%;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-card);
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
        font-size: var(--mm-title-size);
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.25;
      }
      .sub {
        font-size: var(--mm-sub-size);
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
        border-radius: var(--mm-radius-pill);
        background: var(--mm-track);
        transition: background var(--mm-dur) var(--mm-ease);
      }
      .slider-fill {
        position: absolute;
        inset: 0 auto 0 0;
        border-radius: var(--mm-radius-pill);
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
        border-radius: var(--mm-radius-pill);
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
let Hn = Ki;
xt("matte-fan-card", Hn);
const dr = 1, mr = 2, hr = 4, ur = {
  daily: "Daily",
  twice_daily: "Day/Night",
  hourly: "Hourly"
}, Fa = 900 * 1e3, pr = 60 * 1e3, fr = {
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
function Ua(r, t) {
  if (!r || r === "unavailable" || r === "unknown")
    return {
      icon: "mdi:cloud-off-outline",
      label: r === "unknown" ? "Unknown" : "Unavailable",
      rgb: t
    };
  const e = fr[r];
  return e || { icon: "mdi:weather-cloudy", label: r.replace(/[-_]/g, " ").replace(/\b\w/g, (n) => n.toUpperCase()), rgb: t };
}
function Ka(r) {
  const t = Number(r);
  return r == null || Number.isNaN(t) ? "--" : Number.isInteger(t) ? `${t}` : t.toFixed(1);
}
function gr(r, t, e) {
  const i = new Date(r);
  if (Number.isNaN(i.getTime())) return "";
  if (t === "hourly")
    return i.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  const n = /* @__PURE__ */ new Date(), a = i.getFullYear() === n.getFullYear() && i.getMonth() === n.getMonth() && i.getDate() === n.getDate();
  if (t === "twice_daily") {
    const s = e === !1 || e === void 0 && (i.getHours() >= 18 || i.getHours() < 6);
    if (a) return s ? "Tonight" : "Today";
    const c = i.toLocaleDateString([], { weekday: "short" });
    return s ? `${c} Nt` : c;
  }
  return a ? "Today" : i.toLocaleDateString([], { weekday: "short" });
}
function _r(r, t, e) {
  const i = Number(r.precipitation_probability), n = r.precipitation_probability !== void 0 && r.precipitation_probability !== null && !Number.isNaN(i) && i > 0, a = Number(r.precipitation), s = r.precipitation !== void 0 && r.precipitation !== null && !Number.isNaN(a) && a > 0, c = n ? `${Math.round(i)}%` : "", o = s ? `${a < 10 && !Number.isInteger(a) ? a.toFixed(1) : Math.round(a)} ${e}`.trim() : "";
  return t === "amount" ? o || c : c || o;
}
const ji = class ji extends ht {
  constructor() {
    super(), this._lastFetch = 0, this._fetchedKey = "", this._fetching = !1, this._ticker = null, this._feedback = new Pt(this), this._gesture = new At({
      onTap: () => {
        !this.hass || !this._config || (x(this._config.tap_action) ? N(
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
        var t;
        return x((t = this._config) == null ? void 0 : t.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._forecasts = [], this._activeForecastType = null, this._tick = 0, this._forecastError = !1;
  }
  _isEntityUnavailable() {
    var e, i, n, a;
    const t = (a = (n = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : a.state;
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
    const e = t.forecast_type === "hourly" ? "hourly" : t.forecast_type === "twice_daily" ? "twice_daily" : "daily", i = Number(t.forecast_count ?? 5), n = Number.isNaN(i) ? 5 : Math.min(7, Math.max(3, Math.round(i))), a = this._config ? `${this._config.entity}:${this._config.forecast_type}` : "", s = `${t.entity}:${e}`;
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
    }, a !== s && (this._activeForecastType = null, this._lastFetch = 0, this._fetchedKey = "", this._forecasts = []), this._syncTicker();
  }
  shouldUpdate(t) {
    var e;
    return ne(t, this.hass, [(e = this._config) == null ? void 0 : e.entity]);
  }
  _effectiveForecastType() {
    var t;
    return this._activeForecastType ?? ((t = this._config) == null ? void 0 : t.forecast_type) ?? "daily";
  }
  _selectForecastType(t) {
    t !== this._effectiveForecastType() && (B(this, "selection"), this._activeForecastType = t, this._lastFetch = 0, this._fetchedKey = "", this._forecasts = []);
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
        Q("Forecast & Details", "mdi:weather-partly-cloudy", [
          P(
            { name: "show_details", selector: { boolean: {} } },
            { name: "show_forecast", selector: { boolean: {} } }
          ),
          P(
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
          P(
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
        Q("Appearance", "mdi:palette-outline", [
          P(
            {
              name: "accent",
              selector: {
                select: {
                  options: Xt,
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
      computeLabel: Mt({
        entity: "Weather Entity",
        show_details: "Show Details Strip",
        show_forecast: "Show Forecast",
        forecast_type: "Forecast Type",
        forecast_count: "Forecast Count",
        show_forecast_toggle: "Show Forecast Type Switcher",
        show_precipitation: "Show Precipitation",
        precipitation_type: "Precipitation Display"
      }),
      computeHelper: Nt({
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
    const i = this._effectiveForecastType(), n = `${this._config.entity}:${i}`, a = Date.now() - this._lastFetch > Fa;
    !this._fetching && (this._fetchedKey !== n || a) && this._fetchForecasts(this._config.entity, i, n);
  }
  async _fetchForecasts(t, e, i) {
    var n, a, s;
    this._fetching = !0, this._forecastError = !1, this._lastFetch = Date.now();
    try {
      const c = await this.hass.callWS({
        type: "call_service",
        domain: "weather",
        service: "get_forecasts",
        service_data: { type: e },
        target: { entity_id: t },
        return_response: !0
      }), o = ((a = (n = c == null ? void 0 : c.response) == null ? void 0 : n[t]) == null ? void 0 : a.forecast) ?? ((s = c == null ? void 0 : c[t]) == null ? void 0 : s.forecast);
      if (!this.isConnected || this._config && `${this._config.entity}:${this._effectiveForecastType()}` !== i) return;
      this._fetchedKey = i, Array.isArray(o) && (this._forecasts = o);
    } catch {
      this._fetchedKey = i, this._forecastError = !0, this._lastFetch = Date.now() - (Fa - pr);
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
      const i = Number(t.wind_speed), n = Number.isInteger(i) ? `${i}` : i.toFixed(1), a = t.wind_speed_unit || "";
      e.push({
        icon: "mdi:weather-windy",
        label: "Wind",
        value: a ? `${n} ${a}` : n
      });
    }
    if (t.pressure !== void 0 && t.pressure !== null && !Number.isNaN(Number(t.pressure))) {
      const i = Number(t.pressure), n = i < 100 ? i.toFixed(1) : `${Math.round(i)}`, a = t.pressure_unit || "hPa";
      e.push({
        icon: "mdi:gauge",
        label: "Pressure",
        value: `${n} ${a}`
      });
    } else if (t.apparent_temperature !== void 0 && t.apparent_temperature !== null && !Number.isNaN(Number(t.apparent_temperature))) {
      const i = t.temperature_unit || "°";
      e.push({
        icon: "mdi:thermometer",
        label: "Feels like",
        value: `${Ka(t.apparent_temperature)}${i}`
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
  _renderForecastRow(t, e, i, n, a, s, c) {
    return t.length ? d`
      <div
        class="forecast-row"
        style="grid-template-columns: repeat(${t.length}, minmax(0, 1fr));"
      >
        ${t.map((o, l) => {
      const m = Ua(o.condition, n), h = o.temperature !== void 0 && o.temperature !== null && !Number.isNaN(Number(o.temperature)), u = o.templow !== void 0 && o.templow !== null && !Number.isNaN(Number(o.templow)), p = gr(o.datetime, e, o.is_daytime), g = a ? _r(o, s, c) : "";
      return d`
            <div
              class="forecast-col ${l === 0 ? "is-first" : ""}"
              style=${l === 0 ? `border-color: ${b(n, 0.3)};` : ""}
            >
              <div class="forecast-day" style=${l === 0 ? `color: ${j(i)};` : ""}>
                ${p}
              </div>
              <div
                class="forecast-icon"
                style="color: rgb(${m.rgb.join(",")});"
                title=${m.label}
              >
                <ha-icon .icon=${m.icon}></ha-icon>
              </div>
              <div class="forecast-temps">
                <span class="forecast-high">${h ? `${Math.round(Number(o.temperature))}°` : "--"}</span>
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
    ` : this._fetching ? d`<div class="mm-shimmer" style="width:100%;height:68px;border-radius:var(--mm-radius-tile);"></div>` : this._forecastError ? d`
          <div class="mm-inline-msg error" style="justify-content:center;padding:8px 0;">
            <ha-icon icon="mdi:alert-circle-outline" style="--mdc-icon-size:14px;"></ha-icon>
            Forecast unavailable
          </div>
        ` : "";
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return Yt(this._config.entity);
    const e = k[this._config.accent || "cyan"] || k.cyan, i = et(e.hex, [56, 189, 248]), n = t.state === "unavailable" || t.state === "unknown", a = (t == null ? void 0 : t.attributes) || {}, s = this._config.name || a.friendly_name || this._config.entity, c = Ua(t == null ? void 0 : t.state, i);
    this._tick;
    const o = Gt(t, this._config.secondary_info, c.label), l = n ? "--" : Ka(a.temperature), m = !n && l !== "--" ? a.temperature_unit || "°" : "", h = n ? "" : Ot(c.rgb, X(c.rgb)), u = this._effectiveForecastType(), p = Math.min(7, Math.max(3, Math.round(Number(this._config.forecast_count ?? 5)))), g = Number(a.supported_features), v = Number.isFinite(g) && g > 0, y = [];
    v ? ((g & dr) !== 0 && y.push("daily"), (g & hr) !== 0 && y.push("twice_daily"), (g & mr) !== 0 && y.push("hourly"), y.includes(u) || y.push(u)) : (y.push("daily"), (this._config.forecast_type === "twice_daily" || u === "twice_daily") && y.push("twice_daily"), y.push("hourly"));
    const w = !!this._config.show_forecast_toggle && y.length > 1, _ = this._config.show_precipitation !== !1, $ = this._config.precipitation_type === "amount" ? "amount" : "probability", S = typeof a.precipitation_unit == "string" ? a.precipitation_unit : "mm", O = (this._forecasts.length ? this._forecasts : Array.isArray(a.forecast) ? a.forecast : []).slice(0, p), H = x(this._config.tap_action) || x(this._config.hold_action) || x(this._config.double_tap_action) || n;
    return d`
      <div class="card ${n ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${H ? "interactive" : ""}"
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
          <div class="icon-circle" style=${h}>
            <ha-icon .icon=${c.icon}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="name">${s}</div>
            ${o ? d`<div class="condition">${o}</div>` : ""}
          </div>
          <div class="temp-readout tabular">
            <span class="temp-val">${l}</span>
            ${m ? d`<span class="temp-unit" style="color:${j(e.hex)};">${m}</span>` : ""}
          </div>
        </div>

        ${this._config.show_details && !n ? this._renderDetailsStrip(a) : ""}

        ${this._config.show_forecast && !n ? d`
              ${w ? d`
                    <div class="forecast-toggle" role="tablist" aria-label="Forecast range">
                      ${y.map(
      (z) => d`
                          <button
                            type="button"
                            role="tab"
                            class="forecast-toggle-btn ${u === z ? "active" : ""}"
                            aria-selected=${u === z ? "true" : "false"}
                            @click=${() => this._selectForecastType(z)}
                          >
                            ${ur[z]}
                          </button>
                        `
    )}
                    </div>
                  ` : f}
              ${this._renderForecastRow(
      O,
      u,
      e.hex,
      i,
      _,
      $,
      S
    )}
            ` : ""}
      </div>
    `;
  }
};
ji.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _forecasts: { state: !0 },
  _activeForecastType: { state: !0 },
  _tick: { state: !0 },
  _forecastError: { state: !0 }
}, ji.styles = [
  Et,
  lt`
      .card {
        height: 100%;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-card);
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
        border-radius: var(--mm-radius-tile);
        box-shadow: var(--mm-focus-ring);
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
        font-size: var(--mm-sub-size);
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
        border-radius: var(--mm-radius-pill);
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
        border-radius: var(--mm-radius-pill);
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
        border-radius: var(--mm-radius-tile);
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
let In = ji;
xt("matte-weather-card", In);
const br = 1, vr = 2, yr = 4, wr = 16, xr = 32, Ge = [52, 211, 153], Ln = [245, 158, 11], Bn = [96, 165, 250], $r = [56, 189, 248], Fn = [248, 113, 113], Un = [
  {
    state: "armed_home",
    featureBit: br,
    label: "Home",
    statusLabel: "Armed Home",
    service: "alarm_arm_home",
    icon: "mdi:home",
    shieldIcon: "mdi:shield-home",
    rgb: Bn
  },
  {
    state: "armed_away",
    featureBit: vr,
    label: "Away",
    statusLabel: "Armed Away",
    service: "alarm_arm_away",
    icon: "mdi:shield-lock",
    shieldIcon: "mdi:shield-lock",
    rgb: Ln
  },
  {
    state: "armed_night",
    featureBit: yr,
    label: "Night",
    statusLabel: "Armed Night",
    service: "alarm_arm_night",
    icon: "mdi:weather-night",
    shieldIcon: "mdi:shield-moon",
    rgb: Bn
  },
  {
    state: "armed_vacation",
    featureBit: xr,
    label: "Vacation",
    statusLabel: "Armed Vacation",
    service: "alarm_arm_vacation",
    icon: "mdi:airplane",
    shieldIcon: "mdi:shield-airplane",
    rgb: $r
  },
  {
    state: "armed_custom_bypass",
    featureBit: wr,
    label: "Custom",
    statusLabel: "Armed Custom",
    service: "alarm_arm_custom_bypass",
    icon: "mdi:tune-variant",
    shieldIcon: "mdi:shield-star",
    rgb: Ln
  }
], _s = new Map(Un.map((r) => [r.state, r])), kr = [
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
function Kn(r) {
  return r.replace(/_/g, " ").replace(/\b\w/g, (t) => t.toUpperCase());
}
function Sr(r) {
  if (r === "disarmed")
    return {
      rgb: Ge,
      icon: "mdi:shield-check",
      label: "Disarmed",
      pulse: null,
      isArmed: !1
    };
  if (r === "arming" || r === "pending")
    return {
      rgb: Ln,
      icon: "mdi:shield-sync",
      label: r === "arming" ? "Arming" : "Pending",
      pulse: "amber",
      isArmed: !0
    };
  if (r === "triggered")
    return {
      rgb: Fn,
      icon: "mdi:shield-alert",
      label: "Triggered",
      pulse: "red",
      isArmed: !0
    };
  const t = _s.get(r);
  return t ? {
    rgb: t.rgb,
    icon: t.shieldIcon,
    label: t.statusLabel,
    pulse: null,
    isArmed: !0
  } : r === "unavailable" || r === "unknown" ? {
    rgb: null,
    icon: "mdi:shield-off-outline",
    label: Kn(r),
    pulse: null,
    isArmed: !1
  } : {
    rgb: Bn,
    icon: "mdi:shield",
    label: Kn(r),
    pulse: null,
    isArmed: !1
  };
}
const Vi = class Vi extends ht {
  constructor() {
    super(), this._highlightTimer = null, this._pinErrorTimer = null, this._countdownTimer = null, this._countdownStateKey = "", this._countdownStartMs = 0, this._ticker = new ie(this), this._feedback = new Pt(this), this._gestures = new At({
      onTap: () => {
        !this.hass || !this._config || (x(this._config.tap_action) ? N(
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
        var t;
        return x((t = this._config) == null ? void 0 : t.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    }), this._code = "", this._keypadHighlight = !1, this._keypadOpen = !1, this._pendingAction = null, this._pinError = null, this._countdownNow = Date.now();
  }
  _isEntityUnavailable() {
    var e, i, n, a;
    const t = (a = (n = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : a.state;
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
    var n, a, s;
    const t = (s = (n = this.hass) == null ? void 0 : n.states) == null ? void 0 : s[((a = this._config) == null ? void 0 : a.entity) ?? ""], e = (t == null ? void 0 : t.state) || "";
    if (e === "arming" || e === "pending") {
      const c = `${e}:${(t == null ? void 0 : t.last_changed) || ""}`;
      if (c !== this._countdownStateKey) {
        this._countdownStateKey = c;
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
    var n, a, s;
    const t = (s = (n = this.hass) == null ? void 0 : n.states) == null ? void 0 : s[((a = this._config) == null ? void 0 : a.entity) ?? ""], e = (t == null ? void 0 : t.state) || "";
    if ((e === "arming" || e === "pending") && this.isConnected) {
      const c = `${e}:${(t == null ? void 0 : t.last_changed) || ""}`;
      if (c !== this._countdownStateKey) {
        this._countdownStateKey = c;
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
    var t, e, i, n, a;
    return ((t = this._config) == null ? void 0 : t.keypad_mode) === "auto" || ((e = this._config) == null ? void 0 : e.keypad_mode) === "always" || ((i = this._config) == null ? void 0 : i.keypad_mode) === "never" ? this._config.keypad_mode : ((n = this._config) == null ? void 0 : n.show_keypad) === !1 ? "never" : ((a = this._config) == null ? void 0 : a.show_keypad) === !0 ? "always" : "auto";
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
        P(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Q("Security & Keypad", "mdi:shield-lock-outline", [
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
        Q("Appearance", "mdi:palette-outline", [
          {
            name: "secondary_info",
            selector: {
              select: {
                options: ae,
                mode: "dropdown"
              }
            }
          }
        ]),
        Rt()
      ],
      computeLabel: Mt({
        entity: "Alarm Entity",
        states: "Arming Modes",
        keypad_mode: "PIN Keypad Mode",
        monitored_sensors: "Monitored Open Sensors"
      }),
      computeHelper: Nt({
        states: "Leave empty to auto-detect modes from supported_features.",
        keypad_mode: "Auto stays collapsed until a PIN-protected action is tapped.",
        monitored_sensors: "Shows a warning strip before arming if any sensor is open."
      })
    };
  }
  _getSupportedModes(t) {
    const e = this._config.states;
    if (Array.isArray(e) && e.length > 0) {
      const n = e.map((a) => _s.get(a)).filter((a) => !!a);
      if (n.length > 0) return n;
    }
    const i = Number(t);
    if (Number.isFinite(i) && i > 0) {
      const n = Un.filter((a) => (i & a.featureBit) !== 0);
      if (n.length > 0) return n;
    }
    return Un.filter(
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
    this._pinError = null, this._pinErrorTimer !== null && window.clearTimeout(this._pinErrorTimer), B(this, "failure"), requestAnimationFrame(() => {
      this._pinError = t, this._pinErrorTimer = window.setTimeout(() => {
        this._pinError = null, this._pinErrorTimer = null;
      }, 3e3);
    });
  }
  _closeKeypad() {
    this._code = "", this._pendingAction = null, this._keypadOpen = !1, this._keypadHighlight = !1, this._pinError = null;
  }
  _onKeyPress(t, e) {
    if (B(this, "selection"), this._keypadHighlight = !1, this._pinError = null, t === "clear") {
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
    B(this, "medium");
    const n = {};
    this._code.length > 0 && (n.code = this._code);
    const a = this._resolveKeypadMode();
    this._code = "", this._keypadHighlight = !1, this._pinError = null;
    let s;
    try {
      s = this.hass.callService("alarm_control_panel", t, n, {
        entity_id: this._config.entity
      });
    } catch {
      this._feedback.triggerError(), i && this._triggerPinError(e === "text" ? "Invalid code" : "Invalid PIN");
      return;
    }
    this._feedback.track(s), s && typeof s.then == "function" ? s.then(
      () => {
        this._pendingAction = null, a === "auto" && (this._keypadOpen = !1);
      },
      () => {
        i && (a === "auto" && (this._keypadOpen = !0), this._triggerPinError(e === "text" ? "Invalid code" : "Invalid PIN"));
      }
    ) : (this._pendingAction = null, a === "auto" && (this._keypadOpen = !1));
  }
  _handleAction(t, e, i, n, a, s, c, o) {
    if (c === "unavailable" || c === "unknown" || o && c === o) return;
    const m = (t === "alarm_disarm" || s) && i;
    if (m && this._code.length === 0) {
      if (n === "never") {
        B(this, "medium"), Kt(this, this._config.entity);
        return;
      }
      if (n === "auto" && !this._keypadOpen) {
        B(this, "selection"), this._pendingAction = { service: t, label: e, targetState: o }, this._keypadOpen = !0, this._pinError = null, this.updateComplete.then(() => {
          const h = this.renderRoot.querySelector(".pin-text-input");
          h && h.focus();
        });
        return;
      }
      if (this._pendingAction && this._pendingAction.service !== t) {
        B(this, "selection"), this._pendingAction = { service: t, label: e, targetState: o }, this._pinError = null;
        return;
      }
      this._pendingAction = { service: t, label: e, targetState: o }, B(this, "warning"), this._triggerKeypadHighlight();
      return;
    }
    this._submitAlarmService(t, a, this._code.length > 0 || m);
  }
  _onCardKeyDown(t, e, i, n, a) {
    var c, o;
    if (!e || i) return;
    const s = t.target;
    if (!(s && (s.tagName === "INPUT" || s.tagName === "TEXTAREA"))) {
      if (t.key >= "0" && t.key <= "9")
        t.preventDefault(), this._onKeyPress("digit", t.key);
      else if (t.key === "Backspace")
        t.preventDefault(), this._onKeyPress("backspace", "");
      else if (t.key === "Escape")
        t.preventDefault(), B(this, "light"), this._closeKeypad();
      else if (t.key === "Enter" && this._code.length > 0) {
        if (s != null && s.closest(".keypad-close, .sensor-chip, .header, .key-btn.utility"))
          return;
        const l = s == null ? void 0 : s.closest(".mode-btn"), m = (c = l == null ? void 0 : l.dataset) == null ? void 0 : c.service;
        if (m && this._pendingAction && m !== this._pendingAction.service)
          return;
        const h = ((o = this._pendingAction) == null ? void 0 : o.service) || (a !== "disarmed" ? "alarm_disarm" : null);
        h && (t.preventDefault(), this._submitAlarmService(h, n, !0));
      }
    }
  }
  _collectOpenSensors(t) {
    const e = [], i = /* @__PURE__ */ new Set();
    let n = !1;
    const a = (o) => {
      !o || i.has(o) || (i.add(o), e.push(o));
    }, s = t.attributes.open_sensors;
    if (Array.isArray(s))
      for (const o of s)
        typeof o == "string" && o.trim() && (n = !0, a(o.trim()));
    else if (s && typeof s == "object")
      for (const o of Object.keys(s))
        o.trim() && (n = !0, a(o.trim()));
    for (const o of this._config.monitored_sensors ?? []) {
      const l = this.hass.states[o];
      if (!l) continue;
      const m = String(l.state ?? "").toLowerCase(), h = o.split(".")[0];
      (h === "binary_sensor" ? m === "on" : h === "cover" ? m === "open" || m === "opening" : h === "lock" ? m === "unlocked" || m === "jammed" : m === "on" || m === "open") && a(o);
    }
    return { items: e.map((o) => {
      var u, p, g;
      const l = this.hass.states[o], m = String(((u = l == null ? void 0 : l.attributes) == null ? void 0 : u.device_class) || "").toLowerCase(), h = m === "window" ? "mdi:window-open-variant" : m === "garage_door" ? "mdi:garage-open" : o.startsWith("lock.") ? "mdi:lock-open-variant" : "mdi:door-open";
      return {
        id: o,
        name: ((p = l == null ? void 0 : l.attributes) == null ? void 0 : p.friendly_name) || o,
        icon: ((g = l == null ? void 0 : l.attributes) == null ? void 0 : g.icon) || h
      };
    }), fromAttr: n };
  }
  render() {
    var dt, ft, ut;
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return Yt(this._config.entity);
    const e = t.state || "unknown", i = e === "unavailable" || e === "unknown", n = Sr(e), a = n.rgb ? X(n.rgb) : "", s = a ? `color-mix(in srgb, ${a} 82%, var(--mm-text))` : "", c = e === "triggered" ? `border-color:${b(Fn, 0.55)};box-shadow:0 0 22px ${b(Fn, 0.22)};` : n.isArmed && n.rgb ? `border-color:${b(n.rgb, 0.34)};box-shadow:0 0 18px ${b(n.rgb, 0.14)};` : "", o = n.rgb ? Ot(n.rgb, s) : "", l = n.rgb ? `background:${b(n.rgb, 0.14)};border-color:${b(n.rgb, 0.38)};color:${s};` : "", m = this._config.name || t.attributes.friendly_name || this._config.entity, h = this._config.icon || n.icon, u = t.attributes.next_state, p = t.attributes.changed_by, g = e === "arming" && typeof u == "string" && u ? `Next: ${Kn(u)}` : typeof p == "string" && p.trim() ? `By ${p.trim()}` : "", v = Gt(
      t,
      this._config.secondary_info,
      g
    ), y = t.attributes.code_format, w = !!t.attributes.code_arm_required, _ = y === "text", S = y === "number" || w && !_ || _, E = this._resolveKeypadMode(), O = !i && S && (E === "always" || E === "auto" && this._keypadOpen), H = this._getSupportedModes(t.attributes.supported_features), z = !i && e !== "disarmed", W = e === "arming" || e === "pending", A = e === "pending" ? [t.attributes.delay, t.attributes.delay_time, t.attributes.arming_time] : [t.attributes.delay, t.attributes.arming_time, t.attributes.delay_time];
    let D = null;
    for (const M of A) {
      if (M == null || M === "") continue;
      const V = Number(M);
      if (Number.isFinite(V) && V > 0) {
        D = V;
        break;
      }
    }
    const F = Math.max(0, (this._countdownNow - this._countdownStartMs) / 1e3), G = D !== null ? Math.max(0, Math.ceil(D - F)) : null, R = D !== null ? Math.min(100, Math.max(0, (D - F) / D * 100)) : null, { items: U, fromAttr: Z } = this._collectOpenSensors(t), at = !i && U.length > 0 && (e === "disarmed" || Z), tt = n.pulse ? `pulse-${n.pulse}` : "", I = x(this._config.tap_action) || x(this._config.hold_action) || x(this._config.double_tap_action) || i, Y = ((dt = this._pendingAction) == null ? void 0 : dt.service) || (e !== "disarmed" ? "alarm_disarm" : null), pt = ((ft = this._pendingAction) == null ? void 0 : ft.label) || (e !== "disarmed" ? "Disarm" : "Submit");
    return d`
      <div
        class="card ${i ? "unavailable" : ""} ${this._feedback.stateClass}"
        style=${c}
        @keydown=${(M) => this._onCardKeyDown(M, O, _, y, e)}
      >
        ${this._feedback.renderConfirm()}
        <div
          class="header ${I ? "interactive" : ""}"
          role=${I ? "button" : f}
          tabindex=${I ? "0" : f}
          aria-label=${I ? `${m}: ${n.label}. Open details` : f}
          @pointerdown=${this._gestures.onPointerDown}
          @pointermove=${this._gestures.onPointerMove}
          @pointercancel=${this._gestures.onPointerCancel}
          @pointerup=${this._gestures.onPointerUp}
          @click=${this._gestures.onClick}
          @contextmenu=${this._gestures.onContextMenu}
          @keydown=${this._gestures.onKeyDown}
        >
          <div class="icon-circle ${tt}" style=${o}>
            <ha-icon .icon=${h}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${m}</div>
            ${v ? d`<div class="sub">${v}</div>` : ""}
          </div>
          <div class="status-badge" style=${l}>
            <span class="status-dot ${tt}"></span>
            <span>${n.label}</span>
          </div>
        </div>

        ${W ? d`
              <div class="countdown-wrap" role="status" aria-live="polite">
                <div class="countdown-head">
                  <span>${e === "arming" ? "Arming" : "Entry delay"}</span>
                  <span>
                    ${G !== null ? js(G) : "In progress…"}
                  </span>
                </div>
                <div class="countdown-track">
                  <div
                    class="countdown-fill ${R === null ? "indeterminate" : ""}"
                    style=${R !== null ? `width:${R.toFixed(1)}%;` : ""}
                  ></div>
                </div>
              </div>
            ` : ""}

        ${at ? d`
              <div class="open-sensors" role="status" aria-live="polite">
                <div class="open-sensors-head">
                  <ha-icon icon="mdi:alert-outline"></ha-icon>
                  <span>
                    ${U.length} open ${U.length === 1 ? "sensor" : "sensors"}
                  </span>
                </div>
                <div class="open-sensors-chips">
                  ${U.map(
      (M) => d`
                      <button
                        type="button"
                        class="sensor-chip"
                        @click=${() => {
        B(this, "light"), Kt(this, M.id);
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
          ${z ? d`
                <button
                  type="button"
                  class="mode-btn"
                  data-service="alarm_disarm"
                  ?disabled=${i}
                  style=${e === "triggered" || ((ut = this._pendingAction) == null ? void 0 : ut.service) === "alarm_disarm" ? `background:${b(Ge, 0.18)};border-color:${b(Ge, 0.45)};color:color-mix(in srgb, ${X(Ge)} 82%, var(--mm-text));box-shadow:0 0 12px ${b(Ge, 0.24)};` : ""}
                  @click=${() => this._handleAction(
      "alarm_disarm",
      "Disarm",
      S,
      E,
      y,
      w,
      e
    )}
                >
                  <ha-icon icon="mdi:shield-off"></ha-icon>
                  <span>Disarm</span>
                </button>
              ` : ""}
          ${H.map((M) => {
      var it;
      const V = e === M.state, st = ((it = this._pendingAction) == null ? void 0 : it.service) === M.service, mt = X(M.rgb), rt = V || st ? `background:${b(M.rgb, 0.18)};border-color:${b(M.rgb, 0.45)};color:color-mix(in srgb, ${mt} 82%, var(--mm-text));box-shadow:0 0 14px ${b(M.rgb, 0.26)};` : "";
      return d`
              <button
                type="button"
                class="mode-btn"
                data-service=${M.service}
                aria-pressed=${V ? "true" : "false"}
                ?disabled=${i}
                style=${rt}
                @click=${() => this._handleAction(
        M.service,
        `Arm ${M.label}`,
        S,
        E,
        y,
        w,
        e,
        M.state
      )}
              >
                <ha-icon .icon=${M.icon}></ha-icon>
                <span>${M.label}</span>
              </button>
            `;
    })}
        </div>

        ${O ? d`
              <div
                class="keypad-wrap ${this._pinError ? "pin-error" : this._keypadHighlight ? "highlight" : ""}"
              >
                ${E === "auto" ? d`
                      <div class="keypad-bar">
                        <span>
                          ${this._pendingAction ? `${_ ? "Code" : "PIN"} for ${this._pendingAction.label}` : _ ? "Enter code" : "Enter PIN"}
                        </span>
                        <button
                          type="button"
                          class="keypad-close"
                          aria-label="Close keypad"
                          @click=${() => {
      B(this, "light"), this._closeKeypad();
    }}
                        >
                          <ha-icon icon="mdi:close"></ha-icon>
                        </button>
                      </div>
                    ` : f}
                ${_ ? d`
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
      M.key === "Enter" && this._code.length > 0 && Y ? (M.preventDefault(), this._submitAlarmService(Y, y, !0)) : M.key === "Escape" && (M.preventDefault(), this._closeKeypad());
    }}
                        />
                        ${Y ? d`
                              <button
                                type="button"
                                class="keypad-submit"
                                ?disabled=${this._code.length === 0}
                                @click=${() => this._submitAlarmService(Y, y, !0)}
                              >
                                <ha-icon icon="mdi:check"></ha-icon>
                                <span>${pt}</span>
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
                        ${kr.map(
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
Vi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _code: { state: !0 },
  _keypadHighlight: { state: !0 },
  _keypadOpen: { state: !0 },
  _pendingAction: { state: !0 },
  _pinError: { state: !0 },
  _countdownNow: { state: !0 }
}, Vi.styles = [
  Et,
  lt`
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
        border-radius: var(--mm-radius-card);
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
        border-radius: var(--mm-radius-tile);
        box-shadow: var(--mm-focus-ring);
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
        font-size: var(--mm-title-size);
        font-weight: 600;
        color: var(--mm-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.25;
      }
      .sub {
        font-size: var(--mm-sub-size);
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
        border-radius: var(--mm-radius-pill);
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
        border-radius: var(--mm-radius-pill);
        background: var(--mm-track);
        overflow: hidden;
      }
      .countdown-fill {
        height: 100%;
        border-radius: var(--mm-radius-pill);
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
        border-radius: var(--mm-radius-pill);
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
        transition:
          color var(--mm-dur-fast) var(--mm-ease),
          transform var(--mm-dur-fast) var(--mm-ease);
      }
      .keypad-close:hover {
        color: var(--mm-text);
      }
      .keypad-close:active {
        transform: scale(0.92);
      }
      .pin-display {
        min-height: 28px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 4px 10px;
        border-radius: var(--mm-radius-btn);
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
let jn = Vi;
xt("matte-alarm-card", jn);
const ai = 72, Tr = 100, Cr = 90, Ar = 170, Er = 10, Pr = 200, ja = Pr / 360 * 2 * Math.PI * ai;
function bs(r) {
  const t = r * Math.PI / 180;
  return [
    Tr + ai * Math.cos(t),
    Cr + ai * Math.sin(t)
  ];
}
const [Mr, Nr] = bs(Ar), [Dr, Rr] = bs(Er), Va = `M ${Mr.toFixed(2)} ${Nr.toFixed(2)} A ${ai} ${ai} 0 1 1 ${Dr.toFixed(2)} ${Rr.toFixed(2)}`, qi = class qi extends ht {
  constructor() {
    super(...arguments), this._ticker = new ie(this), this._feedback = new Pt(this), this._gestures = new At({
      onTap: () => {
        !this.hass || !this._config || (x(this._config.tap_action) ? N(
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
        var t;
        return x((t = this._config) == null ? void 0 : t.tap_action) || this._isEntityUnavailable();
      },
      hasHold: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.hold_action);
      },
      hasDoubleTap: () => {
        var t;
        return x((t = this._config) == null ? void 0 : t.double_tap_action);
      }
    });
  }
  _isEntityUnavailable() {
    var e, i, n, a;
    const t = (a = (n = (e = this.hass) == null ? void 0 : e.states) == null ? void 0 : n[((i = this._config) == null ? void 0 : i.entity) ?? ""]) == null ? void 0 : a.state;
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
  shouldUpdate(t) {
    var e;
    return ne(t, this.hass, [(e = this._config) == null ? void 0 : e.entity]);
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
        P(
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ),
        Q("Scale & Unit", "mdi:gauge", [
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
          P(
            { name: "min", selector: { number: { mode: "box" } } },
            { name: "max", selector: { number: { mode: "box" } } }
          ),
          { name: "unit", selector: { text: {} } }
        ]),
        Q("Appearance", "mdi:palette-outline", [
          P(
            {
              name: "accent",
              selector: {
                select: {
                  options: Xt,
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
                options: ae,
                mode: "dropdown"
              }
            }
          }
        ]),
        Rt()
      ],
      computeLabel: Mt({
        style: "Gauge Style",
        min: "Min",
        max: "Max",
        unit: "Unit Override"
      }),
      computeHelper: Nt({
        unit: "Leave blank to use the sensor unit."
      })
    };
  }
  render() {
    var H, z, W;
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return Yt(this._config.entity);
    const e = t.state === "unavailable" || t.state === "unknown", i = typeof this._config.min == "number" && !Number.isNaN(this._config.min) ? this._config.min : 0, n = typeof this._config.max == "number" && !Number.isNaN(this._config.max) ? this._config.max : 100, a = n - i, s = e ? NaN : Number(t.state), o = !Number.isNaN(s) && a > 0 ? Math.min(1, Math.max(0, (s - i) / a)) : 0, l = o * 100, m = this._config.unit ?? ((H = t == null ? void 0 : t.attributes) == null ? void 0 : H.unit_of_measurement) ?? "", h = this._config.name || ((z = t == null ? void 0 : t.attributes) == null ? void 0 : z.friendly_name) || this._config.entity, u = this._config.icon || ((W = t == null ? void 0 : t.attributes) == null ? void 0 : W.icon) || "mdi:gauge", p = ci(
      t,
      this._config.thresholds,
      this._config.auto_color !== !1
    ), g = k[this._config.accent || "cyan"] || k.cyan, v = p ? { hex: p.hex, bg: p.bg, border: p.border } : g, y = e ? "Unavailable" : m ? `${t.state}${m.length <= 2 ? "" : " "}${m}` : t.state, w = Gt(
      t,
      this._config.secondary_info,
      y
    ), _ = (A) => m ? `${A}${m.length <= 2 ? "" : " "}${m}` : `${A}`, $ = this._config.style === "bar" ? "bar" : "arc", S = ja * (1 - o), E = !e && o > 0, O = x(this._config.tap_action) || x(this._config.hold_action) || x(this._config.double_tap_action) || e;
    return d`
      <div
        class="card ${O ? "interactive" : ""} ${e ? "unavailable" : ""} ${this._feedback.stateClass}"
        role=${O ? "button" : f}
        tabindex=${O ? "0" : f}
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
            style=${e ? "" : Ot(et(v.hex, [56, 189, 248]), v.hex)}
          >
            <ha-icon .icon=${u}></ha-icon>
          </div>
          <div class="info">
            <div class="name" title=${h}>${h}</div>
            ${w ? d`<div class="sub">${w}</div>` : ""}
          </div>
          ${$ === "bar" ? d`
                <div class="bar-readout">
                  ${e ? d`<span class="bar-unavail">Unavailable</span>` : d`
                        <span
                          class="bar-value"
                          style="color:${j(v.hex)};"
                          >${t.state}</span
                        >
                        ${m ? d`<span class="bar-unit">${m}</span>` : ""}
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
                    ${Qe`
                      <path
                        d=${Va}
                        fill="none"
                        stroke="var(--mm-track)"
                        stroke-width="11"
                        stroke-linecap="round"
                      />
                      <path
                        class="arc-fill"
                        d=${Va}
                        fill="none"
                        stroke=${v.hex}
                        stroke-width="11"
                        stroke-linecap="round"
                        stroke-dasharray=${ja}
                        stroke-dashoffset=${S}
                        style=${`opacity:${E ? 1 : 0};filter:drop-shadow(0 0 5px ${v.border}) drop-shadow(0 0 12px ${v.bg});`}
                      />
                    `}
                  </svg>
                  <div class="arc-center">
                    ${e ? d`<span class="arc-unavail">Unavailable</span>` : d`
                          <div class="arc-readout">
                            <span class="arc-value">${t.state}</span>
                            ${m ? d`<span class="arc-unit"
                                  >${m}</span
                                >` : ""}
                          </div>
                        `}
                  </div>
                </div>
                <div class="range-labels arc-range">
                  <span>${_(i)}</span>
                  <span>${_(n)}</span>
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
                  <span>${_(i)}</span>
                  <span>${_(n)}</span>
                </div>
              </div>
            `}
      </div>
    `;
  }
};
qi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, qi.styles = [
  Et,
  lt`
      .card {
        height: 100%;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-card);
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
        box-shadow: var(--mm-focus-ring);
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
        border-radius: var(--mm-radius-pill);
        background: var(--mm-track);
        position: relative;
        transition: background var(--mm-dur) var(--mm-ease);
      }
      .fill {
        height: 100%;
        border-radius: var(--mm-radius-pill);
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
let Vn = qi;
xt("matte-gauge-card", Vn);
const le = [248, 113, 113], Me = [245, 158, 11], zr = [52, 211, 153], qa = /* @__PURE__ */ new Set([
  "safety",
  "moisture",
  "smoke",
  "gas",
  "problem",
  "tamper",
  "battery"
]), Or = /* @__PURE__ */ new Set([
  "door",
  "window",
  "garage_door",
  "opening"
]), Hr = {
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
}, Gi = class Gi extends ht {
  constructor() {
    super(...arguments), this._gestures = /* @__PURE__ */ new Map(), this._feedback = new Pt(this);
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
        {
          name: "entities",
          required: !0,
          selector: { entity: { multiple: !0 } }
        },
        { name: "title", selector: { text: {} } },
        Q("Thresholds & Filtering", "mdi:alert-outline", [
          P(
            {
              name: "battery_threshold",
              selector: { number: { min: 1, max: 95, mode: "box" } }
            },
            {
              name: "co2_threshold",
              selector: { number: { min: 400, max: 5e3, mode: "box" } }
            }
          ),
          P(
            { name: "include_unavailable", selector: { boolean: {} } },
            { name: "hide_when_empty", selector: { boolean: {} } }
          )
        ]),
        Q("Appearance", "mdi:palette-outline", [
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
      computeLabel: Mt({
        title: "Title",
        entities: "Monitored Entities",
        battery_threshold: "Battery Threshold (%)",
        co2_threshold: "CO₂ Threshold (ppm)",
        include_unavailable: "Include Unavailable",
        hide_when_empty: "Hide When Empty",
        columns: "Columns"
      }),
      computeHelper: Nt({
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
        !this.hass || !this._config || (x(this._config.tap_action) ? N(
          this,
          this.hass,
          this._config.tap_action,
          t,
          "light",
          this._feedback.actionCallbacks
        ) : ((i = this.hass.states[t]) == null ? void 0 : i.state) === "unavailable" && N(this, this.hass, { action: "more-info" }, t, "light"));
      },
      onHold: () => {
        !this.hass || !this._config || N(
          this,
          this.hass,
          this._config.hold_action,
          t,
          "light",
          this._feedback.actionCallbacks
        );
      },
      onDoubleTap: () => {
        !this.hass || !this._config || N(
          this,
          this.hass,
          this._config.double_tap_action,
          t,
          "light",
          this._feedback.actionCallbacks
        );
      },
      hasTap: () => {
        var i, n, a;
        return x((i = this._config) == null ? void 0 : i.tap_action) || ((a = (n = this.hass) == null ? void 0 : n.states[t]) == null ? void 0 : a.state) === "unavailable";
      },
      hasHold: () => {
        var i;
        return x((i = this._config) == null ? void 0 : i.hold_action);
      },
      hasDoubleTap: () => {
        var i;
        return x((i = this._config) == null ? void 0 : i.double_tap_action);
      }
    }), this._gestures.set(t, e)), e;
  }
  _matchCustomRule(t, e) {
    const i = Number(t.state), n = t.state !== "" && !Number.isNaN(i), a = t.attributes.friendly_name || t.entity_id, s = t.attributes.unit_of_measurement || "";
    for (const c of e) {
      const o = c.below !== void 0 && n && i < c.below, l = c.above !== void 0 && n && i > c.above, m = c.state !== void 0 && t.state === c.state;
      if (o || l || m) {
        const h = ki(c.color, Me), u = h[0] === le[0] && h[1] === le[1] && h[2] === le[2], p = n ? `${t.state}${s ? ` ${s}` : ""}` : t.state;
        return {
          entityId: t.entity_id,
          name: a,
          detail: c.label || p,
          icon: c.icon || t.attributes.icon || "mdi:alert-circle-outline",
          rgb: h,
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
    const a = t.attributes.friendly_name || t.entity_id, s = this._config.include_unavailable !== !1;
    if (t.state === "unavailable")
      return s ? {
        entityId: t.entity_id,
        name: a,
        detail: "Unavailable",
        icon: t.attributes.icon || "mdi:alert-circle-outline",
        rgb: Me,
        priority: 2,
        unavailable: !0
      } : null;
    if (!i) return null;
    const c = t.entity_id.split(".")[0], o = String(((u = t.attributes) == null ? void 0 : u.device_class) || "").toLowerCase(), l = t.entity_id.toLowerCase(), m = t.state.toLowerCase();
    if (c === "lock" && (m === "unlocked" || m === "jammed")) {
      const p = m === "jammed";
      return {
        entityId: t.entity_id,
        name: a,
        detail: p ? "Jammed" : "Unlocked",
        icon: Te(
          t.entity_id,
          m,
          t.attributes.icon,
          p ? "mdi:lock-alert" : "mdi:lock-open-variant"
        ),
        rgb: le,
        priority: 0,
        unavailable: !1
      };
    }
    if (c === "alarm_control_panel" && m === "triggered")
      return {
        entityId: t.entity_id,
        name: a,
        detail: "Triggered",
        icon: t.attributes.icon || "mdi:alarm-light",
        rgb: le,
        priority: 0,
        unavailable: !1
      };
    if (c === "vacuum" && m === "error")
      return {
        entityId: t.entity_id,
        name: a,
        detail: "Error",
        icon: t.attributes.icon || "mdi:robot-vacuum-alert",
        rgb: le,
        priority: 0,
        unavailable: !1
      };
    const h = c === "binary_sensor" && (qa.has(o) || Or.has(o));
    if ((c === "cover" || h) && (m === "on" || m === "open")) {
      const p = c === "binary_sensor" && qa.has(o), g = Hr[o] ?? {
        detail: "Open",
        icon: c === "cover" ? "mdi:blinds-open" : "mdi:alert-circle"
      };
      return {
        entityId: t.entity_id,
        name: a,
        detail: g.detail,
        icon: t.attributes.icon || g.icon,
        rgb: p ? le : Me,
        priority: p ? 0 : 1,
        unavailable: !1
      };
    }
    if (c !== "binary_sensor") {
      const p = Number(t.state), g = t.state !== "" && !Number.isNaN(p);
      if (g && (o === "battery" || l.includes("battery") || l.includes("charge_level"))) {
        const v = this._config.battery_threshold ?? 25;
        if (p <= v) {
          const y = p <= 15;
          return {
            entityId: t.entity_id,
            name: a,
            detail: `Low battery (${Math.round(p)}%)`,
            icon: t.attributes.icon || (y ? "mdi:battery-alert" : "mdi:battery-20"),
            rgb: y ? le : Me,
            priority: y ? 0 : 1,
            unavailable: !1
          };
        }
      }
      if (g && (o === "carbon_dioxide" || l.includes("co2"))) {
        const v = this._config.co2_threshold ?? 1e3;
        if (p >= v) {
          const y = p >= 1400;
          return {
            entityId: t.entity_id,
            name: a,
            detail: `CO₂ ${Math.round(p)} ppm`,
            icon: t.attributes.icon || "mdi:molecule-co2",
            rgb: y ? le : Me,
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
    for (const s of this._config.rules || []) {
      if (!(s != null && s.entity)) continue;
      const c = e.get(s.entity);
      c ? c.push(s) : e.set(s.entity, [s]);
    }
    const i = [], n = /* @__PURE__ */ new Set();
    for (const s of this._config.entities || [])
      s && !n.has(s) && (n.add(s), i.push(s));
    for (const s of e.keys())
      n.has(s) || (n.add(s), i.push(s));
    const a = [];
    for (const s of i) {
      const c = this.hass.states[s];
      if (!c) continue;
      const o = this._evaluateEntity(
        c,
        e.get(s) ?? [],
        t.has(s)
      );
      o && a.push(o);
    }
    return a.sort((s, c) => s.priority - c.priority), a;
  }
  _renderAlertTile(t) {
    const e = this._getGesture(t.entityId), i = x(this._config.tap_action) || x(this._config.hold_action) || x(this._config.double_tap_action) || t.unavailable, n = X(t.rgb), a = t.unavailable ? `border-color:${b(t.rgb, 0.28)};background:color-mix(in srgb, ${n} 4%, var(--mm-bg-inner));` : `border-color:${b(t.rgb, 0.4)};background:color-mix(in srgb, ${n} 7%, var(--mm-bg-inner));box-shadow:0 0 14px ${b(t.rgb, 0.14)};`, s = Ot(t.rgb, n);
    return d`
      <div
        class="tile ${i ? "interactive" : ""} ${t.unavailable ? "unavailable" : ""}"
        role=${i ? "button" : f}
        tabindex=${i ? "0" : f}
        style=${a}
        @pointerdown=${e.onPointerDown}
        @pointermove=${e.onPointerMove}
        @pointerup=${e.onPointerUp}
        @pointercancel=${e.onPointerCancel}
        @click=${e.onClick}
        @contextmenu=${e.onContextMenu}
        @keydown=${e.onKeyDown}
      >
        <div class="icon-circle" style=${s}>
          <ha-icon .icon=${t.icon}></ha-icon>
        </div>
        <div class="text">
          <div class="name" title=${t.name}>${t.name}</div>
          <div
            class="detail"
            title=${t.detail}
            style=${t.unavailable ? "" : `color:${j(n)};`}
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
      const c = k.green;
      return d`
        <div class="card empty">
          <div
            class="icon-circle"
            style="background:${c.bg};color:${c.hex};box-shadow:0 0 14px ${b(zr, 0.22)};"
          >
            <ha-icon icon="mdi:check-circle-outline"></ha-icon>
          </div>
          <div class="text">
            <div class="name">${e}</div>
            <div class="detail" style="color:${j(c.hex)};">All clear</div>
          </div>
        </div>
      `;
    }
    this.toggleAttribute("hidden", !1);
    const n = t.some((c) => c.priority === 0) ? le : Me, a = X(n), s = Number(this._config.columns) === 1 ? 1 : 2;
    return d`
      <div class="card ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div class="header">
          <div class="title" title=${e}>${e}</div>
          <div
            class="count-badge tabular"
            style="background:${b(n, 0.18)};color:${j(a)};border-color:${b(n, 0.42)};box-shadow:0 0 12px ${b(n, 0.22)};"
          >
            ${t.length}
          </div>
        </div>
        <div
          class="grid"
          style="grid-template-columns: repeat(${s}, minmax(0, 1fr));"
        >
          ${t.map((c) => this._renderAlertTile(c))}
        </div>
      </div>
    `;
  }
};
Gi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, Gi.styles = [
  Et,
  lt`
      :host([hidden]) {
        display: none !important;
      }
      .card {
        height: 100%;
        box-sizing: border-box;
        background: var(--mm-bg);
        border: 1px solid var(--mm-border);
        border-radius: var(--mm-radius-card);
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
        border-radius: var(--mm-radius-card);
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
        border-radius: var(--mm-radius-pill);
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
        box-shadow: var(--mm-focus-ring);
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
let qn = Gi;
xt("matte-attention-card", qn);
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
