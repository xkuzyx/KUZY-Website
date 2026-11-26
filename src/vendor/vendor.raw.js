(function() {
  const i = document.createElement("link").relList;
  if (i && i.supports && i.supports("modulepreload")) return;
  for (const u of document.querySelectorAll('link[rel="modulepreload"]')) o(u);
  new MutationObserver((u) => {
    for (const h of u) if (h.type === "childList") for (const f of h.addedNodes) f.tagName === "LINK" && f.rel === "modulepreload" && o(f);
  }).observe(document, { childList: true, subtree: true });
  function s(u) {
    const h = {};
    return u.integrity && (h.integrity = u.integrity), u.referrerPolicy && (h.referrerPolicy = u.referrerPolicy), u.crossOrigin === "use-credentials" ? h.credentials = "include" : u.crossOrigin === "anonymous" ? h.credentials = "omit" : h.credentials = "same-origin", h;
  }
  function o(u) {
    if (u.ep) return;
    u.ep = true;
    const h = s(u);
    fetch(u.href, h);
  }
})();
var Hc = { exports: {} }, ws = {};
var n0;
function ab() {
  if (n0) return ws;
  n0 = 1;
  var e = /* @__PURE__ */ Symbol.for("react.transitional.element"), i = /* @__PURE__ */ Symbol.for("react.fragment");
  function s(o, u, h) {
    var f = null;
    if (h !== void 0 && (f = "" + h), u.key !== void 0 && (f = "" + u.key), "key" in u) {
      h = {};
      for (var m in u) m !== "key" && (h[m] = u[m]);
    } else h = u;
    return u = h.ref, { $$typeof: e, type: o, key: f, ref: u !== void 0 ? u : null, props: h };
  }
  return ws.Fragment = i, ws.jsx = s, ws.jsxs = s, ws;
}
var i0;
function lb() {
  return i0 || (i0 = 1, Hc.exports = ab()), Hc.exports;
}
var v = lb(), kc = { exports: {} }, bt = {};
var a0;
function sb() {
  if (a0) return bt;
  a0 = 1;
  var e = /* @__PURE__ */ Symbol.for("react.transitional.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), s = /* @__PURE__ */ Symbol.for("react.fragment"), o = /* @__PURE__ */ Symbol.for("react.strict_mode"), u = /* @__PURE__ */ Symbol.for("react.profiler"), h = /* @__PURE__ */ Symbol.for("react.consumer"), f = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), y = /* @__PURE__ */ Symbol.for("react.suspense"), p = /* @__PURE__ */ Symbol.for("react.memo"), g = /* @__PURE__ */ Symbol.for("react.lazy"), x = /* @__PURE__ */ Symbol.for("react.activity"), S = Symbol.iterator;
  function E(w) {
    return w === null || typeof w != "object" ? null : (w = S && w[S] || w["@@iterator"], typeof w == "function" ? w : null);
  }
  var _ = { isMounted: function() {
    return false;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, N = Object.assign, M = {};
  function R(w, C, X) {
    this.props = w, this.context = C, this.refs = M, this.updater = X || _;
  }
  R.prototype.isReactComponent = {}, R.prototype.setState = function(w, C) {
    if (typeof w != "object" && typeof w != "function" && w != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, w, C, "setState");
  }, R.prototype.forceUpdate = function(w) {
    this.updater.enqueueForceUpdate(this, w, "forceUpdate");
  };
  function U() {
  }
  U.prototype = R.prototype;
  function B(w, C, X) {
    this.props = w, this.context = C, this.refs = M, this.updater = X || _;
  }
  var k = B.prototype = new U();
  k.constructor = B, N(k, R.prototype), k.isPureReactComponent = true;
  var Q = Array.isArray;
  function tt() {
  }
  var J = { H: null, A: null, T: null, S: null }, P = Object.prototype.hasOwnProperty;
  function I(w, C, X) {
    var W = X.ref;
    return { $$typeof: e, type: w, key: C, ref: W !== void 0 ? W : null, props: X };
  }
  function F(w, C) {
    return I(w.type, C, w.props);
  }
  function nt(w) {
    return typeof w == "object" && w !== null && w.$$typeof === e;
  }
  function ut(w) {
    var C = { "=": "=0", ":": "=2" };
    return "$" + w.replace(/[=:]/g, function(X) {
      return C[X];
    });
  }
  var mt = /\/+/g;
  function gt(w, C) {
    return typeof w == "object" && w !== null && w.key != null ? ut("" + w.key) : C.toString(36);
  }
  function yt(w) {
    switch (w.status) {
      case "fulfilled":
        return w.value;
      case "rejected":
        throw w.reason;
      default:
        switch (typeof w.status == "string" ? w.then(tt, tt) : (w.status = "pending", w.then(function(C) {
          w.status === "pending" && (w.status = "fulfilled", w.value = C);
        }, function(C) {
          w.status === "pending" && (w.status = "rejected", w.reason = C);
        })), w.status) {
          case "fulfilled":
            return w.value;
          case "rejected":
            throw w.reason;
        }
    }
    throw w;
  }
  function z(w, C, X, W, et) {
    var it = typeof w;
    (it === "undefined" || it === "boolean") && (w = null);
    var ot = false;
    if (w === null) ot = true;
    else switch (it) {
      case "bigint":
      case "string":
      case "number":
        ot = true;
        break;
      case "object":
        switch (w.$$typeof) {
          case e:
          case i:
            ot = true;
            break;
          case g:
            return ot = w._init, z(ot(w._payload), C, X, W, et);
        }
    }
    if (ot) return et = et(w), ot = W === "" ? "." + gt(w, 0) : W, Q(et) ? (X = "", ot != null && (X = ot.replace(mt, "$&/") + "/"), z(et, C, X, "", function(vt) {
      return vt;
    })) : et != null && (nt(et) && (et = F(et, X + (et.key == null || w && w.key === et.key ? "" : ("" + et.key).replace(mt, "$&/") + "/") + ot)), C.push(et)), 1;
    ot = 0;
    var Z = W === "" ? "." : W + ":";
    if (Q(w)) for (var at = 0; at < w.length; at++) W = w[at], it = Z + gt(W, at), ot += z(W, C, X, it, et);
    else if (at = E(w), typeof at == "function") for (w = at.call(w), at = 0; !(W = w.next()).done; ) W = W.value, it = Z + gt(W, at++), ot += z(W, C, X, it, et);
    else if (it === "object") {
      if (typeof w.then == "function") return z(yt(w), C, X, W, et);
      throw C = String(w), Error("Objects are not valid as a React child (found: " + (C === "[object Object]" ? "object with keys {" + Object.keys(w).join(", ") + "}" : C) + "). If you meant to render a collection of children, use an array instead.");
    }
    return ot;
  }
  function K(w, C, X) {
    if (w == null) return w;
    var W = [], et = 0;
    return z(w, W, "", "", function(it) {
      return C.call(X, it, et++);
    }), W;
  }
  function $(w) {
    if (w._status === -1) {
      var C = w._result;
      C = C(), C.then(function(X) {
        (w._status === 0 || w._status === -1) && (w._status = 1, w._result = X);
      }, function(X) {
        (w._status === 0 || w._status === -1) && (w._status = 2, w._result = X);
      }), w._status === -1 && (w._status = 0, w._result = C);
    }
    if (w._status === 1) return w._result.default;
    throw w._result;
  }
  var lt = typeof reportError == "function" ? reportError : function(w) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var C = new window.ErrorEvent("error", { bubbles: true, cancelable: true, message: typeof w == "object" && w !== null && typeof w.message == "string" ? String(w.message) : String(w), error: w });
      if (!window.dispatchEvent(C)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", w);
      return;
    }
    console.error(w);
  }, ct = { map: K, forEach: function(w, C, X) {
    K(w, function() {
      C.apply(this, arguments);
    }, X);
  }, count: function(w) {
    var C = 0;
    return K(w, function() {
      C++;
    }), C;
  }, toArray: function(w) {
    return K(w, function(C) {
      return C;
    }) || [];
  }, only: function(w) {
    if (!nt(w)) throw Error("React.Children.only expected to receive a single React element child.");
    return w;
  } };
  return bt.Activity = x, bt.Children = ct, bt.Component = R, bt.Fragment = s, bt.Profiler = u, bt.PureComponent = B, bt.StrictMode = o, bt.Suspense = y, bt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = J, bt.__COMPILER_RUNTIME = { __proto__: null, c: function(w) {
    return J.H.useMemoCache(w);
  } }, bt.cache = function(w) {
    return function() {
      return w.apply(null, arguments);
    };
  }, bt.cacheSignal = function() {
    return null;
  }, bt.cloneElement = function(w, C, X) {
    if (w == null) throw Error("The argument must be a React element, but you passed " + w + ".");
    var W = N({}, w.props), et = w.key;
    if (C != null) for (it in C.key !== void 0 && (et = "" + C.key), C) !P.call(C, it) || it === "key" || it === "__self" || it === "__source" || it === "ref" && C.ref === void 0 || (W[it] = C[it]);
    var it = arguments.length - 2;
    if (it === 1) W.children = X;
    else if (1 < it) {
      for (var ot = Array(it), Z = 0; Z < it; Z++) ot[Z] = arguments[Z + 2];
      W.children = ot;
    }
    return I(w.type, et, W);
  }, bt.createContext = function(w) {
    return w = { $$typeof: f, _currentValue: w, _currentValue2: w, _threadCount: 0, Provider: null, Consumer: null }, w.Provider = w, w.Consumer = { $$typeof: h, _context: w }, w;
  }, bt.createElement = function(w, C, X) {
    var W, et = {}, it = null;
    if (C != null) for (W in C.key !== void 0 && (it = "" + C.key), C) P.call(C, W) && W !== "key" && W !== "__self" && W !== "__source" && (et[W] = C[W]);
    var ot = arguments.length - 2;
    if (ot === 1) et.children = X;
    else if (1 < ot) {
      for (var Z = Array(ot), at = 0; at < ot; at++) Z[at] = arguments[at + 2];
      et.children = Z;
    }
    if (w && w.defaultProps) for (W in ot = w.defaultProps, ot) et[W] === void 0 && (et[W] = ot[W]);
    return I(w, it, et);
  }, bt.createRef = function() {
    return { current: null };
  }, bt.forwardRef = function(w) {
    return { $$typeof: m, render: w };
  }, bt.isValidElement = nt, bt.lazy = function(w) {
    return { $$typeof: g, _payload: { _status: -1, _result: w }, _init: $ };
  }, bt.memo = function(w, C) {
    return { $$typeof: p, type: w, compare: C === void 0 ? null : C };
  }, bt.startTransition = function(w) {
    var C = J.T, X = {};
    J.T = X;
    try {
      var W = w(), et = J.S;
      et !== null && et(X, W), typeof W == "object" && W !== null && typeof W.then == "function" && W.then(tt, lt);
    } catch (it) {
      lt(it);
    } finally {
      C !== null && X.types !== null && (C.types = X.types), J.T = C;
    }
  }, bt.unstable_useCacheRefresh = function() {
    return J.H.useCacheRefresh();
  }, bt.use = function(w) {
    return J.H.use(w);
  }, bt.useActionState = function(w, C, X) {
    return J.H.useActionState(w, C, X);
  }, bt.useCallback = function(w, C) {
    return J.H.useCallback(w, C);
  }, bt.useContext = function(w) {
    return J.H.useContext(w);
  }, bt.useDebugValue = function() {
  }, bt.useDeferredValue = function(w, C) {
    return J.H.useDeferredValue(w, C);
  }, bt.useEffect = function(w, C) {
    return J.H.useEffect(w, C);
  }, bt.useEffectEvent = function(w) {
    return J.H.useEffectEvent(w);
  }, bt.useId = function() {
    return J.H.useId();
  }, bt.useImperativeHandle = function(w, C, X) {
    return J.H.useImperativeHandle(w, C, X);
  }, bt.useInsertionEffect = function(w, C) {
    return J.H.useInsertionEffect(w, C);
  }, bt.useLayoutEffect = function(w, C) {
    return J.H.useLayoutEffect(w, C);
  }, bt.useMemo = function(w, C) {
    return J.H.useMemo(w, C);
  }, bt.useOptimistic = function(w, C) {
    return J.H.useOptimistic(w, C);
  }, bt.useReducer = function(w, C, X) {
    return J.H.useReducer(w, C, X);
  }, bt.useRef = function(w) {
    return J.H.useRef(w);
  }, bt.useState = function(w) {
    return J.H.useState(w);
  }, bt.useSyncExternalStore = function(w, C, X) {
    return J.H.useSyncExternalStore(w, C, X);
  }, bt.useTransition = function() {
    return J.H.useTransition();
  }, bt.version = "19.2.4", bt;
}
var l0;
function Ar() {
  return l0 || (l0 = 1, kc.exports = sb()), kc.exports;
}
var H = Ar(), Yc = { exports: {} }, Ts = {}, qc = { exports: {} }, Gc = {};
var s0;
function ob() {
  return s0 || (s0 = 1, (function(e) {
    function i(z, K) {
      var $ = z.length;
      z.push(K);
      t: for (; 0 < $; ) {
        var lt = $ - 1 >>> 1, ct = z[lt];
        if (0 < u(ct, K)) z[lt] = K, z[$] = ct, $ = lt;
        else break t;
      }
    }
    function s(z) {
      return z.length === 0 ? null : z[0];
    }
    function o(z) {
      if (z.length === 0) return null;
      var K = z[0], $ = z.pop();
      if ($ !== K) {
        z[0] = $;
        t: for (var lt = 0, ct = z.length, w = ct >>> 1; lt < w; ) {
          var C = 2 * (lt + 1) - 1, X = z[C], W = C + 1, et = z[W];
          if (0 > u(X, $)) W < ct && 0 > u(et, X) ? (z[lt] = et, z[W] = $, lt = W) : (z[lt] = X, z[C] = $, lt = C);
          else if (W < ct && 0 > u(et, $)) z[lt] = et, z[W] = $, lt = W;
          else break t;
        }
      }
      return K;
    }
    function u(z, K) {
      var $ = z.sortIndex - K.sortIndex;
      return $ !== 0 ? $ : z.id - K.id;
    }
    if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var h = performance;
      e.unstable_now = function() {
        return h.now();
      };
    } else {
      var f = Date, m = f.now();
      e.unstable_now = function() {
        return f.now() - m;
      };
    }
    var y = [], p = [], g = 1, x = null, S = 3, E = false, _ = false, N = false, M = false, R = typeof setTimeout == "function" ? setTimeout : null, U = typeof clearTimeout == "function" ? clearTimeout : null, B = typeof setImmediate < "u" ? setImmediate : null;
    function k(z) {
      for (var K = s(p); K !== null; ) {
        if (K.callback === null) o(p);
        else if (K.startTime <= z) o(p), K.sortIndex = K.expirationTime, i(y, K);
        else break;
        K = s(p);
      }
    }
    function Q(z) {
      if (N = false, k(z), !_) if (s(y) !== null) _ = true, tt || (tt = true, ut());
      else {
        var K = s(p);
        K !== null && yt(Q, K.startTime - z);
      }
    }
    var tt = false, J = -1, P = 5, I = -1;
    function F() {
      return M ? true : !(e.unstable_now() - I < P);
    }
    function nt() {
      if (M = false, tt) {
        var z = e.unstable_now();
        I = z;
        var K = true;
        try {
          t: {
            _ = false, N && (N = false, U(J), J = -1), E = true;
            var $ = S;
            try {
              e: {
                for (k(z), x = s(y); x !== null && !(x.expirationTime > z && F()); ) {
                  var lt = x.callback;
                  if (typeof lt == "function") {
                    x.callback = null, S = x.priorityLevel;
                    var ct = lt(x.expirationTime <= z);
                    if (z = e.unstable_now(), typeof ct == "function") {
                      x.callback = ct, k(z), K = true;
                      break e;
                    }
                    x === s(y) && o(y), k(z);
                  } else o(y);
                  x = s(y);
                }
                if (x !== null) K = true;
                else {
                  var w = s(p);
                  w !== null && yt(Q, w.startTime - z), K = false;
                }
              }
              break t;
            } finally {
              x = null, S = $, E = false;
            }
            K = void 0;
          }
        } finally {
          K ? ut() : tt = false;
        }
      }
    }
    var ut;
    if (typeof B == "function") ut = function() {
      B(nt);
    };
    else if (typeof MessageChannel < "u") {
      var mt = new MessageChannel(), gt = mt.port2;
      mt.port1.onmessage = nt, ut = function() {
        gt.postMessage(null);
      };
    } else ut = function() {
      R(nt, 0);
    };
    function yt(z, K) {
      J = R(function() {
        z(e.unstable_now());
      }, K);
    }
    e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(z) {
      z.callback = null;
    }, e.unstable_forceFrameRate = function(z) {
      0 > z || 125 < z ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P = 0 < z ? Math.floor(1e3 / z) : 5;
    }, e.unstable_getCurrentPriorityLevel = function() {
      return S;
    }, e.unstable_next = function(z) {
      switch (S) {
        case 1:
        case 2:
        case 3:
          var K = 3;
          break;
        default:
          K = S;
      }
      var $ = S;
      S = K;
      try {
        return z();
      } finally {
        S = $;
      }
    }, e.unstable_requestPaint = function() {
      M = true;
    }, e.unstable_runWithPriority = function(z, K) {
      switch (z) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          z = 3;
      }
      var $ = S;
      S = z;
      try {
        return K();
      } finally {
        S = $;
      }
    }, e.unstable_scheduleCallback = function(z, K, $) {
      var lt = e.unstable_now();
      switch (typeof $ == "object" && $ !== null ? ($ = $.delay, $ = typeof $ == "number" && 0 < $ ? lt + $ : lt) : $ = lt, z) {
        case 1:
          var ct = -1;
          break;
        case 2:
          ct = 250;
          break;
        case 5:
          ct = 1073741823;
          break;
        case 4:
          ct = 1e4;
          break;
        default:
          ct = 5e3;
      }
      return ct = $ + ct, z = { id: g++, callback: K, priorityLevel: z, startTime: $, expirationTime: ct, sortIndex: -1 }, $ > lt ? (z.sortIndex = $, i(p, z), s(y) === null && z === s(p) && (N ? (U(J), J = -1) : N = true, yt(Q, $ - lt))) : (z.sortIndex = ct, i(y, z), _ || E || (_ = true, tt || (tt = true, ut()))), z;
    }, e.unstable_shouldYield = F, e.unstable_wrapCallback = function(z) {
      var K = S;
      return function() {
        var $ = S;
        S = K;
        try {
          return z.apply(this, arguments);
        } finally {
          S = $;
        }
      };
    };
  })(Gc)), Gc;
}
var o0;
function rb() {
  return o0 || (o0 = 1, qc.exports = ob()), qc.exports;
}
var Xc = { exports: {} }, Xe = {};
var r0;
function ub() {
  if (r0) return Xe;
  r0 = 1;
  var e = Ar();
  function i(y) {
    var p = "https://react.dev/errors/" + y;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var g = 2; g < arguments.length; g++) p += "&args[]=" + encodeURIComponent(arguments[g]);
    }
    return "Minified React error #" + y + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s() {
  }
  var o = { d: { f: s, r: function() {
    throw Error(i(522));
  }, D: s, C: s, L: s, m: s, X: s, S: s, M: s }, p: 0, findDOMNode: null }, u = /* @__PURE__ */ Symbol.for("react.portal");
  function h(y, p, g) {
    var x = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: u, key: x == null ? null : "" + x, children: y, containerInfo: p, implementation: g };
  }
  var f = e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function m(y, p) {
    if (y === "font") return "";
    if (typeof p == "string") return p === "use-credentials" ? p : "";
  }
  return Xe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, Xe.createPortal = function(y, p) {
    var g = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11) throw Error(i(299));
    return h(y, p, null, g);
  }, Xe.flushSync = function(y) {
    var p = f.T, g = o.p;
    try {
      if (f.T = null, o.p = 2, y) return y();
    } finally {
      f.T = p, o.p = g, o.d.f();
    }
  }, Xe.preconnect = function(y, p) {
    typeof y == "string" && (p ? (p = p.crossOrigin, p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null, o.d.C(y, p));
  }, Xe.prefetchDNS = function(y) {
    typeof y == "string" && o.d.D(y);
  }, Xe.preinit = function(y, p) {
    if (typeof y == "string" && p && typeof p.as == "string") {
      var g = p.as, x = m(g, p.crossOrigin), S = typeof p.integrity == "string" ? p.integrity : void 0, E = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
      g === "style" ? o.d.S(y, typeof p.precedence == "string" ? p.precedence : void 0, { crossOrigin: x, integrity: S, fetchPriority: E }) : g === "script" && o.d.X(y, { crossOrigin: x, integrity: S, fetchPriority: E, nonce: typeof p.nonce == "string" ? p.nonce : void 0 });
    }
  }, Xe.preinitModule = function(y, p) {
    if (typeof y == "string") if (typeof p == "object" && p !== null) {
      if (p.as == null || p.as === "script") {
        var g = m(p.as, p.crossOrigin);
        o.d.M(y, { crossOrigin: g, integrity: typeof p.integrity == "string" ? p.integrity : void 0, nonce: typeof p.nonce == "string" ? p.nonce : void 0 });
      }
    } else p == null && o.d.M(y);
  }, Xe.preload = function(y, p) {
    if (typeof y == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
      var g = p.as, x = m(g, p.crossOrigin);
      o.d.L(y, g, { crossOrigin: x, integrity: typeof p.integrity == "string" ? p.integrity : void 0, nonce: typeof p.nonce == "string" ? p.nonce : void 0, type: typeof p.type == "string" ? p.type : void 0, fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0, referrerPolicy: typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0, imageSrcSet: typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0, imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0, media: typeof p.media == "string" ? p.media : void 0 });
    }
  }, Xe.preloadModule = function(y, p) {
    if (typeof y == "string") if (p) {
      var g = m(p.as, p.crossOrigin);
      o.d.m(y, { as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0, crossOrigin: g, integrity: typeof p.integrity == "string" ? p.integrity : void 0 });
    } else o.d.m(y);
  }, Xe.requestFormReset = function(y) {
    o.d.r(y);
  }, Xe.unstable_batchedUpdates = function(y, p) {
    return y(p);
  }, Xe.useFormState = function(y, p, g) {
    return f.H.useFormState(y, p, g);
  }, Xe.useFormStatus = function() {
    return f.H.useHostTransitionStatus();
  }, Xe.version = "19.2.4", Xe;
}
var u0;
function cb() {
  if (u0) return Xc.exports;
  u0 = 1;
  function e() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
    } catch (i) {
      console.error(i);
    }
  }
  return e(), Xc.exports = ub(), Xc.exports;
}
var c0;
function fb() {
  if (c0) return Ts;
  c0 = 1;
  var e = rb(), i = Ar(), s = cb();
  function o(t) {
    var n = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      n += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++) n += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + t + "; visit " + n + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function u(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function h(t) {
    var n = t, a = t;
    if (t.alternate) for (; n.return; ) n = n.return;
    else {
      t = n;
      do
        n = t, (n.flags & 4098) !== 0 && (a = n.return), t = n.return;
      while (t);
    }
    return n.tag === 3 ? a : null;
  }
  function f(t) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (n === null && (t = t.alternate, t !== null && (n = t.memoizedState)), n !== null) return n.dehydrated;
    }
    return null;
  }
  function m(t) {
    if (t.tag === 31) {
      var n = t.memoizedState;
      if (n === null && (t = t.alternate, t !== null && (n = t.memoizedState)), n !== null) return n.dehydrated;
    }
    return null;
  }
  function y(t) {
    if (h(t) !== t) throw Error(o(188));
  }
  function p(t) {
    var n = t.alternate;
    if (!n) {
      if (n = h(t), n === null) throw Error(o(188));
      return n !== t ? null : t;
    }
    for (var a = t, l = n; ; ) {
      var r = a.return;
      if (r === null) break;
      var c = r.alternate;
      if (c === null) {
        if (l = r.return, l !== null) {
          a = l;
          continue;
        }
        break;
      }
      if (r.child === c.child) {
        for (c = r.child; c; ) {
          if (c === a) return y(r), t;
          if (c === l) return y(r), n;
          c = c.sibling;
        }
        throw Error(o(188));
      }
      if (a.return !== l.return) a = r, l = c;
      else {
        for (var d = false, b = r.child; b; ) {
          if (b === a) {
            d = true, a = r, l = c;
            break;
          }
          if (b === l) {
            d = true, l = r, a = c;
            break;
          }
          b = b.sibling;
        }
        if (!d) {
          for (b = c.child; b; ) {
            if (b === a) {
              d = true, a = c, l = r;
              break;
            }
            if (b === l) {
              d = true, l = c, a = r;
              break;
            }
            b = b.sibling;
          }
          if (!d) throw Error(o(189));
        }
      }
      if (a.alternate !== l) throw Error(o(190));
    }
    if (a.tag !== 3) throw Error(o(188));
    return a.stateNode.current === a ? t : n;
  }
  function g(t) {
    var n = t.tag;
    if (n === 5 || n === 26 || n === 27 || n === 6) return t;
    for (t = t.child; t !== null; ) {
      if (n = g(t), n !== null) return n;
      t = t.sibling;
    }
    return null;
  }
  var x = Object.assign, S = /* @__PURE__ */ Symbol.for("react.element"), E = /* @__PURE__ */ Symbol.for("react.transitional.element"), _ = /* @__PURE__ */ Symbol.for("react.portal"), N = /* @__PURE__ */ Symbol.for("react.fragment"), M = /* @__PURE__ */ Symbol.for("react.strict_mode"), R = /* @__PURE__ */ Symbol.for("react.profiler"), U = /* @__PURE__ */ Symbol.for("react.consumer"), B = /* @__PURE__ */ Symbol.for("react.context"), k = /* @__PURE__ */ Symbol.for("react.forward_ref"), Q = /* @__PURE__ */ Symbol.for("react.suspense"), tt = /* @__PURE__ */ Symbol.for("react.suspense_list"), J = /* @__PURE__ */ Symbol.for("react.memo"), P = /* @__PURE__ */ Symbol.for("react.lazy"), I = /* @__PURE__ */ Symbol.for("react.activity"), F = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), nt = Symbol.iterator;
  function ut(t) {
    return t === null || typeof t != "object" ? null : (t = nt && t[nt] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var mt = /* @__PURE__ */ Symbol.for("react.client.reference");
  function gt(t) {
    if (t == null) return null;
    if (typeof t == "function") return t.$$typeof === mt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case N:
        return "Fragment";
      case R:
        return "Profiler";
      case M:
        return "StrictMode";
      case Q:
        return "Suspense";
      case tt:
        return "SuspenseList";
      case I:
        return "Activity";
    }
    if (typeof t == "object") switch (t.$$typeof) {
      case _:
        return "Portal";
      case B:
        return t.displayName || "Context";
      case U:
        return (t._context.displayName || "Context") + ".Consumer";
      case k:
        var n = t.render;
        return t = t.displayName, t || (t = n.displayName || n.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
      case J:
        return n = t.displayName || null, n !== null ? n : gt(t.type) || "Memo";
      case P:
        n = t._payload, t = t._init;
        try {
          return gt(t(n));
        } catch {
        }
    }
    return null;
  }
  var yt = Array.isArray, z = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, K = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, $ = { pending: false, data: null, method: null, action: null }, lt = [], ct = -1;
  function w(t) {
    return { current: t };
  }
  function C(t) {
    0 > ct || (t.current = lt[ct], lt[ct] = null, ct--);
  }
  function X(t, n) {
    ct++, lt[ct] = t.current, t.current = n;
  }
  var W = w(null), et = w(null), it = w(null), ot = w(null);
  function Z(t, n) {
    switch (X(it, n), X(et, t), X(W, null), n.nodeType) {
      case 9:
      case 11:
        t = (t = n.documentElement) && (t = t.namespaceURI) ? Ap(t) : 0;
        break;
      default:
        if (t = n.tagName, n = n.namespaceURI) n = Ap(n), t = _p(n, t);
        else switch (t) {
          case "svg":
            t = 1;
            break;
          case "math":
            t = 2;
            break;
          default:
            t = 0;
        }
    }
    C(W), X(W, t);
  }
  function at() {
    C(W), C(et), C(it);
  }
  function vt(t) {
    t.memoizedState !== null && X(ot, t);
    var n = W.current, a = _p(n, t.type);
    n !== a && (X(et, t), X(W, a));
  }
  function St(t) {
    et.current === t && (C(W), C(et)), ot.current === t && (C(ot), vs._currentValue = $);
  }
  var Et, Ht;
  function Ot(t) {
    if (Et === void 0) try {
      throw Error();
    } catch (a) {
      var n = a.stack.trim().match(/\n( *(at )?)/);
      Et = n && n[1] || "", Ht = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
    }
    return `
` + Et + t + Ht;
  }
  var ae = false;
  function Kt(t, n) {
    if (!t || ae) return "";
    ae = true;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = { DetermineComponentFrameRoot: function() {
        try {
          if (n) {
            var G = function() {
              throw Error();
            };
            if (Object.defineProperty(G.prototype, "props", { set: function() {
              throw Error();
            } }), typeof Reflect == "object" && Reflect.construct) {
              try {
                Reflect.construct(G, []);
              } catch (L) {
                var V = L;
              }
              Reflect.construct(t, [], G);
            } else {
              try {
                G.call();
              } catch (L) {
                V = L;
              }
              t.call(G.prototype);
            }
          } else {
            try {
              throw Error();
            } catch (L) {
              V = L;
            }
            (G = t()) && typeof G.catch == "function" && G.catch(function() {
            });
          }
        } catch (L) {
          if (L && V && typeof L.stack == "string") return [L.stack, V.stack];
        }
        return [null, null];
      } };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var r = Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot, "name");
      r && r.configurable && Object.defineProperty(l.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
      var c = l.DetermineComponentFrameRoot(), d = c[0], b = c[1];
      if (d && b) {
        var T = d.split(`
`), O = b.split(`
`);
        for (r = l = 0; l < T.length && !T[l].includes("DetermineComponentFrameRoot"); ) l++;
        for (; r < O.length && !O[r].includes("DetermineComponentFrameRoot"); ) r++;
        if (l === T.length || r === O.length) for (l = T.length - 1, r = O.length - 1; 1 <= l && 0 <= r && T[l] !== O[r]; ) r--;
        for (; 1 <= l && 0 <= r; l--, r--) if (T[l] !== O[r]) {
          if (l !== 1 || r !== 1) do
            if (l--, r--, 0 > r || T[l] !== O[r]) {
              var Y = `
` + T[l].replace(" at new ", " at ");
              return t.displayName && Y.includes("<anonymous>") && (Y = Y.replace("<anonymous>", t.displayName)), Y;
            }
          while (1 <= l && 0 <= r);
          break;
        }
      }
    } finally {
      ae = false, Error.prepareStackTrace = a;
    }
    return (a = t ? t.displayName || t.name : "") ? Ot(a) : "";
  }
  function ee(t, n) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Ot(t.type);
      case 16:
        return Ot("Lazy");
      case 13:
        return t.child !== n && n !== null ? Ot("Suspense Fallback") : Ot("Suspense");
      case 19:
        return Ot("SuspenseList");
      case 0:
      case 15:
        return Kt(t.type, false);
      case 11:
        return Kt(t.type.render, false);
      case 1:
        return Kt(t.type, true);
      case 31:
        return Ot("Activity");
      default:
        return "";
    }
  }
  function Jt(t) {
    try {
      var n = "", a = null;
      do
        n += ee(t, a), a = t, t = t.return;
      while (t);
      return n;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var Pt = Object.prototype.hasOwnProperty, kt = e.unstable_scheduleCallback, Gn = e.unstable_cancelCallback, jn = e.unstable_shouldYield, Nn = e.unstable_requestPaint, re = e.unstable_now, zn = e.unstable_getCurrentPriorityLevel, hn = e.unstable_ImmediatePriority, Be = e.unstable_UserBlockingPriority, _e = e.unstable_NormalPriority, Ze = e.unstable_LowPriority, Ue = e.unstable_IdlePriority, Qe = e.log, Dn = e.unstable_setDisableYieldValue, He = null, Zt = null;
  function he(t) {
    if (typeof Qe == "function" && Dn(t), Zt && typeof Zt.setStrictMode == "function") try {
      Zt.setStrictMode(He, t);
    } catch {
    }
  }
  var Vt = Math.clz32 ? Math.clz32 : Zn, dn = Math.log, Xn = Math.LN2;
  function Zn(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (dn(t) / Xn | 0) | 0;
  }
  var mn = 256, pn = 262144, Ke = 4194304;
  function ue(t) {
    var n = t & 42;
    if (n !== 0) return n;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return t & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function ke(t, n, a) {
    var l = t.pendingLanes;
    if (l === 0) return 0;
    var r = 0, c = t.suspendedLanes, d = t.pingedLanes;
    t = t.warmLanes;
    var b = l & 134217727;
    return b !== 0 ? (l = b & ~c, l !== 0 ? r = ue(l) : (d &= b, d !== 0 ? r = ue(d) : a || (a = b & ~t, a !== 0 && (r = ue(a))))) : (b = l & ~c, b !== 0 ? r = ue(b) : d !== 0 ? r = ue(d) : a || (a = l & ~t, a !== 0 && (r = ue(a)))), r === 0 ? 0 : n !== 0 && n !== r && (n & c) === 0 && (c = r & -r, a = n & -n, c >= a || c === 32 && (a & 4194048) !== 0) ? n : r;
  }
  function Se(t, n) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & n) === 0;
  }
  function li(t, n) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return n + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return n + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Qn() {
    var t = Ke;
    return Ke <<= 1, (Ke & 62914560) === 0 && (Ke = 4194304), t;
  }
  function Je(t) {
    for (var n = [], a = 0; 31 > a; a++) n.push(t);
    return n;
  }
  function Pe(t, n) {
    t.pendingLanes |= n, n !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function yn(t, n, a, l, r, c) {
    var d = t.pendingLanes;
    t.pendingLanes = a, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= a, t.entangledLanes &= a, t.errorRecoveryDisabledLanes &= a, t.shellSuspendCounter = 0;
    var b = t.entanglements, T = t.expirationTimes, O = t.hiddenUpdates;
    for (a = d & ~a; 0 < a; ) {
      var Y = 31 - Vt(a), G = 1 << Y;
      b[Y] = 0, T[Y] = -1;
      var V = O[Y];
      if (V !== null) for (O[Y] = null, Y = 0; Y < V.length; Y++) {
        var L = V[Y];
        L !== null && (L.lane &= -536870913);
      }
      a &= ~G;
    }
    l !== 0 && gn(t, l, 0), c !== 0 && r === 0 && t.tag !== 0 && (t.suspendedLanes |= c & ~(d & ~n));
  }
  function gn(t, n, a) {
    t.pendingLanes |= n, t.suspendedLanes &= ~n;
    var l = 31 - Vt(n);
    t.entangledLanes |= n, t.entanglements[l] = t.entanglements[l] | 1073741824 | a & 261930;
  }
  function Kn(t, n) {
    var a = t.entangledLanes |= n;
    for (t = t.entanglements; a; ) {
      var l = 31 - Vt(a), r = 1 << l;
      r & n | t[l] & n && (t[l] |= n), a &= ~r;
    }
  }
  function Ye(t, n) {
    var a = n & -n;
    return a = (a & 42) !== 0 ? 1 : Fe(a), (a & (t.suspendedLanes | n)) !== 0 ? 0 : a;
  }
  function Fe(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function ze(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function en() {
    var t = K.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : Pp(t.type));
  }
  function nn(t, n) {
    var a = K.p;
    try {
      return K.p = t, n();
    } finally {
      K.p = a;
    }
  }
  var de = Math.random().toString(36).slice(2), Lt = "__reactFiber$" + de, Yt = "__reactProps$" + de, Me = "__reactContainer$" + de, We = "__reactEvents$" + de, si = "__reactListeners$" + de, xt = "__reactHandles$" + de, Ft = "__reactResources$" + de, ne = "__reactMarker$" + de;
  function De(t) {
    delete t[Lt], delete t[Yt], delete t[We], delete t[si], delete t[xt];
  }
  function me(t) {
    var n = t[Lt];
    if (n) return n;
    for (var a = t.parentNode; a; ) {
      if (n = a[Me] || a[Lt]) {
        if (a = n.alternate, n.child !== null || a !== null && a.child !== null) for (t = Op(t); t !== null; ) {
          if (a = t[Lt]) return a;
          t = Op(t);
        }
        return n;
      }
      t = a, a = t.parentNode;
    }
    return null;
  }
  function qe(t) {
    if (t = t[Lt] || t[Me]) {
      var n = t.tag;
      if (n === 5 || n === 6 || n === 13 || n === 31 || n === 26 || n === 27 || n === 3) return t;
    }
    return null;
  }
  function an(t) {
    var n = t.tag;
    if (n === 5 || n === 26 || n === 27 || n === 6) return t.stateNode;
    throw Error(o(33));
  }
  function vn(t) {
    var n = t[Ft];
    return n || (n = t[Ft] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), n;
  }
  function Wt(t) {
    t[ne] = true;
  }
  var pa = /* @__PURE__ */ new Set(), ya = {};
  function Jn(t, n) {
    bn(t, n), bn(t + "Capture", n);
  }
  function bn(t, n) {
    for (ya[t] = n, t = 0; t < n.length; t++) pa.add(n[t]);
  }
  var Li = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), ka = {}, mi = {};
  function Bi(t) {
    return Pt.call(mi, t) ? true : Pt.call(ka, t) ? false : Li.test(t) ? mi[t] = true : (ka[t] = true, false);
  }
  function Pn(t, n, a) {
    if (Bi(n)) if (a === null) t.removeAttribute(n);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
          t.removeAttribute(n);
          return;
        case "boolean":
          var l = n.toLowerCase().slice(0, 5);
          if (l !== "data-" && l !== "aria-") {
            t.removeAttribute(n);
            return;
          }
      }
      t.setAttribute(n, "" + a);
    }
  }
  function Fn(t, n, a) {
    if (a === null) t.removeAttribute(n);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(n);
          return;
      }
      t.setAttribute(n, "" + a);
    }
  }
  function Ge(t, n, a, l) {
    if (l === null) t.removeAttribute(a);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(a);
          return;
      }
      t.setAttributeNS(n, a, "" + l);
    }
  }
  function we(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function pi(t) {
    var n = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (n === "checkbox" || n === "radio");
  }
  function Ya(t, n, a) {
    var l = Object.getOwnPropertyDescriptor(t.constructor.prototype, n);
    if (!t.hasOwnProperty(n) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var r = l.get, c = l.set;
      return Object.defineProperty(t, n, { configurable: true, get: function() {
        return r.call(this);
      }, set: function(d) {
        a = "" + d, c.call(this, d);
      } }), Object.defineProperty(t, n, { enumerable: l.enumerable }), { getValue: function() {
        return a;
      }, setValue: function(d) {
        a = "" + d;
      }, stopTracking: function() {
        t._valueTracker = null, delete t[n];
      } };
    }
  }
  function yi(t) {
    if (!t._valueTracker) {
      var n = pi(t) ? "checked" : "value";
      t._valueTracker = Ya(t, n, "" + t[n]);
    }
  }
  function vh(t) {
    if (!t) return false;
    var n = t._valueTracker;
    if (!n) return true;
    var a = n.getValue(), l = "";
    return t && (l = pi(t) ? t.checked ? "true" : "false" : t.value), t = l, t !== a ? (n.setValue(t), true) : false;
  }
  function Ys(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  var $g = /[\n"\\]/g;
  function Cn(t) {
    return t.replace($g, function(n) {
      return "\\" + n.charCodeAt(0).toString(16) + " ";
    });
  }
  function Or(t, n, a, l, r, c, d, b) {
    t.name = "", d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" ? t.type = d : t.removeAttribute("type"), n != null ? d === "number" ? (n === 0 && t.value === "" || t.value != n) && (t.value = "" + we(n)) : t.value !== "" + we(n) && (t.value = "" + we(n)) : d !== "submit" && d !== "reset" || t.removeAttribute("value"), n != null ? Rr(t, d, we(n)) : a != null ? Rr(t, d, we(a)) : l != null && t.removeAttribute("value"), r == null && c != null && (t.defaultChecked = !!c), r != null && (t.checked = r && typeof r != "function" && typeof r != "symbol"), b != null && typeof b != "function" && typeof b != "symbol" && typeof b != "boolean" ? t.name = "" + we(b) : t.removeAttribute("name");
  }
  function bh(t, n, a, l, r, c, d, b) {
    if (c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (t.type = c), n != null || a != null) {
      if (!(c !== "submit" && c !== "reset" || n != null)) {
        yi(t);
        return;
      }
      a = a != null ? "" + we(a) : "", n = n != null ? "" + we(n) : a, b || n === t.value || (t.value = n), t.defaultValue = n;
    }
    l = l ?? r, l = typeof l != "function" && typeof l != "symbol" && !!l, t.checked = b ? t.checked : !!l, t.defaultChecked = !!l, d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" && (t.name = d), yi(t);
  }
  function Rr(t, n, a) {
    n === "number" && Ys(t.ownerDocument) === t || t.defaultValue === "" + a || (t.defaultValue = "" + a);
  }
  function qa(t, n, a, l) {
    if (t = t.options, n) {
      n = {};
      for (var r = 0; r < a.length; r++) n["$" + a[r]] = true;
      for (a = 0; a < t.length; a++) r = n.hasOwnProperty("$" + t[a].value), t[a].selected !== r && (t[a].selected = r), r && l && (t[a].defaultSelected = true);
    } else {
      for (a = "" + we(a), n = null, r = 0; r < t.length; r++) {
        if (t[r].value === a) {
          t[r].selected = true, l && (t[r].defaultSelected = true);
          return;
        }
        n !== null || t[r].disabled || (n = t[r]);
      }
      n !== null && (n.selected = true);
    }
  }
  function xh(t, n, a) {
    if (n != null && (n = "" + we(n), n !== t.value && (t.value = n), a == null)) {
      t.defaultValue !== n && (t.defaultValue = n);
      return;
    }
    t.defaultValue = a != null ? "" + we(a) : "";
  }
  function Sh(t, n, a, l) {
    if (n == null) {
      if (l != null) {
        if (a != null) throw Error(o(92));
        if (yt(l)) {
          if (1 < l.length) throw Error(o(93));
          l = l[0];
        }
        a = l;
      }
      a == null && (a = ""), n = a;
    }
    a = we(n), t.defaultValue = a, l = t.textContent, l === a && l !== "" && l !== null && (t.value = l), yi(t);
  }
  function Ga(t, n) {
    if (n) {
      var a = t.firstChild;
      if (a && a === t.lastChild && a.nodeType === 3) {
        a.nodeValue = n;
        return;
      }
    }
    t.textContent = n;
  }
  var Ig = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
  function wh(t, n, a) {
    var l = n.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? l ? t.setProperty(n, "") : n === "float" ? t.cssFloat = "" : t[n] = "" : l ? t.setProperty(n, a) : typeof a != "number" || a === 0 || Ig.has(n) ? n === "float" ? t.cssFloat = a : t[n] = ("" + a).trim() : t[n] = a + "px";
  }
  function Th(t, n, a) {
    if (n != null && typeof n != "object") throw Error(o(62));
    if (t = t.style, a != null) {
      for (var l in a) !a.hasOwnProperty(l) || n != null && n.hasOwnProperty(l) || (l.indexOf("--") === 0 ? t.setProperty(l, "") : l === "float" ? t.cssFloat = "" : t[l] = "");
      for (var r in n) l = n[r], n.hasOwnProperty(r) && a[r] !== l && wh(t, r, l);
    } else for (var c in n) n.hasOwnProperty(c) && wh(t, c, n[c]);
  }
  function Vr(t) {
    if (t.indexOf("-") === -1) return false;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return false;
      default:
        return true;
    }
  }
  var tv = /* @__PURE__ */ new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]]), ev = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function qs(t) {
    return ev.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function gi() {
  }
  var Lr = null;
  function Br(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Xa = null, Za = null;
  function Eh(t) {
    var n = qe(t);
    if (n && (t = n.stateNode)) {
      var a = t[Yt] || null;
      t: switch (t = n.stateNode, n.type) {
        case "input":
          if (Or(t, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name), n = a.name, a.type === "radio" && n != null) {
            for (a = t; a.parentNode; ) a = a.parentNode;
            for (a = a.querySelectorAll('input[name="' + Cn("" + n) + '"][type="radio"]'), n = 0; n < a.length; n++) {
              var l = a[n];
              if (l !== t && l.form === t.form) {
                var r = l[Yt] || null;
                if (!r) throw Error(o(90));
                Or(l, r.value, r.defaultValue, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name);
              }
            }
            for (n = 0; n < a.length; n++) l = a[n], l.form === t.form && vh(l);
          }
          break t;
        case "textarea":
          xh(t, a.value, a.defaultValue);
          break t;
        case "select":
          n = a.value, n != null && qa(t, !!a.multiple, n, false);
      }
    }
  }
  var Ur = false;
  function Ah(t, n, a) {
    if (Ur) return t(n, a);
    Ur = true;
    try {
      var l = t(n);
      return l;
    } finally {
      if (Ur = false, (Xa !== null || Za !== null) && (zo(), Xa && (n = Xa, t = Za, Za = Xa = null, Eh(n), t))) for (n = 0; n < t.length; n++) Eh(t[n]);
    }
  }
  function Vl(t, n) {
    var a = t.stateNode;
    if (a === null) return null;
    var l = a[Yt] || null;
    if (l === null) return null;
    a = l[n];
    t: switch (n) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (l = !l.disabled) || (t = t.type, l = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !l;
        break t;
      default:
        t = false;
    }
    if (t) return null;
    if (a && typeof a != "function") throw Error(o(231, n, typeof a));
    return a;
  }
  var vi = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Hr = false;
  if (vi) try {
    var Ll = {};
    Object.defineProperty(Ll, "passive", { get: function() {
      Hr = true;
    } }), window.addEventListener("test", Ll, Ll), window.removeEventListener("test", Ll, Ll);
  } catch {
    Hr = false;
  }
  var Ui = null, kr = null, Gs = null;
  function _h() {
    if (Gs) return Gs;
    var t, n = kr, a = n.length, l, r = "value" in Ui ? Ui.value : Ui.textContent, c = r.length;
    for (t = 0; t < a && n[t] === r[t]; t++) ;
    var d = a - t;
    for (l = 1; l <= d && n[a - l] === r[c - l]; l++) ;
    return Gs = r.slice(t, 1 < l ? 1 - l : void 0);
  }
  function Xs(t) {
    var n = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && n === 13 && (t = 13)) : t = n, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Zs() {
    return true;
  }
  function Mh() {
    return false;
  }
  function ln(t) {
    function n(a, l, r, c, d) {
      this._reactName = a, this._targetInst = r, this.type = l, this.nativeEvent = c, this.target = d, this.currentTarget = null;
      for (var b in t) t.hasOwnProperty(b) && (a = t[b], this[b] = a ? a(c) : c[b]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === false) ? Zs : Mh, this.isPropagationStopped = Mh, this;
    }
    return x(n.prototype, { preventDefault: function() {
      this.defaultPrevented = true;
      var a = this.nativeEvent;
      a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = false), this.isDefaultPrevented = Zs);
    }, stopPropagation: function() {
      var a = this.nativeEvent;
      a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = true), this.isPropagationStopped = Zs);
    }, persist: function() {
    }, isPersistent: Zs }), n;
  }
  var ga = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(t) {
    return t.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Qs = ln(ga), Bl = x({}, ga, { view: 0, detail: 0 }), nv = ln(Bl), Yr, qr, Ul, Ks = x({}, Bl, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Xr, button: 0, buttons: 0, relatedTarget: function(t) {
    return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
  }, movementX: function(t) {
    return "movementX" in t ? t.movementX : (t !== Ul && (Ul && t.type === "mousemove" ? (Yr = t.screenX - Ul.screenX, qr = t.screenY - Ul.screenY) : qr = Yr = 0, Ul = t), Yr);
  }, movementY: function(t) {
    return "movementY" in t ? t.movementY : qr;
  } }), jh = ln(Ks), iv = x({}, Ks, { dataTransfer: 0 }), av = ln(iv), lv = x({}, Bl, { relatedTarget: 0 }), Gr = ln(lv), sv = x({}, ga, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), ov = ln(sv), rv = x({}, ga, { clipboardData: function(t) {
    return "clipboardData" in t ? t.clipboardData : window.clipboardData;
  } }), uv = ln(rv), cv = x({}, ga, { data: 0 }), Nh = ln(cv), fv = { Esc: "Escape", Spacebar: " ", Left: "ArrowLeft", Up: "ArrowUp", Right: "ArrowRight", Down: "ArrowDown", Del: "Delete", Win: "OS", Menu: "ContextMenu", Apps: "ContextMenu", Scroll: "ScrollLock", MozPrintableKey: "Unidentified" }, hv = { 8: "Backspace", 9: "Tab", 12: "Clear", 13: "Enter", 16: "Shift", 17: "Control", 18: "Alt", 19: "Pause", 20: "CapsLock", 27: "Escape", 32: " ", 33: "PageUp", 34: "PageDown", 35: "End", 36: "Home", 37: "ArrowLeft", 38: "ArrowUp", 39: "ArrowRight", 40: "ArrowDown", 45: "Insert", 46: "Delete", 112: "F1", 113: "F2", 114: "F3", 115: "F4", 116: "F5", 117: "F6", 118: "F7", 119: "F8", 120: "F9", 121: "F10", 122: "F11", 123: "F12", 144: "NumLock", 145: "ScrollLock", 224: "Meta" }, dv = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function mv(t) {
    var n = this.nativeEvent;
    return n.getModifierState ? n.getModifierState(t) : (t = dv[t]) ? !!n[t] : false;
  }
  function Xr() {
    return mv;
  }
  var pv = x({}, Bl, { key: function(t) {
    if (t.key) {
      var n = fv[t.key] || t.key;
      if (n !== "Unidentified") return n;
    }
    return t.type === "keypress" ? (t = Xs(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? hv[t.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Xr, charCode: function(t) {
    return t.type === "keypress" ? Xs(t) : 0;
  }, keyCode: function(t) {
    return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
  }, which: function(t) {
    return t.type === "keypress" ? Xs(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
  } }), yv = ln(pv), gv = x({}, Ks, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), zh = ln(gv), vv = x({}, Bl, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Xr }), bv = ln(vv), xv = x({}, ga, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Sv = ln(xv), wv = x({}, Ks, { deltaX: function(t) {
    return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
  }, deltaY: function(t) {
    return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
  }, deltaZ: 0, deltaMode: 0 }), Tv = ln(wv), Ev = x({}, ga, { newState: 0, oldState: 0 }), Av = ln(Ev), _v = [9, 13, 27, 32], Zr = vi && "CompositionEvent" in window, Hl = null;
  vi && "documentMode" in document && (Hl = document.documentMode);
  var Mv = vi && "TextEvent" in window && !Hl, Dh = vi && (!Zr || Hl && 8 < Hl && 11 >= Hl), Ch = " ", Oh = false;
  function Rh(t, n) {
    switch (t) {
      case "keyup":
        return _v.indexOf(n.keyCode) !== -1;
      case "keydown":
        return n.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return true;
      default:
        return false;
    }
  }
  function Vh(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Qa = false;
  function jv(t, n) {
    switch (t) {
      case "compositionend":
        return Vh(n);
      case "keypress":
        return n.which !== 32 ? null : (Oh = true, Ch);
      case "textInput":
        return t = n.data, t === Ch && Oh ? null : t;
      default:
        return null;
    }
  }
  function Nv(t, n) {
    if (Qa) return t === "compositionend" || !Zr && Rh(t, n) ? (t = _h(), Gs = kr = Ui = null, Qa = false, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(n.ctrlKey || n.altKey || n.metaKey) || n.ctrlKey && n.altKey) {
          if (n.char && 1 < n.char.length) return n.char;
          if (n.which) return String.fromCharCode(n.which);
        }
        return null;
      case "compositionend":
        return Dh && n.locale !== "ko" ? null : n.data;
      default:
        return null;
    }
  }
  var zv = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
  function Lh(t) {
    var n = t && t.nodeName && t.nodeName.toLowerCase();
    return n === "input" ? !!zv[t.type] : n === "textarea";
  }
  function Bh(t, n, a, l) {
    Xa ? Za ? Za.push(l) : Za = [l] : Xa = l, n = Bo(n, "onChange"), 0 < n.length && (a = new Qs("onChange", "change", null, a, l), t.push({ event: a, listeners: n }));
  }
  var kl = null, Yl = null;
  function Dv(t) {
    bp(t, 0);
  }
  function Js(t) {
    var n = an(t);
    if (vh(n)) return t;
  }
  function Uh(t, n) {
    if (t === "change") return n;
  }
  var Hh = false;
  if (vi) {
    var Qr;
    if (vi) {
      var Kr = "oninput" in document;
      if (!Kr) {
        var kh = document.createElement("div");
        kh.setAttribute("oninput", "return;"), Kr = typeof kh.oninput == "function";
      }
      Qr = Kr;
    } else Qr = false;
    Hh = Qr && (!document.documentMode || 9 < document.documentMode);
  }
  function Yh() {
    kl && (kl.detachEvent("onpropertychange", qh), Yl = kl = null);
  }
  function qh(t) {
    if (t.propertyName === "value" && Js(Yl)) {
      var n = [];
      Bh(n, Yl, t, Br(t)), Ah(Dv, n);
    }
  }
  function Cv(t, n, a) {
    t === "focusin" ? (Yh(), kl = n, Yl = a, kl.attachEvent("onpropertychange", qh)) : t === "focusout" && Yh();
  }
  function Ov(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown") return Js(Yl);
  }
  function Rv(t, n) {
    if (t === "click") return Js(n);
  }
  function Vv(t, n) {
    if (t === "input" || t === "change") return Js(n);
  }
  function Lv(t, n) {
    return t === n && (t !== 0 || 1 / t === 1 / n) || t !== t && n !== n;
  }
  var xn = typeof Object.is == "function" ? Object.is : Lv;
  function ql(t, n) {
    if (xn(t, n)) return true;
    if (typeof t != "object" || t === null || typeof n != "object" || n === null) return false;
    var a = Object.keys(t), l = Object.keys(n);
    if (a.length !== l.length) return false;
    for (l = 0; l < a.length; l++) {
      var r = a[l];
      if (!Pt.call(n, r) || !xn(t[r], n[r])) return false;
    }
    return true;
  }
  function Gh(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Xh(t, n) {
    var a = Gh(t);
    t = 0;
    for (var l; a; ) {
      if (a.nodeType === 3) {
        if (l = t + a.textContent.length, t <= n && l >= n) return { node: a, offset: n - t };
        t = l;
      }
      t: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break t;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = Gh(a);
    }
  }
  function Zh(t, n) {
    return t && n ? t === n ? true : t && t.nodeType === 3 ? false : n && n.nodeType === 3 ? Zh(t, n.parentNode) : "contains" in t ? t.contains(n) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(n) & 16) : false : false;
  }
  function Qh(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var n = Ys(t.document); n instanceof t.HTMLIFrameElement; ) {
      try {
        var a = typeof n.contentWindow.location.href == "string";
      } catch {
        a = false;
      }
      if (a) t = n.contentWindow;
      else break;
      n = Ys(t.document);
    }
    return n;
  }
  function Jr(t) {
    var n = t && t.nodeName && t.nodeName.toLowerCase();
    return n && (n === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || n === "textarea" || t.contentEditable === "true");
  }
  var Bv = vi && "documentMode" in document && 11 >= document.documentMode, Ka = null, Pr = null, Gl = null, Fr = false;
  function Kh(t, n, a) {
    var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    Fr || Ka == null || Ka !== Ys(l) || (l = Ka, "selectionStart" in l && Jr(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = { anchorNode: l.anchorNode, anchorOffset: l.anchorOffset, focusNode: l.focusNode, focusOffset: l.focusOffset }), Gl && ql(Gl, l) || (Gl = l, l = Bo(Pr, "onSelect"), 0 < l.length && (n = new Qs("onSelect", "select", null, n, a), t.push({ event: n, listeners: l }), n.target = Ka)));
  }
  function va(t, n) {
    var a = {};
    return a[t.toLowerCase()] = n.toLowerCase(), a["Webkit" + t] = "webkit" + n, a["Moz" + t] = "moz" + n, a;
  }
  var Ja = { animationend: va("Animation", "AnimationEnd"), animationiteration: va("Animation", "AnimationIteration"), animationstart: va("Animation", "AnimationStart"), transitionrun: va("Transition", "TransitionRun"), transitionstart: va("Transition", "TransitionStart"), transitioncancel: va("Transition", "TransitionCancel"), transitionend: va("Transition", "TransitionEnd") }, Wr = {}, Jh = {};
  vi && (Jh = document.createElement("div").style, "AnimationEvent" in window || (delete Ja.animationend.animation, delete Ja.animationiteration.animation, delete Ja.animationstart.animation), "TransitionEvent" in window || delete Ja.transitionend.transition);
  function ba(t) {
    if (Wr[t]) return Wr[t];
    if (!Ja[t]) return t;
    var n = Ja[t], a;
    for (a in n) if (n.hasOwnProperty(a) && a in Jh) return Wr[t] = n[a];
    return t;
  }
  var Ph = ba("animationend"), Fh = ba("animationiteration"), Wh = ba("animationstart"), Uv = ba("transitionrun"), Hv = ba("transitionstart"), kv = ba("transitioncancel"), $h = ba("transitionend"), Ih = /* @__PURE__ */ new Map(), $r = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  $r.push("scrollEnd");
  function Wn(t, n) {
    Ih.set(t, n), Jn(n, [t]);
  }
  var Ps = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var n = new window.ErrorEvent("error", { bubbles: true, cancelable: true, message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t), error: t });
      if (!window.dispatchEvent(n)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, On = [], Pa = 0, Ir = 0;
  function Fs() {
    for (var t = Pa, n = Ir = Pa = 0; n < t; ) {
      var a = On[n];
      On[n++] = null;
      var l = On[n];
      On[n++] = null;
      var r = On[n];
      On[n++] = null;
      var c = On[n];
      if (On[n++] = null, l !== null && r !== null) {
        var d = l.pending;
        d === null ? r.next = r : (r.next = d.next, d.next = r), l.pending = r;
      }
      c !== 0 && td(a, r, c);
    }
  }
  function Ws(t, n, a, l) {
    On[Pa++] = t, On[Pa++] = n, On[Pa++] = a, On[Pa++] = l, Ir |= l, t.lanes |= l, t = t.alternate, t !== null && (t.lanes |= l);
  }
  function tu(t, n, a, l) {
    return Ws(t, n, a, l), $s(t);
  }
  function xa(t, n) {
    return Ws(t, null, null, n), $s(t);
  }
  function td(t, n, a) {
    t.lanes |= a;
    var l = t.alternate;
    l !== null && (l.lanes |= a);
    for (var r = false, c = t.return; c !== null; ) c.childLanes |= a, l = c.alternate, l !== null && (l.childLanes |= a), c.tag === 22 && (t = c.stateNode, t === null || t._visibility & 1 || (r = true)), t = c, c = c.return;
    return t.tag === 3 ? (c = t.stateNode, r && n !== null && (r = 31 - Vt(a), t = c.hiddenUpdates, l = t[r], l === null ? t[r] = [n] : l.push(n), n.lane = a | 536870912), c) : null;
  }
  function $s(t) {
    if (50 < fs) throw fs = 0, uc = null, Error(o(185));
    for (var n = t.return; n !== null; ) t = n, n = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Fa = {};
  function Yv(t, n, a, l) {
    this.tag = t, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = n, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Sn(t, n, a, l) {
    return new Yv(t, n, a, l);
  }
  function eu(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function bi(t, n) {
    var a = t.alternate;
    return a === null ? (a = Sn(t.tag, n, t.key, t.mode), a.elementType = t.elementType, a.type = t.type, a.stateNode = t.stateNode, a.alternate = t, t.alternate = a) : (a.pendingProps = n, a.type = t.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = t.flags & 65011712, a.childLanes = t.childLanes, a.lanes = t.lanes, a.child = t.child, a.memoizedProps = t.memoizedProps, a.memoizedState = t.memoizedState, a.updateQueue = t.updateQueue, n = t.dependencies, a.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }, a.sibling = t.sibling, a.index = t.index, a.ref = t.ref, a.refCleanup = t.refCleanup, a;
  }
  function ed(t, n) {
    t.flags &= 65011714;
    var a = t.alternate;
    return a === null ? (t.childLanes = 0, t.lanes = n, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = a.childLanes, t.lanes = a.lanes, t.child = a.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = a.memoizedProps, t.memoizedState = a.memoizedState, t.updateQueue = a.updateQueue, t.type = a.type, n = a.dependencies, t.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }), t;
  }
  function Is(t, n, a, l, r, c) {
    var d = 0;
    if (l = t, typeof t == "function") eu(t) && (d = 1);
    else if (typeof t == "string") d = Q2(t, a, W.current) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else t: switch (t) {
      case I:
        return t = Sn(31, a, n, r), t.elementType = I, t.lanes = c, t;
      case N:
        return Sa(a.children, r, c, n);
      case M:
        d = 8, r |= 24;
        break;
      case R:
        return t = Sn(12, a, n, r | 2), t.elementType = R, t.lanes = c, t;
      case Q:
        return t = Sn(13, a, n, r), t.elementType = Q, t.lanes = c, t;
      case tt:
        return t = Sn(19, a, n, r), t.elementType = tt, t.lanes = c, t;
      default:
        if (typeof t == "object" && t !== null) switch (t.$$typeof) {
          case B:
            d = 10;
            break t;
          case U:
            d = 9;
            break t;
          case k:
            d = 11;
            break t;
          case J:
            d = 14;
            break t;
          case P:
            d = 16, l = null;
            break t;
        }
        d = 29, a = Error(o(130, t === null ? "null" : typeof t, "")), l = null;
    }
    return n = Sn(d, a, n, r), n.elementType = t, n.type = l, n.lanes = c, n;
  }
  function Sa(t, n, a, l) {
    return t = Sn(7, t, l, n), t.lanes = a, t;
  }
  function nu(t, n, a) {
    return t = Sn(6, t, null, n), t.lanes = a, t;
  }
  function nd(t) {
    var n = Sn(18, null, null, 0);
    return n.stateNode = t, n;
  }
  function iu(t, n, a) {
    return n = Sn(4, t.children !== null ? t.children : [], t.key, n), n.lanes = a, n.stateNode = { containerInfo: t.containerInfo, pendingChildren: null, implementation: t.implementation }, n;
  }
  var id = /* @__PURE__ */ new WeakMap();
  function Rn(t, n) {
    if (typeof t == "object" && t !== null) {
      var a = id.get(t);
      return a !== void 0 ? a : (n = { value: t, source: n, stack: Jt(n) }, id.set(t, n), n);
    }
    return { value: t, source: n, stack: Jt(n) };
  }
  var Wa = [], $a = 0, to = null, Xl = 0, Vn = [], Ln = 0, Hi = null, oi = 1, ri = "";
  function xi(t, n) {
    Wa[$a++] = Xl, Wa[$a++] = to, to = t, Xl = n;
  }
  function ad(t, n, a) {
    Vn[Ln++] = oi, Vn[Ln++] = ri, Vn[Ln++] = Hi, Hi = t;
    var l = oi;
    t = ri;
    var r = 32 - Vt(l) - 1;
    l &= ~(1 << r), a += 1;
    var c = 32 - Vt(n) + r;
    if (30 < c) {
      var d = r - r % 5;
      c = (l & (1 << d) - 1).toString(32), l >>= d, r -= d, oi = 1 << 32 - Vt(n) + r | a << r | l, ri = c + t;
    } else oi = 1 << c | a << r | l, ri = t;
  }
  function au(t) {
    t.return !== null && (xi(t, 1), ad(t, 1, 0));
  }
  function lu(t) {
    for (; t === to; ) to = Wa[--$a], Wa[$a] = null, Xl = Wa[--$a], Wa[$a] = null;
    for (; t === Hi; ) Hi = Vn[--Ln], Vn[Ln] = null, ri = Vn[--Ln], Vn[Ln] = null, oi = Vn[--Ln], Vn[Ln] = null;
  }
  function ld(t, n) {
    Vn[Ln++] = oi, Vn[Ln++] = ri, Vn[Ln++] = Hi, oi = n.id, ri = n.overflow, Hi = t;
  }
  var Ce = null, $t = null, Nt = false, ki = null, Bn = false, su = Error(o(519));
  function Yi(t) {
    var n = Error(o(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
    throw Zl(Rn(n, t)), su;
  }
  function sd(t) {
    var n = t.stateNode, a = t.type, l = t.memoizedProps;
    switch (n[Lt] = t, n[Yt] = l, a) {
      case "dialog":
        _t("cancel", n), _t("close", n);
        break;
      case "iframe":
      case "object":
      case "embed":
        _t("load", n);
        break;
      case "video":
      case "audio":
        for (a = 0; a < ds.length; a++) _t(ds[a], n);
        break;
      case "source":
        _t("error", n);
        break;
      case "img":
      case "image":
      case "link":
        _t("error", n), _t("load", n);
        break;
      case "details":
        _t("toggle", n);
        break;
      case "input":
        _t("invalid", n), bh(n, l.value, l.defaultValue, l.checked, l.defaultChecked, l.type, l.name, true);
        break;
      case "select":
        _t("invalid", n);
        break;
      case "textarea":
        _t("invalid", n), Sh(n, l.value, l.defaultValue, l.children);
    }
    a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || n.textContent === "" + a || l.suppressHydrationWarning === true || Tp(n.textContent, a) ? (l.popover != null && (_t("beforetoggle", n), _t("toggle", n)), l.onScroll != null && _t("scroll", n), l.onScrollEnd != null && _t("scrollend", n), l.onClick != null && (n.onclick = gi), n = true) : n = false, n || Yi(t, true);
  }
  function od(t) {
    for (Ce = t.return; Ce; ) switch (Ce.tag) {
      case 5:
      case 31:
      case 13:
        Bn = false;
        return;
      case 27:
      case 3:
        Bn = true;
        return;
      default:
        Ce = Ce.return;
    }
  }
  function Ia(t) {
    if (t !== Ce) return false;
    if (!Nt) return od(t), Nt = true, false;
    var n = t.tag, a;
    if ((a = n !== 3 && n !== 27) && ((a = n === 5) && (a = t.type, a = !(a !== "form" && a !== "button") || Ec(t.type, t.memoizedProps)), a = !a), a && $t && Yi(t), od(t), n === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      $t = Cp(t);
    } else if (n === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      $t = Cp(t);
    } else n === 27 ? (n = $t, ea(t.type) ? (t = Nc, Nc = null, $t = t) : $t = n) : $t = Ce ? Hn(t.stateNode.nextSibling) : null;
    return true;
  }
  function wa() {
    $t = Ce = null, Nt = false;
  }
  function ou() {
    var t = ki;
    return t !== null && (un === null ? un = t : un.push.apply(un, t), ki = null), t;
  }
  function Zl(t) {
    ki === null ? ki = [t] : ki.push(t);
  }
  var ru = w(null), Ta = null, Si = null;
  function qi(t, n, a) {
    X(ru, n._currentValue), n._currentValue = a;
  }
  function wi(t) {
    t._currentValue = ru.current, C(ru);
  }
  function uu(t, n, a) {
    for (; t !== null; ) {
      var l = t.alternate;
      if ((t.childLanes & n) !== n ? (t.childLanes |= n, l !== null && (l.childLanes |= n)) : l !== null && (l.childLanes & n) !== n && (l.childLanes |= n), t === a) break;
      t = t.return;
    }
  }
  function cu(t, n, a, l) {
    var r = t.child;
    for (r !== null && (r.return = t); r !== null; ) {
      var c = r.dependencies;
      if (c !== null) {
        var d = r.child;
        c = c.firstContext;
        t: for (; c !== null; ) {
          var b = c;
          c = r;
          for (var T = 0; T < n.length; T++) if (b.context === n[T]) {
            c.lanes |= a, b = c.alternate, b !== null && (b.lanes |= a), uu(c.return, a, t), l || (d = null);
            break t;
          }
          c = b.next;
        }
      } else if (r.tag === 18) {
        if (d = r.return, d === null) throw Error(o(341));
        d.lanes |= a, c = d.alternate, c !== null && (c.lanes |= a), uu(d, a, t), d = null;
      } else d = r.child;
      if (d !== null) d.return = r;
      else for (d = r; d !== null; ) {
        if (d === t) {
          d = null;
          break;
        }
        if (r = d.sibling, r !== null) {
          r.return = d.return, d = r;
          break;
        }
        d = d.return;
      }
      r = d;
    }
  }
  function tl(t, n, a, l) {
    t = null;
    for (var r = n, c = false; r !== null; ) {
      if (!c) {
        if ((r.flags & 524288) !== 0) c = true;
        else if ((r.flags & 262144) !== 0) break;
      }
      if (r.tag === 10) {
        var d = r.alternate;
        if (d === null) throw Error(o(387));
        if (d = d.memoizedProps, d !== null) {
          var b = r.type;
          xn(r.pendingProps.value, d.value) || (t !== null ? t.push(b) : t = [b]);
        }
      } else if (r === ot.current) {
        if (d = r.alternate, d === null) throw Error(o(387));
        d.memoizedState.memoizedState !== r.memoizedState.memoizedState && (t !== null ? t.push(vs) : t = [vs]);
      }
      r = r.return;
    }
    t !== null && cu(n, t, a, l), n.flags |= 262144;
  }
  function eo(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!xn(t.context._currentValue, t.memoizedValue)) return true;
      t = t.next;
    }
    return false;
  }
  function Ea(t) {
    Ta = t, Si = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function Oe(t) {
    return rd(Ta, t);
  }
  function no(t, n) {
    return Ta === null && Ea(t), rd(t, n);
  }
  function rd(t, n) {
    var a = n._currentValue;
    if (n = { context: n, memoizedValue: a, next: null }, Si === null) {
      if (t === null) throw Error(o(308));
      Si = n, t.dependencies = { lanes: 0, firstContext: n }, t.flags |= 524288;
    } else Si = Si.next = n;
    return a;
  }
  var qv = typeof AbortController < "u" ? AbortController : function() {
    var t = [], n = this.signal = { aborted: false, addEventListener: function(a, l) {
      t.push(l);
    } };
    this.abort = function() {
      n.aborted = true, t.forEach(function(a) {
        return a();
      });
    };
  }, Gv = e.unstable_scheduleCallback, Xv = e.unstable_NormalPriority, pe = { $$typeof: B, Consumer: null, Provider: null, _currentValue: null, _currentValue2: null, _threadCount: 0 };
  function fu() {
    return { controller: new qv(), data: /* @__PURE__ */ new Map(), refCount: 0 };
  }
  function Ql(t) {
    t.refCount--, t.refCount === 0 && Gv(Xv, function() {
      t.controller.abort();
    });
  }
  var Kl = null, hu = 0, el = 0, nl = null;
  function Zv(t, n) {
    if (Kl === null) {
      var a = Kl = [];
      hu = 0, el = pc(), nl = { status: "pending", value: void 0, then: function(l) {
        a.push(l);
      } };
    }
    return hu++, n.then(ud, ud), n;
  }
  function ud() {
    if (--hu === 0 && Kl !== null) {
      nl !== null && (nl.status = "fulfilled");
      var t = Kl;
      Kl = null, el = 0, nl = null;
      for (var n = 0; n < t.length; n++) (0, t[n])();
    }
  }
  function Qv(t, n) {
    var a = [], l = { status: "pending", value: null, reason: null, then: function(r) {
      a.push(r);
    } };
    return t.then(function() {
      l.status = "fulfilled", l.value = n;
      for (var r = 0; r < a.length; r++) (0, a[r])(n);
    }, function(r) {
      for (l.status = "rejected", l.reason = r, r = 0; r < a.length; r++) (0, a[r])(void 0);
    }), l;
  }
  var cd = z.S;
  z.S = function(t, n) {
    Km = re(), typeof n == "object" && n !== null && typeof n.then == "function" && Zv(t, n), cd !== null && cd(t, n);
  };
  var Aa = w(null);
  function du() {
    var t = Aa.current;
    return t !== null ? t : Qt.pooledCache;
  }
  function io(t, n) {
    n === null ? X(Aa, Aa.current) : X(Aa, n.pool);
  }
  function fd() {
    var t = du();
    return t === null ? null : { parent: pe._currentValue, pool: t };
  }
  var il = Error(o(460)), mu = Error(o(474)), ao = Error(o(542)), lo = { then: function() {
  } };
  function hd(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function dd(t, n, a) {
    switch (a = t[a], a === void 0 ? t.push(n) : a !== n && (n.then(gi, gi), n = a), n.status) {
      case "fulfilled":
        return n.value;
      case "rejected":
        throw t = n.reason, pd(t), t;
      default:
        if (typeof n.status == "string") n.then(gi, gi);
        else {
          if (t = Qt, t !== null && 100 < t.shellSuspendCounter) throw Error(o(482));
          t = n, t.status = "pending", t.then(function(l) {
            if (n.status === "pending") {
              var r = n;
              r.status = "fulfilled", r.value = l;
            }
          }, function(l) {
            if (n.status === "pending") {
              var r = n;
              r.status = "rejected", r.reason = l;
            }
          });
        }
        switch (n.status) {
          case "fulfilled":
            return n.value;
          case "rejected":
            throw t = n.reason, pd(t), t;
        }
        throw Ma = n, il;
    }
  }
  function _a(t) {
    try {
      var n = t._init;
      return n(t._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (Ma = a, il) : a;
    }
  }
  var Ma = null;
  function md() {
    if (Ma === null) throw Error(o(459));
    var t = Ma;
    return Ma = null, t;
  }
  function pd(t) {
    if (t === il || t === ao) throw Error(o(483));
  }
  var al = null, Jl = 0;
  function so(t) {
    var n = Jl;
    return Jl += 1, al === null && (al = []), dd(al, t, n);
  }
  function Pl(t, n) {
    n = n.props.ref, t.ref = n !== void 0 ? n : null;
  }
  function oo(t, n) {
    throw n.$$typeof === S ? Error(o(525)) : (t = Object.prototype.toString.call(n), Error(o(31, t === "[object Object]" ? "object with keys {" + Object.keys(n).join(", ") + "}" : t)));
  }
  function yd(t) {
    function n(j, A) {
      if (t) {
        var D = j.deletions;
        D === null ? (j.deletions = [A], j.flags |= 16) : D.push(A);
      }
    }
    function a(j, A) {
      if (!t) return null;
      for (; A !== null; ) n(j, A), A = A.sibling;
      return null;
    }
    function l(j) {
      for (var A = /* @__PURE__ */ new Map(); j !== null; ) j.key !== null ? A.set(j.key, j) : A.set(j.index, j), j = j.sibling;
      return A;
    }
    function r(j, A) {
      return j = bi(j, A), j.index = 0, j.sibling = null, j;
    }
    function c(j, A, D) {
      return j.index = D, t ? (D = j.alternate, D !== null ? (D = D.index, D < A ? (j.flags |= 67108866, A) : D) : (j.flags |= 67108866, A)) : (j.flags |= 1048576, A);
    }
    function d(j) {
      return t && j.alternate === null && (j.flags |= 67108866), j;
    }
    function b(j, A, D, q) {
      return A === null || A.tag !== 6 ? (A = nu(D, j.mode, q), A.return = j, A) : (A = r(A, D), A.return = j, A);
    }
    function T(j, A, D, q) {
      var dt = D.type;
      return dt === N ? Y(j, A, D.props.children, q, D.key) : A !== null && (A.elementType === dt || typeof dt == "object" && dt !== null && dt.$$typeof === P && _a(dt) === A.type) ? (A = r(A, D.props), Pl(A, D), A.return = j, A) : (A = Is(D.type, D.key, D.props, null, j.mode, q), Pl(A, D), A.return = j, A);
    }
    function O(j, A, D, q) {
      return A === null || A.tag !== 4 || A.stateNode.containerInfo !== D.containerInfo || A.stateNode.implementation !== D.implementation ? (A = iu(D, j.mode, q), A.return = j, A) : (A = r(A, D.children || []), A.return = j, A);
    }
    function Y(j, A, D, q, dt) {
      return A === null || A.tag !== 7 ? (A = Sa(D, j.mode, q, dt), A.return = j, A) : (A = r(A, D), A.return = j, A);
    }
    function G(j, A, D) {
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint") return A = nu("" + A, j.mode, D), A.return = j, A;
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case E:
            return D = Is(A.type, A.key, A.props, null, j.mode, D), Pl(D, A), D.return = j, D;
          case _:
            return A = iu(A, j.mode, D), A.return = j, A;
          case P:
            return A = _a(A), G(j, A, D);
        }
        if (yt(A) || ut(A)) return A = Sa(A, j.mode, D, null), A.return = j, A;
        if (typeof A.then == "function") return G(j, so(A), D);
        if (A.$$typeof === B) return G(j, no(j, A), D);
        oo(j, A);
      }
      return null;
    }
    function V(j, A, D, q) {
      var dt = A !== null ? A.key : null;
      if (typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint") return dt !== null ? null : b(j, A, "" + D, q);
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case E:
            return D.key === dt ? T(j, A, D, q) : null;
          case _:
            return D.key === dt ? O(j, A, D, q) : null;
          case P:
            return D = _a(D), V(j, A, D, q);
        }
        if (yt(D) || ut(D)) return dt !== null ? null : Y(j, A, D, q, null);
        if (typeof D.then == "function") return V(j, A, so(D), q);
        if (D.$$typeof === B) return V(j, A, no(j, D), q);
        oo(j, D);
      }
      return null;
    }
    function L(j, A, D, q, dt) {
      if (typeof q == "string" && q !== "" || typeof q == "number" || typeof q == "bigint") return j = j.get(D) || null, b(A, j, "" + q, dt);
      if (typeof q == "object" && q !== null) {
        switch (q.$$typeof) {
          case E:
            return j = j.get(q.key === null ? D : q.key) || null, T(A, j, q, dt);
          case _:
            return j = j.get(q.key === null ? D : q.key) || null, O(A, j, q, dt);
          case P:
            return q = _a(q), L(j, A, D, q, dt);
        }
        if (yt(q) || ut(q)) return j = j.get(D) || null, Y(A, j, q, dt, null);
        if (typeof q.then == "function") return L(j, A, D, so(q), dt);
        if (q.$$typeof === B) return L(j, A, D, no(A, q), dt);
        oo(A, q);
      }
      return null;
    }
    function st(j, A, D, q) {
      for (var dt = null, Dt = null, ht = A, Tt = A = 0, jt = null; ht !== null && Tt < D.length; Tt++) {
        ht.index > Tt ? (jt = ht, ht = null) : jt = ht.sibling;
        var Ct = V(j, ht, D[Tt], q);
        if (Ct === null) {
          ht === null && (ht = jt);
          break;
        }
        t && ht && Ct.alternate === null && n(j, ht), A = c(Ct, A, Tt), Dt === null ? dt = Ct : Dt.sibling = Ct, Dt = Ct, ht = jt;
      }
      if (Tt === D.length) return a(j, ht), Nt && xi(j, Tt), dt;
      if (ht === null) {
        for (; Tt < D.length; Tt++) ht = G(j, D[Tt], q), ht !== null && (A = c(ht, A, Tt), Dt === null ? dt = ht : Dt.sibling = ht, Dt = ht);
        return Nt && xi(j, Tt), dt;
      }
      for (ht = l(ht); Tt < D.length; Tt++) jt = L(ht, j, Tt, D[Tt], q), jt !== null && (t && jt.alternate !== null && ht.delete(jt.key === null ? Tt : jt.key), A = c(jt, A, Tt), Dt === null ? dt = jt : Dt.sibling = jt, Dt = jt);
      return t && ht.forEach(function(sa) {
        return n(j, sa);
      }), Nt && xi(j, Tt), dt;
    }
    function pt(j, A, D, q) {
      if (D == null) throw Error(o(151));
      for (var dt = null, Dt = null, ht = A, Tt = A = 0, jt = null, Ct = D.next(); ht !== null && !Ct.done; Tt++, Ct = D.next()) {
        ht.index > Tt ? (jt = ht, ht = null) : jt = ht.sibling;
        var sa = V(j, ht, Ct.value, q);
        if (sa === null) {
          ht === null && (ht = jt);
          break;
        }
        t && ht && sa.alternate === null && n(j, ht), A = c(sa, A, Tt), Dt === null ? dt = sa : Dt.sibling = sa, Dt = sa, ht = jt;
      }
      if (Ct.done) return a(j, ht), Nt && xi(j, Tt), dt;
      if (ht === null) {
        for (; !Ct.done; Tt++, Ct = D.next()) Ct = G(j, Ct.value, q), Ct !== null && (A = c(Ct, A, Tt), Dt === null ? dt = Ct : Dt.sibling = Ct, Dt = Ct);
        return Nt && xi(j, Tt), dt;
      }
      for (ht = l(ht); !Ct.done; Tt++, Ct = D.next()) Ct = L(ht, j, Tt, Ct.value, q), Ct !== null && (t && Ct.alternate !== null && ht.delete(Ct.key === null ? Tt : Ct.key), A = c(Ct, A, Tt), Dt === null ? dt = Ct : Dt.sibling = Ct, Dt = Ct);
      return t && ht.forEach(function(ib) {
        return n(j, ib);
      }), Nt && xi(j, Tt), dt;
    }
    function Xt(j, A, D, q) {
      if (typeof D == "object" && D !== null && D.type === N && D.key === null && (D = D.props.children), typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case E:
            t: {
              for (var dt = D.key; A !== null; ) {
                if (A.key === dt) {
                  if (dt = D.type, dt === N) {
                    if (A.tag === 7) {
                      a(j, A.sibling), q = r(A, D.props.children), q.return = j, j = q;
                      break t;
                    }
                  } else if (A.elementType === dt || typeof dt == "object" && dt !== null && dt.$$typeof === P && _a(dt) === A.type) {
                    a(j, A.sibling), q = r(A, D.props), Pl(q, D), q.return = j, j = q;
                    break t;
                  }
                  a(j, A);
                  break;
                } else n(j, A);
                A = A.sibling;
              }
              D.type === N ? (q = Sa(D.props.children, j.mode, q, D.key), q.return = j, j = q) : (q = Is(D.type, D.key, D.props, null, j.mode, q), Pl(q, D), q.return = j, j = q);
            }
            return d(j);
          case _:
            t: {
              for (dt = D.key; A !== null; ) {
                if (A.key === dt) if (A.tag === 4 && A.stateNode.containerInfo === D.containerInfo && A.stateNode.implementation === D.implementation) {
                  a(j, A.sibling), q = r(A, D.children || []), q.return = j, j = q;
                  break t;
                } else {
                  a(j, A);
                  break;
                }
                else n(j, A);
                A = A.sibling;
              }
              q = iu(D, j.mode, q), q.return = j, j = q;
            }
            return d(j);
          case P:
            return D = _a(D), Xt(j, A, D, q);
        }
        if (yt(D)) return st(j, A, D, q);
        if (ut(D)) {
          if (dt = ut(D), typeof dt != "function") throw Error(o(150));
          return D = dt.call(D), pt(j, A, D, q);
        }
        if (typeof D.then == "function") return Xt(j, A, so(D), q);
        if (D.$$typeof === B) return Xt(j, A, no(j, D), q);
        oo(j, D);
      }
      return typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint" ? (D = "" + D, A !== null && A.tag === 6 ? (a(j, A.sibling), q = r(A, D), q.return = j, j = q) : (a(j, A), q = nu(D, j.mode, q), q.return = j, j = q), d(j)) : a(j, A);
    }
    return function(j, A, D, q) {
      try {
        Jl = 0;
        var dt = Xt(j, A, D, q);
        return al = null, dt;
      } catch (ht) {
        if (ht === il || ht === ao) throw ht;
        var Dt = Sn(29, ht, null, j.mode);
        return Dt.lanes = q, Dt.return = j, Dt;
      }
    };
  }
  var ja = yd(true), gd = yd(false), Gi = false;
  function pu(t) {
    t.updateQueue = { baseState: t.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, lanes: 0, hiddenCallbacks: null }, callbacks: null };
  }
  function yu(t, n) {
    t = t.updateQueue, n.updateQueue === t && (n.updateQueue = { baseState: t.baseState, firstBaseUpdate: t.firstBaseUpdate, lastBaseUpdate: t.lastBaseUpdate, shared: t.shared, callbacks: null });
  }
  function Xi(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Zi(t, n, a) {
    var l = t.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (Rt & 2) !== 0) {
      var r = l.pending;
      return r === null ? n.next = n : (n.next = r.next, r.next = n), l.pending = n, n = $s(t), td(t, null, a), n;
    }
    return Ws(t, l, n, a), $s(t);
  }
  function Fl(t, n, a) {
    if (n = n.updateQueue, n !== null && (n = n.shared, (a & 4194048) !== 0)) {
      var l = n.lanes;
      l &= t.pendingLanes, a |= l, n.lanes = a, Kn(t, a);
    }
  }
  function gu(t, n) {
    var a = t.updateQueue, l = t.alternate;
    if (l !== null && (l = l.updateQueue, a === l)) {
      var r = null, c = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var d = { lane: a.lane, tag: a.tag, payload: a.payload, callback: null, next: null };
          c === null ? r = c = d : c = c.next = d, a = a.next;
        } while (a !== null);
        c === null ? r = c = n : c = c.next = n;
      } else r = c = n;
      a = { baseState: l.baseState, firstBaseUpdate: r, lastBaseUpdate: c, shared: l.shared, callbacks: l.callbacks }, t.updateQueue = a;
      return;
    }
    t = a.lastBaseUpdate, t === null ? a.firstBaseUpdate = n : t.next = n, a.lastBaseUpdate = n;
  }
  var vu = false;
  function Wl() {
    if (vu) {
      var t = nl;
      if (t !== null) throw t;
    }
  }
  function $l(t, n, a, l) {
    vu = false;
    var r = t.updateQueue;
    Gi = false;
    var c = r.firstBaseUpdate, d = r.lastBaseUpdate, b = r.shared.pending;
    if (b !== null) {
      r.shared.pending = null;
      var T = b, O = T.next;
      T.next = null, d === null ? c = O : d.next = O, d = T;
      var Y = t.alternate;
      Y !== null && (Y = Y.updateQueue, b = Y.lastBaseUpdate, b !== d && (b === null ? Y.firstBaseUpdate = O : b.next = O, Y.lastBaseUpdate = T));
    }
    if (c !== null) {
      var G = r.baseState;
      d = 0, Y = O = T = null, b = c;
      do {
        var V = b.lane & -536870913, L = V !== b.lane;
        if (L ? (Mt & V) === V : (l & V) === V) {
          V !== 0 && V === el && (vu = true), Y !== null && (Y = Y.next = { lane: 0, tag: b.tag, payload: b.payload, callback: null, next: null });
          t: {
            var st = t, pt = b;
            V = n;
            var Xt = a;
            switch (pt.tag) {
              case 1:
                if (st = pt.payload, typeof st == "function") {
                  G = st.call(Xt, G, V);
                  break t;
                }
                G = st;
                break t;
              case 3:
                st.flags = st.flags & -65537 | 128;
              case 0:
                if (st = pt.payload, V = typeof st == "function" ? st.call(Xt, G, V) : st, V == null) break t;
                G = x({}, G, V);
                break t;
              case 2:
                Gi = true;
            }
          }
          V = b.callback, V !== null && (t.flags |= 64, L && (t.flags |= 8192), L = r.callbacks, L === null ? r.callbacks = [V] : L.push(V));
        } else L = { lane: V, tag: b.tag, payload: b.payload, callback: b.callback, next: null }, Y === null ? (O = Y = L, T = G) : Y = Y.next = L, d |= V;
        if (b = b.next, b === null) {
          if (b = r.shared.pending, b === null) break;
          L = b, b = L.next, L.next = null, r.lastBaseUpdate = L, r.shared.pending = null;
        }
      } while (true);
      Y === null && (T = G), r.baseState = T, r.firstBaseUpdate = O, r.lastBaseUpdate = Y, c === null && (r.shared.lanes = 0), Fi |= d, t.lanes = d, t.memoizedState = G;
    }
  }
  function vd(t, n) {
    if (typeof t != "function") throw Error(o(191, t));
    t.call(n);
  }
  function bd(t, n) {
    var a = t.callbacks;
    if (a !== null) for (t.callbacks = null, t = 0; t < a.length; t++) vd(a[t], n);
  }
  var ll = w(null), ro = w(0);
  function xd(t, n) {
    t = Di, X(ro, t), X(ll, n), Di = t | n.baseLanes;
  }
  function bu() {
    X(ro, Di), X(ll, ll.current);
  }
  function xu() {
    Di = ro.current, C(ll), C(ro);
  }
  var wn = w(null), Un = null;
  function Qi(t) {
    var n = t.alternate;
    X(ce, ce.current & 1), X(wn, t), Un === null && (n === null || ll.current !== null || n.memoizedState !== null) && (Un = t);
  }
  function Su(t) {
    X(ce, ce.current), X(wn, t), Un === null && (Un = t);
  }
  function Sd(t) {
    t.tag === 22 ? (X(ce, ce.current), X(wn, t), Un === null && (Un = t)) : Ki();
  }
  function Ki() {
    X(ce, ce.current), X(wn, wn.current);
  }
  function Tn(t) {
    C(wn), Un === t && (Un = null), C(ce);
  }
  var ce = w(0);
  function uo(t) {
    for (var n = t; n !== null; ) {
      if (n.tag === 13) {
        var a = n.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || Mc(a) || jc(a))) return n;
      } else if (n.tag === 19 && (n.memoizedProps.revealOrder === "forwards" || n.memoizedProps.revealOrder === "backwards" || n.memoizedProps.revealOrder === "unstable_legacy-backwards" || n.memoizedProps.revealOrder === "together")) {
        if ((n.flags & 128) !== 0) return n;
      } else if (n.child !== null) {
        n.child.return = n, n = n.child;
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === t) return null;
        n = n.return;
      }
      n.sibling.return = n.return, n = n.sibling;
    }
    return null;
  }
  var Ti = 0, wt = null, qt = null, ye = null, co = false, sl = false, Na = false, fo = 0, Il = 0, ol = null, Kv = 0;
  function le() {
    throw Error(o(321));
  }
  function wu(t, n) {
    if (n === null) return false;
    for (var a = 0; a < n.length && a < t.length; a++) if (!xn(t[a], n[a])) return false;
    return true;
  }
  function Tu(t, n, a, l, r, c) {
    return Ti = c, wt = n, n.memoizedState = null, n.updateQueue = null, n.lanes = 0, z.H = t === null || t.memoizedState === null ? am : Uu, Na = false, c = a(l, r), Na = false, sl && (c = Td(n, a, l, r)), wd(t), c;
  }
  function wd(t) {
    z.H = ns;
    var n = qt !== null && qt.next !== null;
    if (Ti = 0, ye = qt = wt = null, co = false, Il = 0, ol = null, n) throw Error(o(300));
    t === null || ge || (t = t.dependencies, t !== null && eo(t) && (ge = true));
  }
  function Td(t, n, a, l) {
    wt = t;
    var r = 0;
    do {
      if (sl && (ol = null), Il = 0, sl = false, 25 <= r) throw Error(o(301));
      if (r += 1, ye = qt = null, t.updateQueue != null) {
        var c = t.updateQueue;
        c.lastEffect = null, c.events = null, c.stores = null, c.memoCache != null && (c.memoCache.index = 0);
      }
      z.H = lm, c = n(a, l);
    } while (sl);
    return c;
  }
  function Jv() {
    var t = z.H, n = t.useState()[0];
    return n = typeof n.then == "function" ? ts(n) : n, t = t.useState()[0], (qt !== null ? qt.memoizedState : null) !== t && (wt.flags |= 1024), n;
  }
  function Eu() {
    var t = fo !== 0;
    return fo = 0, t;
  }
  function Au(t, n, a) {
    n.updateQueue = t.updateQueue, n.flags &= -2053, t.lanes &= ~a;
  }
  function _u(t) {
    if (co) {
      for (t = t.memoizedState; t !== null; ) {
        var n = t.queue;
        n !== null && (n.pending = null), t = t.next;
      }
      co = false;
    }
    Ti = 0, ye = qt = wt = null, sl = false, Il = fo = 0, ol = null;
  }
  function $e() {
    var t = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return ye === null ? wt.memoizedState = ye = t : ye = ye.next = t, ye;
  }
  function fe() {
    if (qt === null) {
      var t = wt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = qt.next;
    var n = ye === null ? wt.memoizedState : ye.next;
    if (n !== null) ye = n, qt = t;
    else {
      if (t === null) throw wt.alternate === null ? Error(o(467)) : Error(o(310));
      qt = t, t = { memoizedState: qt.memoizedState, baseState: qt.baseState, baseQueue: qt.baseQueue, queue: qt.queue, next: null }, ye === null ? wt.memoizedState = ye = t : ye = ye.next = t;
    }
    return ye;
  }
  function ho() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function ts(t) {
    var n = Il;
    return Il += 1, ol === null && (ol = []), t = dd(ol, t, n), n = wt, (ye === null ? n.memoizedState : ye.next) === null && (n = n.alternate, z.H = n === null || n.memoizedState === null ? am : Uu), t;
  }
  function mo(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return ts(t);
      if (t.$$typeof === B) return Oe(t);
    }
    throw Error(o(438, String(t)));
  }
  function Mu(t) {
    var n = null, a = wt.updateQueue;
    if (a !== null && (n = a.memoCache), n == null) {
      var l = wt.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (n = { data: l.data.map(function(r) {
        return r.slice();
      }), index: 0 })));
    }
    if (n == null && (n = { data: [], index: 0 }), a === null && (a = ho(), wt.updateQueue = a), a.memoCache = n, a = n.data[n.index], a === void 0) for (a = n.data[n.index] = Array(t), l = 0; l < t; l++) a[l] = F;
    return n.index++, a;
  }
  function Ei(t, n) {
    return typeof n == "function" ? n(t) : n;
  }
  function po(t) {
    var n = fe();
    return ju(n, qt, t);
  }
  function ju(t, n, a) {
    var l = t.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = a;
    var r = t.baseQueue, c = l.pending;
    if (c !== null) {
      if (r !== null) {
        var d = r.next;
        r.next = c.next, c.next = d;
      }
      n.baseQueue = r = c, l.pending = null;
    }
    if (c = t.baseState, r === null) t.memoizedState = c;
    else {
      n = r.next;
      var b = d = null, T = null, O = n, Y = false;
      do {
        var G = O.lane & -536870913;
        if (G !== O.lane ? (Mt & G) === G : (Ti & G) === G) {
          var V = O.revertLane;
          if (V === 0) T !== null && (T = T.next = { lane: 0, revertLane: 0, gesture: null, action: O.action, hasEagerState: O.hasEagerState, eagerState: O.eagerState, next: null }), G === el && (Y = true);
          else if ((Ti & V) === V) {
            O = O.next, V === el && (Y = true);
            continue;
          } else G = { lane: 0, revertLane: O.revertLane, gesture: null, action: O.action, hasEagerState: O.hasEagerState, eagerState: O.eagerState, next: null }, T === null ? (b = T = G, d = c) : T = T.next = G, wt.lanes |= V, Fi |= V;
          G = O.action, Na && a(c, G), c = O.hasEagerState ? O.eagerState : a(c, G);
        } else V = { lane: G, revertLane: O.revertLane, gesture: O.gesture, action: O.action, hasEagerState: O.hasEagerState, eagerState: O.eagerState, next: null }, T === null ? (b = T = V, d = c) : T = T.next = V, wt.lanes |= G, Fi |= G;
        O = O.next;
      } while (O !== null && O !== n);
      if (T === null ? d = c : T.next = b, !xn(c, t.memoizedState) && (ge = true, Y && (a = nl, a !== null))) throw a;
      t.memoizedState = c, t.baseState = d, t.baseQueue = T, l.lastRenderedState = c;
    }
    return r === null && (l.lanes = 0), [t.memoizedState, l.dispatch];
  }
  function Nu(t) {
    var n = fe(), a = n.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = t;
    var l = a.dispatch, r = a.pending, c = n.memoizedState;
    if (r !== null) {
      a.pending = null;
      var d = r = r.next;
      do
        c = t(c, d.action), d = d.next;
      while (d !== r);
      xn(c, n.memoizedState) || (ge = true), n.memoizedState = c, n.baseQueue === null && (n.baseState = c), a.lastRenderedState = c;
    }
    return [c, l];
  }
  function Ed(t, n, a) {
    var l = wt, r = fe(), c = Nt;
    if (c) {
      if (a === void 0) throw Error(o(407));
      a = a();
    } else a = n();
    var d = !xn((qt || r).memoizedState, a);
    if (d && (r.memoizedState = a, ge = true), r = r.queue, Cu(Md.bind(null, l, r, t), [t]), r.getSnapshot !== n || d || ye !== null && ye.memoizedState.tag & 1) {
      if (l.flags |= 2048, rl(9, { destroy: void 0 }, _d.bind(null, l, r, a, n), null), Qt === null) throw Error(o(349));
      c || (Ti & 127) !== 0 || Ad(l, n, a);
    }
    return a;
  }
  function Ad(t, n, a) {
    t.flags |= 16384, t = { getSnapshot: n, value: a }, n = wt.updateQueue, n === null ? (n = ho(), wt.updateQueue = n, n.stores = [t]) : (a = n.stores, a === null ? n.stores = [t] : a.push(t));
  }
  function _d(t, n, a, l) {
    n.value = a, n.getSnapshot = l, jd(n) && Nd(t);
  }
  function Md(t, n, a) {
    return a(function() {
      jd(n) && Nd(t);
    });
  }
  function jd(t) {
    var n = t.getSnapshot;
    t = t.value;
    try {
      var a = n();
      return !xn(t, a);
    } catch {
      return true;
    }
  }
  function Nd(t) {
    var n = xa(t, 2);
    n !== null && cn(n, t, 2);
  }
  function zu(t) {
    var n = $e();
    if (typeof t == "function") {
      var a = t;
      if (t = a(), Na) {
        he(true);
        try {
          a();
        } finally {
          he(false);
        }
      }
    }
    return n.memoizedState = n.baseState = t, n.queue = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: Ei, lastRenderedState: t }, n;
  }
  function zd(t, n, a, l) {
    return t.baseState = a, ju(t, qt, typeof l == "function" ? l : Ei);
  }
  function Pv(t, n, a, l, r) {
    if (vo(t)) throw Error(o(485));
    if (t = n.action, t !== null) {
      var c = { payload: r, action: t, next: null, isTransition: true, status: "pending", value: null, reason: null, listeners: [], then: function(d) {
        c.listeners.push(d);
      } };
      z.T !== null ? a(true) : c.isTransition = false, l(c), a = n.pending, a === null ? (c.next = n.pending = c, Dd(n, c)) : (c.next = a.next, n.pending = a.next = c);
    }
  }
  function Dd(t, n) {
    var a = n.action, l = n.payload, r = t.state;
    if (n.isTransition) {
      var c = z.T, d = {};
      z.T = d;
      try {
        var b = a(r, l), T = z.S;
        T !== null && T(d, b), Cd(t, n, b);
      } catch (O) {
        Du(t, n, O);
      } finally {
        c !== null && d.types !== null && (c.types = d.types), z.T = c;
      }
    } else try {
      c = a(r, l), Cd(t, n, c);
    } catch (O) {
      Du(t, n, O);
    }
  }
  function Cd(t, n, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(function(l) {
      Od(t, n, l);
    }, function(l) {
      return Du(t, n, l);
    }) : Od(t, n, a);
  }
  function Od(t, n, a) {
    n.status = "fulfilled", n.value = a, Rd(n), t.state = a, n = t.pending, n !== null && (a = n.next, a === n ? t.pending = null : (a = a.next, n.next = a, Dd(t, a)));
  }
  function Du(t, n, a) {
    var l = t.pending;
    if (t.pending = null, l !== null) {
      l = l.next;
      do
        n.status = "rejected", n.reason = a, Rd(n), n = n.next;
      while (n !== l);
    }
    t.action = null;
  }
  function Rd(t) {
    t = t.listeners;
    for (var n = 0; n < t.length; n++) (0, t[n])();
  }
  function Vd(t, n) {
    return n;
  }
  function Ld(t, n) {
    if (Nt) {
      var a = Qt.formState;
      if (a !== null) {
        t: {
          var l = wt;
          if (Nt) {
            if ($t) {
              e: {
                for (var r = $t, c = Bn; r.nodeType !== 8; ) {
                  if (!c) {
                    r = null;
                    break e;
                  }
                  if (r = Hn(r.nextSibling), r === null) {
                    r = null;
                    break e;
                  }
                }
                c = r.data, r = c === "F!" || c === "F" ? r : null;
              }
              if (r) {
                $t = Hn(r.nextSibling), l = r.data === "F!";
                break t;
              }
            }
            Yi(l);
          }
          l = false;
        }
        l && (n = a[0]);
      }
    }
    return a = $e(), a.memoizedState = a.baseState = n, l = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: Vd, lastRenderedState: n }, a.queue = l, a = em.bind(null, wt, l), l.dispatch = a, l = zu(false), c = Bu.bind(null, wt, false, l.queue), l = $e(), r = { state: n, dispatch: null, action: t, pending: null }, l.queue = r, a = Pv.bind(null, wt, r, c, a), r.dispatch = a, l.memoizedState = t, [n, a, false];
  }
  function Bd(t) {
    var n = fe();
    return Ud(n, qt, t);
  }
  function Ud(t, n, a) {
    if (n = ju(t, n, Vd)[0], t = po(Ei)[0], typeof n == "object" && n !== null && typeof n.then == "function") try {
      var l = ts(n);
    } catch (d) {
      throw d === il ? ao : d;
    }
    else l = n;
    n = fe();
    var r = n.queue, c = r.dispatch;
    return a !== n.memoizedState && (wt.flags |= 2048, rl(9, { destroy: void 0 }, Fv.bind(null, r, a), null)), [l, c, t];
  }
  function Fv(t, n) {
    t.action = n;
  }
  function Hd(t) {
    var n = fe(), a = qt;
    if (a !== null) return Ud(n, a, t);
    fe(), n = n.memoizedState, a = fe();
    var l = a.queue.dispatch;
    return a.memoizedState = t, [n, l, false];
  }
  function rl(t, n, a, l) {
    return t = { tag: t, create: a, deps: l, inst: n, next: null }, n = wt.updateQueue, n === null && (n = ho(), wt.updateQueue = n), a = n.lastEffect, a === null ? n.lastEffect = t.next = t : (l = a.next, a.next = t, t.next = l, n.lastEffect = t), t;
  }
  function kd() {
    return fe().memoizedState;
  }
  function yo(t, n, a, l) {
    var r = $e();
    wt.flags |= t, r.memoizedState = rl(1 | n, { destroy: void 0 }, a, l === void 0 ? null : l);
  }
  function go(t, n, a, l) {
    var r = fe();
    l = l === void 0 ? null : l;
    var c = r.memoizedState.inst;
    qt !== null && l !== null && wu(l, qt.memoizedState.deps) ? r.memoizedState = rl(n, c, a, l) : (wt.flags |= t, r.memoizedState = rl(1 | n, c, a, l));
  }
  function Yd(t, n) {
    yo(8390656, 8, t, n);
  }
  function Cu(t, n) {
    go(2048, 8, t, n);
  }
  function Wv(t) {
    wt.flags |= 4;
    var n = wt.updateQueue;
    if (n === null) n = ho(), wt.updateQueue = n, n.events = [t];
    else {
      var a = n.events;
      a === null ? n.events = [t] : a.push(t);
    }
  }
  function qd(t) {
    var n = fe().memoizedState;
    return Wv({ ref: n, nextImpl: t }), function() {
      if ((Rt & 2) !== 0) throw Error(o(440));
      return n.impl.apply(void 0, arguments);
    };
  }
  function Gd(t, n) {
    return go(4, 2, t, n);
  }
  function Xd(t, n) {
    return go(4, 4, t, n);
  }
  function Zd(t, n) {
    if (typeof n == "function") {
      t = t();
      var a = n(t);
      return function() {
        typeof a == "function" ? a() : n(null);
      };
    }
    if (n != null) return t = t(), n.current = t, function() {
      n.current = null;
    };
  }
  function Qd(t, n, a) {
    a = a != null ? a.concat([t]) : null, go(4, 4, Zd.bind(null, n, t), a);
  }
  function Ou() {
  }
  function Kd(t, n) {
    var a = fe();
    n = n === void 0 ? null : n;
    var l = a.memoizedState;
    return n !== null && wu(n, l[1]) ? l[0] : (a.memoizedState = [t, n], t);
  }
  function Jd(t, n) {
    var a = fe();
    n = n === void 0 ? null : n;
    var l = a.memoizedState;
    if (n !== null && wu(n, l[1])) return l[0];
    if (l = t(), Na) {
      he(true);
      try {
        t();
      } finally {
        he(false);
      }
    }
    return a.memoizedState = [l, n], l;
  }
  function Ru(t, n, a) {
    return a === void 0 || (Ti & 1073741824) !== 0 && (Mt & 261930) === 0 ? t.memoizedState = n : (t.memoizedState = a, t = Pm(), wt.lanes |= t, Fi |= t, a);
  }
  function Pd(t, n, a, l) {
    return xn(a, n) ? a : ll.current !== null ? (t = Ru(t, a, l), xn(t, n) || (ge = true), t) : (Ti & 42) === 0 || (Ti & 1073741824) !== 0 && (Mt & 261930) === 0 ? (ge = true, t.memoizedState = a) : (t = Pm(), wt.lanes |= t, Fi |= t, n);
  }
  function Fd(t, n, a, l, r) {
    var c = K.p;
    K.p = c !== 0 && 8 > c ? c : 8;
    var d = z.T, b = {};
    z.T = b, Bu(t, false, n, a);
    try {
      var T = r(), O = z.S;
      if (O !== null && O(b, T), T !== null && typeof T == "object" && typeof T.then == "function") {
        var Y = Qv(T, l);
        es(t, n, Y, _n(t));
      } else es(t, n, l, _n(t));
    } catch (G) {
      es(t, n, { then: function() {
      }, status: "rejected", reason: G }, _n());
    } finally {
      K.p = c, d !== null && b.types !== null && (d.types = b.types), z.T = d;
    }
  }
  function $v() {
  }
  function Vu(t, n, a, l) {
    if (t.tag !== 5) throw Error(o(476));
    var r = Wd(t).queue;
    Fd(t, r, n, $, a === null ? $v : function() {
      return $d(t), a(l);
    });
  }
  function Wd(t) {
    var n = t.memoizedState;
    if (n !== null) return n;
    n = { memoizedState: $, baseState: $, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: Ei, lastRenderedState: $ }, next: null };
    var a = {};
    return n.next = { memoizedState: a, baseState: a, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: Ei, lastRenderedState: a }, next: null }, t.memoizedState = n, t = t.alternate, t !== null && (t.memoizedState = n), n;
  }
  function $d(t) {
    var n = Wd(t);
    n.next === null && (n = t.alternate.memoizedState), es(t, n.next.queue, {}, _n());
  }
  function Lu() {
    return Oe(vs);
  }
  function Id() {
    return fe().memoizedState;
  }
  function tm() {
    return fe().memoizedState;
  }
  function Iv(t) {
    for (var n = t.return; n !== null; ) {
      switch (n.tag) {
        case 24:
        case 3:
          var a = _n();
          t = Xi(a);
          var l = Zi(n, t, a);
          l !== null && (cn(l, n, a), Fl(l, n, a)), n = { cache: fu() }, t.payload = n;
          return;
      }
      n = n.return;
    }
  }
  function t2(t, n, a) {
    var l = _n();
    a = { lane: l, revertLane: 0, gesture: null, action: a, hasEagerState: false, eagerState: null, next: null }, vo(t) ? nm(n, a) : (a = tu(t, n, a, l), a !== null && (cn(a, t, l), im(a, n, l)));
  }
  function em(t, n, a) {
    var l = _n();
    es(t, n, a, l);
  }
  function es(t, n, a, l) {
    var r = { lane: l, revertLane: 0, gesture: null, action: a, hasEagerState: false, eagerState: null, next: null };
    if (vo(t)) nm(n, r);
    else {
      var c = t.alternate;
      if (t.lanes === 0 && (c === null || c.lanes === 0) && (c = n.lastRenderedReducer, c !== null)) try {
        var d = n.lastRenderedState, b = c(d, a);
        if (r.hasEagerState = true, r.eagerState = b, xn(b, d)) return Ws(t, n, r, 0), Qt === null && Fs(), false;
      } catch {
      }
      if (a = tu(t, n, r, l), a !== null) return cn(a, t, l), im(a, n, l), true;
    }
    return false;
  }
  function Bu(t, n, a, l) {
    if (l = { lane: 2, revertLane: pc(), gesture: null, action: l, hasEagerState: false, eagerState: null, next: null }, vo(t)) {
      if (n) throw Error(o(479));
    } else n = tu(t, a, l, 2), n !== null && cn(n, t, 2);
  }
  function vo(t) {
    var n = t.alternate;
    return t === wt || n !== null && n === wt;
  }
  function nm(t, n) {
    sl = co = true;
    var a = t.pending;
    a === null ? n.next = n : (n.next = a.next, a.next = n), t.pending = n;
  }
  function im(t, n, a) {
    if ((a & 4194048) !== 0) {
      var l = n.lanes;
      l &= t.pendingLanes, a |= l, n.lanes = a, Kn(t, a);
    }
  }
  var ns = { readContext: Oe, use: mo, useCallback: le, useContext: le, useEffect: le, useImperativeHandle: le, useLayoutEffect: le, useInsertionEffect: le, useMemo: le, useReducer: le, useRef: le, useState: le, useDebugValue: le, useDeferredValue: le, useTransition: le, useSyncExternalStore: le, useId: le, useHostTransitionStatus: le, useFormState: le, useActionState: le, useOptimistic: le, useMemoCache: le, useCacheRefresh: le };
  ns.useEffectEvent = le;
  var am = { readContext: Oe, use: mo, useCallback: function(t, n) {
    return $e().memoizedState = [t, n === void 0 ? null : n], t;
  }, useContext: Oe, useEffect: Yd, useImperativeHandle: function(t, n, a) {
    a = a != null ? a.concat([t]) : null, yo(4194308, 4, Zd.bind(null, n, t), a);
  }, useLayoutEffect: function(t, n) {
    return yo(4194308, 4, t, n);
  }, useInsertionEffect: function(t, n) {
    yo(4, 2, t, n);
  }, useMemo: function(t, n) {
    var a = $e();
    n = n === void 0 ? null : n;
    var l = t();
    if (Na) {
      he(true);
      try {
        t();
      } finally {
        he(false);
      }
    }
    return a.memoizedState = [l, n], l;
  }, useReducer: function(t, n, a) {
    var l = $e();
    if (a !== void 0) {
      var r = a(n);
      if (Na) {
        he(true);
        try {
          a(n);
        } finally {
          he(false);
        }
      }
    } else r = n;
    return l.memoizedState = l.baseState = r, t = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: t, lastRenderedState: r }, l.queue = t, t = t.dispatch = t2.bind(null, wt, t), [l.memoizedState, t];
  }, useRef: function(t) {
    var n = $e();
    return t = { current: t }, n.memoizedState = t;
  }, useState: function(t) {
    t = zu(t);
    var n = t.queue, a = em.bind(null, wt, n);
    return n.dispatch = a, [t.memoizedState, a];
  }, useDebugValue: Ou, useDeferredValue: function(t, n) {
    var a = $e();
    return Ru(a, t, n);
  }, useTransition: function() {
    var t = zu(false);
    return t = Fd.bind(null, wt, t.queue, true, false), $e().memoizedState = t, [false, t];
  }, useSyncExternalStore: function(t, n, a) {
    var l = wt, r = $e();
    if (Nt) {
      if (a === void 0) throw Error(o(407));
      a = a();
    } else {
      if (a = n(), Qt === null) throw Error(o(349));
      (Mt & 127) !== 0 || Ad(l, n, a);
    }
    r.memoizedState = a;
    var c = { value: a, getSnapshot: n };
    return r.queue = c, Yd(Md.bind(null, l, c, t), [t]), l.flags |= 2048, rl(9, { destroy: void 0 }, _d.bind(null, l, c, a, n), null), a;
  }, useId: function() {
    var t = $e(), n = Qt.identifierPrefix;
    if (Nt) {
      var a = ri, l = oi;
      a = (l & ~(1 << 32 - Vt(l) - 1)).toString(32) + a, n = "_" + n + "R_" + a, a = fo++, 0 < a && (n += "H" + a.toString(32)), n += "_";
    } else a = Kv++, n = "_" + n + "r_" + a.toString(32) + "_";
    return t.memoizedState = n;
  }, useHostTransitionStatus: Lu, useFormState: Ld, useActionState: Ld, useOptimistic: function(t) {
    var n = $e();
    n.memoizedState = n.baseState = t;
    var a = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: null, lastRenderedState: null };
    return n.queue = a, n = Bu.bind(null, wt, true, a), a.dispatch = n, [t, n];
  }, useMemoCache: Mu, useCacheRefresh: function() {
    return $e().memoizedState = Iv.bind(null, wt);
  }, useEffectEvent: function(t) {
    var n = $e(), a = { impl: t };
    return n.memoizedState = a, function() {
      if ((Rt & 2) !== 0) throw Error(o(440));
      return a.impl.apply(void 0, arguments);
    };
  } }, Uu = { readContext: Oe, use: mo, useCallback: Kd, useContext: Oe, useEffect: Cu, useImperativeHandle: Qd, useInsertionEffect: Gd, useLayoutEffect: Xd, useMemo: Jd, useReducer: po, useRef: kd, useState: function() {
    return po(Ei);
  }, useDebugValue: Ou, useDeferredValue: function(t, n) {
    var a = fe();
    return Pd(a, qt.memoizedState, t, n);
  }, useTransition: function() {
    var t = po(Ei)[0], n = fe().memoizedState;
    return [typeof t == "boolean" ? t : ts(t), n];
  }, useSyncExternalStore: Ed, useId: Id, useHostTransitionStatus: Lu, useFormState: Bd, useActionState: Bd, useOptimistic: function(t, n) {
    var a = fe();
    return zd(a, qt, t, n);
  }, useMemoCache: Mu, useCacheRefresh: tm };
  Uu.useEffectEvent = qd;
  var lm = { readContext: Oe, use: mo, useCallback: Kd, useContext: Oe, useEffect: Cu, useImperativeHandle: Qd, useInsertionEffect: Gd, useLayoutEffect: Xd, useMemo: Jd, useReducer: Nu, useRef: kd, useState: function() {
    return Nu(Ei);
  }, useDebugValue: Ou, useDeferredValue: function(t, n) {
    var a = fe();
    return qt === null ? Ru(a, t, n) : Pd(a, qt.memoizedState, t, n);
  }, useTransition: function() {
    var t = Nu(Ei)[0], n = fe().memoizedState;
    return [typeof t == "boolean" ? t : ts(t), n];
  }, useSyncExternalStore: Ed, useId: Id, useHostTransitionStatus: Lu, useFormState: Hd, useActionState: Hd, useOptimistic: function(t, n) {
    var a = fe();
    return qt !== null ? zd(a, qt, t, n) : (a.baseState = t, [t, a.queue.dispatch]);
  }, useMemoCache: Mu, useCacheRefresh: tm };
  lm.useEffectEvent = qd;
  function Hu(t, n, a, l) {
    n = t.memoizedState, a = a(l, n), a = a == null ? n : x({}, n, a), t.memoizedState = a, t.lanes === 0 && (t.updateQueue.baseState = a);
  }
  var ku = { enqueueSetState: function(t, n, a) {
    t = t._reactInternals;
    var l = _n(), r = Xi(l);
    r.payload = n, a != null && (r.callback = a), n = Zi(t, r, l), n !== null && (cn(n, t, l), Fl(n, t, l));
  }, enqueueReplaceState: function(t, n, a) {
    t = t._reactInternals;
    var l = _n(), r = Xi(l);
    r.tag = 1, r.payload = n, a != null && (r.callback = a), n = Zi(t, r, l), n !== null && (cn(n, t, l), Fl(n, t, l));
  }, enqueueForceUpdate: function(t, n) {
    t = t._reactInternals;
    var a = _n(), l = Xi(a);
    l.tag = 2, n != null && (l.callback = n), n = Zi(t, l, a), n !== null && (cn(n, t, a), Fl(n, t, a));
  } };
  function sm(t, n, a, l, r, c, d) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(l, c, d) : n.prototype && n.prototype.isPureReactComponent ? !ql(a, l) || !ql(r, c) : true;
  }
  function om(t, n, a, l) {
    t = n.state, typeof n.componentWillReceiveProps == "function" && n.componentWillReceiveProps(a, l), typeof n.UNSAFE_componentWillReceiveProps == "function" && n.UNSAFE_componentWillReceiveProps(a, l), n.state !== t && ku.enqueueReplaceState(n, n.state, null);
  }
  function za(t, n) {
    var a = n;
    if ("ref" in n) {
      a = {};
      for (var l in n) l !== "ref" && (a[l] = n[l]);
    }
    if (t = t.defaultProps) {
      a === n && (a = x({}, a));
      for (var r in t) a[r] === void 0 && (a[r] = t[r]);
    }
    return a;
  }
  function rm(t) {
    Ps(t);
  }
  function um(t) {
    console.error(t);
  }
  function cm(t) {
    Ps(t);
  }
  function bo(t, n) {
    try {
      var a = t.onUncaughtError;
      a(n.value, { componentStack: n.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function fm(t, n, a) {
    try {
      var l = t.onCaughtError;
      l(a.value, { componentStack: a.stack, errorBoundary: n.tag === 1 ? n.stateNode : null });
    } catch (r) {
      setTimeout(function() {
        throw r;
      });
    }
  }
  function Yu(t, n, a) {
    return a = Xi(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      bo(t, n);
    }, a;
  }
  function hm(t) {
    return t = Xi(t), t.tag = 3, t;
  }
  function dm(t, n, a, l) {
    var r = a.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var c = l.value;
      t.payload = function() {
        return r(c);
      }, t.callback = function() {
        fm(n, a, l);
      };
    }
    var d = a.stateNode;
    d !== null && typeof d.componentDidCatch == "function" && (t.callback = function() {
      fm(n, a, l), typeof r != "function" && (Wi === null ? Wi = /* @__PURE__ */ new Set([this]) : Wi.add(this));
      var b = l.stack;
      this.componentDidCatch(l.value, { componentStack: b !== null ? b : "" });
    });
  }
  function e2(t, n, a, l, r) {
    if (a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (n = a.alternate, n !== null && tl(n, a, r, true), a = wn.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
            return Un === null ? Do() : a.alternate === null && se === 0 && (se = 3), a.flags &= -257, a.flags |= 65536, a.lanes = r, l === lo ? a.flags |= 16384 : (n = a.updateQueue, n === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : n.add(l), hc(t, l, r)), false;
          case 22:
            return a.flags |= 65536, l === lo ? a.flags |= 16384 : (n = a.updateQueue, n === null ? (n = { transitions: null, markerInstances: null, retryQueue: /* @__PURE__ */ new Set([l]) }, a.updateQueue = n) : (a = n.retryQueue, a === null ? n.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), hc(t, l, r)), false;
        }
        throw Error(o(435, a.tag));
      }
      return hc(t, l, r), Do(), false;
    }
    if (Nt) return n = wn.current, n !== null ? ((n.flags & 65536) === 0 && (n.flags |= 256), n.flags |= 65536, n.lanes = r, l !== su && (t = Error(o(422), { cause: l }), Zl(Rn(t, a)))) : (l !== su && (n = Error(o(423), { cause: l }), Zl(Rn(n, a))), t = t.current.alternate, t.flags |= 65536, r &= -r, t.lanes |= r, l = Rn(l, a), r = Yu(t.stateNode, l, r), gu(t, r), se !== 4 && (se = 2)), false;
    var c = Error(o(520), { cause: l });
    if (c = Rn(c, a), cs === null ? cs = [c] : cs.push(c), se !== 4 && (se = 2), n === null) return true;
    l = Rn(l, a), a = n;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, t = r & -r, a.lanes |= t, t = Yu(a.stateNode, l, t), gu(a, t), false;
        case 1:
          if (n = a.type, c = a.stateNode, (a.flags & 128) === 0 && (typeof n.getDerivedStateFromError == "function" || c !== null && typeof c.componentDidCatch == "function" && (Wi === null || !Wi.has(c)))) return a.flags |= 65536, r &= -r, a.lanes |= r, r = hm(r), dm(r, t, a, l), gu(a, r), false;
      }
      a = a.return;
    } while (a !== null);
    return false;
  }
  var qu = Error(o(461)), ge = false;
  function Re(t, n, a, l) {
    n.child = t === null ? gd(n, null, a, l) : ja(n, t.child, a, l);
  }
  function mm(t, n, a, l, r) {
    a = a.render;
    var c = n.ref;
    if ("ref" in l) {
      var d = {};
      for (var b in l) b !== "ref" && (d[b] = l[b]);
    } else d = l;
    return Ea(n), l = Tu(t, n, a, d, c, r), b = Eu(), t !== null && !ge ? (Au(t, n, r), Ai(t, n, r)) : (Nt && b && au(n), n.flags |= 1, Re(t, n, l, r), n.child);
  }
  function pm(t, n, a, l, r) {
    if (t === null) {
      var c = a.type;
      return typeof c == "function" && !eu(c) && c.defaultProps === void 0 && a.compare === null ? (n.tag = 15, n.type = c, ym(t, n, c, l, r)) : (t = Is(a.type, null, l, n, n.mode, r), t.ref = n.ref, t.return = n, n.child = t);
    }
    if (c = t.child, !Fu(t, r)) {
      var d = c.memoizedProps;
      if (a = a.compare, a = a !== null ? a : ql, a(d, l) && t.ref === n.ref) return Ai(t, n, r);
    }
    return n.flags |= 1, t = bi(c, l), t.ref = n.ref, t.return = n, n.child = t;
  }
  function ym(t, n, a, l, r) {
    if (t !== null) {
      var c = t.memoizedProps;
      if (ql(c, l) && t.ref === n.ref) if (ge = false, n.pendingProps = l = c, Fu(t, r)) (t.flags & 131072) !== 0 && (ge = true);
      else return n.lanes = t.lanes, Ai(t, n, r);
    }
    return Gu(t, n, a, l, r);
  }
  function gm(t, n, a, l) {
    var r = l.children, c = t !== null ? t.memoizedState : null;
    if (t === null && n.stateNode === null && (n.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), l.mode === "hidden") {
      if ((n.flags & 128) !== 0) {
        if (c = c !== null ? c.baseLanes | a : a, t !== null) {
          for (l = n.child = t.child, r = 0; l !== null; ) r = r | l.lanes | l.childLanes, l = l.sibling;
          l = r & ~c;
        } else l = 0, n.child = null;
        return vm(t, n, c, a, l);
      }
      if ((a & 536870912) !== 0) n.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && io(n, c !== null ? c.cachePool : null), c !== null ? xd(n, c) : bu(), Sd(n);
      else return l = n.lanes = 536870912, vm(t, n, c !== null ? c.baseLanes | a : a, a, l);
    } else c !== null ? (io(n, c.cachePool), xd(n, c), Ki(), n.memoizedState = null) : (t !== null && io(n, null), bu(), Ki());
    return Re(t, n, r, a), n.child;
  }
  function is(t, n) {
    return t !== null && t.tag === 22 || n.stateNode !== null || (n.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), n.sibling;
  }
  function vm(t, n, a, l, r) {
    var c = du();
    return c = c === null ? null : { parent: pe._currentValue, pool: c }, n.memoizedState = { baseLanes: a, cachePool: c }, t !== null && io(n, null), bu(), Sd(n), t !== null && tl(t, n, l, true), n.childLanes = r, null;
  }
  function xo(t, n) {
    return n = wo({ mode: n.mode, children: n.children }, t.mode), n.ref = t.ref, t.child = n, n.return = t, n;
  }
  function bm(t, n, a) {
    return ja(n, t.child, null, a), t = xo(n, n.pendingProps), t.flags |= 2, Tn(n), n.memoizedState = null, t;
  }
  function n2(t, n, a) {
    var l = n.pendingProps, r = (n.flags & 128) !== 0;
    if (n.flags &= -129, t === null) {
      if (Nt) {
        if (l.mode === "hidden") return t = xo(n, l), n.lanes = 536870912, is(null, t);
        if (Su(n), (t = $t) ? (t = Dp(t, Bn), t = t !== null && t.data === "&" ? t : null, t !== null && (n.memoizedState = { dehydrated: t, treeContext: Hi !== null ? { id: oi, overflow: ri } : null, retryLane: 536870912, hydrationErrors: null }, a = nd(t), a.return = n, n.child = a, Ce = n, $t = null)) : t = null, t === null) throw Yi(n);
        return n.lanes = 536870912, null;
      }
      return xo(n, l);
    }
    var c = t.memoizedState;
    if (c !== null) {
      var d = c.dehydrated;
      if (Su(n), r) if (n.flags & 256) n.flags &= -257, n = bm(t, n, a);
      else if (n.memoizedState !== null) n.child = t.child, n.flags |= 128, n = null;
      else throw Error(o(558));
      else if (ge || tl(t, n, a, false), r = (a & t.childLanes) !== 0, ge || r) {
        if (l = Qt, l !== null && (d = Ye(l, a), d !== 0 && d !== c.retryLane)) throw c.retryLane = d, xa(t, d), cn(l, t, d), qu;
        Do(), n = bm(t, n, a);
      } else t = c.treeContext, $t = Hn(d.nextSibling), Ce = n, Nt = true, ki = null, Bn = false, t !== null && ld(n, t), n = xo(n, l), n.flags |= 4096;
      return n;
    }
    return t = bi(t.child, { mode: l.mode, children: l.children }), t.ref = n.ref, n.child = t, t.return = n, t;
  }
  function So(t, n) {
    var a = n.ref;
    if (a === null) t !== null && t.ref !== null && (n.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object") throw Error(o(284));
      (t === null || t.ref !== a) && (n.flags |= 4194816);
    }
  }
  function Gu(t, n, a, l, r) {
    return Ea(n), a = Tu(t, n, a, l, void 0, r), l = Eu(), t !== null && !ge ? (Au(t, n, r), Ai(t, n, r)) : (Nt && l && au(n), n.flags |= 1, Re(t, n, a, r), n.child);
  }
  function xm(t, n, a, l, r, c) {
    return Ea(n), n.updateQueue = null, a = Td(n, l, a, r), wd(t), l = Eu(), t !== null && !ge ? (Au(t, n, c), Ai(t, n, c)) : (Nt && l && au(n), n.flags |= 1, Re(t, n, a, c), n.child);
  }
  function Sm(t, n, a, l, r) {
    if (Ea(n), n.stateNode === null) {
      var c = Fa, d = a.contextType;
      typeof d == "object" && d !== null && (c = Oe(d)), c = new a(l, c), n.memoizedState = c.state !== null && c.state !== void 0 ? c.state : null, c.updater = ku, n.stateNode = c, c._reactInternals = n, c = n.stateNode, c.props = l, c.state = n.memoizedState, c.refs = {}, pu(n), d = a.contextType, c.context = typeof d == "object" && d !== null ? Oe(d) : Fa, c.state = n.memoizedState, d = a.getDerivedStateFromProps, typeof d == "function" && (Hu(n, a, d, l), c.state = n.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof c.getSnapshotBeforeUpdate == "function" || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (d = c.state, typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount(), d !== c.state && ku.enqueueReplaceState(c, c.state, null), $l(n, l, c, r), Wl(), c.state = n.memoizedState), typeof c.componentDidMount == "function" && (n.flags |= 4194308), l = true;
    } else if (t === null) {
      c = n.stateNode;
      var b = n.memoizedProps, T = za(a, b);
      c.props = T;
      var O = c.context, Y = a.contextType;
      d = Fa, typeof Y == "object" && Y !== null && (d = Oe(Y));
      var G = a.getDerivedStateFromProps;
      Y = typeof G == "function" || typeof c.getSnapshotBeforeUpdate == "function", b = n.pendingProps !== b, Y || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (b || O !== d) && om(n, c, l, d), Gi = false;
      var V = n.memoizedState;
      c.state = V, $l(n, l, c, r), Wl(), O = n.memoizedState, b || V !== O || Gi ? (typeof G == "function" && (Hu(n, a, G, l), O = n.memoizedState), (T = Gi || sm(n, a, T, l, V, O, d)) ? (Y || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount()), typeof c.componentDidMount == "function" && (n.flags |= 4194308)) : (typeof c.componentDidMount == "function" && (n.flags |= 4194308), n.memoizedProps = l, n.memoizedState = O), c.props = l, c.state = O, c.context = d, l = T) : (typeof c.componentDidMount == "function" && (n.flags |= 4194308), l = false);
    } else {
      c = n.stateNode, yu(t, n), d = n.memoizedProps, Y = za(a, d), c.props = Y, G = n.pendingProps, V = c.context, O = a.contextType, T = Fa, typeof O == "object" && O !== null && (T = Oe(O)), b = a.getDerivedStateFromProps, (O = typeof b == "function" || typeof c.getSnapshotBeforeUpdate == "function") || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (d !== G || V !== T) && om(n, c, l, T), Gi = false, V = n.memoizedState, c.state = V, $l(n, l, c, r), Wl();
      var L = n.memoizedState;
      d !== G || V !== L || Gi || t !== null && t.dependencies !== null && eo(t.dependencies) ? (typeof b == "function" && (Hu(n, a, b, l), L = n.memoizedState), (Y = Gi || sm(n, a, Y, l, V, L, T) || t !== null && t.dependencies !== null && eo(t.dependencies)) ? (O || typeof c.UNSAFE_componentWillUpdate != "function" && typeof c.componentWillUpdate != "function" || (typeof c.componentWillUpdate == "function" && c.componentWillUpdate(l, L, T), typeof c.UNSAFE_componentWillUpdate == "function" && c.UNSAFE_componentWillUpdate(l, L, T)), typeof c.componentDidUpdate == "function" && (n.flags |= 4), typeof c.getSnapshotBeforeUpdate == "function" && (n.flags |= 1024)) : (typeof c.componentDidUpdate != "function" || d === t.memoizedProps && V === t.memoizedState || (n.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || d === t.memoizedProps && V === t.memoizedState || (n.flags |= 1024), n.memoizedProps = l, n.memoizedState = L), c.props = l, c.state = L, c.context = T, l = Y) : (typeof c.componentDidUpdate != "function" || d === t.memoizedProps && V === t.memoizedState || (n.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || d === t.memoizedProps && V === t.memoizedState || (n.flags |= 1024), l = false);
    }
    return c = l, So(t, n), l = (n.flags & 128) !== 0, c || l ? (c = n.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : c.render(), n.flags |= 1, t !== null && l ? (n.child = ja(n, t.child, null, r), n.child = ja(n, null, a, r)) : Re(t, n, a, r), n.memoizedState = c.state, t = n.child) : t = Ai(t, n, r), t;
  }
  function wm(t, n, a, l) {
    return wa(), n.flags |= 256, Re(t, n, a, l), n.child;
  }
  var Xu = { dehydrated: null, treeContext: null, retryLane: 0, hydrationErrors: null };
  function Zu(t) {
    return { baseLanes: t, cachePool: fd() };
  }
  function Qu(t, n, a) {
    return t = t !== null ? t.childLanes & ~a : 0, n && (t |= An), t;
  }
  function Tm(t, n, a) {
    var l = n.pendingProps, r = false, c = (n.flags & 128) !== 0, d;
    if ((d = c) || (d = t !== null && t.memoizedState === null ? false : (ce.current & 2) !== 0), d && (r = true, n.flags &= -129), d = (n.flags & 32) !== 0, n.flags &= -33, t === null) {
      if (Nt) {
        if (r ? Qi(n) : Ki(), (t = $t) ? (t = Dp(t, Bn), t = t !== null && t.data !== "&" ? t : null, t !== null && (n.memoizedState = { dehydrated: t, treeContext: Hi !== null ? { id: oi, overflow: ri } : null, retryLane: 536870912, hydrationErrors: null }, a = nd(t), a.return = n, n.child = a, Ce = n, $t = null)) : t = null, t === null) throw Yi(n);
        return jc(t) ? n.lanes = 32 : n.lanes = 536870912, null;
      }
      var b = l.children;
      return l = l.fallback, r ? (Ki(), r = n.mode, b = wo({ mode: "hidden", children: b }, r), l = Sa(l, r, a, null), b.return = n, l.return = n, b.sibling = l, n.child = b, l = n.child, l.memoizedState = Zu(a), l.childLanes = Qu(t, d, a), n.memoizedState = Xu, is(null, l)) : (Qi(n), Ku(n, b));
    }
    var T = t.memoizedState;
    if (T !== null && (b = T.dehydrated, b !== null)) {
      if (c) n.flags & 256 ? (Qi(n), n.flags &= -257, n = Ju(t, n, a)) : n.memoizedState !== null ? (Ki(), n.child = t.child, n.flags |= 128, n = null) : (Ki(), b = l.fallback, r = n.mode, l = wo({ mode: "visible", children: l.children }, r), b = Sa(b, r, a, null), b.flags |= 2, l.return = n, b.return = n, l.sibling = b, n.child = l, ja(n, t.child, null, a), l = n.child, l.memoizedState = Zu(a), l.childLanes = Qu(t, d, a), n.memoizedState = Xu, n = is(null, l));
      else if (Qi(n), jc(b)) {
        if (d = b.nextSibling && b.nextSibling.dataset, d) var O = d.dgst;
        d = O, l = Error(o(419)), l.stack = "", l.digest = d, Zl({ value: l, source: null, stack: null }), n = Ju(t, n, a);
      } else if (ge || tl(t, n, a, false), d = (a & t.childLanes) !== 0, ge || d) {
        if (d = Qt, d !== null && (l = Ye(d, a), l !== 0 && l !== T.retryLane)) throw T.retryLane = l, xa(t, l), cn(d, t, l), qu;
        Mc(b) || Do(), n = Ju(t, n, a);
      } else Mc(b) ? (n.flags |= 192, n.child = t.child, n = null) : (t = T.treeContext, $t = Hn(b.nextSibling), Ce = n, Nt = true, ki = null, Bn = false, t !== null && ld(n, t), n = Ku(n, l.children), n.flags |= 4096);
      return n;
    }
    return r ? (Ki(), b = l.fallback, r = n.mode, T = t.child, O = T.sibling, l = bi(T, { mode: "hidden", children: l.children }), l.subtreeFlags = T.subtreeFlags & 65011712, O !== null ? b = bi(O, b) : (b = Sa(b, r, a, null), b.flags |= 2), b.return = n, l.return = n, l.sibling = b, n.child = l, is(null, l), l = n.child, b = t.child.memoizedState, b === null ? b = Zu(a) : (r = b.cachePool, r !== null ? (T = pe._currentValue, r = r.parent !== T ? { parent: T, pool: T } : r) : r = fd(), b = { baseLanes: b.baseLanes | a, cachePool: r }), l.memoizedState = b, l.childLanes = Qu(t, d, a), n.memoizedState = Xu, is(t.child, l)) : (Qi(n), a = t.child, t = a.sibling, a = bi(a, { mode: "visible", children: l.children }), a.return = n, a.sibling = null, t !== null && (d = n.deletions, d === null ? (n.deletions = [t], n.flags |= 16) : d.push(t)), n.child = a, n.memoizedState = null, a);
  }
  function Ku(t, n) {
    return n = wo({ mode: "visible", children: n }, t.mode), n.return = t, t.child = n;
  }
  function wo(t, n) {
    return t = Sn(22, t, null, n), t.lanes = 0, t;
  }
  function Ju(t, n, a) {
    return ja(n, t.child, null, a), t = Ku(n, n.pendingProps.children), t.flags |= 2, n.memoizedState = null, t;
  }
  function Em(t, n, a) {
    t.lanes |= n;
    var l = t.alternate;
    l !== null && (l.lanes |= n), uu(t.return, n, a);
  }
  function Pu(t, n, a, l, r, c) {
    var d = t.memoizedState;
    d === null ? t.memoizedState = { isBackwards: n, rendering: null, renderingStartTime: 0, last: l, tail: a, tailMode: r, treeForkCount: c } : (d.isBackwards = n, d.rendering = null, d.renderingStartTime = 0, d.last = l, d.tail = a, d.tailMode = r, d.treeForkCount = c);
  }
  function Am(t, n, a) {
    var l = n.pendingProps, r = l.revealOrder, c = l.tail;
    l = l.children;
    var d = ce.current, b = (d & 2) !== 0;
    if (b ? (d = d & 1 | 2, n.flags |= 128) : d &= 1, X(ce, d), Re(t, n, l, a), l = Nt ? Xl : 0, !b && t !== null && (t.flags & 128) !== 0) t: for (t = n.child; t !== null; ) {
      if (t.tag === 13) t.memoizedState !== null && Em(t, a, n);
      else if (t.tag === 19) Em(t, a, n);
      else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === n) break t;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === n) break t;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    switch (r) {
      case "forwards":
        for (a = n.child, r = null; a !== null; ) t = a.alternate, t !== null && uo(t) === null && (r = a), a = a.sibling;
        a = r, a === null ? (r = n.child, n.child = null) : (r = a.sibling, a.sibling = null), Pu(n, false, r, a, c, l);
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (a = null, r = n.child, n.child = null; r !== null; ) {
          if (t = r.alternate, t !== null && uo(t) === null) {
            n.child = r;
            break;
          }
          t = r.sibling, r.sibling = a, a = r, r = t;
        }
        Pu(n, true, a, null, c, l);
        break;
      case "together":
        Pu(n, false, null, null, void 0, l);
        break;
      default:
        n.memoizedState = null;
    }
    return n.child;
  }
  function Ai(t, n, a) {
    if (t !== null && (n.dependencies = t.dependencies), Fi |= n.lanes, (a & n.childLanes) === 0) if (t !== null) {
      if (tl(t, n, a, false), (a & n.childLanes) === 0) return null;
    } else return null;
    if (t !== null && n.child !== t.child) throw Error(o(153));
    if (n.child !== null) {
      for (t = n.child, a = bi(t, t.pendingProps), n.child = a, a.return = n; t.sibling !== null; ) t = t.sibling, a = a.sibling = bi(t, t.pendingProps), a.return = n;
      a.sibling = null;
    }
    return n.child;
  }
  function Fu(t, n) {
    return (t.lanes & n) !== 0 ? true : (t = t.dependencies, !!(t !== null && eo(t)));
  }
  function i2(t, n, a) {
    switch (n.tag) {
      case 3:
        Z(n, n.stateNode.containerInfo), qi(n, pe, t.memoizedState.cache), wa();
        break;
      case 27:
      case 5:
        vt(n);
        break;
      case 4:
        Z(n, n.stateNode.containerInfo);
        break;
      case 10:
        qi(n, n.type, n.memoizedProps.value);
        break;
      case 31:
        if (n.memoizedState !== null) return n.flags |= 128, Su(n), null;
        break;
      case 13:
        var l = n.memoizedState;
        if (l !== null) return l.dehydrated !== null ? (Qi(n), n.flags |= 128, null) : (a & n.child.childLanes) !== 0 ? Tm(t, n, a) : (Qi(n), t = Ai(t, n, a), t !== null ? t.sibling : null);
        Qi(n);
        break;
      case 19:
        var r = (t.flags & 128) !== 0;
        if (l = (a & n.childLanes) !== 0, l || (tl(t, n, a, false), l = (a & n.childLanes) !== 0), r) {
          if (l) return Am(t, n, a);
          n.flags |= 128;
        }
        if (r = n.memoizedState, r !== null && (r.rendering = null, r.tail = null, r.lastEffect = null), X(ce, ce.current), l) break;
        return null;
      case 22:
        return n.lanes = 0, gm(t, n, a, n.pendingProps);
      case 24:
        qi(n, pe, t.memoizedState.cache);
    }
    return Ai(t, n, a);
  }
  function _m(t, n, a) {
    if (t !== null) if (t.memoizedProps !== n.pendingProps) ge = true;
    else {
      if (!Fu(t, a) && (n.flags & 128) === 0) return ge = false, i2(t, n, a);
      ge = (t.flags & 131072) !== 0;
    }
    else ge = false, Nt && (n.flags & 1048576) !== 0 && ad(n, Xl, n.index);
    switch (n.lanes = 0, n.tag) {
      case 16:
        t: {
          var l = n.pendingProps;
          if (t = _a(n.elementType), n.type = t, typeof t == "function") eu(t) ? (l = za(t, l), n.tag = 1, n = Sm(null, n, t, l, a)) : (n.tag = 0, n = Gu(null, n, t, l, a));
          else {
            if (t != null) {
              var r = t.$$typeof;
              if (r === k) {
                n.tag = 11, n = mm(null, n, t, l, a);
                break t;
              } else if (r === J) {
                n.tag = 14, n = pm(null, n, t, l, a);
                break t;
              }
            }
            throw n = gt(t) || t, Error(o(306, n, ""));
          }
        }
        return n;
      case 0:
        return Gu(t, n, n.type, n.pendingProps, a);
      case 1:
        return l = n.type, r = za(l, n.pendingProps), Sm(t, n, l, r, a);
      case 3:
        t: {
          if (Z(n, n.stateNode.containerInfo), t === null) throw Error(o(387));
          l = n.pendingProps;
          var c = n.memoizedState;
          r = c.element, yu(t, n), $l(n, l, null, a);
          var d = n.memoizedState;
          if (l = d.cache, qi(n, pe, l), l !== c.cache && cu(n, [pe], a, true), Wl(), l = d.element, c.isDehydrated) if (c = { element: l, isDehydrated: false, cache: d.cache }, n.updateQueue.baseState = c, n.memoizedState = c, n.flags & 256) {
            n = wm(t, n, l, a);
            break t;
          } else if (l !== r) {
            r = Rn(Error(o(424)), n), Zl(r), n = wm(t, n, l, a);
            break t;
          } else for (t = n.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, $t = Hn(t.firstChild), Ce = n, Nt = true, ki = null, Bn = true, a = gd(n, null, l, a), n.child = a; a; ) a.flags = a.flags & -3 | 4096, a = a.sibling;
          else {
            if (wa(), l === r) {
              n = Ai(t, n, a);
              break t;
            }
            Re(t, n, l, a);
          }
          n = n.child;
        }
        return n;
      case 26:
        return So(t, n), t === null ? (a = Bp(n.type, null, n.pendingProps, null)) ? n.memoizedState = a : Nt || (a = n.type, t = n.pendingProps, l = Uo(it.current).createElement(a), l[Lt] = n, l[Yt] = t, Ve(l, a, t), Wt(l), n.stateNode = l) : n.memoizedState = Bp(n.type, t.memoizedProps, n.pendingProps, t.memoizedState), null;
      case 27:
        return vt(n), t === null && Nt && (l = n.stateNode = Rp(n.type, n.pendingProps, it.current), Ce = n, Bn = true, r = $t, ea(n.type) ? (Nc = r, $t = Hn(l.firstChild)) : $t = r), Re(t, n, n.pendingProps.children, a), So(t, n), t === null && (n.flags |= 4194304), n.child;
      case 5:
        return t === null && Nt && ((r = l = $t) && (l = O2(l, n.type, n.pendingProps, Bn), l !== null ? (n.stateNode = l, Ce = n, $t = Hn(l.firstChild), Bn = false, r = true) : r = false), r || Yi(n)), vt(n), r = n.type, c = n.pendingProps, d = t !== null ? t.memoizedProps : null, l = c.children, Ec(r, c) ? l = null : d !== null && Ec(r, d) && (n.flags |= 32), n.memoizedState !== null && (r = Tu(t, n, Jv, null, null, a), vs._currentValue = r), So(t, n), Re(t, n, l, a), n.child;
      case 6:
        return t === null && Nt && ((t = a = $t) && (a = R2(a, n.pendingProps, Bn), a !== null ? (n.stateNode = a, Ce = n, $t = null, t = true) : t = false), t || Yi(n)), null;
      case 13:
        return Tm(t, n, a);
      case 4:
        return Z(n, n.stateNode.containerInfo), l = n.pendingProps, t === null ? n.child = ja(n, null, l, a) : Re(t, n, l, a), n.child;
      case 11:
        return mm(t, n, n.type, n.pendingProps, a);
      case 7:
        return Re(t, n, n.pendingProps, a), n.child;
      case 8:
        return Re(t, n, n.pendingProps.children, a), n.child;
      case 12:
        return Re(t, n, n.pendingProps.children, a), n.child;
      case 10:
        return l = n.pendingProps, qi(n, n.type, l.value), Re(t, n, l.children, a), n.child;
      case 9:
        return r = n.type._context, l = n.pendingProps.children, Ea(n), r = Oe(r), l = l(r), n.flags |= 1, Re(t, n, l, a), n.child;
      case 14:
        return pm(t, n, n.type, n.pendingProps, a);
      case 15:
        return ym(t, n, n.type, n.pendingProps, a);
      case 19:
        return Am(t, n, a);
      case 31:
        return n2(t, n, a);
      case 22:
        return gm(t, n, a, n.pendingProps);
      case 24:
        return Ea(n), l = Oe(pe), t === null ? (r = du(), r === null && (r = Qt, c = fu(), r.pooledCache = c, c.refCount++, c !== null && (r.pooledCacheLanes |= a), r = c), n.memoizedState = { parent: l, cache: r }, pu(n), qi(n, pe, r)) : ((t.lanes & a) !== 0 && (yu(t, n), $l(n, null, null, a), Wl()), r = t.memoizedState, c = n.memoizedState, r.parent !== l ? (r = { parent: l, cache: l }, n.memoizedState = r, n.lanes === 0 && (n.memoizedState = n.updateQueue.baseState = r), qi(n, pe, l)) : (l = c.cache, qi(n, pe, l), l !== r.cache && cu(n, [pe], a, true))), Re(t, n, n.pendingProps.children, a), n.child;
      case 29:
        throw n.pendingProps;
    }
    throw Error(o(156, n.tag));
  }
  function _i(t) {
    t.flags |= 4;
  }
  function Wu(t, n, a, l, r) {
    if ((n = (t.mode & 32) !== 0) && (n = false), n) {
      if (t.flags |= 16777216, (r & 335544128) === r) if (t.stateNode.complete) t.flags |= 8192;
      else if (Im()) t.flags |= 8192;
      else throw Ma = lo, mu;
    } else t.flags &= -16777217;
  }
  function Mm(t, n) {
    if (n.type !== "stylesheet" || (n.state.loading & 4) !== 0) t.flags &= -16777217;
    else if (t.flags |= 16777216, !qp(n)) if (Im()) t.flags |= 8192;
    else throw Ma = lo, mu;
  }
  function To(t, n) {
    n !== null && (t.flags |= 4), t.flags & 16384 && (n = t.tag !== 22 ? Qn() : 536870912, t.lanes |= n, hl |= n);
  }
  function as(t, n) {
    if (!Nt) switch (t.tailMode) {
      case "hidden":
        n = t.tail;
        for (var a = null; n !== null; ) n.alternate !== null && (a = n), n = n.sibling;
        a === null ? t.tail = null : a.sibling = null;
        break;
      case "collapsed":
        a = t.tail;
        for (var l = null; a !== null; ) a.alternate !== null && (l = a), a = a.sibling;
        l === null ? n || t.tail === null ? t.tail = null : t.tail.sibling = null : l.sibling = null;
    }
  }
  function It(t) {
    var n = t.alternate !== null && t.alternate.child === t.child, a = 0, l = 0;
    if (n) for (var r = t.child; r !== null; ) a |= r.lanes | r.childLanes, l |= r.subtreeFlags & 65011712, l |= r.flags & 65011712, r.return = t, r = r.sibling;
    else for (r = t.child; r !== null; ) a |= r.lanes | r.childLanes, l |= r.subtreeFlags, l |= r.flags, r.return = t, r = r.sibling;
    return t.subtreeFlags |= l, t.childLanes = a, n;
  }
  function a2(t, n, a) {
    var l = n.pendingProps;
    switch (lu(n), n.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return It(n), null;
      case 1:
        return It(n), null;
      case 3:
        return a = n.stateNode, l = null, t !== null && (l = t.memoizedState.cache), n.memoizedState.cache !== l && (n.flags |= 2048), wi(pe), at(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (t === null || t.child === null) && (Ia(n) ? _i(n) : t === null || t.memoizedState.isDehydrated && (n.flags & 256) === 0 || (n.flags |= 1024, ou())), It(n), null;
      case 26:
        var r = n.type, c = n.memoizedState;
        return t === null ? (_i(n), c !== null ? (It(n), Mm(n, c)) : (It(n), Wu(n, r, null, l, a))) : c ? c !== t.memoizedState ? (_i(n), It(n), Mm(n, c)) : (It(n), n.flags &= -16777217) : (t = t.memoizedProps, t !== l && _i(n), It(n), Wu(n, r, t, l, a)), null;
      case 27:
        if (St(n), a = it.current, r = n.type, t !== null && n.stateNode != null) t.memoizedProps !== l && _i(n);
        else {
          if (!l) {
            if (n.stateNode === null) throw Error(o(166));
            return It(n), null;
          }
          t = W.current, Ia(n) ? sd(n) : (t = Rp(r, l, a), n.stateNode = t, _i(n));
        }
        return It(n), null;
      case 5:
        if (St(n), r = n.type, t !== null && n.stateNode != null) t.memoizedProps !== l && _i(n);
        else {
          if (!l) {
            if (n.stateNode === null) throw Error(o(166));
            return It(n), null;
          }
          if (c = W.current, Ia(n)) sd(n);
          else {
            var d = Uo(it.current);
            switch (c) {
              case 1:
                c = d.createElementNS("http://www.w3.org/2000/svg", r);
                break;
              case 2:
                c = d.createElementNS("http://www.w3.org/1998/Math/MathML", r);
                break;
              default:
                switch (r) {
                  case "svg":
                    c = d.createElementNS("http://www.w3.org/2000/svg", r);
                    break;
                  case "math":
                    c = d.createElementNS("http://www.w3.org/1998/Math/MathML", r);
                    break;
                  case "script":
                    c = d.createElement("div"), c.innerHTML = "<script><\/script>", c = c.removeChild(c.firstChild);
                    break;
                  case "select":
                    c = typeof l.is == "string" ? d.createElement("select", { is: l.is }) : d.createElement("select"), l.multiple ? c.multiple = true : l.size && (c.size = l.size);
                    break;
                  default:
                    c = typeof l.is == "string" ? d.createElement(r, { is: l.is }) : d.createElement(r);
                }
            }
            c[Lt] = n, c[Yt] = l;
            t: for (d = n.child; d !== null; ) {
              if (d.tag === 5 || d.tag === 6) c.appendChild(d.stateNode);
              else if (d.tag !== 4 && d.tag !== 27 && d.child !== null) {
                d.child.return = d, d = d.child;
                continue;
              }
              if (d === n) break t;
              for (; d.sibling === null; ) {
                if (d.return === null || d.return === n) break t;
                d = d.return;
              }
              d.sibling.return = d.return, d = d.sibling;
            }
            n.stateNode = c;
            t: switch (Ve(c, r, l), r) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                l = !!l.autoFocus;
                break t;
              case "img":
                l = true;
                break t;
              default:
                l = false;
            }
            l && _i(n);
          }
        }
        return It(n), Wu(n, n.type, t === null ? null : t.memoizedProps, n.pendingProps, a), null;
      case 6:
        if (t && n.stateNode != null) t.memoizedProps !== l && _i(n);
        else {
          if (typeof l != "string" && n.stateNode === null) throw Error(o(166));
          if (t = it.current, Ia(n)) {
            if (t = n.stateNode, a = n.memoizedProps, l = null, r = Ce, r !== null) switch (r.tag) {
              case 27:
              case 5:
                l = r.memoizedProps;
            }
            t[Lt] = n, t = !!(t.nodeValue === a || l !== null && l.suppressHydrationWarning === true || Tp(t.nodeValue, a)), t || Yi(n, true);
          } else t = Uo(t).createTextNode(l), t[Lt] = n, n.stateNode = t;
        }
        return It(n), null;
      case 31:
        if (a = n.memoizedState, t === null || t.memoizedState !== null) {
          if (l = Ia(n), a !== null) {
            if (t === null) {
              if (!l) throw Error(o(318));
              if (t = n.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(557));
              t[Lt] = n;
            } else wa(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
            It(n), t = false;
          } else a = ou(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a), t = true;
          if (!t) return n.flags & 256 ? (Tn(n), n) : (Tn(n), null);
          if ((n.flags & 128) !== 0) throw Error(o(558));
        }
        return It(n), null;
      case 13:
        if (l = n.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (r = Ia(n), l !== null && l.dehydrated !== null) {
            if (t === null) {
              if (!r) throw Error(o(318));
              if (r = n.memoizedState, r = r !== null ? r.dehydrated : null, !r) throw Error(o(317));
              r[Lt] = n;
            } else wa(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
            It(n), r = false;
          } else r = ou(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = r), r = true;
          if (!r) return n.flags & 256 ? (Tn(n), n) : (Tn(n), null);
        }
        return Tn(n), (n.flags & 128) !== 0 ? (n.lanes = a, n) : (a = l !== null, t = t !== null && t.memoizedState !== null, a && (l = n.child, r = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (r = l.alternate.memoizedState.cachePool.pool), c = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (c = l.memoizedState.cachePool.pool), c !== r && (l.flags |= 2048)), a !== t && a && (n.child.flags |= 8192), To(n, n.updateQueue), It(n), null);
      case 4:
        return at(), t === null && bc(n.stateNode.containerInfo), It(n), null;
      case 10:
        return wi(n.type), It(n), null;
      case 19:
        if (C(ce), l = n.memoizedState, l === null) return It(n), null;
        if (r = (n.flags & 128) !== 0, c = l.rendering, c === null) if (r) as(l, false);
        else {
          if (se !== 0 || t !== null && (t.flags & 128) !== 0) for (t = n.child; t !== null; ) {
            if (c = uo(t), c !== null) {
              for (n.flags |= 128, as(l, false), t = c.updateQueue, n.updateQueue = t, To(n, t), n.subtreeFlags = 0, t = a, a = n.child; a !== null; ) ed(a, t), a = a.sibling;
              return X(ce, ce.current & 1 | 2), Nt && xi(n, l.treeForkCount), n.child;
            }
            t = t.sibling;
          }
          l.tail !== null && re() > jo && (n.flags |= 128, r = true, as(l, false), n.lanes = 4194304);
        }
        else {
          if (!r) if (t = uo(c), t !== null) {
            if (n.flags |= 128, r = true, t = t.updateQueue, n.updateQueue = t, To(n, t), as(l, true), l.tail === null && l.tailMode === "hidden" && !c.alternate && !Nt) return It(n), null;
          } else 2 * re() - l.renderingStartTime > jo && a !== 536870912 && (n.flags |= 128, r = true, as(l, false), n.lanes = 4194304);
          l.isBackwards ? (c.sibling = n.child, n.child = c) : (t = l.last, t !== null ? t.sibling = c : n.child = c, l.last = c);
        }
        return l.tail !== null ? (t = l.tail, l.rendering = t, l.tail = t.sibling, l.renderingStartTime = re(), t.sibling = null, a = ce.current, X(ce, r ? a & 1 | 2 : a & 1), Nt && xi(n, l.treeForkCount), t) : (It(n), null);
      case 22:
      case 23:
        return Tn(n), xu(), l = n.memoizedState !== null, t !== null ? t.memoizedState !== null !== l && (n.flags |= 8192) : l && (n.flags |= 8192), l ? (a & 536870912) !== 0 && (n.flags & 128) === 0 && (It(n), n.subtreeFlags & 6 && (n.flags |= 8192)) : It(n), a = n.updateQueue, a !== null && To(n, a.retryQueue), a = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), l = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (l = n.memoizedState.cachePool.pool), l !== a && (n.flags |= 2048), t !== null && C(Aa), null;
      case 24:
        return a = null, t !== null && (a = t.memoizedState.cache), n.memoizedState.cache !== a && (n.flags |= 2048), wi(pe), It(n), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(o(156, n.tag));
  }
  function l2(t, n) {
    switch (lu(n), n.tag) {
      case 1:
        return t = n.flags, t & 65536 ? (n.flags = t & -65537 | 128, n) : null;
      case 3:
        return wi(pe), at(), t = n.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (n.flags = t & -65537 | 128, n) : null;
      case 26:
      case 27:
      case 5:
        return St(n), null;
      case 31:
        if (n.memoizedState !== null) {
          if (Tn(n), n.alternate === null) throw Error(o(340));
          wa();
        }
        return t = n.flags, t & 65536 ? (n.flags = t & -65537 | 128, n) : null;
      case 13:
        if (Tn(n), t = n.memoizedState, t !== null && t.dehydrated !== null) {
          if (n.alternate === null) throw Error(o(340));
          wa();
        }
        return t = n.flags, t & 65536 ? (n.flags = t & -65537 | 128, n) : null;
      case 19:
        return C(ce), null;
      case 4:
        return at(), null;
      case 10:
        return wi(n.type), null;
      case 22:
      case 23:
        return Tn(n), xu(), t !== null && C(Aa), t = n.flags, t & 65536 ? (n.flags = t & -65537 | 128, n) : null;
      case 24:
        return wi(pe), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function jm(t, n) {
    switch (lu(n), n.tag) {
      case 3:
        wi(pe), at();
        break;
      case 26:
      case 27:
      case 5:
        St(n);
        break;
      case 4:
        at();
        break;
      case 31:
        n.memoizedState !== null && Tn(n);
        break;
      case 13:
        Tn(n);
        break;
      case 19:
        C(ce);
        break;
      case 10:
        wi(n.type);
        break;
      case 22:
      case 23:
        Tn(n), xu(), t !== null && C(Aa);
        break;
      case 24:
        wi(pe);
    }
  }
  function ls(t, n) {
    try {
      var a = n.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var r = l.next;
        a = r;
        do {
          if ((a.tag & t) === t) {
            l = void 0;
            var c = a.create, d = a.inst;
            l = c(), d.destroy = l;
          }
          a = a.next;
        } while (a !== r);
      }
    } catch (b) {
      Ut(n, n.return, b);
    }
  }
  function Ji(t, n, a) {
    try {
      var l = n.updateQueue, r = l !== null ? l.lastEffect : null;
      if (r !== null) {
        var c = r.next;
        l = c;
        do {
          if ((l.tag & t) === t) {
            var d = l.inst, b = d.destroy;
            if (b !== void 0) {
              d.destroy = void 0, r = n;
              var T = a, O = b;
              try {
                O();
              } catch (Y) {
                Ut(r, T, Y);
              }
            }
          }
          l = l.next;
        } while (l !== c);
      }
    } catch (Y) {
      Ut(n, n.return, Y);
    }
  }
  function Nm(t) {
    var n = t.updateQueue;
    if (n !== null) {
      var a = t.stateNode;
      try {
        bd(n, a);
      } catch (l) {
        Ut(t, t.return, l);
      }
    }
  }
  function zm(t, n, a) {
    a.props = za(t.type, t.memoizedProps), a.state = t.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (l) {
      Ut(t, n, l);
    }
  }
  function ss(t, n) {
    try {
      var a = t.ref;
      if (a !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var l = t.stateNode;
            break;
          case 30:
            l = t.stateNode;
            break;
          default:
            l = t.stateNode;
        }
        typeof a == "function" ? t.refCleanup = a(l) : a.current = l;
      }
    } catch (r) {
      Ut(t, n, r);
    }
  }
  function ui(t, n) {
    var a = t.ref, l = t.refCleanup;
    if (a !== null) if (typeof l == "function") try {
      l();
    } catch (r) {
      Ut(t, n, r);
    } finally {
      t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
    }
    else if (typeof a == "function") try {
      a(null);
    } catch (r) {
      Ut(t, n, r);
    }
    else a.current = null;
  }
  function Dm(t) {
    var n = t.type, a = t.memoizedProps, l = t.stateNode;
    try {
      t: switch (n) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && l.focus();
          break t;
        case "img":
          a.src ? l.src = a.src : a.srcSet && (l.srcset = a.srcSet);
      }
    } catch (r) {
      Ut(t, t.return, r);
    }
  }
  function $u(t, n, a) {
    try {
      var l = t.stateNode;
      M2(l, t.type, a, n), l[Yt] = n;
    } catch (r) {
      Ut(t, t.return, r);
    }
  }
  function Cm(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && ea(t.type) || t.tag === 4;
  }
  function Iu(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Cm(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && ea(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function tc(t, n, a) {
    var l = t.tag;
    if (l === 5 || l === 6) t = t.stateNode, n ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(t, n) : (n = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, n.appendChild(t), a = a._reactRootContainer, a != null || n.onclick !== null || (n.onclick = gi));
    else if (l !== 4 && (l === 27 && ea(t.type) && (a = t.stateNode, n = null), t = t.child, t !== null)) for (tc(t, n, a), t = t.sibling; t !== null; ) tc(t, n, a), t = t.sibling;
  }
  function Eo(t, n, a) {
    var l = t.tag;
    if (l === 5 || l === 6) t = t.stateNode, n ? a.insertBefore(t, n) : a.appendChild(t);
    else if (l !== 4 && (l === 27 && ea(t.type) && (a = t.stateNode), t = t.child, t !== null)) for (Eo(t, n, a), t = t.sibling; t !== null; ) Eo(t, n, a), t = t.sibling;
  }
  function Om(t) {
    var n = t.stateNode, a = t.memoizedProps;
    try {
      for (var l = t.type, r = n.attributes; r.length; ) n.removeAttributeNode(r[0]);
      Ve(n, l, a), n[Lt] = t, n[Yt] = a;
    } catch (c) {
      Ut(t, t.return, c);
    }
  }
  var Mi = false, ve = false, ec = false, Rm = typeof WeakSet == "function" ? WeakSet : Set, je = null;
  function s2(t, n) {
    if (t = t.containerInfo, wc = Zo, t = Qh(t), Jr(t)) {
      if ("selectionStart" in t) var a = { start: t.selectionStart, end: t.selectionEnd };
      else t: {
        a = (a = t.ownerDocument) && a.defaultView || window;
        var l = a.getSelection && a.getSelection();
        if (l && l.rangeCount !== 0) {
          a = l.anchorNode;
          var r = l.anchorOffset, c = l.focusNode;
          l = l.focusOffset;
          try {
            a.nodeType, c.nodeType;
          } catch {
            a = null;
            break t;
          }
          var d = 0, b = -1, T = -1, O = 0, Y = 0, G = t, V = null;
          e: for (; ; ) {
            for (var L; G !== a || r !== 0 && G.nodeType !== 3 || (b = d + r), G !== c || l !== 0 && G.nodeType !== 3 || (T = d + l), G.nodeType === 3 && (d += G.nodeValue.length), (L = G.firstChild) !== null; ) V = G, G = L;
            for (; ; ) {
              if (G === t) break e;
              if (V === a && ++O === r && (b = d), V === c && ++Y === l && (T = d), (L = G.nextSibling) !== null) break;
              G = V, V = G.parentNode;
            }
            G = L;
          }
          a = b === -1 || T === -1 ? null : { start: b, end: T };
        } else a = null;
      }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Tc = { focusedElem: t, selectionRange: a }, Zo = false, je = n; je !== null; ) if (n = je, t = n.child, (n.subtreeFlags & 1028) !== 0 && t !== null) t.return = n, je = t;
    else for (; je !== null; ) {
      switch (n = je, c = n.alternate, t = n.flags, n.tag) {
        case 0:
          if ((t & 4) !== 0 && (t = n.updateQueue, t = t !== null ? t.events : null, t !== null)) for (a = 0; a < t.length; a++) r = t[a], r.ref.impl = r.nextImpl;
          break;
        case 11:
        case 15:
          break;
        case 1:
          if ((t & 1024) !== 0 && c !== null) {
            t = void 0, a = n, r = c.memoizedProps, c = c.memoizedState, l = a.stateNode;
            try {
              var st = za(a.type, r);
              t = l.getSnapshotBeforeUpdate(st, c), l.__reactInternalSnapshotBeforeUpdate = t;
            } catch (pt) {
              Ut(a, a.return, pt);
            }
          }
          break;
        case 3:
          if ((t & 1024) !== 0) {
            if (t = n.stateNode.containerInfo, a = t.nodeType, a === 9) _c(t);
            else if (a === 1) switch (t.nodeName) {
              case "HEAD":
              case "HTML":
              case "BODY":
                _c(t);
                break;
              default:
                t.textContent = "";
            }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        default:
          if ((t & 1024) !== 0) throw Error(o(163));
      }
      if (t = n.sibling, t !== null) {
        t.return = n.return, je = t;
        break;
      }
      je = n.return;
    }
  }
  function Vm(t, n, a) {
    var l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        Ni(t, a), l & 4 && ls(5, a);
        break;
      case 1:
        if (Ni(t, a), l & 4) if (t = a.stateNode, n === null) try {
          t.componentDidMount();
        } catch (d) {
          Ut(a, a.return, d);
        }
        else {
          var r = za(a.type, n.memoizedProps);
          n = n.memoizedState;
          try {
            t.componentDidUpdate(r, n, t.__reactInternalSnapshotBeforeUpdate);
          } catch (d) {
            Ut(a, a.return, d);
          }
        }
        l & 64 && Nm(a), l & 512 && ss(a, a.return);
        break;
      case 3:
        if (Ni(t, a), l & 64 && (t = a.updateQueue, t !== null)) {
          if (n = null, a.child !== null) switch (a.child.tag) {
            case 27:
            case 5:
              n = a.child.stateNode;
              break;
            case 1:
              n = a.child.stateNode;
          }
          try {
            bd(t, n);
          } catch (d) {
            Ut(a, a.return, d);
          }
        }
        break;
      case 27:
        n === null && l & 4 && Om(a);
      case 26:
      case 5:
        Ni(t, a), n === null && l & 4 && Dm(a), l & 512 && ss(a, a.return);
        break;
      case 12:
        Ni(t, a);
        break;
      case 31:
        Ni(t, a), l & 4 && Um(t, a);
        break;
      case 13:
        Ni(t, a), l & 4 && Hm(t, a), l & 64 && (t = a.memoizedState, t !== null && (t = t.dehydrated, t !== null && (a = p2.bind(null, a), V2(t, a))));
        break;
      case 22:
        if (l = a.memoizedState !== null || Mi, !l) {
          n = n !== null && n.memoizedState !== null || ve, r = Mi;
          var c = ve;
          Mi = l, (ve = n) && !c ? zi(t, a, (a.subtreeFlags & 8772) !== 0) : Ni(t, a), Mi = r, ve = c;
        }
        break;
      case 30:
        break;
      default:
        Ni(t, a);
    }
  }
  function Lm(t) {
    var n = t.alternate;
    n !== null && (t.alternate = null, Lm(n)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (n = t.stateNode, n !== null && De(n)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var ie = null, sn = false;
  function ji(t, n, a) {
    for (a = a.child; a !== null; ) Bm(t, n, a), a = a.sibling;
  }
  function Bm(t, n, a) {
    if (Zt && typeof Zt.onCommitFiberUnmount == "function") try {
      Zt.onCommitFiberUnmount(He, a);
    } catch {
    }
    switch (a.tag) {
      case 26:
        ve || ui(a, n), ji(t, n, a), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        ve || ui(a, n);
        var l = ie, r = sn;
        ea(a.type) && (ie = a.stateNode, sn = false), ji(t, n, a), ps(a.stateNode), ie = l, sn = r;
        break;
      case 5:
        ve || ui(a, n);
      case 6:
        if (l = ie, r = sn, ie = null, ji(t, n, a), ie = l, sn = r, ie !== null) if (sn) try {
          (ie.nodeType === 9 ? ie.body : ie.nodeName === "HTML" ? ie.ownerDocument.body : ie).removeChild(a.stateNode);
        } catch (c) {
          Ut(a, n, c);
        }
        else try {
          ie.removeChild(a.stateNode);
        } catch (c) {
          Ut(a, n, c);
        }
        break;
      case 18:
        ie !== null && (sn ? (t = ie, Np(t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, a.stateNode), xl(t)) : Np(ie, a.stateNode));
        break;
      case 4:
        l = ie, r = sn, ie = a.stateNode.containerInfo, sn = true, ji(t, n, a), ie = l, sn = r;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ji(2, a, n), ve || Ji(4, a, n), ji(t, n, a);
        break;
      case 1:
        ve || (ui(a, n), l = a.stateNode, typeof l.componentWillUnmount == "function" && zm(a, n, l)), ji(t, n, a);
        break;
      case 21:
        ji(t, n, a);
        break;
      case 22:
        ve = (l = ve) || a.memoizedState !== null, ji(t, n, a), ve = l;
        break;
      default:
        ji(t, n, a);
    }
  }
  function Um(t, n) {
    if (n.memoizedState === null && (t = n.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        xl(t);
      } catch (a) {
        Ut(n, n.return, a);
      }
    }
  }
  function Hm(t, n) {
    if (n.memoizedState === null && (t = n.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null)))) try {
      xl(t);
    } catch (a) {
      Ut(n, n.return, a);
    }
  }
  function o2(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var n = t.stateNode;
        return n === null && (n = t.stateNode = new Rm()), n;
      case 22:
        return t = t.stateNode, n = t._retryCache, n === null && (n = t._retryCache = new Rm()), n;
      default:
        throw Error(o(435, t.tag));
    }
  }
  function Ao(t, n) {
    var a = o2(t);
    n.forEach(function(l) {
      if (!a.has(l)) {
        a.add(l);
        var r = y2.bind(null, t, l);
        l.then(r, r);
      }
    });
  }
  function on(t, n) {
    var a = n.deletions;
    if (a !== null) for (var l = 0; l < a.length; l++) {
      var r = a[l], c = t, d = n, b = d;
      t: for (; b !== null; ) {
        switch (b.tag) {
          case 27:
            if (ea(b.type)) {
              ie = b.stateNode, sn = false;
              break t;
            }
            break;
          case 5:
            ie = b.stateNode, sn = false;
            break t;
          case 3:
          case 4:
            ie = b.stateNode.containerInfo, sn = true;
            break t;
        }
        b = b.return;
      }
      if (ie === null) throw Error(o(160));
      Bm(c, d, r), ie = null, sn = false, c = r.alternate, c !== null && (c.return = null), r.return = null;
    }
    if (n.subtreeFlags & 13886) for (n = n.child; n !== null; ) km(n, t), n = n.sibling;
  }
  var $n = null;
  function km(t, n) {
    var a = t.alternate, l = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        on(n, t), rn(t), l & 4 && (Ji(3, t, t.return), ls(3, t), Ji(5, t, t.return));
        break;
      case 1:
        on(n, t), rn(t), l & 512 && (ve || a === null || ui(a, a.return)), l & 64 && Mi && (t = t.updateQueue, t !== null && (l = t.callbacks, l !== null && (a = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = a === null ? l : a.concat(l))));
        break;
      case 26:
        var r = $n;
        if (on(n, t), rn(t), l & 512 && (ve || a === null || ui(a, a.return)), l & 4) {
          var c = a !== null ? a.memoizedState : null;
          if (l = t.memoizedState, a === null) if (l === null) if (t.stateNode === null) {
            t: {
              l = t.type, a = t.memoizedProps, r = r.ownerDocument || r;
              e: switch (l) {
                case "title":
                  c = r.getElementsByTagName("title")[0], (!c || c[ne] || c[Lt] || c.namespaceURI === "http://www.w3.org/2000/svg" || c.hasAttribute("itemprop")) && (c = r.createElement(l), r.head.insertBefore(c, r.querySelector("head > title"))), Ve(c, l, a), c[Lt] = t, Wt(c), l = c;
                  break t;
                case "link":
                  var d = kp("link", "href", r).get(l + (a.href || ""));
                  if (d) {
                    for (var b = 0; b < d.length; b++) if (c = d[b], c.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && c.getAttribute("rel") === (a.rel == null ? null : a.rel) && c.getAttribute("title") === (a.title == null ? null : a.title) && c.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                      d.splice(b, 1);
                      break e;
                    }
                  }
                  c = r.createElement(l), Ve(c, l, a), r.head.appendChild(c);
                  break;
                case "meta":
                  if (d = kp("meta", "content", r).get(l + (a.content || ""))) {
                    for (b = 0; b < d.length; b++) if (c = d[b], c.getAttribute("content") === (a.content == null ? null : "" + a.content) && c.getAttribute("name") === (a.name == null ? null : a.name) && c.getAttribute("property") === (a.property == null ? null : a.property) && c.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && c.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                      d.splice(b, 1);
                      break e;
                    }
                  }
                  c = r.createElement(l), Ve(c, l, a), r.head.appendChild(c);
                  break;
                default:
                  throw Error(o(468, l));
              }
              c[Lt] = t, Wt(c), l = c;
            }
            t.stateNode = l;
          } else Yp(r, t.type, t.stateNode);
          else t.stateNode = Hp(r, l, t.memoizedProps);
          else c !== l ? (c === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : c.count--, l === null ? Yp(r, t.type, t.stateNode) : Hp(r, l, t.memoizedProps)) : l === null && t.stateNode !== null && $u(t, t.memoizedProps, a.memoizedProps);
        }
        break;
      case 27:
        on(n, t), rn(t), l & 512 && (ve || a === null || ui(a, a.return)), a !== null && l & 4 && $u(t, t.memoizedProps, a.memoizedProps);
        break;
      case 5:
        if (on(n, t), rn(t), l & 512 && (ve || a === null || ui(a, a.return)), t.flags & 32) {
          r = t.stateNode;
          try {
            Ga(r, "");
          } catch (st) {
            Ut(t, t.return, st);
          }
        }
        l & 4 && t.stateNode != null && (r = t.memoizedProps, $u(t, r, a !== null ? a.memoizedProps : r)), l & 1024 && (ec = true);
        break;
      case 6:
        if (on(n, t), rn(t), l & 4) {
          if (t.stateNode === null) throw Error(o(162));
          l = t.memoizedProps, a = t.stateNode;
          try {
            a.nodeValue = l;
          } catch (st) {
            Ut(t, t.return, st);
          }
        }
        break;
      case 3:
        if (Yo = null, r = $n, $n = Ho(n.containerInfo), on(n, t), $n = r, rn(t), l & 4 && a !== null && a.memoizedState.isDehydrated) try {
          xl(n.containerInfo);
        } catch (st) {
          Ut(t, t.return, st);
        }
        ec && (ec = false, Ym(t));
        break;
      case 4:
        l = $n, $n = Ho(t.stateNode.containerInfo), on(n, t), rn(t), $n = l;
        break;
      case 12:
        on(n, t), rn(t);
        break;
      case 31:
        on(n, t), rn(t), l & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, Ao(t, l)));
        break;
      case 13:
        on(n, t), rn(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Mo = re()), l & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, Ao(t, l)));
        break;
      case 22:
        r = t.memoizedState !== null;
        var T = a !== null && a.memoizedState !== null, O = Mi, Y = ve;
        if (Mi = O || r, ve = Y || T, on(n, t), ve = Y, Mi = O, rn(t), l & 8192) t: for (n = t.stateNode, n._visibility = r ? n._visibility & -2 : n._visibility | 1, r && (a === null || T || Mi || ve || Da(t)), a = null, n = t; ; ) {
          if (n.tag === 5 || n.tag === 26) {
            if (a === null) {
              T = a = n;
              try {
                if (c = T.stateNode, r) d = c.style, typeof d.setProperty == "function" ? d.setProperty("display", "none", "important") : d.display = "none";
                else {
                  b = T.stateNode;
                  var G = T.memoizedProps.style, V = G != null && G.hasOwnProperty("display") ? G.display : null;
                  b.style.display = V == null || typeof V == "boolean" ? "" : ("" + V).trim();
                }
              } catch (st) {
                Ut(T, T.return, st);
              }
            }
          } else if (n.tag === 6) {
            if (a === null) {
              T = n;
              try {
                T.stateNode.nodeValue = r ? "" : T.memoizedProps;
              } catch (st) {
                Ut(T, T.return, st);
              }
            }
          } else if (n.tag === 18) {
            if (a === null) {
              T = n;
              try {
                var L = T.stateNode;
                r ? zp(L, true) : zp(T.stateNode, false);
              } catch (st) {
                Ut(T, T.return, st);
              }
            }
          } else if ((n.tag !== 22 && n.tag !== 23 || n.memoizedState === null || n === t) && n.child !== null) {
            n.child.return = n, n = n.child;
            continue;
          }
          if (n === t) break t;
          for (; n.sibling === null; ) {
            if (n.return === null || n.return === t) break t;
            a === n && (a = null), n = n.return;
          }
          a === n && (a = null), n.sibling.return = n.return, n = n.sibling;
        }
        l & 4 && (l = t.updateQueue, l !== null && (a = l.retryQueue, a !== null && (l.retryQueue = null, Ao(t, a))));
        break;
      case 19:
        on(n, t), rn(t), l & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, Ao(t, l)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        on(n, t), rn(t);
    }
  }
  function rn(t) {
    var n = t.flags;
    if (n & 2) {
      try {
        for (var a, l = t.return; l !== null; ) {
          if (Cm(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        if (a == null) throw Error(o(160));
        switch (a.tag) {
          case 27:
            var r = a.stateNode, c = Iu(t);
            Eo(t, c, r);
            break;
          case 5:
            var d = a.stateNode;
            a.flags & 32 && (Ga(d, ""), a.flags &= -33);
            var b = Iu(t);
            Eo(t, b, d);
            break;
          case 3:
          case 4:
            var T = a.stateNode.containerInfo, O = Iu(t);
            tc(t, O, T);
            break;
          default:
            throw Error(o(161));
        }
      } catch (Y) {
        Ut(t, t.return, Y);
      }
      t.flags &= -3;
    }
    n & 4096 && (t.flags &= -4097);
  }
  function Ym(t) {
    if (t.subtreeFlags & 1024) for (t = t.child; t !== null; ) {
      var n = t;
      Ym(n), n.tag === 5 && n.flags & 1024 && n.stateNode.reset(), t = t.sibling;
    }
  }
  function Ni(t, n) {
    if (n.subtreeFlags & 8772) for (n = n.child; n !== null; ) Vm(t, n.alternate, n), n = n.sibling;
  }
  function Da(t) {
    for (t = t.child; t !== null; ) {
      var n = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ji(4, n, n.return), Da(n);
          break;
        case 1:
          ui(n, n.return);
          var a = n.stateNode;
          typeof a.componentWillUnmount == "function" && zm(n, n.return, a), Da(n);
          break;
        case 27:
          ps(n.stateNode);
        case 26:
        case 5:
          ui(n, n.return), Da(n);
          break;
        case 22:
          n.memoizedState === null && Da(n);
          break;
        case 30:
          Da(n);
          break;
        default:
          Da(n);
      }
      t = t.sibling;
    }
  }
  function zi(t, n, a) {
    for (a = a && (n.subtreeFlags & 8772) !== 0, n = n.child; n !== null; ) {
      var l = n.alternate, r = t, c = n, d = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          zi(r, c, a), ls(4, c);
          break;
        case 1:
          if (zi(r, c, a), l = c, r = l.stateNode, typeof r.componentDidMount == "function") try {
            r.componentDidMount();
          } catch (O) {
            Ut(l, l.return, O);
          }
          if (l = c, r = l.updateQueue, r !== null) {
            var b = l.stateNode;
            try {
              var T = r.shared.hiddenCallbacks;
              if (T !== null) for (r.shared.hiddenCallbacks = null, r = 0; r < T.length; r++) vd(T[r], b);
            } catch (O) {
              Ut(l, l.return, O);
            }
          }
          a && d & 64 && Nm(c), ss(c, c.return);
          break;
        case 27:
          Om(c);
        case 26:
        case 5:
          zi(r, c, a), a && l === null && d & 4 && Dm(c), ss(c, c.return);
          break;
        case 12:
          zi(r, c, a);
          break;
        case 31:
          zi(r, c, a), a && d & 4 && Um(r, c);
          break;
        case 13:
          zi(r, c, a), a && d & 4 && Hm(r, c);
          break;
        case 22:
          c.memoizedState === null && zi(r, c, a), ss(c, c.return);
          break;
        case 30:
          break;
        default:
          zi(r, c, a);
      }
      n = n.sibling;
    }
  }
  function nc(t, n) {
    var a = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), t = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (t = n.memoizedState.cachePool.pool), t !== a && (t != null && t.refCount++, a != null && Ql(a));
  }
  function ic(t, n) {
    t = null, n.alternate !== null && (t = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== t && (n.refCount++, t != null && Ql(t));
  }
  function In(t, n, a, l) {
    if (n.subtreeFlags & 10256) for (n = n.child; n !== null; ) qm(t, n, a, l), n = n.sibling;
  }
  function qm(t, n, a, l) {
    var r = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        In(t, n, a, l), r & 2048 && ls(9, n);
        break;
      case 1:
        In(t, n, a, l);
        break;
      case 3:
        In(t, n, a, l), r & 2048 && (t = null, n.alternate !== null && (t = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== t && (n.refCount++, t != null && Ql(t)));
        break;
      case 12:
        if (r & 2048) {
          In(t, n, a, l), t = n.stateNode;
          try {
            var c = n.memoizedProps, d = c.id, b = c.onPostCommit;
            typeof b == "function" && b(d, n.alternate === null ? "mount" : "update", t.passiveEffectDuration, -0);
          } catch (T) {
            Ut(n, n.return, T);
          }
        } else In(t, n, a, l);
        break;
      case 31:
        In(t, n, a, l);
        break;
      case 13:
        In(t, n, a, l);
        break;
      case 23:
        break;
      case 22:
        c = n.stateNode, d = n.alternate, n.memoizedState !== null ? c._visibility & 2 ? In(t, n, a, l) : os(t, n) : c._visibility & 2 ? In(t, n, a, l) : (c._visibility |= 2, ul(t, n, a, l, (n.subtreeFlags & 10256) !== 0 || false)), r & 2048 && nc(d, n);
        break;
      case 24:
        In(t, n, a, l), r & 2048 && ic(n.alternate, n);
        break;
      default:
        In(t, n, a, l);
    }
  }
  function ul(t, n, a, l, r) {
    for (r = r && ((n.subtreeFlags & 10256) !== 0 || false), n = n.child; n !== null; ) {
      var c = t, d = n, b = a, T = l, O = d.flags;
      switch (d.tag) {
        case 0:
        case 11:
        case 15:
          ul(c, d, b, T, r), ls(8, d);
          break;
        case 23:
          break;
        case 22:
          var Y = d.stateNode;
          d.memoizedState !== null ? Y._visibility & 2 ? ul(c, d, b, T, r) : os(c, d) : (Y._visibility |= 2, ul(c, d, b, T, r)), r && O & 2048 && nc(d.alternate, d);
          break;
        case 24:
          ul(c, d, b, T, r), r && O & 2048 && ic(d.alternate, d);
          break;
        default:
          ul(c, d, b, T, r);
      }
      n = n.sibling;
    }
  }
  function os(t, n) {
    if (n.subtreeFlags & 10256) for (n = n.child; n !== null; ) {
      var a = t, l = n, r = l.flags;
      switch (l.tag) {
        case 22:
          os(a, l), r & 2048 && nc(l.alternate, l);
          break;
        case 24:
          os(a, l), r & 2048 && ic(l.alternate, l);
          break;
        default:
          os(a, l);
      }
      n = n.sibling;
    }
  }
  var rs = 8192;
  function cl(t, n, a) {
    if (t.subtreeFlags & rs) for (t = t.child; t !== null; ) Gm(t, n, a), t = t.sibling;
  }
  function Gm(t, n, a) {
    switch (t.tag) {
      case 26:
        cl(t, n, a), t.flags & rs && t.memoizedState !== null && K2(a, $n, t.memoizedState, t.memoizedProps);
        break;
      case 5:
        cl(t, n, a);
        break;
      case 3:
      case 4:
        var l = $n;
        $n = Ho(t.stateNode.containerInfo), cl(t, n, a), $n = l;
        break;
      case 22:
        t.memoizedState === null && (l = t.alternate, l !== null && l.memoizedState !== null ? (l = rs, rs = 16777216, cl(t, n, a), rs = l) : cl(t, n, a));
        break;
      default:
        cl(t, n, a);
    }
  }
  function Xm(t) {
    var n = t.alternate;
    if (n !== null && (t = n.child, t !== null)) {
      n.child = null;
      do
        n = t.sibling, t.sibling = null, t = n;
      while (t !== null);
    }
  }
  function us(t) {
    var n = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (n !== null) for (var a = 0; a < n.length; a++) {
        var l = n[a];
        je = l, Qm(l, t);
      }
      Xm(t);
    }
    if (t.subtreeFlags & 10256) for (t = t.child; t !== null; ) Zm(t), t = t.sibling;
  }
  function Zm(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        us(t), t.flags & 2048 && Ji(9, t, t.return);
        break;
      case 3:
        us(t);
        break;
      case 12:
        us(t);
        break;
      case 22:
        var n = t.stateNode;
        t.memoizedState !== null && n._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (n._visibility &= -3, _o(t)) : us(t);
        break;
      default:
        us(t);
    }
  }
  function _o(t) {
    var n = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (n !== null) for (var a = 0; a < n.length; a++) {
        var l = n[a];
        je = l, Qm(l, t);
      }
      Xm(t);
    }
    for (t = t.child; t !== null; ) {
      switch (n = t, n.tag) {
        case 0:
        case 11:
        case 15:
          Ji(8, n, n.return), _o(n);
          break;
        case 22:
          a = n.stateNode, a._visibility & 2 && (a._visibility &= -3, _o(n));
          break;
        default:
          _o(n);
      }
      t = t.sibling;
    }
  }
  function Qm(t, n) {
    for (; je !== null; ) {
      var a = je;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Ji(8, a, n);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var l = a.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          Ql(a.memoizedState.cache);
      }
      if (l = a.child, l !== null) l.return = a, je = l;
      else t: for (a = t; je !== null; ) {
        l = je;
        var r = l.sibling, c = l.return;
        if (Lm(l), l === a) {
          je = null;
          break t;
        }
        if (r !== null) {
          r.return = c, je = r;
          break t;
        }
        je = c;
      }
    }
  }
  var r2 = { getCacheForType: function(t) {
    var n = Oe(pe), a = n.data.get(t);
    return a === void 0 && (a = t(), n.data.set(t, a)), a;
  }, cacheSignal: function() {
    return Oe(pe).controller.signal;
  } }, u2 = typeof WeakMap == "function" ? WeakMap : Map, Rt = 0, Qt = null, At = null, Mt = 0, Bt = 0, En = null, Pi = false, fl = false, ac = false, Di = 0, se = 0, Fi = 0, Ca = 0, lc = 0, An = 0, hl = 0, cs = null, un = null, sc = false, Mo = 0, Km = 0, jo = 1 / 0, No = null, Wi = null, Te = 0, $i = null, dl = null, Ci = 0, oc = 0, rc = null, Jm = null, fs = 0, uc = null;
  function _n() {
    return (Rt & 2) !== 0 && Mt !== 0 ? Mt & -Mt : z.T !== null ? pc() : en();
  }
  function Pm() {
    if (An === 0) if ((Mt & 536870912) === 0 || Nt) {
      var t = pn;
      pn <<= 1, (pn & 3932160) === 0 && (pn = 262144), An = t;
    } else An = 536870912;
    return t = wn.current, t !== null && (t.flags |= 32), An;
  }
  function cn(t, n, a) {
    (t === Qt && (Bt === 2 || Bt === 9) || t.cancelPendingCommit !== null) && (ml(t, 0), Ii(t, Mt, An, false)), Pe(t, a), ((Rt & 2) === 0 || t !== Qt) && (t === Qt && ((Rt & 2) === 0 && (Ca |= a), se === 4 && Ii(t, Mt, An, false)), ci(t));
  }
  function Fm(t, n, a) {
    if ((Rt & 6) !== 0) throw Error(o(327));
    var l = !a && (n & 127) === 0 && (n & t.expiredLanes) === 0 || Se(t, n), r = l ? h2(t, n) : fc(t, n, true), c = l;
    do {
      if (r === 0) {
        fl && !l && Ii(t, n, 0, false);
        break;
      } else {
        if (a = t.current.alternate, c && !c2(a)) {
          r = fc(t, n, false), c = false;
          continue;
        }
        if (r === 2) {
          if (c = n, t.errorRecoveryDisabledLanes & c) var d = 0;
          else d = t.pendingLanes & -536870913, d = d !== 0 ? d : d & 536870912 ? 536870912 : 0;
          if (d !== 0) {
            n = d;
            t: {
              var b = t;
              r = cs;
              var T = b.current.memoizedState.isDehydrated;
              if (T && (ml(b, d).flags |= 256), d = fc(b, d, false), d !== 2) {
                if (ac && !T) {
                  b.errorRecoveryDisabledLanes |= c, Ca |= c, r = 4;
                  break t;
                }
                c = un, un = r, c !== null && (un === null ? un = c : un.push.apply(un, c));
              }
              r = d;
            }
            if (c = false, r !== 2) continue;
          }
        }
        if (r === 1) {
          ml(t, 0), Ii(t, n, 0, true);
          break;
        }
        t: {
          switch (l = t, c = r, c) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((n & 4194048) !== n) break;
            case 6:
              Ii(l, n, An, !Pi);
              break t;
            case 2:
              un = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((n & 62914560) === n && (r = Mo + 300 - re(), 10 < r)) {
            if (Ii(l, n, An, !Pi), ke(l, 0, true) !== 0) break t;
            Ci = n, l.timeoutHandle = Mp(Wm.bind(null, l, a, un, No, sc, n, An, Ca, hl, Pi, c, "Throttled", -0, 0), r);
            break t;
          }
          Wm(l, a, un, No, sc, n, An, Ca, hl, Pi, c, null, -0, 0);
        }
      }
      break;
    } while (true);
    ci(t);
  }
  function Wm(t, n, a, l, r, c, d, b, T, O, Y, G, V, L) {
    if (t.timeoutHandle = -1, G = n.subtreeFlags, G & 8192 || (G & 16785408) === 16785408) {
      G = { stylesheets: null, count: 0, imgCount: 0, imgBytes: 0, suspenseyImages: [], waitingForImages: true, waitingForViewTransition: false, unsuspend: gi }, Gm(n, c, G);
      var st = (c & 62914560) === c ? Mo - re() : (c & 4194048) === c ? Km - re() : 0;
      if (st = J2(G, st), st !== null) {
        Ci = c, t.cancelPendingCommit = st(lp.bind(null, t, n, c, a, l, r, d, b, T, Y, G, null, V, L)), Ii(t, c, d, !O);
        return;
      }
    }
    lp(t, n, c, a, l, r, d, b, T);
  }
  function c2(t) {
    for (var n = t; ; ) {
      var a = n.tag;
      if ((a === 0 || a === 11 || a === 15) && n.flags & 16384 && (a = n.updateQueue, a !== null && (a = a.stores, a !== null))) for (var l = 0; l < a.length; l++) {
        var r = a[l], c = r.getSnapshot;
        r = r.value;
        try {
          if (!xn(c(), r)) return false;
        } catch {
          return false;
        }
      }
      if (a = n.child, n.subtreeFlags & 16384 && a !== null) a.return = n, n = a;
      else {
        if (n === t) break;
        for (; n.sibling === null; ) {
          if (n.return === null || n.return === t) return true;
          n = n.return;
        }
        n.sibling.return = n.return, n = n.sibling;
      }
    }
    return true;
  }
  function Ii(t, n, a, l) {
    n &= ~lc, n &= ~Ca, t.suspendedLanes |= n, t.pingedLanes &= ~n, l && (t.warmLanes |= n), l = t.expirationTimes;
    for (var r = n; 0 < r; ) {
      var c = 31 - Vt(r), d = 1 << c;
      l[c] = -1, r &= ~d;
    }
    a !== 0 && gn(t, a, n);
  }
  function zo() {
    return (Rt & 6) === 0 ? (hs(0), false) : true;
  }
  function cc() {
    if (At !== null) {
      if (Bt === 0) var t = At.return;
      else t = At, Si = Ta = null, _u(t), al = null, Jl = 0, t = At;
      for (; t !== null; ) jm(t.alternate, t), t = t.return;
      At = null;
    }
  }
  function ml(t, n) {
    var a = t.timeoutHandle;
    a !== -1 && (t.timeoutHandle = -1, z2(a)), a = t.cancelPendingCommit, a !== null && (t.cancelPendingCommit = null, a()), Ci = 0, cc(), Qt = t, At = a = bi(t.current, null), Mt = n, Bt = 0, En = null, Pi = false, fl = Se(t, n), ac = false, hl = An = lc = Ca = Fi = se = 0, un = cs = null, sc = false, (n & 8) !== 0 && (n |= n & 32);
    var l = t.entangledLanes;
    if (l !== 0) for (t = t.entanglements, l &= n; 0 < l; ) {
      var r = 31 - Vt(l), c = 1 << r;
      n |= t[r], l &= ~c;
    }
    return Di = n, Fs(), a;
  }
  function $m(t, n) {
    wt = null, z.H = ns, n === il || n === ao ? (n = md(), Bt = 3) : n === mu ? (n = md(), Bt = 4) : Bt = n === qu ? 8 : n !== null && typeof n == "object" && typeof n.then == "function" ? 6 : 1, En = n, At === null && (se = 1, bo(t, Rn(n, t.current)));
  }
  function Im() {
    var t = wn.current;
    return t === null ? true : (Mt & 4194048) === Mt ? Un === null : (Mt & 62914560) === Mt || (Mt & 536870912) !== 0 ? t === Un : false;
  }
  function tp() {
    var t = z.H;
    return z.H = ns, t === null ? ns : t;
  }
  function ep() {
    var t = z.A;
    return z.A = r2, t;
  }
  function Do() {
    se = 4, Pi || (Mt & 4194048) !== Mt && wn.current !== null || (fl = true), (Fi & 134217727) === 0 && (Ca & 134217727) === 0 || Qt === null || Ii(Qt, Mt, An, false);
  }
  function fc(t, n, a) {
    var l = Rt;
    Rt |= 2;
    var r = tp(), c = ep();
    (Qt !== t || Mt !== n) && (No = null, ml(t, n)), n = false;
    var d = se;
    t: do
      try {
        if (Bt !== 0 && At !== null) {
          var b = At, T = En;
          switch (Bt) {
            case 8:
              cc(), d = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              wn.current === null && (n = true);
              var O = Bt;
              if (Bt = 0, En = null, pl(t, b, T, O), a && fl) {
                d = 0;
                break t;
              }
              break;
            default:
              O = Bt, Bt = 0, En = null, pl(t, b, T, O);
          }
        }
        f2(), d = se;
        break;
      } catch (Y) {
        $m(t, Y);
      }
    while (true);
    return n && t.shellSuspendCounter++, Si = Ta = null, Rt = l, z.H = r, z.A = c, At === null && (Qt = null, Mt = 0, Fs()), d;
  }
  function f2() {
    for (; At !== null; ) np(At);
  }
  function h2(t, n) {
    var a = Rt;
    Rt |= 2;
    var l = tp(), r = ep();
    Qt !== t || Mt !== n ? (No = null, jo = re() + 500, ml(t, n)) : fl = Se(t, n);
    t: do
      try {
        if (Bt !== 0 && At !== null) {
          n = At;
          var c = En;
          e: switch (Bt) {
            case 1:
              Bt = 0, En = null, pl(t, n, c, 1);
              break;
            case 2:
            case 9:
              if (hd(c)) {
                Bt = 0, En = null, ip(n);
                break;
              }
              n = function() {
                Bt !== 2 && Bt !== 9 || Qt !== t || (Bt = 7), ci(t);
              }, c.then(n, n);
              break t;
            case 3:
              Bt = 7;
              break t;
            case 4:
              Bt = 5;
              break t;
            case 7:
              hd(c) ? (Bt = 0, En = null, ip(n)) : (Bt = 0, En = null, pl(t, n, c, 7));
              break;
            case 5:
              var d = null;
              switch (At.tag) {
                case 26:
                  d = At.memoizedState;
                case 5:
                case 27:
                  var b = At;
                  if (d ? qp(d) : b.stateNode.complete) {
                    Bt = 0, En = null;
                    var T = b.sibling;
                    if (T !== null) At = T;
                    else {
                      var O = b.return;
                      O !== null ? (At = O, Co(O)) : At = null;
                    }
                    break e;
                  }
              }
              Bt = 0, En = null, pl(t, n, c, 5);
              break;
            case 6:
              Bt = 0, En = null, pl(t, n, c, 6);
              break;
            case 8:
              cc(), se = 6;
              break t;
            default:
              throw Error(o(462));
          }
        }
        d2();
        break;
      } catch (Y) {
        $m(t, Y);
      }
    while (true);
    return Si = Ta = null, z.H = l, z.A = r, Rt = a, At !== null ? 0 : (Qt = null, Mt = 0, Fs(), se);
  }
  function d2() {
    for (; At !== null && !jn(); ) np(At);
  }
  function np(t) {
    var n = _m(t.alternate, t, Di);
    t.memoizedProps = t.pendingProps, n === null ? Co(t) : At = n;
  }
  function ip(t) {
    var n = t, a = n.alternate;
    switch (n.tag) {
      case 15:
      case 0:
        n = xm(a, n, n.pendingProps, n.type, void 0, Mt);
        break;
      case 11:
        n = xm(a, n, n.pendingProps, n.type.render, n.ref, Mt);
        break;
      case 5:
        _u(n);
      default:
        jm(a, n), n = At = ed(n, Di), n = _m(a, n, Di);
    }
    t.memoizedProps = t.pendingProps, n === null ? Co(t) : At = n;
  }
  function pl(t, n, a, l) {
    Si = Ta = null, _u(n), al = null, Jl = 0;
    var r = n.return;
    try {
      if (e2(t, r, n, a, Mt)) {
        se = 1, bo(t, Rn(a, t.current)), At = null;
        return;
      }
    } catch (c) {
      if (r !== null) throw At = r, c;
      se = 1, bo(t, Rn(a, t.current)), At = null;
      return;
    }
    n.flags & 32768 ? (Nt || l === 1 ? t = true : fl || (Mt & 536870912) !== 0 ? t = false : (Pi = t = true, (l === 2 || l === 9 || l === 3 || l === 6) && (l = wn.current, l !== null && l.tag === 13 && (l.flags |= 16384))), ap(n, t)) : Co(n);
  }
  function Co(t) {
    var n = t;
    do {
      if ((n.flags & 32768) !== 0) {
        ap(n, Pi);
        return;
      }
      t = n.return;
      var a = a2(n.alternate, n, Di);
      if (a !== null) {
        At = a;
        return;
      }
      if (n = n.sibling, n !== null) {
        At = n;
        return;
      }
      At = n = t;
    } while (n !== null);
    se === 0 && (se = 5);
  }
  function ap(t, n) {
    do {
      var a = l2(t.alternate, t);
      if (a !== null) {
        a.flags &= 32767, At = a;
        return;
      }
      if (a = t.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !n && (t = t.sibling, t !== null)) {
        At = t;
        return;
      }
      At = t = a;
    } while (t !== null);
    se = 6, At = null;
  }
  function lp(t, n, a, l, r, c, d, b, T) {
    t.cancelPendingCommit = null;
    do
      Oo();
    while (Te !== 0);
    if ((Rt & 6) !== 0) throw Error(o(327));
    if (n !== null) {
      if (n === t.current) throw Error(o(177));
      if (c = n.lanes | n.childLanes, c |= Ir, yn(t, a, c, d, b, T), t === Qt && (At = Qt = null, Mt = 0), dl = n, $i = t, Ci = a, oc = c, rc = r, Jm = l, (n.subtreeFlags & 10256) !== 0 || (n.flags & 10256) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, g2(_e, function() {
        return cp(), null;
      })) : (t.callbackNode = null, t.callbackPriority = 0), l = (n.flags & 13878) !== 0, (n.subtreeFlags & 13878) !== 0 || l) {
        l = z.T, z.T = null, r = K.p, K.p = 2, d = Rt, Rt |= 4;
        try {
          s2(t, n, a);
        } finally {
          Rt = d, K.p = r, z.T = l;
        }
      }
      Te = 1, sp(), op(), rp();
    }
  }
  function sp() {
    if (Te === 1) {
      Te = 0;
      var t = $i, n = dl, a = (n.flags & 13878) !== 0;
      if ((n.subtreeFlags & 13878) !== 0 || a) {
        a = z.T, z.T = null;
        var l = K.p;
        K.p = 2;
        var r = Rt;
        Rt |= 4;
        try {
          km(n, t);
          var c = Tc, d = Qh(t.containerInfo), b = c.focusedElem, T = c.selectionRange;
          if (d !== b && b && b.ownerDocument && Zh(b.ownerDocument.documentElement, b)) {
            if (T !== null && Jr(b)) {
              var O = T.start, Y = T.end;
              if (Y === void 0 && (Y = O), "selectionStart" in b) b.selectionStart = O, b.selectionEnd = Math.min(Y, b.value.length);
              else {
                var G = b.ownerDocument || document, V = G && G.defaultView || window;
                if (V.getSelection) {
                  var L = V.getSelection(), st = b.textContent.length, pt = Math.min(T.start, st), Xt = T.end === void 0 ? pt : Math.min(T.end, st);
                  !L.extend && pt > Xt && (d = Xt, Xt = pt, pt = d);
                  var j = Xh(b, pt), A = Xh(b, Xt);
                  if (j && A && (L.rangeCount !== 1 || L.anchorNode !== j.node || L.anchorOffset !== j.offset || L.focusNode !== A.node || L.focusOffset !== A.offset)) {
                    var D = G.createRange();
                    D.setStart(j.node, j.offset), L.removeAllRanges(), pt > Xt ? (L.addRange(D), L.extend(A.node, A.offset)) : (D.setEnd(A.node, A.offset), L.addRange(D));
                  }
                }
              }
            }
            for (G = [], L = b; L = L.parentNode; ) L.nodeType === 1 && G.push({ element: L, left: L.scrollLeft, top: L.scrollTop });
            for (typeof b.focus == "function" && b.focus(), b = 0; b < G.length; b++) {
              var q = G[b];
              q.element.scrollLeft = q.left, q.element.scrollTop = q.top;
            }
          }
          Zo = !!wc, Tc = wc = null;
        } finally {
          Rt = r, K.p = l, z.T = a;
        }
      }
      t.current = n, Te = 2;
    }
  }
  function op() {
    if (Te === 2) {
      Te = 0;
      var t = $i, n = dl, a = (n.flags & 8772) !== 0;
      if ((n.subtreeFlags & 8772) !== 0 || a) {
        a = z.T, z.T = null;
        var l = K.p;
        K.p = 2;
        var r = Rt;
        Rt |= 4;
        try {
          Vm(t, n.alternate, n);
        } finally {
          Rt = r, K.p = l, z.T = a;
        }
      }
      Te = 3;
    }
  }
  function rp() {
    if (Te === 4 || Te === 3) {
      Te = 0, Nn();
      var t = $i, n = dl, a = Ci, l = Jm;
      (n.subtreeFlags & 10256) !== 0 || (n.flags & 10256) !== 0 ? Te = 5 : (Te = 0, dl = $i = null, up(t, t.pendingLanes));
      var r = t.pendingLanes;
      if (r === 0 && (Wi = null), ze(a), n = n.stateNode, Zt && typeof Zt.onCommitFiberRoot == "function") try {
        Zt.onCommitFiberRoot(He, n, void 0, (n.current.flags & 128) === 128);
      } catch {
      }
      if (l !== null) {
        n = z.T, r = K.p, K.p = 2, z.T = null;
        try {
          for (var c = t.onRecoverableError, d = 0; d < l.length; d++) {
            var b = l[d];
            c(b.value, { componentStack: b.stack });
          }
        } finally {
          z.T = n, K.p = r;
        }
      }
      (Ci & 3) !== 0 && Oo(), ci(t), r = t.pendingLanes, (a & 261930) !== 0 && (r & 42) !== 0 ? t === uc ? fs++ : (fs = 0, uc = t) : fs = 0, hs(0);
    }
  }
  function up(t, n) {
    (t.pooledCacheLanes &= n) === 0 && (n = t.pooledCache, n != null && (t.pooledCache = null, Ql(n)));
  }
  function Oo() {
    return sp(), op(), rp(), cp();
  }
  function cp() {
    if (Te !== 5) return false;
    var t = $i, n = oc;
    oc = 0;
    var a = ze(Ci), l = z.T, r = K.p;
    try {
      K.p = 32 > a ? 32 : a, z.T = null, a = rc, rc = null;
      var c = $i, d = Ci;
      if (Te = 0, dl = $i = null, Ci = 0, (Rt & 6) !== 0) throw Error(o(331));
      var b = Rt;
      if (Rt |= 4, Zm(c.current), qm(c, c.current, d, a), Rt = b, hs(0, false), Zt && typeof Zt.onPostCommitFiberRoot == "function") try {
        Zt.onPostCommitFiberRoot(He, c);
      } catch {
      }
      return true;
    } finally {
      K.p = r, z.T = l, up(t, n);
    }
  }
  function fp(t, n, a) {
    n = Rn(a, n), n = Yu(t.stateNode, n, 2), t = Zi(t, n, 2), t !== null && (Pe(t, 2), ci(t));
  }
  function Ut(t, n, a) {
    if (t.tag === 3) fp(t, t, a);
    else for (; n !== null; ) {
      if (n.tag === 3) {
        fp(n, t, a);
        break;
      } else if (n.tag === 1) {
        var l = n.stateNode;
        if (typeof n.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Wi === null || !Wi.has(l))) {
          t = Rn(a, t), a = hm(2), l = Zi(n, a, 2), l !== null && (dm(a, l, n, t), Pe(l, 2), ci(l));
          break;
        }
      }
      n = n.return;
    }
  }
  function hc(t, n, a) {
    var l = t.pingCache;
    if (l === null) {
      l = t.pingCache = new u2();
      var r = /* @__PURE__ */ new Set();
      l.set(n, r);
    } else r = l.get(n), r === void 0 && (r = /* @__PURE__ */ new Set(), l.set(n, r));
    r.has(a) || (ac = true, r.add(a), t = m2.bind(null, t, n, a), n.then(t, t));
  }
  function m2(t, n, a) {
    var l = t.pingCache;
    l !== null && l.delete(n), t.pingedLanes |= t.suspendedLanes & a, t.warmLanes &= ~a, Qt === t && (Mt & a) === a && (se === 4 || se === 3 && (Mt & 62914560) === Mt && 300 > re() - Mo ? (Rt & 2) === 0 && ml(t, 0) : lc |= a, hl === Mt && (hl = 0)), ci(t);
  }
  function hp(t, n) {
    n === 0 && (n = Qn()), t = xa(t, n), t !== null && (Pe(t, n), ci(t));
  }
  function p2(t) {
    var n = t.memoizedState, a = 0;
    n !== null && (a = n.retryLane), hp(t, a);
  }
  function y2(t, n) {
    var a = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var l = t.stateNode, r = t.memoizedState;
        r !== null && (a = r.retryLane);
        break;
      case 19:
        l = t.stateNode;
        break;
      case 22:
        l = t.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    l !== null && l.delete(n), hp(t, a);
  }
  function g2(t, n) {
    return kt(t, n);
  }
  var Ro = null, yl = null, dc = false, Vo = false, mc = false, ta = 0;
  function ci(t) {
    t !== yl && t.next === null && (yl === null ? Ro = yl = t : yl = yl.next = t), Vo = true, dc || (dc = true, b2());
  }
  function hs(t, n) {
    if (!mc && Vo) {
      mc = true;
      do
        for (var a = false, l = Ro; l !== null; ) {
          if (t !== 0) {
            var r = l.pendingLanes;
            if (r === 0) var c = 0;
            else {
              var d = l.suspendedLanes, b = l.pingedLanes;
              c = (1 << 31 - Vt(42 | t) + 1) - 1, c &= r & ~(d & ~b), c = c & 201326741 ? c & 201326741 | 1 : c ? c | 2 : 0;
            }
            c !== 0 && (a = true, yp(l, c));
          } else c = Mt, c = ke(l, l === Qt ? c : 0, l.cancelPendingCommit !== null || l.timeoutHandle !== -1), (c & 3) === 0 || Se(l, c) || (a = true, yp(l, c));
          l = l.next;
        }
      while (a);
      mc = false;
    }
  }
  function v2() {
    dp();
  }
  function dp() {
    Vo = dc = false;
    var t = 0;
    ta !== 0 && N2() && (t = ta);
    for (var n = re(), a = null, l = Ro; l !== null; ) {
      var r = l.next, c = mp(l, n);
      c === 0 ? (l.next = null, a === null ? Ro = r : a.next = r, r === null && (yl = a)) : (a = l, (t !== 0 || (c & 3) !== 0) && (Vo = true)), l = r;
    }
    Te !== 0 && Te !== 5 || hs(t), ta !== 0 && (ta = 0);
  }
  function mp(t, n) {
    for (var a = t.suspendedLanes, l = t.pingedLanes, r = t.expirationTimes, c = t.pendingLanes & -62914561; 0 < c; ) {
      var d = 31 - Vt(c), b = 1 << d, T = r[d];
      T === -1 ? ((b & a) === 0 || (b & l) !== 0) && (r[d] = li(b, n)) : T <= n && (t.expiredLanes |= b), c &= ~b;
    }
    if (n = Qt, a = Mt, a = ke(t, t === n ? a : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1), l = t.callbackNode, a === 0 || t === n && (Bt === 2 || Bt === 9) || t.cancelPendingCommit !== null) return l !== null && l !== null && Gn(l), t.callbackNode = null, t.callbackPriority = 0;
    if ((a & 3) === 0 || Se(t, a)) {
      if (n = a & -a, n === t.callbackPriority) return n;
      switch (l !== null && Gn(l), ze(a)) {
        case 2:
        case 8:
          a = Be;
          break;
        case 32:
          a = _e;
          break;
        case 268435456:
          a = Ue;
          break;
        default:
          a = _e;
      }
      return l = pp.bind(null, t), a = kt(a, l), t.callbackPriority = n, t.callbackNode = a, n;
    }
    return l !== null && l !== null && Gn(l), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function pp(t, n) {
    if (Te !== 0 && Te !== 5) return t.callbackNode = null, t.callbackPriority = 0, null;
    var a = t.callbackNode;
    if (Oo() && t.callbackNode !== a) return null;
    var l = Mt;
    return l = ke(t, t === Qt ? l : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1), l === 0 ? null : (Fm(t, l, n), mp(t, re()), t.callbackNode != null && t.callbackNode === a ? pp.bind(null, t) : null);
  }
  function yp(t, n) {
    if (Oo()) return null;
    Fm(t, n, true);
  }
  function b2() {
    D2(function() {
      (Rt & 6) !== 0 ? kt(hn, v2) : dp();
    });
  }
  function pc() {
    if (ta === 0) {
      var t = el;
      t === 0 && (t = mn, mn <<= 1, (mn & 261888) === 0 && (mn = 256)), ta = t;
    }
    return ta;
  }
  function gp(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : qs("" + t);
  }
  function vp(t, n) {
    var a = n.ownerDocument.createElement("input");
    return a.name = n.name, a.value = n.value, t.id && a.setAttribute("form", t.id), n.parentNode.insertBefore(a, n), t = new FormData(t), a.parentNode.removeChild(a), t;
  }
  function x2(t, n, a, l, r) {
    if (n === "submit" && a && a.stateNode === r) {
      var c = gp((r[Yt] || null).action), d = l.submitter;
      d && (n = (n = d[Yt] || null) ? gp(n.formAction) : d.getAttribute("formAction"), n !== null && (c = n, d = null));
      var b = new Qs("action", "action", null, l, r);
      t.push({ event: b, listeners: [{ instance: null, listener: function() {
        if (l.defaultPrevented) {
          if (ta !== 0) {
            var T = d ? vp(r, d) : new FormData(r);
            Vu(a, { pending: true, data: T, method: r.method, action: c }, null, T);
          }
        } else typeof c == "function" && (b.preventDefault(), T = d ? vp(r, d) : new FormData(r), Vu(a, { pending: true, data: T, method: r.method, action: c }, c, T));
      }, currentTarget: r }] });
    }
  }
  for (var yc = 0; yc < $r.length; yc++) {
    var gc = $r[yc], S2 = gc.toLowerCase(), w2 = gc[0].toUpperCase() + gc.slice(1);
    Wn(S2, "on" + w2);
  }
  Wn(Ph, "onAnimationEnd"), Wn(Fh, "onAnimationIteration"), Wn(Wh, "onAnimationStart"), Wn("dblclick", "onDoubleClick"), Wn("focusin", "onFocus"), Wn("focusout", "onBlur"), Wn(Uv, "onTransitionRun"), Wn(Hv, "onTransitionStart"), Wn(kv, "onTransitionCancel"), Wn($h, "onTransitionEnd"), bn("onMouseEnter", ["mouseout", "mouseover"]), bn("onMouseLeave", ["mouseout", "mouseover"]), bn("onPointerEnter", ["pointerout", "pointerover"]), bn("onPointerLeave", ["pointerout", "pointerover"]), Jn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Jn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Jn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), Jn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Jn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Jn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var ds = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), T2 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ds));
  function bp(t, n) {
    n = (n & 4) !== 0;
    for (var a = 0; a < t.length; a++) {
      var l = t[a], r = l.event;
      l = l.listeners;
      t: {
        var c = void 0;
        if (n) for (var d = l.length - 1; 0 <= d; d--) {
          var b = l[d], T = b.instance, O = b.currentTarget;
          if (b = b.listener, T !== c && r.isPropagationStopped()) break t;
          c = b, r.currentTarget = O;
          try {
            c(r);
          } catch (Y) {
            Ps(Y);
          }
          r.currentTarget = null, c = T;
        }
        else for (d = 0; d < l.length; d++) {
          if (b = l[d], T = b.instance, O = b.currentTarget, b = b.listener, T !== c && r.isPropagationStopped()) break t;
          c = b, r.currentTarget = O;
          try {
            c(r);
          } catch (Y) {
            Ps(Y);
          }
          r.currentTarget = null, c = T;
        }
      }
    }
  }
  function _t(t, n) {
    var a = n[We];
    a === void 0 && (a = n[We] = /* @__PURE__ */ new Set());
    var l = t + "__bubble";
    a.has(l) || (xp(n, t, 2, false), a.add(l));
  }
  function vc(t, n, a) {
    var l = 0;
    n && (l |= 4), xp(a, t, l, n);
  }
  var Lo = "_reactListening" + Math.random().toString(36).slice(2);
  function bc(t) {
    if (!t[Lo]) {
      t[Lo] = true, pa.forEach(function(a) {
        a !== "selectionchange" && (T2.has(a) || vc(a, false, t), vc(a, true, t));
      });
      var n = t.nodeType === 9 ? t : t.ownerDocument;
      n === null || n[Lo] || (n[Lo] = true, vc("selectionchange", false, n));
    }
  }
  function xp(t, n, a, l) {
    switch (Pp(n)) {
      case 2:
        var r = W2;
        break;
      case 8:
        r = $2;
        break;
      default:
        r = Rc;
    }
    a = r.bind(null, n, a, t), r = void 0, !Hr || n !== "touchstart" && n !== "touchmove" && n !== "wheel" || (r = true), l ? r !== void 0 ? t.addEventListener(n, a, { capture: true, passive: r }) : t.addEventListener(n, a, true) : r !== void 0 ? t.addEventListener(n, a, { passive: r }) : t.addEventListener(n, a, false);
  }
  function xc(t, n, a, l, r) {
    var c = l;
    if ((n & 1) === 0 && (n & 2) === 0 && l !== null) t: for (; ; ) {
      if (l === null) return;
      var d = l.tag;
      if (d === 3 || d === 4) {
        var b = l.stateNode.containerInfo;
        if (b === r) break;
        if (d === 4) for (d = l.return; d !== null; ) {
          var T = d.tag;
          if ((T === 3 || T === 4) && d.stateNode.containerInfo === r) return;
          d = d.return;
        }
        for (; b !== null; ) {
          if (d = me(b), d === null) return;
          if (T = d.tag, T === 5 || T === 6 || T === 26 || T === 27) {
            l = c = d;
            continue t;
          }
          b = b.parentNode;
        }
      }
      l = l.return;
    }
    Ah(function() {
      var O = c, Y = Br(a), G = [];
      t: {
        var V = Ih.get(t);
        if (V !== void 0) {
          var L = Qs, st = t;
          switch (t) {
            case "keypress":
              if (Xs(a) === 0) break t;
            case "keydown":
            case "keyup":
              L = yv;
              break;
            case "focusin":
              st = "focus", L = Gr;
              break;
            case "focusout":
              st = "blur", L = Gr;
              break;
            case "beforeblur":
            case "afterblur":
              L = Gr;
              break;
            case "click":
              if (a.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              L = jh;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              L = av;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              L = bv;
              break;
            case Ph:
            case Fh:
            case Wh:
              L = ov;
              break;
            case $h:
              L = Sv;
              break;
            case "scroll":
            case "scrollend":
              L = nv;
              break;
            case "wheel":
              L = Tv;
              break;
            case "copy":
            case "cut":
            case "paste":
              L = uv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              L = zh;
              break;
            case "toggle":
            case "beforetoggle":
              L = Av;
          }
          var pt = (n & 4) !== 0, Xt = !pt && (t === "scroll" || t === "scrollend"), j = pt ? V !== null ? V + "Capture" : null : V;
          pt = [];
          for (var A = O, D; A !== null; ) {
            var q = A;
            if (D = q.stateNode, q = q.tag, q !== 5 && q !== 26 && q !== 27 || D === null || j === null || (q = Vl(A, j), q != null && pt.push(ms(A, q, D))), Xt) break;
            A = A.return;
          }
          0 < pt.length && (V = new L(V, st, null, a, Y), G.push({ event: V, listeners: pt }));
        }
      }
      if ((n & 7) === 0) {
        t: {
          if (V = t === "mouseover" || t === "pointerover", L = t === "mouseout" || t === "pointerout", V && a !== Lr && (st = a.relatedTarget || a.fromElement) && (me(st) || st[Me])) break t;
          if ((L || V) && (V = Y.window === Y ? Y : (V = Y.ownerDocument) ? V.defaultView || V.parentWindow : window, L ? (st = a.relatedTarget || a.toElement, L = O, st = st ? me(st) : null, st !== null && (Xt = h(st), pt = st.tag, st !== Xt || pt !== 5 && pt !== 27 && pt !== 6) && (st = null)) : (L = null, st = O), L !== st)) {
            if (pt = jh, q = "onMouseLeave", j = "onMouseEnter", A = "mouse", (t === "pointerout" || t === "pointerover") && (pt = zh, q = "onPointerLeave", j = "onPointerEnter", A = "pointer"), Xt = L == null ? V : an(L), D = st == null ? V : an(st), V = new pt(q, A + "leave", L, a, Y), V.target = Xt, V.relatedTarget = D, q = null, me(Y) === O && (pt = new pt(j, A + "enter", st, a, Y), pt.target = D, pt.relatedTarget = Xt, q = pt), Xt = q, L && st) e: {
              for (pt = E2, j = L, A = st, D = 0, q = j; q; q = pt(q)) D++;
              q = 0;
              for (var dt = A; dt; dt = pt(dt)) q++;
              for (; 0 < D - q; ) j = pt(j), D--;
              for (; 0 < q - D; ) A = pt(A), q--;
              for (; D--; ) {
                if (j === A || A !== null && j === A.alternate) {
                  pt = j;
                  break e;
                }
                j = pt(j), A = pt(A);
              }
              pt = null;
            }
            else pt = null;
            L !== null && Sp(G, V, L, pt, false), st !== null && Xt !== null && Sp(G, Xt, st, pt, true);
          }
        }
        t: {
          if (V = O ? an(O) : window, L = V.nodeName && V.nodeName.toLowerCase(), L === "select" || L === "input" && V.type === "file") var Dt = Uh;
          else if (Lh(V)) if (Hh) Dt = Vv;
          else {
            Dt = Ov;
            var ht = Cv;
          }
          else L = V.nodeName, !L || L.toLowerCase() !== "input" || V.type !== "checkbox" && V.type !== "radio" ? O && Vr(O.elementType) && (Dt = Uh) : Dt = Rv;
          if (Dt && (Dt = Dt(t, O))) {
            Bh(G, Dt, a, Y);
            break t;
          }
          ht && ht(t, V, O), t === "focusout" && O && V.type === "number" && O.memoizedProps.value != null && Rr(V, "number", V.value);
        }
        switch (ht = O ? an(O) : window, t) {
          case "focusin":
            (Lh(ht) || ht.contentEditable === "true") && (Ka = ht, Pr = O, Gl = null);
            break;
          case "focusout":
            Gl = Pr = Ka = null;
            break;
          case "mousedown":
            Fr = true;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Fr = false, Kh(G, a, Y);
            break;
          case "selectionchange":
            if (Bv) break;
          case "keydown":
          case "keyup":
            Kh(G, a, Y);
        }
        var Tt;
        if (Zr) t: {
          switch (t) {
            case "compositionstart":
              var jt = "onCompositionStart";
              break t;
            case "compositionend":
              jt = "onCompositionEnd";
              break t;
            case "compositionupdate":
              jt = "onCompositionUpdate";
              break t;
          }
          jt = void 0;
        }
        else Qa ? Rh(t, a) && (jt = "onCompositionEnd") : t === "keydown" && a.keyCode === 229 && (jt = "onCompositionStart");
        jt && (Dh && a.locale !== "ko" && (Qa || jt !== "onCompositionStart" ? jt === "onCompositionEnd" && Qa && (Tt = _h()) : (Ui = Y, kr = "value" in Ui ? Ui.value : Ui.textContent, Qa = true)), ht = Bo(O, jt), 0 < ht.length && (jt = new Nh(jt, t, null, a, Y), G.push({ event: jt, listeners: ht }), Tt ? jt.data = Tt : (Tt = Vh(a), Tt !== null && (jt.data = Tt)))), (Tt = Mv ? jv(t, a) : Nv(t, a)) && (jt = Bo(O, "onBeforeInput"), 0 < jt.length && (ht = new Nh("onBeforeInput", "beforeinput", null, a, Y), G.push({ event: ht, listeners: jt }), ht.data = Tt)), x2(G, t, O, a, Y);
      }
      bp(G, n);
    });
  }
  function ms(t, n, a) {
    return { instance: t, listener: n, currentTarget: a };
  }
  function Bo(t, n) {
    for (var a = n + "Capture", l = []; t !== null; ) {
      var r = t, c = r.stateNode;
      if (r = r.tag, r !== 5 && r !== 26 && r !== 27 || c === null || (r = Vl(t, a), r != null && l.unshift(ms(t, r, c)), r = Vl(t, n), r != null && l.push(ms(t, r, c))), t.tag === 3) return l;
      t = t.return;
    }
    return [];
  }
  function E2(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Sp(t, n, a, l, r) {
    for (var c = n._reactName, d = []; a !== null && a !== l; ) {
      var b = a, T = b.alternate, O = b.stateNode;
      if (b = b.tag, T !== null && T === l) break;
      b !== 5 && b !== 26 && b !== 27 || O === null || (T = O, r ? (O = Vl(a, c), O != null && d.unshift(ms(a, O, T))) : r || (O = Vl(a, c), O != null && d.push(ms(a, O, T)))), a = a.return;
    }
    d.length !== 0 && t.push({ event: n, listeners: d });
  }
  var A2 = /\r\n?/g, _2 = /\u0000|\uFFFD/g;
  function wp(t) {
    return (typeof t == "string" ? t : "" + t).replace(A2, `
`).replace(_2, "");
  }
  function Tp(t, n) {
    return n = wp(n), wp(t) === n;
  }
  function Gt(t, n, a, l, r, c) {
    switch (a) {
      case "children":
        typeof l == "string" ? n === "body" || n === "textarea" && l === "" || Ga(t, l) : (typeof l == "number" || typeof l == "bigint") && n !== "body" && Ga(t, "" + l);
        break;
      case "className":
        Fn(t, "class", l);
        break;
      case "tabIndex":
        Fn(t, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Fn(t, a, l);
        break;
      case "style":
        Th(t, l, c);
        break;
      case "data":
        if (n !== "object") {
          Fn(t, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (n !== "a" || a !== "href")) {
          t.removeAttribute(a);
          break;
        }
        if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
          t.removeAttribute(a);
          break;
        }
        l = qs("" + l), t.setAttribute(a, l);
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          t.setAttribute(a, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
          break;
        } else typeof c == "function" && (a === "formAction" ? (n !== "input" && Gt(t, n, "name", r.name, r, null), Gt(t, n, "formEncType", r.formEncType, r, null), Gt(t, n, "formMethod", r.formMethod, r, null), Gt(t, n, "formTarget", r.formTarget, r, null)) : (Gt(t, n, "encType", r.encType, r, null), Gt(t, n, "method", r.method, r, null), Gt(t, n, "target", r.target, r, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          t.removeAttribute(a);
          break;
        }
        l = qs("" + l), t.setAttribute(a, l);
        break;
      case "onClick":
        l != null && (t.onclick = gi);
        break;
      case "onScroll":
        l != null && _t("scroll", t);
        break;
      case "onScrollEnd":
        l != null && _t("scrollend", t);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l)) throw Error(o(61));
          if (a = l.__html, a != null) {
            if (r.children != null) throw Error(o(60));
            t.innerHTML = a;
          }
        }
        break;
      case "multiple":
        t.multiple = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "muted":
        t.muted = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        a = qs("" + l), t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", a);
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        l != null && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(a, "" + l) : t.removeAttribute(a);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        l && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(a, "") : t.removeAttribute(a);
        break;
      case "capture":
      case "download":
        l === true ? t.setAttribute(a, "") : l !== false && l != null && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(a, l) : t.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? t.setAttribute(a, l) : t.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? t.removeAttribute(a) : t.setAttribute(a, l);
        break;
      case "popover":
        _t("beforetoggle", t), _t("toggle", t), Pn(t, "popover", l);
        break;
      case "xlinkActuate":
        Ge(t, "http://www.w3.org/1999/xlink", "xlink:actuate", l);
        break;
      case "xlinkArcrole":
        Ge(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", l);
        break;
      case "xlinkRole":
        Ge(t, "http://www.w3.org/1999/xlink", "xlink:role", l);
        break;
      case "xlinkShow":
        Ge(t, "http://www.w3.org/1999/xlink", "xlink:show", l);
        break;
      case "xlinkTitle":
        Ge(t, "http://www.w3.org/1999/xlink", "xlink:title", l);
        break;
      case "xlinkType":
        Ge(t, "http://www.w3.org/1999/xlink", "xlink:type", l);
        break;
      case "xmlBase":
        Ge(t, "http://www.w3.org/XML/1998/namespace", "xml:base", l);
        break;
      case "xmlLang":
        Ge(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", l);
        break;
      case "xmlSpace":
        Ge(t, "http://www.w3.org/XML/1998/namespace", "xml:space", l);
        break;
      case "is":
        Pn(t, "is", l);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") && (a = tv.get(a) || a, Pn(t, a, l));
    }
  }
  function Sc(t, n, a, l, r, c) {
    switch (a) {
      case "style":
        Th(t, l, c);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l)) throw Error(o(61));
          if (a = l.__html, a != null) {
            if (r.children != null) throw Error(o(60));
            t.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof l == "string" ? Ga(t, l) : (typeof l == "number" || typeof l == "bigint") && Ga(t, "" + l);
        break;
      case "onScroll":
        l != null && _t("scroll", t);
        break;
      case "onScrollEnd":
        l != null && _t("scrollend", t);
        break;
      case "onClick":
        l != null && (t.onclick = gi);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!ya.hasOwnProperty(a)) t: {
          if (a[0] === "o" && a[1] === "n" && (r = a.endsWith("Capture"), n = a.slice(2, r ? a.length - 7 : void 0), c = t[Yt] || null, c = c != null ? c[a] : null, typeof c == "function" && t.removeEventListener(n, c, r), typeof l == "function")) {
            typeof c != "function" && c !== null && (a in t ? t[a] = null : t.hasAttribute(a) && t.removeAttribute(a)), t.addEventListener(n, l, r);
            break t;
          }
          a in t ? t[a] = l : l === true ? t.setAttribute(a, "") : Pn(t, a, l);
        }
    }
  }
  function Ve(t, n, a) {
    switch (n) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        _t("error", t), _t("load", t);
        var l = false, r = false, c;
        for (c in a) if (a.hasOwnProperty(c)) {
          var d = a[c];
          if (d != null) switch (c) {
            case "src":
              l = true;
              break;
            case "srcSet":
              r = true;
              break;
            case "children":
            case "dangerouslySetInnerHTML":
              throw Error(o(137, n));
            default:
              Gt(t, n, c, d, a, null);
          }
        }
        r && Gt(t, n, "srcSet", a.srcSet, a, null), l && Gt(t, n, "src", a.src, a, null);
        return;
      case "input":
        _t("invalid", t);
        var b = c = d = r = null, T = null, O = null;
        for (l in a) if (a.hasOwnProperty(l)) {
          var Y = a[l];
          if (Y != null) switch (l) {
            case "name":
              r = Y;
              break;
            case "type":
              d = Y;
              break;
            case "checked":
              T = Y;
              break;
            case "defaultChecked":
              O = Y;
              break;
            case "value":
              c = Y;
              break;
            case "defaultValue":
              b = Y;
              break;
            case "children":
            case "dangerouslySetInnerHTML":
              if (Y != null) throw Error(o(137, n));
              break;
            default:
              Gt(t, n, l, Y, a, null);
          }
        }
        bh(t, c, b, T, O, d, r, false);
        return;
      case "select":
        _t("invalid", t), l = d = c = null;
        for (r in a) if (a.hasOwnProperty(r) && (b = a[r], b != null)) switch (r) {
          case "value":
            c = b;
            break;
          case "defaultValue":
            d = b;
            break;
          case "multiple":
            l = b;
          default:
            Gt(t, n, r, b, a, null);
        }
        n = c, a = d, t.multiple = !!l, n != null ? qa(t, !!l, n, false) : a != null && qa(t, !!l, a, true);
        return;
      case "textarea":
        _t("invalid", t), c = r = l = null;
        for (d in a) if (a.hasOwnProperty(d) && (b = a[d], b != null)) switch (d) {
          case "value":
            l = b;
            break;
          case "defaultValue":
            r = b;
            break;
          case "children":
            c = b;
            break;
          case "dangerouslySetInnerHTML":
            if (b != null) throw Error(o(91));
            break;
          default:
            Gt(t, n, d, b, a, null);
        }
        Sh(t, l, r, c);
        return;
      case "option":
        for (T in a) a.hasOwnProperty(T) && (l = a[T], l != null) && (T === "selected" ? t.selected = l && typeof l != "function" && typeof l != "symbol" : Gt(t, n, T, l, a, null));
        return;
      case "dialog":
        _t("beforetoggle", t), _t("toggle", t), _t("cancel", t), _t("close", t);
        break;
      case "iframe":
      case "object":
        _t("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < ds.length; l++) _t(ds[l], t);
        break;
      case "image":
        _t("error", t), _t("load", t);
        break;
      case "details":
        _t("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        _t("error", t), _t("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (O in a) if (a.hasOwnProperty(O) && (l = a[O], l != null)) switch (O) {
          case "children":
          case "dangerouslySetInnerHTML":
            throw Error(o(137, n));
          default:
            Gt(t, n, O, l, a, null);
        }
        return;
      default:
        if (Vr(n)) {
          for (Y in a) a.hasOwnProperty(Y) && (l = a[Y], l !== void 0 && Sc(t, n, Y, l, a, void 0));
          return;
        }
    }
    for (b in a) a.hasOwnProperty(b) && (l = a[b], l != null && Gt(t, n, b, l, a, null));
  }
  function M2(t, n, a, l) {
    switch (n) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var r = null, c = null, d = null, b = null, T = null, O = null, Y = null;
        for (L in a) {
          var G = a[L];
          if (a.hasOwnProperty(L) && G != null) switch (L) {
            case "checked":
              break;
            case "value":
              break;
            case "defaultValue":
              T = G;
            default:
              l.hasOwnProperty(L) || Gt(t, n, L, null, l, G);
          }
        }
        for (var V in l) {
          var L = l[V];
          if (G = a[V], l.hasOwnProperty(V) && (L != null || G != null)) switch (V) {
            case "type":
              c = L;
              break;
            case "name":
              r = L;
              break;
            case "checked":
              O = L;
              break;
            case "defaultChecked":
              Y = L;
              break;
            case "value":
              d = L;
              break;
            case "defaultValue":
              b = L;
              break;
            case "children":
            case "dangerouslySetInnerHTML":
              if (L != null) throw Error(o(137, n));
              break;
            default:
              L !== G && Gt(t, n, V, L, l, G);
          }
        }
        Or(t, d, b, T, O, Y, c, r);
        return;
      case "select":
        L = d = b = V = null;
        for (c in a) if (T = a[c], a.hasOwnProperty(c) && T != null) switch (c) {
          case "value":
            break;
          case "multiple":
            L = T;
          default:
            l.hasOwnProperty(c) || Gt(t, n, c, null, l, T);
        }
        for (r in l) if (c = l[r], T = a[r], l.hasOwnProperty(r) && (c != null || T != null)) switch (r) {
          case "value":
            V = c;
            break;
          case "defaultValue":
            b = c;
            break;
          case "multiple":
            d = c;
          default:
            c !== T && Gt(t, n, r, c, l, T);
        }
        n = b, a = d, l = L, V != null ? qa(t, !!a, V, false) : !!l != !!a && (n != null ? qa(t, !!a, n, true) : qa(t, !!a, a ? [] : "", false));
        return;
      case "textarea":
        L = V = null;
        for (b in a) if (r = a[b], a.hasOwnProperty(b) && r != null && !l.hasOwnProperty(b)) switch (b) {
          case "value":
            break;
          case "children":
            break;
          default:
            Gt(t, n, b, null, l, r);
        }
        for (d in l) if (r = l[d], c = a[d], l.hasOwnProperty(d) && (r != null || c != null)) switch (d) {
          case "value":
            V = r;
            break;
          case "defaultValue":
            L = r;
            break;
          case "children":
            break;
          case "dangerouslySetInnerHTML":
            if (r != null) throw Error(o(91));
            break;
          default:
            r !== c && Gt(t, n, d, r, l, c);
        }
        xh(t, V, L);
        return;
      case "option":
        for (var st in a) V = a[st], a.hasOwnProperty(st) && V != null && !l.hasOwnProperty(st) && (st === "selected" ? t.selected = false : Gt(t, n, st, null, l, V));
        for (T in l) V = l[T], L = a[T], l.hasOwnProperty(T) && V !== L && (V != null || L != null) && (T === "selected" ? t.selected = V && typeof V != "function" && typeof V != "symbol" : Gt(t, n, T, V, l, L));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var pt in a) V = a[pt], a.hasOwnProperty(pt) && V != null && !l.hasOwnProperty(pt) && Gt(t, n, pt, null, l, V);
        for (O in l) if (V = l[O], L = a[O], l.hasOwnProperty(O) && V !== L && (V != null || L != null)) switch (O) {
          case "children":
          case "dangerouslySetInnerHTML":
            if (V != null) throw Error(o(137, n));
            break;
          default:
            Gt(t, n, O, V, l, L);
        }
        return;
      default:
        if (Vr(n)) {
          for (var Xt in a) V = a[Xt], a.hasOwnProperty(Xt) && V !== void 0 && !l.hasOwnProperty(Xt) && Sc(t, n, Xt, void 0, l, V);
          for (Y in l) V = l[Y], L = a[Y], !l.hasOwnProperty(Y) || V === L || V === void 0 && L === void 0 || Sc(t, n, Y, V, l, L);
          return;
        }
    }
    for (var j in a) V = a[j], a.hasOwnProperty(j) && V != null && !l.hasOwnProperty(j) && Gt(t, n, j, null, l, V);
    for (G in l) V = l[G], L = a[G], !l.hasOwnProperty(G) || V === L || V == null && L == null || Gt(t, n, G, V, l, L);
  }
  function Ep(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return true;
      default:
        return false;
    }
  }
  function j2() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, n = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
        var r = a[l], c = r.transferSize, d = r.initiatorType, b = r.duration;
        if (c && b && Ep(d)) {
          for (d = 0, b = r.responseEnd, l += 1; l < a.length; l++) {
            var T = a[l], O = T.startTime;
            if (O > b) break;
            var Y = T.transferSize, G = T.initiatorType;
            Y && Ep(G) && (T = T.responseEnd, d += Y * (T < b ? 1 : (b - O) / (T - O)));
          }
          if (--l, n += 8 * (c + d) / (r.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return n / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var wc = null, Tc = null;
  function Uo(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Ap(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function _p(t, n) {
    if (t === 0) switch (n) {
      case "svg":
        return 1;
      case "math":
        return 2;
      default:
        return 0;
    }
    return t === 1 && n === "foreignObject" ? 0 : t;
  }
  function Ec(t, n) {
    return t === "textarea" || t === "noscript" || typeof n.children == "string" || typeof n.children == "number" || typeof n.children == "bigint" || typeof n.dangerouslySetInnerHTML == "object" && n.dangerouslySetInnerHTML !== null && n.dangerouslySetInnerHTML.__html != null;
  }
  var Ac = null;
  function N2() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Ac ? false : (Ac = t, true) : (Ac = null, false);
  }
  var Mp = typeof setTimeout == "function" ? setTimeout : void 0, z2 = typeof clearTimeout == "function" ? clearTimeout : void 0, jp = typeof Promise == "function" ? Promise : void 0, D2 = typeof queueMicrotask == "function" ? queueMicrotask : typeof jp < "u" ? function(t) {
    return jp.resolve(null).then(t).catch(C2);
  } : Mp;
  function C2(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function ea(t) {
    return t === "head";
  }
  function Np(t, n) {
    var a = n, l = 0;
    do {
      var r = a.nextSibling;
      if (t.removeChild(a), r && r.nodeType === 8) if (a = r.data, a === "/$" || a === "/&") {
        if (l === 0) {
          t.removeChild(r), xl(n);
          return;
        }
        l--;
      } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&") l++;
      else if (a === "html") ps(t.ownerDocument.documentElement);
      else if (a === "head") {
        a = t.ownerDocument.head, ps(a);
        for (var c = a.firstChild; c; ) {
          var d = c.nextSibling, b = c.nodeName;
          c[ne] || b === "SCRIPT" || b === "STYLE" || b === "LINK" && c.rel.toLowerCase() === "stylesheet" || a.removeChild(c), c = d;
        }
      } else a === "body" && ps(t.ownerDocument.body);
      a = r;
    } while (a);
    xl(n);
  }
  function zp(t, n) {
    var a = t;
    t = 0;
    do {
      var l = a.nextSibling;
      if (a.nodeType === 1 ? n ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (n ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), l && l.nodeType === 8) if (a = l.data, a === "/$") {
        if (t === 0) break;
        t--;
      } else a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || t++;
      a = l;
    } while (a);
  }
  function _c(t) {
    var n = t.firstChild;
    for (n && n.nodeType === 10 && (n = n.nextSibling); n; ) {
      var a = n;
      switch (n = n.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          _c(a), De(a);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(a);
    }
  }
  function O2(t, n, a, l) {
    for (; t.nodeType === 1; ) {
      var r = a;
      if (t.nodeName.toLowerCase() !== n.toLowerCase()) {
        if (!l && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
      } else if (l) {
        if (!t[ne]) switch (n) {
          case "meta":
            if (!t.hasAttribute("itemprop")) break;
            return t;
          case "link":
            if (c = t.getAttribute("rel"), c === "stylesheet" && t.hasAttribute("data-precedence")) break;
            if (c !== r.rel || t.getAttribute("href") !== (r.href == null || r.href === "" ? null : r.href) || t.getAttribute("crossorigin") !== (r.crossOrigin == null ? null : r.crossOrigin) || t.getAttribute("title") !== (r.title == null ? null : r.title)) break;
            return t;
          case "style":
            if (t.hasAttribute("data-precedence")) break;
            return t;
          case "script":
            if (c = t.getAttribute("src"), (c !== (r.src == null ? null : r.src) || t.getAttribute("type") !== (r.type == null ? null : r.type) || t.getAttribute("crossorigin") !== (r.crossOrigin == null ? null : r.crossOrigin)) && c && t.hasAttribute("async") && !t.hasAttribute("itemprop")) break;
            return t;
          default:
            return t;
        }
      } else if (n === "input" && t.type === "hidden") {
        var c = r.name == null ? null : "" + r.name;
        if (r.type === "hidden" && t.getAttribute("name") === c) return t;
      } else return t;
      if (t = Hn(t.nextSibling), t === null) break;
    }
    return null;
  }
  function R2(t, n, a) {
    if (n === "") return null;
    for (; t.nodeType !== 3; ) if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !a || (t = Hn(t.nextSibling), t === null)) return null;
    return t;
  }
  function Dp(t, n) {
    for (; t.nodeType !== 8; ) if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !n || (t = Hn(t.nextSibling), t === null)) return null;
    return t;
  }
  function Mc(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function jc(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function V2(t, n) {
    var a = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = n;
    else if (t.data !== "$?" || a.readyState !== "loading") n();
    else {
      var l = function() {
        n(), a.removeEventListener("DOMContentLoaded", l);
      };
      a.addEventListener("DOMContentLoaded", l), t._reactRetry = l;
    }
  }
  function Hn(t) {
    for (; t != null; t = t.nextSibling) {
      var n = t.nodeType;
      if (n === 1 || n === 3) break;
      if (n === 8) {
        if (n = t.data, n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&" || n === "F!" || n === "F") break;
        if (n === "/$" || n === "/&") return null;
      }
    }
    return t;
  }
  var Nc = null;
  function Cp(t) {
    t = t.nextSibling;
    for (var n = 0; t; ) {
      if (t.nodeType === 8) {
        var a = t.data;
        if (a === "/$" || a === "/&") {
          if (n === 0) return Hn(t.nextSibling);
          n--;
        } else a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || n++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function Op(t) {
    t = t.previousSibling;
    for (var n = 0; t; ) {
      if (t.nodeType === 8) {
        var a = t.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (n === 0) return t;
          n--;
        } else a !== "/$" && a !== "/&" || n++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function Rp(t, n, a) {
    switch (n = Uo(a), t) {
      case "html":
        if (t = n.documentElement, !t) throw Error(o(452));
        return t;
      case "head":
        if (t = n.head, !t) throw Error(o(453));
        return t;
      case "body":
        if (t = n.body, !t) throw Error(o(454));
        return t;
      default:
        throw Error(o(451));
    }
  }
  function ps(t) {
    for (var n = t.attributes; n.length; ) t.removeAttributeNode(n[0]);
    De(t);
  }
  var kn = /* @__PURE__ */ new Map(), Vp = /* @__PURE__ */ new Set();
  function Ho(t) {
    return typeof t.getRootNode == "function" ? t.getRootNode() : t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Oi = K.d;
  K.d = { f: L2, r: B2, D: U2, C: H2, L: k2, m: Y2, X: G2, S: q2, M: X2 };
  function L2() {
    var t = Oi.f(), n = zo();
    return t || n;
  }
  function B2(t) {
    var n = qe(t);
    n !== null && n.tag === 5 && n.type === "form" ? $d(n) : Oi.r(t);
  }
  var gl = typeof document > "u" ? null : document;
  function Lp(t, n, a) {
    var l = gl;
    if (l && typeof n == "string" && n) {
      var r = Cn(n);
      r = 'link[rel="' + t + '"][href="' + r + '"]', typeof a == "string" && (r += '[crossorigin="' + a + '"]'), Vp.has(r) || (Vp.add(r), t = { rel: t, crossOrigin: a, href: n }, l.querySelector(r) === null && (n = l.createElement("link"), Ve(n, "link", t), Wt(n), l.head.appendChild(n)));
    }
  }
  function U2(t) {
    Oi.D(t), Lp("dns-prefetch", t, null);
  }
  function H2(t, n) {
    Oi.C(t, n), Lp("preconnect", t, n);
  }
  function k2(t, n, a) {
    Oi.L(t, n, a);
    var l = gl;
    if (l && t && n) {
      var r = 'link[rel="preload"][as="' + Cn(n) + '"]';
      n === "image" && a && a.imageSrcSet ? (r += '[imagesrcset="' + Cn(a.imageSrcSet) + '"]', typeof a.imageSizes == "string" && (r += '[imagesizes="' + Cn(a.imageSizes) + '"]')) : r += '[href="' + Cn(t) + '"]';
      var c = r;
      switch (n) {
        case "style":
          c = vl(t);
          break;
        case "script":
          c = bl(t);
      }
      kn.has(c) || (t = x({ rel: "preload", href: n === "image" && a && a.imageSrcSet ? void 0 : t, as: n }, a), kn.set(c, t), l.querySelector(r) !== null || n === "style" && l.querySelector(ys(c)) || n === "script" && l.querySelector(gs(c)) || (n = l.createElement("link"), Ve(n, "link", t), Wt(n), l.head.appendChild(n)));
    }
  }
  function Y2(t, n) {
    Oi.m(t, n);
    var a = gl;
    if (a && t) {
      var l = n && typeof n.as == "string" ? n.as : "script", r = 'link[rel="modulepreload"][as="' + Cn(l) + '"][href="' + Cn(t) + '"]', c = r;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          c = bl(t);
      }
      if (!kn.has(c) && (t = x({ rel: "modulepreload", href: t }, n), kn.set(c, t), a.querySelector(r) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(gs(c))) return;
        }
        l = a.createElement("link"), Ve(l, "link", t), Wt(l), a.head.appendChild(l);
      }
    }
  }
  function q2(t, n, a) {
    Oi.S(t, n, a);
    var l = gl;
    if (l && t) {
      var r = vn(l).hoistableStyles, c = vl(t);
      n = n || "default";
      var d = r.get(c);
      if (!d) {
        var b = { loading: 0, preload: null };
        if (d = l.querySelector(ys(c))) b.loading = 5;
        else {
          t = x({ rel: "stylesheet", href: t, "data-precedence": n }, a), (a = kn.get(c)) && zc(t, a);
          var T = d = l.createElement("link");
          Wt(T), Ve(T, "link", t), T._p = new Promise(function(O, Y) {
            T.onload = O, T.onerror = Y;
          }), T.addEventListener("load", function() {
            b.loading |= 1;
          }), T.addEventListener("error", function() {
            b.loading |= 2;
          }), b.loading |= 4, ko(d, n, l);
        }
        d = { type: "stylesheet", instance: d, count: 1, state: b }, r.set(c, d);
      }
    }
  }
  function G2(t, n) {
    Oi.X(t, n);
    var a = gl;
    if (a && t) {
      var l = vn(a).hoistableScripts, r = bl(t), c = l.get(r);
      c || (c = a.querySelector(gs(r)), c || (t = x({ src: t, async: true }, n), (n = kn.get(r)) && Dc(t, n), c = a.createElement("script"), Wt(c), Ve(c, "link", t), a.head.appendChild(c)), c = { type: "script", instance: c, count: 1, state: null }, l.set(r, c));
    }
  }
  function X2(t, n) {
    Oi.M(t, n);
    var a = gl;
    if (a && t) {
      var l = vn(a).hoistableScripts, r = bl(t), c = l.get(r);
      c || (c = a.querySelector(gs(r)), c || (t = x({ src: t, async: true, type: "module" }, n), (n = kn.get(r)) && Dc(t, n), c = a.createElement("script"), Wt(c), Ve(c, "link", t), a.head.appendChild(c)), c = { type: "script", instance: c, count: 1, state: null }, l.set(r, c));
    }
  }
  function Bp(t, n, a, l) {
    var r = (r = it.current) ? Ho(r) : null;
    if (!r) throw Error(o(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (n = vl(a.href), a = vn(r).hoistableStyles, l = a.get(n), l || (l = { type: "style", instance: null, count: 0, state: null }, a.set(n, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          t = vl(a.href);
          var c = vn(r).hoistableStyles, d = c.get(t);
          if (d || (r = r.ownerDocument || r, d = { type: "stylesheet", instance: null, count: 0, state: { loading: 0, preload: null } }, c.set(t, d), (c = r.querySelector(ys(t))) && !c._p && (d.instance = c, d.state.loading = 5), kn.has(t) || (a = { rel: "preload", as: "style", href: a.href, crossOrigin: a.crossOrigin, integrity: a.integrity, media: a.media, hrefLang: a.hrefLang, referrerPolicy: a.referrerPolicy }, kn.set(t, a), c || Z2(r, t, a, d.state))), n && l === null) throw Error(o(528, ""));
          return d;
        }
        if (n && l !== null) throw Error(o(529, ""));
        return null;
      case "script":
        return n = a.async, a = a.src, typeof a == "string" && n && typeof n != "function" && typeof n != "symbol" ? (n = bl(a), a = vn(r).hoistableScripts, l = a.get(n), l || (l = { type: "script", instance: null, count: 0, state: null }, a.set(n, l)), l) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, t));
    }
  }
  function vl(t) {
    return 'href="' + Cn(t) + '"';
  }
  function ys(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function Up(t) {
    return x({}, t, { "data-precedence": t.precedence, precedence: null });
  }
  function Z2(t, n, a, l) {
    t.querySelector('link[rel="preload"][as="style"][' + n + "]") ? l.loading = 1 : (n = t.createElement("link"), l.preload = n, n.addEventListener("load", function() {
      return l.loading |= 1;
    }), n.addEventListener("error", function() {
      return l.loading |= 2;
    }), Ve(n, "link", a), Wt(n), t.head.appendChild(n));
  }
  function bl(t) {
    return '[src="' + Cn(t) + '"]';
  }
  function gs(t) {
    return "script[async]" + t;
  }
  function Hp(t, n, a) {
    if (n.count++, n.instance === null) switch (n.type) {
      case "style":
        var l = t.querySelector('style[data-href~="' + Cn(a.href) + '"]');
        if (l) return n.instance = l, Wt(l), l;
        var r = x({}, a, { "data-href": a.href, "data-precedence": a.precedence, href: null, precedence: null });
        return l = (t.ownerDocument || t).createElement("style"), Wt(l), Ve(l, "style", r), ko(l, a.precedence, t), n.instance = l;
      case "stylesheet":
        r = vl(a.href);
        var c = t.querySelector(ys(r));
        if (c) return n.state.loading |= 4, n.instance = c, Wt(c), c;
        l = Up(a), (r = kn.get(r)) && zc(l, r), c = (t.ownerDocument || t).createElement("link"), Wt(c);
        var d = c;
        return d._p = new Promise(function(b, T) {
          d.onload = b, d.onerror = T;
        }), Ve(c, "link", l), n.state.loading |= 4, ko(c, a.precedence, t), n.instance = c;
      case "script":
        return c = bl(a.src), (r = t.querySelector(gs(c))) ? (n.instance = r, Wt(r), r) : (l = a, (r = kn.get(c)) && (l = x({}, a), Dc(l, r)), t = t.ownerDocument || t, r = t.createElement("script"), Wt(r), Ve(r, "link", l), t.head.appendChild(r), n.instance = r);
      case "void":
        return null;
      default:
        throw Error(o(443, n.type));
    }
    else n.type === "stylesheet" && (n.state.loading & 4) === 0 && (l = n.instance, n.state.loading |= 4, ko(l, a.precedence, t));
    return n.instance;
  }
  function ko(t, n, a) {
    for (var l = a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), r = l.length ? l[l.length - 1] : null, c = r, d = 0; d < l.length; d++) {
      var b = l[d];
      if (b.dataset.precedence === n) c = b;
      else if (c !== r) break;
    }
    c ? c.parentNode.insertBefore(t, c.nextSibling) : (n = a.nodeType === 9 ? a.head : a, n.insertBefore(t, n.firstChild));
  }
  function zc(t, n) {
    t.crossOrigin == null && (t.crossOrigin = n.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = n.referrerPolicy), t.title == null && (t.title = n.title);
  }
  function Dc(t, n) {
    t.crossOrigin == null && (t.crossOrigin = n.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = n.referrerPolicy), t.integrity == null && (t.integrity = n.integrity);
  }
  var Yo = null;
  function kp(t, n, a) {
    if (Yo === null) {
      var l = /* @__PURE__ */ new Map(), r = Yo = /* @__PURE__ */ new Map();
      r.set(a, l);
    } else r = Yo, l = r.get(a), l || (l = /* @__PURE__ */ new Map(), r.set(a, l));
    if (l.has(t)) return l;
    for (l.set(t, null), a = a.getElementsByTagName(t), r = 0; r < a.length; r++) {
      var c = a[r];
      if (!(c[ne] || c[Lt] || t === "link" && c.getAttribute("rel") === "stylesheet") && c.namespaceURI !== "http://www.w3.org/2000/svg") {
        var d = c.getAttribute(n) || "";
        d = t + d;
        var b = l.get(d);
        b ? b.push(c) : l.set(d, [c]);
      }
    }
    return l;
  }
  function Yp(t, n, a) {
    t = t.ownerDocument || t, t.head.insertBefore(a, n === "title" ? t.querySelector("head > title") : null);
  }
  function Q2(t, n, a) {
    if (a === 1 || n.itemProp != null) return false;
    switch (t) {
      case "meta":
      case "title":
        return true;
      case "style":
        if (typeof n.precedence != "string" || typeof n.href != "string" || n.href === "") break;
        return true;
      case "link":
        if (typeof n.rel != "string" || typeof n.href != "string" || n.href === "" || n.onLoad || n.onError) break;
        return n.rel === "stylesheet" ? (t = n.disabled, typeof n.precedence == "string" && t == null) : true;
      case "script":
        if (n.async && typeof n.async != "function" && typeof n.async != "symbol" && !n.onLoad && !n.onError && n.src && typeof n.src == "string") return true;
    }
    return false;
  }
  function qp(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function K2(t, n, a, l) {
    if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== false) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var r = vl(l.href), c = n.querySelector(ys(r));
        if (c) {
          n = c._p, n !== null && typeof n == "object" && typeof n.then == "function" && (t.count++, t = qo.bind(t), n.then(t, t)), a.state.loading |= 4, a.instance = c, Wt(c);
          return;
        }
        c = n.ownerDocument || n, l = Up(l), (r = kn.get(r)) && zc(l, r), c = c.createElement("link"), Wt(c);
        var d = c;
        d._p = new Promise(function(b, T) {
          d.onload = b, d.onerror = T;
        }), Ve(c, "link", l), a.instance = c;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(a, n), (n = a.state.preload) && (a.state.loading & 3) === 0 && (t.count++, a = qo.bind(t), n.addEventListener("load", a), n.addEventListener("error", a));
    }
  }
  var Cc = 0;
  function J2(t, n) {
    return t.stylesheets && t.count === 0 && Xo(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(a) {
      var l = setTimeout(function() {
        if (t.stylesheets && Xo(t, t.stylesheets), t.unsuspend) {
          var c = t.unsuspend;
          t.unsuspend = null, c();
        }
      }, 6e4 + n);
      0 < t.imgBytes && Cc === 0 && (Cc = 62500 * j2());
      var r = setTimeout(function() {
        if (t.waitingForImages = false, t.count === 0 && (t.stylesheets && Xo(t, t.stylesheets), t.unsuspend)) {
          var c = t.unsuspend;
          t.unsuspend = null, c();
        }
      }, (t.imgBytes > Cc ? 50 : 800) + n);
      return t.unsuspend = a, function() {
        t.unsuspend = null, clearTimeout(l), clearTimeout(r);
      };
    } : null;
  }
  function qo() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) Xo(this, this.stylesheets);
      else if (this.unsuspend) {
        var t = this.unsuspend;
        this.unsuspend = null, t();
      }
    }
  }
  var Go = null;
  function Xo(t, n) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Go = /* @__PURE__ */ new Map(), n.forEach(P2, t), Go = null, qo.call(t));
  }
  function P2(t, n) {
    if (!(n.state.loading & 4)) {
      var a = Go.get(t);
      if (a) var l = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), Go.set(t, a);
        for (var r = t.querySelectorAll("link[data-precedence],style[data-precedence]"), c = 0; c < r.length; c++) {
          var d = r[c];
          (d.nodeName === "LINK" || d.getAttribute("media") !== "not all") && (a.set(d.dataset.precedence, d), l = d);
        }
        l && a.set(null, l);
      }
      r = n.instance, d = r.getAttribute("data-precedence"), c = a.get(d) || l, c === l && a.set(null, r), a.set(d, r), this.count++, l = qo.bind(this), r.addEventListener("load", l), r.addEventListener("error", l), c ? c.parentNode.insertBefore(r, c.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(r, t.firstChild)), n.state.loading |= 4;
    }
  }
  var vs = { $$typeof: B, Provider: null, Consumer: null, _currentValue: $, _currentValue2: $, _threadCount: 0 };
  function F2(t, n, a, l, r, c, d, b, T) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Je(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Je(0), this.hiddenUpdates = Je(null), this.identifierPrefix = l, this.onUncaughtError = r, this.onCaughtError = c, this.onRecoverableError = d, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = T, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Gp(t, n, a, l, r, c, d, b, T, O, Y, G) {
    return t = new F2(t, n, a, d, T, O, Y, G, b), n = 1, c === true && (n |= 24), c = Sn(3, null, null, n), t.current = c, c.stateNode = t, n = fu(), n.refCount++, t.pooledCache = n, n.refCount++, c.memoizedState = { element: l, isDehydrated: a, cache: n }, pu(c), t;
  }
  function Xp(t) {
    return t ? (t = Fa, t) : Fa;
  }
  function Zp(t, n, a, l, r, c) {
    r = Xp(r), l.context === null ? l.context = r : l.pendingContext = r, l = Xi(n), l.payload = { element: a }, c = c === void 0 ? null : c, c !== null && (l.callback = c), a = Zi(t, l, n), a !== null && (cn(a, t, n), Fl(a, t, n));
  }
  function Qp(t, n) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var a = t.retryLane;
      t.retryLane = a !== 0 && a < n ? a : n;
    }
  }
  function Oc(t, n) {
    Qp(t, n), (t = t.alternate) && Qp(t, n);
  }
  function Kp(t) {
    if (t.tag === 13 || t.tag === 31) {
      var n = xa(t, 67108864);
      n !== null && cn(n, t, 67108864), Oc(t, 67108864);
    }
  }
  function Jp(t) {
    if (t.tag === 13 || t.tag === 31) {
      var n = _n();
      n = Fe(n);
      var a = xa(t, n);
      a !== null && cn(a, t, n), Oc(t, n);
    }
  }
  var Zo = true;
  function W2(t, n, a, l) {
    var r = z.T;
    z.T = null;
    var c = K.p;
    try {
      K.p = 2, Rc(t, n, a, l);
    } finally {
      K.p = c, z.T = r;
    }
  }
  function $2(t, n, a, l) {
    var r = z.T;
    z.T = null;
    var c = K.p;
    try {
      K.p = 8, Rc(t, n, a, l);
    } finally {
      K.p = c, z.T = r;
    }
  }
  function Rc(t, n, a, l) {
    if (Zo) {
      var r = Vc(l);
      if (r === null) xc(t, n, l, Qo, a), Fp(t, l);
      else if (tb(r, t, n, a, l)) l.stopPropagation();
      else if (Fp(t, l), n & 4 && -1 < I2.indexOf(t)) {
        for (; r !== null; ) {
          var c = qe(r);
          if (c !== null) switch (c.tag) {
            case 3:
              if (c = c.stateNode, c.current.memoizedState.isDehydrated) {
                var d = ue(c.pendingLanes);
                if (d !== 0) {
                  var b = c;
                  for (b.pendingLanes |= 2, b.entangledLanes |= 2; d; ) {
                    var T = 1 << 31 - Vt(d);
                    b.entanglements[1] |= T, d &= ~T;
                  }
                  ci(c), (Rt & 6) === 0 && (jo = re() + 500, hs(0));
                }
              }
              break;
            case 31:
            case 13:
              b = xa(c, 2), b !== null && cn(b, c, 2), zo(), Oc(c, 2);
          }
          if (c = Vc(l), c === null && xc(t, n, l, Qo, a), c === r) break;
          r = c;
        }
        r !== null && l.stopPropagation();
      } else xc(t, n, l, null, a);
    }
  }
  function Vc(t) {
    return t = Br(t), Lc(t);
  }
  var Qo = null;
  function Lc(t) {
    if (Qo = null, t = me(t), t !== null) {
      var n = h(t);
      if (n === null) t = null;
      else {
        var a = n.tag;
        if (a === 13) {
          if (t = f(n), t !== null) return t;
          t = null;
        } else if (a === 31) {
          if (t = m(n), t !== null) return t;
          t = null;
        } else if (a === 3) {
          if (n.stateNode.current.memoizedState.isDehydrated) return n.tag === 3 ? n.stateNode.containerInfo : null;
          t = null;
        } else n !== t && (t = null);
      }
    }
    return Qo = t, null;
  }
  function Pp(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (zn()) {
          case hn:
            return 2;
          case Be:
            return 8;
          case _e:
          case Ze:
            return 32;
          case Ue:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Bc = false, na = null, ia = null, aa = null, bs = /* @__PURE__ */ new Map(), xs = /* @__PURE__ */ new Map(), la = [], I2 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
  function Fp(t, n) {
    switch (t) {
      case "focusin":
      case "focusout":
        na = null;
        break;
      case "dragenter":
      case "dragleave":
        ia = null;
        break;
      case "mouseover":
      case "mouseout":
        aa = null;
        break;
      case "pointerover":
      case "pointerout":
        bs.delete(n.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        xs.delete(n.pointerId);
    }
  }
  function Ss(t, n, a, l, r, c) {
    return t === null || t.nativeEvent !== c ? (t = { blockedOn: n, domEventName: a, eventSystemFlags: l, nativeEvent: c, targetContainers: [r] }, n !== null && (n = qe(n), n !== null && Kp(n)), t) : (t.eventSystemFlags |= l, n = t.targetContainers, r !== null && n.indexOf(r) === -1 && n.push(r), t);
  }
  function tb(t, n, a, l, r) {
    switch (n) {
      case "focusin":
        return na = Ss(na, t, n, a, l, r), true;
      case "dragenter":
        return ia = Ss(ia, t, n, a, l, r), true;
      case "mouseover":
        return aa = Ss(aa, t, n, a, l, r), true;
      case "pointerover":
        var c = r.pointerId;
        return bs.set(c, Ss(bs.get(c) || null, t, n, a, l, r)), true;
      case "gotpointercapture":
        return c = r.pointerId, xs.set(c, Ss(xs.get(c) || null, t, n, a, l, r)), true;
    }
    return false;
  }
  function Wp(t) {
    var n = me(t.target);
    if (n !== null) {
      var a = h(n);
      if (a !== null) {
        if (n = a.tag, n === 13) {
          if (n = f(a), n !== null) {
            t.blockedOn = n, nn(t.priority, function() {
              Jp(a);
            });
            return;
          }
        } else if (n === 31) {
          if (n = m(a), n !== null) {
            t.blockedOn = n, nn(t.priority, function() {
              Jp(a);
            });
            return;
          }
        } else if (n === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Ko(t) {
    if (t.blockedOn !== null) return false;
    for (var n = t.targetContainers; 0 < n.length; ) {
      var a = Vc(t.nativeEvent);
      if (a === null) {
        a = t.nativeEvent;
        var l = new a.constructor(a.type, a);
        Lr = l, a.target.dispatchEvent(l), Lr = null;
      } else return n = qe(a), n !== null && Kp(n), t.blockedOn = a, false;
      n.shift();
    }
    return true;
  }
  function $p(t, n, a) {
    Ko(t) && a.delete(n);
  }
  function eb() {
    Bc = false, na !== null && Ko(na) && (na = null), ia !== null && Ko(ia) && (ia = null), aa !== null && Ko(aa) && (aa = null), bs.forEach($p), xs.forEach($p);
  }
  function Jo(t, n) {
    t.blockedOn === n && (t.blockedOn = null, Bc || (Bc = true, e.unstable_scheduleCallback(e.unstable_NormalPriority, eb)));
  }
  var Po = null;
  function Ip(t) {
    Po !== t && (Po = t, e.unstable_scheduleCallback(e.unstable_NormalPriority, function() {
      Po === t && (Po = null);
      for (var n = 0; n < t.length; n += 3) {
        var a = t[n], l = t[n + 1], r = t[n + 2];
        if (typeof l != "function") {
          if (Lc(l || a) === null) continue;
          break;
        }
        var c = qe(a);
        c !== null && (t.splice(n, 3), n -= 3, Vu(c, { pending: true, data: r, method: a.method, action: l }, l, r));
      }
    }));
  }
  function xl(t) {
    function n(T) {
      return Jo(T, t);
    }
    na !== null && Jo(na, t), ia !== null && Jo(ia, t), aa !== null && Jo(aa, t), bs.forEach(n), xs.forEach(n);
    for (var a = 0; a < la.length; a++) {
      var l = la[a];
      l.blockedOn === t && (l.blockedOn = null);
    }
    for (; 0 < la.length && (a = la[0], a.blockedOn === null); ) Wp(a), a.blockedOn === null && la.shift();
    if (a = (t.ownerDocument || t).$$reactFormReplay, a != null) for (l = 0; l < a.length; l += 3) {
      var r = a[l], c = a[l + 1], d = r[Yt] || null;
      if (typeof c == "function") d || Ip(a);
      else if (d) {
        var b = null;
        if (c && c.hasAttribute("formAction")) {
          if (r = c, d = c[Yt] || null) b = d.formAction;
          else if (Lc(r) !== null) continue;
        } else b = d.action;
        typeof b == "function" ? a[l + 1] = b : (a.splice(l, 3), l -= 3), Ip(a);
      }
    }
  }
  function t0() {
    function t(c) {
      c.canIntercept && c.info === "react-transition" && c.intercept({ handler: function() {
        return new Promise(function(d) {
          return r = d;
        });
      }, focusReset: "manual", scroll: "manual" });
    }
    function n() {
      r !== null && (r(), r = null), l || setTimeout(a, 20);
    }
    function a() {
      if (!l && !navigation.transition) {
        var c = navigation.currentEntry;
        c && c.url != null && navigation.navigate(c.url, { state: c.getState(), info: "react-transition", history: "replace" });
      }
    }
    if (typeof navigation == "object") {
      var l = false, r = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", n), navigation.addEventListener("navigateerror", n), setTimeout(a, 100), function() {
        l = true, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", n), navigation.removeEventListener("navigateerror", n), r !== null && (r(), r = null);
      };
    }
  }
  function Uc(t) {
    this._internalRoot = t;
  }
  Fo.prototype.render = Uc.prototype.render = function(t) {
    var n = this._internalRoot;
    if (n === null) throw Error(o(409));
    var a = n.current, l = _n();
    Zp(a, l, t, n, null, null);
  }, Fo.prototype.unmount = Uc.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var n = t.containerInfo;
      Zp(t.current, 2, null, t, null, null), zo(), n[Me] = null;
    }
  };
  function Fo(t) {
    this._internalRoot = t;
  }
  Fo.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var n = en();
      t = { blockedOn: null, target: t, priority: n };
      for (var a = 0; a < la.length && n !== 0 && n < la[a].priority; a++) ;
      la.splice(a, 0, t), a === 0 && Wp(t);
    }
  };
  var e0 = i.version;
  if (e0 !== "19.2.4") throw Error(o(527, e0, "19.2.4"));
  K.findDOMNode = function(t) {
    var n = t._reactInternals;
    if (n === void 0) throw typeof t.render == "function" ? Error(o(188)) : (t = Object.keys(t).join(","), Error(o(268, t)));
    return t = p(n), t = t !== null ? g(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var nb = { bundleType: 0, version: "19.2.4", rendererPackageName: "react-dom", currentDispatcherRef: z, reconcilerVersion: "19.2.4" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Wo = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Wo.isDisabled && Wo.supportsFiber) try {
      He = Wo.inject(nb), Zt = Wo;
    } catch {
    }
  }
  return Ts.createRoot = function(t, n) {
    if (!u(t)) throw Error(o(299));
    var a = false, l = "", r = rm, c = um, d = cm;
    return n != null && (n.unstable_strictMode === true && (a = true), n.identifierPrefix !== void 0 && (l = n.identifierPrefix), n.onUncaughtError !== void 0 && (r = n.onUncaughtError), n.onCaughtError !== void 0 && (c = n.onCaughtError), n.onRecoverableError !== void 0 && (d = n.onRecoverableError)), n = Gp(t, 1, false, null, null, a, l, null, r, c, d, t0), t[Me] = n.current, bc(t), new Uc(n);
  }, Ts.hydrateRoot = function(t, n, a) {
    if (!u(t)) throw Error(o(299));
    var l = false, r = "", c = rm, d = um, b = cm, T = null;
    return a != null && (a.unstable_strictMode === true && (l = true), a.identifierPrefix !== void 0 && (r = a.identifierPrefix), a.onUncaughtError !== void 0 && (c = a.onUncaughtError), a.onCaughtError !== void 0 && (d = a.onCaughtError), a.onRecoverableError !== void 0 && (b = a.onRecoverableError), a.formState !== void 0 && (T = a.formState)), n = Gp(t, 1, true, n, a ?? null, l, r, T, c, d, b, t0), n.context = Xp(null), a = n.current, l = _n(), l = Fe(l), r = Xi(l), r.callback = null, Zi(a, r, l), a = l, n.current.lanes = a, Pe(n, a), ci(n), t[Me] = n.current, bc(t), new Fo(n);
  }, Ts.version = "19.2.4", Ts;
}
var f0;
function hb() {
  if (f0) return Yc.exports;
  f0 = 1;
  function e() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
    } catch (i) {
      console.error(i);
    }
  }
  return e(), Yc.exports = fb(), Yc.exports;
}
var db = hb(), Zc = { exports: {} }, Qc = {};
var h0;
function mb() {
  if (h0) return Qc;
  h0 = 1;
  var e = Ar().__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  return Qc.c = function(i) {
    return e.H.useMemoCache(i);
  }, Qc;
}
var d0;
function pb() {
  return d0 || (d0 = 1, Zc.exports = mb()), Zc.exports;
}
var Le = pb(), m0 = "1.3.19";
function ny(e, i, s) {
  return Math.max(e, Math.min(i, s));
}
function yb(e, i, s) {
  return (1 - s) * e + s * i;
}
function gb(e, i, s, o) {
  return yb(e, i, 1 - Math.exp(-s * o));
}
function vb(e, i) {
  return (e % i + i) % i;
}
var bb = class {
  isRunning = false;
  value = 0;
  from = 0;
  to = 0;
  currentTime = 0;
  lerp;
  duration;
  easing;
  onUpdate;
  advance(e) {
    if (!this.isRunning) return;
    let i = false;
    if (this.duration && this.easing) {
      this.currentTime += e;
      const s = ny(0, this.currentTime / this.duration, 1);
      i = s >= 1;
      const o = i ? 1 : this.easing(s);
      this.value = this.from + (this.to - this.from) * o;
    } else this.lerp ? (this.value = gb(this.value, this.to, this.lerp * 60, e), Math.round(this.value) === this.to && (this.value = this.to, i = true)) : (this.value = this.to, i = true);
    i && this.stop(), this.onUpdate?.(this.value, i);
  }
  stop() {
    this.isRunning = false;
  }
  fromTo(e, i, { lerp: s, duration: o, easing: u, onStart: h, onUpdate: f }) {
    this.from = this.value = e, this.to = i, this.lerp = s, this.duration = o, this.easing = u, this.currentTime = 0, this.isRunning = true, h?.(), this.onUpdate = f;
  }
};
function xb(e, i) {
  let s;
  return function(...o) {
    clearTimeout(s), s = setTimeout(() => {
      s = void 0, e.apply(this, o);
    }, i);
  };
}
var Sb = class {
  constructor(e, i, { autoResize: s = true, debounce: o = 250 } = {}) {
    this.wrapper = e, this.content = i, s && (this.debouncedResize = xb(this.resize, o), this.wrapper instanceof Window ? window.addEventListener("resize", this.debouncedResize) : (this.wrapperResizeObserver = new ResizeObserver(this.debouncedResize), this.wrapperResizeObserver.observe(this.wrapper)), this.contentResizeObserver = new ResizeObserver(this.debouncedResize), this.contentResizeObserver.observe(this.content)), this.resize();
  }
  width = 0;
  height = 0;
  scrollHeight = 0;
  scrollWidth = 0;
  debouncedResize;
  wrapperResizeObserver;
  contentResizeObserver;
  destroy() {
    this.wrapperResizeObserver?.disconnect(), this.contentResizeObserver?.disconnect(), this.wrapper === window && this.debouncedResize && window.removeEventListener("resize", this.debouncedResize);
  }
  resize = () => {
    this.onWrapperResize(), this.onContentResize();
  };
  onWrapperResize = () => {
    this.wrapper instanceof Window ? (this.width = window.innerWidth, this.height = window.innerHeight) : (this.width = this.wrapper.clientWidth, this.height = this.wrapper.clientHeight);
  };
  onContentResize = () => {
    this.wrapper instanceof Window ? (this.scrollHeight = this.content.scrollHeight, this.scrollWidth = this.content.scrollWidth) : (this.scrollHeight = this.wrapper.scrollHeight, this.scrollWidth = this.wrapper.scrollWidth);
  };
  get limit() {
    return { x: this.scrollWidth - this.width, y: this.scrollHeight - this.height };
  }
}, iy = class {
  events = {};
  emit(e, ...i) {
    const s = this.events[e] || [];
    for (let o = 0, u = s.length; o < u; o++) s[o]?.(...i);
  }
  on(e, i) {
    return this.events[e] ? this.events[e].push(i) : this.events[e] = [i], () => {
      this.events[e] = this.events[e]?.filter((s) => i !== s);
    };
  }
  off(e, i) {
    this.events[e] = this.events[e]?.filter((s) => i !== s);
  }
  destroy() {
    this.events = {};
  }
}, wb = 100 / 6, oa = { passive: false };
function p0(e, i) {
  return e === 1 ? wb : e === 2 ? i : 1;
}
var Tb = class {
  constructor(e, i = { wheelMultiplier: 1, touchMultiplier: 1 }) {
    this.element = e, this.options = i, window.addEventListener("resize", this.onWindowResize), this.onWindowResize(), this.element.addEventListener("wheel", this.onWheel, oa), this.element.addEventListener("touchstart", this.onTouchStart, oa), this.element.addEventListener("touchmove", this.onTouchMove, oa), this.element.addEventListener("touchend", this.onTouchEnd, oa);
  }
  touchStart = { x: 0, y: 0 };
  lastDelta = { x: 0, y: 0 };
  window = { width: 0, height: 0 };
  emitter = new iy();
  on(e, i) {
    return this.emitter.on(e, i);
  }
  destroy() {
    this.emitter.destroy(), window.removeEventListener("resize", this.onWindowResize), this.element.removeEventListener("wheel", this.onWheel, oa), this.element.removeEventListener("touchstart", this.onTouchStart, oa), this.element.removeEventListener("touchmove", this.onTouchMove, oa), this.element.removeEventListener("touchend", this.onTouchEnd, oa);
  }
  onTouchStart = (e) => {
    const { clientX: i, clientY: s } = e.targetTouches ? e.targetTouches[0] : e;
    this.touchStart.x = i, this.touchStart.y = s, this.lastDelta = { x: 0, y: 0 }, this.emitter.emit("scroll", { deltaX: 0, deltaY: 0, event: e });
  };
  onTouchMove = (e) => {
    const { clientX: i, clientY: s } = e.targetTouches ? e.targetTouches[0] : e, o = -(i - this.touchStart.x) * this.options.touchMultiplier, u = -(s - this.touchStart.y) * this.options.touchMultiplier;
    this.touchStart.x = i, this.touchStart.y = s, this.lastDelta = { x: o, y: u }, this.emitter.emit("scroll", { deltaX: o, deltaY: u, event: e });
  };
  onTouchEnd = (e) => {
    this.emitter.emit("scroll", { deltaX: this.lastDelta.x, deltaY: this.lastDelta.y, event: e });
  };
  onWheel = (e) => {
    let { deltaX: i, deltaY: s, deltaMode: o } = e;
    const u = p0(o, this.window.width), h = p0(o, this.window.height);
    i *= u, s *= h, i *= this.options.wheelMultiplier, s *= this.options.wheelMultiplier, this.emitter.emit("scroll", { deltaX: i, deltaY: s, event: e });
  };
  onWindowResize = () => {
    this.window = { width: window.innerWidth, height: window.innerHeight };
  };
}, y0 = (e) => Math.min(1, 1.001 - 2 ** (-10 * e)), Eb = class {
  _isScrolling = false;
  _isStopped = false;
  _isLocked = false;
  _preventNextNativeScrollEvent = false;
  _resetVelocityTimeout = null;
  _rafId = null;
  isTouching;
  time = 0;
  userData = {};
  lastVelocity = 0;
  velocity = 0;
  direction = 0;
  options;
  targetScroll;
  animatedScroll;
  animate = new bb();
  emitter = new iy();
  dimensions;
  virtualScroll;
  constructor({ wrapper: e = window, content: i = document.documentElement, eventsTarget: s = e, smoothWheel: o = true, syncTouch: u = false, syncTouchLerp: h = 0.075, touchInertiaExponent: f = 1.7, duration: m, easing: y, lerp: p = 0.1, infinite: g = false, orientation: x = "vertical", gestureOrientation: S = x === "horizontal" ? "both" : "vertical", touchMultiplier: E = 1, wheelMultiplier: _ = 1, autoResize: N = true, prevent: M, virtualScroll: R, overscroll: U = true, autoRaf: B = false, anchors: k = false, autoToggle: Q = false, allowNestedScroll: tt = false, __experimental__naiveDimensions: J = false, naiveDimensions: P = J, stopInertiaOnNavigate: I = false } = {}) {
    window.lenisVersion = m0, window.lenis || (window.lenis = {}), window.lenis.version = m0, x === "horizontal" && (window.lenis.horizontal = true), u === true && (window.lenis.touch = true), (!e || e === document.documentElement) && (e = window), typeof m == "number" && typeof y != "function" ? y = y0 : typeof y == "function" && typeof m != "number" && (m = 1), this.options = { wrapper: e, content: i, eventsTarget: s, smoothWheel: o, syncTouch: u, syncTouchLerp: h, touchInertiaExponent: f, duration: m, easing: y, lerp: p, infinite: g, gestureOrientation: S, orientation: x, touchMultiplier: E, wheelMultiplier: _, autoResize: N, prevent: M, virtualScroll: R, overscroll: U, autoRaf: B, anchors: k, autoToggle: Q, allowNestedScroll: tt, naiveDimensions: P, stopInertiaOnNavigate: I }, this.dimensions = new Sb(e, i, { autoResize: N }), this.updateClassName(), this.targetScroll = this.animatedScroll = this.actualScroll, this.options.wrapper.addEventListener("scroll", this.onNativeScroll), this.options.wrapper.addEventListener("scrollend", this.onScrollEnd, { capture: true }), (this.options.anchors || this.options.stopInertiaOnNavigate) && this.options.wrapper.addEventListener("click", this.onClick), this.options.wrapper.addEventListener("pointerdown", this.onPointerDown), this.virtualScroll = new Tb(s, { touchMultiplier: E, wheelMultiplier: _ }), this.virtualScroll.on("scroll", this.onVirtualScroll), this.options.autoToggle && (this.checkOverflow(), this.rootElement.addEventListener("transitionend", this.onTransitionEnd)), this.options.autoRaf && (this._rafId = requestAnimationFrame(this.raf));
  }
  destroy() {
    this.emitter.destroy(), this.options.wrapper.removeEventListener("scroll", this.onNativeScroll), this.options.wrapper.removeEventListener("scrollend", this.onScrollEnd, { capture: true }), this.options.wrapper.removeEventListener("pointerdown", this.onPointerDown), (this.options.anchors || this.options.stopInertiaOnNavigate) && this.options.wrapper.removeEventListener("click", this.onClick), this.virtualScroll.destroy(), this.dimensions.destroy(), this.cleanUpClassName(), this._rafId && cancelAnimationFrame(this._rafId);
  }
  on(e, i) {
    return this.emitter.on(e, i);
  }
  off(e, i) {
    return this.emitter.off(e, i);
  }
  onScrollEnd = (e) => {
    e instanceof CustomEvent || (this.isScrolling === "smooth" || this.isScrolling === false) && e.stopPropagation();
  };
  dispatchScrollendEvent = () => {
    this.options.wrapper.dispatchEvent(new CustomEvent("scrollend", { bubbles: this.options.wrapper === window, detail: { lenisScrollEnd: true } }));
  };
  get overflow() {
    const e = this.isHorizontal ? "overflow-x" : "overflow-y";
    return getComputedStyle(this.rootElement)[e];
  }
  checkOverflow() {
    ["hidden", "clip"].includes(this.overflow) ? this.internalStop() : this.internalStart();
  }
  onTransitionEnd = (e) => {
    e.propertyName.includes("overflow") && this.checkOverflow();
  };
  setScroll(e) {
    this.isHorizontal ? this.options.wrapper.scrollTo({ left: e, behavior: "instant" }) : this.options.wrapper.scrollTo({ top: e, behavior: "instant" });
  }
  onClick = (e) => {
    const o = e.composedPath().filter((h) => h instanceof HTMLAnchorElement && h.href).map((h) => new URL(h.href)), u = new URL(window.location.href);
    if (this.options.anchors) {
      const h = o.find((f) => u.host === f.host && u.pathname === f.pathname && f.hash);
      if (h) {
        const f = typeof this.options.anchors == "object" && this.options.anchors ? this.options.anchors : void 0, m = `#${h.hash.split("#")[1]}`;
        this.scrollTo(m, f);
        return;
      }
    }
    if (this.options.stopInertiaOnNavigate && o.some((f) => u.host === f.host && u.pathname !== f.pathname)) {
      this.reset();
      return;
    }
  };
  onPointerDown = (e) => {
    e.button === 1 && this.reset();
  };
  onVirtualScroll = (e) => {
    if (typeof this.options.virtualScroll == "function" && this.options.virtualScroll(e) === false) return;
    const { deltaX: i, deltaY: s, event: o } = e;
    if (this.emitter.emit("virtual-scroll", { deltaX: i, deltaY: s, event: o }), o.ctrlKey || o.lenisStopPropagation) return;
    const u = o.type.includes("touch"), h = o.type.includes("wheel");
    this.isTouching = o.type === "touchstart" || o.type === "touchmove";
    const f = i === 0 && s === 0;
    if (this.options.syncTouch && u && o.type === "touchstart" && f && !this.isStopped && !this.isLocked) {
      this.reset();
      return;
    }
    const y = this.options.gestureOrientation === "vertical" && s === 0 || this.options.gestureOrientation === "horizontal" && i === 0;
    if (f || y) return;
    let p = o.composedPath();
    p = p.slice(0, p.indexOf(this.rootElement));
    const g = this.options.prevent, x = Math.abs(i) >= Math.abs(s) ? "horizontal" : "vertical";
    if (p.find((R) => R instanceof HTMLElement && (typeof g == "function" && g?.(R) || R.hasAttribute?.("data-lenis-prevent") || x === "vertical" && R.hasAttribute?.("data-lenis-prevent-vertical") || x === "horizontal" && R.hasAttribute?.("data-lenis-prevent-horizontal") || u && R.hasAttribute?.("data-lenis-prevent-touch") || h && R.hasAttribute?.("data-lenis-prevent-wheel") || this.options.allowNestedScroll && this.hasNestedScroll(R, { deltaX: i, deltaY: s })))) return;
    if (this.isStopped || this.isLocked) {
      o.cancelable && o.preventDefault();
      return;
    }
    if (!(this.options.syncTouch && u || this.options.smoothWheel && h)) {
      this.isScrolling = "native", this.animate.stop(), o.lenisStopPropagation = true;
      return;
    }
    let E = s;
    this.options.gestureOrientation === "both" ? E = Math.abs(s) > Math.abs(i) ? s : i : this.options.gestureOrientation === "horizontal" && (E = i), (!this.options.overscroll || this.options.infinite || this.options.wrapper !== window && this.limit > 0 && (this.animatedScroll > 0 && this.animatedScroll < this.limit || this.animatedScroll === 0 && s > 0 || this.animatedScroll === this.limit && s < 0)) && (o.lenisStopPropagation = true), o.cancelable && o.preventDefault();
    const _ = u && this.options.syncTouch, M = u && o.type === "touchend";
    M && (E = Math.sign(this.velocity) * Math.abs(this.velocity) ** this.options.touchInertiaExponent), this.scrollTo(this.targetScroll + E, { programmatic: false, ..._ ? { lerp: M ? this.options.syncTouchLerp : 1 } : { lerp: this.options.lerp, duration: this.options.duration, easing: this.options.easing } });
  };
  resize() {
    this.dimensions.resize(), this.animatedScroll = this.targetScroll = this.actualScroll, this.emit();
  }
  emit() {
    this.emitter.emit("scroll", this);
  }
  onNativeScroll = () => {
    if (this._resetVelocityTimeout !== null && (clearTimeout(this._resetVelocityTimeout), this._resetVelocityTimeout = null), this._preventNextNativeScrollEvent) {
      this._preventNextNativeScrollEvent = false;
      return;
    }
    if (this.isScrolling === false || this.isScrolling === "native") {
      const e = this.animatedScroll;
      this.animatedScroll = this.targetScroll = this.actualScroll, this.lastVelocity = this.velocity, this.velocity = this.animatedScroll - e, this.direction = Math.sign(this.animatedScroll - e), this.isStopped || (this.isScrolling = "native"), this.emit(), this.velocity !== 0 && (this._resetVelocityTimeout = setTimeout(() => {
        this.lastVelocity = this.velocity, this.velocity = 0, this.isScrolling = false, this.emit();
      }, 400));
    }
  };
  reset() {
    this.isLocked = false, this.isScrolling = false, this.animatedScroll = this.targetScroll = this.actualScroll, this.lastVelocity = this.velocity = 0, this.animate.stop();
  }
  start() {
    if (this.isStopped) {
      if (this.options.autoToggle) {
        this.rootElement.style.removeProperty("overflow");
        return;
      }
      this.internalStart();
    }
  }
  internalStart() {
    this.isStopped && (this.reset(), this.isStopped = false, this.emit());
  }
  stop() {
    if (!this.isStopped) {
      if (this.options.autoToggle) {
        this.rootElement.style.setProperty("overflow", "clip");
        return;
      }
      this.internalStop();
    }
  }
  internalStop() {
    this.isStopped || (this.reset(), this.isStopped = true, this.emit());
  }
  raf = (e) => {
    const i = e - (this.time || e);
    this.time = e, this.animate.advance(i * 1e-3), this.options.autoRaf && (this._rafId = requestAnimationFrame(this.raf));
  };
  scrollTo(e, { offset: i = 0, immediate: s = false, lock: o = false, programmatic: u = true, lerp: h = u ? this.options.lerp : void 0, duration: f = u ? this.options.duration : void 0, easing: m = u ? this.options.easing : void 0, onStart: y, onComplete: p, force: g = false, userData: x } = {}) {
    if ((this.isStopped || this.isLocked) && !g) return;
    let S = e, E = i;
    if (typeof S == "string" && ["top", "left", "start", "#"].includes(S)) S = 0;
    else if (typeof S == "string" && ["bottom", "right", "end"].includes(S)) S = this.limit;
    else {
      let _ = null;
      if (typeof S == "string" ? (_ = document.querySelector(S), _ || (S === "#top" ? S = 0 : console.warn("Lenis: Target not found", S))) : S instanceof HTMLElement && S?.nodeType && (_ = S), _) {
        if (this.options.wrapper !== window) {
          const M = this.rootElement.getBoundingClientRect();
          E -= this.isHorizontal ? M.left : M.top;
        }
        const N = _.getBoundingClientRect();
        S = (this.isHorizontal ? N.left : N.top) + this.animatedScroll;
      }
    }
    if (typeof S == "number") {
      if (S += E, S = Math.round(S), this.options.infinite) {
        if (u) {
          this.targetScroll = this.animatedScroll = this.scroll;
          const _ = S - this.animatedScroll;
          _ > this.limit / 2 ? S -= this.limit : _ < -this.limit / 2 && (S += this.limit);
        }
      } else S = ny(0, S, this.limit);
      if (S === this.targetScroll) {
        y?.(this), p?.(this);
        return;
      }
      if (this.userData = x ?? {}, s) {
        this.animatedScroll = this.targetScroll = S, this.setScroll(this.scroll), this.reset(), this.preventNextNativeScrollEvent(), this.emit(), p?.(this), this.userData = {}, requestAnimationFrame(() => {
          this.dispatchScrollendEvent();
        });
        return;
      }
      u || (this.targetScroll = S), typeof f == "number" && typeof m != "function" ? m = y0 : typeof m == "function" && typeof f != "number" && (f = 1), this.animate.fromTo(this.animatedScroll, S, { duration: f, easing: m, lerp: h, onStart: () => {
        o && (this.isLocked = true), this.isScrolling = "smooth", y?.(this);
      }, onUpdate: (_, N) => {
        this.isScrolling = "smooth", this.lastVelocity = this.velocity, this.velocity = _ - this.animatedScroll, this.direction = Math.sign(this.velocity), this.animatedScroll = _, this.setScroll(this.scroll), u && (this.targetScroll = _), N || this.emit(), N && (this.reset(), this.emit(), p?.(this), this.userData = {}, requestAnimationFrame(() => {
          this.dispatchScrollendEvent();
        }), this.preventNextNativeScrollEvent());
      } });
    }
  }
  preventNextNativeScrollEvent() {
    this._preventNextNativeScrollEvent = true, requestAnimationFrame(() => {
      this._preventNextNativeScrollEvent = false;
    });
  }
  hasNestedScroll(e, { deltaX: i, deltaY: s }) {
    const o = Date.now();
    e._lenis || (e._lenis = {});
    const u = e._lenis;
    let h, f, m, y, p, g, x, S, E, _;
    if (o - (u.time ?? 0) > 2e3) {
      u.time = Date.now();
      const J = window.getComputedStyle(e);
      if (u.computedStyle = J, h = ["auto", "overlay", "scroll"].includes(J.overflowX), f = ["auto", "overlay", "scroll"].includes(J.overflowY), p = ["auto"].includes(J.overscrollBehaviorX), g = ["auto"].includes(J.overscrollBehaviorY), u.hasOverflowX = h, u.hasOverflowY = f, !(h || f)) return false;
      x = e.scrollWidth, S = e.scrollHeight, E = e.clientWidth, _ = e.clientHeight, m = x > E, y = S > _, u.isScrollableX = m, u.isScrollableY = y, u.scrollWidth = x, u.scrollHeight = S, u.clientWidth = E, u.clientHeight = _, u.hasOverscrollBehaviorX = p, u.hasOverscrollBehaviorY = g;
    } else m = u.isScrollableX, y = u.isScrollableY, h = u.hasOverflowX, f = u.hasOverflowY, x = u.scrollWidth, S = u.scrollHeight, E = u.clientWidth, _ = u.clientHeight, p = u.hasOverscrollBehaviorX, g = u.hasOverscrollBehaviorY;
    if (!(h && m || f && y)) return false;
    const N = Math.abs(i) >= Math.abs(s) ? "horizontal" : "vertical";
    let M, R, U, B, k, Q;
    if (N === "horizontal") M = Math.round(e.scrollLeft), R = x - E, U = i, B = h, k = m, Q = p;
    else if (N === "vertical") M = Math.round(e.scrollTop), R = S - _, U = s, B = f, k = y, Q = g;
    else return false;
    return !Q && (M >= R || M <= 0) ? true : (U > 0 ? M < R : M > 0) && B && k;
  }
  get rootElement() {
    return this.options.wrapper === window ? document.documentElement : this.options.wrapper;
  }
  get limit() {
    return this.options.naiveDimensions ? this.isHorizontal ? this.rootElement.scrollWidth - this.rootElement.clientWidth : this.rootElement.scrollHeight - this.rootElement.clientHeight : this.dimensions.limit[this.isHorizontal ? "x" : "y"];
  }
  get isHorizontal() {
    return this.options.orientation === "horizontal";
  }
  get actualScroll() {
    const e = this.options.wrapper;
    return this.isHorizontal ? e.scrollX ?? e.scrollLeft : e.scrollY ?? e.scrollTop;
  }
  get scroll() {
    return this.options.infinite ? vb(this.animatedScroll, this.limit) : this.animatedScroll;
  }
  get progress() {
    return this.limit === 0 ? 1 : this.scroll / this.limit;
  }
  get isScrolling() {
    return this._isScrolling;
  }
  set isScrolling(e) {
    this._isScrolling !== e && (this._isScrolling = e, this.updateClassName());
  }
  get isStopped() {
    return this._isStopped;
  }
  set isStopped(e) {
    this._isStopped !== e && (this._isStopped = e, this.updateClassName());
  }
  get isLocked() {
    return this._isLocked;
  }
  set isLocked(e) {
    this._isLocked !== e && (this._isLocked = e, this.updateClassName());
  }
  get isSmooth() {
    return this.isScrolling === "smooth";
  }
  get className() {
    let e = "lenis";
    return this.options.autoToggle && (e += " lenis-autoToggle"), this.isStopped && (e += " lenis-stopped"), this.isLocked && (e += " lenis-locked"), this.isScrolling && (e += " lenis-scrolling"), this.isScrolling === "smooth" && (e += " lenis-smooth"), e;
  }
  updateClassName() {
    this.cleanUpClassName(), this.rootElement.className = `${this.rootElement.className} ${this.className}`.trim();
  }
  cleanUpClassName() {
    this.rootElement.className = this.rootElement.className.replace(/lenis(-\w+)?/g, "").trim();
  }
};
const kf = H.createContext({});
function ca(e) {
  const i = H.useRef(null);
  return i.current === null && (i.current = e()), i.current;
}
const Db = typeof window < "u", _r = Db ? H.useLayoutEffect : H.useEffect, Mr = H.createContext(null);
function Yf(e, i) {
  e.indexOf(i) === -1 && e.push(i);
}
function mr(e, i) {
  const s = e.indexOf(i);
  s > -1 && e.splice(s, 1);
}
const ai = (e, i, s) => s > i ? i : s < e ? e : s;
let Os = () => {
};
const fa = {}, sy = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e);
function oy(e) {
  return typeof e == "object" && e !== null;
}
const ry = (e) => /^0[^.\s]+$/u.test(e);
function uy(e) {
  let i;
  return () => (i === void 0 && (i = e()), i);
}
const fn = (e) => e, Cb = (e, i) => (s) => i(e(s)), Bs = (...e) => e.reduce(Cb), Nl = (e, i, s) => {
  const o = i - e;
  return o === 0 ? 1 : (s - e) / o;
};
class qf {
  constructor() {
    this.subscriptions = [];
  }
  add(i) {
    return Yf(this.subscriptions, i), () => mr(this.subscriptions, i);
  }
  notify(i, s, o) {
    const u = this.subscriptions.length;
    if (u) if (u === 1) this.subscriptions[0](i, s, o);
    else for (let h = 0; h < u; h++) {
      const f = this.subscriptions[h];
      f && f(i, s, o);
    }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const Mn = (e) => e * 1e3, Yn = (e) => e / 1e3;
function Gf(e, i) {
  return i ? e * (1e3 / i) : 0;
}
const cy = (e, i, s) => (((1 - 3 * s + 3 * i) * e + (3 * s - 6 * i)) * e + 3 * i) * e, Ob = 1e-7, Rb = 12;
function Vb(e, i, s, o, u) {
  let h, f, m = 0;
  do
    f = i + (s - i) / 2, h = cy(f, o, u) - e, h > 0 ? s = f : i = f;
  while (Math.abs(h) > Ob && ++m < Rb);
  return f;
}
function Us(e, i, s, o) {
  if (e === i && s === o) return fn;
  const u = (h) => Vb(h, 0, 1, e, s);
  return (h) => h === 0 || h === 1 ? h : cy(u(h), i, o);
}
const fy = (e) => (i) => i <= 0.5 ? e(2 * i) / 2 : (2 - e(2 * (1 - i))) / 2, hy = (e) => (i) => 1 - e(1 - i), dy = Us(0.33, 1.53, 0.69, 0.99), Xf = hy(dy), my = fy(Xf), py = (e) => e >= 1 ? 1 : (e *= 2) < 1 ? 0.5 * Xf(e) : 0.5 * (2 - Math.pow(2, -10 * (e - 1))), Zf = (e) => 1 - Math.sin(Math.acos(e)), yy = hy(Zf), gy = fy(Zf), Lb = Us(0.42, 0, 1, 1), Bb = Us(0, 0, 0.58, 1), vy = Us(0.42, 0, 0.58, 1), Ub = (e) => Array.isArray(e) && typeof e[0] != "number", by = (e) => Array.isArray(e) && typeof e[0] == "number", Hb = { linear: fn, easeIn: Lb, easeInOut: vy, easeOut: Bb, circIn: Zf, circInOut: gy, circOut: yy, backIn: Xf, backInOut: my, backOut: dy, anticipate: py }, kb = (e) => typeof e == "string", v0 = (e) => {
  if (by(e)) {
    Os(e.length === 4);
    const [i, s, o, u] = e;
    return Us(i, s, o, u);
  } else if (kb(e)) return Hb[e];
  return e;
}, $o = ["setup", "read", "resolveKeyframes", "preUpdate", "update", "preRender", "render", "postRender"];
function Yb(e, i) {
  let s = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), u = false, h = false;
  const f = /* @__PURE__ */ new WeakSet();
  let m = { delta: 0, timestamp: 0, isProcessing: false };
  function y(g) {
    f.has(g) && (p.schedule(g), e()), g(m);
  }
  const p = { schedule: (g, x = false, S = false) => {
    const _ = S && u ? s : o;
    return x && f.add(g), _.add(g), g;
  }, cancel: (g) => {
    o.delete(g), f.delete(g);
  }, process: (g) => {
    if (m = g, u) {
      h = true;
      return;
    }
    u = true;
    const x = s;
    s = o, o = x, s.forEach(y), s.clear(), u = false, h && (h = false, p.process(g));
  } };
  return p;
}
const qb = 40;
function xy(e, i) {
  let s = false, o = true;
  const u = { delta: 0, timestamp: 0, isProcessing: false }, h = () => s = true, f = $o.reduce((B, k) => (B[k] = Yb(h), B), {}), { setup: m, read: y, resolveKeyframes: p, preUpdate: g, update: x, preRender: S, render: E, postRender: _ } = f, N = () => {
    const B = fa.useManualTiming, k = B ? u.timestamp : performance.now();
    s = false, B || (u.delta = o ? 1e3 / 60 : Math.max(Math.min(k - u.timestamp, qb), 1)), u.timestamp = k, u.isProcessing = true, m.process(u), y.process(u), p.process(u), g.process(u), x.process(u), S.process(u), E.process(u), _.process(u), u.isProcessing = false, s && i && (o = false, e(N));
  }, M = () => {
    s = true, o = true, u.isProcessing || e(N);
  };
  return { schedule: $o.reduce((B, k) => {
    const Q = f[k];
    return B[k] = (tt, J = false, P = false) => (s || M(), Q.schedule(tt, J, P)), B;
  }, {}), cancel: (B) => {
    for (let k = 0; k < $o.length; k++) f[$o[k]].cancel(B);
  }, state: u, steps: f };
}
const { schedule: zt, cancel: qn, state: Ne, steps: Kc } = xy(typeof requestAnimationFrame < "u" ? requestAnimationFrame : fn, true);
let lr;
function Gb() {
  lr = void 0;
}
const Ie = { now: () => (lr === void 0 && Ie.set(Ne.isProcessing || fa.useManualTiming ? Ne.timestamp : performance.now()), lr), set: (e) => {
  lr = e, queueMicrotask(Gb);
} }, Sy = (e) => (i) => typeof i == "string" && i.startsWith(e), wy = Sy("--"), Xb = Sy("var(--"), Qf = (e) => Xb(e) ? Zb.test(e.split("/*")[0].trim()) : false, Zb = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function b0(e) {
  return typeof e != "string" ? false : e.split("/*")[0].includes("var(--");
}
const Cl = { test: (e) => typeof e == "number", parse: parseFloat, transform: (e) => e }, Rs = { ...Cl, transform: (e) => ai(0, 1, e) }, Io = { ...Cl, default: 1 }, Ms = (e) => Math.round(e * 1e5) / 1e5, Kf = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function Qb(e) {
  return e == null;
}
const Kb = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, Jf = (e, i) => (s) => !!(typeof s == "string" && Kb.test(s) && s.startsWith(e) || i && !Qb(s) && Object.prototype.hasOwnProperty.call(s, i)), Ty = (e, i, s) => (o) => {
  if (typeof o != "string") return o;
  const [u, h, f, m] = o.match(Kf);
  return { [e]: parseFloat(u), [i]: parseFloat(h), [s]: parseFloat(f), alpha: m !== void 0 ? parseFloat(m) : 1 };
}, Jb = (e) => ai(0, 255, e), Jc = { ...Cl, transform: (e) => Math.round(Jb(e)) }, Va = { test: Jf("rgb", "red"), parse: Ty("red", "green", "blue"), transform: ({ red: e, green: i, blue: s, alpha: o = 1 }) => "rgba(" + Jc.transform(e) + ", " + Jc.transform(i) + ", " + Jc.transform(s) + ", " + Ms(Rs.transform(o)) + ")" };
function Pb(e) {
  let i = "", s = "", o = "", u = "";
  return e.length > 5 ? (i = e.substring(1, 3), s = e.substring(3, 5), o = e.substring(5, 7), u = e.substring(7, 9)) : (i = e.substring(1, 2), s = e.substring(2, 3), o = e.substring(3, 4), u = e.substring(4, 5), i += i, s += s, o += o, u += u), { red: parseInt(i, 16), green: parseInt(s, 16), blue: parseInt(o, 16), alpha: u ? parseInt(u, 16) / 255 : 1 };
}
const hf = { test: Jf("#"), parse: Pb, transform: Va.transform }, Hs = (e) => ({ test: (i) => typeof i == "string" && i.endsWith(e) && i.split(" ").length === 1, parse: parseFloat, transform: (i) => `${i}${e}` }), ra = Hs("deg"), di = Hs("%"), rt = Hs("px"), Fb = Hs("vh"), Wb = Hs("vw"), x0 = { ...di, parse: (e) => di.parse(e) / 100, transform: (e) => di.transform(e * 100) }, _l = { test: Jf("hsl", "hue"), parse: Ty("hue", "saturation", "lightness"), transform: ({ hue: e, saturation: i, lightness: s, alpha: o = 1 }) => "hsla(" + Math.round(e) + ", " + di.transform(Ms(i)) + ", " + di.transform(Ms(s)) + ", " + Ms(Rs.transform(o)) + ")" }, be = { test: (e) => Va.test(e) || hf.test(e) || _l.test(e), parse: (e) => Va.test(e) ? Va.parse(e) : _l.test(e) ? _l.parse(e) : hf.parse(e), transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? Va.transform(e) : _l.transform(e), getAnimatableNone: (e) => {
  const i = be.parse(e);
  return i.alpha = 0, be.transform(i);
} }, $b = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function Ib(e) {
  return isNaN(e) && typeof e == "string" && (e.match(Kf)?.length || 0) + (e.match($b)?.length || 0) > 0;
}
const Ey = "number", Ay = "color", tx = "var", ex = "var(", S0 = "${}", nx = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function zl(e) {
  const i = e.toString(), s = [], o = { color: [], number: [], var: [] }, u = [];
  let h = 0;
  const m = i.replace(nx, (y) => (be.test(y) ? (o.color.push(h), u.push(Ay), s.push(be.parse(y))) : y.startsWith(ex) ? (o.var.push(h), u.push(tx), s.push(y)) : (o.number.push(h), u.push(Ey), s.push(parseFloat(y))), ++h, S0)).split(S0);
  return { values: s, split: m, indexes: o, types: u };
}
function ix(e) {
  return zl(e).values;
}
function _y({ split: e, types: i }) {
  const s = e.length;
  return (o) => {
    let u = "";
    for (let h = 0; h < s; h++) if (u += e[h], o[h] !== void 0) {
      const f = i[h];
      f === Ey ? u += Ms(o[h]) : f === Ay ? u += be.transform(o[h]) : u += o[h];
    }
    return u;
  };
}
function ax(e) {
  return _y(zl(e));
}
const lx = (e) => typeof e == "number" ? 0 : be.test(e) ? be.getAnimatableNone(e) : e, sx = (e, i) => typeof e == "number" ? i?.trim().endsWith("/") ? e : 0 : lx(e);
function ox(e) {
  const i = zl(e);
  return _y(i)(i.values.map((o, u) => sx(o, i.split[u])));
}
const ii = { test: Ib, parse: ix, createTransformer: ax, getAnimatableNone: ox };
function Pc(e, i, s) {
  return s < 0 && (s += 1), s > 1 && (s -= 1), s < 1 / 6 ? e + (i - e) * 6 * s : s < 1 / 2 ? i : s < 2 / 3 ? e + (i - e) * (2 / 3 - s) * 6 : e;
}
function rx({ hue: e, saturation: i, lightness: s, alpha: o }) {
  e /= 360, i /= 100, s /= 100;
  let u = 0, h = 0, f = 0;
  if (!i) u = h = f = s;
  else {
    const m = s < 0.5 ? s * (1 + i) : s + i - s * i, y = 2 * s - m;
    u = Pc(y, m, e + 1 / 3), h = Pc(y, m, e), f = Pc(y, m, e - 1 / 3);
  }
  return { red: Math.round(u * 255), green: Math.round(h * 255), blue: Math.round(f * 255), alpha: o };
}
function pr(e, i) {
  return (s) => s > 0 ? i : e;
}
const te = (e, i, s) => e + (i - e) * s, Fc = (e, i, s) => {
  const o = e * e, u = s * (i * i - o) + o;
  return u < 0 ? 0 : Math.sqrt(u);
}, ux = [hf, Va, _l], cx = (e) => ux.find((i) => i.test(e));
function w0(e) {
  const i = cx(e);
  if (!i) return false;
  let s = i.parse(e);
  return i === _l && (s = rx(s)), s;
}
const T0 = (e, i) => {
  const s = w0(e), o = w0(i);
  if (!s || !o) return pr(e, i);
  const u = { ...s };
  return (h) => (u.red = Fc(s.red, o.red, h), u.green = Fc(s.green, o.green, h), u.blue = Fc(s.blue, o.blue, h), u.alpha = te(s.alpha, o.alpha, h), Va.transform(u));
}, df = /* @__PURE__ */ new Set(["none", "hidden"]);
function fx(e, i) {
  return df.has(e) ? (s) => s <= 0 ? e : i : (s) => s >= 1 ? i : e;
}
function hx(e, i) {
  return (s) => te(e, i, s);
}
function Pf(e) {
  return typeof e == "number" ? hx : typeof e == "string" ? Qf(e) ? pr : be.test(e) ? T0 : px : Array.isArray(e) ? My : typeof e == "object" ? be.test(e) ? T0 : dx : pr;
}
function My(e, i) {
  const s = [...e], o = s.length, u = e.map((h, f) => Pf(h)(h, i[f]));
  return (h) => {
    for (let f = 0; f < o; f++) s[f] = u[f](h);
    return s;
  };
}
function dx(e, i) {
  const s = { ...e, ...i }, o = {};
  for (const u in s) e[u] !== void 0 && i[u] !== void 0 && (o[u] = Pf(e[u])(e[u], i[u]));
  return (u) => {
    for (const h in o) s[h] = o[h](u);
    return s;
  };
}
function mx(e, i) {
  const s = [], o = { color: 0, var: 0, number: 0 };
  for (let u = 0; u < i.values.length; u++) {
    const h = i.types[u], f = e.indexes[h][o[h]], m = e.values[f] ?? 0;
    s[u] = m, o[h]++;
  }
  return s;
}
const px = (e, i) => {
  const s = ii.createTransformer(i), o = zl(e), u = zl(i);
  return o.indexes.var.length === u.indexes.var.length && o.indexes.color.length === u.indexes.color.length && o.indexes.number.length >= u.indexes.number.length ? df.has(e) && !u.values.length || df.has(i) && !o.values.length ? fx(e, i) : Bs(My(mx(o, u), u.values), s) : pr(e, i);
};
function jy(e, i, s) {
  return typeof e == "number" && typeof i == "number" && typeof s == "number" ? te(e, i, s) : Pf(e)(e, i);
}
const yx = (e) => {
  const i = ({ timestamp: s }) => e(s);
  return { start: (s = true) => zt.update(i, s), stop: () => qn(i), now: () => Ne.isProcessing ? Ne.timestamp : Ie.now() };
}, Ny = (e, i, s = 10) => {
  let o = "";
  const u = Math.max(Math.round(i / s), 2);
  for (let h = 0; h < u; h++) o += Math.round(e(h / (u - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${o.substring(0, o.length - 2)})`;
}, yr = 2e4;
function Ff(e) {
  let i = 0;
  const s = 50;
  let o = e.next(i);
  for (; !o.done && i < yr; ) i += s, o = e.next(i);
  return i >= yr ? 1 / 0 : i;
}
function gx(e, i = 100, s) {
  const o = s({ ...e, keyframes: [0, i] }), u = Math.min(Ff(o), yr);
  return { type: "keyframes", ease: (h) => o.next(u * h).value / i, duration: Yn(u) };
}
const oe = { stiffness: 100, damping: 10, mass: 1, velocity: 0, duration: 800, bounce: 0.3, visualDuration: 0.3, restSpeed: { granular: 0.01, default: 2 }, restDelta: { granular: 5e-3, default: 0.5 }, minDuration: 0.01, maxDuration: 10, minDamping: 0.05, maxDamping: 1 };
function mf(e, i) {
  return e * Math.sqrt(1 - i * i);
}
const vx = 12;
function bx(e, i, s) {
  let o = s;
  for (let u = 1; u < vx; u++) o = o - e(o) / i(o);
  return o;
}
const Wc = 1e-3;
function xx({ duration: e = oe.duration, bounce: i = oe.bounce, velocity: s = oe.velocity, mass: o = oe.mass }) {
  let u, h, f = 1 - i;
  f = ai(oe.minDamping, oe.maxDamping, f), e = ai(oe.minDuration, oe.maxDuration, Yn(e)), f < 1 ? (u = (p) => {
    const g = p * f, x = g * e, S = g - s, E = mf(p, f), _ = Math.exp(-x);
    return Wc - S / E * _;
  }, h = (p) => {
    const x = p * f * e, S = x * s + s, E = Math.pow(f, 2) * Math.pow(p, 2) * e, _ = Math.exp(-x), N = mf(Math.pow(p, 2), f);
    return (-u(p) + Wc > 0 ? -1 : 1) * ((S - E) * _) / N;
  }) : (u = (p) => {
    const g = Math.exp(-p * e), x = (p - s) * e + 1;
    return -Wc + g * x;
  }, h = (p) => {
    const g = Math.exp(-p * e), x = (s - p) * (e * e);
    return g * x;
  });
  const m = 5 / e, y = bx(u, h, m);
  if (e = Mn(e), isNaN(y)) return { stiffness: oe.stiffness, damping: oe.damping, duration: e };
  {
    const p = Math.pow(y, 2) * o;
    return { stiffness: p, damping: f * 2 * Math.sqrt(o * p), duration: e };
  }
}
const Sx = ["duration", "bounce"], wx = ["stiffness", "damping", "mass"];
function E0(e, i) {
  return i.some((s) => e[s] !== void 0);
}
function Tx(e) {
  let i = { velocity: oe.velocity, stiffness: oe.stiffness, damping: oe.damping, mass: oe.mass, isResolvedFromDuration: false, ...e };
  if (!E0(e, wx) && E0(e, Sx)) if (i.velocity = 0, e.visualDuration) {
    const s = e.visualDuration, o = 2 * Math.PI / (s * 1.2), u = o * o, h = 2 * ai(0.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(u);
    i = { ...i, mass: oe.mass, stiffness: u, damping: h };
  } else {
    const s = xx({ ...e, velocity: 0 });
    i = { ...i, ...s, mass: oe.mass }, i.isResolvedFromDuration = true;
  }
  return i;
}
function gr(e = oe.visualDuration, i = oe.bounce) {
  const s = typeof e != "object" ? { visualDuration: e, keyframes: [0, 1], bounce: i } : e;
  let { restSpeed: o, restDelta: u } = s;
  const h = s.keyframes[0], f = s.keyframes[s.keyframes.length - 1], m = { done: false, value: h }, { stiffness: y, damping: p, mass: g, duration: x, velocity: S, isResolvedFromDuration: E } = Tx({ ...s, velocity: -Yn(s.velocity || 0) }), _ = S || 0, N = p / (2 * Math.sqrt(y * g)), M = f - h, R = Yn(Math.sqrt(y / g)), U = Math.abs(M) < 5;
  o || (o = U ? oe.restSpeed.granular : oe.restSpeed.default), u || (u = U ? oe.restDelta.granular : oe.restDelta.default);
  let B, k, Q, tt, J, P;
  if (N < 1) Q = mf(R, N), tt = (_ + N * R * M) / Q, B = (F) => {
    const nt = Math.exp(-N * R * F);
    return f - nt * (tt * Math.sin(Q * F) + M * Math.cos(Q * F));
  }, J = N * R * tt + M * Q, P = N * R * M - tt * Q, k = (F) => Math.exp(-N * R * F) * (J * Math.sin(Q * F) + P * Math.cos(Q * F));
  else if (N === 1) {
    B = (nt) => f - Math.exp(-R * nt) * (M + (_ + R * M) * nt);
    const F = _ + R * M;
    k = (nt) => Math.exp(-R * nt) * (R * F * nt - _);
  } else {
    const F = R * Math.sqrt(N * N - 1);
    B = (gt) => {
      const yt = Math.exp(-N * R * gt), z = Math.min(F * gt, 300);
      return f - yt * ((_ + N * R * M) * Math.sinh(z) + F * M * Math.cosh(z)) / F;
    };
    const nt = (_ + N * R * M) / F, ut = N * R * nt - M * F, mt = N * R * M - nt * F;
    k = (gt) => {
      const yt = Math.exp(-N * R * gt), z = Math.min(F * gt, 300);
      return yt * (ut * Math.sinh(z) + mt * Math.cosh(z));
    };
  }
  const I = { calculatedDuration: E && x || null, velocity: (F) => Mn(k(F)), next: (F) => {
    if (!E && N < 1) {
      const ut = Math.exp(-N * R * F), mt = Math.sin(Q * F), gt = Math.cos(Q * F), yt = f - ut * (tt * mt + M * gt), z = Mn(ut * (J * mt + P * gt));
      return m.done = Math.abs(z) <= o && Math.abs(f - yt) <= u, m.value = m.done ? f : yt, m;
    }
    const nt = B(F);
    if (E) m.done = F >= x;
    else {
      const ut = Mn(k(F));
      m.done = Math.abs(ut) <= o && Math.abs(f - nt) <= u;
    }
    return m.value = m.done ? f : nt, m;
  }, toString: () => {
    const F = Math.min(Ff(I), yr), nt = Ny((ut) => I.next(F * ut).value, F, 30);
    return F + "ms " + nt;
  }, toTransition: () => {
  } };
  return I;
}
gr.applyToOptions = (e) => {
  const i = gx(e, 100, gr);
  return e.ease = i.ease, e.duration = Mn(i.duration), e.type = "keyframes", e;
};
const Ex = 5;
function zy(e, i, s) {
  const o = Math.max(i - Ex, 0);
  return Gf(s - e(o), i - o);
}
function pf({ keyframes: e, velocity: i = 0, power: s = 0.8, timeConstant: o = 325, bounceDamping: u = 10, bounceStiffness: h = 500, modifyTarget: f, min: m, max: y, restDelta: p = 0.5, restSpeed: g }) {
  const x = e[0], S = { done: false, value: x }, E = (P) => m !== void 0 && P < m || y !== void 0 && P > y, _ = (P) => m === void 0 ? y : y === void 0 || Math.abs(m - P) < Math.abs(y - P) ? m : y;
  let N = s * i;
  const M = x + N, R = f === void 0 ? M : f(M);
  R !== M && (N = R - x);
  const U = (P) => -N * Math.exp(-P / o), B = (P) => R + U(P), k = (P) => {
    const I = U(P), F = B(P);
    S.done = Math.abs(I) <= p, S.value = S.done ? R : F;
  };
  let Q, tt;
  const J = (P) => {
    E(S.value) && (Q = P, tt = gr({ keyframes: [S.value, _(S.value)], velocity: zy(B, P, S.value), damping: u, stiffness: h, restDelta: p, restSpeed: g }));
  };
  return J(0), { calculatedDuration: null, next: (P) => {
    let I = false;
    return !tt && Q === void 0 && (I = true, k(P), J(P)), Q !== void 0 && P >= Q ? tt.next(P - Q) : (!I && k(P), S);
  } };
}
function Ax(e, i, s) {
  const o = [], u = s || fa.mix || jy, h = e.length - 1;
  for (let f = 0; f < h; f++) {
    let m = u(e[f], e[f + 1]);
    if (i) {
      const y = Array.isArray(i) ? i[f] || fn : i;
      m = Bs(y, m);
    }
    o.push(m);
  }
  return o;
}
function Wf(e, i, { clamp: s = true, ease: o, mixer: u } = {}) {
  const h = e.length;
  if (Os(h === i.length), h === 1) return () => i[0];
  if (h === 2 && i[0] === i[1]) return () => i[1];
  const f = e[0] === e[1];
  e[0] > e[h - 1] && (e = [...e].reverse(), i = [...i].reverse());
  const m = Ax(i, o, u), y = m.length, p = (g) => {
    if (f && g < e[0]) return i[0];
    let x = 0;
    if (y > 1) for (; x < e.length - 2 && !(g < e[x + 1]); x++) ;
    const S = Nl(e[x], e[x + 1], g);
    return m[x](S);
  };
  return s ? (g) => p(ai(e[0], e[h - 1], g)) : p;
}
function _x(e, i) {
  const s = e[e.length - 1];
  for (let o = 1; o <= i; o++) {
    const u = Nl(0, i, o);
    e.push(te(s, 1, u));
  }
}
function Dy(e) {
  const i = [0];
  return _x(i, e.length - 1), i;
}
function Mx(e, i) {
  return e.map((s) => s * i);
}
function jx(e, i) {
  return e.map(() => i || vy).splice(0, e.length - 1);
}
function js({ duration: e = 300, keyframes: i, times: s, ease: o = "easeInOut" }) {
  const u = Ub(o) ? o.map(v0) : v0(o), h = { done: false, value: i[0] }, f = Mx(s && s.length === i.length ? s : Dy(i), e), m = Wf(f, i, { ease: Array.isArray(u) ? u : jx(i, u) });
  return { calculatedDuration: e, next: (y) => (h.value = m(y), h.done = y >= e, h) };
}
const Nx = (e) => e !== null;
function jr(e, { repeat: i, repeatType: s = "loop" }, o, u = 1) {
  const h = e.filter(Nx), m = u < 0 || i && s !== "loop" && i % 2 === 1 ? 0 : h.length - 1;
  return !m || o === void 0 ? h[m] : o;
}
const zx = { decay: pf, inertia: pf, tween: js, keyframes: js, spring: gr };
function Cy(e) {
  typeof e.type == "string" && (e.type = zx[e.type]);
}
class $f {
  constructor() {
    this.updateFinished();
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    this._finished = new Promise((i) => {
      this.resolve = i;
    });
  }
  notifyFinished() {
    this.resolve();
  }
  then(i, s) {
    return this.finished.then(i, s);
  }
}
const Dx = (e) => e / 100;
class vr extends $f {
  constructor(i) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = false, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = { done: false, value: void 0 }, this.stop = () => {
      const { motionValue: s } = this.options;
      s && s.updatedAt !== Ie.now() && this.tick(Ie.now()), this.isStopped = true, this.state !== "idle" && (this.teardown(), this.options.onStop?.());
    }, this.options = i, this.initAnimation(), this.play(), i.autoplay === false && this.pause();
  }
  initAnimation() {
    const { options: i } = this;
    Cy(i);
    const { type: s = js, repeat: o = 0, repeatDelay: u = 0, repeatType: h, velocity: f = 0 } = i;
    let { keyframes: m } = i;
    const y = s || js;
    y !== js && typeof m[0] != "number" && (this.mixKeyframes = Bs(Dx, jy(m[0], m[1])), m = [0, 100]);
    const p = y({ ...i, keyframes: m });
    h === "mirror" && (this.mirroredGenerator = y({ ...i, keyframes: [...m].reverse(), velocity: -f })), p.calculatedDuration === null && (p.calculatedDuration = Ff(p));
    const { calculatedDuration: g } = p;
    this.calculatedDuration = g, this.resolvedDuration = g + u, this.totalDuration = this.resolvedDuration * (o + 1) - u, this.generator = p;
  }
  updateTime(i) {
    const s = Math.round(i - this.startTime) * this.playbackSpeed;
    this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = s;
  }
  tick(i, s = false) {
    const { generator: o, totalDuration: u, mixKeyframes: h, mirroredGenerator: f, resolvedDuration: m, calculatedDuration: y } = this;
    if (this.startTime === null) return o.next(0);
    const { delay: p = 0, keyframes: g, repeat: x, repeatType: S, repeatDelay: E, type: _, onUpdate: N, finalKeyframe: M } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, i) : this.speed < 0 && (this.startTime = Math.min(i - u / this.speed, this.startTime)), s ? this.currentTime = i : this.updateTime(i);
    const R = this.currentTime - p * (this.playbackSpeed >= 0 ? 1 : -1), U = this.playbackSpeed >= 0 ? R < 0 : R > u;
    this.currentTime = Math.max(R, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = u);
    let B = this.currentTime, k = o;
    if (x) {
      const P = Math.min(this.currentTime, u) / m;
      let I = Math.floor(P), F = P % 1;
      !F && P >= 1 && (F = 1), F === 1 && I--, I = Math.min(I, x + 1), I % 2 && (S === "reverse" ? (F = 1 - F, E && (F -= E / m)) : S === "mirror" && (k = f)), B = ai(0, 1, F) * m;
    }
    let Q;
    U ? (this.delayState.value = g[0], Q = this.delayState) : Q = k.next(B), h && !U && (Q.value = h(Q.value));
    let { done: tt } = Q;
    !U && y !== null && (tt = this.playbackSpeed >= 0 ? this.currentTime >= u : this.currentTime <= 0);
    const J = this.holdTime === null && (this.state === "finished" || this.state === "running" && tt);
    return J && _ !== pf && (Q.value = jr(g, this.options, M, this.speed)), N && N(Q.value), J && this.finish(), Q;
  }
  then(i, s) {
    return this.finished.then(i, s);
  }
  get duration() {
    return Yn(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: i = 0 } = this.options || {};
    return this.duration + Yn(i);
  }
  get time() {
    return Yn(this.currentTime);
  }
  set time(i) {
    i = Mn(i), this.currentTime = i, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = i : this.driver && (this.startTime = this.driver.now() - i / this.playbackSpeed), this.driver ? this.driver.start(false) : (this.startTime = 0, this.state = "paused", this.holdTime = i, this.tick(i));
  }
  getGeneratorVelocity() {
    const i = this.currentTime;
    if (i <= 0) return this.options.velocity || 0;
    if (this.generator.velocity) return this.generator.velocity(i);
    const s = this.generator.next(i).value;
    return zy((o) => this.generator.next(o).value, i, s);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(i) {
    const s = this.playbackSpeed !== i;
    s && this.driver && this.updateTime(Ie.now()), this.playbackSpeed = i, s && this.driver && (this.time = Yn(this.currentTime));
  }
  play() {
    if (this.isStopped) return;
    const { driver: i = yx, startTime: s } = this.options;
    this.driver || (this.driver = i((u) => this.tick(u))), this.options.onPlay?.();
    const o = this.driver.now();
    this.state === "finished" ? (this.updateFinished(), this.startTime = o) : this.holdTime !== null ? this.startTime = o - this.holdTime : this.startTime || (this.startTime = s ?? o), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    this.state = "paused", this.updateTime(Ie.now()), this.holdTime = this.currentTime;
  }
  complete() {
    this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null;
  }
  finish() {
    this.notifyFinished(), this.teardown(), this.state = "finished", this.options.onComplete?.();
  }
  cancel() {
    this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), this.options.onCancel?.();
  }
  teardown() {
    this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null;
  }
  stopDriver() {
    this.driver && (this.driver.stop(), this.driver = void 0);
  }
  sample(i) {
    return this.startTime = 0, this.tick(i, true);
  }
  attachTimeline(i) {
    return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), this.driver?.stop(), i.observe(this);
  }
}
function Cx(e) {
  for (let i = 1; i < e.length; i++) e[i] ?? (e[i] = e[i - 1]);
}
const La = (e) => e * 180 / Math.PI, yf = (e) => {
  const i = La(Math.atan2(e[1], e[0]));
  return gf(i);
}, Ox = { x: 4, y: 5, translateX: 4, translateY: 5, scaleX: 0, scaleY: 3, scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2, rotate: yf, rotateZ: yf, skewX: (e) => La(Math.atan(e[1])), skewY: (e) => La(Math.atan(e[2])), skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2 }, gf = (e) => (e = e % 360, e < 0 && (e += 360), e), A0 = yf, _0 = (e) => Math.sqrt(e[0] * e[0] + e[1] * e[1]), M0 = (e) => Math.sqrt(e[4] * e[4] + e[5] * e[5]), Rx = { x: 12, y: 13, z: 14, translateX: 12, translateY: 13, translateZ: 14, scaleX: _0, scaleY: M0, scale: (e) => (_0(e) + M0(e)) / 2, rotateX: (e) => gf(La(Math.atan2(e[6], e[5]))), rotateY: (e) => gf(La(Math.atan2(-e[2], e[0]))), rotateZ: A0, rotate: A0, skewX: (e) => La(Math.atan(e[4])), skewY: (e) => La(Math.atan(e[1])), skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2 };
function vf(e) {
  return e.includes("scale") ? 1 : 0;
}
function bf(e, i) {
  if (!e || e === "none") return vf(i);
  const s = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let o, u;
  if (s) o = Rx, u = s;
  else {
    const m = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    o = Ox, u = m;
  }
  if (!u) return vf(i);
  const h = o[i], f = u[1].split(",").map(Lx);
  return typeof h == "function" ? h(f) : f[h];
}
const Vx = (e, i) => {
  const { transform: s = "none" } = getComputedStyle(e);
  return bf(s, i);
};
function Lx(e) {
  return parseFloat(e.trim());
}
const Ol = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"], Rl = new Set(Ol), j0 = (e) => e === Cl || e === rt, Bx = /* @__PURE__ */ new Set(["x", "y", "z"]), Ux = Ol.filter((e) => !Bx.has(e));
function Hx(e) {
  const i = [];
  return Ux.forEach((s) => {
    const o = e.getValue(s);
    o !== void 0 && (i.push([s, o.get()]), o.set(s.startsWith("scale") ? 1 : 0));
  }), i;
}
const ua = { width: ({ x: e }, { paddingLeft: i = "0", paddingRight: s = "0", boxSizing: o }) => {
  const u = e.max - e.min;
  return o === "border-box" ? u : u - parseFloat(i) - parseFloat(s);
}, height: ({ y: e }, { paddingTop: i = "0", paddingBottom: s = "0", boxSizing: o }) => {
  const u = e.max - e.min;
  return o === "border-box" ? u : u - parseFloat(i) - parseFloat(s);
}, top: (e, { top: i }) => parseFloat(i), left: (e, { left: i }) => parseFloat(i), bottom: ({ y: e }, { top: i }) => parseFloat(i) + (e.max - e.min), right: ({ x: e }, { left: i }) => parseFloat(i) + (e.max - e.min), x: (e, { transform: i }) => bf(i, "x"), y: (e, { transform: i }) => bf(i, "y") };
ua.translateX = ua.x;
ua.translateY = ua.y;
const Ba = /* @__PURE__ */ new Set();
let xf = false, Sf = false, wf = false;
function Oy() {
  if (Sf) {
    const e = Array.from(Ba).filter((o) => o.needsMeasurement), i = new Set(e.map((o) => o.element)), s = /* @__PURE__ */ new Map();
    i.forEach((o) => {
      const u = Hx(o);
      u.length && (s.set(o, u), o.render());
    }), e.forEach((o) => o.measureInitialState()), i.forEach((o) => {
      o.render();
      const u = s.get(o);
      u && u.forEach(([h, f]) => {
        o.getValue(h)?.set(f);
      });
    }), e.forEach((o) => o.measureEndState()), e.forEach((o) => {
      o.suspendedScrollY !== void 0 && window.scrollTo(0, o.suspendedScrollY);
    });
  }
  Sf = false, xf = false, Ba.forEach((e) => e.complete(wf)), Ba.clear();
}
function Ry() {
  Ba.forEach((e) => {
    e.readKeyframes(), e.needsMeasurement && (Sf = true);
  });
}
function kx() {
  wf = true, Ry(), Oy(), wf = false;
}
class If {
  constructor(i, s, o, u, h, f = false) {
    this.state = "pending", this.isAsync = false, this.needsMeasurement = false, this.unresolvedKeyframes = [...i], this.onComplete = s, this.name = o, this.motionValue = u, this.element = h, this.isAsync = f;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (Ba.add(this), xf || (xf = true, zt.read(Ry), zt.resolveKeyframes(Oy))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: i, name: s, element: o, motionValue: u } = this;
    if (i[0] === null) {
      const h = u?.get(), f = i[i.length - 1];
      if (h !== void 0) i[0] = h;
      else if (o && s) {
        const m = o.readValue(s, f);
        m != null && (i[0] = m);
      }
      i[0] === void 0 && (i[0] = f), u && h === void 0 && u.set(i[0]);
    }
    Cx(i);
  }
  setFinalKeyframe() {
  }
  measureInitialState() {
  }
  renderEndStyles() {
  }
  measureEndState() {
  }
  complete(i = false) {
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, i), Ba.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (Ba.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const Yx = (e) => e.startsWith("--");
function Vy(e, i, s) {
  Yx(i) ? e.style.setProperty(i, s) : e.style[i] = s;
}
const qx = {};
function th(e, i) {
  const s = uy(e);
  return () => qx[i] ?? s();
}
const eh = th(() => window.ScrollTimeline !== void 0, "scrollTimeline"), Ly = th(() => window.ViewTimeline !== void 0, "viewTimeline"), By = th(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return false;
  }
  return true;
}, "linearEasing"), As = ([e, i, s, o]) => `cubic-bezier(${e}, ${i}, ${s}, ${o})`, N0 = { linear: "linear", ease: "ease", easeIn: "ease-in", easeOut: "ease-out", easeInOut: "ease-in-out", circIn: As([0, 0.65, 0.55, 1]), circOut: As([0.55, 0, 1, 0.45]), backIn: As([0.31, 0.01, 0.66, -0.59]), backOut: As([0.33, 1.53, 0.69, 0.99]) };
function Uy(e, i) {
  if (e) return typeof e == "function" ? By() ? Ny(e, i) : "ease-out" : by(e) ? As(e) : Array.isArray(e) ? e.map((s) => Uy(s, i) || N0.easeOut) : N0[e];
}
function Gx(e, i, s, { delay: o = 0, duration: u = 300, repeat: h = 0, repeatType: f = "loop", ease: m = "easeOut", times: y } = {}, p = void 0) {
  const g = { [i]: s };
  y && (g.offset = y);
  const x = Uy(m, u);
  Array.isArray(x) && (g.easing = x);
  const S = { delay: o, duration: u, easing: Array.isArray(x) ? "linear" : x, fill: "both", iterations: h + 1, direction: f === "reverse" ? "alternate" : "normal" };
  return p && (S.pseudoElement = p), e.animate(g, S);
}
function Hy(e) {
  return typeof e == "function" && "applyToOptions" in e;
}
function Xx({ type: e, ...i }) {
  return Hy(e) && By() ? e.applyToOptions(i) : (i.duration ?? (i.duration = 300), i.ease ?? (i.ease = "easeOut"), i);
}
class ky extends $f {
  constructor(i) {
    if (super(), this.finishedTime = null, this.isStopped = false, this.manualStartTime = null, !i) return;
    const { element: s, name: o, keyframes: u, pseudoElement: h, allowFlatten: f = false, finalKeyframe: m, onComplete: y } = i;
    this.isPseudoElement = !!h, this.allowFlatten = f, this.options = i, Os(typeof i.type != "string");
    const p = Xx(i);
    this.animation = Gx(s, o, u, p, h), p.autoplay === false && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !h) {
        const g = jr(u, this.options, m, this.speed);
        this.updateMotionValue && this.updateMotionValue(g), Vy(s, o, g), this.animation.cancel();
      }
      y?.(), this.notifyFinished();
    };
  }
  play() {
    this.isStopped || (this.manualStartTime = null, this.animation.play(), this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.finish?.();
  }
  cancel() {
    try {
      this.animation.cancel();
    } catch {
    }
  }
  stop() {
    if (this.isStopped) return;
    this.isStopped = true;
    const { state: i } = this;
    i === "idle" || i === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel());
  }
  commitStyles() {
    const i = this.options?.element;
    !this.isPseudoElement && i?.isConnected && this.animation.commitStyles?.();
  }
  get duration() {
    const i = this.animation.effect?.getComputedTiming?.().duration || 0;
    return Yn(Number(i));
  }
  get iterationDuration() {
    const { delay: i = 0 } = this.options || {};
    return this.duration + Yn(i);
  }
  get time() {
    return Yn(Number(this.animation.currentTime) || 0);
  }
  set time(i) {
    const s = this.finishedTime !== null;
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = Mn(i), s && this.animation.pause();
  }
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(i) {
    i < 0 && (this.finishedTime = null), this.animation.playbackRate = i;
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(i) {
    this.manualStartTime = this.animation.startTime = i;
  }
  attachTimeline({ timeline: i, rangeStart: s, rangeEnd: o, observe: u }) {
    return this.allowFlatten && this.animation.effect?.updateTiming({ easing: "linear" }), this.animation.onfinish = null, i && eh() ? (this.animation.timeline = i, s && (this.animation.rangeStart = s), o && (this.animation.rangeEnd = o), fn) : u(this);
  }
}
const Yy = { anticipate: py, backInOut: my, circInOut: gy };
function Zx(e) {
  return e in Yy;
}
function Qx(e) {
  typeof e.ease == "string" && Zx(e.ease) && (e.ease = Yy[e.ease]);
}
const $c = 10;
class Kx extends ky {
  constructor(i) {
    Qx(i), Cy(i), super(i), i.startTime !== void 0 && i.autoplay !== false && (this.startTime = i.startTime), this.options = i;
  }
  updateMotionValue(i) {
    const { motionValue: s, onUpdate: o, onComplete: u, element: h, ...f } = this.options;
    if (!s) return;
    if (i !== void 0) {
      s.set(i);
      return;
    }
    const m = new vr({ ...f, autoplay: false }), y = Math.max($c, Ie.now() - this.startTime), p = ai(0, $c, y - $c), g = m.sample(y).value, { name: x } = this.options;
    h && x && Vy(h, x, g), s.setWithVelocity(m.sample(Math.max(0, y - p)).value, g, p), m.stop();
  }
}
const z0 = (e, i) => i === "zIndex" ? false : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (ii.test(e) || e === "0") && !e.startsWith("url("));
function Jx(e) {
  const i = e[0];
  if (e.length === 1) return true;
  for (let s = 0; s < e.length; s++) if (e[s] !== i) return true;
}
function Px(e, i, s, o) {
  const u = e[0];
  if (u === null) return false;
  if (i === "display" || i === "visibility") return true;
  const h = e[e.length - 1], f = z0(u, i), m = z0(h, i);
  return !f || !m ? false : Jx(e) || (s === "spring" || Hy(s)) && o;
}
function Tf(e) {
  e.duration = 0, e.type = "keyframes";
}
const qy = /* @__PURE__ */ new Set(["opacity", "clipPath", "filter", "transform"]), Fx = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function Wx(e) {
  for (let i = 0; i < e.length; i++) if (typeof e[i] == "string" && Fx.test(e[i])) return true;
  return false;
}
const $x = /* @__PURE__ */ new Set(["color", "backgroundColor", "outlineColor", "fill", "stroke", "borderColor", "borderTopColor", "borderRightColor", "borderBottomColor", "borderLeftColor"]), Ix = uy(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function t5(e) {
  const { motionValue: i, name: s, repeatDelay: o, repeatType: u, damping: h, type: f, keyframes: m } = e;
  if (!(i?.owner?.current instanceof HTMLElement)) return false;
  const { onUpdate: p, transformTemplate: g } = i.owner.getProps();
  return Ix() && s && (qy.has(s) || $x.has(s) && Wx(m)) && (s !== "transform" || !g) && !p && !o && u !== "mirror" && h !== 0 && f !== "inertia";
}
const e5 = 40;
class n5 extends $f {
  constructor({ autoplay: i = true, delay: s = 0, type: o = "keyframes", repeat: u = 0, repeatDelay: h = 0, repeatType: f = "loop", keyframes: m, name: y, motionValue: p, element: g, ...x }) {
    super(), this.stop = () => {
      this._animation && (this._animation.stop(), this.stopTimeline?.()), this.keyframeResolver?.cancel();
    }, this.createdAt = Ie.now();
    const S = { autoplay: i, delay: s, type: o, repeat: u, repeatDelay: h, repeatType: f, name: y, motionValue: p, element: g, ...x }, E = g?.KeyframeResolver || If;
    this.keyframeResolver = new E(m, (_, N, M) => this.onKeyframesResolved(_, N, S, !M), y, p, g), this.keyframeResolver?.scheduleResolve();
  }
  onKeyframesResolved(i, s, o, u) {
    this.keyframeResolver = void 0;
    const { name: h, type: f, velocity: m, delay: y, isHandoff: p, onUpdate: g } = o;
    this.resolvedAt = Ie.now();
    let x = true;
    Px(i, h, f, m) || (x = false, (fa.instantAnimations || !y) && g?.(jr(i, o, s)), i[0] = i[i.length - 1], Tf(o), o.repeat = 0);
    const E = { startTime: u ? this.resolvedAt ? this.resolvedAt - this.createdAt > e5 ? this.resolvedAt : this.createdAt : this.createdAt : void 0, finalKeyframe: s, ...o, keyframes: i }, _ = x && !p && t5(E), N = E.motionValue?.owner?.current;
    let M;
    if (_) try {
      M = new Kx({ ...E, element: N });
    } catch {
      M = new vr(E);
    }
    else M = new vr(E);
    M.finished.then(() => {
      this.notifyFinished();
    }).catch(fn), this.pendingTimeline && (this.stopTimeline = M.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = M;
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(i, s) {
    return this.finished.finally(i).then(() => {
    });
  }
  get animation() {
    return this._animation || (this.keyframeResolver?.resume(), kx()), this._animation;
  }
  get duration() {
    return this.animation.duration;
  }
  get iterationDuration() {
    return this.animation.iterationDuration;
  }
  get time() {
    return this.animation.time;
  }
  set time(i) {
    this.animation.time = i;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(i) {
    this.animation.speed = i;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(i) {
    return this._animation ? this.stopTimeline = this.animation.attachTimeline(i) : this.pendingTimeline = i, () => this.stop();
  }
  play() {
    this.animation.play();
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.complete();
  }
  cancel() {
    this._animation && this.animation.cancel(), this.keyframeResolver?.cancel();
  }
}
function Gy(e, i, s, o = 0, u = 1) {
  const h = Array.from(e).sort((p, g) => p.sortNodePosition(g)).indexOf(i), f = e.size, m = (f - 1) * o;
  return typeof s == "function" ? s(h, f) : u === 1 ? h * o : m - h * o;
}
const i5 = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function a5(e) {
  const i = i5.exec(e);
  if (!i) return [,];
  const [, s, o, u] = i;
  return [`--${s ?? o}`, u];
}
function Xy(e, i, s = 1) {
  const [o, u] = a5(e);
  if (!o) return;
  const h = window.getComputedStyle(i).getPropertyValue(o);
  if (h) {
    const f = h.trim();
    return sy(f) ? parseFloat(f) : f;
  }
  return Qf(u) ? Xy(u, i, s + 1) : u;
}
const l5 = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 }, s5 = (e) => ({ type: "spring", stiffness: 550, damping: e === 0 ? 2 * Math.sqrt(550) : 30, restSpeed: 10 }), o5 = { type: "keyframes", duration: 0.8 }, r5 = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 }, u5 = (e, { keyframes: i }) => i.length > 2 ? o5 : Rl.has(e) ? e.startsWith("scale") ? s5(i[1]) : l5 : r5;
function Zy(e, i) {
  if (e?.inherit && i) {
    const { inherit: s, ...o } = e;
    return { ...i, ...o };
  }
  return e;
}
function nh(e, i) {
  const s = e?.[i] ?? e?.default ?? e;
  return s !== e ? Zy(s, e) : s;
}
const c5 = /* @__PURE__ */ new Set(["when", "delay", "delayChildren", "staggerChildren", "staggerDirection", "repeat", "repeatType", "repeatDelay", "from", "elapsed"]);
function f5(e) {
  for (const i in e) if (!c5.has(i)) return true;
  return false;
}
const ih = (e, i, s, o = {}, u, h) => (f) => {
  const m = nh(o, e) || {}, y = m.delay || o.delay || 0;
  let { elapsed: p = 0 } = o;
  p = p - Mn(y);
  const g = { keyframes: Array.isArray(s) ? s : [null, s], ease: "easeOut", velocity: i.getVelocity(), ...m, delay: -p, onUpdate: (S) => {
    i.set(S), m.onUpdate && m.onUpdate(S);
  }, onComplete: () => {
    f(), m.onComplete && m.onComplete();
  }, name: e, motionValue: i, element: h ? void 0 : u };
  f5(m) || Object.assign(g, u5(e, g)), g.duration && (g.duration = Mn(g.duration)), g.repeatDelay && (g.repeatDelay = Mn(g.repeatDelay)), g.from !== void 0 && (g.keyframes[0] = g.from);
  let x = false;
  if ((g.type === false || g.duration === 0 && !g.repeatDelay) && (Tf(g), g.delay === 0 && (x = true)), (fa.instantAnimations || fa.skipAnimations || u?.shouldSkipAnimations) && (x = true, Tf(g), g.delay = 0), g.allowFlatten = !m.type && !m.ease, x && !h && i.get() !== void 0) {
    const S = jr(g.keyframes, m);
    if (S !== void 0) {
      zt.update(() => {
        g.onUpdate(S), g.onComplete();
      });
      return;
    }
  }
  return m.isSync ? new vr(g) : new n5(g);
};
function D0(e) {
  const i = [{}, {}];
  return e?.values.forEach((s, o) => {
    i[0][o] = s.get(), i[1][o] = s.getVelocity();
  }), i;
}
function ah(e, i, s, o) {
  if (typeof i == "function") {
    const [u, h] = D0(o);
    i = i(s !== void 0 ? s : e.custom, u, h);
  }
  if (typeof i == "string" && (i = e.variants && e.variants[i]), typeof i == "function") {
    const [u, h] = D0(o);
    i = i(s !== void 0 ? s : e.custom, u, h);
  }
  return i;
}
function Ua(e, i, s) {
  const o = e.getProps();
  return ah(o, i, s !== void 0 ? s : o.custom, e);
}
const Qy = /* @__PURE__ */ new Set(["width", "height", "top", "left", "right", "bottom", ...Ol]), C0 = 30, h5 = (e) => !isNaN(parseFloat(e)), Ns = { current: void 0 };
class d5 {
  constructor(i, s = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (o) => {
      const u = Ie.now();
      if (this.updatedAt !== u && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(o), this.current !== this.prev && (this.events.change?.notify(this.current), this.dependents)) for (const h of this.dependents) h.dirty();
    }, this.hasAnimated = false, this.setCurrent(i), this.owner = s.owner;
  }
  setCurrent(i) {
    this.current = i, this.updatedAt = Ie.now(), this.canTrackVelocity === null && i !== void 0 && (this.canTrackVelocity = h5(this.current));
  }
  setPrevFrameValue(i = this.current) {
    this.prevFrameValue = i, this.prevUpdatedAt = this.updatedAt;
  }
  onChange(i) {
    return this.on("change", i);
  }
  on(i, s) {
    this.events[i] || (this.events[i] = new qf());
    const o = this.events[i].add(s);
    return i === "change" ? () => {
      o(), zt.read(() => {
        this.events.change.getSize() || this.stop();
      });
    } : o;
  }
  clearListeners() {
    for (const i in this.events) this.events[i].clear();
  }
  attach(i, s) {
    this.passiveEffect = i, this.stopPassiveEffect = s;
  }
  set(i) {
    this.passiveEffect ? this.passiveEffect(i, this.updateAndNotify) : this.updateAndNotify(i);
  }
  setWithVelocity(i, s, o) {
    this.set(s), this.prev = void 0, this.prevFrameValue = i, this.prevUpdatedAt = this.updatedAt - o;
  }
  jump(i, s = true) {
    this.updateAndNotify(i), this.prev = i, this.prevUpdatedAt = this.prevFrameValue = void 0, s && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
  dirty() {
    this.events.change?.notify(this.current);
  }
  addDependent(i) {
    this.dependents || (this.dependents = /* @__PURE__ */ new Set()), this.dependents.add(i);
  }
  removeDependent(i) {
    this.dependents && this.dependents.delete(i);
  }
  get() {
    return Ns.current && Ns.current.push(this), this.current;
  }
  getPrevious() {
    return this.prev;
  }
  getVelocity() {
    const i = Ie.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || i - this.updatedAt > C0) return 0;
    const s = Math.min(this.updatedAt - this.prevUpdatedAt, C0);
    return Gf(parseFloat(this.current) - parseFloat(this.prevFrameValue), s);
  }
  start(i) {
    return this.stop(), new Promise((s) => {
      this.hasAnimated = true, this.animation = i(s), this.events.animationStart && this.events.animationStart.notify();
    }).then(() => {
      this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation();
    });
  }
  stop() {
    this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation();
  }
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  destroy() {
    this.dependents?.clear(), this.events.destroy?.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function ni(e, i) {
  return new d5(e, i);
}
const Ef = (e) => Array.isArray(e);
function m5(e, i, s) {
  e.hasValue(i) ? e.getValue(i).set(s) : e.addValue(i, ni(s));
}
function p5(e) {
  return Ef(e) ? e[e.length - 1] || 0 : e;
}
function y5(e, i) {
  const s = Ua(e, i);
  let { transitionEnd: o = {}, transition: u = {}, ...h } = s || {};
  h = { ...h, ...o };
  for (const f in h) {
    const m = p5(h[f]);
    m5(e, f, m);
  }
}
const Ae = (e) => !!(e && e.getVelocity);
function g5(e) {
  return !!(Ae(e) && e.add);
}
function Af(e, i) {
  const s = e.getValue("willChange");
  if (g5(s)) return s.add(i);
  if (!s && fa.WillChange) {
    const o = new fa.WillChange("auto");
    e.addValue("willChange", o), o.add(i);
  }
}
function lh(e) {
  return e.replace(/([A-Z])/g, (i) => `-${i.toLowerCase()}`);
}
const v5 = "framerAppearId", Ky = "data-" + lh(v5);
function Jy(e) {
  return e.props[Ky];
}
function b5({ protectedKeys: e, needsAnimating: i }, s) {
  const o = e.hasOwnProperty(s) && i[s] !== true;
  return i[s] = false, o;
}
function Py(e, i, { delay: s = 0, transitionOverride: o, type: u } = {}) {
  let { transition: h, transitionEnd: f, ...m } = i;
  const y = e.getDefaultTransition();
  h = h ? Zy(h, y) : y;
  const p = h?.reduceMotion;
  o && (h = o);
  const g = [], x = u && e.animationState && e.animationState.getState()[u];
  for (const S in m) {
    const E = e.getValue(S, e.latestValues[S] ?? null), _ = m[S];
    if (_ === void 0 || x && b5(x, S)) continue;
    const N = { delay: s, ...nh(h || {}, S) }, M = E.get();
    if (M !== void 0 && !E.isAnimating() && !Array.isArray(_) && _ === M && !N.velocity) {
      zt.update(() => E.set(_));
      continue;
    }
    let R = false;
    if (window.MotionHandoffAnimation) {
      const k = Jy(e);
      if (k) {
        const Q = window.MotionHandoffAnimation(k, S, zt);
        Q !== null && (N.startTime = Q, R = true);
      }
    }
    Af(e, S);
    const U = p ?? e.shouldReduceMotion;
    E.start(ih(S, E, _, U && Qy.has(S) ? { type: false } : N, e, R));
    const B = E.animation;
    B && g.push(B);
  }
  if (f) {
    const S = () => zt.update(() => {
      f && y5(e, f);
    });
    g.length ? Promise.all(g).then(S) : S();
  }
  return g;
}
function _f(e, i, s = {}) {
  const o = Ua(e, i, s.type === "exit" ? e.presenceContext?.custom : void 0);
  let { transition: u = e.getDefaultTransition() || {} } = o || {};
  s.transitionOverride && (u = s.transitionOverride);
  const h = o ? () => Promise.all(Py(e, o, s)) : () => Promise.resolve(), f = e.variantChildren && e.variantChildren.size ? (y = 0) => {
    const { delayChildren: p = 0, staggerChildren: g, staggerDirection: x } = u;
    return x5(e, i, y, p, g, x, s);
  } : () => Promise.resolve(), { when: m } = u;
  if (m) {
    const [y, p] = m === "beforeChildren" ? [h, f] : [f, h];
    return y().then(() => p());
  } else return Promise.all([h(), f(s.delay)]);
}
function x5(e, i, s = 0, o = 0, u = 0, h = 1, f) {
  const m = [];
  for (const y of e.variantChildren) y.notify("AnimationStart", i), m.push(_f(y, i, { ...f, delay: s + (typeof o == "function" ? 0 : o) + Gy(e.variantChildren, y, o, u, h) }).then(() => y.notify("AnimationComplete", i)));
  return Promise.all(m);
}
function S5(e, i, s = {}) {
  e.notify("AnimationStart", i);
  let o;
  if (Array.isArray(i)) {
    const u = i.map((h) => _f(e, h, s));
    o = Promise.all(u);
  } else if (typeof i == "string") o = _f(e, i, s);
  else {
    const u = typeof i == "function" ? Ua(e, i, s.custom) : i;
    o = Promise.all(Py(e, u, s));
  }
  return o.then(() => {
    e.notify("AnimationComplete", i);
  });
}
const w5 = { test: (e) => e === "auto", parse: (e) => e }, Fy = (e) => (i) => i.test(e), Wy = [Cl, rt, di, ra, Wb, Fb, w5], O0 = (e) => Wy.find(Fy(e));
function T5(e) {
  return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || ry(e) : true;
}
const E5 = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function A5(e) {
  const [i, s] = e.slice(0, -1).split("(");
  if (i === "drop-shadow") return e;
  const [o] = s.match(Kf) || [];
  if (!o) return e;
  const u = s.replace(o, "");
  let h = E5.has(i) ? 1 : 0;
  return o !== s && (h *= 100), i + "(" + h + u + ")";
}
const _5 = /\b([a-z-]*)\(.*?\)/gu, Mf = { ...ii, getAnimatableNone: (e) => {
  const i = e.match(_5);
  return i ? i.map(A5).join(" ") : e;
} }, jf = { ...ii, getAnimatableNone: (e) => {
  const i = ii.parse(e);
  return ii.createTransformer(e)(i.map((o) => typeof o == "number" ? 0 : typeof o == "object" ? { ...o, alpha: 1 } : o));
} }, R0 = { ...Cl, transform: Math.round }, M5 = { rotate: ra, rotateX: ra, rotateY: ra, rotateZ: ra, scale: Io, scaleX: Io, scaleY: Io, scaleZ: Io, skew: ra, skewX: ra, skewY: ra, distance: rt, translateX: rt, translateY: rt, translateZ: rt, x: rt, y: rt, z: rt, perspective: rt, transformPerspective: rt, opacity: Rs, originX: x0, originY: x0, originZ: rt }, sh = { borderWidth: rt, borderTopWidth: rt, borderRightWidth: rt, borderBottomWidth: rt, borderLeftWidth: rt, borderRadius: rt, borderTopLeftRadius: rt, borderTopRightRadius: rt, borderBottomRightRadius: rt, borderBottomLeftRadius: rt, width: rt, maxWidth: rt, height: rt, maxHeight: rt, top: rt, right: rt, bottom: rt, left: rt, inset: rt, insetBlock: rt, insetBlockStart: rt, insetBlockEnd: rt, insetInline: rt, insetInlineStart: rt, insetInlineEnd: rt, padding: rt, paddingTop: rt, paddingRight: rt, paddingBottom: rt, paddingLeft: rt, paddingBlock: rt, paddingBlockStart: rt, paddingBlockEnd: rt, paddingInline: rt, paddingInlineStart: rt, paddingInlineEnd: rt, margin: rt, marginTop: rt, marginRight: rt, marginBottom: rt, marginLeft: rt, marginBlock: rt, marginBlockStart: rt, marginBlockEnd: rt, marginInline: rt, marginInlineStart: rt, marginInlineEnd: rt, fontSize: rt, backgroundPositionX: rt, backgroundPositionY: rt, ...M5, zIndex: R0, fillOpacity: Rs, strokeOpacity: Rs, numOctaves: R0 }, j5 = { ...sh, color: be, backgroundColor: be, outlineColor: be, fill: be, stroke: be, borderColor: be, borderTopColor: be, borderRightColor: be, borderBottomColor: be, borderLeftColor: be, filter: Mf, WebkitFilter: Mf, mask: jf, WebkitMask: jf }, $y = (e) => j5[e], N5 = /* @__PURE__ */ new Set([Mf, jf]);
function Iy(e, i) {
  let s = $y(e);
  return N5.has(s) || (s = ii), s.getAnimatableNone ? s.getAnimatableNone(i) : void 0;
}
const z5 = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function D5(e, i, s) {
  let o = 0, u;
  for (; o < e.length && !u; ) {
    const h = e[o];
    typeof h == "string" && !z5.has(h) && zl(h).values.length && (u = e[o]), o++;
  }
  if (u && s) for (const h of i) e[h] = Iy(s, u);
}
class C5 extends If {
  constructor(i, s, o, u, h) {
    super(i, s, o, u, h, true);
  }
  readKeyframes() {
    const { unresolvedKeyframes: i, element: s, name: o } = this;
    if (!s || !s.current) return;
    super.readKeyframes();
    for (let g = 0; g < i.length; g++) {
      let x = i[g];
      if (typeof x == "string" && (x = x.trim(), Qf(x))) {
        const S = Xy(x, s.current);
        S !== void 0 && (i[g] = S), g === i.length - 1 && (this.finalKeyframe = x);
      }
    }
    if (this.resolveNoneKeyframes(), !Qy.has(o) || i.length !== 2) return;
    const [u, h] = i, f = O0(u), m = O0(h), y = b0(u), p = b0(h);
    if (y !== p && ua[o]) {
      this.needsMeasurement = true;
      return;
    }
    if (f !== m) if (j0(f) && j0(m)) for (let g = 0; g < i.length; g++) {
      const x = i[g];
      typeof x == "string" && (i[g] = parseFloat(x));
    }
    else ua[o] && (this.needsMeasurement = true);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: i, name: s } = this, o = [];
    for (let u = 0; u < i.length; u++) (i[u] === null || T5(i[u])) && o.push(u);
    o.length && D5(i, o, s);
  }
  measureInitialState() {
    const { element: i, unresolvedKeyframes: s, name: o } = this;
    if (!i || !i.current) return;
    o === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = ua[o](i.measureViewportBox(), window.getComputedStyle(i.current)), s[0] = this.measuredOrigin;
    const u = s[s.length - 1];
    u !== void 0 && i.getValue(o, u).jump(u, false);
  }
  measureEndState() {
    const { element: i, name: s, unresolvedKeyframes: o } = this;
    if (!i || !i.current) return;
    const u = i.getValue(s);
    u && u.jump(this.measuredOrigin, false);
    const h = o.length - 1, f = o[h];
    o[h] = ua[s](i.measureViewportBox(), window.getComputedStyle(i.current)), f !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = f), this.removedTransforms?.length && this.removedTransforms.forEach(([m, y]) => {
      i.getValue(m).set(y);
    }), this.resolveNoneKeyframes();
  }
}
function tg(e, i, s) {
  if (e == null) return [];
  if (e instanceof EventTarget) return [e];
  if (typeof e == "string") {
    const u = document.querySelectorAll(e);
    return u ? Array.from(u) : [];
  }
  return Array.from(e).filter((o) => o != null);
}
const eg = (e, i) => i && typeof e == "number" ? i.transform(e) : e;
function zs(e) {
  return oy(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
}
const { schedule: oh } = xy(queueMicrotask, false), ei = { x: false, y: false };
function ng() {
  return ei.x || ei.y;
}
function O5(e) {
  return e === "x" || e === "y" ? ei[e] ? null : (ei[e] = true, () => {
    ei[e] = false;
  }) : ei.x || ei.y ? null : (ei.x = ei.y = true, () => {
    ei.x = ei.y = false;
  });
}
function ig(e, i) {
  const s = tg(e), o = new AbortController(), u = { passive: true, ...i, signal: o.signal };
  return [s, u, () => o.abort()];
}
function R5(e) {
  return !(e.pointerType === "touch" || ng());
}
function V5(e, i, s = {}) {
  const [o, u, h] = ig(e, s);
  return o.forEach((f) => {
    let m = false, y = false, p;
    const g = () => {
      f.removeEventListener("pointerleave", _);
    }, x = (M) => {
      p && (p(M), p = void 0), g();
    }, S = (M) => {
      m = false, window.removeEventListener("pointerup", S), window.removeEventListener("pointercancel", S), y && (y = false, x(M));
    }, E = () => {
      m = true, window.addEventListener("pointerup", S, u), window.addEventListener("pointercancel", S, u);
    }, _ = (M) => {
      if (M.pointerType !== "touch") {
        if (m) {
          y = true;
          return;
        }
        x(M);
      }
    }, N = (M) => {
      if (!R5(M)) return;
      y = false;
      const R = i(f, M);
      typeof R == "function" && (p = R, f.addEventListener("pointerleave", _, u));
    };
    f.addEventListener("pointerenter", N, u), f.addEventListener("pointerdown", E, u);
  }), h;
}
const ag = (e, i) => i ? e === i ? true : ag(e, i.parentElement) : false, rh = (e) => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== false, L5 = /* @__PURE__ */ new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function B5(e) {
  return L5.has(e.tagName) || e.isContentEditable === true;
}
const U5 = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function H5(e) {
  return U5.has(e.tagName) || e.isContentEditable === true;
}
const sr = /* @__PURE__ */ new WeakSet();
function V0(e) {
  return (i) => {
    i.key === "Enter" && e(i);
  };
}
function Ic(e, i) {
  e.dispatchEvent(new PointerEvent("pointer" + i, { isPrimary: true, bubbles: true }));
}
const k5 = (e, i) => {
  const s = e.currentTarget;
  if (!s) return;
  const o = V0(() => {
    if (sr.has(s)) return;
    Ic(s, "down");
    const u = V0(() => {
      Ic(s, "up");
    }), h = () => Ic(s, "cancel");
    s.addEventListener("keyup", u, i), s.addEventListener("blur", h, i);
  });
  s.addEventListener("keydown", o, i), s.addEventListener("blur", () => s.removeEventListener("keydown", o), i);
};
function L0(e) {
  return rh(e) && !ng();
}
const B0 = /* @__PURE__ */ new WeakSet();
function Y5(e, i, s = {}) {
  const [o, u, h] = ig(e, s), f = (m) => {
    const y = m.currentTarget;
    if (!L0(m) || B0.has(m)) return;
    sr.add(y), s.stopPropagation && B0.add(m);
    const p = i(y, m), g = (E, _) => {
      window.removeEventListener("pointerup", x), window.removeEventListener("pointercancel", S), sr.has(y) && sr.delete(y), L0(E) && typeof p == "function" && p(E, { success: _ });
    }, x = (E) => {
      g(E, y === window || y === document || s.useGlobalTarget || ag(y, E.target));
    }, S = (E) => {
      g(E, false);
    };
    window.addEventListener("pointerup", x, u), window.addEventListener("pointercancel", S, u);
  };
  return o.forEach((m) => {
    (s.useGlobalTarget ? window : m).addEventListener("pointerdown", f, u), zs(m) && (m.addEventListener("focus", (p) => k5(p, u)), !B5(m) && !m.hasAttribute("tabindex") && (m.tabIndex = 0));
  }), h;
}
function uh(e) {
  return oy(e) && "ownerSVGElement" in e;
}
const or = /* @__PURE__ */ new WeakMap();
let rr;
const lg = (e, i, s) => (o, u) => u && u[0] ? u[0][e + "Size"] : uh(o) && "getBBox" in o ? o.getBBox()[i] : o[s], q5 = lg("inline", "width", "offsetWidth"), G5 = lg("block", "height", "offsetHeight");
function X5({ target: e, borderBoxSize: i }) {
  or.get(e)?.forEach((s) => {
    s(e, { get width() {
      return q5(e, i);
    }, get height() {
      return G5(e, i);
    } });
  });
}
function Z5(e) {
  e.forEach(X5);
}
function Q5() {
  typeof ResizeObserver > "u" || (rr = new ResizeObserver(Z5));
}
function K5(e, i) {
  rr || Q5();
  const s = tg(e);
  return s.forEach((o) => {
    let u = or.get(o);
    u || (u = /* @__PURE__ */ new Set(), or.set(o, u)), u.add(i), rr?.observe(o);
  }), () => {
    s.forEach((o) => {
      const u = or.get(o);
      u?.delete(i), u?.size || rr?.unobserve(o);
    });
  };
}
const ur = /* @__PURE__ */ new Set();
let Ml;
function J5() {
  Ml = () => {
    const e = { get width() {
      return window.innerWidth;
    }, get height() {
      return window.innerHeight;
    } };
    ur.forEach((i) => i(e));
  }, window.addEventListener("resize", Ml);
}
function P5(e) {
  return ur.add(e), Ml || J5(), () => {
    ur.delete(e), !ur.size && typeof Ml == "function" && (window.removeEventListener("resize", Ml), Ml = void 0);
  };
}
function Nf(e, i) {
  return typeof e == "function" ? P5(e) : K5(e, i);
}
function sg(e, i) {
  let s;
  const o = () => {
    const { currentTime: u } = i, f = (u === null ? 0 : u.value) / 100;
    s !== f && e(f), s = f;
  };
  return zt.preUpdate(o, true), () => qn(o);
}
function F5(e) {
  return uh(e) && e.tagName === "svg";
}
function W5(...e) {
  const i = !Array.isArray(e[0]), s = i ? 0 : -1, o = e[0 + s], u = e[1 + s], h = e[2 + s], f = e[3 + s], m = Wf(u, h, f);
  return i ? m(o) : m;
}
const $5 = [...Wy, be, ii], I5 = (e) => $5.find(Fy(e)), U0 = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }), jl = () => ({ x: U0(), y: U0() }), H0 = () => ({ min: 0, max: 0 }), Ee = () => ({ x: H0(), y: H0() }), tS = /* @__PURE__ */ new WeakMap();
function Nr(e) {
  return e !== null && typeof e == "object" && typeof e.start == "function";
}
function Vs(e) {
  return typeof e == "string" || Array.isArray(e);
}
const ch = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"], fh = ["initial", ...ch];
function zr(e) {
  return Nr(e.animate) || fh.some((i) => Vs(e[i]));
}
function og(e) {
  return !!(zr(e) || e.variants);
}
function eS(e, i, s) {
  for (const o in i) {
    const u = i[o], h = s[o];
    if (Ae(u)) e.addValue(o, u);
    else if (Ae(h)) e.addValue(o, ni(u, { owner: e }));
    else if (h !== u) if (e.hasValue(o)) {
      const f = e.getValue(o);
      f.liveStyle === true ? f.jump(u) : f.hasAnimated || f.set(u);
    } else {
      const f = e.getStaticValue(o);
      e.addValue(o, ni(f !== void 0 ? f : u, { owner: e }));
    }
  }
  for (const o in s) i[o] === void 0 && e.removeValue(o);
  return i;
}
const zf = { current: null }, rg = { current: false }, nS = typeof window < "u";
function iS() {
  if (rg.current = true, !!nS) if (window.matchMedia) {
    const e = window.matchMedia("(prefers-reduced-motion)"), i = () => zf.current = e.matches;
    e.addEventListener("change", i), i();
  } else zf.current = false;
}
const k0 = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"];
let br = {};
function ug(e) {
  br = e;
}
function aS() {
  return br;
}
class lS {
  scrapeMotionValuesFromProps(i, s, o) {
    return {};
  }
  constructor({ parent: i, props: s, presenceContext: o, reducedMotionConfig: u, skipAnimations: h, blockInitialAnimation: f, visualState: m }, y = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = false, this.isControllingVariants = false, this.shouldReduceMotion = null, this.shouldSkipAnimations = false, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = If, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = false, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const E = Ie.now();
      this.renderScheduledAt < E && (this.renderScheduledAt = E, zt.render(this.render, false, true));
    };
    const { latestValues: p, renderState: g } = m;
    this.latestValues = p, this.baseTarget = { ...p }, this.initialValues = s.initial ? { ...p } : {}, this.renderState = g, this.parent = i, this.props = s, this.presenceContext = o, this.depth = i ? i.depth + 1 : 0, this.reducedMotionConfig = u, this.skipAnimationsConfig = h, this.options = y, this.blockInitialAnimation = !!f, this.isControllingVariants = zr(s), this.isVariantNode = og(s), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(i && i.current);
    const { willChange: x, ...S } = this.scrapeMotionValuesFromProps(s, {}, this);
    for (const E in S) {
      const _ = S[E];
      p[E] !== void 0 && Ae(_) && _.set(p[E]);
    }
  }
  mount(i) {
    if (this.hasBeenMounted) for (const s in this.initialValues) this.values.get(s)?.jump(this.initialValues[s]), this.latestValues[s] = this.initialValues[s];
    this.current = i, tS.set(i, this), this.projection && !this.projection.instance && this.projection.mount(i), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((s, o) => this.bindToMotionValue(o, s)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = false : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = true : (rg.current || iS(), this.shouldReduceMotion = zf.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? false, this.parent?.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = true;
  }
  unmount() {
    this.projection && this.projection.unmount(), qn(this.notifyUpdate), qn(this.render), this.valueSubscriptions.forEach((i) => i()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent?.removeChild(this);
    for (const i in this.events) this.events[i].clear();
    for (const i in this.features) {
      const s = this.features[i];
      s && (s.unmount(), s.isMounted = false);
    }
    this.current = null;
  }
  addChild(i) {
    this.children.add(i), this.enteringChildren ?? (this.enteringChildren = /* @__PURE__ */ new Set()), this.enteringChildren.add(i);
  }
  removeChild(i) {
    this.children.delete(i), this.enteringChildren && this.enteringChildren.delete(i);
  }
  bindToMotionValue(i, s) {
    if (this.valueSubscriptions.has(i) && this.valueSubscriptions.get(i)(), s.accelerate && qy.has(i) && this.current instanceof HTMLElement) {
      const { factory: f, keyframes: m, times: y, ease: p, duration: g } = s.accelerate, x = new ky({ element: this.current, name: i, keyframes: m, times: y, ease: p, duration: Mn(g) }), S = f(x);
      this.valueSubscriptions.set(i, () => {
        S(), x.cancel();
      });
      return;
    }
    const o = Rl.has(i);
    o && this.onBindTransform && this.onBindTransform();
    const u = s.on("change", (f) => {
      this.latestValues[i] = f, this.props.onUpdate && zt.preRender(this.notifyUpdate), o && this.projection && (this.projection.isTransformDirty = true), this.scheduleRender();
    });
    let h;
    typeof window < "u" && window.MotionCheckAppearSync && (h = window.MotionCheckAppearSync(this, i, s)), this.valueSubscriptions.set(i, () => {
      u(), h && h(), s.owner && s.stop();
    });
  }
  sortNodePosition(i) {
    return !this.current || !this.sortInstanceNodePosition || this.type !== i.type ? 0 : this.sortInstanceNodePosition(this.current, i.current);
  }
  updateFeatures() {
    let i = "animation";
    for (i in br) {
      const s = br[i];
      if (!s) continue;
      const { isEnabled: o, Feature: u } = s;
      if (!this.features[i] && u && o(this.props) && (this.features[i] = new u(this)), this.features[i]) {
        const h = this.features[i];
        h.isMounted ? h.update() : (h.mount(), h.isMounted = true);
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  measureViewportBox() {
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Ee();
  }
  getStaticValue(i) {
    return this.latestValues[i];
  }
  setStaticValue(i, s) {
    this.latestValues[i] = s;
  }
  update(i, s) {
    (i.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = i, this.prevPresenceContext = this.presenceContext, this.presenceContext = s;
    for (let o = 0; o < k0.length; o++) {
      const u = k0[o];
      this.propEventSubscriptions[u] && (this.propEventSubscriptions[u](), delete this.propEventSubscriptions[u]);
      const h = "on" + u, f = i[h];
      f && (this.propEventSubscriptions[u] = this.on(u, f));
    }
    this.prevMotionValues = eS(this, this.scrapeMotionValuesFromProps(i, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
  }
  getProps() {
    return this.props;
  }
  getVariant(i) {
    return this.props.variants ? this.props.variants[i] : void 0;
  }
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0;
  }
  addVariantChild(i) {
    const s = this.getClosestVariantNode();
    if (s) return s.variantChildren && s.variantChildren.add(i), () => s.variantChildren.delete(i);
  }
  addValue(i, s) {
    const o = this.values.get(i);
    s !== o && (o && this.removeValue(i), this.bindToMotionValue(i, s), this.values.set(i, s), this.latestValues[i] = s.get());
  }
  removeValue(i) {
    this.values.delete(i);
    const s = this.valueSubscriptions.get(i);
    s && (s(), this.valueSubscriptions.delete(i)), delete this.latestValues[i], this.removeValueFromRenderState(i, this.renderState);
  }
  hasValue(i) {
    return this.values.has(i);
  }
  getValue(i, s) {
    if (this.props.values && this.props.values[i]) return this.props.values[i];
    let o = this.values.get(i);
    return o === void 0 && s !== void 0 && (o = ni(s === null ? void 0 : s, { owner: this }), this.addValue(i, o)), o;
  }
  readValue(i, s) {
    let o = this.latestValues[i] !== void 0 || !this.current ? this.latestValues[i] : this.getBaseTargetFromProps(this.props, i) ?? this.readValueFromInstance(this.current, i, this.options);
    return o != null && (typeof o == "string" && (sy(o) || ry(o)) ? o = parseFloat(o) : !I5(o) && ii.test(s) && (o = Iy(i, s)), this.setBaseTarget(i, Ae(o) ? o.get() : o)), Ae(o) ? o.get() : o;
  }
  setBaseTarget(i, s) {
    this.baseTarget[i] = s;
  }
  getBaseTarget(i) {
    const { initial: s } = this.props;
    let o;
    if (typeof s == "string" || typeof s == "object") {
      const h = ah(this.props, s, this.presenceContext?.custom);
      h && (o = h[i]);
    }
    if (s && o !== void 0) return o;
    const u = this.getBaseTargetFromProps(this.props, i);
    return u !== void 0 && !Ae(u) ? u : this.initialValues[i] !== void 0 && o === void 0 ? void 0 : this.baseTarget[i];
  }
  on(i, s) {
    return this.events[i] || (this.events[i] = new qf()), this.events[i].add(s);
  }
  notify(i, ...s) {
    this.events[i] && this.events[i].notify(...s);
  }
  scheduleRenderMicrotask() {
    oh.render(this.render);
  }
}
class cg extends lS {
  constructor() {
    super(...arguments), this.KeyframeResolver = C5;
  }
  sortInstanceNodePosition(i, s) {
    return i.compareDocumentPosition(s) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(i, s) {
    const o = i.style;
    return o ? o[s] : void 0;
  }
  removeValueFromRenderState(i, { vars: s, style: o }) {
    delete s[i], delete o[i];
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: i } = this.props;
    Ae(i) && (this.childSubscription = i.on("change", (s) => {
      this.current && (this.current.textContent = `${s}`);
    }));
  }
}
class ma {
  constructor(i) {
    this.isMounted = false, this.node = i;
  }
  update() {
  }
}
function fg({ top: e, left: i, right: s, bottom: o }) {
  return { x: { min: i, max: s }, y: { min: e, max: o } };
}
function sS({ x: e, y: i }) {
  return { top: i.min, right: e.max, bottom: i.max, left: e.min };
}
function oS(e, i) {
  if (!i) return e;
  const s = i({ x: e.left, y: e.top }), o = i({ x: e.right, y: e.bottom });
  return { top: s.y, left: s.x, bottom: o.y, right: o.x };
}
function tf(e) {
  return e === void 0 || e === 1;
}
function Df({ scale: e, scaleX: i, scaleY: s }) {
  return !tf(e) || !tf(i) || !tf(s);
}
function Ra(e) {
  return Df(e) || hg(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY;
}
function hg(e) {
  return Y0(e.x) || Y0(e.y);
}
function Y0(e) {
  return e && e !== "0%";
}
function xr(e, i, s) {
  const o = e - s, u = i * o;
  return s + u;
}
function q0(e, i, s, o, u) {
  return u !== void 0 && (e = xr(e, u, o)), xr(e, s, o) + i;
}
function Cf(e, i = 0, s = 1, o, u) {
  e.min = q0(e.min, i, s, o, u), e.max = q0(e.max, i, s, o, u);
}
function dg(e, { x: i, y: s }) {
  Cf(e.x, i.translate, i.scale, i.originPoint), Cf(e.y, s.translate, s.scale, s.originPoint);
}
const G0 = 0.999999999999, X0 = 1.0000000000001;
function rS(e, i, s, o = false) {
  const u = s.length;
  if (!u) return;
  i.x = i.y = 1;
  let h, f;
  for (let m = 0; m < u; m++) {
    h = s[m], f = h.projectionDelta;
    const { visualElement: y } = h.options;
    y && y.props.style && y.props.style.display === "contents" || (o && h.options.layoutScroll && h.scroll && h !== h.root && (hi(e.x, -h.scroll.offset.x), hi(e.y, -h.scroll.offset.y)), f && (i.x *= f.x.scale, i.y *= f.y.scale, dg(e, f)), o && Ra(h.latestValues) && cr(e, h.latestValues, h.layout?.layoutBox));
  }
  i.x < X0 && i.x > G0 && (i.x = 1), i.y < X0 && i.y > G0 && (i.y = 1);
}
function hi(e, i) {
  e.min += i, e.max += i;
}
function Z0(e, i, s, o, u = 0.5) {
  const h = te(e.min, e.max, u);
  Cf(e, i, s, h, o);
}
function Q0(e, i) {
  return typeof e == "string" ? parseFloat(e) / 100 * (i.max - i.min) : e;
}
function cr(e, i, s) {
  const o = s ?? e;
  Z0(e.x, Q0(i.x, o.x), i.scaleX, i.scale, i.originX), Z0(e.y, Q0(i.y, o.y), i.scaleY, i.scale, i.originY);
}
function mg(e, i) {
  return fg(oS(e.getBoundingClientRect(), i));
}
function uS(e, i, s) {
  const o = mg(e, s), { scroll: u } = i;
  return u && (hi(o.x, u.offset.x), hi(o.y, u.offset.y)), o;
}
const cS = { x: "translateX", y: "translateY", z: "translateZ", transformPerspective: "perspective" }, fS = Ol.length;
function hS(e, i, s) {
  let o = "", u = true;
  for (let h = 0; h < fS; h++) {
    const f = Ol[h], m = e[f];
    if (m === void 0) continue;
    let y = true;
    if (typeof m == "number") y = m === (f.startsWith("scale") ? 1 : 0);
    else {
      const p = parseFloat(m);
      y = f.startsWith("scale") ? p === 1 : p === 0;
    }
    if (!y || s) {
      const p = eg(m, sh[f]);
      if (!y) {
        u = false;
        const g = cS[f] || f;
        o += `${g}(${p}) `;
      }
      s && (i[f] = p);
    }
  }
  return o = o.trim(), s ? o = s(i, u ? "" : o) : u && (o = "none"), o;
}
function hh(e, i, s) {
  const { style: o, vars: u, transformOrigin: h } = e;
  let f = false, m = false;
  for (const y in i) {
    const p = i[y];
    if (Rl.has(y)) {
      f = true;
      continue;
    } else if (wy(y)) {
      u[y] = p;
      continue;
    } else {
      const g = eg(p, sh[y]);
      y.startsWith("origin") ? (m = true, h[y] = g) : o[y] = g;
    }
  }
  if (i.transform || (f || s ? o.transform = hS(i, e.transform, s) : o.transform && (o.transform = "none")), m) {
    const { originX: y = "50%", originY: p = "50%", originZ: g = 0 } = h;
    o.transformOrigin = `${y} ${p} ${g}`;
  }
}
function pg(e, { style: i, vars: s }, o, u) {
  const h = e.style;
  let f;
  for (f in i) h[f] = i[f];
  u?.applyProjectionStyles(h, o);
  for (f in s) h.setProperty(f, s[f]);
}
function K0(e, i) {
  return i.max === i.min ? 0 : e / (i.max - i.min) * 100;
}
const Es = { correct: (e, i) => {
  if (!i.target) return e;
  if (typeof e == "string") if (rt.test(e)) e = parseFloat(e);
  else return e;
  const s = K0(e, i.target.x), o = K0(e, i.target.y);
  return `${s}% ${o}%`;
} }, dS = { correct: (e, { treeScale: i, projectionDelta: s }) => {
  const o = e, u = ii.parse(e);
  if (u.length > 5) return o;
  const h = ii.createTransformer(e), f = typeof u[0] != "number" ? 1 : 0, m = s.x.scale * i.x, y = s.y.scale * i.y;
  u[0 + f] /= m, u[1 + f] /= y;
  const p = te(m, y, 0.5);
  return typeof u[2 + f] == "number" && (u[2 + f] /= p), typeof u[3 + f] == "number" && (u[3 + f] /= p), h(u);
} }, Of = { borderRadius: { ...Es, applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"] }, borderTopLeftRadius: Es, borderTopRightRadius: Es, borderBottomLeftRadius: Es, borderBottomRightRadius: Es, boxShadow: dS };
function yg(e, { layout: i, layoutId: s }) {
  return Rl.has(e) || e.startsWith("origin") || (i || s !== void 0) && (!!Of[e] || e === "opacity");
}
function dh(e, i, s) {
  const o = e.style, u = i?.style, h = {};
  if (!o) return h;
  for (const f in o) (Ae(o[f]) || u && Ae(u[f]) || yg(f, e) || s?.getValue(f)?.liveStyle !== void 0) && (h[f] = o[f]);
  return h;
}
function mS(e) {
  return window.getComputedStyle(e);
}
class pS extends cg {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = pg;
  }
  readValueFromInstance(i, s) {
    if (Rl.has(s)) return this.projection?.isProjecting ? vf(s) : Vx(i, s);
    {
      const o = mS(i), u = (wy(s) ? o.getPropertyValue(s) : o[s]) || 0;
      return typeof u == "string" ? u.trim() : u;
    }
  }
  measureInstanceViewportBox(i, { transformPagePoint: s }) {
    return mg(i, s);
  }
  build(i, s, o) {
    hh(i, s, o.transformTemplate);
  }
  scrapeMotionValuesFromProps(i, s, o) {
    return dh(i, s, o);
  }
}
const yS = { offset: "stroke-dashoffset", array: "stroke-dasharray" }, gS = { offset: "strokeDashoffset", array: "strokeDasharray" };
function vS(e, i, s = 1, o = 0, u = true) {
  e.pathLength = 1;
  const h = u ? yS : gS;
  e[h.offset] = `${-o}`, e[h.array] = `${i} ${s}`;
}
const bS = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
function gg(e, { attrX: i, attrY: s, attrScale: o, pathLength: u, pathSpacing: h = 1, pathOffset: f = 0, ...m }, y, p, g) {
  if (hh(e, m, p), y) {
    e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
    return;
  }
  e.attrs = e.style, e.style = {};
  const { attrs: x, style: S } = e;
  x.transform && (S.transform = x.transform, delete x.transform), (S.transform || x.transformOrigin) && (S.transformOrigin = x.transformOrigin ?? "50% 50%", delete x.transformOrigin), S.transform && (S.transformBox = g?.transformBox ?? "fill-box", delete x.transformBox);
  for (const E of bS) x[E] !== void 0 && (S[E] = x[E], delete x[E]);
  i !== void 0 && (x.x = i), s !== void 0 && (x.y = s), o !== void 0 && (x.scale = o), u !== void 0 && vS(x, u, h, f, false);
}
const vg = /* @__PURE__ */ new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]), bg = (e) => typeof e == "string" && e.toLowerCase() === "svg";
function xS(e, i, s, o) {
  pg(e, i, void 0, o);
  for (const u in i.attrs) e.setAttribute(vg.has(u) ? u : lh(u), i.attrs[u]);
}
function xg(e, i, s) {
  const o = dh(e, i, s);
  for (const u in e) if (Ae(e[u]) || Ae(i[u])) {
    const h = Ol.indexOf(u) !== -1 ? "attr" + u.charAt(0).toUpperCase() + u.substring(1) : u;
    o[h] = e[u];
  }
  return o;
}
class SS extends cg {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = false, this.measureInstanceViewportBox = Ee;
  }
  getBaseTargetFromProps(i, s) {
    return i[s];
  }
  readValueFromInstance(i, s) {
    if (Rl.has(s)) {
      const o = $y(s);
      return o && o.default || 0;
    }
    return s = vg.has(s) ? s : lh(s), i.getAttribute(s);
  }
  scrapeMotionValuesFromProps(i, s, o) {
    return xg(i, s, o);
  }
  build(i, s, o) {
    gg(i, s, this.isSVGTag, o.transformTemplate, o.style);
  }
  renderInstance(i, s, o, u) {
    xS(i, s, o, u);
  }
  mount(i) {
    this.isSVGTag = bg(i.tagName), super.mount(i);
  }
}
const wS = fh.length;
function Sg(e) {
  if (!e) return;
  if (!e.isControllingVariants) {
    const s = e.parent ? Sg(e.parent) || {} : {};
    return e.props.initial !== void 0 && (s.initial = e.props.initial), s;
  }
  const i = {};
  for (let s = 0; s < wS; s++) {
    const o = fh[s], u = e.props[o];
    (Vs(u) || u === false) && (i[o] = u);
  }
  return i;
}
function wg(e, i) {
  if (!Array.isArray(i)) return false;
  const s = i.length;
  if (s !== e.length) return false;
  for (let o = 0; o < s; o++) if (i[o] !== e[o]) return false;
  return true;
}
const TS = [...ch].reverse(), ES = ch.length;
function AS(e) {
  return (i) => Promise.all(i.map(({ animation: s, options: o }) => S5(e, s, o)));
}
function _S(e) {
  let i = AS(e), s = J0(), o = true, u = false;
  const h = (p) => (g, x) => {
    const S = Ua(e, x, p === "exit" ? e.presenceContext?.custom : void 0);
    if (S) {
      const { transition: E, transitionEnd: _, ...N } = S;
      g = { ...g, ...N, ..._ };
    }
    return g;
  };
  function f(p) {
    i = p(e);
  }
  function m(p) {
    const { props: g } = e, x = Sg(e.parent) || {}, S = [], E = /* @__PURE__ */ new Set();
    let _ = {}, N = 1 / 0;
    for (let R = 0; R < ES; R++) {
      const U = TS[R], B = s[U], k = g[U] !== void 0 ? g[U] : x[U], Q = Vs(k), tt = U === p ? B.isActive : null;
      tt === false && (N = R);
      let J = k === x[U] && k !== g[U] && Q;
      if (J && (o || u) && e.manuallyAnimateOnMount && (J = false), B.protectedKeys = { ..._ }, !B.isActive && tt === null || !k && !B.prevProp || Nr(k) || typeof k == "boolean") continue;
      if (U === "exit" && B.isActive && tt !== true) {
        B.prevResolvedValues && (_ = { ..._, ...B.prevResolvedValues });
        continue;
      }
      const P = MS(B.prevProp, k);
      let I = P || U === p && B.isActive && !J && Q || R > N && Q, F = false;
      const nt = Array.isArray(k) ? k : [k];
      let ut = nt.reduce(h(U), {});
      tt === false && (ut = {});
      const { prevResolvedValues: mt = {} } = B, gt = { ...mt, ...ut }, yt = ($) => {
        I = true, E.has($) && (F = true, E.delete($)), B.needsAnimating[$] = true;
        const lt = e.getValue($);
        lt && (lt.liveStyle = false);
      };
      for (const $ in gt) {
        const lt = ut[$], ct = mt[$];
        if (_.hasOwnProperty($)) continue;
        let w = false;
        Ef(lt) && Ef(ct) ? w = !wg(lt, ct) : w = lt !== ct, w ? lt != null ? yt($) : E.add($) : lt !== void 0 && E.has($) ? yt($) : B.protectedKeys[$] = true;
      }
      B.prevProp = k, B.prevResolvedValues = ut, B.isActive && (_ = { ..._, ...ut }), (o || u) && e.blockInitialAnimation && (I = false);
      const z = J && P;
      I && (!z || F) && S.push(...nt.map(($) => {
        const lt = { type: U };
        if (typeof $ == "string" && (o || u) && !z && e.manuallyAnimateOnMount && e.parent) {
          const { parent: ct } = e, w = Ua(ct, $);
          if (ct.enteringChildren && w) {
            const { delayChildren: C } = w.transition || {};
            lt.delay = Gy(ct.enteringChildren, e, C);
          }
        }
        return { animation: $, options: lt };
      }));
    }
    if (E.size) {
      const R = {};
      if (typeof g.initial != "boolean") {
        const U = Ua(e, Array.isArray(g.initial) ? g.initial[0] : g.initial);
        U && U.transition && (R.transition = U.transition);
      }
      E.forEach((U) => {
        const B = e.getBaseTarget(U), k = e.getValue(U);
        k && (k.liveStyle = true), R[U] = B ?? null;
      }), S.push({ animation: R });
    }
    let M = !!S.length;
    return o && (g.initial === false || g.initial === g.animate) && !e.manuallyAnimateOnMount && (M = false), o = false, u = false, M ? i(S) : Promise.resolve();
  }
  function y(p, g) {
    if (s[p].isActive === g) return Promise.resolve();
    e.variantChildren?.forEach((S) => S.animationState?.setActive(p, g)), s[p].isActive = g;
    const x = m(p);
    for (const S in s) s[S].protectedKeys = {};
    return x;
  }
  return { animateChanges: m, setActive: y, setAnimateFunction: f, getState: () => s, reset: () => {
    s = J0(), u = true;
  } };
}
function MS(e, i) {
  return typeof i == "string" ? i !== e : Array.isArray(i) ? !wg(i, e) : false;
}
function Oa(e = false) {
  return { isActive: e, protectedKeys: {}, needsAnimating: {}, prevResolvedValues: {} };
}
function J0() {
  return { animate: Oa(true), whileInView: Oa(), whileHover: Oa(), whileTap: Oa(), whileDrag: Oa(), whileFocus: Oa(), exit: Oa() };
}
function Rf(e, i) {
  e.min = i.min, e.max = i.max;
}
function ti(e, i) {
  Rf(e.x, i.x), Rf(e.y, i.y);
}
function P0(e, i) {
  e.translate = i.translate, e.scale = i.scale, e.originPoint = i.originPoint, e.origin = i.origin;
}
const Tg = 1e-4, jS = 1 - Tg, NS = 1 + Tg, Eg = 0.01, zS = 0 - Eg, DS = 0 + Eg;
function tn(e) {
  return e.max - e.min;
}
function CS(e, i, s) {
  return Math.abs(e - i) <= s;
}
function F0(e, i, s, o = 0.5) {
  e.origin = o, e.originPoint = te(i.min, i.max, e.origin), e.scale = tn(s) / tn(i), e.translate = te(s.min, s.max, e.origin) - e.originPoint, (e.scale >= jS && e.scale <= NS || isNaN(e.scale)) && (e.scale = 1), (e.translate >= zS && e.translate <= DS || isNaN(e.translate)) && (e.translate = 0);
}
function Ds(e, i, s, o) {
  F0(e.x, i.x, s.x, o ? o.originX : void 0), F0(e.y, i.y, s.y, o ? o.originY : void 0);
}
function W0(e, i, s, o = 0) {
  const u = o ? te(s.min, s.max, o) : s.min;
  e.min = u + i.min, e.max = e.min + tn(i);
}
function OS(e, i, s, o) {
  W0(e.x, i.x, s.x, o?.x), W0(e.y, i.y, s.y, o?.y);
}
function $0(e, i, s, o = 0) {
  const u = o ? te(s.min, s.max, o) : s.min;
  e.min = i.min - u, e.max = e.min + tn(i);
}
function Sr(e, i, s, o) {
  $0(e.x, i.x, s.x, o?.x), $0(e.y, i.y, s.y, o?.y);
}
function I0(e, i, s, o, u) {
  return e -= i, e = xr(e, 1 / s, o), u !== void 0 && (e = xr(e, 1 / u, o)), e;
}
function RS(e, i = 0, s = 1, o = 0.5, u, h = e, f = e) {
  if (di.test(i) && (i = parseFloat(i), i = te(f.min, f.max, i / 100) - f.min), typeof i != "number") return;
  let m = te(h.min, h.max, o);
  e === h && (m -= i), e.min = I0(e.min, i, s, m, u), e.max = I0(e.max, i, s, m, u);
}
function t1(e, i, [s, o, u], h, f) {
  RS(e, i[s], i[o], i[u], i.scale, h, f);
}
const VS = ["x", "scaleX", "originX"], LS = ["y", "scaleY", "originY"];
function e1(e, i, s, o) {
  t1(e.x, i, VS, s ? s.x : void 0, o ? o.x : void 0), t1(e.y, i, LS, s ? s.y : void 0, o ? o.y : void 0);
}
function n1(e) {
  return e.translate === 0 && e.scale === 1;
}
function Ag(e) {
  return n1(e.x) && n1(e.y);
}
function i1(e, i) {
  return e.min === i.min && e.max === i.max;
}
function BS(e, i) {
  return i1(e.x, i.x) && i1(e.y, i.y);
}
function a1(e, i) {
  return Math.round(e.min) === Math.round(i.min) && Math.round(e.max) === Math.round(i.max);
}
function _g(e, i) {
  return a1(e.x, i.x) && a1(e.y, i.y);
}
function l1(e) {
  return tn(e.x) / tn(e.y);
}
function s1(e, i) {
  return e.translate === i.translate && e.scale === i.scale && e.originPoint === i.originPoint;
}
function fi(e) {
  return [e("x"), e("y")];
}
function US(e, i, s) {
  let o = "";
  const u = e.x.translate / i.x, h = e.y.translate / i.y, f = s?.z || 0;
  if ((u || h || f) && (o = `translate3d(${u}px, ${h}px, ${f}px) `), (i.x !== 1 || i.y !== 1) && (o += `scale(${1 / i.x}, ${1 / i.y}) `), s) {
    const { transformPerspective: p, rotate: g, rotateX: x, rotateY: S, skewX: E, skewY: _ } = s;
    p && (o = `perspective(${p}px) ${o}`), g && (o += `rotate(${g}deg) `), x && (o += `rotateX(${x}deg) `), S && (o += `rotateY(${S}deg) `), E && (o += `skewX(${E}deg) `), _ && (o += `skewY(${_}deg) `);
  }
  const m = e.x.scale * i.x, y = e.y.scale * i.y;
  return (m !== 1 || y !== 1) && (o += `scale(${m}, ${y})`), o || "none";
}
const Mg = ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"], HS = Mg.length, o1 = (e) => typeof e == "string" ? parseFloat(e) : e, r1 = (e) => typeof e == "number" || rt.test(e);
function kS(e, i, s, o, u, h) {
  u ? (e.opacity = te(0, s.opacity ?? 1, YS(o)), e.opacityExit = te(i.opacity ?? 1, 0, qS(o))) : h && (e.opacity = te(i.opacity ?? 1, s.opacity ?? 1, o));
  for (let f = 0; f < HS; f++) {
    const m = Mg[f];
    let y = u1(i, m), p = u1(s, m);
    if (y === void 0 && p === void 0) continue;
    y || (y = 0), p || (p = 0), y === 0 || p === 0 || r1(y) === r1(p) ? (e[m] = Math.max(te(o1(y), o1(p), o), 0), (di.test(p) || di.test(y)) && (e[m] += "%")) : e[m] = p;
  }
  (i.rotate || s.rotate) && (e.rotate = te(i.rotate || 0, s.rotate || 0, o));
}
function u1(e, i) {
  return e[i] !== void 0 ? e[i] : e.borderRadius;
}
const YS = jg(0, 0.5, yy), qS = jg(0.5, 0.95, fn);
function jg(e, i, s) {
  return (o) => o < e ? 0 : o > i ? 1 : s(Nl(e, i, o));
}
function GS(e, i, s) {
  const o = Ae(e) ? e : ni(e);
  return o.start(ih("", o, i, s)), o.animation;
}
function Ls(e, i, s, o = { passive: true }) {
  return e.addEventListener(i, s, o), () => e.removeEventListener(i, s);
}
const XS = (e, i) => e.depth - i.depth;
class ZS {
  constructor() {
    this.children = [], this.isDirty = false;
  }
  add(i) {
    Yf(this.children, i), this.isDirty = true;
  }
  remove(i) {
    mr(this.children, i), this.isDirty = true;
  }
  forEach(i) {
    this.isDirty && this.children.sort(XS), this.isDirty = false, this.children.forEach(i);
  }
}
function QS(e, i) {
  const s = Ie.now(), o = ({ timestamp: u }) => {
    const h = u - s;
    h >= i && (qn(o), e(h - i));
  };
  return zt.setup(o, true), () => qn(o);
}
function fr(e) {
  return Ae(e) ? e.get() : e;
}
class KS {
  constructor() {
    this.members = [];
  }
  add(i) {
    Yf(this.members, i);
    for (let s = this.members.length - 1; s >= 0; s--) {
      const o = this.members[s];
      if (o === i || o === this.lead || o === this.prevLead) continue;
      const u = o.instance;
      (!u || u.isConnected === false) && !o.snapshot && (mr(this.members, o), o.unmount());
    }
    i.scheduleRender();
  }
  remove(i) {
    if (mr(this.members, i), i === this.prevLead && (this.prevLead = void 0), i === this.lead) {
      const s = this.members[this.members.length - 1];
      s && this.promote(s);
    }
  }
  relegate(i) {
    for (let s = this.members.indexOf(i) - 1; s >= 0; s--) {
      const o = this.members[s];
      if (o.isPresent !== false && o.instance?.isConnected !== false) return this.promote(o), true;
    }
    return false;
  }
  promote(i, s) {
    const o = this.lead;
    if (i !== o && (this.prevLead = o, this.lead = i, i.show(), o)) {
      o.updateSnapshot(), i.scheduleRender();
      const { layoutDependency: u } = o.options, { layoutDependency: h } = i.options;
      (u === void 0 || u !== h) && (i.resumeFrom = o, s && (o.preserveOpacity = true), o.snapshot && (i.snapshot = o.snapshot, i.snapshot.latestValues = o.animationValues || o.latestValues), i.root?.isUpdating && (i.isLayoutDirty = true)), i.options.crossfade === false && o.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((i) => {
      i.options.onExitComplete?.(), i.resumingFrom?.options.onExitComplete?.();
    });
  }
  scheduleRender() {
    this.members.forEach((i) => i.instance && i.scheduleRender(false));
  }
  removeLeadSnapshot() {
    this.lead?.snapshot && (this.lead.snapshot = void 0);
  }
}
const hr = { hasAnimatedSinceResize: true, hasEverUpdated: false }, ef = ["", "X", "Y", "Z"], JS = 1e3;
let PS = 0;
function nf(e, i, s, o) {
  const { latestValues: u } = i;
  u[e] && (s[e] = u[e], i.setStaticValue(e, 0), o && (o[e] = 0));
}
function Ng(e) {
  if (e.hasCheckedOptimisedAppear = true, e.root === e) return;
  const { visualElement: i } = e.options;
  if (!i) return;
  const s = Jy(i);
  if (window.MotionHasOptimisedAnimation(s, "transform")) {
    const { layout: u, layoutId: h } = e.options;
    window.MotionCancelOptimisedAnimation(s, "transform", zt, !(u || h));
  }
  const { parent: o } = e;
  o && !o.hasCheckedOptimisedAppear && Ng(o);
}
function zg({ attachResizeListener: e, defaultParent: i, measureScroll: s, checkIsScrollRoot: o, resetTransform: u }) {
  return class {
    constructor(f = {}, m = i?.()) {
      this.id = PS++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = false, this.isAnimationBlocked = false, this.isLayoutDirty = false, this.isProjectionDirty = false, this.isSharedProjectionDirty = false, this.isTransformDirty = false, this.updateManuallyBlocked = false, this.updateBlockedByResize = false, this.isUpdating = false, this.isSVG = false, this.needsReset = false, this.shouldResetTransform = false, this.hasCheckedOptimisedAppear = false, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = false, this.layoutVersion = 0, this.updateScheduled = false, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = false, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = false, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = false, this.nodes.forEach($S), this.nodes.forEach(aw), this.nodes.forEach(lw), this.nodes.forEach(IS);
      }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = false, this.isVisible = true, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = f, this.root = m ? m.root || m : this, this.path = m ? [...m.path, m] : [], this.parent = m, this.depth = m ? m.depth + 1 : 0;
      for (let y = 0; y < this.path.length; y++) this.path[y].shouldResetTransform = true;
      this.root === this && (this.nodes = new ZS());
    }
    addEventListener(f, m) {
      return this.eventHandlers.has(f) || this.eventHandlers.set(f, new qf()), this.eventHandlers.get(f).add(m);
    }
    notifyListeners(f, ...m) {
      const y = this.eventHandlers.get(f);
      y && y.notify(...m);
    }
    hasListeners(f) {
      return this.eventHandlers.has(f);
    }
    mount(f) {
      if (this.instance) return;
      this.isSVG = uh(f) && !F5(f), this.instance = f;
      const { layoutId: m, layout: y, visualElement: p } = this.options;
      if (p && !p.current && p.mount(f), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (y || m) && (this.isLayoutDirty = true), e) {
        let g, x = 0;
        const S = () => this.root.updateBlockedByResize = false;
        zt.read(() => {
          x = window.innerWidth;
        }), e(f, () => {
          const E = window.innerWidth;
          E !== x && (x = E, this.root.updateBlockedByResize = true, g && g(), g = QS(S, 250), hr.hasAnimatedSinceResize && (hr.hasAnimatedSinceResize = false, this.nodes.forEach(h1)));
        });
      }
      m && this.root.registerSharedNode(m, this), this.options.animate !== false && p && (m || y) && this.addEventListener("didUpdate", ({ delta: g, hasLayoutChanged: x, hasRelativeLayoutChanged: S, layout: E }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const _ = this.options.transition || p.getDefaultTransition() || cw, { onLayoutAnimationStart: N, onLayoutAnimationComplete: M } = p.getProps(), R = !this.targetLayout || !_g(this.targetLayout, E), U = !x && S;
        if (this.options.layoutRoot || this.resumeFrom || U || x && (R || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const B = { ...nh(_, "layout"), onPlay: N, onComplete: M };
          (p.shouldReduceMotion || this.options.layoutRoot) && (B.delay = 0, B.type = false), this.startAnimation(B), this.setAnimationOrigin(g, U);
        } else x || h1(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = E;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const f = this.getStack();
      f && f.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), qn(this.updateProjection);
    }
    blockUpdate() {
      this.updateManuallyBlocked = true;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = false;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || false;
    }
    startUpdate() {
      this.isUpdateBlocked() || (this.isUpdating = true, this.nodes && this.nodes.forEach(sw), this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: f } = this.options;
      return f && f.getProps().transformTemplate;
    }
    willUpdate(f = true) {
      if (this.root.hasTreeAnimated = true, this.root.isUpdateBlocked()) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && Ng(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty) return;
      this.isLayoutDirty = true;
      for (let g = 0; g < this.path.length; g++) {
        const x = this.path[g];
        x.shouldResetTransform = true, (typeof x.latestValues.x == "string" || typeof x.latestValues.y == "string") && (x.isLayoutDirty = true), x.updateScroll("snapshot"), x.options.layoutRoot && x.willUpdate(false);
      }
      const { layoutId: m, layout: y } = this.options;
      if (m === void 0 && !y) return;
      const p = this.getTransformTemplate();
      this.prevTransformTemplateValue = p ? p(this.latestValues, "") : void 0, this.updateSnapshot(), f && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = false, this.isUpdateBlocked()) {
        const y = this.updateBlockedByResize;
        this.unblockUpdate(), this.updateBlockedByResize = false, this.clearAllSnapshots(), y && this.nodes.forEach(ew), this.nodes.forEach(c1);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(f1);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = false, this.nodes.forEach(nw), this.nodes.forEach(iw), this.nodes.forEach(FS), this.nodes.forEach(WS)) : this.nodes.forEach(f1), this.clearAllSnapshots();
      const m = Ie.now();
      Ne.delta = ai(0, 1e3 / 60, m - Ne.timestamp), Ne.timestamp = m, Ne.isProcessing = true, Kc.update.process(Ne), Kc.preRender.process(Ne), Kc.render.process(Ne), Ne.isProcessing = false;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = true, oh.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(tw), this.sharedNodes.forEach(ow);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = true, zt.preRender(this.updateProjection, false, true));
    }
    scheduleCheckAfterUnmount() {
      zt.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !tn(this.snapshot.measuredBox.x) && !tn(this.snapshot.measuredBox.y) && (this.snapshot = void 0));
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)) return;
      if (this.resumeFrom && !this.resumeFrom.instance) for (let y = 0; y < this.path.length; y++) this.path[y].updateScroll();
      const f = this.layout;
      this.layout = this.measure(false), this.layoutVersion++, this.layoutCorrected || (this.layoutCorrected = Ee()), this.isLayoutDirty = false, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: m } = this.options;
      m && m.notify("LayoutMeasure", this.layout.layoutBox, f ? f.layoutBox : void 0);
    }
    updateScroll(f = "measure") {
      let m = !!(this.options.layoutScroll && this.instance);
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === f && (m = false), m && this.instance) {
        const y = o(this.instance);
        this.scroll = { animationId: this.root.animationId, phase: f, isRoot: y, offset: s(this.instance), wasRoot: this.scroll ? this.scroll.isRoot : y };
      }
    }
    resetTransform() {
      if (!u) return;
      const f = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, m = this.projectionDelta && !Ag(this.projectionDelta), y = this.getTransformTemplate(), p = y ? y(this.latestValues, "") : void 0, g = p !== this.prevTransformTemplateValue;
      f && this.instance && (m || Ra(this.latestValues) || g) && (u(this.instance, p), this.shouldResetTransform = false, this.scheduleRender());
    }
    measure(f = true) {
      const m = this.measurePageBox();
      let y = this.removeElementScroll(m);
      return f && (y = this.removeTransform(y)), fw(y), { animationId: this.root.animationId, measuredBox: m, layoutBox: y, latestValues: {}, source: this.id };
    }
    measurePageBox() {
      const { visualElement: f } = this.options;
      if (!f) return Ee();
      const m = f.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(hw))) {
        const { scroll: p } = this.root;
        p && (hi(m.x, p.offset.x), hi(m.y, p.offset.y));
      }
      return m;
    }
    removeElementScroll(f) {
      const m = Ee();
      if (ti(m, f), this.scroll?.wasRoot) return m;
      for (let y = 0; y < this.path.length; y++) {
        const p = this.path[y], { scroll: g, options: x } = p;
        p !== this.root && g && x.layoutScroll && (g.wasRoot && ti(m, f), hi(m.x, g.offset.x), hi(m.y, g.offset.y));
      }
      return m;
    }
    applyTransform(f, m = false, y) {
      const p = y || Ee();
      ti(p, f);
      for (let g = 0; g < this.path.length; g++) {
        const x = this.path[g];
        !m && x.options.layoutScroll && x.scroll && x !== x.root && (hi(p.x, -x.scroll.offset.x), hi(p.y, -x.scroll.offset.y)), Ra(x.latestValues) && cr(p, x.latestValues, x.layout?.layoutBox);
      }
      return Ra(this.latestValues) && cr(p, this.latestValues, this.layout?.layoutBox), p;
    }
    removeTransform(f) {
      const m = Ee();
      ti(m, f);
      for (let y = 0; y < this.path.length; y++) {
        const p = this.path[y];
        if (!Ra(p.latestValues)) continue;
        let g;
        p.instance && (Df(p.latestValues) && p.updateSnapshot(), g = Ee(), ti(g, p.measurePageBox())), e1(m, p.latestValues, p.snapshot?.layoutBox, g);
      }
      return Ra(this.latestValues) && e1(m, this.latestValues), m;
    }
    setTargetDelta(f) {
      this.targetDelta = f, this.root.scheduleUpdateProjection(), this.isProjectionDirty = true;
    }
    setOptions(f) {
      this.options = { ...this.options, ...f, crossfade: f.crossfade !== void 0 ? f.crossfade : true };
    }
    clearMeasurements() {
      this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = false;
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== Ne.timestamp && this.relativeParent.resolveTargetDelta(true);
    }
    resolveTargetDelta(f = false) {
      const m = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = m.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = m.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = m.isSharedProjectionDirty);
      const y = !!this.resumingFrom || this !== m;
      if (!(f || y && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize)) return;
      const { layout: g, layoutId: x } = this.options;
      if (!this.layout || !(g || x)) return;
      this.resolvedRelativeTargetAt = Ne.timestamp;
      const S = this.getClosestProjectingParent();
      S && this.linkedParentVersion !== S.layoutVersion && !S.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== false && S && S.layout ? this.createRelativeTarget(S, this.layout.layoutBox, S.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = Ee(), this.targetWithTransforms = Ee()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), OS(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, false, this.target) : ti(this.target, this.layout.layoutBox), dg(this.target, this.targetDelta)) : ti(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = false, this.options.layoutAnchor !== false && S && !!S.resumingFrom == !!this.resumingFrom && !S.options.layoutScroll && S.target && this.animationProgress !== 1 ? this.createRelativeTarget(S, this.target, S.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Df(this.parent.latestValues) || hg(this.parent.latestValues))) return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(f, m, y) {
      this.relativeParent = f, this.linkedParentVersion = f.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Ee(), this.relativeTargetOrigin = Ee(), Sr(this.relativeTargetOrigin, m, y, this.options.layoutAnchor || void 0), ti(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      const f = this.getLead(), m = !!this.resumingFrom || this !== f;
      let y = true;
      if ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (y = false), m && (this.isSharedProjectionDirty || this.isTransformDirty) && (y = false), this.resolvedRelativeTargetAt === Ne.timestamp && (y = false), y) return;
      const { layout: p, layoutId: g } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(p || g)) return;
      ti(this.layoutCorrected, this.layout.layoutBox);
      const x = this.treeScale.x, S = this.treeScale.y;
      rS(this.layoutCorrected, this.treeScale, this.path, m), f.layout && !f.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (f.target = f.layout.layoutBox, f.targetWithTransforms = Ee());
      const { target: E } = f;
      if (!E) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (P0(this.prevProjectionDelta.x, this.projectionDelta.x), P0(this.prevProjectionDelta.y, this.projectionDelta.y)), Ds(this.projectionDelta, this.layoutCorrected, E, this.latestValues), (this.treeScale.x !== x || this.treeScale.y !== S || !s1(this.projectionDelta.x, this.prevProjectionDelta.x) || !s1(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = true, this.scheduleRender(), this.notifyListeners("projectionUpdate", E));
    }
    hide() {
      this.isVisible = false;
    }
    show() {
      this.isVisible = true;
    }
    scheduleRender(f = true) {
      if (this.options.visualElement?.scheduleRender(), f) {
        const m = this.getStack();
        m && m.scheduleRender();
      }
      this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = jl(), this.projectionDelta = jl(), this.projectionDeltaWithTransform = jl();
    }
    setAnimationOrigin(f, m = false) {
      const y = this.snapshot, p = y ? y.latestValues : {}, g = { ...this.latestValues }, x = jl();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !m;
      const S = Ee(), E = y ? y.source : void 0, _ = this.layout ? this.layout.source : void 0, N = E !== _, M = this.getStack(), R = !M || M.members.length <= 1, U = !!(N && !R && this.options.crossfade === true && !this.path.some(uw));
      this.animationProgress = 0;
      let B;
      this.mixTargetDelta = (k) => {
        const Q = k / 1e3;
        d1(x.x, f.x, Q), d1(x.y, f.y, Q), this.setTargetDelta(x), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (Sr(S, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), rw(this.relativeTarget, this.relativeTargetOrigin, S, Q), B && BS(this.relativeTarget, B) && (this.isProjectionDirty = false), B || (B = Ee()), ti(B, this.relativeTarget)), N && (this.animationValues = g, kS(g, p, this.latestValues, Q, U, R)), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = Q;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(f) {
      this.notifyListeners("animationStart"), this.currentAnimation?.stop(), this.resumingFrom?.currentAnimation?.stop(), this.pendingAnimation && (qn(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = zt.update(() => {
        hr.hasAnimatedSinceResize = true, this.motionValue || (this.motionValue = ni(0)), this.motionValue.jump(0, false), this.currentAnimation = GS(this.motionValue, [0, 1e3], { ...f, velocity: 0, isSync: true, onUpdate: (m) => {
          this.mixTargetDelta(m), f.onUpdate && f.onUpdate(m);
        }, onStop: () => {
        }, onComplete: () => {
          f.onComplete && f.onComplete(), this.completeAnimation();
        } }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
      });
    }
    completeAnimation() {
      this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
      const f = this.getStack();
      f && f.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(JS), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const f = this.getLead();
      let { targetWithTransforms: m, target: y, layout: p, latestValues: g } = f;
      if (!(!m || !y || !p)) {
        if (this !== f && this.layout && p && Dg(this.options.animationType, this.layout.layoutBox, p.layoutBox)) {
          y = this.target || Ee();
          const x = tn(this.layout.layoutBox.x);
          y.x.min = f.target.x.min, y.x.max = y.x.min + x;
          const S = tn(this.layout.layoutBox.y);
          y.y.min = f.target.y.min, y.y.max = y.y.min + S;
        }
        ti(m, y), cr(m, g), Ds(this.projectionDeltaWithTransform, this.layoutCorrected, m, g);
      }
    }
    registerSharedNode(f, m) {
      this.sharedNodes.has(f) || this.sharedNodes.set(f, new KS()), this.sharedNodes.get(f).add(m);
      const p = m.options.initialPromotionConfig;
      m.promote({ transition: p ? p.transition : void 0, preserveFollowOpacity: p && p.shouldPreserveFollowOpacity ? p.shouldPreserveFollowOpacity(m) : void 0 });
    }
    isLead() {
      const f = this.getStack();
      return f ? f.lead === this : true;
    }
    getLead() {
      const { layoutId: f } = this.options;
      return f ? this.getStack()?.lead || this : this;
    }
    getPrevLead() {
      const { layoutId: f } = this.options;
      return f ? this.getStack()?.prevLead : void 0;
    }
    getStack() {
      const { layoutId: f } = this.options;
      if (f) return this.root.sharedNodes.get(f);
    }
    promote({ needsReset: f, transition: m, preserveFollowOpacity: y } = {}) {
      const p = this.getStack();
      p && p.promote(this, y), f && (this.projectionDelta = void 0, this.needsReset = true), m && this.setOptions({ transition: m });
    }
    relegate() {
      const f = this.getStack();
      return f ? f.relegate(this) : false;
    }
    resetSkewAndRotation() {
      const { visualElement: f } = this.options;
      if (!f) return;
      let m = false;
      const { latestValues: y } = f;
      if ((y.z || y.rotate || y.rotateX || y.rotateY || y.rotateZ || y.skewX || y.skewY) && (m = true), !m) return;
      const p = {};
      y.z && nf("z", f, p, this.animationValues);
      for (let g = 0; g < ef.length; g++) nf(`rotate${ef[g]}`, f, p, this.animationValues), nf(`skew${ef[g]}`, f, p, this.animationValues);
      f.render();
      for (const g in p) f.setStaticValue(g, p[g]), this.animationValues && (this.animationValues[g] = p[g]);
      f.scheduleRender();
    }
    applyProjectionStyles(f, m) {
      if (!this.instance || this.isSVG) return;
      if (!this.isVisible) {
        f.visibility = "hidden";
        return;
      }
      const y = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = false, f.visibility = "", f.opacity = "", f.pointerEvents = fr(m?.pointerEvents) || "", f.transform = y ? y(this.latestValues, "") : "none";
        return;
      }
      const p = this.getLead();
      if (!this.projectionDelta || !this.layout || !p.target) {
        this.options.layoutId && (f.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, f.pointerEvents = fr(m?.pointerEvents) || ""), this.hasProjected && !Ra(this.latestValues) && (f.transform = y ? y({}, "") : "none", this.hasProjected = false);
        return;
      }
      f.visibility = "";
      const g = p.animationValues || p.latestValues;
      this.applyTransformsToTarget();
      let x = US(this.projectionDeltaWithTransform, this.treeScale, g);
      y && (x = y(g, x)), f.transform = x;
      const { x: S, y: E } = this.projectionDelta;
      f.transformOrigin = `${S.origin * 100}% ${E.origin * 100}% 0`, p.animationValues ? f.opacity = p === this ? g.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : g.opacityExit : f.opacity = p === this ? g.opacity !== void 0 ? g.opacity : "" : g.opacityExit !== void 0 ? g.opacityExit : 0;
      for (const _ in Of) {
        if (g[_] === void 0) continue;
        const { correct: N, applyTo: M, isCSSVariable: R } = Of[_], U = x === "none" ? g[_] : N(g[_], p);
        if (M) {
          const B = M.length;
          for (let k = 0; k < B; k++) f[M[k]] = U;
        } else R ? this.options.visualElement.renderState.vars[_] = U : f[_] = U;
      }
      this.options.layoutId && (f.pointerEvents = p === this ? fr(m?.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    resetTree() {
      this.root.nodes.forEach((f) => f.currentAnimation?.stop()), this.root.nodes.forEach(c1), this.root.sharedNodes.clear();
    }
  };
}
function FS(e) {
  e.updateLayout();
}
function WS(e) {
  const i = e.resumeFrom?.snapshot || e.snapshot;
  if (e.isLead() && e.layout && i && e.hasListeners("didUpdate")) {
    const { layoutBox: s, measuredBox: o } = e.layout, { animationType: u } = e.options, h = i.source !== e.layout.source;
    if (u === "size") fi((g) => {
      const x = h ? i.measuredBox[g] : i.layoutBox[g], S = tn(x);
      x.min = s[g].min, x.max = x.min + S;
    });
    else if (u === "x" || u === "y") {
      const g = u === "x" ? "y" : "x";
      Rf(h ? i.measuredBox[g] : i.layoutBox[g], s[g]);
    } else Dg(u, i.layoutBox, s) && fi((g) => {
      const x = h ? i.measuredBox[g] : i.layoutBox[g], S = tn(s[g]);
      x.max = x.min + S, e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = true, e.relativeTarget[g].max = e.relativeTarget[g].min + S);
    });
    const f = jl();
    Ds(f, s, i.layoutBox);
    const m = jl();
    h ? Ds(m, e.applyTransform(o, true), i.measuredBox) : Ds(m, s, i.layoutBox);
    const y = !Ag(f);
    let p = false;
    if (!e.resumeFrom) {
      const g = e.getClosestProjectingParent();
      if (g && !g.resumeFrom) {
        const { snapshot: x, layout: S } = g;
        if (x && S) {
          const E = e.options.layoutAnchor || void 0, _ = Ee();
          Sr(_, i.layoutBox, x.layoutBox, E);
          const N = Ee();
          Sr(N, s, S.layoutBox, E), _g(_, N) || (p = true), g.options.layoutRoot && (e.relativeTarget = N, e.relativeTargetOrigin = _, e.relativeParent = g);
        }
      }
    }
    e.notifyListeners("didUpdate", { layout: s, snapshot: i, delta: m, layoutDelta: f, hasLayoutChanged: y, hasRelativeLayoutChanged: p });
  } else if (e.isLead()) {
    const { onExitComplete: s } = e.options;
    s && s();
  }
  e.options.transition = void 0;
}
function $S(e) {
  e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty), e.isSharedProjectionDirty || (e.isSharedProjectionDirty = !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)), e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty));
}
function IS(e) {
  e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = false;
}
function tw(e) {
  e.clearSnapshot();
}
function c1(e) {
  e.clearMeasurements();
}
function ew(e) {
  e.isLayoutDirty = true, e.updateLayout();
}
function f1(e) {
  e.isLayoutDirty = false;
}
function nw(e) {
  e.isAnimationBlocked && e.layout && !e.isLayoutDirty && (e.snapshot = e.layout, e.isLayoutDirty = true);
}
function iw(e) {
  const { visualElement: i } = e.options;
  i && i.getProps().onBeforeLayoutMeasure && i.notify("BeforeLayoutMeasure"), e.resetTransform();
}
function h1(e) {
  e.finishAnimation(), e.targetDelta = e.relativeTarget = e.target = void 0, e.isProjectionDirty = true;
}
function aw(e) {
  e.resolveTargetDelta();
}
function lw(e) {
  e.calcProjection();
}
function sw(e) {
  e.resetSkewAndRotation();
}
function ow(e) {
  e.removeLeadSnapshot();
}
function d1(e, i, s) {
  e.translate = te(i.translate, 0, s), e.scale = te(i.scale, 1, s), e.origin = i.origin, e.originPoint = i.originPoint;
}
function m1(e, i, s, o) {
  e.min = te(i.min, s.min, o), e.max = te(i.max, s.max, o);
}
function rw(e, i, s, o) {
  m1(e.x, i.x, s.x, o), m1(e.y, i.y, s.y, o);
}
function uw(e) {
  return e.animationValues && e.animationValues.opacityExit !== void 0;
}
const cw = { duration: 0.45, ease: [0.4, 0, 0.1, 1] }, p1 = (e) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e), y1 = p1("applewebkit/") && !p1("chrome/") ? Math.round : fn;
function g1(e) {
  e.min = y1(e.min), e.max = y1(e.max);
}
function fw(e) {
  g1(e.x), g1(e.y);
}
function Dg(e, i, s) {
  return e === "position" || e === "preserve-aspect" && !CS(l1(i), l1(s), 0.2);
}
function hw(e) {
  return e !== e.root && e.scroll?.wasRoot;
}
const dw = zg({ attachResizeListener: (e, i) => Ls(e, "resize", i), measureScroll: () => ({ x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0, y: document.documentElement.scrollTop || document.body?.scrollTop || 0 }), checkIsScrollRoot: () => true }), af = { current: void 0 }, Cg = zg({ measureScroll: (e) => ({ x: e.scrollLeft, y: e.scrollTop }), defaultParent: () => {
  if (!af.current) {
    const e = new dw({});
    e.mount(window), e.setOptions({ layoutScroll: true }), af.current = e;
  }
  return af.current;
}, resetTransform: (e, i) => {
  e.style.transform = i !== void 0 ? i : "none";
}, checkIsScrollRoot: (e) => window.getComputedStyle(e).position === "fixed" }), Dr = H.createContext({ transformPagePoint: (e) => e, isStatic: false, reducedMotion: "never" });
function v1(e, i) {
  if (typeof e == "function") return e(i);
  e != null && (e.current = i);
}
function mw(...e) {
  return (i) => {
    let s = false;
    const o = e.map((u) => {
      const h = v1(u, i);
      return !s && typeof h == "function" && (s = true), h;
    });
    if (s) return () => {
      for (let u = 0; u < o.length; u++) {
        const h = o[u];
        typeof h == "function" ? h() : v1(e[u], null);
      }
    };
  };
}
function pw(...e) {
  return H.useCallback(mw(...e), e);
}
class yw extends H.Component {
  getSnapshotBeforeUpdate(i) {
    const s = this.props.childRef.current;
    if (zs(s) && i.isPresent && !this.props.isPresent && this.props.pop !== false) {
      const o = s.offsetParent, u = zs(o) && o.offsetWidth || 0, h = zs(o) && o.offsetHeight || 0, f = getComputedStyle(s), m = this.props.sizeRef.current;
      m.height = parseFloat(f.height), m.width = parseFloat(f.width), m.top = s.offsetTop, m.left = s.offsetLeft, m.right = u - m.width - m.left, m.bottom = h - m.height - m.top;
    }
    return null;
  }
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function gw({ children: e, isPresent: i, anchorX: s, anchorY: o, root: u, pop: h }) {
  const f = H.useId(), m = H.useRef(null), y = H.useRef({ width: 0, height: 0, top: 0, left: 0, right: 0, bottom: 0 }), { nonce: p } = H.useContext(Dr), g = e.props?.ref ?? e?.ref, x = pw(m, g);
  return H.useInsertionEffect(() => {
    const { width: S, height: E, top: _, left: N, right: M, bottom: R } = y.current;
    if (i || h === false || !m.current || !S || !E) return;
    const U = s === "left" ? `left: ${N}` : `right: ${M}`, B = o === "bottom" ? `bottom: ${R}` : `top: ${_}`;
    m.current.dataset.motionPopId = f;
    const k = document.createElement("style");
    p && (k.nonce = p);
    const Q = u ?? document.head;
    return Q.appendChild(k), k.sheet && k.sheet.insertRule(`
          [data-motion-pop-id="${f}"] {
            position: absolute !important;
            width: ${S}px !important;
            height: ${E}px !important;
            ${U}px !important;
            ${B}px !important;
          }
        `), () => {
      m.current?.removeAttribute("data-motion-pop-id"), Q.contains(k) && Q.removeChild(k);
    };
  }, [i]), v.jsx(yw, { isPresent: i, childRef: m, sizeRef: y, pop: h, children: h === false ? e : H.cloneElement(e, { ref: x }) });
}
const vw = ({ children: e, initial: i, isPresent: s, onExitComplete: o, custom: u, presenceAffectsLayout: h, mode: f, anchorX: m, anchorY: y, root: p }) => {
  const g = ca(bw), x = H.useId();
  let S = true, E = H.useMemo(() => (S = false, { id: x, initial: i, isPresent: s, custom: u, onExitComplete: (_) => {
    g.set(_, true);
    for (const N of g.values()) if (!N) return;
    o && o();
  }, register: (_) => (g.set(_, false), () => g.delete(_)) }), [s, g, o]);
  return h && S && (E = { ...E }), H.useMemo(() => {
    g.forEach((_, N) => g.set(N, false));
  }, [s]), H.useEffect(() => {
    !s && !g.size && o && o();
  }, [s]), e = v.jsx(gw, { pop: f === "popLayout", isPresent: s, anchorX: m, anchorY: y, root: p, children: e }), v.jsx(Mr.Provider, { value: E, children: e });
};
function bw() {
  return /* @__PURE__ */ new Map();
}
function Og(e = true) {
  const i = H.useContext(Mr);
  if (i === null) return [true, null];
  const { isPresent: s, onExitComplete: o, register: u } = i, h = H.useId();
  H.useEffect(() => {
    if (e) return u(h);
  }, [e]);
  const f = H.useCallback(() => e && o && o(h), [h, o, e]);
  return !s && o ? [false, f] : [true];
}
const tr = (e) => e.key || "";
function b1(e) {
  const i = [];
  return H.Children.forEach(e, (s) => {
    H.isValidElement(s) && i.push(s);
  }), i;
}
const Dl = ({ children: e, custom: i, initial: s = true, onExitComplete: o, presenceAffectsLayout: u = true, mode: h = "sync", propagate: f = false, anchorX: m = "left", anchorY: y = "top", root: p }) => {
  const [g, x] = Og(f), S = H.useMemo(() => b1(e), [e]), E = f && !g ? [] : S.map(tr), _ = H.useRef(true), N = H.useRef(S), M = ca(() => /* @__PURE__ */ new Map()), R = H.useRef(/* @__PURE__ */ new Set()), [U, B] = H.useState(S), [k, Q] = H.useState(S);
  _r(() => {
    _.current = false, N.current = S;
    for (let P = 0; P < k.length; P++) {
      const I = tr(k[P]);
      E.includes(I) ? (M.delete(I), R.current.delete(I)) : M.get(I) !== true && M.set(I, false);
    }
  }, [k, E.length, E.join("-")]);
  const tt = [];
  if (S !== U) {
    let P = [...S];
    for (let I = 0; I < k.length; I++) {
      const F = k[I], nt = tr(F);
      E.includes(nt) || (P.splice(I, 0, F), tt.push(F));
    }
    return h === "wait" && tt.length && (P = tt), Q(b1(P)), B(S), null;
  }
  const { forceRender: J } = H.useContext(kf);
  return v.jsx(v.Fragment, { children: k.map((P) => {
    const I = tr(P), F = f && !g ? false : S === k || E.includes(I), nt = () => {
      if (R.current.has(I)) return;
      if (M.has(I)) R.current.add(I), M.set(I, true);
      else return;
      let ut = true;
      M.forEach((mt) => {
        mt || (ut = false);
      }), ut && (J?.(), Q(N.current), f && x?.(), o && o());
    };
    return v.jsx(vw, { isPresent: F, initial: !_.current || s ? void 0 : false, custom: i, presenceAffectsLayout: u, mode: h, root: p, onExitComplete: F ? void 0 : nt, anchorX: m, anchorY: y, children: P }, I);
  }) });
}, Rg = H.createContext({ strict: false }), x1 = { animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"], exit: ["exit"], drag: ["drag", "dragControls"], focus: ["whileFocus"], hover: ["whileHover", "onHoverStart", "onHoverEnd"], tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"], pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"], inView: ["whileInView", "onViewportEnter", "onViewportLeave"], layout: ["layout", "layoutId"] };
let S1 = false;
function xw() {
  if (S1) return;
  const e = {};
  for (const i in x1) e[i] = { isEnabled: (s) => x1[i].some((o) => !!s[o]) };
  ug(e), S1 = true;
}
function Vg() {
  return xw(), aS();
}
function Sw(e) {
  const i = Vg();
  for (const s in e) i[s] = { ...i[s], ...e[s] };
  ug(i);
}
const ww = /* @__PURE__ */ new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "propagate", "ignoreStrict", "viewport"]);
function wr(e) {
  return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || ww.has(e);
}
let Lg = (e) => !wr(e);
function Tw(e) {
  typeof e == "function" && (Lg = (i) => i.startsWith("on") ? !wr(i) : e(i));
}
try {
  Tw(require("@emotion/is-prop-valid").default);
} catch {
}
function Ew(e, i, s) {
  const o = {};
  for (const u in e) u === "values" && typeof e.values == "object" || Ae(e[u]) || (Lg(u) || s === true && wr(u) || !i && !wr(u) || e.draggable && u.startsWith("onDrag")) && (o[u] = e[u]);
  return o;
}
const Cr = H.createContext({});
function Aw(e, i) {
  if (zr(e)) {
    const { initial: s, animate: o } = e;
    return { initial: s === false || Vs(s) ? s : void 0, animate: Vs(o) ? o : void 0 };
  }
  return e.inherit !== false ? i : {};
}
function _w(e) {
  const { initial: i, animate: s } = Aw(e, H.useContext(Cr));
  return H.useMemo(() => ({ initial: i, animate: s }), [w1(i), w1(s)]);
}
function w1(e) {
  return Array.isArray(e) ? e.join(" ") : e;
}
const mh = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} });
function Bg(e, i, s) {
  for (const o in i) !Ae(i[o]) && !yg(o, s) && (e[o] = i[o]);
}
function Mw({ transformTemplate: e }, i) {
  return H.useMemo(() => {
    const s = mh();
    return hh(s, i, e), Object.assign({}, s.vars, s.style);
  }, [i]);
}
function jw(e, i) {
  const s = e.style || {}, o = {};
  return Bg(o, s, e), Object.assign(o, Mw(e, i)), o;
}
function Nw(e, i) {
  const s = {}, o = jw(e, i);
  return e.drag && e.dragListener !== false && (s.draggable = false, o.userSelect = o.WebkitUserSelect = o.WebkitTouchCallout = "none", o.touchAction = e.drag === true ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`), e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (s.tabIndex = 0), s.style = o, s;
}
const Ug = () => ({ ...mh(), attrs: {} });
function zw(e, i, s, o) {
  const u = H.useMemo(() => {
    const h = Ug();
    return gg(h, i, bg(o), e.transformTemplate, e.style), { ...h.attrs, style: { ...h.style } };
  }, [i]);
  if (e.style) {
    const h = {};
    Bg(h, e.style, e), u.style = { ...h, ...u.style };
  }
  return u;
}
const Dw = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];
function ph(e) {
  return typeof e != "string" || e.includes("-") ? false : !!(Dw.indexOf(e) > -1 || /[A-Z]/u.test(e));
}
function Cw(e, i, s, { latestValues: o }, u, h = false, f) {
  const y = (f ?? ph(e) ? zw : Nw)(i, o, u, e), p = Ew(i, typeof e == "string", h), g = e !== H.Fragment ? { ...p, ...y, ref: s } : {}, { children: x } = i, S = H.useMemo(() => Ae(x) ? x.get() : x, [x]);
  return H.createElement(e, { ...g, children: S });
}
function Ow({ scrapeMotionValuesFromProps: e, createRenderState: i }, s, o, u) {
  return { latestValues: Rw(s, o, u, e), renderState: i() };
}
function Rw(e, i, s, o) {
  const u = {}, h = o(e, {});
  for (const S in h) u[S] = fr(h[S]);
  let { initial: f, animate: m } = e;
  const y = zr(e), p = og(e);
  i && p && !y && e.inherit !== false && (f === void 0 && (f = i.initial), m === void 0 && (m = i.animate));
  let g = s ? s.initial === false : false;
  g = g || f === false;
  const x = g ? m : f;
  if (x && typeof x != "boolean" && !Nr(x)) {
    const S = Array.isArray(x) ? x : [x];
    for (let E = 0; E < S.length; E++) {
      const _ = ah(e, S[E]);
      if (_) {
        const { transitionEnd: N, transition: M, ...R } = _;
        for (const U in R) {
          let B = R[U];
          if (Array.isArray(B)) {
            const k = g ? B.length - 1 : 0;
            B = B[k];
          }
          B !== null && (u[U] = B);
        }
        for (const U in N) u[U] = N[U];
      }
    }
  }
  return u;
}
const Hg = (e) => (i, s) => {
  const o = H.useContext(Cr), u = H.useContext(Mr), h = () => Ow(e, i, o, u);
  return s ? h() : ca(h);
}, Vw = Hg({ scrapeMotionValuesFromProps: dh, createRenderState: mh }), Lw = Hg({ scrapeMotionValuesFromProps: xg, createRenderState: Ug }), Bw = /* @__PURE__ */ Symbol.for("motionComponentSymbol");
function Uw(e, i, s) {
  const o = H.useRef(s);
  H.useInsertionEffect(() => {
    o.current = s;
  });
  const u = H.useRef(null);
  return H.useCallback((h) => {
    h && e.onMount?.(h);
    const f = o.current;
    if (typeof f == "function") if (h) {
      const m = f(h);
      typeof m == "function" && (u.current = m);
    } else u.current ? (u.current(), u.current = null) : f(h);
    else f && (f.current = h);
    i && (h ? i.mount(h) : i.unmount());
  }, [i]);
}
const kg = H.createContext({});
function El(e) {
  return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current");
}
function Hw(e, i, s, o, u, h) {
  const { visualElement: f } = H.useContext(Cr), m = H.useContext(Rg), y = H.useContext(Mr), p = H.useContext(Dr), g = p.reducedMotion, x = p.skipAnimations, S = H.useRef(null), E = H.useRef(false);
  o = o || m.renderer, !S.current && o && (S.current = o(e, { visualState: i, parent: f, props: s, presenceContext: y, blockInitialAnimation: y ? y.initial === false : false, reducedMotionConfig: g, skipAnimations: x, isSVG: h }), E.current && S.current && (S.current.manuallyAnimateOnMount = true));
  const _ = S.current, N = H.useContext(kg);
  _ && !_.projection && u && (_.type === "html" || _.type === "svg") && kw(S.current, s, u, N);
  const M = H.useRef(false);
  H.useInsertionEffect(() => {
    _ && M.current && _.update(s, y);
  });
  const R = s[Ky], U = H.useRef(!!R && typeof window < "u" && !window.MotionHandoffIsComplete?.(R) && window.MotionHasOptimisedAnimation?.(R));
  return _r(() => {
    E.current = true, _ && (M.current = true, window.MotionIsMounted = true, _.updateFeatures(), _.scheduleRenderMicrotask(), U.current && _.animationState && _.animationState.animateChanges());
  }), H.useEffect(() => {
    _ && (!U.current && _.animationState && _.animationState.animateChanges(), U.current && (queueMicrotask(() => {
      window.MotionHandoffMarkAsComplete?.(R);
    }), U.current = false), _.enteringChildren = void 0);
  }), _;
}
function kw(e, i, s, o) {
  const { layoutId: u, layout: h, drag: f, dragConstraints: m, layoutScroll: y, layoutRoot: p, layoutAnchor: g, layoutCrossfade: x } = i;
  e.projection = new s(e.latestValues, i["data-framer-portal-id"] ? void 0 : Yg(e.parent)), e.projection.setOptions({ layoutId: u, layout: h, alwaysMeasureLayout: !!f || m && El(m), visualElement: e, animationType: typeof h == "string" ? h : "both", initialPromotionConfig: o, crossfade: x, layoutScroll: y, layoutRoot: p, layoutAnchor: g });
}
function Yg(e) {
  if (e) return e.options.allowProjection !== false ? e.projection : Yg(e.parent);
}
function lf(e, { forwardMotionProps: i = false, type: s } = {}, o, u) {
  o && Sw(o);
  const h = s ? s === "svg" : ph(e), f = h ? Lw : Vw;
  function m(p, g) {
    let x;
    const S = { ...H.useContext(Dr), ...p, layoutId: Yw(p) }, { isStatic: E } = S, _ = _w(p), N = f(p, E);
    if (!E && typeof window < "u") {
      qw();
      const M = Gw(S);
      x = M.MeasureLayout, _.visualElement = Hw(e, N, S, u, M.ProjectionNode, h);
    }
    return v.jsxs(Cr.Provider, { value: _, children: [x && _.visualElement ? v.jsx(x, { visualElement: _.visualElement, ...S }) : null, Cw(e, p, Uw(N, _.visualElement, g), N, E, i, h)] });
  }
  m.displayName = `motion.${typeof e == "string" ? e : `create(${e.displayName ?? e.name ?? ""})`}`;
  const y = H.forwardRef(m);
  return y[Bw] = e, y;
}
function Yw({ layoutId: e }) {
  const i = H.useContext(kf).id;
  return i && e !== void 0 ? i + "-" + e : e;
}
function qw(e, i) {
  H.useContext(Rg).strict;
}
function Gw(e) {
  const i = Vg(), { drag: s, layout: o } = i;
  if (!s && !o) return {};
  const u = { ...s, ...o };
  return { MeasureLayout: s?.isEnabled(e) || o?.isEnabled(e) ? u.MeasureLayout : void 0, ProjectionNode: u.ProjectionNode };
}
function Xw(e, i) {
  if (typeof Proxy > "u") return lf;
  const s = /* @__PURE__ */ new Map(), o = (h, f) => lf(h, f, e, i), u = (h, f) => o(h, f);
  return new Proxy(u, { get: (h, f) => f === "create" ? o : (s.has(f) || s.set(f, lf(f, void 0, e, i)), s.get(f)) });
}
const Zw = (e, i) => i.isSVG ?? ph(e) ? new SS(i) : new pS(i, { allowProjection: e !== H.Fragment });
class Qw extends ma {
  constructor(i) {
    super(i), i.animationState || (i.animationState = _S(i));
  }
  updateAnimationControlsSubscription() {
    const { animate: i } = this.node.getProps();
    Nr(i) && (this.unmountControls = i.subscribe(this.node));
  }
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: i } = this.node.getProps(), { animate: s } = this.node.prevProps || {};
    i !== s && this.updateAnimationControlsSubscription();
  }
  unmount() {
    this.node.animationState.reset(), this.unmountControls?.();
  }
}
let Kw = 0;
class Jw extends ma {
  constructor() {
    super(...arguments), this.id = Kw++, this.isExitComplete = false;
  }
  update() {
    if (!this.node.presenceContext) return;
    const { isPresent: i, onExitComplete: s } = this.node.presenceContext, { isPresent: o } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || i === o) return;
    if (i && o === false) {
      if (this.isExitComplete) {
        const { initial: h, custom: f } = this.node.getProps();
        if (typeof h == "string") {
          const m = Ua(this.node, h, f);
          if (m) {
            const { transition: y, transitionEnd: p, ...g } = m;
            for (const x in g) this.node.getValue(x)?.jump(g[x]);
          }
        }
        this.node.animationState.reset(), this.node.animationState.animateChanges();
      } else this.node.animationState.setActive("exit", false);
      this.isExitComplete = false;
      return;
    }
    const u = this.node.animationState.setActive("exit", !i);
    s && !i && u.then(() => {
      this.isExitComplete = true, s(this.id);
    });
  }
  mount() {
    const { register: i, onExitComplete: s } = this.node.presenceContext || {};
    s && s(this.id), i && (this.unmount = i(this.id));
  }
  unmount() {
  }
}
const Pw = { animation: { Feature: Qw }, exit: { Feature: Jw } };
function ks(e) {
  return { point: { x: e.pageX, y: e.pageY } };
}
const Fw = (e) => (i) => rh(i) && e(i, ks(i));
function Cs(e, i, s, o) {
  return Ls(e, i, Fw(s), o);
}
const qg = ({ current: e }) => e ? e.ownerDocument.defaultView : null, T1 = (e, i) => Math.abs(e - i);
function Ww(e, i) {
  const s = T1(e.x, i.x), o = T1(e.y, i.y);
  return Math.sqrt(s ** 2 + o ** 2);
}
const E1 = /* @__PURE__ */ new Set(["auto", "scroll"]);
class Gg {
  constructor(i, s, { transformPagePoint: o, contextWindow: u = window, dragSnapToOrigin: h = false, distanceThreshold: f = 3, element: m } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (E) => {
      this.handleScroll(E.target);
    }, this.onWindowScroll = () => {
      this.handleScroll(window);
    }, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
      this.lastRawMoveEventInfo && (this.lastMoveEventInfo = er(this.lastRawMoveEventInfo, this.transformPagePoint));
      const E = sf(this.lastMoveEventInfo, this.history), _ = this.startEvent !== null, N = Ww(E.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!_ && !N) return;
      const { point: M } = E, { timestamp: R } = Ne;
      this.history.push({ ...M, timestamp: R });
      const { onStart: U, onMove: B } = this.handlers;
      _ || (U && U(this.lastMoveEvent, E), this.startEvent = this.lastMoveEvent), B && B(this.lastMoveEvent, E);
    }, this.handlePointerMove = (E, _) => {
      this.lastMoveEvent = E, this.lastRawMoveEventInfo = _, this.lastMoveEventInfo = er(_, this.transformPagePoint), zt.update(this.updatePoint, true);
    }, this.handlePointerUp = (E, _) => {
      this.end();
      const { onEnd: N, onSessionEnd: M, resumeAnimation: R } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && R && R(), !(this.lastMoveEvent && this.lastMoveEventInfo)) return;
      const U = sf(E.type === "pointercancel" ? this.lastMoveEventInfo : er(_, this.transformPagePoint), this.history);
      this.startEvent && N && N(E, U), M && M(E, U);
    }, !rh(i)) return;
    this.dragSnapToOrigin = h, this.handlers = s, this.transformPagePoint = o, this.distanceThreshold = f, this.contextWindow = u || window;
    const y = ks(i), p = er(y, this.transformPagePoint), { point: g } = p, { timestamp: x } = Ne;
    this.history = [{ ...g, timestamp: x }];
    const { onSessionStart: S } = s;
    S && S(i, sf(p, this.history)), this.removeListeners = Bs(Cs(this.contextWindow, "pointermove", this.handlePointerMove), Cs(this.contextWindow, "pointerup", this.handlePointerUp), Cs(this.contextWindow, "pointercancel", this.handlePointerUp)), m && this.startScrollTracking(m);
  }
  startScrollTracking(i) {
    let s = i.parentElement;
    for (; s; ) {
      const o = getComputedStyle(s);
      (E1.has(o.overflowX) || E1.has(o.overflowY)) && this.scrollPositions.set(s, { x: s.scrollLeft, y: s.scrollTop }), s = s.parentElement;
    }
    this.scrollPositions.set(window, { x: window.scrollX, y: window.scrollY }), window.addEventListener("scroll", this.onElementScroll, { capture: true }), window.addEventListener("scroll", this.onWindowScroll), this.removeScrollListeners = () => {
      window.removeEventListener("scroll", this.onElementScroll, { capture: true }), window.removeEventListener("scroll", this.onWindowScroll);
    };
  }
  handleScroll(i) {
    const s = this.scrollPositions.get(i);
    if (!s) return;
    const o = i === window, u = o ? { x: window.scrollX, y: window.scrollY } : { x: i.scrollLeft, y: i.scrollTop }, h = { x: u.x - s.x, y: u.y - s.y };
    h.x === 0 && h.y === 0 || (o ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += h.x, this.lastMoveEventInfo.point.y += h.y) : this.history.length > 0 && (this.history[0].x -= h.x, this.history[0].y -= h.y), this.scrollPositions.set(i, u), zt.update(this.updatePoint, true));
  }
  updateHandlers(i) {
    this.handlers = i;
  }
  end() {
    this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), qn(this.updatePoint);
  }
}
function er(e, i) {
  return i ? { point: i(e.point) } : e;
}
function A1(e, i) {
  return { x: e.x - i.x, y: e.y - i.y };
}
function sf({ point: e }, i) {
  return { point: e, delta: A1(e, Xg(i)), offset: A1(e, $w(i)), velocity: Iw(i, 0.1) };
}
function $w(e) {
  return e[0];
}
function Xg(e) {
  return e[e.length - 1];
}
function Iw(e, i) {
  if (e.length < 2) return { x: 0, y: 0 };
  let s = e.length - 1, o = null;
  const u = Xg(e);
  for (; s >= 0 && (o = e[s], !(u.timestamp - o.timestamp > Mn(i))); ) s--;
  if (!o) return { x: 0, y: 0 };
  o === e[0] && e.length > 2 && u.timestamp - o.timestamp > Mn(i) * 2 && (o = e[1]);
  const h = Yn(u.timestamp - o.timestamp);
  if (h === 0) return { x: 0, y: 0 };
  const f = { x: (u.x - o.x) / h, y: (u.y - o.y) / h };
  return f.x === 1 / 0 && (f.x = 0), f.y === 1 / 0 && (f.y = 0), f;
}
function t4(e, { min: i, max: s }, o) {
  return i !== void 0 && e < i ? e = o ? te(i, e, o.min) : Math.max(e, i) : s !== void 0 && e > s && (e = o ? te(s, e, o.max) : Math.min(e, s)), e;
}
function _1(e, i, s) {
  return { min: i !== void 0 ? e.min + i : void 0, max: s !== void 0 ? e.max + s - (e.max - e.min) : void 0 };
}
function e4(e, { top: i, left: s, bottom: o, right: u }) {
  return { x: _1(e.x, s, u), y: _1(e.y, i, o) };
}
function M1(e, i) {
  let s = i.min - e.min, o = i.max - e.max;
  return i.max - i.min < e.max - e.min && ([s, o] = [o, s]), { min: s, max: o };
}
function n4(e, i) {
  return { x: M1(e.x, i.x), y: M1(e.y, i.y) };
}
function i4(e, i) {
  let s = 0.5;
  const o = tn(e), u = tn(i);
  return u > o ? s = Nl(i.min, i.max - o, e.min) : o > u && (s = Nl(e.min, e.max - u, i.min)), ai(0, 1, s);
}
function a4(e, i) {
  const s = {};
  return i.min !== void 0 && (s.min = i.min - e.min), i.max !== void 0 && (s.max = i.max - e.min), s;
}
const Vf = 0.35;
function l4(e = Vf) {
  return e === false ? e = 0 : e === true && (e = Vf), { x: j1(e, "left", "right"), y: j1(e, "top", "bottom") };
}
function j1(e, i, s) {
  return { min: N1(e, i), max: N1(e, s) };
}
function N1(e, i) {
  return typeof e == "number" ? e : e[i] || 0;
}
const s4 = /* @__PURE__ */ new WeakMap();
class o4 {
  constructor(i) {
    this.openDragLock = null, this.isDragging = false, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = false, this.hasMutatedConstraints = false, this.elastic = Ee(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = i;
  }
  start(i, { snapToCursor: s = false, distanceThreshold: o } = {}) {
    const { presenceContext: u } = this.visualElement;
    if (u && u.isPresent === false) return;
    const h = (x) => {
      s && this.snapToCursor(ks(x).point), this.stopAnimation();
    }, f = (x, S) => {
      const { drag: E, dragPropagation: _, onDragStart: N } = this.getProps();
      if (E && !_ && (this.openDragLock && this.openDragLock(), this.openDragLock = O5(E), !this.openDragLock)) return;
      this.latestPointerEvent = x, this.latestPanInfo = S, this.isDragging = true, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = true, this.visualElement.projection.target = void 0), fi((R) => {
        let U = this.getAxisMotionValue(R).get() || 0;
        if (di.test(U)) {
          const { projection: B } = this.visualElement;
          if (B && B.layout) {
            const k = B.layout.layoutBox[R];
            k && (U = tn(k) * (parseFloat(U) / 100));
          }
        }
        this.originPoint[R] = U;
      }), N && zt.update(() => N(x, S), false, true), Af(this.visualElement, "transform");
      const { animationState: M } = this.visualElement;
      M && M.setActive("whileDrag", true);
    }, m = (x, S) => {
      this.latestPointerEvent = x, this.latestPanInfo = S;
      const { dragPropagation: E, dragDirectionLock: _, onDirectionLock: N, onDrag: M } = this.getProps();
      if (!E && !this.openDragLock) return;
      const { offset: R } = S;
      if (_ && this.currentDirection === null) {
        this.currentDirection = u4(R), this.currentDirection !== null && N && N(this.currentDirection);
        return;
      }
      this.updateAxis("x", S.point, R), this.updateAxis("y", S.point, R), this.visualElement.render(), M && zt.update(() => M(x, S), false, true);
    }, y = (x, S) => {
      this.latestPointerEvent = x, this.latestPanInfo = S, this.stop(x, S), this.latestPointerEvent = null, this.latestPanInfo = null;
    }, p = () => {
      const { dragSnapToOrigin: x } = this.getProps();
      (x || this.constraints) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: g } = this.getProps();
    this.panSession = new Gg(i, { onSessionStart: h, onStart: f, onMove: m, onSessionEnd: y, resumeAnimation: p }, { transformPagePoint: this.visualElement.getTransformPagePoint(), dragSnapToOrigin: g, distanceThreshold: o, contextWindow: qg(this.visualElement), element: this.visualElement.current });
  }
  stop(i, s) {
    const o = i || this.latestPointerEvent, u = s || this.latestPanInfo, h = this.isDragging;
    if (this.cancel(), !h || !u || !o) return;
    const { velocity: f } = u;
    this.startAnimation(f);
    const { onDragEnd: m } = this.getProps();
    m && zt.postRender(() => m(o, u));
  }
  cancel() {
    this.isDragging = false;
    const { projection: i, animationState: s } = this.visualElement;
    i && (i.isAnimationBlocked = false), this.endPanSession();
    const { dragPropagation: o } = this.getProps();
    !o && this.openDragLock && (this.openDragLock(), this.openDragLock = null), s && s.setActive("whileDrag", false);
  }
  endPanSession() {
    this.panSession && this.panSession.end(), this.panSession = void 0;
  }
  updateAxis(i, s, o) {
    const { drag: u } = this.getProps();
    if (!o || !nr(i, u, this.currentDirection)) return;
    const h = this.getAxisMotionValue(i);
    let f = this.originPoint[i] + o[i];
    this.constraints && this.constraints[i] && (f = t4(f, this.constraints[i], this.elastic[i])), h.set(f);
  }
  resolveConstraints() {
    const { dragConstraints: i, dragElastic: s } = this.getProps(), o = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(false) : this.visualElement.projection?.layout, u = this.constraints;
    i && El(i) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : i && o ? this.constraints = e4(o.layoutBox, i) : this.constraints = false, this.elastic = l4(s), u !== this.constraints && !El(i) && o && this.constraints && !this.hasMutatedConstraints && fi((h) => {
      this.constraints !== false && this.getAxisMotionValue(h) && (this.constraints[h] = a4(o.layoutBox[h], this.constraints[h]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: i, onMeasureDragConstraints: s } = this.getProps();
    if (!i || !El(i)) return false;
    const o = i.current, { projection: u } = this.visualElement;
    if (!u || !u.layout) return false;
    const h = uS(o, u.root, this.visualElement.getTransformPagePoint());
    let f = n4(u.layout.layoutBox, h);
    if (s) {
      const m = s(sS(f));
      this.hasMutatedConstraints = !!m, m && (f = fg(m));
    }
    return f;
  }
  startAnimation(i) {
    const { drag: s, dragMomentum: o, dragElastic: u, dragTransition: h, dragSnapToOrigin: f, onDragTransitionEnd: m } = this.getProps(), y = this.constraints || {}, p = fi((g) => {
      if (!nr(g, s, this.currentDirection)) return;
      let x = y && y[g] || {};
      (f === true || f === g) && (x = { min: 0, max: 0 });
      const S = u ? 200 : 1e6, E = u ? 40 : 1e7, _ = { type: "inertia", velocity: o ? i[g] : 0, bounceStiffness: S, bounceDamping: E, timeConstant: 750, restDelta: 1, restSpeed: 10, ...h, ...x };
      return this.startAxisValueAnimation(g, _);
    });
    return Promise.all(p).then(m);
  }
  startAxisValueAnimation(i, s) {
    const o = this.getAxisMotionValue(i);
    return Af(this.visualElement, i), o.start(ih(i, o, 0, s, this.visualElement, false));
  }
  stopAnimation() {
    fi((i) => this.getAxisMotionValue(i).stop());
  }
  getAxisMotionValue(i) {
    const s = `_drag${i.toUpperCase()}`, o = this.visualElement.getProps(), u = o[s];
    return u || this.visualElement.getValue(i, (o.initial ? o.initial[i] : void 0) || 0);
  }
  snapToCursor(i) {
    fi((s) => {
      const { drag: o } = this.getProps();
      if (!nr(s, o, this.currentDirection)) return;
      const { projection: u } = this.visualElement, h = this.getAxisMotionValue(s);
      if (u && u.layout) {
        const { min: f, max: m } = u.layout.layoutBox[s], y = h.get() || 0;
        h.set(i[s] - te(f, m, 0.5) + y);
      }
    });
  }
  scalePositionWithinConstraints() {
    if (!this.visualElement.current) return;
    const { drag: i, dragConstraints: s } = this.getProps(), { projection: o } = this.visualElement;
    if (!El(s) || !o || !this.constraints) return;
    this.stopAnimation();
    const u = { x: 0, y: 0 };
    fi((f) => {
      const m = this.getAxisMotionValue(f);
      if (m && this.constraints !== false) {
        const y = m.get();
        u[f] = i4({ min: y, max: y }, this.constraints[f]);
      }
    });
    const { transformTemplate: h } = this.visualElement.getProps();
    this.visualElement.current.style.transform = h ? h({}, "") : "none", o.root && o.root.updateScroll(), o.updateLayout(), this.constraints = false, this.resolveConstraints(), fi((f) => {
      if (!nr(f, i, null)) return;
      const m = this.getAxisMotionValue(f), { min: y, max: p } = this.constraints[f];
      m.set(te(y, p, u[f]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current) return;
    s4.set(this.visualElement, this);
    const i = this.visualElement.current, s = Cs(i, "pointerdown", (p) => {
      const { drag: g, dragListener: x = true } = this.getProps(), S = p.target, E = S !== i && H5(S);
      g && x && !E && this.start(p);
    });
    let o;
    const u = () => {
      const { dragConstraints: p } = this.getProps();
      El(p) && p.current && (this.constraints = this.resolveRefConstraints(), o || (o = r4(i, p.current, () => this.scalePositionWithinConstraints())));
    }, { projection: h } = this.visualElement, f = h.addEventListener("measure", u);
    h && !h.layout && (h.root && h.root.updateScroll(), h.updateLayout()), zt.read(u);
    const m = Ls(window, "resize", () => this.scalePositionWithinConstraints()), y = h.addEventListener("didUpdate", (({ delta: p, hasLayoutChanged: g }) => {
      this.isDragging && g && (fi((x) => {
        const S = this.getAxisMotionValue(x);
        S && (this.originPoint[x] += p[x].translate, S.set(S.get() + p[x].translate));
      }), this.visualElement.render());
    }));
    return () => {
      m(), s(), f(), y && y(), o && o();
    };
  }
  getProps() {
    const i = this.visualElement.getProps(), { drag: s = false, dragDirectionLock: o = false, dragPropagation: u = false, dragConstraints: h = false, dragElastic: f = Vf, dragMomentum: m = true } = i;
    return { ...i, drag: s, dragDirectionLock: o, dragPropagation: u, dragConstraints: h, dragElastic: f, dragMomentum: m };
  }
}
function z1(e) {
  let i = true;
  return () => {
    if (i) {
      i = false;
      return;
    }
    e();
  };
}
function r4(e, i, s) {
  const o = Nf(e, z1(s)), u = Nf(i, z1(s));
  return () => {
    o(), u();
  };
}
function nr(e, i, s) {
  return (i === true || i === e) && (s === null || s === e);
}
function u4(e, i = 10) {
  let s = null;
  return Math.abs(e.y) > i ? s = "y" : Math.abs(e.x) > i && (s = "x"), s;
}
class c4 extends ma {
  constructor(i) {
    super(i), this.removeGroupControls = fn, this.removeListeners = fn, this.controls = new o4(i);
  }
  mount() {
    const { dragControls: i } = this.node.getProps();
    i && (this.removeGroupControls = i.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || fn;
  }
  update() {
    const { dragControls: i } = this.node.getProps(), { dragControls: s } = this.node.prevProps || {};
    i !== s && (this.removeGroupControls(), i && (this.removeGroupControls = i.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const of = (e) => (i, s) => {
  e && zt.update(() => e(i, s), false, true);
};
class f4 extends ma {
  constructor() {
    super(...arguments), this.removePointerDownListener = fn;
  }
  onPointerDown(i) {
    this.session = new Gg(i, this.createPanHandlers(), { transformPagePoint: this.node.getTransformPagePoint(), contextWindow: qg(this.node) });
  }
  createPanHandlers() {
    const { onPanSessionStart: i, onPanStart: s, onPan: o, onPanEnd: u } = this.node.getProps();
    return { onSessionStart: of(i), onStart: of(s), onMove: of(o), onEnd: (h, f) => {
      delete this.session, u && zt.postRender(() => u(h, f));
    } };
  }
  mount() {
    this.removePointerDownListener = Cs(this.node.current, "pointerdown", (i) => this.onPointerDown(i));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let rf = false;
class h4 extends H.Component {
  componentDidMount() {
    const { visualElement: i, layoutGroup: s, switchLayoutGroup: o, layoutId: u } = this.props, { projection: h } = i;
    h && (s.group && s.group.add(h), o && o.register && u && o.register(h), rf && h.root.didUpdate(), h.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), h.setOptions({ ...h.options, layoutDependency: this.props.layoutDependency, onExitComplete: () => this.safeToRemove() })), hr.hasEverUpdated = true;
  }
  getSnapshotBeforeUpdate(i) {
    const { layoutDependency: s, visualElement: o, drag: u, isPresent: h } = this.props, { projection: f } = o;
    return f && (f.isPresent = h, i.layoutDependency !== s && f.setOptions({ ...f.options, layoutDependency: s }), rf = true, u || i.layoutDependency !== s || s === void 0 || i.isPresent !== h ? f.willUpdate() : this.safeToRemove(), i.isPresent !== h && (h ? f.promote() : f.relegate() || zt.postRender(() => {
      const m = f.getStack();
      (!m || !m.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { visualElement: i, layoutAnchor: s } = this.props, { projection: o } = i;
    o && (o.options.layoutAnchor = s, o.root.didUpdate(), oh.postRender(() => {
      !o.currentAnimation && o.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: i, layoutGroup: s, switchLayoutGroup: o } = this.props, { projection: u } = i;
    rf = true, u && (u.scheduleCheckAfterUnmount(), s && s.group && s.group.remove(u), o && o.deregister && o.deregister(u));
  }
  safeToRemove() {
    const { safeToRemove: i } = this.props;
    i && i();
  }
  render() {
    return null;
  }
}
function Zg(e) {
  const [i, s] = Og(), o = H.useContext(kf);
  return v.jsx(h4, { ...e, layoutGroup: o, switchLayoutGroup: H.useContext(kg), isPresent: i, safeToRemove: s });
}
const d4 = { pan: { Feature: f4 }, drag: { Feature: c4, ProjectionNode: Cg, MeasureLayout: Zg } };
function D1(e, i, s) {
  const { props: o } = e;
  e.animationState && o.whileHover && e.animationState.setActive("whileHover", s === "Start");
  const u = "onHover" + s, h = o[u];
  h && zt.postRender(() => h(i, ks(i)));
}
class m4 extends ma {
  mount() {
    const { current: i } = this.node;
    i && (this.unmount = V5(i, (s, o) => (D1(this.node, o, "Start"), (u) => D1(this.node, u, "End"))));
  }
  unmount() {
  }
}
class p4 extends ma {
  constructor() {
    super(...arguments), this.isActive = false;
  }
  onFocus() {
    let i = false;
    try {
      i = this.node.current.matches(":focus-visible");
    } catch {
      i = true;
    }
    !i || !this.node.animationState || (this.node.animationState.setActive("whileFocus", true), this.isActive = true);
  }
  onBlur() {
    !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", false), this.isActive = false);
  }
  mount() {
    this.unmount = Bs(Ls(this.node.current, "focus", () => this.onFocus()), Ls(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function C1(e, i, s) {
  const { props: o } = e;
  if (e.current instanceof HTMLButtonElement && e.current.disabled) return;
  e.animationState && o.whileTap && e.animationState.setActive("whileTap", s === "Start");
  const u = "onTap" + (s === "End" ? "" : s), h = o[u];
  h && zt.postRender(() => h(i, ks(i)));
}
class y4 extends ma {
  mount() {
    const { current: i } = this.node;
    if (!i) return;
    const { globalTapTarget: s, propagate: o } = this.node.props;
    this.unmount = Y5(i, (u, h) => (C1(this.node, h, "Start"), (f, { success: m }) => C1(this.node, f, m ? "End" : "Cancel")), { useGlobalTarget: s, stopPropagation: o?.tap === false });
  }
  unmount() {
  }
}
const Lf = /* @__PURE__ */ new WeakMap(), uf = /* @__PURE__ */ new WeakMap(), g4 = (e) => {
  const i = Lf.get(e.target);
  i && i(e);
}, v4 = (e) => {
  e.forEach(g4);
};
function b4({ root: e, ...i }) {
  const s = e || document;
  uf.has(s) || uf.set(s, {});
  const o = uf.get(s), u = JSON.stringify(i);
  return o[u] || (o[u] = new IntersectionObserver(v4, { root: e, ...i })), o[u];
}
function x4(e, i, s) {
  const o = b4(i);
  return Lf.set(e, s), o.observe(e), () => {
    Lf.delete(e), o.unobserve(e);
  };
}
const S4 = { some: 0, all: 1 };
class w4 extends ma {
  constructor() {
    super(...arguments), this.hasEnteredView = false, this.isInView = false;
  }
  startObserver() {
    this.stopObserver?.();
    const { viewport: i = {} } = this.node.getProps(), { root: s, margin: o, amount: u = "some", once: h } = i, f = { root: s ? s.current : void 0, rootMargin: o, threshold: typeof u == "number" ? u : S4[u] }, m = (y) => {
      const { isIntersecting: p } = y;
      if (this.isInView === p || (this.isInView = p, h && !p && this.hasEnteredView)) return;
      p && (this.hasEnteredView = true), this.node.animationState && this.node.animationState.setActive("whileInView", p);
      const { onViewportEnter: g, onViewportLeave: x } = this.node.getProps(), S = p ? g : x;
      S && S(y);
    };
    this.stopObserver = x4(this.node.current, f, m);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u") return;
    const { props: i, prevProps: s } = this.node;
    ["amount", "margin", "root"].some(T4(i, s)) && this.startObserver();
  }
  unmount() {
    this.stopObserver?.(), this.hasEnteredView = false, this.isInView = false;
  }
}
function T4({ viewport: e = {} }, { viewport: i = {} } = {}) {
  return (s) => e[s] !== i[s];
}
const E4 = { inView: { Feature: w4 }, tap: { Feature: y4 }, focus: { Feature: p4 }, hover: { Feature: m4 } }, A4 = { layout: { ProjectionNode: Cg, MeasureLayout: Zg } }, _4 = { ...Pw, ...E4, ...d4, ...A4 }, ft = Xw(_4, Zw);
function M4(e, i, s) {
  H.useInsertionEffect(() => e.on(i, s), [e, i, s]);
}
function Tr(e) {
  return typeof window > "u" ? false : e ? Ly() : eh();
}
const j4 = 50, O1 = () => ({ current: 0, offset: [], progress: 0, scrollLength: 0, targetOffset: 0, targetLength: 0, containerLength: 0, velocity: 0 }), N4 = () => ({ time: 0, x: O1(), y: O1() }), z4 = { x: { length: "Width", position: "Left" }, y: { length: "Height", position: "Top" } };
function R1(e, i, s, o) {
  const u = s[i], { length: h, position: f } = z4[i], m = u.current, y = s.time;
  u.current = Math.abs(e[`scroll${f}`]), u.scrollLength = e[`scroll${h}`] - e[`client${h}`], u.offset.length = 0, u.offset[0] = 0, u.offset[1] = u.scrollLength, u.progress = Nl(0, u.scrollLength, u.current);
  const p = o - y;
  u.velocity = p > j4 ? 0 : Gf(u.current - m, p);
}
function D4(e, i, s) {
  R1(e, "x", i, s), R1(e, "y", i, s), i.time = s;
}
function C4(e, i) {
  const s = { x: 0, y: 0 };
  let o = e;
  for (; o && o !== i; ) if (zs(o)) s.x += o.offsetLeft, s.y += o.offsetTop, o = o.offsetParent;
  else if (o.tagName === "svg") {
    const u = o.getBoundingClientRect();
    o = o.parentElement;
    const h = o.getBoundingClientRect();
    s.x += u.left - h.left, s.y += u.top - h.top;
  } else if (o instanceof SVGGraphicsElement) {
    const { x: u, y: h } = o.getBBox();
    s.x += u, s.y += h;
    let f = null, m = o.parentNode;
    for (; !f; ) m.tagName === "svg" && (f = m), m = o.parentNode;
    o = f;
  } else break;
  return s;
}
const Bf = { start: 0, center: 0.5, end: 1 };
function V1(e, i, s = 0) {
  let o = 0;
  if (e in Bf && (e = Bf[e]), typeof e == "string") {
    const u = parseFloat(e);
    e.endsWith("px") ? o = u : e.endsWith("%") ? e = u / 100 : e.endsWith("vw") ? o = u / 100 * document.documentElement.clientWidth : e.endsWith("vh") ? o = u / 100 * document.documentElement.clientHeight : e = u;
  }
  return typeof e == "number" && (o = i * e), s + o;
}
const O4 = [0, 0];
function R4(e, i, s, o) {
  let u = Array.isArray(e) ? e : O4, h = 0, f = 0;
  return typeof e == "number" ? u = [e, e] : typeof e == "string" && (e = e.trim(), e.includes(" ") ? u = e.split(" ") : u = [e, Bf[e] ? e : "0"]), h = V1(u[0], s, o), f = V1(u[1], i), h - f;
}
const _s = { Enter: [[0, 1], [1, 1]], Exit: [[0, 0], [1, 0]], Any: [[1, 0], [0, 1]], All: [[0, 0], [1, 1]] }, V4 = { x: 0, y: 0 };
function L4(e) {
  return "getBBox" in e && e.tagName !== "svg" ? e.getBBox() : { width: e.clientWidth, height: e.clientHeight };
}
function B4(e, i, s) {
  const { offset: o = _s.All } = s, { target: u = e, axis: h = "y" } = s, f = h === "y" ? "height" : "width", m = u !== e ? C4(u, e) : V4, y = u === e ? { width: e.scrollWidth, height: e.scrollHeight } : L4(u), p = { width: e.clientWidth, height: e.clientHeight };
  i[h].offset.length = 0;
  let g = !i[h].interpolate;
  const x = o.length;
  for (let S = 0; S < x; S++) {
    const E = R4(o[S], p[f], y[f], m[h]);
    !g && E !== i[h].interpolatorOffsets[S] && (g = true), i[h].offset[S] = E;
  }
  g && (i[h].interpolate = Wf(i[h].offset, Dy(o), { clamp: false }), i[h].interpolatorOffsets = [...i[h].offset]), i[h].progress = ai(0, 1, i[h].interpolate(i[h].current));
}
function U4(e, i = e, s) {
  if (s.x.targetOffset = 0, s.y.targetOffset = 0, i !== e) {
    let o = i;
    for (; o && o !== e; ) s.x.targetOffset += o.offsetLeft, s.y.targetOffset += o.offsetTop, o = o.offsetParent;
  }
  s.x.targetLength = i === e ? i.scrollWidth : i.clientWidth, s.y.targetLength = i === e ? i.scrollHeight : i.clientHeight, s.x.containerLength = e.clientWidth, s.y.containerLength = e.clientHeight;
}
function H4(e, i, s, o = {}) {
  return { measure: (u) => {
    U4(e, o.target, s), D4(e, s, u), (o.offset || o.target) && B4(e, s, o);
  }, notify: () => i(s) };
}
const Sl = /* @__PURE__ */ new WeakMap(), L1 = /* @__PURE__ */ new WeakMap(), cf = /* @__PURE__ */ new WeakMap(), B1 = /* @__PURE__ */ new WeakMap(), ir = /* @__PURE__ */ new WeakMap(), U1 = (e) => e === document.scrollingElement ? window : e;
function Qg(e, { container: i = document.scrollingElement, trackContentSize: s = false, ...o } = {}) {
  if (!i) return fn;
  let u = cf.get(i);
  u || (u = /* @__PURE__ */ new Set(), cf.set(i, u));
  const h = N4(), f = H4(i, e, h, o);
  if (u.add(f), !Sl.has(i)) {
    const y = () => {
      for (const S of u) S.measure(Ne.timestamp);
      zt.preUpdate(p);
    }, p = () => {
      for (const S of u) S.notify();
    }, g = () => zt.read(y);
    Sl.set(i, g);
    const x = U1(i);
    window.addEventListener("resize", g), i !== document.documentElement && L1.set(i, Nf(i, g)), x.addEventListener("scroll", g), g();
  }
  if (s && !ir.has(i)) {
    const y = Sl.get(i), p = { width: i.scrollWidth, height: i.scrollHeight };
    B1.set(i, p);
    const g = () => {
      const S = i.scrollWidth, E = i.scrollHeight;
      (p.width !== S || p.height !== E) && (y(), p.width = S, p.height = E);
    }, x = zt.read(g, true);
    ir.set(i, x);
  }
  const m = Sl.get(i);
  return zt.read(m, false, true), () => {
    qn(m);
    const y = cf.get(i);
    if (!y || (y.delete(f), y.size)) return;
    const p = Sl.get(i);
    Sl.delete(i), p && (U1(i).removeEventListener("scroll", p), L1.get(i)?.(), window.removeEventListener("resize", p));
    const g = ir.get(i);
    g && (qn(g), ir.delete(i)), B1.delete(i);
  };
}
const k4 = [[_s.Enter, "entry"], [_s.Exit, "exit"], [_s.Any, "cover"], [_s.All, "contain"]], H1 = { start: 0, end: 1 };
function Y4(e) {
  const i = e.trim().split(/\s+/);
  if (i.length !== 2) return;
  const s = H1[i[0]], o = H1[i[1]];
  if (!(s === void 0 || o === void 0)) return [s, o];
}
function q4(e) {
  if (e.length !== 2) return;
  const i = [];
  for (const s of e) if (Array.isArray(s)) i.push(s);
  else if (typeof s == "string") {
    const o = Y4(s);
    if (!o) return;
    i.push(o);
  } else return;
  return i;
}
function G4(e, i) {
  const s = q4(e);
  if (!s) return false;
  for (let o = 0; o < 2; o++) {
    const u = s[o], h = i[o];
    if (u[0] !== h[0] || u[1] !== h[1]) return false;
  }
  return true;
}
function yh(e) {
  if (!e) return { rangeStart: "contain 0%", rangeEnd: "contain 100%" };
  for (const [i, s] of k4) if (G4(e, i)) return { rangeStart: `${s} 0%`, rangeEnd: `${s} 100%` };
}
const k1 = /* @__PURE__ */ new Map();
function Y1(e) {
  const i = { value: 0 }, s = Qg((o) => {
    i.value = o[e.axis].progress * 100;
  }, e);
  return { currentTime: i, cancel: s };
}
function Kg({ source: e, container: i, ...s }) {
  const { axis: o } = s;
  e && (i = e);
  let u = k1.get(i);
  u || (u = /* @__PURE__ */ new Map(), k1.set(i, u));
  const h = s.target ?? "self";
  let f = u.get(h);
  f || (f = {}, u.set(h, f));
  const m = o + (s.offset ?? []).join(",");
  return f[m] || (s.target && Tr(s.target) ? yh(s.offset) ? f[m] = new ViewTimeline({ subject: s.target, axis: o }) : f[m] = Y1({ container: i, ...s }) : Tr() ? f[m] = new ScrollTimeline({ source: i, axis: o }) : f[m] = Y1({ container: i, ...s })), f[m];
}
function X4(e, i) {
  const s = Kg(i), o = i.target ? yh(i.offset) : void 0, u = i.target ? Tr(i.target) && !!o : Tr();
  return e.attachTimeline({ timeline: u ? s : void 0, ...o && u && { rangeStart: o.rangeStart, rangeEnd: o.rangeEnd }, observe: (h) => (h.pause(), sg((f) => {
    h.time = h.iterationDuration * f;
  }, s)) });
}
function Z4(e) {
  return e.length === 2;
}
function Q4(e, i) {
  return Z4(e) ? Qg((s) => {
    e(s[i.axis].progress, s);
  }, i) : sg(e, Kg(i));
}
function Jg(e, { axis: i = "y", container: s = document.scrollingElement, ...o } = {}) {
  if (!s) return fn;
  const u = { axis: i, container: s, ...o };
  return typeof e == "function" ? Q4(e, u) : X4(e, u);
}
const K4 = () => ({ scrollX: ni(0), scrollY: ni(0), scrollXProgress: ni(0), scrollYProgress: ni(0) }), ar = (e) => e ? !e.current : false;
function q1(e, i, s, o) {
  return { factory: (u) => Jg(u, { ...i, axis: e, container: s?.current || void 0, target: o?.current || void 0 }), times: [0, 1], keyframes: [0, 1], ease: (u) => u, duration: 1 };
}
function J4(e, i) {
  return typeof window > "u" ? false : e ? Ly() && !!yh(i) : eh();
}
function P4({ container: e, target: i, ...s } = {}) {
  const o = ca(K4);
  J4(i, s.offset) && (o.scrollXProgress.accelerate = q1("x", s, e, i), o.scrollYProgress.accelerate = q1("y", s, e, i));
  const u = H.useRef(null), h = H.useRef(false), f = H.useCallback(() => (u.current = Jg((m, { x: y, y: p }) => {
    o.scrollX.set(y.current), o.scrollXProgress.set(y.progress), o.scrollY.set(p.current), o.scrollYProgress.set(p.progress);
  }, { ...s, container: e?.current || void 0, target: i?.current || void 0 }), () => {
    u.current?.();
  }), [e, i, JSON.stringify(s.offset)]);
  return _r(() => {
    if (h.current = false, ar(e) || ar(i)) {
      h.current = true;
      return;
    } else return f();
  }, [f]), H.useEffect(() => {
    if (h.current) return Os(!ar(e)), Os(!ar(i)), f();
  }, [f]), o;
}
function F4(e) {
  const i = ca(() => ni(e)), { isStatic: s } = H.useContext(Dr);
  if (s) {
    const [, o] = H.useState(e);
    H.useEffect(() => i.on("change", o), []);
  }
  return i;
}
function gh(e, i) {
  const s = F4(i()), o = () => s.set(i());
  return o(), _r(() => {
    const u = () => zt.preRender(o, false, true), h = e.map((f) => f.on("change", u));
    return () => {
      h.forEach((f) => f()), qn(o);
    };
  }), s;
}
function W4(e, ...i) {
  const s = e.length;
  function o() {
    let u = "";
    for (let h = 0; h < s; h++) {
      u += e[h];
      const f = i[h];
      f && (u += Ae(f) ? f.get() : f);
    }
    return u;
  }
  return gh(i.filter(Ae), o);
}
function $4(e) {
  Ns.current = [], e();
  const i = gh(Ns.current, e);
  return Ns.current = void 0, i;
}
function Al(e, i, s, o) {
  if (typeof e == "function") return $4(e);
  if (s !== void 0 && !Array.isArray(s) && typeof i != "function") return I4(e, i, s, o);
  const f = typeof i == "function" ? i : W5(i, s, o), m = Array.isArray(e) ? G1(e, f) : G1([e], ([p]) => f(p)), y = Array.isArray(e) ? void 0 : e.accelerate;
  return y && !y.isTransformed && typeof i != "function" && Array.isArray(s) && o?.clamp !== false && (m.accelerate = { ...y, times: i, keyframes: s, isTransformed: true }), m;
}
function G1(e, i) {
  const s = ca(() => []);
  return gh(e, () => {
    s.length = 0;
    const o = e.length;
    for (let u = 0; u < o; u++) s[u] = e[u].get();
    return i(s);
  });
}
function I4(e, i, s, o) {
  const u = ca(() => Object.keys(s)), h = ca(() => ({}));
  for (const f of u) h[f] = Al(e, i, s[f], o);
  return h;
}
export { $0, $4, $5, $S, $b, $c, $f, $o, $w, $x, $y, A0, A1, A4, A5, AS, Ae, Af, Ag, Al, Ar, As, Aw, Ax, Ay, B0, B1, B4, B5, BS, Ba, Bb, Bf, Bg, Bs, Bw, Bx, By, C0, C1, C4, C5, CS, Cb, Cf, Cg, Cl, Cr, Cs, Cw, Cx, Cy, D0, D1, D4, D5, DS, Db, Df, Dg, Dl, Dr, Ds, Dw, Dx, Dy, E0, E1, E4, E5, ES, Eb, Ee, Ef, Eg, El, Es, Ew, Ex, Ey, F0, F4, F5, FS, Fb, Fc, Ff, Fw, Fx, Fy, G0, G1, G4, G5, GS, Gb, Gc, Gf, Gg, Gw, Gx, Gy, H, H0, H1, H4, H5, HS, Hb, Hc, Hg, Hs, Hw, Hx, Hy, I0, I4, I5, IS, Ib, Ic, Ie, If, Io, Iw, Ix, Iy, J0, J4, J5, JS, Jb, Jc, Jf, Jg, Jw, Jx, Jy, K0, K4, K5, KS, Kb, Kc, Kf, Kg, Kw, Kx, Ky, L0, L1, L4, L5, LS, La, Lb, Le, Lf, Lg, Ls, Lw, Lx, Ly, M0, M1, M4, M5, MS, Mf, Mg, Ml, Mn, Mr, Ms, Mw, Mx, My, N0, N1, N4, N5, NS, Ne, Nf, Ng, Nl, Nr, Ns, Nw, Nx, Ny, O0, O1, O4, O5, OS, Oa, Ob, Of, Og, Ol, Os, Ow, Ox, Oy, P0, P4, P5, PS, Pb, Pc, Pf, Pw, Px, Py, Q0, Q4, Q5, QS, Qb, Qc, Qf, Qg, Qw, Qx, Qy, R0, R1, R4, R5, RS, Ra, Rb, Rf, Rg, Rl, Rs, Rw, Rx, Ry, S0, S1, S4, S5, SS, Sb, Sf, Sg, Sl, Sr, Sw, Sx, Sy, T0, T1, T4, T5, TS, Tb, Tf, Tg, Tr, Ts, Tw, Tx, Ty, U0, U1, U4, U5, US, Ua, Ub, Ug, Us, Uw, Ux, Uy, V0, V1, V4, V5, VS, Va, Vb, Vf, Vg, Vs, Vw, Vx, Vy, W0, W4, W5, WS, Wb, Wc, Wf, Ww, Wx, Wy, X0, X4, X5, XS, Xb, Xc, Xe, Xf, Xg, Xw, Xx, Xy, Y0, Y1, Y4, Y5, YS, Yb, Yc, Yf, Yg, Yn, Yw, Yx, Yy, Z0, Z4, Z5, ZS, Zb, Zc, Zf, Zg, Zw, Zx, Zy, _0, _1, _4, _5, _S, _f, _g, _l, _r, _s, _w, _x, _y, a0, a1, a4, a5, aS, ab, af, ag, ah, ai, ar, aw, ax, b0, b1, b4, b5, bS, bb, be, bf, bg, br, bt, bw, bx, by, c0, c1, c4, c5, cS, ca, cb, cf, cg, ch, cr, cw, cx, cy, d0, d1, d4, d5, dS, db, df, dg, dh, di, dw, dx, dy, e1, e4, e5, eS, ef, eg, eh, ei, er, ew, ex, f0, f1, f4, f5, fS, fa, fb, fg, fh, fi, fn, fr, ft, fw, fx, fy, g1, g4, g5, gS, gb, gf, gg, gh, gr, gw, gx, gy, h0, h1, h4, h5, hS, hb, hf, hg, hh, hi, hr, hw, hx, hy, i0, i1, i4, i5, iS, ig, ih, ii, ir, iw, ix, iy, j0, j1, j4, j5, jS, jf, jg, jl, jr, js, jw, jx, jy, k0, k1, k4, k5, kS, kb, kc, kf, kg, ks, kw, kx, ky, l0, l1, l4, l5, lS, lb, lf, lg, lh, lr, lw, lx, m0, m1, m4, m5, mS, ma, mb, mf, mg, mh, mr, mw, mx, my, n0, n1, n4, n5, nS, nf, ng, nh, ni, nr, nw, nx, ny, o0, o1, o4, o5, oS, oa, ob, oe, of, og, oh, or, ow, ox, oy, p0, p1, p4, p5, pS, pb, pf, pg, ph, pr, pw, px, py, q0, q1, q4, q5, qS, qb, qc, qf, qg, qn, qw, qx, qy, r0, r1, r4, r5, rS, ra, rb, rf, rg, rh, rr, rt, rw, rx, ry, s0, s1, s4, s5, sS, sb, sf, sg, sh, sr, sw, sx, sy, t1, t4, t5, tS, te, tf, tg, th, ti, tn, tr, tw, tx, u0, u1, u4, u5, uS, ua, ub, uf, ug, uh, ur, uw, ux, uy, v, v0, v1, v4, v5, vS, vb, vf, vg, vr, vw, vx, vy, w0, w1, w4, w5, wS, wb, wf, wg, wr, ws, ww, wx, wy, x0, x1, x4, x5, xS, xb, xf, xg, xr, xw, xx, xy, y0, y1, y4, y5, yS, yb, yf, yg, yh, yr, yw, yx, yy, z0, z1, z4, z5, zS, zf, zg, zl, zr, zs, zt, zw, zx, zy };
export const portal = (node, target) => cb().createPortal(node, target);
