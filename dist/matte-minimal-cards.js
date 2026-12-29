/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const fi = globalThis, Fn = fi.ShadowRoot && (fi.ShadyCSS === void 0 || fi.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Kn = Symbol(), Jn = /* @__PURE__ */ new WeakMap();
let Fa = class {
  constructor(t, e, i) {
    if (this._$cssResult$ = !0, i !== Kn) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (Fn && t === void 0) {
      const i = e !== void 0 && e.length === 1;
      i && (t = Jn.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && Jn.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const _s = (r) => new Fa(typeof r == "string" ? r : r + "", void 0, Kn), lt = (r, ...t) => {
  const e = r.length === 1 ? r[0] : t.reduce((i, n, a) => i + ((s) => {
    if (s._$cssResult$ === !0) return s.cssText;
    if (typeof s == "number") return s;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + s + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + r[a + 1], r[0]);
  return new Fa(e, r, Kn);
}, bs = (r, t) => {
  if (Fn) r.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const i = document.createElement("style"), n = fi.litNonce;
    n !== void 0 && i.setAttribute("nonce", n), i.textContent = e.cssText, r.appendChild(i);
  }
}, Qn = Fn ? (r) => r : (r) => r instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const i of t.cssRules) e += i.cssText;
  return _s(e);
})(r) : r;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: vs, defineProperty: ys, getOwnPropertyDescriptor: ws, getOwnPropertyNames: xs, getOwnPropertySymbols: $s, getPrototypeOf: ks } = Object, fe = globalThis, ta = fe.trustedTypes, Ss = ta ? ta.emptyScript : "", Yi = fe.reactiveElementPolyfillSupport, Ge = (r, t) => r, ln = { toAttribute(r, t) {
  switch (t) {
    case Boolean:
      r = r ? Ss : null;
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
} }, Ka = (r, t) => !vs(r, t), ea = { attribute: !0, type: String, converter: ln, reflect: !1, useDefault: !1, hasChanged: Ka };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), fe.litPropertyMetadata ?? (fe.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let Me = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = ea) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const i = Symbol(), n = this.getPropertyDescriptor(t, i, e);
      n !== void 0 && ys(this.prototype, t, n);
    }
  }
  static getPropertyDescriptor(t, e, i) {
    const { get: n, set: a } = ws(this.prototype, t) ?? { get() {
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
    return this.elementProperties.get(t) ?? ea;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Ge("elementProperties"))) return;
    const t = ks(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Ge("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Ge("properties"))) {
      const e = this.properties, i = [...xs(e), ...$s(e)];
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
    return bs(t, this.constructor.elementStyles), t;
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
      const s = (((a = i.converter) == null ? void 0 : a.toAttribute) !== void 0 ? i.converter : ln).toAttribute(e, i.type);
      this._$Em = t, s == null ? this.removeAttribute(n) : this.setAttribute(n, s), this._$Em = null;
    }
  }
  _$AK(t, e) {
    var a, s;
    const i = this.constructor, n = i._$Eh.get(t);
    if (n !== void 0 && this._$Em !== n) {
      const c = i.getPropertyOptions(n), o = typeof c.converter == "function" ? { fromAttribute: c.converter } : ((a = c.converter) == null ? void 0 : a.fromAttribute) !== void 0 ? c.converter : ln;
      this._$Em = n;
      const l = o.fromAttribute(e, c.type);
      this[n] = l ?? ((s = this._$Ej) == null ? void 0 : s.get(n)) ?? l, this._$Em = null;
    }
  }
  requestUpdate(t, e, i, n = !1, a) {
    var s;
    if (t !== void 0) {
      const c = this.constructor;
      if (n === !1 && (a = this[t]), i ?? (i = c.getPropertyOptions(t)), !((i.hasChanged ?? Ka)(a, e) || i.useDefault && i.reflect && a === ((s = this._$Ej) == null ? void 0 : s.get(t)) && !this.hasAttribute(c._$Eu(t, i)))) return;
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
Me.elementStyles = [], Me.shadowRootOptions = { mode: "open" }, Me[Ge("elementProperties")] = /* @__PURE__ */ new Map(), Me[Ge("finalized")] = /* @__PURE__ */ new Map(), Yi == null || Yi({ ReactiveElement: Me }), (fe.reactiveElementVersions ?? (fe.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Xe = globalThis, ia = (r) => r, _i = Xe.trustedTypes, na = _i ? _i.createPolicy("lit-html", { createHTML: (r) => r }) : void 0, ja = "$lit$", pe = `lit$${Math.random().toFixed(9).slice(2)}$`, Va = "?" + pe, Ts = `<${Va}>`, Se = document, We = () => Se.createComment(""), Ze = (r) => r === null || typeof r != "object" && typeof r != "function", jn = Array.isArray, Cs = (r) => jn(r) || typeof (r == null ? void 0 : r[Symbol.iterator]) == "function", Wi = `[ 	
\f\r]`, Be = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, aa = /-->/g, sa = />/g, we = RegExp(`>|${Wi}(?:([^\\s"'>=/]+)(${Wi}*=${Wi}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), oa = /'/g, ra = /"/g, qa = /^(?:script|style|textarea|title)$/i, Ga = (r) => (t, ...e) => ({ _$litType$: r, strings: t, values: e }), d = Ga(1), Je = Ga(2), De = Symbol.for("lit-noChange"), f = Symbol.for("lit-nothing"), ca = /* @__PURE__ */ new WeakMap(), xe = Se.createTreeWalker(Se, 129);
function Xa(r, t) {
  if (!jn(r) || !r.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return na !== void 0 ? na.createHTML(t) : t;
}
const As = (r, t) => {
  const e = r.length - 1, i = [];
  let n, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", s = Be;
  for (let c = 0; c < e; c++) {
    const o = r[c];
    let l, m, h = -1, p = 0;
    for (; p < o.length && (s.lastIndex = p, m = s.exec(o), m !== null); ) p = s.lastIndex, s === Be ? m[1] === "!--" ? s = aa : m[1] !== void 0 ? s = sa : m[2] !== void 0 ? (qa.test(m[2]) && (n = RegExp("</" + m[2], "g")), s = we) : m[3] !== void 0 && (s = we) : s === we ? m[0] === ">" ? (s = n ?? Be, h = -1) : m[1] === void 0 ? h = -2 : (h = s.lastIndex - m[2].length, l = m[1], s = m[3] === void 0 ? we : m[3] === '"' ? ra : oa) : s === ra || s === oa ? s = we : s === aa || s === sa ? s = Be : (s = we, n = void 0);
    const u = s === we && r[c + 1].startsWith("/>") ? " " : "";
    a += s === Be ? o + Ts : h >= 0 ? (i.push(l), o.slice(0, h) + ja + o.slice(h) + pe + u) : o + pe + (h === -2 ? c : u);
  }
  return [Xa(r, a + (r[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
};
class Qe {
  constructor({ strings: t, _$litType$: e }, i) {
    let n;
    this.parts = [];
    let a = 0, s = 0;
    const c = t.length - 1, o = this.parts, [l, m] = As(t, e);
    if (this.el = Qe.createElement(l, i), xe.currentNode = this.el.content, e === 2 || e === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (n = xe.nextNode()) !== null && o.length < c; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const h of n.getAttributeNames()) if (h.endsWith(ja)) {
          const p = m[s++], u = n.getAttribute(h).split(pe), g = /([.?@])?(.*)/.exec(p);
          o.push({ type: 1, index: a, name: g[2], strings: u, ctor: g[1] === "." ? Ps : g[1] === "?" ? Ms : g[1] === "@" ? Ns : Fi }), n.removeAttribute(h);
        } else h.startsWith(pe) && (o.push({ type: 6, index: a }), n.removeAttribute(h));
        if (qa.test(n.tagName)) {
          const h = n.textContent.split(pe), p = h.length - 1;
          if (p > 0) {
            n.textContent = _i ? _i.emptyScript : "";
            for (let u = 0; u < p; u++) n.append(h[u], We()), xe.nextNode(), o.push({ type: 2, index: ++a });
            n.append(h[p], We());
          }
        }
      } else if (n.nodeType === 8) if (n.data === Va) o.push({ type: 2, index: a });
      else {
        let h = -1;
        for (; (h = n.data.indexOf(pe, h + 1)) !== -1; ) o.push({ type: 7, index: a }), h += pe.length - 1;
      }
      a++;
    }
  }
  static createElement(t, e) {
    const i = Se.createElement("template");
    return i.innerHTML = t, i;
  }
}
function Re(r, t, e = r, i) {
  var s, c;
  if (t === De) return t;
  let n = i !== void 0 ? (s = e._$Co) == null ? void 0 : s[i] : e._$Cl;
  const a = Ze(t) ? void 0 : t._$litDirective$;
  return (n == null ? void 0 : n.constructor) !== a && ((c = n == null ? void 0 : n._$AO) == null || c.call(n, !1), a === void 0 ? n = void 0 : (n = new a(r), n._$AT(r, e, i)), i !== void 0 ? (e._$Co ?? (e._$Co = []))[i] = n : e._$Cl = n), n !== void 0 && (t = Re(r, n._$AS(r, t.values), n, i)), t;
}
class Es {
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
        o.type === 2 ? l = new ii(a, a.nextSibling, this, t) : o.type === 1 ? l = new o.ctor(a, o.name, o.strings, this, t) : o.type === 6 && (l = new Ds(a, this, t)), this._$AV.push(l), o = i[++c];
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
class ii {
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
    t = Re(this, t, e), Ze(t) ? t === f || t == null || t === "" ? (this._$AH !== f && this._$AR(), this._$AH = f) : t !== this._$AH && t !== De && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Cs(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== f && Ze(this._$AH) ? this._$AA.nextSibling.data = t : this.T(Se.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var a;
    const { values: e, _$litType$: i } = t, n = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = Qe.createElement(Xa(i.h, i.h[0]), this.options)), i);
    if (((a = this._$AH) == null ? void 0 : a._$AD) === n) this._$AH.p(e);
    else {
      const s = new Es(n, this), c = s.u(this.options);
      s.p(e), this.T(c), this._$AH = s;
    }
  }
  _$AC(t) {
    let e = ca.get(t.strings);
    return e === void 0 && ca.set(t.strings, e = new Qe(t)), e;
  }
  k(t) {
    jn(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let i, n = 0;
    for (const a of t) n === e.length ? e.push(i = new ii(this.O(We()), this.O(We()), this, this.options)) : i = e[n], i._$AI(a), n++;
    n < e.length && (this._$AR(i && i._$AB.nextSibling, n), e.length = n);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, e); t !== this._$AB; ) {
      const n = ia(t).nextSibling;
      ia(t).remove(), t = n;
    }
  }
  setConnected(t) {
    var e;
    this._$AM === void 0 && (this._$Cv = t, (e = this._$AP) == null || e.call(this, t));
  }
}
class Fi {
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
    if (a === void 0) t = Re(this, t, e, 0), s = !Ze(t) || t !== this._$AH && t !== De, s && (this._$AH = t);
    else {
      const c = t;
      let o, l;
      for (t = a[0], o = 0; o < a.length - 1; o++) l = Re(this, c[i + o], e, o), l === De && (l = this._$AH[o]), s || (s = !Ze(l) || l !== this._$AH[o]), l === f ? t = f : t !== f && (t += (l ?? "") + a[o + 1]), this._$AH[o] = l;
    }
    s && !n && this.j(t);
  }
  j(t) {
    t === f ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Ps extends Fi {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === f ? void 0 : t;
  }
}
class Ms extends Fi {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== f);
  }
}
class Ns extends Fi {
  constructor(t, e, i, n, a) {
    super(t, e, i, n, a), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = Re(this, t, e, 0) ?? f) === De) return;
    const i = this._$AH, n = t === f && i !== f || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, a = t !== f && (i === f || n);
    n && this.element.removeEventListener(this.name, this, i), a && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var e;
    typeof this._$AH == "function" ? this._$AH.call(((e = this.options) == null ? void 0 : e.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Ds {
  constructor(t, e, i) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    Re(this, t);
  }
}
const Zi = Xe.litHtmlPolyfillSupport;
Zi == null || Zi(Qe, ii), (Xe.litHtmlVersions ?? (Xe.litHtmlVersions = [])).push("3.3.3");
const Rs = (r, t, e) => {
  const i = (e == null ? void 0 : e.renderBefore) ?? t;
  let n = i._$litPart$;
  if (n === void 0) {
    const a = (e == null ? void 0 : e.renderBefore) ?? null;
    i._$litPart$ = n = new ii(t.insertBefore(We(), a), a, void 0, e ?? {});
  }
  return n._$AI(r), n;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const $e = globalThis;
class mt extends Me {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Rs(e, this.renderRoot, this.renderOptions);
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
    return De;
  }
}
var Ua;
mt._$litElement$ = !0, mt.finalized = !0, (Ua = $e.litElementHydrateSupport) == null || Ua.call($e, { LitElement: mt });
const Ji = $e.litElementPolyfillSupport;
Ji == null || Ji({ LitElement: mt });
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
function zs(r) {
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
function tt(r, t) {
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
function Y([r, t, e]) {
  const i = (n) => Vt(n).toString(16).padStart(2, "0");
  return `#${i(r)}${i(t)}${i(e)}`;
}
function v([r, t, e], i) {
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
function Qt(r, t = 16) {
  const e = Math.min(100, Math.max(0, r)), n = t / 2 - t * e / 100;
  return n >= 0 ? `calc(${e.toFixed(2)}% + ${n.toFixed(2)}px)` : `calc(${e.toFixed(2)}% - ${Math.abs(n).toFixed(2)}px)`;
}
function ti(r) {
  const t = Math.min(100, Math.max(0, r));
  return `--mm-bubble-left:${t.toFixed(2)}%;--mm-bubble-x:-${t.toFixed(2)}%;`;
}
function la(r, t) {
  const e = t || Y(r);
  return `border-color:${v(r, 0.42)};background:color-mix(in srgb, ${e} 6%, var(--mm-bg));box-shadow:0 0 18px ${v(r, 0.16)};`;
}
function Ot(r, t) {
  const e = t || Y(r);
  return `background:${v(r, 0.18)};color:${e};border-color:${e};box-shadow:0 0 14px ${v(r, 0.35)};`;
}
function F(r) {
  return `color-mix(in srgb, ${r} 82%, var(--mm-text))`;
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
function da(r) {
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
function qt(r, t, e) {
  return t === "none" ? "" : t === "last-changed" ? da(r == null ? void 0 : r.last_changed) || e : t === "last-updated" && da(r == null ? void 0 : r.last_updated) || e;
}
function Ya(r, t) {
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
            const h = Ya(t, c);
            a != null && a.onServiceResult ? a.onServiceResult(h) : h && typeof h.catch == "function" && h.catch(() => B(r, "warning"));
          } catch {
            (l = a == null ? void 0 : a.onError) == null || l.call(a), B(r, "warning");
          }
        }
        break;
      case "navigate":
        s.navigation_path && (B(r, n), zs(s.navigation_path));
        break;
      case "url":
        s.url_path && (B(r, n), window.open(s.url_path, "_blank", "noopener"));
        break;
      case "call-service":
      case "perform-action": {
        const h = s.perform_action || s.service;
        if (!h || !h.includes(".")) break;
        const [p, u] = h.split(".", 2), g = !!(s.target && Object.keys(s.target).length > 0), y = {
          ...s.service_data || {},
          ...s.data || {}
        }, w = g ? s.target : !y.entity_id && c ? { entity_id: c } : void 0;
        B(r, n);
        try {
          const b = w !== void 0 ? t.callService(p, u, y, w) : t.callService(p, u, y);
          a != null && a.onServiceResult ? a.onServiceResult(b) : b && typeof b.catch == "function" && b.catch(() => B(r, "warning"));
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
function Gt(r, t = "Entity not found") {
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
class ze {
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
class te {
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
]), Vn = /* @__PURE__ */ new Set([
  "door",
  "window",
  "garage_door",
  "opening"
]), qn = /* @__PURE__ */ new Set([
  "motion",
  "occupancy",
  "presence"
]);
function le(r) {
  return !r || r.state === "unavailable" || r.state === "unknown";
}
function dn(r) {
  return !le(r) && r.state !== "" && !Number.isNaN(Number(r.state));
}
function Wa(r) {
  return r.replace(/_/g, " ").replace(/^\w/, (t) => t.toUpperCase());
}
function Qi(r) {
  if (!Number.isFinite(r)) return "";
  const t = Math.round(r);
  if (t <= 0) return "";
  const e = Math.floor(t / 60), i = t % 60;
  return e > 0 && i > 0 ? `${e}h ${i}min` : e > 0 ? `${e}h` : `${i}min`;
}
function Za(r) {
  var n, a;
  if (!r || le(r)) return "";
  const t = r.state.trim();
  if (!t) return "";
  const e = Number(t);
  if (!Number.isNaN(e)) {
    const s = String(((n = r.attributes) == null ? void 0 : n.unit_of_measurement) ?? "").trim().toLowerCase();
    let c = e;
    return s === "s" || s === "sec" || s === "secs" || s === "second" || s === "seconds" ? c = e / 60 : (s === "h" || s === "hr" || s === "hrs" || s === "hour" || s === "hours") && (c = e * 60), Qi(c);
  }
  if (((a = r.attributes) == null ? void 0 : a.device_class) === "timestamp" || /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/.test(t)) {
    const s = Date.parse(t);
    if (!Number.isNaN(s)) {
      const c = s - Date.now();
      return c <= 0 ? "" : Qi(Math.ceil(c / 6e4));
    }
  }
  const i = t.match(/^(\d+):(\d{1,2})(?::(\d{1,2}))?$/);
  if (i) {
    const s = Number(i[1]) * 60 + Number(i[2]) + (i[3] ? Math.round(Number(i[3]) / 60) : 0);
    return Qi(s);
  }
  return t;
}
function xt(r, t) {
  customElements.get(r) || customElements.define(r, t);
}
function ee(r, t, e) {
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
function Ja(r, t, e, i) {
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
function Os(r, t = 24) {
  return r.length <= t ? r : t <= 1 ? [r[r.length - 1]] : Array.from(
    { length: t },
    (e, i) => r[Math.round(i / (t - 1) * (r.length - 1))]
  );
}
class Qa {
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
    if (le(a) || n != null && n.requireNumeric && !dn(a)) return;
    const s = (n == null ? void 0 : n.ttlMs) ?? 3e5;
    if (Date.now() - this._lastFetch <= s) return;
    const c = ++this._fetchSeq;
    this._lastFetch = Date.now(), this.points.length === 0 && !this.loading && (this.loading = !0, queueMicrotask(() => {
      c === this._fetchSeq && this.loading && this._host.requestUpdate();
    }));
    const l = (n == null ? void 0 : n.minHours) ?? 1, m = (n == null ? void 0 : n.maxHours) ?? 72, h = Math.min(m, Math.max(l, Number(i) || 12)), p = /* @__PURE__ */ new Date(), u = new Date(p.getTime() - h * 3600 * 1e3), g = (n == null ? void 0 : n.maxPoints) ?? 24;
    try {
      const y = await Ja(t, [e], u, p);
      if (c !== this._fetchSeq || this._lastEntityId !== e) return;
      const w = y == null ? void 0 : y[e];
      if (!w) {
        this.points = [];
        return;
      }
      const b = w.map((_) => Number(_.s ?? _.state)).filter((_) => !Number.isNaN(_));
      this.points = Os(b, g);
    } catch {
    } finally {
      c === this._fetchSeq && (this.loading = !1, this._host.requestUpdate());
    }
  }
}
const si = [52, 211, 153], Ae = [245, 158, 11], Ue = [248, 113, 113], ma = [96, 165, 250], mn = [56, 189, 248];
function bi(r, t = mn) {
  if (typeof r == "string") {
    const e = r.trim().toLowerCase();
    if (k[e])
      return tt(k[e].hex, t);
  }
  return tt(r, t);
}
function Ct(r, t) {
  return {
    rgb: r,
    hex: Y(r),
    bg: v(r, 0.18),
    border: v(r, 0.45),
    level: t
  };
}
function ni(r, t, e = !0) {
  var s;
  if (!r || r.state === "unavailable" || r.state === "unknown") return null;
  const i = Number(r.state);
  if (Number.isNaN(i)) return null;
  if (Array.isArray(t) && t.length > 0) {
    const c = [...t].filter((o) => typeof o.value == "number" && !Number.isNaN(o.value)).sort((o, l) => o.value - l.value);
    if (c.length > 0) {
      let o = c[0];
      for (const p of c)
        i >= p.value && (o = p);
      const l = bi(o.color, mn), m = Y(l).toLowerCase();
      return Ct(l, m === "#f87171" || m === "#ef4444" ? "critical" : m === "#f59e0b" || m === "#fbbf24" ? "warning" : "normal");
    }
  }
  if (!e) return null;
  const n = String(((s = r.attributes) == null ? void 0 : s.device_class) || "").toLowerCase(), a = r.entity_id.toLowerCase();
  return n === "battery" || a.includes("battery") || a.includes("charge_level") ? i <= 20 ? Ct(Ue, "critical") : i <= 40 ? Ct(Ae, "warning") : Ct(si, "normal") : n === "carbon_dioxide" || a.includes("co2") ? i >= 1200 ? Ct(Ue, "critical") : i >= 800 ? Ct(Ae, "warning") : Ct(si, "normal") : n === "pm25" || a.includes("pm25") || a.includes("pm2_5") ? i >= 35 ? Ct(Ue, "critical") : i >= 12 ? Ct(Ae, "warning") : Ct(si, "normal") : n === "volatile_organic_compounds" || n === "volatile_organic_compounds_parts" || a.includes("tvoc") ? i >= 500 ? Ct(Ue, "critical") : i >= 250 ? Ct(Ae, "warning") : Ct(si, "normal") : n === "temperature" ? i <= 18 ? Ct(ma, "cool") : i <= 22 ? Ct(mn, "normal") : i <= 26 ? Ct(Ae, "warm") : Ct(Ue, "critical") : n === "humidity" ? i < 30 || i > 65 ? Ct(Ae, "warning") : Ct(ma, "normal") : null;
}
function ts(r, t, e, i = 4) {
  if (r.length < 2) return "";
  const n = Math.min(...r), s = Math.max(...r) - n || 1, c = Math.max(1, e - i * 2), o = r.map((h, p) => ({
    x: p / (r.length - 1) * t,
    y: e - i - (h - n) / s * c
  }));
  let l = `M ${o[0].x.toFixed(1)} ${o[0].y.toFixed(1)}`;
  for (let h = 0; h < o.length - 1; h++) {
    const p = (o[h].x + o[h + 1].x) / 2, u = (o[h].y + o[h + 1].y) / 2;
    l += ` Q ${o[h].x.toFixed(1)} ${o[h].y.toFixed(1)}, ${p.toFixed(1)} ${u.toFixed(1)}`;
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
], ie = [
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
const Hs = {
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
}, Is = {
  auto_color: "Automatically tints numeric sensors by device class (battery, CO₂, temp, humidity).",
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
  return (t) => (r == null ? void 0 : r[t.name]) ?? Hs[t.name] ?? t.name;
}
function Nt(r) {
  return (t) => (r == null ? void 0 : r[t.name]) ?? Is[t.name];
}
function vi(r, t) {
  r.dispatchEvent(
    new CustomEvent("config-changed", {
      detail: { config: t },
      bubbles: !0,
      composed: !0
    })
  );
}
function es(r) {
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
function Ls(r) {
  var n, a;
  const t = r.entity.trim(), e = (n = r.icon) == null ? void 0 : n.trim(), i = (a = r.accent) == null ? void 0 : a.trim();
  return e || i || r.show_when_inactive === !0 ? {
    entity: t,
    ...e ? { icon: e } : {},
    ...i ? { accent: i } : {},
    ...r.show_when_inactive === !0 ? { show_when_inactive: !0 } : {}
  } : t;
}
const Bs = /* @__PURE__ */ new Set([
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
function Us(r, t) {
  var i;
  const e = r.split(".")[0];
  if (Bs.has(e)) return !0;
  if (e === "binary_sensor") {
    const n = String(((i = t.attributes) == null ? void 0 : i.device_class) || "").toLowerCase();
    return Ki.has(n) || Vn.has(n) || qn.has(n) || n === "running";
  }
  return !1;
}
function ha(r, t) {
  var i;
  const e = r.split(".")[0];
  if (e === "lock" || e === "alarm_control_panel") return 0;
  if (e === "binary_sensor") {
    const n = String(((i = t.attributes) == null ? void 0 : i.device_class) || "").toLowerCase();
    return Ki.has(n) ? 0 : 4;
  }
  return e === "climate" || e === "water_heater" ? 1 : e === "light" ? 2 : 3;
}
const Fs = /* @__PURE__ */ new Set([
  "on",
  "open",
  "unlocked",
  "active",
  "heating",
  "cooling",
  "heat",
  "cool"
]);
function Ks(r, t) {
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
const yi = class yi extends mt {
  constructor() {
    super(...arguments), this._ticker = new te(this), this._sparkline = new Qa(this), this._feedback = new Pt(this), this._gesture = new At({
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
    var u, g, y, w, b, _, $, C, E, z;
    const e = t ?? this._config, i = ((u = e == null ? void 0 : e.area_id) == null ? void 0 : u.trim()) || "", n = i && this.hass ? (g = this.hass.areas) == null ? void 0 : g[i] : void 0, a = ((y = e == null ? void 0 : e.name) == null ? void 0 : y.trim()) || (n == null ? void 0 : n.name) || i || "", s = ((w = e == null ? void 0 : e.icon) == null ? void 0 : w.trim()) || ((b = n == null ? void 0 : n.icon) == null ? void 0 : b.trim()) || "mdi:home", c = ((_ = e == null ? void 0 : e.status_entity) == null ? void 0 : _.trim()) || void 0, o = ((e == null ? void 0 : e.badges) ?? []).map(es).filter((I) => !!I);
    let l = (($ = e == null ? void 0 : e.temperature_entity) == null ? void 0 : $.trim()) || void 0, m = ((C = e == null ? void 0 : e.humidity_entity) == null ? void 0 : C.trim()) || void 0, h = o, p = !1;
    if (i && this.hass) {
      const I = new Set(
        ((e == null ? void 0 : e.exclude_entities) ?? []).map((A) => typeof A == "string" ? A.trim() : "").filter(Boolean)
      ), R = [];
      for (const A of Object.values(this.hass.entities ?? {})) {
        if (!(A != null && A.entity_id) || I.has(A.entity_id) || A.hidden || A.disabled || A.entity_category === "diagnostic" || A.entity_category === "config" || (A.area_id || (A.device_id ? (z = (E = this.hass.devices) == null ? void 0 : E[A.device_id]) == null ? void 0 : z.area_id : null)) !== i) continue;
        const K = this.hass.states[A.entity_id];
        K && R.push({ id: A.entity_id, state: K });
      }
      const X = (A) => {
        const H = R.filter(
          (K) => {
            var O;
            return K.id.startsWith("sensor.") && String(((O = K.state.attributes) == null ? void 0 : O.device_class) || "").toLowerCase() === A;
          }
        );
        if (H.length !== 0)
          return H.sort((K, O) => {
            const D = dn(K.state) ? 0 : 1, q = dn(O.state) ? 0 : 1;
            return D - q || K.id.localeCompare(O.id);
          }), H[0].id;
      };
      l || (l = X("temperature")), m || (m = X("humidity")), o.length === 0 && (p = !0, h = R.filter((A) => A.id !== c && Us(A.id, A.state)).sort(
        (A, H) => ha(A.id, A.state) - ha(H.id, H.state) || A.id.localeCompare(H.id)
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
      autoBadges: p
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
    var m, h, p, u, g, y, w;
    if (!((m = t.name) != null && m.trim()) && !((h = t.area_id) != null && h.trim()))
      throw new Error("You need to define a room name or area_id");
    const e = this._resolveSparkEntityId(this._config), i = ((u = (p = this._config) == null ? void 0 : p.area_id) == null ? void 0 : u.trim()) || "", n = ((g = this._config) == null ? void 0 : g.sparkline_hours) ?? 12, a = !!((y = this._config) != null && y.show_sparkline);
    this._config = {
      layout: "vertical",
      show_sparkline: !1,
      sparkline_hours: 12,
      ...t
    };
    const s = this._resolveSparkEntityId(this._config), c = ((w = this._config.area_id) == null ? void 0 : w.trim()) || "", o = this._config.sparkline_hours ?? 12, l = !!this._config.show_sparkline;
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
      return s in k ? k[s].hex : Y(tt(i, [245, 158, 11]));
    }
    if (t) {
      const s = ni(t, void 0, !0);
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
      const p = s.icon || (c == null ? void 0 : c.attributes.icon) || Ks(s.entity, o);
      let u = "";
      if (h) {
        const w = (y = s.accent) == null ? void 0 : y.trim();
        if (w) {
          const b = k[w.toLowerCase()];
          if (b)
            u = `background:${b.bg};color:${b.hex};border-color:${b.border};box-shadow:0 0 10px ${b.bg};`;
          else {
            const _ = tt(w, [56, 189, 248]), $ = v(_, 0.18);
            u = `background:${$};color:${Y(_)};border-color:${v(_, 0.45)};box-shadow:0 0 10px ${$};`;
          }
        } else l != null && l.color && (u = `background:${l.bg};color:${l.color};border-color:${l.border};box-shadow:0 0 10px ${l.bg};`);
      }
      const g = c != null && c.attributes.friendly_name ? `${c.attributes.friendly_name}: ${o}` : s.entity;
      return d`
            <span
              class="mini-badge ${m ? "unavailable" : ""}"
              style=${u}
              title=${g}
              aria-label=${g}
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
    const i = t.split(".")[0], n = e.state, a = this._getStatusDeviceName(t, e), s = (p) => a ? `${a}: ${p}` : p, c = (p, u = !1) => ({
      entityId: t,
      label: p,
      color: "",
      bg: "",
      border: "",
      active: !1,
      critical: !1,
      unavailable: u
    }), o = (p, u, g = !1) => ({
      entityId: t,
      label: p,
      color: u.hex,
      bg: u.bg,
      border: u.border,
      active: !0,
      critical: g,
      unavailable: !1
    });
    if (n === "unavailable" || n === "unknown")
      return c(s("Unavailable"), !0);
    const l = Wa(n);
    if (i === "climate") {
      if (n === "off") return c(s("Off"));
      if (n === "fan_only") return o(s("Fan"), k.cyan);
      if (n === "dry") return o(s("Drying"), k.cyan);
      const p = String(((m = e.attributes) == null ? void 0 : m.hvac_action) ?? "").toLowerCase();
      if (p === "heating") return o(s("Heating"), k.amber);
      if (p === "preheating") return o(s("Preheating"), k.amber);
      if (p === "cooling") return o(s("Cooling"), k.blue);
      if (p === "drying") return o(s("Drying"), k.cyan);
      if (p === "fan") return o(s("Fan"), k.cyan);
      if (p === "defrosting") return o(s("Defrosting"), k.cyan);
      if (p === "idle") return c(s("Idle"));
      if (p === "off") return c(s("Off"));
      const u = String(((h = e.attributes) == null ? void 0 : h.hvac_mode) ?? "").toLowerCase();
      return u === "heat" ? o(s("Heating"), k.amber) : u === "cool" ? o(s("Cooling"), k.blue) : u === "dry" ? o(s("Drying"), k.cyan) : u === "fan_only" ? o(s("Fan"), k.cyan) : u === "auto" || u === "heat_cool" ? o(s("Auto"), k.cyan) : n === "heat" ? o(s("Heating"), k.amber) : n === "cool" ? o(s("Cooling"), k.blue) : o(s(n === "heat_cool" || n === "auto" ? "Auto" : l), k.cyan);
    }
    if (i === "lock")
      return n === "locked" ? c(s("Locked")) : o(s(n === "unlocked" ? "Unlocked" : l), k.red, !0);
    if (i === "alarm_control_panel")
      return n === "disarmed" ? c(s("Disarmed")) : n === "triggered" ? o(s("Triggered"), k.red, !0) : o(s(l), k.amber);
    if (i === "light")
      return n === "on" ? o(a ? `${a}: On` : "Lights On", k.amber) : c(a ? `${a}: Off` : "Lights Off");
    if (i === "binary_sensor") {
      if (n !== "on") return c(s("Idle"));
      const p = String(e.attributes.device_class || "").toLowerCase();
      if (Ki.has(p)) {
        const u = p.replace(/_/g, " ").replace(/^\w/, (g) => g.toUpperCase());
        return o(s(u || "Alert"), k.red, !0);
      }
      return Vn.has(p) ? o(s("Open"), k.amber) : qn.has(p) ? o(s(p === "occupancy" ? "Occupied" : "Motion"), k.cyan) : o(s(p === "running" ? "Running" : "Active"), k.cyan);
    }
    if (i === "water_heater") {
      const p = e.attributes.current_temperature, g = p != null && p !== "" && !Number.isNaN(Number(p)) ? `${a || "Boiler"}: ${Math.round(Number(p))}°C` : s(n === "off" ? "Off" : l);
      return n !== "off" ? o(g, k.cyan) : c(g);
    }
    return i === "media_player" ? n === "playing" || n === "buffering" ? o(s(l), k.blue) : c(s(n === "paused" ? "Paused" : l)) : i === "fan" ? n === "on" ? o(s("On"), k.cyan) : c(s("Off")) : i === "cover" ? n === "open" || n === "opening" || n === "closing" ? o(s(l), k.blue) : c(s(n === "closed" ? "Closed" : l)) : i === "vacuum" ? n === "error" ? o(s("Error"), k.red, !0) : n === "cleaning" || n === "returning" ? o(s(l), k.cyan) : c(s(l)) : i === "switch" || i === "input_boolean" ? n === "on" ? o(s("On"), k.amber) : c(s("Off")) : Fs.has(n) ? o(s(l), k.amber) : c(s(l));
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
      const p = ((o = a == null ? void 0 : a.attributes) == null ? void 0 : o.unit_of_measurement) || ((m = (l = this.hass.config) == null ? void 0 : l.unit_system) == null ? void 0 : m.temperature) || "°C";
      e.push(`${s.toFixed(1)}${p}`);
    }
    const c = n ? Number((h = this.hass.states[n]) == null ? void 0 : h.state) : NaN;
    return Number.isNaN(c) || e.push(`${Math.round(c)}%`), e.join(" · ");
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const t = this._resolveAreaData(), e = this._config.layout === "horizontal", i = this._getStatusVisual(t), n = this._getMetricsText(t), a = this._config.secondary_info, s = t.badges.map((O) => O.entity), c = i.entityId || t.statusEntity || t.temperatureEntity || t.humidityEntity || s[0], o = c ? this.hass.states[c] : void 0, l = a === "last-changed" || a === "last-updated" || a === "none", m = a === "last-changed" || a === "last-updated", h = l ? qt(o, a, i.label) : i.label, p = a === "none" ? "" : n, u = [
      t.temperatureEntity,
      t.humidityEntity,
      t.statusEntity
    ].filter((O) => !!O), g = u.length > 0 ? u : s, y = g.length > 0 && g.every((O) => {
      const D = this.hass.states[O];
      return !D || D.state === "unavailable";
    }), w = i.color ? Ot(tt(i.color, [245, 158, 11]), i.color) : "", b = a === "none" ? "" : [p, h].filter(Boolean).join(" · "), _ = x(this._config.icon_tap_action), $ = this._hasCardAction(), C = d`
      <div
        class="icon-circle ${_ ? "interactive" : ""}"
        role=${_ ? "button" : f}
        tabindex=${_ ? "0" : f}
        aria-label=${_ ? `${t.name} icon action` : f}
        style=${w}
        @pointerdown=${_ ? (O) => O.stopPropagation() : f}
        @click=${this._onIconClick}
        @keydown=${_ ? (O) => {
      (O.key === "Enter" || O.key === " ") && (O.preventDefault(), this._onIconClick(O));
    } : f}
      >
        <ha-icon .icon=${t.icon}></ha-icon>
      </div>
    `, E = this._renderBadges(t), z = !!this._config.show_sparkline, I = z ? this._resolveSparkEntityId(this._config, t) : void 0, R = I ? this.hass.states[I] : void 0, X = le(R);
    let A = "";
    if (z && !X && this._sparkline.points.length >= 2) {
      const O = Math.min(...this._sparkline.points), D = Math.max(...this._sparkline.points);
      A = O === D ? "M 0 20 L 200 20" : ts(this._sparkline.points, 200, 40, 5);
    }
    const H = this._resolveSparkColor(R, i.color), K = z && !!I && !X && this._sparkline.loading && !A;
    return d`
      <div
        class="card ${e ? "horizontal" : ""} ${$ ? "interactive" : ""} ${y ? "unavailable" : ""} ${this._feedback.stateClass}"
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
        ${A ? this._renderSparkBg(A, H) : K ? d`<div class="spark-bg-skeleton mm-shimmer" aria-hidden="true"></div>` : ""}
        ${e ? C : d`<div class="top-row">${C}${E}</div>`}

        <div class="meta">
          <div class="name" title=${t.name}>${t.name}</div>
          ${e ? d`${b ? d`<div class="metrics" title=${b}>${b}</div>` : ""}` : d`
                <div
                  class="metrics ${p ? "" : "empty"}"
                  aria-hidden=${p ? f : "true"}
                >
                  ${p || " "}
                </div>
                ${h ? d`
                      <span
                        class="badge ${i.color && !m ? "" : "muted"}"
                        title=${h}
                        style=${i.color && !m ? `background:color-mix(in srgb, ${i.color} 18%, var(--mm-bg));color:${F(i.color)};box-shadow:0 0 10px ${i.bg};` : ""}
                      >
                        ${h}
                      </span>
                    ` : ""}
              `}
        </div>

        ${e ? E : ""}
        ${e ? d`<div class="chevron">›</div>` : ""}
      </div>
    `;
  }
};
yi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, yi.styles = [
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
let hn = yi;
const oi = Mt({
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
}), ri = Nt({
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
}), ua = [
  "area_id",
  "name",
  "icon",
  "layout",
  "navigation_path",
  "status_entity"
], js = [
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
], pa = [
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
], fa = [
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
], Vs = [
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
          options: ie,
          mode: "dropdown"
        }
      }
    }
  ]),
  Rt([{ name: "icon_tap_action", selector: { ui_action: {} } }])
], wi = class wi extends mt {
  constructor() {
    super(), this._pendingRows = [], this._badgesExpanded = !1;
  }
  setConfig(t) {
    this._config = { ...t };
  }
  _emitConfig(t) {
    this._config = t, vi(this, t);
  }
  _getSavedBadges() {
    var t;
    return (((t = this._config) == null ? void 0 : t.badges) ?? []).map(es).filter((e) => !!e);
  }
  _emitBadges(t) {
    const e = { ...this._config };
    t.length === 0 ? delete e.badges : e.badges = t.map(Ls), this._emitConfig(e);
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
      const l = this._pendingRows.filter((p, u) => u !== t);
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
          .data=${this._pickFormData(ua)}
          .schema=${js}
          .computeLabel=${oi}
          .computeHelper=${ri}
          @value-changed=${(i) => this._handleSectionChanged(ua, i)}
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
                          .schema=${pa}
                          .computeLabel=${oi}
                          .computeHelper=${ri}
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
                          .schema=${pa}
                          .computeLabel=${oi}
                          .computeHelper=${ri}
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
          .data=${this._pickFormData(fa)}
          .schema=${Vs}
          .computeLabel=${oi}
          .computeHelper=${ri}
          @value-changed=${(i) => this._handleSectionChanged(fa, i)}
        ></ha-form>
      </div>
    `;
  }
};
wi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _pendingRows: { state: !0 },
  _badgesExpanded: { state: !0 }
}, wi.styles = lt`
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
let un = wi;
xt("matte-room-card-editor", un);
xt("matte-room-card", hn);
const ai = lt`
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
`, is = lt`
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
`, Te = lt`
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
`, _e = lt`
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
    vertical-align: -1px;
    cursor: pointer;
    transition: opacity var(--mm-dur-fast) var(--mm-ease);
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
`, qs = [15, 30, 60, 120];
function ga(r) {
  if (typeof r != "string") return;
  const t = r.trim();
  return t.length > 0 ? t : void 0;
}
function ns(r, t) {
  return !!(t && (r != null && r.states) && Object.prototype.hasOwnProperty.call(r.states, t) && r.states[t]);
}
function oe(r) {
  const t = r.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") || "entity", e = `matte_schedule_${t}`;
  return {
    slug: t,
    timerId: e,
    timerEntityId: `timer.${e}`,
    automationId: `matte_schedule_${t}`
  };
}
function _a(r) {
  var t;
  return !!(r && typeof r.callApi == "function" && typeof r.callWS == "function" && ((t = r.user) == null ? void 0 : t.is_admin) !== !1);
}
function ba(r, t, e) {
  if (!r || typeof r != "string") return !0;
  const i = r.trim().match(/^(\d+)\.(\d+)/);
  if (!i) return !0;
  const n = Number(i[1]), a = Number(i[2]);
  return n > t || n === t && a >= e;
}
function Gs(r) {
  const t = (r || "").trim();
  if (t)
    return t.includes(".") ? t : `notify.${t}`;
}
function as(r) {
  const { targetEntityId: t, aliasName: e, message: i, notifyService: n } = r, a = t.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, ""), s = `Matte Schedule Failed: ${e || t}`, c = [
    {
      action: "persistent_notification.create",
      data: {
        title: s,
        message: i,
        notification_id: `matte_schedule_error_${a}`
      }
    }
  ], o = Gs(n);
  return o && c.push({
    action: o,
    data: { title: s, message: i }
  }), c;
}
async function Xs(r, t) {
  const e = as(t);
  for (const i of e) {
    const [n, a] = i.action.split(".");
    if (!(!n || !a))
      try {
        await r.callService(n, a, i.data || {});
      } catch {
      }
  }
}
function Ys(r) {
  const {
    timerEntityId: t,
    targetEntityId: e,
    aliasName: i,
    actionLabel: n,
    notifyService: a,
    steps: s,
    haVersion: c
  } = r, o = ba(c, 2026, 5), l = ba(c, 2024, 10), m = o ? {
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
  }, h = s.map((y) => {
    const w = {
      action: y.action,
      continue_on_error: !0
    };
    return y.target && Object.keys(y.target).length > 0 && (w.target = y.target), y.data && Object.keys(y.data).length > 0 && (w.data = y.data), w;
  }), p = n ? `Could not run scheduled action "${n}" because ${e} is unavailable.` : `Could not run scheduled action because ${e} is unavailable.`, u = [
    {
      if: [
        {
          condition: "template",
          value_template: `{{ states('${e}') in ['unavailable', 'unknown'] }}`
        }
      ],
      then: as({
        targetEntityId: e,
        aliasName: i,
        message: p,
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
    actions: u
  } : {
    ...g,
    trigger: [m],
    condition: [],
    action: u
  };
}
async function Ws(r, t) {
  const { timerId: e, timerEntityId: i } = oe(t);
  if (ns(r, i))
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
async function Zs(r, t) {
  for (const e of t) {
    const i = e.action.indexOf(".");
    if (i <= 0) continue;
    const n = e.action.slice(0, i), a = e.action.slice(i + 1);
    await r.callService(n, a, e.data ?? {}, e.target);
  }
}
function Js(r) {
  const t = Number.isFinite(r) ? r : 0, e = Math.max(1, Math.round(t * 60)), i = Math.floor(e / 3600), n = Math.floor(e % 3600 / 60), a = e % 60;
  return [i, n, a].map((s) => String(s).padStart(2, "0")).join(":");
}
function Qs(r) {
  return r.replace(/_/g, " ").replace(/\b\w/g, (t) => t.toUpperCase());
}
function ss(r) {
  const t = Math.max(0, Math.ceil(r / 1e3));
  if (t < 60) return `${t}s`;
  const e = Math.ceil(t / 60);
  if (e < 60) return `${e}m`;
  const i = Math.floor(e / 60), n = e % 60;
  return n > 0 ? `${i}h${n}m` : `${i}h`;
}
function tn(r) {
  var e;
  if (!r || r.state !== "active") return null;
  const t = (e = r.attributes) == null ? void 0 : e.finishes_at;
  if (typeof t == "string" && t) {
    const i = Date.parse(t);
    if (!Number.isNaN(i)) {
      const n = i - Date.now();
      return n > 0 ? ss(n) : "0s";
    }
  }
  return "active";
}
class be {
  constructor(t) {
    this._host = t, this.open = !1, this.minutes = 30, this.action = "turn_off", this.mode = "", this.level = 100, this.temperature = 21, this.active = null, this._timeoutId = null, this._tickId = null, this._haTimerActive = !1, this._inDialogSubmit = !1, this._dialogSubmitPromise = void 0, this.cancelActive = (e, i, n) => {
      const a = this._resolveActiveHaTimerId(e, i), s = a && tn(e.states[a]) ? a : null;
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
    const i = ga(e);
    if (!i) return null;
    const { timerEntityId: n } = oe(i);
    return ns(t, n) ? n : null;
  }
  /** Keeps a 1s UI tick interval running while an HA timer or local browser timer is active and the host is connected. */
  syncHaTimer(t, e) {
    const i = this._resolveActiveHaTimerId(t, e), n = !!(i && tn(t.states[i]));
    this._haTimerActive = n, (n || !!this.active) && this._host.isConnected ? this._tickId === null && (this._tickId = window.setInterval(() => {
      !this._haTimerActive && (!this.active || Date.now() >= this.active.expiresAt) && this._tickId !== null && (window.clearInterval(this._tickId), this._tickId = null), this._host.requestUpdate();
    }, 1e3)) : this._tickId !== null && (window.clearInterval(this._tickId), this._tickId = null);
  }
  /** Returns remaining countdown from the auto-managed HA timer entity when active, else from the local browser timer. */
  getRemaining(t, e) {
    const i = this._resolveActiveHaTimerId(t, e);
    if (i) {
      const n = tn(t.states[i]);
      if (n) return n;
    }
    return this.active ? ss(this.active.expiresAt - Date.now()) : null;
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
    const h = Math.min(480, Math.max(1, Math.round(Number(s)) || 30)), p = Js(h), u = async () => {
      try {
        await Zs(e, o);
      } catch (y) {
        const w = y instanceof Error ? y.message : String(y || "Unknown error");
        throw await Xs(e, {
          targetEntityId: i,
          aliasName: n,
          message: `Could not run scheduled action "${c}" on ${i}: ${w}`,
          notifyService: a
        }), y;
      }
    };
    if (!_a(e)) {
      this.scheduleDelayed(
        h,
        c,
        l,
        u,
        m
      );
      return;
    }
    const g = async () => {
      var _, $, C;
      let y;
      const { automationId: w } = oe(i);
      try {
        y = await Ws(e, i);
        const E = Ys({
          automationId: w,
          timerEntityId: y,
          targetEntityId: i,
          aliasName: n,
          actionLabel: c,
          notifyService: a,
          steps: o,
          haVersion: (_ = e.config) == null ? void 0 : _.version
        });
        await e.callApi("POST", `config/automation/config/${w}`, E);
      } catch {
        this.scheduleDelayed(
          h,
          c,
          l,
          u,
          m
        );
        return;
      }
      const b = `automation.${w}`;
      ((C = ($ = e.states) == null ? void 0 : $[b]) == null ? void 0 : C.state) === "off" && await e.callService("automation", "turn_on", {}, { entity_id: b }), await e.callService("timer", "start", { duration: p }, { entity_id: y }), this.closeDialog(), m == null || m();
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
    const i = `Timer active (${e} remaining)`, n = t.hasPrefix !== !1;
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
    var w;
    if (!this.open) return f;
    const e = ga(t.targetEntityId) || ((w = t.entity) == null ? void 0 : w.entity_id), i = !!(e && _a(t.hass)), n = t.actions || [], a = t.modes || [], s = !!t.levelLabel && (!t.showLevelForActions || t.showLevelForActions.includes(this.action)), c = !!t.modeLabel && a.length > 0 && (!t.showModeForActions || t.showModeForActions.includes(this.action)), o = !!t.tempLabel && (!t.showTempForActions || t.showTempForActions.includes(this.action)), l = this.getRemaining(t.hass, e), m = t.title || "Schedule Action", h = () => {
      var b;
      this.closeDialog(), (b = t.onClose) == null || b.call(t);
    }, p = (b) => {
      const _ = b.currentTarget;
      _.dataset.selectAll = "1", _.select();
    }, u = (b) => {
      const _ = b.currentTarget;
      _.dataset.selectAll === "1" && (delete _.dataset.selectAll, b.preventDefault());
    }, g = i ? "ha-backend" : "browser", y = i ? "Synced via Home Assistant timer & automation (persists across reloads & devices)." : "Countdown runs in this browser tab only. Sign in with an admin account for persistent cross-device countdowns.";
    return d`
      <div
        class="schedule-dialog-overlay"
        @pointerdown=${(b) => b.stopPropagation()}
        @click=${(b) => {
      b.stopPropagation(), h();
    }}
      >
        <div
          class="schedule-dialog"
          role="dialog"
          aria-modal="true"
          aria-label=${m}
          @click=${(b) => b.stopPropagation()}
          @keydown=${(b) => {
      b.stopPropagation(), b.key === "Escape" && h();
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
                    ${l === "active" ? "Timer active" : `Timer active · ${l} remaining`}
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
              @focus=${p}
              @mouseup=${u}
              @input=${(b) => {
      const _ = b.target.value;
      if (_.trim() === "") return;
      const $ = parseFloat(_);
      Number.isNaN($) || (this.minutes = $, this._host.requestUpdate());
    }}
              @blur=${(b) => {
      const _ = b.currentTarget;
      delete _.dataset.selectAll;
      const $ = parseFloat(_.value);
      Number.isNaN($) && (_.value = String(this.minutes));
    }}
              min="1"
              max="480"
            />
            <div class="schedule-presets">
              ${qs.map(
      (b) => d`
                  <button
                    type="button"
                    class="schedule-preset-btn ${this.minutes === b ? "active" : ""}"
                    @click=${() => {
        this.minutes = b, this._host.requestUpdate();
      }}
                  >
                    ${b >= 60 ? `${b / 60}h` : `${b}m`}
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
                    @change=${(b) => {
      this.action = b.target.value, this._host.requestUpdate();
    }}
                  >
                    ${n.map(
      (b) => d`
                        <option value=${b.value} .selected=${this.action === b.value}>
                          ${b.label}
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
                    @change=${(b) => {
      this.mode = b.target.value, this._host.requestUpdate();
    }}
                  >
                    ${a.map(
      (b) => d`
                        <option value=${b} .selected=${this.mode === b}>
                          ${Qs(b)}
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
                    @focus=${p}
                    @mouseup=${u}
                    @input=${(b) => {
      const _ = b.target.value;
      if (_.trim() === "") return;
      const $ = parseFloat(_);
      Number.isNaN($) || (this.temperature = $, this._host.requestUpdate());
    }}
                    @blur=${(b) => {
      const _ = b.currentTarget;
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
                    @focus=${p}
                    @mouseup=${u}
                    @input=${(b) => {
      const _ = b.target.value;
      if (_.trim() === "") return;
      const $ = parseFloat(_);
      Number.isNaN($) || (this.level = $, this._host.requestUpdate());
    }}
                    @blur=${(b) => {
      const _ = b.currentTarget;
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
            ${y}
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
          const b = t.onSubmit({
            minutes: Math.min(480, Math.max(1, Math.round(Number(this.minutes)) || 30)),
            action: this.action,
            mode: this.mode,
            level: this.level,
            temperature: this.temperature
          });
          t.feedback.track(this._dialogSubmitPromise ?? b);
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
function to(r) {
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
function eo(r, t) {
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
const io = /* @__PURE__ */ new Set([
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
]), no = /* @__PURE__ */ new Set([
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
]), xi = class xi extends mt {
  constructor() {
    super(...arguments), this._ticker = new te(this), this._sparkline = new Qa(this), this._feedback = new Pt(this), this._schedule = new be(this), this._optimistic = new ze(this), this._gesture = new At({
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
  _isEntityUnavailable() {
    var t, e, i;
    return le((i = (t = this.hass) == null ? void 0 : t.states) == null ? void 0 : i[((e = this._config) == null ? void 0 : e.entity) ?? ""]);
  }
  _effectiveTapAction() {
    if (!this._config) return;
    if (this._config.tap_action !== void 0) return this._config.tap_action;
    if (this._isEntityUnavailable()) return { action: "more-info" };
    const t = this._config.entity.split(".")[0];
    if (io.has(t))
      return { action: "toggle" };
  }
  _executeTileAction(t) {
    if (!this.hass || !this._config || !x(t)) return;
    const e = this._config.entity, i = e.split(".")[0], n = i === "lock" ? "medium" : "light", a = (t == null ? void 0 : t.entity) || e;
    if (!((t == null ? void 0 : t.action) === "toggle" && a === e && !this._isEntityUnavailable() && no.has(i))) {
      N(this, this.hass, t, e, n, this._feedback.actionCallbacks);
      return;
    }
    const c = this.hass.states[e], o = !!c && ["on", "playing", "unlocked", "open"].includes(c.state), l = !(this._optimistic.value ?? o), m = {
      onConfirm: (h, p) => {
        this._feedback.requestConfirm(h, () => {
          this._optimistic.set(l, c), p();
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
    t != null && t.confirmation || this._optimistic.set(l, c), N(this, this.hass, t, e, n, m);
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
  shouldUpdate(t) {
    var i;
    const e = (i = this._config) == null ? void 0 : i.entity;
    return ee(t, this.hass, [
      e,
      e ? oe(e).timerEntityId : void 0
    ]);
  }
  updated() {
    var t;
    this._schedule.syncSelects(this.shadowRoot), this._schedule.syncHaTimer(this.hass, (t = this._config) == null ? void 0 : t.entity), !(!this.hass || !this._config || !this._config.show_sparkline) && this._sparkline.maybeFetch(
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
                  options: ie,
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
        sparkline_layout: "Sparkline Layout",
        show_schedule: "Show Schedule Button"
      }),
      computeHelper: Nt({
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
        ${Je`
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
    const t = this.hass.states[this._config.entity];
    if (!t) return Gt(this._config.entity);
    const e = this._config.entity.split(".")[0], i = le(t), n = !i && ["on", "playing", "unlocked", "open"].includes(t.state), a = i ? !1 : this._optimistic.value ?? n, s = this._optimistic.value === null ? t.state : e === "lock" ? a ? "unlocked" : "locked" : e === "cover" ? a ? "open" : "closed" : a ? "on" : "off", c = e === "lock" ? s === "locked" ? "green" : "red" : this._config.accent || "amber", o = k[c] || k.amber, l = i ? !1 : e === "lock" ? !0 : a, m = e === "sensor" && !i ? ni(
      t,
      this._config.thresholds,
      this._config.auto_color !== !1
    ) : null, h = (m == null ? void 0 : m.level) === "warning" || (m == null ? void 0 : m.level) === "critical", p = a ? la(tt(o.hex, [245, 158, 11]), o.hex) : m && h ? la(tt(m.hex, [245, 158, 11]), m.hex) : "", u = m ? Ot(tt(m.hex, [245, 158, 11]), m.hex) : l ? Ot(tt(o.hex, [56, 189, 248]), o.hex) : "", g = !!this._config.show_sparkline, y = this._config.sparkline_layout || "background", w = g && y === "bottom", b = g && y === "background", _ = g && y === "right", $ = g && !i && this._sparkline.points.length >= 2 ? ts(this._sparkline.points, 200, 40, 5) : "", C = m ? m.hex : o.hex, E = g && this._sparkline.loading && !i && !$, z = t.attributes.unit_of_measurement || "", I = i ? "Unavailable" : e === "scene" ? "Activate" : z ? `${s}${z}` : s, R = this._config.secondary_info, X = qt(t, R, I), A = R === "last-changed" || R === "last-updated", H = this._config.name || t.attributes.friendly_name || this._config.entity, K = x(this._effectiveTapAction()) || x(this._config.hold_action) || x(this._config.double_tap_action), O = this._config.show_schedule && to(e) ? eo(e, t) : null, D = O ? this._schedule.renderSubtitleBadge({
      disabled: i,
      hass: this.hass,
      targetEntityId: this._config.entity,
      hasPrefix: !!X,
      onOpen: () => this._schedule.openDialog({
        minutes: 30,
        action: O.defaultAction
      })
    }) : f, q = d`
      <div class="icon-circle" style=${u}>
        <ha-icon
          .icon=${this._config.icon || t.attributes.icon || "mdi:lightbulb"}
        ></ha-icon>
      </div>
      <div class="text">
        <div class="name" title=${H}>${H}</div>
        ${X || D !== f ? d`<div
              class="state"
              title=${X || ""}
              style=${`${a ? `color:${F(o.hex)};` : ""}${A ? "text-transform:none;" : ""}`}
            >
              ${X}${D}
            </div>` : ""}
      </div>
    `;
    return d`
      <div
        class="tile ${w ? "spark-bottom" : ""} ${_ ? "spark-right" : ""} ${K ? "interactive" : ""} ${i ? "unavailable" : ""} ${this._feedback.stateClass}"
        role=${K ? "button" : f}
        tabindex=${K ? "0" : f}
        aria-label=${`${H}: ${X || I}`}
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
        ${w ? d`
              <div class="tile-header">${q}</div>
              ${$ ? d`<div class="spark-bottom-wrap">
                    ${this._renderSparkSvg($, C, "bottom")}
                  </div>` : E ? d`<div class="spark-bottom-skeleton mm-shimmer" aria-hidden="true"></div>` : ""}
            ` : d`
              ${b ? $ ? d`<div class="spark-bg">
                      ${this._renderSparkSvg($, C, "background")}
                    </div>` : E ? d`<div class="spark-bg-skeleton mm-shimmer" aria-hidden="true"></div>` : "" : ""}
              ${q}
              ${_ ? $ ? d`<div class="spark-inline">
                      ${this._renderSparkSvg($, C, "right")}
                    </div>` : E ? d`<div class="spark-inline-skeleton mm-shimmer" aria-hidden="true"></div>` : "" : ""}
            `}
        ${O ? this._schedule.renderButton({
      disabled: i,
      hass: this.hass,
      targetEntityId: this._config.entity,
      feedback: this._feedback,
      onOpen: () => this._schedule.openDialog({
        minutes: 30,
        action: O.defaultAction
      })
    }) : f}
      </div>
      ${O ? this._schedule.renderDialog({
      hass: this.hass,
      entity: t,
      feedback: this._feedback,
      targetEntityId: this._config.entity,
      title: `Schedule ${H}`,
      actions: O.actions,
      onSubmit: ({ minutes: Z, action: at }) => {
        const { label: nt, step: G } = O.resolveStep(
          at,
          this._config.entity
        );
        this._schedule.scheduleWithBackend({
          hass: this.hass,
          targetEntityId: this._config.entity,
          aliasName: H,
          notifyService: this._config.schedule_notify_service,
          minutes: Z,
          label: nt,
          feedback: this._feedback,
          steps: [G]
        });
      }
    }) : f}
    `;
  }
};
xi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, xi.styles = [
  Et,
  _e,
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
let pn = xi;
xt("matte-control-tile", pn);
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
]), va = /* @__PURE__ */ new Set([
  "light",
  "switch",
  "fan",
  "input_boolean",
  "climate",
  "water_heater",
  "media_player",
  "siren",
  "humidifier"
]), ao = /* @__PURE__ */ new Set([
  "on",
  "running",
  "active",
  "heating",
  "cooling",
  "open",
  "detected"
]);
function os(r) {
  const t = r.trim();
  if (!t) return "Unknown";
  const e = t.toLowerCase();
  if (e === "home") return "Home";
  if (e === "not_home") return "Away";
  if (e === "unknown") return "Unknown";
  const i = t.replace(/_/g, " ");
  return i.charAt(0).toUpperCase() + i.slice(1);
}
function ge(r) {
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
      if (ao.has(t)) return !0;
      const i = Number(t);
      return !Number.isNaN(i) && i > 0;
    }
    default:
      return t === "on" || t === "active" || t === "open" || t === "running";
  }
}
function rs(r, t = k.blue.hex) {
  if (r) {
    const e = r.trim().toLowerCase();
    return e in k ? k[e].hex : Y(tt(r, tt(t, [96, 165, 250])));
  }
  return t;
}
function kt(r) {
  var a, s;
  const t = r.entity_id.split(".")[0], e = String(r.state ?? "").trim().toLowerCase(), i = String(((a = r.attributes) == null ? void 0 : a.device_class) ?? "").toLowerCase(), n = String(((s = r.attributes) == null ? void 0 : s.hvac_action) ?? "").toLowerCase();
  return t === "lock" && (e === "unlocked" || e === "jammed" || e === "unlocking") || t === "binary_sensor" && (Ki.has(i) || i === "battery") || t === "alarm_control_panel" && e === "triggered" || t === "vacuum" && e === "error" ? k.red.hex : t === "light" || t === "climate" && (e === "heat" || n === "heating") || t === "binary_sensor" && Vn.has(i) || t === "alarm_control_panel" ? k.amber.hex : t === "water_heater" || t === "fan" || t === "cover" || t === "vacuum" || t === "binary_sensor" && (qn.has(i) || i === "running") ? k.cyan.hex : t === "person" && e === "home" ? k.green.hex : k.blue.hex;
}
function fn(r) {
  const t = tt(r, [96, 165, 250]);
  return `background:color-mix(in srgb, ${r} 16%, var(--mm-bg));border-color:${v(t, 0.48)};box-shadow:0 0 12px ${v(t, 0.22)};`;
}
function cs(r) {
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
function ls(r, t) {
  var c, o, l, m, h, p, u;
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
    for (const y of Object.values(a)) {
      if (!((h = y == null ? void 0 : y.entity_id) != null && h.startsWith("zone."))) continue;
      const w = y.entity_id.slice(5).toLowerCase();
      if (String(((p = y.attributes) == null ? void 0 : p.friendly_name) || "").trim().toLowerCase() === i || w === i || n && w === n) {
        const _ = (u = y.attributes) == null ? void 0 : u.icon;
        if (typeof _ == "string" && _.trim()) return _.trim();
      }
    }
  }
  const s = r == null ? void 0 : r.areas;
  if (s) {
    const g = s[e] ?? (n ? s[n] : void 0);
    if (typeof (g == null ? void 0 : g.icon) == "string" && g.icon.trim())
      return g.icon.trim();
    for (const y of Object.values(s)) {
      if (!y) continue;
      const w = String(y.area_id || "").toLowerCase();
      if ((String(y.name || "").trim().toLowerCase() === i || w === i || n && w === n) && typeof y.icon == "string" && y.icon.trim())
        return y.icon.trim();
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
    match: (r) => r.entity_id.startsWith("climate.") && ge(r)
  },
  cover: {
    label: "Covers Open",
    singular: "Open",
    plural: "Open",
    icon: "mdi:blinds-open",
    color: k.cyan.hex,
    match: (r) => r.entity_id.startsWith("cover.") && ge(r)
  },
  media_player: {
    label: "Media Playing",
    singular: "Playing",
    plural: "Playing",
    icon: "mdi:play-circle-outline",
    color: k.blue.hex,
    match: (r) => r.entity_id.startsWith("media_player.") && ge(r)
  },
  person: {
    label: "People Home",
    singular: "Home",
    plural: "Home",
    icon: "mdi:account-group",
    color: k.green.hex,
    match: (r) => r.entity_id.startsWith("person.") && String(r.state).toLowerCase() === "home"
  }
}, $i = class $i extends mt {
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
              options: Object.keys(nn).map(
                (t) => ({ value: t, label: nn[t].label })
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
    return ls(this.hass, t);
  }
  _describe(t) {
    const e = t.entity_id.split(".")[0], i = String(t.attributes.device_class || "").toLowerCase(), n = t.attributes.friendly_name || t.entity_id, a = ge(t);
    if (e === "person")
      return {
        icon: this._resolvePersonLocationIcon(t.state),
        color: "var(--mm-icon-color)",
        text: n,
        sub: os(t.state)
      };
    if (e === "lock") {
      const s = t.state === "locked";
      return {
        icon: s ? "mdi:lock" : "mdi:lock-open-variant",
        color: s ? k.green.hex : k.red.hex,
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
      icon: t.attributes.icon || cs(i),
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
      icon: t.attributes.icon || (a ? "mdi:blinds-open" : "mdi:blinds"),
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
      const a = nn[n];
      if (!a) continue;
      const s = e.filter((h) => a.match(h));
      if (s.length === 0) continue;
      const c = s.length, o = `${c} ${c === 1 ? a.singular : a.plural}`, l = s.map((h) => h.attributes.friendly_name || h.entity_id).join(", ");
      let m = a.color;
      n === "climate" && s.every(
        (h) => {
          var p;
          return String(h.state).toLowerCase() === "cool" || String(((p = h.attributes) == null ? void 0 : p.hvac_action) || "").toLowerCase() === "cooling";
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
      var u, g, y;
      let s;
      if (n.entities && n.entities.length > 0)
        s = n.entities.map((w) => this.hass.states[w]).filter((w) => !!w);
      else {
        const w = (u = n.domain) == null ? void 0 : u.trim().toLowerCase(), b = (g = n.device_class) == null ? void 0 : g.trim().toLowerCase();
        s = e.filter((_) => {
          var $;
          return !(w && _.entity_id.split(".")[0] !== w || b && String((($ = _.attributes) == null ? void 0 : $.device_class) || "").toLowerCase() !== b);
        });
      }
      const c = n.state !== void 0 ? String(n.state).trim().toLowerCase() : void 0, o = s.filter(
        (w) => c !== void 0 ? String(w.state ?? "").trim().toLowerCase() === c : ge(w)
      );
      if (o.length === 0 && n.hide_when_zero !== !1) return;
      const l = o.length, m = n.name ? `${l} ${n.name}` : `${l} Active`, h = o.map((w) => w.attributes.friendly_name || w.entity_id).join(", "), p = o.length > 0 ? kt(o[0]) : k.blue.hex;
      t.push({
        key: `custom:${a}`,
        icon: n.icon || "mdi:counter",
        color: rs(n.color, p),
        text: m,
        tooltip: o.length > 0 ? `${m}: ${h}` : m,
        count: l,
        highlighted: l > 0,
        firstEntityId: (y = o[0]) == null ? void 0 : y.entity_id,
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
    en.has(e) ? (B(this, "light"), this._feedback.run(() => Ya(this.hass, t.entity_id))) : (B(this, "light"), Kt(this, t.entity_id));
  }
  _getBulkAction(t) {
    const e = t.filter(
      (a) => en.has(a.entity_id.split(".")[0])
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
      if (va.has(a)) {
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
      (a) => va.has(a.entity_id.split(".")[0]) && a.state !== "off" && a.state !== "idle" && a.state !== "standby"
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
    const e = this._getBulkAction(t.matches), i = tt(t.color, [96, 165, 250]), n = `background:${v(i, 0.16)};border-color:${v(i, 0.45)};color:${F(t.color)};`;
    return d`
      <div class="drawer" role="region" aria-label=${`${t.text} entities`}>
        ${t.matches.map((a) => {
      const s = this._describe(a), c = a.entity_id.split(".")[0], o = en.has(c), l = a.attributes.friendly_name || a.entity_id;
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
                style="color:${F(kt(a))};"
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
    const o = this._getGesture(t.entity_id), l = t.state === "unavailable", m = x(this._config.tap_action) || x(this._config.hold_action) || x(this._config.double_tap_action) || l, h = t.attributes.friendly_name || t.entity_id, p = s ? `${h}: ${s}` : a === h ? h : `${h}: ${a}`;
    return d`
      <div
        class="${e} ${m ? "interactive" : ""}"
        style=${c ?? f}
        role=${m ? "button" : f}
        tabindex=${m ? "0" : f}
        aria-label=${p}
        title=${p}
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
    const e = this._getCountGesture(t), i = t.tapAction ?? this._config.tap_action, n = (i == null ? void 0 : i.action) !== "none" && !x(i) && t.matches.length > 0, a = n && this._expandedCountKey === t.key, s = x(i) || n || x(this._config.hold_action) || x(this._config.double_tap_action), c = t.highlighted ? fn(t.color) : f, o = t.highlighted ? F(t.color) : "var(--mm-icon-color)";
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
    const t = (this._config.entities || []).map((c) => this.hass.states[c]).filter((c) => !!c), e = this._collectCountPills(), i = (this._config.active_only_entities || []).map((c) => this.hass.states[c]).filter((c) => !!(c && ge(c))), n = t.length + e.length + i.length, a = [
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
        F(l),
        o.text,
        o.sub,
        fn(l)
      );
    })}
        </div>
        ${s ? this._renderCountDrawer(s) : f}
      </div>
    `;
  }
};
$i.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _expandedCountKey: { state: !0 }
}, $i.styles = [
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
let gn = $i;
xt("matte-pill-bar", gn);
const ki = class ki extends mt {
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
    return ee(t, this.hass, [(e = this._config) == null ? void 0 : e.entity]);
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
    const e = t.entity_id.split(".")[0], i = String(((c = t.attributes) == null ? void 0 : c.device_class) || "").toLowerCase(), n = (o = this._config.name) == null ? void 0 : o.trim(), a = n || t.attributes.friendly_name || t.entity_id, s = ge(t);
    if (e === "person")
      return {
        icon: ls(this.hass, t.state),
        color: "var(--mm-icon-color)",
        text: a,
        sub: os(t.state)
      };
    if (e === "lock") {
      const l = t.state === "locked";
      return {
        icon: l ? "mdi:lock" : "mdi:lock-open-variant",
        color: l ? k.green.hex : k.red.hex,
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
      let h = t.attributes.icon || "mdi:gauge", p = "var(--mm-icon-color)", u = `${t.state} ${m}`.trim();
      return i === "temperature" ? (h = "mdi:thermometer", p = k.amber.hex, u = `${Number.isNaN(l) ? t.state : l.toFixed(1)}${m}`) : i === "humidity" ? (h = "mdi:water", p = k.blue.hex, u = `${Number.isNaN(l) ? t.state : Math.round(l)}${m}`) : i === "carbon_dioxide" || t.entity_id.includes("co2") ? (h = "mdi:molecule-co2", p = Number.isNaN(l) ? "var(--mm-icon-color)" : l < 800 ? k.green.hex : l < 1200 ? k.amber.hex : k.red.hex, u = Number.isNaN(l) ? `CO₂ ${t.state}` : `CO₂ ${Math.round(l)} ppm`) : (i === "volatile_organic_compounds" || i === "volatile_organic_compounds_parts" || t.entity_id.includes("tvoc")) && (h = "mdi:weather-windy", p = "#2DD4BF", u = Number.isNaN(l) ? `TVOC ${t.state}` : `TVOC ${Math.round(l)}`), n ? { icon: h, color: p, text: n, sub: u } : { icon: h, color: p, text: u };
    }
    return e === "binary_sensor" ? {
      icon: t.attributes.icon || cs(i),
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
      icon: t.attributes.icon || (s ? "mdi:blinds-open" : "mdi:blinds"),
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
    var b, _, $, C, E;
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
      text: ((b = this._config.name) == null ? void 0 : b.trim()) || t.attributes.friendly_name || t.entity_id,
      sub: void 0
    } : this._describe(t), n = ((_ = this._config.icon) == null ? void 0 : _.trim()) || i.icon, a = !e && ge(t), s = ($ = this._config.color) != null && $.trim() ? rs(this._config.color, k.blue.hex) : void 0, c = !!this._config.highlight_when_active && a, o = s || kt(t), l = e ? "var(--mm-subtle)" : c ? F(o) : s || i.color, m = c ? fn(o) : f, h = t.entity_id.split(".")[0], p = this._config.show_entity_picture && h === "person" && !e && typeof ((C = t.attributes) == null ? void 0 : C.entity_picture) == "string" && t.attributes.entity_picture.trim() ? t.attributes.entity_picture.trim() : void 0, u = String(t.state).toLowerCase() === "home" ? k.green.hex : String(t.state).toLowerCase() === "not_home" ? "var(--mm-subtle)" : k.blue.hex, g = x(this._effectiveTapAction()) || x(this._config.hold_action) || x(this._config.double_tap_action), y = ((E = this._config.name) == null ? void 0 : E.trim()) || t.attributes.friendly_name || t.entity_id, w = i.sub ? `${y}: ${i.sub}` : i.text === y ? y : `${y}: ${i.text}`;
    return d`
      <div
        class="pill ${e ? "unavailable" : ""} ${p ? "has-avatar" : ""} ${g ? "interactive" : ""} ${this._feedback.stateClass}"
        style=${m}
        role=${g ? "button" : f}
        tabindex=${g ? "0" : f}
        aria-label=${w}
        title=${w}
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
ki.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, ki.styles = [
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
let _n = ki;
xt("matte-pill-badge", _n);
const Si = class Si extends mt {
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
    var u;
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
      const g = Number.isNaN(n) ? 0 : Math.min(100, Math.max(0, Math.round(n))), y = Math.round(g / 10) * 10, w = i || Number.isNaN(n) ? "mdi:battery-outline" : y >= 100 ? "mdi:battery" : y <= 0 ? "mdi:battery-outline" : `mdi:battery-${y}`;
      s = d`<ha-icon .icon=${t.attributes.icon || w}></ha-icon>`, c = i ? "Unavailable" : `${Number.isNaN(n) ? t.state : Math.round(n)}%`;
    }
    const o = i ? null : ni(
      t,
      (u = this._config.thresholds) == null ? void 0 : u[t.entity_id],
      this._config.auto_color !== !1
    ), l = (o == null ? void 0 : o.level) === "warning" || (o == null ? void 0 : o.level) === "critical", m = x(this._config.tap_action) || x(this._config.hold_action) || x(this._config.double_tap_action) || i, h = this._getGesture(t.entity_id), p = `${t.attributes.friendly_name || t.entity_id}: ${c}`;
    return d`
      <div
        class="cell ${m ? "interactive" : ""} ${i ? "unavailable" : ""}"
        role=${m ? "button" : f}
        tabindex=${m ? "0" : f}
        aria-label=${p}
        title=${p}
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
          style=${o ? `color:${F(o.hex)};` : ""}
        >
          ${s}
        </div>
        <div
          class="val"
          style=${o && l ? `color:${F(o.hex)};text-shadow:0 0 10px color-mix(in srgb, ${o.hex} 35%, transparent);` : ""}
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
Si.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, Si.styles = [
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
let bn = Si;
xt("matte-summary-bar", bn);
const so = ["off", "heat", "cool", "dry", "fan_only", "auto"], oo = ["auto", "low", "medium", "high"], Ti = class Ti extends mt {
  constructor() {
    super(...arguments), this._feedback = new Pt(this), this._schedule = new be(this);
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
    return Array.isArray((e = t == null ? void 0 : t.attributes) == null ? void 0 : e.hvac_modes) && t.attributes.hvac_modes.length > 0 ? t.attributes.hvac_modes : so;
  }
  _getFanModes() {
    var e;
    const t = this._getClimateEntity();
    return Array.isArray((e = t == null ? void 0 : t.attributes) == null ? void 0 : e.fan_modes) && t.attributes.fan_modes.length > 0 ? t.attributes.fan_modes : oo;
  }
  shouldUpdate(t) {
    const e = this._getTargetEntityId();
    return ee(t, this.hass, [
      e,
      e ? oe(e).timerEntityId : void 0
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
              ${n ? `Active · ${n} remaining` : "Schedule HVAC action"}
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
    var h, p, u, g, y, w;
    const i = this._getClimateEntity(), n = ((u = (p = (h = this.hass) == null ? void 0 : h.config) == null ? void 0 : p.unit_system) == null ? void 0 : u.temperature) || "°C", a = n === "°F", s = ((g = i == null ? void 0 : i.attributes) == null ? void 0 : g.min_temp) ?? (a ? 60 : 16), c = ((y = i == null ? void 0 : i.attributes) == null ? void 0 : y.max_temp) ?? (a ? 86 : 30), o = ((w = i == null ? void 0 : i.attributes) == null ? void 0 : w.target_temp_step) ?? 0.5, l = this._getHvacModes(), m = this._getFanModes();
    return this._schedule.renderDialog({
      hass: this.hass,
      entity: i,
      feedback: this._feedback,
      targetEntityId: e,
      title: "Schedule HVAC Action",
      actionLabel: "HVAC Mode",
      actions: l.map((b) => ({
        value: b,
        label: this._formatOptionLabel(b)
      })),
      modeLabel: "Fan Mode",
      modes: m,
      tempLabel: `Temperature (${n})`,
      tempMin: s,
      tempMax: c,
      tempStep: o,
      onSubmit: ({ minutes: b, action: _, mode: $, temperature: C }) => {
        var R;
        if (!e) return;
        const E = _ === "off" ? "Turn off" : this._formatOptionLabel(_), z = !i || Array.isArray((R = i.attributes) == null ? void 0 : R.fan_modes) && i.attributes.fan_modes.length > 0, I = [
          {
            action: "climate.set_hvac_mode",
            target: { entity_id: e },
            data: { hvac_mode: _ }
          }
        ];
        _ !== "off" && !Number.isNaN(C) && I.push({
          action: "climate.set_temperature",
          target: { entity_id: e },
          data: { temperature: C }
        }), _ !== "off" && $ && z && I.push({
          action: "climate.set_fan_mode",
          target: { entity_id: e },
          data: { fan_mode: $ }
        }), this._schedule.scheduleWithBackend({
          hass: this.hass,
          targetEntityId: e,
          aliasName: t,
          notifyService: this._config.schedule_notify_service,
          minutes: b,
          label: E,
          steps: I,
          feedback: this._feedback
        });
      }
    });
  }
};
Ti.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, Ti.styles = [
  Et,
  _e,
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
let vn = Ti;
xt("matte-timer-card", vn);
const ro = [56, 189, 248], co = [245, 158, 11], de = [52, 211, 153], Jt = [96, 165, 250], Ee = [56, 189, 248], lo = 4, ya = 128, wa = 256, xa = ["heat", "cool", "heat_cool", "auto", "dry", "fan_only", "off"], Ci = class Ci extends mt {
  constructor() {
    super(), this._ticker = new te(this), this._feedback = new Pt(this), this._schedule = new be(this), this._optimistic = new ze(this), this._lastEntityRef = null, this._lastHumEntityRef = null, this._clearDraftTimer = null, this._clearHumDraftTimer = null, this._isDragging = !1, this._isDraggingHumidity = !1, this._gesture = new At({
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
    return le((e = this.hass) == null ? void 0 : e.states[((t = this._config) == null ? void 0 : t.entity) ?? ""]);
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
  shouldUpdate(t) {
    var i, n;
    const e = (i = this._config) == null ? void 0 : i.entity;
    return ee(t, this.hass, [
      e,
      e ? oe(e).timerEntityId : void 0,
      (n = this._config) == null ? void 0 : n.humidity_entity
    ]);
  }
  updated(t) {
    var e, i, n;
    if (t.has("hass")) {
      const a = (i = this.hass) == null ? void 0 : i.states[((e = this._config) == null ? void 0 : e.entity) ?? ""];
      this._draftTemp !== null && !this._isDragging && a && a !== this._lastEntityRef && (this._draftTemp = null, this._clearDraftTimer !== null && (window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = null)), this._draftHumidity !== null && !this._isDraggingHumidity && a && a !== this._lastHumEntityRef && (this._draftHumidity = null, this._clearHumDraftTimer !== null && (window.clearTimeout(this._clearHumDraftTimer), this._clearHumDraftTimer = null));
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
                options: ie,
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
    var n;
    this._isDragging = !1, this._draftTemp = t, this._lastEntityRef = ((n = this.hass) == null ? void 0 : n.states[this._config.entity]) ?? null, this._clearDraftTimer !== null && window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = window.setTimeout(() => {
      this._draftTemp = null, this._clearDraftTimer = null;
    }, 1500), B(this, e);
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
    this._optimistic.run(t, s, this._feedback, () => t ? !i || (e & wa) !== 0 ? this.hass.callService("climate", "turn_on", {}, { entity_id: this._config.entity }) : a ? this.hass.callService(
      "climate",
      "set_hvac_mode",
      { hvac_mode: a },
      { entity_id: this._config.entity }
    ) : this.hass.callService("climate", "turn_on", {}, { entity_id: this._config.entity }) : !i || (e & ya) !== 0 ? this.hass.callService("climate", "turn_off", {}, { entity_id: this._config.entity }) : n.includes("off") ? this.hass.callService(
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
    var Yn, Wn, Zn;
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return Gt(this._config.entity);
    const e = (U) => {
      if (U == null || U === "") return null;
      const vt = Number(U);
      return Number.isFinite(vt) ? vt : null;
    }, i = (Zn = (Wn = (Yn = this.hass) == null ? void 0 : Yn.config) == null ? void 0 : Wn.unit_system) == null ? void 0 : Zn.temperature, n = e(t.attributes.min_temp), a = e(t.attributes.max_temp), s = e(t.attributes.target_temp_step), c = i === "°F" || !i && (a !== null && a > 45 || this._config.max_temp !== void 0 && this._config.max_temp > 45), o = i || (c ? "°F" : "°C"), l = this._config.min_temp ?? (n !== null ? n : c ? 60 : 16), m = this._config.max_temp ?? (a !== null ? a : c ? 86 : 30), h = this._config.step ?? (s !== null && s > 0 ? s : c ? 1 : 0.5), p = m - l > 0 ? m - l : 1, u = t.attributes.temperature, g = u != null && u !== "" && !Number.isNaN(Number(u)), y = t.state === "cool", w = t.state === "dry", b = t.state === "fan_only", _ = t.state === "auto" || t.state === "heat_cool", $ = t.state === "unavailable" || t.state === "unknown", C = t.state === "off" || $, E = $ ? !0 : this._optimistic.value !== null ? !this._optimistic.value : C, z = !E && (this._draftTemp !== null || g), I = this._draftTemp ?? (g ? Number(u) : l), R = Math.min(m, Math.max(l, I)), X = (R - l) / p * 100, A = t.attributes.current_temperature, K = A != null && A !== "" && !Number.isNaN(Number(A)) ? Number(A) : null, O = K !== null ? Math.min(m, Math.max(l, K)) : null, D = O !== null ? (O - l) / p * 100 : null, q = this._config.humidity_entity ? this.hass.states[this._config.humidity_entity] : void 0, Z = q && q.state !== "unavailable" && q.state !== "unknown" && q.state !== "" ? q.state : t.attributes.current_humidity, nt = Z != null && Z !== "" && !Number.isNaN(Number(Z)) ? Math.round(Number(Z)) : null, G = tt(this._config.cold_color, ro), W = tt(this._config.hot_color, co), yt = Y(G), ut = Y(W), pt = Y(de), ht = Y(Jt), M = Y(Ee), j = ke(G, W, X / 100), st = Y(j), dt = D !== null ? ke(G, W, D / 100) : G, rt = Y(dt), et = E ? "var(--mm-icon-color)" : y ? yt : w ? M : b ? ht : _ ? pt : ut, St = E ? "" : Ot(y ? G : w ? Ee : b ? Jt : _ ? de : W, et), $t = E ? "mdi:thermostat" : y ? "mdi:snowflake" : w ? "mdi:water-percent" : b ? "mdi:fan" : _ ? "mdi:autorenew" : "mdi:fire", ft = z ? `width:${Qt(X)};opacity:1;background:linear-gradient(to right, ${yt} 0%, ${st} 100%);` : "width:0%;opacity:0;", Lt = Wa(
      t.attributes.hvac_action || t.state || "off"
    ), ne = {
      heat: {
        id: "heat",
        label: "Heat",
        icon: "mdi:fire",
        col: `color-mix(in srgb, ${ut} 85%, var(--mm-text))`,
        bg: v(W, 0.18),
        bdr: v(W, 0.45),
        glow: v(W, 0.28)
      },
      cool: {
        id: "cool",
        label: "Cool",
        icon: "mdi:snowflake",
        col: `color-mix(in srgb, ${yt} 85%, var(--mm-text))`,
        bg: v(G, 0.18),
        bdr: v(G, 0.45),
        glow: v(G, 0.28)
      },
      heat_cool: {
        id: "heat_cool",
        label: "Auto",
        icon: "mdi:autorenew",
        col: `color-mix(in srgb, ${pt} 85%, var(--mm-text))`,
        bg: v(de, 0.18),
        bdr: v(de, 0.45),
        glow: v(de, 0.28)
      },
      auto: {
        id: "auto",
        label: "Auto",
        icon: "mdi:autorenew",
        col: `color-mix(in srgb, ${pt} 85%, var(--mm-text))`,
        bg: v(de, 0.18),
        bdr: v(de, 0.45),
        glow: v(de, 0.28)
      },
      dry: {
        id: "dry",
        label: "Dry",
        icon: "mdi:water-percent",
        col: `color-mix(in srgb, ${M} 85%, var(--mm-text))`,
        bg: v(Ee, 0.18),
        bdr: v(Ee, 0.45),
        glow: v(Ee, 0.28)
      },
      fan_only: {
        id: "fan_only",
        label: "Fan",
        icon: "mdi:fan",
        col: `color-mix(in srgb, ${ht} 85%, var(--mm-text))`,
        bg: v(Jt, 0.18),
        bdr: v(Jt, 0.45),
        glow: v(Jt, 0.28)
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
      const U = xa.filter((Xi) => Dt.includes(Xi)), vt = Dt.filter((Xi) => !xa.includes(Xi));
      zt = [...U, ...vt];
    } else
      zt = ["heat", "cool", "auto", "fan_only", "off"];
    const jt = zt.map((U) => ne[U] ? ne[U] : {
      id: U,
      label: this._formatOptionLabel(U),
      icon: "mdi:thermostat",
      col: `color-mix(in srgb, ${ht} 85%, var(--mm-text))`,
      bg: v(Jt, 0.18),
      bdr: v(Jt, 0.45),
      glow: v(Jt, 0.28)
    }), Bt = Array.isArray(t.attributes.fan_modes) ? t.attributes.fan_modes : [], _t = t.attributes.fan_mode, it = Bt.length > 0 && !E, gt = Array.isArray(t.attributes.swing_modes) ? t.attributes.swing_modes : [], Yt = t.attributes.swing_mode, ot = this._config.show_swing_modes !== !1 && gt.length > 0 && !E, ae = Array.isArray(t.attributes.swing_horizontal_modes) ? t.attributes.swing_horizontal_modes : [], T = t.attributes.swing_horizontal_mode, ct = this._config.show_swing_modes !== !1 && ae.length > 0 && !E, It = Array.isArray(t.attributes.preset_modes) ? t.attributes.preset_modes : [], S = t.attributes.preset_mode, L = It.length > 0 && !E, V = y ? G : w ? Ee : b ? Jt : _ ? de : W, bt = Y(V), wt = t.attributes.supported_features, Ut = wt != null && wt !== "" && !Number.isNaN(Number(wt)), Ft = Ut ? Number(wt) : 0, Wt = !Ut || (Ft & (ya | wa)) !== 0 || Dt.includes("off"), ve = this._config.show_power === !0 || this._config.show_power !== !1 && Wt, Oe = zt.find((U) => U !== "off") ?? Dt.find((U) => U !== "off"), He = this._optimistic.value === !1 && !C ? "Off" : this._optimistic.value === !0 && C ? Oe ? this._formatOptionLabel(Oe) : "On" : Lt, Ie = !!this._config.show_steppers && z, Ce = e(t.attributes.humidity), me = Ut && (Ft & lo) !== 0 || Ce !== null, ji = this._config.show_target_humidity !== !1 && me && !E, Zt = e(t.attributes.min_humidity) ?? 30, he = e(t.attributes.max_humidity) ?? 99, Vi = e(t.attributes.target_humidity_step), ye = Vi !== null && Vi > 0 ? Vi : 1, us = he - Zt > 0 ? he - Zt : 1, ps = this._draftHumidity ?? (Ce !== null ? Ce : Zt), ue = Math.min(he, Math.max(Zt, ps)), fs = (ue - Zt) / us * 100, Gn = ye < 1 ? ue.toFixed(1) : String(Math.round(ue)), qi = this._config.secondary_info, Xn = He, Le = qt(t, qi, Xn), gs = (qi === "last-changed" || qi === "last-updated") && Le !== Xn, J = !!this._config.read_only, Gi = x(this._config.tap_action) || x(this._config.hold_action) || x(this._config.double_tap_action) || $;
    return d`
      <div class="card ${$ ? "unavailable" : ""} ${J ? "read-only" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${Gi ? "interactive" : ""}"
          role=${Gi ? "button" : f}
          tabindex=${Gi ? "0" : f}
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
      const U = this._config.show_schedule ? this._schedule.renderSubtitleBadge({
        disabled: J || $,
        hass: this.hass,
        targetEntityId: this._config.entity,
        hasPrefix: !!Le,
        onOpen: () => this._openScheduleDialog()
      }) : f;
      return !Le && U === f ? "" : gs || !Le ? d`<div class="sub">${Le}${U}</div>` : d`
                    <div class="sub">
                      <span
                        style="color:${E ? "var(--mm-subtle)" : F(et)};font-weight:600;"
                        >${He}</span
                      >${U}
                    </div>
                  `;
    })()}
          </div>
          ${K !== null || nt !== null || ve || this._config.show_schedule ? d`
                <div class="header-right">
                  ${K !== null || nt !== null ? d`
                        <div class="big-metrics">
                          ${K !== null ? d`<div class="big-temp">${K.toFixed(1)}${o}</div>` : ""}
                          ${nt !== null ? d`
                                <div class="big-humidity" title=${`Humidity: ${nt}%`}>
                                  <ha-icon icon="mdi:water"></ha-icon>
                                  <span>${nt}%</span>
                                </div>
                              ` : ""}
                        </div>
                      ` : ""}
                  ${ve ? d`
                        <button
                          type="button"
                          class="power-btn"
                          ?disabled=${J || $}
                          tabindex=${J ? "-1" : f}
                          aria-label=${E ? "Turn on" : "Turn off"}
                          aria-pressed=${E ? "false" : "true"}
                          style=${E ? "" : `background:${v(V, 0.18)};border-color:${v(V, 0.45)};color:${F(bt)};box-shadow:0 0 10px ${v(V, 0.25)};`}
                          @pointerdown=${(U) => U.stopPropagation()}
                          @pointerup=${(U) => U.stopPropagation()}
                          @contextmenu=${(U) => U.stopPropagation()}
                          @keydown=${(U) => U.stopPropagation()}
                          @click=${(U) => {
      U.stopPropagation(), !J && !$ && this._togglePower(E, Ft, Ut, Dt, Oe);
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

        <div class="slider-wrap ${this._isDragging ? "dragging" : ""} ${z ? "" : "collapsed"}">
          <div class="slider-row">
            ${Ie ? d`
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Decrease temperature"
                    ?disabled=${J || $ || R <= l}
                    tabindex=${J ? "-1" : f}
                    @click=${J ? f : () => this._stepTemp(R, -h, l, m, h)}
                  >
                    <ha-icon icon="mdi:minus"></ha-icon>
                  </button>
                ` : f}
            <div class="slider-main">
              <div
                class="bubble ${z ? "" : "hidden"}"
                style="left:${Qt(X)};color:${F(st)};text-shadow:0 0 10px ${v(j, 0.45)};"
              >
                ${z ? `${h < 1 ? I.toFixed(1) : Math.round(I)}${o}` : ""}
              </div>
              <div class="slider-track-wrap">
                <div class="slider-track">
                  <div class="slider-fill" style=${ft}></div>
                  ${D !== null ? d`
                        <div
                          class="curr-marker"
                          title=${`Current: ${K.toFixed(1)}${o}`}
                          style="left:${Qt(D)};background:${rt};box-shadow:0 0 0 1px ${v(dt, 0.55)}, 0 0 10px ${v(dt, 0.75)};"
                        ></div>
                      ` : ""}
                </div>
                <input
                  type="range"
                  class=${z ? "" : "hidden-thumb"}
                  ?disabled=${!z || J}
                  tabindex=${J ? "-1" : f}
                  min=${l}
                  max=${m}
                  step=${h}
                  .value=${String(R)}
                  aria-label="Target temperature"
                  aria-valuetext=${`${h < 1 ? I.toFixed(1) : Math.round(I)}${o}`}
                  style="--thumb-color:${st};--thumb-glow:${v(j, 0.55)};"
                  @input=${this._onInput}
                  @change=${this._onChange}
                />
              </div>
            </div>
            ${Ie ? d`
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Increase temperature"
                    ?disabled=${J || $ || R >= m}
                    tabindex=${J ? "-1" : f}
                    @click=${J ? f : () => this._stepTemp(R, h, l, m, h)}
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
                ${jt.map((U) => {
      const vt = U.id === "auto" && !zt.includes("heat_cool") ? _ : t.state === U.id;
      return d`
                    <button
                      type="button"
                      class="mode-btn"
                      ?disabled=${J || $}
                      aria-disabled=${J || $ ? "true" : f}
                      aria-pressed=${vt ? "true" : "false"}
                      style=${vt ? `background:${U.bg};border-color:${U.bdr};color:${U.col};box-shadow:0 0 14px ${U.glow};` : ""}
                      @click=${J ? f : () => this._setMode(U.id)}
                    >
                      <ha-icon .icon=${U.icon}></ha-icon>
                      <span>${U.label}</span>
                    </button>
                  `;
    })}
              </div>
            ` : ""}

        ${it ? d`
              <div class="fan-row mm-pill-section" role="group" aria-label="Fan mode">
                <span class="fan-label mm-pill-label">
                  <ha-icon icon="mdi:fan"></ha-icon>
                  <span>Fan</span>
                </span>
                <div class="fan-pills mm-pill-list">
                  ${Bt.map((U) => {
      const vt = _t === U;
      return d`
                      <button
                        type="button"
                        class="fan-pill ${vt ? "active" : ""}"
                        ?disabled=${J || $}
                        aria-disabled=${J || $ ? "true" : f}
                        aria-pressed=${vt ? "true" : "false"}
                        style=${vt ? `background:${v(Jt, 0.18)};border-color:${v(Jt, 0.45)};color:color-mix(in srgb, ${ht} 85%, var(--mm-text));box-shadow:0 0 10px ${v(Jt, 0.25)};` : ""}
                        @click=${J ? f : () => this._setFanMode(U)}
                      >
                        ${this._formatOptionLabel(U)}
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
                  ${gt.map((U) => {
      const vt = Yt === U;
      return d`
                      <button
                        type="button"
                        class="fan-pill ${vt ? "active" : ""}"
                        ?disabled=${J || $}
                        aria-disabled=${J || $ ? "true" : f}
                        aria-pressed=${vt ? "true" : "false"}
                        style=${vt ? `background:${v(V, 0.18)};border-color:${v(V, 0.45)};color:color-mix(in srgb, ${bt} 85%, var(--mm-text));box-shadow:0 0 10px ${v(V, 0.25)};` : ""}
                        @click=${J ? f : () => this._setSwingMode(U)}
                      >
                        ${this._formatOptionLabel(U)}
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
                  ${ae.map((U) => {
      const vt = T === U;
      return d`
                      <button
                        type="button"
                        class="fan-pill ${vt ? "active" : ""}"
                        ?disabled=${J || $}
                        aria-disabled=${J || $ ? "true" : f}
                        aria-pressed=${vt ? "true" : "false"}
                        style=${vt ? `background:${v(V, 0.18)};border-color:${v(V, 0.45)};color:color-mix(in srgb, ${bt} 85%, var(--mm-text));box-shadow:0 0 10px ${v(V, 0.25)};` : ""}
                        @click=${J ? f : () => this._setSwingHorizontalMode(U)}
                      >
                        ${this._formatOptionLabel(U)}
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
                  ${It.map((U) => {
      const vt = S === U;
      return d`
                      <button
                        type="button"
                        class="fan-pill ${vt ? "active" : ""}"
                        ?disabled=${J || $}
                        aria-disabled=${J || $ ? "true" : f}
                        aria-pressed=${vt ? "true" : "false"}
                        style=${vt ? `background:${v(V, 0.18)};border-color:${v(V, 0.45)};color:color-mix(in srgb, ${bt} 85%, var(--mm-text));box-shadow:0 0 10px ${v(V, 0.25)};` : ""}
                        @click=${J ? f : () => this._setPresetMode(U)}
                      >
                        ${this._formatOptionLabel(U)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${ji ? d`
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
                    ?disabled=${J || $ || ue <= Zt}
                    tabindex=${J ? "-1" : f}
                    @click=${J ? f : () => this._stepHumidity(ue, -ye, Zt, he, ye)}
                  >
                    <ha-icon icon="mdi:minus"></ha-icon>
                  </button>
                  <div class="slider-track-wrap">
                    <div class="slider-track">
                      <div
                        class="slider-fill"
                        style="width:${Qt(fs)};opacity:1;background:${yt};"
                      ></div>
                    </div>
                    <input
                      type="range"
                      ?disabled=${J || $}
                      tabindex=${J ? "-1" : f}
                      min=${Zt}
                      max=${he}
                      step=${ye}
                      .value=${String(ue)}
                      aria-label="Target humidity"
                      aria-valuetext=${`${Gn}%`}
                      style="--thumb-color:${yt};--thumb-glow:${v(G, 0.55)};"
                      @input=${this._onHumidityInput}
                      @change=${(U) => this._onHumidityChange(U, Zt, he, ye)}
                    />
                  </div>
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Increase humidity"
                    ?disabled=${J || $ || ue >= he}
                    tabindex=${J ? "-1" : f}
                    @click=${J ? f : () => this._stepHumidity(ue, ye, Zt, he, ye)}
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
      onSubmit: ({ minutes: l, action: m, mode: h, temperature: p }) => {
        const u = this._config.entity, g = m === "off" ? "Turn off" : this._formatOptionLabel(m), y = Array.isArray(t.attributes.fan_modes) && t.attributes.fan_modes.length > 0, w = [
          {
            action: "climate.set_hvac_mode",
            target: { entity_id: u },
            data: { hvac_mode: m }
          }
        ];
        m !== "off" && !Number.isNaN(p) && w.push({
          action: "climate.set_temperature",
          target: { entity_id: u },
          data: { temperature: p }
        }), m !== "off" && h && y && w.push({
          action: "climate.set_fan_mode",
          target: { entity_id: u },
          data: { fan_mode: h }
        }), this._schedule.scheduleWithBackend({
          hass: this.hass,
          targetEntityId: u,
          aliasName: e,
          notifyService: this._config.schedule_notify_service,
          minutes: l,
          label: g,
          steps: w,
          feedback: this._feedback
        });
      }
    });
  }
};
Ci.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftTemp: { state: !0 },
  _draftHumidity: { state: !0 }
}, Ci.styles = [
  Et,
  ai,
  is,
  Te,
  _e,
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
let yn = Ci;
xt("matte-climate-card", yn);
const mo = [56, 189, 248], $a = [245, 158, 11], ho = 8;
function an(r) {
  return r.replace(/_/g, " ").replace(/^\w/, (t) => t.toUpperCase());
}
const Ai = class Ai extends mt {
  constructor() {
    super(), this._ticker = new te(this), this._feedback = new Pt(this), this._schedule = new be(this), this._optimistic = new ze(this), this._lastEntityRef = null, this._clearDraftTimer = null, this._isDragging = !1, this._gesture = new At({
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
    return le((e = this.hass) == null ? void 0 : e.states[((t = this._config) == null ? void 0 : t.entity) ?? ""]);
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
  shouldUpdate(t) {
    var i, n, a, s;
    const e = (i = this._config) == null ? void 0 : i.entity;
    return ee(t, this.hass, [
      e,
      e ? oe(e).timerEntityId : void 0,
      (n = this._config) == null ? void 0 : n.power_entity,
      (a = this._config) == null ? void 0 : a.time_left_entity,
      ...((s = this._config) == null ? void 0 : s.switches) ?? []
    ]);
  }
  updated(t) {
    var e, i, n;
    if (t.has("hass") && this._draftTemp !== null && !this._isDragging) {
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
            selector: { entity: { domain: "switch", multiple: !0 } }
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
                  options: ie,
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
    var n;
    this._isDragging = !1, this._draftTemp = t, this._lastEntityRef = ((n = this.hass) == null ? void 0 : n.states[this._config.entity]) ?? null, this._clearDraftTimer !== null && window.clearTimeout(this._clearDraftTimer), this._clearDraftTimer = window.setTimeout(() => {
      this._draftTemp = null, this._clearDraftTimer = null;
    }, 1500), B(this, e);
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
    var T, ct, It, S;
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return Gt(this._config.entity);
    const e = (L) => {
      if (L == null || L === "") return null;
      const V = Number(L);
      return Number.isFinite(V) ? V : null;
    }, i = (It = (ct = (T = this.hass) == null ? void 0 : T.config) == null ? void 0 : ct.unit_system) == null ? void 0 : It.temperature, n = e(t.attributes.min_temp), a = e(t.attributes.max_temp), s = e(t.attributes.target_temp_step), c = i === "°F" || !i && (a !== null && a > 100 || this._config.max_temp !== void 0 && this._config.max_temp > 100), o = i || (c ? "°F" : "°C"), l = this._config.min_temp ?? (n !== null ? n : c ? 100 : 40), m = this._config.max_temp ?? (a !== null ? a : c ? 165 : 75), h = this._config.step ?? (s !== null && s > 0 ? s : 1), p = t.attributes.temperature, u = p != null && p !== "" && !Number.isNaN(Number(p)), g = t.state === "unavailable" || t.state === "unknown", y = t.state === "off" || g, w = g ? !0 : this._optimistic.value !== null ? !this._optimistic.value : y, b = !w && (this._draftTemp !== null || u), _ = this._draftTemp ?? (u ? Number(p) : l), $ = Math.min(m, Math.max(l, _)), C = m - l || 1, E = ($ - l) / C * 100, z = t.attributes.current_temperature, R = z != null && z !== "" && !Number.isNaN(Number(z)) ? Number(z) : null, X = R !== null ? Math.min(m, Math.max(l, R)) : null, A = X !== null ? (X - l) / C * 100 : null, H = tt(this._config.cold_color, mo), K = tt(this._config.hot_color, $a), O = Y(H);
    Y(K);
    const D = ke(H, K, E / 100), q = Y(D), Z = A !== null ? ke(H, K, A / 100) : null, at = Z !== null ? Y(Z) : "", nt = this._config.accent || "amber", G = k[nt], W = tt(
      G ? G.hex : nt,
      tt(k.amber.hex, $a)
    ), yt = G ? G.hex : Y(W), ut = w ? "" : Ot(W, yt), pt = b ? `width:${Qt(E)};opacity:1;background:linear-gradient(to right, ${O} 0%, ${q} 100%);` : "width:0%;opacity:0;", ht = this._config.power_entity ? this.hass.states[this._config.power_entity] : void 0, M = ht && ht.state !== "unavailable" && ht.state !== "unknown" && ht.state !== "" ? Number(ht.state) : NaN, j = Number.isFinite(M), st = j ? M : 0, dt = w ? t.state === "off" ? "Off" : an(t.state) : "On", rt = Math.round(st), et = j ? st > 10 ? `Heating · ${rt} W` : `${rt} W standby` : !w && t.state !== "on" ? an(t.state) : "", Ht = this._config.time_left_entity ? this.hass.states[this._config.time_left_entity] : void 0, St = Za(Ht), $t = [et, St].filter(Boolean).join(" · "), ft = t.attributes.supported_features, Lt = ft != null && ft !== "" && !Number.isNaN(Number(ft)), ne = Lt ? Number(ft) : 0, Tt = this._config.show_power === !0 || this._config.show_power !== !1 && (!Lt || (ne & ho) !== 0), Dt = Array.isArray(t.attributes.operation_list) ? t.attributes.operation_list : [], zt = t.attributes.operation_mode ?? t.state, jt = this._config.show_modes !== !1 && Dt.length > 0, Bt = !!this._config.show_steppers && b, _t = this._config.secondary_info, it = $t ? `${dt} · ${$t}` : dt, gt = qt(t, _t, it), Yt = (_t === "last-changed" || _t === "last-updated") && gt !== it, ot = !!this._config.read_only, ae = x(this._config.tap_action) || x(this._config.hold_action) || x(this._config.double_tap_action) || g;
    return d`
      <div class="card ${g ? "unavailable" : ""} ${ot ? "read-only" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${ae ? "interactive" : ""}"
          role=${ae ? "button" : f}
          tabindex=${ae ? "0" : f}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointercancel=${this._gesture.onPointerCancel}
          @pointerup=${this._gesture.onPointerUp}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div class="icon-circle" style=${ut}>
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
        hasPrefix: !!gt,
        onOpen: () => {
          const V = Array.isArray(t.attributes.operation_list) ? t.attributes.operation_list : [];
          this._schedule.openDialog({
            minutes: 30,
            action: w ? "turn_on" : "turn_off",
            mode: String(t.attributes.operation_mode || V[0] || ""),
            temperature: u ? Number(p) : $
          });
        }
      }) : f;
      return !gt && L === f ? "" : Yt || !gt ? d`<div class="sub">${gt}${L}</div>` : d`
                    <div class="sub">
                      <span
                        style="color:${w ? "var(--mm-subtle)" : F(k.green.hex)};font-weight:600;"
                        >${dt}</span
                      >${$t ? ` · ${$t}` : ""}${L}
                    </div>
                  `;
    })()}
          </div>
          ${R !== null || Tt || this._config.show_schedule ? d`
                <div class="header-right">
                  ${R !== null ? d`<div class="big-temp">${R.toFixed(1)}${o}</div>` : ""}
                  ${Tt ? d`
                        <button
                          type="button"
                          class="power-btn"
                          ?disabled=${ot || g}
                          tabindex=${ot ? "-1" : f}
                          aria-label=${w ? "Turn on" : "Turn off"}
                          aria-pressed=${w ? "false" : "true"}
                          style=${w ? "" : `background:${v(D, 0.18)};border-color:${v(D, 0.45)};color:${F(q)};box-shadow:0 0 10px ${v(D, 0.25)};`}
                          @pointerdown=${(L) => L.stopPropagation()}
                          @pointerup=${(L) => L.stopPropagation()}
                          @contextmenu=${(L) => L.stopPropagation()}
                          @keydown=${(L) => L.stopPropagation()}
                          @click=${(L) => {
      L.stopPropagation(), !ot && !g && this._togglePower(w);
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
          action: w ? "turn_on" : "turn_off",
          mode: String(t.attributes.operation_mode || L[0] || ""),
          temperature: u ? Number(p) : $
        });
      }
    }) : f}
                </div>
              ` : ""}
        </div>

        <div class="slider-wrap ${this._isDragging ? "dragging" : ""} ${b ? "" : "collapsed"}">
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
                class="bubble ${b ? "" : "hidden"}"
                style="left:${Qt(E)};color:${F(q)};text-shadow:0 0 10px ${v(D, 0.45)};"
              >
                ${b ? `${h < 1 ? _.toFixed(1) : Math.round(_)}${o}` : ""}
              </div>
              <div class="slider-track-wrap">
                <div class="slider-track">
                  <div class="slider-fill" style=${pt}></div>
                  ${A !== null && Z !== null ? d`
                        <div
                          class="curr-marker"
                          title=${`Current: ${R.toFixed(1)}${o}`}
                          style="left:${Qt(A)};background:${at};box-shadow:0 0 8px ${v(Z, 0.75)};"
                        ></div>
                      ` : ""}
                </div>
                <input
                  type="range"
                  class=${b ? "" : "hidden-thumb"}
                  ?disabled=${!b || ot}
                  tabindex=${ot ? "-1" : f}
                  min=${l}
                  max=${m}
                  step=${h}
                  .value=${String($)}
                  aria-label="Target temperature"
                  aria-valuetext=${`${h < 1 ? _.toFixed(1) : Math.round(_)}${o}`}
                  style="--thumb-color:${q};--thumb-glow:${v(D, 0.55)};"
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
      const V = zt === L, wt = L.toLowerCase() === "off" ? "background:color-mix(in srgb, var(--mm-text) 12%, var(--mm-bg-inner));border-color:color-mix(in srgb, var(--mm-text) 28%, transparent);color:var(--mm-text);" : `background:${v(D, 0.18)};border-color:${v(D, 0.45)};color:${F(q)};box-shadow:0 0 10px ${v(D, 0.25)};`;
      return d`
                      <button
                        type="button"
                        class="mode-pill ${V ? "active" : ""}"
                        ?disabled=${ot || g}
                        aria-disabled=${ot ? "true" : f}
                        aria-pressed=${V ? "true" : "false"}
                        style=${V ? wt : ""}
                        @click=${ot ? f : () => this._setOperationMode(L)}
                      >
                        ${an(L)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${(S = this._config.switches) != null && S.length ? d`
              <div class="switches">
                ${this._config.switches.map((L) => {
      const V = this.hass.states[L];
      if (!V) return "";
      const bt = V.state === "unavailable", wt = !bt && V.state === "on", Ut = (V.attributes.friendly_name || L).replace(/^(?:Electric\s+)?Water Heater\s+/i, ""), Ft = () => {
        var Wt;
        (Wt = this._config) != null && Wt.read_only || (bt ? (B(this, "light"), Kt(this, L)) : (B(this, "selection"), this._feedback.run(
          () => this.hass.callService("switch", "toggle", {}, {
            entity_id: L
          })
        )));
      };
      return d`
                    <div
                      class="sw-tile ${wt ? "on" : ""} ${bt ? "unavailable" : ""}"
                      role=${ot ? f : "button"}
                      tabindex=${ot ? f : "0"}
                      aria-pressed=${wt ? "true" : "false"}
                      aria-label=${`${Ut}: ${V.state}`}
                      @click=${ot ? f : Ft}
                      @keydown=${ot ? f : (Wt) => {
        (Wt.key === "Enter" || Wt.key === " ") && (Wt.preventDefault(), Ft());
      }}
                      @contextmenu=${ot ? f : (Wt) => {
        var ve;
        (ve = this._config) != null && ve.read_only || (Wt.preventDefault(), B(this, "light"), Kt(this, L));
      }}
                    >
                      <div class="sw-icon">
                        <ha-icon
                          .icon=${V.attributes.icon || "mdi:toggle-switch"}
                        ></ha-icon>
                      </div>
                      <div class="sw-info">
                        <div class="sw-name">${Ut}</div>
                        <div class="sw-state">${V.state}</div>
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
      onSubmit: ({ minutes: L, action: V, mode: bt, temperature: wt }) => {
        const Ut = V === "turn_off" ? "Turn off" : V === "set_mode" ? `${bt || "Set"} ${wt}${o}` : `Turn on ${wt}${o}`, Ft = [];
        V === "turn_off" ? Ft.push({
          action: "water_heater.turn_off",
          target: { entity_id: this._config.entity }
        }) : (V === "turn_on" && Ft.push({
          action: "water_heater.turn_on",
          target: { entity_id: this._config.entity }
        }), bt && Ft.push({
          action: "water_heater.set_operation_mode",
          target: { entity_id: this._config.entity },
          data: { operation_mode: bt }
        }), Number.isNaN(wt) || Ft.push({
          action: "water_heater.set_temperature",
          target: { entity_id: this._config.entity },
          data: { temperature: wt }
        })), this._schedule.scheduleWithBackend({
          hass: this.hass,
          targetEntityId: this._config.entity,
          aliasName: this._config.name || t.attributes.friendly_name || this._config.entity,
          notifyService: this._config.schedule_notify_service,
          minutes: L,
          label: Ut,
          feedback: this._feedback,
          steps: Ft
        });
      }
    }) : f}
    `;
  }
};
Ai.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftTemp: { state: !0 }
}, Ai.styles = [
  Et,
  ai,
  is,
  Te,
  _e,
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
let wn = Ai;
xt("matte-water-heater-card", wn);
function Ye(r) {
  if (!Array.isArray(r)) return [];
  const t = /* @__PURE__ */ new Set(), e = [];
  for (const i of r) {
    if (typeof i != "string") continue;
    const n = i.trim();
    !n || t.has(n) || (t.add(n), e.push(n));
  }
  return e;
}
function ds(r) {
  if (typeof r == "string") {
    const e = r.trim();
    return e ? { entity: e } : null;
  }
  if (!r || typeof r != "object") return null;
  const t = {};
  return typeof r.entity == "string" && r.entity.trim() && (t.entity = r.entity.trim()), typeof r.name == "string" && r.name.trim() && (t.name = r.name.trim()), typeof r.icon == "string" && r.icon.trim() && (t.icon = r.icon.trim()), r.rgb_color !== void 0 && (t.rgb_color = r.rgb_color), r.color_temp_kelvin !== void 0 && r.color_temp_kelvin !== null && Number.isFinite(Number(r.color_temp_kelvin)) && (t.color_temp_kelvin = Math.round(Number(r.color_temp_kelvin))), r.brightness_pct !== void 0 && r.brightness_pct !== null && Number.isFinite(Number(r.brightness_pct)) && (t.brightness_pct = Math.min(100, Math.max(1, Math.round(Number(r.brightness_pct))))), typeof r.effect == "string" && r.effect.trim() && (t.effect = r.effect.trim()), !t.entity && !t.name && t.rgb_color === void 0 && t.color_temp_kelvin === void 0 && t.brightness_pct === void 0 && !t.effect ? null : t;
}
function uo(r) {
  var a, s, c;
  const t = (a = r.entity) == null ? void 0 : a.trim(), e = (s = r.name) == null ? void 0 : s.trim(), i = (c = r.icon) == null ? void 0 : c.trim();
  if (t && !e && !i && r.rgb_color === void 0 && r.color_temp_kelvin === void 0 && r.brightness_pct === void 0 && !r.effect)
    return t;
  const n = {};
  return t && (n.entity = t), e && (n.name = e), i && (n.icon = i), r.rgb_color !== void 0 && (n.rgb_color = r.rgb_color), r.color_temp_kelvin !== void 0 && (n.color_temp_kelvin = r.color_temp_kelvin), r.brightness_pct !== void 0 && (n.brightness_pct = r.brightness_pct), r.effect && (n.effect = r.effect), n;
}
const po = [2700, 4e3, 5500], fo = /* @__PURE__ */ new Set(["hs", "xy", "rgb", "rgbw", "rgbww"]), go = [
  { label: "Warm", rgb: [255, 196, 120] },
  { label: "Amber", rgb: [245, 158, 11] },
  { label: "Coral", rgb: [248, 113, 113] },
  { label: "Rose", rgb: [244, 114, 182] },
  { label: "Violet", rgb: [167, 139, 250] },
  { label: "Blue", rgb: [96, 165, 250] },
  { label: "Cyan", rgb: [56, 189, 248] },
  { label: "Mint", rgb: [52, 211, 153] }
], Ne = [245, 158, 11], sn = [255, 179, 71], on = [207, 232, 255];
function ka(r, t) {
  return Math.abs(r[0] - t[0]) <= 10 && Math.abs(r[1] - t[1]) <= 10 && Math.abs(r[2] - t[2]) <= 10;
}
const Ei = class Ei extends mt {
  constructor() {
    super(), this._isDragging = !1, this._isDraggingKelvin = !1, this._lastEntityRef = null, this._lastRgbEntityRef = null, this._lastKelvinEntityRef = null, this._lastSceneRef = null, this._clearDraftTimer = null, this._clearRgbDraftTimer = null, this._clearKelvinDraftTimer = null, this._clearSceneTimer = null, this._ticker = new te(this), this._feedback = new Pt(this), this._schedule = new be(this), this._optimistic = new ze(this), this._gesture = new At({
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
    return ee(t, this.hass, [
      e,
      e ? oe(e).timerEntityId : void 0,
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
    const t = !!((i = this._config) != null && i.scene_entity) && Ye((n = this._config) == null ? void 0 : n.pinned_scenes).length > 0 || Array.isArray((a = this._config) == null ? void 0 : a.presets) && this._config.presets.length > 0;
    return ((s = this._config) == null ? void 0 : s.dimmable) === !1 && ((c = this._config) == null ? void 0 : c.color_support) === !1 && ((o = this._config) == null ? void 0 : o.color_temp) === !1 && !t && !((l = this._config) != null && l.show_effects) ? 1 : 3;
  }
  getGridOptions() {
    var i, n, a, s, c, o, l;
    const t = !!((i = this._config) != null && i.scene_entity) && Ye((n = this._config) == null ? void 0 : n.pinned_scenes).length > 0 || Array.isArray((a = this._config) == null ? void 0 : a.presets) && this._config.presets.length > 0;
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
      const o = tt(t.rgb_color, Ne);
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
    this._draftRgb = tt(i, e);
  }
  _onColorChange(t, e) {
    const i = t.target.value, n = tt(i, e);
    this._setRgbColor(n);
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return Gt(this._config.entity);
    const e = t.state === "on", i = t.state === "unavailable" || t.state === "unknown", n = i ? !1 : this._optimistic.value ?? e, a = this._config.show_power !== !1, s = Array.isArray(t.attributes.supported_color_modes) ? t.attributes.supported_color_modes.map((S) => String(S).toLowerCase()) : [], c = s.length > 0, o = this._config.dimmable !== void 0 ? !!this._config.dimmable : c ? s.some((S) => S !== "onoff" && S !== "unknown") : !0, l = this._config.color_support !== void 0 ? !!this._config.color_support : c ? s.some((S) => fo.has(S)) : !1, m = this._config.color_temp !== void 0 ? !!this._config.color_temp : c ? s.includes("color_temp") : !1, h = l && m, p = h ? this._modeTab ?? (t.attributes.color_mode === "color_temp" ? "white" : "color") : m ? "white" : "color", u = k[this._config.accent || "amber"] || k.amber, g = tt(u.hex, Ne), y = t.attributes.rgb_color, b = n && Array.isArray(y) && y.length >= 3 && !y.slice(0, 3).some((S) => Number.isNaN(Number(S))) ? tt(y, g) : null, _ = this._draftRgb ?? b ?? g, $ = Y(_), C = t.attributes.brightness, E = C != null && C !== "" && !Number.isNaN(Number(C)), z = E ? Math.min(100, Math.max(0, Math.round(Number(C) / 255 * 100))) : n ? 100 : 0, I = Math.min(100, Math.max(0, this._draftPct ?? z)), R = Number(t.attributes.min_color_temp_kelvin ?? 2e3), X = Number(t.attributes.max_color_temp_kelvin ?? 6500), A = !Number.isNaN(R) && R > 0 ? R : 2e3, H = !Number.isNaN(X) && X > A ? X : Math.max(A + 500, 6500), K = t.attributes.color_temp_kelvin, O = K != null && K !== "" && !Number.isNaN(Number(K)), D = O ? Math.min(H, Math.max(A, Math.round(Number(K)))) : Math.round((A + H) / 2), q = Math.min(H, Math.max(A, Math.round(this._draftKelvin ?? D))), Z = H > A ? Math.min(100, Math.max(0, (q - A) / (H - A) * 100)) : 0, at = ke(sn, on, Z / 100), nt = Y(at), G = !i && (n || this._draftPct !== null), W = !i && (n || this._draftKelvin !== null), yt = n || this._draftRgb !== null, ut = yt ? Ot(_, $) : "", pt = G ? `width:${Qt(I)};opacity:1;background:linear-gradient(to right, ${v(_, 0.65)} 0%, ${$} 100%);box-shadow:0 0 12px ${v(_, 0.55)}, 0 0 24px ${v(_, 0.28)};` : "width:0%;opacity:0;box-shadow:none;", ht = W ? `width:${Qt(Z)};opacity:1;background:linear-gradient(to right, #FFB347 0%, ${nt} 100%);box-shadow:0 0 12px ${v(at, 0.55)}, 0 0 24px ${v(at, 0.28)};` : "width:0%;opacity:0;box-shadow:none;", M = W ? "background:linear-gradient(to right, rgba(255, 179, 71, 0.22), rgba(207, 232, 255, 0.22));" : "", j = this._config.name || t.attributes.friendly_name || this._config.entity, st = this._config.icon || t.attributes.icon || "mdi:lightbulb", dt = i ? t.state : n ? o && E ? `On · ${I}%` : "On" : "Off", rt = this._config.secondary_info, et = qt(t, rt, dt), Ht = rt === "last-changed" || rt === "last-updated", St = this._config.show_effects && Array.isArray(t.attributes.effect_list) ? t.attributes.effect_list.filter((S) => typeof S == "string" && S.trim() !== "") : [], $t = t.attributes.effect, ft = po.filter((S) => S >= A && S <= H), Lt = typeof this._config.scene_entity == "string" && this._config.scene_entity.trim() ? this._config.scene_entity.trim() : "", ne = Lt ? Ye(this._config.pinned_scenes) : [], Tt = Lt ? this.hass.states[Lt] : void 0, Dt = !Tt || Tt.state === "unavailable" || Tt.state === "unknown", zt = this._draftScene ?? (Tt == null ? void 0 : Tt.state) ?? "", jt = Array.isArray(this._config.presets) ? this._config.presets.map(ds).filter((S) => !!S) : [], Bt = ne.length > 0 || jt.length > 0, _t = !!this._config.collapse_when_off && !n && this._draftPct === null && this._draftRgb === null && this._draftKelvin === null, it = _t || !o && !l && !m && !Bt && St.length === 0, gt = !_t && o, Yt = !_t && h, ot = !_t && l && (!h || p === "color"), ae = !_t && m && (!h || p === "white"), T = !_t && Bt, ct = !_t && St.length > 0, It = x(this._effectiveTapAction()) || x(this._config.hold_action) || x(this._config.double_tap_action);
    return d`
      <div
        class="card ${it ? "compact" : ""} ${i ? "unavailable" : ""} ${this._feedback.stateClass}"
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
          <div class="icon-circle" style=${ut}>
            <ha-icon .icon=${st}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${j}</div>
            ${(() => {
      const S = this._config.show_schedule ? this._schedule.renderSubtitleBadge({
        disabled: i,
        hass: this.hass,
        targetEntityId: this._config.entity,
        hasPrefix: !!et,
        onOpen: () => this._schedule.openDialog({
          minutes: 30,
          action: n ? "turn_off" : "turn_on",
          level: I > 0 ? I : 100
        })
      }) : f;
      return et || S !== f ? d`<div
                    class="sub"
                    style=${`${n ? `color:${F($)};` : ""}${Ht ? "text-transform:none;" : ""}`}
                  >
                    ${et}${S}
                  </div>` : "";
    })()}
          </div>
          ${o && G || a || this._config.show_schedule ? d`
                <div class="header-right">
                  ${o && G ? d`<div class="right-pct" style="color:${F($)};">
                        ${I}%
                      </div>` : f}
                  ${a ? d`
                        <button
                          type="button"
                          class="power-btn"
                          ?disabled=${i}
                          aria-label=${n ? "Turn off" : "Turn on"}
                          aria-pressed=${n ? "true" : "false"}
                          style=${n ? `background:${v(_, 0.18)};border-color:${v(_, 0.45)};color:${F($)};box-shadow:0 0 10px ${v(_, 0.25)};` : ""}
                          @pointerdown=${(S) => S.stopPropagation()}
                          @pointerup=${(S) => S.stopPropagation()}
                          @contextmenu=${(S) => S.stopPropagation()}
                          @keydown=${(S) => S.stopPropagation()}
                          @click=${(S) => {
      S.stopPropagation(), i || this._togglePower(n);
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
        level: I > 0 ? I : 100
      })
    }) : f}
                </div>
              ` : f}
        </div>

        ${gt ? d`
              <div class="slider-wrap ${this._isDragging ? "dragging" : ""}">
                <div
                  class="mm-drag-bubble ${this._isDragging && G ? "" : "hidden"}"
                  style="${ti(I)}color:${F($)};--mm-bubble-border:${v(_, 0.48)};--mm-bubble-glow:0 0 12px ${v(_, 0.22)};"
                >
                  ${this._isDragging && G ? `${I}%` : ""}
                </div>
                <div class="slider-track-wrap">
                  <div class="slider-track">
                    <div class="slider-fill" style=${pt}></div>
                  </div>
                  <input
                    type="range"
                    class=${G ? "" : "hidden-thumb"}
                    ?disabled=${i}
                    min="0"
                    max="100"
                    step="1"
                    .value=${String(I)}
                    aria-label="Brightness"
                    aria-valuetext=${`${I}%`}
                    style="--thumb-color:${$};--thumb-glow:${v(_, 0.55)};"
                    @input=${this._onBrightnessInput}
                    @change=${this._onBrightnessChange}
                  />
                </div>
              </div>
            ` : ""}
        ${Yt ? d`
              <div class="mode-toggle" role="tablist" aria-label="Light mode">
                <button
                  type="button"
                  role="tab"
                  ?disabled=${i}
                  tabindex=${i ? "-1" : f}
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
                  tabindex=${i ? "-1" : f}
                  aria-selected=${p === "white" ? "true" : "false"}
                  class="mode-btn ${p === "white" ? "active" : ""}"
                  @click=${() => this._setModeTab("white")}
                >
                  White
                </button>
              </div>
            ` : ""}
        ${ot ? d`
              <div class="color-row">
                <div class="swatches">
                  ${go.map((S) => {
      const L = Y(S.rgb), bt = n && b !== null && ka(b, S.rgb) ? `background:${L};border-color:${L};transform:scale(1.1);box-shadow:0 0 0 2px var(--mm-bg), 0 0 0 3.5px ${L}, 0 0 12px ${v(S.rgb, 0.45)};` : `background:${L};`;
      return d`
                      <button
                        type="button"
                        class="swatch"
                        ?disabled=${i}
                        tabindex=${i ? "-1" : f}
                        style=${bt}
                        title=${S.label}
                        aria-label=${S.label}
                        @click=${() => this._setRgbColor(S.rgb)}
                      ></button>
                    `;
    })}
                </div>
                <label
                  class="color-picker-wrap"
                  title="Custom color"
                  style=${yt && b ? `border-color:${v(_, 0.6)};box-shadow:0 0 10px ${v(_, 0.3)};color:${$};` : ""}
                >
                  <ha-icon icon="mdi:palette"></ha-icon>
                  <input
                    type="color"
                    ?disabled=${i}
                    tabindex=${i ? "-1" : f}
                    aria-label="Custom color"
                    .value=${$}
                    @input=${(S) => this._onColorInput(S, _)}
                    @change=${(S) => this._onColorChange(S, _)}
                  />
                </label>
              </div>
            ` : ""}
        ${ae ? d`
              <div class="kelvin-panel">
                <div class="slider-wrap ${this._isDraggingKelvin ? "dragging" : ""}">
                  <div
                    class="mm-drag-bubble ${this._isDraggingKelvin && W ? "" : "hidden"}"
                    style="${ti(Z)}color:${F(nt)};--mm-bubble-border:${v(at, 0.48)};--mm-bubble-glow:0 0 12px ${v(at, 0.22)};"
                  >
                    ${this._isDraggingKelvin && W ? `${q}K` : ""}
                  </div>
                  <div class="slider-track-wrap">
                    <div class="slider-track" style=${M}>
                      <div class="slider-fill" style=${ht}></div>
                    </div>
                    <input
                      type="range"
                      class=${W ? "" : "hidden-thumb"}
                      ?disabled=${i}
                      min=${String(A)}
                      max=${String(H)}
                      step="1"
                      .value=${String(q)}
                      aria-label="Color temperature"
                      aria-valuetext=${`${q}K`}
                      style="--thumb-color:${nt};--thumb-glow:${v(at, 0.55)};"
                      @input=${this._onKelvinInput}
                      @change=${(S) => this._onKelvinChange(S, A, H)}
                    />
                  </div>
                </div>
                ${ft.length > 0 ? d`
                      <div class="kelvin-presets" role="group" aria-label="Kelvin presets">
                        ${ft.map((S) => {
      const L = H > A ? (S - A) / (H - A) : 0, V = ke(sn, on, L), bt = Y(V), wt = (n || this._draftKelvin !== null) && (O || this._draftKelvin !== null) && Math.abs(q - S) <= 100 && (!l || t.attributes.color_mode === "color_temp" || this._draftKelvin !== null);
      return d`
                            <button
                              type="button"
                              class="chip-btn"
                              ?disabled=${i}
                              tabindex=${i ? "-1" : f}
                              aria-pressed=${wt ? "true" : "false"}
                              style=${wt ? `background:${v(V, 0.18)};border-color:${v(V, 0.48)};color:${F(bt)};box-shadow:0 0 10px ${v(V, 0.25)};` : ""}
                              @click=${() => this._setKelvin(S)}
                            >
                              ${S}K
                            </button>
                          `;
    })}
                      </div>
                    ` : f}
              </div>
            ` : ""}
        ${T ? d`
              <div class="presets-row mm-pill-section" role="group" aria-label="Presets and scenes">
                <span class="presets-label mm-pill-label">
                  <ha-icon .icon=${"mdi:palette-outline"}></ha-icon>
                  <span>Presets</span>
                </span>
                <div class="presets-pills mm-pill-list">
                  ${ne.map((S) => {
      const L = n && zt === S;
      return d`
                      <button
                        type="button"
                        class="chip-btn preset-pill"
                        ?disabled=${i || Dt}
                        tabindex=${i || Dt ? "-1" : f}
                        aria-pressed=${L ? "true" : "false"}
                        style=${L ? `background:${v(_, 0.18)};border-color:${v(_, 0.48)};color:${F($)};box-shadow:0 0 10px ${v(_, 0.25)};` : ""}
                        @click=${() => this._selectSceneOption(Lt, S)}
                      >
                        <span>${S}</span>
                      </button>
                    `;
    })}
                  ${jt.map((S) => {
      var Ie, Ce;
      if (S.entity) {
        const me = this.hass.states[S.entity], ji = S.name || ((Ie = me == null ? void 0 : me.attributes) == null ? void 0 : Ie.friendly_name) || S.entity, Zt = S.icon || ((Ce = me == null ? void 0 : me.attributes) == null ? void 0 : Ce.icon) || "mdi:palette-outline";
        return d`
                        <button
                          type="button"
                          class="chip-btn preset-pill"
                          ?disabled=${i}
                          tabindex=${i ? "-1" : f}
                          @click=${() => this._activatePreset(S)}
                        >
                          <ha-icon .icon=${Zt}></ha-icon>
                          <span>${ji}</span>
                        </button>
                      `;
      }
      const L = S.rgb_color !== void 0, V = L ? tt(S.rgb_color, Ne) : S.color_temp_kelvin !== void 0 ? ke(
        sn,
        on,
        H > A ? Math.min(1, Math.max(0, (S.color_temp_kelvin - A) / (H - A))) : 0.5
      ) : _, bt = Y(V), wt = S.name || (S.color_temp_kelvin !== void 0 ? `${S.color_temp_kelvin}K` : S.brightness_pct !== void 0 ? `${S.brightness_pct}%` : "Preset"), Ut = L || S.color_temp_kelvin !== void 0 || S.brightness_pct !== void 0 || !!S.effect, Ft = !L || b !== null && ka(this._draftRgb ?? b, V), Wt = S.color_temp_kelvin === void 0 || (O || this._draftKelvin !== null) && Math.abs(q - S.color_temp_kelvin) <= 100 && (!l || t.attributes.color_mode === "color_temp" || this._draftKelvin !== null), ve = S.brightness_pct === void 0 || (E || this._draftPct !== null) && Math.abs(I - S.brightness_pct) <= 3, Oe = !S.effect || $t === S.effect, He = n && Ut && Ft && Wt && ve && Oe;
      return d`
                      <button
                        type="button"
                        class="chip-btn preset-pill"
                        ?disabled=${i}
                        tabindex=${i ? "-1" : f}
                        aria-pressed=${He ? "true" : "false"}
                        style=${He ? `background:${v(V, 0.18)};border-color:${v(V, 0.48)};color:${F(bt)};box-shadow:0 0 10px ${v(V, 0.25)};` : ""}
                        @click=${() => this._activatePreset(S)}
                      >
                        ${S.icon ? d`<ha-icon .icon=${S.icon}></ha-icon>` : L || S.color_temp_kelvin !== void 0 ? d`<span
                                class="preset-dot"
                                style="background:${bt};box-shadow:0 0 6px ${v(V, 0.5)};"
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
                  ${St.map((S) => {
      const L = n && $t === S;
      return d`
                      <button
                        type="button"
                        class="chip-btn"
                        ?disabled=${i}
                        tabindex=${i ? "-1" : f}
                        aria-pressed=${L ? "true" : "false"}
                        style=${L ? `background:${v(_, 0.18)};border-color:${v(_, 0.48)};color:${F($)};box-shadow:0 0 10px ${v(_, 0.25)};` : ""}
                        @click=${() => this._setEffect(S)}
                      >
                        ${S}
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
      title: `Schedule ${j}`,
      actions: [
        { value: "turn_off", label: "Turn Off" },
        { value: "turn_on", label: "Turn On" }
      ],
      levelLabel: o ? "Brightness (%)" : void 0,
      levelMin: 1,
      levelMax: 100,
      levelStep: 1,
      showLevelForActions: ["turn_on"],
      onSubmit: ({ minutes: S, action: L, level: V }) => {
        const bt = this._config.entity.split(".")[0] === "scene" ? "scene" : "light", wt = L === "turn_on" ? o ? `On ${Math.round(V)}%` : "Turn on" : "Turn off", Ut = {};
        L === "turn_on" && bt === "light" && o && V > 0 && (Ut.brightness_pct = Math.min(100, Math.max(1, Math.round(V)))), this._schedule.scheduleWithBackend({
          hass: this.hass,
          targetEntityId: this._config.entity,
          aliasName: j,
          notifyService: this._config.schedule_notify_service,
          minutes: S,
          label: wt,
          feedback: this._feedback,
          steps: [
            {
              action: `${bt}.${L === "turn_off" ? "turn_off" : "turn_on"}`,
              target: { entity_id: this._config.entity },
              ...Object.keys(Ut).length > 0 ? { data: Ut } : {}
            }
          ]
        });
      }
    }) : f}
    `;
  }
};
Ei.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftPct: { state: !0 },
  _draftRgb: { state: !0 },
  _draftKelvin: { state: !0 },
  _draftScene: { state: !0 },
  _modeTab: { state: !0 }
}, Ei.styles = [
  Et,
  ai,
  Te,
  _e,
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
let xn = Ei;
const Sa = [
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
], Ta = [
  "accent",
  "secondary_info",
  "tap_action",
  "hold_action",
  "double_tap_action"
], _o = [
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
], bo = [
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
            options: ie,
            mode: "dropdown"
          }
        }
      }
    )
  ]),
  Rt()
], vo = [
  {
    name: "scene_entity",
    selector: { entity: { domain: "select" } }
  }
], yo = [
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
], Ca = [
  {
    name: "entity",
    required: !0,
    selector: { entity: { domain: ["scene", "script"] } }
  },
  P(
    { name: "name", selector: { text: {} } },
    { name: "icon", selector: { icon: {} } }
  )
], Fe = Mt({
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
}), Ke = Nt({
  dimmable: "Auto-detected from supported_color_modes if omitted.",
  color_support: "Auto-detected from supported_color_modes if omitted.",
  color_temp: "Auto-detected from supported_color_modes if omitted.",
  collapse_when_off: "Hides sliders, swatches, presets, and effects when off.",
  show_effects: "Shown when the light exposes an effect_list.",
  scene_entity: "Optional companion select.* entity (e.g. Govee scenes) to pin favorites."
}), Pi = class Pi extends mt {
  constructor() {
    super(), this._presetsExpanded = !1, this._sceneFilter = "", this._pendingScenes = [];
  }
  setConfig(t) {
    this._config = { ...t };
  }
  _emitConfig(t) {
    this._config = t, vi(this, t);
  }
  _getSavedPresets() {
    var t;
    return (((t = this._config) == null ? void 0 : t.presets) ?? []).map(ds).filter((e) => !!e);
  }
  _emitPresets(t) {
    const e = { ...this._config };
    t.length === 0 ? delete e.presets : e.presets = t.map(uo), this._emitConfig(e);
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
    const e = Ye((s = this._config) == null ? void 0 : s.pinned_scenes), n = e.includes(t) ? e.filter((c) => c !== t) : [...e, t], a = { ...this._config };
    n.length === 0 ? delete a.pinned_scenes : a.pinned_scenes = n, this._emitConfig(a);
  }
  _clearPinnedScenes() {
    const t = { ...this._config };
    delete t.pinned_scenes, this._emitConfig(t);
  }
  _onMoodPresetChanged(t, e) {
    var u;
    e.stopPropagation();
    const i = this._getSavedPresets(), n = i[t];
    if (!n) return;
    const a = ((u = e.detail) == null ? void 0 : u.value) ?? {}, s = {};
    typeof a.name == "string" && a.name.trim() && (s.name = a.name.trim()), typeof a.icon == "string" && a.icon.trim() && (s.icon = a.icon.trim());
    const c = n.rgb_color !== void 0 ? tt(n.rgb_color, Ne) : null, o = Array.isArray(a.rgb_color) && a.rgb_color.length >= 3 ? tt(a.rgb_color, Ne) : null, m = a.color_temp_kelvin !== void 0 && a.color_temp_kelvin !== null && a.color_temp_kelvin !== "" && Number.isFinite(Number(a.color_temp_kelvin)) ? Math.round(Number(a.color_temp_kelvin)) : void 0, h = o !== null && JSON.stringify(o) !== JSON.stringify(c), p = m !== void 0 && m !== n.color_temp_kelvin;
    h && o ? s.rgb_color = o : p && m !== void 0 ? s.color_temp_kelvin = m : o !== null ? s.rgb_color = o : m !== void 0 && (s.color_temp_kelvin = m), a.brightness_pct !== void 0 && a.brightness_pct !== null && a.brightness_pct !== "" && Number.isFinite(Number(a.brightness_pct)) && (s.brightness_pct = Math.min(100, Math.max(1, Math.round(Number(a.brightness_pct))))), n.effect && (s.effect = n.effect), i[t] = s, this._emitPresets(i);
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
    var m, h, p;
    if (!this.hass || !this._config) return d``;
    const t = this._getSavedPresets(), e = ((m = this._config.scene_entity) == null ? void 0 : m.trim()) ?? "", i = e ? Ye(this._config.pinned_scenes) : [], n = i.length + t.length, a = e ? (p = (h = this.hass.states[e]) == null ? void 0 : h.attributes) == null ? void 0 : p.options : void 0, s = Array.isArray(a) ? a.map((u) => String(u)) : [], c = Array.from(/* @__PURE__ */ new Set([...s, ...i])), o = this._sceneFilter.trim().toLowerCase(), l = o ? c.filter((u) => u.toLowerCase().includes(o)) : c;
    return d`
      <div class="editor">
        <ha-form
          .hass=${this.hass}
          .data=${this._pickFormData(Sa)}
          .schema=${_o}
          .computeLabel=${Fe}
          .computeHelper=${Ke}
          @value-changed=${(u) => this._handleSectionChanged(Sa, u)}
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
                    .schema=${vo}
                    .computeLabel=${Fe}
                    .computeHelper=${Ke}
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
                                  @input=${(u) => {
      this._sceneFilter = u.target.value;
    }}
                                />
                              ` : f}
                          ${l.length > 0 ? d`
                                <div class="pin-grid" role="group" aria-label="Pin scenes">
                                  ${l.map((u) => {
      const g = i.includes(u);
      return d`
                                      <button
                                        type="button"
                                        class="pin-chip ${g ? "pinned" : ""}"
                                        aria-pressed=${g ? "true" : "false"}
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

                  ${t.map(
      (u, g) => d`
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
        ...u.rgb_color !== void 0 ? { rgb_color: tt(u.rgb_color, Ne) } : {},
        ...u.color_temp_kelvin !== void 0 ? { color_temp_kelvin: u.color_temp_kelvin } : {},
        ...u.brightness_pct !== void 0 ? { brightness_pct: u.brightness_pct } : {}
      }}
                          .schema=${u.entity !== void 0 ? Ca : yo}
                          .computeLabel=${Fe}
                          .computeHelper=${Ke}
                          @value-changed=${(y) => u.entity !== void 0 ? this._onHaScenePresetChanged(g, y) : this._onMoodPresetChanged(g, y)}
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
      (u, g) => d`
                      <div class="preset-row">
                        <ha-form
                          class="preset-form"
                          .hass=${this.hass}
                          .data=${{
        entity: u.entity ?? "",
        name: u.name ?? "",
        icon: u.icon ?? ""
      }}
                          .schema=${Ca}
                          .computeLabel=${Fe}
                          .computeHelper=${Ke}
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
          .data=${this._pickFormData(Ta)}
          .schema=${bo}
          .computeLabel=${Fe}
          .computeHelper=${Ke}
          @value-changed=${(u) => this._handleSectionChanged(Ta, u)}
        ></ha-form>
      </div>
    `;
  }
};
Pi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _presetsExpanded: { state: !0 },
  _sceneFilter: { state: !0 },
  _pendingScenes: { state: !0 }
}, Pi.styles = lt`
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
let $n = Pi;
xt("matte-light-card-editor", $n);
xt("matte-light-card", xn);
const Mi = class Mi extends mt {
  constructor() {
    super(...arguments), this._ticker = new te(this), this._feedback = new Pt(this), this._gestures = new At({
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
                options: ie,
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
    var A, H, K;
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.progress_entity];
    if (!t) return Gt(this._config.progress_entity);
    const e = this._config.running_entity ? this.hass.states[this._config.running_entity] : void 0, i = !t || t.state === "unavailable" || (e ? e.state === "unavailable" : !1), n = !i && (this._config.running_entity ? (e == null ? void 0 : e.state) === "on" : !!this._config.always_show_bar), a = !i && (n || !!this._config.always_show_bar), s = (O) => {
      if (!O) return !1;
      const D = O.trim().toLowerCase();
      return D !== "" && D !== "unavailable" && D !== "unknown";
    }, c = Number(t == null ? void 0 : t.state), o = Number.isNaN(c) ? 0 : Math.min(100, Math.max(0, Math.round(c))), l = this._config.phase_entity ? (A = this.hass.states[this._config.phase_entity]) == null ? void 0 : A.state : void 0, m = s(l) ? l : "Running", h = this._config.time_left_entity ? this.hass.states[this._config.time_left_entity] : void 0, p = Za(h), u = p ? /^\d+(?:h(?:\s+\d+min)?|min)$/.test(p) ? `${p} left` : p : "", g = k[this._config.accent || "blue"] || k.blue, y = i ? null : ni(
      t,
      this._config.thresholds,
      !!this._config.auto_color
    ), w = y ? { hex: y.hex, bg: y.bg, border: y.border } : g, b = this._config.idle_text_entity ? this.hass.states[this._config.idle_text_entity] : void 0, _ = !!(b && s(b.state)), $ = ((H = b == null ? void 0 : b.attributes) == null ? void 0 : H.unit_of_measurement) || "", C = i ? "Unavailable" : n ? `${m}${u ? ` · ${u}` : ""}` : "Idle · Off", E = this._config.secondary_info, z = qt(
      t,
      E,
      C
    ), I = (!E || E === "state") && !i && n, R = x(this._config.tap_action) || x(this._config.hold_action) || x(this._config.double_tap_action) || i, X = F(w.hex);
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
            style=${a ? Ot(tt(w.hex, [96, 165, 250]), w.hex) : ""}
          >
            <ha-icon
              .icon=${this._config.icon || "mdi:washing-machine"}
            ></ha-icon>
          </div>
          <div class="info">
            <div class="name" title=${this._config.name}>${this._config.name}</div>
            ${z ? d`<div class="sub">
                  ${I ? d`<span style="color:${X};font-weight:500;"
                          >${m}</span
                        >${u ? ` · ${u}` : ""}` : z}
                </div>` : ""}
          </div>
          ${a ? d`<div class="pct" style="color:${X};">${o}%</div>` : ""}
        </div>

        ${a ? d`
              <div class="track">
                <div
                  class="fill"
                  style="width:${o}%;background:${w.hex};box-shadow:0 0 12px color-mix(in srgb, ${w.hex} 65%, transparent), 0 0 22px ${w.bg};"
                ></div>
              </div>
            ` : !i && _ && b ? d`<div class="idle-note">
                ${this._config.idle_prefix || ""}${b.state}${$ ? ` ${$}` : ""}
              </div>` : ""}
        ${(K = this._config.pills) != null && K.length ? d`
              <div class="pills">
                ${this._config.pills.map((O) => {
      const D = this.hass.states[O];
      if (!D) return "";
      const q = D.state === "unavailable", Z = O.startsWith("switch."), at = !q && D.state === "on", nt = (D.attributes.friendly_name || O).replace(
        /^Samsung (Dryer|Washer)\s+/i,
        ""
      ), G = () => {
        B(this, "light"), !q && Z ? this._feedback.run(
          () => this.hass.callService("switch", "toggle", {}, { entity_id: O })
        ) : Kt(this, O);
      };
      return d`
                    <div
                      class="pill ${at ? "on" : ""} ${q ? "unavailable" : ""}"
                      role="button"
                      tabindex="0"
                      aria-pressed=${Z ? at ? "true" : "false" : f}
                      @click=${G}
                      @keydown=${(W) => {
        (W.key === "Enter" || W.key === " ") && (W.preventDefault(), G());
      }}
                    >
                      ${Z ? `${nt}: ${q ? "Unavailable" : at ? "On" : "Off"}` : nt}
                    </div>
                  `;
    })}
              </div>
            ` : ""}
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
let kn = Mi;
xt("matte-appliance-card", kn);
const wo = [245, 158, 11], xo = [96, 165, 250], ci = 48, li = 300, je = 72, $o = [
  { label: "6h", hours: 6 },
  { label: "24h", hours: 24 },
  { label: "72h", hours: 72 },
  { label: "7d", hours: 168 }
];
function ko(r) {
  return r >= 168 && r % 24 === 0 ? `${Math.round(r / 24)}d ago` : `${r}h ago`;
}
function So(r, t) {
  const e = new Date(r), i = String(e.getHours()).padStart(2, "0"), n = String(e.getMinutes()).padStart(2, "0");
  return t > 24 ? `${e.toLocaleDateString(void 0, { weekday: "short" })} ${i}:${n}` : `${i}:${n}`;
}
const Ni = class Ni extends mt {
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
    return ee(t, this.hass, [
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
    var w, b;
    if (!e) return [];
    const a = [];
    for (const _ of t ?? []) {
      const $ = Number(_.s ?? _.state);
      if (Number.isNaN($)) continue;
      const C = _.lu ?? _.lc ?? _.last_updated ?? _.last_changed;
      let E = null;
      if (typeof C == "number" && Number.isFinite(C))
        E = C < 1e12 ? C * 1e3 : C;
      else if (typeof C == "string") {
        const z = Date.parse(C);
        Number.isNaN(z) || (E = z);
      }
      a.push({ t: E, v: $ });
    }
    const s = [], c = Math.max(1, n - i);
    a.forEach((_, $) => {
      const C = a.length > 1 ? i + $ / (a.length - 1) * c : i, E = Math.min(n, Math.max(i, _.t ?? C));
      s.push({ t: E, v: _.v });
    }), s.sort((_, $) => _.t - $.t);
    const o = (b = (w = this.hass) == null ? void 0 : w.states) == null ? void 0 : b[e], l = o && o.state !== "unavailable" && o.state !== "unknown" && o.state !== "" ? Number(o.state) : NaN, m = Number.isNaN(l) ? s.length > 0 ? s[s.length - 1].v : NaN : l;
    if (Number.isNaN(m) || (s.length === 0 ? s.push({ t: i, v: m }, { t: n, v: m }) : s[s.length - 1].t < n ? s.push({ t: n, v: m }) : s[s.length - 1] = { t: n, v: m }), s.length === 1 && (s.unshift({ t: i, v: s[0].v }), s[1].t < n && s.push({ t: n, v: s[1].v })), s.length <= ci) return s;
    const h = s[0].t, p = s[s.length - 1].t, u = Math.max(1, p - h), g = [];
    let y = 0;
    for (let _ = 0; _ < ci; _++) {
      const $ = _ === 0 ? h : _ === ci - 1 ? p : h + _ / (ci - 1) * u;
      for (; y < s.length - 2 && s[y + 1].t <= $; )
        y += 1;
      const C = s[y], E = s[y + 1];
      if (!E || E.t <= C.t || $ <= C.t)
        g.push({ t: $, v: C.v });
      else if ($ >= E.t)
        g.push({ t: $, v: E.v });
      else {
        const z = ($ - C.t) / (E.t - C.t);
        g.push({ t: $, v: C.v + (E.v - C.v) * z });
      }
    }
    return g;
  }
  async _fetchHistory(t = !1) {
    const e = ++this._fetchId;
    this._lastFetch = Date.now(), this._loading = t || this._seriesA.length === 0 && this._seriesB.length === 0, this._error = !1;
    const i = this._effectiveHours(), n = /* @__PURE__ */ new Date(), a = new Date(n.getTime() - i * 3600 * 1e3), s = a.getTime(), c = n.getTime(), o = [this._config.primary_entity, this._config.secondary_entity].filter(Boolean);
    try {
      const l = await Ja(this.hass, o, a, n);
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
    const s = t.map((b) => b.v), c = Math.min(...s), o = Math.max(...s), l = o === c, m = Math.max(1, i - e), h = (n + a) / 2, p = t.map((b) => {
      const $ = Math.min(1, Math.max(0, (b.t - e) / m)) * li, C = l ? h : a - (b.v - c) / (o - c) * (a - n);
      return { ...b, x: $, y: C };
    });
    let u = `M ${p[0].x.toFixed(1)} ${p[0].y.toFixed(1)}`;
    for (let b = 0; b < p.length - 1; b++) {
      const _ = (p[b].x + p[b + 1].x) / 2, $ = (p[b].y + p[b + 1].y) / 2;
      u += ` Q ${p[b].x.toFixed(1)} ${p[b].y.toFixed(1)}, ${_.toFixed(1)} ${$.toFixed(1)}`;
    }
    const g = p[p.length - 1], y = `${u} T ${g.x.toFixed(1)} ${g.y.toFixed(1)}`, w = `${y} L ${g.x.toFixed(1)} ${je} L ${p[0].x.toFixed(1)} ${je} Z`;
    return { path: y, areaPath: w, pts: p, min: c, max: o };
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
    if (!t && !e) return Gt(this._config.primary_entity);
    const i = !t || t.state === "unavailable" || t.state === "unknown", n = this._config.secondary_entity ? !e || e.state === "unavailable" || e.state === "unknown" : !0, a = i && n, s = bi(this._config.primary_color, wo), c = bi(this._config.secondary_color, xo), o = Y(s), l = Y(c), m = this._seriesA.length >= 2, h = this._seriesB.length >= 2, p = m && h, u = m ? this._buildGeometry(
      this._seriesA,
      this._windowStart,
      this._windowEnd,
      6,
      p ? 40 : 66
    ) : null, g = h ? this._buildGeometry(
      this._seriesB,
      this._windowStart,
      this._windowEnd,
      p ? 32 : 6,
      66
    ) : null, y = !!(u || g), w = this._effectiveHours(), b = this._scrubX !== null && y && this._windowEnd > this._windowStart, _ = b ? this._windowStart + this._scrubX * (this._windowEnd - this._windowStart) : null, $ = b && _ !== null ? this._sampleAtTime(u, _) : null, C = b && _ !== null ? this._sampleAtTime(g, _) : null, E = this._config.primary_label || (t == null ? void 0 : t.attributes.friendly_name) || this._config.primary_entity, z = this._config.secondary_label || (e == null ? void 0 : e.attributes.friendly_name) || this._config.secondary_entity || "", I = (t == null ? void 0 : t.attributes.unit_of_measurement) || "", R = (e == null ? void 0 : e.attributes.unit_of_measurement) || "", X = $ ? this._formatValue($.v, I, !1) : i || !t || Number.isNaN(Number(t.state)) ? "Unavailable" : this._formatValue(Number(t.state), I, !1), A = C ? this._formatValue(C.v, R, !0) : !e || e.state === "unavailable" || e.state === "unknown" || Number.isNaN(Number(e.state)) ? "Unavailable" : this._formatValue(Number(e.state), R, !0), H = x(this._config.tap_action) || x(this._config.hold_action) || x(this._config.double_tap_action) || a, K = `drop-shadow(0 0 4px ${v(s, 0.55)}) drop-shadow(0 0 10px ${v(s, 0.28)})`, O = `drop-shadow(0 0 4px ${v(c, 0.55)}) drop-shadow(0 0 10px ${v(c, 0.28)})`;
    return d`
      <div
        class="card ${H ? "interactive" : ""} ${a ? "unavailable" : ""} ${this._feedback.stateClass}"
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
            ${t ? d`<span class="legend-item">
                  <span
                    class="dot"
                    style="background:${o};box-shadow:0 0 8px ${v(s, 0.55)};"
                  ></span>
                  ${E} ·<span
                    class="val"
                    style=${$ ? `color:${F(o)};` : ""}
                    >${X}</span
                  >
                </span>` : ""}
            ${e ? d`<span class="legend-item">
                  <span
                    class="dot"
                    style="background:${l};box-shadow:0 0 8px ${v(c, 0.55)};"
                  ></span>
                  ${z} ·<span
                    class="val"
                    style=${C ? `color:${F(l)};` : ""}
                    >${A}</span
                  >
                </span>` : ""}
          </div>
          ${b && _ !== null ? d`<span class="scrub-time">${So(_, w)}</span>` : this._config.show_range_selector ? d`
                  <div
                    class="range-pills"
                    role="group"
                    aria-label="Time range"
                    @pointerdown=${(D) => D.stopPropagation()}
                    @pointerup=${(D) => D.stopPropagation()}
                    @keydown=${(D) => D.stopPropagation()}
                    @click=${(D) => D.stopPropagation()}
                  >
                    ${$o.map(
      (D) => d`
                        <button
                          type="button"
                          class="range-btn ${w === D.hours ? "active" : ""}"
                          aria-pressed=${w === D.hours ? "true" : "false"}
                          @click=${(q) => this._selectRange(D.hours, q)}
                        >
                          ${D.label}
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
                @click=${(D) => {
      this._didScrubDrag && (D.stopPropagation(), this._didScrubDrag = !1);
    }}
              >
                <svg viewBox="0 0 ${li} ${je}" preserveAspectRatio="none">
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
                  ${u ? Je`
                        <path d=${u.areaPath} fill="url(#gA)"></path>
                        <path
                          class="line-primary"
                          d=${u.path}
                          fill="none"
                          stroke=${o}
                          stroke-width="2.5"
                          stroke-linecap="round"
                          vector-effect="non-scaling-stroke"
                          style="filter:${K};"
                        ></path>
                      ` : ""}
                  ${g ? Je`
                        <path d=${g.areaPath} fill="url(#gB)"></path>
                        <path
                          class="line-secondary"
                          d=${g.path}
                          fill="none"
                          stroke=${l}
                          stroke-width="2.5"
                          stroke-linecap="round"
                          vector-effect="non-scaling-stroke"
                          style="filter:${O};"
                        ></path>
                      ` : ""}
                </svg>
                ${b ? d`
                      <div
                        class="scrub-line"
                        style="left:${(this._scrubX * 100).toFixed(2)}%;"
                      ></div>
                      ${$ ? d`
                            <div
                              class="scrub-dot"
                              style="left:${($.x / li * 100).toFixed(2)}%;top:${($.y / je * 100).toFixed(2)}%;background:${o};box-shadow:0 0 10px ${v(s, 0.85)};"
                            ></div>
                          ` : f}
                      ${C ? d`
                            <div
                              class="scrub-dot"
                              style="left:${(C.x / li * 100).toFixed(2)}%;top:${(C.y / je * 100).toFixed(2)}%;background:${l};box-shadow:0 0 10px ${v(c, 0.85)};"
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

        ${this._config.show_extrema && (u || g) ? d`
              <div class="extrema-row">
                ${u ? d`
                      <span class="extrema-item">
                        <span class="extrema-dot" style="background:${o};"></span>
                        <span>↓ ${this._formatValue(u.min, I, !1)}</span>
                        <span>·</span>
                        <span>↑ ${this._formatValue(u.max, I, !1)}</span>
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
          <span>${ko(w)}</span>
          <span>Now</span>
        </div>
      </div>
    `;
  }
};
Ni.properties = {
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
}, Ni.styles = [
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
let Sn = Ni;
xt("matte-trend-card", Sn);
const se = {
  TURN_ON: 1,
  PAUSE: 4,
  STOP: 8,
  RETURN_HOME: 16,
  FAN_SPEED: 32,
  LOCATE: 512,
  CLEAN_SPOT: 1024,
  START: 8192,
  CLEAN_AREA: 16384
}, Aa = {
  cyan: [56, 189, 248],
  blue: [96, 165, 250],
  amber: [245, 158, 11],
  green: [52, 211, 153],
  red: [248, 113, 113]
}, gi = [245, 158, 11], Tn = [52, 211, 153], Cn = [248, 113, 113];
function Ve(r) {
  return r.replace(/_/g, " ").replace(/\b\w/g, (t) => t.toUpperCase());
}
function To(r, t) {
  const e = Math.min(100, Math.max(0, Math.round(r))), i = e >= 50 ? Tn : e >= 20 ? gi : Cn, n = Y(i), a = Math.round(e / 10) * 10;
  let s;
  return t ? a >= 100 ? s = "mdi:battery-charging-100" : a <= 0 ? s = "mdi:battery-charging-outline" : s = `mdi:battery-charging-${a}` : a >= 100 ? s = "mdi:battery" : a <= 0 ? s = "mdi:battery-outline" : s = `mdi:battery-${a}`, { icon: s, rgb: i, hex: n };
}
function Co(r, t, e) {
  if (e) return e;
  const i = `${r} ${t}`.toLowerCase();
  return i.includes("empty") || i.includes("dust") || i.includes("bin") ? "mdi:delete-empty-outline" : i.includes("wash") || i.includes("mop") || i.includes("rinse") ? "mdi:water-sync" : i.includes("dry") ? "mdi:hair-dryer-outline" : "mdi:home-cog-outline";
}
const re = 1, rn = 4, Ea = 0.5, Di = class Di extends mt {
  constructor() {
    super(), this._ticker = new te(this), this._mapTimer = null, this._mapTimerIntervalMs = 0, this._feedback = new Pt(this), this._explicitCleanRoomsService = !1, this._activePointers = /* @__PURE__ */ new Map(), this._pinchStartDist = 0, this._pinchStartZoom = 1, this._pinchStartMidX = 0, this._pinchStartMidY = 0, this._pinchStartPanX = 0, this._pinchStartPanY = 0, this._panStartX = 0, this._panStartY = 0, this._panOriginX = 0, this._panOriginY = 0, this._suppressMapClick = !1, this._gestures = new At({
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
    if (i <= re) return { x: 0, y: 0 };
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
      rn,
      Math.max(re, Math.round(t * 100) / 100)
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
    } else this._activePointers.size === 1 && this._mapZoom > re && (this._panStartX = t.clientX, this._panStartY = t.clientY, this._panOriginX = this._mapPanX, this._panOriginY = this._mapPanY, this._suppressMapClick = !1);
  }
  _onMapPointerMove(t) {
    if (!this._activePointers.has(t.pointerId)) return;
    this._activePointers.set(t.pointerId, { x: t.clientX, y: t.clientY });
    const e = t.currentTarget;
    if (this._activePointers.size === 2) {
      const [i, n] = Array.from(this._activePointers.values()), s = Math.hypot(n.x - i.x, n.y - i.y) / (this._pinchStartDist || 1), c = Math.min(
        rn,
        Math.max(re, Math.round(this._pinchStartZoom * s * 100) / 100)
      ), o = (i.x + n.x) / 2, l = (i.y + n.y) / 2, m = this._clampMapPan(
        this._pinchStartPanX + (o - this._pinchStartMidX),
        this._pinchStartPanY + (l - this._pinchStartMidY),
        c,
        e
      );
      this._mapZoom = c, this._mapPanX = m.x, this._mapPanY = m.y, this._mapDragging = !0, this._suppressMapClick = !0;
      return;
    }
    if (this._activePointers.size === 1 && this._mapZoom > re) {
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
    if (this._activePointers.delete(t.pointerId), this._activePointers.size === 1 && this._mapZoom > re) {
      const [e] = Array.from(this._activePointers.values());
      this._panStartX = e.x, this._panStartY = e.y, this._panOriginX = this._mapPanX, this._panOriginY = this._mapPanY;
      return;
    }
    this._activePointers.size === 0 && (this._mapDragging = !1);
  }
  _onMapTouchMove(t) {
    (t.touches.length === 2 || this._mapZoom > re) && t.preventDefault();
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
    var y, w, b;
    if (this._selectedRooms.length === 0) return;
    const t = [...this._selectedRooms], e = (this._config.clean_rooms_service || "vacuum.send_command").trim(), [i, n] = e.includes(".") ? e.split(".", 2) : ["vacuum", "send_command"], a = Array.isArray(this._config.rooms) ? this._config.rooms : [], s = t.map(
      (_) => a.find(($) => $ && $.id === _)
    ), c = (w = (y = this.hass) == null ? void 0 : y.states) == null ? void 0 : w[this._config.entity], o = (b = c == null ? void 0 : c.attributes) == null ? void 0 : b.supported_features, l = typeof o == "number" && (o & se.CLEAN_AREA) !== 0, m = s.every(
      (_) => typeof (_ == null ? void 0 : _.area_id) == "string" && _.area_id.trim().length > 0
    ), p = this._explicitCleanRoomsService && i === "vacuum" && n === "clean_area" || !this._explicitCleanRoomsService && l && m;
    let u = [];
    if (p && (u = t.map((_, $) => {
      var E;
      const C = (E = s[$]) == null ? void 0 : E.area_id;
      return typeof C == "string" && C.trim().length > 0 ? C.trim() : String(_).trim();
    }).filter((_) => _.length > 0), u.length === 0)) {
      this._feedback.triggerError();
      return;
    }
    B(this, "medium"), this._selectedRooms = [];
    let g;
    try {
      p ? g = this.hass.callService(
        "vacuum",
        "clean_area",
        { cleaning_area_id: u },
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
    return `background:${v(t, 0.18)};border-color:${v(t, 0.45)};color:color-mix(in srgb, ${e} 85%, var(--mm-text));box-shadow:0 0 12px ${v(t, 0.25)};`;
  }
  render() {
    var gt, Yt, ot, ae;
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return Gt(this._config.entity);
    const e = (t.state || "unknown").toLowerCase(), i = e === "cleaning", n = e === "returning", a = e === "paused", s = e === "error", c = e === "docked", o = e === "unavailable" || e === "unknown", l = this._config.accent || "cyan", m = Aa[l] ?? Aa.cyan, h = ((gt = k[l]) == null ? void 0 : gt.hex) ?? Y(m), p = Y(gi), u = Y(Cn);
    let g = "", y = "";
    i ? (g = `${Ot(m, F(h))}--pulse-low:${v(m, 0.28)};--pulse-high:${v(m, 0.65)};`, y = `color:${F(h)};`) : n || a ? (g = Ot(gi, F(p)), y = `color:${F(p)};`) : s && (g = Ot(Cn, F(u)), y = `color:${F(u)};`);
    const w = this._config.name || t.attributes.friendly_name || this._config.entity, b = Ve(e), _ = typeof t.attributes.status == "string" ? t.attributes.status.trim() : "", C = _.length > 0 && _.toLowerCase() !== e && _.toLowerCase() !== b.toLowerCase() ? `${b} · ${_}` : b, E = qt(
      t,
      this._config.secondary_info,
      C
    );
    let z = null;
    const I = this._config.battery_entity ? this.hass.states[this._config.battery_entity] : void 0;
    I && I.state !== "unavailable" && I.state !== "unknown" && !Number.isNaN(Number(I.state)) ? z = Number(I.state) : t.attributes.battery_level !== null && t.attributes.battery_level !== void 0 && t.attributes.battery_level !== "" && !Number.isNaN(Number(t.attributes.battery_level)) && (z = Number(t.attributes.battery_level));
    const R = z !== null ? To(z, c) : null, X = [];
    for (const T of [
      { id: this._config.area_entity, fallbackIcon: "mdi:floor-plan" },
      { id: this._config.time_entity, fallbackIcon: "mdi:timer-outline" }
    ]) {
      if (!T.id) continue;
      const ct = this.hass.states[T.id];
      if (!ct || ct.state === "unavailable" || ct.state === "unknown") continue;
      const It = ct.attributes.unit_of_measurement || "", S = It ? `${ct.state} ${It}` : ct.state;
      X.push({
        id: T.id,
        icon: ct.attributes.icon || T.fallbackIcon,
        text: S,
        title: ct.attributes.friendly_name || T.id
      });
    }
    const A = Number(t.attributes.supported_features ?? 0), H = (T) => A > 0 ? (A & T) !== 0 : !0, K = A === 0 || (A & (se.START | se.TURN_ON)) !== 0, O = H(se.PAUSE), D = H(se.STOP), q = H(se.RETURN_HOME), Z = H(se.CLEAN_SPOT), at = H(se.LOCATE), nt = i && O, G = i && !O && D, W = i ? O || D : K, yt = this._config.show_stop !== !1 && !G && (i || a || n) && D, ut = q, pt = this._config.show_spot !== !1 && Z, ht = this._config.show_locate !== !1 && at, M = !!this._config.map_entity, j = this._config.map_entity ? this.hass.states[this._config.map_entity] : void 0, st = (Yt = j == null ? void 0 : j.attributes) == null ? void 0 : Yt.entity_picture, dt = st && this._mapRefreshTick > 0 && !st.startsWith("data:") ? `${st}${st.includes("?") ? "&" : "?"}_mm=${this._mapRefreshTick}` : st, rt = () => {
      nt ? this._callVacuum("pause") : G ? this._callVacuum("stop") : A > 0 && !(A & se.START) && (A & se.TURN_ON) !== 0 ? this._callVacuum("turn_on") : this._callVacuum("start");
    }, et = this._config.fan_speed_entity ? this.hass.states[this._config.fan_speed_entity] : void 0, Ht = !!et && Array.isArray((ot = et == null ? void 0 : et.attributes) == null ? void 0 : ot.options) && et.attributes.options.length > 0, St = Ht ? et.attributes.options : Array.isArray(t.attributes.fan_speed_list) && H(se.FAN_SPEED) ? t.attributes.fan_speed_list : [], $t = Ht ? et.state : t.attributes.fan_speed, ft = this._config.mop_entity ? this.hass.states[this._config.mop_entity] : void 0, Lt = ft && Array.isArray((ae = ft.attributes) == null ? void 0 : ae.options) ? ft.attributes.options : [], ne = ft == null ? void 0 : ft.state, Tt = Array.isArray(this._config.rooms) ? this._config.rooms.filter(
      (T) => !!(T && typeof T.name == "string" && T.id !== void 0 && T.id !== null)
    ) : [], Dt = (this._config.dock_actions ?? []).map((T) => this.hass.states[T]).filter((T) => !!T), zt = (this._config.shortcuts ?? []).map((T) => this.hass.states[T]).filter((T) => !!T), jt = St.length > 0 || Lt.length > 0 || Tt.length > 0 || Dt.length > 0 || zt.length > 0, Bt = !!this._config.compact_when_docked && c, _t = jt && (!Bt || this._dockedExpanded), it = x(this._config.tap_action) || x(this._config.hold_action) || x(this._config.double_tap_action) || o;
    return d`
      <div class="card ${o ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${it ? "interactive" : ""}"
          role=${it ? "button" : f}
          tabindex=${it ? "0" : f}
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
            <div class="title">${w}</div>
            ${E ? d`<div class="subtitle" style=${y}>
                  ${E}
                </div>` : ""}
          </div>
          ${R ? d`
                <div
                  class="battery-badge tabular ${this._config.battery_entity ? "interactive" : ""}"
                  role=${this._config.battery_entity ? "button" : f}
                  tabindex=${this._config.battery_entity ? "0" : f}
                  aria-label=${`Battery: ${Math.round(z)}%${c ? " (Charging)" : ""}`}
                  title=${`Battery: ${Math.round(z)}%${c ? " (Charging)" : ""}`}
                  style="background:${v(R.rgb, 0.14)};border-color:${v(R.rgb, 0.35)};color:color-mix(in srgb, ${R.hex} 88%, var(--mm-text));"
                  @pointerdown=${(T) => {
      this._config.battery_entity && T.stopPropagation();
    }}
                  @contextmenu=${(T) => {
      this._config.battery_entity && T.stopPropagation();
    }}
                  @keydown=${(T) => {
      this._config.battery_entity && (T.key === "Enter" || T.key === " ") && (T.preventDefault(), T.stopPropagation(), Kt(this, this._config.battery_entity));
    }}
                  @click=${(T) => {
      this._config.battery_entity && (T.stopPropagation(), Kt(this, this._config.battery_entity));
    }}
                >
                  <ha-icon .icon=${R.icon}></ha-icon>
                  <span>${Math.round(z)}%</span>
                </div>
              ` : ""}
        </div>

        ${X.length > 0 ? d`
              <div class="telemetry-row">
                ${X.map(
      (T) => d`
                    <button
                      type="button"
                      class="telemetry-pill"
                      title=${T.title}
                      @click=${() => Kt(this, T.id)}
                    >
                      <ha-icon .icon=${T.icon}></ha-icon>
                      <span class="telemetry-val">${T.text}</span>
                    </button>
                  `
    )}
              </div>
            ` : ""}

        <div class="actions" role="group" aria-label="Vacuum controls">
          ${W ? d`
                <button
                  type="button"
                  class="action-btn"
                  ?disabled=${o}
                  style=${i ? this._activePillStyle(m, h) : `background:${h};border-color:${h};color:#0b0f17;box-shadow:none;`}
                  @click=${rt}
                >
                  <ha-icon
                    .icon=${nt ? "mdi:pause" : G ? "mdi:stop" : "mdi:play"}
                  ></ha-icon>
                  <span>${nt ? "Pause" : G ? "Stop" : a ? "Resume" : "Start"}</span>
                </button>
              ` : ""}
          ${yt ? d`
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
          ${ut ? d`
                <button
                  type="button"
                  class="action-btn"
                  ?disabled=${o}
                  style=${n ? this._activePillStyle(gi, p) : ""}
                  @click=${() => this._callVacuum("return_to_base")}
                >
                  <ha-icon icon="mdi:home"></ha-icon>
                  <span>Dock</span>
                </button>
              ` : ""}
          ${pt ? d`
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
          ${ht ? d`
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
                    class="map-box ${this._mapZoom > re ? "zoomed" : ""} ${this._mapDragging ? "dragging" : ""}"
                    role="button"
                    tabindex=${this._mapExpanded ? "0" : "-1"}
                    aria-label=${`${w} map. Open details`}
                    @pointerdown=${this._onMapPointerDown}
                    @pointermove=${this._onMapPointerMove}
                    @pointerup=${this._onMapPointerUp}
                    @pointercancel=${this._onMapPointerUp}
                    @touchmove=${this._onMapTouchMove}
                    @wheel=${this._onMapWheel}
                    @keydown=${(T) => {
      (T.key === "Enter" || T.key === " ") && (T.preventDefault(), Kt(this, this._config.map_entity));
    }}
                    @click=${() => this._onMapClick()}
                  >
                    ${dt ? d`
                          <img
                            class="map-img"
                            src=${dt}
                            alt=${`${w} map`}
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
                            ${this._mapZoom > re ? d`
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
                              ?disabled=${this._mapZoom <= re}
                              @click=${(T) => this._zoomMapBy(-Ea, T)}
                            >
                              <ha-icon .icon=${"mdi:minus"}></ha-icon>
                            </button>
                            <button
                              type="button"
                              class="map-zoom-btn"
                              aria-label="Zoom in map"
                              ?disabled=${this._mapZoom >= rn}
                              @click=${(T) => this._zoomMapBy(Ea, T)}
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

        ${_t && Tt.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Clean rooms">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:floor-plan"></ha-icon>
                  <span>Rooms</span>
                </span>
                <div class="pills mm-pill-list">
                  ${Tt.map((T) => {
      const ct = this._selectedRooms.includes(T.id);
      return d`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${o}
                        aria-pressed=${ct ? "true" : "false"}
                        style=${ct ? this._activePillStyle(m, h) : ""}
                        @click=${() => this._toggleRoomSelection(T.id)}
                      >
                        ${T.icon ? d`<ha-icon .icon=${T.icon}></ha-icon>` : f}
                        <span>${T.name}</span>
                      </button>
                    `;
    })}
                  ${this._selectedRooms.length > 0 ? d`
                        <button
                          type="button"
                          class="pill"
                          ?disabled=${o}
                          style=${this._activePillStyle(Tn, Y(Tn))}
                          @click=${() => this._cleanSelectedRooms()}
                        >
                          <ha-icon icon="mdi:play"></ha-icon>
                          <span>Clean (${this._selectedRooms.length})</span>
                        </button>
                      ` : f}
                </div>
              </div>
            ` : ""}

        ${_t && Dt.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Dock actions">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:home-cog-outline"></ha-icon>
                  <span>Dock</span>
                </span>
                <div class="pills mm-pill-list">
                  ${Dt.map((T) => {
      const ct = T.state === "on", It = o || T.state === "unavailable", S = T.attributes.friendly_name || Ve(T.entity_id.split(".")[1] || T.entity_id), L = Co(T.entity_id, S, T.attributes.icon);
      return d`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${It}
                        style=${ct ? this._activePillStyle(m, h) : ""}
                        @click=${() => this._triggerShortcut(T.entity_id)}
                      >
                        <ha-icon .icon=${L}></ha-icon>
                        <span>${S}</span>
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${_t && St.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Suction speed">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:fan"></ha-icon>
                  <span>Suction</span>
                </span>
                <div class="pills mm-pill-list">
                  ${St.map((T) => {
      const ct = $t === T;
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
                        ${Ve(T)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${_t && Lt.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Mop intensity">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:water-outline"></ha-icon>
                  <span>Mop</span>
                </span>
                <div class="pills mm-pill-list">
                  ${Lt.map((T) => {
      const ct = ne === T;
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
            { option: T },
            { entity_id: this._config.mop_entity }
          )
        );
      }}
                      >
                        ${Ve(T)}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}

        ${_t && zt.length > 0 ? d`
              <div class="pill-section mm-pill-section" role="group" aria-label="Shortcuts">
                <span class="section-label mm-pill-label">
                  <ha-icon icon="mdi:lightning-bolt-outline"></ha-icon>
                  <span>Shortcuts</span>
                </span>
                <div class="pills mm-pill-list">
                  ${zt.map((T) => {
      const ct = T.state === "on", It = o || T.state === "unavailable", S = T.attributes.friendly_name || Ve(T.entity_id.split(".")[1] || T.entity_id);
      return d`
                      <button
                        type="button"
                        class="pill"
                        ?disabled=${It}
                        style=${ct ? this._activePillStyle(m, h) : ""}
                        @click=${() => this._triggerShortcut(T.entity_id)}
                      >
                        ${T.attributes.icon ? d`<ha-icon .icon=${T.attributes.icon}></ha-icon>` : ""}
                        <span>${S}</span>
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
Di.properties = {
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
}, Di.styles = [
  Et,
  Te,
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
let An = Di;
const Pa = ["entity", "name", "icon"], Ao = [
  {
    name: "entity",
    required: !0,
    selector: { entity: { domain: "vacuum" } }
  },
  P(
    { name: "name", selector: { text: {} } },
    { name: "icon", selector: { icon: {} } }
  )
], Ma = [
  P(
    { name: "name", selector: { text: {} } },
    { name: "area_id", selector: { area: {} } }
  ),
  P(
    { name: "id", selector: { text: {} } },
    { name: "icon", selector: { icon: {} } }
  )
], Na = [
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
], Eo = [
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
        selector: { select: { options: ie, mode: "dropdown" } }
      }
    )
  ]),
  Rt()
], di = Mt({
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
}), mi = Nt({
  area_id: "Optional HA area for native vacuum.clean_area (auto-fills name & icon).",
  id: "Vendor numeric segment ID or string room ID (defaults to Area ID when empty).",
  map_refresh_seconds: "Set to 0 to disable live auto-refresh while cleaning.",
  dock_actions: "Buttons or scripts like Empty Bin, Wash Mop, or Dry Mop.",
  clean_rooms_service: "Optional service for rooms. Defaults to native vacuum.clean_area (HA 2026.3+) when supported and rooms set area_id, with vacuum.send_command fallback.",
  clean_rooms_command: "Optional send_command name (defaults to app_segment_clean).",
  compact_when_docked: "Tucks extra pills behind an Options toggle while docked."
});
function Po(r) {
  const t = r.trim();
  return /^\d+$/.test(t) ? Number(t) : t;
}
const Ri = class Ri extends mt {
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
    this._config = n, vi(this, this._config);
  }
  _getSavedRooms() {
    var t;
    return Array.isArray((t = this._config) == null ? void 0 : t.rooms) ? this._config.rooms.map((e) => ({ ...e })) : [];
  }
  _emitRooms(t) {
    const e = { ...this._config };
    t.length > 0 ? e.rooms = t : delete e.rooms, this._config = e, vi(this, this._config);
  }
  _normalizeRoomValue(t) {
    var h, p, u, g;
    const e = typeof t.area_id == "string" ? t.area_id.trim() : "", i = e ? (p = (h = this.hass) == null ? void 0 : h.areas) == null ? void 0 : p[e] : void 0, n = typeof t.name == "string" ? t.name.trim() : "", a = t.id !== void 0 && t.id !== null ? String(t.id).trim() : "", s = typeof t.icon == "string" ? t.icon.trim() : "", c = n || ((u = i == null ? void 0 : i.name) == null ? void 0 : u.trim()) || "", o = a || e;
    if (!c && !o) return null;
    const l = s || ((g = i == null ? void 0 : i.icon) == null ? void 0 : g.trim()) || "", m = {
      name: c || o,
      id: Po(o || c)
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
          .data=${this._pickFormData(Pa)}
          .schema=${Ao}
          .computeLabel=${di}
          .computeHelper=${mi}
          @value-changed=${(i) => this._handleSectionChanged(Pa, i)}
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
                          .schema=${Ma}
                          .computeLabel=${di}
                          .computeHelper=${mi}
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
                          .schema=${Ma}
                          .computeLabel=${di}
                          .computeHelper=${mi}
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
          .data=${this._pickFormData(Na)}
          .schema=${Eo}
          .computeLabel=${di}
          .computeHelper=${mi}
          @value-changed=${(i) => this._handleSectionChanged(Na, i)}
        ></ha-form>
      </div>
    `;
  }
};
Ri.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _pendingRooms: { state: !0 },
  _roomsExpanded: { state: !0 }
}, Ri.styles = lt`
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
let En = Ri;
xt("matte-vacuum-card-editor", En);
xt("matte-vacuum-card", An);
const Mo = [96, 165, 250], hi = [248, 113, 113], No = 1, Do = 4, Ro = 8, zo = 16, Oo = 32, Ho = 2048, Io = 16384, Lo = 32768, Bo = 65536, Uo = 262144;
function cn(r) {
  return r ? r.replace(/_/g, " ").replace(/\b\w/g, (t) => t.toUpperCase()) : "";
}
const zi = class zi extends mt {
  constructor() {
    super(), this._isDragging = !1, this._lastEntityRef = null, this._clearDraftTimer = null, this._ticker = new te(this), this._feedback = new Pt(this), this._schedule = new be(this), this._optimistic = new ze(this), this._gestures = new At({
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
    return le((i = (t = this.hass) == null ? void 0 : t.states) == null ? void 0 : i[((e = this._config) == null ? void 0 : e.entity) ?? ""]);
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
    return ee(t, this.hass, [
      e,
      e ? oe(e).timerEntityId : void 0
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
                  options: ie,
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
      return cn(t);
    const a = typeof e.media_title == "string" ? e.media_title.trim() : "", s = typeof e.media_artist == "string" ? e.media_artist.trim() : "", c = typeof e.app_name == "string" ? e.app_name.trim() : "";
    return a && s ? `${a} · ${s}` : a && c ? `${a} · ${c}` : a || (s && c ? `${s} · ${c}` : s || (c ? `${cn(t)} · ${c}` : cn(t)));
  }
  _volumeIcon(t, e, i) {
    return t ? "mdi:volume-off" : !i || e >= 66 ? "mdi:volume-high" : e >= 33 ? "mdi:volume-medium" : "mdi:volume-low";
  }
  render() {
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return Gt(this._config.entity);
    const e = t.state, i = t.attributes, n = e === "unavailable" || e === "unknown", a = e === "off" || e === "standby", s = n ? !1 : this._optimistic.value ?? !a, c = !s, o = s && (e === "playing" || e === "buffering"), l = this._config.show_artwork !== !1, m = this._config.show_volume !== !1, h = this._config.show_sources !== !1, p = this._config.show_sound_modes !== !1, u = this._config.show_shuffle_repeat !== !1, g = k[this._config.accent || "blue"] || k.blue, y = tt(g.hex, Mo), w = Y(y), b = i.supported_features, _ = typeof b == "number" && !Number.isNaN(b) && b > 0, $ = _ ? b : 0, C = _ ? ($ & zo) !== 0 : !0, E = _ ? ($ & (Io | No)) !== 0 : !0, z = _ ? ($ & Oo) !== 0 : !0, I = _ ? ($ & Do) !== 0 : !0, R = _ ? ($ & Ro) !== 0 : !0, X = _ ? ($ & Ho) !== 0 : !0, A = _ ? ($ & Lo) !== 0 : i.shuffle !== void 0, H = _ ? ($ & Uo) !== 0 : i.repeat !== void 0, K = _ ? ($ & Bo) !== 0 : !0, O = u && A && i.shuffle !== void 0, D = u && H && i.repeat !== void 0, q = !!i.shuffle, Z = typeof i.repeat == "string" ? i.repeat.toLowerCase() : "off", at = Z === "off" ? "all" : Z === "all" ? "one" : "off", nt = [
      ...O ? ["0.78fr"] : [],
      "1fr",
      "1.35fr",
      "1fr",
      ...D ? ["0.78fr"] : []
    ].join(" "), G = this._config.name || i.friendly_name || this._config.entity, W = this._config.icon || i.icon || "mdi:cast", yt = this._buildSubtitle(
      e,
      i,
      n,
      c
    ), ut = qt(
      t,
      this._config.secondary_info,
      yt
    ), pt = typeof i.entity_picture == "string" && i.entity_picture.trim() ? i.entity_picture.trim() : "", ht = l && !!pt && s && this._brokenImgSrc !== pt, M = o || s ? Ot(y, w) : "", j = o ? `border-color:${g.border};box-shadow:0 0 14px ${v(y, 0.36)};` : s ? `border-color:${v(y, 0.35)};` : "", st = s ? `background:${g.bg};border-color:${g.border};color:${w};box-shadow:0 0 12px ${v(y, 0.25)};` : "", dt = o ? `background:${g.bg};border-color:${g.border};color:${F(w)};box-shadow:0 0 16px ${v(y, 0.35)};` : "", rt = i.volume_level, et = rt != null && rt !== "" && !Number.isNaN(Number(rt)), Ht = et ? Math.min(100, Math.max(0, Math.round(Number(rt) * 100))) : 0, St = Math.min(100, Math.max(0, this._draftVolume ?? Ht)), $t = !!i.is_volume_muted, ft = s && (et || this._draftVolume !== null), Lt = ft ? `width:${Qt(St)};opacity:${$t ? 0.45 : 1};background:linear-gradient(to right, ${v(y, 0.65)} 0%, ${w} 100%);box-shadow:0 0 12px ${v(y, $t ? 0.25 : 0.55)}, 0 0 24px ${v(y, $t ? 0.12 : 0.28)};` : "width:0%;opacity:0;box-shadow:none;", ne = s && $t ? `background:${v(hi, 0.18)};border-color:${v(hi, 0.45)};color:${Y(hi)};box-shadow:0 0 12px ${v(hi, 0.25)};` : "", Tt = Array.isArray(i.source_list) ? i.source_list.filter((it) => typeof it == "string" && it.length > 0) : [], Dt = typeof i.source == "string" ? i.source : "", zt = Array.isArray(i.sound_mode_list) ? i.sound_mode_list.filter((it) => typeof it == "string" && it.length > 0) : [], jt = typeof i.sound_mode == "string" ? i.sound_mode : "", Bt = `background:${g.bg};border-color:${g.border};color:${F(w)};box-shadow:0 0 10px ${v(y, 0.25)};`, _t = x(this._config.tap_action) || x(this._config.hold_action) || x(this._config.double_tap_action) || n;
    return d`
      <div class="card ${n ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${_t ? "interactive" : ""}"
          role=${_t ? "button" : f}
          tabindex=${_t ? "0" : f}
          @pointerdown=${this._gestures.onPointerDown}
          @pointermove=${this._gestures.onPointerMove}
          @pointercancel=${this._gestures.onPointerCancel}
          @pointerup=${this._gestures.onPointerUp}
          @click=${this._gestures.onClick}
          @contextmenu=${this._gestures.onContextMenu}
          @keydown=${this._gestures.onKeyDown}
        >
          ${ht ? d`
                <img
                  class="artwork"
                  src=${pt}
                  alt=${G}
                  style=${j}
                  @error=${() => {
      this._brokenImgSrc = pt;
    }}
                />
              ` : d`
                <div class="icon-circle" style=${M}>
                  <ha-icon .icon=${W}></ha-icon>
                </div>
              `}
          <div class="title-wrap">
            <div class="title">${G}</div>
            ${(() => {
      const it = this._config.show_schedule ? this._schedule.renderSubtitleBadge({
        disabled: n,
        hass: this.hass,
        targetEntityId: this._config.entity,
        hasPrefix: !!ut,
        onOpen: () => this._schedule.openDialog({
          minutes: 30,
          action: o ? "media_pause" : s ? "turn_off" : "turn_on"
        })
      }) : f;
      return ut || it !== f ? d`<div class="sub" style=${o ? `color:${F(w)};` : ""}>
                    ${ut}${it}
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
            @pointerdown=${(it) => it.stopPropagation()}
            @contextmenu=${(it) => it.stopPropagation()}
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

        <div class="controls-row" style="grid-template-columns:${nt};">
          ${O ? d`
                <button
                  type="button"
                  class="ctrl-btn secondary"
                  style=${s && q ? Bt : ""}
                  ?disabled=${!s}
                  aria-pressed=${q ? "true" : "false"}
                  title=${q ? "Disable shuffle" : "Enable shuffle"}
                  aria-label=${q ? "Disable shuffle" : "Enable shuffle"}
                  @click=${() => this._callMediaService(
      "shuffle_set",
      { shuffle: !q },
      "selection"
    )}
                >
                  <ha-icon .icon=${"mdi:shuffle"}></ha-icon>
                </button>
              ` : f}
          <button
            type="button"
            class="ctrl-btn"
            ?disabled=${!s || !C}
            title="Previous track"
            aria-label="Previous track"
            @click=${() => this._callMediaService("media_previous_track")}
          >
            <ha-icon icon="mdi:skip-previous"></ha-icon>
          </button>
          <button
            type="button"
            class="ctrl-btn primary"
            style=${dt}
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
            ?disabled=${!s || !z}
            title="Next track"
            aria-label="Next track"
            @click=${() => this._callMediaService("media_next_track")}
          >
            <ha-icon icon="mdi:skip-next"></ha-icon>
          </button>
          ${D ? d`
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
                  style=${ne}
                  ?disabled=${!s || !R}
                  title=${$t ? "Unmute" : "Mute"}
                  aria-label=${$t ? "Unmute" : "Mute"}
                  @click=${() => this._callMediaService("volume_mute", {
      is_volume_muted: !$t
    })}
                >
                  <ha-icon
                    icon=${this._volumeIcon($t, St, ft)}
                  ></ha-icon>
                </button>
                <div class="slider-wrap ${this._isDragging ? "dragging" : ""}">
                  <div
                    class="mm-drag-bubble ${this._isDragging && ft ? "" : "hidden"}"
                    style="${ti(St)}color:${F(w)};--mm-bubble-border:${v(y, 0.48)};--mm-bubble-glow:0 0 12px ${v(y, 0.22)};"
                  >
                    ${this._isDragging && ft ? `${St}%` : ""}
                  </div>
                  <div class="slider-track-wrap">
                    <div class="slider-track">
                      <div class="slider-fill" style=${Lt}></div>
                    </div>
                    <input
                      type="range"
                      class=${ft ? "" : "hidden-thumb"}
                      ?disabled=${!s || !et || !I}
                      min="0"
                      max="100"
                      step="1"
                      .value=${String(St)}
                      aria-label="Volume"
                      aria-valuetext=${`${St}%`}
                      style="--thumb-color:${w};--thumb-glow:${v(y, 0.55)};"
                      @input=${this._onVolumeInput}
                      @change=${this._onVolumeChange}
                    />
                  </div>
                </div>
                ${ft ? d`<span class="vol-pct" style=${$t ? "" : `color:${F(w)};`}>${St}%</span>` : d`<span class="vol-pct">--</span>`}
              </div>
            ` : ""}
        ${h && s && X && Tt.length > 0 ? d`
              <div class="sources-row mm-pill-section">
                <span class="sources-label mm-pill-label">
                  <ha-icon icon="mdi:import"></ha-icon>
                  Source
                </span>
                <div class="source-pills mm-pill-list">
                  ${Tt.map((it) => {
      const gt = it === Dt, Yt = gt ? `background:${g.bg};border-color:${g.border};color:${F(w)};box-shadow:0 0 10px ${v(y, 0.25)};` : "";
      return d`
                      <button
                        type="button"
                        class="source-pill"
                        aria-pressed=${gt ? "true" : "false"}
                        style=${Yt}
                        @click=${() => this._callMediaService(
        "select_source",
        { source: it },
        "selection"
      )}
                      >
                        ${it}
                      </button>
                    `;
    })}
                </div>
              </div>
            ` : ""}
        ${p && s && K && zt.length > 0 ? d`
              <div class="sources-row mm-pill-section" role="group" aria-label="Sound mode">
                <span class="sources-label mm-pill-label">
                  <ha-icon .icon=${"mdi:equalizer"}></ha-icon>
                  Sound
                </span>
                <div class="source-pills mm-pill-list">
                  ${zt.map((it) => {
      const gt = it === jt;
      return d`
                      <button
                        type="button"
                        class="source-pill"
                        aria-pressed=${gt ? "true" : "false"}
                        style=${gt ? Bt : ""}
                        @click=${() => this._callMediaService(
        "select_sound_mode",
        { sound_mode: it },
        "selection"
      )}
                      >
                        ${it}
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
      title: `Schedule ${G}`,
      actions: [
        { value: "turn_off", label: "Turn Off" },
        { value: "media_pause", label: "Pause" },
        { value: "media_play", label: "Play" },
        { value: "turn_on", label: "Turn On" }
      ],
      onSubmit: ({ minutes: it, action: gt }) => {
        const Yt = gt === "media_pause" ? "Pause" : gt === "media_play" ? "Play" : gt === "turn_on" ? "Turn on" : "Turn off";
        this._schedule.scheduleWithBackend({
          hass: this.hass,
          targetEntityId: this._config.entity,
          aliasName: G,
          notifyService: this._config.schedule_notify_service,
          minutes: it,
          label: Yt,
          feedback: this._feedback,
          steps: [
            {
              action: `media_player.${gt}`,
              target: { entity_id: this._config.entity }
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
  _draftVolume: { state: !0 },
  _brokenImgSrc: { state: !0 }
}, zi.styles = [
  Et,
  ai,
  Te,
  _e,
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
let Pn = zi;
xt("matte-media-player-card", Pn);
const Fo = 1, Ko = 2, jo = 4, Vo = 8, qo = 128, Go = [96, 165, 250], Da = {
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
function Xo(r, t) {
  const e = r && Da[r] || Da.shutter;
  return t ? e.open : e.closed;
}
function Ra(r) {
  if (r == null || r === "") return null;
  const t = Number(r);
  return Number.isNaN(t) ? null : Math.min(100, Math.max(0, Math.round(t)));
}
function ui(r) {
  return Math.min(100, Math.max(0, Math.round(r)));
}
const Oi = class Oi extends mt {
  constructor() {
    super(), this._isDraggingPos = !1, this._isDraggingTilt = !1, this._lastEntityRefPos = null, this._lastEntityRefTilt = null, this._clearPosTimer = null, this._clearTiltTimer = null, this._ticker = new te(this), this._feedback = new Pt(this), this._schedule = new be(this), this._gesture = new At({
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
    return ee(t, this.hass, [
      e,
      e ? oe(e).timerEntityId : void 0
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
                  options: ie,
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
    this._isDraggingPos = !0, this._draftPos = ui(Number(t.target.value));
  }
  _onPositionChange(t) {
    var s;
    const e = ui(Number(t.target.value));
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
    this._isDraggingTilt = !0, this._draftTilt = ui(Number(t.target.value));
  }
  _onTiltChange(t) {
    var n;
    const e = ui(Number(t.target.value));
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
    } = t, p = s && (n > 0 || a), u = s && c, g = p ? `width:${Qt(n)};opacity:1;background:linear-gradient(to right, ${v(o, 0.6)} 0%, ${l} 100%);box-shadow:0 0 12px ${v(o, 0.55)}, 0 0 24px ${v(o, 0.25)};` : "width:0%;opacity:0;box-shadow:none;";
    return d`
      <div class="slider-block">
        ${e ? d`<div class="slider-label">${e}</div>` : ""}
        <div class="slider-wrap ${a ? "dragging" : ""}">
          <div
            class="mm-drag-bubble ${a && s ? "" : "hidden"}"
            style="${ti(n)}color:${F(l)};--mm-bubble-border:${v(o, 0.48)};--mm-bubble-glow:0 0 12px ${v(o, 0.22)};"
          >
            ${a && s ? `${n}%` : ""}
          </div>
          <div class="slider-track-wrap">
            <div class="slider-track">
              <div class="slider-fill" style=${g}></div>
            </div>
            <input
              type="range"
              class=${u ? "" : "hidden-thumb"}
              ?disabled=${!s || !c}
              min="0"
              max="100"
              step="1"
              .value=${String(n)}
              aria-label=${i}
              aria-valuetext=${`${n}%`}
              style="--thumb-color:${l};--thumb-glow:${v(o, 0.55)};"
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
    if (!t) return Gt(this._config.entity);
    const e = t.state, i = e === "unavailable" || e === "unknown", n = e === "opening" || e === "closing", a = e === "open" || n, s = k[this._config.accent || "blue"] || k.blue, c = tt(s.hex, Go), o = Y(c), l = t.attributes.supported_features, m = typeof l == "number", h = !m || (l & Fo) !== 0, p = !m || (l & Ko) !== 0, u = !m || (l & Vo) !== 0, g = !m || (l & jo) !== 0, y = !m || (l & qo) !== 0, w = Ra(t.attributes.current_position), b = Ra(t.attributes.current_tilt_position), _ = this._config.show_position !== !1, C = _ && (w !== null || m && g), E = !i && (w !== null || this._draftPos !== null), z = this._draftPos ?? w ?? (e === "open" ? 100 : 0), R = !!this._config.show_tilt && (b !== null || this._draftTilt !== null), X = !i && (b !== null || this._draftTilt !== null), A = this._draftTilt ?? b ?? 0, H = a ? Ot(c, o) : "", K = this._config.name || t.attributes.friendly_name || this._config.entity, O = t.attributes.device_class, D = this._config.icon || t.attributes.icon || Xo(O, a), q = this._formatStateLabel(
      e,
      i,
      _,
      w,
      z
    ), Z = `background:${v(c, 0.16)};border-color:${v(c, 0.48)};color:${F(o)};box-shadow:0 0 12px ${v(c, 0.24)};`, at = `background:${v(c, 0.22)};border-color:${v(c, 0.6)};color:${F(o)};box-shadow:0 0 16px ${v(c, 0.36)};`, nt = "background:color-mix(in srgb, var(--mm-text) 8%, var(--mm-bg-inner));border-color:color-mix(in srgb, var(--mm-text) 22%, transparent);color:var(--mm-text);", G = "border-color:color-mix(in srgb, var(--mm-text) 22%, transparent);color:var(--mm-text);", W = [];
    h && W.push({
      id: "open",
      label: "Open",
      icon: "mdi:arrow-up",
      service: "open_cover",
      style: e === "opening" ? at : e === "open" ? Z : "",
      moving: e === "opening"
    }), u && W.push({
      id: "stop",
      label: "Stop",
      icon: "mdi:stop",
      service: "stop_cover",
      style: n ? G : "",
      moving: !1
    }), p && W.push({
      id: "close",
      label: "Close",
      icon: "mdi:arrow-down",
      service: "close_cover",
      style: e === "closing" ? at : e === "closed" ? nt : "",
      moving: e === "closing"
    });
    const yt = this._config.secondary_info, ut = qt(t, yt, q), pt = (yt === "last-changed" || yt === "last-updated") && ut !== q, ht = x(this._config.tap_action) || x(this._config.hold_action) || x(this._config.double_tap_action) || i;
    return d`
      <div class="card ${i ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${ht ? "interactive" : ""}"
          role=${ht ? "button" : f}
          tabindex=${ht ? "0" : f}
          @pointerdown=${this._gesture.onPointerDown}
          @pointermove=${this._gesture.onPointerMove}
          @pointercancel=${this._gesture.onPointerCancel}
          @pointerup=${this._gesture.onPointerUp}
          @click=${this._gesture.onClick}
          @contextmenu=${this._gesture.onContextMenu}
          @keydown=${this._gesture.onKeyDown}
        >
          <div class="icon-circle ${n ? "moving" : ""}" style=${H}>
            <ha-icon .icon=${D}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${K}</div>
            ${(() => {
      const M = this._config.show_schedule ? this._schedule.renderSubtitleBadge({
        disabled: i,
        hass: this.hass,
        targetEntityId: this._config.entity,
        hasPrefix: !!ut,
        onOpen: () => this._schedule.openDialog({
          minutes: 30,
          action: a ? "close" : "open",
          level: z
        })
      }) : f;
      return ut || M !== f ? d`<div
                    class="sub"
                    style=${!pt && a ? `color:${F(o)};` : ""}
                  >
                    ${ut}${M}
                  </div>` : "";
    })()}
          </div>
          ${C && E ? d`<div
                class="right-pct"
                style=${a ? `color:${F(o)};` : ""}
              >
                ${z}%
              </div>` : ""}
          ${this._config.show_schedule ? this._schedule.renderButton({
      disabled: i,
      hass: this.hass,
      targetEntityId: this._config.entity,
      feedback: this._feedback,
      onOpen: () => this._schedule.openDialog({
        minutes: 30,
        action: a ? "close" : "open",
        level: z
      })
    }) : f}
        </div>

        ${C ? this._renderSlider({
      label: R ? "Position" : void 0,
      ariaLabel: "Position",
      pct: z,
      isDragging: this._isDraggingPos,
      available: E,
      interactive: g,
      accentRgb: c,
      accentHex: o,
      onInput: this._onPositionInput,
      onChange: this._onPositionChange
    }) : ""}

        ${R ? this._renderSlider({
      label: "Tilt",
      ariaLabel: "Tilt position",
      pct: A,
      isDragging: this._isDraggingTilt,
      available: X,
      interactive: y,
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
                ${M.map((dt) => {
        const rt = st === dt;
        return d`
                    <button
                      type="button"
                      class="speed-pill"
                      ?disabled=${i}
                      aria-pressed=${rt ? "true" : "false"}
                      style=${rt ? Z : ""}
                      @click=${() => this._toggleSpeed(dt)}
                    >
                      ${dt}
                    </button>
                  `;
      })}
              </div>
            </div>
          `;
    })()}

        ${W.length > 0 ? d`
              <div
                class="actions"
                style="grid-template-columns:repeat(${W.length}, minmax(0, 1fr));"
              >
                ${W.map(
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
      title: `Schedule ${K}`,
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
      onSubmit: ({ minutes: M, action: j, level: st }) => {
        const dt = j === "set_position" ? `Position ${Math.round(st)}%` : j === "open" ? "Open" : j === "stop" ? "Stop" : "Close", rt = this._getActiveSpeed(), et = {};
        let Ht = "close_cover";
        j === "set_position" ? (Ht = "set_cover_position", et.position = Math.min(100, Math.max(0, Math.round(st))), rt !== null && (et.speed = rt)) : (Ht = j === "open" ? "open_cover" : j === "stop" ? "stop_cover" : "close_cover", rt !== null && (Ht === "open_cover" || Ht === "close_cover") && (et.speed = rt)), this._schedule.scheduleWithBackend({
          hass: this.hass,
          targetEntityId: this._config.entity,
          aliasName: K,
          notifyService: this._config.schedule_notify_service,
          minutes: M,
          label: dt,
          feedback: this._feedback,
          steps: [
            {
              action: `cover.${Ht}`,
              target: { entity_id: this._config.entity },
              ...Object.keys(et).length > 0 ? { data: et } : {}
            }
          ]
        });
      }
    }) : f}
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
  Et,
  Te,
  _e,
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
let Mn = Oi;
xt("matte-cover-card", Mn);
const Yo = [56, 189, 248], pi = {
  SET_SPEED: 1,
  OSCILLATE: 2,
  DIRECTION: 4,
  PRESET_MODE: 8
}, Hi = class Hi extends mt {
  constructor() {
    super(), this._isDragging = !1, this._lastEntityRef = null, this._clearDraftTimer = null, this._ticker = new te(this), this._feedback = new Pt(this), this._schedule = new be(this), this._optimistic = new ze(this), this._gesture = new At({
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
    return le((i = (t = this.hass) == null ? void 0 : t.states) == null ? void 0 : i[((e = this._config) == null ? void 0 : e.entity) ?? ""]);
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
    return ee(t, this.hass, [
      e,
      e ? oe(e).timerEntityId : void 0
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
                  options: ie,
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
    if (!t) return Gt(this._config.entity);
    const e = t.state === "on", i = t.state === "unavailable" || t.state === "unknown", n = i ? !1 : this._optimistic.value ?? e, a = this._config.show_power !== !1, s = t.attributes.supported_features, c = s != null && s !== "" && !Number.isNaN(Number(s)), o = c ? Number(s) : 0, l = (j) => c ? (o & j) !== 0 : !0, m = this._config.show_percentage !== !1 && l(pi.SET_SPEED), h = this._config.show_oscillate !== !1 && l(pi.OSCILLATE), p = this._config.show_direction !== !1 && l(pi.DIRECTION), u = l(pi.PRESET_MODE), g = k[this._config.accent || "cyan"] || k.cyan, y = tt(g.hex, Yo), w = Y(y), b = t.attributes.percentage, _ = b != null && b !== "" && !Number.isNaN(Number(b)), $ = _ ? Math.min(100, Math.max(0, Math.round(Number(b)))) : n ? 100 : 0, C = Math.min(100, Math.max(0, this._draftPct ?? $)), E = !i && (n || this._draftPct !== null), z = n ? Ot(y, w) : "", I = E ? `width:${Qt(C)};opacity:1;background:linear-gradient(to right, ${v(y, 0.65)} 0%, ${w} 100%);box-shadow:0 0 12px ${v(y, 0.55)}, 0 0 24px ${v(y, 0.28)};` : "width:0%;opacity:0;box-shadow:none;", R = `background:${v(y, 0.16)};border-color:${v(y, 0.5)};color:${F(w)};box-shadow:0 0 12px ${v(y, 0.24)};`, X = this._config.name || t.attributes.friendly_name || this._config.entity, A = this._config.icon || t.attributes.icon || "mdi:fan", H = i ? t.state : n ? m && (_ || this._draftPct !== null) ? `On · ${C}%` : t.attributes.preset_mode ? `On · ${t.attributes.preset_mode}` : "On" : "Off", K = t.attributes.oscillating, O = n && h && K !== void 0 && K !== null, D = !!K, q = t.attributes.direction, Z = n && p && q !== void 0 && q !== null && q !== "", at = String(q || "forward").toLowerCase(), nt = n && u && Array.isArray(t.attributes.preset_modes) ? t.attributes.preset_modes : [], G = t.attributes.preset_mode, W = O || Z || nt.length > 0, yt = !m && !W, ut = this._config.secondary_info, pt = qt(t, ut, H), ht = (ut === "last-changed" || ut === "last-updated") && pt !== H, M = x(this._effectiveTapAction()) || x(this._config.hold_action) || x(this._config.double_tap_action);
    return d`
      <div
        class="card ${yt ? "compact" : ""} ${i ? "unavailable" : ""} ${this._feedback.stateClass}"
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
          <div class="icon-circle ${n ? "spinning" : ""}" style=${z}>
            <ha-icon .icon=${A}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${X}</div>
            ${(() => {
      const j = this._config.show_schedule ? this._schedule.renderSubtitleBadge({
        disabled: i,
        hass: this.hass,
        targetEntityId: this._config.entity,
        hasPrefix: !!pt,
        onOpen: () => this._schedule.openDialog({
          minutes: 30,
          action: n ? "turn_off" : "turn_on",
          level: C > 0 ? C : 100
        })
      }) : f;
      return pt || j !== f ? d`<div
                    class="sub"
                    style=${ht ? "text-transform:none;" : n ? `color:${F(w)};` : ""}
                  >
                    ${pt}${j}
                  </div>` : "";
    })()}
          </div>
          ${m && E && (_ || this._draftPct !== null) || a || this._config.show_schedule ? d`
                <div class="header-right">
                  ${m && E && (_ || this._draftPct !== null) ? d`<div class="right-pct" style="color:${F(w)};">
                        ${C}%
                      </div>` : f}
                  ${a ? d`
                        <button
                          type="button"
                          class="power-btn"
                          ?disabled=${i}
                          aria-label=${n ? "Turn off" : "Turn on"}
                          aria-pressed=${n ? "true" : "false"}
                          style=${n ? `background:${v(y, 0.18)};border-color:${v(y, 0.45)};color:${F(w)};box-shadow:0 0 10px ${v(y, 0.25)};` : ""}
                          @pointerdown=${(j) => j.stopPropagation()}
                          @pointerup=${(j) => j.stopPropagation()}
                          @contextmenu=${(j) => j.stopPropagation()}
                          @keydown=${(j) => j.stopPropagation()}
                          @click=${(j) => {
      j.stopPropagation(), i || this._togglePower(n);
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
        level: C > 0 ? C : 100
      })
    }) : f}
                </div>
              ` : f}
        </div>

        ${m ? d`
              <div class="slider-wrap ${this._isDragging ? "dragging" : ""}">
                <div
                  class="mm-drag-bubble ${this._isDragging && E ? "" : "hidden"}"
                  style="${ti(C)}color:${F(w)};--mm-bubble-border:${v(y, 0.48)};--mm-bubble-glow:0 0 12px ${v(y, 0.22)};"
                >
                  ${this._isDragging && E ? `${C}%` : ""}
                </div>
                <div class="slider-track-wrap">
                  <div class="slider-track">
                    <div class="slider-fill" style=${I}></div>
                  </div>
                  <input
                    type="range"
                    class=${E ? "" : "hidden-thumb"}
                    ?disabled=${i}
                    min="0"
                    max="100"
                    step="1"
                    .value=${String(C)}
                    aria-label="Fan Speed"
                    aria-valuetext=${`${C}%`}
                    style="--thumb-color:${w};--thumb-glow:${v(y, 0.55)};"
                    @input=${this._onPercentageInput}
                    @change=${this._onPercentageChange}
                  />
                </div>
              </div>
            ` : ""}
        ${W ? d`
              <div class="pills-row mm-pill-list">
                ${O ? d`
                      <button
                        type="button"
                        class="pill"
                        style=${D ? R : ""}
                        aria-pressed=${D ? "true" : "false"}
                        @click=${() => this._toggleOscillate(D)}
                      >
                        <ha-icon icon="mdi:oscillate"></ha-icon>
                        <span>Oscillate</span>
                      </button>
                    ` : ""}
                ${Z ? d`
                      <button
                        type="button"
                        class="pill"
                        style=${at === "reverse" ? R : ""}
                        aria-pressed=${at === "reverse" ? "true" : "false"}
                        @click=${() => this._toggleDirection(at)}
                      >
                        <ha-icon
                          .icon=${at === "reverse" ? "mdi:rotate-left" : "mdi:rotate-right"}
                        ></ha-icon>
                        <span>${at === "reverse" ? "Reverse" : "Forward"}</span>
                      </button>
                    ` : ""}
                ${nt.map((j) => {
      const st = G === j;
      return d`
                    <button
                      type="button"
                      class="pill"
                      style=${st ? R : ""}
                      aria-pressed=${st ? "true" : "false"}
                      @click=${() => this._setPresetMode(j)}
                    >
                      <span>${j}</span>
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
      title: `Schedule ${X}`,
      actions: [
        { value: "turn_off", label: "Turn Off" },
        { value: "turn_on", label: "Turn On" }
      ],
      levelLabel: m ? "Speed (%)" : void 0,
      levelMin: 1,
      levelMax: 100,
      levelStep: 1,
      showLevelForActions: ["turn_on"],
      onSubmit: ({ minutes: j, action: st, level: dt }) => {
        const rt = st === "turn_on" ? m ? `On ${Math.round(dt)}%` : "Turn on" : "Turn off", et = {};
        st === "turn_on" && m && dt > 0 && (et.percentage = Math.min(100, Math.max(1, Math.round(dt)))), this._schedule.scheduleWithBackend({
          hass: this.hass,
          targetEntityId: this._config.entity,
          aliasName: X,
          notifyService: this._config.schedule_notify_service,
          minutes: j,
          label: rt,
          feedback: this._feedback,
          steps: [
            {
              action: `fan.${st === "turn_off" ? "turn_off" : "turn_on"}`,
              target: { entity_id: this._config.entity },
              ...Object.keys(et).length > 0 ? { data: et } : {}
            }
          ]
        });
      }
    }) : f}
    `;
  }
};
Hi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _draftPct: { state: !0 }
}, Hi.styles = [
  Et,
  ai,
  Te,
  _e,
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
let Nn = Hi;
xt("matte-fan-card", Nn);
const Wo = 1, Zo = 2, Jo = 4, Qo = {
  daily: "Daily",
  twice_daily: "Day/Night",
  hourly: "Hourly"
}, za = 900 * 1e3, tr = 60 * 1e3, er = {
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
function Oa(r, t) {
  if (!r || r === "unavailable" || r === "unknown")
    return {
      icon: "mdi:cloud-off-outline",
      label: r === "unknown" ? "Unknown" : "Unavailable",
      rgb: t
    };
  const e = er[r];
  return e || { icon: "mdi:weather-cloudy", label: r.replace(/[-_]/g, " ").replace(/\b\w/g, (n) => n.toUpperCase()), rgb: t };
}
function Ha(r) {
  const t = Number(r);
  return r == null || Number.isNaN(t) ? "--" : Number.isInteger(t) ? `${t}` : t.toFixed(1);
}
function ir(r, t, e) {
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
function nr(r, t, e) {
  const i = Number(r.precipitation_probability), n = r.precipitation_probability !== void 0 && r.precipitation_probability !== null && !Number.isNaN(i) && i > 0, a = Number(r.precipitation), s = r.precipitation !== void 0 && r.precipitation !== null && !Number.isNaN(a) && a > 0, c = n ? `${Math.round(i)}%` : "", o = s ? `${a < 10 && !Number.isInteger(a) ? a.toFixed(1) : Math.round(a)} ${e}`.trim() : "";
  return t === "amount" ? o || c : c || o;
}
const Ii = class Ii extends mt {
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
    return ee(t, this.hass, [(e = this._config) == null ? void 0 : e.entity]);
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
    const i = this._effectiveForecastType(), n = `${this._config.entity}:${i}`, a = Date.now() - this._lastFetch > za;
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
      this._fetchedKey = i, this._forecastError = !0, this._lastFetch = Date.now() - (za - tr);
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
        value: `${Ha(t.apparent_temperature)}${i}`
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
      const m = Oa(o.condition, n), h = o.temperature !== void 0 && o.temperature !== null && !Number.isNaN(Number(o.temperature)), p = o.templow !== void 0 && o.templow !== null && !Number.isNaN(Number(o.templow)), u = ir(o.datetime, e, o.is_daytime), g = a ? nr(o, s, c) : "";
      return d`
            <div
              class="forecast-col ${l === 0 ? "is-first" : ""}"
              style=${l === 0 ? `border-color: ${v(n, 0.3)};` : ""}
            >
              <div class="forecast-day" style=${l === 0 ? `color: ${F(i)};` : ""}>
                ${u}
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
                ${p ? d`<span class="forecast-low">${Math.round(Number(o.templow))}°</span>` : ""}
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
    if (!t) return Gt(this._config.entity);
    const e = k[this._config.accent || "cyan"] || k.cyan, i = tt(e.hex, [56, 189, 248]), n = t.state === "unavailable" || t.state === "unknown", a = (t == null ? void 0 : t.attributes) || {}, s = this._config.name || a.friendly_name || this._config.entity, c = Oa(t == null ? void 0 : t.state, i);
    this._tick;
    const o = qt(t, this._config.secondary_info, c.label), l = n ? "--" : Ha(a.temperature), m = !n && l !== "--" ? a.temperature_unit || "°" : "", h = n ? "" : Ot(c.rgb, Y(c.rgb)), p = this._effectiveForecastType(), u = Math.min(7, Math.max(3, Math.round(Number(this._config.forecast_count ?? 5)))), g = Number(a.supported_features), y = Number.isFinite(g) && g > 0, w = [];
    y ? ((g & Wo) !== 0 && w.push("daily"), (g & Jo) !== 0 && w.push("twice_daily"), (g & Zo) !== 0 && w.push("hourly"), w.includes(p) || w.push(p)) : (w.push("daily"), (this._config.forecast_type === "twice_daily" || p === "twice_daily") && w.push("twice_daily"), w.push("hourly"));
    const b = !!this._config.show_forecast_toggle && w.length > 1, _ = this._config.show_precipitation !== !1, $ = this._config.precipitation_type === "amount" ? "amount" : "probability", C = typeof a.precipitation_unit == "string" ? a.precipitation_unit : "mm", z = (this._forecasts.length ? this._forecasts : Array.isArray(a.forecast) ? a.forecast : []).slice(0, u), I = x(this._config.tap_action) || x(this._config.hold_action) || x(this._config.double_tap_action) || n;
    return d`
      <div class="card ${n ? "unavailable" : ""} ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div
          class="header ${I ? "interactive" : ""}"
          role=${I ? "button" : f}
          tabindex=${I ? "0" : f}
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
            ${m ? d`<span class="temp-unit" style="color:${F(e.hex)};">${m}</span>` : ""}
          </div>
        </div>

        ${this._config.show_details && !n ? this._renderDetailsStrip(a) : ""}

        ${this._config.show_forecast && !n ? d`
              ${b ? d`
                    <div class="forecast-toggle" role="tablist" aria-label="Forecast range">
                      ${w.map(
      (R) => d`
                          <button
                            type="button"
                            role="tab"
                            class="forecast-toggle-btn ${p === R ? "active" : ""}"
                            aria-selected=${p === R ? "true" : "false"}
                            @click=${() => this._selectForecastType(R)}
                          >
                            ${Qo[R]}
                          </button>
                        `
    )}
                    </div>
                  ` : f}
              ${this._renderForecastRow(
      z,
      p,
      e.hex,
      i,
      _,
      $,
      C
    )}
            ` : ""}
      </div>
    `;
  }
};
Ii.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _forecasts: { state: !0 },
  _activeForecastType: { state: !0 },
  _tick: { state: !0 },
  _forecastError: { state: !0 }
}, Ii.styles = [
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
let Dn = Ii;
xt("matte-weather-card", Dn);
const ar = 1, sr = 2, or = 4, rr = 16, cr = 32, qe = [52, 211, 153], Rn = [245, 158, 11], zn = [96, 165, 250], lr = [56, 189, 248], On = [248, 113, 113], Hn = [
  {
    state: "armed_home",
    featureBit: ar,
    label: "Home",
    statusLabel: "Armed Home",
    service: "alarm_arm_home",
    icon: "mdi:home",
    shieldIcon: "mdi:shield-home",
    rgb: zn
  },
  {
    state: "armed_away",
    featureBit: sr,
    label: "Away",
    statusLabel: "Armed Away",
    service: "alarm_arm_away",
    icon: "mdi:shield-lock",
    shieldIcon: "mdi:shield-lock",
    rgb: Rn
  },
  {
    state: "armed_night",
    featureBit: or,
    label: "Night",
    statusLabel: "Armed Night",
    service: "alarm_arm_night",
    icon: "mdi:weather-night",
    shieldIcon: "mdi:shield-moon",
    rgb: zn
  },
  {
    state: "armed_vacation",
    featureBit: cr,
    label: "Vacation",
    statusLabel: "Armed Vacation",
    service: "alarm_arm_vacation",
    icon: "mdi:airplane",
    shieldIcon: "mdi:shield-airplane",
    rgb: lr
  },
  {
    state: "armed_custom_bypass",
    featureBit: rr,
    label: "Custom",
    statusLabel: "Armed Custom",
    service: "alarm_arm_custom_bypass",
    icon: "mdi:tune-variant",
    shieldIcon: "mdi:shield-star",
    rgb: Rn
  }
], ms = new Map(Hn.map((r) => [r.state, r])), dr = [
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
function In(r) {
  return r.replace(/_/g, " ").replace(/\b\w/g, (t) => t.toUpperCase());
}
function mr(r) {
  if (r === "disarmed")
    return {
      rgb: qe,
      icon: "mdi:shield-check",
      label: "Disarmed",
      pulse: null,
      isArmed: !1
    };
  if (r === "arming" || r === "pending")
    return {
      rgb: Rn,
      icon: "mdi:shield-sync",
      label: r === "arming" ? "Arming" : "Pending",
      pulse: "amber",
      isArmed: !0
    };
  if (r === "triggered")
    return {
      rgb: On,
      icon: "mdi:shield-alert",
      label: "Triggered",
      pulse: "red",
      isArmed: !0
    };
  const t = ms.get(r);
  return t ? {
    rgb: t.rgb,
    icon: t.shieldIcon,
    label: t.statusLabel,
    pulse: null,
    isArmed: !0
  } : r === "unavailable" || r === "unknown" ? {
    rgb: null,
    icon: "mdi:shield-off-outline",
    label: In(r),
    pulse: null,
    isArmed: !1
  } : {
    rgb: zn,
    icon: "mdi:shield",
    label: In(r),
    pulse: null,
    isArmed: !1
  };
}
const Li = class Li extends mt {
  constructor() {
    super(), this._highlightTimer = null, this._pinErrorTimer = null, this._countdownTimer = null, this._countdownStateKey = "", this._countdownStartMs = 0, this._ticker = new te(this), this._feedback = new Pt(this), this._gestures = new At({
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
                options: ie,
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
      const n = e.map((a) => ms.get(a)).filter((a) => !!a);
      if (n.length > 0) return n;
    }
    const i = Number(t);
    if (Number.isFinite(i) && i > 0) {
      const n = Hn.filter((a) => (i & a.featureBit) !== 0);
      if (n.length > 0) return n;
    }
    return Hn.filter(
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
      var p, u, g;
      const l = this.hass.states[o], m = String(((p = l == null ? void 0 : l.attributes) == null ? void 0 : p.device_class) || "").toLowerCase(), h = m === "window" ? "mdi:window-open-variant" : m === "garage_door" ? "mdi:garage-open" : o.startsWith("lock.") ? "mdi:lock-open-variant" : "mdi:door-open";
      return {
        id: o,
        name: ((u = l == null ? void 0 : l.attributes) == null ? void 0 : u.friendly_name) || o,
        icon: ((g = l == null ? void 0 : l.attributes) == null ? void 0 : g.icon) || h
      };
    }), fromAttr: n };
  }
  render() {
    var ut, pt, ht;
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return Gt(this._config.entity);
    const e = t.state || "unknown", i = e === "unavailable" || e === "unknown", n = mr(e), a = n.rgb ? Y(n.rgb) : "", s = a ? `color-mix(in srgb, ${a} 82%, var(--mm-text))` : "", c = e === "triggered" ? `border-color:${v(On, 0.55)};box-shadow:0 0 22px ${v(On, 0.22)};` : n.isArmed && n.rgb ? `border-color:${v(n.rgb, 0.34)};box-shadow:0 0 18px ${v(n.rgb, 0.14)};` : "", o = n.rgb ? Ot(n.rgb, s) : "", l = n.rgb ? `background:${v(n.rgb, 0.14)};border-color:${v(n.rgb, 0.38)};color:${s};` : "", m = this._config.name || t.attributes.friendly_name || this._config.entity, h = this._config.icon || n.icon, p = t.attributes.next_state, u = t.attributes.changed_by, g = e === "arming" && typeof p == "string" && p ? `Next: ${In(p)}` : typeof u == "string" && u.trim() ? `By ${u.trim()}` : "", y = qt(
      t,
      this._config.secondary_info,
      g
    ), w = t.attributes.code_format, b = !!t.attributes.code_arm_required, _ = w === "text", C = w === "number" || b && !_ || _, E = this._resolveKeypadMode(), z = !i && C && (E === "always" || E === "auto" && this._keypadOpen), I = this._getSupportedModes(t.attributes.supported_features), R = !i && e !== "disarmed", X = e === "arming" || e === "pending", A = e === "pending" ? [t.attributes.delay, t.attributes.delay_time, t.attributes.arming_time] : [t.attributes.delay, t.attributes.arming_time, t.attributes.delay_time];
    let H = null;
    for (const M of A) {
      if (M == null || M === "") continue;
      const j = Number(M);
      if (Number.isFinite(j) && j > 0) {
        H = j;
        break;
      }
    }
    const K = Math.max(0, (this._countdownNow - this._countdownStartMs) / 1e3), O = H !== null ? Math.max(0, Math.ceil(H - K)) : null, D = H !== null ? Math.min(100, Math.max(0, (H - K) / H * 100)) : null, { items: q, fromAttr: Z } = this._collectOpenSensors(t), at = !i && q.length > 0 && (e === "disarmed" || Z), nt = n.pulse ? `pulse-${n.pulse}` : "", G = x(this._config.tap_action) || x(this._config.hold_action) || x(this._config.double_tap_action) || i, W = ((ut = this._pendingAction) == null ? void 0 : ut.service) || (e !== "disarmed" ? "alarm_disarm" : null), yt = ((pt = this._pendingAction) == null ? void 0 : pt.label) || (e !== "disarmed" ? "Disarm" : "Submit");
    return d`
      <div
        class="card ${i ? "unavailable" : ""} ${this._feedback.stateClass}"
        style=${c}
        @keydown=${(M) => this._onCardKeyDown(M, z, _, w, e)}
      >
        ${this._feedback.renderConfirm()}
        <div
          class="header ${G ? "interactive" : ""}"
          role=${G ? "button" : f}
          tabindex=${G ? "0" : f}
          aria-label=${G ? `${m}: ${n.label}. Open details` : f}
          @pointerdown=${this._gestures.onPointerDown}
          @pointermove=${this._gestures.onPointerMove}
          @pointercancel=${this._gestures.onPointerCancel}
          @pointerup=${this._gestures.onPointerUp}
          @click=${this._gestures.onClick}
          @contextmenu=${this._gestures.onContextMenu}
          @keydown=${this._gestures.onKeyDown}
        >
          <div class="icon-circle ${nt}" style=${o}>
            <ha-icon .icon=${h}></ha-icon>
          </div>
          <div class="title-wrap">
            <div class="title">${m}</div>
            ${y ? d`<div class="sub">${y}</div>` : ""}
          </div>
          <div class="status-badge" style=${l}>
            <span class="status-dot ${nt}"></span>
            <span>${n.label}</span>
          </div>
        </div>

        ${X ? d`
              <div class="countdown-wrap" role="status" aria-live="polite">
                <div class="countdown-head">
                  <span>${e === "arming" ? "Arming" : "Entry delay"}</span>
                  <span>
                    ${O !== null ? `${O}s` : "In progress…"}
                  </span>
                </div>
                <div class="countdown-track">
                  <div
                    class="countdown-fill ${D === null ? "indeterminate" : ""}"
                    style=${D !== null ? `width:${D.toFixed(1)}%;` : ""}
                  ></div>
                </div>
              </div>
            ` : ""}

        ${at ? d`
              <div class="open-sensors" role="status" aria-live="polite">
                <div class="open-sensors-head">
                  <ha-icon icon="mdi:alert-outline"></ha-icon>
                  <span>
                    ${q.length} open ${q.length === 1 ? "sensor" : "sensors"}
                  </span>
                </div>
                <div class="open-sensors-chips">
                  ${q.map(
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
          ${R ? d`
                <button
                  type="button"
                  class="mode-btn"
                  data-service="alarm_disarm"
                  ?disabled=${i}
                  style=${e === "triggered" || ((ht = this._pendingAction) == null ? void 0 : ht.service) === "alarm_disarm" ? `background:${v(qe, 0.18)};border-color:${v(qe, 0.45)};color:color-mix(in srgb, ${Y(qe)} 82%, var(--mm-text));box-shadow:0 0 12px ${v(qe, 0.24)};` : ""}
                  @click=${() => this._handleAction(
      "alarm_disarm",
      "Disarm",
      C,
      E,
      w,
      b,
      e
    )}
                >
                  <ha-icon icon="mdi:shield-off"></ha-icon>
                  <span>Disarm</span>
                </button>
              ` : ""}
          ${I.map((M) => {
      var et;
      const j = e === M.state, st = ((et = this._pendingAction) == null ? void 0 : et.service) === M.service, dt = Y(M.rgb), rt = j || st ? `background:${v(M.rgb, 0.18)};border-color:${v(M.rgb, 0.45)};color:color-mix(in srgb, ${dt} 82%, var(--mm-text));box-shadow:0 0 14px ${v(M.rgb, 0.26)};` : "";
      return d`
              <button
                type="button"
                class="mode-btn"
                data-service=${M.service}
                aria-pressed=${j ? "true" : "false"}
                ?disabled=${i}
                style=${rt}
                @click=${() => this._handleAction(
        M.service,
        `Arm ${M.label}`,
        C,
        E,
        w,
        b,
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

        ${z ? d`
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
      M.key === "Enter" && this._code.length > 0 && W ? (M.preventDefault(), this._submitAlarmService(W, w, !0)) : M.key === "Escape" && (M.preventDefault(), this._closeKeypad());
    }}
                        />
                        ${W ? d`
                              <button
                                type="button"
                                class="keypad-submit"
                                ?disabled=${this._code.length === 0}
                                @click=${() => this._submitAlarmService(W, w, !0)}
                              >
                                <ha-icon icon="mdi:check"></ha-icon>
                                <span>${yt}</span>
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
                        ${dr.map(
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
      w,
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
let Ln = Li;
xt("matte-alarm-card", Ln);
const ei = 72, hr = 100, ur = 90, pr = 170, fr = 10, gr = 200, Ia = gr / 360 * 2 * Math.PI * ei;
function hs(r) {
  const t = r * Math.PI / 180;
  return [
    hr + ei * Math.cos(t),
    ur + ei * Math.sin(t)
  ];
}
const [_r, br] = hs(pr), [vr, yr] = hs(fr), La = `M ${_r.toFixed(2)} ${br.toFixed(2)} A ${ei} ${ei} 0 1 1 ${vr.toFixed(2)} ${yr.toFixed(2)}`, Bi = class Bi extends mt {
  constructor() {
    super(...arguments), this._ticker = new te(this), this._feedback = new Pt(this), this._gestures = new At({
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
    return ee(t, this.hass, [(e = this._config) == null ? void 0 : e.entity]);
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
                options: ie,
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
    var I, R, X;
    if (!this.hass || !this._config) return d``;
    const t = this.hass.states[this._config.entity];
    if (!t) return Gt(this._config.entity);
    const e = t.state === "unavailable" || t.state === "unknown", i = typeof this._config.min == "number" && !Number.isNaN(this._config.min) ? this._config.min : 0, n = typeof this._config.max == "number" && !Number.isNaN(this._config.max) ? this._config.max : 100, a = n - i, s = e ? NaN : Number(t.state), o = !Number.isNaN(s) && a > 0 ? Math.min(1, Math.max(0, (s - i) / a)) : 0, l = o * 100, m = this._config.unit ?? ((I = t == null ? void 0 : t.attributes) == null ? void 0 : I.unit_of_measurement) ?? "", h = this._config.name || ((R = t == null ? void 0 : t.attributes) == null ? void 0 : R.friendly_name) || this._config.entity, p = this._config.icon || ((X = t == null ? void 0 : t.attributes) == null ? void 0 : X.icon) || "mdi:gauge", u = ni(
      t,
      this._config.thresholds,
      this._config.auto_color !== !1
    ), g = k[this._config.accent || "cyan"] || k.cyan, y = u ? { hex: u.hex, bg: u.bg, border: u.border } : g, w = e ? "Unavailable" : m ? `${t.state}${m.length <= 2 ? "" : " "}${m}` : t.state, b = qt(
      t,
      this._config.secondary_info,
      w
    ), _ = (A) => m ? `${A}${m.length <= 2 ? "" : " "}${m}` : `${A}`, $ = this._config.style === "bar" ? "bar" : "arc", C = Ia * (1 - o), E = !e && o > 0, z = x(this._config.tap_action) || x(this._config.hold_action) || x(this._config.double_tap_action) || e;
    return d`
      <div
        class="card ${z ? "interactive" : ""} ${e ? "unavailable" : ""} ${this._feedback.stateClass}"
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
        ${this._feedback.renderConfirm()}
        <div class="header">
          <div
            class="icon-circle"
            style=${e ? "" : Ot(tt(y.hex, [56, 189, 248]), y.hex)}
          >
            <ha-icon .icon=${p}></ha-icon>
          </div>
          <div class="info">
            <div class="name" title=${h}>${h}</div>
            ${b ? d`<div class="sub">${b}</div>` : ""}
          </div>
          ${$ === "bar" ? d`
                <div class="bar-readout">
                  ${e ? d`<span class="bar-unavail">Unavailable</span>` : d`
                        <span
                          class="bar-value"
                          style="color:${F(y.hex)};"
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
                    ${Je`
                      <path
                        d=${La}
                        fill="none"
                        stroke="var(--mm-track)"
                        stroke-width="11"
                        stroke-linecap="round"
                      />
                      <path
                        class="arc-fill"
                        d=${La}
                        fill="none"
                        stroke=${y.hex}
                        stroke-width="11"
                        stroke-linecap="round"
                        stroke-dasharray=${Ia}
                        stroke-dashoffset=${C}
                        style=${`opacity:${E ? 1 : 0};filter:drop-shadow(0 0 5px ${y.border}) drop-shadow(0 0 12px ${y.bg});`}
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
                    style=${!e && l > 0 ? `width:${l}%;background:${y.hex};box-shadow:0 0 12px color-mix(in srgb, ${y.hex} 65%, transparent), 0 0 22px ${y.bg};` : "width:0%;background:transparent;box-shadow:none;"}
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
Bi.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, Bi.styles = [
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
let Bn = Bi;
xt("matte-gauge-card", Bn);
const ce = [248, 113, 113], Pe = [245, 158, 11], wr = [52, 211, 153], Ba = /* @__PURE__ */ new Set([
  "safety",
  "moisture",
  "smoke",
  "gas",
  "problem",
  "tamper",
  "battery"
]), xr = /* @__PURE__ */ new Set([
  "door",
  "window",
  "garage_door",
  "opening"
]), $r = {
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
}, Ui = class Ui extends mt {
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
        const h = bi(c.color, Pe), p = h[0] === ce[0] && h[1] === ce[1] && h[2] === ce[2], u = n ? `${t.state}${s ? ` ${s}` : ""}` : t.state;
        return {
          entityId: t.entity_id,
          name: a,
          detail: c.label || u,
          icon: c.icon || t.attributes.icon || "mdi:alert-circle-outline",
          rgb: h,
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
    const a = t.attributes.friendly_name || t.entity_id, s = this._config.include_unavailable !== !1;
    if (t.state === "unavailable")
      return s ? {
        entityId: t.entity_id,
        name: a,
        detail: "Unavailable",
        icon: t.attributes.icon || "mdi:alert-circle-outline",
        rgb: Pe,
        priority: 2,
        unavailable: !0
      } : null;
    if (!i) return null;
    const c = t.entity_id.split(".")[0], o = String(((p = t.attributes) == null ? void 0 : p.device_class) || "").toLowerCase(), l = t.entity_id.toLowerCase(), m = t.state.toLowerCase();
    if (c === "lock" && (m === "unlocked" || m === "jammed")) {
      const u = m === "jammed";
      return {
        entityId: t.entity_id,
        name: a,
        detail: u ? "Jammed" : "Unlocked",
        icon: t.attributes.icon || (u ? "mdi:lock-alert" : "mdi:lock-open-variant"),
        rgb: ce,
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
        rgb: ce,
        priority: 0,
        unavailable: !1
      };
    if (c === "vacuum" && m === "error")
      return {
        entityId: t.entity_id,
        name: a,
        detail: "Error",
        icon: t.attributes.icon || "mdi:robot-vacuum-alert",
        rgb: ce,
        priority: 0,
        unavailable: !1
      };
    const h = c === "binary_sensor" && (Ba.has(o) || xr.has(o));
    if ((c === "cover" || h) && (m === "on" || m === "open")) {
      const u = c === "binary_sensor" && Ba.has(o), g = $r[o] ?? {
        detail: "Open",
        icon: c === "cover" ? "mdi:blinds-open" : "mdi:alert-circle"
      };
      return {
        entityId: t.entity_id,
        name: a,
        detail: g.detail,
        icon: t.attributes.icon || g.icon,
        rgb: u ? ce : Pe,
        priority: u ? 0 : 1,
        unavailable: !1
      };
    }
    if (c !== "binary_sensor") {
      const u = Number(t.state), g = t.state !== "" && !Number.isNaN(u);
      if (g && (o === "battery" || l.includes("battery") || l.includes("charge_level"))) {
        const y = this._config.battery_threshold ?? 25;
        if (u <= y) {
          const w = u <= 15;
          return {
            entityId: t.entity_id,
            name: a,
            detail: `Low battery (${Math.round(u)}%)`,
            icon: t.attributes.icon || (w ? "mdi:battery-alert" : "mdi:battery-20"),
            rgb: w ? ce : Pe,
            priority: w ? 0 : 1,
            unavailable: !1
          };
        }
      }
      if (g && (o === "carbon_dioxide" || l.includes("co2"))) {
        const y = this._config.co2_threshold ?? 1e3;
        if (u >= y) {
          const w = u >= 1400;
          return {
            entityId: t.entity_id,
            name: a,
            detail: `CO₂ ${Math.round(u)} ppm`,
            icon: t.attributes.icon || "mdi:molecule-co2",
            rgb: w ? ce : Pe,
            priority: w ? 0 : 1,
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
    const e = this._getGesture(t.entityId), i = x(this._config.tap_action) || x(this._config.hold_action) || x(this._config.double_tap_action) || t.unavailable, n = Y(t.rgb), a = t.unavailable ? `border-color:${v(t.rgb, 0.28)};background:color-mix(in srgb, ${n} 4%, var(--mm-bg-inner));` : `border-color:${v(t.rgb, 0.4)};background:color-mix(in srgb, ${n} 7%, var(--mm-bg-inner));box-shadow:0 0 14px ${v(t.rgb, 0.14)};`, s = Ot(t.rgb, n);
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
            style=${t.unavailable ? "" : `color:${F(n)};`}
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
            style="background:${c.bg};color:${c.hex};box-shadow:0 0 14px ${v(wr, 0.22)};"
          >
            <ha-icon icon="mdi:check-circle-outline"></ha-icon>
          </div>
          <div class="text">
            <div class="name">${e}</div>
            <div class="detail" style="color:${F(c.hex)};">All clear</div>
          </div>
        </div>
      `;
    }
    this.toggleAttribute("hidden", !1);
    const n = t.some((c) => c.priority === 0) ? ce : Pe, a = Y(n), s = Number(this._config.columns) === 1 ? 1 : 2;
    return d`
      <div class="card ${this._feedback.stateClass}">
        ${this._feedback.renderConfirm()}
        <div class="header">
          <div class="title" title=${e}>${e}</div>
          <div
            class="count-badge tabular"
            style="background:${v(n, 0.18)};color:${F(a)};border-color:${v(n, 0.42)};box-shadow:0 0 12px ${v(n, 0.22)};"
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
Ui.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, Ui.styles = [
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
let Un = Ui;
xt("matte-attention-card", Un);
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
