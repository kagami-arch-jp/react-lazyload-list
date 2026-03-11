function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
(function (global, factory) {
  if (typeof define === "function" && define.amd) {
    define("ReactUseLazyLoad", ["exports"], factory);
  } else if (typeof exports !== "undefined") {
    factory(exports);
  } else {
    var mod = {
      exports: {}
    };
    factory(mod.exports);
    global.ReactUseLazyLoad = mod.exports;
  }
})(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : this, function (_exports) {
  "use strict";

  Object.defineProperty(_exports, "__esModule", {
    value: true
  });
  _exports.ExposeComponent = ExposeComponent;
  _exports.LazyList = LazyList;
  _exports.Wrapper = Wrapper;
  _exports.useLazyLoad = useLazyLoad;
  function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
  function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
  function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
  function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
  function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
  function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
  function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
  function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
  function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
  function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
  function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
  function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
  function Wrapper(_ref) {
    var children = _ref.children,
      _ref$rootMargin = _ref.rootMargin,
      rootMargin = _ref$rootMargin === void 0 ? '500px' : _ref$rootMargin;
    var divRef = React.useRef(null);
    var _React$useState = React.useState(-1),
      _React$useState2 = _slicedToArray(_React$useState, 2),
      height = _React$useState2[0],
      set_height = _React$useState2[1];
    var _React$useState3 = React.useState(true),
      _React$useState4 = _slicedToArray(_React$useState3, 2),
      show = _React$useState4[0],
      set_show = _React$useState4[1];
    return /*#__PURE__*/React.createElement(ExposeComponent, {
      rootMargin: rootMargin,
      onVisibleChange: function onVisibleChange(isShow) {
        if (!divRef.current) return;
        if (!isShow) {
          set_height(divRef.current.offsetHeight);
        }
        set_show(isShow);
      },
      onContentChange: function onContentChange(_) {
        if (show) {
          set_height(divRef.current.offsetHeight);
        }
      },
      style: show || height < 0 ? null : {
        width: 1,
        height: height
      },
      children: show ? children : null,
      bindElementRef: function bindElementRef(div) {
        divRef.current = div;
      }
    });
  }
  function ExposeComponent(_ref2) {
    var onVisibleChange = _ref2.onVisibleChange,
      onContentChange = _ref2.onContentChange,
      bindElementRef = _ref2.bindElementRef,
      style = _ref2.style,
      _ref2$rootMargin = _ref2.rootMargin,
      rootMargin = _ref2$rootMargin === void 0 ? '1500px' : _ref2$rootMargin,
      _ref2$children = _ref2.children,
      children = _ref2$children === void 0 ? null : _ref2$children;
    var elementRef = React.useRef(null);
    React.useEffect(function () {
      if (!elementRef.current) return;
      var observer = new IntersectionObserver(function (_ref3) {
        var _ref4 = _slicedToArray(_ref3, 1),
          entry = _ref4[0];
        onVisibleChange(entry.isIntersecting);
      }, {
        root: elementRef.current.parentNode,
        threshold: 0,
        rootMargin: rootMargin
      });
      observer.observe(elementRef.current);
      var mobserver = new MutationObserver(function mutationCallback(mutationsList, observer) {
        var _iterator = _createForOfIteratorHelper(mutationsList),
          _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            var mutation = _step.value;
            if (mutation.addedNodes.length > 0 || mutation.removedNodes.length > 0) {
              onContentChange === null || onContentChange === void 0 || onContentChange();
            }
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
      });
      mobserver.observe(elementRef.current, {
        childList: true,
        subtree: true
      });
      return function () {
        if (elementRef.current) {
          observer.unobserve(elementRef.current);
          mobserver.unobserve(elementRef.current);
        }
      };
    }, []);
    return /*#__PURE__*/React.createElement("div", {
      ref: function ref(div) {
        elementRef.current = div;
        if (bindElementRef) bindElementRef(div);
      },
      style: children ? null : style || {
        width: 1,
        height: 1,
        marginTop: -1,
        marginRight: -1
      }
    }, children);
  }
  function useLazyLoad(_ref5) {
    var _ref5$initCount = _ref5.initCount,
      initCount = _ref5$initCount === void 0 ? 8 : _ref5$initCount,
      _ref5$stepCount = _ref5.stepCount,
      stepCount = _ref5$stepCount === void 0 ? 3 : _ref5$stepCount,
      initDataLength = _ref5.initDataLength,
      _ref5$rootMargin = _ref5.rootMargin,
      rootMargin = _ref5$rootMargin === void 0 ? '1500px' : _ref5$rootMargin;
    var _React$useState5 = React.useState({
        showAll: false,
        showCount: initCount,
        initDataLength: initDataLength
      }),
      _React$useState6 = _slicedToArray(_React$useState5, 2),
      state = _React$useState6[0],
      set_state = _React$useState6[1];
    return [state.showCount, state.showAll ? null : /*#__PURE__*/React.createElement(ExposeComponent, {
      key: state.showCount + '/' + state.initDataLength,
      rootMargin: rootMargin,
      onVisibleChange: function onVisibleChange(isShow) {
        if (!isShow) return;
        state.showCount += stepCount;
        if (state.showCount >= state.initDataLength) {
          state.showAll = true;
        }
        set_state(_objectSpread({}, state));
      }
    })];
  }
  function LazyList(props) {
    var className = props.className,
      items = props.items,
      bindScrollToBottomFunc = props.bindScrollToBottomFunc,
      _props$beginFromBotto = props.beginFromBottom,
      beginFromBottom = _props$beginFromBotto === void 0 ? true : _props$beginFromBotto;
    var _useLazyLoad = useLazyLoad({
        initDataLength: items.length
      }),
      _useLazyLoad2 = _slicedToArray(_useLazyLoad, 2),
      showCount = _useLazyLoad2[0],
      LazyLoadComponent = _useLazyLoad2[1];
    var ref = React.useRef(null);
    function scrollToBottom() {
      ref.current.scrollTo(0, 9e9);
    }
    React.useEffect(function (_) {
      if (beginFromBottom) {
        scrollToBottom();
      }
      if (bindScrollToBottomFunc) {
        bindScrollToBottomFunc(scrollToBottom);
      }
    }, []);
    return /*#__PURE__*/React.createElement("div", {
      ref: ref,
      className: className
    }, beginFromBottom ? LazyLoadComponent : null, items.length ? items.map(function (item, i) {
      return (beginFromBottom ? i + showCount >= items.length : i <= showCount) ? /*#__PURE__*/React.createElement(Wrapper, {
        key: i
      }, item) : null;
    }) : null, beginFromBottom ? null : LazyLoadComponent);
  }
});

